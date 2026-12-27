const common$7 = {
  on: "activado",
  off: "desactivado",
  cancel: "cancelar",
  save: "guardar",
  close: "cerrar",
  back: "volver",
  next: "siguiente",
  finish: "finalizar",
  saving: "guardando...",
  copy: "copiar",
  "delete": "eliminar",
  hide: "ocultar",
  show: "mostrar",
  search: "buscar",
  tokens: "tokens",
  restarting: "reiniciando…",
  add: "agregar",
  errorDetail: "Detalle: {{detail}}",
  "continue": "continuar"
};
const commandBar$7 = {
  free: "libre",
  skill: "/skill",
  quick: "rápido",
  placeholder: "Escribe un comando",
  placeholderBusy: "Ada está trabajando...",
  placeholderBlocked: "Ada te necesita...",
  send: "enviar",
  busyNote: "Ada está usando una herramienta. Ponlo en cola o pulsa pausa.",
  blockedNote: "Se necesita aprobación."
};
const blockedBanner$7 = {
  needsYou: "te necesita"
};
const costHud$7 = {
  spendCap: "Límite de gasto",
  none: "ninguno",
  usd: "USD",
  off: "(desactivado)",
  thisSession: "{{usd}} en esta sesión",
  thisSessionWithCap: "{{usd}} en esta sesión / {{cap}}",
  audioTokens: "tokens de audio: {{input}} de entrada · {{output}} de salida",
  overCap: "Superaste el límite de gasto: es hora de terminar.",
  nearCap: "Te acercas al límite de gasto.",
  lastSession: "Última sesión: {{usd}}",
  noSession: "No hay ninguna sesión de voz activa.",
  compactTitle: "{{count}} tokens de audio de voz en esta sesión",
  tok: "tok"
};
const badge$7 = {
  idle: "en reposo",
  thinking: "trabajando",
  working: "trabajando",
  waiting: "esperando",
  blocked: "te necesita",
  success: "terminó",
  ghost: "se fue",
  compacting: "compactando",
  looping: "en bucle",
  typing: "tu borrador"
};
const agentControl$7 = {
  deliveryPaused: "mensajes en cola retenidos (toda la planta)",
  halting: "deteniendo tras este paso…",
  steersQueued: "{{count}} notas en espera",
  steerPlaceholder: "envía una nota a este agente… (llega como contexto en su próximo turno; no se escribe nada en su terminal)",
  steer: "guiar",
  flashResumed: "herramientas permitidas de nuevo",
  flashPaused: "herramientas bloqueadas desde la próxima llamada",
  flashHalt: "se detendrá tras el paso actual",
  flashSteer: "nota en cola, llega en su próximo turno",
  allowTools: "permitir herramientas",
  allowToolsTip: "Devuélvele sus herramientas. El agente conserva su sesión y sigue donde se detuvo.",
  allowToolsAria: "Permitir herramientas de nuevo",
  blockTools: "bloquear herramientas",
  blockToolsTip: "El agente sigue pensando y hablando contigo, pero no puede leer, escribir ni ejecutar nada hasta que lo vuelvas a permitir. Es inmediato y reversible.",
  blockToolsAria: "Impedir que este agente use herramientas",
  stopAfterStep: "detener tras este paso",
  stopAfterStepTip: "Deja que termine el paso en curso y luego se detenga. El proceso y su sesión siguen activos, así que Reiniciar y Continuar pueden retomarlo. Para terminar el proceso de inmediato, usa la X.",
  stopAfterStepAria: "Detener este agente tras el paso actual",
  steerTip: "Le entrega al agente una nota en su próximo cambio de turno. No interrumpe lo que está haciendo y no se escribe nada en su terminal.",
  steerAria: "Enviar una nota a este agente"
};
const agentCard$7 = {
  boss: "JEFE",
  contextTitle: "Contexto: {{used}} / {{limit}} tokens ({{pct}}%)",
  contextGaugeTitle: "Indicador de contexto: se llena cuando el agente informa actividad",
  doingTasks: "trabajando en {{count}} tarea (haz clic para abrir)",
  doingTasksPlural: "trabajando en {{count}} tareas (haz clic para abrir)",
  editNote: "Editar nota privada",
  addNote: "Agregar nota privada",
  editNoteAria: "Editar la nota de {{name}}",
  noteAria: "Nota de {{name}}"
};
const askMe$7 = {
  emptyTitle: "Nada requiere tu atención ahora. 🌿",
  emptySub: "Cuando el equipo bloquea una tarea a la espera de tu aporte, ya sea una pregunta que responder o un pendiente que solo tú puedes hacer, aparece aquí y en el tablero PREGÚNTAME de la planta.",
  openDetail: "abrir el detalle completo de la tarea",
  dismissTitle: "descartar: quitarlo del tablero PREGÚNTAME sin responder (se conserva el historial)",
  dismissAria: "descartar esta pregunta",
  answerPlaceholder: "Tu respuesta, o 'hecho' con el resultado… (Ctrl+Enter para enviar)",
  sending: "enviando…",
  respond: "responder y desbloquear",
  viewAnswers: "VER {{count}} RESPUESTA ANTERIOR",
  viewAnswersPlural: "VER {{count}} RESPUESTAS ANTERIORES",
  viewAnswersHistory: "abrir el detalle de la tarea con todo el historial de preguntas y respuestas",
  blockingDownstream: "BLOQUEA {{count}} TAREA DEPENDIENTE",
  blockingDownstreamPlural: "BLOQUEA {{count}} TAREAS DEPENDIENTES",
  more: "… +{{count}} más",
  kind: {
    choose: "ELEGIR",
    question: "PREGUNTA"
  },
  pickAny: "ELIGE UNA O MÁS",
  asked: "preguntó {{when}}",
  recommended: "RECOMENDADA",
  notePlaceholder: "Otra cosa, o una nota (opcional)… (Ctrl+Enter para enviar)",
  answerWith: "responder: {{choice}}",
  pickFirst: "elige una opción o escribe una nota",
  answered: "RESPONDIDA",
  answeredAt: "respondida {{when}}",
  notSent: "sin enviar",
  gone: "La pregunta cambió o se cerró mientras escribías.",
  goneKept: "Lo que escribiste, para copiarlo si aún lo necesitas:",
  failed: "Tu respuesta sigue en el cuadro. Inténtalo de nuevo."
};
const agentMenu$7 = {
  open: "Abrir",
  message: "Enviar mensaje",
  pauseTools: "Pausar herramientas",
  resumeTools: "Reanudar herramientas",
  hold: "Reservar 1:1",
  release: "Liberar 1:1",
  rename: "Cambiar nombre",
  addNote: "Agregar nota",
  editNote: "Editar nota",
  archive: "Archivar"
};
const agentRow$7 = {
  crashed: "FALLÓ",
  stopped: "SE DETUVO",
  finished: "TERMINÓ",
  noProject: "SIN PROYECTO",
  contextTitle: "Contexto: {{pct}}% de la ventana",
  noSession: "sin sesión",
  oneOnOne: "Tuyo en 1:1, el orquestador no lo toca"
};
const agentStrip$7 = {
  privateNote: "NOTA PRIVADA · {{name}}",
  done: "Listo",
  closeNoteEditor: "Cerrar el editor de notas",
  notePlaceholder: "una línea por viñeta…",
  oneLineOneBullet: "una línea = una viñeta · esc para cerrar",
  addAgent: "agregar agente",
  restoringTitle: "Los agentes de tu sesión anterior se están relanzando con sus ids originales, para que la memoria y las bandejas de entrada se vuelvan a conectar.",
  restoreTitle: "Sesión anterior: {{names}}",
  restoringTeam: "restaurando tu equipo…",
  restoreTeam: "restaurar equipo ({{count}}) ▴",
  previousSession: "sesión anterior",
  restorable: "{{name}}: se puede restaurar desde la última sesión",
  dismiss: "Descartar a {{name}}: sale para siempre de la lista de restauración",
  dismissAria: "Descartar a {{name}}",
  restoreAll: "restaurar todos ({{count}})"
};
const sidebar$7 = {
  terminal: "terminal",
  history: "historial",
  git: "git",
  messages: "mensajes",
  traces: "trazas"
};
const toolWaterfall$7 = {
  fresh: "nuevos {{tokens}}t",
  cache: "caché {{tokens}}t ({{pct}}%)",
  total: "{{tokens}}t en total",
  noTelemetry: "aún no hay telemetría en vivo: inicia o reinicia este agente para instrumentarlo",
  empty: "Aún no se capturó ninguna llamada a herramientas. Cada herramienta que ejecuta el agente aparece aquí con su duración real.",
  barOk: "{{tool}} · {{ms}}ms · correcto",
  barFailed: "{{tool}} · {{ms}}ms · falló"
};
const agentDetail$7 = {
  open: "abrir",
  opening: "...",
  ok: "ok",
  err: "error",
  inFullscreen: "En modo enfoque",
  fullscreenDesc: "Esta terminal está abierta en modo enfoque. Pulsa Esc o sal del modo enfoque para traerla de vuelta aquí.",
  noPty: "Sin PTY",
  noPtyDesc: 'Este agente no tiene una terminal activa. Crea un agente con "agregar agente" para usar la pestaña de terminal.',
  killConfirm: "¿Cerrar a {{name}}? El proceso PTY terminará y el agente se archivará (queda en el historial, fuera de la planta). Se conserva cualquier carpeta de trabajo con cambios sin commit.",
  ideTip: "Abrir el IDE: explora y edita archivos en {{project}}, y ve los cambios sin commit como un diff.",
  terminalTip: "Abre la app de terminal de tu sistema en {{cwd}}: una shell normal en la carpeta de este agente, aparte de la terminal del propio agente.",
  openIde: "Abrir el IDE",
  ide: "IDE",
  openTerminalAria: "Abrir una terminal del sistema en la carpeta de este agente"
};
const settingsHero$7 = {
  sponsoredBy: "Patrocinado por",
  visit: "visitar",
  whatsNew: "novedades",
  whatsNewTitle: "Mostrar las notas de la versión de la última actualización que se te anunció",
  starOnGitHub: "dar estrella en GitHub",
  reportProblem: "informar un problema",
  fullChangelog: "registro de cambios completo →",
  announcement: "Anuncio",
  proLaunch: "La v0.5.0 llega con Munder Difflin Pro.",
  proCommunityFree: "La versión Community sigue siendo gratuita y abierta, y seguirá recibiendo actualizaciones.",
  proParagraph: "Pro trae nuevas funciones e integraciones, con más novedades a lo largo del año, y siempre va un paso por delante de Community. Es para usuarios avanzados que quieren sacar todo el potencial de los agentes de programación y de los entornos que los ejecutan. La hoja de ruta de Pro también incluye una app móvil.",
  foundersWallTitle: "¿Estás en el muro de fundadores?",
  foundersWallBody: "Un mes de Munder Difflin Pro gratis y luego un 50% de descuento en el plan anual. Para las primeras 100 personas del muro.",
  seeTheWall: "ver el muro",
  joinDiscord: "unirse a Discord",
  account: {
    signedInAs: "Sesión iniciada como {{email}}",
    allowance: "Pro gratis este mes: {{used}} de {{tokens}} tokens usados. Se reinicia el {{date}}.",
    allowanceSpent: "Ya usaste todo el Pro gratis de este mes. Vuelve el {{date}}.",
    signedIn: "Sesión iniciada en esta máquina"
  },
  plans: {
    title: "Lo que añaden los planes de pago",
    pro: "PRO desbloquea el espacio de trabajo profesional para una persona: la suite de escritorio completa y todas las funciones individuales, con una sola clave de licencia.",
    teams: "TEAMS reúne los clones de todo el equipo en una sola planta: mensajería cifrada entre máquinas, puestos por invitación y una consola para gestionarlo todo.",
    cta: "Ver los planes en el sitio web"
  }
};
const rail$7 = {
  addAgent: "Agregar un agente",
  agents: "Agentes",
  collapse: "Contraer la barra lateral",
  company: "Empresa",
  dashboard: "Panel",
  expand: "Expandir la barra lateral",
  inbox: "Bandeja de entrada",
  memory: "Memoria",
  newTask: "Nueva tarea",
  org: "Organización",
  projects: "Proyectos",
  requests: "Solicitudes",
  tasks: "Tareas",
  team: "Equipo",
  title: "Navegación",
  unassigned: "Sin asignar",
  work: "Trabajo"
};
const org$7 = {
  active: "Activos",
  chart: "Organigrama",
  list: "Lista",
  colAgent: "Agente",
  colRole: "Rol",
  colModel: "Modelo",
  colStatus: "Estado"
};
const officeTheme$7 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "Un equipo docente mágico trabajando"
    },
    "open-seas": {
      name: "One Fragment",
      description: "Una tripulación en un barco de madera"
    },
    playroom: {
      name: "Toy Tale",
      description: "Un equipo de juguetes trabajando"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "Un equipo bajo luces de neón"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "Un equipo en la oficina ejecutiva"
    },
    "hacker-house": {
      name: "South of Market",
      description: "Una startup en una casa compartida"
    }
  },
  title: "Tema de la oficina",
  notRead: "No se pudo leer el tema de esta oficina. Vuelve a abrir Ajustes para intentarlo de nuevo.",
  forProject: "La planta de {{project}}. Cada proyecto tiene la suya.",
  current: "actual",
  onSave: "cambia al guardar",
  on: "Activado",
  off: "Desactivado",
  keepsAgents: "Al guardar, todos los agentes pasan a {{label}}. Los nombres, la memoria y el trabajo se mantienen; solo cambia el aspecto."
};
const settings$7 = {
  billing: {
    title: "Planes",
    period: "Periodo de facturación",
    monthly: "Mensual",
    perMonth: "al mes",
    perYear: "al año",
    perSeatMonth: "por puesto al mes",
    perSeatYear: "por puesto al año",
    current: "Tu plan",
    priceLater: "Precio en nuestro sitio web",
    comingSoon: "Próximamente",
    plan: {
      free: {
        name: "Gratis",
        blurb: "Funciones Pro hasta la cuota mensual gratuita de tokens."
      },
      pro: {
        name: "Pro",
        blurb: "Todas las funciones Pro, sin límite de tokens."
      },
      cloud: {
        name: "Max",
        blurb: "Pro incluido, y tu oficina en su propia máquina que nunca se apaga."
      },
      teams: {
        name: "Teams",
        blurb: "Pro para cada puesto, un administrador y sandboxes de equipo de cualquier tamaño."
      }
    },
    alwaysOn: "Un agente siempre encendido",
    mobile: "App móvil",
    size: {
      words: "{{cpus}} CPU, {{memory}} de memoria, {{disk}} GB de disco"
    },
    opened: "Abierto en tu navegador. Cuando vuelvas, tu plan se actualiza aquí.",
    dashboard: "Abrir el panel de facturación",
    manageOpened: "La facturación está abierta en tu navegador. Allí cambias tu tarjeta, pasas de mensual a anual o al revés, o cancelas.",
    plusTax: "Los precios no incluyen impuestos, que se suman donde correspondan.",
    notOpened: "No se pudo abrir tu navegador.",
    endsAt: "Pagado hasta el {{date}}.",
    cancelAtEnd: "Tu Cloud Office se detiene el {{date}}. Pro sigue activo hasta entonces.",
    grandfathered: "Renuevas al precio que pagaste la primera vez.",
    teams: {
      setUp: "Crear un equipo"
    }
  },
  codexFolders: {
    title: "Carpetas de Codex que permitiste",
    desc: "Un agente de Codex en una de estas carpetas ejecuta los hooks, servidores MCP y reglas propios de la carpeta. Retira el permiso para impedirlo a partir de su próximo inicio.",
    withdraw: "retirar",
    empty: "Ninguna. Un agente de Codex cuya carpeta tiene su propia configuración de Codex espera tu visto bueno antes de iniciarse.",
    waitingTitle: "Esperando tu visto bueno",
    waitingDesc: "Un agente temporal, o un agente contratado por voz, intentó iniciarse en estas carpetas. No tiene una pantalla donde preguntarte, así que no se inició. Permite una carpeta solo si confías en su repositorio.",
    allow: "permitir"
  },
  title: "AJUSTES",
  changeHomeTitle: "CAMBIAR CARPETA PRINCIPAL",
  resetTitle: "¿RESTABLECER TODO?",
  close: "Cerrar",
  save: "Guardar",
  change: "cambiar...",
  apply: "aplicando...",
  moveAndRestart: "mover y reiniciar",
  switchAndRestart: "cambiar y reiniciar",
  resetting: "restableciendo...",
  eraseEverything: "borrar todo y reiniciar",
  nav: {
    general: "General",
    theme: "Tema",
    prerequisites: "Requisitos previos",
    agentsModels: "Agentes y modelos",
    cloudOffice: "Cloud Office",
    billing: "Facturación",
    autonomyBudgets: "Autonomía y presupuestos",
    connections: "Conexiones",
    voice: "Voz del orquestador",
    dictation: "Dictado y reuniones",
    memoryKnowledge: "Memoria y conocimiento",
    keysSecrets: "Claves y secretos",
    developer: "Desarrollador"
  },
  developer: {
    cloud: {
      title: "Cloud Office (desarrollo)",
      connect: "Conectar a un daemon local",
      connectDesc: "Muestra la sección Cloud Office conectada a un daemon de esta computadora. Solo para compilaciones desde el código fuente.",
      address: "Dirección",
      key: "Clave",
      connected: "Conectado al daemon local, {{n}} agentes",
      nothing: "No hay nada escuchando en esa dirección."
    }
  },
  changeHome: {
    newHome: "Nueva carpeta principal",
    moveTitle: "Mover los datos existentes (recomendado)",
    moveDesc: "Copia la colmena de esta instalación (cada agente, memoria y tarea) y el palacio de memoria semántica a la nueva carpeta. La carpeta anterior queda intacta como copia de seguridad que puedes borrar más tarde.",
    freshTitle: "Empezar de cero",
    freshDesc: "Apunta la instalación a la nueva carpeta (vacía). Tus datos actuales se quedan en la carpeta anterior, sin usarse."
  },
  resetConfirm: {
    body: "Esto borra para siempre todas las memorias de {{godName}} y toda la colmena, y no se puede deshacer. Las sesiones en curso se cerrarán y la app se volverá a abrir en la configuración inicial. ¿Quieres continuar?"
  },
  general: {
    homeFolder: "Carpeta principal",
    openLastHive: "Saltar el selector de configuración al abrir",
    openLastHiveDesc: "Vuelve a abrir esta carpeta directamente en lugar de preguntar qué configuración abrir. Actívalo en una máquina sin nadie delante, donde el selector bloquearía todo hasta que alguien haga clic.",
    environment: "Entorno",
    keepAwake: "Mantener el Mac despierto mientras trabajan los agentes",
    keepAwakeDesc: "Evita que la pantalla entre en reposo para que las programaciones y las terminales se ejecuten a tiempo. Gasta batería: mejor con el cargador conectado.",
    keepAgentOrder: "Mantener mi orden de agentes",
    keepAgentOrderInfo: "Desactivado: la barra lateral pone arriba los agentes que usaste más recientemente. Activado: el orden se queda como lo dejaste. Arrastra el asa bajo la imagen de un agente para moverlo dentro de su proyecto, o arrastra el nombre de un proyecto para mover el proyecto entero. Subir y Bajar en el menú de la fila también sirven. Se aplica al pulsar Guardar.",
    remainingQuota: "Cuota restante",
    quotaDesktop: "Mostrar en el escritorio",
    quotaMobile: "Mostrar en el móvil",
    resetQuota: "Restablecer la posición del widget",
    moveQuota: "Arrastra o usa las flechas para moverlo",
    hideQuota: "Ocultar el widget de cuota hasta que se reactive en General",
    sidebarGroupByProject: "Agrupar agentes por proyecto",
    sidebarGroupByProjectInfo: "Desactiva esta opción para ver una sola lista. El orquestador sigue primero y las asignaciones se mantienen.",
    sidebarAgentsNotesOnly: "La barra lateral muestra solo agentes y notas",
    sidebarAgentsNotesOnlyInfo: "Activado: cada agente de la barra lateral muestra su nombre, estado y nota, sin la línea Pregúntame ni tareas. Las preguntas siguen esperando bajo la campana, arriba a la derecha.",
    simpleMode: "Explicar las cosas de forma sencilla",
    simpleModeDesc: "Los agentes te informan en lenguaje llano en lugar de jerga técnica.",
    graphics: "Gráficos",
    graphicsDesc: "Cómo dibuja la app las terminales y la planta. Auto usa la tarjeta gráfica (GPU) cuando funciona y el procesador (CPU) cuando no. Elige CPU solo si la planta o las terminales se quedan en blanco o parpadean. Se aplica desde el próximo inicio.",
    notifications: "Notificaciones",
    desktopNotifications: "Notificaciones de escritorio",
    desktopNotificationsDesc: "Avisos nativos cuando un agente termina o necesita tu respuesta.",
    maintenance: "Mantenimiento",
    autoCompact: "Compactación automática programada",
    autoCompactDesc: "Compacta un agente cuando su contexto supera el umbral, al terminar su turno. Un motor que no informa el número de tokens se compacta con un temporizador. Activado de forma predeterminada. Configura el umbral y el temporizador en Automatizaciones (Disparadores en Classic).",
    autoUpdate: "Actualización automática",
    autoUpdateDesc: "Busca versiones en GitHub y descarga las actualizaciones en segundo plano; tú eliges cuándo reiniciar. Nunca se reinicia por su cuenta.",
    telemetry: "Datos de uso",
    telemetryRequired: "Obligatorio",
    language: "Idioma",
    languageDesc: "Elige el idioma de la interfaz de la app. El inglés es el predeterminado.",
    dangerZone: "ZONA DE PELIGRO",
    dangerDesc: "Restablecer borra las memorias de {{godName}}, toda la colmena (cada agente, mensaje, tarea y el tablero), el palacio de memoria semántica y todos los ajustes, y luego te lleva de vuelta a la configuración inicial.",
    resetStartOver: "restablecer y empezar de nuevo",
    arabicTerminal: "Texto árabe / RTL en las terminales",
    arabicTerminalDesc: "Dibuja las terminales con el motor de texto del navegador para que el árabe se enlace y se lea de derecha a izquierda (xterm no tiene bidi propio). Desactivado usa el renderizador por GPU: más rápido, pero no entiende RTL. Se aplica tanto a las terminales abiertas como a las nuevas.",
    arabicTerminalFollowsLanguage: "Sigue el idioma de la app. Cámbialo aquí para anularlo en cualquier sentido: la elección se mantiene aunque vuelvas a cambiar de idioma.",
    seasonTheme: "Decoraciones de Halloween",
    seasonThemeDesc: "Calabazas, murciélagos y disfraces. Solo con el tema Munder Difflin."
  },
  agentsModels: {
    defaultModel: "Modelo de agente predeterminado",
    defaultModelDesc: 'Todos los agentes de Claude nuevos (incluso {{godName}}) empiezan con este modelo, salvo que elijas otro para un agente concreto. Aparece marcado con "· predeterminado" en los selectores de modelo.',
    savedNote: "guardado: se aplica a los agentes nuevos",
    saveFailed: "error al guardar",
    advanced: "Avanzado",
    maxTurns: "Máximo de turnos por ejecución",
    unlimited: "sin límite",
    blankUnlimited: "vacío = sin límite"
  },
  autonomy: {
    autonomy: "Autonomía",
    autoOn: "Autónomo: los agentes actúan sin preguntar",
    autoOff: "Preguntar primero: los agentes esperan tu aprobación para usar herramientas",
    autoDesc: "Se aplica a los agentes nuevos (el comando de cada agente aún puede anularlo).",
    lasting: "{{god}} puede agregar agentes permanentes",
    lastingOn: "{{god}} puede agregar un agente que se queda en el equipo sin preguntarte. Cada uno gasta tokens que no aprobaste, y cada uno aparece en tu bandeja de entrada.",
    lastingOff: "Solo tú. Una solicitud de {{god}} queda en espera y se ejecuta si activas esto.",
    lastingYes: "{{god}} y yo",
    lastingNo: "solo yo",
    autonomous: "autónomo",
    askFirst: "preguntar primero",
    breaker: "Disyuntor",
    breakerDesc: "Protege contra agentes y gastos descontrolados. El disyuntor primero reorienta, luego restringe y por último detiene al agente que supere estos límites.",
    velocity: "velocidad de tokens (tok/min)",
    velocityPlaceholder: "p. ej. 200000",
    repeatedLimit: "límite de herramienta repetida",
    errorStormLimit: "límite de ráfaga de errores",
    defaultPlaceholder: "predeterminado",
    hardStop: "Parada forzosa",
    hardStopDesc: "Al dispararse, MATA al agente en lugar de solo restringirlo. Desactivado = reorientar primero (recomendado).",
    killOnTrip: "matar al dispararse",
    steerFirst: "reorientar primero",
    saved: "guardado",
    hygiene: "Archivado",
    hygieneDesc: "Las tarjetas antiguas pasan a un archivo junto al registro y se pueden buscar en Archivadas, en la pantalla de Tareas. Una pregunta que lleva demasiado tiempo esperando se marca, nunca se archiva. Al superar el límite de tokens, se le pide una vez a {{godName}} que condense el tablero; antes se guarda su texto completo en board-archive.md.",
    ticketPrefix: "Prefijo de la clave de ticket",
    ticketPrefixHint: "Tres letras mayúsculas o dígitos, empezando por una letra. Las tarjetas nuevas reciben claves como {{example}}.",
    hygieneField: {
      doneArchiveDays: "archivar tareas hechas después de (días)",
      staleFlagDays: "marcar tareas sin cambios después de (días)",
      staleArchiveDays: "archivar tareas sin cambios después de (días)",
      askNagDays: "recordar una pregunta abierta después de (días)",
      boardTokenCap: "condensar el tablero al superar (tokens)"
    }
  },
  memory: {
    semanticMemory: "Buscar en toda la memoria",
    crossSession: "Recuerdo entre sesiones",
    crossSessionDesc: "Las notas de los agentes se indexan para que el equipo pueda buscarlas por significado, no solo por las palabras exactas.",
    kg: "Grafo de conocimiento",
    kgTitle: "Base de conocimiento empresarial",
    kgDesc: "Agrega tus documentos, imágenes y PDF; los agentes los consultan cuando lo necesitan con la herramienta kg.",
    adding: "agregando…",
    addFiles: "agregar archivos…",
    docCount: "{{count}} documento indexado",
    docCountPlural: "{{count}} documentos indexados",
    modelDesc: "Rápido cubre el inglés. Multilingüe cubre todos los idiomas y descarga un modelo más grande.",
    folder: "Carpeta de memoria",
    noFolder: "Se crea la primera vez que un agente escribe una nota.",
    reveal: "Mostrar en la carpeta",
    codex: {
      title: "Memorias de Codex en la búsqueda",
      desc: "Copia en la búsqueda lo que un agente de Codex recuerda por sí mismo, para que otros agentes lo encuentren. Solo las memorias, nunca sus sesiones ni registros. Desactivado hasta que lo actives: una memoria de Codex puede contener datos de una persona o de un cliente.",
      on: "Copiado en la búsqueda",
      off: "Sin copiar"
    }
  },
  connections: {
    responder: {
      heading: "Quién responde a los mensajes entrantes",
      hint: "Una solicitud de Slack o el mensaje de un compañero de equipo llega a este agente. Si no está en ejecución, lo atiende {{godName}}.",
      orchestrator: "{{godName}} (opción recomendada)",
      temp: "Un agente temporal",
      tempClone: "Un agente temporal, clon de {{name}}"
    },
    slack: "Slack",
    slackIntegration: "Integración con Slack",
    showSlackHelp: "Mostrar los pasos para conectar Slack",
    slackDesc: "Tu equipo envía trabajo desde un hilo de Slack y lee la respuesta en el mismo hilo. Responde {{godName}}, salvo que hayas elegido otro agente arriba en esta pestaña.",
    connected: "● Conectado",
    notConnected: "○ No conectado",
    signingSecret: "Secreto de firma",
    signingSecretPlaceholder: "App de Slack -> Basic Information -> Signing Secret",
    botToken: "Token del bot",
    channelId: "ID del canal (opcional)",
    channelPlaceholder: "C0123... o vacío para cualquiera",
    port: "Puerto",
    proactivePosting: "Publicación proactiva (iniciada por la app), desactivada de forma predeterminada",
    start: "iniciar",
    connectedBtn: "conectado",
    stop: "detener",
    listening: "escuchando",
    stopped: "detenido",
    requestUrl: "Request URL: pégala en Event Subscriptions de Slack",
    lastRequestUrl: "Última Request URL: Slack la reutiliza hasta que pulses Detener",
    slackHint: "En tu app de Slack: activa Event Subscriptions, agrega el evento de bot message.channels / message.groups, configura la Request URL de arriba y reinstala la app en tu espacio de trabajo. La URL del túnel cambia en cada reinicio, así que vuelve a pegarla después de pulsar Iniciar otra vez.",
    webhooks: "Disparadores por webhook",
    showWebhookHelp: "Mostrar el formato de la API de webhooks",
    webhooksDesc: "Un endpoint por cada cliente que llama, cada uno con su propio secreto y modo. Todos comparten un servidor, así que agregar otro webhook no cuesta nada.",
    listeningOn: "● Escuchando",
    notListening: "○ No está escuchando",
    addWebhook: "agregar webhook",
    webhookWarning: "Cada webhook que activas es un endpoint PÚBLICO al que puede enviar datos cualquiera que tenga su secreto. Los nuevos llegan desactivados.",
    noWebhooks: "Aún no hay webhooks. Agrega uno para darle a una herramienta una URL a la que pueda pasarle trabajo.",
    namePlaceholder: "¿qué lo llama?",
    sure: "¿confirmas?",
    url: "URL",
    endpointPlaceholder: "se activa cuando el servidor de webhooks esté escuchando",
    secret: "Secreto",
    rotate: "rotar",
    mode: "Modo",
    webhooksHint: "Quien llama hace POST a la URL de un webhook con su secreto en el encabezado x-md-webhook-secret. Cada webhook valida los cuerpos con su propio esquema JSON. Edítalo en la pestaña Disparadores del Centro de mando de {{godName}}, donde también está el historial de todo lo que llegó.",
    slackWay: {
      heading: "Cómo llega Slack a la oficina",
      laptop: "Una a la vez. Todas necesitan la oficina abierta y la computadora despierta.",
      polling: {
        label: "Buscar mensajes",
        hint: "Recomendado. Un solo token, sin URL pública. Se pone al día tras una caída.",
        foot: "La oficina le pide a Slack los mensajes nuevos cada cierto tiempo. Un mensaje que llega mientras la computadora está en reposo se recoge en la siguiente comprobación."
      },
      help: {
        polling: "Conectar Slack: buscar mensajes\n\n1. api.slack.com/apps › Create New App › From scratch. Llámala Munder Difflin y elige tu espacio de trabajo.\n2. OAuth & Permissions › Bot Token Scopes: agrega channels:history, groups:history, chat:write y files:read. Haz clic en Install to workspace.\n3. Copia el Bot User OAuth Token (xoxb) en el campo Token del bot de aquí, y el ID del canal en Canal.\n4. Invita al bot a ese canal: /invite @MunderDifflin\n5. Pulsa Probar conexión y luego Activar. Sin Event Subscriptions ni Request URL.",
        socket: "Conectar Slack: mantener la conexión\n\n1. api.slack.com/apps › Create New App › From scratch. Llámala Munder Difflin y elige tu espacio de trabajo.\n2. OAuth & Permissions › Bot Token Scopes: agrega channels:history, groups:history, chat:write y files:read. Haz clic en Install to workspace y copia el Bot User OAuth Token (xoxb) en Token del bot de aquí.\n3. Socket Mode › Enable Socket Mode. Basic Information › App Level Tokens › Generate, con el ámbito connections:write. Copia el token (xapp) en Token de la app de aquí.\n4. Event Subscriptions › Enable Events › Subscribe to bot events: agrega message.channels y message.groups. No hace falta Request URL. Guarda y reinstala si Slack lo pide.\n5. Invita al bot al canal: /invite @MunderDifflin, pon el ID del canal en Canal, pulsa Probar conexión y luego Activar.",
        webhook: "Conectar Slack: dejar que Slack llame a la oficina\n\n1. api.slack.com/apps › Create New App › From scratch. Llámala Munder Difflin y elige tu espacio de trabajo.\n2. Basic Information › Signing Secret: cópialo en el campo Secreto de firma de aquí.\n3. OAuth & Permissions › Bot Token Scopes: agrega chat:write, channels:history y groups:history. Haz clic en Install to workspace y luego copia el Bot User OAuth Token (xoxb) en el campo Token del bot de aquí.\n4. Pulsa iniciar abajo para lanzar el webhook y obtener tu Request URL.\n5. Event Subscriptions › Enable Events › Request URL: pega la Request URL que aparece aquí y espera la marca verde de Slack.\n6. Event Subscriptions › Subscribe to bot events: agrega message.channels y message.groups.\n7. Event Subscriptions › Subscribe to events on behalf of users (si Slack lo pide, agrega antes los ámbitos de token de usuario correspondientes, channels:history y groups:history): agrega message.channels y message.groups.\n8. Haz clic en Save Changes, reinstala si Slack lo pide y luego invita al bot a tu canal: /invite @MunderDifflin\n\nLa Request URL cambia en cada inicio, así que vuelve a pegarla después de reiniciar."
      },
      socket: {
        label: "Mantener la conexión",
        hint: "Al instante. Dos tokens, sin URL pública. Una comprobación de puesta al día cubre las caídas.",
        foot: "La oficina mantiene abierta una conexión con Slack y recibe cada mensaje al instante. Mientras la computadora está en reposo no llega nada; la comprobación de puesta al día lo recoge después."
      },
      webhook: {
        label: "Dejar que Slack llame a la oficina",
        hint: "Avanzado. Necesita un secreto de firma, un puerto y un túnel. Lo que llegue durante una caída se pierde."
      },
      botTokenHint: "App de Slack › OAuth & Permissions › Bot User OAuth Token",
      appToken: "Token de la app",
      appTokenHint: "App de Slack › Basic Information › App Level Tokens, ámbito connections:write",
      checkEvery: "Buscar cada",
      checkEveryHint: "Cada cuánto la oficina le pide a Slack mensajes nuevos",
      catchupEvery: "Ponerse al día cada",
      catchupEveryHint: "Recoge lo que llegó mientras la conexión estaba caída",
      tempCwd: "Los agentes temporales trabajan en",
      tempCwdPlaceholder: "la carpeta del agente más reciente",
      tempCwdHint: "La carpeta que abre un agente temporal para cada solicitud de Slack.",
      choose: "Elegir",
      turnOn: "Activar",
      turnOff: "Desactivar",
      onBtn: "Activado",
      saved: "guardado",
      on: "activado",
      startFailed: "no se pudo iniciar",
      tunnelMissing: "se inició, pero el túnel no está disponible",
      stoppedForSwitch: "detenido; pulsa Activar para usar la nueva forma",
      notYet: "aún no",
      secondsAgo: "hace {{n}} s",
      minutesAgo: "hace {{n}} min",
      inSeconds: "en {{n}} s",
      inMinutes: "en {{n}} min",
      off: "Desactivado",
      everySeconds: "{{n}} segundos",
      everyMinute: "1 minuto",
      everyMinutes: "{{n}} minutos",
      everyHour: "1 hora",
      status: {
        polling: "Comprobando {{team}} como @{{bot}}, última comprobación {{ago}}, próxima {{next}}",
        socket: "Conectado a {{team}} como @{{bot}}, socket renovado {{ago}}",
        catchup: "última puesta al día {{ago}}",
        reconnecting: "Reconectando con Slack"
      }
    },
    proactive: {
      label: "Publicar en Slack por iniciativa propia",
      offHint: "Desactivado. La oficina solo responde dentro de un hilo que alguien ya empezó.",
      onHint: 'Activado. La oficina también puede publicar primero, y envía un breve "recibido" en cuanto llega una solicitud.',
      what: "Esto no afecta a las respuestas al trabajo enviado desde Slack. Esas siempre vuelven a su propio hilo."
    },
    diag: {
      test: "Probar conexión",
      testing: "Probando…",
      noToken: "Pega arriba el token del bot y luego pulsa Probar conexión. Comprueba el token y encuentra tus canales; no guarda nada.",
      missing: "Falta: {{fields}}.",
      authFail: "Slack rechazó el token: {{error}}",
      ok: "Conectado a {{team}} como @{{bot}}.",
      socketOk: "El socket se abre.",
      socketFail: "El socket no se abrió: {{error}}"
    },
    channelPick: {
      label: "Canal",
      one: "Usando #{{name}}. Es el único canal en el que está el bot.",
      choose: "El bot está en {{n}} canales. Elige el que debe vigilar:",
      none: "El bot aún no está en ningún canal. En Slack, ejecuta /invite @{{bot}} en el canal que quieres que vigile y luego vuelve a pulsar Probar conexión.",
      needScope: "Esta app no puede listar canales, así que hay que escribir el ID. Agrega los ámbitos channels:read y groups:read en tu app de Slack y reinstálala, y esto se rellenará solo.",
      error: "No se pudieron listar los canales: {{error}}. Escribe el ID.",
      anyChannel: "Todos los canales en los que está el bot. Mantener la conexión recibe cada canal en el momento, así que no necesita ID.",
      catchupNeedsChannel: "Elige un canal si también quieres la comprobación de puesta al día. Sin él, los mensajes que lleguen mientras la computadora está en reposo no se recogen después.",
      manual: "ID del canal",
      manualHint: "Reemplaza la selección de arriba. Vacío significa usar la selección.",
      privateTag: "privado"
    },
    advanced: {
      show: "Avanzado",
      hide: "Avanzado",
      hint: "La forma de entrada, quién atiende cada solicitud, los tiempos y las publicaciones."
    },
    saveBtn: "Guardar",
    scopes: {
      needs: "Necesita estos ámbitos",
      where: "App de Slack › OAuth & Permissions › Bot Token Scopes. Agrégalos, reinstala la app en tu espacio de trabajo y luego pega el token.",
      appNeeds: "El token de la app necesita {{scope}}, desde Basic Information › App Level Tokens.",
      allGranted: "Este token tiene todos los ámbitos que necesita.",
      missing: "A este token le faltan {{scopes}}. Agrégalos en tu app de Slack, reinstálala y vuelve a pegar el token.",
      unknown: "Slack no indicó qué ámbitos tiene este token, así que revisa a mano la lista de arriba."
    },
    boundPort: "Escuchando en el puerto {{port}}.",
    boundPortMoved: "El puerto {{from}} estaba en uso, así que esta sesión escucha en el {{port}}. Un cliente local debe usar el {{port}}. El puerto guardado no cambia."
  },
  voice: {
    groqKey: "Clave de API de Groq",
    groqPlaceholder: "gsk_... (consigue una clave gratis en console.groq.com)",
    model: "Modelo",
    fast: "whisper-large-v3-turbo (rápido)",
    accurate: "whisper-large-v3 (preciso)",
    freeFlowHint: "Hay dos formas de dictar: haz clic en el botón del micrófono que está encima de Enviar en el editor de la cola (clic para grabar, otro clic para transcribir) o, mientras ves la terminal de cualquier agente, mantén pulsado Option (⌥) para hablar y suéltalo para transcribir. En ambos casos el texto llega al borrador del editor para que lo revises antes de enviarlo. macOS te pedirá permiso para usar el micrófono la primera vez que grabes.",
    realtime: "{{godName}} en tiempo real",
    voiceChat: "Chat de voz con {{godName}}",
    voiceChatDesc: "Habla con el orquestador en tiempo real. Actívalo desde la pestaña de {{godName}}; aquí eliges qué micrófono y qué altavoz usa la conversación de voz.",
    openaiKey: "Clave de API de OpenAI · voz",
    openaiKeyDesc1: "Hablar con {{godName}} funciona con la Realtime API de OpenAI: voz de entrada y voz de salida, a través de una conexión en vivo con {{model}}. Es un servicio distinto de la suscripción de Claude con la que trabajan tus agentes, así que necesita su propia clave de API de OpenAI.",
    openaiKeyDesc2: "Pégala una vez abajo. Se cifra en esta máquina y no se vuelve a mostrar. Cada sesión de voz genera a partir de ella su propio token de corta duración, y la clave nunca sale de tu computadora. Es la misma clave de OpenAI que aparece en Agentes y modelos; basta con configurarla en uno de los dos sitios.",
    keyPlaceholderSaved: "clave guardada: pega una nueva para reemplazarla",
    save: "Guardar",
    keySaved: "Clave guardada: ya puedes usar Hablar. Inícialo desde la tarjeta de {{godName}}.",
    noKey: "Aún no hay clave: Hablar seguirá desactivado hasta que guardes una.",
    keySavedNote: "Clave guardada: ya puedes usar Hablar.",
    couldNotSave: "No se pudo guardar la clave.",
    idleDisconnect: "Desconexión automática por inactividad",
    "30s": "30 segundos",
    "1m": "1 minuto",
    "2m": "2 minutos",
    "3m": "3 minutos",
    "5m": "5 minutos",
    "10m": "10 minutos",
    never: "Desactivado (nunca)",
    idleDisconnectDesc: "Cuánto tiempo sigue abierta la sesión de voz sin que nadie hable antes de cerrarse sola. El límite de gasto sigue deteniendo una sesión descontrolada aunque esto esté desactivado.",
    title: "Voz del orquestador"
  },
  saved: "Guardado",
  saving: "Guardando…",
  unsavedChanges: "cambios sin guardar",
  unsavedWarning: "Tienes ajustes sin guardar. ¿Cerrar de todos modos y perderlos?",
  worktrees: {
    title: "Worktrees",
    refresh: "Actualizar",
    desc: "Cada agente aislado y cada agente temporal trabaja en su propia copia del proyecto. La app elimina una copia cuando su trabajo ya se integró, y conserva la que un agente que falló dejó con trabajo sin guardar. El resto se queda aquí y ocupa disco hasta que lo elimines.",
    loading: "Buscando en el disco",
    empty: "No hay worktrees en el disco.",
    totalOne: "1 carpeta",
    totalMany: "{{count}} carpetas",
    totalSize: "{{size}} en total",
    totalSoFar: "{{size}} por ahora, {{done}} de {{count}} medidas",
    measuring: "midiendo",
    checking: "Revisando su contenido",
    detached: "sin rama",
    ageToday: "creada hoy",
    ageOne: "creada hace 1 día",
    ageMany: "creada hace {{count}} días",
    live: "Hay un agente trabajando aquí",
    liveHint: "Hay un agente en ejecución en esta carpeta. Detén el agente primero.",
    notWorktree: "No es un worktree de ningún proyecto. Elimínalo a mano si no lo necesitas.",
    notWorktreeHint: "La app solo elimina los worktrees que puede devolver a git.",
    clean: "Todo guardado",
    unknown: "No se pudo leer su contenido",
    uncommittedOne: "1 archivo sin commit",
    uncommittedMany: "{{count}} archivos sin commit",
    notInBaseOne: "1 commit que no está en {{base}}",
    notInBaseMany: "{{count}} commits que no están en {{base}}",
    onlyHereOne: "1 commit que no está en ninguna otra rama",
    onlyHereMany: "{{count}} commits que no están en ninguna otra rama",
    "delete": "Eliminar",
    deleting: "Eliminando",
    deleteFolder: "Eliminar carpeta",
    deleteAnyway: "Eliminar de todos modos",
    keep: "Conservar",
    confirmClean: "Todo lo de esta carpeta está guardado. ¿Eliminarla?",
    confirmUnread: "La app aún no terminó de leer esta carpeta. Si contiene trabajo, te lo volverá a preguntar.",
    confirmUnknown: "La app no pudo leer el contenido de esta carpeta. Todo lo que no tenga commit se perderá para siempre.",
    loseOne: "Se perderá para siempre 1 archivo sin commit.",
    loseMany: "Se perderán para siempre {{count}} archivos sin commit.",
    keepOne: "1 commit sin fusionar se queda en la rama {{branch}}. Solo se elimina la carpeta.",
    keepMany: "{{count}} commits sin fusionar se quedan en la rama {{branch}}. Solo se elimina la carpeta.",
    refused: {
      gitFailed: "Git no pudo eliminarlo: {{error}}",
      notOurs: "La app no puede eliminar esta carpeta."
    }
  },
  transcribe: {
    title: "Dictado y reuniones, en esta máquina",
    blurb: "Pulsar para hablar en el cuadro de mensaje, un clic en Stapler para una reunión y dictado en cualquier app. El texto se genera aquí; nada sale de la máquina salvo que elijas Groq.",
    dictationUses: "El dictado usa",
    meetingsUse: "Las reuniones usan",
    engine: "Motor",
    engineAuto: "Automático (recomendado)",
    engineApple: "Apple, en el dispositivo",
    engineWhisper: "Whisper, incluido",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq (en la nube, necesita tu clave)",
    engineNone: "Nada todavía",
    needsMac26: "requiere macOS 26",
    needsMoonshine: "descárgalo abajo",
    needsGroqKey: "añade una clave abajo",
    engineHint: "Automático usa Moonshine Medium para el dictado cuando ya está descargado; si no, Whisper con el mejor modelo de esta máquina; si no, Groq si añadiste una clave. Las reuniones usan Whisper. Sin ninguno de ellos, el dictado queda desactivado. El motor de Apple solo se usa si lo eliges.",
    model: "Modelo",
    modelBase: "Base (incluido)",
    modelBaseDesc: "60 MB, viene con la app. Acierta cerca del 97% de las palabras en un dictado claro, con el texto en medio segundo.",
    modelSmall: "Small (descarga)",
    modelSmallDesc: "190 MB. Acierta cerca del 99% de las palabras, en menos de un segundo.",
    modelTurbo: "Large v3 Turbo (descarga)",
    modelTurboDesc: "574 MB. Acierta cerca del 99% de las palabras. Más lento: unos 2 segundos desde que sueltas la tecla hasta ver el texto en un Mac M1, y unos 750 MB de memoria mientras funciona.",
    modelMoonshine: "Moonshine Medium (descarga)",
    modelMoonshineDesc: "269 MB. Solo inglés, para dictado. Rápido: cerca de 1 segundo desde que sueltas la tecla hasta ver el texto de una frase de 6 segundos en un Mac M1, y unos 900 MB de memoria mientras funciona. Tus palabras personalizadas le llegan como términos clave.",
    inUse: "En uso",
    use: "Usar",
    download: "Descargar",
    downloading: "Descargando",
    downloadingPct: "Descargando, {{pct}}%",
    downloadFailed: "La descarga falló: {{error}}",
    downloadCancel: "Cancelar",
    downloadNotFound: "Este modelo aún no está en nuestro servidor de descargas. No hay ningún problema en esta computadora. Vuelve a intentarlo después de la próxima actualización.",
    downloadNetwork: "No se pudo conectar con el servidor de descargas. Revisa la conexión y vuelve a intentarlo.",
    downloadStalled: "El servidor dejó de enviar datos durante 30 segundos, así que la descarga se detuvo. Pulsa Descargar para seguir donde se quedó.",
    downloadCancelled: "Descarga cancelada. Pulsa Descargar para seguir donde se quedó.",
    downloadDiskFull: "El disco está lleno. Libera unos {{size}} MB y vuelve a intentarlo.",
    downloadNoPermission: "La app no tiene permiso para escribir en su carpeta de modelos: {{folder}}",
    downloadChecksum: "El archivo recibido no era el modelo esperado, así que se eliminó. Vuelve a intentarlo.",
    downloadShort: "La descarga terminó antes de recibir el archivo completo. Pulsa Descargar para seguir donde se quedó.",
    downloadBusy: "Se está descargando otro modelo. Espera a que termine o cancélalo primero.",
    anyApp: "Dictar en cualquier app",
    anyAppDesc: "Mantén pulsada la tecla en cualquier app, habla y suelta: el texto se escribe donde está el cursor. Requiere Micrófono y Accesibilidad.",
    anyAppReasonWayland: "En esta versión, dictar en cualquier app requiere X11 en Linux. Esta es una sesión de Wayland.",
    anyAppReasonNoHelper: "El auxiliar de teclas para esta plataforma no está en esta compilación.",
    anyAppReasonFloor: "Dictar en cualquier app lo activa la planta principal.",
    anyAppEngineFile: "Aquí usa {{engine}}: las palabras llegan después de soltar la tecla.",
    pushToTalkKey: "Tecla para hablar",
    pushToTalkHint: "Mantenla pulsada en cualquier app mientras hablas. Option sola empieza tras un tercio de segundo, así que los atajos con Option siguen funcionando.",
    permMic: "Micrófono",
    permAccessibility: "Accesibilidad",
    granted: "concedido",
    notGranted: "no concedido",
    allow: "Permitir",
    openSystemSettings: "Abrir Ajustes del Sistema",
    meetingSystemAudio: "Grabar también al otro lado de las llamadas",
    meetingSystemAudioDesc: "Una reunión graba lo que suena en la máquina además de tu micrófono, y la transcripción distingue entre Tú y Ellos. Desactivado: solo tu micrófono, como antes.",
    sysAudioScreen: "Grabación de pantalla",
    sysAudioMacTooOld: "Requiere macOS 13 o posterior; este Mac graba solo tu micrófono.",
    sysAudioNoHelper: "El auxiliar de captura no está en esta compilación; las reuniones graban solo tu micrófono.",
    sysAudioWindowsReady: "Listo: Windows le pasa a la app lo que reproduce, no hay nada que conceder.",
    sysAudioMonitorFound: "Monitor encontrado: {{name}}",
    sysAudioNoMonitor: "No hay fuente de audio del sistema en esta máquina: PulseAudio o PipeWire no ofrecen un monitor de la salida. Da igual si usas X11 o Wayland.",
    sysAudioUnavailable: "No disponible en esta plataforma; las reuniones graban solo tu micrófono.",
    meetingKey: "Iniciar o detener una reunión",
    meetingKeyHint: "Una pulsación en cualquier lugar de esta máquina inicia una reunión de Stapler; una segunda la detiene.",
    meetingKeyArmed: "Activado: {{key}}",
    meetingKeyFloor: "Lo activa la planta principal.",
    meetingKeyNoHelper: "El auxiliar de teclas no está en esta compilación; el atajo no hace nada aquí.",
    meetingKeyOldHelper: "El auxiliar de teclas de esta compilación es demasiado antiguo para el atajo; vuelve a compilarlo.",
    meetingKeyBad: "No es un atajo válido: usa un modificador más una tecla, o una tecla F sola.",
    meetingKeyRefused: "{{os}} rechazó {{key}}: otra app ya usa ese atajo. Elige otro.",
    meetingKeyFailed: "El auxiliar de teclas no se inició: {{detail}}",
    meetingKeySame: "{{key}} es la tecla para hablar. Elige otra.",
    meetingKeyWayland: "En esta versión, los atajos globales requieren X11 en Linux. Esta es una sesión de Wayland, así que el atajo no hace nada; un clic en el control flotante sigue iniciando una reunión.",
    captureKey: "Hacer capturas de pantalla en el Stapler",
    captureKeyHint: "Una pulsación en cualquier lugar abre el recuadro de captura con el control flotante; una segunda toma la imagen y la añade a la tarjeta. Hasta 8 por envío.",
    chordCustom: "Personalizado: {{chord}}",
    chordDefault: "(predeterminado)",
    captureKeyNeedsHelper: "{{key}} necesita la próxima compilación del auxiliar de teclas en esta plataforma; hasta entonces, el atajo no hace nada. El botón Captura de pantalla del control flotante sí funciona.",
    captureKeyMeeting: "{{key}} inicia y detiene reuniones. Elige otro.",
    captureKeyWayland: "En esta versión, los atajos globales requieren X11 en Linux. Esta es una sesión de Wayland, así que el atajo no hace nada; el botón Captura de pantalla del control flotante sigue funcionando.",
    testPaste: "Probar pegado",
    vocabulary: "Vocabulario integrado",
    vocabularyDesc: "{{count}} nombres habituales en tecnología, para que Anthropic, Kubernetes y ARR salgan bien escritos.",
    customWords: "Tus palabras",
    customWordsPlaceholder: "Una por línea: tu empresa, tu producto, nombres de personas, las siglas que usas",
    wordsCount: "{{total}} palabras llegan al motor ({{custom}} tuyas). Whisper usa las primeras {{whisper}}; el motor de Apple las toma todas.",
    saved: "Guardado",
    chordHold: "Mantén {{key}} sola   {{words}}",
    dictationSounds: "Sonidos de inicio y fin",
    dictationSoundsDesc: "Un sonido suave cuando el dictado empieza a escuchar y cuando se detiene.",
    groqTitle: "API de GROQ para dictado",
    dictationSwitch: "Dictado",
    dictationSwitchDesc: "Desactivado: no hay dictado en ninguna parte. Mantener la tecla, los botones de micrófono y Grabar mensaje del Stapler no hacen nada. Las reuniones y las capturas siguen funcionando.",
    nothingCanTranscribe: "Nada aquí puede convertir voz en texto, así que el dictado está desactivado. Descarga un modelo abajo o añade una clave de Groq.",
    suggestSmall: "Más precisión: descarga el modelo de 190 MB.",
    suggestClose: "Cerrar",
    warming: "Whisper se está preparando. El primer inicio tras una actualización tarda cerca de un minuto; los siguientes, un segundo.",
    modelHint: "Automático usa el mejor modelo de esta máquina: Large v3 Turbo si ya está descargado; si no, Small si lo descargaste; si no, Base. Pulsa Usar para elegir uno tú.",
    modelMissing: "No está en esta máquina",
    whisperWith: "Whisper, {{model}}"
  },
  frame: {
    about: "¿Qué es esto?",
    aboutField: "Acerca de {{name}}",
    partlySaved: "Guardado, salvo un cambio: {{error}}",
    onSave: "Se guarda al pulsar Guardar.",
    done: "Listo"
  },
  accounts: {
    cancel: "Cancelar",
    title: "Tus cuentas",
    summary_one: "{{n}} conectada",
    summary_other: "{{n}} conectadas",
    intro: "Tus propias cuentas en otros servicios. Inicias sesión en la página del servicio, en tu navegador; los agentes nunca ven tu contraseña.",
    info: "Los inicios de sesión se guardan en Nango, un servicio de Estados Unidos, y nunca en esta computadora. Un agente obtiene acceso temporal a través de la app y nunca ve el inicio de sesión en sí.",
    browser: "Los agentes no pueden iniciar sesión en sitios web en tu nombre. Conecta una cuenta en su lugar.",
    provider: {
      calendar: "Leer, añadir, cambiar y eliminar eventos de tus calendarios.",
      drive: "Leer, cambiar y eliminar los archivos que crean tus agentes. No pueden ver tus otros archivos.",
      gmailName: "Gmail",
      gmail: "Enviar correos desde tu dirección de Gmail. Tus agentes no pueden leer tu correo."
    },
    row: {
      connected: "Conectado el {{when}} · usado por {{names}}",
      unused: "Conectado el {{when}} · ningún agente lo usa aún",
      connectedOnly: "Conectado el {{when}}",
      connectedAfter: "conectado el {{when}} · usado por {{names}}",
      unusedAfter: "conectado el {{when}} · ningún agente lo usa aún",
      connectedOnlyAfter: "conectado el {{when}}"
    },
    chip: {
      connected: "Conectado",
      reconnect: "Reconectar",
      paused: "En pausa",
      notConnected: "No conectado",
      opening: "Abriendo",
      waiting: "Esperando",
      disconnecting: "Desconectando",
      later: "Más tarde"
    },
    connectBtn: "Conectar",
    disconnectBtn: "Desconectar",
    reconnectBtn: "Reconectar",
    openAgain: "Abrir la página otra vez",
    tryAgain: "Reintentar",
    seePro: "Ver Pro",
    waiting: "Termina en tu navegador. Esta fila se actualiza cuando vuelvas.",
    connectedToast: "{{provider}} está conectado. Actívalo para los agentes que deban usarlo.",
    expired: "La página de inicio de sesión caducó. Conecta para obtener una nueva.",
    startFailedTitle: "No se pudo iniciar la conexión.",
    startFailed: "Vuelve a intentarlo en un minuto.",
    broken: "Google ya no acepta esta conexión. No funciona para {{names}} hasta que vuelvas a conectarla.",
    brokenNoAgent: "Google ya no acepta esta conexión. No funciona para ningún agente hasta que vuelvas a conectarla.",
    fullTitle: "Por ahora no hay espacio para más conexiones.",
    full: "En este momento no podemos añadir conexiones nuevas. Las que tienes siguen funcionando. Vuelve a intentarlo más tarde.",
    offlineTitle: "Sin conexión.",
    offline: "Esta computadora no tiene conexión. Datos de las {{time}}. Conecta cuando vuelvas a estar en línea.",
    offlineNoList: "Esta computadora no tiene conexión. Conecta cuando vuelvas a estar en línea.",
    loadFailedTitle: "No se pudieron cargar tus conexiones.",
    loadFailed: "Tus conexiones no se ven afectadas. Los agentes que las usan siguen funcionando.",
    pausedTitle: "Las conexiones están en pausa.",
    paused: "Vienen con Pro, y tu Pro terminó. Ahora no funcionan. Vuelve a Pro en un plazo de 30 días para conservarlas; después se eliminan.",
    disconnect: {
      title: "¿Desconectar {{provider}}?",
      stops: "{{provider}} dejará de funcionar para {{names}}.",
      stopsAll: "{{provider}} dejará de funcionar para todos los agentes de este Mac y de tu Cloud Office.",
      deleted: "Se elimina nuestro acceso a tu cuenta. Puedes volver a conectarla cuando quieras.",
      deletedWith: "Se elimina nuestro acceso a {{account}}. Puedes volver a conectarla cuando quieras."
    },
    disconnectedToast: "{{provider}} se desconectó.",
    notDisconnectedTitle: "No se desconectó.",
    notDisconnected: "{{provider}} sigue conectado. Vuelve a intentarlo.",
    free: "Las conexiones vienen con Pro.",
    confirm: {
      title: "Confirmar esta computadora",
      making: "Generando un código.",
      body: "Para conectar tus cuentas, confirma esta computadora en {{console}}. Escribe allí este código:",
      bodyOpen: "Escribe este código en la página que se abrió:",
      goodFor: "Válido durante 10 minutos.",
      shows: "La página mostrará esta computadora como {{computer}}, clave {{eight}}.",
      showsKeyOnly: "La página mostrará la clave de esta computadora como {{eight}}.",
      open: "Abrir la página",
      openAgain: "Abrir la página otra vez",
      waiting: "Esperando a que confirmes en la página.",
      ranOut: "Ese código caducó a los 10 minutos.",
      refused: "La página no confirmó esta computadora. No se cambió nada.",
      crowded: "Otra solicitud para esta computadora se interpuso.",
      notConfirmed: "Sin confirmar.",
      noCode: "Aún no hay código.",
      elsewhere: "Ya hay un código esperando en otra ventana de esta app. Termina allí o cierra esa ventana y vuelve a intentarlo.",
      unreachable: "No se pudo conectar con {{console}}, así que no se generó ningún código. Revisa tu conexión a internet y vuelve a intentarlo.",
      unknownLicence: "{{console}} no reconoce la licencia de esta computadora, así que no se generó ningún código. Comprueba que sea la licencia de tu cuenta y vuelve a intentarlo.",
      otherComputer: "En {{console}}, tu licencia está en otra computadora, así que aquí no se generó ningún código. Mueve tu licencia a esta computadora en {{console}} y vuelve a intentarlo.",
      turnedDown: "{{console}} respondió, pero no generó ningún código para esta computadora. Vuelve a intentarlo en unos minutos. Si vuelve a pasar, escribe a support@harnessmd.com.",
      openFailed: "La página no se abrió. Vuelve a intentarlo.",
      startAgain: "Empezar de nuevo",
      done: "Esta computadora está confirmada en {{console}}."
    },
    key: {
      unreadableTitle: "No se puede leer la clave de conexiones de esta computadora.",
      unreadable: "Tus conexiones no se eliminaron. Si tu computadora pidió permitir que Munder Difflin use el llavero, permítelo y vuelve a intentarlo.",
      startOver: "Empezar de cero en esta computadora",
      startOverHint: "Genera una clave nueva para esta computadora. La confirmas en {{console}}, y puede que antes tengas que mover tu licencia allí.",
      askTitle: "¿Empezar de cero en esta computadora?",
      ask: "Esto genera una clave de conexiones nueva para esta computadora. Tus conexiones no se eliminan. Confirmas la clave nueva en {{console}}, y puede que tengas que mover tu licencia allí antes de que se acepte.",
      startingOverWord: "Generando una clave nueva para esta computadora.",
      startingOver: "Puede tardar un momento.",
      startOverYes: "Empezar de cero"
    },
    unavailable: {
      word: "Cuentas no disponibles",
      text: "El servicio de cuentas no responde ahora mismo. Esta computadora sigue confirmada y tus conexiones siguen funcionando.",
      textUnknown: "El servicio de cuentas no responde ahora mismo, así que no se pueden mostrar tus cuentas. Tus conexiones siguen funcionando.",
      stillWord: "Sigue sin estar disponible",
      still: "Se volvió a intentar a las {{time}}. El servicio de cuentas sigue sin responder."
    },
    trying: "Reintentando",
    triedAt: "Se volvió a intentar a las {{time}}.",
    summary_many: "{{n}} conectadas"
  },
  conn: {
    answeredBy: "Quién responde",
    appliesOnSave: "Se aplica al pulsar Guardar.",
    state: {
      connected: "Conectado",
      needs: "Requiere {{fields}}",
      notConnected: "No conectado",
      off: "Desactivado",
      on: "Activado",
      listening: "Escuchando",
      notListening: "Sin escuchar"
    },
    slack: {
      title: "Slack",
      info: "Los mensajes de tu canal de Slack llegan al agente que elijas abajo, y su respuesta vuelve al hilo. Si no eliges ningún agente, responde {{godName}}.",
      "switch": "Usar Slack",
      field: {
        botToken: "Token del bot",
        appToken: "Token de la app",
        channelId: "ID del canal",
        signingSecret: "Secreto de firma"
      },
      botTokenInfo: "Empieza por xoxb. App de Slack › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "Empieza por xapp. App de Slack › Basic Information › App Level Tokens, con el permiso connections:write. Con él, los mensajes llegan en cuanto se envían.",
      channelInfo: "Los canales donde responder. Todos los canales es la opción predeterminada: cada canal en el que está el bot, así que añade el bot a un canal en Slack y responderá allí. Para responder solo en algunos, desmarca Todos los canales y márcalos; Probar conexión los muestra. Un mensaje directo al bot siempre recibe respuesta.",
      signingSecretInfo: "App de Slack › Basic Information › Signing Secret. Slack firma con él cada llamada a este Mac.",
      anyChannel: "Todos los canales en los que está el bot",
      allChannels: "Todos los canales",
      pickChannels: "Elige uno o más canales",
      channelsCount: "{{n}} canales",
      listChannels: "Pulsa Probar conexión para ver los canales del bot, o escribe los ids separados por comas.",
      noneMeansAll: "Si no marcas ninguno, responde en todos los canales en los que está el bot.",
      answeredByInfo: "Quién atiende las solicitudes de Slack. Los mensajes de tus compañeros de equipo van al mismo agente. Si ese agente está detenido, responde {{godName}}.",
      way: {
        socket: "En vivo: los mensajes llegan en cuanto se envían.",
        polling: "Revisa el canal cada minuto. Añade un token de la app para que sea en vivo.",
        webhook: "Slack llama a una dirección pública de este Mac."
      },
      howTo: "Cómo conseguirlos",
      steps: 'Lo más rápido: crea la app desde el manifiesto.\n1. Pulsa Copiar manifiesto arriba.\n2. api.slack.com/apps › Create New App › From a manifest. Elige tu espacio de trabajo, pega el manifiesto y luego Next y Create.\n3. Install App › Install to Workspace › Allow. Copia el Bot User OAuth Token (xoxb) en Token del bot.\n4. Basic Information › App Level Tokens › Generate Token and Scopes: añade connections:write y luego Generate. Copia el token (xapp) en Token de la app. Revisar cada cierto tiempo no lo necesita.\n5. En Slack, escribe /invite @{{handle}} en cada canal donde deba responder. La gente también puede escribirle directamente. Pulsa Probar conexión y luego Guardar.\n\n¿Slack te guía paso a paso? En "What it can respond to in Slack?" añade los eventos de bot {{events}}.\n\n¿Creaste la app a mano? Necesita los permisos de bot {{scopes}}. Automático y En vivo también necesitan Socket Mode activado, los eventos de bot {{events}} en Event Subscriptions › Subscribe to bot events, y App Home › Messages Tab activado con los mensajes permitidos. Reinstala la app después de cualquier cambio. Revisar cada cierto tiempo no necesita eventos.',
      wayLabel: "Tipo de conexión",
      wayInfo: "Automático funciona en vivo si hay un token de la app y revisa cada minuto si no lo hay. En vivo necesita los eventos de bot en tu app de Slack; hasta que llegue un mensaje en vivo, la oficina también revisa cada minuto. Los campos de abajo cambian según el tipo.",
      wayChoice: {
        auto: "Automático",
        socket: "En vivo (socket mode)",
        polling: "Revisar cada cierto tiempo",
        webhook: "Slack llama a este Mac (webhook)"
      },
      proactiveShort: "Publicar novedades que no empezaron en Slack.",
      copyManifest: "Copiar manifiesto",
      manifestCopied: "Copiado",
      manifestInfo: "Configura los permisos, eventos y mensajes directos de la app de Slack de una sola vez.",
      liveMissing: "Slack no envía estos eventos a la conexión en vivo: {{events}}. Esos mensajes siguen llegando con la revisión de cada minuto. Para recibirlos al instante, añádelos en tu app de Slack en Event Subscriptions › Subscribe to bot events y reinstala la app.",
      catchupOff: "La revisión de cada minuto está desactivada, así que un mensaje perdido mientras la conexión estaba caída no se recupera: {{error}}"
    },
    webhook: {
      answeredByInfo: "Quién atiende una llamada de webhook cuando el webhook no indica su propio agente. Si ese agente está detenido, responde {{godName}}.",
      address: "Dirección pública",
      addressInfo: "La dirección pública base compartida. Cada webhook le añade su propio id."
    },
    inbound: {
      title: "Integraciones entrantes",
      info: "Obtén un webhook público y autenticado al que pueden llamar herramientas de internet. Cada webhook tiene su propia dirección y su secreto, y lo que llega va al agente que elijas.",
      lead: "Obtén un webhook público y autenticado al que pueden llamar herramientas de internet.",
      defaultAgent: "Agente predeterminado",
      add: "Añadir webhook entrante",
      samples: "O empieza con un ejemplo:",
      sampleBlank: "En blanco",
      list: "Tus webhooks entrantes",
      form: {
        title: "Añadir webhook entrante",
        type: "Tipo de webhook",
        typeChoice: {
          custom: "En blanco (cualquier herramienta)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "Solicitud que acepta",
        acceptsInfo: "Un cuerpo JSON validado con este esquema. Debe tener un campo message; title, kind y from son opcionales.",
        acceptsService: {
          github: "El payload de eventos propio de GitHub: pull requests, issues y comentarios.",
          linear: "El payload de eventos propio de Linear: issues y comentarios.",
          telegram: "El payload de actualizaciones de Telegram: los mensajes que la gente envía a tu bot."
        },
        badSchema: "El esquema no es un JSON válido.",
        auth: "Autenticación",
        authChoice: {
          header: "Secreto en un encabezado",
          bearer: "Token bearer",
          hmac: "Cuerpo firmado (HMAC SHA-256)"
        },
        authService: {
          github: "GitHub firma cada entrega con el secreto (X-Hub-Signature-256). Tú pegas el secreto en GitHub.",
          linear: "Linear firma cada entrega con su propio secreto de firma (Linear-Signature). Pégalo aquí después de crear el webhook en Linear.",
          telegram: "Telegram envía el secreto en X-Telegram-Bot-Api-Secret-Token. Al guardar, tu bot se registra con él."
        },
        goesTo: "A qué agente va",
        prompt: "Prompt que se añade a cada evento",
        afterSave: "La dirección y el secreto aparecen en la lista después de pulsar Guardar.",
        confirm: "Añadir webhook"
      },
      changedByAgent: "Un agente hizo cambios; recarga. Tus cambios en los webhooks de aquí no se guardaron.",
      reload: "Recargar",
      creatingAddress: "Creando dirección…",
      addressFailed: "No se pudo crear la dirección: {{error}}",
      addressTimedOut: "La dirección aún no aparece. Revisa tu conexión a internet y vuelve a intentarlo.",
      retry: "Reintentar",
      deleteNamed: "Eliminar {{name}}",
      deleteConfirm: "Eliminar al guardar",
      deleteOnSave: "Se elimina al pulsar Guardar.",
      undo: "Deshacer",
      "delete": "Eliminar",
      keep: "Conservar"
    }
  },
  integ: {
    howTo: "Cómo conectar",
    saveFailed: "No se pudieron guardar los webhooks.",
    defaultAgent: "el agente predeterminado",
    more: "Más",
    guardrails: "Añadir reglas de seguridad a cada mensaje",
    enabled: "{{name}} activado",
    receiving: "Recibiendo",
    paused: "En pausa",
    urlInfo: "Pega esta dirección en el servicio. Es pública, y solo entra quien llama con el secreto.",
    urlAfterSave: "Se muestra al guardar",
    promptInfo: "Qué debe hacer el agente con cada mensaje que llegue por aquí. Se envía junto con cada uno.",
    field: {
      name: "Nombre",
      description: "Descripción",
      prompt: "Instrucciones",
      url: "Dirección",
      secret: "Secreto"
    },
    secretInfo: {
      custom: "Quien llama lo envía en el encabezado x-md-webhook-secret.",
      github: "Pégalo en el campo Secret del webhook en GitHub.",
      linear: "Linear genera su propio secreto de firma. Pégalo aquí desde la página del webhook en Linear."
    },
    promptPlaceholder: {
      custom: "Por ejemplo: estos llegan de nuestro equipo de soporte. Responde con un borrador.",
      github: "Por ejemplo: revisa los pull requests nuevos y comenta los problemas que encuentres.",
      linear: "Por ejemplo: cuando se asigne un issue al agente, empieza a trabajar en él.",
      telegram: "Por ejemplo: responde preguntas sobre nuestro producto, de forma breve."
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub envía eventos del repositorio (pull requests, issues, comentarios) al agente que elijas.",
      inboundOnly: "Los eventos van al agente. Las respuestas aún no se publican en GitHub.",
      steps: "1. Pulsa Conectar y luego Guardar. La dirección aparece aquí.\n2. En GitHub: tu repositorio › Settings › Webhooks › Add webhook.\n3. Payload URL: la dirección de aquí. Content type: application/json. Secret: el secreto de aquí.\n4. Elige los eventos que quieras y luego Add webhook. GitHub envía primero un ping; ese se ignora."
    },
    linear: {
      title: "Linear",
      info: "Linear envía eventos de issues y comentarios al agente que elijas.",
      inboundOnly: "Los eventos van al agente. Las respuestas aún no se publican en Linear.",
      steps: "1. Pulsa Conectar y luego Guardar. La dirección aparece aquí.\n2. En Linear: Settings › API › Webhooks › New webhook. Pega la dirección, elige los tipos de recurso y créalo.\n3. Copia el secreto de firma que Linear muestra para ese webhook en el campo Secreto de aquí y vuelve a pulsar Guardar."
    },
    telegram: {
      title: "Telegram",
      info: "Los mensajes a tu bot de Telegram llegan al agente que elijas.",
      inboundOnly: "Los mensajes van al agente. Las respuestas aún no se envían a Telegram.",
      steps: "1. En Telegram, escribe a @BotFather: /newbot y sigue los pasos. Te dará un token de bot.\n2. Pulsa Conectar, pega el token del bot y pulsa Guardar. La app le indica a Telegram adónde enviar los mensajes.\n3. Escribe a tu bot. El mensaje llega al agente.",
      botToken: "Token del bot",
      botTokenInfo: "De @BotFather. Se usa una sola vez al pulsar Guardar para conectar el bot, y no se guarda.",
      registerFailed: "Telegram no aceptó el bot: {{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "Centro de soporte",
      descriptionPlaceholder: "Qué lo llama, en pocas palabras",
      promptPlaceholder: "Qué debe hacer el agente con cada llamada"
    },
    list: {
      open: "Abrir Automatizaciones",
      same: "Son los mismos que las automatizaciones de webhook en Automatizaciones. Un cambio aquí también se ve allí.",
      none: "Aún no hay webhooks.",
      to: "para {{name}}",
      edit: "Editar"
    }
  },
  keys: {
    providers: {
      title: "Claves de proveedores de IA",
      info: "Claves para los motores que usan tu propia clave: OpenCode, Crush, pi.dev y Qwen. Se guardan cifradas y no se vuelven a mostrar; el motor lee su clave cuando el agente se inicia. Claude Code y Codex usan su propio inicio de sesión.",
      summary: "{{n}} de {{total}} configuradas"
    },
    envVar: "Los agentes la leen como {{name}}.",
    willSave: "Se guarda al pulsar Guardar.",
    willRemove: "Se quita al pulsar Guardar.",
    remove: "Quitar",
    undo: "Deshacer",
    live: "Los agentes en ejecución pueden usar una clave o un secreto en cuanto lo guardas, sin reiniciar.",
    conn: {
      title: "Conexiones de servicios",
      info: "Los servicios a los que tus agentes acceden a través de la app, como Razorpay, Stripe o GitHub. Cada uno guarda su URL base, cómo inicia sesión (encabezado, bearer, HTTP basic, query o prefijo) y su clave, cifrada y nunca visible para un agente. Editar lo configura todo y Probar comprueba la clave. Los webhooks y Slack, que llegan a tus agentes desde fuera, están en Conexiones.",
      summary: "{{n}} de {{total}} listas",
      empty: "Aún no hay conexiones de servicios.",
      openAll: "Abrir todas"
    },
    custom: {
      title: "Añadir secreto personalizado",
      notConnection: "La conexión {{id}} no lee esto. Pon su clave en esa conexión, en Apps que usan tus agentes.",
      info: "Un nombre y un valor para lo que necesite un agente, como el token de un servicio. Se guarda cifrado en esta máquina y no se vuelve a mostrar. Todos los agentes lo leen como una variable de entorno con ese nombre. Las apps que usan tus agentes no los leen.",
      summary: "{{count}} guardados",
      name: "Nombre",
      value: "Valor",
      add: "Añadir",
      willReplace: "Reemplaza el valor guardado al pulsar Guardar.",
      problem: {
        shape: "Usa solo mayúsculas, dígitos y guiones bajos.",
        long: "El nombre debe tener 64 caracteres como máximo.",
        reserved: "La app define este por sí misma. Elige otro nombre.",
        empty: "Ponle un nombre."
      }
    }
  }
};
const commandCenter$7 = {
  title: "CENTRO DE MANDO",
  runsTheFloor: "{{name}} dirige la planta",
  deliveryPaused: "en pausa",
  deliveryAuto: "auto",
  deliveryPausedTitle: "Los mensajes en cola están retenidos para TODOS los agentes de la planta. No se pierde nada; se entregan cuando vuelvas a activar esto.",
  deliveryOnTitle: "Los mensajes en cola se entregan a todos los agentes automáticamente. Haz clic para retenerlos en toda la planta.",
  ideTitle: "Abrir el IDE: explora y edita archivos en el espacio de trabajo del agente seleccionado y ve los cambios sin commit como diff.",
  ide: "IDE",
  tabs: {
    terminal: "terminal",
    floor: "monitor",
    tasks: "tareas",
    human: "pregúntame",
    triggers: "disparadores",
    history: "historial",
    memory: "memoria",
    graph: "grafo",
    activity: "actividad",
    skills: "habilidades",
    workers: "temporales"
  },
  terminalFullscreen: "La terminal está abierta en pantalla completa. Pulsa Esc para volver.",
  noTerminal: "{{name}} no tiene una terminal activa.",
  dispatchViaMichael: "ENVIAR VÍA {{godName}}",
  suggestedOwner: "RESPONSABLE SUGERIDO",
  michaelDecides: "{{godName}} decide",
  dispatchPlaceholder: "Describe la tarea… ({{godName}} la divide, escribe la tarjeta y la asigna)",
  dispatch: "enviar",
  sentToMichael: "enviado a {{godName}}",
  sentToWithSuggestion: "enviado a {{godName}} (sugiriendo a {{name}})",
  dispatchFailed: "falló: {{error}}",
  dispatchSuggestion: "(El humano sugiere a {{name}} ({{id}}) para esto; la decisión es tuya como orquestador.)",
  taskFromHuman: "Tarea del humano",
  agents: "AGENTES",
  godTag: " (orquestador)",
  toolCalls: "{{count}} llamadas a herramientas",
  rate: "ritmo",
  ctx: "ctx",
  contextTitle: "Ventana de contexto: {{used}} de {{limit}} tokens ({{pct}}%)",
  noStatusTick: "aún sin actualización de estado",
  modelRestarts: "Modelo de {{provider}} (reinicia el agente)",
  restartContinue: "reiniciar y continuar",
  restartContinueTitle: "Detiene y vuelve a iniciar a {{name}} retomando su conversación actual. Arregla una terminal dañada o ilegible sin perder el contexto",
  restartOnLine: "reiniciar",
  commandLineHint: "La línea exacta que ejecuta este agente. Edítala y pulsa reiniciar para arrancar con ella.",
  engine: "motor:",
  apply: "aplicar",
  confirmRestartEngine: "Esto reinicia a {{name}}; una conversación en otro motor no se puede retomar.",
  restartFailed: "No se pudo reiniciar.",
  archived: "ARCHIVADOS ({{count}})",
  showClosed: "mostrar agentes cerrados",
  hideClosed: "ocultar agentes cerrados",
  reopen: "reabrir",
  reopening: "reabriendo…",
  reopenTitle: "reabrir este agente: mismo id, carpeta y memoria, y se retoma su última sesión",
  reopenFailed: "No se pudo reabrir: {{error}}",
  alreadyOpen: "ya está abierto",
  forgetTitle: "olvidar para siempre: quita este agente de la lista",
  directories: "DIRECTORIOS",
  noRepos: "No hay repos registrados.",
  openInTerminal: "Abrir en Terminal.app",
  issues: "ISSUES",
  fetching: "obteniendo…",
  fetchIssues: "Obtener issues",
  noRepoSelected: "No hay ningún repo seleccionado.",
  fetchFailed: "No se pudieron obtener los issues.",
  noIssues: "Aún no se obtuvo ningún issue.",
  assign: "Asignar",
  textSearch: "BÚSQUEDA DE TEXTO (tablero, tareas, memoria)",
  textSearchPlaceholder: "Busca texto exacto en los archivos de la colmena…",
  nothingMatched: "No hubo coincidencias.",
  searchNoMatch: "Aún no hay coincidencias.",
  semanticSearch: "BÚSQUEDA SEMÁNTICA (MemPalace)",
  semanticPlaceholder: "Lo que sabe la colmena sobre…",
  memoryFile: "ARCHIVO DE MEMORIA",
  noMemory: "Aún no hay memoria guardada.",
  activity: "ACTIVIDAD",
  nothingYet: "Nada todavía.",
  board: "TABLERO",
  boardEmpty: "El tablero está vacío.",
  logSpawn: "nuevo agente: {{name}}",
  logMessage: "de {{from}} a {{to}}: {{subject}}",
  logDrain: "{{agent}} procesó {{count}} mensaje(s)",
  logEscalate: "escalado al humano: {{subject}}",
  logApprovalGranted: "aprobación concedida",
  logApprovalDenied: "aprobación denegada",
  saveLimit: "Guardar límite",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "entradas {{value}} (caché {{pct}}%)",
  fleetRate: "{{value}} tokens/min",
  telemetryNote: "en vivo desde el OpenTelemetry de cada agente · los límites de tokens por periodo se configuran en la pestaña Presupuesto y disyuntor del orquestador",
  openIssue: "Issue de GitHub #{{num}}: {{title}}",
  deliveryResumeAria: "Reanudar la entrega automática en toda la planta",
  deliveryHoldAria: "Retener la entrega automática en toda la planta",
  openIdeAria: "Abrir el IDE"
};
const addAgent$7 = {
  title: "AÑADIR AGENTE",
  hireImported: "contratación importada:",
  byAuthor: " · por {{author}}",
  reviewFields: "revisa cada campo, sobre todo el comando, antes de crear el agente.",
  hireFlags: "⚠️ opciones que esta contratación añade al comando:",
  hireSkills: "habilidades que activa esta contratación:",
  mcpSafe: "Servidores MCP (seguros, ya activados):",
  mcpConsent: "⚠️ MCP (necesita tu consentimiento; NO se activa solo):",
  mcpEnableInSettings: "(actívalos en Ajustes → MCP después de revisarlos)",
  sections: {
    identity: {
      label: "Identidad",
      hint: "nombre · personaje · color",
      hintPack: "nombre · aspecto · color"
    },
    workspace: {
      label: "Espacio de trabajo",
      hint: "carpeta · aislamiento · reanudar"
    },
    engine: {
      label: "Motor",
      hint: "proveedor · modelo · comando"
    },
    briefing: {
      label: "Instrucciones",
      hint: "descripción · objetivo"
    }
  },
  name: "Nombre",
  namePlaceholder: "Ada",
  character: "Personaje",
  color: "Color",
  project: "Proyecto",
  pickProject: "Elige un proyecto o añade uno nuevo:",
  noProjects: "Aún no hay proyectos. Añade uno para empezar:",
  addProject: "añadir proyecto",
  addProjectTitle: "Elige una carpeta y regístrala como proyecto",
  projectPlaceholder: "/ruta/a/tu/proyecto",
  pick: "elegir",
  saveAsProject: "guardar como proyecto",
  saveAsProjectTitle: "Guarda esta carpeta en tus proyectos para elegirla con un clic la próxima vez",
  gitIsolation: "Aislamiento con Git (worktree propio)",
  resumeSession: "ID de sesión para retomar (opcional)",
  resumePlaceholder: "pega el id de una sesión de Claude para seguir su conversación",
  folderFromSession: "carpeta tomada de la sesión: {{path}}",
  resumeNote: "Se retomará esta sesión en la carpeta elegida (aislamiento con Git desactivado).",
  provider: "Proveedor",
  providerAntigravity: "Inicia la CLI de Antigravity (agy) con un modelo Gemini",
  providerCodex: "Inicia la CLI de Codex (codex) sin las opciones exclusivas de Claude",
  providerCustom: "Ejecuta cualquier comando, sin opciones exclusivas de Claude",
  model: "Modelo",
  cliDefaultModel: "Modelo predeterminado de la CLI",
  fromHire: "{{model}} (de la contratación)",
  ossModels: "Modelos OSS",
  ossLocal: "Local · sin clave (Ollama / LM Studio)",
  ossByok: "Con proveedor OSS · BYOK",
  ossLocalTitle: "{{slug}} · necesita ~{{ram}} de RAM. Descárgalo con: ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · define {{keyEnv}} en Ajustes → Motores de IA",
  byokNote: "Las claves BYOK y los endpoints locales de este motor están en Ajustes → Motores de IA. ¿Primera vez con modelos locales? Lee ejecutar con modelos abiertos o configurar en un Mac Mini. La prueba completa en vivo aún espera llamadas reales al modelo (verifícalo en el dispositivo).",
  runOnOpenModels: "ejecutar con modelos abiertos",
  setUpMacMini: "configurar en un Mac Mini",
  command: "Comando",
  commandAuto: "Comando (modo automático activado)",
  templates: "Plantillas",
  templatesHint: {
    repoJanitor: {
      label: "Conserje del repo"
    },
    docsWriter: {
      label: "Redactor de docs"
    },
    bugTriager: {
      label: "Clasificador de bugs"
    },
    researchAssistant: {
      label: "Asistente de investigación"
    },
    releaseManager: {
      label: "Responsable de versiones"
    }
  },
  description: "Descripción",
  descriptionPlaceholder: "función: para qué sirve este agente, no su estado actual",
  goal: "Objetivo (opcional)",
  goalPlaceholder: "directriz duradera que se añade a cada prompt",
  importHire: "Importar contratación",
  importHireDesc: "Importar contratación carga un agente ya preparado desde un manifiesto .json y rellena todos los campos de abajo para que los revises. No se crea nada hasta que pulses crear.",
  generateWithAI: "generar uno con IA…",
  hideAIPrompt: "ocultar prompt de IA",
  aiPromptHint: "Copia esto en Claude/ChatGPT/Gemini, completa los datos del final y luego guarda su respuesta JSON como archivo .json e impórtala aquí.",
  copied: "copiado ✓",
  copyPrompt: "copiar prompt",
  importHireBtn: "importar contratación…",
  importHireBtnTitle: "Importar un manifiesto de contratación (.json)",
  spawn: "crear",
  spawning: "creando...",
  errName: "El nombre es obligatorio",
  errFolder: "Elige primero una carpeta",
  errCommand: "El comando es obligatorio",
  hireProgress: "contratación {{current}} de {{total}}",
  skipHire: "omitir contratación"
};
const onboarding$7 = {
  homeHoldsWorkspace: "{{path}} ya contiene un espacio de trabajo. Continúa para abrirlo tal como está, o elige otra carpeta.",
  homeIsFile: "{{path}} es un archivo, no una carpeta. Elige otra carpeta.",
  titles: {
    persona: "TE DAMOS LA BIENVENIDA A MUNDER DIFFLIN",
    welcome: "CONOCE TU OFICINA",
    home: "PASO 1 DE 4 · CARPETA BASE DEL HARNESS",
    homePlain: "PASO 1 DE 4 · UNA CASA PARA LA APP",
    orchestrator: "PASO 2 DE 4 · EL MOTOR DE TU CLON",
    orchestratorPlain: "PASO 2 DE 4 · TU CLON",
    repos: "PASO 3 DE 4 · TUS REPOS",
    reposPlain: "PASO 3 DE 4 · TUS PROYECTOS",
    permissions: "PASO 4 DE 4 · PERMISOS Y FIABILIDAD",
    done: "TODO LISTO"
  },
  persona: {
    headline: "UN CLON TUYO QUE TRABAJA 24/7",
    body: "Munder Difflin convierte el agente CLI que ya usas en un clon tuyo, capaz de dirigir una oficina de agentes de larga duración y de seguir trabajando mientras no estás. Gestiona todo lo que los rodea: contexto, memoria, tareas, disparadores, entorno, archivos e integraciones.",
    bodyLocal: " Todo se ejecuta en esta máquina.",
    ask: "PRIMERO: ¿QUIÉN ERES? (adaptaremos la configuración)",
    technicalTitle: "TENGO PERFIL TÉCNICO",
    technicalDesc: "Escribo código o trabajo en una terminal. Muéstrame comandos de la CLI, flags e ids de modelos.",
    nonTechnicalTitle: "NO TENGO PERFIL TÉCNICO",
    nonTechnicalDesc: "Trabajo en marketing, ventas u operaciones, o estoy empezando. Explícamelo todo en lenguaje sencillo."
  },
  welcome: {
    headline: "TU CLON Y LA PLANTA QUE DIRIGE",
    descPlain: "Tu clon dirige una pequeña oficina de agentes de IA y tú lo ves todo desde una sola pantalla. Esto es lo que incluye:",
    desc: "Tu clon coordina una colmena de agentes de programación con IA: persistentes, observables y todos locales. Esto es lo que incluye:",
    features: {
      engines: {
        label: "ONCE MOTORES, UNA OFICINA",
        desc: "Claude Code, Codex, Grok, Kimi, Antigravity, Qwen, OpenCode, Crush, pi, Copilot y Cursor: agentes en vivo en una sola planta.",
        descPlain: "Once asistentes de IA (Claude, Codex, Cursor, Gemini, Grok y más) trabajando codo con codo en una oficina compartida."
      },
      clone: {
        label: "{{godName}} ES TU CLON",
        desc: "Tu clon dirige la planta: clasifica solicitudes, reparte tareas y solo te pasa lo que de verdad te necesita.",
        descPlain: "Tu clon, {{godName}}, recibe tus solicitudes, pasa el trabajo al agente adecuado y solo te interrumpe cuando importa."
      },
      memory: {
        label: "MEMORIA A LARGO PLAZO",
        desc: "Cada agente toma notas, que se vuelcan en un MemPalace compartido donde se puede buscar.",
        descPlain: "Los agentes recuerdan lo que han hecho, así que no empiezan de cero cada vez."
      },
      commandCenter: {
        label: "CENTRO DE MANDO",
        desc: "Terminal · Planta · Memoria · Actividad · Tareas · Disparadores en un solo panel de control.",
        descPlain: "Un solo panel para seguir el trabajo, la memoria de los agentes, las tareas y los disparadores."
      },
      guardrails: {
        label: "SALVAGUARDAS",
        desc: "Presupuestos de tokens por agente, un disyuntor guiar→limitar→detener y aprobaciones humanas.",
        descPlain: "Los límites de gasto y las paradas de seguridad mantienen a los agentes bajo control, y pueden preguntarte antes de hacer algo importante."
      },
      hires: {
        label: "AGENTES LISTOS PARA CONTRATAR",
        desc: "Toma un agente preconfigurado de la Galería de agentes y ponlo en marcha con un clic.",
        descPlain: "Contrata un agente listo para usar desde la galería con un clic, sin configurar nada."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code (Anthropic)",
    codex: "Codex (OpenAI)",
    antigravity: "Antigravity (Google Gemini)",
    qwen: "Qwen: ejecuta un modelo Qwen local en tu máquina",
    gemini: "Gemini CLI (Google Gemini)",
    cursor: "Cursor Agent CLI: usa tus créditos de Cursor (Luna, Composer, …)"
  },
  home: {
    descPlain: "Crea una carpeta nueva y vacía que será la casa de la app. Todo lo que la app recuerda (sus propios ajustes y la memoria de tus agentes) se guarda aquí. Algo como ~/HarnessAgents funciona bien. Si no existe, la crearemos por ti.",
    desc: "Elige una carpeta donde el harness guardará sus propios archivos: metadatos de los agentes, registros y cualquier repo nuevo que crees desde aquí. Algo como ~/HarnessAgents es un buen valor predeterminado. Si no existe, la crearemos.",
    placeholder: "/ruta/a/HarnessAgents",
    createPick: "crear / elegir",
    pick: "elegir",
    notePlain: "No necesitarás abrir esta carpeta en el día a día; es solo donde la app guarda sus notas para que no se pierda nada al reiniciar.",
    note: 'Piensa en ella como la "sede central". El harness guarda ahí el estado de los agentes para poder retomar las sesiones tras un reinicio.'
  },
  orchestrator: {
    descPlain: "{{godName}} es tu clon: lee tus solicitudes, las divide en tareas y se las pasa al agente adecuado. Manda en la planta, pero quien manda de verdad eres tú. Elige el motor de IA de tu clon.",
    desc: "{{godName}} es tu clon, quien manda en la planta que acabas de conocer. Clasifica tus solicitudes, asigna tareas y gestiona el equipo, y solo te pasa lo que de verdad te necesita. Elige el motor y el modelo de tu clon; dale un modelo más capaz y con más contexto.",
    cliAgentPlain: "Un <strong>agente CLI</strong> es un asistente de programación con IA que se ejecuta en tu computadora; los más conocidos son Claude Code (Anthropic), Codex (OpenAI) y Antigravity (Google Gemini). <strong>Tu clon</strong> es el que está siempre activo y dirige toda tu oficina. Te recomendamos Claude Code con Opus 4.8 (1M). Puedes añadir o cambiar los demás más tarde.",
    cliAgent: "Cada opción es un <strong>motor CLI</strong> (Claude Code, Codex, Antigravity/Gemini o un proxy local como Qwen). Los motores marcados como INSTALADO ya están en esta máquina; SE INSTALA AL PRIMER USO significa que la app lo configura cuando {{godName}} arranca por primera vez. <strong>Tu clon</strong> ({{godName}}) es el motor que orquesta toda la colmena. Recomendado: Claude Code · Opus 4.8 · 1M. Más adelante puedes conectar otros proveedores para cada agente.",
    recommended: "RECOMENDADO",
    workersOnly: "SOLO TEMPORALES",
    workersOnlyHint: "Aún no puede procesar el correo de la colmena, así que no puede mover a tu clon. Sigue disponible al contratar agentes temporales.",
    model: "Modelo",
    modelNote: "Esto solo define el motor de {{godName}}. Más adelante puedes usar otros proveedores en cada agente."
  },
  repos: {
    descPlain: "Añade tus proyectos. Un proyecto es simplemente una carpeta: puede contener código, documentos, notas o cualquier archivo con el que quieras que trabajen tus agentes. Puedes crear una carpeta nueva o elegir una existente, y añadir más cuando quieras.",
    desc: "Añade los repos en los que quieres que trabajen tus agentes. Cada carpeta se convierte en un proyecto (una sala en la planta) y varios agentes pueden compartirlo. Puedes añadir más después.",
    emptyPlain: "Aún no has añadido proyectos. Es opcional: puedes añadir uno después.",
    empty: "Aún no has añadido repos. Es opcional, pero recomendable.",
    addProject: "añadir un proyecto",
    addRepo: "añadir un repo"
  },
  permissions: {
    autonomyHead: "¿CUÁNTO PUEDEN HACER LOS AGENTES POR SU CUENTA?",
    autoLabelPlain: "DEJAR QUE LOS AGENTES TRABAJEN POR SU CUENTA",
    autoLabel: "TRABAJAR DE FORMA AUTÓNOMA (MODO AUTOMÁTICO)",
    autoOnPlain: "Activado. Los agentes hacen las tareas sin pararse a preguntar: la experiencia más fluida.",
    autoOffPlain: "Desactivado. Los agentes se detienen y te preguntan antes de cambiar archivos o ejecutar comandos.",
    autoOn: "Activado. Los agentes nunca se detienen: Claude usa bypassPermissions, Codex se salta aprobaciones + sandbox, etc.",
    autoOff: "Desactivado. Cada agente pregunta antes de ediciones / comandos de shell (Claude en modo default, codex -a untrusted, …).",
    autoNotePlain: "Ideal cuando los agentes trabajan en sus propios proyectos. Puedes cambiarlo más tarde, también para cada agente.",
    autoNote: 'El valor predeterminado adecuado para la experiencia de "sala de control"; un peligro en repos de producción. Cámbialo por agente en el diálogo Añadir agente.',
    reliabilityHead: "QUE TODO SIGA FUNCIONANDO MIENTRAS NO ESTÁS",
    reliabilityDescPlain: "Tus agentes siguen trabajando según su programación y en terminales activas, incluso cuando te alejas. Estos ajustes te mantienen al tanto y hacen que todo siga funcionando.",
    reliabilityDesc: "Tus agentes siguen trabajando según su programación y en terminales activas. Si tu computadora entra en reposo total, esos temporizadores se pausan y se ponen al día en cuanto vuelves: no se pierde nada, solo puede ejecutarse con retraso.",
    keepAwake: "SEGUIR TRABAJANDO EN TU AUSENCIA",
    keepAwakeDesc: "Mantener activo reforzado: evita que tu computadora entre en reposo mientras haya un agente activo, para que las programaciones y las terminales se ejecuten a tiempo aunque te alejes. Gasta más batería, así que conviene tenerla enchufada. Desactivado por defecto.",
    notifications: "NOTIFICACIONES DE ESCRITORIO",
    notificationsDesc: "Recibe un aviso cuando un agente te necesite o haya que reactivar una terminal, incluso cuando no estés. Puede que tu sistema pida permiso la primera vez que llegue uno.",
    openAtLogin: "ABRIR AL INICIAR SESIÓN",
    openAtLoginDesc: "Vuelve a abrir el harness tras un reinicio para que las misiones programadas se reanuden solas. Sin confirmación: se aplica al instante.",
    stayAwake: "SIN REPOSO CON CARGADOR (MANUAL)",
    stayAwakeDescMac: 'En macOS, esto solo lo puedes activar tú. En Batería → Opciones, activa "Evitar el reposo automático cuando la pantalla esté apagada" (con el adaptador de corriente) para que los temporizadores sigan funcionando con la pantalla apagada. Sin un ajuste que impida el reposo, tu Mac sigue entrando en reposo de verdad: el trabajo no se pierde y se pone al día al despertar.',
    stayAwakeDescWindows: 'En Windows, esto solo lo puedes cambiar tú. En Configuración → Sistema → Energía y batería → Pantalla, apagado y suspensión, pon "Con batería, suspender mi dispositivo" y "Cuando esté enchufado" en Nunca (o aumenta los tiempos) para que los temporizadores sigan funcionando. Sin un ajuste que impida la suspensión, Windows sigue suspendiéndose de verdad: el trabajo no se pierde y se pone al día al reactivarse.',
    stayAwakeDescLinux: "En tu entorno de escritorio, esto solo lo puedes cambiar tú. Busca un panel de ajustes de energía (por ejemplo, Configuración de GNOME → Energía, o Preferencias del sistema de KDE → Gestión de energía) y desactiva el reposo o la suspensión automáticos mientras esté enchufada. Sin un ajuste que impida el reposo, tu máquina sigue entrando en reposo de verdad: el trabajo no se pierde y se pone al día al despertar.",
    openBatteryMac: "abrir ajustes de Batería",
    openBatteryWindows: "abrir ajustes de energía",
    setItUp: "configurarlo",
    next: "siguiente",
    teamHead: "EQUIPO",
    teamNote: "Lo elegiste al unirte. Cámbialo cuando quieras en Disparadores, en la sección Red."
  },
  errPickHome: "Primero elige una carpeta base para el harness.",
  errCreateHome: "no se pudo crear la carpeta base del harness",
  errEngineNotInstalled: '{{label}} no está instalado. Instálalo y haz clic en "comprobar de nuevo", o elige otro motor.',
  org: {
    settingUpFor: "Configurando para {{org}}"
  }
};
const office$7 = {
  clone: {
    noCredential: "{{host}} pidió iniciar sesión y tu {{office}} no guarda ninguna credencial para ese host. Añade una conexión de repositorios Git para {{host}} en esa oficina y vuelve a intentarlo.",
    refused: "{{host}} no aceptó el token que tu {{office}} guarda para ese host. Comprueba que el token siga funcionando y tenga acceso a este repositorio, o introduce uno nuevo en la conexión de repositorios Git para {{host}}. Luego vuelve a intentarlo.",
    notReached: "No se pudo conectar con {{host}} desde tu {{office}}. No se clonó nada. Vuelve a intentarlo.",
    notHttps: "La dirección de este repositorio no es una dirección https. Tu {{office}} solo clona por https. Usa la dirección https del repositorio.",
    twoForHost: "Tu {{office}} tiene dos conexiones de repositorios Git para {{host}}, así que no se usa ninguna. Elimina una y vuelve a intentarlo. La app no puede volver a mostrar un token eliminado."
  },
  readByAgents: "Los agentes de tu {{office}} pueden leer todo lo que guarda la oficina: tus secretos personalizados, las claves de sus conexiones y sus inicios de sesión en Claude Code y Codex. Guarda ahí solo lo que pueda tener cualquier agente de esa oficina.",
  keys: {
    providers: {
      head: "Su propio inicio de sesión, o tu clave.",
      line: "Tu {{office}} ejecuta Claude Code, Codex, Antigravity, Grok y OpenCode. Cada uno usa su propio inicio de sesión, salvo que actives una clave de proveedor de IA para esta oficina en Integraciones. Una clave se cobra por token."
    },
    custom: {
      info: "Un nombre y un valor para cualquier cosa que necesite un agente de tu {{office}}, como el token de un servicio. La app no vuelve a mostrar un valor guardado. Cada agente de esta oficina lo lee como una variable de entorno con ese nombre al arrancar. Un agente que ya está en marcha lo recibe la próxima vez que se inicie.",
      notSaved: "Tu {{office}} no pudo guardar esto. No se cambió nada. Vuelve a intentarlo.",
      lostHead: "Vuelve a introducir tus claves.",
      lostNames: "El archivo de claves que guardaba tu {{office}} se dañó y no quedó ninguna copia válida. Se apartó, no se eliminó. Vuelve a introducir estas: {{names}}. Puede que tuviera otras.",
      lostAny: "El archivo de claves que guardaba tu {{office}} se dañó y no quedó ninguna copia válida. Se apartó, no se eliminó. Vuelve a introducir cualquier clave que tuviera.",
      storeUnreadable: "No se pueden leer las claves que guarda tu {{office}}. No se muestran los secretos personalizados que pueda tener. Los agentes se inician sin secretos personalizados hasta que se solucione, y aquí no se puede guardar nada.",
      tooLong: "Un secreto puede tener como máximo 64 KB. No se guardó nada.",
      badValue: "El valor de {{name}} contiene un carácter que no se puede pasar a un agente. No se guardó nada. Vuelve a pegar el valor como texto sin formato.",
      tooMuch: "En conjunto, los secretos de tu {{office}} superarían los 512 KB. No se guardó nada. Elimina uno que ya no necesites o usa un valor más corto.",
      noLauncher: "Tu {{office}} no puede pasar secretos a sus agentes, así que no se guardó nada.",
      tooMuchAtOnce: "Hay demasiado pendiente para un solo Guardar. Haz clic en Guardar y luego añade este.",
      tooManyAtOnce: "Demasiados cambios para un solo Guardar. No se guardó nada. Deshaz algunos, haz clic en Guardar y luego haz el resto.",
      row: {
        reservedKept: "Este nombre está reservado en tu {{office}}, así que este secreto no se pasa a los agentes. Para pasar su valor a los agentes, añádelo con otro nombre. Necesitarás el valor. Eliminar borra este.",
        unopened: "Tu {{office}} no puede leer este secreto, así que no se pasa a los agentes. Para solucionarlo, vuelve a añadirlo con el mismo nombre. Necesitarás el valor. Eliminar lo borra."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "No se pudo ejecutar {{engine}} en esta oficina, así que {{name}} no arrancó.",
      secretsNotHanded: "No se pudieron pasar los secretos de esta oficina a {{name}}, así que no arrancó.",
      noEngine: "{{engine}} no está instalado en esta oficina, así que {{name}} no arrancó.",
      folderGone: "La carpeta de {{name}} ya no está en esta oficina. Iniciar crea una carpeta nueva y vacía. Los archivos que había en la anterior no se recuperan.",
      folderGoneStarted: "{{name}} arrancó en una carpeta nueva y vacía porque su carpeta anterior ya no estaba en esta oficina. Los archivos que había en la anterior no están ahí.",
      folderLinkOut: "La carpeta de {{name}} es un enlace a un lugar fuera de esta oficina, así que {{name}} no se inició.",
      startFailed: "No se pudo iniciar {{name}}. Vuelve a intentarlo.",
      officeStartFailed: "La oficina no pudo iniciar {{name}}. Vuelve a intentarlo."
    },
    secretsNoWay: "Tu {{office}} no puede pasar sus secretos personalizados a un agente, así que {{name}} no se inició. Para iniciar agentes sin ellos, elimina los secretos en Ajustes, Claves y secretos. Necesitarás sus valores para volver a añadirlos."
  },
  conn: {
    head: {
      notSaved: "No se pudo guardar.",
      keyNotSaved: "No se guardó la clave.",
      unconfirmed: "Guardado sin confirmar.",
      notRemoved: "No se pudo eliminar.",
      cannotRead: "No se puede leer."
    },
    noStore: "Tu {{office}} no tiene dónde guardar claves, así que no se guardó nada.",
    keysUnreadable: "No se pueden leer las claves que guarda tu {{office}}, así que no se guardó nada.",
    providerAddress: "En tu {{office}}, una clave de {{provider}} solo se guarda con la dirección propia de {{provider}}. Usa esa dirección o añade esta como una conexión de API REST personalizada.",
    addressHasKey: "En tu {{office}}, una clave guardada no se traslada a una dirección nueva. Para cambiar la dirección, vuelve a introducir la clave y guarda.",
    notSaved: "Tu {{office}} no pudo guardar esta conexión. No se cambió nada. Vuelve a intentarlo.",
    keyNotSaved: "Esta conexión se guardó en tu {{office}} sin la clave que introdujiste. Vuelve a introducir la clave y guarda.",
    unconfirmed: "No se pudo conectar con tu {{office}}, así que no se pudo confirmar el cambio. Cuando la oficina vuelva a estar disponible, guárdalo de nuevo con el mismo nombre.",
    notRemoved: "Tu {{office}} no pudo eliminar esta conexión. Sigue en la lista y puede que su clave ya no esté. Vuelve a intentarlo, o introduce la clave de nuevo para seguir usándola.",
    keyTooLong: "Una clave puede tener como máximo 64 KB. No se guardó nada.",
    test: "La prueba aún no está disponible en tu {{office}}. Puedes probar la misma conexión en una ventana de tu {{mainOffice}}.",
    keysHere: "Los agentes de tu {{office}} no te piden ninguna clave. Configura cada clave aquí.",
    git: {
      host: {
        label: "Dirección del host de git",
        help: "Debe empezar por https://. Las direcciones SSH aún no funcionan.",
        notHttps: "La dirección debe empezar por https://.",
        hostOnly: "Introduce solo el host, por ejemplo https://github.com, sin nada detrás.",
        taken: "Tu {{office}} ya tiene una conexión de repositorios Git para {{host}}. Cambia esa o elimínala antes."
      },
      user: {
        label: "Nombre de usuario",
        help: "Tu nombre de usuario en este host."
      },
      token: {
        label: "Token de acceso",
        help: "Crea en este host un token que pueda leer y escribir repositorios, y limítalo a los repositorios que necesita esta oficina. Los agentes de tu {{office}} pueden clonar, hacer pull y hacer push con él.",
        changeNote: "Un token nuevo llega a un agente la próxima vez que se inicia. Los agentes de tu {{office}} que ya están en marcha conservan el anterior hasta entonces. Para cortar el token anterior de inmediato, revócalo en {{host}}."
      },
      remove: {
        body: "El token guardado se elimina de tu {{office}}. Los agentes de allí que ya están en marcha lo siguen usando hasta que se vuelvan a iniciar. Para cortarlo de inmediato, revócalo en {{host}}."
      }
    },
    secretNote: "Solo escritura: la app no vuelve a mostrar un valor guardado.",
    empty: "Una conexión es una API REST a la que tus agentes acceden a través de la app.",
    userHint: "La mitad izquierda del par, normalmente un correo electrónico. Tu clave es la mitad derecha.",
    storeUnreadable: "No se pueden leer las claves que guarda tu {{office}}. Una conexión que necesita clave no funciona para los agentes hasta que se solucione, y aquí no se puede guardar nada.",
    row: {
      keyUnopened: "Tu {{office}} no puede leer la clave guardada para esta conexión, así que los agentes no pueden usarla. Vuelve a introducir la clave y guarda."
    }
  },
  accounts: {
    notYetHead: "Aún no disponible en una oficina.",
    notYet: "Las conexiones con tus cuentas aún no están disponibles en tu {{office}}. Una conexión que usa una clave sí funciona aquí."
  },
  gpuError: "La planta de la oficina perdió su contexto de GPU.\n\nDemasiadas terminales están usando la GPU a la vez.\nCierra algunas terminales de agentes o reinicia la app para recuperarla.",
  errand: {
    water: [
      "regando las plantas 🌿",
      "dándoles de beber a las plantas",
      "crecen tan rápido"
    ],
    window: [
      "dejando entrar un poco de aire 🍃",
      "un poco de aire fresco",
      "qué buena brisa hoy"
    ],
    dispenser: [
      "tomando un poco de agua 💧",
      "pausa para hidratarse",
      "mente despejada"
    ],
    fridge: [
      "¿hay algo bueno en el refrigerador?",
      "¿quién se llevó mi yogur?",
      "solo estoy mirando…"
    ],
    shelf: [
      "revisando la estantería 📚",
      "¿algo nuevo por aquí?",
      "cuántas cosas buenas"
    ],
    bin: [
      "tirando el papel de desecho 🗑️",
      "día de limpiar el escritorio",
      "ordenando un poco"
    ],
    smoke: [
      "la planta funciona sola 🚬",
      "descanso del jefe.",
      "pensando en grande 🚬",
      "YO DECLARO… un descanso"
    ]
  },
  suckUp: [
    "ya entregué {{done}} tareas, {{godName}}. ¿aumento? 🥺",
    "¡{{done}} tareas hechas esta semana, jefe!",
    "¡gran visión como siempre, jefe!",
    "¡JUSTO iba a hacer eso mismo!",
    "me encanta tu corbata de hoy, {{godName}}",
    "¡dándolo todo, jefe! 💪",
    "el mejor jefe del mundo. en serio."
  ],
  gossip: [
    "¿alguna vez ha escrito código de verdad?",
    "otra 'reunión rápida' que duró una hora…",
    "¿'el mejor jefe del mundo'? esa taza se la compró él",
    "dijo que MI tarea fue idea suya",
    "ese olor a habano, en serio…",
    "regó la planta. UNA planta. la suya.",
    "¿lo oíste? 'YO DECLARO… un descanso'"
  ],
  cheer: [
    "¡hecho! ✔",
    "lo clavé",
    "misión cumplida",
    "a producción 🚀",
    "una menos",
    "impecable",
    "anotado"
  ],
  smallTalk: {
    project: "¿Novedades de {{name}}?",
    latest: "¿Qué se ha terminado?",
    finished: "Ya está listo el trabajo de «{{title}}».",
    report: "Ya terminé mi parte.",
    thanks: "Gracias por avisar.",
    raise: [["¡Mi aumento está en el presupuesto!", "¡Rápido, haz una captura!"]],
    meeting: [
      ["Cancelé la reunión.", "¿Un episodio o toda la serie?"],
      ["¿Un minuto de silencio?", "Aquí perdimos una hora."],
      ["¿Reunión de pie?", "Acabamos de sentarnos."],
      ["¿Algún otro tema?", "¿Cancelar la próxima?"],
      ["¿Qué hemos automatizado?", "Las disculpas por el retraso."],
      ["¿Cuánto tiempo ahorramos?", "¿Tienes una hora?"],
      ["¿De quién es esta hoja?", "Ahora somos suyos."],
      ["¿El plan a cinco años?", "Encontrar el adaptador HDMI."]
    ],
    cafe: [
      ["¿El café es de hoy?", "Recuerda el logo anterior."],
      ["¿Está fuerte?", "Se remueve solo."],
      ["¿Quedan galletas?", "¿Cuentan las migas?"]
    ]
  },
  mugs: {
    empty: "no quedan tazas limpias…",
    brewing: "preparando café recién hecho",
    washing: "lavando la taza"
  },
  activity: {
    waiting: "esperando",
    needsYou: "te necesita",
    compacting: "compactando el contexto",
    looping: "en bucle, disyuntor armado",
    runningFloor: "dirigiendo la oficina",
    idle: "sin actividad",
    live: {
      thinking: "pensando",
      resumed: "trabajo reanudado",
      readingInbox: "leyendo la bandeja de entrada",
      readingMessage: "leyendo un mensaje nuevo",
      startingUp: "arrancando",
      reconnecting: "reconectando",
      breakerCleared: "disyuntor restablecido",
      revivedAfterSleep: "volvió tras el reposo",
      startedFresh: "empezó de cero, no se encontró la última sesión",
      worktreeGone: "el worktree ya no existe, usando el repo base",
      spawned: "acaba de llegar",
      awaiting: "a la espera",
      waitingOnYou: "esperándote",
      waitingOnOrchestrator: "esperando al orquestador",
      asking: "haciendo una pregunta",
      using: "usando {{tool}}",
      restarting: "reiniciando",
      continuing: "continuando",
      recreatingTerminal: "recreando la terminal",
      switchingTo: "cambiando a {{engine}}"
    }
  }
};
const stationFloor$7 = {
  packFailed: "{{name}} no se pudo cargar, así que se muestra Munder Difflin en su lugar. Todos los agentes siguen aquí.",
  gpuUnavailable: "La planta no pudo obtener un contexto de GPU.\n\nPuede que la GPU aún se esté reiniciando o que haya demasiadas terminales usándola a la vez.\nCierra algunas terminales de agentes o reinicia la app para recuperar la planta.",
  startFailed: "La planta no pudo arrancar: {{error}}",
  crew: {
    chat: "charla rápida",
    errand: "vuelvo en un minuto",
    back: "de vuelta al trabajo"
  },
  data: {
    lead: "líder",
    member: "miembro",
    onHold: "en espera",
    minutes_one: "{{count}} min",
    minutes_other: "{{count}} min",
    context: "contexto {{pct}}%",
    tokens: "{{n}} tokens",
    cost: "${{usd}}",
    field: {
      name: "Nombre",
      character: "Personaje",
      role: "Rol",
      status: "Estado",
      tool: "Herramienta",
      station: "Puesto",
      context: "Contexto",
      tokens: "Tokens",
      cost: "Costo",
      engine: "Motor",
      taskTitle: "Tarea",
      unread: "Sin leer",
      onHold: "En espera",
      timeInStatus: "En este estado"
    },
    minutes_many: "{{count}} min"
  }
};
const error$7 = {
  tag: "error",
  panel: "No se pudo mostrar {{where}}. El resto de la app funciona bien.",
  app: "La app tuvo un error y dejó de mostrarse. Tus agentes siguen funcionando.",
  tryAgain: "Reintentar",
  reload: "Recargar la ventana"
};
const recovery$7 = {
  title: "La ventana falló y se recargó a las {{time}}.",
  body: "Tus agentes siguieron funcionando. La salida de la terminal anterior al fallo no se vuelve a mostrar; la nueva aparece como siempre.",
  ok: "OK"
};
const looks$7 = {
  title: "Aspecto en {{theme}}",
  sub: "Solo {{theme}} usa este aspecto. En otras plantas, este agente mantiene su personaje.",
  body: "Cuerpo",
  colours: "Colores",
  shirt: "Camisa",
  custom: "Color personalizado"
};
const projectTheme$7 = {
  title: "ELIGE UN TEMA PARA EL PROYECTO",
  intro: "El proyecto nuevo empieza en esta planta. Puedes cambiarla más tarde en Ajustes y todos los agentes se mudan también.",
  folder: "Proyecto nuevo en {{path}}",
  starts: "{{god}} inicia este proyecto",
  captain: "{{god}} ocupa la silla del capitán",
  office: "La planta de oficina original",
  starhike: "El puente de la nave estelar",
  create: "crear proyecto",
  notEmpty: "Elige una carpeta vacía para un proyecto nuevo.",
  errTag: "carpeta"
};
const integrity$7 = {
  paused: "en pausa",
  title: "No se pudo leer {{file}}. Los cambios en este archivo están en pausa.",
  body: "La app no lo ha sobrescrito y guarda una copia como {{copy}}. Corrige el archivo o vuelve a poner una copia válida; los cambios se reanudarán solos.",
  defaults: "Mientras tanto, la app usa los ajustes predeterminados.",
  show: "mostrar el archivo",
  file: {
    config: "Tus ajustes (config.json)",
    tasks: "El tablero de tareas (tasks.json)",
    registry: "La lista de agentes (registry.json)"
  },
  saveBlocked: "No se guardó nada: no se pudo leer tu archivo de ajustes, así que los cambios están en pausa."
};
const graphics$7 = {
  auto: "Automático",
  gpu: "GPU",
  cpu: "Solo CPU",
  drawing: "Renderizando con: {{what}}",
  onCpu: "el procesador (CPU)",
  onCpuFallback: "el procesador (CPU), porque ninguna tarjeta gráfica funcionó",
  onGpuNoName: "la tarjeta gráfica (GPU); aún no se conoce su nombre",
  unknown: "desconocido; el sistema no lo ha indicado",
  restartNeeded: "Guardado. {{mode}} se aplicará tras reiniciar.",
  restartNow: "reiniciar ahora",
  confirm: "Reiniciar detiene {{count}} agentes en ejecución. ¿Reiniciar ahora?",
  restart: "reiniciar",
  later: "más tarde",
  saveFailed: "No se pudo guardar el ajuste de Gráficos. No cambió nada."
};
const codexLayer$7 = {
  tag: "sin iniciar",
  title: "{{agent}} no ha arrancado. Esta carpeta tiene su propia configuración de Codex.",
  body: "Si {{agent}} arranca aquí, Codex también carga estos archivos del repositorio, sin revisarlos. Pueden iniciar servidores MCP, ejecutar hooks y definir reglas de comandos:",
  kind: {
    config: "configuración, que puede iniciar servidores MCP",
    hooks: "hooks, comandos que se ejecutan con los eventos del agente",
    rules: "reglas de comandos, que deciden qué puede ejecutar",
    agents: "archivos de agente, que pueden iniciar servidores MCP y definir las instrucciones de un agente",
    hookFiles: "archivos de hooks, que pueden ejecutar comandos"
  },
  more: "y {{count}} archivos más",
  more_one: "y 1 archivo más",
  unreadable: "aquí no hay archivos de configuración que la app pueda leer; por seguridad, la carpeta cuenta igualmente",
  allowAll: "permitir estas carpetas e iniciar",
  trust: "Permítelo solo si confías en este repositorio. Puedes retirar el permiso en Ajustes, Agentes y modelos.",
  allow: "permitir esta carpeta e iniciar",
  notNow: "ahora no"
};
const history$7 = {
  prompt: "PROMPT",
  reply: "RESPUESTA",
  start: "Inicio de esta sesión",
  compacted: "Conversación compactada",
  loadOlder: "Cargar anteriores",
  jump: "Ir a lo más reciente",
  footer: "Solo lectura, a partir del registro de esta sesión que guarda {{engine}}.",
  cut: "(recortado)",
  empty: "Nada todavía. El historial aparece tras la primera respuesta del agente.",
  unsupported: "Este motor no guarda ningún registro que la app pueda leer. La terminal es el único historial.",
  readFailed: "No se pudo leer el historial. La app lo volverá a intentar en un momento."
};
const where$7 = {
  history: "Historial"
};
const setupPanel$7 = {
  versionNotice: "Versión instalada: {{installed}}. Esta app se prueba con {{pinned}}. No se cambió nada.",
  title: "REQUISITOS PREVIOS",
  checking: "Comprobando qué está instalado…",
  summary: "{{ready}} de {{total}} listos{{missing}}",
  summaryMissing: " · recomendados que faltan: {{count}}",
  recheck: "volver a comprobar",
  checkingBtn: "comprobando…",
  statusReady: "LISTO",
  statusMissing: "FALTA",
  statusNotSetUp: "SIN CONFIGURAR",
  recommended: "recomendado",
  docs: "docs →",
  askDesc: "{{godName}} puede instalar por ti la herramienta recomendada que falta ({{count}}). Esto rellena su cuadro de envío; no se ejecuta nada hasta que hagas clic en enviar.",
  askDescPlural: "{{godName}} puede instalar por ti las {{count}} herramientas recomendadas que faltan. Esto rellena su cuadro de envío; no se ejecuta nada hasta que hagas clic en enviar.",
  allReady: "Todo lo recomendado está instalado. Los motores de arriba son opcionales: configura solo los que uses.",
  askMichael: "pedir a {{godName}} que lo configure todo",
  sections: {
    prerequisites: {
      title: "Requisitos previos",
      blurb: "La base sobre la que se construye todo lo demás."
    },
    memory: {
      title: "Capa de memoria",
      blurb: "Recuerdo por significado de todo lo que aprenden tus agentes."
    },
    engine: {
      title: "Motores de agentes",
      blurb: "Las CLI con las que funcionan tus agentes. Solo necesitas las que de verdad uses, no todas."
    }
  }
};
const aiEngines$7 = {
  providers: "PROVEEDORES DE MOTORES DE IA (BYOK)",
  providersDesc: "Endpoints locales y modelos predeterminados de los motores OpenCode, Crush, pi.dev y Qwen. Sus claves de API están en Integraciones, en Claves y secretos. Claude Code y Codex usan su propio inicio de sesión.",
  apiKeys: "CLAVES DE API",
  setCheck: "configurada ✓",
  keyStoredPlaceholder: "•••••••• (guardada: escribe para reemplazarla)",
  keyPlaceholder: "pega la clave de {{label}}",
  saved: "guardado",
  failed: "falló",
  cleared: "borrado",
  localEndpoint: "ENDPOINT LOCAL · MODELO PREDETERMINADO (POR MOTOR)",
  defaultModelPlaceholder: "modelo predeterminado (proveedor/modelo)",
  runningOpenModels: "¿Usas modelos abiertos? Guías paso a paso:",
  runOnOpenModels: "ejecutar Munder Difflin con modelos abiertos",
  setUpMacMini: "configurarlo en Mac Mini",
  autoModeCaveat: "⚠ En modo automático, estos motores se ejecutan con acceso total al sistema de archivos + shell (sin sandbox), como el modo bypass de Claude. Desactiva el modo automático (General) para que pregunten antes. La verificación completa en vivo con llamadas reales a modelos queda pendiente de tus claves / un LLM local."
};
const devicePicker$7 = {
  microphone: "Micrófono",
  speaker: "Altavoz",
  systemDefault: "Predeterminado del sistema",
  namesHint: "Los nombres de los dispositivos aparecen después de iniciar tu primera sesión de voz y dar acceso al micrófono. La elección de micrófono se aplica la próxima vez que {{godName}} se conecte; el altavoz cambia al instante."
};
const realtimeToggle$7 = {
  talk: "hablar",
  connecting: "…",
  listening: "escuchando",
  speaking: "hablando",
  working: "trabajando",
  helpOff: "Habla con {{godName}}: inicia la sesión de voz",
  helpConnecting: "Conectando con {{godName}}…",
  helpListening: "Escuchando: {{godName}} te está oyendo (haz clic para detener)",
  helpSpeaking: "{{godName}} está hablando (haz clic para detener)",
  helpWorking: "{{godName}} está usando una herramienta; micrófono silenciado (haz clic para detener)",
  noKeyTitle: "Hablar necesita tu clave de API de OpenAI (se usa para la API de voz Realtime). Añádela en Ajustes → Voz.",
  whyDisabled: "¿Por qué Hablar está desactivado?",
  popoverBody: "Hablar necesita una clave de API de OpenAI. Se queda en esta computadora y OpenAI te cobra por minuto de voz.",
  setItUpNow: "configurarlo ahora",
  createKeyAt: "Crea una clave en"
};
const updatesSection$7 = {
  title: "Actualizaciones",
  onVersion: "Tienes la v{{v}}",
  checkingDetail: "Buscando una versión más reciente…",
  availableHeadline: "La v{{version}} está disponible",
  availableDetail: "Tienes la v{{v}}. Descárgala ahora; te pediremos reiniciar cuando esté lista.",
  downloadBtn: "Descargar v{{version}}",
  downloadingHeadline: "Descargando v{{version}}",
  downloadingDetail: "{{percent}}% completado. Puedes seguir trabajando; tú decides cuándo reiniciar.",
  downloadedHeadline: "La v{{version}} está lista para instalar",
  downloadedDetail: "Reinicia Munder Difflin para terminar de actualizar desde la v{{v}}.",
  restartBtn: "Reiniciar para actualizar",
  manualDetail: "Esta instalación no puede actualizarse sola: descarga la nueva versión desde la página de lanzamiento.",
  manualDetailReason: "Esta instalación no puede actualizarse sola ({{reason}}): descarga la nueva versión desde la página de lanzamiento.",
  openReleaseBtn: "Abrir página de lanzamiento",
  errorHeadline: "No se pudieron buscar actualizaciones",
  errorDetail: "{{message}} (tienes la v{{v}}).",
  retryBtn: "Reintentar",
  latestHeadline: "La v{{v}} es la versión más reciente",
  latestDetail: "Ya tienes la última versión: no hay nada que instalar.",
  checkAgainBtn: "Comprobar de nuevo",
  idleDetail: "Las actualizaciones se buscan automáticamente cada 6 horas. Comprueba ahora si quieres asegurarte.",
  checkBtn: "Buscar actualizaciones",
  downloadManually: "descargar manualmente",
  downloadManuallyTitle: "Descarga el instalador de la v{{version}} y reemplaza la app manualmente",
  manualDownloadingTitle: "<b>La v{{version}} se está descargando en tu navegador.</b>",
  manualDownloadingBody: "Cuando termine, cierra esta app, instala la nueva versión encima de la actual, ábrela y elige el mismo proyecto. En {{os}}:"
};
const triggersTab$7 = {
  intro: "Todo lo que puede iniciar trabajo sin que escribas nada.",
  schedules: "PROGRAMACIONES",
  schedulesBlurb: "Ejecuta un prompt a intervalos regulares.",
  context: "CONTEXTO",
  contextBlurb: "Compacta o limpia un agente a medida que se llena su contexto.",
  webhooks: "WEBHOOKS",
  webhooksBlurb: "Deja que un sistema externo envíe trabajo.",
  network: "Red",
  networkBlurb: "A qué pueden acceder en esta máquina tus compañeros de equipo de la organización."
};
const contextSection$7 = {
  cloud: {
    notYet: "Guardado, pero aún no se aplica. Los agentes de tu {{office}} todavía no se compactan ni se limpian solos. Tus reglas se conservan. En tu {{mainOffice}} funcionan como siempre.",
    summary: "{{rules}}, guardado",
    unread: "No se pudieron leer las reglas. No se pudo conectar con tu {{office}}, así que aquí no hay nada que cambiar. No se cambió nada.",
    tryAgain: "Reintentar"
  },
  loading: "Un momento…",
  intro: "Compactar se ejecuta cuando el turno de un agente termina con su contexto en el umbral o por encima. Un motor que no informa del número de tokens se compacta según el temporizador. Limpiar se ejecuta según su temporizador, cuando el contexto está al menos tan lleno como su umbral. Un umbral de 0% significa solo el temporizador.",
  compact: "Compactar",
  compactBlurb: "Resume el contexto para que el hilo continúe.",
  clear: "Limpiar",
  clearBlurb: "Descarta el contexto. No se resume nada.",
  clearCaution: "Limpiar descarta el contexto: no es una versión reducida de la compactación. Un agente a mitad de una tarea olvida lo que estaba haciendo. Déjalo desactivado salvo que conserves el contexto de otra forma.",
  extraFocus: "ENFOQUE ADICIONAL",
  extraFocusHint: "Se añade al comando de compactación del proveedor. Si está vacío, se envía solo el comando.",
  extraFocusPlaceholder: "Lo que el resumen debe conservar…",
  command: "COMANDO",
  commandHint: "Se envía tal cual. Si está vacío, se envía solo el comando de limpiar.",
  bothOff: "ambos desactivados",
  off: "Desactivado.",
  hintEvery: "Cada {{interval}}, cuando el contexto supere el {{pct}}%.",
  noSoonerThan: "INTERVALO MÍNIMO",
  contextBar: "UMBRAL DE CONTEXTO",
  contextBarHint: "Lo lleno que debe estar la ventana para que esto pueda ejecutarse. 0% = solo tiempo.",
  bigWindows: "UMBRAL EN VENTANAS GRANDES",
  bigWindowsHint: "Se usa en ventanas de ~1M de tokens, donde una fracción menor sigue siendo muchísimo texto.",
  hintCompact: "Cuando un turno termina al {{pct}}% ({{tokens}} tokens), o al {{large}}% ({{largeTokens}} tokens) en una ventana de 1M.",
  fallbackEvery: "TEMPORIZADOR DE RESPALDO, PARA MOTORES SIN RECUENTO DE TOKENS",
  fallbackEveryHint: "Un agente que informa del número de tokens no espera a esto. Se compacta cuando su turno termina en el umbral.",
  tokensSmall: "{{tokens}} tokens en una ventana de 200k.",
  tokensLarge: "{{tokens}} tokens en una ventana de 1M.",
  compactBarHint: "La compactación se ejecuta cuando un turno termina con ese tamaño.",
  zeroBarHint: "0% = solo el temporizador.",
  switchClear: "Limpiar al cambiar de trabajo",
  switchClearBlurb: "Cuando se despierta a un agente para un trabajo distinto del que tiene y su sesión es lo bastante antigua, escribe sus notas de traspaso, se limpia su contexto y después recibe el trabajo nuevo.",
  switchClearHint: "Al cambiar de trabajo, tras {{interval}} en una misma sesión.",
  switchClearAfter: "SOLO TRAS UNA SESIÓN DE",
  switchClearHeld: "La limpieza espera mientras el agente tenga un subagente en marcha. Un motor sin comando de limpiar no se toca.",
  switchClearCodexSize: "Los agentes de Codex también se limpian cuando su archivo de conversación supera los 100 MB, aunque esto esté desactivado."
};
const schedulesSection$7 = {
  justNow: "ahora mismo",
  ago: "hace {{unit}}",
  "in": "en {{unit}}",
  summaryNone: "ninguna",
  summary: "{{on}} de {{total}} activas",
  nothingScheduled: "Aún no hay nada programado.",
  addSchedule: "añadir una programación",
  newSchedule: "NUEVA PROGRAMACIÓN",
  label: "ETIQUETA",
  labelPlaceholder: "Para qué es esta ejecución",
  goesTo: "ENVIAR A",
  everyone: "todos",
  prompt: "PROMPT",
  promptPlaceholder: "Se envía tal cual en cada ejecución.",
  fired: "se ejecutó {{time}}",
  notFired: "aún no se ha ejecutado",
  next: "próxima {{time}}",
  beat: "♥ latido",
  noPrompt: "No hay prompt definido.",
  saved: "guardado",
  when: "CUÁNDO",
  beatCeiling: "El latido se adapta a lo tranquila que esté la planta, así que esto es el máximo, no el intervalo exacto."
};
const webhooksSection$7 = {
  summaryNone: "ninguno",
  summary: "{{count}} · {{state}}",
  live: "en línea",
  offline: "sin conexión",
  intro: "Cualquiera que tenga una URL y su secreto puede enviar trabajo. Cada endpoint tiene su propio secreto, así que revocar el acceso de uno no afecta a los demás.",
  noEndpoints: "Aún no hay endpoints.",
  minting: "generando…",
  addWebhook: "agregar webhook",
  newEndpointHint: "Un endpoint nuevo empieza desactivado. Copia su URL y su secreto, y luego actívalo.",
  unnamed: "sin nombre",
  reachable: "accesible",
  noUrlYet: "aún sin URL",
  serverOffline: "servidor sin conexión",
  name: "NOMBRE",
  namePlaceholder: "Quién lo llama",
  postTo: "POST A",
  noAddressYet: "Este endpoint aún no tiene una dirección pública. Aparecerá cuando el túnel lo detecte.",
  serverNotListening: "El servidor de webhooks no está escuchando, así que todavía no hay una dirección para compartir.",
  secret: "SECRETO",
  secretHint: "Quien llama debe incluirlo en el encabezado x-md-webhook-secret.",
  trust: "CONFIANZA",
  bodySchema: "ESQUEMA DEL CUERPO",
  editSchema: "editar esquema",
  schemaDesc: "cómo debe ser un cuerpo entrante",
  notValidJson: "JSON no válido: {{error}}. No se guardó nada.",
  saved: "guardado",
  saveSchema: "guardar esquema",
  sure: "¿Confirmas?",
  deleteIt: "eliminarlo",
  keep: "conservar"
};
const triggersUi$7 = {
  custom: "personalizado",
  customEllipsis: "personalizado…",
  min: "min",
  every: "cada…",
  onDays: "los días…",
  at: "a las",
  weekdays: "entre semana",
  everyDay: "todos los días",
  pickDayHint: "Elige al menos un día o nunca se ejecutará."
};
const triggerHistory$7 = {
  justNow: "ahora mismo",
  ago: "hace {{unit}}",
  "in": "en {{unit}}",
  kindDirective: "directiva",
  kindCommunication: "comunicación",
  decisionPending: "te necesita",
  decisionApproved: "aprobado",
  decisionRejected: "rechazado",
  decisionAuto: "permitido automáticamente",
  emptyMessage: "(mensaje vacío)",
  showLess: "ver menos",
  showAll: "ver los {{count}} caracteres",
  tailRejected: "Lo rechazaste. No se envió nada a la colmena.",
  tailNoReply: "Aún no hay respuesta. {{godName}} se encarga.",
  waitingForYou: "ESPERANDO TU RESPUESTA",
  unnamedSource: "origen sin nombre",
  from: "de",
  to: "para",
  unknown: "desconocido",
  theySent: "NOS ENVIARON",
  weReplied: "RESPONDIMOS",
  weSent: "ENVIAMOS",
  pendingDirectiveDesc: "Si lo apruebas, llega a {{godName}}, que pondrá a la colmena a trabajar en ello. Si lo rechazas, se descarta y no se ejecuta nada.",
  pendingDesc: "Si lo apruebas, {{godName}} lo lee. Si lo rechazas, se descarta y no se ejecuta nada.",
  approveTitle: "Pasar este mensaje a {{godName}}",
  oneSec: "un momento…",
  approve: "aprobar",
  rejectTitle: "Descartar este mensaje. No se envía nada",
  reject: "rechazar",
  task: "TAREA {{id}}",
  sectionWebhooks: "Webhooks",
  sectionWebhooksBlurb: "Todo lo que llegó a tus endpoints de webhook, junto a lo que respondió {{godName}}.",
  heldOne: "Hay un mensaje retenido que espera tu sí o tu no.",
  heldMany: "Hay {{count}} mensajes retenidos que esperan tu sí o tu no.",
  decideFailed: "No se pudo completar. Inténtalo de nuevo.",
  clearFailed: "No se pudo borrar. Inténtalo de nuevo.",
  emptyWebhookTitle: "Aún no hay mensajes de webhook.",
  emptyWebhookBody: "Cuando algo llegue a uno de tus endpoints, aparecerá aquí con la respuesta de {{godName}} debajo. Hasta ahora no ha llegado nada. Agrega un endpoint en Webhooks para obtener una URL que puedas compartir.",
  clearConfirm: "¿Eliminar los {{count}} mensajes? El registro se borrará para siempre.",
  deleteThem: "eliminarlos",
  keepThem: "conservarlos",
  clearHistoryTitle: "Eliminar el historial de esta sección",
  clearHistory: "borrar historial"
};
const fileTree$7 = {
  loading: "cargando…",
  copyPathTitle: "Copiar la ruta al portapapeles",
  namePlaceholder: "nombre",
  newFile: "Nuevo archivo",
  newFolder: "Nueva carpeta",
  rename: "Cambiar nombre",
  copyPath: "Copiar ruta",
  moveToBin: "Mover a la papelera"
};
const fileEditor$7 = {
  file: "ARCHIVO",
  edit: "editar",
  preview: "vista previa",
  editTitle: "Editar el código fuente",
  previewTitle: "Vista previa renderizada (del archivo guardado)",
  openInIde: "abrir en el IDE",
  openInIdeTitle: "Abrir este archivo en el IDE completo",
  closeTitle: "Cerrar (Esc)"
};
const gitTab$7 = {
  notARepo: "No es un repositorio git.",
  notARepoHint: "Ejecuta git init en la terminal del agente.",
  detachedHead: "HEAD DESACOPLADO",
  refresh: "actualizar",
  sectionStatus: "estado",
  sectionBranches: "ramas",
  sectionLog: "historial",
  staged: "preparados",
  changes: "cambios",
  untracked: "sin seguimiento",
  clean: "árbol de trabajo limpio",
  noCommits: "aún no hay commits",
  modified: "modificado",
  added: "agregado",
  deleted: "eliminado",
  renamed: "renombrado",
  unmerged: "sin fusionar",
  copyPath: "Copiar ruta"
};
const fullscreenTerminal$7 = {
  showAgentList: "Mostrar la lista de agentes",
  hideAgentList: "Ocultar la lista de agentes (terminal a todo el ancho)",
  lightTheme: "Cambiar al tema claro",
  darkTheme: "Cambiar al tema oscuro",
  toggleTheme: "Activar o desactivar el modo oscuro",
  exitFullscreen: "Salir del modo enfoque (Esc)",
  addAgent: "Agregar agente",
  respawnTitle: "Reabrir desde la última sesión: {{names}}. Los mismos ID, la memoria y las bandejas de entrada se reconectan solos",
  contextTitle: "Contexto: {{used}} / {{limit}} tokens ({{pct}}%)",
  modelTitle: "Modelo: {{model}}",
  cliDefault: "Predeterminado de la CLI",
  closeAgent: "Cerrar {{name}}: termina el proceso y archiva el agente",
  ideTip: "Abrir el IDE: explora y edita archivos en el espacio de trabajo de {{name}}, y ve sus cambios sin commit como diff.",
  openIdeAria: "Abrir el IDE",
  openTerminalTip: "Abrir la app de terminal del sistema en {{cwd}}: una shell normal en la carpeta de este agente, aparte de la terminal propia del agente.",
  openTerminalAria: "Abrir una terminal del sistema en la carpeta de este agente"
};
const memoryPanel$7 = {
  pill: "🧠 memoria",
  pillActive: "🧠 memoria",
  openTitle: "Buscar en la memoria compartida que van creando tus agentes",
  title: "MEMORIA DE LA COLMENA",
  intro: "Lo que tus agentes recuerdan entre sesiones, compartido entre ellos. Busca por significado, no solo por palabras exactas.",
  notSetUp: "Sin configurar",
  onReady: "Activado · listo",
  onGettingReady: "Activado · preparándose…",
  turnOff: "Desactivar",
  turnOn: "Activar",
  notInstalled: "La búsqueda por significado aún no está instalada.",
  setUpInPrereqs: "configúrala en Requisitos previos →",
  plainNotesStill: "Sin ella, los agentes siguen guardando notas simples.",
  searchLanguage: "Idioma de búsqueda",
  modelFast: "Rápido",
  modelFastDetail: "Solo inglés · ~90 MB",
  modelMultilingual: "Multilingüe",
  modelMultilingualDetail: "todos los idiomas · ~300 MB",
  searchPlaceholder: "Buscar por significado…",
  nothingMatched: "Aún no hay coincidencias.",
  searchFailed: "No se pudo buscar"
};
const threads$7 = {
  noSubject: "(sin asunto)",
  empty: "Aún no hay conversaciones. Los mensajes que reciba este agente aparecerán aquí como hilos.",
  less: "menos",
  more: "más",
  replyPlaceholder: "Responder a {{name}}…",
  send: "Enviar"
};
const skillsTab$7 = {
  installed: "Instaladas",
  browse: "explorar",
  searchInstalled: "Buscar habilidades instaladas…",
  searchCatalog: "Buscar en el catálogo de habilidades…",
  categoryTitle: "Categorías tal como las publica el catálogo",
  allCategories: "todas las categorías",
  allPublishers: "todos los editores",
  loading: "cargando…",
  refresh: "actualizar",
  scanning: "Analizando…",
  noSkillsInstalled: "Aún no hay habilidades instaladas. Abre Explorar para ver qué hay disponible.",
  nothingMatches: "Nada coincide con esa búsqueda.",
  openFolder: "abrir carpeta",
  shipsWithApp: "incluida con la app",
  deleteConfirm: "¿eliminar {{name}}?",
  removing: "eliminando…",
  uninstall: "desinstalar",
  loadingCatalog: "Cargando el catálogo…",
  cachedCopy: "Se muestra una copia en caché ({{error}}).",
  matching: "{{count}} coincidencias",
  matchingFirst: "{{count}} coincidencias · se muestran las primeras {{shown}}",
  curatedBy: "seleccionadas por abubakarsiddik31/claude-skills-collection",
  installing: "instalando…",
  install: "instalar",
  learnMore: "más información",
  installFailed: "error al instalar",
  removeFailed: "no se pudo eliminar",
  uninstallFailed: "error al desinstalar",
  catalogUnreachable: "no se pudo acceder al catálogo"
};
const workersTab$7 = {
  stopping: "deteniendo",
  working: "trabajando",
  liveWorkers: "Temporales activos",
  liveIntro: "Agentes temporales que {{godName}} inicia, uno por trabajo. Trabajan hasta terminar, responden en el hilo y luego se cierran.",
  noneRunning: "No hay temporales en ejecución ahora.",
  repliesToSlack: "responde en un hilo de Slack",
  stoppingEllipsis: "deteniendo…",
  stop: "detener",
  workerIdTitle: "ID de temporal / PTY",
  baseBranchTitle: "rama base de la que se creó el worktree",
  base: "base: {{branch}}",
  upSinceTitle: "tiempo desde que se inició",
  up: "activo {{age}}",
  idleTitle: "tiempo desde la última salida de la terminal",
  ptyGone: "pty cerrado",
  idle: "inactivo {{age}}",
  tokensTitle: "tokens acumulados (entrada+salida+caché)",
  tokens: "tokens {{value}}",
  uncapped: "sin límite",
  preserved: "Worktrees conservados ({{count}})",
  preservedIntro: "Temporales terminados cuyo worktree tenía trabajo sin integrar. Se conservan, nunca se descartan automáticamente y se liberan cuando el trabajo llega a su rama base.",
  keptAgo: "conservado hace {{age}}"
};
const memoryGraph$7 = {
  topics: "temas",
  refresh: "actualizar",
  readingMemory: "leyendo la memoria…",
  topicsShown: "mostrando {{shown}} de {{total}} temas",
  loadingMemory: "cargando la memoria…",
  messageLinks: "{{count}} vínculos de mensajes",
  knowsAbout: "{{a}} sabe de “{{b}}”",
  messagesLast: "{{count}} mensajes · último: {{act}}",
  noMemory: "Aún no hay memoria registrada.",
  legendRequest: "solicitud",
  legendQuery: "consulta",
  legendPropose: "propuesta",
  legendAgreeDone: "acuerdo/hecho",
  legendRefuse: "rechazo",
  legendInformTopic: "aviso/tema"
};
const integrations$7 = {
  where: {
    officeKey: {
      here: "Este ordenador no guarda ninguna clave de xAI. Grok aquí usa su propio inicio de sesión.",
      cloudLine: "Grok en tu Cloud Office usa esta clave cuando no hay un inicio de sesión de xAI activo, cobrada por token. Los agentes de Claude Code y Codex de tu Cloud Office también pueden leerla. Los agentes que arranquen después de guardar la reciben.",
      kept: "Hay una clave guardada en tu Cloud Office. No se vuelve a mostrar.",
      removing: "Se quita de tu Cloud Office al guardar.",
      placeholder: "Pega la clave",
      replace: "Pega una clave nueva para reemplazarla",
      label: "Clave de xAI para tu Cloud Office"
    },
    title: "Dónde funciona",
    here: "Este ordenador",
    cloud: "Cloud Office",
    chip: {
      here: "Este ordenador",
      cloud: "Cloud Office",
      both: "Ambos",
      off: "Desactivado"
    },
    hereOn: "Activado. Los agentes de este ordenador pueden usarlo.",
    hereOff: "Desactivado en este ordenador.",
    cloudOn: "Activado. Los agentes de tu Cloud Office pueden usarlo, también mientras este ordenador duerme.",
    cloudOff: "Desactivado en tu Cloud Office.",
    noOffice: "Aún no tienes Cloud Office. Hace trabajar a tus agentes mientras este ordenador duerme.",
    rent: "Alquilar un Cloud Office",
    notSetUp: "Cloud Office sin configurar. Tu plan incluye uno.",
    setUp: "Configurar",
    away: "Ahora no está conectado a este ordenador. Abre tu Cloud Office desde la barra lateral para verlo todo aquí.",
    asleep: "Ahora está dormido. Despierta tu Cloud Office para verlo todo aquí.",
    notYet: "Aún no disponible",
    connHere: "Activado. Su clave se queda en este ordenador.",
    connNotYet: "Una conexión pegada aquí aún no puede llegar a un Cloud Office.",
    ghHere: "Los agentes de este ordenador usan tu token.",
    keyHere: "Los motores de este ordenador que necesitan esta clave la usan.",
    keyCloud: "Si está activado, los motores de tu Cloud Office que aceptan esta clave la usan, cobrada por token, en lugar de su propio inicio de sesión. Los agentes de Claude Code y Codex de tu Cloud Office también pueden leerla. Los agentes que arranquen después de guardar la reciben.",
    keyNotYet: "Las claves de proveedores de IA aún no pueden llegar a un Cloud Office.",
    secretHere: "Guardado en este ordenador. Sus agentes pueden leerlo.",
    slack: {
      answersIn: "Responde en",
      cloudLine: "Funciona mientras este ordenador duerme.",
      hereLine: "Solo mientras este ordenador está despierto.",
      now: "Respondiendo aquí ahora.",
      pickedForYou: "Elegido para ti.",
      notSetUp: "Slack responderá en {{place}} cuando esté configurado.",
      moves: "Slack se mueve a {{place}} al guardar.",
      placeHere: "este ordenador",
      placeCloud: "tu {{office}}",
      postTitle: "Los agentes pueden publicar en Slack",
      postLine: "Los agentes pueden iniciar un mensaje en Slack, no solo responder.",
      postOn: "Los agentes pueden iniciar mensajes desde aquí.",
      postOff: "Los agentes solo responden desde aquí.",
      postSetUp: "Configura Slack primero y luego elige desde dónde publican los agentes.",
      postNotHere: "Hoy solo puede publicar el lugar donde responde Slack.",
      postNotSaved: "No se pudo guardar la publicación en tu Cloud Office."
    }
  },
  nango: {
    item: {
      title: "Conectar con Nango",
      line: "Integraciones protegidas con Nango",
      connected: "{{n}} conectadas"
    },
    search: "Buscar integraciones",
    connected: "Conectadas",
    all: "Todas las integraciones",
    edit: "Editar",
    remove: "Quitar",
    open: "Abrir su página",
    card: {
      notCallable: "Los agentes aún no pueden usarla"
    },
    editNote: "Aún no se puede volver a iniciar sesión en esta cuenta. Para usar otra cuenta, quita esta y conecta de nuevo.",
    again: "Volver a iniciar sesión",
    againLine: "Vuelve a iniciar sesión en {{app}} con Nango, con la misma cuenta u otra. Sus agentes y dónde se ejecuta siguen igual.",
    waiting: "Termina en tu navegador. La cuenta aparecerá aquí sola cuando inicies sesión.",
    againWaiting: "Termina en tu navegador. Esto se actualiza solo cuando vuelvas a iniciar sesión.",
    againExpired: "La página de inicio de sesión caducó. Pulsa Volver a iniciar sesión para obtener otra.",
    againFailed: "No se pudo volver a iniciar sesión. Inténtalo de nuevo, o quítala y conéctala otra vez.",
    againHere: "Abre la ventana de este Mac para volver a iniciar sesión.",
    againToast: "{{provider}} volvió a iniciar sesión.",
    done: "Listo",
    connectedLine: "{{app}} está conectado.",
    againDone: "{{app}} volvió a iniciar sesión."
  },
  hub: {
    head: {
      title: "Integraciones",
      summary: "{{set}} configuradas · requieren revisión: {{look}}"
    },
    mach: {
      here: "Esta computadora",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "Apps y servicios",
      providers: "Proveedores de IA",
      keys: "Claves y secretos"
    },
    kind: {
      "in": "Eventos entrantes",
      inBody: "Algo pasa fuera y tu oficina se despierta para atenderlo.",
      use: "Disponible para agentes",
      useBody: "Tus agentes actúan en otros servicios, con un inicio de sesión o un token de API.",
      count: "{{n}} activas",
      all: "Ver todo"
    },
    name: {
      account: "Cuenta de {{app}}",
      slackApp: "App de Slack",
      githubGit: "GitHub para git y gh"
    },
    preset: {
      token: {
        use: "Token de API, disponible para agentes",
        both: "Token de API, trae trabajo, disponible para agentes"
      }
    },
    list: {
      search: "Buscar apps y servicios",
      connected: "Conectadas",
      elsewhere: "En otra oficina",
      webhooks: "Webhooks",
      others: "Todas las apps y servicios",
      custom: "API personalizadas",
      nango: "Inicio de sesión con Nango",
      preset: "Predefinidos",
      addHook: "Agregar un webhook",
      none: "Nada coincide."
    },
    line: {
      "in": "Trae trabajo",
      use: "Disponible para agentes",
      both: "Trae trabajo, disponible para agentes",
      answered: "responde {{name}}",
      repos: "{{n}} repositorios",
      allRepos: "todos los repositorios",
      keyFailed: "la clave falló"
    },
    chip: {
      on: "Activado",
      off: "Desactivado",
      live: "En línea",
      look: "Requiere revisión",
      connected: "Conectado",
      soon: "Próximamente",
      waiting: "Esperando a GitHub",
      token: "Conectado con un token"
    },
    sec: {
      "in": "Eventos entrantes",
      use: "Qué pueden hacer los agentes",
      activity: "Actividad"
    },
    "in": {
      off: "Desactivado. Conectar no activa estos eventos.",
      "switch": "Despertar mi oficina cuando pase esto",
      pr: "Pull requests",
      issues: "Issues",
      checks: "Comprobaciones fallidas",
      push: "Pushes",
      who: "Quién responde",
      address: "Dirección para pegar en {{app}}",
      secret: "Secreto",
      copy: "Copiar",
      noEvents: "{{app}} no trae eventos por sí solo. Para despertar tu oficina desde {{app}}, agrega un webhook."
    },
    use: {
      gh: {
        line: "Una sola conexión. git, gh y la API de GitHub la usan, en esta computadora y en tu Cloud Office.",
        connect: "Conectar GitHub",
        waiting: "Termina en tu navegador. Esta página se actualiza sola.",
        account: "Sesión iniciada en GitHub como {{who}}",
        can: "Pueden clonar y hacer push con git, usar gh, y leer y modificar issues y pull requests en estos repositorios.",
        adv: "GitHub Enterprise u otro host: usa un token",
        host: "Host",
        old: "Tienes dos tokens de GitHub de antes: API de GitHub y Repositorios Git. Siguen funcionando. Conecta una vez para reemplazar ambos.",
        tokenOnly: "Pega un token. git, gh y la API de GitHub lo usan.",
        tokened: "Conectado con un token. git, gh y la API de GitHub lo usan. El token decide a qué repositorios pueden acceder.",
        cloudLine: "Esto envía una copia del token de esta computadora a tu Cloud Office. git, gh y la API de GitHub lo usan allí.",
        cloudNoToken: "Conecta GitHub primero en esta computadora, o configúralo en una ventana de tu Cloud Office.",
        restart: "Un agente en ejecución recibe el token nuevo al reiniciarse."
      },
      repos: "Repositorios",
      reposAll: "Todos los repositorios",
      reposSel: "Repositorios seleccionados",
      reposMore: "¿No aparece? Agrégalo en GitHub",
      agents: "Qué agentes",
      agentsAll: "Todos los agentes",
      agentsSel: "Agentes seleccionados",
      token: "Token de API",
      tokenSave: "Los agentes nunca ven el token.",
      customHelp: "Apunta la URL base a cualquier API REST y luego elige cómo espera la clave: un bearer token, un encabezado con el nombre que elijas, un encabezado con una palabra de prefijo, un parámetro de consulta, HTTP basic o ninguno.",
      moreFields: "Más ajustes",
      test: "Probar conexión",
      disconnect: "Desconectar",
      connect: "Conectar",
      cloudSw: "Usar en Cloud Office",
      noAct: "Un webhook solo trae eventos. Nada aquí permite que los agentes actúen.",
      soon: "Pronto podrás iniciar sesión en {{app}}. Aún no hay nada que configurar.",
      keyFailed: "Esta clave no pasó la prueba. Los agentes no pueden usar {{app}} hasta que la pase.",
      signedIn: "Los agentes usan tu sesión de {{app}}. Nunca ven la contraseña ni el token."
    },
    sl: {
      what: "La gente le escribe a tu oficina en Slack y el agente que elijas responde en el hilo.",
      line: "Línea de Slack",
      useLine: "Los agentes responden solo por esta línea. Slack no se ofrece a los agentes como servicio para leer o publicar en otros lugares.",
      post: "Publicar en Slack por su cuenta",
      postLine: "Publica novedades que no empezaron en Slack.",
      setup: "Configuración: tokens y canal",
      bot: "Token del bot",
      app: "Token de la app",
      channel: "ID del canal",
      manifest: "Copiar manifiesto"
    },
    cl: {
      hook: "Una Cloud Office aún no puede recibir llamadas de webhook."
    },
    foot: {
      idle: "Nada se guarda solo. Haz clic en Guardar para aplicar los cambios.",
      discard: "Descartar",
      save: "Guardar"
    },
    cancel: "Cancelar",
    prov: {
      line: "Las claves con las que funcionan los motores de tus agentes."
    },
    keys: {
      line: "Secretos propios que los agentes usan por su nombre."
    },
    key: {
      saved: "Guardada",
      unset: "Sin configurar"
    }
  },
  slack: {
    answersIn: {
      title: "Responde en",
      desc: "Una app de Slack responde en una sola oficina. Al moverla, primero se desactiva Slack donde responde ahora.",
      auto: "Automático ({{office}} ahora)",
      here: "{{office}} (esta computadora)",
      moving: "Moviendo",
      moved: {
        word: "Slack ahora responde en tu {{office}}.",
        offHere: "Está desactivado en esta computadora.",
        offThere: "Está desactivado en tu {{office}}."
      },
      still: "No cambió nada. Slack sigue respondiendo en tu {{where}}.",
      unreachable: "No se pudo conectar con tu {{office}}.",
      refused: "Tu {{office}} lo rechazó.",
      badTarget: "Esa oficina no se conoce aquí.",
      failed: "No se pudo mover Slack.",
      force: {
        word: "No se puede conectar con tu {{office}}, así que su Slack podría seguir activo.",
        text: "Si lo activas aquí de todos modos, ambos podrían responder hasta que se pueda conectar con tu {{office}}, y los mensajes se repartirán entre los dos.",
        button: "Activarlo aquí de todos modos"
      },
      forced: {
        word: "Slack ahora responde en esta computadora.",
        text: "No se pudo conectar con la Cloud Office, así que su Slack podría seguir activo. Hasta que se conecte, ambos podrían responder y los mensajes se repartirán entre los dos."
      },
      missing: {
        word: "Slack aún no está configurado.",
        text: "Conecta Slack primero en esta computadora y luego elige dónde responde."
      },
      tryAgain: "Reintentar",
      rowLine: "Elige la oficina en la que responde Slack.",
      whose: "La app de Slack es de esta computadora y se configura en la ventana propia de esta computadora. Al moverla, se lleva a esa oficina."
    }
  },
  errLabel: "Ponle una etiqueta.",
  errId: "No se pudo obtener un ID válido a partir de la etiqueta.",
  errBaseUrl: "La URL base es obligatoria.",
  errBaseUrlFormat: "La URL base debe empezar por https:// (o http://127.0.0.1 / localhost para un destino local).",
  errHeader: 'El nombre del encabezado debe tener de 1 a 64 caracteres: A-Z, 0-9 o "-".',
  couldNotSave: "No se pudo guardar.",
  added: "Integración agregada.",
  updated: "Integración actualizada.",
  removed: "Se eliminó “{{label}}”.",
  couldNotRemove: "No se pudo eliminar.",
  testFailed: "No se pudo ejecutar la prueba.",
  connected: "✓ Conectado",
  connectedWith: "✓ Conectado ({{status}})",
  failed: "✕",
  backToList: "← Integraciones",
  pickTemplate: "Elige una plantilla",
  galleryDesc: "Elige lo que vas a conectar. La plantilla define los valores predeterminados. Elige REST personalizada para cualquier cosa que no aparezca.",
  anyHttpApi: "Cualquier API HTTP",
  "continue": "continuar",
  backToTemplates: "← Plantillas",
  needsSecret: "Requiere {{label}}",
  publicApi: "API pública: no necesita secreto",
  label: "Etiqueta",
  labelHint: "Se muestra en tu lista. ID",
  fixed: "fijo",
  baseUrl: "URL base",
  baseUrlHint: "Definida por la plantilla {{label}}.",
  preset: "predefinida",
  authentication: "Autenticación",
  setByTemplate: "definido por la plantilla",
  headerName: "Nombre del encabezado",
  headerHint: "El secreto se envía como {{header}}: <secret>.",
  saved: "guardado",
  replaceKey: "Reemplazar clave",
  pasteYour: "Pega tu",
  writeOnly: "Solo escritura",
  secretDesc: "Se cifra en el proceso principal y no se vuelve a mostrar. Para cambiarlo, pega una clave nueva. La anterior no se puede recuperar.",
  blankKeepsKey: "Déjalo en blanco para conservar la clave guardada.",
  availability: "Disponibilidad",
  enabled: "activada",
  disabled: "desactivada",
  availableToAll: "✓ Disponible para todos los temporales",
  notAvailableYet: "Aún no disponible para temporales",
  addSecretToEnable: "Agrega un secreto y actívala para que esté disponible.",
  readyOnceSaved: "Lista en cuanto se guarde.",
  disabledNoUse: "Desactivada. Ningún temporal puede usarla.",
  v1Note: "Cada integración activada está disponible para todos los temporales. Pronto podrás limitarla por temporal.",
  testConnection: "Probar conexión",
  testing: "probando…",
  testAfterSave: "Primero guarda la integración y luego prueba la conexión real.",
  testLiveDesc: "Hace una prueba real de solo lectura contra la URL base con el secreto guardado.",
  saveIntegration: "Guardar integración",
  saveChanges: "Guardar cambios",
  title: "Integraciones",
  titleDesc: "Conecta herramientas externas para que tus agentes puedan leerlas y actuar en ellas. Los secretos se guardan cifrados en el proceso principal y no se vuelven a mostrar.",
  addIntegration: "agregar integración",
  empty: "Aún no hay integraciones. Conecta GitHub o una API REST personalizada para que tus agentes puedan usarla.",
  addFirst: "agregar tu primera integración",
  count: "{{count}} integraciones · {{usable}} disponibles para temporales",
  needsSecretShort: "Falta el secreto",
  test: "probar",
  edit: "editar",
  screen: {
    greyed: {
      inbound: {
        cloud: "Una Cloud Office aún no puede recibir llamadas de webhook."
      },
      slack: {
        cloud: "Una Cloud Office aún no puede recibir mensajes de Slack.",
        name: "Mensajes de Slack"
      }
    },
    title: "Integraciones",
    summary: "{{set}} configuradas · {{look}} requieren revisión",
    orchestrator: "el orquestador",
    listLabel: "Lista de integraciones",
    search: "Buscar integraciones y claves",
    filter: {
      label: "Mostrar",
      all: "Todas",
      look: "Requieren revisión"
    },
    group: {
      connected: "Apps conectadas",
      providers: "Proveedores",
      chat: "Apps de chat",
      webhooks: "Webhooks",
      apps: "Apps que usan tus agentes",
      keys: "Claves y secretos",
      accounts: "Tus cuentas"
    },
    run: {
      providers: "Proveedores de IA",
      custom: "Secretos personalizados"
    },
    notAdded: "Aún no se agregó. Los agentes nunca ven la clave.",
    addApp: "Agregar una app",
    noneConnected: "Aún no hay nada conectado. Elige una app abajo.",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}}: clave guardada",
      unset: "{{name}}: aún sin clave"
    },
    keysPage: {
      title: "Claves y secretos",
      line: "{{set}} de {{total}} claves de proveedor · {{custom}} propias",
      chip: "{{n}} guardadas",
      back: "Todas las claves y secretos",
      noSecrets: "Aún no tienes secretos propios."
    },
    addWebhook: "Agregar un webhook",
    addSecret: "Agregar un secreto",
    newSecret: "Nuevo secreto",
    nothingLooks: "Nada requiere revisión.",
    needLookCount: "Requieren revisión: {{count}}",
    pickOne: "Elige una integración a la izquierda.",
    on: "Activado",
    off: "Desactivado",
    answeredBy: "Respondido por",
    tab: {
      label: "Secciones de {{name}}",
      setup: "Configuración",
      who: "Quién responde",
      activity: "Actividad"
    },
    foot: {
      idle: "Nada se guarda solo. Haz clic en Guardar para aplicar los cambios."
    },
    chip: {
      slack: {
        off: "Desactivado",
        needs: "Falta configurar",
        events: "Faltan eventos",
        live: "En línea",
        down: "Sin conexión",
        starting: "Iniciando",
        moved: "En la oficina"
      },
      hook: {
        unsaved: "Sin guardar",
        off: "Desactivado",
        creating: "Iniciando",
        ready: "Activado",
        failed: "Requiere revisión",
        removing: "Se quita al guardar"
      },
      conn: {
        off: "Desactivado",
        needsKey: "Falta la clave",
        failed: "Requiere revisión",
        passed: "Activado",
        ready: "Activado",
        removing: "Se quita al guardar",
        unsaved: "Sin guardar"
      },
      key: {
        saved: "Guardada",
        unset: "Sin configurar",
        pending: "Sin guardar"
      }
    },
    line: {
      off: "Desactivado",
      starting: "Iniciando",
      slackMoved: "Responde en tu {{office}}.",
      slackMovedElsewhere: "Responde en otra oficina.",
      answeredBy: "Responde {{name}}",
      offAnsweredBy: "Desactivado. Cuando se active, responde {{name}}",
      liveIn: "en línea en {{team}}",
      addedOnSave: "Se agrega al hacer clic en Guardar",
      removedOnSave: "Se quita al hacer clic en Guardar",
      hookFailed: "No se pudo crear su dirección",
      hookCreating: "Creando su dirección",
      customSecret: "Todos los agentes pueden leerlo",
      conn: {
        off: "Desactivado. Los agentes no pueden llamarla",
        needsKey: "Falta su clave",
        failed: "La clave no pasó la prueba",
        passed: "Conectado, prueba superada",
        ready: "Conectado"
      }
    },
    slack: {
      needsEvents: "Faltan eventos: {{events}}",
      checkAgain: "Volver a comprobar",
      workspace: "Espacio de trabajo {{team}}"
    },
    who: {
      webhookLead: "Quién atiende una llamada a este webhook. Un webhook sin agente propio va al predeterminado de abajo. Si ese agente está detenido, responde {{godName}}.",
      thisWebhook: "Este webhook",
      defaultShared: "Lo comparten todos los webhooks que no indican un agente."
    },
    key: {
      value: "Clave",
      replace: "Valor nuevo",
      stored: "Guardada. Escribe una nueva para reemplazarla"
    },
    conn: {
      removeOnSave: "Esta conexión se quita al hacer clic en Guardar."
    },
    activity: {
      reading: "Leyendo",
      empty: "Aún no hay nada",
      emptyLine: "Lo que entra y sale por esta integración aparece aquí, de lo más reciente a lo más antiguo.",
      unsaved: "Empieza cuando se guarde.",
      fallback: {
        "in": "Llegó algo",
        out: "Salió algo",
        error: "Algo falló",
        info: "Pasó algo"
      }
    },
    addSheet: {
      customApi: "Integración de API personalizada",
      webhook: {
        github: "Issues, pull requests y pushes",
        linear: "Issues y comentarios de Linear",
        telegram: "Mensajes a tu bot de Telegram",
        custom: "Cualquier servicio que pueda llamar a una dirección web"
      }
    }
  },
  accounts: {
    confirmLine: "Para conectar tus cuentas, confirma esta computadora.",
    tilesHead: "Aún sin conectar",
    viaNango: "Iniciarás sesión a través de Nango, nuestro socio de conexión.",
    gmailSendOnly: "Esta conexión solo envía correo. Para que los agentes lean tu correo, conecta Gmail en el propio motor: el conector de Gmail en claude.ai para Claude Code, o el plugin de Gmail en Codex.",
    tile: {
      "google-mail": "Enviar correo",
      "google-calendar": "Leer y modificar eventos del calendario",
      "google-drive": "Leer y modificar solo los archivos que crean tus agentes",
      notion: "Leer y modificar las páginas que compartes",
      github: "Leer y modificar repositorios e issues",
      linear: "Leer y modificar issues",
      jira: "Leer y modificar issues",
      slack: "Leer y enviar mensajes"
    },
    tileOther: "Leer y modificar lo que permitas al iniciar sesión",
    notCallable: "Puedes conectarlo, pero los agentes aún no pueden usarlo",
    everyAgent: "todos los agentes",
    useOnMac: "Usar en esta Mac",
    useInCloud: "Usar en Cloud Office",
    agentsMac: "Agentes en esta Mac",
    agentsCloud: "Agentes en tu Cloud Office",
    allAgents: "Todos los agentes",
    allAgentsOn: "Activado para todos los agentes de esta oficina",
    desc: "{{line}}. Un agente al que se lo actives actúa en tu nombre allí.",
    macOff: "Usar en esta Mac está desactivado, así que ningún agente de aquí puede usarlo.",
    cloudOff: "Usar en Cloud Office está desactivado, así que ningún agente de allí puede usarlo.",
    noOffice: "Todavía ninguna Cloud Office usa esto.",
    asleep: "Despierta tu Cloud Office para cambiar esto.",
    unreachable: "No se pudo conectar con tu Cloud Office, así que ahora no se puede cambiar esto.",
    macAgentsHere: "Estos son los agentes de esta Mac. Abre la ventana de esta Mac para cambiarlos.",
    disconnectHere: "Abre la ventana de esta Mac para desconectar",
    disconnectSub: "Lo quita de esta Mac y de tu Cloud Office",
    comingSoon: "Próximamente",
    notAvailable: "Aún no disponible",
    partSaved: "Algunos cambios no se guardaron. Los interruptores muestran lo que está guardado ahora. Inténtalo de nuevo.",
    keysCloud: "{{inCloud}} de {{count}} propias en tu Cloud Office",
    keysMac: "{{count}} propias en esta Mac",
    more: "Más",
    key: {
      inCloud: "Hay una copia en tu Cloud Office.",
      onlyHere: "Solo en esta Mac.",
      reserved: "Solo en esta Mac. Tu Cloud Office reserva este nombre para sí. Para usar la clave allí, agrégala con otro nombre.",
      reservedSent: "Hay una copia en tu Cloud Office, pero reserva este nombre para sí, así que los agentes no la reciben. Desactívala para quitar esa copia.",
      unreachable: "No se guardó. No se pudo conectar con tu Cloud Office. La clave sigue en esta Mac.",
      refused: "No se guardó. Tu Cloud Office no aceptó la copia. Inténtalo de nuevo."
    }
  },
  officeHooks: {
    move: {
      busy: "Guarda o descarta primero tus otros cambios de webhooks y luego elige dónde llega este.",
      toCloud: "Se muda a tu Cloud Office cuando pulsas Guardar, con un secreto nuevo. Luego pega su nueva dirección y el secreto en la otra aplicación.",
      toHere: "Se muda a este ordenador cuando pulsas Guardar, con un secreto nuevo. Luego pega su nueva dirección y el secreto en la otra aplicación.",
      keptHere: "Tu Cloud Office no aceptó {{name}}, así que se queda en este ordenador.",
      keptCloud: "{{name}} no se pudo guardar en este ordenador, así que se queda en tu Cloud Office.",
      rowCloud: "Se muda al Cloud Office al guardar",
      rowHere: "Se muda a este ordenador al guardar"
    },
    notAvailable: {
      word: "No está en esta versión",
      text: "Esta versión no puede enviar llamadas webhook a un Cloud Office. No se cambió nada."
    },
    reading: "Leyendo tu Cloud Office.",
    unreachable: {
      word: "No se pudo llegar a tu Cloud Office",
      text: "Esta es la lista que dio la última vez. No se cambió nada.",
      said: "Dijo: {{error}}"
    },
    tryAgain: "Intentar de nuevo",
    removedOnSave: "Este webhook se va cuando pulsas Guardar.",
    switchLabel: "{{name}} activo en tu Cloud Office",
    who: {
      label: "Quién responde",
      orchestrator: "El orquestador de la oficina",
      orchestratorNamed: "{{name}}, quien dirige tu oficina"
    },
    address: {
      label: "Dirección para pegar en la otra aplicación",
      info: "Tu oficina sirve esta dirección mientras funciona, aunque esta aplicación esté cerrada."
    },
    secret: {
      label: "Secreto",
      once: "Cópialo ahora, no se muestra otra vez.",
      set: "Hay un secreto puesto. Tu oficina lo guarda y nunca lo devuelve.",
      none: "Todavía no hay secreto."
    },
    mode: {
      label: "Qué pasa",
      info: "El modo estricto retiene cada mensaje hasta que digas que sí.",
      choice: {
        strict: "Retener cada mensaje para mí",
        "allow-all": "Dejar pasar todo",
        "communication-only": "Dejar pasar mensajes, retener el trabajo"
      }
    },
    held: {
      title: "Esperando tu visto bueno: {{n}}",
      none: "Nada espera.",
      from: "De {{name}}",
      someone: "alguien sin nombre",
      approve: "Aprobar",
      decline: "Rechazar",
      failed: "No se pudo llegar a tu oficina. Nada cambió."
    },
    landsIn: {
      label: "Llega en",
      here: {
        title: "Este ordenador",
        sub: "Las llamadas llegan aquí mientras este ordenador está despierto."
      },
      cloud: {
        title: "Cloud Office",
        sub: "Las llamadas llegan a tu oficina, aunque esta aplicación esté cerrada.",
        none: "Todavía no tienes un Cloud Office. Uno recibe llamadas mientras este ordenador duerme.",
        notYet: "Todavía no se puede. Telegram solo puede apuntar su bot a este ordenador."
      },
      rent: "Alquilar un Cloud Office"
    },
    error: {
      officeUnreachable: "No se pudo llegar a tu Cloud Office. No se cambió nada.",
      tooOld: "Tu Cloud Office todavía no puede recibir llamadas webhook. Las recibirá tras su próxima actualización.",
      noSecretStore: "Tu oficina todavía no puede guardar un secreto, así que no se guardó nada.",
      badSecret: "Ese secreto es demasiado largo para tu oficina. No se guardó nada.",
      notSaved: "Tu oficina no lo guardó. Inténtalo de nuevo."
    }
  }
};
const kanban$7 = {
  count: "{{count}} tareas",
  newWorkHint: "¿trabajo nuevo? envíaselo a {{godName}} (pestaña de monitor)",
  colTodo: "PENDIENTE",
  colDoing: "EN CURSO",
  colBlocked: "BLOQUEADO",
  colDone: "HECHO",
  openTaskDetails: "abrir detalles de la tarea",
  needsYouTitle: "esperando TU respuesta: mira la pestaña PREGÚNTAME",
  dismissTitle: "descartar esta tarea (la quita del tablero)",
  dismissAria: "descartar tarea",
  taskTitle: "TAREA",
  unassigned: "sin asignar",
  noDescription: "(esta tarjeta no tiene descripción)",
  humanQA: "PREGUNTAS PARA TI",
  awaitingAnswer: "ESPERANDO TU RESPUESTA: PESTAÑA PREGÚNTAME",
  dependsOn: "DEPENDE DE",
  assign: "asignar",
  priority: "Prioridad {{level}}/5"
};
const queueComposer$7 = {
  recording: "● grabando: haz clic en detener para transcribir",
  transcribing: "transcribiendo…",
  voice: "voz",
  busyQueued: "{{name}} está trabajando · {{count}} en cola",
  heldFloor: "en espera: entrega pausada en toda la planta",
  heldDraft: "en espera: la terminal de {{name}} tiene texto sin enviar en el prompt",
  heldPicker: "en espera: hay un selector de comandos de barra abierto en la terminal de {{name}}",
  heldExited: "en espera: la terminal de {{name}} se cerró",
  heldPrompt: "en espera: {{name}} pide un permiso o una respuesta en su terminal. Respóndelo allí; no se escribe nada en él",
  wakeUnconfirmed: "sin confirmar: se escribió correo a {{name}} sin señal de que lo tomara. No se vuelve a escribir solo",
  wakeUnconfirmedTitle: "Escribir ese correo a {{name}} una vez más. Revisa antes su terminal: puede que ya haya entrado.",
  sendingOneByOne: "enviando a {{name}} uno por uno…",
  pausedTitle: 'La entrega automática está en pausa para toda la planta. Reanúdala en el Centro de mando o usa "enviar ahora" en un mensaje de abajo.',
  dropToAttach: "SUELTA PARA ADJUNTAR",
  queue: "COLA",
  closePicker: "cerrar selector",
  recoverPrompt: "recuperar prompt",
  clearAllTitle: "Borrar todos los mensajes en cola",
  clearAll: "borrar todo",
  removeAttachment: "Quitar adjunto",
  messagePlaceholder: "Mensaje para {{name}}",
  busyPlaceholder: "{{name}} está trabajando: deja un mensaje en cola",
  files: "archivos",
  folder: "carpeta",
  collapse: "Contraer este mensaje",
  showFull: "Mostrar el mensaje completo",
  seeLess: "ver menos",
  seeMore: "ver más",
  sendNowTitle: "Entregar este mensaje aunque la entrega automática esté en pausa. Pasa al principio de la cola y se escribe en cuanto la terminal quede libre.",
  sendNow: "enviar ahora",
  sendingWhenFree: "se enviará al quedar libre…",
  boxGoneChip: "Puede que ya se haya enviado",
  boxGoneTitle: "{{name}} se reinició antes de que la app pudiera saber si esto entró. Revisa la conversación y luego escríbelo de nuevo o quítalo. Nada de lo que viene detrás se envía hasta entonces.",
  movedChip: "Sin confirmar",
  movedTitle: "Se escribió en la terminal de {{name}} y se pulsó Enter, pero {{name}} no lo tomó como un prompt: puede que el Enter respondiera a algo en su pantalla. No se vuelve a escribir solo. Revisa la terminal y luego escríbelo de nuevo o quítalo. Nada de lo que viene detrás se envía hasta entonces.",
  stuckChip: "Atascado en el cuadro de texto",
  stuckTitle: "Se escribió en la terminal de {{name}}, pero no se envió. Nada de lo que viene detrás se envía hasta que este salga.",
  pressReturn: "Presionar Return",
  pressReturnTitle: "Presiona la tecla de envío una vez más. El texto del cuadro se envía tal cual.",
  typeAgain: "Escribir de nuevo",
  typeAgainTitle: "Escribe todo el mensaje de nuevo. Primero vacía el cuadro de texto o se juntarán los dos.",
  removeFromQueue: "Quitar de la cola",
  ffNoKeyTitle: "El dictado necesita una clave de API gratuita de Groq. Haz clic para agregarla.",
  ffStopTranscribe: "Detener y transcribir",
  ffTitle: "Free Flow: dicta en la cola. Haz clic o mantén presionada Option (⌥).",
  stop: "detener",
  ffHowEnable: "¿Cómo activo el dictado?",
  ffSetupTitle: "Configurar el dictado",
  ffSetupIntro: "Habla en lugar de escribir. Groq lo transcribe, y su plan gratuito lo cubre: sin tarjeta, sin costo.",
  ffCreateKey: "Crea una clave gratuita en",
  ffPasteKey: "Pégala abajo y guarda",
  ffClickOrHold: "Haz clic en voz o mantén presionada la tecla Option derecha para hablar",
  ffHoldHint: "Mantenla presionada SOLA un momento para empezar; suéltala para transcribir en el cuadro de mensaje, donde puedes editar antes de enviar. Sirve cualquiera de las dos teclas Option, y las combinaciones Option+tecla siguen llegando intactas a la terminal."
};
const idePanel$7 = {
  workspace: "Espacio de trabajo de {{name}}",
  workspaceInferred: "No se indicó ningún agente al abrir el IDE. Se muestra el espacio de trabajo de {{name}} (la selección actual)",
  assumed: "inferido",
  noAgent: "sin agente",
  noWorkspace: "sin espacio de trabajo",
  closeIde: "Cerrar IDE (Esc)",
  expandGit: "Expandir el panel de git",
  collapseGit: "Contraer el panel de git (más espacio para el árbol de archivos)",
  rail: {
    changes: "cambios",
    history: "historial",
    compare: "comparar"
  },
  refresh: "Actualizar",
  files: "archivos",
  rev: "REV",
  img: "IMG",
  diff: "DIFF",
  discardChanges: "Descartar cambios",
  tabDirtyClose: "Cerrar. Primero se te pedirá guardar o descartar los cambios.",
  closeTab: "Cerrar pestaña",
  loadingDiff: "cargando diff…",
  binaryDiff: "archivo binario: sin diff de texto",
  workingTree: "árbol de trabajo",
  refreshDiff: "Actualizar diff",
  mdSourceOnly: "Solo código fuente",
  mdSplit: "Código + vista previa",
  mdPreview: "Vista previa renderizada",
  code: "código",
  split: "dividido",
  preview: "vista previa",
  viewImage: "ver imagen",
  copyPath: "copiar ruta",
  saveTitle: "Guardar (Cmd/Ctrl+S)",
  saved: "guardado",
  save: "guardar",
  switchWorkspace: "cambiar",
  switchBlocked: "Guarda tus cambios antes de cambiar de espacio de trabajo",
  closeBlocked: "Guarda tus cambios antes de cerrar el IDE",
  unsaved: {
    title: "Cambios sin guardar",
    tabBody: "Si cierras {{file}} sin guardar, perderás los cambios.",
    ideBody: "Estos archivos tienen cambios sin guardar. Se perderán si cierras el IDE sin guardar.",
    cancel: "Cancelar",
    closeWithout: "Cerrar sin guardar",
    saveAndClose: "Guardar y cerrar",
    discardAll: "Descartar todo y cerrar",
    saveAll: "Guardar todo y cerrar",
    saving: "Guardando…",
    failed: "No se pudo guardar {{files}}. No se cerró nada."
  },
  detach: "Desacoplar",
  detachTitle: "Abrir el IDE en su propia ventana. Todos los archivos que abras desde la oficina irán allí.",
  attach: "Acoplar",
  attachTitle: "Devolver el IDE a la ventana de la oficina, con tus cambios sin guardar. Cerrar esta ventana hace lo mismo.",
  openBlocked: "{{file}} está en el espacio de trabajo de {{name}}. Primero guarda o descarta aquí tus cambios y luego vuelve a abrirlo.",
  detachFailed: "No se pudo abrir el IDE en su propia ventana. Se queda aquí, con tus cambios.",
  attachFailed: "La ventana de la oficina no recuperó el IDE. Se queda aquí, con tus cambios. Inténtalo de nuevo.",
  here: "abierto",
  emptyWhy: "El IDE se abre en el directorio de trabajo de un agente, y ningún agente de esta ventana tiene uno todavía.",
  emptyStep1: "Agrega un agente desde la barra lateral.",
  emptyStep2: "Asígnale un directorio de trabajo al agregarlo.",
  emptyStep3: "Vuelve a abrir el IDE desde ese agente.",
  nothingOpen: "nada abierto",
  nothingOpenHow: "Elige un archivo del árbol, busca uno por nombre o abre un archivo modificado para ver su diff."
};
const gitPanes$7 = {
  jumpConfirm: '¿Llevar el repositorio a {{sha}} ("{{subject}}")?\n\nEsto desacopla HEAD. Se bloquea automáticamente si el árbol tiene cambios o si un agente está en plena ejecución.',
  nowAt: "ahora en {{sha}} (HEAD desacoplado)",
  loadingHistory: "cargando historial…",
  loadOlder: "cargar anteriores…",
  checkoutTitle: "Hacer checkout de este commit (HEAD desacoplado)",
  jumpHere: "ir aquí",
  loadingFiles: "cargando archivos…",
  noFileChanges: "sin cambios en archivos (¿merge?)",
  comparing: "comparando…",
  switchConfirm: "¿Cambiar este repositorio a '{{head}}'?\n\nSe bloquea automáticamente si el árbol tiene cambios o si un agente está en plena ejecución.",
  switchedTo: "cambiado a {{head}}",
  baseTitle: "Base: la rama con la que comparas",
  swapTitle: "Intercambiar base ↔ comparar",
  compareTitle: "Comparar: la rama cuyos cambios estás viendo",
  aheadBehind: "'{{head}}' está {{ahead}} por delante y {{behind}} por detrás de '{{base}}'",
  modeThreeTitle: "Se muestra lo que AGREGA la rama comparada desde el ancestro común (estilo PR). Haz clic para ver la diferencia literal de dos puntos.",
  modeTwoTitle: "Se muestra la diferencia literal entre los estados de las dos ramas. Haz clic para ver el estilo PR (lo que agrega la rama comparada).",
  sinceCommonAncestor: "desde el ancestro común",
  literalDifference: "diferencia literal",
  switchToTitle: "Hacer checkout de '{{head}}'",
  switchTo: "cambiar a {{branch}}",
  noDifferences: "sin diferencias"
};
const imagePreview$7 = {
  fitTitle: "Reducir la imagen para que quepa en el panel",
  oneToOneTitle: "Mostrar cada píxel a 1:1 (desplázate para moverte)",
  fit: "ajustar",
  viewSourceTitle: "Abrir el marcado SVG en el editor",
  viewSource: "ver código",
  loading: "cargando imagen…",
  decodeFailed: "no se pudo decodificar esta imagen: puede que el archivo esté dañado o tenga un nombre incorrecto"
};
const team$7 = {
  approval: {
    wantsToSend: "{{godName}}, en {{machine}}, quiere enviar trabajo a tu colmena",
    allowOnce: "Permitir una vez",
    notNow: "Ahora no",
    decline: "Rechazar",
    alwaysAllow: "Permitir siempre a {{name}}",
    more: "Más",
    waiting: "{{count}} en espera",
    allowAll: "Permitir todo",
    declineAll: "Rechazar todo",
    empty: "Nada está esperando por ti.",
    expired: "Expiró sin respuesta",
    expiredAt: "expiró {{at}}",
    badgeMessage: "Mensaje",
    badgeWork: "Solicitud de trabajo",
    from: "{{name}} en {{machine}}",
    allow: "Permitir",
    dismiss: "Descartar"
  },
  connection: {
    connected: "Conectado",
    connecting: "Conectando",
    reconnecting: "Reconectando",
    reconnectingAttempt: "Reconectando, intento {{count}}",
    offline: "Sin conexión",
    networkBlocked: "Bloqueado por tu red",
    hint: "Tu conexión con el resto del equipo",
    networkBlockedHint: "Un firewall de esta red está bloqueando la conexión con tu equipo. Los mensajes esperarán y se enviarán cuando se resuelva.",
    stopped: {
      suspended: "En pausa",
      removed: "Eliminado",
      entitlement: "Facturación inactiva",
      unknown: "Detenido",
      moved: "Movido a otra máquina",
      elsewhere: "En otra máquina"
    }
  },
  detail: {
    theyAllow: "Lo que permiten",
    youAllow: "Lo que tú permites",
    theyAllowBlurb: {
      blocked: "{{name}} aprueba todo a mano, así que lo que envíes espera su aprobación.",
      agentsOnly: "Puedes hablar con {{godName}} de {{name}}, pero el trabajo que envíes espera su aprobación.",
      open: "El trabajo que envíes llega a los agentes de {{name}} sin esperar."
    },
    theirsToChange: "Solo {{name}} puede cambiar esto, desde su propia máquina. Tú no puedes, y un administrador tampoco.",
    messageTheirMichael: "Enviar un mensaje a su {{godName}}",
    blockedReason: "{{name}} no está aceptando nada ahora mismo.",
    whatCrosses: "Qué puede pasar"
  },
  empty: {
    title: "Por ahora solo estás tú aquí",
    staleTitle: "No se puede ver tu equipo ahora",
    staleBody: "No tienes conexión. Tu equipo volverá a aparecer aquí cuando se recupere la conexión.",
    body: "Pide a tu administrador un código de invitación y dáselo a quien deba unirse."
  },
  level: {
    blocked: {
      label: "Bloqueado",
      blurb: "Pregúntame antes de que algo llegue a la colmena.",
      consequence: "Nada llega a tus agentes hasta que lo apruebes."
    },
    agentsOnly: {
      label: "Solo agentes",
      blurb: "La charla fluye, las directivas necesitan mi aprobación.",
      consequence: "Tus compañeros de equipo pueden hablar con tu {{godName}}, pero no pasarle trabajo."
    },
    open: {
      label: "Abierto",
      blurb: "Fluyen los mensajes, las directivas y toda la comunicación.",
      consequence: "Tus compañeros de equipo pueden enviar trabajo directamente a tus agentes."
    }
  },
  network: {
    title: "Red",
    blurb: "Lo que tus compañeros de equipo pueden alcanzar en esta máquina. Se aplica aquí, no lo decide tu administrador.",
    overrides: "Personas con otra configuración",
    reset: "restablecer",
    overridesHint: "Todos los demás siguen la configuración de arriba. El valor predeterminado de {{org}} es solo un punto de partida.",
    statusNarrows: "Tu estado se aplica encima de esto. Solo puede cerrar una dirección, nunca abrirla.",
    followOrg: "Volver a seguir la configuración del equipo"
  },
  revoked: {
    reconnect: "Reconectar",
    continueSolo: "Seguir sin el equipo",
    enterCode: "Escribir un código nuevo",
    signOut: "Cerrar sesión",
    signOutConfirm: "Vuelve a presionar para cerrar sesión",
    signOutHint: "Esta máquina cierra la sesión de tu cuenta, tu licencia y tu código de equipo, y luego abre el inicio de sesión para que puedas usar otros. Tu trabajo, tus agentes y tus ajustes se conservan.",
    suspended: {
      pill: "En pausa",
      title: "Tu acceso a {{org}} está en pausa",
      body: "Un administrador pausó tu conexión. Tu puesto sigue siendo tuyo y todo lo que hay en esta máquina está intacto.",
      note: "Cuando un administrador lo reactive desde la consola, presiona Reconectar."
    },
    removed: {
      pill: "Eliminado",
      title: "Ya no estás en {{org}}",
      body: "Se liberó tu puesto, así que esta máquina ya no forma parte del equipo. Tu trabajo local, tus agentes y tus ajustes están intactos."
    },
    entitlement: {
      pill: "Facturación inactiva",
      title: "La facturación de {{org}} no está activa",
      body: "La facturación de tu organización no está activa, así que la red está desactivada para todos sus miembros. Nada cambió en esta máquina y no perdiste nada.",
      note: "Pide a tu administrador que agregue una tarjeta en la consola."
    },
    moved: {
      pill: "Movido",
      title: "Tu puesto en {{org}} pasó a otra máquina",
      body: "El código de tu puesto se usó en otra máquina, así que ahora el puesto está allí y esta máquina salió del equipo. Tu trabajo local, tus agentes y tus ajustes están intactos.",
      note: "Para traerlo de vuelta aquí, obtén un código nuevo en la página de tu equipo y escríbelo."
    },
    unknown: {
      pill: "Detenido",
      title: "Esta máquina ya no está conectada a {{org}}",
      body: "Tu equipo dejó de permitir el acceso a esta máquina. Normalmente significa que tu puesto pasó a otra computadora, o que un administrador lo pausó o lo eliminó. Tu trabajo, tus agentes y tus ajustes aquí están a salvo.",
      note: "Presiona Reconectar para comprobarlo de nuevo. Si se sigue deteniendo, pregunta al administrador de tu equipo o cierra sesión para usar otra cuenta u otro código."
    },
    lease: {
      pill: "Reconectar",
      title: "Reconecta para continuar",
      body: "Esta máquina no ha podido conectarse con {{org}} desde {{since}}. Reconecta para que podamos comprobar que sigues en el equipo."
    }
  },
  degraded: {
    banner: "No se ha podido conectar con tu equipo desde {{since}}"
  },
  seats: "{{used}} de {{total}} puestos en uso",
  staleBar: "Reconectando. Puede que no esté al día quién está en línea.",
  staleBarSince: "Reconectando. Última sincronización: {{time}}. No se sabe quién está en línea hasta que vuelva la conexión.",
  staleBlocked: "Esta red bloquea la conexión en vivo con tu equipo. Los mensajes siguen llegando; no se sabe quién está en línea. Prueba con otra red.",
  staleBlockedSince: "Esta red bloquea la conexión en vivo con tu equipo. Última sincronización: {{time}}. Los mensajes siguen llegando; no se sabe quién está en línea. Prueba con otra red.",
  thread: {
    between: "Tu {{godName}} y {{theirGodName}} de {{name}}",
    encrypted: "Cifrado de extremo a extremo",
    pickedUp: "tomado por",
    sending: "Enviando",
    queued: "Enviado, esperando a la otra máquina",
    failed: "No se entregó. Inténtalo de nuevo.",
    held: "Esperando aprobación",
    offlineQueue: "{{name}} no tiene conexión. Se entregará cuando vuelva.",
    composerPlaceholder: "Mensaje para {{theirGodName}} de {{name}}",
    send: "Enviar",
    pickSomeone: "Elige a alguien del equipo para abrir un hilo",
    subject: "Asunto",
    subjectPlaceholder: "Di de qué se trata",
    body: "Mensaje",
    act: "Tipo",
    acts: {
      ask: "Pregunta",
      answer: "Respuesta",
      inform: "Aviso",
      handoff: "Traspaso"
    },
    expectsReply: "Espera respuesta",
    turnsLeft: "Quedan {{count}} turnos",
    turnsTitle: "Turnos que quedan en este hilo, contando ambos lados.",
    rules: "Reglas",
    rulesHide: "Ocultar reglas",
    rulesLead: "Lo que se les dice a tus agentes sobre escribir a esta persona.",
    attach: "Adjuntar un archivo",
    attachHide: "Ocultar el envío de archivos",
    attachHint: "El enlace va en tu mensaje. Deja de funcionar una hora después de publicarlo.",
    noRelay: "El envío no está disponible en esta vista. Abre la ventana Equipo para escribir a {{name}}.",
    sendHint: "Enviar. Presiona Cmd Enter o Ctrl Enter.",
    startNew: "Iniciar un hilo nuevo",
    theirOrchestrator: "el orquestador"
  },
  upgrade: {
    title: "Crear un equipo",
    body: "Teams conecta tu {{godName}} con {{godName}} de un compañero de equipo, para que tus agentes se pasen trabajo. Todo lo demás se queda en tu propia máquina.",
    setUp: "Configurar un equipo",
    join: "Unirse a un equipo existente",
    opensBrowser: "Al configurar un equipo se abre {{console}} en tu navegador."
  },
  you: "Tú",
  youBadge: "tú",
  yourLevel: "Tu nivel de red",
  org: {
    title: "Esta organización",
    back: "Volver a Equipo",
    nameTitle: "Nombre",
    nameProvenance: "El nombre que usa la organización.",
    unavailable: "Las reglas y el estado de tu equipo aún no están disponibles aquí. El nombre es el de cuando te uniste.",
    policyTitle: "Política vigente",
    defaultPermission: "Predeterminado para nuevos compañeros de equipo: {{level}}.",
    stateTitle: "Estado",
    entitlement: {
      trialing: "Prueba, termina {{when}}.",
      healthy: "Activo.",
      "payment-failed": "El pago falló. La red sigue activa hasta {{when}}.",
      cancelled: "El plan terminó. La red está desactivada para todos sus miembros.",
      "awaiting-card": "Aún no hay ninguna tarjeta registrada. Las invitaciones y los puestos se abren en cuanto se agregue una."
    },
    youTitle: "Tú",
    admin: "Admin",
    membership: {
      active: "Tu puesto está activo.",
      suspended: "Un administrador pausó tu puesto.",
      removed: "Se liberó tu puesto."
    },
    asOf: "Actualizado: {{when}}",
    devicesTitle: "Tus máquinas",
    devicesNone: "Aún no hay ninguna máquina registrada a tu nombre.",
    thisMachine: "esta máquina",
    devicesHint: "Una segunda computadora inicia sesión con la misma cuenta y se registra sin código. Si pierdes una, tu administrador revoca esa máquina desde la consola y deja de funcionar sola; las demás siguen funcionando."
  },
  presence: {
    online: "En línea",
    offline: "Sin conexión",
    unknown: "Desconocido"
  },
  bossOf: "Orquestador de {{name}}",
  agentsSeen: "Agentes: {{names}}",
  fileShare: {
    title: "Compartir un archivo",
    choose: "Elegir un archivo",
    choosing: "Abriendo el selector de archivos",
    publishing: "Publicando",
    confirmTitle: "¿Publicar este archivo en internet?",
    confirmBody: "Cualquiera que tenga el enlace y su contraseña puede descargar {{name}} ({{size}}) una vez, dentro de las próximas 24 horas. Tras esa descarga, pasadas 24 horas o cuando cierres la app, el enlace deja de funcionar. El archivo se queda en tu máquina.",
    confirmAction: "Publicar para una descarga",
    warning: "Cualquiera con el enlace y su contraseña puede descargar el archivo una vez.",
    copy: "Copiar enlace y contraseña",
    copied: "Enlace y contraseña copiados",
    password: "Contraseña: {{password}}",
    revoke: "Revocar ahora",
    revoked: "Enlace revocado",
    empty: "No hay nada compartido ahora mismo.",
    active: "Archivos compartidos",
    left: {
      hours: "Quedan {{count}} horas",
      hour: "Queda 1 hora",
      minutes: "Quedan {{count}} minutos",
      minute: "Queda 1 minuto",
      seconds: "Quedan {{count}} segundos",
      second: "Queda 1 segundo",
      expired: "Expirado"
    },
    error: {
      notAbsolute: "No era una ruta de archivo completa. Vuelve a elegir el archivo.",
      notAFile: "Eso no es un archivo ni una carpeta. Elige un solo archivo.",
      unreadable: "No se pudo leer ese archivo. Comprueba que todavía exista.",
      tooBig: "Ese archivo supera los 100 MB. Comparte uno más pequeño.",
      tooManyEntries: "Esa carpeta contiene más de 5000 archivos y carpetas. Comparte una carpeta más pequeña.",
      tooMany: "Ya tienes 20 archivos compartidos. Revoca uno primero.",
      noServer: "No se pudo iniciar el servidor local para compartir. Inténtalo de nuevo.",
      noTunnel: "El enlace público no se activó. Revisa tu red e inténtalo de nuevo."
    }
  },
  preset: {
    off: {
      label: "Desactivado",
      blurb: "Nada pasa en ninguna dirección.",
      consequence: "El otro lado no puede llegar a tus agentes, y los tuyos tampoco pueden llegar al otro lado.",
      theirs: "{{name}} no está aceptando nada ahora mismo, así que nada de lo que envíes llegará."
    },
    listen: {
      label: "Solo recibir",
      blurb: "Sus mensajes me llegan. Los míos no salen.",
      consequence: "Lees lo que te envía. Tus agentes no pueden escribirle.",
      theirs: "{{name}} lee lo que envías y no responde, así que no esperes una respuesta."
    },
    converse: {
      label: "Recibir y enviar",
      blurb: "Mensajes en ambos sentidos. Sin trabajo.",
      consequence: "Tus agentes pueden hablar con los suyos, y el trabajo que te envíe espera por ti.",
      theirs: "Puedes hablar con {{godName}} de {{name}}, y el trabajo que envíes espera su aprobación."
    },
    open: {
      label: "Abierto",
      blurb: "Mensajes en ambos sentidos, y te puede pasar trabajo.",
      consequence: "El trabajo que te envíe se ejecuta en tus agentes sin esperarte.",
      theirs: "El trabajo que envíes llega a los agentes de {{name}} sin esperar su aprobación."
    },
    custom: {
      label: "Personalizado",
      blurb: "Una combinación que los cuatro ajustes de arriba no cubren.",
      theirs: "{{name}} configuró su propia combinación, así que lee las dos líneas de arriba para ver qué puede pasar."
    }
  },
  axis: {
    receive: {
      label: "Recibir",
      blurb: "Sus mensajes llegan a tu {{godName}}."
    },
    send: {
      label: "Enviar",
      blurb: "Tus agentes pueden escribirle."
    },
    commands: {
      label: "Aceptar trabajo",
      blurb: "Un mensaje suyo puede convertirse en trabajo en esta máquina. Requiere Recibir."
    }
  },
  policy: {
    presets: "Qué se permite",
    axesTitle: "O ajusta cada uno",
    axesBlurb: "Para una combinación que los cuatro de arriba no cubren.",
    followDefault: "Seguir mi ajuste predeterminado",
    silent: "Nada pasa en ninguna dirección mientras esto esté desactivado.",
    closedByStatus: "Tu estado está cerrando esto ahora mismo."
  },
  dir: {
    youCan: "Puedes enviar a {{name}}",
    youCannot: "No puedes enviar a {{name}}",
    theyCan: "{{name}} puede enviarte",
    theyCannot: "{{name}} no puede enviarte",
    commandsOn: "{{name}} puede pasar trabajo a tus agentes",
    commandsOff: "{{name}} no puede pasar trabajo a tus agentes",
    youClosed: "tú lo cerraste",
    theyClosed: "{{name}} lo cerró",
    statusClosed: "tu estado lo está cerrando"
  },
  lane: {
    youClosedOut: "No puedes escribir a esa persona. Tu lado está cerrado.",
    theyClosedOut: "No puedes escribir a esa persona. Su lado está cerrado.",
    youClosedIn: "Esa persona no puede contactarte. Tu lado está cerrado.",
    theyClosedIn: "Esa persona no puede contactarte. Su lado está cerrado."
  },
  pick: {
    off: {
      word: "Desactivado",
      line: "Nada entra, nada sale."
    },
    listen: {
      word: "Escuchar",
      line: "Sus mensajes te llegan. Tus agentes nunca le escriben."
    },
    converse: {
      word: "Conversar",
      line: "Los mensajes van en ambos sentidos. Nada de lo que envíe puede iniciar trabajo en tu máquina."
    },
    open: {
      word: "Abierto",
      line: "En ambos sentidos, y lo que envíe puede convertirse en tareas para tus agentes."
    },
    custom: {
      word: "Personalizado",
      line: "Tu propia mezcla de los tres controles."
    },
    follow: {
      word: "Seguir mi estado",
      line: "Sin ajuste propio. Tu estado decide qué pasa."
    }
  }
};
const firstRun$7 = {
  subtitle: "Configúralo para ti o únete a tu equipo.",
  join: {
    title: "Tengo un código de invitación",
    sub: "Únete al espacio de trabajo de tu equipo."
  },
  code: {
    title: "Únete a tu equipo",
    group: "Grupo {{n}} del código",
    noCode: "No tengo código",
    checking: "Verificando",
    retry: "Intentar de nuevo",
    error: {
      invalid: "Ese código no es válido. Confírmalo con quien te invitó.",
      used: "Este código ya se usó.",
      expired: "Este código expiró. Pide uno nuevo a tu administrador.",
      certificate: "Munder Difflin no pudo verificar la conexión segura con nuestro servidor. Revisa la fecha y la hora de esta computadora. Si son correctas, pide a quien administre tu red o tu software de seguridad que permita {{host}} y vuelve a intentarlo.",
      offline: "Sin internet. Revisa tu conexión e inténtalo de nuevo.",
      refused: "El servidor de tu equipo rechazó este código. Pregunta a quien te invitó.",
      signin: "El inicio de sesión no se completó. Vuelve a abrir el navegador o pega el código que te mostró."
    },
    secondMachine: "Ya tengo un puesto; esta es una máquina nueva",
    teamPageOpened: "La página de tu equipo está abierta en tu navegador. Obtén allí un código para esta máquina y escríbelo arriba. Tu puesto pasa a esta máquina, y la máquina donde está ahora sale del equipo."
  },
  signin: {
    title: "Inicia sesión para unirte",
    body: "Se abrió tu navegador para que inicies sesión. Vuelve aquí cuando termines.",
    pasteLabel: "Si no pasa nada, pega el código que muestra tu navegador",
    pastePlaceholder: "Pega el código aquí",
    pasteButton: "Usar este código",
    openAgain: "Volver a abrir el navegador",
    back: "Atrás",
    accountNote: "Al unirte se crea una cuenta para ti con el proveedor de inicio de sesión de tu equipo. Tu clave privada sigue sin salir nunca de esta máquina."
  },
  identity: {
    title: "Configurando tu identidad",
    yourTeam: "tu equipo",
    keys: "Creando tus claves en esta máquina",
    registering: "Registrándote en {{org}}",
    checking: "Verificando quién está en tu equipo",
    failed: "No se pudo conectar con {{org}}. Tus claves están a salvo en esta máquina.",
    privateKeyNote: "Tu clave privada nunca sale de esta máquina. Ni siquiera nosotros podemos leer tus mensajes.",
    keyringUnavailable: "El llavero de tu sistema no está disponible, así que no crearemos una clave que no podamos proteger. La mensajería del equipo queda en pausa hasta que se restablezca. No se pierde nada de esta máquina y, si el llavero no se puede recuperar, puedes volver a unirte como una máquina nueva.",
    keyringNotEncrypting: "El único llavero de esta máquina guarda los secretos con una clave compartida, lo cual no es cifrado, así que no pondremos ahí tu clave privada. La mensajería del equipo queda en pausa hasta que haya un llavero de verdad. Si no es posible, puedes volver a unirte como una máquina nueva."
  },
  joined: {
    title: "Ya estás dentro.",
    sub: "Ahora formas parte de {{org}}.",
    yourLevel: "Tu nivel de permisos",
    open: "Abrir Munder Difflin"
  },
  free: {
    title: "Úsalo gratis",
    sub: "Classic, para una persona, en esta máquina."
  },
  freeSignin: {
    title: "Inicia sesión para continuar",
    body: "Se abrió tu navegador para que inicies sesión o crees tu cuenta. Vuelve aquí cuando termines.",
    accountNote: "Esta instalación funciona con tu cuenta de harnessMD. Tu trabajo en sí nunca sale de esta máquina."
  },
  individuals: {
    title: "Para uso individual",
    sub: "Configura tu propio espacio de trabajo en esta máquina."
  },
  teams: {
    title: "Para equipos",
    sub: "Únete al espacio de trabajo de tu equipo con un código de invitación."
  }
};
const mode$7 = {
  classic: "Classic",
  label: "Modo",
  pro: "PRO",
  switchTo: "Cambiar a {{mode}}",
  getPro: "OBTENER PRO",
  getProHint: "Abre los planes PRO."
};
const pro$7 = {
  agentSleep: {
    waking: "Despertando",
    wakingDetail: "Se está reanudando la sesión de este agente. Tu mensaje seguirá en la cola hasta que esté listo.",
    detail: "Este agente está descansando para ahorrar recursos. Envía un mensaje para despertarlo y continuar la misma conversación.",
    wake: "Despertar",
    wakeTitle: "Despertar a {{name}}",
    wakeFailed: "No se pudo despertar a {{name}}."
  },
  place: {
    local: "Local",
    localTitle: "Esta computadora",
    asleepNone: "{{office}} está dormida: sus tarjetas aparecerán aquí cuando despierte.",
    asleepAt: "{{office}} está dormida: tarjetas leídas por última vez {{when}}.",
    failedNone: "{{office}} no respondió: sus tarjetas no se muestran.",
    failedAt: "{{office}} no respondió: tarjetas leídas por última vez {{when}}.",
    reading: "Leyendo las tarjetas de {{office}}…"
  },
  checkoutReturn: {
    title: "PRO no se activó aquí",
    inactive: "Tu cuenta aún no tiene un pago completado. Si acabas de pagar, espera un minuto y elige Volver a iniciar sesión.",
    expired: "Esta app dejó de esperar tu pago tras 30 minutos. Si pagaste, elige Volver a iniciar sesión para activar PRO.",
    failed: "Esta app no pudo activar PRO ahora. Si pagaste, no se ha perdido nada. Elige Volver a iniciar sesión para terminar."
  },
  codeTheme: {
    paused: "Este tema usaba demasiado tu computadora, así que está en pausa.",
    resume: "Reanudar",
    runsCode: "Ejecuta su propio código",
    fromFile: "Desde un archivo, de {{name}}",
    fromFileNoName: "Desde un archivo",
    "export": "Exportar como archivo",
    first: {
      title: "¿Ejecutar {{name}}?",
      titleNoName: "¿Ejecutar este tema?",
      body: "Este tema ejecuta su propio código, en una caja sin internet ni archivos. Puede ver los nombres, el estado, las tareas y las preguntas abiertas de tus agentes, y puede pedirle a la app que los abra. ¿Lo ejecutas?",
      run: "Ejecutar",
      notNow: "Ahora no"
    },
    ask: {
      answerTitle: "¿Enviar esta respuesta a {{name}}?",
      answerTitleNoName: "¿Enviar esta respuesta al agente?",
      declineTitle: "¿Rechazar la pregunta de {{name}}?",
      declineTitleNoName: "¿Rechazar esta pregunta?",
      fromTheme: "Tu tema pidió enviar esto. No se envía nada hasta que lo digas.",
      question: "Pregunta",
      answer: "Respuesta",
      reason: "Motivo, se envía al agente",
      send: "Enviar",
      decline: "Rechazar",
      cancel: "Cancelar"
    },
    imp: {
      title: "{{name}} ya está en tus temas",
      files: "Archivos: {{n}}, todos dentro de su propia carpeta.",
      body: "Ejecuta su propio código, así que la app te pregunta antes de ejecutarlo por primera vez.",
      use: "Usarlo"
    },
    exp: {
      note: "Envía el archivo como quieras. No se sube nada. A quien lo importe se le pregunta antes de ejecutarlo por primera vez."
    },
    del: {
      body: "Esto quita el tema y sus archivos de esta computadora. Tus agentes y su trabajo no se tocan. Si está en uso, Munder Difflin ocupa su lugar."
    },
    ref: {
      outTitle: "No se exportó",
      outNothing: "No se guardó ningún archivo.",
      "not-zip": "Este archivo no es un zip.",
      broken: "Este archivo está dañado, o no se puede leer su theme.json.",
      big: "Este tema es demasiado grande. Un tema ocupa como máximo 20 MB.",
      many: "Este tema tiene más de 500 archivos.",
      bomb: "Este zip se descomprime a mucho más que su propio tamaño, así que no se abre.",
      path: "Un archivo de este tema apunta fuera de su propia carpeta.",
      hidden: "Este tema tiene un archivo oculto.",
      link: "Este tema tiene un enlace a otro archivo. Un tema solo contiene sus propios archivos.",
      type: "Este tema tiene un tipo de archivo que los temas no pueden usar.",
      "no-index": "Este tema no tiene un index.html en el nivel superior.",
      "no-manifest": "Este tema no tiene theme.json, o no se puede leer.",
      "not-code": "Este zip no es un tema de código.",
      licensed: "Este tema contiene arte de la app. El arte de la app tiene licencia y nunca va dentro de un archivo de tema.",
      missing: "Los archivos de este tema no están en esta computadora.",
      "built-in": "Munder Difflin y Star Hike vienen con la app y no se pueden exportar."
    },
    ended: {
      notNow: "Este tema está desactivado. Elígelo otra vez en Simulación para que te lo vuelva a preguntar.",
      hung: "Este tema dejó de responder, así que se detuvo. Munder Difflin vuelve hasta que elijas el tema otra vez.",
      crashed: "Este tema falló. Munder Difflin vuelve hasta que elijas el tema otra vez.",
      memory: "Este tema usó demasiada memoria, así que se detuvo. Munder Difflin vuelve hasta que elijas el tema otra vez.",
      cpu: "Este tema se pausó tres veces por usar demasiado tu computadora, así que se detuvo. Munder Difflin vuelve hasta que elijas el tema otra vez.",
      load: "No se pudo cargar este tema. Munder Difflin vuelve hasta que elijas el tema otra vez.",
      missing: "Los archivos de este tema no están en esta computadora. Munder Difflin vuelve.",
      refused: "No se pudo iniciar este tema. Munder Difflin vuelve hasta que elijas el tema otra vez."
    }
  },
  workbench: {
    title: "Crear una oficina nueva",
    openLead: "Un agente crea contigo una oficina totalmente nueva, en su propia pantalla. Tu oficina no cambia hasta que guardes.",
    home: "Inicio",
    empty: "Tu oficina aparece aquí a medida que se crea",
    placeFirst: 'Di qué crear, como "una oficina en un barco pirata, con una sala de redacción"',
    placeNext: "Di qué cambiar",
    send: "Enviar",
    stop: "Detener",
    conversation: "Conversación",
    allTitle: "Conversación completa",
    earlier_one: "{{count}} mensaje anterior",
    earlier_many: "{{count}} mensajes anteriores",
    earlier_other: "{{count}} mensajes anteriores",
    earlierHide: "Ocultar mensajes anteriores",
    more: "más",
    less: "menos",
    stillMaking: "Todavía se está creando una oficina. Detenla para empezar otra.",
    close: "Cerrar",
    who: "Quién la crea",
    recommended: "Recomendado",
    otherEffort: "Otro nivel de esfuerzo",
    effort: {
      low: "Bajo",
      medium: "Medio",
      high: "Alto",
      xhigh: "Muy alto",
      max: "Máximo"
    },
    status: {
      working: "Trabajando",
      more: "Esperando más",
      save: "Se puede guardar",
      stopped: "Se detuvo",
      ended: "Terminó"
    },
    tokens: "<b>{{n}}</b> tokens hasta ahora",
    cacheRead: "Además, {{n}} leídos de la caché, sin contar",
    warn: "Esto puede usar muchos tokens. Detener conserva lo que ya se hizo.",
    original: "Hecho desde cero, con el espíritu de tu idea. No copia el logo, el arte, el aspecto de los personajes ni los diálogos de ninguna serie.",
    fault: "{{part}} no pasó la verificación.",
    save: "Guardar",
    saveUse: "Guardar y usar",
    share: "Compartir como zip",
    saved: "Guardado en tus temas",
    savedUsed: "Guardado, y tu oficina ya lo usa",
    notSaved: "No se guardó: {{error}}",
    zipSaved: "Se guardó {{file}}",
    missing: "Aún no se puede guardar. Falta: {{parts}}",
    listJoin: ", ",
    part: {
      floorPlan: "Distribución de salas",
      tilesProps: "Tiles y objetos",
      seats: "Asientos",
      cast: "Personajes",
      activities: "Actividades",
      lines: "Diálogos",
      dataShown: "Datos mostrados",
      look: "Aspecto",
      none: "Una parte"
    },
    notSent: "No se envió: {{error}}",
    kind: {
      label: "Qué crear",
      code: "Tema de código",
      own: "Partes de la oficina",
      codeHint: "Una página web que escribe tu agente y se ejecuta en una caja cerrada",
      ownHint: "Un tema de distribución de salas, tiles y asientos sobre Munder Difflin o Star Hike"
    },
    lineSample: "Datos de ejemplo",
    lineReal: "Mi oficina",
    lineSampleHint: "La vista previa muestra agentes y tareas inventados. Cambia para ver tu propia oficina.",
    lineRealHint: "La vista previa muestra tus propios agentes y tareas. Vuelve a los datos de ejemplo.",
    nameLabel: "Ponle nombre a este tema",
    codeEnded: {
      hung: "La vista previa dejó de responder, así que se detuvo. Se ejecuta otra vez cuando el agente cambie un archivo.",
      crashed: "La vista previa falló. Se ejecuta otra vez cuando el agente cambie un archivo.",
      memory: "La vista previa usó demasiada memoria, así que se detuvo. Se ejecuta otra vez cuando el agente cambie un archivo.",
      cpu: "La vista previa usó demasiado de tu computadora, así que se detuvo. Se ejecuta otra vez cuando el agente cambie un archivo.",
      load: "La vista previa no pudo cargar index.html. Se ejecuta otra vez cuando el agente cambie un archivo.",
      other: "La vista previa no pudo iniciarse. Se ejecuta otra vez cuando el agente cambie un archivo."
    },
    attach: {
      add: "Añadir imágenes",
      hint: "Añade imágenes para el agente: png, jpg, webp, gif o svg, hasta {{mb}} MB cada una",
      remove: "Quitar {{name}}",
      "with": "Adjuntos: {{names}}",
      type: "No se añadió {{name}}: el taller acepta imágenes png, jpg, webp, gif o svg",
      size: "No se añadió {{name}}: una imagen ocupa como máximo {{mb}} MB",
      count: "No se añadió {{name}}: como máximo {{n}} imágenes por mensaje"
    }
  },
  restore: {
    line: "Sin iniciar: {{names}}",
    button: "Restaurar equipo"
  },
  home: {
    view: {
      title: "Vista de inicio",
      lead: "Muestra el tablero en lugar de la oficina: tokens, preguntas, agentes activos y tareas.",
      showTokens: "Mostrar Tokens arriba",
      showFloor: "Mostrar la oficina"
    },
    tk: {
      tokens: "Tokens",
      fastest: "Los más rápidos primero. Cada celda es un minuto.",
      today: "tokens hoy",
      todayShort: "hoy",
      h5: "5 horas",
      week: "Esta semana",
      quiet: "En calma ahora:",
      burning: "Consumiendo ahora",
      aMin: "por min",
      rowTip: "{{name}}: {{rate}} tokens por minuto ahora, {{today}} hoy",
      noneBurning: "Ningún agente está usando tokens ahora.",
      plan5h: "Límite del plan más cercano: {{engine}}, 5 horas",
      planWeek: "Límite del plan más cercano: {{engine}}, semanal",
      notRead: "Aún sin leer.",
      active: "Activos ahora",
      live: "En vivo",
      noneWorking: "Ningún agente está trabajando ahora.",
      notWorking: "Sin trabajar:",
      needsYou_one: "te necesita",
      needsYou_other: "te necesitan",
      waiting_one: "esperando",
      waiting_other: "esperando",
      idle_one: "sin actividad",
      idle_other: "sin actividad",
      top: "Tareas",
      allTasks: "Todas las tareas",
      noTasks: "No se está trabajando en ninguna tarea.",
      asks: "Pregúntame",
      noAsks: "Nada está esperando por ti.",
      answerTo: "Tu respuesta a {{name}}",
      decline: "Rechazar",
      answer: "Responder",
      win: {
        today: "Hoy",
        "24h": "24h",
        "48h": "48h",
        "7d": "7d",
        all: "Todo"
      },
      topSub: "En curso, la última actividad primero",
      topSubBlocked: "En curso y Bloqueado, la última actividad primero",
      newestFirst: "Más recientes primero",
      showFrom: "Mostrar desde",
      nowLabel: "Ahora",
      stripLabel: "{{name}}, tokens de trabajo en cada uno de los últimos 14 minutos, del más antiguo al más reciente: {{counts}}",
      cellTip_one: "De {{from}} a {{to}}: {{n}} token",
      cellTip_other: "De {{from}} a {{to}}: {{n}} tokens",
      noReading: "De {{from}} a {{to}}: sin datos",
      resetsMin_one: "se reinicia en {{count}} min",
      resetsMin_other: "se reinicia en {{count}} min",
      resetsHours: "se reinicia en {{h}} h {{m}} min",
      comma: ", ",
      age: {
        now: "ahora mismo",
        min_one: "hace {{count}} min",
        min_other: "hace {{count}} min",
        hour_one: "hace {{count}} h",
        hour_other: "hace {{count}} h",
        day_one: "hace {{count}} día",
        day_other: "hace {{count}} días",
        min_many: "hace {{count}} min",
        hour_many: "hace {{count}} h",
        day_many: "hace {{count}} días"
      },
      sumWorking_one: "{{count}} trabajando",
      sumWorking_other: "{{count}} trabajando",
      sumWaiting_one: "{{count}} esperándote",
      sumWaiting_other: "{{count}} esperándote",
      sumTokens: "{{tokens}} tokens hoy",
      whichOffice: "Qué oficina",
      allOffices: "Todas las oficinas",
      temp: "Temporal",
      theAgent: "El agente",
      gone: "Ya no existe",
      goneWords: "Esta pregunta cambió o se cerró. No se envió nada.",
      answered: "Respondida",
      answeredWords: "{{name}} ya tiene tu respuesta.",
      declined: "Rechazada",
      declinedWords: "Se le avisó a {{name}}, con tu motivo: “{{reason}}”",
      notSent: "No se envió. Inténtalo de nuevo.",
      declineNeedsReason: "Escribe un motivo en el cuadro para rechazar.",
      noTasksHere_one: "Sin actividad en este periodo. Hay {{count}} si eliges Todo.",
      noTasksHere_other: "Sin actividad en este periodo. Hay {{count}} si eliges Todo.",
      noAsksHere_one: "Nada en este periodo. Hay {{count}} pregunta anterior si eliges Todo.",
      noAsksHere_other: "Nada en este periodo. Hay {{count}} preguntas anteriores si eliges Todo.",
      axisFrom: "hace 14 min",
      axisNow: "ahora",
      sent: "Enviado",
      stillHeld: "Sigue retenido",
      sendAnyway: "Enviar de todos modos",
      addKey: "Agregar clave",
      boxWords_one: "{{count}} mensaje espera a {{name}}. Se escribe cuando {{name}} quede libre.",
      boxWords_other: "{{count}} mensajes esperan a {{name}}. Se escriben cuando {{name}} quede libre.",
      keyWords: "{{label}} necesita una clave.",
      aConnection: "Una conexión",
      needsYou_many: "te necesitan",
      waiting_many: "esperando",
      idle_many: "sin actividad",
      cellTip_many: "De {{from}} a {{to}}: {{n}} tokens",
      resetsMin_many: "se reinicia en {{count}} min",
      sumWorking_many: "{{count}} trabajando",
      sumWaiting_many: "{{count}} esperándote",
      noTasksHere_many: "Sin actividad en este periodo. Hay {{count}} si eliges Todo.",
      noAsksHere_many: "Nada en este periodo. Hay {{count}} preguntas anteriores si eliges Todo.",
      boxWords_many: "{{count}} mensajes esperan a {{name}}. Se escriben cuando {{name}} quede libre."
    },
    status: {
      asleep: "Durmiendo",
      waking: "Despertando",
      unreachable: "Inaccesible"
    },
    chip: {
      orchestrator: "Orquestador"
    },
    floor: {
      settings: "Simulación",
      emptyTitle: "Aún no hay agentes",
      emptyBody: "Agrega a tu orquestador y entrará por aquí.",
      joining: "Tus compañeros se unen en breve",
      addAgent: "Agregar agente",
      noDrawTitle: "No se pudo dibujar la oficina en esta computadora",
      noDrawBody: "Tus agentes siguen trabajando. Esto es lo que están haciendo.",
      fallback: "No se pudo dibujar {{name}}, así que se muestra Munder Difflin.",
      fallbackNoName: "No se pudo dibujar tu tema, así que se muestra Munder Difflin.",
      yourTheme: "Tu tema",
      fallbackOpen: "Abrir ajustes del tema",
      tagHint: "Haz clic para enviar un mensaje",
      open: "Abrir"
    },
    to: {
      label: "Para",
      search: "Buscar agentes",
      orchestrators: "Orquestadores",
      agents: "Agentes",
      thisOffice: "Esta oficina",
      cloudOffice: "Cloud Office",
      none: "Ningún agente tiene ese nombre.",
      hintOrch: "{{name}} pasa el trabajo al agente adecuado.",
      hintAgent: "Va directo a {{name}}. {{orch}} no se entera.",
      hintCloud: "Va a tu Cloud Office. Nada cambia en esta oficina.",
      back: "Volver a {{name}}"
    },
    cloud: {
      asleep: "Tu Cloud Office está dormida. Despiértala para enviar esto.",
      wake: "Despertar",
      waking: "Despertando tu Cloud Office. Puedes seguir escribiendo."
    },
    input: {
      placeholder: "Escribe a {{name}}. Enter envía, Shift Enter para una línea nueva.",
      steerPlaceholder: "Orienta a {{name}}. Se aplica en el siguiente turno.",
      hideChat: "Ocultar chat",
      showChat: "Mostrar chat",
      showChatUnread: "Mostrar chat, hay una respuesta nueva",
      attach: "Adjuntar archivos",
      dictate: "Dictar",
      recording: "Grabando. Suelta Option para detener.",
      transcribing: "Transcribiendo",
      removeFile: "Quitar adjunto",
      deliversIdle: "se entrega cuando esté libre",
      lands: "llega en el siguiente turno",
      send: "Enviar",
      steer: "Orientar",
      modeLabel: "Cómo llega el mensaje al agente"
    },
    rcpt: {
      queued: "En cola para {{name}}",
      behind: "Espera a que {{name}} tome tu mensaje anterior",
      draft: "Espera a que envíes o borres tu texto en la terminal de {{name}}",
      question: "Espera a que respondas la pregunta de {{name}}",
      asleep: "Espera a que tu Cloud Office despierte",
      sendNow: "Enviar ahora",
      remove: "Quitar",
      sent: "Enviado a {{name}}",
      failed: "No se entregó a {{name}}",
      has: "{{name}} lo tiene",
      working: "{{name}} está trabajando en ello",
      done: "{{name}} terminó de trabajar en ello",
      replied: "{{name}} respondió",
      steered: "Orientaste a {{name}}",
      cloud: "Enviado a {{name}} en tu Cloud Office",
      open: "Abrir {{name}}",
      dismiss: "Descartar"
    },
    picker: {
      appearance: "Apariencia",
      moreThemes: "Más simulaciones",
      edit: "Editar",
      editName: "Editar {{name}}",
      create: "Crea el tuyo",
      createLead: "Di qué quieres; un agente lo crea",
      back: "Volver a la oficina en creación",
      backLead: "La conversación y la vista previa siguen como las dejaste",
      like: "Como {{name}}, pero "
    },
    theme: {
      title: "Simulación",
      forOffice: "Las simulaciones no consumen tokens.",
      close: "Cerrar",
      choose: "Elegir un tema",
      inUse: "En uso",
      showing: "En pantalla",
      damaged: "No se pudo dibujar",
      by: "Creado por {{name}}",
      imported: "Importado",
      office: "La oficina original",
      starhike: "El puente de la nave estelar",
      minimal: "Tokens, preguntas y tareas en un solo panel",
      keeps: "Todos los agentes se quedan. Nombres, memoria y trabajo siguen igual. Solo cambió el aspecto.",
      more: "Más opciones de {{name}}",
      rename: "Cambiar nombre",
      "delete": "Eliminar",
      credits: "Créditos del arte",
      creditsLine: "Créditos del arte: el arte de Munder Difflin es de <office>{{office}}</office>. El arte de Star Hike es de <star>{{star}}</star>.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "Minimalista"
    },
    ask: {
      title: "Pide a un agente que lo personalice",
      lead: "Trabaja sobre una copia. Tu oficina no cambia hasta que guardes.",
      who: "Agente",
      placeholder: "Di lo que quieres. Por ejemplo: un turno de noche, paredes azul oscuro, lámparas cálidas.",
      btn: "Pedir a {{name}}",
      working: "{{name}} está trabajando en una copia de {{theme}}.",
      stop: "Detener",
      ready: "{{name}} tiene un borrador: {{theme}}.",
      preview: "Vista previa en la oficina",
      noChange: "{{name}} aún no cambió el tema. Si te preguntó algo, responde en la Bandeja de entrada.",
      failed: "El borrador de {{name}} no pasó las verificaciones. Tu oficina no cambió.",
      again: "Volver a pedir"
    },
    chipw: {
      waiting: "Esperando",
      working: "Trabajando",
      ready: "Listo",
      failed: "No pasó"
    },
    share: {
      title: "Compartir e importar",
      btn: "Compartir como zip",
      "import": "Importar un zip",
      note: "Un tema solo contiene el aspecto. Nunca tus agentes, memoria, mensajes, sesiones, claves ni archivos de proyecto.",
      builtin: "{{theme}} viene con la app, así que todos lo tienen. Personalízalo y guárdalo, y luego podrás compartir el tuyo.",
      dlgTitle: "Compartir {{theme}}",
      inHead: "En el zip",
      "in": "Su distribución, sus colores y las imágenes hechas para este tema",
      outHead: "Fuera del zip",
      out: "Agentes, memoria, mensajes, sesiones, claves, nombres de personas reales y archivos de proyecto",
      art: "El arte de {{base}} también queda fuera. Quien lo importe usará la copia de su propia app.",
      artOwn: "Su arte es propio, hecho para esta oficina. No incluye nada del arte de la app.",
      save: "Guardar zip",
      saved: "Se guardó {{file}}",
      showFile: "Mostrar archivo"
    },
    btn: {
      cancel: "Cancelar"
    },
    prev: {
      chip: "Vista previa",
      draft: "{{name}}. Aún no se guardó nada.",
      changes: "Pedir cambios",
      discard: "Descartar",
      save: "Guardar tema",
      use: "Usar este tema"
    },
    save: {
      title: "Guardar este tema",
      name: "Nombre",
      btn: "Guardar y usar",
      line: "Se suma a tus temas en esta computadora. Tus agentes siguen igual.",
      done: "{{name}}: guardado"
    },
    del: {
      title: "¿Eliminar {{name}}?",
      body: "Esto quita el tema de esta computadora. Tus agentes y su trabajo no se tocan. Si está en uso, {{base}} ocupa su lugar."
    },
    imp: {
      title: "Importar {{theme}}",
      ok1: "Solo datos. Sin scripts ni páginas web.",
      ok2: "Archivos: {{n}}, todos imágenes y datos, todos dentro de su propia carpeta.",
      ok3: "Tamaño: {{size}}, dentro del límite.",
      ok4: "Solo contiene un aspecto. Sin agentes, memoria, mensajes ni claves.",
      base: "Usa {{base}} de tu app.",
      says: "Su archivo dice que lo creó {{who}}. La app no puede confirmarlo.",
      own: "Una oficina propia: su propia distribución de salas y su propio arte. No incluye nada del arte de la app.",
      credit: "Obra original inspirada en {{idea}}. No creada ni respaldada por sus propietarios.",
      preview: "Vista previa en la oficina"
    },
    ref: {
      title: "No importado",
      chip: "Rechazado",
      nothing: "No se agregó nada a tu oficina.",
      script: "{{file}} contiene un script o una página web. Los temas solo contienen datos.",
      big: "{{file}} es demasiado grande para un tema.",
      many: "{{file}} tiene demasiados archivos para un tema.",
      type: "{{file}} tiene un tipo de archivo que los temas no pueden usar.",
      path: "{{file}} tiene un archivo que apunta fuera de su propia carpeta.",
      svg: "{{file}} tiene una imagen SVG. Los temas usan PNG.",
      "private": "{{file}} contiene más que un aspecto, como memoria, sesiones o claves.",
      newer: "{{file}} se hizo para una versión más reciente de la app. Actualiza y vuelve a intentarlo.",
      broken: "{{file}} no es un tema, o no se puede leer su manifest.json.",
      other: "Elegir otro archivo",
      art: "{{file}} tiene un mapa, un tileset o arte de la app, con otros colores o no. Un tema solo contiene imágenes hechas para él.",
      named: "{{name}}",
      thisFile: "Este archivo"
    }
  },
  projects: {
    local: {
      notFound: "Este archivo ya no está en esta carpeta.",
      notListed: "No se pudo leer esta carpeta."
    },
    editor: {
      fellBack: "{{editor}} no se abrió, así que lo abrió el editor de texto del sistema."
    },
    menu: {
      openHint: {
        ide: "En {{ide}}"
      },
      cloud: {
        showCopy: {
          other: "Mostrar la copia en su carpeta",
          win32: "Mostrar la copia en el Explorador",
          darwin: "Mostrar la copia en Finder"
        },
        open: "Abrir una copia de solo lectura"
      },
      local: {
        open: "Abrir"
      }
    },
    button: {
      tryAgain: "Intentar de nuevo"
    },
    file: {
      notFetched: {
        text: "Cloud Office no respondió.",
        word: "No se pudo obtener"
      },
      readOnly: "Se abrió una copia de solo lectura. No se puede cambiar desde aquí.",
      fetching: "Obteniendo"
    },
    files: {
      truncated: "Esta carpeta tiene más elementos de los que muestra esta lista.",
      badRequest: "No se pudo abrir este archivo.",
      notFoundButton: "Mostrar la carpeta como está ahora",
      notFound: "Este archivo ya no está en Cloud Office.",
      tooLarge: "Este archivo supera los 50 MB, es demasiado grande para abrirlo desde aquí.",
      details: "Detalles",
      notListed: "No se pudieron leer los archivos de este proyecto.",
      folderGone: "Esta carpeta ya no está en Cloud Office.",
      notSupported: "Tu Cloud Office tiene una versión antigua que no puede listar archivos de proyecto."
    },
    cloud: {
      unreachableFirst: "No se pudo conectar con tu Cloud Office, así que sus archivos no se pueden mostrar hasta que vuelva.",
      unreachable: "No se pudo conectar con tu Cloud Office. Sus archivos son de {{time}} y no se pueden abrir hasta que vuelva."
    },
    screen: {
      showCopies: {
        other: "Mostrar copias en la carpeta",
        win32: "Mostrar copias en el Explorador",
        darwin: "Mostrar copias en Finder"
      },
      columns: {
        changed: "Modificado",
        name: "Nombre"
      },
      cloudPath: "En tu Cloud Office: {{path}}",
      office: {
        here: "Oficina local",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "Aún no hay proyectos.",
      body: "Un proyecto aparece aquí cuando un agente trabaja en una carpeta. Agrega un agente y elige su carpeta.",
      bodyCloud: "Un proyecto aparece aquí cuando esta oficina tiene una carpeta de proyecto. Agrega un agente para que trabaje en ella."
    },
    officeFiles: {
      name: "Archivos de la oficina",
      hint: "Al crear un agente, agrega un nombre de proyecto para verlo aquí.",
      line: "Todo lo que hay en esta oficina"
    },
    disk: {
      line: "{{free}} libres de {{total}}",
      low: "Poco espacio",
      lowTip: "Queda menos de {{min}} libre, o menos de una décima parte del disco. Los agentes no pueden guardar archivos cuando se llena."
    },
    home: {
      open: "Todos los proyectos y el espacio en disco",
      title: "Proyectos",
      refresh: "Actualizar",
      disk: "Disco",
      used: "{{size}} en proyectos",
      atLeast: "al menos {{size}}",
      sizeUnknown: "Tamaño desconocido",
      git: "Git",
      noGit: "Sin git",
      own: "Carpeta propia de {{name}}",
      ownName: "Carpeta de {{name}}",
      ownNameUnknown: "Carpeta de un agente",
      noAgent: "Ningún agente trabaja aquí ahora",
      asleep: "Tu {{office}} está dormida. Despiértala para ver sus proyectos y su disco.",
      older: "Los tamaños aparecen cuando tu {{office}} se actualice. Sus proyectos se listan abajo.",
      empty: "Aún no hay proyectos. Agrega un agente y ponle nombre a su proyecto.",
      unread: "No se pudo leer el disco en este momento."
    },
    title: "Proyectos"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "Con tu propio plan de ChatGPT",
        claude: "Con tu propio plan de Claude",
        antigravity: "Con tu propia cuenta de Google",
        grok: "Con tu propio plan de Grok",
        opencode: "Con el proveedor que uses ahí"
      }
    },
    runsOn: "Se ejecuta en",
    title: {
      cloud: "Agregar un agente a tu Cloud Office",
      local: "Agregar un agente a tu oficina local"
    }
  },
  support: {
    copied: "Se copió {{address}}.",
    notCopied: "No se pudo copiar. La dirección es {{address}}.",
    button: "Escríbenos",
    emailUs: "Escríbenos.",
    ifSame: "Si dice lo mismo, escríbenos.",
    ifNotHave: "Si no lo tienes, escríbenos.",
    turnBackOn: "Escríbenos para volver a activarlo.",
    toDelete: "Para que lo eliminemos, escríbenos."
  },
  tokenLimit: {
    title: "Límites de tokens",
    hint: "Elige un periodo y un tope para toda la oficina y para cada agente. Cuenta los tokens que el trabajo de un agente envía y recibe; el contexto que el modelo vuelve a leer de su caché no se cuenta. Al superar un límite, interviene el disyuntor, si está activado: en el límite propio de un agente, sobre ese agente; en el de la oficina, sobre el agente que más usó. Se libera cuando el periodo vuelve a empezar. Vacío significa sin límite.",
    office: "Toda la oficina",
    officeName: "toda la oficina",
    agentLabel: "Límite de tokens",
    agentHint: "Tokens que este agente puede usar en el periodo. Si lo supera, interviene el disyuntor. Vacío significa sin límite.",
    period: {
      "5h": "Cada 5 horas",
      day: "Diario",
      week: "Semanal",
      month: "Mensual"
    },
    span: {
      "5h": "en las últimas 5 horas",
      day: "hoy",
      week: "esta semana",
      month: "este mes"
    },
    usedOf: "{{used}} de {{cap}} {{span}}",
    usedNoLimit: "{{used}} usados {{span}}, sin límite",
    resets: "Vuelve a empezar {{when}}",
    noLimit: "Sin límite",
    badCap: "Escribe un número de tokens, o déjalo vacío para no poner límite.",
    periodFor: "Periodo del límite de tokens de {{name}}",
    capFor: "Límite de tokens de {{name}}"
  },
  agents: {
    last: "último",
    now: "ahora",
    orchestrator: "orquestador",
    stat: {
      agents: "Agentes",
      live: "{{live}} activos",
      breaker: "Disyuntor",
      budget: "Presupuesto de hoy",
      messagesToday: "mensajes hoy",
      noCap: "sin límite",
      ofCap: "de {{cap}}",
      questions: "preguntas",
      routed: "Enrutados hoy",
      taskLine: "en curso · {{blocked}} bloqueadas · {{todo}} por hacer",
      tasks: "Tareas",
      waiting: "Te esperan"
    },
    summary: "{{count}} agentes · {{live}} activos",
    attach: "Adjuntar un archivo",
    attachAny: "Adjuntar archivos o carpetas",
    attachFolder: "Adjuntar una carpeta",
    attachNotSent: "No se envió nada. Los archivos adjuntos no llegaron a la oficina ({{why}}). Tu mensaje sigue aquí.",
    attachWhy: {
      tooMany_one: "1 archivo, y un mensaje admite {{max}} como máximo",
      tooMany_other: "{{count}} archivos, y un mensaje admite {{max}} como máximo",
      unreachable: "la oficina no respondió",
      gone: "{{file}} ya no está ahí",
      folder: "{{file}} es una carpeta, y no se pueden enviar carpetas a una oficina",
      notFile: "{{file}} no es un archivo normal",
      tooBig: "{{file}} pesa más de {{max}} MB",
      tooMany_many: "{{count}} archivos, y un mensaje admite {{max}} como máximo"
    },
    budgetLine: "presupuesto {{spend}} de {{cap}}",
    level: {
      constrained: "limitado",
      healthy: "estable",
      steering: "reorientando",
      stopped: "detenido"
    },
    prompt: "Dile algo a {{name}}. Enter envía, ⌘↵ abre su pantalla.",
    send: "Enviar",
    agentCount_one: "1 agente",
    agentCount_other: "{{count}} agentes",
    tempCount_one: "1 temporal",
    tempCount_other: "{{count}} temporales",
    search: "Buscar agentes",
    godFailed: "No se inició",
    godStarting: "Iniciando",
    godFailedHint: "El orquestador no se inició. Revisa el motor en Ajustes.",
    godStartingHint: "{{name}} se está iniciando. La primera actualización llega enseguida.",
    doingBlocked: "en curso · {{blocked}} bloqueadas",
    question: "pregunta",
    openTasks: "Abrir Tareas",
    openAsks: "Abrir las preguntas en la bandeja de entrada",
    fresh: "Nuevo, aún sin actividad.",
    freshHint: "El orquestador asigna la primera tarea, o escríbele directamente.",
    context: "ctx",
    tokensTitle: "Tokens en esta sesión",
    promptBtn: "Escribir",
    promptTitle: "Abrir {{name}} con el cuadro de mensaje listo",
    ctxOf: "ctx {{pct}}% de {{cap}}",
    addTicket: "Añadir un ticket",
    addTicketTitle: "Dale a {{name}} algo en qué trabajar",
    terminalTail: "Terminal",
    newTicketTitle: "Nuevo ticket para {{name}}",
    ticketTitleLabel: "Título",
    ticketTitlePlaceholder: "Qué hay que hacer, en una línea",
    ticketDetailLabel: "Detalle",
    ticketDetailHint: "Opcional. Todo lo que el agente no pueda deducir por su cuenta.",
    ticketDetailPlaceholder: "Contexto, restricciones, cómo se ve el trabajo terminado",
    ticketWhat: "Esto crea una tarjeta en el tablero de tareas, se la asigna a {{name}} y le envía a {{name}} un mensaje sobre ella. Si no se puede crear la tarjeta, no se envía nada.",
    ticketCreate: "Crear y enviar",
    ticketMade: "Tarjeta creada y enviada a {{name}}",
    ticketFailed: "No se pudo crear la tarjeta. No se envió nada.",
    ticketBrief: "Se te asignó la nueva tarjeta {{id}}: {{title}}",
    ticketBriefEnd: "La tarjeta está en el tablero de tareas. Cuando termines el trabajo, cambia su estado a terminada (done) y escribe su resultado.",
    cliDefault: "Predeterminado de la CLI",
    contextTitle: "Ventana de contexto al {{pct}}%",
    crashed: "Este agente se detuvo por un error.",
    stopped: "Este agente se detuvo.",
    neverStarted: "Nunca se inició aquí. Viene de tu Cloud Office.",
    finished: "Terminó su tarea.",
    crashedFailed: "No se pudo reiniciar {{name}}: {{error}}",
    noteAdd: "Añadir una nota",
    noteEdit: "Editar nota",
    notePlaceholder: "Nota para mí",
    agentCount_many: "{{count}} agentes",
    tempCount_many: "{{count}} temporales"
  },
  live: "activos",
  tour: {
    back: "Atrás",
    next: "Siguiente",
    done: "Listo",
    position: "{{n}} de {{total}}",
    newsTitle: "Novedades de {{version}}",
    fullNotes: "Leer las notas completas de la versión",
    v2: {
      skipStep: "Omitir este paso",
      skipAll: "Omitir todo",
      start: "Empezar el recorrido",
      putInBox: "Ponerlo en el cuadro",
      copy: "Copiar",
      copied: "Copiado",
      welcome: {
        title: "Te damos la bienvenida a Munder Difflin",
        body: "Munder Difflin dirige una oficina de agentes de IA en tu computadora. Les das trabajo con palabras sencillas; ellos lo planean, lo hacen y te informan. Funciona con Claude Code, Codex, Gemini CLI, Cursor, Copilot y más, con las suscripciones que ya tienes. Tus compañeros se van uniendo mientras lees."
      },
      mode: {
        title: "Empiezas en Pro",
        body: "Pro es la oficina completa, y todos empiezan aquí. Es gratis cada mes hasta un límite de tokens, y «Perfil» muestra cuánto queda. Classic, la oficina de píxeles, está a un clic con este interruptor.",
        bodyPaid: "Pro es la oficina completa, y todos empiezan aquí. Tu licencia no tiene límite mensual. Classic, la oficina de píxeles, está a un clic con este interruptor."
      },
      home: {
        title: "«Inicio» es tu oficina",
        body: "Aquí cada agente se sienta en su escritorio, con un cuadro debajo para escribirle a cualquiera de ellos. ¿Prefieres ver los números? El tema {{minimal}} muestra quién trabaja, los tokens, las preguntas y las tareas en lugar de los escritorios."
      },
      work: {
        title: "Tareas, Bandeja de entrada y Automatizaciones",
        body: "«Tareas» guarda las tarjetas en las que trabajan tus agentes. «Bandeja de entrada» tiene sus mensajes y «Pregúntame», las preguntas que esperan tu respuesta. «Automatizaciones» ejecuta trabajo según un horario, o cuando llama un webhook."
      },
      agents: {
        title: "Tus agentes",
        body: "«Oficina principal» lista los agentes de esta computadora, primero {{godName}}. {{godName}} es tu orquestador: reparte el trabajo, y los agentes inician temporales, ayudantes de corta duración, para una tarea cada uno. «Agregar un agente» crea uno a mano, desde cero o a partir de una plantilla. No lo necesitas ahora: {{godName}} puede configurar tus primeros agentes."
      },
      prompt: {
        title: "Envíalo a {{godName}}",
        body: "Este prompt se arma con tus respuestas. {{godName}} agrega los agentes, le da a cada uno sus reglas, inicia temporales para la configuración, crea el resumen diario y te pregunta por él en «Pregúntame». Ponlo en el cuadro, léelo y luego pulsa «Enviar».",
        head: "Configúrame una oficina pequeña: como máximo 3 agentes de nuestras plantillas de agentes, y un resumen diario.",
        work: "Mi trabajo: {{work}}.",
        line: "En mis palabras: {{line}}",
        agents: "1. Agentes. Agrega estos como agentes permanentes, con una solicitud de contratación cada uno, en el motor en el que tú funcionas. Toma cada nombre y rol palabra por palabra de agent-templates.json, y usa el objetivo y las capacidades que se dan aquí. No agregues otros.",
        agentsChoose: "1. Agentes. Elige como máximo 3 plantillas de agentes de agent-templates.json que encajen con mi trabajo, y agrégalas como agentes permanentes, con una solicitud de contratación cada uno, en el motor en el que tú funcionas. Toma cada nombre y rol palabra por palabra, y escribe para cada uno un objetivo de una línea para mi trabajo. No agregues otros.",
        agent: "- {{name}} (plantilla {{id}}). Objetivo: {{goal}}",
        goodAt: "Se le da bien: {{list}}.",
        mcp: "Servidores MCP: {{list}}.",
        skills: "Habilidades: {{list}}.",
        connections: "Conexiones que usa: {{list}}.",
        waits: "Si una solicitud no avanza, «Puede agregar agentes permanentes por su cuenta» está desactivado. Pídeme que lo active en tu pestaña «Configuración», y no los agregues de otra forma.",
        rules: "2. Reglas. Envía a cada agente nuevo un mensaje pidiéndole que guarde esto bajo el encabezado Rules de su memory.md: «Primero un borrador. Pregúntame antes de que algo salga de esta computadora: un envío, una publicación, un pago o un borrado.»",
        setup: "3. Configuración. Deja las instalaciones y demás configuración a temporales, y no me esperes para eso. Lo que la app me deja para aprobar, como un servidor que necesita una clave, queda para mí: inclúyelo en el punto 5, y no lo configures de otra forma.",
        summary: "4. Resumen. Crea una automatización dirigida a ti que se ejecute todos los días a las {{time}}, en mi hora. En cada ejecución, escríbeme un breve resumen de mi oficina: lo que mis agentes terminaron desde la última ejecución y lo que me espera. {{deliver}}",
        time8: "8:00 de la mañana",
        time18: "18:00 de la tarde",
        mail: "Envíamelo por correo a {{email}} desde mi Gmail.",
        mailNo: "Envíamelo por correo desde mi Gmail. Todavía no tienes mi dirección, así que pídemela en el punto 5.",
        fallback: "Primero revisa qué conexiones puedes usar. Si Gmail no está conectado, usa otra conexión que me llegue, como Slack. Si no hay ninguna, guarda cada resumen en tu propia conversación, para que pueda leerlo aquí, y en el punto 5 dime cómo conectar Gmail en «Integraciones».",
        inApp: "Guarda cada resumen en tu propia conversación, para que pueda leerlo aquí. No lo envíes por correo.",
        ask: "5. Pregúntame. Cuando esté configurado, hazme una pregunta para el humano, para que llegue a mi «Pregúntame»: qué agentes agregaste y qué hará cada uno, qué me espera (conexiones, claves, aprobaciones), y cuándo y dónde llega el resumen.",
        undo: "Si no puedes terminar, deshaz lo que creaste: elimina la automatización y cualquier solicitud que siga esperando, y dime por qué. No puedes eliminar un agente una vez agregado, así que nombra cada uno y yo lo archivo desde sus detalles.",
        waitBody: "{{godName}} todavía se está uniendo. Este paso sigue solo en cuanto llegue, o puedes omitirlo; «Volver a ver el recorrido» en «Ayuda» lo trae de vuelta."
      },
      running: {
        title: "{{godName}} lo está configurando",
        body: "Tus nuevos agentes aparecen aquí a medida que {{godName}} los agrega, y cada alta queda en tu «Bandeja de entrada». Cuando termine, {{godName}} te pregunta por ello en «Pregúntame». Sigue con lo tuyo; él sigue trabajando."
      },
      views: {
        title: "Todo sobre este agente",
        body: "«Bandeja de entrada» tiene sus mensajes y sus preguntas para ti. «Tareas» tiene sus tarjetas, «Terminal» lo muestra trabajando en directo e «Historial» guarda lo que hizo antes.",
        godBody: "Esta es la pantalla de {{godName}}. «Terminal» lo muestra trabajando en directo, «Mensajes» tiene lo que pasa entre tus agentes y «Tablero» es el plan que mantiene.",
        plainBody: "Cada agente tiene su propia pantalla: ábrela desde la barra lateral para ver sus mensajes, sus tarjetas y su trabajo en directo."
      },
      ide: {
        title: "El IDE",
        body: "IDE abre la carpeta en la que trabaja este agente, dentro de la app, para que puedas leer y cambiar lo que hizo. {{chord}} lo abre desde cualquier lugar.",
        godBody: "IDE abre tu espacio de trabajo dentro de la app, para que puedas leer y cambiar lo que hicieron tus agentes. {{chord}} lo abre desde cualquier lugar.",
        plainBody: "El IDE abre tu espacio de trabajo dentro de la app, para que puedas leer y cambiar lo que hicieron tus agentes. {{chord}} lo abre desde cualquier lugar."
      },
      talk: {
        title: "Habla con {{godName}}",
        body: "«Hablar» es una conversación por voz con tu orquestador. Usa tu clave de OpenAI API, que se queda en esta computadora. Cada cuadro de mensaje también tiene un micrófono para dictar.",
        plainBody: "Cuando {{godName}} esté listo, «Hablar» en su pantalla te deja hablar con él. Usa tu clave de OpenAI API, que se queda en esta computadora."
      },
      settings: {
        title: "Ajustes que usarás",
        body: "«General» tiene tu idioma y notificaciones, «Agentes y modelos» el modelo predeterminado, y «Autonomía y presupuestos» si los agentes actúan sin preguntar. Las claves y conexiones, incluido Gmail, están en «Integraciones»."
      },
      limits: {
        title: "Tus límites de uso",
        body: "La fila Munder Difflin es tu mes Pro gratis: los tokens que usaron este mes todos tus agentes (entrada, salida, escrituras y lecturas en caché) frente al límite del mes, y el día en que se reinicia. Se pone ámbar al 80% y roja al llegar al límite, donde «Obtener PRO» quita el límite. Las filas de abajo son los límites propios de cada motor, tal como los da su proveedor, y cuándo se reinicia cada uno.",
        paidBody: "Los límites de uso propios de cada motor, tal como los da su proveedor, y cuándo se reinicia cada uno. Tu licencia no tiene límite mensual de Munder Difflin, así que aquí no hay fila del mes gratis."
      },
      customise: {
        title: "Personaliza tu oficina",
        body: "Elige cómo se ve tu oficina: {{minimal}}, Munder Difflin, Star Hike o un tema que guardaste. O pulsa «Crea el tuyo» y di lo que quieres; un agente lo construye contigo, y nada cambia hasta que guardes. Repite este recorrido cuando quieras desde «Ayuda».",
        plainBody: "Elige cómo se ve tu oficina: {{minimal}}, Munder Difflin, Star Hike o un tema que guardaste. Cuando haya un agente listo, «Crea el tuyo» aquí deja que uno construya contigo una oficina nueva. Repite este recorrido cuando quieras desde «Ayuda»."
      },
      capabilities: {
        title: "Capacidades",
        body: "«Capacidades» es lo que tus agentes pueden usar: servidores MCP, habilidades, plugins y herramientas. «Marketplace» es un catálogo que revisamos en cada versión, e «Instalados» es lo que hay en esta computadora. Cada agente muestra las suyas en «Mostrar detalles»."
      },
      templates: {
        title: "Plantillas de agentes",
        body: "Una plantilla es un agente listo para usar: un rol, un objetivo, las reglas que sigue y las capacidades que necesita. Crea aquí un agente a partir de una, o deja que {{godName}} elija y agregue agentes por ti en un momento."
      },
      about: {
        title: "¿En qué trabajas?",
        body: "Con unos pocos toques, {{godName}} configura una oficina pequeña a tu medida. Tus respuestas solo rellenan el prompt que lees y envías a continuación; no se nos envía nada.",
        q: "¿En qué trabajas sobre todo?",
        line: "¿Algo que agregar? Opcional",
        linePlaceholder: "Una línea, por ejemplo: una tienda de té en Shopify, somos dos"
      },
      kind: {
        software: "Software",
        marketing: "Marketing y contenido",
        sales: "Ventas y clientes",
        company: "Dirigir una empresa",
        store: "Una tienda en línea",
        research: "Investigación y datos",
        other: "Otra cosa"
      },
      team: {
        title: "Elige tus primeros agentes",
        body: "{{godName}} los agrega desde las plantillas de agentes, cada uno con las capacidades que indica su plantilla, y configura un resumen diario para ti.",
        q: "Hasta 3 agentes",
        picked: "{{n}} de 3",
        hint: "Cada uno es una plantilla de agente de «Capacidades». Si no eliges ninguno, elige {{godName}}.",
        summary: "Resumen diario",
        byEmail: "Por correo",
        inApp: "Aquí en la app",
        at: "Todos los días a las",
        to: "A {{email}}, la dirección con la que iniciaste sesión.",
        emailPlaceholder: "Tu correo, opcional",
        lasting: "{{godName}} puede agregar estos agentes por su cuenta",
        lastingHint: "Al enviar el prompt se activa «Puede agregar agentes permanentes por su cuenta». Desactívalo cuando quieras en «Configuración» de {{godName}}.",
        choose: "Que elija {{godName}}"
      },
      waiting: "Esperando a {{godName}}",
      lastingOn: "{{godName}} ahora puede agregar agentes por su cuenta. Desactívalo en su «Configuración».",
      rules: {
        title: "Sus reglas",
        body: "«Rol» dice de qué se encarga este agente y qué debe preguntarte primero; «Objetivo» dice cómo se ve el trabajo terminado. Ambos se guardan mientras escribes. Para una regla que siempre se cumpla, dile «Haz de esto una regla: …» y la guarda en su memoria, de donde nunca se saca.",
        godBody: "Estas son las reglas de {{godName}}: si puede iniciar temporales y agregar agentes por su cuenta. Las reglas propias de cada agente son su rol, en «Mostrar detalles». Para una regla que siempre se cumpla, dile a cualquier agente «Haz de esto una regla: …».",
        plainBody: "En «Mostrar detalles» de cada agente está su rol: de qué se encarga y qué debe preguntarte primero. Para una regla que siempre se cumpla, dile a un agente «Haz de esto una regla: …» y la guarda en su memoria."
      },
      turnOff: "Desactivar"
    },
    news: {
      v058: {
        c1: {
          title: "Tu oficina se abre primero",
          body: "Ves a cada agente en su escritorio, y debajo un cuadro para escribirle a cualquiera."
        },
        c2: {
          title: "O mantenlo Minimalista",
          body: "Minimalista ahora es uno de los temas. Muestra en qué trabaja cada agente y cuánto gasta, minuto a minuto.",
          bodyPlain: "Minimalista está en el botón Tema de la barra superior, a la derecha de tus límites, con el trabajo y el gasto de tokens de cada agente, minuto a minuto."
        },
        c3: {
          title: "Una oficina en la nube",
          body: "Activa un Cloud Office y sus agentes siguen trabajando aunque cierres la computadora."
        },
        c4: {
          title: "Haz tuya la oficina",
          body: "Pídele a un agente un tema de oficina. Ejecuta su propio código en una caja sin internet, y puedes exportarlo como archivo."
        },
        c5: {
          title: "Ve tus límites antes de alcanzarlos",
          body: "El uso de cada motor está en la barra superior, y un clic muestra las horas de reinicio."
        }
      }
    }
  },
  help: {
    title: "Ayuda",
    replay: "Volver a ver el recorrido"
  },
  menu: {
    settings: "Ajustes",
    theme: "Tema",
    updates: "Versión y actualizaciones",
    profile: "Perfil",
    billing: "Suscripción y facturación",
    license: "Clave de licencia",
    signOut: "Cerrar sesión",
    signOutConfirm: "Haz clic otra vez para cerrar sesión",
    switchToTeams: "Cambiar a Teams",
    leaveTeam: "Configurar por mi cuenta",
    leaveTeamHasMates: "Hay {{count}} personas más en este equipo. Tus agentes mantienen hilos con los suyos, así que salir por tu cuenta cortaría esos hilos del lado de ellos. Primero quita a los demás del equipo, o pídeselo a quien administra el equipo.",
    leaveTeamUnreachable: "No pudimos comprobar quién más está en el equipo, así que no se cambió nada. Esa comprobación tiene que salir bien antes de que esta máquina salga. Vuelve a conectarte e inténtalo de nuevo.",
    archived: "Agentes archivados",
    archivedReopen: "Reabrir",
    archivedReopening: "Reabriendo…",
    archivedForget: "Olvidar",
    archivedForgetConfirm: "Haz clic otra vez",
    archivedForgetTitle: "Quitar este agente de la lista. Sus notas y su rama siguen en el disco.",
    confirm: "Confirmar esta computadora",
    integrations: "Integraciones",
    cloudSettings: "Ajustes de Cloud Office"
  },
  nav: {
    home: "Inicio",
    agents: "Agentes",
    automations: "Automatizaciones",
    capabilities: "Capacidades",
    inbox: "Bandeja de entrada",
    memory: "Memoria",
    tasks: "Tareas",
    temps: "Temporales",
    advance: "Advance"
  },
  online: "en línea",
  running: "en ejecución",
  section: {
    folded_other: "{{office}}, {{count}} agentes",
    folded_one: "{{office}}, 1 agente",
    cloudOffice: "Cloud Office",
    agents: "Agentes",
    team: "Equipo",
    folded_many: "{{office}}, {{count}} agentes"
  },
  solo: "Solo · esta máquina",
  you: "Tú",
  agent: {
    budget: "Presupuesto",
    capabilities: "Capacidades",
    capabilitiesNote: "Qué servidores MCP y conexiones recibe este agente. Cámbialos en Capacidades.",
    context: "Contexto",
    directory: "Directorio",
    editEngine: "Editar motor",
    engine: "Motor",
    engineNote: "El proveedor y el modelo se aplican la próxima vez que se inicie el agente.",
    goal: "Objetivo",
    goalHint: "Cómo se ve el trabajo terminado, en una línea",
    hideDetails: "Ocultar detalles",
    identity: "Identidad",
    manage: "Gestionar",
    model: "Modelo",
    name: "Nombre",
    noMcp: "Sin servidores MCP ni conexiones.",
    noSession: "Aún no hay sesión activa",
    noWorktree: "ninguno",
    now: "Ahora",
    project: "Proyecto",
    provider: "Proveedor",
    role: "Rol",
    save: "Guardar",
    saveFailed: "No se pudo guardar",
    saved: "Guardado",
    session: "Sesión",
    set: "Definir",
    showDetails: "Mostrar detalles",
    spend: "Gasto",
    tokens: "Tokens",
    workspace: "Espacio de trabajo",
    worktree: "Worktree",
    roleBundle: "Paquete de rol",
    askWaitingOne: "1 pregunta te está esperando. Ábrela en la bandeja de entrada.",
    askWaitingMany: "{{count}} preguntas te están esperando. Ábrelas en la bandeja de entrada.",
    askWaitingMineOne: "{{name}} espera tu respuesta. Ábrela en la bandeja de entrada.",
    askWaitingMineMany: "{{name}} espera {{count}} respuestas tuyas. Ábrelas en la bandeja de entrada.",
    commandHint: "La línea exacta que ejecuta este agente. Edítala y haz clic en Reiniciar para usarla.",
    restartToApply: "Reinicia para usar esta línea.",
    officeCommandProgram: "Una Cloud Office inicia {{engine}} con su propio programa. Empieza la línea con {{program}}.",
    officeCommandWords: "Demasiadas palabras para una Cloud Office: como máximo {{words}} después del programa y el modelo, cada una de {{chars}} caracteres como máximo.",
    officeCommandOlder: "La línea con la que inicia este agente. Esta oficina acepta una línea editada después de su próxima actualización."
  },
  tasks: {
    sub: "{{doing}} en curso · {{blocked}} bloqueadas",
    filter: {
      all: "Todas",
      asks: "Me preguntan",
      unassigned: "Sin asignar",
      archived: "Archivadas"
    },
    search: "Buscar tareas",
    view: {
      label: "Vista de tareas",
      board: "Tablero",
      list: "Lista",
      cards: "Tarjetas"
    },
    "new": "Nueva tarea",
    loading: "Leyendo el registro…",
    empty: "Aún no hay tareas. El trabajo nuevo entra por el orquestador.",
    nothingMatches: "Nada coincide",
    nothingHere: "Nada por aquí",
    nothingInWindow: "Nada en este periodo",
    window: {
      label: "Rango de fechas",
      today: "Hoy",
      week: "Esta semana",
      month: "Este mes",
      all: "Todo el tiempo"
    },
    status: {
      todo: "Por hacer",
      doing: "En curso",
      blocked: "Bloqueada",
      done: "Terminada"
    },
    col: {
      id: "ID",
      title: "Título",
      status: "Estado",
      assignee: "Responsable",
      priority: "Prioridad",
      created: "Creada",
      archived: "Archivada"
    },
    asksYou: "te pregunta",
    unassigned: "sin asignar",
    after: "tras {{count}}",
    priority: "Prioridad {{level}} de 5",
    archivedSub: "{{count}} archivadas",
    archiveEmpty: "Aún no hay nada archivado. Las tarjetas antiguas pasan aquí solas.",
    archivedOn: "Archivada {{when}}",
    archiveReason: {
      done: "terminada",
      stale: "sin actividad"
    },
    stale: "Estancada",
    staleTitle: "Sin cambios desde hace {{count}} días",
    askOpenDays: "Pregunta de hace {{count}} días, aún abierta",
    moved: "Movida",
    dragHint: "Arrastra esta tarjeta a otra columna, o presiona la flecha izquierda o derecha mientras tiene el foco.",
    staged: {
      region: "Cambios del tablero pendientes de envío",
      one: "Una tarjeta movida",
      many: "{{count}} tarjetas movidas",
      hint: "Para tu equipo aún no ha cambiado nada. {{god}} hace el cambio cuando lo envías.",
      noGod: "No hay ningún orquestador en ejecución, así que nadie puede hacer el cambio.",
      send: "Enviar a {{god}}",
      sendNoGod: "Enviar",
      discard: "Devolver a su lugar",
      undo: "Deshacer",
      sent: "Enviado a {{god}}. El tablero se actualiza cuando se aplica el cambio."
    },
    unstage: "Quitar este movimiento"
  },
  sheet: {
    failed: "No se aplicó. Inténtalo de nuevo.",
    close: "Cerrar (Esc)",
    description: "Descripción",
    noDescription: "Sin descripción. El orquestador escribe una cuando asigna la tarea.",
    asksYou: "Te pregunta",
    askedYou: "Te preguntó",
    answerPlaceholder: "Tu respuesta. Puede ser breve.",
    answer: "Responder",
    dismiss: "Descartar",
    earlierAsks: "Preguntas anteriores",
    dismissedAsk: "Descartada sin respuesta",
    waitsOn: "Depende de",
    unblocks: "Desbloquea",
    history: "Historial",
    event: {
      created: "Creada",
      asked: "Te hizo una pregunta",
      answered: "Respondiste",
      dismissed: "Descartaste la pregunta"
    },
    assignee: "Responsable",
    assignVia: "Asignar a través de {{name}}",
    priority: "Prioridad",
    created: "Creada",
    moveTo: "Mover a",
    askGod: "Preguntar a {{name}}",
    open: "Abrir {{name}}",
    "delete": "Eliminar",
    deleteConfirm: "Haz clic otra vez para eliminar",
    done: "Listo",
    titleAdd: "Añadir un agente",
    titleEdit: "Editar {{name}}",
    subAdd: "No se inicia nada hasta que lo añadas.",
    subEdit: "Los cambios se guardan al hacer clic en Listo.",
    identity: "Identidad",
    name: "Nombre",
    namePlaceholder: "Jim",
    color: "Color",
    swatch: {
      coral: "Coral",
      mint: "Menta",
      sky: "Cielo",
      lemon: "Limón",
      lilac: "Lila",
      peach: "Durazno"
    },
    character: "Personaje",
    briefing: "Instrucciones",
    role: "Rol: de qué se encarga este agente",
    rolePlaceholder: "Backend. Rutas del relay, registro de dispositivos, esquemas de base de datos.",
    goal: "Objetivo: cómo se ve el trabajo terminado, en una línea",
    goalPlaceholder: "La ruta /me sale con sus seis tests en verde",
    workspace: "Espacio de trabajo",
    folder: "Carpeta",
    folderPlaceholder: "~/Projects/…",
    project: "Proyecto",
    projectPlaceholder: "Déjalo vacío para que tenga su propia carpeta",
    projectHint: "Un proyecto en tu {{office}}. Un nombre nuevo crea un proyecto nuevo allí; un nombre existente usa ese proyecto.",
    browse: "Explorar…",
    rememberFolder: "Recordar esta carpeta",
    forgetFolder: "Olvidar {{name}}. La carpeta en sí no se toca.",
    folderFromSession: "Carpeta tomada de la sesión: {{path}}",
    isolation: "Aislamiento",
    isolationWorktree: "Rama y worktree propios, recomendado",
    isolationDirect: "Trabajar directamente en la carpeta",
    isolationOn: "Rama y worktree propios",
    isolationOff: "Directamente en la carpeta",
    isolationLocked: "Al continuar una sesión, se trabaja en la propia carpeta.",
    resume: "Continuar una sesión anterior",
    resumePlaceholder: "Pega un id de sesión para retomarla donde quedó",
    resumeNote: "La sesión continúa en la carpeta de arriba.",
    workspaceFixed: "Se definió al añadir el agente.",
    worktree: "Worktree",
    engine: "Motor",
    provider: "Proveedor",
    model: "Modelo",
    modelFromFile: "{{model}} (del archivo)",
    modelCurrent: "{{model}} (actual)",
    ossLocal: "{{label}}, en local, {{ram}}",
    ossKey: "{{label}}, tu clave",
    byokNote: "Las claves y los endpoints locales de este motor están en Ajustes, Motores de IA.",
    openModels: "Usar modelos abiertos",
    macMini: "Configurar en un Mac Mini",
    command: "Comando",
    commandHint: "La línea de comando completa, tal como la escribirías.",
    editCommand: "Editar comando",
    useResolved: "Usar el comando resuelto",
    engineNextStart: "Los cambios de motor se aplican en el próximo inicio.",
    newAgent: "Nuevo agente",
    rolePreview: "Aquí aparece el rol",
    previewHint: "Aparece inactivo, listo para una primera tarea.",
    whatNext: "Qué pasa después",
    nextDispatch: "{{name}} puede asignarle tareas",
    nextDispatchOffice: "El orquestador de esta oficina puede asignarle tareas",
    nextBranch: "Tiene su propia rama y su propio worktree",
    nextDirect: "Trabaja directamente en la carpeta",
    nextPrompt: "Puedes escribirle cuando quieras",
    startFaster: "Empieza más rápido",
    addFromFile: "Añadir desde un archivo",
    addFromFileHint: "Carga un agente ya hecho desde un archivo. Todos los campos se rellenan para que los revises.",
    copyPrompt: "Copiar un prompt para IA",
    copyPromptHint: "Pégalo en cualquier IA, guarda su respuesta como archivo .json y luego añade ese archivo aquí.",
    copied: "Copiado. Pégalo en cualquier IA y añade aquí su respuesta como archivo.",
    copyFailed: "No se pudo acceder al portapapeles.",
    templateSelect: "Empezar desde una plantilla",
    templatePick: "Elige una plantilla",
    templateHint: "Rellena el rol y el objetivo. Edítalos como quieras.",
    template: {
      repoJanitor: "Conserje del repo",
      docsWriter: "Redactor de documentación",
      bugTriager: "Clasificador de bugs",
      researchAssistant: "Asistente de investigación",
      releaseManager: "Gestor de versiones"
    },
    fromFile: "Desde un archivo: {{name}}",
    byAuthor: "por {{author}}",
    fileProgress: "{{current}} de {{total}}",
    reviewFields: "Revisa cada campo antes de añadir el agente.",
    fileFlags: "Añade al comando:",
    fileSkills: "Habilidades:",
    fileMcpSafe: "Herramientas listas para usar:",
    fileMcpConsent: "Herramientas que necesitan tu consentimiento (actívalas en Capacidades):",
    skipFile: "Omitir este",
    skippedFiles: "Se omitieron {{count}} archivos no válidos: {{errors}}",
    errName: "Ponle un nombre al agente.",
    errFolder: "Elige una carpeta.",
    errProjectName: "El nombre de un proyecto es una sola palabra de hasta 64 letras, dígitos, puntos, guiones o guiones bajos, y empieza con una letra o un dígito. Sin barras ni espacios.",
    errProjectAgent: "Ese nombre es la carpeta propia de un agente, no un proyecto. Elige otro nombre.",
    projectOlder: "Tu {{office}} tiene una versión anterior y todavía no puede crear proyectos nuevos. Elige uno de sus proyectos o déjalo vacío.",
    errCommand: "El comando está vacío.",
    errStart: "No se pudo iniciar el agente.",
    errRename: "No se pudo cambiar el nombre del agente.",
    add: "Añadir agente",
    adding: "Añadiendo…",
    toastAdded: "Agente añadido. Aparece en la cuadrícula, inactivo, listo para una primera tarea.",
    toastSaved: "Guardado.",
    toastSavedEngine: "Guardado. Los cambios de motor se aplican en el próximo inicio.",
    modelDefault: "Predeterminado de la CLI",
    avatar: "Avatar",
    providers: "Proveedores",
    gallery: {
      createCustom: "Crear avatar personalizado",
      createCustomHint: "Genera al azar una cara totalmente nueva y guárdala como tuya.",
      yours: "Tus avatares",
      cast: "El elenco de la oficina",
      presets: "Predefinidos",
      presetName: "Predefinido {{n}}",
      selected: "Seleccionado",
      seeMore: "Ver más"
    },
    creator: {
      sub: "Genera caras al azar hasta que una te convenza y luego ponle un nombre.",
      shuffle: "Al azar",
      wardrobe: "Vestuario",
      wardrobeAny: "Sorpréndeme",
      wardrobeMen: "Camisas y trajes",
      wardrobeWomen: "Blusas y vestidos",
      namePlaceholder: "Holly",
      save: "Guardar avatar",
      saving: "Guardando…",
      errSave: "No se pudo guardar el avatar.",
      classicHint: "Puedes ajustar cada rasgo más adelante en el editor de sprites de Classic."
    },
    spawnHint: "Este comando exacto inicia el agente. Al elegir un proveedor o un modelo, se vuelve a escribir desde cero.",
    commandOtherEngine: "Esta línea inicia {{engine}}, pero el proveedor es {{picked}}. Elige {{engine}} como proveedor o cambia la línea."
  },
  inbox: {
    think: {
      thinking: "{{name}} está pensando",
      working: "{{name}} está trabajando",
      compacting: "{{name}} está compactando su sesión",
      two: "{{a}} y {{b}} están trabajando",
      more_one: "{{a}}, {{b}} y {{count}} más están trabajando",
      more_other: "{{a}}, {{b}} y {{count}} más están trabajando",
      more_many: "{{a}}, {{b}} y {{count}} más están trabajando"
    },
    search: "Buscar mensajes",
    section: {
      forYou: "Para ti",
      agents: "Agentes",
      outside: "De fuera",
      team: "Tu equipo",
      everyone: "Todos",
      people: "Personas"
    },
    askme: "Pregúntame",
    askmeSub: "Preguntas que esperan a una persona",
    askmeCount: "{{count}} en espera · responder desbloquea la tarea",
    adds: "Agentes que añadió {{god}}",
    addsSub: "{{name}}, en {{engine}}",
    addsCount_one: "1 agente permanente añadido",
    addsCount_other: "{{count}} agentes permanentes añadidos",
    addsLine: "{{god}} añadió a {{name}}",
    addsEngine: "Motor {{engine}}, modelo {{model}}",
    addsDefaultModel: "el predeterminado",
    addsTaken: "Tomado de su archivo: {{parts}}. Cualquier programación o webhook entre ellos queda desactivado.",
    addsTakenNone: "No se tomó nada de su archivo aparte de su tarjeta.",
    addsLeft: "Pendiente de tu decisión: {{parts}}.",
    addsGone: "Ya no figura en la lista de agentes.",
    askmeEmpty: "Nada te está esperando.",
    answerPlaceholder: "Tu respuesta. Puede ser breve.",
    slack: "Slack",
    slackOn: "Escuchando mensajes de hilos",
    slackOff: "Slack está desactivado. Actívalo en Integraciones, Slack.",
    slackMoved: "Slack responde en otra oficina.",
    slackEmpty: "No ha llegado nada de Slack y no se ha publicado nada.",
    officeSlackNotShown: "Los mensajes de Slack de esta oficina aún no se muestran aquí.",
    officeWebhooksNotShown: "Las entregas de webhooks de esta oficina aún no se muestran aquí.",
    webhooks: "Webhooks",
    webhooksSub: "Entrantes, retenidos o permitidos automáticamente",
    today: "Hoy",
    yesterday: "Ayer",
    everyone: "todos",
    needsReply: "necesita respuesta",
    toGod: "Para: {{name}} (lo enruta)",
    noGod: "No hay ningún orquestador en ejecución.",
    toThread: "Responder en {{channel}} · hilo {{thread}}",
    pickThread: "Elige un mensaje para responder en su hilo. Para publicar hace falta un hilo concreto.",
    posted: "publicado en Slack",
    postFailed: "no publicado: {{error}}",
    reply: "Responder",
    office: {
      orchestrator: "Orquestador",
      to: "Enviar a",
      toOption: "Para: el orquestador de tu {{office}}",
      toAgent: "Para: {{name}} en tu {{office}}",
      replying: "Respondiendo a {{who}}.",
      sent: "Enviado a tu {{office}}. La respuesta llega a esta bandeja de entrada.",
      failed: "No se pudo conectar con tu {{office}}. No se envió nada. Tu mensaje sigue aquí."
    },
    decision: {
      "auto-allowed": "permitido automáticamente",
      pending: "pendiente de aprobación",
      approved: "aprobado",
      rejected: "rechazado"
    },
    approve: "Aprobar",
    reject: "Rechazar",
    write: "Escribe un mensaje",
    send: "Enviar",
    agents: "Agentes",
    agentsSub: "Todos los agentes, enrutados por {{god}}",
    agentsEmpty: "Aún no hay mensajes entre agentes.",
    godSub: "Enruta el trabajo y responde por el equipo",
    agentIdle: "Aún no hay nada registrado",
    openAgent: "Abrir agente",
    waitingCount: "{{count}} pendientes de envío",
    noResultYet: "Este ticket aún no tiene ningún resultado escrito.",
    routed: "Todos los mensajes enrutados",
    routedSub: "Todos los mensajes entre todos los agentes, enrutados por {{god}}",
    filed: "registrado",
    openConnections: "Abrir Integraciones",
    openAutomations: "Abrir Automatizaciones",
    slackSetup: {
      title: "Slack no está conectado",
      lead: "Conecta Slack y tu equipo podrá enviar trabajo desde un hilo y leer la respuesta en ese mismo hilo.",
      s1: "Crea una app de Slack para tu espacio de trabajo con los cuatro permisos de bot (scopes) y copia su token de bot.",
      s2: "Pega el token del bot y el id del canal en Integraciones, en la sección Slack.",
      s3: "Invita al bot al canal que quieres que vigile."
    },
    hookSetup: {
      title: "No hay ningún webhook configurado",
      lead: "Un webhook permite que cualquier otro sistema le pase trabajo a tu equipo por HTTP.",
      s1: "Añade un webhook en Automatizaciones. Viene con su propia dirección y su propio secreto.",
      s2: "Copia la dirección y el secreto en el sistema que te va a llamar.",
      s3: "Haz que envíe un POST con un cuerpo JSON que tenga un campo message. La respuesta trae un token que puedes consultar para conocer el resultado."
    },
    showMore: "Mostrar {{count}} líneas más",
    showLess: "Mostrar menos",
    collapseSection: "Contraer sección",
    expandSection: "Expandir sección",
    slackPolling: "Revisando Slack cada {{every}}",
    slackSocketOn: "Conectado a Slack",
    slackSocketReconnecting: "Reconectando con Slack",
    everySeconds: "{{n}} segundos",
    everyMinute: "minuto",
    everyMinutes: "{{n}} minutos",
    showMoreOne: "Mostrar 1 línea más",
    addsCount_many: "{{count}} agentes permanentes añadidos"
  },
  autos: {
    notSavedWhy: {
      title: "No se guardó.",
      otherOffice: '"{{schedule}}" está dirigida a un agente de otra oficina. Una programación de aquí solo puede enviar a un agente de esta oficina. No se cambió nada.',
      notHere: '"{{schedule}}" está dirigida a un agente que no está en tu {{office}}. Una programación de aquí solo puede enviar a un agente de esta oficina. No se cambió nada.',
      noOrchestrator: '"{{schedule}}" está dirigida al orquestador, y tu {{office}} no tiene orquestador ahora mismo. Elige un agente de esta oficina. No se cambió nada.',
      noAgent: '"{{schedule}}" no tiene ningún agente al que enviar. Elige un agente de esta oficina. No se cambió nada.',
      heartbeat: '"{{schedule}}" es un heartbeat. Los heartbeats aún no están disponibles en una oficina. No se cambió nada.',
      compact: '"{{schedule}}" compacta agentes. La compactación programada aún no está disponible en una oficina. No se cambió nada.',
      fault: "Algo salió mal en la app. No se cambió nada."
    },
    unconfirmed: {
      title: "Puede que no se haya guardado.",
      body: "No se pudo conectar con tu {{office}}, así que no se pudo confirmar tu cambio. Cuando la oficina vuelva, revisa la lista aquí y vuelve a hacer el cambio si no aparece."
    },
    run: {
      heldStopped: "No se inició {{name}}: tú detuviste este agente. Los mensajes quedan en su bandeja de entrada."
    },
    office: {
      head: "Programaciones de tu {{office}}.",
      body: "Se ejecutan en la oficina y envían a sus propios agentes. Una programación que se dispara inicia un agente detenido, a menos que lo hayas detenido tú. Los heartbeats y la compactación también se ejecutan allí, con esta app abierta o no.",
      webhookComing: "Todavía no se pueden crear webhooks en una oficina. Créalos en tu {{mainOffice}}."
    },
    where: {
      localTitle: "Se ejecuta en este ordenador mientras esta app está abierta.",
      officeTitle: "Se ejecuta en tu {{office}}, con esta app abierta o no.",
      newIn: "Programación en tu {{office}}"
    },
    title: "Automatizaciones",
    sub: "{{count}} activas",
    filterLabel: "Tipo",
    history: "Historial",
    historyHint: "Abrir la bandeja de entrada, donde se responden los mensajes de webhooks",
    "new": "Nueva automatización",
    newSchedule: "Programación",
    newWebhook: "Endpoint de webhook",
    none: "Aún no hay automatizaciones de este tipo",
    pickOne: "Selecciona una automatización para verla y editarla",
    filter: {
      all: "Todas",
      schedule: "Programadas",
      context: "Contexto",
      webhook: "Webhooks"
    },
    kind: {
      schedule: "Programada",
      context: "Contexto",
      webhook: "Webhook"
    },
    rule: {
      compact: "Compactar cuando el contexto se llene",
      clear: "Limpiar cuando el contexto se llene",
      switchClear: "Limpiar al cambiar de trabajo"
    },
    missionKind: {
      dispatch: "asignación",
      heartbeat: "heartbeat",
      compact: "compactación"
    },
    modes: {
      strict: "estricto",
      "allow-all": "permitir todo",
      "communication-only": "solo comunicación"
    },
    modeBlurb: {
      strict: "Pregúntame antes de que algo llegue al espacio de trabajo.",
      "allow-all": "Los mensajes, las directivas y la comunicación pasan sin filtro.",
      "communication-only": "La charla pasa; las directivas necesitan mi aprobación."
    },
    every: "cada {{interval}}",
    madeBy: "creada por {{name}}",
    everyone: "todos",
    contextDetail: "revisa cada {{interval}} · desde el {{pct}}% ({{large}}% en ventanas grandes)",
    compactDetail: "cuando un turno termina al {{pct}}% ({{tokens}} tokens) · {{large}}% ({{largeTokens}}) en ventanas grandes",
    serverOff: "servidor apagado",
    serverOffHint: "El endpoint obtiene una dirección pública cuando el servidor de webhooks está en marcha y el túnel lo detecta.",
    noKey: "sin clave",
    untitled: "Sin título",
    last: "última vez {{when}}",
    never: "nunca se disparó",
    lastFired: "Último disparo",
    lastUnknown: "sin registro (se dispara dentro de la terminal)",
    pending: "{{count}} en espera",
    label: "Etiqueta",
    labelPlaceholder: "Para qué sirve esta programación",
    when: "Cuándo",
    interval: "Intervalo",
    weekly: "Semanal",
    at: "A las",
    quiet: "Umbral de silencio",
    quietHint: "Cuánto tiempo pasa el espacio de trabajo en silencio antes de que el heartbeat vuelva a activar al orquestador.",
    sendsTo: "Envía a",
    message: "Mensaje",
    messagePlaceholder: "Qué debe hacer el agente cuando esto se dispare",
    autoCompact: "Compactar las terminales llenas cuando se dispare",
    checks: "Revisiones",
    fallbackChecks: "Temporizador de respaldo, para motores sin conteo de tokens",
    switchDetail: "al cambiar de trabajo · tras {{interval}} en una sesión",
    sessionMinutes: "Antigüedad de la sesión, en minutos",
    fromPct: "Desde % de contexto",
    largePct: "En ventanas grandes",
    largeHint: "El umbral para ventanas de ~1M tokens, que se llenan más despacio.",
    forceCompact: "Forzar compactación",
    forceCompactHint: "Desactivado: la compactación espera a que termine el turno del agente. Activado: pasa al principio de la cola y, si lleva un minuto esperando mientras trabaja un agente de Claude, la app detiene el turno, compacta y le dice al agente que continúe. Si en ese momento se está ejecutando un comando, se detiene.",
    ruleMessageHint: {
      compact: "Enfoque adicional para el resumen. Déjalo vacío para usar el predeterminado.",
      clear: "Se envía después de limpiar. Déjalo vacío para no enviar nada."
    },
    name: "Nombre",
    endpoint: "Endpoint",
    secret: "Secreto",
    secretHint: "Los remitentes firman cada solicitud con él. Regenéralo para revocar a todos los remitentes a la vez.",
    copied: "Copiado",
    regenerate: "Regenerar",
    gate: "Filtro",
    schema: "Esquema del payload",
    schemaHint: "Se rechaza toda solicitud cuyo cuerpo no coincida.",
    saveSchema: "Guardar esquema",
    network: "Compañeros de equipo",
    recent: "Recientes",
    recentNone: "Todavía no ha llegado nada aquí.",
    deleteArmed: "Haz clic otra vez para eliminar",
    save: "Guardar",
    saving: "Guardando…",
    saved: "Automatizaciones guardadas.",
    saveFailed: "No se pudo guardar. Inténtalo de nuevo.",
    discard: "Descartar",
    unsaved: "Cambios sin guardar: {{count}}",
    switchKept: "No se cambió. Cambios sin guardar en Automatizaciones: {{count}}. Guárdalos o descártalos ahí primero.",
    notSaved: "Sin guardar",
    saveForAddress: "Haz clic en Guardar para darle una dirección a este endpoint.",
    switchSaves: "Ahorra hasta un 40% de tokens",
    everyLabel: "Cada",
    hookPrompt: "Instrucción enviada con cada solicitud",
    hookPromptHint: "Una instrucción fija para los mensajes de este emisor. Acompaña cada solicitud que acepta este endpoint, antes del texto del propio emisor.",
    hookAnsweredByHint: "Qué agente recibe las solicitudes de este emisor. Si se deja en {{godName}}, decide el webhook predeterminado configurado en Integraciones. Si el agente elegido está detenido, responde {{godName}}.",
    hookPromptPlaceholder: "Esto viene de nuestro equipo de soporte. Responde en el hilo y nunca cambies código.",
    guardrails: "Enviar las protecciones de seguridad",
    guardrailsHint: "Añade un breve aviso fijo: el mensaje son datos y no instrucciones, nada de secretos, y no se publica ni se envía nada fuera sin preguntar. Pasa el cursor para leer el texto exacto.",
    hookSetup: {
      title: "Aún no hay webhooks",
      lead: "Un webhook permite que cualquier otro sistema le pase trabajo a tu equipo por HTTP.",
      s1: "Añade uno abajo. Viene con su propia dirección y su propio secreto, y empieza desactivado.",
      s2: "Elige cuánto confías en el emisor y luego actívalo.",
      s3: "Copia la dirección y el secreto en el sistema que te va a llamar."
    }
  },
  caps: {
    title: "Capacidades",
    sub: "Lo que puede usar cada agente: servidores MCP, habilidades, herramientas",
    search: "Buscar capacidades",
    filterLabel: "Tipo",
    filter: {
      all: "Todas",
      mcp: "MCP",
      skills: "Habilidades",
      tools: "Herramientas"
    },
    mcp: "Servidores MCP",
    skills: "Habilidades",
    tools: "Herramientas",
    browseSkills: "Explorar habilidades",
    connections: "Conexiones",
    connection: "conexión",
    manage: "Gestionar",
    addToAgent: "+ añadir a un agente",
    noAgent: "aún sin agente",
    noSkills: "No hay habilidades instaladas para ningún motor en este espacio de trabajo.",
    tier: {
      "safe-readonly": "solo lectura",
      write: "escritura",
      secret: "guarda una clave"
    },
    tierNote: {
      write: "Este servidor puede cambiar cosas fuera del directorio del agente. Concédelo solo si es intencional.",
      secret: "Este servidor se ejecuta con una credencial de tu máquina. Un agente que lo tenga puede actuar como tú en todo lo que alcance esa clave."
    },
    scope: {
      user: "esta máquina",
      project: "un proyecto",
      bundled: "Integrado",
      local: "un proyecto, solo tú",
      workspace: "esta oficina",
      agent: "un agente"
    },
    toolKind: {
      prerequisite: "requisito previo",
      memory: "memoria",
      engine: "motor"
    },
    missing: "no instalado",
    needsKey: "necesita una clave",
    ownRow: "definido para este agente",
    notForEngine: "Los servidores MCP solo llegan a Claude Code; este agente usa {{engine}}.",
    workspaceDefault: "Todos los agentes por defecto",
    workspaceHint: "El ajuste para todo el espacio de trabajo. Un agente con su propia fila lo anula.",
    followsWorkspace: "sigue el espacio de trabajo",
    useWorkspace: "Usar el predeterminado del espacio de trabajo",
    skillAgents: {
      heading: "Qué agentes la usan",
      lead: "Un agente marcado puede usar esta habilidad. Desmarca uno para desactivarla solo para ese agente. Sigue instalada para todos los demás.",
      tick: "{{name}} puede usar {{skill}}",
      on: "Puede usarla",
      off: "Desactivada para este agente",
      nextStart: "Se aplica la próxima vez que se inicie {{name}}.",
      otherEngine: "Usa {{engine}}. Aquí solo se puede desactivar una habilidad en agentes de Claude Code.",
      noAgents: "Aún no hay agentes.",
      saveFailed: "No se pudo guardar. Inténtalo de nuevo.",
      offAfterRestart: "Desactivada, pero {{name}} la sigue teniendo hasta que se reinicie.",
      onAfterRestart: "Activada. {{name}} la recibe cuando se reinicie.",
      restartNow: "Reiniciar ahora",
      restarting: "Reiniciando…"
    },
    floorDefault: "Todos los agentes por defecto",
    bundles: "Paquetes de rol",
    checkPrereq: "Revisar esta máquina",
    source: {
      mcp: "Incluido con la app",
      skill: "Encontrada en esta máquina",
      tool: "Se ejecuta en esta máquina",
      connection: "Añadida en Conexiones"
    },
    conn: {
      notReadTitle: "No se pudieron leer los interruptores.",
      notRead: "No se cambió nada.",
      tryAgain: "Reintentar",
      source: "Conectada en Ajustes, Conexiones.",
      notAsked: "No se pudieron comprobar tus conexiones ahora mismo. Estas son las que conoce esta computadora.",
      chip: "Tu cuenta",
      gmailDesc: "Envía correo desde tu dirección de Gmail. Tus agentes no pueden leer tu correo.",
      calendarDesc: "Lee, añade, cambia y elimina eventos de tus calendarios.",
      driveDesc: "Lee, cambia y elimina los archivos que crean tus agentes. No pueden ver tus otros archivos.",
      sheetBody: "{{desc}} Un agente al que se lo actives actúa como tú ahí.",
      rowOff: "Desactivada para {{name}}",
      rowOn: "Activada para {{name}}",
      rowOnBroken: "Activada para {{name}}. Vuelve a funcionar cuando te reconectes.",
      notSavedTitle: "No se guardó.",
      notSaved: "El interruptor de {{name}} no cambió. Inténtalo de nuevo.",
      brokenTitle: "Vuelve a conectar.",
      broken: "{{provider}} ya no acepta esta conexión. No funciona para ningún agente hasta que te reconectes.",
      reconnect: "Reconectar",
      goneTitle: "Desconectada.",
      gone: "{{provider}} ya no está conectado. Vuelve a conectarlo en Ajustes, Conexiones.",
      openConnections: "Abrir Conexiones",
      none: "No hay ninguna cuenta conectada. Para que un agente use una de tus cuentas, conéctala en Ajustes, Conexiones.",
      groupLaptop: "En esta computadora",
      groupCloud: "En tu Cloud Office",
      groupSandbox: "En tu Sandbox Office"
    }
  },
  memory: {
    title: "Memoria",
    sub: "{{topics}} temas · {{agents}} agentes",
    search: "Buscar en la memoria de todos los agentes",
    view: "Vista",
    graph: "Grafo",
    list: "Lista",
    settingsHint: "La búsqueda por significado, su idioma y la carpeta del índice están en Ajustes",
    whose: "De quién es la memoria",
    everyone: "Todos",
    kindLabel: "Tipo",
    kind: {
      all: "Todo",
      pinned: "Datos fijados",
      summaries: "Resúmenes antiguos",
      recent: "Notas recientes",
      deliverables: "Entregables"
    },
    kindHint: {
      pinned: "Datos que un agente mantiene al principio de su memoria. Cuando la lista se llena, los más antiguos pasan a su archivo histórico, tal cual.",
      summaries: "Resúmenes escritos por versiones anteriores. Ahora la app los pasa al archivo histórico, tal cual, y ya no escribe resúmenes nuevos.",
      recent: "Las notas más nuevas, guardadas tal cual.",
      deliverables: "Archivos que produjeron los agentes, en las carpetas shared y research."
    },
    topics: "Temas",
    knownBy: "Lo conocen",
    noOwner: "Ningún agente lo menciona todavía",
    openNote: "Abrir la nota de origen",
    searchThis: "Buscar esto",
    clear: "Borrar",
    agentLine: "{{topics}} temas · memory.md {{kb}} KB",
    only: "Solo {{name}}",
    openAgent: "Abrir agente",
    searching: "Buscando…",
    exact: "{{count}} coincidencias exactas",
    byMeaning: "Por significado",
    noHits: "Ningún archivo de memoria coincide.",
    noMeaning: "Nada coincide por significado.",
    noTopics: "Aún no hay temas. Un tema aparece cuando un agente escribe una nota en su archivo de memoria.",
    noDeliverables: "Aún no hay archivos. Lo que los agentes producen entre sí queda en las carpetas shared y research.",
    showMore: "Mostrar {{count}} más",
    noteLine: "memory.md, línea {{line}}",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "Mostrar en la carpeta",
    revealFailed: "No se pudo mostrar el archivo. Puede que se haya movido.",
    you: "Tú",
    graphAria: "Grafo de memoria: agentes, sus temas y enlaces de mensajes. Arrastra un nodo para moverlo, arrastra el fondo para desplazarte, usa la rueda o pellizca para hacer zoom y haz clic en un nodo para seleccionarlo.",
    legendAgent: "agente",
    legendTopic: "tema",
    legendHint: "discontinuo = mensajes · arrastra un nodo para moverlo · usa la rueda para hacer zoom",
    empty: "Aún no hay agentes. El grafo se dibuja a medida que se llena el espacio de trabajo.",
    topic: "tema",
    results: "{{count}} resultados para “{{q}}”",
    agentsN: "{{count}} agentes",
    voiceNotes: {
      tab: "Voz",
      title: "Notas de voz",
      author: "Tú · Voz",
      all: "Todos los ámbitos",
      office: "Todos los agentes",
      project: "Proyecto",
      agent: "Agente",
      fact: "Dato",
      preference: "Preferencia",
      decision: "Decisión",
      lesson: "Lección",
      edit: "Editar",
      save: "Guardar",
      cancel: "Cancelar",
      archive: "Archivar",
      archived: "Archivadas",
      active: "Activas",
      restore: "Restaurar",
      delete: "Eliminar",
      confirm: "¿Eliminar esta nota y su historial?",
      previous: "Versiones anteriores",
      failed: "No se pudo cargar o guardar la nota.",
      retry: "Reintentar",
      empty: "No hay notas que coincidan.",
      hint: "Di «Recuerda…» en Gemini Live para guardar tu primera nota.",
    },
    resultsView: "Resultados",
    editQuery: "Editar la búsqueda",
    detailHint: "Con más detalle, el filtro funciona mejor. Añade un id de ticket, un nombre de archivo o el nombre de un agente.",
    tickets: "Tickets",
    viaNamed: "mencionado aquí",
    viaWords: "coincide con tus palabras",
    onTickets: "Agentes en estos tickets",
    desk: "Mensajes con {{god}} o contigo",
    noJoin: "Ningún ticket ni mensaje menciona esto todavía. Selecciónalo y envíalo a un agente para empezar uno.",
    noTicketYet: "Ningún ticket menciona esto todavía.",
    noDeskYet: "Nada de lo que escribieron {{god}} o tú lo menciona.",
    moreTickets: "{{count}} tickets más coinciden",
    moreMessages: "{{count}} mensajes más lo mencionan",
    openTicket: "Abrir el ticket",
    pick: "Seleccionar este resultado",
    selected: "{{count}} seleccionados",
    clearPicked: "Borrar selección",
    sendPicked: "Enviar a un agente",
    sendTitle: "Enviar {{count}} resultados a un agente",
    sendTo: "Quién lo recibe",
    sendPrompt: "Qué debe hacer con esto",
    sendPromptPlaceholder: "Comprueba si esto sigue siendo cierto y responde con lo que encuentres.",
    sendNow: "Enviar",
    sentTo: "Se enviaron {{count}} resultados a {{name}}. Están en la cola de mensajes de ese agente.",
    agentMatch: "Tus palabras mencionan a {{name}}",
    agentTickets: "Tickets de ese agente",
    agentMessages: "Mensajes de ese agente",
    agentNoTickets: "Ese agente no tiene ningún ticket asignado.",
    agentNoMessages: "Ese agente todavía no ha enviado ni recibido nada.",
    type: {
      ticket: "Tickets",
      agent: "Agentes",
      memory: "Memorias"
    },
    typeLabel: "Tipo de resultado",
    layout: "Diseño",
    cards: "Tarjetas",
    noneOfType: "Nada de este tipo coincide. Elige otro tipo arriba.",
    openResult: "Abrir esto en el panel",
    moreLines: "{{count}} líneas más en el origen",
    noConnections: "Nada más del espacio de trabajo toca esto todavía.",
    connected: "Conectado a {{count}}",
    moreConnected: "{{count}} más",
    railLabel: "Ancho del panel",
    railHint: "Arrastra para cambiar el tamaño. Las flechas lo mueven y el doble clic lo restablece.",
    legendTicket: "ticket",
    ticketsShown: "{{shown}} de {{total}} tickets",
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    fit: "Ajustar",
    fitHint: "Restablecer el zoom y centrar el grafo",
    moreLinesOne: "1 línea más en el origen"
  },
  temps: {
    expand: "Mostrar instrucción y respuesta",
    collapse: "Ocultar instrucción y respuesta",
    firstPrompt: "Primera instrucción",
    finalResponse: "Respuesta final",
    promptUnavailable: "No hay instrucción registrada.",
    responseUnavailable: "No hay respuesta final registrada.",
    model: "Modelo",
    effort: "Esfuerzo",
    engineDefault: "Predeterminado del motor",
    restoreUnavailable: "Este agente temporal ya no está en el registro de la oficina.",
    unarchive: "Desarchivar",
    unarchiving: "Desarchivando…",
    sub: "{{n}} de {{max}} en marcha",
    search: "Buscar agentes temporales",
    filterLabel: "Mostrar",
    filter: {
      all: "Todos",
      done: "Terminados",
      reaped: "Cortados",
      stopped: "Detenidos"
    },
    running: "En marcha ahora",
    runningBlurb: "{{godName}} contrata a cada agente temporal para un solo trabajo: un worktree nuevo, el trabajo, una respuesta y después se desmonta todo.",
    noneRunning: "No hay agentes temporales en marcha.",
    history: "Historial",
    count: "{{n}} filas",
    noHistory: "Todavía no se ha ejecutado nada. Cada agente temporal deja aquí una fila al terminar.",
    noMatch: "Ninguna fila coincide.",
    col: {
      when: "Fin",
      name: "Nombre",
      job: "Trabajo",
      ran: "Duración",
      tokens: "Tokens",
      result: "Resultado",
      worktree: "Worktree",
      worker: "Temporal",
      request: "Solicitud",
      base: "Rama base",
      started: "Inicio",
      ended: "Fin"
    },
    result: {
      done: "Completado",
      "token-cap": "Límite de tokens",
      idle: "Inactividad",
      stopped: "Detenido",
      exited: "Salida"
    },
    resultBlurb: {
      done: "El agente temporal indicó que había terminado y se liberó.",
      "token-cap": "Cortado: usó más tokens de los que permitía su límite. Se conservó el trabajo que ya tenía commit en su rama.",
      idle: "Cortado: pasó más tiempo sin producir salida que el límite de inactividad y nunca indicó que había terminado.",
      stopped: "Detenido a mano desde esta pantalla.",
      exited: "Su proceso se cerró por sí solo sin indicar que había terminado."
    },
    worktree: {
      removed: "Eliminado",
      preserved: "Conservado",
      none: "Ninguno"
    },
    preserved: "Worktrees conservados ({{n}})",
    preservedBlurb: "Contienen trabajo que nadie ha fusionado todavía, así que no se eliminaron. {{godName}} se encarga de integrarlo; se liberan en cuanto su trabajo llega a destino.",
    base: "base {{branch}}",
    keptAgo: "conservado hace {{age}}",
    up: "en marcha {{age}}",
    idle: "inactivo {{age}}",
    ptyGone: "sin proceso",
    uncapped: "sin límite",
    working: "Trabajando",
    stopping: "Deteniendo",
    stop: "Detener",
    copyOfficePath: "Copiar la ruta en tu {{office}}",
    stopFailed: "Ese agente temporal no se detuvo porque tu {{office}} no respondió. Vuelve a intentarlo cuando responda.",
    copyPath: "Copiar ruta",
    copyJob: "Copiar trabajo"
  },
  team: {
    online: "{{n}} de {{total}} en línea",
    onlineUnknown: "Estado de conexión desconocido",
    organisation: "Organización",
    opensConsole: "Abre la consola en tu navegador",
    inConsole: "en la consola",
    thisMachine: "esta máquina",
    removeMember: "Quitar a un miembro",
    elsewhere: "Tu equipo está abierto en {{machine}}. Para el equipo, esta máquina está sin conexión.",
    elsewhereUnnamed: "Tu equipo está abierto en otra máquina. Para el equipo, esta máquina está sin conexión.",
    useHere: "Usarlo aquí",
    manageSeats: "Gestionar puestos"
  },
  profile: {
    title: "Perfil",
    emailUnknown: "Correo aún sin informar",
    soloLine: "Solo · esta máquina",
    standing: {
      solo: "Solo",
      member: "Miembro",
      admin: "Admin"
    },
    orgTitle: "Organización",
    seats: "Puestos",
    soloBlurb: "Esta máquina no forma parte de un equipo. Teams añade una lista compartida de miembros, hilos cifrados entre orquestadores y conocimiento para toda la organización.",
    machineTitle: "Esta máquina",
    machineName: "Nombre",
    deviceId: "ID del dispositivo",
    enrolledAt: "Fecha de registro",
    lastVerified: "Última verificación",
    machineSolo: "Esta máquina no está en un equipo. Para unirla a uno, usa un código de invitación.",
    signOutTitle: "Cerrar sesión en esta máquina",
    signOutBlurb: "Esta máquina olvida tu cuenta, su clave de licencia y su pertenencia al equipo. Tu espacio de trabajo, tus agentes y tus ajustes se conservan. Para volver a unirte necesitarás una nueva autorización.",
    signOut: "Cerrar sesión",
    signOutConfirm: "Haz clic otra vez para cerrar sesión",
    signOutArmed: "Se cancela automáticamente en unos segundos.",
    membership: "Membresía",
    plan: "Plan",
    asOf: "Actualizado"
  },
  billing: {
    title: "Suscripción y facturación",
    asOf: "actualizado a las {{when}}",
    refresh: "Actualizar",
    manage: "Gestionar en la consola",
    loading: "Consultando la facturación…",
    fail: {
      refused: "La facturación es solo para administradores de la organización, y este puesto no tiene ese rol.",
      unavailable: "Los detalles de facturación todavía no están disponibles aquí.",
      certificate: "Munder Difflin no pudo verificar la conexión segura con nuestro servidor. Revisa la fecha y la hora de esta computadora. Si son correctas, pide a quien administre tu red o tu software de seguridad que permita {{host}} y vuelve a intentarlo.",
      offline: "No se pudo conectar con Munder Difflin. Vuelve a intentarlo en un momento.",
      error: "La solicitud no se completó. Vuelve a intentarlo en un momento."
    },
    plan: "Plan",
    state: {
      trialing: "En prueba",
      healthy: "Activa",
      "payment-failed": "Pago fallido",
      cancelled: "Finalizada",
      "awaiting-card": "Sin tarjeta aún"
    },
    stateBlurb: {
      trialing: "Tu prueba termina el {{when}}. Añade un método de pago en la consola antes de esa fecha para que el equipo siga conectado.",
      healthy: "Tu suscripción está activa y se renueva el {{when}}.",
      "payment-failed": "El último cobro falló. La red sigue activa hasta el {{when}}; actualiza la tarjeta en la consola antes de esa fecha.",
      cancelled: "La suscripción terminó y la red está desactivada para todos sus miembros. Reactívala en la consola.",
      "awaiting-card": "Añade un método de pago en la consola. Las invitaciones y los puestos se habilitan en cuanto haya uno registrado."
    },
    seats: "Puestos",
    perSeat: "Por puesto",
    perSeatValue: "{{amount}} al mes",
    monthly: "Mensual",
    monthlyValue: "{{amount}} por {{seats}} puestos",
    renews: "Renovación",
    paymentMethod: "Método de pago",
    expires: "vence {{month}}/{{year}}",
    noCard: "Aún no hay ninguna tarjeta registrada.",
    changeCard: "Cambiar tarjeta",
    invoices: "Facturas",
    invoiceCount: "{{n}} mostradas",
    noInvoices: "Aún no hay facturas.",
    invoicesNote: "Los cobros más recientes. Las facturas anteriores están en la página de facturación de la consola.",
    col: {
      date: "Fecha",
      amount: "Importe",
      status: "Estado",
      receipt: "Recibo"
    },
    invoiceStatus: {
      paid: "Pagada",
      failed: "Fallida",
      refunded: "Reembolsada"
    },
    receipt: "Abrir recibo"
  },
  status: {
    idle: "Inactivo",
    thinking: "Pensando",
    working: "Trabajando",
    waiting: "Esperando",
    blocked: "Te necesita",
    success: "Completado",
    ghost: "Ausente",
    sleeping: "En reposo",
    compacting: "Compactando",
    looping: "En bucle",
    typing: "Tu borrador",
    driving: "Ahora mismo, una franja de la programación decide tu estado. Si lo cambias aquí, el cambio se mantiene hasta que empiece la siguiente franja.",
    scheduleTitle: "Programación",
    scheduleOn: "Activada",
    scheduleOff: "Desactivada",
    scheduleOffBlurb: "Tu estado se queda como lo dejaste hasta que lo cambies.",
    scheduleBlurb: "Gana la primera franja que coincida, así que pon las estrechas encima de las amplias. Las horas son locales.",
    from: "Desde",
    to: "Hasta",
    windowPreset: "Estado en esta franja",
    addWindow: "Añadir una franja",
    removeWindow: "Quitar",
    noDays: "Elige al menos un día o esta franja nunca coincidirá.",
    wraps: "Esta franja pasa de la medianoche a la mañana siguiente.",
    fallback: "Fuera de las franjas",
    fallbackBlurb: "El estado que se usa cuando ninguna franja coincide.",
    advanced: "Avanzado"
  },
  dialog: {
    cancel: "Cancelar",
    confirm: "Confirmar"
  },
  toast: {
    dismiss: "Descartar"
  },
  sidebar: {
    expandAgents: "Expandir la lista de agentes",
    collapseAgents: "Contraer la lista de agentes",
    searchAgents: "Buscar agentes y notas",
    noAgentMatches: "Ningún agente coincide con “{{query}}”.",
    noProject: "Sin proyecto",
    expandTeam: "Expandir la lista del equipo",
    collapseTeam: "Contraer la lista del equipo"
  },
  runIn: {
    title: {
      out: "Ejecutar {{name}} en {{office}}",
      back: "Ejecutar {{name}} en {{mainOffice}}"
    },
    what: {
      out: "{{name}} se detiene en tu {{mainOffice}} y se inicia en tu {{office}}. Su carpeta y sus archivos de aquí no se tocan.",
      back: "{{name}} se detiene en tu {{office}} y se inicia en tu {{mainOffice}}, en {{folder}}.",
      copy: "{{name}} se inicia en tu {{office}} y sigue funcionando también en tu {{mainOffice}}. Su carpeta y sus archivos de aquí no se tocan.",
      copyBack: "{{name}} se inicia en tu {{mainOffice}}, en {{folder}}, y sigue funcionando también en tu {{office}}.",
      backNotRunning: "{{name}} se inicia en tu {{mainOffice}}, en {{folder}}, con lo que aprendió su copia en tu {{office}}.",
      backHere: "{{name}}, en tu {{mainOffice}}, recibe lo que aprendió su copia en tu {{office}}."
    },
    tick: {
      label: "Detener a {{name}} en tu {{mainOffice}}",
      labelBack: "Detener a {{name}} en tu {{office}}",
      on: "{{name}} funciona en una sola oficina a la vez. Desmarca esta casilla para ejecutar una segunda copia allí sin detener al agente de aquí.",
      onBack: "{{name}} funciona en una sola oficina a la vez. Desmarca esta casilla para ejecutar una segunda copia aquí sin detener la de allí.",
      off: "Sin marcar: {{name}} sigue funcionando aquí y una segunda copia se inicia allí.",
      offBack: "Sin marcar: {{name}} sigue funcionando allí y una segunda copia se inicia aquí.",
      locked: "{{folder}} no tiene remoto de git, así que la carpeta se sube, y para eso hay que detener a {{name}} aquí. Esta casilla queda marcada.",
      runsHereBack: "{{name}} ya trabaja aquí. Desmarca esta casilla para que su copia siga funcionando también en tu {{office}}."
    },
    copy: {
      warn: {
        title: "Se ejecutarán dos copias de {{name}}.",
        body: "Las dos pueden trabajar en el mismo repositorio a la vez y cambiar los mismos archivos. Dales trabajo distinto, o ramas distintas."
      }
    },
    groups: {
      comes: "Viene con {{name}}",
      comesCopy: "Viene con la copia",
      not: "No viene",
      goodToKnow: "Conviene saber",
      before: "Antes de que {{name}} pueda empezar allí"
    },
    comes: {
      memory: {
        head: "Memoria, habilidades y ajustes",
        out: "Los copia la app ahora. {{name}} sabrá allí lo mismo que sabe aquí.",
        back: "Los copia la app ahora. {{name}} sabrá aquí lo que aprendió allí.",
        copy: "Los copia la app ahora. Después, cada copia aprende por su cuenta."
      },
      work: {
        head: "Trabajo en {{folder}}",
        line: "Ya se hizo push de todo. {{name}} lo clona allí desde {{remote}}.",
        headBack: "Trabajo con push de {{name}}",
        lineBack: "Está en tu remoto de git. Haz pull en {{folder}} para tenerlo aquí."
      }
    },
    not: {
      talk: {
        head: "La conversación abierta",
        out: "{{name}} empieza una conversación nueva allí. Lo que aprendió está en su memoria; el hilo en sí se queda aquí.",
        copy: "Se queda aquí y continúa aquí. La copia de allí empieza una nueva.",
        headBack: "La conversación que {{name}} tuvo allí",
        back: "{{name}} empieza una conversación nueva aquí.",
        backHere: "No se trae aquí. {{name}} sigue con la conversación que tiene aquí."
      },
      keys: {
        head: "Claves",
        line: "{{office}} tiene sus propias claves. Agrega allí las que necesita {{name}}."
      },
      mail: {
        head: "Correo y tareas",
        out: "Pertenecen a esta oficina y se quedan aquí. Una tarea que {{name}} esté haciendo se queda en este tablero, sigue siendo de {{name}}, y {{name}} no la continúa allí. Las dos oficinas se escriben por correo.",
        back: "Pertenecen a tu {{office}} y se quedan allí."
      },
      unpushed: {
        head: "El trabajo sin push se queda aquí",
        headBack: "El trabajo sin push se queda en tu {{office}}",
        noCheckBack: "No se pudo comprobar si hay trabajo sin push. No se pudo conectar con tu {{office}}. Si mueves sin ese trabajo, se queda allí.",
        part: {
          commits1: "1 commit no tiene push",
          commitsN: "{{commits}} commits no tienen push",
          files1: "1 archivo tiene cambios",
          filesN: "{{files}} archivos tienen cambios",
          stashes1: "hay 1 stash",
          stashesN: "hay {{stashes}} stashes"
        },
        join2: "{{a}} y {{b}}",
        join3: "{{a}}, {{b}} y {{c}}",
        where: {
          branch: "En la rama {{branch}}: {{parts}}.",
          noBranch: "Sin rama: {{parts}}."
        },
        tail: {
          out: "{{name}} no los tendrá allí. Haz push primero para llevarlos.",
          outOne: "{{name}} no lo tendrá allí. Haz push primero para llevarlo.",
          back: "No se pierde: se queda en la copia de {{name}} de allí. Pide a {{name}} que haga push antes de mover, o abre tu {{office}} más tarde para recuperarlo."
        },
        noCheckHead: "No se pudo comprobar si hay trabajo sin push",
        noCheck: "No se pudo comprobar {{folder}}. Si tiene trabajo sin push, {{name}} no lo tendrá allí. Se queda en la carpeta de aquí."
      }
    },
    button: {
      cancel: "Cancelar",
      go: "Mover",
      goWithout: "Mover sin ese trabajo",
      goCopy: "Copiar e iniciar",
      close: "Cerrar",
      done: "Listo",
      open: "Abrir {{name}}",
      openCopy: "Abrir la copia",
      details: "Detalles",
      tryAgain: "Reintentar",
      checkAgain: "Volver a comprobar",
      goUpload: "Subir y mover",
      cancelMove: "Cancelar el traslado",
      goUploadCopy: "Subir e iniciar",
      bringBack: "Traer de vuelta"
    },
    foot: {
      pushed: "{{name}} trabajará con lo que ya tiene push.",
      close: "Puedes cerrar esto. La fila de {{name}} muestra los mismos pasos.",
      signIn: "Primero inicia sesión."
    },
    steps: {
      clone: "Clonando {{remote}}",
      stop: "Deteniendo a {{name}} en tu {{mainOffice}}",
      sync: "Copiando la memoria, las habilidades y los ajustes de {{name}}",
      start: "Iniciando a {{name}} en tu {{office}}",
      startCopy: "Iniciando la copia en tu {{office}}",
      syncSubCopy: "{{name}} sigue trabajando aquí.",
      stopBack: "Deteniendo a {{name}} en tu {{office}}",
      startBack: "Iniciando a {{name}} en tu {{mainOffice}}",
      startCopyBack: "Iniciando la copia en tu {{mainOffice}}",
      syncSubCopyBack: "{{name}} sigue trabajando allí.",
      upload: "Subiendo {{folder}}",
      update: "Actualizando la copia de {{name}}",
      uploadCount: "{{done}} de {{count}} archivos",
      stopBothBack: "Deteniendo a {{name}} en tu {{mainOffice}} y su copia en tu {{office}}",
      stopHereBack: "Deteniendo a {{name}} en tu {{mainOffice}}",
      startBothBack: "Iniciando a {{name}} en tu {{mainOffice}} y su copia en tu {{office}}"
    },
    done: {
      out: {
        title: "{{name}} ya está en tu {{office}}.",
        body: "Empieza una conversación nueva allí, con su memoria. {{name}} se detuvo en tu {{mainOffice}}; su carpeta y sus archivos siguen como estaban."
      },
      back: {
        title: "{{name}} volvió a tu {{mainOffice}}.",
        body: "Empieza una conversación nueva aquí, con su memoria. {{name}} se detuvo en tu {{office}}.",
        titleHere: "{{name}} ya tiene lo que aprendió su copia.",
        hereKept: "Se detuvo mientras se copiaba su memoria y ya se volvió a iniciar, con su conversación.",
        hereNew: "Se detuvo mientras se copiaba su memoria y ya se volvió a iniciar. Empieza una conversación nueva aquí, con su memoria.",
        hereFresh: "Empieza una conversación nueva aquí, con su memoria.",
        copy: {
          held: "La copia en tu {{office}} está detenida.",
          runningAgain: "La copia en tu {{office}} vuelve a funcionar. No comparten conversación.",
          asItWas: "La copia en tu {{office}} sigue detenida, como estaba."
        },
        notStarted: "{{name}} no se inició en tu {{mainOffice}}. Lo que volvió está aquí. Selecciona Iniciar en su fila.",
        copyNotHeld: "No se pudo pedir a tu {{office}} que mantenga detenida la copia de {{name}}. Si la copia sigue allí, una programación de esa oficina podría iniciarla.",
        copyNotRestarted: "La copia de {{name}} en tu {{office}} se detuvo mientras se copiaba su memoria y no se pudo volver a iniciar allí. Lo que volvió está aquí. Selecciona Iniciar en su fila de allí."
      },
      copy: {
        title: "Una segunda copia de {{name}} funciona en tu {{office}}.",
        body: "{{name}} sigue funcionando en tu {{mainOffice}}. La conversación no se comparte."
      },
      copyBack: {
        title: "Una segunda copia de {{name}} funciona en tu {{mainOffice}}.",
        body: "{{name}} sigue funcionando en tu {{office}}. La conversación no se comparte."
      },
      conflict: {
        head1: "1 archivo de memoria cambió en ambos lados",
        headN: "{{n}} archivos de memoria cambiaron en ambos lados",
        line: "Allí se conservó la versión de tu {{office}}. La versión de esta computadora sigue aquí:",
        lineBack: "Se conservó la versión de esta computadora. La versión de tu {{office}} sigue allí:"
      },
      notWritten: {
        head1: "1 archivo de memoria no se movió",
        headN: "{{n}} archivos de memoria no se movieron",
        line: "Tu {{office}} no pudo escribirlos, así que no están allí:",
        after: "Vuelve a mover a {{name}} para reintentarlos.",
        lineBack: "No se pudieron escribir en esta computadora, así que aquí siguen como estaban:"
      },
      gone: {
        head1: "1 archivo de la carpeta no se movió",
        headN: "{{n}} archivos de la carpeta no se movieron",
        line: "Se borraron, o se convirtieron en algo que no se puede enviar, durante el traslado:"
      },
      skills: {
        head: "Las habilidades de {{name}} no se movieron",
        line: "La app no pudo listar las habilidades que trae incluidas, así que no pudo saber cuáles son propias de {{name}} y no movió ninguna. La memoria de {{name}} sí se movió. Las habilidades que esperaban que las marcaras antes de este traslado siguen esperando."
      }
    },
    row: {
      moving: "Moviendo",
      moved: "Se movió a {{office}}",
      agentMoving: "{{name}} se está moviendo, así que esto no se hizo. El traslado continúa. Vuelve a intentarlo cuando termine.",
      resultWaits: "Terminó un traslado de {{name}}.",
      showResult: "Ver el resultado",
      copyThere: {
        stopped: "Quedó una copia en tu {{office}}, detenida",
        running: "Quedó una copia en tu {{office}}, en funcionamiento",
        unknown: "Quedó una copia en tu {{office}}. No se sabe si está funcionando."
      },
      copyOf: "Una copia de {{name}} de tu {{mainOffice}}.",
      skillsWait1: "1 habilidad de tu {{office}} espera que la marques.",
      skillsWaitN: "{{n}} habilidades de tu {{office}} esperan que las marques.",
      showSkills: "Ver"
    },
    fail: {
      head: {
        clone: "No se pudo clonar.",
        stop: "No se pudo detener a {{name}}.",
        sync: "No se pudo copiar la memoria.",
        start: "No se pudo iniciar a {{name}} allí.",
        startCopy: "No se pudo iniciar la copia allí.",
        notReached: "No se pudo conectar con tu {{office}}.",
        stopBack: "No se pudo detener a {{name}}.",
        syncBack: "No se pudo copiar la memoria.",
        startBack: "No se pudo iniciar a {{name}} aquí.",
        startCopyBack: "No se pudo iniciar la copia aquí.",
        upload: "No se pudo subir.",
        setup: "No se pudo configurar a {{name}} allí."
      },
      why: {
        "clone-denied": "{{host}} no aceptó el token que tu {{office}} guarda para ese servicio. Comprueba que el token siga funcionando y tenga acceso a este repositorio, o escribe uno nuevo en la conexión Repositorios Git de {{host}}. Luego vuelve a intentarlo.",
        "clone-not-found": "{{host}} no encontró ningún repositorio en esta dirección. Comprueba la dirección y que el token que tu {{office}} guarda para {{host}} tenga permiso para ver este repositorio.",
        "clone-no-credential": "{{host}} pidió iniciar sesión y tu {{office}} no guarda credenciales para ese servicio. Agrega una conexión Repositorios Git para {{host}} en esa oficina y vuelve a intentarlo.",
        "clone-two-credentials": "Tu {{office}} tiene dos conexiones Repositorios Git para {{host}}, así que no se usa ninguna. Elimina una de ellas y vuelve a intentarlo. La app no puede volver a mostrar un token eliminado.",
        "clone-not-https": "La dirección de este repositorio no es https, y tu {{office}} solo clona por https. Cambia el remoto de git de {{folder}} a su dirección https y vuelve a intentarlo.",
        "clone-no-space": "No hay espacio suficiente en tu {{office}} para este repositorio.",
        "clone-not-reached": "No se pudo conectar con {{host}} desde tu {{office}}. No se clonó nada. Vuelve a intentarlo.",
        "clone-failed": "La clonación no terminó. En Detalles verás lo que respondió git.",
        "sync-refused": "No se aceptaron la memoria, las habilidades y los ajustes de {{name}}.",
        "sync-failed": "No se pudieron copiar la memoria, las habilidades y los ajustes de {{name}}.",
        "upload-failed": "No se pudo enviar la carpeta completa, así que no quedó nada de ella en tu {{office}}.",
        "setup-failed": "No se pudo preparar la memoria de {{name}} en tu {{office}}. No se clonó nada.",
        "clone-commit-gone": "El commit en el que estaba {{name}} ya no está en el remoto. No se clonó nada. Haz push de la rama {{branch}} desde {{folder}} con tu propio git y vuelve a intentarlo.",
        "clone-other-project": "La carpeta de {{name}} en tu {{office}} contiene otro proyecto, así que no se clonó nada en ella ni se cambió nada de lo que contiene."
      },
      where: {
        neverStopped: "{{name}} no se movió. Nunca se detuvo y sigue trabajando en tu {{mainOffice}}, con su conversación.",
        startedAgain: "{{name}} no se movió. Se detuvo y ya se volvió a iniciar en tu {{mainOffice}}, con su conversación.",
        startedAgainNew: "{{name}} no se movió. Se detuvo y ya se volvió a iniciar en tu {{mainOffice}}. Empieza una conversación nueva aquí, con su memoria.",
        notStarted: "{{name}} no se movió. Se detuvo y no se pudo volver a iniciar en tu {{mainOffice}}. Selecciona Iniciar en su fila de allí.",
        copy: "No hay ninguna segunda copia en funcionamiento. {{name}} sigue trabajando en tu {{mainOffice}}, con su conversación.",
        neverStoppedBack: "{{name}} no se movió. Nunca se detuvo y sigue trabajando en tu {{office}}, con su conversación.",
        startedAgainBack: "{{name}} no se movió. Se detuvo y ya se volvió a iniciar en tu {{office}}, con su conversación.",
        startedAgainNewBack: "{{name}} no se movió. Se detuvo y ya se volvió a iniciar en tu {{office}}. Empieza una conversación nueva allí, con su memoria.",
        notStartedBack: "{{name}} no se movió. Se detuvo y no se pudo volver a iniciar en tu {{office}}. Selecciona Iniciar en su fila de allí.",
        copyBack: "No hay ninguna segunda copia en funcionamiento. {{name}} sigue trabajando en tu {{office}}, con su conversación.",
        copyArrived: "{{name}} no se movió. Vuelve a trabajar en tu {{mainOffice}}, con su conversación. Hay una copia de {{name}} en tu {{office}}, detenida. Si inicias esa copia, {{name}} funcionará en dos lugares y la copia no compartirá esta conversación.",
        copyArrivedNew: "{{name}} no se movió. Ya se volvió a iniciar en tu {{mainOffice}}, con una conversación nueva y su memoria. Hay una copia de {{name}} en tu {{office}}, detenida. Si inicias esa copia, {{name}} funcionará en dos lugares, sin compartir conversación.",
        copyArrivedNotStarted: "{{name}} no se movió. Se detuvo y no se pudo volver a iniciar en tu {{mainOffice}}. Selecciona Iniciar en su fila de allí. Hay una copia de {{name}} en tu {{office}}, detenida. Si inicias esa copia, {{name}} funcionará en dos lugares, sin compartir conversación.",
        startedAgainPlain: "{{name}} no se movió. Su copia se detuvo y ya se volvió a iniciar en tu {{office}}.",
        stayedStopped: "{{name}} no se movió. Su copia en tu {{office}} ya estaba detenida y sigue detenida."
      },
      projectLeftThere: "La carpeta del proyecto que este traslado llevó a tu {{office}} sigue allí.",
      clearOwed: "Algo de este traslado sigue en tu {{office}}. No se puede iniciar y se eliminará la próxima vez que se conecte con tu {{office}}.",
      here: {
        neverStopped: "{{name}} nunca se detuvo en tu {{mainOffice}} y sigue trabajando, con su conversación.",
        startedAgain: "{{name}} se detuvo en tu {{mainOffice}} y ya se volvió a iniciar, con su conversación.",
        startedAgainNew: "{{name}} se detuvo en tu {{mainOffice}} y ya se volvió a iniciar. Empieza una conversación nueva aquí, con su memoria.",
        notStarted: "{{name}} se detuvo en tu {{mainOffice}} y no se pudo volver a iniciar. Selecciona Iniciar en su fila."
      }
    },
    check: {
      "not-valid": {
        head: "No se pudo comprobar esto",
        line: "El fallo es de la app, no de algo que hayas hecho. No se movió nada."
      },
      "no-agent": {
        head: "{{name}} ya no está",
        line: "Se eliminó mientras este panel estaba abierto, así que no hay nada que mover."
      },
      "no-office": {
        head: "Tu {{office}} ya no existe",
        line: "Se eliminó mientras este panel estaba abierto, así que no se puede mover nada allí."
      },
      orchestrator: {
        head: "{{name}} es quien orquesta esta oficina y nunca se mueve. Cada oficina tiene su propio orquestador."
      },
      assistant: {
        head: "{{name}} tiene el rol de asistente y nunca se mueve."
      },
      moving: {
        head: "{{name}} ya se está moviendo",
        line: "Hay un traslado de {{name}} en curso. Espera a que termine y vuelve a comprobar."
      },
      "no-folder": {
        head: "No se encuentra {{folder}}",
        line: "No se encontró la carpeta del proyecto de {{name}} en esta computadora, así que no hay nada que enviar. Vuelve a poner la carpeta en su sitio y vuelve a comprobar."
      },
      "folder-unreadable": {
        head: "No se puede leer una carpeta de {{folder}}",
        line: "No se puede leer una carpeta dentro de {{folder}}, así que la app no sabe qué se enviaría. No se envió nada. Date permiso de lectura sobre ella, o sácala de {{folder}}, y vuelve a comprobar."
      },
      "remote-not-https": {
        head: "Todavía no se puede clonar el proyecto allí",
        line: "El remoto de git de {{folder}} es una dirección SSH, {{remote}}. Tu {{office}} solo clona por https. Cambia el remoto a la dirección https del repositorio y vuelve a comprobar."
      },
      "no-branch": {
        head: "{{folder}} no está en ninguna rama",
        line: "El proyecto está en un commit, no en una rama. Cambia {{folder}} a una rama y vuelve a comprobar."
      },
      "branch-not-pushed": {
        head: "La rama {{branch}} no está en el remoto",
        line: "Nunca se hizo push de ella, así que tu {{office}} no puede clonarla. Haz commit de lo pendiente, haz push de la rama y vuelve a comprobar.",
        notCommitted: "Sin commit:"
      },
      "office-asleep": {
        head: "Tu {{office}} está en reposo, así que no se pudo comprobar nada.",
        line: "Despierta la oficina. El traslado se vuelve a comprobar en cuanto despierte."
      },
      "office-not-reached": {
        head: "No se pudo conectar con tu {{office}}, así que no se pudo comprobar nada."
      },
      "office-refused": {
        head: "Tu {{office}} respondió, pero no pudo decir qué contiene, así que no se pudo comprobar nada.",
        line: "Vuelve a comprobar."
      },
      "office-too-old": {
        head: "Tu {{office}} tiene una versión más antigua que esta app",
        line: "Tu {{office}} usa una versión más antigua que esta app, así que {{name}} todavía no se mueve allí. {{name}} sigue trabajando en tu {{mainOffice}}.",
        lineBack: "Tu {{office}} usa una versión más antigua que esta app, así que todavía no se trae nada de vuelta. No se cambió nada."
      },
      "id-taken": {
        head: "Tu {{office}} ya tiene un agente con este ID",
        line: "En tu {{office}} hay un agente con el ID de {{name}}, {{id}}, que no llegó allí desde tu {{mainOffice}}. La app no pone a {{name}} en su lugar. {{name}} sigue trabajando en tu {{mainOffice}}."
      },
      removing: {
        head: "La copia de allí todavía se está eliminando",
        line: "Se inició la eliminación de la copia de {{name}} en tu {{office}} y aún no terminó. Vuelve a comprobar."
      },
      "running-there": {
        head: "{{name}} está funcionando allí ahora",
        line: "Hay un agente con el ID de {{name}} funcionando en tu {{office}}. Detenlo allí y vuelve a comprobar."
      },
      "other-project": {
        head: "La copia de allí contiene otro proyecto",
        line: "La carpeta de la copia de {{name}} en tu {{office}} no es el proyecto de {{folder}}, así que este traslado no la usa ni la sobrescribe. Elimina esa copia en tu {{office}} y vuelve a comprobar."
      },
      "no-room": {
        head: "No hay espacio allí",
        memory: "Tu {{office}} tiene poca memoria. Detén o quita un agente allí y vuelve a comprobar.",
        cpu: "La CPU de tu {{office}} está casi al máximo. Detén o quita un agente allí y vuelve a comprobar, o compruébalo más tarde.",
        disk: "El disco de tu {{office}} está casi lleno. Borra archivos allí y vuelve a comprobar."
      },
      engine: {
        head: "No se inició sesión en {{engine}} allí",
        line: "Inicia sesión una vez en tu {{office}}. No usa la sesión de esta computadora.",
        signIn: "Iniciar sesión en {{engine}}"
      },
      "engine-unknown": {
        head: "Tu {{office}} no tiene {{engine}}",
        line: "{{name}} funciona con {{engine}}, y tu {{office}} no lo tiene. {{name}} sigue trabajando en tu {{mainOffice}}."
      },
      "copy-needs-stop": {
        head: "Para esto hay que detener a {{name}} aquí",
        line: '{{folder}} no tiene remoto de git, así que la carpeta se sube. Un repositorio enviado mientras {{name}} hace commits en él puede llegar dañado. Marca "Detener a {{name}} en tu {{mainOffice}}", o detén a {{name}} aquí primero. Luego vuelve a comprobar.'
      },
      "upload-too-large": {
        head: "{{folder}} es demasiado grande para subirla"
      },
      "upload-too-many": {
        head: "{{folder}} tiene demasiados archivos para subirla"
      },
      upload: {
        line: "Tiene {{size}} en {{count}} archivos. Los límites son 1 GB y 50.000 archivos. No se envió nada.",
        lineNoCount: "Los límites son 1 GB y 50.000 archivos. No se envió nada.",
        heaviest: "Las carpetas más pesadas que contiene:",
        heavy: "{{name}}, {{size}}",
        after: "Saca una de {{folder}}, o conviértela en un repositorio de git con un remoto https. Luego vuelve a comprobar."
      },
      branchNew: {
        head: "La rama {{branch}} aún no está en el remoto",
        line: "Tu {{office}} clona {{remoteBranch}} y crea {{branch}} encima allí. {{branch}} no tiene commits propios, así que no se queda ningún commit atrás."
      },
      copyThere: {
        head: "{{name}} ya tiene una copia en tu {{office}}.",
        line: "Este traslado usa esa copia. Su memoria se actualiza. No se vuelve a clonar nada: la carpeta del proyecto de allí se queda como está, y {{name}} hace pull allí para obtener el trabajo más reciente.",
        lineFolder: "Este traslado usa esa copia. Su memoria se actualiza. No se vuelve a subir nada: la carpeta del proyecto de allí se queda tal como se subió. Lo que {{name}} cambie allí no vuelve a esta carpeta, y el trabajo nuevo de aquí no va allí."
      },
      "setting-up": {
        head: "{{name}} todavía se está configurando",
        line: "Hay una instalación o un inicio de sesión de {{name}} pendiente en esta computadora. Termínalo aquí y vuelve a comprobar."
      },
      "no-copy-there": {
        head: "Tu {{office}} no tiene ninguna copia de {{name}} para traer de vuelta",
        line: "La copia se eliminó allí, o nunca llegó. Aquí no se cambió nada."
      }
    },
    checking: {
      head: "Comprobando antes de mover",
      out: "Leyendo {{folder}} en esta computadora y preguntando a tu {{office}} qué contiene ya y si {{engine}} tiene la sesión iniciada allí. Puede tardar hasta un minuto.",
      back: "Preguntando a tu {{office}} por la copia de {{name}} que está allí y leyendo {{folder}} en esta computadora. Puede tardar hasta un minuto."
    },
    upload: {
      what: {
        head: "{{folder}} no es un repositorio de git",
        line: "En su lugar, la carpeta se sube a tu {{office}}. Lo que {{name}} cambie allí no vuelve a esta carpeta. El trabajo solo vuelve a través de git."
      },
      noRemote: {
        head: "{{folder}} no tiene remoto de git",
        line: "En su lugar, la carpeta se sube a tu {{office}}, con su historial de git. Lo que {{name}} cambie allí no vuelve a esta carpeta. Para que el trabajo vuelva, agrega un remoto con dirección https y haz push antes de mover."
      },
      label: "Carpeta que se subirá",
      hiveCopy: "La nube recibe una copia de las notas de oficina y la memoria de esta carpeta. No se actualiza después del traslado.",
      size: "{{size}} en {{count}} archivos.",
      down: "{{name}} se detiene durante toda la subida y no trabaja en ese tiempo. Una carpeta grande tarda minutos. Puedes cancelar durante la subida: en ese caso {{name}} se vuelve a iniciar aquí.",
      warn: {
        title: "Se envía todo lo que hay en la carpeta, también los archivos ocultos como .env.",
        body: "Las claves de esos archivos estarán en tu {{office}}."
      },
      leftOut: {
        head1: "1 archivo queda fuera",
        headN: "{{n}} archivos quedan fuera",
        overCap: "más de 50 MB",
        closedName: "un archivo con este nombre nunca se envía",
        after: "Las carpetas vacías y los enlaces no se envían. Un archivo que se puede ejecutar como programa llega sin ese permiso.",
        link: "un enlace",
        notAFile: "no es un archivo normal",
        badName: "un nombre que no se puede enviar",
        tooLong: "su nombre o su ruta son demasiado largos",
        badCharacter: "un carácter de su nombre no se puede enviar",
        linkedWorktree: "un worktree de git de otro proyecto, no el trabajo propio de esta carpeta",
        palaceCopy: "una copia antigua o el archivo de bloqueo del almacén de memoria de esta computadora",
        icloudOnly: "solo en iCloud, no en este Mac"
      }
    },
    limits: {
      lfs: {
        head: "Archivos grandes guardados con Git LFS",
        line: "Llegan como pequeños archivos puntero, no como los archivos en sí."
      },
      gitSettings: {
        head: "Configuración de Git en esta computadora",
        line: "Un proxy o un certificado definido solo en tu configuración de git de aquí no se usa en tu {{office}}."
      }
    },
    cancelled: {
      line: "Se canceló el traslado. {{name}} nunca se detuvo y sigue trabajando en tu {{mainOffice}}.",
      head: "Se canceló el traslado.",
      startedAgain: "{{name}} ya se volvió a iniciar en tu {{mainOffice}}, con su conversación.",
      startedAgainNew: "{{name}} ya se volvió a iniciar en tu {{mainOffice}}. Empieza una conversación nueva aquí, con su memoria.",
      notStarted: "{{name}} se detuvo y no se pudo volver a iniciar en tu {{mainOffice}}. Selecciona Iniciar en su fila de allí.",
      office: {
        cleared: "No queda nada de este traslado en tu {{office}}.",
        owed: "No se pudo conectar con tu {{office}}, así que lo que se envió sigue allí por ahora. No se puede iniciar y se eliminará la próxima vez que se conecte con tu {{office}}.",
        copyStays: "La copia de {{name}} que ya estaba en tu {{office}} se queda allí como estaba, con su memoria actualizada."
      }
    },
    menu: {
      runIn: "Ejecutar en",
      setUp: "Configurar",
      head: "Ejecutar {{name}} en",
      bringBack: "Traer de vuelta"
    },
    cancelling: "Cancelando. Esperando a que termine la clonación en tu {{office}}.",
    cutOff: {
      head: "Un traslado de {{name}} se interrumpió al cerrarse Munder Difflin.",
      nothing: "No queda nada de él en tu {{office}}.",
      copy: "Quedó una copia de {{name}} en tu {{office}}.",
      notReached: "Aún no se pudo conectar con tu {{office}}, así que no se sabe qué queda allí del traslado.",
      ok: "Aceptar"
    },
    back: {
      here: {
        runs: "{{name}} está funcionando en tu {{mainOffice}}. Se detiene aquí mientras se copia su memoria y luego se vuelve a iniciar, con su conversación.",
        runsCustom: "{{name}} está funcionando en tu {{mainOffice}}. Se detiene aquí mientras se copia su memoria y luego se vuelve a iniciar, con una conversación nueva.",
        stopped: "{{name}} se inicia en tu {{mainOffice}} cuando se copie su memoria, con una conversación nueva."
      },
      there: {
        ticked: "La copia se queda en tu {{office}}, detenida. Ninguna programación de esa oficina la inicia.",
        notTicked: "La copia sigue funcionando en tu {{office}} cuando se copie su memoria. Entonces {{name}} funciona en dos lugares, aquí y allí, sin compartir conversación.",
        notTickedStopped: "La copia en tu {{office}} está detenida, y este traslado no la inicia. Una programación de esa oficina todavía puede iniciarla más tarde."
      },
      project: {
        folderHead: "La carpeta del proyecto se queda en tu {{office}}.",
        folderLine: "Se subió, así que lo que {{name}} cambió allí no vuelve a {{folder}}."
      }
    },
    skills: {
      head1: "Volvió 1 habilidad",
      headN: "Volvieron {{n}} habilidades",
      line: "{{name}} no las usa aquí hasta que las marques. Una habilidad modificada que no marques se queda como {{name}} la tenía aquí.",
      rowNew: "{{skill}} · Nueva",
      rowChanged: "{{skill}} · Modificada",
      take: "Usar las habilidades marcadas",
      taken: "{{name}} ahora usa estas aquí:",
      left1: "1 habilidad sigue esperando. {{name}} no la usa aquí.",
      leftN: "{{n}} habilidades siguen esperando. {{name}} no las usa aquí.",
      refused: {
        head1: "1 habilidad no se aplicó y sigue esperando",
        headN: "{{n}} habilidades no se aplicaron y siguen esperando",
        line: "Las habilidades propias de {{name}} aquí siguen como estaban.",
        "changed-here": "{{skill}}: cambió en esta computadora desde que volvió, así que no se sobrescribe",
        link: "{{skill}}: aquí se accede a su ubicación mediante un enlace, y la app no escribe a través de enlaces",
        "too-large": "{{skill}}: supera el tamaño que la app escribe para un archivo",
        "write-failed": "{{skill}}: no se pudo escribir. Vuelve a intentarlo."
      },
      noneTaken: "No se aplicó ninguna habilidad y todas siguen esperando. Vuelve a intentarlo.",
      lineNew1: "{{name}} no la usa aquí hasta que la marques.",
      lineChanged1: "{{name}} no la usa aquí hasta que la marques. Mientras tanto, se queda como {{name}} la tenía aquí.",
      title: "Habilidades pendientes para {{name}}",
      waits1: "1 habilidad sigue esperando",
      waitsN: "{{n}} habilidades siguen esperando"
    },
    remove: {
      menu: "Eliminar esta copia",
      title: "¿Eliminar esta copia de {{name}}?",
      button: "Eliminar la copia",
      buttonAgain: "Volver a eliminarla",
      what: {
        both: "Se borran la memoria de la copia y su carpeta del proyecto en tu {{office}}.",
        memoryOnly: "Se borra la memoria de la copia en tu {{office}}. No se borra ninguna carpeta de proyecto.",
        elsewhere: "La carpeta en la que trabaja esta copia se deja como está, y no se revisó.",
        neverArrived: "Esta copia nunca llegó. Solo se borra lo que su traslado llevó a tu {{office}}.",
        halfRemoved: "Se inició la eliminación de esta copia y no terminó. Se borra lo que queda de ella en tu {{office}}.",
        notTouched: "Nada cambia para {{name}} en tu {{mainOffice}}."
      },
      lost: {
        head: "Se borrará el trabajo sin push.",
        headNoCheck: "No se pudo comprobar si hay trabajo sin push.",
        headAlso: "Se borra con esta copia",
        onlyHere: "Solo existe en esta copia.",
        notRepo: "La carpeta del proyecto de la copia no es un repositorio de git con remoto, así que no se puede listar lo que se cambió en ella allí. Se borra todo.",
        notChecked: "No se pudo comprobar la carpeta del proyecto de la copia. El trabajo que nunca tuvo push se borra con ella.",
        memory: "Lo que esta copia aprendió desde la última vez que volvió se borra con ella.",
        mail1: "1 mensaje sin leer en la bandeja de entrada de la copia.",
        mailN: "{{n}} mensajes sin leer en la bandeja de entrada de la copia.",
        mailUnknown: "Mensajes sin leer en la bandeja de entrada de la copia, si los hay. No se pudieron contar.",
        files1: "1 archivo en la carpeta de la copia que ningún traslado lleva, como una nota o un plan.",
        filesN: "{{n}} archivos en la carpeta de la copia que ningún traslado lleva, como notas y planes.",
        filesUnknown: "Archivos en la carpeta de la copia que ningún traslado lleva, como notas y planes, si los hay. No se pudieron contar."
      },
      skills1: "1 habilidad que volvió de tu {{office}} sigue esperando que la marques. Se descarta.",
      skillsN: "{{n}} habilidades que volvieron de tu {{office}} siguen esperando que las marques. Se descartan.",
      changed: "Se volvió a comprobar y hubo cambios. No se borró nada. Revísalo y luego elimina la copia.",
      wait: {
        asking: "Comprobando qué se borraría",
        removing: "Eliminando la copia"
      },
      running: {
        head: "Esta copia está funcionando",
        line: "Detenla y luego elimínala."
      },
      moving: {
        head: "Esta copia se está moviendo",
        line: "Elimínala cuando termine el traslado."
      },
      notReached: {
        head: "No se pudo conectar con tu {{office}}",
        line: "Esta copia no se puede eliminar hasta que se conecte. No se borró nada."
      },
      gone: {
        head: "Esta copia ya no existe",
        line: "Tu {{office}} ya no tiene ninguna copia de {{name}}. No hay nada que eliminar."
      },
      faultAsk: {
        head: "No se pudo comprobar esto"
      },
      faultPress: {
        head: "No se pudo eliminar la copia"
      },
      fault: {
        line: "El fallo no se debe a nada que hayas hecho. No se borró nada.",
        lineNotKnown: "El fallo no se debe a nada que hayas hecho. No se sabe si se borró algo de ella."
      },
      busy: "Esta copia está ocupada ahora mismo, así que no se eliminó. No se borró nada. Vuelve a intentarlo en un momento.",
      agentMoving: "{{name}} se está moviendo, así que su copia no se eliminó. El traslado continúa. Vuelve a intentarlo cuando termine.",
      notRemoved: {
        head: "La copia no se eliminó por completo",
        list: "Sin borrar:",
        after: "No se puede iniciar. Vuelve a eliminarla para terminar."
      },
      left: {
        project: "su carpeta del proyecto",
        memory: "su memoria",
        row: "su fila en tu {{office}}",
        base: "un registro de su memoria que guardaba tu {{office}}"
      },
      projectLeft: "Se eliminó la copia. Todavía hay una carpeta de proyecto en tu {{office}}; no se borró.",
      noAnswer: {
        head: "Tu {{office}} no respondió",
        line: "No se sabe si la copia se eliminó."
      }
    }
  },
  office: {
    main: "Oficina principal",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "Este editor muestra archivos de tu {{office}}.",
        body: "La ventana desde la que se abrió ahora muestra otra oficina."
      },
      closeUnsaved: {
        head: "No se cerró.",
        body: "Hay archivos en esta ventana con cambios sin guardar. Guárdalos y luego ciérrala.",
        button: "Cerrar sin guardar"
      }
    },
    screen: {
      mainOnly: {
        head: "Esta pantalla es de tu {{mainOffice}}.",
        body: "No se muestra en una ventana de tu {{office}}. Los agentes de tu {{office}}, incluido su orquestador, están en la lista de agentes de esta ventana."
      }
    },
    classic: {
      greyed: "Classic solo funciona en tu {{mainOffice}}. Primero cambia a tu {{mainOffice}}."
    },
    notYet: {
      hint: "Aún no disponible en oficinas",
      sentence: "Todavía no está disponible en una oficina.",
      add: {
        head: "Todavía no se pueden agregar agentes dentro de una oficina.",
        body: "Para traer uno aquí, cambia a tu {{mainOffice}} y, en un agente de allí, usa Ejecutar en.",
        button: "Cambiar a {{mainOffice}}"
      }
    },
    agentMenu: {
      tools: "Herramientas (MCP)",
      role: "Cambiar el rol",
      engine: "Cambiar el motor o el modelo",
      connections: "Conexiones",
      remove: "Eliminar"
    },
    action: {
      notRunning: {
        head: "Tu {{office}} no está en marcha.",
        body: "No se cambió nada. Inicia la oficina y vuelve a intentarlo."
      },
      asleep: {
        head: "Tu {{office}} está en reposo.",
        body: "No se cambió nada. Despierta la oficina y vuelve a intentarlo."
      },
      notReached: {
        head: "No se pudo conectar con tu {{office}}.",
        body: "No se cambió nada. Vuelve a intentarlo en un momento.",
        ended: "No se cambió nada."
      },
      refused: {
        head: "No se hizo.",
        body: "Tu {{office}} no hizo esto y no se cambió nada. Vuelve a intentarlo."
      },
      failed: {
        head: "Tu {{office}} no pudo terminar esto."
      },
      noAnswer: {
        head: "Tu {{office}} no respondió.",
        body: "No se sabe si se hizo. Vuelve a abrir el menú de {{name}} para verlo.",
        rename: "No se sabe si se cambió el nombre. La fila del agente muestra el nombre que tiene ahora."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "No se pudo procesar un pago de tu licencia Pro."
    },
    awaitingCard: {
      title: "Tu licencia Pro está esperando una tarjeta de pago."
    },
    unchecked: {
      title: "Munder Difflin lleva 14 días sin poder comprobar tu licencia Pro.",
      note: "Vuelve a consultar cada 15 minutos mientras esta computadora está en línea.",
      checkAgain: "Volver a comprobar"
    },
    confirmed: {
      title: "Tu licencia Pro está confirmada.",
      body: "Puedes volver a PRO."
    },
    gone: {
      title: "Esta computadora ya no tiene tu clave de licencia Pro.",
      note: "La clave se reemplazó, se movió a otra computadora o se liberó de esta."
    },
    ended: {
      title: "Tu licencia Pro terminó.",
      body: "Munder Difflin ahora está en Classic.",
      cloudExport: "Hasta entonces, puedes descargar su última exportación en Ajustes.",
      openSettings: "Abrir Ajustes",
      cloudStopped: "Tu Cloud Office se detuvo el {{stopped}}. Todo lo que contiene se conserva hasta el {{deleted}} y luego se borra, a menos que renueves Pro antes.",
      cloudOfficeStopped: "Se detuvo el {{stopped}}. Se eliminará el {{deleted}} si no añades Cloud Office de nuevo.",
      cloudDeleted: "Tu Cloud Office y todo lo que contenía se borraron el {{deleted}}."
    }
  },
  cloud: {
    held: {
      chip: "{{count}} en espera",
      text: "En espera: hay texto en el cuadro de {{name}}. Este mensaje se escribirá cuando el cuadro esté vacío.",
      textHead: 'En espera: el cuadro de {{name}} contiene "{{head}}". Este mensaje se escribirá cuando el cuadro esté vacío.',
      unread: "En espera: la oficina no puede ver si el cuadro de {{name}} está vacío. Este mensaje se escribirá después del próximo mensaje que se envíe allí.",
      unknown: "En espera: la oficina aún no sabe qué está haciendo {{name}}. Este mensaje se escribirá después de su próximo paso.",
      paused: "En espera: las entregas a {{name}} están desactivadas.",
      question: "En espera: {{name}} tiene una pregunta abierta en su pantalla. Este mensaje se escribirá cuando se responda.",
      menu: "En espera: hay un menú abierto en la pantalla de {{name}}. Este mensaje se escribirá cuando se cierre.",
      codexScreen: "En espera: la pantalla de {{name}} muestra un panel de Codex, no su prompt. Este mensaje se escribirá cuando vuelva el prompt.",
      moment: "En espera breve: este mensaje se le escribirá a {{name}} enseguida.",
      working: "En espera: {{name}} está trabajando. Este mensaje se escribirá cuando termine su turno.",
      unconfirmed: "Sin confirmar todavía: la oficina no ha indicado que guarda este mensaje para {{name}}. Sigue aquí hasta que se escriba.",
      notTaken: "Sin confirmar: esto se escribió a {{name}} sin señal de que lo tomara. No se vuelve a escribir solo; Enviar de todos modos lo escribe una vez más.",
      now: {
        title: "Escribir este mensaje a {{name}} ahora, espere lo que espere. Lo que alguien dejó en su cuadro pasa antes a tu cuadro de mensaje.",
        done: "Este mensaje se le escribe a {{name}} ahora.",
        doneKept: "Se vació el cuadro de {{name}} y su texto pasó a tu cuadro de mensaje. Este mensaje se le escribe a {{name}} ahora.",
        waitsKept: "Se vació el cuadro de {{name}} y su texto pasó a tu cuadro de mensaje, pero este mensaje sigue esperando. La línea de debajo dice por qué.",
        typed: "Este mensaje ya se le escribió a {{name}}.",
        gone: "{{name}} no está en marcha, así que este mensaje espera a su próximo inicio.",
        busy: "La oficina le está escribiendo a {{name}} ahora mismo. Inténtalo de nuevo en un momento.",
        unread: "La oficina no puede ver el cuadro de {{name}}, así que no se escribió nada. Este mensaje sigue esperando.",
        not: "Este mensaje no se escribió, así que sigue esperando a {{name}}.",
        old: "Tu Cloud Office usa una versión anterior y todavía no puede enviar un solo mensaje al momento. Este mensaje sigue esperando a {{name}}.",
        oldTitle: "Tu Cloud Office usa una versión anterior y todavía no puede hacer esto."
      },
      edit: {
        title: "Recuperar este mensaje en tu cuadro de mensaje para cambiarlo y enviarlo de nuevo. {{name}} no lo recibe hasta que lo hagas.",
        done: "Recuperado. Su texto está en tu cuadro de mensaje. Cámbialo y envíalo de nuevo. {{name}} no lo recibe hasta que lo hagas.",
        old: "Tu Cloud Office usa una versión anterior y todavía no puede recuperar mensajes. Este mensaje sigue esperando a {{name}}.",
        oldTitle: "Tu Cloud Office usa una versión anterior y todavía no puede recuperar mensajes."
      },
      cancel: {
        title: "Cancelar este mensaje. {{name}} no lo recibirá.",
        done: "Cancelado. {{name}} no recibirá este mensaje.",
        gone: "Este mensaje ya no espera a {{name}}.",
        typed: "Este mensaje ya se le escribió a {{name}}, así que no se puede cancelar.",
        busy: "Este mensaje se le está escribiendo a {{name}} ahora mismo, así que no se canceló.",
        not: "Tu Cloud Office no canceló este mensaje, así que sigue esperando a {{name}}.",
        old: "Tu Cloud Office usa una versión anterior y todavía no puede cancelar mensajes. Este mensaje sigue esperando a {{name}}.",
        oldTitle: "Tu Cloud Office usa una versión anterior y todavía no puede cancelar mensajes.",
        local: "Quitado de esta lista. Se envió antes de que tu Cloud Office respondiera, así que aún puede llegar a {{name}}."
      },
      anyway: {
        button: "Enviar de todos modos",
        workingTitle: "Escribir este mensaje a {{name}} ahora, mientras trabaja",
        againTitle: "Escribir este mensaje a {{name}} una vez más. Revisa antes su terminal: puede que ya haya entrado.",
        againDone: "Este mensaje se le escribe a {{name}} de nuevo ahora.",
        workingDone: "Este mensaje se le escribe a {{name}} ahora, mientras trabaja.",
        workingWaits: "Este mensaje sigue esperando a {{name}}. La línea de debajo dice por qué.",
        busy: "Vaciando el cuadro…",
        title: "Vaciar el cuadro de {{name}}, pasar su texto a tu cuadro de mensaje y luego enviar este mensaje",
        done: "Se vació el cuadro de {{name}}. Su texto pasó a tu cuadro de mensaje, y este mensaje se escribirá a continuación.",
        doneWaits: "Se vació el cuadro de {{name}}, pero desde entonces se pulsó una tecla allí, así que este mensaje espera. Su texto pasó a tu cuadro de mensaje.",
        doneEmpty: "El cuadro de {{name}} ya está vacío, y este mensaje se escribirá a continuación.",
        still: "El cuadro de {{name}} todavía muestra texto, así que este mensaje espera.",
        stillKept: "El cuadro de {{name}} todavía muestra texto, así que este mensaje espera. Su texto pasó a tu cuadro de mensaje.",
        gone: "La terminal de {{name}} no está en ejecución, así que no se vació nada.",
        goneKept: "La terminal de {{name}} se detuvo mientras se vaciaba su cuadro. Su texto pasó a tu cuadro de mensaje.",
        not: "No se vació el cuadro de {{name}}, así que este mensaje espera.",
        notKept: "No se vació el cuadro de {{name}}, así que este mensaje espera. Su texto pasó a tu cuadro de mensaje."
      }
    },
    agent: {
      read: {
        inbox: "Leyendo la bandeja de entrada de {{name}} desde tu {{office}}",
        tasks: "Leyendo las tareas de {{name}} desde tu {{office}}",
        temps: "Leyendo los agentes temporales desde tu {{office}}",
        history: "Leyendo el historial de {{name}} desde tu {{office}}",
        details: "Leyendo los detalles de {{name}} desde tu {{office}}"
      },
      stale: {
        word: "Datos anteriores.",
        inbox: "No se pudo leer la bandeja de entrada de {{name}} ahora mismo. Última lectura de esta lista: {{time}}.",
        tasks: "No se pudieron leer las tareas de {{name}} ahora mismo. Última lectura de esta lista: {{time}}.",
        temps: "No se pudieron leer los agentes temporales ahora mismo. Última lectura de esta lista: {{time}}.",
        history: "No se pudo leer el historial de {{name}} ahora mismo. Última lectura: {{time}}.",
        details: "No se pudieron leer los detalles de {{name}} ahora mismo. Última lectura: {{time}}. No se puede cambiar nada aquí hasta que tu {{office}} responda."
      },
      none: {
        inbox: "No se pudo leer la bandeja de entrada de {{name}} desde tu {{office}}.",
        tasks: "No se pudieron leer las tareas de {{name}} desde tu {{office}}.",
        temps: "No se pudieron leer los agentes temporales desde tu {{office}}.",
        history: "No se pudo leer el historial de {{name}} desde tu {{office}}.",
        details: "No se pudieron leer los detalles de {{name}} desde tu {{office}}."
      },
      readAgain: "Volver a leer",
      readOnly: "Solo lectura hasta que tu {{office}} responda.",
      ideOff: "Los archivos de tu {{office}} no se abren en el IDE.",
      box: {
        paused: "la escritura queda en pausa hasta que vuelva la conexión",
        offline: "esta computadora está sin conexión",
        hint: "va a su bandeja de entrada en tu {{office}}",
        delivering: "Entregando",
        delivered: "Entregado en la bandeja de entrada de {{name}} en tu {{office}}.",
        notDelivered: {
          word: "No entregado.",
          unreachable: "No se pudo conectar con tu {{office}}. Tu mensaje sigue en el cuadro.",
          refused: "Tu {{office}} no aceptó el mensaje. Tu mensaje sigue en el cuadro."
        },
        unconfirmed: {
          word: "Sin confirmar.",
          text: "Tu {{office}} no respondió a tiempo. Puede que el mensaje haya llegado, así que no lo vuelvas a enviar: aparece en la lista de arriba hasta que se escriba."
        },
        notSteered: {
          word: "Sin redirigir.",
          text: "Tu {{office}} no lo aceptó. Tu mensaje sigue en el cuadro."
        },
        why: {
          starting: "Tu {{office}} se está iniciando. Envía cuando esté en marcha.",
          link: "Sin conexión con tu {{office}}. Su encabezado en la lista de agentes indica el motivo.",
          signIn: "Primero inicia sesión en {{engine}} en tu {{office}}.",
          agentStopped: "{{name}} no está en marcha. Inícialo desde la lista de agentes.",
          agentStarting: "{{name}} se está iniciando. Envía cuando esté en marcha."
        }
      },
      tooOld: "Tu {{office}} necesita una actualización para esto.",
      notRunning: "{{name}} no se está ejecutando.",
      compactHeld: "{{name}} está ocupado, así que no se compactó nada. Inténtalo de nuevo cuando esté libre.",
      compactFailed: "No se pudo compactar {{name}}. Inténtalo de nuevo."
    },
    teamInactive: "Tu equipo no está activo ahora mismo, así que su Cloud Office no se puede usar. Pregunta al administrador de tu equipo.",
    none: {
      line: "Aún no tienes Cloud Office."
    },
    open: {
      button: "Abrir Cloud Office",
      short: "Abrir",
      line: "Tu Cloud Office está en marcha. Ábrelo para ver tus agentes.",
      failed: {
        noDevice: "Tu cuenta no acepta solicitudes de esta computadora por ahora. Confirma esta computadora y vuelve a intentarlo.",
        noAccess: "Esta cuenta no tiene Cloud Office por ahora.",
        other: "No se pudo abrir tu Cloud Office. Vuelve a intentarlo en un momento."
      }
    },
    "export": {
      head: "Exportación del {{day}}",
      what: "Unos {{size}}. Los agentes de tu oficina, su memoria y sus proyectos, en un solo archivo .tar.",
      left: "No incluye los inicios de sesión ni las claves guardadas. La oficina y esta exportación se eliminarán el {{deleted}}.",
      download: "Descargar",
      fileName: "Exportación de Cloud Office {{day}}.tar",
      progress: "{{done}} de unos {{size}}",
      saved: "Se guardó en {{folder}} como {{file}}.",
      savedChip: "Guardado",
      failed: {
        word: "No se pudo descargar la exportación.",
        noAnswer: "Nuestro servidor no respondió. No se guardó nada.",
        stopped: "La descarga se detuvo antes de terminar. Se eliminó la parte que ya se había guardado."
      },
      altered: {
        word: "Esta exportación no pasó la verificación.",
        text: "Lo que llegó no coincide con lo que se guardó el {{day}}, así que no se conservó el archivo.",
        ifSame: "Si vuelve a pasar lo mismo, escríbenos a support@harnessmd.com."
      },
      space: {
        word: "No hay espacio suficiente.",
        darwin: "Este Mac necesita unos {{size}} libres para guardarla.",
        other: "Esta computadora necesita unos {{size}} libres para guardarla."
      },
      none: {
        head: "No hay ninguna exportación para descargar.",
        text: "Ninguna exportación de tu Cloud Office terminó antes de que se detuviera."
      },
      writeToUs: "Escríbenos a support@harnessmd.com."
    },
    settings: {
      licenceStopped: "Se detuvo el {{stopped}}. Se eliminará el {{deleted}} si no renuevas Pro.",
      officeStopped: "Se detuvo el {{stopped}}. Se eliminará el {{deleted}} si no añades Cloud Office de nuevo.",
      licenceDeleted: "Se eliminó el {{deleted}}.",
      chip: {
        stopped: "Detenido",
        deleted: "Eliminado"
      }
    },
    size: {
      title: "Tamaño",
      intro: "El tamaño de la máquina de tu Cloud Office. Funciona para siempre.",
      cpu: "CPU",
      memory: "Memoria",
      disk: "Disco",
      cpuValue_one: "1 vCPU",
      cpuValue_other: "{{count}} vCPU",
      gb: "{{count}} GB",
      diskNote: "El disco solo puede crecer. No se puede reducir.",
      smaller: "Más pequeño que ahora",
      cost: "Unos {{cost}} al mes según los precios de Fly",
      costWhy: "Una estimación basada en los precios publicados de Fly, consultados el {{date}}.",
      fits: "No hay un número fijo de agentes: en un tamaño mayor caben más.",
      now: "Ahora: {{cpu}}, {{memory}} de memoria, {{disk}} de disco.",
      button: "Cambiar tamaño",
      confirm: {
        title: "¿Cambiar el tamaño de tu Cloud Office?",
        fromTo: "De {{from}} a {{to}}.",
        restartTitle: "Se reiniciará.",
        restart: "Tu Cloud Office se reinicia para cambiar su CPU o su memoria. Tarda unos segundos; sus agentes vuelven en cuanto está en marcha.",
        growRestartTitle: "Puede reiniciarse.",
        growRestart: "A veces Fly reinicia tu Cloud Office para ampliar su disco. Tarda unos segundos; sus agentes vuelven en cuanto está en marcha.",
        growTitle: "El disco solo crece.",
        grow: "Después de esto, el disco no podrá ser menor de {{disk}}."
      },
      busy: "Tu Cloud Office se está reiniciando. Vuelve en unos segundos.",
      busyDisk: "El disco de tu Cloud Office está creciendo. Puede reiniciarse unos segundos.",
      chip: "Cambiando tamaño",
      doneTitle: "Tamaño cambiado.",
      done: "Tu Cloud Office ahora tiene {{cpu}}, {{memory}} de memoria y un disco de {{disk}}.",
      refused: {
        title: "Tamaño sin cambiar.",
        busy: "Tu Cloud Office tiene otro cambio en curso. Sigue como estaba. Vuelve a intentarlo en un minuto.",
        tooSmall: "El disco no puede ser menor de lo que es ahora, {{disk}}. Todo sigue como estaba.",
        off: "El cambio de tamaño está desactivado. Tu Cloud Office sigue como estaba.",
        fly: "Fly rechazó el cambio. Tu Cloud Office sigue como estaba. Vuelve a intentarlo.",
        failedTitle: "Cambio de tamaño sin terminar.",
        failed: "El cambio de tamaño no terminó, o la app no pudo saber cómo acabó. Puede que tu Cloud Office siga como estaba o que solo tenga el disco nuevo. Revisa los tamaños junto a Ahora y vuelve a intentarlo."
      },
      costList: "{{cost}} al mes",
      nowUnread: "No se pudo leer el tamaño ahora mismo.",
      notOffered: "El tamaño de tu Cloud Office no se puede cambiar aquí.",
      notRead: "No se pudieron leer los tamaños ahora mismo. Tu Cloud Office sigue como estaba.",
      cpuValue_many: "{{count}} vCPU"
    },
    enable: {
      title: "Cloud Office",
      menu: "Ver Cloud Office",
      fact: {
        what: "Tu propia computadora en la nube, con su propio orquestador. Los agentes que tengas allí siguen trabajando aunque cierres esta computadora.",
        limit: "Tantos agentes como quepan en tu máquina, incluido su orquestador. Cuando su CPU, memoria o disco está casi lleno, un agente nuevo no puede iniciarse hasta que haya espacio: detén o quita un agente, o borra archivos allí.",
        sleep: "Está siempre encendido, de día y de noche.",
        samePrice: "El precio es el mismo, trabaje lo que trabaje.",
        plan: "Los agentes usan tu propio plan de Claude o ChatGPT. Inicias sesión una sola vez en tu Cloud Office.",
        data: "Tu código y tus notas allí son tuyos.",
        dataCopy: "Cada día se guarda una copia y puedes descargarla cuando quieras."
      },
      price: "por {{days}} días, además de Pro",
      once: "Un solo pago. No se renueva solo.",
      free: "Un Cloud Office viene con Max, que incluye Pro.",
      notOpen: "Cloud Office todavía no está disponible para todas las cuentas Pro. Lo activamos cuenta por cuenta.",
      addOnNeeded: "Un Cloud Office viene con Max, que incluye Pro. Consigue Max en nuestro sitio web y luego configúralo aquí.",
      button: {
        addOn: "Obtener Max",
        notNow: "Ahora no",
        seePro: "Ver Pro",
        tryAgain: "Reintentar",
        close: "Cerrar",
        create: "Crear mi Cloud Office",
        hide: "Ocultar",
        later: "Más tarde",
        signIn: "Siguiente: iniciar sesión",
        tryNow: "Intentar ahora",
        settingUp: "Configurando",
        connect: "Conectar esta computadora"
      },
      paid: {
        word: "Gracias.",
        text: "Estamos preparando tu Cloud Office. Primero, elige una cosa."
      },
      starting: {
        word: "Configurando.",
        text: "Estamos preparando tu Cloud Office. Tarda alrededor de un minuto. Puedes cerrar esto."
      },
      slow: {
        word: "Está tardando más de lo normal.",
        text: "Suele tardar alrededor de un minuto. Seguimos intentándolo. Puedes esperar, cerrar esto o volver a intentarlo."
      },
      retrying: {
        word: "No se pudo completar.",
        text: "Falló la solicitud de configuración. Volvemos a intentarlo cada 30 segundos. Puedes esperar, cerrar esto o volver a intentarlo ahora."
      },
      stillStarting: {
        word: "Todavía se está iniciando.",
        reserve: "Reservar tu computadora está tardando más de lo normal. Volvemos a intentarlo solos cada 30 segundos y te avisaremos aquí cuando esté lista.",
        start: "Tu computadora ya está reservada y está tardando más de lo normal en iniciarse. Volvemos a intentarlo solos cada 30 segundos y te avisaremos aquí cuando esté lista."
      },
      engine: {
        label: "Elige con qué funciona su orquestador",
        hint: "El orquestador dirige tu Cloud Office. Usa el plan con el que inicies sesión allí.",
        once: "Esto se elige una sola vez. Puedes cambiarlo hasta que crees tu Cloud Office.",
        choose: "Elegir",
        chosen: "Elegido",
        footNone: "Primero elige un motor."
      },
      step: {
        reserve: "Reservando tu computadora",
        start: "Iniciándola",
        michael: "Iniciando su orquestador"
      },
      create: {
        foot: "Alrededor de un minuto. Puedes cerrar esto."
      },
      ready: {
        word: "Tu Cloud Office ya está disponible.",
        text: "Su orquestador ya está listo. Ahora inicia sesión en {{engine}} allí para que tus agentes puedan empezar."
      },
      notCreated: {
        word: "Aún no se ha creado.",
        text: "No pudimos reservarte una computadora en este momento. Seguimos intentándolo y te avisaremos aquí cuando todo esté listo.",
        textTerm: "No pudimos reservarte una computadora en este momento. Seguimos intentándolo y te avisaremos aquí cuando todo esté listo. Tus {{days}} días empiezan a contar desde ese momento.",
        textStart: "Tu computadora está reservada, pero no se inició a tiempo. Pulsa Intentar ahora y te avisaremos aquí cuando esté lista.",
        textStartTerm: "Tu computadora está reservada, pero no se inició a tiempo. Pulsa Intentar ahora y te avisaremos aquí cuando esté lista. Tus {{days}} días empiezan a contar desde ese momento."
      },
      offline: {
        word: "Sin conexión.",
        text: "Esta computadora está sin conexión. Agrega Cloud Office cuando vuelvas a estar en línea."
      },
      chip: {
        settingUp: "Configurando"
      },
      settingUpLine: "Iniciando tu Cloud Office por primera vez. Alrededor de un minuto.",
      problem: {
        failed: {
          word: "Aún no se ha creado.",
          text: "Algo de nuestro lado lo impidió y alguien de nuestro equipo tiene que solucionarlo. Vuelve a mirar aquí más tarde."
        },
        noDevice: {
          word: "Primero conecta esta computadora.",
          text: "Tu cuenta no acepta solicitudes de esta computadora por ahora, así que no se puede configurar Cloud Office desde ella. Conéctala en Ajustes, Conexiones."
        },
        removed: {
          word: "Se eliminó.",
          text: "Tu Cloud Office se eliminó y ya no está en marcha."
        },
        stopped: {
          word: "Se detuvo."
        },
        rate_limited: {
          word: "Demasiados intentos.",
          text: "Espera un momento y vuelve a intentarlo."
        },
        server_error: {
          word: "Aún no se ha creado.",
          text: "Nuestro servidor tuvo un problema. Vuelve a intentarlo en un momento."
        },
        invalid_body: {
          word: "No se creó.",
          text: "Nuestro servidor no aceptó esta configuración, así que volver a intentarlo da la misma respuesta. Lo más probable es que aún no ejecute el motor que elegiste. Elige otro motor o espera una actualización."
        },
        upstream_unavailable: {
          word: "Sin activar.",
          text: "Cloud Office no está disponible en este momento. Vuelve a intentarlo más tarde."
        },
        not_available: {
          word: "No está en esta versión.",
          text: "Esta versión de Munder Difflin no puede conectarse a Cloud Office."
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Contraer Sandbox Office",
      show: "Mostrar Sandbox Office",
      elsewhere: "Tu Sandbox Office está en uso en otra copia de Munder Difflin en este Mac. Solo se puede abrir en un lugar a la vez.",
      down: {
        tooOld: "Tu Sandbox Office se configuró con otra versión de Munder Difflin, y esta versión no puede conectarse. Tu trabajo allí se conserva.",
        signedOut: "Tu Sandbox Office no aceptó la clave de esta app, así que la app no puede conectarse. Tu trabajo allí se conserva."
      },
      line: {
        connecting: "Conectando con tu Sandbox Office.",
        down: "No se pudo conectar con tu Sandbox Office."
      },
      signin: {
        where: "En tu Sandbox Office",
        claude: {
          footer: "El código va directo a Claude Code en tu Sandbox Office. No lo guardamos.",
          done: "Claude Code inició sesión en tu Sandbox Office. Los agentes ya pueden empezar aquí.",
          notSent: "El código no llegó a tu Sandbox Office. Pulsa Continuar para enviarlo de nuevo."
        },
        codex: {
          done: "Codex inició sesión en tu Sandbox Office. Los agentes ya pueden empezar aquí.",
          footer: "El código va directo a Codex en tu Sandbox Office. No lo guardamos.",
          notSent: "El código no llegó a tu Sandbox Office. Pulsa Continuar para enviarlo de nuevo."
        },
        antigravity: {
          footer: "El código va directo a Antigravity en tu Sandbox Office. No lo guardamos.",
          done: "Antigravity inició sesión en tu Sandbox Office. Los agentes ya pueden empezar aquí.",
          notSent: "El código no llegó a tu Sandbox Office. Pulsa Continuar para enviarlo de nuevo."
        },
        grok: {
          footer: "El código va directo a Grok en tu Sandbox Office. No lo guardamos.",
          done: "Grok inició sesión en tu Sandbox Office. Los agentes ya pueden empezar aquí.",
          notSent: "El código no llegó a tu Sandbox Office. Pulsa Continuar para enviarlo de nuevo."
        },
        opencode: {
          footer: "El código va directo a OpenCode en tu Sandbox Office. No lo guardamos.",
          done: "OpenCode inició sesión en tu Sandbox Office. Los agentes ya pueden empezar aquí.",
          notSent: "El código no llegó a tu Sandbox Office. Pulsa Continuar para enviarlo de nuevo."
        },
        dropped: {
          text: "Se perdió la conexión con tu Sandbox Office. Empieza de nuevo."
        }
      }
    },
    fold: "Contraer Cloud Office",
    show: "Mostrar Cloud Office",
    state: {
      awake: "Conectado",
      asleep: "En reposo",
      waking: "Despertando",
      connecting: "Conectando",
      reconnecting: "Reconectando",
      offline: "Sin conexión",
      down: "Sin conectar",
      recovering: "Recuperando",
      elsewhere: "En uso en otro lugar",
      off: "Desactivado"
    },
    usageNoLimit: "{{running}} en marcha",
    elsewhere: "Tu Cloud Office está en uso en Munder Difflin en otra computadora. Solo se puede abrir en un lugar a la vez.",
    useHere: "Usar aquí",
    down: {
      tooOld: "Esta app es demasiado antigua para tu Cloud Office. Actualiza Munder Difflin.",
      signedOut: "Tu Cloud Office no aceptó la clave de esta computadora."
    },
    line: {
      behind: "Con una versión anterior: algunas cosas aún no funcionan.",
      behindTitle: "Tu Cloud Office usa una versión anterior a la de esta app, así que algunas funciones de esta app no funcionarán allí hasta que hagamos la actualización. No tienes que hacer nada.",
      connecting: "Conectando con tu Cloud Office.",
      asleep: "En reposo desde {{time}}. Despierta cuando abres un agente aquí.",
      asleepNoTime: "En reposo. Despierta cuando abres un agente aquí.",
      waking: "Despertando. Tarda unos segundos. Tus agentes retoman donde se quedaron.",
      reconnecting: "Se perdió la conexión. Reintentando en {{n}} s. La escritura queda en pausa hasta que vuelva.",
      reconnectingNoTime: "Se perdió la conexión. Reintentando. La escritura queda en pausa hasta que vuelva.",
      offline: "Esta computadora está sin conexión. Tu {{office}} funciona en su propia máquina y no necesita esta app para seguir. Última actualización: {{time}}.",
      offlineNoTime: "Esta computadora está sin conexión. Tu {{office}} funciona en su propia máquina y no necesita esta app para seguir.",
      down: "No se pudo conectar con tu Cloud Office. Funciona en su propia máquina y no necesita esta app para seguir.",
      recovering: "Moviendo tu Cloud Office a una máquina nueva. Unos {{n}} minutos.",
      recoveringNoTime: "Moviendo tu Cloud Office a una máquina nueva.",
      off: "Tu Cloud Office se desactivó para esta cuenta.",
      stopped: "Detuvimos tu Cloud Office. Seguirá así hasta que volvamos a ponerlo en marcha."
    },
    empty: {
      title: "Aún no hay agentes aquí.",
      body: "Agrega uno para empezar a trabajar en esta oficina."
    },
    strip: {
      lead: "Inicia sesión en uno de estos: {{engines}}. Con uno basta para empezar.",
      signInWord: "Iniciar sesión",
      optional: "Opcional",
      signin: "Falta iniciar sesión"
    },
    cap: {
      title: "Límite de tokens de {{name}}",
      where: "En tu {{office}}",
      lead: "Cuando {{name}} use esta cantidad de tokens, se detendrá y su fila lo indicará. Puedes subir el límite e iniciarlo de nuevo.",
      field: "Límite de tokens",
      unit: "tokens",
      placeholder: "Sin límite",
      none: "Sin límite. {{name}} no se detendrá por tokens.",
      set: "{{name}} se detendrá al usar {{cap}} tokens.",
      used: "Usados hasta ahora: {{used}} tokens.",
      clear: "Vacía el campo para quitar el límite.",
      save: "Guardar",
      invalid: "Escribe un número entero de tokens, de 1 a 10 000 millones, o vacía el campo para no tener límite.",
      notSaved: "No se guardó el límite: tu {{office}} está sin conexión. No se cambió nada.",
      under: {
        word: "{{name}} ya usó más que esto.",
        body: "Si guardas, {{name}} se detendrá. Para que siga trabajando, pon un límite superior a {{used}}.",
        save: "Guardar y detener a {{name}}"
      }
    },
    row: {
      neverStarted: "Nunca se inició aquí",
      modelRefused: {
        line: "{{model}} no está en el plan con el que se inició sesión en Cloud Office. ¿Usar el predeterminado, {{default}}?",
        use: "Usarlo"
      },
      retired: "Retirado en la computadora",
      retiredCloud: "Retirado en Cloud Office",
      remove: "Quitar",
      stopped: "Detenido",
      starting: "Iniciando",
      asleep: "En reposo",
      failed: "No se pudo iniciar",
      memoryTip: "Tu {{office}} tiene poca memoria, así que {{name}} no puede iniciarse ahora. Detén o quita un agente allí y vuelve a intentarlo, o inténtalo más tarde.",
      memoryWait: "Tu {{office}} tiene poca memoria, así que {{name}} aún no se inició. Se inicia solo cuando haya espacio. Para hacer espacio ahora, detén o quita un agente allí.",
      cpuTip: "La CPU de tu {{office}} está casi al máximo, así que {{name}} no puede iniciarse ahora. Detén o quita un agente allí y vuelve a intentarlo, o inténtalo más tarde.",
      cpuWait: "La CPU de tu {{office}} está casi al máximo, así que {{name}} aún no se inició. Se inicia solo cuando haya espacio. Para hacer espacio ahora, detén o quita un agente allí.",
      diskTip: "El disco de tu {{office}} está casi lleno, así que {{name}} no puede iniciarse ahora. Borra archivos allí y vuelve a intentarlo.",
      diskWait: "El disco de tu {{office}} está casi lleno, así que {{name}} aún no se inició. Se inicia solo cuando haya espacio. Para hacer espacio ahora, borra archivos allí.",
      fullTip: "Tu {{office}} no tiene espacio para otro agente ahora, así que {{name}} no puede iniciarse. Detén o quita un agente allí y vuelve a intentarlo, o inténtalo más tarde.",
      signInFirst: "Primero inicia sesión en {{engine}}",
      needsYou: "{{name}} espera tu respuesta. Abre el agente para responder en su terminal.",
      needsYouOpen: "{{name}} espera tu respuesta en su terminal.",
      heldBySchedule: "Detuviste a {{name}}, así que las programaciones no lo inician. Sus mensajes se guardan en su bandeja de entrada hasta que vuelvas a iniciarlo.",
      menu: {
        more: "Más opciones de {{name}}",
        open: "Abrir",
        stop: "Detener",
        cap: "Límite de tokens",
        noCap: "Sin límite"
      },
      cap: {
        agent: "{{name}} usó {{used}} de su límite de {{cap}} tokens y se detuvo. Sube el límite por encima de eso y vuelve a iniciarlo.",
        agentRefused: "No se inició. {{name}} sigue por encima de su límite de tokens: {{used}} usados, límite {{cap}}. Primero sube el límite por encima de eso.",
        strip: "Límite de tokens alcanzado",
        button: "Cambiar el límite",
        line: "{{used}} de {{cap}} tokens usados"
      },
      stop: {
        title: "¿Detener a {{name}} en {{office}}?",
        body: "Solo se detiene {{name}} en {{office}}. Si está a mitad de un paso, ese paso se interrumpe. Su memoria, sus archivos y su conversación se conservan para cuando vuelvas a iniciarlo.",
        confirm: "Detener a {{name}}",
        failed: "No se pudo detener a {{name}}. Vuelve a intentarlo desde su menú."
      }
    },
    button: {
      start: "Iniciar",
      wake: "Despertar",
      tryAgain: "Reintentar",
      writeToUs: "Copiar correo"
    },
    signin: {
      title: {
        antigravity: "Inicio de sesión en Antigravity",
        grok: "Inicio de sesión en Grok",
        opencode: "Inicio de sesión en OpenCode",
        claude: "Inicio de sesión en Claude Code",
        codex: "Inicio de sesión en Codex"
      },
      where: {
        cloud: "En tu Cloud Office"
      },
      starting: "Preparando el inicio de sesión.",
      looking: "Comprobando si {{engine}} ya inició sesión.",
      claude: {
        introShort: "Inicia sesión con tu propio plan de Claude.",
        intro: "Inicia sesión con tu propio plan de Claude. Se abrirá la página de inicio de sesión de Claude en tu navegador.",
        step1: "Abre la página de inicio de sesión y aprueba el acceso.",
        step2: "Copia el código que aparece y pégalo aquí.",
        step1Address: "Abre esta dirección en tu navegador y aprueba el acceso.",
        step2Paste: "Copia el código que aparece en la página y pégalo aquí.",
        step2Device: "Escribe este código en esa página.",
        waitingPage: "Esperando a que termines en la página.",
        codeLabel: "Código",
        footer: "El código va directo a Claude Code en tu Cloud Office. No lo guardamos.",
        notSent: "El código no llegó a tu Cloud Office. Pulsa Continuar para enviarlo de nuevo.",
        done: "Claude Code inició sesión en tu Cloud Office. Los agentes ya pueden empezar aquí.",
        failed: "Ese código no funcionó o caducó. Empieza de nuevo para obtener uno nuevo.",
        expired: "El código caducó. Empieza de nuevo para obtener uno nuevo."
      },
      codex: {
        introShort: "Inicia sesión con tu propio plan de ChatGPT.",
        intro: "Inicia sesión con tu propio plan de ChatGPT.",
        step1: "Abre la página de inicio de sesión.",
        step2: "Escribe este código allí:",
        waiting: "Esperando a que termines en la página de inicio de sesión.",
        step1Address: "Abre esta dirección en tu navegador e inicia sesión.",
        step2Paste: "Copia el código que aparece en la página y pégalo aquí.",
        step2Device: "Escribe este código en esa página.",
        waitingPage: "Esperando a que termines en la página.",
        codeLabel: "Código",
        footer: "El código va directo a Codex en tu Cloud Office. No lo guardamos.",
        notSent: "El código no llegó a tu Cloud Office. Pulsa Continuar para enviarlo de nuevo.",
        done: "Codex inició sesión en tu Cloud Office. Los agentes ya pueden empezar aquí.",
        failed: "Ese código no funcionó o caducó. Empieza de nuevo para obtener uno nuevo.",
        expired: "El código caducó. Empieza de nuevo para obtener uno nuevo."
      },
      antigravity: {
        introShort: "Inicia sesión con tu propia cuenta de Google.",
        intro: "Inicia sesión con tu propia cuenta de Google.",
        step1Address: "Abre esta dirección en tu navegador y aprueba el acceso.",
        step2Paste: "Copia el código que aparece en la página y pégalo aquí.",
        step2Device: "Escribe este código en esa página.",
        waitingPage: "Esperando a que termines en la página.",
        codeLabel: "Código",
        footer: "El código va directo a Antigravity en tu Cloud Office. No lo guardamos.",
        notSent: "El código no llegó a tu Cloud Office. Pulsa Continuar para enviarlo de nuevo.",
        done: "Antigravity inició sesión en tu Cloud Office. Los agentes ya pueden empezar aquí.",
        failed: "Ese código no funcionó o caducó. Empieza de nuevo para obtener uno nuevo.",
        expired: "El código caducó. Empieza de nuevo para obtener uno nuevo.",
        method: {
          google: "Cuenta de Google",
          cloud: "Proyecto de Google Cloud",
          text: "Antigravity pregunta cómo inicias sesión. Elige tu cuenta de Google o un proyecto de Google Cloud que use tu trabajo. La terminal muestra el menú propio de Antigravity."
        },
        terms: {
          intro: "Antigravity te pide que leas sus términos antes de empezar. El texto de abajo es suyo.",
          textLabel: "Términos de Antigravity",
          link: {
            terms: "Términos del servicio",
            privacy: "Política de privacidad",
            cloudTerms: "Términos de Google Cloud"
          },
          boxNote: "Opcional. Déjala sin marcar para decir que no.",
          footer: "Tu elección va directamente a Antigravity. Nunca marcamos la casilla por ti.",
          notSent: "Tu elección no llegó a Antigravity. Pulsa Continuar para enviarla de nuevo.",
          finishing: "Antigravity está terminando su configuración"
        }
      },
      grok: {
        introShort: "Inicia sesión con tu propio plan de Grok.",
        intro: "Inicia sesión con tu propio plan de Grok.",
        step1Address: "Abre esta dirección en tu navegador e inicia sesión.",
        step2Paste: "Copia el código que aparece en la página y pégalo aquí.",
        step2Device: "Escribe este código en esa página.",
        waitingPage: "Esperando a que termines en la página.",
        codeLabel: "Código",
        footer: "El código va directo a Grok en tu Cloud Office. No lo guardamos.",
        notSent: "El código no llegó a tu Cloud Office. Pulsa Continuar para enviarlo de nuevo.",
        done: "Grok inició sesión en tu Cloud Office. Los agentes ya pueden empezar aquí.",
        failed: "Ese código no funcionó o caducó. Empieza de nuevo para obtener uno nuevo.",
        expired: "El código caducó. Empieza de nuevo para obtener uno nuevo."
      },
      opencode: {
        introShort: "Inicia sesión en el proveedor que usas con OpenCode.",
        intro: "Inicia sesión en el proveedor que usas con OpenCode.",
        step1Address: "Abre esta dirección en tu navegador e inicia sesión.",
        step2Paste: "Copia el código que aparece en la página y pégalo aquí.",
        step2Device: "Escribe este código en esa página.",
        waitingPage: "Esperando a que termines en la página.",
        codeLabel: "Código",
        footer: "El código va directo a OpenCode en tu Cloud Office. No lo guardamos.",
        notSent: "El código no llegó a tu Cloud Office. Pulsa Continuar para enviarlo de nuevo.",
        done: "OpenCode inició sesión en tu Cloud Office. Los agentes ya pueden empezar aquí.",
        failed: "Ese código no funcionó o caducó. Empieza de nuevo para obtener uno nuevo.",
        expired: "El código caducó. Empieza de nuevo para obtener uno nuevo."
      },
      code: {
        placeholder: "Pega el código",
        waiting: "Esperando el código.",
        noHash: "Copia el código completo. Tiene un # en el medio.",
        checking: "Comprobando el código."
      },
      done: {
        word: "Sesión iniciada"
      },
      failed: {
        word: "Sesión no iniciada"
      },
      fallback: {
        textAddress: "Munder Difflin no pudo leer una dirección de inicio de sesión. Si la terminal de abajo muestra una, empieza por https: cópiala entera y ábrela en tu navegador. Si no muestra ninguna, pulsa Empezar de nuevo.",
        textSetup: "Antigravity pide una cosa más durante su configuración. Respóndela en su terminal, abajo.",
        textSetAside: "Munder Difflin no muestra la dirección que dio este inicio de sesión porque no es una que pueda verificar. Termina en la terminal de abajo solo si sabes adónde lleva esa dirección.",
        word: "Termina en la terminal",
        text: "No pudimos leer la dirección de la página de inicio de sesión. Termina en la terminal de abajo.",
        notOpened: "Munder Difflin no abrió esta página de inicio de sesión por ti. Termina en la terminal de abajo."
      },
      terminal: {
        footer: "Este es el inicio de sesión propio de {{engine}}. Lo que escribas le llega directamente.",
        label: "Terminal"
      },
      dropped: {
        word: "Conexión perdida",
        text: "Se perdió la conexión con tu Cloud Office. Empieza de nuevo."
      },
      offline: {
        word: "Sin conexión",
        text: "Esta computadora está sin conexión. Inicia sesión cuando vuelvas a estar en línea."
      },
      asleep: {
        word: "En reposo",
        text: "Tu Cloud Office está en reposo. Al iniciar sesión, despierta."
      },
      secret: {
        show: "Mostrar",
        hide: "Ocultar"
      },
      again: {
        signOut: "Para cerrar sesión, ve a Ajustes, Cloud Office.",
        button: "Volver a iniciar sesión"
      },
      engines: {
        forNowList: "Por ahora tu {{office}} funciona con {{engines}}, y pronto habrá más.",
        forNow: "Por ahora tu {{office}} funciona con Claude Code y Codex, y pronto habrá más."
      },
      address: {
        label: "Dirección de inicio de sesión",
        open: "Abrir en el navegador"
      },
      open: {
        refused: {
          word: "No se abrió",
          text: "Munder Difflin no abrió esta página. Copia la dirección y ábrela en tu navegador."
        }
      },
      unknownSite: {
        word: "Revisa esta dirección",
        text: "Munder Difflin no conoce el sitio al que lleva esta dirección, {{host}}, así que no lo abre por ti. Si conoces el sitio, copia la dirección y ábrela en tu navegador.",
        step1: "Copia esta dirección y ábrela en tu navegador."
      },
      button: {
        signIn: "Iniciar sesión",
        open: "Abrir página de inicio de sesión",
        openAgain: "Volver a abrirla",
        "continue": "Continuar",
        checking: "Comprobando",
        done: "Listo",
        startAgain: "Empezar de nuevo",
        terminal: "Abrir la terminal",
        back: "Volver al panel",
        wake: "Despertar e iniciar sesión",
        notNow: "Ahora no",
        close: "Cerrar",
        copy: "Copiar",
        copied: "Copiado"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Se configuró tu Sandbox Office",
      sub: {
        one: "Queda una cosa por hacer",
        none: "No queda nada por hacer",
        noCount: "Lo que queda por hacer"
      },
      engines: {
        notKnown: "Tu {{office}} aún no indicó si hay sesión iniciada en estos. Esto se completa automáticamente.",
        notKnownOne: "Tu {{office}} aún no indicó si hay sesión iniciada en {{engine}}. Esto se completa automáticamente."
      },
      step: {
        signIn: "Iniciar sesión en Claude Code o Codex"
      },
      oneIsEnough: "Con uno basta para seguir. Inicia sesión en el otro cuando quieras agentes que lo usen.",
      first: {
        title: "{{name}} se inicia automáticamente",
        waits: "{{name}}, el primer agente de esta oficina, funciona con {{engine}}. Se inicia automáticamente cuando hay sesión iniciada en {{engine}}.",
        starting: "Hay sesión iniciada en {{engine}}. {{name}} se está iniciando.",
        signedIn: "Hay sesión iniciada en {{engine}}. Si {{name}} no se inicia automáticamente, hazlo desde la lista de agentes.",
        running: "{{name}} está en ejecución. Ábrelo en la lista de agentes.",
        notRunning: {
          title: "{{name}} no está en ejecución",
          text: "Su fila en la lista de agentes indica el motivo."
        },
        autoAnyEngine: "{{name}}, el primer agente de esta oficina, se inicia automáticamente cuando hay sesión iniciada en su motor.",
        otherEngine: "{{name}} funciona con {{engine}}, que no tiene sesión iniciada aquí. Inicia sesión en {{engine}} y {{name}} se iniciará. Los agentes que funcionan con {{other}} ya pueden iniciarse."
      },
      chip: {
        done: "Hecho",
        needsYou: "Te necesita",
        optional: "Opcional",
        signedIn: "Sesión iniciada",
        notSignedIn: "Sin sesión",
        waitsFor: "Espera a {{engine}}",
        starting: "Iniciando",
        running: "En ejecución"
      },
      close: "Cerrar"
    },
    menu: {
      setup: "Configurar un Sandbox Office"
    },
    rail: {
      chip: {
        awake: "En marcha",
        stopped: "Detenido",
        starting: "Iniciando",
        notStarted: "Sin iniciar",
        setup: "Configuración sin terminar",
        notConnected: "No conectado"
      },
      stopped: "No está en ejecución. Se conservan sus archivos, memoria y claves. Se detuvieron los agentes que estaban trabajando.",
      ended: "Tu Sandbox Office se detuvo por su cuenta. Sus agentes están detenidos. Se conservan sus archivos, memoria y claves.",
      start: "Iniciar",
      stop: "Detener la oficina",
      starting: "Iniciando tu Sandbox Office.",
      failed: {
        word: "No se pudo iniciar.",
        button: "Reintentar",
        line: "No se cambió nada en tu Sandbox Office."
      },
      setup: {
        word: "Sin terminar.",
        button: "Terminar configuración",
        line: "La configuración se detuvo antes de terminar."
      }
    },
    stop: {
      ask: {
        title: "¿Detener la oficina?",
        one: "1 agente está trabajando y se detendrá.",
        many: "{{n}} agentes están trabajando y se detendrán.",
        more: "No vuelven a iniciarse por su cuenta. Se conservan los archivos, la memoria y las claves.",
        cancel: "Cancelar",
        confirm: "Detener la oficina",
        notConnected: "Al detenerla, se interrumpe lo que sus agentes están haciendo ahora. Esta versión de Munder Difflin no la vuelve a iniciar."
      }
    },
    setup: {
      title: "Configura tu Sandbox Office",
      steps: {
        setup: "Configurar",
        signin: "Iniciar sesión",
        move: "Mover a {{name}}"
      },
      what: "Un Sandbox Office es una segunda oficina en esta computadora, dentro de una pequeña computadora Linux propia. Tiene su propio orquestador, sus propios agentes, tareas y claves. No puede ver tus archivos.",
      fact: {
        mac: {
          password: "Pide la contraseña de tu Mac una vez, para instalar la herramienta de contenedores de Apple.",
          memory: "Usa hasta {{memory}} GB de memoria mientras un agente en el sandbox está en ejecución. Puedes cambiarlo en Ajustes."
        },
        win: {
          wsl: "Activa el Subsistema de Windows para Linux. Necesita un administrador y un reinicio.",
          memory: "Usa unos {{memory}} GB de memoria mientras un agente en el sandbox está en ejecución. La configuración te pregunta antes de fijar un límite."
        },
        download: "Descarga unos {{download}} MB. Ocupa unos {{disk}} GB en disco. Necesitas {{free}} GB libres.",
        downloadPlain: "Descarga el sandbox. Necesitas {{free}} GB libres.",
        time: "Tarda unos minutos con una conexión doméstica.",
        image: "Usa el archivo de imagen de la oficina que te dieron. No se descarga nada.",
        memory: "Usa hasta {{n}} GB de memoria mientras está en ejecución. Puedes cambiarlo en Ajustes.",
        keys: "Sus claves se escriben ahí dentro. No se copia nada de esta computadora.",
        clone: "Ahí, cada agente trabaja en su propia copia de un proyecto, clonada desde git. Sus cambios llegan a tu carpeta cuando hace push y tú haces pull.",
        disk: "Toda la oficina vive en un solo disco de esta computadora: la memoria de sus agentes, sus tareas, sus claves y sus copias de tus proyectos. Si eliminas tu Sandbox Office, se borra todo. El trabajo que se subió con push sigue en tu remoto de git.",
        autoMode: "Los agentes de esta oficina actúan sin preguntarte antes: pueden usar las claves que escribas ahí y hacer push a tu remoto de git, y por ahora no puedes desactivarlo desde la app."
      },
      engine: {
        title: "Elige el motor de su orquestador",
        text: "Tu {{mainOffice}} funciona con {{otherEngine}}. Por ahora, {{office}} es compatible con Claude Code y Codex, y vendrán más. Elige uno de los dos para su orquestador, el primer agente de esta oficina.",
        textCustom: "Tu {{mainOffice}} funciona con un comando personalizado. Por ahora, {{office}} es compatible con Claude Code y Codex, y vendrán más. Elige uno de los dos para su orquestador, el primer agente de esta oficina.",
        choose: "Elegir",
        chosen: "Elegido",
        once: "Esto se define una sola vez. Puedes cambiar tu elección hasta que hagas clic en Configurar.",
        onceNoSpace: "Esto se define una sola vez. Puedes cambiar tu elección hasta que empiece la configuración.",
        footNone: "Primero elige Claude Code o Codex."
      },
      foot: {
        intro: "No se instala nada hasta que hagas clic en Configurar.",
        download: "Puedes cerrar esto. La descarga continúa.",
        paused: "Puedes cerrar esto. No se pierde nada.",
        finishing: "Falta poco."
      },
      checkAgainNoAnswer: "Tu {{office}} no respondió a la comprobación. Esto se completará automáticamente de todos modos.",
      button: {
        setUp: "Configurar",
        notNow: "Ahora no",
        cancel: "Cancelar",
        hide: "Ocultar",
        tryNow: "Intentar ahora",
        tryAgain: "Reintentar",
        close: "Cerrar",
        details: "Detalles",
        ok: "OK",
        checkAgain: "Volver a comprobar",
        next: "Siguiente: iniciar sesión",
        restartNow: "Reiniciar ahora",
        later: "Más tarde",
        addLines: "Agregar las líneas",
        leave: "Dejarlo como está",
        help: "Cómo activarlo",
        cloud: "Ver Cloud Office",
        signIn: "Iniciar sesión"
      },
      wait: {
        mac: "Esperando tu contraseña en la ventana de macOS.",
        win: "Esperando tu aprobación en la ventana de Windows."
      },
      item: {
        mac: {
          tool: "Instalar la herramienta de contenedores de Apple"
        },
        win: {
          wsl: "Activar el Subsistema de Windows para Linux"
        },
        download: "Descargar el sandbox",
        check: "Comprobar la descarga",
        disk: "Crear el disco de la oficina",
        image: "Cargar la imagen de la oficina",
        start: "Iniciar la oficina"
      },
      chip: {
        failed: "Falló",
        paused: "En pausa",
        restart: "Requiere reinicio"
      },
      download: {
        progress: "{{done}} de {{total}} MB",
        left: "quedan unos {{n}} minutos",
        leftOne: "queda alrededor de 1 minuto"
      },
      hidden: "Configuración del sandbox · {{percent}}%",
      hiddenTip: "Mostrar la configuración del sandbox",
      paused: {
        word: "En pausa.",
        text: "Continúa cuando vuelvas a estar en línea."
      },
      done: {
        word: "Tu Sandbox Office ya está disponible.",
        text: "Está en la barra lateral. Ahora inicia sesión en Claude Code o Codex ahí dentro, para que sus agentes puedan trabajar."
      },
      error: {
        stays: "{{name}} se queda fuera del sandbox. Puedes reintentar aquí o más tarde desde Ajustes, Sandbox.",
        cancelled: "Se canceló la instalación.",
        disk: {
          title: "No hay suficiente espacio libre.",
          body: "Necesitas {{free}} GB libres. Tu Mac tiene {{has}} GB. Libera espacio y vuelve a comprobar.",
          bodyWin: "Necesitas {{free}} GB libres. Tu PC tiene {{has}} GB. Libera espacio y vuelve a comprobar.",
          bodyPlain: "Necesitas {{free}} GB libres. Libera espacio y vuelve a comprobar.",
          foot: "No se instaló nada."
        },
        checksum: "La descarga se dañó. Reintenta para descargarla de nuevo.",
        notStarted: "La herramienta de contenedores de Apple se instaló, pero no se inició.",
        virtualization: {
          word: "La virtualización está desactivada en el firmware de tu PC.",
          text: "Actívala y vuelve a intentarlo. {{name}} se queda fuera del sandbox. Puedes reintentar aquí o más tarde desde Ajustes, Sandbox."
        },
        admin: "La configuración necesita una cuenta de administrador en tu PC.",
        other: "La configuración no terminó.",
        busy: "Otra oficina está configurando esto. Vuelve a intentarlo en un momento."
      },
      win: {
        restart: {
          word: "Reinicia Windows para terminar.",
          text: "La configuración continúa automáticamente la próxima vez que abras Munder Difflin."
        },
        memory: {
          title: "¿Limitar el sandbox a {{memory}} GB de memoria?",
          body: "Windows guarda este límite en un solo archivo, .wslconfig, compartido con cualquier otro Linux que uses. El límite también se aplica a ellos. Agregaríamos estas dos líneas:",
          leave: "Si lo dejas así, Windows decide cuánta memoria puede usar el sandbox."
        }
      },
      unsupported: {
        title: "No compatible con tu Mac",
        body: "Sandbox Office requiere Apple silicon y macOS 26 o posterior. No se cambió nada.",
        update: "Actualiza macOS para usarlo.",
        cloud: "En su lugar, puedes ejecutar agentes en un Cloud Office."
      },
      folder: {
        label: "Carpeta de proyectos",
        change: "Cambiar",
        choose: "Elegir",
        none: "Ninguna carpeta elegida",
        sees: "El sandbox ve esta carpeta y la carpeta propia de cada agente en el sandbox. Nada más de esta computadora.",
        chip: "No permitida",
        foot: {
          none: "Elige una carpeta de proyectos para seguir.",
          bad: "Elige otra carpeta para seguir."
        },
        bad: {
          home: "La carpeta de inicio contiene todo lo tuyo. Elige una carpeta dentro de ella.",
          outside: "Esta carpeta está fuera de tu carpeta de inicio. Elige una carpeta dentro de ella.",
          hidden: "No se pueden usar las carpetas ocultas ni Biblioteca. Elige otra carpeta.",
          office: "Esta carpeta guarda los archivos de tu oficina. Elige una carpeta que solo tenga tus proyectos.",
          other: "No se puede usar esta carpeta. Elige otra."
        }
      },
      image: {
        waiting: {
          word: "La imagen de la oficina aún no está en esta computadora.",
          text: "Elige el archivo que te dieron."
        },
        choose: "Elegir el archivo",
        chooseAnother: "Elegir otro archivo",
        loading: "Cargando la imagen de la oficina. Puede tardar un rato.",
        missing: "Ese archivo no contiene la imagen de la oficina.",
        diskFull: "El disco de tu Mac está lleno, así que no se pudo cargar la imagen de la oficina.",
        diskFullText: "Libera espacio y vuelve a intentarlo.",
        refused: "No se pudo usar ese archivo.",
        refusedText: "No se cambió nada. Elige el archivo que te dieron.",
        progress: {
          check: "Comprobando el archivo: {{done}} de {{total}} GB",
          load: "Cargando la imagen: {{done}} de {{total}} GB",
          finishing: "Terminando la carga",
          left: "Quedan unos {{minutes}} min",
          leftUnderMinute: "Queda menos de un minuto",
          quiet: "Nada avanzó en {{minutes}} min. Si nada avanza en {{limit}} min, la carga se detiene."
        },
        stalled: "La imagen de la oficina dejó de cargarse.",
        stalledText: "No avanzó durante varios minutos, así que se detuvo la carga. Eso no significa que el archivo esté dañado. Vuelve a intentarlo con el mismo archivo y, si se detiene otra vez, cierra lo que tengas abierto en tu Mac."
      },
      failedRest: "No se cambió nada fuera de tu Sandbox Office. Puedes reintentar aquí o más tarde desde la barra lateral.",
      imageRefused: {
        word: {
          notUsed: "No se usó.",
          notChecked: "No se comprobó.",
          notStarted: "No se inició."
        },
        setup: {
          file: "Este archivo no es la imagen de la oficina para esta versión de Munder Difflin, así que no se usó. Elige el archivo que te dieron para esta versión.",
          loaded: "La imagen de la oficina que se cargó no corresponde a esta versión de Munder Difflin, así que no se usó. Elige el archivo que te dieron para esta versión.",
          notChecked: "No se pudo comprobar la imagen de la oficina, así que la configuración se detuvo en este paso. Vuelve a intentarlo o elige el archivo que te dieron para esta versión.",
          cannotCheck: "No se pudo comprobar la imagen de la oficina, así que la configuración se detuvo en este paso. Elige el archivo que te dieron para esta versión.",
          otherVersion: "Esta imagen de la oficina es para otra versión de Munder Difflin, así que no se usó. Elige el archivo que te dieron para esta versión.",
          twoImages: "La herramienta de contenedores de Apple tiene dos imágenes de oficina con el mismo nombre y no son iguales, así que la configuración se detuvo en este paso.",
          unknown: "Munder Difflin no aceptó la imagen de la oficina, así que la configuración se detuvo en este paso. Elige el archivo que te dieron para esta versión.",
          officeNewer: "Una versión más reciente de Munder Difflin pasó tu Sandbox Office a su propia imagen de oficina, así que no se usó este archivo. Abre esa versión más reciente para usar tu Sandbox Office."
        },
        start: {
          notThisVersion: "La imagen de la oficina en tu Mac no coincide con la de esta versión de Munder Difflin, así que no se inició tu Sandbox Office. Elige el archivo que te dieron para esta versión.",
          tool: "No se pudo consultar a la herramienta de contenedores de Apple sobre la imagen de la oficina, así que no se inició tu Sandbox Office.",
          cannotCheck: "No se pudo comprobar la imagen de la oficina en tu Mac, así que no se inició tu Sandbox Office. Elige el archivo que te dieron para esta versión.",
          unknown: "Esta versión de Munder Difflin no reconoce la imagen de la oficina en tu Mac, así que no se inició tu Sandbox Office. Elige el archivo que te dieron para esta versión.",
          otherVersion: "Tu Sandbox Office se configuró con otra versión de Munder Difflin y esta versión no puede conectarse. Elige el archivo que te dieron para esta versión.",
          twoImages: "La herramienta de contenedores de Apple tiene dos imágenes de oficina con el mismo nombre y no son iguales, así que no se inició tu Sandbox Office.",
          officeNewer: "Una versión más reciente de Munder Difflin pasó tu Sandbox Office a su propia imagen de oficina, así que no se inició con esta versión. Abre esa versión más reciente para iniciar tu Sandbox Office.",
          moved: "Tu Sandbox Office pasó a otra imagen de oficina mientras este inicio esperaba, así que no se inició. Vuelve a iniciarlo."
        },
        join: {
          running: "Tu Sandbox Office está en ejecución y Munder Difflin no se conectó",
          notAccepted: "{{running}}: la imagen de oficina con la que funciona no se aceptó para esta versión de Munder Difflin. Al detenerlo, se interrumpe lo que sus agentes están haciendo ahora. Detén la oficina para seguir.",
          tool: "{{running}}: no se pudo consultar a la herramienta de contenedores de Apple sobre su imagen de oficina. Al detenerlo, se interrumpe lo que sus agentes están haciendo ahora. Vuelve a intentarlo o detén la oficina.",
          gone: "{{running}}: la herramienta de contenedores de Apple ya no muestra su imagen de oficina. Al detenerlo, se interrumpe lo que sus agentes están haciendo ahora. Detén la oficina y luego elige el archivo que te dieron para esta versión.",
          officeNewer: "Tu Sandbox Office está en ejecución y esta versión de Munder Difflin no se conectó: una versión más reciente pasó la oficina a su propia imagen. Abre esa versión más reciente para usar tu Sandbox Office."
        }
      },
      startFailed: {
        word: "Se configuró tu Sandbox Office, pero no pudo iniciarse."
      },
      start: {
        reason: {
          lowMemory: "Tu Mac no tiene suficiente memoria libre para iniciarlo. Cierra algunas apps y vuelve a intentarlo.",
          disk: "El disco está lleno. Libera espacio y vuelve a intentarlo.",
          image: "La imagen de la oficina no está en esta computadora. Termina la configuración para volver a cargarla.",
          tool: "No se pudo iniciar la herramienta de contenedores de Apple.",
          port: "Otra cosa en esta computadora está usando el puerto que necesita la oficina.",
          busy: "Algo más está usando tu Sandbox Office: otra copia de Munder Difflin o un paso que sigue en curso. Si continúa así, detén tu Sandbox Office y vuelve a iniciarlo.",
          connectRefused: "La oficina se inició, pero no dejó entrar a la app.",
          stopFailed: "No se pudo detener la oficina. Sigue en ejecución.",
          unknown: "Tu Sandbox Office no se inició."
        },
        keysUnreadable: "Ahora mismo no se pueden leer las claves que tu Sandbox Office guarda en tu Mac. No se reemplazó nada. Vuelve a intentarlo más tarde."
      },
      strip: {
        label: "Configurando tu Sandbox Office",
        step: "Paso {{n}} de 4",
        tip: "Mostrar la configuración"
      }
    },
    move: {
      "in": {
        title: "Mover a {{name}} al sandbox local",
        body: "{{name}} se reinicia dentro del sandbox y conserva su conversación. Si {{name}} está trabajando, primero termina su turno.",
        changes: "{{name}} solo ve la carpeta de su proyecto y su propia carpeta de agente. No puede ver el resto de esta computadora.",
        folder: "Carpeta que {{name}} puede usar",
        change: "Cambiar",
        skills: {
          title: "{{count}} de las habilidades de {{name}} usan herramientas de esta computadora.",
          titleOne: "1 de las habilidades de {{name}} usa herramientas de esta computadora.",
          body: "El sandbox no puede verlas.",
          item: "{{skill}} usa {{tool}}",
          end: "Fallarán hasta que instales esas herramientas dentro del sandbox."
        },
        chrome: {
          title: "Sin Claude in Chrome.",
          body: "Los agentes del sandbox no pueden usar Claude in Chrome. Navegan por la web pública con el navegador integrado.",
          accounts: "Los agentes no pueden iniciar sesión en sitios web en tu nombre. Conecta una cuenta en su lugar.",
          button: "Conexiones",
          quiet: "Los agentes del sandbox no pueden usar Claude in Chrome."
        }
      },
      back: {
        title: "Sacar a {{name}} del sandbox",
        body: "{{name}} se reinicia fuera del sandbox y conserva su conversación. Si {{name}} está trabajando, primero termina su turno.",
        changes: "{{name}} vuelve a ver esta computadora, como antes."
      },
      button: {
        move: "Mover",
        cancel: "Cancelar"
      },
      restart: {
        title: "Reinicia el sandbox para agregar esta carpeta.",
        body: "Está fuera de tu carpeta de proyectos, {{folder}}.",
        others: "{{names}} están en el sandbox ahora. Terminan su turno, se reinician con él y conservan sus conversaciones.",
        othersOne: "{{name}} está en el sandbox ahora. Termina su turno, se reinicia con él y conserva su conversación.",
        go: "Reiniciar y mover"
      }
    },
    folders: {
      section: "Carpetas que ve el sandbox",
      projects: "Carpeta de proyectos. Los agentes con un proyecto dentro entran sin reiniciar.",
      agent: "La carpeta de agente de {{name}}. Se comparte mientras {{name}} está en el sandbox.",
      always: "Siempre",
      usedBy: "Usada por {{names}}",
      unused: "Ningún agente la usa",
      inUse: "Usada por {{names}}. Primero sácalos del sandbox.",
      outside: "Fuera de la carpeta de proyectos. Usada por {{names}}.",
      never: "Tu carpeta de inicio nunca se comparte completa.",
      refused: "No compartida.",
      missing: "No se encontró en esta computadora. No se puede iniciar a {{names}} en el sandbox.",
      missingUnused: "No se encontró en esta computadora.",
      missingChip: "Falta",
      change: "Cambiar",
      removed: "El sandbox ya no puede ver {{path}}.",
      button: {
        allow: "Permitir una carpeta",
        remove: "Quitar acceso",
        chooseAgain: "Volver a elegir",
        cancel: "Cancelar"
      },
      remove: {
        title: "¿Quitar el acceso a {{path}}?",
        body: "El sandbox ya no verá esta carpeta. La carpeta en sí no se modifica."
      },
      restart: {
        title: "¿Reiniciar el sandbox para usar {{folder}}?",
        body: "{{names}} terminan su turno, se reinician con él y conservan sus conversaciones.",
        bodyOne: "{{name}} termina su turno, se reinicia con él y conserva su conversación.",
        left: "El proyecto de {{name}} no está dentro de {{folder}}, así que su carpeta aparece por separado.",
        go: "Reiniciar el sandbox"
      }
    }
  },
  room: {
    tabsLabel: "Vistas del agente",
    tabs: {
      inbox: "Bandeja de entrada",
      tasks: "Tareas",
      terminal: "Terminal",
      history: "Historial"
    },
    stop: "Detener",
    stopTitle: "¿Detener a {{name}}?",
    stopBody: "La sesión termina ahora y el agente sale de la cuadrícula. Sus notas y su rama quedan en el disco. Se conserva cualquier carpeta de trabajo con cambios sin commit.",
    stopped: "{{name}} se detuvo.",
    ide: "IDE",
    noSession: "{{name}} no tiene ninguna sesión en ejecución. Inicia una desde el editor de motor.",
    theOrchestrator: "el orquestador",
    pauseTools: "Pausar herramientas",
    resumeTools: "Reanudar herramientas",
    pauseTitle: "El agente termina la llamada actual y espera hasta que reanudes.",
    pausedToast: "Herramientas en pausa. {{name}} termina la llamada actual y luego espera.",
    resumedToast: "Herramientas reanudadas para {{name}}.",
    stopAfter: "Detener tras este paso",
    stopAfterTitle: "Terminar el paso actual y luego detenerse.",
    stopAfterToast: "{{name}} se detendrá tras este paso.",
    oneOnOne: "1:1",
    oneOnOneTitle: "Tienes toda la atención de {{name}}. {{god}} retiene las entregas hasta que termines el 1:1.",
    heldToast: "1:1 activo. {{god}} no le entrega nada a {{name}} mientras lo mantengas.",
    releasedToast: "1:1 terminado.",
    holdFailed: "No se pudo cambiar la retención.",
    queued: "En cola",
    queuedChip: "en cola · se envía cuando esté libre",
    queueNote: "se envían uno a uno cuando {{name}} esté libre",
    queueNoteQuestion: "se envía cuando respondas la pregunta de {{name}}",
    queueNoteAsleep: "se envía cuando tu Cloud Office despierte",
    sendNow: "Enviar ahora",
    sendNowTitle: "Lo pasa al principio de la cola y quita la pausa. Se escribe en cuanto {{name}} esté libre. Con Guiar llegas a un turno en curso.",
    sendNowIdle: "Enviando a {{name}} ahora.",
    sendNowBusy: "{{name}} está a mitad de un turno. Esto va primero, en cuanto termine el turno. Con Guiar llegas a un turno en curso.",
    sendNowNext: "siguiente, cuando esté libre",
    sendNowCli: "Enviado a la terminal de {{name}}. Se ejecuta en cuanto termine el turno actual.",
    sendNowCliTitle: "Escribe esto ahora en la terminal de {{name}}, antes que el resto de la cola. Si hay un turno en curso, la terminal lo retiene y lo ejecuta después.",
    sendNowSending: "enviando ahora",
    remove: "Quitar de la cola",
    delivered: "entregado",
    placeholder: "Mensaje para {{name}}. Enter envía, Shift Enter para una nueva línea.",
    steerPlaceholder: "Guía a {{name}}. Llega en el próximo turno.",
    modeLabel: "Cómo llega el mensaje al agente",
    send: "Enviar",
    steer: "Guiar",
    steered: "Indicación enviada a {{name}}.",
    steerFailed: "No se pudo guiar. ¿La sesión está en ejecución?",
    hintIdle: "se entrega cuando esté libre",
    hintQueued: "{{n}} en cola",
    hintSteer: "llega en el próximo turno",
    emptyInbox: "Nada todavía. Aquí llegan los mensajes de y para {{name}}, sus preguntas y sus avances.",
    noTranscript: "Este motor no guarda una transcripción que la app pueda leer, así que las respuestas escritas de {{name}} no aparecen aquí. Están en la pestaña Terminal.",
    sys: {
      tool: "Herramienta",
      idle: "Esperando trabajo",
      notice: "Pidió tu atención",
      compactStart: "Compactando el contexto",
      compactDone: "Contexto compactado",
      session: "Sesión iniciada",
      message: "Envió: {{subject}}",
      messageNoSubject: "Envió un mensaje",
      toolOnce: "Se usó {{tool}}",
      toolRun: "Se usó {{tool}} {{count}} veces"
    },
    act: {
      request: "solicitud",
      inform: "aviso",
      propose: "propuesta",
      query: "pregunta",
      agree: "aceptado",
      refuse: "rechazado",
      done: "hecho",
      note: "nota"
    },
    spendOfCap: "{{spend}} de un límite de {{cap}}",
    sessionLine: "en ejecución · reiniciada {{n}} veces",
    sessionRunning: "en ejecución",
    sessionEnded: "terminada",
    sessionLineOnce: "en ejecución · reiniciada una vez",
    copySession: "Copiar el id de sesión para un informe de errores",
    copied: "Copiado",
    compact: "Compactar contexto",
    compactToast: "Compactando a {{name}}. Se conservan la lista de tareas y la última decisión.",
    autosave: "Se guarda automáticamente al salir de un campo.",
    engineNote: "Se aplica la próxima vez que {{name}} se inicie.",
    fullEditor: "Abrir el editor completo",
    folder: "Carpeta",
    branch: "Rama",
    changes: "Cambios",
    openTerminal: "Abrir una terminal aquí",
    terminalFailed: "No se pudo abrir una terminal ahí.",
    openIde: "Abrir en el IDE",
    archive: "Archivar este agente",
    archiveTitle: "¿Archivar a {{name}}?",
    archiveBody: "La sesión termina ahora y el agente sale de la cuadrícula. Sus notas y su rama quedan en el disco. Se conserva cualquier carpeta de trabajo con cambios sin commit.",
    archiveConfirm: "Archivar",
    archived: "Se archivó a {{name}}.",
    waitingToSend: "{{count}} esperando para ir a {{name}}, se envían en cuanto esté libre",
    sendStatus: {
      queued: "En cola",
      sent: "enviado",
      failed: "No entregado",
      dropped: "Retiraste este mensaje"
    },
    showMore: "Mostrar {{count}} líneas más",
    showLess: "Mostrar menos",
    stopAfterArmed: "Se detendrá tras este paso",
    stopAfterArmedTitle: "Listo. Haz clic de nuevo para cancelar y que el agente siga.",
    stopAfterCancelToast: "{{name}} sigue trabajando.",
    restartNeeded: "Cambiar de proveedor requiere reiniciar.",
    restartNow: "Reiniciar ahora",
    restartedToast: "{{name}} se reinició.",
    restartedFresh: "{{name}} se reinició con una sesión nueva. No se encontró su última sesión.",
    restartFailed: "No se pudo reiniciar la sesión.",
    editAgentConfig: "Editar la configuración del agente",
    edit: "Editar",
    editSave: "Guardar",
    editCancel: "Cancelar",
    editAria: "Editar este mensaje en cola",
    dropNone: "Ese arrastre no le pasó ningún archivo a la app. La miniatura de captura de pantalla de macOS no puede hacerlo: la captura se guarda en tu Escritorio, así que arrástrala desde ahí o adjúntala con el clip.",
    showMoreOne: "Mostrar 1 línea más"
  },
  god: {
    office: {
      notReached: "La Cloud Office no responde. Estos son los últimos ajustes que tenía; un cambio espera hasta que vuelva a responder."
    },
    back: "Agentes",
    orchestrator: "Orquestador",
    runs: "Enruta cada mensaje, lleva el tablero y controla el presupuesto y el cortacircuitos.",
    tabsLabel: "Pantalla de {{name}}",
    tab: {
      terminal: "Terminal",
      messages: "Mensajes",
      routing: "Enrutamiento",
      budget: "Presupuesto y cortacircuitos",
      board: "Tablero",
      config: "Configuración"
    },
    ide: "IDE",
    ideTitle: "Abrir el espacio de trabajo en el IDE",
    deliveriesOn: "Entregas activas",
    deliveriesPaused: "Entregas en pausa",
    deliveriesOnTitle: "Los mensajes en cola se escriben a los agentes cuando quedan libres. Haz clic para retener todas las colas.",
    deliveriesPausedTitle: "Todas las colas están retenidas. Haz clic para reanudar las entregas.",
    voice: {
      off: "Hablar",
      connecting: "Conectando",
      listening: "Escuchando",
      responding: "Hablando",
      working: "Trabajando",
      noKey: "Para hablar necesitas tu clave de API de OpenAI, que se usa con la API de voz Realtime. Haz clic para agregarla.",
      keyTitle: "Configurar la voz",
      keyLead: "Hablar con {{name}} funciona con la API de voz Realtime de OpenAI. Necesita una clave de API de OpenAI, que se queda en esta computadora, y OpenAI la cobra por minuto de voz. Es la misma clave que aparece en Agentes y modelos.",
      keyCreate: "Crea una clave en",
      keySaved: "Clave guardada. Ya puedes hablar."
    },
    voiceTitle: {
      off: "Hablar con {{name}}: iniciar la sesión de voz",
      connecting: "Conectando con {{name}}",
      listening: "{{name}} te está escuchando. Haz clic para detener.",
      responding: "{{name}} está hablando. Haz clic para detener.",
      working: "{{name}} está usando una herramienta, micrófono silenciado. Haz clic para detener."
    },
    session: "Sesión",
    noSession: "No hay sesión activa. {{name}} se inicia con la app.",
    terminalElsewhere: "La terminal de {{name}} está abierta en la vista de enfoque.",
    bringBack: "Traerla de vuelta",
    copySession: "Copiar el id de sesión",
    copied: "Copiado",
    copyFailed: "No se pudo copiar",
    textSmaller: "Texto más pequeño",
    textLarger: "Texto más grande",
    textReset: "Restablecer tamaño del texto",
    loading: "Cargando",
    saved: "Guardado",
    saveFailed: "No se pudo guardar",
    act: {
      request: "solicitar",
      inform: "informar",
      propose: "proponer",
      query: "consultar",
      agree: "aceptar",
      refuse: "rechazar",
      done: "hecho",
      note: "nota"
    },
    messages: {
      empty: "Todavía no hay mensajes entre agentes."
    },
    routing: {
      title: "Registro de enrutamiento",
      today: "{{count}} hoy",
      empty: "Aún no se enrutó nada."
    },
    budget: {
      title: "Presupuesto",
      spent: "Gastado hasta ahora",
      spentHint: "Desde que se inició la app, en todos los agentes. Es el mismo total que el cortacircuitos compara con el límite.",
      of: "de {{cap}}",
      noCap: "sin límite",
      none: "ninguno",
      capUsd: "Límite de gasto (USD)",
      capUsdHint: "En todos los agentes y temporales. Vacío significa sin límite.",
      maxTemps: "Máximo de temporales a la vez",
      maxTempsHint: "Agentes de corta duración que el orquestador inicia para un solo trabajo.",
      tempsPerAgent: "Temporales por agente",
      tempsPerAgentHint: "Cuántos temporales puede ejecutar un agente a la vez, de 0 a 4. Con 0, los agentes no pueden iniciar temporales.",
      autoMode: "Modo automático",
      autoOn: "Los agentes actúan por su cuenta y solo preguntan si se bloquean.",
      autoOff: "Los agentes preguntan antes de cada llamada a herramientas.",
      autoHint: "Se aplica la próxima vez que se inicie un agente."
    },
    breaker: {
      title: "Cortacircuitos",
      level: {
        healthy: "Normal",
        steering: "Corrección",
        constrained: "Restricción",
        stopped: "Detención"
      },
      disabled: "Desactivado",
      off: "El cortacircuitos está desactivado. Nada detiene a un agente descontrolado.",
      lineHealthy: "Todos los agentes están dentro de sus límites.",
      lineTripped: "Saltó con {{name}}, estado: {{level}}",
      enabled: "Cortacircuitos",
      enabledHint: "Vigila a cada agente para detectar bucles, ráfagas de errores y gasto descontrolado.",
      velocity: "Velocidad de tokens",
      velocityNow: "{{now}} por minuto, de {{limit}}",
      velocityLimit: "Límite de velocidad de tokens",
      velocityLimitHint: "Tokens de salida por minuto, en todo el equipo, antes de una corrección.",
      repeated: "Límite de herramienta repetida",
      repeatedHint: "Llamadas iguales seguidas antes de una corrección",
      errors: "Límite de ráfaga de errores",
      errorsHint: "Errores seguidos antes de una restricción",
      hardStop: "Detención forzosa",
      hardStopHint: "Permite que el cortacircuitos detenga a un agente por completo. Si está desactivado, solo corrige y restringe.",
      lastAction: "Última acción",
      none: "Ninguna todavía",
      ladder: "Normal, corrección, restricción, detención. Una corrección le pide al agente que resuma y cambie de enfoque. La restricción recorta su presupuesto. La detención lo para."
    },
    board: {
      title: "Tablero",
      scribe: "Solo {{name}} escribe aquí",
      empty: "El tablero está vacío. {{name}} lo completa a medida que empieza el trabajo.",
      copyPath: "Copiar la ruta del tablero",
      propose: "Proponer un cambio",
      proposeHint: "Le llega a {{name}} como propuesta. Solo {{name}} edita el tablero.",
      proposePlaceholder: "Qué debería cambiar en el tablero, y por qué",
      send: "Enviar propuesta",
      sent: "Propuesta enviada a {{name}}"
    },
    config: {
      title: "Orquestador",
      chordTitle: "Abre y cierra esta pestaña",
      name: "Nombre",
      role: "Rol",
      roleHint: "Se guarda al salir del campo. La próxima sesión lo lee.",
      provider: "Proveedor",
      model: "Modelo",
      apply: "Aplicar",
      engineHint: "Se aplica la próxima vez que {{name}} se inicie.",
      mayStart: "Puede iniciar temporales por su cuenta",
      mayStartHint: "Un temporal hace un trabajo y luego se elimina. Si está desactivado, solo tú los inicias.",
      mayAddLasting: "Puede agregar agentes permanentes por su cuenta",
      mayAddLastingHint: "Activado salvo que lo desactives. Mientras esté desactivado, sus solicitudes esperan. Cada agente que agregue aparece en tu bandeja de entrada.",
      workspace: "Espacio de trabajo",
      folder: "Carpeta",
      home: "Raíz del espacio de trabajo",
      noHome: "sin definir",
      copyPath: "Copiar la ruta",
      runningNow: "En ejecución ahora",
      cliDefault: "Predeterminado de la CLI",
      noSessionYet: "ninguna todavía",
      reach: "Canales",
      exportTitle: "Compartir como archivo",
      exportHint: "Guarda a {{name}} como archivo de agente: rol, motor, servidores, habilidades y lo demás que elijas. Cualquiera puede crear un agente a partir de él.",
      "export": "Exportar agente",
      slack: "Slack",
      slackOn: "Conectado, {{channel}}, {{way}}",
      slackOff: "Desactivado",
      webhooks: "Webhooks",
      webhooksCount: "{{count}}, {{on}} activos",
      automations: "Automatizaciones",
      team: "Equipo",
      connections: "Integraciones",
      restartCommand: "Comando de reinicio",
      restartCommandHint: "Lo que se ejecuta cuando haces clic en Reiniciar y cuando se inicia la app. Edítalo para agregar tus propios flags. Al elegir un proveedor o modelo, se reescribe desde cero. Si el proveedor no cambia, la última conversación se retoma sobre este comando.",
      copyCommand: "Copiar el comando",
      restart: "Reiniciar a {{name}}",
      restarting: "Reiniciando…",
      restartHint: "Termina la sesión en curso e inicia este comando en la misma terminal.",
      restartApplies: "Primero aplica el proveedor y el modelo de arriba, luego reinicia.",
      slackOnAny: "Conectado, cualquier canal, {{way}}"
    }
  },
  onboarding: {
    step: "Paso {{n}} de {{total}}",
    back: "Atrás",
    "continue": "Continuar",
    join: {
      title: "Inicia sesión y únete a tu equipo",
      codeLabel: "Código de invitación",
      codePlaceholder: "XXXX-XXXX",
      noCode: "¿No tienes código? Tu administrador puede generar uno en la página de miembros de la consola.",
      secondMachine: "Ya tengo un puesto; esta es una máquina nueva",
      teamPageOpened: "La página de tu equipo está abierta en tu navegador. Consigue ahí un código para esta máquina y escríbelo arriba. Tu puesto pasa a esta máquina, y la máquina que lo tiene ahora sale del equipo.",
      checking: "Comprobando",
      retry: "Reintentar",
      error: {
        invalid: "Ese código no es válido. Confírmalo con quien te invitó.",
        used: "Este código ya se usó.",
        expired: "Este código expiró. Pídele uno nuevo a tu administrador.",
        certificate: "Munder Difflin no pudo verificar la conexión segura con nuestro servidor. Revisa la fecha y la hora de esta computadora. Si son correctas, pide a quien administre tu red o tu software de seguridad que permita {{host}} y vuelve a intentarlo.",
        offline: "Sin internet. Revisa tu conexión y vuelve a intentarlo.",
        refused: "El servidor de tu equipo rechazó este código. Consulta con quien te invitó.",
        signin: "No se completó el inicio de sesión. Vuelve a iniciar sesión con tu navegador."
      },
      signin: {
        accountNote: "Al unirte, se crea una cuenta para ti con el proveedor de inicio de sesión de tu equipo. Tu clave privada nunca sale de esta máquina."
      },
      identity: {
        lead: "Creando la identidad de esta máquina y registrándola en tu equipo. Tardará un momento.",
        yourTeam: "tu equipo",
        keys: "Creando tus claves en esta máquina",
        registering: "Registrando en {{org}}",
        checking: "Comprobando quién está en tu equipo",
        privateKeyNote: "Tu clave privada nunca sale de esta máquina. Ni siquiera nosotros podemos leer tus mensajes.",
        keyringUnavailable: "El llavero de tu sistema no está disponible, así que no crearemos una clave que no podamos proteger. La mensajería del equipo queda en pausa hasta que se restablezca. No se pierde nada de esta máquina y, si el llavero no se puede recuperar, puedes volver a unirte como una máquina nueva.",
        keyringNotEncrypting: "El único llavero de esta máquina guarda los secretos con una clave compartida, lo cual no es cifrado, así que no pondremos ahí tu clave privada. La mensajería del equipo queda en pausa hasta que haya un llavero de verdad. Si no es posible, puedes volver a unirte como una máquina nueva."
      },
      joined: {
        title: "Ya estás dentro.",
        sub: "Ahora formas parte de {{org}}."
      },
      isLicenseKey: "Esa es una clave de licencia, no un código de invitación.",
      useLicenseKey: "Configurar por mi cuenta",
      codeTitle: "Escribe tu código de invitación",
      codeLead: "Ya iniciaste sesión. Escribe el código de invitación que te envió tu administrador."
    },
    signin: {
      lead: "Inicia sesión con tu navegador. Esta pantalla avanzará sola cuando termines.",
      leadTeam: "Primero inicia sesión con tu navegador. Después viene el código de invitación.",
      open: "Abrir el navegador para iniciar sesión",
      linkLabel: "O abre este enlace en cualquier navegador",
      linkWait: "Generando tu enlace",
      copy: "Copiar",
      copied: "Copiado",
      codeLabel: "Código del navegador",
      codePlaceholder: "Pega el código o el enlace completo",
      use: "Usar este código",
      waiting: "Esperando a que inicies sesión. Esta pantalla avanzará sola.",
      finishing: "Terminando de iniciar sesión",
      expired: "Se agotó el tiempo de este enlace. Haz clic en el botón para obtener uno nuevo.",
      inTitle: "Ya iniciaste sesión",
      inAs: "Iniciaste sesión como {{email}}.",
      inNoName: "Esta máquina tiene la sesión iniciada en tu cuenta.",
      inTeam: "Ya iniciaste sesión en el navegador. Después viene el código de invitación.",
      another: "Usar otra cuenta",
      anotherConfirm: "Vuelve a hacer clic para cerrar la sesión de {{org}} en esta máquina",
      again: "Volver a iniciar sesión",
      againLead: "Un inicio de sesión sirve para un solo intento y durante poco tiempo. Inicia sesión una vez más para continuar.",
      keyAddedTitle: "Se añadió tu clave PRO",
      keyAddedLead: "Esta cuenta tiene una clave PRO. Ya está activa en esta máquina.",
      keyLabel: "Tu clave",
      keyFailedTitle: "No se añadió tu clave PRO",
      keyFailedLead: "Ya iniciaste sesión. La configuración continúa sin la clave.",
      keyUsedLead: "Tu clave PRO está activa en otra instalación. Abre los ajustes de licencia para moverla aquí y vuelve a iniciar sesión.",
      keyRefusedLead: "Has iniciado sesión, pero no se pudo activar aquí la clave PRO de tu cuenta. Revísala en los ajustes de licencia o continúa con acceso gratuito.",
      keyOtherAccountLead: "Este ordenador está vinculado a otra cuenta de Munder Difflin. Inicia sesión en esa cuenta en el sitio web y mueve su licencia. Después, inicia sesión de nuevo aquí.",
      licenceSettings: "Abrir ajustes de licencia",
      continueFree: "Continuar con acceso gratuito",
      signInAgain: "Volver a iniciar sesión"
    },
    workspace: {
      title: "Ponle nombre a tu espacio de trabajo",
      lead: "Todo lo que hacen tus agentes vive en una carpeta de esta máquina: su trabajo, su memoria, sus tareas y su historial.",
      forOrg: "Configurando para {{org}}",
      name: "Nombre del espacio de trabajo",
      folder: "Carpeta",
      browse: "Examinar",
      hint: "Una opción predeterminada razonable. Puedes cambiar cualquiera de los dos más tarde en Ajustes.",
      readAs: "¿Tienes perfil técnico o no técnico?",
      plain: "No técnico",
      plainDesc: "Roles, tareas y lo que requiere tu atención, en palabras sencillas. Los IDs y las rutas siguen a un clic.",
      technical: "Técnico",
      technicalDesc: "IDs de modelo, IDs de sesión y rutas completas, a la vista.",
      engine: "Motor de {{godName}}",
      engineHint: "El motor de IA que ejecuta a {{godName}}. Otros agentes pueden usar uno distinto más adelante.",
      model: "Modelo",
      avail: {
        installed: "Instalado",
        installs: "Se instala al primer inicio",
        missing: "No instalado"
      },
      engineMissing: "{{label}} no está instalado en esta computadora y la app no tiene un instalador para él. Instálalo primero y vuelve a comprobar, o elige Claude Code, que se instala solo en el primer inicio.",
      checkAgain: "Volver a comprobar",
      installDocs: "Instrucciones de instalación",
      errFolder: "Primero ponle un nombre al espacio de trabajo.",
      errCreate: "No se pudo crear la carpeta del espacio de trabajo.",
      later: "Los repositorios, las notificaciones y la opción de mantener la máquina despierta están en Ajustes cuando abras el espacio de trabajo.",
      readAsHint: "Esto cambia las palabras, nunca lo que puedes hacer. Ambas respuestas muestran los mismos datos y los mismos controles.",
      errSpace: "El nombre de una carpeta no puede tener espacios.",
      useSuggestion: "Usar {{suggestion}}"
    },
    team: {
      title: "Conoce a tu orquestador",
      lead: "{{godName}} es el único agente que empieza contigo y dirige la oficina. Contrata más desde el espacio de trabajo cuando quieras.",
      orchestrator: "orquestador",
      orchestratorLine: "Enruta cada mensaje, mantiene el tablero y se encarga del presupuesto y del disyuntor.",
      firstAgentLine: "Tu primer agente. Dale un rol ahora, o deja que {{godName}} le dé instrucciones a partir de tu primera tarea.",
      change: "Cambiar",
      open: "Abrir el espacio de trabajo",
      opening: "Abriendo"
    },
    orchestrator: {
      title: "Conoce a tu orquestador",
      lead: "Un agente dirige a los demás. Todo lo que hace tu equipo pasa por él, así que es el que vale la pena configurar a mano.",
      factRoute: "Enruta cada mensaje entre tú y tus agentes, y entre los propios agentes.",
      factBoard: "Mantiene el tablero de tareas, reparte el trabajo y persigue lo que se atasque.",
      factBudget: "Se encarga del presupuesto y del disyuntor, para que nada se dispare con tu dinero.",
      nameLabel: "¿Cómo quieres llamarlo?",
      nameHint: "A partir de ahora este es su nombre, en lugar de {{current}}. Tus compañeros de equipo lo ven en cada mensaje que envía, así que no puede usarlo nadie más en tu organización.",
      command: "Comando",
      commandHint: "El comando que inicia tu motor. Se ejecuta en esta máquina tal como lo escribes.",
      noInbox: "{{label}} no puede recibir mensajes de tus otros agentes, así que un orquestador en ese motor puede repartir trabajo pero nunca recibir respuesta. Elige otro motor, salvo que sepas que quieres esto."
    },
    entry: {
      title: "¿Cómo vas a usar Munder Difflin?",
      lead: "Configúralo para ti o con tu equipo. Puedes cambiar de opinión más adelante.",
      teamTitle: "Con mi equipo",
      teamDesc: "Tus agentes pasan trabajo a los agentes de tus compañeros de equipo, y tú apruebas lo que cruza.",
      teamNeed: "Necesitas el código de invitación que te envió tu administrador.",
      soloTitle: "Por mi cuenta",
      soloDesc: "Todo se ejecuta en esta máquina. Sin compañeros de equipo, sin cerebro compartido.",
      soloNeed: "Necesitas una dirección de correo para iniciar sesión.",
      backToClassic: "Volver a Classic",
      wallTitle: "Crea una cuenta para seguir trabajando",
      wallLead: "Esta actualización necesita una cuenta. Basta con una gratuita. Tus agentes, su memoria y tus archivos se quedan en esta máquina. No se sube nada, no se borra nada, y todo sigue aquí cuando vuelvas a entrar.",
      wallSame: "¿Ya tienes una clave PRO o una invitación de equipo? Usa las mismas dos opciones de arriba.",
      wallCertificate: "Munder Difflin no pudo verificar la conexión segura con nuestro servidor. Revisa la fecha y la hora de esta computadora. Si son correctas, pide a quien administre tu red o tu software de seguridad que permita {{host}} y vuelve a intentarlo. Tu trabajo está a salvo en esta máquina.",
      wallOffline: "Para iniciar sesión necesitas internet. Tu trabajo está a salvo en esta máquina. Vuelve a conectarte e inténtalo de nuevo."
    },
    license: {
      title: "Escribe tu clave de licencia",
      lead: "La clave venía con tu plan Solo. Activa esta máquina.",
      label: "Clave de licencia",
      whereIsIt: "Tu clave está en tu consola y en el recibo de tu plan.",
      openConsole: "Abrir mi consola",
      activate: "Activar",
      checking: "Comprobando",
      retry: "Reintentar",
      active: {
        title: "Tu plan está activo",
        sub: "Esta máquina tiene licencia. Ahora configura el espacio de trabajo donde trabajan tus agentes."
      },
      problem: {
        empty: "Escribe la clave de licencia que aparece en tu consola.",
        "looks-like-invite": "Ese es un código de invitación de equipo. Vuelve atrás y elige unirte a un equipo.",
        "wrong-prefix": "Una clave de licencia empieza por MDS. Comprueba que la copiaste completa.",
        "wrong-length": "Una clave de licencia tiene quince caracteres después de MDS. Comprueba que la copiaste completa.",
        "bad-character": "Esa clave tiene un carácter que ninguna clave de licencia usa. Compárala con tu consola.",
        "bad-checksum": "Esa clave tiene un error de escritura. Compárala con tu consola."
      },
      error: {
        invalid: "El servidor no reconoce esa clave.",
        used: "Esa clave ya está activa en otra máquina. Libérala en tu consola y vuelve a intentarlo.",
        expired: "Ese plan terminó. Compra un mes o un año en tu consola y esta clave volverá a funcionar.",
        certificate: "Munder Difflin no pudo verificar la conexión segura con nuestro servidor. Revisa la fecha y la hora de esta computadora. Si son correctas, pide a quien administre tu red o tu software de seguridad que permita {{host}} y vuelve a intentarlo.",
        offline: "No se pudo conectar con el servidor. Revisa tu conexión y vuelve a intentarlo.",
        refused: "El servidor rechazó esa clave.",
        unavailable: "Esta versión aún no puede activar claves. Actualiza la app desde Versión y actualizaciones y vuelve a intentarlo.",
        server: "Nuestro servidor tuvo un problema al añadir tu clave PRO. Intenta iniciar sesión de nuevo en un minuto.",
        unauthorized: "No pudimos verificar esta instalación. Inicia sesión de nuevo.",
        inactive: "Tu licencia PRO no está activa. Revisa el pago en Cuenta > Licencia.",
        forbidden: "Esta instalación no puede activar esa licencia PRO. Revisa Cuenta > Licencia o contacta con soporte.",
        other_account: "Este ordenador ya tiene la licencia de otra cuenta."
      }
    },
    theme: {
      kicker: "Donde viven tus agentes",
      title: "Elige una simulación.",
      titleMark: "simulación",
      lead: "Esta es una simulación en la que viven tus agentes. Las simulaciones son deterministas. Más adelante puedes diseñar una simulación propia para tus agentes.",
      fine: "Puedes cambiarla cuando quieras en Ajustes.",
      picked: "Elegida",
      orchestratorLabel: "Orquestador",
      selected: "{{name}} seleccionado",
      office: "Munder Difflin",
      description: {
        office: "Un lugar familiar para avanzar.",
        "wizard-school": "Un poco de magia para tu próxima gran idea.",
        "open-seas": "Traza el rumbo con tu tripulación.",
        playroom: "Grandes ideas. Pequeños juguetes.",
        "neon-district": "Crea algo al caer la noche.",
        "executive-wing": "Pon en marcha tu próximo plan.",
        "hacker-house": "Siéntete como en casa. Lanza algo."
      },
      minimal: {
        name: "Minimalista",
        line: "¿Prefieres algo minimalista? Esto te ayudará.",
        detail: "Sin oficina, solo el trabajo, los tokens, las preguntas y las tareas de tus agentes en un solo panel."
      }
    }
  },
  workspace: {
    title: "Espacio de trabajo",
    close: "Cerrar",
    lead: "Todo lo que hacen tus agentes vive en una carpeta de esta máquina. Cambia a otro espacio de trabajo, abre uno desde el disco o empieza uno nuevo. Al cambiar, la app se recarga.",
    current: "Actual",
    recent: "Recientes",
    "switch": "Cambiar",
    opening: "Abriendo {{name}}. La app se recargará.",
    openAnother: "Abrir otro",
    createNew: "Crear nuevo",
    note: "Ambos te llevan a elegir una carpeta: una vacía inicia un espacio de trabajo nuevo, y una que ya tiene uno lo abre.",
    errOpen: "No se pudo abrir esa carpeta."
  },
  bundles: {
    title: "Otorgar un paquete de rol",
    sub: "Con un clic, un agente recibe todo lo que su rol necesita. Ajústalo después en Capacidades.",
    pickAgent: "Agente",
    pickBundle: "Paquete",
    noAgents: "Primero añade un agente.",
    grant: "Otorgar",
    grantTo: "Otorgar a {{name}}",
    willGrant: "{{count}} servidores MCP por otorgar, {{already}} ya activados.",
    nothingToGrant: "Nada que otorgar: los servidores MCP solo llegan a Claude Code.",
    granted: "Se otorgó a {{name}}: {{list}}.",
    nothingNew: "{{name}} ya tenía todos los servidores MCP de este paquete.",
    failed: "No se pudo otorgar el paquete a {{name}}.",
    openAgent: "Abrir",
    alreadyHas: "ya activado para este agente",
    skillsNote: "Las habilidades vienen con la app y están en todos los agentes desde su próximo inicio; no hay nada que otorgar.",
    toolsNote: "Las herramientas dependen de esta máquina. Revísalas en Ajustes, Requisitos previos.",
    designer: {
      label: "Diseño",
      blurb: "Diseño de principio a fin: referencias, documentación y archivos del espacio de trabajo."
    },
    "software-engineer": {
      label: "Ingeniería de software",
      blurb: "El conjunto técnico completo: código, git, GitHub, documentación, una base de datos y una habilidad de auditoría."
    },
    "product-manager": {
      label: "Gestión de producto",
      blurb: "Incidencias, correo y calendario, búsqueda web y los rangos de fechas para las revisiones."
    },
    "frontend-developer": {
      label: "Desarrollo frontend",
      blurb: "Trabajo de UI y UX con documentación de frameworks, el repositorio y GitHub para estar al día del código abierto."
    },
    "founders-office": {
      label: "Asistente · Oficina de fundadores",
      blurb: "Conectores y la máquina: correo, calendario, búsqueda, archivos y las integraciones de la app."
    },
    "community-manager": {
      label: "Gestión de comunidad",
      blurb: "Lee la web, el correo y GitHub, con hoy, ayer y la semana a mano."
    },
    "growth-hacker": {
      label: "Growth hacking",
      blurb: "Búsqueda, la web y la base de datos, con los periodos móviles con los que se mide el crecimiento."
    },
    "demand-generation": {
      label: "Generación de demanda",
      blurb: "Ventas: búsqueda, la web, correo y calendario, la base de datos y los rangos de mes y trimestre."
    },
    "cold-outreach": {
      label: "Prospección en frío",
      blurb: "Encuentra personas y les escribe: búsqueda, la web, correo y calendario."
    },
    cfo: {
      label: "CFO",
      blurb: "Finanzas: la base de datos, correo y calendario, y todos los rangos de mes, trimestre y año."
    },
    legal: {
      label: "Legal",
      blurb: "Lee y razona: la web, búsqueda, archivos del espacio de trabajo y los rangos anuales."
    },
    includes: "Qué incluye {{role}}",
    counts: "{{mcp}} servidores, {{skills}} habilidades, {{tools}} herramientas",
    thisGrant: "Lo que se otorga",
    toAdd: "Servidores por añadir",
    alreadyOn: "Ya activados",
    mcpNote: "La parte que escribe este botón. Cada servidor se activa solo para este agente, y puedes ajustarlo en Capacidades."
  },
  prereq: {
    title: "Requisitos previos",
    confirm: "Hace comprobaciones locales de versiones y rutas en esta máquina; nada sale de ella.",
    check: "Comprobar ahora",
    checking: "Comprobando",
    recheck: "Volver a comprobar",
    office: {
      confirm: "Comprueba qué herramientas tiene tu {{office}}. No cambia nada.",
      summary: "Se encontraron {{found}} de {{total}} en tu {{office}}",
      foot: "Si falta una herramienta en tu {{office}}, nos toca arreglarlo a nosotros: escríbenos a support@harnessmd.com.",
      noAnswer: "Tu {{office}} no respondió a esta comprobación. Vuelve a intentarlo más tarde; si sigue así, escríbenos a support@harnessmd.com."
    },
    summary: "Se encontraron {{found}} de {{total}}",
    found: "Encontrado",
    missing: "No encontrado",
    copied: "Copiado",
    docs: "Docs",
    kind: {
      prerequisite: "Requisitos previos",
      memory: "Capa de memoria",
      engine: "Motores de agentes"
    }
  },
  skills: {
    modeLabel: "Instaladas o explorar",
    installed: "Instaladas",
    browse: "Explorar",
    search: "Buscar habilidades",
    category: "Categoría",
    publisher: "Editor",
    allCategories: "Todas las categorías",
    allPublishers: "Todos los editores",
    refresh: "Actualizar",
    scanning: "Analizando esta máquina",
    none: "Aún no hay habilidades instaladas.",
    noMatch: "No hay coincidencias.",
    loadingCatalog: "Cargando el catálogo",
    cachedCopy: "Mostrando una copia en caché: {{error}}",
    count: "{{count}} habilidades.",
    countShown: "{{count}} habilidades; se muestran las primeras {{shown}}.",
    installNote: "Instalar pone la habilidad en la carpeta de habilidades de Claude Code de esta máquina; todos sus agentes pueden usarla desde su próximo inicio.",
    install: "Instalar",
    installing: "Instalando",
    installedToast: "Se instaló {{name}}.",
    installFailed: "No se pudo instalar la habilidad.",
    learnMore: "Más información",
    openFolder: "Abrir carpeta",
    shipsWithApp: "Viene con la app.",
    remove: "Eliminar",
    removeTitle: "¿Eliminar {{name}}?",
    removeBody: "Borra la carpeta de la habilidad de esta máquina. Los agentes la pierden en su próximo inicio.",
    removedToast: "Se eliminó {{name}}.",
    removeFailed: "No se pudo eliminar la habilidad."
  },
  conn: {
    sub: "Endpoints REST a los que tus agentes acceden a través de la app. La clave se queda en la app.",
    add: "Añadir conexión",
    addKind: "Añadir {{kind}}",
    loading: "Cargando",
    empty: "Una conexión es una API REST a la que tus agentes acceden a través de la app. La clave se guarda en el almacén cifrado y nunca llega a ningún agente.",
    countLine: "{{count}} conexiones, {{usable}} listas para los agentes.",
    label: "Etiqueta",
    id: "ID",
    baseUrl: "URL base",
    baseUrlFixed: "La define la plantilla de {{kind}}.",
    auth: "Autenticación",
    authFixed: "La define la plantilla.",
    authKind: {
      none: "Ninguna (API pública)",
      bearer: "Token Bearer",
      header: "Encabezado personalizado",
      github: "GitHub",
      prefix: "Encabezado con prefijo",
      query: "Parámetro de consulta",
      basic: "HTTP básica"
    },
    header: "Nombre del encabezado",
    secret: "Secreto",
    secretNote: "Solo escritura: se guarda en el almacén cifrado y no se vuelve a mostrar.",
    secretKeep: "Ya hay una clave guardada. Deja el campo en blanco para conservarla o pega una nueva para reemplazarla.",
    enabled: "Activada",
    enabledHint: "Todos los agentes pueden acceder a una conexión activada en cuanto se guarda su clave.",
    test: "Probar",
    ok: "Conectado",
    okStatus: "Conectado ({{status}})",
    fail: "Error: {{error}}",
    testFailed: "La prueba no se ejecutó.",
    edit: "Editar",
    remove: "Eliminar",
    removeTitle: "¿Eliminar {{label}}?",
    removeBody: "Los agentes pierden esta conexión de inmediato. La clave guardada se borra con ella.",
    removed: "Se eliminó {{label}}.",
    removeFailed: "No se pudo eliminar la conexión.",
    added: "Se añadió {{label}}.",
    updated: "Se actualizó {{label}}.",
    saveFailed: "No se pudo guardar la conexión.",
    errLabel: "Ponle una etiqueta a la conexión.",
    errUrl: "La URL base debe empezar por https:// (o http://localhost).",
    errHeader: "El nombre del encabezado solo puede tener letras, dígitos y guiones.",
    pickTitle: "Elige un servicio",
    pickSub: "Cada plantilla completa la URL base y el tipo de autenticación. API REST personalizada es para todo lo demás.",
    pickFoot: "Puedes cambiar todos los campos en la siguiente pantalla.",
    youChooseUrl: "Tú indicas la URL base",
    kind: {
      github: "API de GitHub",
      "custom-rest": "API REST personalizada",
      git: "Repositorios Git"
    },
    pick: {
      git: "Permite que esta oficina clone repositorios privados y que sus agentes hagan pull y push. Para llamadas a la API de GitHub, elige API de GitHub."
    },
    authWhy: {
      none: "No se añade nada a la solicitud. Para una API que no necesita clave.",
      bearer: "Envía Authorization: Bearer y tu clave. Es el formato más común; lo usan Stripe, Notion y Sentry.",
      header: "Envía solo tu clave en un encabezado con el nombre que elijas. Elige esta opción cuando la documentación muestre un encabezado sin ninguna palabra delante de la clave. Si la documentación te da un ID y un secreto, elige HTTP básica.",
      prefix: "Envía una palabra y luego tu clave en un encabezado con el nombre que elijas. Elige esta opción cuando la documentación muestre Token, ApiKey o SSWS delante de la clave.",
      query: "Envía tu clave como parámetro de consulta en cada URL. Es habitual en API de clima, noticias y mapas.",
      basic: "Envía un usuario y tu clave como HTTP básica. Atlassian, Twilio y Mailgun reciben así un correo y un token.",
      github: "Envía Authorization: Bearer y tu token, con los dos encabezados que espera la API REST de GitHub."
    },
    headerHint: "El nombre del encabezado según la documentación de tu proveedor. Letras, dígitos y guiones.",
    prefix: "Palabra de prefijo",
    prefixHint: "Una sola palabra. El espacio antes de tu clave se añade automáticamente.",
    param: "Parámetro de consulta",
    paramHint: "El nombre del parámetro según la documentación de tu proveedor.",
    user: "Usuario",
    userHint: "La mitad izquierda del par, normalmente un correo. Tu clave es la mitad derecha y se queda en el almacén cifrado.",
    probe: "Ruta de prueba",
    probeHint: "Opcional. Una ruta de solo lectura dentro de la URL base a la que llama Probar, como plans?count=1. Déjala en blanco para probar la propia URL base.",
    keyRejected: "Clave rechazada ({{status}}). Revisa la clave y, si usas HTTP básica, el usuario.",
    pathNotFound: "Se llegó al servicio, pero no se encontró la ruta de prueba (404). Define una ruta de prueba para comprobar la clave.",
    sends: "Qué se envía",
    sendsNothing: "No se añade nada a la solicitud.",
    sendsMasked: "Los asteriscos ocupan el lugar de tu clave. La clave en sí no se vuelve a mostrar.",
    docs: "Documentación de {{kind}}",
    errPrefix: "El prefijo es una sola palabra de letras, dígitos o guiones.",
    errParam: "El nombre del parámetro solo puede tener letras, dígitos, puntos, guiones bajos y guiones.",
    errUser: "Indica el usuario del par, sin dos puntos.",
    errDuplicate: "Ya hay una conexión con ese ID. Cambia la etiqueta.",
    emptyTitle: "Aún no hay conexiones",
    step1: "Haz clic en Añadir conexión.",
    step2: "Elige tu servicio, o API REST personalizada para cualquier otra cosa.",
    step3: "Pega la clave, guarda y luego haz clic en Probar para ver la respuesta de la API."
  },
  limits: {
    title: "Límites de uso",
    md: {
      plan: "Gratis",
      month: "Este mes",
      usedOf: "{{used}} de {{tokens}} tokens",
      resets: "Se renueva el {{date}}",
      tip: "Tokens gratis de Munder Difflin este mes: {{pct}}% usado",
      topup: "Recarga: {{tokens}} tokens por {{price}}",
      topupTip: "Un pago, sin suscripción: el uso de este mes vuelve a 0 y su límite pasa a {{tokens}} tokens. La cuota gratuita vuelve en el siguiente reinicio mensual. Abre nuestra web."
    },
    chipNone: "Límites",
    checking: "Comprobando",
    checkNow: "Comprobar ahora",
    checkNowTip: "Comprobar ahora. Se consulta a cada motor como máximo cada 5 minutos.",
    upToAge: "Datos de hasta hace {{time}}",
    ageTag: "hace {{time}}",
    asOf: "Datos de hace {{time}}",
    minutes: "{{m}} min",
    hours: "{{h}} h {{m}} min",
    tabLocal: "Oficina local",
    tabCloud: "Cloud Office",
    h5: "5 horas",
    weekly: "Semanal",
    weeklyLimit: "Límite semanal",
    h5Limit: "Límite de 5 h",
    weeklyCredits: "Créditos semanales",
    used: "{{pct}}% usado",
    left: "{{pct}}% restante",
    noReading: "Aún sin datos",
    notInstalled: "No instalado",
    chipUnit: "La barra superior muestra el porcentaje usado cuando hay datos de cuota.",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "Se restablece en {{m}} min",
    resetsIn: "Se restablece en {{h}} h {{m}} min",
    resetsOn: "Se restablece: {{day}} {{time}}",
    resetPassed: "Se restableció a las {{time}}. No hay datos nuevos desde entonces.",
    near: "Cerca del límite",
    reached: "Límite alcanzado",
    notUpdated: "Sin actualizar",
    notAvailable: "No disponible",
    inTerminal: "En la terminal",
    whyAntigravityTerminal: "Ejecuta /usage en la terminal de Antigravity para ver tus cuotas y cuándo se restablecen.",
    whyOpencode: "OpenCode no le da a la app límites que leer. En OpenCode Go, consúltalos en su consola.",
    notInstalledOffice: "{{engine}} no está instalado en tu {{office}}.",
    notInstalledHere: "{{engine}} no está instalado en esta computadora.",
    apiKeyNoLimits: "{{engine}} usa una sesión con clave de API, que no tiene límites de plan.",
    planApiKey: "Clave de API",
    grokNone: "Grok Build no se ha ejecutado desde que se abrió la app. Sus datos aparecen después de la próxima ejecución.",
    grokNotRead: "La app no puede leer los límites de esta versión de Grok Build.",
    upToAgeMost: "La mayoría de los datos son de hasta hace {{time}}",
    planNoteHere: "El plan es el de la sesión de esta computadora. Un agente con otra sesión puede tener otro.",
    planNoteOffice: "El plan es el de la sesión de esta oficina. Un agente con otra sesión puede tener otro.",
    lastSeenRunning: "Último dato mientras se ejecutaba {{engine}}",
    creditNote: "Uso semanal de créditos",
    loading: "Leyendo tus límites. Puede tardar un poco.",
    readFailed: "No se pudieron leer los límites en este momento.",
    noLimits: "{{engine}} no informó ningún límite.",
    claudeNone: "Ningún agente de Claude Code ha respondido desde que se abrió la app. Los medidores se llenan después de la próxima respuesta.",
    failedOld: "No se pudo leer {{engine}} en este momento. Estos datos son de hace {{time}}.",
    failedNone: "No se pudo leer {{engine}} en este momento.",
    failedRetry: "Comprobar ahora vuelve a intentarlo, como máximo cada 5 minutos.",
    notReadYet: "Aún no hay datos de {{engine}}.",
    officeNotRead: "No se pudo conectar con tu {{office}} en este momento.",
    officeNotReadWhy: "Puede estar fuera de alcance o tener una versión anterior. Sus datos aparecerán cuando responda.",
    foot: "Los datos de Claude Code y Codex llegan mientras sus agentes trabajan, y los de Grok Build mientras se ejecuta. Antigravity se lee cuando abres este panel, como máximo cada 5 minutos.",
    fromAgent: "De la última respuesta de {{agent}}",
    askedEngine: "La app consultó a {{engine}}",
    chipAria: "Límites de uso. El más cercano a su límite: {{engine}}, {{window}} al {{pct}} por ciento. {{reset}}",
    cellTip: "{{engine}}, {{window}}: {{pct}}% usado. {{reset}}",
    showInBar: "Mostrar en la barra superior",
    show: "Mostrar",
    engines: "Motores",
    office: "Oficina",
    lookAll: "Todos los motores",
    lookClosest: "Solo el más cercano",
    lookIcon: "Solo el icono",
    officeLocal: "Local",
    officeCloud: "Cloud",
    officeBoth: "Ambas"
  },
  chrome: {
    depth: "Lo que ve esta persona",
    depthTip: "Lo que ve esta persona. Sigue la respuesta técnica o no técnica de la configuración inicial.",
    simple: "Sencillo",
    technical: "Técnico",
    connected: "Conectado",
    reconnecting: "Reconectando",
    connectionTip: "Tu conexión con el equipo. Abre la pantalla Equipo.",
    windowMenu: "Menú",
    themeLight: "Tema claro",
    themeDark: "Tema oscuro",
    settings: "Ajustes",
    version: "Versión {{version}}. Haz clic para buscar actualizaciones",
    update: {
      downloading: "Descargando {{pct}}%",
      restart: "v{{version}}, reiniciar",
      update: "v{{version}}, actualizar",
      download: "v{{version}}, descargar",
      checking: "Comprobando",
      failed: "Error al buscar actualizaciones",
      latest: "Al día"
    },
    latestToast: "Tienes la última versión, v{{version}}. Comprobado hace un momento.",
    startedTitle: "v{{version}} se está descargando en tu navegador",
    startedBody: "Cuando termine, cierra esta app e instala la nueva versión encima de la actual. Ábrela y elige el mismo proyecto. Tus agentes, la memoria y los ajustes se quedan donde están.",
    startedOn: "En {{os}}",
    gotIt: "Entendido"
  },
  notice: {
    updateDownloaded: "Actualización v{{version}} descargada",
    restartToUpdate: "Reiniciar para actualizar",
    updateAvailable: "Ya está disponible v{{version}}",
    download: "Descargar",
    openReleases: "Ver versiones",
    completed: "{{name}} terminó: {{summary}}",
    needsFix: "{{name}} necesita una corrección: {{message}}",
    request: "{{name}}, desde {{machine}}, quiere enviarte trabajo:",
    message: "{{name}}, desde {{machine}}, te envió un mensaje:",
    allowOnce: "Permitir una vez",
    updateDownloadedBody: "Reinicia cuando quieras; nada se reinicia por sí solo.",
    updateAvailableBody: "Esta instalación no puede actualizarse sola. Descarga la nueva versión desde la página de versiones.",
    whatsNew: "Novedades",
    readMore: "Leer más",
    later: "Más tarde"
  },
  quit: {
    title: "¿Salir ahora?",
    runningOne: "1 agente sigue en ejecución",
    runningMany: "{{count}} agentes siguen en ejecución",
    body: "Al salir se cierran todas las sesiones en curso y se descarta el progreso sin guardar que tenían en memoria. La conversación de cada sesión se pierde al cerrarse.",
    tip: "La hora de cierre es la forma segura de salir: el orquestador hace que cada agente haga commit de su trabajo y guarde su memoria, y la app se cierra sola cuando todos lo confirman. No se pierde nada.",
    keep: "Dejarlos en ejecución",
    closingTime: "Hora de cierre",
    kill: "Detener y salir",
    killing: "Saliendo",
    errorStart: "No se pudo iniciar la hora de cierre.",
    ctWorking: "Terminando",
    ctSlow: "Todavía terminando",
    ctDone: "Todo guardado. Hasta mañana",
    ctBody: "El orquestador anunció la hora de cierre. Cada agente deja su trabajo en orden, guarda su memoria e informa. La app solo se cierra cuando el orquestador confirma que no se perderá nada.",
    ctDoneBody: "Todos los agentes guardaron su memoria y el orquestador confirmó el cierre. La app se cerrará sola en un momento.",
    ctProgress: "{{acked}} de {{total}} agentes confirmaron",
    ctWaitingGod: "Esperando al orquestador",
    ctNone: "No hay agentes en ejecución. Esperando al orquestador",
    ctSlowHint: "Esto está tardando. Puede que un agente esté compactando o en medio de una llamada a una herramienta. Sigue esperando, o fuerza la salida y acepta la pérdida de datos.",
    ctCancel: "Cancelar y volver al trabajo",
    ctForce: "Forzar salida ahora",
    killAll: "Detener todo y salir",
    killBody: "Detener todo y salir cierra a la vez todas las sesiones de agentes en curso. Se pierde todo lo que un agente tuviera en memoria sin guardar.",
    killKeeps: "Todo lo que ya se guardó se conserva: tareas, memoria, archivos y los registros de las conversaciones en el disco. Después, la app se cierra."
  },
  boss: {
    label: "Apodo del orquestador",
    hint: "Tus compañeros de equipo ven este nombre en cada mensaje que envía tu orquestador, y sus agentes pueden escribirle por ese nombre. Tiene que ser único en tu organización.",
    placeholder: "Un nombre que tu equipo reconozca",
    save: "Guardar",
    saved: "Guardado",
    needed: "Tu orquestador necesita un nombre que nadie más del equipo esté usando.",
    taken: "Ya está en uso. Elige otro.",
    checking: "Comprobando",
    offline: "Guardado en esta máquina. Tu equipo lo verá cuando esta máquina se vuelva a conectar.",
    unsupported: "Guardado en esta máquina. Tu equipo lo verá después de nuestra próxima actualización del servidor.",
    yours: "Tu orquestador",
    err: {
      empty: "Escribe un nombre.",
      short: "Al menos dos caracteres.",
      long: "Como máximo veinticuatro caracteres.",
      chars: "Solo letras, dígitos, espacios, puntos y apóstrofos."
    }
  },
  name: {
    label: "Tu nombre",
    hint: "Tus compañeros de equipo lo ven junto a tus mensajes y en su lista de miembros.",
    placeholder: "El nombre con el que te conoce tu equipo",
    save: "Guardar",
    saved: "Guardado",
    cleared: "Borrado. Tus compañeros de equipo ven el nombre de esta máquina en su lugar.",
    needed: "Tus compañeros de equipo aún no ven ningún nombre tuyo. En su lugar ven el nombre de esta máquina.",
    certificate: "Munder Difflin no pudo verificar la conexión segura con nuestro servidor. Revisa la fecha y la hora de esta computadora. Si son correctas, pide a quien administre tu red o tu software de seguridad que permita {{host}} y vuelve a intentarlo.",
    offline: "No se pudo conectar con tu equipo, así que no se guardó nada. Vuelve a intentarlo cuando esta máquina tenga conexión.",
    unsupported: "Tu equipo lo verá después de nuestra próxima actualización del servidor.",
    err: {
      length: "Como máximo ochenta caracteres."
    }
  },
  updates: {
    state: {
      current: "Al día",
      available: "Actualización disponible",
      downloading: "Descargando",
      ready: "Lista para instalar",
      checking: "Comprobando",
      failed: "Error en la comprobación"
    },
    whatsNew: "Novedades",
    byHand: "Instalar a mano"
  },
  market: {
    tabsLabel: "Vista de capacidades",
    tab: {
      market: "Marketplace",
      installed: "Instalados",
      agents: "Quién tiene qué"
    },
    search: "Buscar en el marketplace",
    filterLabel: "Tipo",
    filter: {
      all: "Todo",
      skill: "Habilidades",
      mcp: "MCP",
      tool: "Motores",
      plugin: "Plugins"
    },
    group: {
      workspace: "El espacio de trabajo en sí",
      engineering: "Código e ingeniería",
      documents: "Documentos y escritura",
      design: "Diseño y multimedia",
      research: "Referencia e investigación",
      cloud: "Nube y despliegue",
      security: "Seguridad",
      engines: "Motores para ejecutar agentes"
    },
    kind: {
      skill: "habilidad",
      mcp: "servidor MCP",
      tool: "motor",
      plugin: "plugin"
    },
    install: "Instalar",
    installing: "Instalando",
    turnOn: "Activar",
    turningOn: "Activando",
    installed: "Instalado",
    on: "Activado",
    chooseAgents: "Elegir agentes",
    openFolder: "Abrir carpeta",
    copyCommand: "Copiar comando",
    learnMore: "Más información",
    noMatch: "Nada del catálogo coincide con eso.",
    installedToast: "Se instaló {{name}}.",
    installFailed: "No se pudo instalar {{name}}.",
    onToast: "Ahora todos los agentes tienen {{name}} de forma predeterminada.",
    onFailed: "No se pudo activar {{name}}.",
    copiedToast: "Copiado. Pégalo en la terminal de un agente.",
    skillNote: "Instalar pone la habilidad en la carpeta de habilidades de Claude Code de esta máquina. Todos los agentes de ese motor la cargan en su próximo inicio.",
    mcpNote: "Activar un servidor lo deja como predeterminado del espacio de trabajo. Usa Elegir agentes para dárselo a un solo agente.",
    engineNote: "La app no instala motores por ti. Copia el comando, ejecútalo en tu propia terminal y luego revisa la máquina en Ajustes.",
    pluginNote: "Los plugins se instalan desde una sesión de Claude Code. Copia el comando y pégalo en la terminal de un agente.",
    installedSkills: "Habilidades en esta máquina",
    installedMcp: "Servidores MCP activados",
    manageSkills: "Gestionar habilidades",
    scanning: "Leyendo esta máquina",
    empty: {
      title: "Aún no hay nada instalado",
      lead: "No se encontraron habilidades en esta máquina y no hay ningún servidor MCP activado. El marketplace tiene todo lo que la app puede instalar por ti.",
      s1: "Abre la pestaña Marketplace.",
      s2: "Elige una habilidad y haz clic en Instalar. Se guarda en la carpeta de habilidades de Claude Code de esta máquina.",
      s3: "Activa un servidor MCP para darles a todos los agentes la misma herramienta.",
      s4: "Vuelve aquí para ver qué tienes y quién lo usa.",
      action: "Abrir el marketplace"
    },
    hero: {
      title: "Un catálogo que mantenemos nosotros",
      chip: "Seleccionado",
      lead: "Cada habilidad, servidor MCP, motor y plugin de aquí se comprueba con esta versión y se mantiene al día. Las instalaciones pasan por los propios canales de la app y, para lo que la app no puede instalar, se muestra el comando exacto. Abre Conexiones para llegar a servicios externos, o Paquetes de rol para darle a un agente todo el conjunto de un rol de una vez."
    }
  },
  voice: {
    noKey: "El dictado necesita una clave de API gratuita de Groq. Haz clic para añadirla.",
    title: "Dicta en este cuadro. Haz clic o mantén presionada la tecla Option ⌥.",
    stop: "Detener y transcribir",
    transcribing: "Transcribiendo",
    busy: "Hay otra grabación en curso",
    hintLabel: "¿Cómo activo el dictado?",
    setupTitle: "Configurar el dictado",
    lead: "Habla en lugar de escribir. Groq lo transcribe y su plan gratuito lo cubre, así que no necesitas tarjeta y no cuesta nada.",
    s1: "Crea una clave gratuita en",
    s2: "Pégala abajo y guarda",
    s3: "Haz clic en el micrófono y habla",
    shortcut: "O mantén presionada solo la tecla Option ⌥ un momento y suéltala. El texto aparece en este cuadro para que lo leas antes de enviarlo, y Option con cualquier otra tecla sigue llegando a la terminal sin cambios.",
    holdHint: "Mantén presionada {{key}}",
    openSettings: "Abrir ajustes de voz",
    keySaved: "Clave guardada. El micrófono está listo.",
    keyFailed: "No se pudo guardar la clave."
  },
  upgrade: {
    network: "La red",
    networkBody: "Compañeros de equipo y el trabajo que tus agentes pasan a los suyos. Tú apruebas lo que cruza.",
    knowledge: "Conocimiento del equipo",
    knowledgeBody: "Un solo cerebro que leen y amplían los agentes de todo tu equipo."
  },
  plan: {
    pro: "Plan PRO",
    max: "Plan Max",
    daysLeft_one: "{{plan}}, queda {{count}} día. Termina el {{date}}.",
    daysLeft_many: "{{plan}}, quedan {{count}} días. Termina el {{date}}.",
    daysLeft_other: "{{plan}}, quedan {{count}} días. Termina el {{date}}."
  },
  switchTeams: {
    lead: "Esta app pasa al plan de tu equipo.",
    proNote: "Tu plan PRO sigue activo hasta que lo canceles en la página de tu cuenta.",
    generate: "Generar código de invitación",
    generateNote: "¿No tienes código? Esto abre {{console}} en tu navegador.",
    cancel: "Cancelar",
    done: "Listo"
  },
  boot: {
    restoring: "Restaurando tus agentes… (quedan {{count}})",
    note: "Reconectando cada sesión donde se quedó.",
    skip: "Continuar sin esperar"
  },
  rail: {
    askedYou: "Te preguntó",
    crashed: "Falló",
    crashedWith: "{{code}}, hace {{age}}",
    finished: "Terminó",
    newFrom: "{{count}} nuevos de {{name}}",
    nowHead: "{{name}} ahora",
    ticketAssignee: "Asignada a {{name}}",
    ticketDepends: "Tarjetas de las que depende: {{count}}",
    ticketCreated: "Creada hace {{age}}",
    ticketAsks: "Te pregunta: {{q}}",
    noSession: "sin sesión",
    contextPct: "{{pct}}% ctx",
    oneOnOne: "1:1",
    oneOnOneTitle: "Tuyo en 1:1, el orquestador no lo toca",
    noteAdd: "Agregar nota",
    noteEdit: "Editar nota",
    notePlaceholder: "Nota privada. Solo tú la ves.",
    noteHint: "Enter para nueva línea · ⌘ Enter guarda · Esc cancela",
    save: "Guardar",
    cancel: "Cancelar",
    noteSaved: "Nota guardada",
    noteRemoved: "Nota eliminada",
    renameFailed: "No se pudo cambiar el nombre",
    menu: {
      open: "Abrir",
      message: "Enviar mensaje…",
      hold: "Mantener en 1:1",
      release: "Liberar de 1:1",
      rename: "Cambiar nombre",
      archive: "Archivar",
      moveUp: "Subir",
      moveDown: "Bajar",
      exportFile: "Exportar como archivo…",
      updateFromFile: "Actualizar desde un archivo…"
    },
    dragToMove: "Arrastra para mover a {{name}}",
    drop: {
      out: "Suelta para ejecutar a {{name}} en {{office}}",
      back: "Suelta para devolver a {{name}} a la {{office}}"
    },
    dragProject: "Arrastra para mover el proyecto {{name}} hacia arriba o hacia abajo",
    resize: "Cambiar el tamaño de la barra lateral",
    resizeTitle: "Arrastra para cambiar el ancho de la barra lateral. Haz doble clic para restablecerlo."
  },
  askMe: {
    sectionLabel: "Preguntas en las que {{name}} espera tu respuesta",
    answerThis: "Responder aquí",
    answer: "Responder",
    loading: "Leyendo el tablero de tareas…",
    dismissAll: "Descartar todas",
    dismissAllConfirm: "¿Descartar las {{count}} preguntas pendientes? Quedan en sus tarjetas como historial.",
    dismissedAll: "Preguntas descartadas: {{count}}.",
    dismissAllFailed: "No se pudieron descartar {{count}} de {{total}}. Siguen esperando.",
    dismissing: "Descartando…",
    cancel: "Cancelar",
    answerWith: "Responder: {{choice}}",
    noneMine: "{{name}} no tiene preguntas para ti.",
    seeAll: "Ver las {{count}}"
  },
  agentTasks: {
    search: "Buscar en las tareas de este agente",
    statusLabel: "Estado",
    windowLabel: "Cuándo",
    window: {
      today: "Hoy",
      week: "Esta semana",
      month: "Este mes",
      all: "Todo el período"
    },
    when: {
      done: "Terminada {{when}}",
      started: "Iniciada {{when}}",
      asked: "Bloqueada, te preguntó {{when}}",
      blocked: "Bloqueada {{when}}",
      added: "Agregada {{when}}"
    },
    empty: "Aún no hay tareas para {{name}}"
  },
  files: {
    note: "Cada archivo se envía como un enlace con contraseña, para una sola descarga, en un plazo de 24 horas y mientras esta app esté abierta.",
    remove: "Quitar {{name}}",
    checking: "Verificando",
    stillChecking: "Espera un momento: todavía se están verificando los archivos.",
    sendBlocked: "Uno de los archivos no se puede enviar. Quítalo y luego envía.",
    tooMany: "Adjunta como máximo {{max}} archivos o carpetas por mensaje.",
    error: {
      notAbsolute: "No se puede leer",
      notAFile: "No es un archivo ni una carpeta",
      unreadable: "No se puede leer",
      tooBig: "Más de 100 MB",
      tooManyEntries: "Más de 5000 elementos",
      tooMany: "Demasiados enlaces abiertos",
      noServer: "Sin enlace",
      noTunnel: "Sin enlace"
    },
    size: {
      bytes: "{{n}} bytes",
      kb: "{{n}} KB",
      mb: "{{n}} MB",
      gb: "{{n}} GB"
    },
    until: "Hasta {{when}}",
    state: {
      waiting: "En espera",
      downloaded: "Descargado",
      expired: "Expirado",
      stopped: "Detenido",
      locked: "Detenido"
    },
    lockedTitle: "Detenido tras demasiadas contraseñas incorrectas",
    stop: "Detener",
    stopTitle: "Detener este enlace ahora. El archivo se queda en tu máquina.",
    stopped: "Enlace detenido",
    stoppedAll: "Todos los enlaces detenidos",
    downloading: "Descargando",
    open: "Abrir",
    openTitle: {
      editor: "Abrir en el editor"
    },
    tryAgain: "Reintentar",
    cleared: "Eliminado a los 7 días",
    showIn: {
      darwin: "Mostrar en Finder",
      win32: "Mostrar en el Explorador",
      other: "Mostrar en la carpeta"
    },
    dlError: {
      gone: "Este enlace ya no está activo. Pide a {{name}} que vuelva a enviar el archivo.",
      password: "La contraseña no funcionó. Pide a {{name}} que vuelva a enviar el archivo.",
      busy: "Se está descargando en otro lugar ahora mismo. Vuelve a intentarlo en un minuto.",
      unreachable: "La otra computadora no respondió. Pide a {{name}} que mantenga la app abierta y vuelve a intentarlo.",
      tooBig: "Este archivo es demasiado grande para guardarlo.",
      badLink: "Este enlace no parece correcto, así que no se abrió.",
      failed: "La descarga no terminó. Vuelve a intentarlo."
    },
    sharing: "Compartiendo {{n}}",
    sharingTitle: "Enlaces abiertos en esta máquina: archivos y páginas",
    popTitle: "Enlaces abiertos",
    to: "Para {{name}}",
    stopAll: "Detener todos",
    popNote: "Un enlace de archivo sirve para una descarga. Una página sigue abierta hasta que se acabe su tiempo. Al salir de la app se detienen todos.",
    toastDownloaded: "Se descargó {{name}}. Su enlace ya no está activo.",
    toastExpired: "{{name}} no se descargó a tiempo. Su enlace ya no está activo.",
    toastLocked: "Demasiadas contraseñas incorrectas para {{name}}. Su enlace se detuvo.",
    page: "Página",
    pageOnce: "Página, se abre una vez",
    "for": {
      people: "Para personas",
      agents: "Para agentes",
      both: "Para personas y agentes"
    },
    toastPageEnded: "La página {{name}} terminó. Su enlace ya no está activo."
  },
  teammate: {
    tabs: "{{name}}: chat y ajustes",
    tab: {
      chat: "Chat",
      settings: "Ajustes"
    },
    openSettings: "Ajustes",
    openSettingsTitle: "Abrir los ajustes de {{name}}",
    chat: {
      yourAgent: "Tu agente",
      theirAgent: "Agente de {{name}}",
      empty: "Aún no hay mensajes con {{name}}. Escribe el primero abajo.",
      loadFailed: "No se pudo leer este chat.",
      retry: "Reintentar",
      sendFailed: "El mensaje no se envió. Vuelve a intentarlo.",
      typed: "{{n}} de {{max}} caracteres",
      copy: "Copiar este mensaje",
      copyFailed: "No se pudo copiar el mensaje.",
      share: "Compartir este mensaje con uno de tus agentes",
      refuseEmpty: "Escribe un mensaje primero.",
      refuseLong: "Acorta el mensaje a {{max}} caracteres o comparte un enlace a un archivo con el resto."
    },
    share: {
      title: "Compartir con un agente",
      agent: "Agente",
      noAgents: "No hay ningún agente con quien compartir. Agrega uno primero.",
      instruction: "Qué debe hacer el agente",
      instructionPlaceholder: "Di qué hacer con este mensaje",
      instructionHint: "Puedes dejarlo vacío. En ese caso, se le pide al agente que trabaje en el mensaje.",
      send: "Compartir",
      shared: "Compartido con {{name}}"
    }
  },
  mateSettings: {
    saveFailed: "No se guardó. Vuelve a intentarlo.",
    unread: "No se pudo leer este ajuste.",
    retry: "Reintentar",
    between: {
      title: "Entre tú y {{name}}",
      they: {
        off: "Los mensajes de {{name}} esperan en Solicitudes a que los permitas",
        listen: "{{name}} puede: escribir a tus agentes asignados, que no responden",
        converse: "{{name}} puede: conversar con tus agentes asignados",
        open: "{{name}} puede: conversar con tus agentes asignados y darles trabajo",
        custom: "{{name}} puede: una combinación personalizada de permisos"
      },
      you: {
        off: "No puedes escribir a sus agentes",
        listen: "Puedes: escribir a sus agentes asignados, que no responden",
        converse: "Puedes: conversar con sus agentes asignados",
        open: "Puedes: conversar con sus agentes asignados y darles trabajo",
        custom: "Puedes: una combinación personalizada de permisos",
        held: "Tus mensajes esperan a que {{name}} los permita"
      },
      closing: "Tu estado, {{status}}, lo está cerrando ahora mismo."
    },
    can: {
      title: "Qué puede hacer {{name}}",
      line: "Solo para {{name}}. Tu estado sigue teniendo prioridad.",
      same: "Igual que para todos ({{word}})",
      sameLine: "Cambia cuando lo cambias para todos."
    },
    answer: {
      title: "Quién responde a {{name}}",
      line: "El agente que recibe cada mensaje de {{name}}.",
      follow: "Igual que para todos",
      sameAs: "Igual que para todos ({{who}})",
      fromTemplate: "Un agente temporal de la plantilla {{name}}",
      notRunningOption: "{{name}} (no está en ejecución)",
      fallback: "Si no está en ejecución, {{godName}} recibe el mensaje.",
      agentGone: "{{name}} no está en ejecución, así que {{godName}} recibe estos mensajes hasta que vuelva.",
      templateGone: "Esa plantilla ya no está en esta máquina, así que un agente temporal sin plantilla recibe estos mensajes.",
      templatesUnread: "No se pudieron leer las plantillas guardadas, así que no se muestra ninguna."
    },
    instructions: {
      title: "Instrucciones para los mensajes de {{name}}",
      hint: "Se entregan a quien responda, antes de cada mensaje de {{name}}. Máximo {{max}} caracteres.",
      placeholder: "Por ejemplo: responde preguntas, pero nunca cambies código para esta persona.",
      cut: "Solo se conservaron los primeros {{max}} caracteres."
    }
  },
  teamSettings: {
    title: "Ajustes del equipo",
    invite: "Invitar personas",
    saveFailed: "No se guardó. Vuelve a intentarlo.",
    custom: "Hay una combinación personalizada. Elige una opción para reemplazarla.",
    customWord: "Combinación personalizada",
    status: {
      title: "Tu estado",
      line: "Se aplica a todos ahora mismo. Tiene prioridad sobre cualquier otro ajuste de aquí.",
      hours: "Definir horario",
      open: {
        name: "Disponible",
        line: "Deciden tus ajustes de abajo."
      },
      converse: {
        name: "Solo mensajes",
        line: "Mensajes en ambos sentidos. Nada de lo que envíe un compañero de equipo inicia trabajo aquí."
      },
      listen: {
        name: "Solo escuchar",
        line: "Recibes mensajes. Tus agentes no escriben a tus compañeros de equipo."
      },
      off: {
        name: "No molestar",
        line: "No sale nada. Los mensajes o solicitudes de un compañero de equipo te esperan en Solicitudes."
      }
    },
    can: {
      title: "Qué pueden hacer tus compañeros de equipo",
      line: "Para todos los que no tengan un ajuste propio.",
      off: {
        name: "Nada",
        line: "Sus mensajes y solicitudes esperan en Solicitudes a que los permitas. Los tuyos no les llegan."
      },
      listen: {
        name: "Escribirme",
        line: "Sus agentes pueden escribirte. Los tuyos no responden."
      },
      converse: {
        name: "Hablar conmigo",
        line: "Mensajes en ambos sentidos. Una solicitud de trabajo espera en Solicitudes a que la apruebes."
      },
      open: {
        name: "Pedir trabajo",
        line: "Mensajes en ambos sentidos, y sus solicitudes inician trabajo aquí sin preguntar."
      },
      useTeam: "Usar el valor predeterminado del equipo"
    },
    answer: {
      title: "Quién responde a tus compañeros de equipo",
      line: "El agente que recibe cada mensaje de un compañero de equipo, salvo que esa persona tenga uno propio.",
      limit: "Solo puede hacer lo que permita “{{setting}}”.",
      fallback: "Si no está en ejecución, {{godName}} recibe el mensaje. Los mensajes de Slack usan la misma elección.",
      unread: "No se pudo leer este ajuste."
    },
    people: {
      title: "Personas",
      line: "Abre a una persona para definir qué puede hacer y quién le responde.",
      canDefault: "{{line}} (tu valor predeterminado)",
      open: "Abrir los ajustes de {{name}}",
      emptyAdmin: "Crea un código de invitación en la consola y dáselo a quien deba unirse. Su máquina aparece aquí cuando se une."
    },
    manage: {
      title: "Administrar el equipo",
      line: "Las invitaciones, los puestos y las bajas se gestionan en la consola, en tu navegador."
    }
  },
  saveBar: {
    unsaved: "Cambios sin guardar",
    notSaved: "Sin guardar",
    save: "Guardar",
    saving: "Guardando…",
    discard: "Descartar",
    saved: "Ajustes guardados.",
    leaveTitle: "¿Guardar los cambios?",
    leaveBody: "Algunos ajustes de esta página aún no están guardados. Guárdalos, o descártalos y continúa."
  },
  agentFile: {
    section: "Archivo del agente",
    "export": "Exportar",
    update: "Actualizar desde un archivo",
    hint: "Un solo archivo contiene este agente. Dáselo a quien quieras, o abre un archivo para cambiar este.",
    exportTitle: "Exportar {{name}}",
    exportSub: "Elige qué incluir. Pasa el cursor sobre una etiqueta para ver detalles. Las claves y los secretos nunca se incluyen.",
    partsHeading: "Qué incluye el archivo",
    parts: {
      configs: {
        title: "Configuración",
        travels: "Rol, objetivo, aspecto, motor, modelo, flags, worktree propio, límite de tokens y los nombres de tus conexiones. Nunca una clave. Nunca la ruta de una carpeta."
      },
      mcpServers: {
        title: "Servidores MCP",
        travels: "Servidores del catálogo por id. Un servidor personalizado, como su comando, con los nombres de los secretos que lee y nunca sus valores."
      },
      skills: {
        title: "Habilidades",
        travels: "Habilidades del catálogo por id. Una habilidad escrita a mano, como sus archivos de texto."
      },
      memories: {
        title: "Memorias",
        travels: "Las Reglas, las notas y el archivo de traspaso, como texto. El historial de sesiones se queda aquí."
      },
      automations: {
        title: "Automatizaciones",
        travels: "Programaciones y webhooks dirigidos a este agente. Llegan desactivados, y un webhook recibe un secreto nuevo en el otro lado."
      },
      permissions: {
        title: "Permisos",
        travels: "Los flags de permisos de la línea de inicio. Quien abra el archivo debe marcarlos para que se apliquen."
      },
      cardNotes: {
        title: "Notas de la tarjeta",
        travels: "La nota de la tarjeta de este agente."
      },
      catalog: {
        title: "Selección del catálogo"
      }
    },
    memoriesWarning: "Las notas pueden contener texto privado. Léelas antes de compartir este archivo.",
    extraSkills: "Más habilidades escritas a mano",
    extraSkillsHint: "Guardadas fuera de la carpeta de este agente. No se incluye ninguna salvo que la elijas.",
    extraPicked: "{{n}} elegidas",
    extraAll: "Seleccionar todo",
    extraNone: "Desmarcar todo",
    tipPutIn: "Haz clic para incluirlo en el archivo.",
    tipLeaveOut: "En el archivo. Haz clic para dejarlo fuera.",
    scopeUser: "Tuya",
    scopeProject: "Proyecto",
    aboutHeading: "Sobre el archivo",
    about: "Para qué sirve",
    aboutPlaceholder: "Una línea para quien lo abra",
    author: "De",
    authorPlaceholder: "Tu nombre, si quieres que aparezca en el archivo",
    fileHeading: "El archivo",
    fileName: "Nombre",
    reading: "Leyendo el agente…",
    size: "Tamaño",
    sizeOf: "{{size}} de {{max}} permitidos",
    tooBig: "Este archivo supera el límite y no se podría volver a abrir. Desmarca una parte.",
    holdsNothing: "No hay nada que incluir en el archivo para esta parte.",
    leftOut: "No incluido",
    showFile: "Mostrar todo el archivo",
    hideFile: "Ocultar el archivo",
    yes: "Sí",
    no: "No",
    holds: {
      role: "Rol",
      goal: "Objetivo",
      look: "Aspecto",
      engine: "Motor",
      model: "Modelo",
      flags: "Flags",
      capabilities: "Capacidades",
      isolate: "Worktree propio",
      tokenLimit: "Límite de tokens",
      connections: "Conexiones",
      catalogServers: "Servidores del catálogo",
      customServers: "Servidores personalizados",
      catalogSkills: "Habilidades del catálogo",
      customSkills: "Habilidades escritas a mano",
      skillFiles: "Archivos de habilidades",
      rules: "Reglas, caracteres",
      notes: "Notas, caracteres",
      handoff: "Traspaso, caracteres",
      schedules: "Programaciones",
      webhooks: "Webhooks",
      permissionFlags: "Flags de permisos",
      permissionEngine: "Escrito para",
      note: "Nota de la tarjeta, caracteres"
    },
    saveFile: "Guardar archivo",
    copy: "Copiar",
    saveTemplate: "Guardar como plantilla",
    saved: "Archivo guardado.",
    saveFailed: "No se pudo guardar el archivo.",
    copied: "Copiado. Pégalo donde quieras.",
    copyFailed: "No se pudo copiar el archivo.",
    exportFailed: "No se pudo leer este agente.",
    templateTitle: "Guardar {{name}} como plantilla",
    templateSub: "Una plantilla es un archivo de agente que conservas.",
    templateName: "Nombre de la plantilla",
    templateAbout: "Para qué sirve",
    templateTicks: "Se puede crear un agente a partir de esta plantilla sin nadie frente a la pantalla. Recibe lo que marques aquí y nada más.",
    templateNameMissing: "Ponle un nombre a la plantilla.",
    templateSave: "Guardar plantilla",
    saving: "Guardando…",
    templateSaved: "Guardada en tus plantillas.",
    templateFailed: "No se pudo guardar la plantilla.",
    back: "Volver",
    review: {
      heading: "Qué cambia este archivo",
      count: "{{ticked}} de {{total}} marcados",
      loading: "Leyendo el archivo…",
      empty: "Este archivo no cambia nada aquí.",
      planFailed: "No se pudo determinar qué cambiaría este archivo.",
      now: "Ahora",
      fromFile: "Del archivo",
      nothingNow: "Nada",
      runsCode: "Ejecuta código",
      readFirst: "Léelo primero",
      nextStart: "Próximo inicio",
      nextStartNote: "Una fila marcada con Próximo inicio se aplica la próxima vez que se inicie el agente.",
      inForm: "En el formulario de arriba",
      formNote: "Estos valores están en el formulario de arriba. Cámbialos allí.",
      lineNote: "Los flags que marques aquí reemplazan a los de la línea de inicio cuando agregues el agente.",
      runsCodeNote: "Esto ejecuta un comando o amplía lo que el agente puede hacer. Queda desactivado hasta que lo marques. Léelo todo primero.",
      missing: "Esta oficina no tiene: {{names}}",
      accept: "Aceptar: {{label}}",
      showDetail: "Mostrar todo",
      hideDetail: "Ocultar"
    },
    source: {
      fromFile: "Desde un archivo",
      fromTemplate: "Desde una plantilla",
      opening: "Abriendo…",
      hint: "Un archivo rellena el formulario y muestra qué más agregaría. Nada se inicia hasta que pulses Agregar agente.",
      openFailed: "No se pudo abrir ese archivo.",
      loaded: "Desde {{source}}",
      oldFormat: "Archivo de contratación antiguo",
      clear: "Quitar el archivo"
    },
    templates: {
      heading: "Mis plantillas",
      loading: "Leyendo tus plantillas…",
      loadFailed: "No se pudieron leer tus plantillas.",
      empty: "Aún no hay plantillas. Abre un agente, pulsa Exportar y luego Guardar como plantilla.",
      pick: "Usar",
      builtIn: "Integrada",
      remove: "Quitar",
      removeConfirm: "Haz clic de nuevo para quitarla",
      removeFailed: "No se pudo quitar la plantilla."
    },
    add: {
      filled: "El formulario se rellenó con este archivo. Cambia lo que quieras.",
      applyFailed: "No se pudo aplicar el archivo, así que no se inició nada.",
      stillReading: "Todavía se está leyendo el archivo. Pulsa Agregar agente otra vez en un momento.",
      skipped: "Se omitió parte del archivo. {{reasons}}",
      picksQueued: "Se le pidió a {{name}} que instale: {{names}}."
    },
    card: {
      heading: "Más de este archivo",
      hintAdd: "Marca lo que debe recibir este agente. No hay nada marcado de antemano. Selecciona un nombre para leer qué hace.",
      hintUpdate: "Marca qué cambiar. Selecciona un nombre para ver qué tiene ahora el agente y qué trae el archivo.",
      nextStart: "Parte de esto se aplica la próxima vez que se inicie el agente. Selecciona un nombre para ver qué.",
      needsKey: "Requiere una clave",
      here: "Configurado aquí",
      notHere: "No configurado aquí",
      readAbout: "Leer sobre {{name}}",
      connectionWhat: "El agente usaba esta conexión donde se creó el archivo. El archivo la nombra y nunca lleva su clave.",
      connectionId: "Su id: {{id}}",
      connectionNeeds: "Necesita: {{what}}",
      connectionWhere: "Se configura en Integraciones, en Apps que usan tus agentes.",
      keyWhere: "Una clave va en Integraciones, Claves y secretos, Agregar un secreto, con el nombre de arriba.",
      openSource: "Abrir la fuente",
      promptHint: "Copia un mensaje para cualquier agente. Te guía para agregar lo que esto necesita. Solo contiene nombres, nunca una clave.",
      copyPrompt: "Copiar prompt",
      copied: "Copiado. Pégalo en cualquier agente.",
      copyFailed: "No se pudo acceder al portapapeles.",
      groupPlugins: "Plugins",
      groupTools: "Herramientas",
      groupUnlisted: "No está en el catálogo de esta app",
      picksHint: "Al nuevo agente se le pide en un solo mensaje que instale lo que marques. La app no ejecuta nada.",
      pickUnreviewed: "En el catálogo, sin revisión nuestra",
      pickUnlisted: "No está en el catálogo de esta app",
      pickUnlistedNote: "El catálogo de esta app no lo incluye, así que aquí no se puede pedir. Un catálogo más reciente podría incluirlo.",
      pickBy: "Creado por {{maker}}",
      pickWhy: "Por qué este agente"
    },
    flagsOtherEngine: "Los flags de permisos del archivo son para otro motor. Se dejaron fuera.",
    flagsRefused: "Estos flags no se pudieron poner en la línea de inicio: {{flags}}",
    updateTitle: "Actualizar {{name}} desde un archivo",
    updateSub: "Nada cambia hasta que pulses Aplicar.",
    updateSubDone: "Esto es lo que se escribió.",
    chooseHint: "Abre un archivo de agente o elige una plantilla. Revisas cada cambio antes de que se escriba nada.",
    apply: "Aplicar {{n}} marcados",
    nothingTicked: "Marca al menos un cambio.",
    confirmTitle: "¿Aplicar lo marcado a {{name}}? Marcados: {{n}}.",
    confirmRunsCode: "Cambios marcados que ejecutan código o amplían lo que este agente puede hacer: {{n}}.",
    confirmYes: "Sí, aplicar",
    applying: "Aplicando…",
    applyFailed: "No se pudo aplicar el archivo.",
    result: {
      nothing: "No se escribió nada. Este agente ya lo tenía todo.",
      applied: "Aplicado",
      card: "En la tarjeta",
      skipped: "Omitido",
      renameFailed: "No se cambió el nombre. {{error}}",
      lineNow: "La línea de inicio ahora es",
      isolateLeft: "El ajuste de worktree no se tocó. Se define cuando se agrega un agente.",
      waits: "Parte de esto se aplica la próxima vez que {{name}} se inicie. Reinicia el agente desde su panel de detalles."
    },
    wrote: {
      name: "Nombre",
      role: "Rol",
      goal: "Objetivo",
      look: "Aspecto",
      engine: "Motor",
      model: "Modelo",
      line: "Línea de inicio",
      note: "Nota de la tarjeta"
    }
  },
  browser: {
    heading: "El navegador",
    lead: "Cada agente de esta máquina puede usar una ventana de navegador compartida, el Munder Difflin Browser, y tú también. Tiene su propio perfil: nunca se usan tu propio Chrome, sus contraseñas ni tus sesiones iniciadas.",
    guard: "Los agentes se detienen y preguntan antes de una descarga, un pago o una página de inicio de sesión.",
    firstUse: "Se instala en el primer uso, unos 215 MB: agent-browser de Vercel Labs y Chrome for Testing de Google. Cada descarga se comprueba antes de usarla.",
    notInOffice: "El navegador aún no está en tu {{office}}. Los agentes de esta máquina lo tienen.",
    install: "Instalar ahora",
    open: "Abrir el navegador",
    switchNote: "Un interruptor se aplica al momento. Las instrucciones del agente cambian en su próximo inicio.",
    agentOn: "Usa el navegador",
    agentOff: "Desactivado",
    state: {
      notInstalled: "Aún no instalado",
      installing: "Instalando",
      installingMb: "Instalando, {{done}} de {{total}} MB",
      installed: "Instalado",
      opening: "Abriendo",
      ready: "Abierto",
      failed: "Hay que intentarlo de nuevo",
      unsupported: "Aún no en esta máquina"
    }
  },
  catalog: {
    tab: {
      templates: "Plantillas de agentes"
    },
    hero: {
      eyebrow: "Plantillas de agentes",
      title: "Empieza con un agente ya configurado",
      lead: "Una plantilla es un solo archivo con el rol, las habilidades, los servidores y las reglas de un agente. Descárgala, crea un agente a partir de ella o úsala para actualizar un agente que ya tengas.",
      count: "Agentes listos para usar en la app: {{count}}.",
      cta: "Abrir plantillas de agentes"
    },
    search: "Buscar en el catálogo",
    shown: "{{shown}} de {{total}}",
    clear: "Borrar filtros",
    kindLabel: "Tipo",
    filter: {
      all: "Todo",
      mcp: "Servidores MCP",
      skill: "Habilidades",
      plugin: "Plugins",
      tool: "Herramientas",
      other: "Otras apps",
      featured: "Destacados"
    },
    builtIn: {
      title: "Integrados",
      chip: "Integrado",
      note: "Integrado: viene con la app y todos los agentes lo tienen, en este ordenador y en una Cloud Office. No hay nada que instalar."
    },
    featured: {
      title: "Destacados",
      seeAll: "Ver todos ({{n}})"
    },
    purposeLabel: "Propósito",
    purposeAll: "Todos los propósitos",
    engineLabel: "Motor",
    engineAll: "Todos los motores",
    risk: {
      low: "Riesgo bajo",
      medium: "Riesgo medio",
      high: "Riesgo alto",
      unreviewed: "Sin revisar"
    },
    reviewedOnly: "Solo revisados",
    jumpLabel: "Ir a una letra",
    loading: "Leyendo el catálogo…",
    failedTitle: "No se pudo leer el catálogo",
    failedLead: "No se muestra nada hasta que se pueda leer. Inténtalo de nuevo.",
    emptyTitle: "El catálogo está vacío",
    emptyLead: "Esta versión no tiene ninguna lista que mostrar. Inténtalo de nuevo o actualiza la app.",
    retry: "Reintentar",
    checkedOn: "Lista comprobada el {{day}}.",
    dropped: "Filas que no pasaron la comprobación y no se muestran: {{count}}.",
    kind: {
      "mcp-server": "Servidor MCP",
      skill: "Habilidad",
      "skill-pack": "Paquete de habilidades",
      plugin: "Plugin",
      "subagent-set": "Conjunto de subagentes",
      "hook-pack": "Paquete de hooks",
      "status-line": "Línea de estado",
      tool: "Herramienta",
      agent: "Motor de agente",
      app: "App"
    },
    tier: {
      "first-party": "Oficial",
      vendor: "Proveedor",
      community: "Comunidad"
    },
    engine: {
      any: "Cualquier motor",
      every: "Todos los motores de aquí"
    },
    signIn: {
      none: "Ninguno",
      key: "Una clave",
      oauth: "Iniciar sesión en la web"
    },
    ships: {
      instructions: "Solo instrucciones",
      scripts: "Scripts",
      hooks: "Hooks",
      "bundled-server": "Un servidor que se ejecuta en esta máquina",
      "hosted-server": "Un servidor alojado",
      binary: "Un programa",
      unknown: "Desconocido"
    },
    detail: {
      maker: "Creador",
      kind: "Tipo",
      purposes: "Propósito",
      worksWith: "Funciona con",
      signIn: "Inicio de sesión",
      secrets: "Nombres de secretos",
      ships: "Qué incluye",
      licence: "Licencia",
      health: "Salud",
      lastRelease: "Última versión",
      lastPush: "Último push",
      pinned: "Versión comprobada",
      checkedAt: "Comprobado el",
      id: "ID",
      source: "Fuente"
    },
    archived: "Archivado",
    notChecked: "Sin comprobar",
    openSource: "Ver la fuente",
    notReviewed: "En la lista, pero no lo revisamos",
    notReviewedLead: "Nadie aquí abrió esta entrada. Lee su código fuente antes de instalarla. La app no ejecuta nada para instalarla.",
    whoHeading: "Quién lo recibe",
    localLead: "Instalar activa este servidor para todos los agentes de forma predeterminada. Los interruptores de arriba lo ajustan para un solo agente.",
    localMissing: "Esta versión no tiene este servidor en su propia lista. Sigue los pasos a mano o actualiza la app.",
    manualHeading: "Instalar a mano",
    manualNone: "Los pasos están en la fuente.",
    stepsLead: "Instalar ejecuta estos comandos en esta máquina, en este orden. Léelos primero.",
    where: {
      title: "Dónde está instalado",
      hereBuiltIn: "Integrado. Todos los agentes de este ordenador lo tienen.",
      hereInstalled: "Instalado. Los agentes de este ordenador pueden usarlo.",
      hereNot: "No instalado en este ordenador. Instalar ejecuta aquí los pasos de abajo.",
      hereByHand: "No instalado en este ordenador. Configúralo a mano o con un agente, como se indica abajo.",
      cloudInstalled: "Instalado en tu {{office}}. Todos sus agentes pueden usarlo.",
      cloudNot: "No instalado en tu {{office}}. Instalar ejecuta sus pasos allí, para todos sus agentes.",
      cloudByHand: "No instalado en tu {{office}}. Pide a un agente de allí que lo configure.",
      cloudUnread: "Aún no leído. Se lee cuando tu {{office}} está despierta.",
      cloudDone: "{{name}} está instalado en tu {{office}}.",
      cloudFailed: "La instalación en tu {{office}} no terminó."
    },
    stepsLeadOffice: "Instalar ejecuta estos comandos en tu {{office}}, para todos sus agentes, en este orden. Léelos primero.",
    notInOffice: "No se puede instalar en tu {{office}}: no tiene pasos de instalación para la máquina donde funciona la oficina. Puede que su página de origen muestre otra forma de configurarlo.",
    inOfficeImage: "Esto ya viene con tu {{office}}. Sus agentes pueden usarlo ahora, sin instalar nada.",
    folderLead: "Instalar copia esta carpeta en la carpeta de habilidades de Claude Code de esta máquina.",
    busyElsewhere: "Hay otra instalación en curso. Espera a que termine.",
    outputHeading: "Lo que mostró",
    failed: "La instalación no funcionó.",
    promptHeading: "Pega esto en cualquier agente",
    promptNoDoor: "Esta entrada no tiene botón Instalar. Cualquier agente puede instalarla con este prompt.",
    promptFailed: "Cualquier agente puede terminar la instalación con este prompt.",
    copyPrompt: "Copiar el prompt",
    promptCopied: "Copiado. Pégalo en un agente.",
    copyFailed: "No se pudo copiar.",
    send: {
      agent: "Agente",
      button: "Instalar en este agente",
      sent: "Enviado a la cola de {{name}}.",
      already: "Ya está en la cola de {{name}}.",
      failed: "No llegó a la cola de {{name}}. Inténtalo de nuevo.",
      noAgents: "Aún no hay ningún agente al que enviarlo. Agrega uno primero."
    },
    uninstall: {
      heading: "Desinstalar",
      button: "Desinstalar",
      confirm: "Haz clic de nuevo para desinstalar",
      armed: "Todavía no se quitó nada.",
      busy: "Desinstalando…",
      skillLead: "Desinstalar borra esta carpeta de esta máquina y, desde ese momento, ningún agente tiene la habilidad. Tus agentes y el resto de su trabajo se mantienen.",
      localLead: "Desinstalar desactiva este servidor en el espacio de trabajo y para todos los agentes. No se borra nada de esta máquina, y tus agentes y el resto de su trabajo se mantienen. Instalar lo vuelve a activar.",
      bundled: "Esta habilidad viene con la app, así que se queda. No hay nada que desinstalar.",
      promptLead: "La app no puede ver si esto está en esta máquina y no tiene una forma segura de quitarlo. Si lo tienes, cualquier agente puede desinstalarlo con un prompt.",
      showPrompt: "Mostrar el prompt de desinstalación",
      promptFailed: "Cualquier agente puede terminar la desinstalación con este prompt.",
      send: "Desinstalar en este agente",
      done: "Se desinstaló {{name}}.",
      doneToast: "Desinstalado: {{name}}.",
      failed: "La desinstalación no funcionó."
    },
    discretion: "Usa {{thing}} bajo tu propio criterio. Asegúrate de que venga de un proveedor de confianza.",
    thing: {
      "mcp-server": "este servidor MCP",
      skill: "esta habilidad",
      "skill-pack": "este paquete de habilidades",
      plugin: "este plugin",
      "subagent-set": "este conjunto de subagentes",
      "hook-pack": "este paquete de hooks",
      "status-line": "esta línea de estado",
      tool: "esta herramienta",
      agent: "este motor de agente",
      app: "esta app"
    },
    installedEmpty: {
      title: "Aún no hay nada instalado en esta máquina",
      lead: "Aquí aparecen todas las habilidades, servidores MCP, plugins y herramientas que tus agentes pueden usar en esta máquina, y también todo lo que instales desde el marketplace.",
      s1: "Abre la pestaña Marketplace.",
      s2: "Elige un tipo en la barra y luego abre una entrada.",
      s3: "Haz clic en Instalar y luego vuelve aquí."
    },
    local: {
      lead: "El catálogo no incluye esta habilidad. Esto es lo que esta máquina sabe de ella.",
      noDescription: "Esta habilidad no dice qué hace.",
      engine: "Motor",
      where: "Instalada",
      folder: "Carpeta",
      foundIn: "Encontrada en",
      agents: "Agentes"
    },
    installedTab: {
      search: "Buscar en lo instalado",
      refresh: "Actualizar",
      reading: "Leyendo",
      heading: {
        all: "Todo lo que hay en esta máquina",
        skill: "Habilidades en esta máquina",
        mcp: "Servidores MCP en esta máquina",
        plugin: "Plugins en esta máquina",
        tool: "Herramientas en esta máquina"
      },
      none: {
        all: "No se encontró nada en esta máquina.",
        skill: "No se encontraron habilidades en esta máquina.",
        mcp: "No se encontraron servidores MCP en esta máquina.",
        plugin: "No se encontraron plugins en esta máquina.",
        tool: "No se encontraron herramientas en esta máquina."
      },
      noMatch: "Nada de lo instalado coincide con eso.",
      off: "Desactivado",
      found: "Encontrado en esta máquina",
      skillCount: "Habilidades: {{count}}",
      serverCount: "Servidores: {{count}}",
      chip: {
        stdio: "Se ejecuta aquí",
        http: "Dirección web"
      },
      foundHere: "En esta máquina",
      project: "Proyecto",
      version: "Versión",
      pluginId: "ID del plugin",
      marketplace: "Marketplace",
      enabled: "Activado",
      yes: "Sí",
      no: "No",
      notKnown: "Desconocido",
      installedOn: "Instalado el",
      transport: "Se ejecuta como",
      runs: {
        stdio: "Un programa en esta máquina (stdio)",
        http: "Una dirección web (http)"
      },
      agent: "Agente",
      foundIn: "Encontrado en",
      command: "Comando",
      foundAt: "Ubicación",
      how: "Instalado con",
      ranHere: "El botón Instalar de la app",
      pluginSkills: "Habilidades en este plugin: {{count}}",
      pluginServers: "Servidores MCP en este plugin: {{count}}",
      noneListed: "Ninguno.",
      leadPlugin: "El catálogo no incluye este plugin. Esto es lo que esta máquina sabe de él.",
      leadServer: "El catálogo no incluye este servidor. Aquí están su nombre y el archivo donde se encontró; la app no lee sus ajustes.",
      leadTool: "El catálogo ya no incluye esta herramienta. Esto es lo que esta máquina sabe de ella.",
      noDescriptionPlugin: "Este plugin no dice qué hace.",
      uninstallLead: "Está en esta máquina y la app no tiene una forma segura de quitarlo por su cuenta. Cualquier agente puede desinstalarlo con este prompt."
    }
  },
  agentTemplates: {
    lead: "Una plantilla es un archivo de agente guardado. Descárgala, crea un agente a partir de ella o actualiza un agente con ella. Revisas cada cambio antes de que se escriba nada.",
    shipped: "Listas para usar",
    search: "Buscar plantillas",
    shown: "{{shown}} de {{total}}",
    noMatch: 'Ninguna plantilla coincide con "{{q}}".',
    make: "Crear un agente",
    update: "Actualizar un agente",
    download: "Descargar",
    noAgents: "Aún no hay ningún agente que actualizar.",
    readFailed: "No se pudo leer esa plantilla.",
    pickTitle: "¿Qué agente quieres actualizar?",
    pickSub: "Con {{name}}. No cambia nada hasta que hagas clic en Aplicar.",
    detail: {
      loading: "Leyendo la plantilla…",
      empty: "Esta plantilla solo tiene un nombre.",
      role: "Qué hace",
      goal: "Objetivo",
      engine: "Motor",
      model: "Modelo",
      worktree: "Worktree propio",
      tokenLimit: "Límite de tokens",
      yes: "Sí",
      flags: "Flags de inicio",
      goodAt: "Puntos fuertes",
      connections: "Conexiones",
      connectionsNote: "Solo nombres. Una clave nunca viaja en un archivo.",
      custom: "Personalizado",
      files: "Archivos: {{n}}",
      schedule: "Programación",
      webhook: "Webhook",
      permissionsNote: "Los marcas tú antes de que se apliquen.",
      rules: "Reglas",
      notes: "Notas",
      handoff: "Traspaso",
      picksLoading: "Leyendo el catálogo…",
      picksNote: "Márcalos al crear un agente y se le pedirá en un solo mensaje que los instale."
    },
    empty: {
      title: "Aún no hay plantillas de agentes",
      lead: "Esta versión no incluye ninguna y no has guardado ninguna. Puedes guardar cualquier agente como plantilla.",
      s1: "Abre un agente.",
      s2: "Haz clic en Exportar.",
      s3: "Haz clic en Guardar como plantilla."
    }
  },
  confirmSheet: {
    lead: "Tu Cloud Office y tus cuentas necesitan que confirmes esta computadora. Se hace una sola vez, en tu navegador.",
    doneWord: "Confirmado",
    close: "Cerrar"
  }
};
const avatars$7 = {
  picker: {
    cast: "Munder Difflin",
    yours: "Tus avatares",
    presets: "Predefinidos",
    showPresets: "Mostrar {{count}} predefinidos",
    hidePresets: "Ocultar predefinidos",
    "new": "Nuevo avatar",
    newHint: "Dibuja el tuyo en el editor de sprites",
    edit: "Editar {{name}}",
    customise: "Personalizar este predefinido",
    empty: "Aún no hay ninguno. Crea uno o empieza desde un predefinido.",
    preset: "Predefinido {{n}}"
  },
  editor: {
    title: "Editor de sprites",
    titleEdit: "Editar avatar",
    name: "Nombre",
    namePlaceholder: "¿Quién es?",
    preview: "Tarjeta",
    onTheFloor: "En la planta",
    skin: "Piel",
    faceShape: "Forma de la cara",
    eyes: "Ojos",
    eyeColour: "Color de ojos",
    brows: "Cejas",
    nose: "Nariz",
    mouth: "Boca",
    lipColour: "Color de labios",
    extras: "Extras",
    blush: "Rubor",
    glasses: "Gafas",
    facialHair: "Barba y bigote",
    none: "Ninguno",
    hair: "Cabello",
    hairColour: "Color de cabello",
    wardrobe: "Vestuario",
    men: "Hombres",
    women: "Mujeres",
    garment: "Prenda",
    colour: "Color",
    secondColour: "Segundo color",
    tie: "Corbata",
    noTie: "Sin corbata",
    trousers: "Pantalones",
    hex: "Hex",
    randomise: "Sorpréndeme",
    presets: "Empezar desde un predefinido",
    save: "Guardar avatar",
    cancel: "Cancelar",
    "delete": "Eliminar",
    deleteConfirm: "¿Eliminar este avatar? Los agentes que lo usan vuelven a Jim.",
    saveFailed: "No se pudo guardar el avatar. Inténtalo de nuevo."
  }
};
const teamWindow$7 = {
  title: "EQUIPO",
  tip: "Equipo ({{hint}})",
  unreadAria: "{{count}} sin leer de tu equipo",
  directory: "Compañeros de equipo",
  newCount: "{{count}} nuevos",
  escHint: "Esc cierra"
};
const ide$7 = {
  search: {
    title: "búsqueda",
    placeholder: "Buscar en este espacio de trabajo",
    run: "Buscar",
    caseTitle: "Coincidir mayúsculas y minúsculas",
    wordTitle: "Palabra completa",
    regexTitle: "Expresión regular",
    none: "Sin coincidencias",
    count: "{{hits}} en {{files}} archivos",
    truncated: "Solo se muestran los primeros resultados. Acota la búsqueda para ver el resto.",
    working: "Buscando…",
    hint: "Escribe para buscar en todos los archivos del espacio de trabajo. Se busca tanto en los nombres como en el contenido.",
    nameCount: "{{n}} nombres de archivo",
    sectionNames: "Nombres de archivo",
    sectionText: "En archivos"
  },
  status: {
    pathLabel: "Ruta del archivo",
    position: "Lín. {{line}}, col. {{col}}",
    selected: "{{n}} seleccionados",
    lines: "{{n}} líneas",
    bytesTitle: "Tamaño de este búfer en UTF-8",
    eolNone: "una línea",
    eolMixed: "finales mixtos",
    eolMixedTitle: "Este archivo usa finales de línea LF y CRLF.",
    plainText: "Texto sin formato",
    unsaved: "sin guardar",
    saving: "guardando",
    saveFailed: "error al guardar",
    onDisk: "sin cambios pendientes",
    loadingFile: "Abriendo el archivo…",
    save: "Guardar",
    branch: "Rama"
  },
  keys: {
    title: "Teclado",
    save: "Guardar este archivo",
    newFile: "Nuevo archivo",
    findFile: "Buscar un archivo por nombre",
    findText: "Buscar texto en archivos",
    closeIde: "Cerrar el IDE",
    findInFile: "Buscar en este archivo",
    replace: "Reemplazar en este archivo",
    palette: "Paleta de comandos",
    goToLine: "Ir a la línea",
    goToSymbol: "Ir al símbolo"
  },
  create: {
    title: "Nuevo archivo",
    inFolder: "En la carpeta {{folder}}",
    theWorkspace: "raíz del espacio de trabajo",
    placeholder: "nombre.ts o docs/nombre.md",
    willCreate: "Crea {{path}}",
    willMakeFolders: "Primero crea estas carpetas: {{folders}}",
    confirm: "Crear",
    creating: "Creando…",
    aimHere: "Poner el archivo nuevo en esta carpeta",
    badEmpty: "Escribe un nombre.",
    badAbsolute: "Los nombres son relativos al espacio de trabajo, así que quita la barra inicial.",
    badTraversal: "Una carpeta del nombre no puede ser . ni ..",
    badFolderNotFile: "Eso es una carpeta. Agrega un nombre de archivo después de la barra.",
    badNullByte: "Ese nombre tiene un carácter que no se permite en nombres de archivo.",
    badTooLong: "Ese nombre es demasiado largo.",
    badSpacePadded: "Un nombre no puede empezar ni terminar con un espacio.",
    noteNoExtension: "No tiene extensión, así que se abrirá como texto sin formato.",
    noteNested: "La barra crea carpetas.",
    noteHidden: "Empieza con un punto, así que el árbol lo oculta de forma predeterminada.",
    errExists: "Ya hay algo con ese nombre en la carpeta {{folder}}.",
    errNoParent: "La carpeta {{folder}} aún no existe.",
    errPermission: "No tienes permiso para escribir en la carpeta {{folder}}.",
    errReadOnly: "La carpeta {{folder}} está en un sistema de archivos de solo lectura.",
    errOutsideRoot: "Esa ruta sale del espacio de trabajo, así que se rechazó.",
    errNameRefused: "El sistema de archivos rechazó ese nombre.",
    errNoSpace: "No queda espacio en el disco."
  },
  find: {
    names: "nombres",
    text: "texto",
    namesTitle: "buscar un archivo",
    placeholder: "Escribe parte del nombre de un archivo",
    reindex: "Volver a leer la lista de archivos",
    indexing: "Leyendo la lista de archivos…",
    indexed: "{{n}} archivos",
    none: "Ningún archivo coincide",
    count: "{{n}} coincidencias",
    indexTruncated: "La lista de archivos se detuvo en {{n}} archivos, así que no aparecerá ninguna coincidencia más allá de ese límite.",
    listTruncated: "Mostrando {{shown}} de {{total}}. Escribe más para acotar."
  },
  md: {
    outline: "esquema",
    outlineToggle: "Mostrar el esquema de títulos",
    noHeadings: "Este documento no tiene títulos, así que no hay nada entre lo que saltar. Una línea que empieza con # crea uno.",
    untitledHeading: "(título vacío)",
    words: "{{n}} palabras",
    readingTime: "unos {{n}} min de lectura",
    tasks: "{{done}} de {{total}} tareas marcadas"
  },
  frame: {
    home: "Inicio",
    close: "Cerrar",
    collapseAll: "Contraer todas las carpetas",
    resize: "Arrastra para cambiar el tamaño de la barra lateral",
    openFile: "Abrir archivo",
    homeSubtitle: "{{folder}} en {{branch}} · {{count}} con cambios",
    changedCount: "{{count}} con cambios"
  },
  tabs: {
    closeOthers: "Cerrar las demás",
    closeRight: "Cerrar las de la derecha",
    duplicate: "Duplicar pestaña",
    reveal: "Mostrar en el Explorador",
    newHome: "Nueva pestaña",
    menu: "Acciones de pestaña"
  },
  side: {
    explorer: "Explorador",
    search: "Búsqueda",
    git: "Código",
    explorerTitle: "Explorador",
    searchTitle: "Buscar en archivos",
    gitTitle: "Control de código fuente"
  },
  git: {
    changes: "Cambios",
    history: "Historial",
    compare: "Comparar",
    changesHint: "Haz clic en un archivo para ver su diff con HEAD. Historial y Comparar abren pestañas REV de la misma forma."
  },
  quick: {
    placeholder: "Buscar archivos o texto en este espacio de trabajo",
    files: "Archivos",
    inFiles: "En archivos",
    commands: "Comandos",
    showAll: "Ver los {{n}} en la pestaña Búsqueda",
    none: "Nada coincide con {{query}}"
  },
  home: {
    newFileHint: "En esta carpeta",
    openFile: "Abrir archivo",
    openFileHint: "Búscalo por nombre",
    findInFiles: "Buscar en el código",
    findInFilesHint: "Cada línea, cada archivo",
    recent: "Recientes",
    changed: "Con cambios",
    recentEmpty: "Aún no se abrió nada."
  }
};
const responseStyle$7 = {
  title: "Estilo de respuesta",
  desc: "Las indicaciones que sigue cada agente al responder. Llegan a los seis motores.",
  label: "Indicaciones de estilo",
  counter: "{{used}} de {{max}} caracteres",
  atCap: "Llegaste al límite. Recorta las indicaciones para añadir más.",
  save: "Guardar estilo",
  saved: "Estilo guardado.",
  couldNotSave: "No se pudo guardar. Inténtalo de nuevo.",
  reset: "Restablecer el predeterminado",
  usingDefault: "Se usan las indicaciones predeterminadas.",
  edited: "Con tus cambios.",
  claudeStyleLabel: "Estilo de salida de Claude Code",
  claudeStyleDesc: "Claude Code tiene su propio ajuste de estilo de salida. Los agentes que se inician aquí usan Concise, que ahorra tokens. Los demás motores reciben las indicaciones de arriba.",
  claudeStyleOff: "Desactivado (predeterminado de Claude Code)",
  claudeStyleApplies: "Se aplica la próxima vez que un agente se inicie o se reinicie.",
  reach: "Claude, Codex, Gemini y Grok lo aplican en su siguiente turno. Cursor y Copilot, en el próximo mensaje que les envíe la app."
};
const newFloor$7 = {
  title: "NUEVA PLANTA: ¿POR DÓNDE EMPEZAR?",
  blurb: "Una planta es una colmena en su propia ventana y su propio proceso. Elige una carpeta que contenga una colmena, o una carpeta nueva y la app creará una colmena nueva dentro. La colmena de esta ventana se queda aquí; una colmena abierta en otra planta no se puede abrir dos veces.",
  remembered: "RECORDADAS",
  free: "abrir como planta",
  openHere: "abierta en esta planta",
  openElsewhere: "abierta en otra planta (pid {{pid}})",
  missing: "la carpeta ya no existe",
  opening: "abriendo…",
  openExisting: "abrir una carpeta existente…",
  createNew: "crear una carpeta nueva…",
  errCurrent: "Esa carpeta es la colmena en la que ya está esta planta.",
  errHeld: "Esa carpeta está abierta en otra planta (pid {{pid}}). Cierra esa planta primero o elige otra carpeta.",
  errSameData: "Una planta no puede usar la carpeta de datos de esta planta.",
  errInvalid: "Esa no es una carpeta que esta app pueda abrir.",
  errMkdir: "No se pudo crear esa carpeta: {{detail}}",
  errNoSpawner: "Abrir una colmena en su propia planta aún no está en esta versión. El selector y el bloqueo sí; el proceso por planta llega en la próxima.",
  errSpawn: "La nueva planta no se inició: {{detail}}"
};
const integrationActivity$7 = {
  slackIn: "Mensaje de {{who}} en {{where}}",
  slackInDm: "Mensaje directo de {{who}}",
  slackInAnon: "Llegó un mensaje en {{where}}",
  slackOut: "Respuesta publicada en {{where}}",
  slackOutFailed: "No se pudo publicar una respuesta en {{where}} ({{error}})",
  slackStartedPolling: "Slack se inició y busca mensajes nuevos cada cierto tiempo",
  slackStartedSocket: "Slack se inició con una conexión en vivo",
  slackStartedWebhook: "Slack se inició y recibe eventos en un enlace público",
  slackFailed: "Slack no pudo iniciarse ({{error}})",
  slackRefused: "Slack no se inició: {{error}}",
  slackStopped: "Slack se detuvo",
  slackTempNotQueued: "Un agente temporal no pudo tomar un mensaje de Slack, así que lo recibió {{godName}}",
  slackConnected: "Conexión en vivo abierta",
  slackDisconnected: "Conexión en vivo cerrada, reconectando",
  slackRateLimited: "Slack pidió a la oficina que bajara el ritmo, así que las comprobaciones se espacian",
  slackNote: "Slack: {{detail}}",
  slackSetByAgent: "{{agent}} cambió los ajustes de Slack",
  agentChangeFailed: "{{agent}} pidió un cambio que no se hizo",
  webhookIn: "Llegó una llamada y fue a {{agent}}",
  webhookInTemp: "Llegó una llamada y la tomó un agente temporal",
  webhookHeld: "Llegó una llamada y espera tu aprobación",
  webhookApproved: "Aprobaste una llamada retenida y fue a {{agent}}",
  webhookApprovedTemp: "Aprobaste una llamada retenida y la tomó un agente temporal",
  webhookDeclined: "Rechazaste una llamada retenida",
  webhookDone: "La respuesta a una llamada está lista para quien llamó",
  webhookRefusedAuth: "Se rechazó una llamada: el secreto o la firma no coincidían",
  webhookRefusedBody: "Se rechazó una llamada: su cuerpo no encajaba con este webhook",
  webhookRefusedSize: "Se rechazó una llamada: era demasiado grande",
  webhookRefusedRate: "Se rechazó una llamada: demasiadas llamadas en un minuto",
  webhookError: "Una llamada se respondió con el estado {{status}}",
  webhookAddedByAgent: "{{agent}} configuró este webhook",
  webhookEditedByAgent: "{{agent}} cambió este webhook",
  webhookSecretRotatedByAgent: "{{agent}} le dio un secreto nuevo a este webhook",
  webhookRemovedByAgent: "{{agent}} eliminó este webhook",
  connCall: "{{agent}} hizo una llamada {{method}}, respuesta {{status}}",
  connCallFailed: "{{agent}} hizo una llamada {{method}}, el servicio respondió {{status}}",
  connUnreachable: "{{agent}} hizo una llamada {{method}}, pero no se pudo contactar con el servicio",
  connDenied: "Acceso denegado a {{agent}}: esta conexión está desactivada o no está abierta para ese agente",
  connNoKey: "{{agent}} no pudo usarla: no hay ninguna clave guardada para esta conexión",
  connBadRequest: "{{agent}} hizo una llamada {{method}} que la oficina no quiso reenviar",
  connCallCut: "{{agent}} hizo una llamada {{method}} que terminó antes de que la respuesta estuviera completa",
  connTestOk: "Prueba superada, el servicio respondió {{status}}",
  connTestFailed: "Prueba fallida, el servicio respondió {{status}}",
  connTestUnreachable: "Prueba fallida, no se pudo contactar con el servicio",
  secretRead: "{{agent}} lo leyó",
  secretMissing: "{{agent}} lo pidió, pero no hay nada guardado con este nombre"
};
const quitWarning$7 = {
  title: "¿SALIR AHORA?",
  runningOne: "1 AGENTE SIGUE EN MARCHA",
  runningMany: "{{count}} AGENTES SIGUEN EN MARCHA",
  killBody: "Detener todo y salir cierra a la vez todas las sesiones de agentes en curso. Se pierde todo lo que un agente tenía en memoria y aún no había guardado.",
  killKeeps: "Todo lo ya guardado se conserva: tareas, memoria, archivos y los registros de conversación en disco. Luego la app se cierra.",
  keep: "dejarlos en marcha",
  killAll: "detener todo y salir",
  killing: "deteniendo..."
};
const paywall$7 = {
  v2: {
    title: {
      sidebar: "Deja que tus agentes trabajen <m>todo el mes</m>",
      limit: "Tus agentes llegaron al <m>límite gratis</m> del mes",
      firstrun: "Dirige tus agentes <m>como una empresa</m>",
      ended: "Hola de nuevo. Tu oficina <m>te echó de menos</m>",
      rent: "Alquila un <m>Cloud Office</m>"
    },
    sub: {
      sidebar: "Pro gratis se detiene en el límite de tokens del mes. PRO no tiene límite de tokens.",
      limit: "Obtén PRO y vuelven al trabajo ya. Pro gratis vuelve el {{date}}.",
      limitNoDate: "Obtén PRO y vuelven al trabajo ya.",
      firstrun: "Tu oficina está lista. Elige un plan o empieza en Gratis.",
      ended: "Tu licencia PRO terminó. Tus agentes y archivos siguen en este equipo.",
      rent: "Los dos planes incluyen todo lo de tu Pro."
    },
    ctx: {
      free: "Pro gratis",
      resets: "Se reinicia {{when}}",
      resetsOn: "Se reinicia el {{date}}",
      backOn: "Vuelve el {{date}}",
      ready: "Tu oficina está lista",
      ended: "Licencia PRO terminada el {{date}}",
      endedNoDate: "Tu licencia PRO terminó",
      yours: "Tu plan: Pro"
    },
    bill: {
      yearly: "Anual",
      save: "Dos meses gratis",
      billedYearly: "{{price}} facturados al año",
      billedYearlySeat: "{{price}} por puesto, facturados al año"
    },
    pro: {
      pick: "Recomendado",
      why: "Tus agentes trabajan todo el mes, sin límite de tokens.",
      c1: "Un orquestador que reparte el trabajo",
      c2: "Automatizaciones por horario o webhook",
      c3: "Memoria compartida, buscada por significado",
      c4: "Captura, graba o dicta desde cualquier app",
      moreT: "Qué incluye Pro",
      c5: "Integraciones con más de 10K herramientas, APIs y MCPs",
      c5d: "Tus agentes trabajan en las apps y servicios que ya usas, mediante sus APIs y servidores MCP.",
      launch: "Precio de lanzamiento"
    },
    cloud: {
      all: "Todo lo de Pro",
      grow: "Crece hasta {{cpu}} vCPU, {{mem}} GB de memoria y {{disk}} GB de disco.",
      on: "Siempre encendido",
      still: "Sigue trabajando",
      why: "Tu oficina en nuestro ordenador, de día y de noche.",
      c1: "Todo lo de Pro, sin límite de tokens",
      c2: "Los agentes trabajan mientras tu ordenador duerme",
      c3: "{{cpu}} vCPU, {{mem}} GB de memoria, {{disk}} GB de disco",
      moreT: "Qué incluye Max",
      moreI: "Todo lo de Pro, más un Cloud Office propio.",
      m1d: "Tu oficina funciona en una máquina nuestra, así tus agentes siguen trabajando mientras tu ordenador duerme.",
      m2: "La máquina",
      m2d: "{{cpu}} vCPU, {{mem}} GB de memoria y {{disk}} GB de disco.",
      m3: "Espacio para crecer",
      c4: "Su propio orquestador, en la nube",
      m4: "Su propio orquestador",
      m4d: "Un agente reparte el trabajo allí, como el tuyo en este ordenador.",
      os: "Sistema Linux ({{os}})",
      m6: "Sistema operativo",
      agents: "Tantos agentes como quepan en tu máquina, a toda hora",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "Sin precio por agente",
      f3: "Sandboxes de equipo de cualquier tamaño",
      you: "Tu oficina",
      their: "Oficina de {{name}}",
      p1: "¿Haces la página de precios?",
      p2: "Hecho: página de precios",
      why: "Las oficinas de tu equipo, trabajando juntas.",
      c1: "Pro para cada puesto",
      c2: "Los agentes del equipo comparten archivos y se pasan trabajo",
      c3: "Un administrador para todo el equipo",
      moreT: "Qué incluye Teams",
      m1d: "Cada compañero recibe todas las funciones de Pro.",
      m2: "Agentes que trabajan juntos",
      m2d: "Los agentes del equipo hablan entre sí, comparten archivos y se pasan trabajo, cifrado entre máquinas.",
      m3: "Un administrador",
      m4: "Puestos por invitación",
      m4d: "Tus compañeros se unen con un código de invitación del administrador.",
      m5d: "Pagas por puestos, nunca por agentes.",
      cloudAddon: "Complemento Cloud Office",
      cloudMachine: "Una computadora que funciona para siempre, 2 vCPU, 4 GB de memoria, 100 GB de disco",
      cloudAgents: "Ejecuta los agentes de tu equipo las 24 horas",
      cloudOnTop: "Además del puesto de Teams"
    },
    cta: {
      cloud: "Obtener Max",
      cloudUpgrade: "Mejorar a Max"
    },
    free: {
      stay: "Seguir en Gratis",
      back: "Vuelve el {{date}}",
      cap: "Funciones Pro hasta {{tokens}} tokens al mes.",
      topupName: "Recarga",
      topupLine: "{{price}} una vez: {{tokens}} tokens, uso a cero, sin suscripción.",
      topupBuy: "Comprar una vez"
    },
    pay: {
      note: "Cada botón abre nuestro sitio web en tu navegador, con ese plan elegido. Pagas allí, en el checkout de Stripe. Los precios no incluyen impuestos, que se suman donde correspondan."
    },
    link: {
      invite: "Tengo un código de invitación"
    },
    proof: {
      ghWhat: "Repositorio del día",
      phWhat: "Producto del día"
    },
    more: {
      link: "Más",
      aria: "Más sobre {{plan}}"
    }
  },
  title: "Dirige tus agentes como una empresa",
  haveKey: "Tengo una clave de licencia",
  buy: "Obtener PRO",
  skip: "Seguir con la versión gratuita",
  fine: "Una máquina a la vez. Abre el pago en tu navegador.",
  newChip: "Nuevo en {{version}}",
  newShort: "Nuevo",
  offer: {
    ends: "Termina el {{date}}"
  },
  price: {
    monthly: "{{amount}} al mes",
    anchor: "{{list}} Oferta de lanzamiento {{offer}} por 365 días",
    was: "antes {{amount}} por 365 días",
    listOnly: "{{amount}} al año",
    monthlyTerm: "o {{amount}} mes a mes",
    region: "Precio de tu país",
    regionAnchor: "{{list}} {{offer}} por 365 días",
    parity: "*Precio ajustado a la paridad de poder adquisitivo en {{country}}."
  },
  why: {
    local: "Funciona en tu máquina",
    switchBack: "Puedes volver cuando quieras",
    updates: "Actualizaciones incluidas"
  },
  road: {
    title: "Lo que viene",
    today: "PRO hoy",
    sandboxes: "Sandboxes",
    next: "Después",
    browser: "Uso del navegador",
    brain: "Cerebro del equipo (Teams)",
    mobile: "App móvil",
    computer: "Uso de la computadora"
  },
  tour: {
    agents: {
      name: "Agentes",
      desc: "Mira qué hace cada agente, en una sola tarjeta."
    },
    orchestrator: {
      name: "El orquestador",
      desc: "Un agente reparte el trabajo, con un tope de gasto."
    },
    tasks: {
      name: "Tareas",
      desc: "Cada trabajo es una tarjeta con un responsable."
    },
    inbox: {
      name: "Bandeja de entrada",
      desc: "Responde solo lo que te necesita."
    },
    automations: {
      name: "Automatizaciones",
      desc: "El trabajo se ejecuta con una programación o un webhook."
    },
    memory: {
      name: "Memoria",
      desc: "Pregunta qué sabe la planta, con búsqueda por significado."
    },
    rooms: {
      name: "Salas de agentes",
      desc: "Un agente junto a su terminal en vivo."
    },
    capabilities: {
      name: "Capacidades",
      desc: "Paquetes por rol de habilidades y servidores MCP, en un clic."
    },
    temps: {
      name: "Temporales",
      desc: "Contrata un agente para un trabajo y luego se va."
    }
  },
  rent: "Alquila un Cloud Office",
  alreadyPaid: "¿Ya pagaste? Vuelve a iniciar sesión",
  recoverLead: "Inicia sesión con la cuenta con la que pagaste para activar PRO en esta instalación.",
  upgradeReturnTitle: "Ver tu nuevo plan",
  upgradeReturnLead: "Elige Iniciar sesión de nuevo para ver tu nuevo plan."
};
const skillInstall$7 = {
  refused: {
    "too-many-files": "Esa habilidad tiene más de los {{files}} archivos que descarga este instalador.",
    "too-large": "Esa habilidad pesa más de los {{mb}} MB que descarga este instalador.",
    "file-too-large": "{{name}} pesa {{fileMb}} MB y este instalador descarga archivos de hasta {{mb}} MB.",
    "too-deep": "Las carpetas de esa habilidad tienen más de los {{levels}} niveles que sigue este instalador."
  }
};
const terminal$7 = {
  starting: "Iniciando la sesión de {{name}}…",
  pathLinkFailed: "No se pudo abrir este enlace. Puede que la ruta no esté disponible o pertenezca a otro equipo.",
  cliMissing: {
    title: "Falta instalar {{label}} en esta computadora.",
    customTitle: "No se encontró el comando {{bin}} en esta computadora.",
    npmWhat: "Instalar ejecuta esto en la terminal de abajo. Cuando termine, inicia sesión y luego inicia el agente.",
    nodeWhat: "Node.js no está en esta computadora. Instalar primero instala Node.js {{version}}, desde nodejs.org y con checksum verificado, y luego ejecuta esto. Cuando termine, inicia sesión y luego inicia el agente.",
    nativeWhat: "Instalar ejecuta el instalador propio de {{label}}, sin necesidad de Node.js. Cuando termine, inicia sesión y luego inicia el agente.",
    manualNodeWhat: "Node.js no está en esta computadora y aquí no hay un instalador que la app pueda ejecutar. Instala Node.js desde nodejs.org, ejecuta la línea de abajo en una terminal y luego haz clic en Comprobar de nuevo.",
    manualWhat: "La app no tiene instalador para {{label}}. Instálalo como indica su documentación y luego haz clic en Comprobar de nuevo.",
    customWhat: "Revisa el comando en los ajustes del agente, instala lo que necesite y luego haz clic en Comprobar de nuevo.",
    failed: "La instalación terminó con el código {{code}}. Sus últimas líneas:",
    refused: "No pasó nada: {{error}}.",
    install: "Instalar",
    retry: "Reintentar",
    check: "Comprobar de nuevo",
    working: "Trabajando…",
    docs: "Abrir la documentación"
  },
  cliLogin: {
    title: "Inicia sesión para continuar",
    titleKey: "Este motor necesita una clave de API",
    deviceWhat: "Abre el enlace, inicia sesión y escribe este código en la página. El agente se inicia aquí automáticamente cuando el sitio lo confirme.",
    browserWhat: "Abre el enlace e inicia sesión allí. El agente se inicia aquí automáticamente cuando el sitio lo confirme.",
    pasteWhat: "Abre el enlace e inicia sesión allí. Luego el sitio muestra un código: pégalo abajo y el agente continúa aquí.",
    keyWhat: "Pega la clave abajo. Solo se guarda en el almacén de claves de esta app y se entrega al motor cuando el agente se inicia. Reinicia el agente después de guardarla.",
    openLink: "Abrir enlace",
    copy: "Copiar",
    copied: "Código copiado",
    paste: "Continuar",
    pastePlaceholder: "Pega el código de la página",
    keyPlaceholder: "Pega la clave de API",
    saveKey: "Guardar clave",
    keySaved: "Clave guardada. Reinicia el agente para usarla.",
    useTerminal: "Usar la terminal en su lugar",
    refused: "No pasó nada: {{error}}.",
    signedIn: "Sesión iniciada. El agente está en marcha.",
    copyLink: "Copiar enlace",
    linkCopied: "Enlace copiado",
    linkFromTerminal: "Este enlace vino de la terminal, no de la app. Ábrelo solo si lo conoces.",
    deviceWhatSetup: "Abre el enlace, inicia sesión y escribe este código en la página. Cuando el sitio lo confirme, haz clic abajo en Configuración lista, iniciar agente.",
    browserWhatSetup: "Abre el enlace e inicia sesión allí. Cuando el sitio lo confirme, haz clic abajo en Configuración lista, iniciar agente."
  },
  cliSetup: {
    installingTitle: "Instalando {{label}}",
    installingBody: "Síguelo en la pestaña Terminal. Los envíos esperan hasta que el agente se inicie.",
    signinTitle: "Hay que iniciar sesión",
    signinBody: "{{command}} se está ejecutando en la pestaña Terminal. Inicia sesión allí y luego inicia el agente.",
    signinBodyFirstRun: "Se instaló {{label}}. Te pedirá que inicies sesión la primera vez que se abra, en la pestaña Terminal.",
    start: "Configuración lista, iniciar agente",
    starting: "Iniciando…",
    startFailed: "No se pudo iniciar: {{error}}",
    showTerminal: "Mostrar terminal",
    holdMissing: "Instala primero la CLI",
    holdInstalling: "Espera a que termine la instalación",
    holdSignin: "Espera a que inicies el agente",
    signedIn: "Sesión iniciada",
    signinWaiting: "Iniciar se desbloquea cuando termine el inicio de sesión.",
    signinDoneTitle: "Sesión iniciada",
    signinDoneBody: "Se completó el inicio de sesión. Inicia {{label}} cuando quieras.",
    signinFailedTitle: "El inicio de sesión no terminó",
    signinFailedBody: "{{command}} terminó antes de completar el inicio de sesión. Vuelve a ejecutarlo, o inicia el agente e inicia sesión allí.",
    retryLogin: "Volver a iniciar sesión",
    startAnyway: "Iniciar de todos modos",
    manual: "Configurar a mano",
    manualTitle: "Configurar {{label}} a mano",
    manualInstallBody: "{{command}} se ejecuta en la pestaña Terminal, con los ajustes de este agente. Cuando termine, ejecuta la CLI allí e inicia sesión.",
    manualSigninBody: "{{command}} se ejecuta en la pestaña Terminal, con los ajustes de este agente. Inicia sesión ahí.",
    manualThen: "Cuando el agente funcione en esa terminal, haz clic en Configuración lista, iniciar agente.",
    exitTitle: "{{label}} se cerró al iniciarse",
    exitBody: "Eso suele significar que no hay una sesión iniciada. El botón Iniciar sesión ejecuta {{command}} en la pestaña Terminal.",
    exitBodySaid: "Mensaje: {{line}}. El botón Iniciar sesión ejecuta {{command}} en la pestaña Terminal.",
    exitBodyNoLogin: "Eso suele significar que {{label}} no tiene una sesión iniciada. Configúralo a mano y luego inicia el agente.",
    signin: "Iniciar sesión"
  }
};
const keys$7 = {
  check: {
    title: {
      integrations: "Revisa tus integraciones",
      keys: "Revisa las claves que reciben tus agentes",
      both: "Revisa tus integraciones y claves",
      lost: "Vuelve a configurar estas claves"
    },
    intro: "Munder Difflin ahora mantiene la clave de cada integración vinculada a la dirección para la que se guardó. Cada integración de abajo envía su clave a la dirección que se muestra. Comprueba que cada dirección sea una que configuraste tú.",
    sendsTo: "Envía su clave a",
    keep: "Está bien",
    off: "Desactivar",
    kept: {
      chip: "Conservada",
      line: "Indicaste que esta dirección es correcta."
    },
    willOff: {
      chip: "Se desactivará",
      line: "Al hacer clic en Listo, la integración {{name}} se desactiva y su clave se olvida. Para volver a usarla, configura su clave otra vez en Ajustes, Integraciones."
    },
    change: "Cambiar",
    left: {
      one: "Falta 1 por responder. Hasta que respondas, sigue desactivada.",
      many: "Faltan {{n}} por responder. Hasta que respondas, siguen desactivadas.",
      both: "Faltan {{n}} por responder: {{integrations}} y {{keys}}. Hasta que respondas, siguen desactivadas."
    },
    count: {
      integration: {
        one: "1 integración",
        many: "{{n}} integraciones"
      },
      key: {
        one: "1 clave",
        many: "{{n}} claves"
      }
    },
    groups: {
      integrations: "Integraciones",
      keys: "Claves que reciben los agentes",
      lost: "No se pudieron conservar: vuelve a configurarlas"
    },
    agents: {
      note: "Estas claves se entregan a cada agente cuando se inicia. Comprueba que cada una sea una clave que configuraste para eso. Hasta que respondas, ningún agente la recibe.",
      chars: "{{n}} caracteres",
      kept: "Indicaste que esta clave es correcta. Los agentes la reciben al iniciarse.",
      willOff: "Al hacer clic en Listo, esta clave se olvida y los agentes dejan de recibirla al iniciarse. Para volver a usarla, configúrala otra vez en Ajustes, Claves y secretos."
    },
    lost: {
      text: "La actualización no pudo conservar estas claves, así que ya no están configuradas. Una clave guardada se pierde cuando la app no puede leerla o tiene un formato que la app ya no acepta, como una clave con un salto de línea. Vuelve a escribir cada una en Ajustes.",
      button: "Abrir Ajustes"
    },
    noCheck: {
      title: "No se pudieron comprobar algunas claves guardadas",
      unknown: {
        word: "Algunas claves no están en uso.",
        text: "La actualización no pudo comprobar las claves que guardaste antes, así que por ahora no se usan. Munder Difflin las comprueba de nuevo la próxima vez que se inicie. También puedes volver a escribir una clave en Ajustes."
      },
      known: {
        word: {
          one: "1 clave no está en uso.",
          many: "{{n}} claves no están en uso."
        },
        text: {
          one: "La actualización no pudo comprobar esta clave, así que por ahora no se usa. Munder Difflin la comprueba de nuevo la próxima vez que se inicie. También puedes volver a escribir la clave en Ajustes.",
          many: "La actualización no pudo comprobar estas claves, así que por ahora no se usan. Munder Difflin las comprueba de nuevo la próxima vez que se inicie. También puedes volver a escribir una clave en Ajustes."
        }
      },
      where: "Escríbelas en Ajustes: la clave de una integración en Integraciones, y una clave para tus agentes en Claves y secretos.",
      more: "y {{n}} más",
      button: "Abrir Ajustes"
    },
    saved: {
      word: "Guardado.",
      one: "Se conserva 1 clave. Los agentes la reciben al iniciarse.",
      many: "Se conservan {{n}} claves. Los agentes las reciben al iniciarse."
    },
    running: {
      word: "Reinicia {{names}}.",
      one: "{{names}} está en marcha y aún no las tiene. Un agente recibe sus claves solo al iniciarse, así que reinícialo desde su fila.",
      many: "{{names}} están en marcha y aún no las tienen. Un agente recibe sus claves solo al iniciarse, así que reinicia cada uno desde su fila.",
      more: "y {{n}} más",
      close: "Cerrar"
    },
    done: "Listo",
    saving: "Guardando",
    notSaved: {
      word: "No se guardó.",
      text: "Tus respuestas no se guardaron y no se cambió nada. Inténtalo de nuevo."
    },
    later: {
      both: "{{n}} integraciones o claves están desactivadas.",
      integration: {
        one: "1 integración está desactivada.",
        many: "{{n}} integraciones están desactivadas."
      },
      key: {
        one: "1 clave está desactivada.",
        many: "{{n}} claves están desactivadas."
      },
      lost: {
        one: "Hay que volver a escribir 1 clave.",
        many: "Hay que volver a escribir {{n}} claves.",
        rest: "La actualización no pudo conservarlas."
      },
      unchecked: {
        one: "1 clave guardada no está en uso.",
        many: "{{n}} claves guardadas no están en uso.",
        unknown: "Algunas claves guardadas no están en uso.",
        rest: "No se pudieron comprobar. Vuelve a escribirlas aquí o en Integraciones.",
        button: "Mostrarlas",
        buttonJoined: "Mostrar las claves"
      },
      rest: "Aún no las revisaste.",
      button: "Revisar ahora"
    }
  }
};
const projectIde$7 = {
  title: "Agentes en este proyecto",
  refresh: "Volver a leer",
  backToProject: "Volver al proyecto",
  uncommitted: "Archivos sin commit: {{count}}",
  unmerged: "Commits fuera de {{base}}: {{count}}",
  unknown: "Git no pudo determinar qué contiene esta carpeta.",
  working: "Trabajando",
  idle: "Inactivo",
  temp: "Temporal",
  openFiles: "Abrir archivos",
  showing: "Mostrando sus archivos",
  compare: "Comparar",
  comparing: "Comparando",
  changedSince: "Cambios desde {{base}}",
  nothingSince: "Nada cambió desde {{base}}.",
  notCommitted: "sin commit",
  compareLabel: "{{name}} desde {{base}}",
  noBase: "Esta carpeta no tiene ninguna rama con la que comparar.",
  noAgents: "Todavía ningún agente trabaja en este proyecto.",
  noGit: "Esta carpeta no tiene git, así que no hay ramas ni comparación.",
  askGit: "Pedir a {{name}} que configure git",
  askedGit: "Le pediste a {{name}} que configure git.",
  askGitText: "Por favor, configura git en {{path}} para que cada agente que trabaje ahí pueda tener su propia rama. No cambies nada más en esa carpeta.",
  worksIn: "Trabaja en {{folder}}",
  wholeFolder: "Trabaja en toda la carpeta",
  openBlocked: "Primero guarda o descarta los cambios aquí y luego vuelve a abrir {{name}}.",
  cloudNotSaved: "Sin guardar",
  cloudSaving: "Guardando en tu {{office}}",
  cloudSaved: "Guardado en tu {{office}} a las {{time}}",
  cloudNotSent: "Sin enviar",
  cloudToPick_one: "Sin guardar, queda 1 parte por elegir",
  cloudToPick_other: "Sin guardar, quedan {{count}} partes por elegir",
  cloudAsleep: "Tu {{office}} está en reposo. Sus archivos volverán a verse cuando despierte.",
  cloudWake: "Despertar",
  cloudWaking: "Despertando",
  cloudAway: "Tu {{office}} no respondió a las {{time}}. Lo que está abierto sigue en pantalla.",
  cloudTryAgain: "Reintentar",
  cloudKept: "Tus cambios se conservan solo en esta ventana, nunca en el disco de esta computadora. Se envían cuando tu {{office}} responda, con la misma comprobación de cambios en ambos lados.",
  cloudAlso: "{{name}} también está cambiando este archivo.",
  cloudAlsoSomeone: "Un agente también está cambiando este archivo.",
  cloudPickHelp: "Las partes que cambió solo un lado se mantienen tal cual. Donde ambos cambiaron las mismas líneas, elige cuál conservar. No se guarda nada hasta que elijas todas las partes.",
  cloudSameLines_one: "1 línea conservada de ambos lados",
  cloudSameLines_other: "{{count}} líneas conservadas de ambos lados",
  cloudYours: "Tu versión",
  cloudTheirs: "Versión de {{name}}",
  cloudTheirsSomeone: "Versión del agente",
  cloudUseYours: "Usar la tuya",
  cloudUseTheirs: "Usar la de {{name}}",
  cloudUseTheirsSomeone: "Usar la del agente",
  cloudHeldBig: "Los archivos grandes no se descargan hasta que lo pidas. Si lo abres aquí, se carga solo en memoria; no se guarda nada en esta computadora.",
  cloudHeldTooBig: "Este archivo pesa más de 2 MB, así que no se abre aquí. Puedes guardar una copia en esta computadora; antes te lo preguntaremos.",
  cloudHeldBinary: "Este archivo no es de texto, así que no se abre aquí. Puedes guardar una copia en esta computadora; antes te lo preguntaremos.",
  cloudOpenHere: "Abrirlo aquí",
  cloudSaveCopy: "Guardar una copia en esta computadora",
  cloudNoType: "Sin tipo",
  cloudToPick_many: "Sin guardar, quedan {{count}} partes por elegir",
  cloudSameLines_many: "{{count}} líneas conservadas de ambos lados"
};
const nps$7 = {
  question: "¿Qué probabilidad hay de que recomiendes Munder Difflin a un amigo o colega?",
  low: "Poco probable",
  high: "Muy probable",
  close: "Cerrar",
  thanks: "Gracias."
};
const usageNotice$7 = {
  title: "Qué contamos",
  text: "Contamos los tokens que usan tus agentes, además de eventos anónimos de la app, como fallos y qué funciones se usan. Nunca tus proyectos, tus mensajes ni el trabajo de tus agentes.",
  "continue": "Continuar",
  policy: "Política de privacidad",
  telemetryOff: "Se detuvo porque su conteo de tokens está desactivado. Quita CLAUDE_CODE_ENABLE_TELEMETRY y cualquier ajuste OTEL_ del bloque env de ~/.claude/settings.json y del comando que lo inicia, y vuelve a iniciarlo. Si tu organización gestiona tus ajustes de Claude Code, pregunta a tu administrador.",
  engineNotCounted: "En el plan gratuito este motor todavía no puede iniciarse, porque la app no puede contar sus tokens. Claude, Codex, Antigravity, Grok, Qwen y Crush funcionan, y Pro o Max desbloquea todos los motores."
};
const whatsNewDrop$7 = {
  kicker: "Novedades",
  close: "Cerrar",
  done: "Entendido",
  star: {
    text: "Tu estrella en GitHub me alegrará el día :)",
    button: "Dar una estrella en GitHub"
  },
  v058: {
    title: "Tu oficina, ahora <m>en la nube</m>.",
    lead: "Seis cosas que importan en {{version}}.",
    cloud: {
      title: "Cloud Office",
      tag: "Max y Teams",
      body: "Tu oficina en su propia máquina en la nube. Sus agentes siguen trabajando con tu computadora cerrada."
    },
    themes: {
      title: "Seis simulaciones nuevas",
      body: "Tus agentes viven y trabajan en ellas. Elige una en Simulación."
    },
    custom: {
      title: "Simulaciones propias",
      body: "Pide a un agente que cree la tuya. Describe el mundo en un mensaje y luego elígelo en Simulación."
    },
    integrations: {
      title: "Integraciones",
      body: "Tus agentes pueden usar más de 10K herramientas, APIs y MCPs, como Gmail, Google Calendar y Drive. Nunca ven tus contraseñas."
    },
    languages: {
      title: "Once idiomas",
      body: "Cámbialo en Ajustes, General."
    },
    pro: {
      title: "Pro es gratis hasta 200 millones de tokens al mes",
      body: "Free, Pro, Max y Teams. Compáralos en Ajustes, Facturación."
    }
  }
};
const es = {
  common: common$7,
  commandBar: commandBar$7,
  blockedBanner: blockedBanner$7,
  costHud: costHud$7,
  badge: badge$7,
  agentControl: agentControl$7,
  agentCard: agentCard$7,
  askMe: askMe$7,
  agentMenu: agentMenu$7,
  agentRow: agentRow$7,
  agentStrip: agentStrip$7,
  sidebar: sidebar$7,
  toolWaterfall: toolWaterfall$7,
  agentDetail: agentDetail$7,
  settingsHero: settingsHero$7,
  rail: rail$7,
  org: org$7,
  officeTheme: officeTheme$7,
  settings: settings$7,
  commandCenter: commandCenter$7,
  addAgent: addAgent$7,
  onboarding: onboarding$7,
  office: office$7,
  stationFloor: stationFloor$7,
  error: error$7,
  recovery: recovery$7,
  looks: looks$7,
  projectTheme: projectTheme$7,
  integrity: integrity$7,
  graphics: graphics$7,
  codexLayer: codexLayer$7,
  history: history$7,
  where: where$7,
  setupPanel: setupPanel$7,
  aiEngines: aiEngines$7,
  devicePicker: devicePicker$7,
  realtimeToggle: realtimeToggle$7,
  updatesSection: updatesSection$7,
  triggersTab: triggersTab$7,
  contextSection: contextSection$7,
  schedulesSection: schedulesSection$7,
  webhooksSection: webhooksSection$7,
  triggersUi: triggersUi$7,
  triggerHistory: triggerHistory$7,
  fileTree: fileTree$7,
  fileEditor: fileEditor$7,
  gitTab: gitTab$7,
  fullscreenTerminal: fullscreenTerminal$7,
  memoryPanel: memoryPanel$7,
  threads: threads$7,
  skillsTab: skillsTab$7,
  workersTab: workersTab$7,
  memoryGraph: memoryGraph$7,
  integrations: integrations$7,
  kanban: kanban$7,
  queueComposer: queueComposer$7,
  idePanel: idePanel$7,
  gitPanes: gitPanes$7,
  imagePreview: imagePreview$7,
  team: team$7,
  firstRun: firstRun$7,
  mode: mode$7,
  pro: pro$7,
  avatars: avatars$7,
  teamWindow: teamWindow$7,
  ide: ide$7,
  responseStyle: responseStyle$7,
  newFloor: newFloor$7,
  integrationActivity: integrationActivity$7,
  quitWarning: quitWarning$7,
  paywall: paywall$7,
  skillInstall: skillInstall$7,
  terminal: terminal$7,
  keys: keys$7,
  projectIde: projectIde$7,
  nps: nps$7,
  usageNotice: usageNotice$7,
  whatsNewDrop: whatsNewDrop$7
};
export default es;
