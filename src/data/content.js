export const siteTitle = "GameDev USCO · Diseño y Desarrollo de Videojuegos";

export const nav = [
  { path: "/", label: "Presentación" },
  { path: "/inicio", label: "Inicio" },
  { path: "/desarrollo", label: "Desarrollo" },
  { path: "/cierre", label: "Cierre" },
  { path: "/recursos", label: "Recursos" },
];

export const course = {
  name: "Diseño y Desarrollo de Videojuegos",
  program: "Ingeniería de Software",
  university: "Universidad Surcolombiana",
  pitch:
    "Una asignatura propuesta para la malla curricular donde los estudiantes integran programación, arquitectura de software, diseño y trabajo en equipo para crear, probar y publicar su propio videojuego.",
};

// Los 6 pasos de la innovación educativa (producto final del seminario)
export const innovationSteps = [
  {
    title: "Problema que la innovación intenta resolver",
    text: "Didácticas emergentes: la malla de Ingeniería de Software forma en programación, arquitectura y gestión de proyectos, pero no ofrece un espacio integrador donde el estudiante aplique todo eso construyendo un producto interactivo completo, de principio a fin.",
  },
  {
    title: "¿Qué solución se propone?",
    text: "Incorporar la asignatura Diseño y Desarrollo de Videojuegos, basada en aprendizaje por proyectos (ABP), donde el estudiante recorre el ciclo completo: idea, prototipo, producción, pruebas y publicación.",
  },
  {
    title: "¿Cómo funciona esta solución?",
    text: "Equipos con roles (diseño, programación, arte/UX, producción y QA) trabajan en sprints de dos semanas con un motor de juegos, control de versiones con Git, revisiones por pares y sesiones de playtesting con usuarios reales.",
  },
  {
    title: "Indicadores de impacto y resultados",
    text: "Porcentaje de equipos que publican un juego jugable, puntaje en la rúbrica, cumplimiento de sprints, evolución de los commits, encuestas de satisfacción y nivel de dominio de competencias técnicas y blandas.",
  },
  {
    title: "Puntos fuertes de la innovación",
    text: "Integra competencias técnicas y colaborativas, motiva mediante gamificación, genera un portafolio público verificable y promueve la accesibilidad y la inclusión desde el diseño.",
  },
  {
    title: "Alcance geográfico",
    text: "Inicia en el programa de Ingeniería de Software de la Universidad Surcolombiana y es replicable en otros programas, sedes y semilleros, e incluso en jams abiertas con colegios de la región surcolombiana.",
  },
];

export const outcomes = [
  "Diseña mecánicas, niveles y un documento de diseño (GDD), justificando sus decisiones con el marco MDA.",
  "Implementa un videojuego 2D funcional aplicando game loop, física, máquinas de estado y patrones de diseño.",
  "Gestiona el proyecto con metodologías ágiles, control de versiones y revisión por pares.",
  "Evalúa y mejora su producto mediante playtesting, observación y métricas.",
  "Incorpora principios de accesibilidad e inclusión en la experiencia de juego.",
];

export const stageOrder = ["inicio", "desarrollo", "cierre"];

export const stages = {
  inicio: {
    title: "Inicio: activar y captar la atención",
    short: "Jugar para analizar, despertar la curiosidad y formar equipos.",
    duration: "Semanas 1 y 2 · 6 horas",
    summary:
      "Los estudiantes viven la experiencia antes de teorizar: juegan, analizan, se diagnostican y se organizan en equipos con roles.",
    objective:
      "Reconocer los elementos que hacen funcionar un videojuego, activar los saberes previos y conformar los equipos de trabajo.",
    activities: [
      {
        title: "Press Start: juega y desmonta",
        when: "Semana 1 · Sesión 1 (2 h)",
        mode: "Aprendizaje activo",
        text: "En parejas, los estudiantes juegan 5 minutos un microjuego de una game jam y luego lo desmontan como si fuera un sistema de software.",
        steps: [
          "Jugar un microjuego seleccionado por el docente.",
          "Registrar objetivo, reglas, retroalimentación y desafío.",
          "Compartir hallazgos en un muro colaborativo.",
        ],
        tools: ["itch.io", "Padlet"],
      },
      {
        title: "¿Qué hace divertido a un juego?",
        when: "Semana 1 · Sesión 2 (2 h)",
        mode: "Lluvia de ideas",
        text: "Nube de palabras colectiva. El docente conecta las ideas con el marco MDA (mecánicas, dinámicas y estéticas) y con el ciclo de vida del software.",
        tools: ["Mentimeter"],
      },
      {
        title: "Diagnóstico y pacto de aula",
        when: "Semana 2 (2 h)",
        mode: "Diagnóstico y organización",
        text: "Cuestionario de saberes previos, presentación de la ruta del curso como un mapa de niveles, conformación de equipos con roles y acuerdos de convivencia.",
        steps: [
          "Resolver el cuestionario diagnóstico.",
          "Explorar el mapa de niveles (módulos del curso).",
          "Elegir roles: diseño, programación, arte/UX, producción y QA.",
        ],
        tools: ["Google Forms", "GitHub Classroom"],
      },
    ],
    evidence: [
      "Ficha de análisis del microjuego.",
      "Resultados del cuestionario diagnóstico.",
      "Acta de conformación de equipos y roles.",
    ],
  },

  desarrollo: {
    title: "Desarrollo: construir en sprints",
    short: "Cinco módulos prácticos con ABP, clase invertida y pair programming.",
    duration: "Semanas 3 a 12 · 30 horas",
    summary:
      "Cada módulo combina un breve fundamento teórico, un taller guiado y un entregable que alimenta el proyecto del equipo.",
    objective:
      "Diseñar, programar y probar de forma iterativa un videojuego 2D, aplicando buenas prácticas de ingeniería de software.",
    activities: [
      {
        title: "Módulo A · Fundamentos de diseño de juegos",
        when: "Semanas 3 y 4",
        mode: "Taller de diseño",
        text: "Marco MDA, bucle central de juego y documento de diseño (GDD). Cada equipo construye un prototipo en papel y lo valida con otro equipo.",
        tools: ["Papel y cartas", "Miro", "Google Docs"],
      },
      {
        title: "Módulo B · Motor de juego y game loop",
        when: "Semanas 5 y 6",
        mode: "Live coding y pair programming",
        text: "Instalación del motor, escenas, personaje controlable, física y colisiones. El docente programa en vivo y los equipos replican en parejas rotativas.",
        tools: ["Godot", "Unity"],
      },
      {
        title: "Módulo C · Arte, audio y experiencia de usuario",
        when: "Semanas 7 y 8",
        mode: "Aprendizaje por proyectos",
        text: "Sprites, animación, diseño de niveles, sonido y game feel. Se aplican criterios de accesibilidad: contraste, subtítulos y remapeo de controles.",
        tools: ["Piskel", "Kenney Assets", "Freesound"],
      },
      {
        title: "Módulo D · Arquitectura y patrones en videojuegos",
        when: "Semanas 9 y 10",
        mode: "Clase invertida",
        text: "Los estudiantes leen en casa un capítulo corto y en clase refactorizan su código con patrones: Game Loop, State, Observer, Component y Object Pool. Se trabaja con ramas y pull requests.",
        tools: ["Git y GitHub", "Game Programming Patterns"],
      },
      {
        title: "Módulo E · Playtesting y QA iterativo",
        when: "Semanas 11 y 12",
        mode: "Evaluación formativa",
        text: "Sesiones de prueba con usuarios, observación sin intervenir, registro de errores y priorización del backlog para el sprint final.",
        tools: ["GitHub Issues", "Formularios de observación"],
      },
    ],
    evidence: [
      "Documento de diseño (GDD) versionado.",
      "Repositorio con historial de commits y pull requests.",
      "Prototipo jugable por sprint.",
      "Bitácora de playtesting y backlog priorizado.",
    ],
  },

  cierre: {
    title: "Cierre: publicar, reflexionar y evaluar",
    short: "Demo Day, post-mortem y evaluación con rúbrica, coevaluación y autoevaluación.",
    duration: "Semanas 13 a 16 · 12 horas",
    summary:
      "Los equipos pulen el producto, lo presentan públicamente, reflexionan sobre el proceso y se evalúa el aprendizaje de manera integral.",
    objective:
      "Consolidar los aprendizajes mediante la publicación del juego, la reflexión crítica del proceso y la evaluación de las competencias alcanzadas.",
    activities: [
      {
        title: "Sprint final y publicación",
        when: "Semanas 13 y 14",
        mode: "Game jam interna",
        text: "Dos semanas para corregir errores, pulir y publicar una versión jugable en itch.io con página de presentación, capturas y créditos.",
        tools: ["itch.io", "GitHub Releases"],
      },
      {
        title: "Demo Day y playtesting abierto",
        when: "Semana 15",
        mode: "Evento público",
        text: "Cada equipo presenta su juego en 5 minutos y la comunidad universitaria lo prueba y deja retroalimentación en una rúbrica rápida.",
        tools: ["Formulario de retroalimentación"],
      },
      {
        title: "Post-mortem y coevaluación",
        when: "Semana 16",
        mode: "Reflexión metacognitiva",
        text: "Cada equipo analiza qué salió bien, qué falló y qué haría distinto. Se realizan autoevaluación y coevaluación del trabajo en equipo y se entregan los resultados.",
        tools: ["Miro", "Google Forms"],
      },
    ],
    evidence: [
      "Juego publicado y jugable en línea.",
      "Presentación en el Demo Day.",
      "Informe post-mortem.",
      "Autoevaluación y coevaluación.",
    ],
  },
};

export const rubric = [
  { criterio: "Diseño del juego (mecánicas, niveles, GDD)", peso: 20, descripcion: "Coherencia del bucle central y justificación con MDA." },
  { criterio: "Calidad técnica del software", peso: 25, descripcion: "Código organizado, patrones aplicados y juego estable." },
  { criterio: "Arte, audio y experiencia de usuario", peso: 15, descripcion: "Identidad visual consistente y buen game feel." },
  { criterio: "Proceso y trabajo en equipo", peso: 15, descripcion: "Sprints cumplidos, uso de Git y colaboración efectiva." },
  { criterio: "Presentación y post-mortem", peso: 15, descripcion: "Claridad, reflexión crítica y aprendizaje demostrado." },
  { criterio: "Accesibilidad e inclusión", peso: 10, descripcion: "Opciones de contraste, controles, subtítulos y dificultad." },
];

export const resources = [
  {
    category: "Motores y herramientas",
    items: [
      { title: "Documentación de Godot", url: "https://docs.godotengine.org", desc: "Motor open source, ideal para empezar en 2D." },
      { title: "Unity Learn", url: "https://learn.unity.com", desc: "Rutas de aprendizaje oficiales y gratuitas." },
      { title: "Aprendizaje de Unreal Engine", url: "https://dev.epicgames.com/community/learning", desc: "Cursos y tutoriales de Epic Games." },
      { title: "Blender", url: "https://www.blender.org", desc: "Modelado y animación 3D gratuitos." },
    ],
  },
  {
    category: "Diseño de videojuegos",
    items: [
      { title: "MDA: A Formal Approach to Game Design", url: "https://users.cs.northwestern.edu/~hunicke/MDA.pdf", desc: "Artículo base del marco mecánicas, dinámicas y estéticas." },
      { title: "Game Maker's Toolkit", url: "https://www.youtube.com/@GMTK", desc: "Análisis de diseño en video, muy didáctico." },
      { title: "GDC Vault", url: "https://gdcvault.com", desc: "Charlas de la Game Developers Conference." },
      { title: "Extra Credits", url: "https://www.youtube.com/@ExtraCreditz", desc: "Videos sobre diseño y la industria." },
    ],
  },
  {
    category: "Programación y arquitectura",
    items: [
      { title: "Game Programming Patterns", url: "https://gameprogrammingpatterns.com", desc: "Libro gratuito en línea de Robert Nystrom." },
      { title: "CS50's Introduction to Game Development", url: "https://cs50.harvard.edu/games/", desc: "Curso de Harvard con proyectos 2D y 3D." },
      { title: "Brackeys", url: "https://www.youtube.com/@Brackeys", desc: "Tutoriales prácticos de desarrollo de juegos." },
      { title: "Pro Git (español)", url: "https://git-scm.com/book/es/v2", desc: "Libro oficial de Git, gratuito." },
    ],
  },
  {
    category: "Arte y audio",
    items: [
      { title: "Kenney Assets", url: "https://kenney.nl/assets", desc: "Miles de recursos gratuitos con licencia abierta." },
      { title: "OpenGameArt", url: "https://opengameart.org", desc: "Comunidad de arte y sonido libre." },
      { title: "Piskel", url: "https://www.piskelapp.com", desc: "Editor de pixel art en el navegador." },
      { title: "Freesound", url: "https://freesound.org", desc: "Efectos de sonido colaborativos." },
    ],
  },
  {
    category: "Publicación y comunidad",
    items: [
      { title: "itch.io", url: "https://itch.io", desc: "Plataforma para publicar juegos independientes." },
      { title: "Game jams en itch.io", url: "https://itch.io/jams", desc: "Calendario de competencias de desarrollo." },
      { title: "Global Game Jam", url: "https://globalgamejam.org", desc: "El mayor evento de creación de juegos del mundo." },
    ],
  },
  {
    category: "Accesibilidad e inclusión",
    items: [
      { title: "Game Accessibility Guidelines", url: "https://gameaccessibilityguidelines.com", desc: "Guía práctica para juegos accesibles." },
      { title: "Can I Play That?", url: "https://caniplaythat.com", desc: "Reseñas y análisis de accesibilidad en juegos." },
    ],
  },
  {
    category: "Herramientas para la clase",
    items: [
      { title: "Mentimeter", url: "https://www.mentimeter.com", desc: "Encuestas y nubes de palabras en vivo." },
      { title: "Padlet", url: "https://padlet.com", desc: "Muros colaborativos." },
      { title: "Miro", url: "https://miro.com", desc: "Pizarra colaborativa para diseño y retrospectivas." },
    ],
  },
];