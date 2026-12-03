(function () {
  var A = window.ADH = {};

  A.CONTACTO = {
    wa: '573003447971', tel: '300 344 7971',
    plataforma: 'https://educacion.adhcoaching.com/moodle45/',
    pensum: 'https://adhcoaching.com/wp-content/uploads/2026/11/Pensum-2027-_.pdf',
    redes: [
      ['Instagram', 'https://www.instagram.com/adhcoaching/'],
      ['Facebook', 'https://www.facebook.com/adhcoachingoficial'],
      ['YouTube', 'https://www.youtube.com/@adhcoaching'],
      ['TikTok', 'https://www.tiktok.com/@adhcoaching'],
      ['LinkedIn', 'https://www.linkedin.com/in/adh-coaching-0bb78238a/']
    ],
    calendario: 'https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FBogota&showPrint=0&src=MjExYjFiNGRmZGM1MGM1ZGFiNmJlMzJjOWVkZjZhMjhmM2I5YTcxYTBlN2MyOGJjNDM2MzFjMjIyYzFlODA4M0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=ZXMtdXMuY28jaG9saWRheUBncm91cC52LmNhbGVuZGFyLmdvb2dsZS5jb20&src=ZXMuY28jaG9saWRheUBncm91cC52LmNhbGVuZGFyLmdvb2dsZS5jb20&color=%238e24aa&color=%23a79b8e&color=%23a79b8e',
    videoClase: 'bgdeqc-3tg0',
    videoCertificado: 'SXPRv07Pd3I',
    matricula: 300000,
    promo: 'Matrícula con 60 % de descuento por tiempo limitado'
  };

  A.wa = function (msg) {
    return 'https://wa.me/' + A.CONTACTO.wa + '?text=' + encodeURIComponent(msg || 'Hola, quiero información sobre la Certificación Internacional en Coaching Ontológico.');
  };

  A.ALIADOS = [
    { n: 'CEL Center of Education and Leadership', rol: 'Certifica', img: 'assets/img/logos/cel.webp', url: 'https://cel.education/' },
    { n: 'Florida Global University', rol: 'Avala', img: 'assets/img/logos/florida.webp', url: 'https://floridaglobal.university/' },
    { n: 'Semply', rol: 'Aliado académico', img: 'assets/img/logos/semply.webp', url: 'semply.html', nuevo: true },
    { n: 'Secretaría de Educación de Yumbo', rol: 'Aliado', img: 'assets/img/logos/secretaria-educacion-yumbo.webp', url: 'https://www.yumbo.gov.co/educacion' },
    { n: 'Ministerio de Educación Nacional', rol: 'Aliado', img: 'assets/img/logos/ministerio-educacion.webp', url: 'https://www.mineducacion.gov.co/portal/' }
  ];

  A.CIFRAS = [[416, 'horas académicas'], [10, 'meses de formación'], [9, 'ciudades con clases presenciales'], [15, 'coaches en el equipo']];

  A.PROMOS = [
    ['assets/img/fotos/promo-1.webp', 'Grado de coaches ontológicos de ADH Coaching'],
    ['assets/img/fotos/promo-2.webp', 'Promoción de coaches graduados en auditorio universitario'],
    ['assets/img/fotos/promo-3.webp', 'Ceremonia de grado de ADH Coaching'],
    ['assets/img/fotos/promo-4.webp', 'Coaches graduados con su banda de ADH'],
    ['assets/img/fotos/promo-5.webp', 'Promoción de coaches ontológicos con globos azules y dorados'],
    ['assets/img/fotos/promo-6.webp', 'Encuentro presencial de estudiantes de ADH Coaching']
  ];

  A.DOMINIOS = [
    { k: 'lenguaje', n: 'Lenguaje', d: 'Lo que dices, lo que te dices y lo que callas. El lenguaje no solo describe la realidad: la crea. Afirmaciones, declaraciones, juicios y pedidos abren o cierran posibilidades.', ej: '«No soy bueno para hablar en público» es un juicio, no un hecho. Cambia el juicio y cambia lo posible.' },
    { k: 'emocion', n: 'Emoción', d: 'Cada emoción te predispone a ciertas acciones y te cierra otras. Aprender a reconocerlas y gestionarlas cambia lo que eres capaz de hacer.', ej: 'Desde el resentimiento no hay conversación posible; desde la aceptación, sí.' },
    { k: 'cuerpo', n: 'Cuerpo', d: 'Tu postura, tu respiración y tu tono también hablan. La corporalidad sostiene las emociones y el lenguaje, y puede ser la puerta para transformarlos.', ej: 'Un cuerpo abierto y erguido facilita la confianza que la mente todavía no tiene.' }
  ];

  A.ORDENES = [
    { n: 'Aprendizaje de primer orden', corto: 'Cambias la acción', d: 'Haces algo distinto con la misma mirada. A veces funciona; muchas veces el resultado vuelve a ser el mismo.', obs: 'El mismo observador', acc: 'Otra acción', res: 'Resultados parecidos' },
    { n: 'Aprendizaje de segundo orden', corto: 'Cambias el observador', d: 'Cambias la manera en que miras la situación: aparecen acciones que antes ni veías. Aquí trabaja el coaching ontológico.', obs: 'Un nuevo observador', acc: 'Acciones nuevas', res: 'Resultados nuevos' },
    { n: 'Aprendizaje de tercer orden', corto: 'Cambias el ser', d: 'El cambio de mirada se vuelve tu forma de estar en el mundo. Ya no aprendes una técnica: te transformas.', obs: 'Otro ser', acc: 'Otra forma de vivir', res: 'Transformación sostenible' }
  ];

  A.ENFOQUES = [
    ['Ontológico', 'Parte de la Ontología del Lenguaje: el lenguaje no solo describe la realidad, también la crea. Aprendes a observar y transformar tus propias narrativas y las de tus clientes.'],
    ['Constructivista', 'El aprendizaje es un proceso activo de construcción de significados. Desarrollas la capacidad de reinterpretar y co-construir nuevas realidades con tus clientes.'],
    ['Sistémico', 'Personas y organizaciones son partes de sistemas más amplios. Aprendes a ver patrones, relaciones y dinámicas para intervenir teniendo en cuenta el todo.']
  ];

  A.UNIDADES = [
    ['Introductorio', ['Historia general del coaching: definición y origen', 'Raíces filosóficas y precursores del coaching', 'Evolución del coaching ontológico a lo largo del tiempo']],
    ['Ontología del lenguaje', ['¿Qué es y qué hace un coach? Fundamentos filosóficos, sociológicos y antropológicos', 'Aprendizaje y enemigos del aprendizaje', 'Teoría del observador: postulados y principios; transparencia y quiebre', 'Actos lingüísticos: afirmaciones, declaraciones, juicios', 'Modelo de aprendizaje de primer, segundo y tercer orden', 'Gestión general de las emociones', 'Gestión corporal y disposiciones corporales', 'Diseño de conversaciones y coordinación de acciones']],
    ['Introducción al coaching ontológico', ['Alcances y límites del coaching ontológico y del coach', 'Pilares epistemológicos: marco constructivista, aprendizaje ontológico y perspectiva sistémica', 'Diferencias con otras disciplinas: psicología, counseling, consultoría y mentoring', 'Narrativa y discursos históricos']],
    ['Coaching ontológico', ['Matriz de indagación básica y tipos de pregunta', 'Metodología de coaching y de una sesión de coaching']],
    ['Ética y coaching ontológico', ['Competencias profesionales', 'Comportamientos observables requeridos por la FICOP', 'La ética y la deontología en la práctica profesional', 'Código de ética de la FICOP']],
    ['Prácticas y coaching ontológico', ['Declaración de la incompetencia profesional y derivación a otros profesionales', 'Proceso de coaching ontológico', 'Identificación del punto de partida, diseño de la acción, ejecución y evaluación', 'Contrato y prácticas supervisadas']],
    ['Herramientas novedosas', ['Aplicación de la inteligencia artificial en el coaching ontológico', 'Estrategias de primeros auxilios psicológicos para coaches']],
    ['Neurociencia', ['Introducción a la neurociencia']],
    ['Health coaching', ['Introducción a la nutrición moderna', 'La dieta del futuro: ayuno metabólico', 'Pilares para una salud integral']],
    ['Coaching organizacional', ['Coaching en la organización', 'Gestión del tiempo', 'Resolución de conflictos', 'Liderazgo y estilos de liderazgo', 'Coaching ejecutivo', 'Destrezas para delegar', 'Conversaciones en redes sociales y competencias gerenciales', 'Construyendo el líder-coach', 'Equipos que generan rentabilidad', 'Negociación']]
  ];

  A.HORAS = [
    [220, 'Clases por encuentro', 'Clases teóricas y prácticas.'],
    [88, 'Prácticas de coaching', 'Sesiones individuales, informes de sesión, coaching observado y transcripciones.'],
    [60, 'Actividades en plataforma', 'Clases teóricas y prácticas en la plataforma virtual.'],
    [28, 'Actividades varias', 'Webinars, proyecto social y otras actividades.'],
    [20, 'Reuniones de supervisión', 'Acompañamiento del staff sobre tu práctica.']
  ];

  A.FASES = [
    ['Fase 1', 'Recibes coaching', 'Pasas como coachee por sesiones con los distintos coaches del staff y conoces estilos diferentes.'],
    ['Fase 2', 'Coacheas entre compañeros', 'Practicas con tus compañeros, observado por los coaches, y empiezas a desarrollar tu propio estilo.'],
    ['Fase 3', 'Coacheas a terceros', 'Haces coaching a personas externas, tutorado por el staff, que te señala qué observar y mejorar.']
  ];

  A.GUIAS = [
    ['Ontológicas', 'Profundizas en el libro Ontología del Lenguaje con preguntas de comprensión y aplicación.'],
    ['Prácticas', 'Un mes de trabajo aplicando alguna de las distinciones vistas.'],
    ['De reflexión', 'Lecturas complementarias sobre las que escribes tus reflexiones.'],
    ['De autoobservación', 'Reflexionas sobre tus propios pensamientos, emociones y aprendizajes.']
  ];

  A.COMPETENCIAS = [
    ['Comunicación efectiva', 'Escuchar activamente, formular preguntas y comunicarse con claridad y empatía.', 'M4 12a8 8 0 0 1 16 0v3a3 3 0 0 1-3 3h-2v-6h5M4 12v3a3 3 0 0 0 3 3h2v-6H4'],
    ['Gestión emocional', 'Herramientas para reconocer y regular emociones propias y ajenas.', 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'],
    ['Gestión del tiempo', 'Usar el tiempo de forma inteligente para lograr tus objetivos.', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l3 2'],
    ['Observación y autoobservación', 'Capacidad para identificar patrones, creencias y comportamientos limitantes.', 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
    ['Diseño de intervenciones', 'Creación de estrategias personalizadas según el contexto y objetivos del cliente.', 'M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4'],
    ['Pensamiento sistémico', 'Comprensión de la interconexión entre los distintos ámbitos de la vida para lograr bienestar y resultados sostenibles.', 'M12 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm14 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 8v4m0 0-6 4m6-4 6 4']
  ];

  A.CAMPOS = [
    ['En la organización', 'Mejorar la comunicación interna, resolver conflictos y facilitar conversaciones difíciles en recursos humanos o al frente de equipos.'],
    ['Coaching individual', 'Acompañar a tus clientes como coach independiente a crear nuevas narrativas para alcanzar sus metas.'],
    ['En la educación', 'Diseñar y facilitar programas que promuevan el aprendizaje significativo y el pensamiento crítico.'],
    ['Liderazgo transformacional', 'Construir un estilo de liderazgo basado en la reflexión y la responsabilidad compartida.'],
    ['Transformación personal', 'Revisar tus propios patrones para decidir con más conciencia y construir relaciones más sanas.'],
    ['Bienestar y autogestión', 'Aunque no vayas a ejercer, gestionar mejor tu vida diaria, tu resiliencia y tu equilibrio.']
  ];

  A.INGRESO = ['Edad mínima: 18 años', 'Bachillerato completo', 'Ficha de inscripción y firma del reglamento interno', 'Ficha médica', 'Entrevista de admisión'];
  A.CERTIFICAR = ['80 % de asistencia a los encuentros presenciales', 'Promedio de evaluaciones aprobadas', 'Guías de estudio y tareas complementarias', 'Sesiones de coaching', 'Cuotas al día'];

  A.VALORES = [
    ['Integridad', 'Actuar con coherencia, ética y transparencia en todo momento.'],
    ['Empatía', 'Conectarse genuinamente con las emociones y realidades de los demás.'],
    ['Responsabilidad social', 'Comprometerse con el bienestar y desarrollo de la comunidad.'],
    ['Creatividad', 'Buscar soluciones innovadoras y flexibles en el proceso de coaching.'],
    ['Excelencia', 'Mejorar continuamente para brindar el más alto nivel profesional.'],
    ['Inclusión', 'Valorar y respetar la diversidad, creando espacios equitativos para todos.']
  ];

  A.SEDES = [
    ['Barranquilla', 10.9939, -74.7926], ['Bucaramanga', 7.1670, -73.1047], ['Medellín', 6.2697, -75.6026],
    ['Manizales', 5.0744, -75.5081], ['Pereira', 4.8143, -75.6947], ['Bogotá', 4.6534, -74.0836],
    ['Tuluá', 4.0857, -76.1973], ['Cali', 3.4108, -76.5812], ['Neiva', 2.9257, -75.2894]
  ];

  A.COACHES = [
    { k: 'ruben', n: 'Rubén Carrano', r: 'CEO · Director General', b: ['Senior Coach Ontológico · FICOP #2850', 'PCC Professional Certified Coach · ICF', 'Máster en neurociencias · Instituto CICP', 'Empresario', 'Conferencista'] },
    { k: 'lucy', n: 'Lucy Correa', r: 'Coach · Mentora', b: ['Coach Ontológico · FICOP #8694', 'Terapeuta holística', 'Diplomado en inteligencia emocional, relacional y salud mental', 'Diplomado en biodescodificación', 'Diplomado en constelaciones familiares', 'Tecnóloga en gestión de empresas y mercadeo'] },
    { k: 'alejandro', n: 'Alejandro López', r: 'Coach · Mentor', b: ['Coach Ontológico · FICOP #8710', 'Psicólogo', 'Diplomado en formación especializada en talento humano', 'Diplomado en implementación de estrategias operativas para el logro de resultados'] },
    { k: 'sonia', n: 'Sonia García', r: 'Coach · Mentora', b: ['Coach Ontológico', 'Profesional en administración de empresas', 'Diplomado en PNL', 'Diplomado en alta gerencia', 'Diplomado en coaching organizacional', 'Diplomado en neuropsicología'] },
    { k: 'william', n: 'William Sánchez', r: 'Coach · Mentor', b: ['Coach Ontológico', 'Tecnólogo en control de calidad de alimentos', 'Técnico en cooperativismo y economía solidaria', 'Empresario', 'Conferencista'] },
    { k: 'marysel', n: 'Marysel Arango', r: 'Coach · Mentora', b: ['Coach Ontológico', 'Ingeniera industrial', 'Consultora organizacional', 'Coach espiritual', 'Terapeuta holística'] },
    { k: 'janneth', n: 'Janneth Patiño', r: 'Coach · Mentora', b: ['Coach Ontológico', 'Profesional en mercadeo y publicidad', 'Diplomado en coaching gerencial', 'Diplomado en coaching empresarial'] },
    { k: 'marcela-gil', n: 'Marcela Gil Ortiz', r: 'Coach · Mentora', b: ['Coach Ontológico', 'Psicóloga', 'Especialista en gerencia de talento humano', 'Diplomado en arteterapia', 'Diplomado en gestión del cambio', 'Diplomado en habilidades gerenciales'] },
    { k: 'camila', n: 'Camila Palacio', r: 'Coach · Mentora', b: ['Coach Ontológico', 'Psicóloga clínica', 'Magíster en desarrollo infantil'] },
    { k: 'gloria', n: 'Gloria Vargas', r: 'Coach · Mentora', b: ['Coach Ontológico · FICOP #8695', 'Contadora pública', 'Directora financiera', '15 años liderando procesos contables, financieros y tributarios en organizaciones'] },
    { k: 'astryd', n: 'Astryd Robles', r: 'Coach · Mentora', b: ['Coach Ontológico', 'Fisioterapeuta', 'Especialista en actividad física terapéutica', 'Diplomados en coaching personal y organizacional, meditación y mindfulness, y gestión de calidad en salud', 'Licensed Practitioner of Neuro-Linguistic Programming', 'Asesora de imagen'] },
    { k: 'pablo', n: 'Pablo Zuluaga', r: 'Coach · Mentor', b: ['Diseñador visual', 'Especialista en gerencia de publicidad', 'Terapeuta emocional'] },
    { k: 'marcela-rod', n: 'Marcela Rodríguez', r: 'Coach · Mentora', b: ['Coach Ontológico', 'Abogada · Especialista en derecho público', 'Coach speaker en sexualidad consciente', 'Certificada en programas de liderazgo', 'Consteladora familiar en formación'] },
    { k: 'jhon', n: 'Jhon Montaña', r: 'Coach · Mentor', b: ['Coach Ontológico', 'Empresario', 'Inversionista', 'Certificado en programas de liderazgo', 'Certificación en improvisación teatral'] },
    { k: 'yuveli', n: 'Yuveli Jiménez', r: 'Directora de Admisiones y Operaciones Comerciales', b: ['Coach Ontológico', 'Técnica en mercadeo y ventas', 'Formación en atención al cliente', 'Certificación de bootcamp en inteligencia artificial'] }
  ];

  A.PARA_TI = [
    'Tengo una meta que todavía no he definido con claridad',
    'Quiero transformarme en lo personal y en lo profesional',
    'Busco una oportunidad para construir mi futuro',
    'Siento que estoy estancado en alguna parte de mi vida',
    'Quiero descubrir el propósito de mi vida',
    'Aspiro a obtener más y mejores resultados'
  ];

  A.FAQ = [
    ['¿Cuánto dura la formación?', 'La certificación dura 10 meses, con un total de 416 horas académicas. Todo el contenido de los módulos está disponible en la plataforma educativa desde el primer día. Las sesiones de coaching personales se agendan directamente con tu coach tutor, de manera flexible.'],
    ['¿Cuál es el formato?', 'Presencial y virtual 100 % en vivo: no son videos pregrabados, todas las clases tienen interacción en tiempo real. La formación presencial se dicta en Bogotá, Cali, Bucaramanga, Medellín, Neiva, Manizales, Pereira, Tuluá y Barranquilla, y todos los estudiantes pueden asistir a las clases presenciales y virtuales sin restricciones.'],
    ['¿Cómo puedo pagar?', 'Opción 1: pago de contado con beneficios especiales. Opción 2: diez cuotas mensuales sin intereses. Para reservar tu cupo solo abonas la matrícula de $300.000 COP. Aceptamos tarjetas débito y crédito, transferencias, PSE y otros medios.'],
    ['¿Quién puede hacer este programa?', 'Cualquier persona que quiera aprender coaching ontológico. No se requieren conocimientos previos: solo actitud de aprendizaje y compromiso. Debes ser mayor de 18 años y tener el bachillerato completo.'],
    ['Si pago a plazos, ¿tengo acceso desde el primer día?', '¡Sí! Accedes a todos los módulos desde el primer momento y puedes asistir a las clases presenciales y virtuales, sesiones de coaching y acompañamiento personalizado sin restricciones. El certificado con aval de Florida Global University se entrega al finalizar y aprobar la formación.'],
    ['¿Quién otorga el certificado?', 'ADH Coaching y CEL Center of Education and Leadership, con el aval de Florida Global University (vigente de febrero de 2026 a febrero de 2030). Es un certificado digital con código QR verificable y firma electrónica. De forma opcional, y con costo adicional, puedes pedir el certificado internacional apostillado por La Haya.'],
    ['¿Qué tiene que ver Semply con ADH?', 'Semply es nuestro aliado académico. Con la alianza, la comunidad ADH tiene 20 % de descuento en el Técnico Laboral en Marketing Digital e Inteligencia Artificial de Semply, y el programa de coaching ontológico cuenta con registro ante la Secretaría de Educación de Yumbo.']
  ];

  A.SEMPLY = {
    web: 'https://semply.edu.co/', instagram: 'https://www.instagram.com/semplyedu/', wa: '573188888328',
    programa: 'Técnico Laboral en Marketing Digital e Inteligencia Artificial',
    datos: [['1.200', 'horas'], ['12', 'módulos'], ['2', 'semestres'], ['100 %', 'virtual']],
    registro: 'Res. 1200.3.2-0496 de 2026',
    coaching: { nombre: 'Conocimientos Académicos en Coaching Ontológico', registro: 'Resolución 1200.3.2-1695 del 24 de noviembre de 2026' },
    descuento: 20,
    modulos: [
      ['Fundamentos de Marketing', 1, 'Mercado, cliente, propuesta de valor y las bases para decidir con criterio.'],
      ['Comunicación Digital', 1, 'Mensajes claros para cada canal, tono de marca y escritura para pantallas.'],
      ['Herramientas Digitales', 1, 'Las herramientas de trabajo del día a día: diseño, gestión y productividad.'],
      ['Marketing Digital', 1, 'Embudos, canales y estrategia para vender en internet.'],
      ['Gestión de Redes Sociales', 1, 'Calendario, comunidad y métricas para que las redes trabajen por el negocio.'],
      ['Creación de Contenidos Digitales', 1, 'Foto, video corto, copy y diseño para piezas que la gente sí mira.'],
      ['Publicidad Digital', 2, 'Campañas en Meta y Google con presupuesto real y resultados medibles.'],
      ['SEO y Posicionamiento Web', 2, 'Que te encuentren en Google, en el mapa y en las respuestas de la IA.'],
      ['Analítica de Marketing Digital', 2, 'Leer los datos, armar tableros y tomar decisiones con ellos.'],
      ['Comercio Electrónico', 2, 'Tiendas en línea, catálogos, pagos y logística para vender por internet.'],
      ['Inteligencia Artificial Aplicada al Marketing', 2, 'De usar ChatGPT a operar un sistema de marketing con IA.'],
      ['Proyecto Integrador', 2, 'Un proyecto real de principio a fin que se sustenta ante el equipo docente.']
    ]
  };
})();
