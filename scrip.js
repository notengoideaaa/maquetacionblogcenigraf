/* =========================================================
   CENIGRAF | MOTOR INTERACTIVO DEL BLOG EDITORIAL
   - Slider editorial con avance automático y controles
   - Búsqueda en tiempo real, filtros por categoría y etiquetas
   - Artículos guardados (bookmarks) y reacciones en localStorage
   - Lector de artículos en modal con barra de progreso de lectura
   - Ventanas informativas para accesos rápidos y enlaces SENA
   - Cambio de tema claro/oscuro persistente
   ========================================================= */

(function () {
  'use strict';

  /* -------------------------------------------------------
     1. DATOS EDITORIALES DE PUBLICACIONES
     ------------------------------------------------------- */
  const POSTS = [
    {
      id: 1,
      featured: true,
      category: 'Comunidad CENIGRAF',
      title: '¡La prevención y el autocuidado son responsabilidad de todos!',
      date: '9 de diciembre de 2026',
      readTime: '4 min de lectura',
      author: 'Bienestar al Aprendiz · SST CENIGRAF',
      excerpt: 'Fortalecemos la cultura de seguridad en talleres de impresión, laboratorios de preprensa y espacios formativos mediante hábitos preventivos diarios.',
      tags: ['Autocuidado', 'Bienestar', 'Seguridad', 'Talleres'],
      likesBase: 34,
      art: {
        bg: 'linear-gradient(135deg, #00304D 0%, #007832 100%)',
        accent: '#50E5F9',
        secondary: '#39A900',
        label: 'COMUNIDAD · SST & BIENESTAR',
        pattern: 'grid'
      },
      body: `
        <p class="lead">En el Centro para la Industria de la Comunicación Gráfica (CENIGRAF), cada proceso creativo y productivo comienza con el cuidado de quienes hacen parte de nuestra comunidad: aprendices, instructores y personal administrativo.</p>
        <p>Trabajar en entornos de producción gráfica —como prensas offset, cortadoras, talleres de encuadernación, serigrafía y laboratorios de cómputo— exige atención constante a las normas de Seguridad y Salud en el Trabajo (SST) y al bienestar integral.</p>
        <h4>Cinco hábitos clave en nuestros ambientes de aprendizaje</h4>
        <ul>
          <li><strong>Uso permanente de EPP:</strong> protección auditiva, guantes y gafas según el protocolo de cada laboratorio o máquina.</li>
          <li><strong>Pausas activas visuales y posturales:</strong> esenciales para quienes pasan jornadas prolongadas en diagramación, ilustración digital y retoque.</li>
          <li><strong>Manejo responsable de tintas y solventes:</strong> ventilación adecuada, rotulación clara y disposición correcta de residuos.</li>
          <li><strong>Orden y limpieza en estación de trabajo:</strong> pasillos despejados y herramientas ubicadas en su lugar asignado.</li>
          <li><strong>Reporte oportuno:</strong> informar cualquier condición insegura antes de iniciar operación en equipos.</li>
        </ul>
        <blockquote>"Cuidarnos mutuamente transforma nuestros talleres en espacios más seguros, creativos y sostenibles para toda la familia SENA."</blockquote>
        <p>Acércate al equipo de Bienestar al Aprendiz y Brigada SST si deseas participar en las jornadas de capacitación o reportar mejoras en tu ambiente de formación.</p>
      `
    },
    {
      id: 2,
      featured: false,
      category: 'Eventos',
      title: 'XII GRAFOS: ideas que cobran vida',
      date: '19 de noviembre de 2026',
      readTime: '5 min de lectura',
      author: 'Coordinación Académica & Diseño',
      excerpt: 'La duodécima edición de GRAFOS reunió más de 45 proyectos de diseño editorial, empaques, animación y fotografía creados por aprendices CENIGRAF.',
      tags: ['GRAFOS', 'DiseñoGráfico', 'Exposición', 'TalentoSENA'],
      likesBase: 58,
      art: {
        bg: 'linear-gradient(135deg, #00304D 0%, #71277A 100%)',
        accent: '#FFFFFF',
        secondary: '#FDC300',
        label: 'FESTIVAL · XII EDICIÓN',
        pattern: 'rings'
      },
      body: `
        <p class="lead">Con auditorios llenos y una vibrante muestra comercial y artística, XII GRAFOS consolidó una vez más el encuentro anual más esperado por la industria gráfica formativa de Bogotá.</p>
        <p>Durante tres días, aprendices de diferentes fichas presentaron prototipos reales ante empresarios, egresados y jurados invitados del sector editorial, publicitario y de empaques.</p>
        <h4>Lo más destacado de esta edición</h4>
        <ul>
          <li><strong>Muestra de Diseño Editorial y Encuadernación Artesanal:</strong> libros objeto, fanzines experimentales y catálogos impresos en prensa digital.</li>
          <li><strong>Zona Multimedia y Motion Graphics:</strong> cortometrajes animados, identidad sonora y experiencias interactivas.</li>
          <li><strong>Charlas con expertos:</strong> tendencias en sostenibilidad, tintas vegetales e inteligencia artificial aplicada a flujos creativos.</li>
        </ul>
        <blockquote>"XII GRAFOS demuestra que la formación técnica y tecnológica del SENA responde con creatividad y rigor a los retos reales del mercado."</blockquote>
        <p>¡Felicitaciones a todos los equipos participantes! Las memorias digitales y piezas seleccionadas estarán disponibles próximamente en la Biblioteca CENIGRAF.</p>
      `
    },
    {
      id: 3,
      featured: false,
      category: 'Formación',
      title: 'Conoce nuestra oferta educativa 2027-I',
      date: '17 de noviembre de 2026',
      readTime: '4 min de lectura',
      author: 'Ingreso y Bienestar · CENIGRAF',
      excerpt: 'Programas tecnológicos, técnicos y complementarios gratuitos en comunicación gráfica, preprensa digital, producción multimedia y fotografía.',
      tags: ['OfertaEducativa', 'Inscripciones', 'Formación', 'SENA'],
      likesBase: 47,
      art: {
        bg: 'linear-gradient(135deg, #007832 0%, #39A900 100%)',
        accent: '#FFFFFF',
        secondary: '#FDC300',
        label: 'FORMACIÓN · CONVOCATORIA 2027',
        pattern: 'blocks'
      },
      body: `
        <p class="lead">Si te apasiona el diseño, la impresión, la producción audiovisual o la gestión de medios impresos y digitales, CENIGRAF abre sus puertas con programas 100% gratuitos.</p>
        <p>Nuestros currículos se actualizan continuamente de la mano de mesas sectoriales de la comunicación gráfica para garantizar una rápida inserción laboral y capacidad emprendedora.</p>
        <h4>Áreas principales de formación</h4>
        <ul>
          <li><strong>Tecnólogo en Desarrollo de Medios Gráficos Visuales:</strong> identidad visual, diagramación, UX/UI e ilustración.</li>
          <li><strong>Tecnólogo en Producción Gráfica:</strong> planeación, costos, preprensa, control de calidad e impresión.</li>
          <li><strong>Técnico en Preprensa Digital para Medios Impresos:</strong> alistamiento de archivos, perfiles de color y planchas.</li>
          <li><strong>Técnico en Impresión Offset y Digital:</strong> operación y mantenimiento de equipos de tiraje industrial.</li>
        </ul>
        <blockquote>"Estudiar en el SENA combina aprendizaje teórico con práctica intensiva en maquinaria real y etapa productiva en empresa."</blockquote>
        <p>Consulta el cronograma oficial en el portal de inscripciones y prepara tu documento de identidad para participar en las pruebas de selección.</p>
      `
    },
    {
      id: 4,
      featured: false,
      category: 'Tecnología',
      title: 'Gestión del color CMYK y perfiles ICC en preprensa moderna',
      date: '10 de noviembre de 2026',
      readTime: '6 min de lectura',
      author: 'Laboratorio de Preprensa · CENIGRAF',
      excerpt: 'Guía práctica para evitar desviaciones cromáticas entre pantalla, prueba de contrato y tiraje offset o flexográfico.',
      tags: ['Preprensa', 'CMYK', 'GestiónColor', 'Impresión'],
      likesBase: 41,
      art: {
        bg: 'linear-gradient(135deg, #00304D 0%, #50E5F9 135%)',
        accent: '#FFFFFF',
        secondary: '#FDC300',
        label: 'LABORATORIO · PREPRENSA ICC',
        pattern: 'cmyk'
      },
      body: `
        <p class="lead">Uno de los desafíos más frecuentes en la industria gráfica es lograr que el color aprobado en el monitor del diseñador coincida fielmente con el resultado final sobre papel estucado o cartulina.</p>
        <p>En nuestro laboratorio de preprensa trabajamos bajo estándares internacionales ISO 12647 para que los aprendices dominen el flujo completo de calibración y pruebas certificadas.</p>
        <h4>Recomendaciones esenciales antes de enviar a prensa</h4>
        <ul>
          <li><strong>Calibra tu monitor:</strong> trabaja con temperatura de color D50/D65 y brillo controlado en ambiente neutro.</li>
          <li><strong>Convierte a CMYK con el perfil correcto:</strong> evita conversiones genéricas; selecciona el perfil acorde al sustrato (estucado vs. no estucado).</li>
          <li><strong>Controla la cobertura total de tinta (TAC):</strong> mantén valores recomendados (usualmente entre 280% y 300%) para evitar repinte.</li>
          <li><strong>Revisa sangrados y sobreimpresión:</strong> incluye mínimo 3 mm de sangrado y verifica textos negros en 100% K.</li>
        </ul>
        <blockquote>"Un archivo bien preparado en preprensa ahorra tiempos de máquina, papel y desperdicio de tintas en planta."</blockquote>
      `
    },
    {
      id: 5,
      featured: false,
      category: 'Industria Gráfica',
      title: 'Empaques sostenibles: tintas vegetales y ecodiseño estructural',
      date: '3 de noviembre de 2026',
      readTime: '5 min de lectura',
      author: 'Semillero de Investigación Gráfica',
      excerpt: 'Cómo el diseño estructural de packaging reduce desperdicios de cartón y abre oportunidades de innovación para empresas colombianas.',
      tags: ['Empaques', 'Sostenibilidad', 'Ecodiseño', 'IndustriaGráfica'],
      likesBase: 29,
      art: {
        bg: 'linear-gradient(135deg, #007832 0%, #00304D 100%)',
        accent: '#50E5F9',
        secondary: '#39A900',
        label: 'INVESTIGACIÓN · PACKAGING VERDE',
        pattern: 'grid'
      },
      body: `
        <p class="lead">El sector del empaque y embalaje representa hoy uno de los segmentos de mayor crecimiento en la comunicación gráfica, impulsado por el comercio electrónico y la transición ecológica.</p>
        <p>Desde el semillero de investigación de CENIGRAF, aprendices e instructores evalúan sustratos reciclables, tintas de base vegetal y troqueles inteligentes que prescinden de adhesivos innecesarios.</p>
        <h4>Ejes del ecodiseño en empaques</h4>
        <ul>
          <li><strong>Optimización de pliego:</strong> aprovechamiento máximo del formato de cartón mediante imposición eficiente.</li>
          <li><strong>Monomaterialidad:</strong> facilitar el reciclaje evitando laminados plásticos difíciles de separar.</li>
          <li><strong>Acabados responsables:</strong> barnices base agua y reemplazo progresivo de tintas con alto VOC.</li>
        </ul>
        <blockquote>"El mejor empaque es el que protege el producto con la menor huella ambiental y la mayor claridad comunicativa."</blockquote>
      `
    },
    {
      id: 6,
      featured: false,
      category: 'Formación',
      title: 'Claves para una etapa productiva exitosa en empresas gráficas',
      date: '26 de octubre de 2026',
      readTime: '4 min de lectura',
      author: 'Coordinación Etapa Productiva',
      excerpt: 'Todo lo que debes saber sobre contrato de aprendizaje, pasantía, proyecto productivo y seguimiento en SGVA.',
      tags: ['EtapaProductiva', 'Empleo', 'SGVA', 'Aprendices'],
      likesBase: 36,
      art: {
        bg: 'linear-gradient(135deg, #71277A 0%, #00304D 100%)',
        accent: '#50E5F9',
        secondary: '#FDC300',
        label: 'ORIENTACIÓN · ETAPA PRODUCTIVA',
        pattern: 'blocks'
      },
      body: `
        <p class="lead">La etapa productiva es el puente definitivo entre tu formación en CENIGRAF y el mundo laboral real de agencias, editoriales, litografías y departamentos de comunicaciones.</p>
        <p>Planearla desde el último trimestre de etapa lectiva marca la diferencia para conseguir una vinculación alineada con tu perfil técnico o tecnológico.</p>
        <h4>Alternativas disponibles</h4>
        <ul>
          <li><strong>Contrato de aprendizaje:</strong> vinculación patrocinada con apoyo de sostenimiento y afiliación a seguridad social.</li>
          <li><strong>Vínculo laboral o contractual:</strong> válido cuando desempeñas funciones directamente relacionadas con tu programa.</li>
          <li><strong>Proyecto productivo o monitoría:</strong> ideal para emprendedores con idea de negocio validada en el Centro de Desarrollo Empresarial.</li>
        </ul>
        <blockquote>"Mantén tu portafolio gráfico actualizado y registra oportunamente tus bitácoras quincenales con tu instructor de seguimiento."</blockquote>
      `
    }
  ];

  /* -------------------------------------------------------
     2. CONTENIDO PARA VENTANAS INFORMATIVAS (ACCESOS Y MENÚ)
     ------------------------------------------------------- */
  const INFO_MODAL_DATA = {
    'inscripciones': {
      kicker: 'Admisiones · SENA',
      title: 'Inscripciones y Oferta Educativa',
      html: `
        <p>Las inscripciones para programas titulados (técnicos y tecnólogos) y formación complementaria del CENIGRAF son <strong>100% gratuitas</strong> y sin intermediarios.</p>
        <ul class="info-list">
          <li><strong>Requisitos generales:</strong> documento de identidad vigente, certificado académico según nivel (9.° para técnico / 11.° y Saber 11 para tecnólogo) y correo activo.</li>
          <li><strong>Jornadas disponibles:</strong> diurna (6:00 a. m. – 12:00 m.), tarde, nocturna y fines de semana.</li>
          <li><strong>Sede principal:</strong> Cra. 32 #15-80, Bogotá D. C.</li>
        </ul>
        <div class="info-highlight">Tip: Revisa el artículo "Conoce nuestra oferta educativa 2027-I" en el blog para explorar las líneas de formación.</div>
      `
    },
    'contrato-aprendizaje': {
      kicker: 'Vinculación Empresarial · SGVA',
      title: 'Contrato de Aprendizaje',
      html: `
        <p>El contrato de aprendizaje permite a nuestros aprendices aplicar sus competencias en diseño, preprensa, impresión y multimedia dentro de empresas patrocinadoras.</p>
        <ul class="info-list">
          <li><strong>Sistema SGVA:</strong> mantén tu hoja de vida, portafolio y disponibilidad actualizados en la plataforma.</li>
          <li><strong>Apoyo de sostenimiento:</strong> regulado por ley durante fase lectiva y productiva, con cobertura en salud y ARL en etapa productiva.</li>
          <li><strong>Atención a empresas:</strong> asesoría directa para gestión de cuota regulada y publicación de vacantes del sector gráfico.</li>
        </ul>
      `
    },
    'etapa-productiva': {
      kicker: 'Seguimiento Académico',
      title: 'Etapa Productiva',
      html: `
        <p>Tiene una duración de 6 meses (864 horas) en los que consolidas tus habilidades en contexto real antes de obtener tu certificación.</p>
        <ul class="info-list">
          <li><strong>Modalidades:</strong> contrato de aprendizaje, pasantía, vínculo laboral, proyecto productivo, apoyo a unidad productiva familiar o monitoría.</li>
          <li><strong>Documentación:</strong> entrega oportuna de formato de inicio, bitácoras quincenales y evaluación final firmada por el coformador.</li>
        </ul>
      `
    },
    'certificacion': {
      kicker: 'Evaluación y Certificación',
      title: 'Certificación de Competencias Laborales',
      html: `
        <p>Si cuentas con experiencia empírica en artes gráficas, encuadernación, diseño o impresión, el SENA evalúa y certifica tus conocimientos de manera gratuita.</p>
        <ul class="info-list">
          <li><strong>Beneficios:</strong> reconocimiento oficial de tu trayectoria laboral ante empleadores y licitaciones.</li>
          <li><strong>Fases:</strong> sensibilización, inscripción, prueba de conocimiento, desempeño en sitio de trabajo y emisión del certificado.</li>
        </ul>
      `
    },
    'certificate': {
      kicker: 'Portal de Certificados',
      title: 'Descarga de Certificados y Diplomas',
      html: `
        <p>Egresados de formación titulada, cursos cortos y evaluación de competencias pueden consultar y descargar sus actas y diplomas en línea.</p>
        <ul class="info-list">
          <li>Ten a la mano tu número de documento de identidad.</li>
          <li>Verifica nombres completos y ficha antes de radicar solicitudes de corrección.</li>
          <li>Para constancias de estudio activas, solicita el documento desde la oficina de Administración Educativa.</li>
        </ul>
      `
    },
    'circulares': {
      kicker: 'Normativa y Comunicados',
      title: 'Circulares y Lineamientos Vigentes',
      html: `
        <p>Consulta los comunicados oficiales emitidos por la Dirección General SENA, la Regional Distrito Capital y la Subdirección de CENIGRAF.</p>
        <ul class="info-list">
          <li><strong>Circular de Calendario Académico 2026–2027:</strong> fechas de trimestralización y cierres evaluativos.</li>
          <li><strong>Reglamento del Aprendiz:</strong> derechos, deberes y ruta de debido proceso.</li>
          <li><strong>Lineamientos SST en Talleres:</strong> protocolo obligatorio de ingreso a áreas de máquinas.</li>
        </ul>
      `
    },
    'subdireccion': {
      kicker: 'Dirección del Centro',
      title: 'Subdirección CENIGRAF',
      html: `
        <p>La Subdirección del Centro para la Industria de la Comunicación Gráfica articula la formación profesional integral, la investigación aplicada (SENNOVA) y la relación con gremios y empresas.</p>
        <ul class="info-list">
          <li><strong>Ubicación:</strong> Cra. 32 #15-80, Regional Distrito Capital, Bogotá.</li>
          <li><strong>Atención presencial:</strong> lunes a viernes de 8:00 a. m. a 5:00 p. m.</li>
          <li><strong>Teléfono conmutador:</strong> (601) 546 1500.</li>
        </ul>
      `
    },
    'quienes-somos': {
      kicker: 'Identidad Institucional',
      title: 'Quiénes Somos · CENIGRAF',
      html: `
        <p>Somos el centro de formación del SENA especializado en la cadena de valor de la comunicación gráfica: diseño, preprensa, impresión, acabados, empaques, fotografía y medios digitales.</p>
        <p>Contamos con ambientes dotados con prensas offset y digitales, plotters de gran formato, laboratorios Mac/PC, estudio fotográfico y talleres de encuadernación.</p>
      `
    },
    'directorio': {
      kicker: 'Red Sectorial',
      title: 'Directorio Empresarial Gráfico',
      html: `
        <p>Espacio de articulación entre empresas aliadas del sector editorial, litográfico, publicitario y de empaques en Bogotá y Cundinamarca con los aprendices y egresados de CENIGRAF.</p>
      `
    },
    'biblioteca': {
      kicker: 'Sistema de Bibliotecas SENA',
      title: 'Biblioteca CENIGRAF',
      html: `
        <p>Acceso a colecciones especializadas en tipografía, historia del diseño, teoría del color, materiales papeleros, software creativo y bases de datos académicas digitales.</p>
        <ul class="info-list">
          <li>Préstamo externo para aprendices e instructores con carné o documento vigente.</li>
          <li>Salas de lectura, consulta bibliográfica y asesoría en citación APA.</li>
        </ul>
      `
    },
    'valores': {
      kicker: 'Cultura SENA',
      title: 'Nuestros Valores Institucionales',
      html: `
        <p>Promovemos la honestidad, el respeto, el compromiso, la diligencia, la justicia, la solidaridad y la creatividad responsable en cada proyecto gráfico y formato de clase.</p>
      `
    },
    'cursos-complementarios': {
      kicker: 'Formación Corta',
      title: 'Cursos Complementarios',
      html: `
        <p>Programas entre 40 y 80 horas en herramientas específicas: Illustrator, InDesign, Photoshop, fotografía de producto, serigrafía básica, encuadernación e impresión digital.</p>
      `
    },
    'bilinguismo': {
      kicker: 'Competencias Globales',
      title: 'Programa de Bilingüismo',
      html: `
        <p>Niveles de inglés técnico y comunicativo enfocados en terminología de diseño, software creativo y atención a clientes internacionales.</p>
      `
    },
    'aprendices': {
      kicker: 'Comunidad Estudiantil',
      title: 'Portal de Aprendices CENIGRAF',
      html: `
        <p>Encuentra acompañamiento de Bienestar al Aprendiz, monitorías, apoyos socioeconómicos, representatividad de voceros, semilleros SENNOVA y actividades deportivas y culturales.</p>
      `
    },
    'egresados': {
      kicker: 'Red de Egresados',
      title: 'Egresados CENIGRAF',
      html: `
        <p>Nuestros egresados lideran estudios de diseño, plantas de producción e iniciativas emprendedoras. Mantente conectado para acceder a ferias laborales, actualización tecnológica y eventos como GRAFOS.</p>
      `
    },
    'calidad': {
      kicker: 'Excelencia Operativa',
      title: 'Calidad y SIGA',
      html: `
        <p>El Sistema Integrado de Gestión y Autocontrol (SIGA) respalda la mejora continua en nuestros procesos formativos, gestión ambiental de talleres y seguridad en planta.</p>
      `
    },
    'desarrollo-empresarial': {
      kicker: 'Emprendimiento · SBDC',
      title: 'Centro de Desarrollo Empresarial',
      html: `
        <p>Asesoría para estructurar modelos de negocio en industrias creativas, prototipado de marca y postulación a convocatorias de capital semilla como Fondo Emprender.</p>
      `
    },
    'servicios-entidad': {
      kicker: 'SENA Nacional',
      title: 'Servicios de la Entidad',
      html: `
        <p>Formación gratuita, intermediación laboral, certificación por competencias, asesoría a pymes y servicios tecnológicos para fortalecer la productividad del país.</p>
      `
    },
    'ape': {
      kicker: 'Empleabilidad',
      title: 'Agencia Pública de Empleo (APE)',
      html: `
        <p>Conecta tu hoja de vida con vacantes formales de diseñador gráfico, operario de prensa, preprensista, ilustrador o realizador audiovisual en todo el país.</p>
      `
    },
    'planeta-mag': {
      kicker: 'Publicación Estudiantil',
      title: 'Revista Planeta Mag',
      html: `
        <p>Revista digital e impresa creada por aprendices para visibilizar crónicas, portafolios gráficos, entrevistas y reseñas culturales del centro.</p>
      `
    },
    'renta-joven': {
      kicker: 'Apoyo Socioeconómico',
      title: 'Renta Joven',
      html: `
        <p>Programa de transferencia monetaria condicionada para jóvenes en formación técnica y tecnológica SENA que cumplan con los requisitos de focalización y permanencia académica.</p>
      `
    }
  };

  /* -------------------------------------------------------
     3. ESTADO Y ALMACENAMIENTO LOCAL
     ------------------------------------------------------- */
  const STORAGE_KEYS = {
    theme: 'cenigraf_theme',
    saved: 'cenigraf_saved_posts',
    likes: 'cenigraf_liked_posts',
    newsletter: 'cenigraf_newsletter_email'
  };

  const state = {
    search: '',
    category: 'Todas',
    tag: '',
    currentSlide: 0,
    activeModalPostId: null,
    savedIds: loadJson(STORAGE_KEYS.saved, []),
    likedIds: loadJson(STORAGE_KEYS.likes, [])
  };

  let lastFocusedElement = null;
  let sliderTimer = null;
  let sliderPaused = false;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Ignorar si el almacenamiento está bloqueado */
    }
  }

  /* -------------------------------------------------------
     4. UTILIDADES DE INTERFAZ (TOAST, SVG ART, ESCAPE HTML)
     ------------------------------------------------------- */
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  function buildArtSvg(art) {
    const pattern = art.pattern || 'grid';
    let shapes = '';
    if (pattern === 'rings') {
      shapes = `
        <circle cx="82%" cy="28%" r="72" fill="${art.secondary}" fill-opacity="0.22"/>
        <circle cx="82%" cy="28%" r="48" stroke="${art.accent}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
        <circle cx="20%" cy="85%" r="55" fill="${art.accent}" fill-opacity="0.12"/>
      `;
    } else if (pattern === 'cmyk') {
      shapes = `
        <circle cx="72%" cy="46%" r="44" fill="#50E5F9" fill-opacity="0.48"/>
        <circle cx="82%" cy="56%" r="44" fill="#71277A" fill-opacity="0.52"/>
        <circle cx="77%" cy="35%" r="36" fill="#FDC300" fill-opacity="0.55"/>
      `;
    } else if (pattern === 'blocks') {
      shapes = `
        <rect x="64%" y="16%" width="90" height="90" rx="16" fill="${art.accent}" fill-opacity="0.16" transform="rotate(14 260 60)"/>
        <rect x="74%" y="48%" width="68" height="68" rx="12" stroke="${art.accent}" stroke-width="2" fill="none"/>
      `;
    } else {
      shapes = `
        <path d="M0 40H420M0 90H420M0 140H420M80 0V260M180 0V260M280 0V260" stroke="#FFFFFF" stroke-opacity="0.10" stroke-width="1"/>
        <circle cx="80%" cy="32%" r="56" fill="${art.accent}" fill-opacity="0.22"/>
      `;
    }

    return `
      <svg class="post-art-svg" viewBox="0 0 420 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${shapes}
      </svg>
    `;
  }

  /* -------------------------------------------------------
     5. TEMA CLARO / OSCURO
     ------------------------------------------------------- */
  function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const initial = savedTheme === 'dark' ? 'dark' : 'light';
    applyTheme(initial);

    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem(STORAGE_KEYS.theme, next);
        showToast(next === 'dark' ? 'Tema oscuro activado' : 'Tema claro activado');
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const label = document.querySelector('#theme-toggle .theme-label');
    if (label) {
      label.textContent = theme === 'dark' ? 'Modo claro' : 'Modo oscuro';
    }
  }

  /* -------------------------------------------------------
     6. SLIDER EDITORIAL
     ------------------------------------------------------- */
  function initHeroSlider() {
    const slider = document.getElementById('hero-slider');
    const slides = Array.from(document.querySelectorAll('.hero-slide'));
    const dots = Array.from(document.querySelectorAll('.hero-dot'));
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    const progressBar = document.getElementById('hero-progress-bar');

    if (!slider || slides.length === 0) return;

    function goTo(index) {
      state.currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === state.currentSlide);
      });
      dots.forEach((dot, i) => {
        const active = i === state.currentSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
      restartProgress();
    }

    function restartProgress() {
      if (!progressBar) return;
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
      void progressBar.offsetWidth;
      if (!sliderPaused) {
        progressBar.style.transition = 'width 6s linear';
        progressBar.style.width = '100%';
      }
    }

    function startTimer() {
      clearInterval(sliderTimer);
      sliderTimer = setInterval(() => {
        if (!sliderPaused) {
          goTo(state.currentSlide + 1);
        }
      }, 6000);
      restartProgress();
    }

    prevBtn?.addEventListener('click', () => {
      goTo(state.currentSlide - 1);
      startTimer();
    });

    nextBtn?.addEventListener('click', () => {
      goTo(state.currentSlide + 1);
      startTimer();
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-slide-to'));
        goTo(idx);
        startTimer();
      });
    });

    slider.addEventListener('mouseenter', () => { sliderPaused = true; });
    slider.addEventListener('mouseleave', () => {
      sliderPaused = false;
      restartProgress();
    });

    startTimer();
  }

  /* -------------------------------------------------------
     7. RENDERIZADO Y FILTROS DEL BLOG
     ------------------------------------------------------- */
  function getFilteredPosts() {
    const query = state.search.trim().toLowerCase();

    return POSTS.filter((post) => {
      if (state.category === '__saved__') {
        if (!state.savedIds.includes(post.id)) return false;
      } else if (state.category !== 'Todas' && post.category !== state.category) {
        return false;
      }

      if (state.tag && !post.tags.includes(state.tag)) {
        return false;
      }

      if (query) {
        const haystack = [
          post.title,
          post.category,
          post.excerpt,
          post.author,
          ...post.tags
        ].join(' ').toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }

  function isSaved(id) { return state.savedIds.includes(id); }
  function isLiked(id) { return state.likedIds.includes(id); }
  function getLikeCount(post) { return post.likesBase + (isLiked(post.id) ? 1 : 0); }

  function createPostCardHtml(post, asFeatured) {
    const saved = isSaved(post.id);
    const liked = isLiked(post.id);
    const tagsHtml = post.tags
      .map((tag) => `<button type="button" class="tag-chip" data-tag="${tag}">#${tag}</button>`)
      .join('');

    return `
      <article class="post-card ${asFeatured ? 'post-featured' : ''}" data-post-id="${post.id}">
        <div class="post-art" style="background: ${post.art.bg}">
          ${buildArtSvg(post.art)}
          <div class="post-art-top">
            <span class="post-badge-overlay">${asFeatured ? '★ Destacado' : post.readTime}</span>
            <button type="button"
              class="bookmark-icon-btn ${saved ? 'is-saved' : ''}"
              data-toggle-save="${post.id}"
              aria-label="${saved ? 'Quitar de guardados' : 'Guardar publicación'}"
              title="${saved ? 'Guardado' : 'Guardar para leer luego'}">
              ${saved ? '★' : '☆'}
            </button>
          </div>
          <span class="post-art-label">${post.art.label}</span>
        </div>

        <div class="post-content">
          <span class="post-category">${post.category}</span>
          <h3>${post.title}</h3>
          <p class="post-meta">
            <span>${post.date}</span>
            <span aria-hidden="true">·</span>
            <span>${post.readTime}</span>
          </p>
          <p class="post-excerpt">${post.excerpt}</p>
          <div class="post-tags">${tagsHtml}</div>
          <div class="post-card-footer">
            <button type="button" class="text-link link-button" data-open-post="${post.id}">
              ${asFeatured ? 'Leer publicación completa →' : 'Leer más →'}
            </button>
            <button type="button" class="like-mini-btn ${liked ? 'is-liked' : ''}" data-toggle-like="${post.id}" aria-pressed="${liked}">
              👏 <span>${getLikeCount(post)}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderPosts() {
    const featuredSlot = document.getElementById('featured-post-slot');
    const grid = document.getElementById('post-grid');
    const emptyState = document.getElementById('empty-state');
    const counter = document.getElementById('results-counter');
    const savedCounter = document.getElementById('saved-count');

    if (savedCounter) savedCounter.textContent = String(state.savedIds.length);

    const filtered = getFilteredPosts();

    if (counter) {
      counter.textContent = filtered.length === 1
        ? 'Mostrando 1 publicación'
        : `Mostrando ${filtered.length} publicaciones`;
    }

    if (!featuredSlot || !grid || !emptyState) return;

    if (filtered.length === 0) {
      featuredSlot.innerHTML = '';
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    const showFeaturedLayout = !state.search && state.category === 'Todas' && !state.tag && filtered[0].featured;
    if (showFeaturedLayout) {
      const [first, ...rest] = filtered;
      featuredSlot.innerHTML = createPostCardHtml(first, true);
      grid.innerHTML = rest.map((p) => createPostCardHtml(p, false)).join('');
    } else {
      featuredSlot.innerHTML = '';
      grid.innerHTML = filtered.map((p) => createPostCardHtml(p, false)).join('');
    }
  }

  function renderTagCloud() {
    const cloud = document.getElementById('tag-cloud');
    if (!cloud) return;
    const allTags = Array.from(new Set(POSTS.flatMap((p) => p.tags)));
    cloud.innerHTML = allTags
      .map((tag) => `<button type="button" class="tag-chip" data-tag="${tag}">#${tag}</button>`)
      .join('');
  }

  function updateTagBanner() {
    const banner = document.getElementById('active-tag-banner');
    const label = document.getElementById('active-tag-label');
    if (!banner || !label) return;
    if (state.tag) {
      label.textContent = `#${state.tag}`;
      banner.hidden = false;
    } else {
      banner.hidden = true;
    }
  }

  function setCategory(cat) {
    state.category = cat;
    document.querySelectorAll('#category-filters .filter-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-category') === cat);
    });
    renderPosts();
  }

  function setTag(tag) {
    state.tag = state.tag === tag ? '' : tag;
    updateTagBanner();
    renderPosts();
    document.getElementById('noticias')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function toggleSave(id) {
    if (isSaved(id)) {
      state.savedIds = state.savedIds.filter((x) => x !== id);
      showToast('Eliminado de artículos guardados');
    } else {
      state.savedIds = [...state.savedIds, id];
      showToast('Artículo guardado para leer luego ★');
    }
    saveJson(STORAGE_KEYS.saved, state.savedIds);
    renderPosts();
    if (state.activeModalPostId === id) syncModalActionState(id);
  }

  function toggleLike(id) {
    if (isLiked(id)) {
      state.likedIds = state.likedIds.filter((x) => x !== id);
    } else {
      state.likedIds = [...state.likedIds, id];
      showToast('¡Gracias por tu valoración!');
    }
    saveJson(STORAGE_KEYS.likes, state.likedIds);
    renderPosts();
    if (state.activeModalPostId === id) syncModalActionState(id);
  }

  /* -------------------------------------------------------
     8. MODALES (LECTOR DE ARTÍCULOS & VENTANA DE INFO)
     ------------------------------------------------------- */
  function openArticleModal(postId) {
    const post = POSTS.find((p) => p.id === postId);
    if (!post) return;

    lastFocusedElement = document.activeElement;
    state.activeModalPostId = post.id;

    const modal = document.getElementById('article-modal');
    const scrollBody = document.getElementById('modal-scroll-body');
    const progress = document.getElementById('modal-reading-progress');
    const artBox = document.getElementById('modal-article-art');

    document.getElementById('modal-article-category').textContent = post.category;
    document.getElementById('modal-article-title').textContent = post.title;
    document.getElementById('modal-article-date').textContent = post.date;
    document.getElementById('modal-article-readtime').textContent = post.readTime;
    document.getElementById('modal-article-author').textContent = post.author;

    artBox.style.background = post.art.bg;
    artBox.innerHTML = buildArtSvg(post.art) + `<div style="position:relative;z-index:2;padding:18px;color:#FFFFFF;font-family:var(--font-mono);font-size:.78rem;">${post.art.label}</div>`;

    document.getElementById('modal-article-tags').innerHTML = post.tags
      .map((tag) => `<button type="button" class="tag-chip" data-tag="${tag}">#${tag}</button>`)
      .join('');

    document.getElementById('modal-article-body').innerHTML = post.body;
    syncModalActionState(post.id);

    const idx = POSTS.findIndex((p) => p.id === post.id);
    const prevPost = POSTS[(idx - 1 + POSTS.length) % POSTS.length];
    const nextPost = POSTS[(idx + 1) % POSTS.length];
    const prevBtn = document.getElementById('modal-prev-post');
    const nextBtn = document.getElementById('modal-next-post');
    prevBtn.dataset.targetPost = String(prevPost.id);
    nextBtn.dataset.targetPost = String(nextPost.id);

    if (progress) progress.style.width = '0%';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (scrollBody) scrollBody.scrollTop = 0;

    document.getElementById('close-article-modal')?.focus();
  }

  function syncModalActionState(postId) {
    const post = POSTS.find((p) => p.id === postId);
    if (!post) return;

    const likeBtn = document.getElementById('modal-like-btn');
    const likeCount = document.getElementById('modal-like-count');
    const bookmarkBtn = document.getElementById('modal-bookmark-btn');
    const bookmarkLabel = document.getElementById('modal-bookmark-label');

    const liked = isLiked(postId);
    const saved = isSaved(postId);

    if (likeBtn) likeBtn.classList.toggle('is-active', liked);
    if (likeCount) likeCount.textContent = String(getLikeCount(post));
    if (bookmarkBtn) bookmarkBtn.classList.toggle('is-active', saved);
    if (bookmarkLabel) bookmarkLabel.textContent = saved ? '★ Guardado' : '☆ Guardar';
  }

  function closeArticleModal() {
    const modal = document.getElementById('article-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.activeModalPostId = null;
    document.body.style.overflow = '';
    lastFocusedElement?.focus?.();
  }

  function openInfoModal(key) {
    const info = INFO_MODAL_DATA[key];
    if (!info) return;

    lastFocusedElement = document.activeElement;
    document.getElementById('info-modal-kicker').textContent = info.kicker;
    document.getElementById('info-modal-title').textContent = info.title;
    document.getElementById('info-modal-content').innerHTML = info.html;

    const modal = document.getElementById('info-modal');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('close-info-modal')?.focus();
  }

  function closeInfoModal() {
    const modal = document.getElementById('info-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    lastFocusedElement?.focus?.();
  }

  /* -------------------------------------------------------
     9. EVENTOS DE NAVEGACIÓN, BÚSQUEDA Y FORMULARIO
     ------------------------------------------------------- */
  function initInteractions() {
    // Menú móvil
    const mobileBtn = document.getElementById('mobile-menu-button');
    const mainMenu = document.getElementById('main-menu');
    mobileBtn?.addEventListener('click', () => {
      const open = mainMenu.classList.toggle('is-open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });

    // Botón buscar del menú
    document.getElementById('nav-search-trigger')?.addEventListener('click', () => {
      const searchInput = document.getElementById('blog-search');
      document.getElementById('noticias')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => searchInput?.focus(), 350);
    });

    // Buscador en vivo
    const searchInput = document.getElementById('blog-search');
    const clearSearch = document.getElementById('clear-search');
    searchInput?.addEventListener('input', (e) => {
      state.search = e.target.value;
      if (clearSearch) clearSearch.hidden = state.search.length === 0;
      renderPosts();
    });

    clearSearch?.addEventListener('click', () => {
      state.search = '';
      if (searchInput) searchInput.value = '';
      clearSearch.hidden = true;
      renderPosts();
      searchInput?.focus();
    });

    // Filtros de categoría
    document.getElementById('category-filters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      setCategory(btn.getAttribute('data-category'));
    });

    // Limpiar etiqueta y restablecer filtros
    document.getElementById('clear-tag-btn')?.addEventListener('click', () => {
      state.tag = '';
      updateTagBanner();
      renderPosts();
    });

    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      state.search = '';
      state.tag = '';
      if (searchInput) searchInput.value = '';
      if (clearSearch) clearSearch.hidden = true;
      updateTagBanner();
      setCategory('Todas');
    });

    // Delegación global de clics en posts, etiquetas, info modals
    document.addEventListener('click', (e) => {
      const openPostEl = e.target.closest('[data-open-post]');
      if (openPostEl) {
        e.preventDefault();
        openArticleModal(Number(openPostEl.getAttribute('data-open-post')));
        return;
      }

      const saveEl = e.target.closest('[data-toggle-save]');
      if (saveEl) {
        toggleSave(Number(saveEl.getAttribute('data-toggle-save')));
        return;
      }

      const likeEl = e.target.closest('[data-toggle-like]');
      if (likeEl) {
        toggleLike(Number(likeEl.getAttribute('data-toggle-like')));
        return;
      }

      const tagEl = e.target.closest('[data-tag]');
      if (tagEl) {
        closeArticleModal();
        setTag(tagEl.getAttribute('data-tag'));
        return;
      }

      const filterCatEl = e.target.closest('[data-filter-cat]');
      if (filterCatEl) {
        e.preventDefault();
        mainMenu?.classList.remove('is-open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
        setCategory(filterCatEl.getAttribute('data-filter-cat'));
        document.getElementById('noticias')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const infoEl = e.target.closest('[data-info-key]');
      if (infoEl) {
        e.preventDefault();
        mainMenu?.classList.remove('is-open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
        openInfoModal(infoEl.getAttribute('data-info-key'));
      }
    });

    // Controles del modal de artículo
    document.getElementById('close-article-modal')?.addEventListener('click', closeArticleModal);
    document.getElementById('article-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'article-modal') closeArticleModal();
    });

    document.getElementById('modal-scroll-body')?.addEventListener('scroll', (e) => {
      const el = e.target;
      const maxScroll = el.scrollHeight - el.clientHeight;
      const pct = maxScroll > 0 ? Math.min(100, (el.scrollTop / maxScroll) * 100) : 0;
      const bar = document.getElementById('modal-reading-progress');
      if (bar) bar.style.width = `${pct}%`;
    });

    document.getElementById('modal-like-btn')?.addEventListener('click', () => {
      if (state.activeModalPostId) toggleLike(state.activeModalPostId);
    });

    document.getElementById('modal-bookmark-btn')?.addEventListener('click', () => {
      if (state.activeModalPostId) toggleSave(state.activeModalPostId);
    });

    document.getElementById('modal-share-btn')?.addEventListener('click', async () => {
      if (!state.activeModalPostId) return;
      const shareUrl = `${window.location.href.split('#')[0]}#articulo-${state.activeModalPostId}`;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        }
        showToast('Enlace del artículo copiado al portapapeles');
      } catch {
        showToast('Enlace listo para compartir');
      }
    });

    document.getElementById('modal-prev-post')?.addEventListener('click', (e) => {
      openArticleModal(Number(e.currentTarget.dataset.targetPost));
    });

    document.getElementById('modal-next-post')?.addEventListener('click', (e) => {
      openArticleModal(Number(e.currentTarget.dataset.targetPost));
    });

    // Modal informativo
    document.getElementById('close-info-modal')?.addEventListener('click', closeInfoModal);
    document.getElementById('info-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'info-modal') closeInfoModal();
    });

    // Tecla Escape para cerrar modales
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeArticleModal();
        closeInfoModal();
      }
    });

    // Boletín informativo
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const newsletterStatus = document.getElementById('newsletter-status');
    const savedEmail = localStorage.getItem(STORAGE_KEYS.newsletter);

    if (savedEmail && newsletterStatus) {
      newsletterStatus.textContent = `Suscrito con: ${savedEmail}`;
    }

    newsletterForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterEmail?.value.trim() || '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (newsletterStatus) newsletterStatus.textContent = 'Ingresa un correo electrónico válido.';
        newsletterEmail?.focus();
        return;
      }
      localStorage.setItem(STORAGE_KEYS.newsletter, email);

      if (newsletterStatus) {
        newsletterStatus.textContent =
          'Tu correo quedó registrado en esta demostración.';
      }

      newsletterForm.reset();
      showToast('Registro de demostración guardado');
    });

    // Botón volver arriba
    const backTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
      if (!backTop) return;
      backTop.hidden = window.scrollY < 420;
    }, { passive: true });

    backTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -------------------------------------------------------
     10. INICIALIZACIÓN
     ------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initHeroSlider();
    renderTagCloud();
    renderPosts();
    initInteractions();

    // Soporte de enlace directo (#articulo-N)
    const hashMatch = window.location.hash.match(/^#articulo-(\d+)$/);
    if (hashMatch) {
      openArticleModal(Number(hashMatch[1]));
    }
  });
})();
