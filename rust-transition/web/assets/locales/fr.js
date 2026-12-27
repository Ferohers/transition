const common$4 = {
  on: "activé",
  off: "désactivé",
  cancel: "annuler",
  save: "enregistrer",
  close: "fermer",
  back: "retour",
  next: "suivant",
  finish: "terminer",
  saving: "enregistrement...",
  copy: "copier",
  "delete": "supprimer",
  hide: "masquer",
  show: "afficher",
  search: "rechercher",
  tokens: "tokens",
  restarting: "redémarrage…",
  add: "ajouter",
  errorDetail: "Détail : {{detail}}",
  "continue": "continuer"
};
const commandBar$4 = {
  free: "libre",
  skill: "/skill",
  quick: "rapide",
  placeholder: "Saisissez une commande",
  placeholderBusy: "Ada travaille...",
  placeholderBlocked: "Ada a besoin de vous...",
  send: "envoyer",
  busyNote: "Ada utilise un outil en ce moment. Mettez en file d'attente ou mettez en pause.",
  blockedNote: "Approbation requise."
};
const blockedBanner$4 = {
  needsYou: "a besoin de vous"
};
const costHud$4 = {
  spendCap: "Plafond de dépenses",
  none: "aucun",
  usd: "USD",
  off: "(désactivé)",
  thisSession: "{{usd}} pour cette session",
  thisSessionWithCap: "{{usd}} pour cette session / {{cap}}",
  audioTokens: "Tokens audio : {{input}} en entrée · {{output}} en sortie",
  overCap: "Plafond de dépenses dépassé : il est temps de conclure.",
  nearCap: "Plafond de dépenses bientôt atteint.",
  lastSession: "Dernière session : {{usd}}",
  noSession: "Aucune session vocale active.",
  compactTitle: "{{count}} tokens audio vocaux pour cette session",
  tok: "tok"
};
const badge$4 = {
  idle: "inactif",
  thinking: "en cours",
  working: "en cours",
  waiting: "en attente",
  blocked: "a besoin de vous",
  success: "terminé",
  ghost: "parti",
  compacting: "compactage",
  looping: "en boucle",
  typing: "votre brouillon"
};
const agentControl$4 = {
  deliveryPaused: "messages en attente retenus (tout l'étage)",
  halting: "arrêt après cette étape…",
  steersQueued: "{{count}} notes en attente",
  steerPlaceholder: "envoyez une note à cet agent… (elle arrive comme contexte à son prochain tour, rien n'est saisi dans son terminal)",
  steer: "orienter",
  flashResumed: "outils de nouveau autorisés",
  flashPaused: "outils bloqués à partir du prochain appel",
  flashHalt: "s'arrêtera après l'étape en cours",
  flashSteer: "note en attente, elle arrivera à son prochain tour",
  allowTools: "autoriser les outils",
  allowToolsTip: "Rendez-lui ses outils. L'agent garde sa session et reprend là où il s'était arrêté.",
  allowToolsAria: "Autoriser de nouveau les outils",
  blockTools: "bloquer les outils",
  blockToolsTip: "L'agent continue de réfléchir et de vous parler, mais ne peut rien lire, écrire ni exécuter tant que vous ne l'autorisez pas de nouveau. Immédiat et réversible.",
  blockToolsAria: "Empêcher cet agent d'utiliser des outils",
  stopAfterStep: "arrêter après cette étape",
  stopAfterStepTip: "Laissez-le finir l'étape en cours, puis il s'arrête. Le processus et sa session sont conservés, donc Redémarrer et Continuer peuvent le reprendre. Pour mettre fin au processus immédiatement, utilisez le X.",
  stopAfterStepAria: "Arrêter cet agent après l'étape en cours",
  steerTip: "Remet une note à l'agent à la fin de son tour en cours. Cela n'interrompt pas ce qu'il fait maintenant, et rien n'est saisi dans son terminal.",
  steerAria: "Envoyer une note à cet agent"
};
const agentCard$4 = {
  boss: "PATRON",
  contextTitle: "Contexte : {{used}} / {{limit}} tokens ({{pct}} %)",
  contextGaugeTitle: "Jauge de contexte : se remplit dès que l'agent signale une activité",
  doingTasks: "travaille activement sur {{count}} tâche, cliquez pour ouvrir",
  doingTasksPlural: "travaille activement sur {{count}} tâches, cliquez pour ouvrir",
  editNote: "Modifier la note privée",
  addNote: "Ajouter une note privée",
  editNoteAria: "Modifier la note de {{name}}",
  noteAria: "Note de {{name}}"
};
const askMe$4 = {
  emptyTitle: "Rien ne vous attend pour l'instant. 🌿",
  emptySub: "Quand l'équipe bloque une tâche en attendant votre retour (une question à laquelle répondre ou une action que vous seul pouvez faire), elle apparaît ici (et sur le tableau « Demandez-moi » de l'étage).",
  openDetail: "ouvrir le détail complet de la tâche",
  dismissTitle: "ignorer : retirer du tableau « Demandez-moi » sans répondre (l'historique est conservé)",
  dismissAria: "ignorer cette demande",
  answerPlaceholder: "Votre réponse, ou « fait » avec le résultat… (Ctrl+Enter pour envoyer)",
  sending: "envoi…",
  respond: "répondre et débloquer",
  viewAnswers: "VOIR {{count}} RÉPONSE PRÉCÉDENTE",
  viewAnswersPlural: "VOIR {{count}} RÉPONSES PRÉCÉDENTES",
  viewAnswersHistory: "ouvrir le détail de la tâche avec tout l'historique des questions et réponses",
  blockingDownstream: "BLOQUE {{count}} TÂCHE EN AVAL",
  blockingDownstreamPlural: "BLOQUE {{count}} TÂCHES EN AVAL",
  more: "… +{{count}} de plus",
  kind: {
    choose: "CHOISIR",
    question: "QUESTION"
  },
  pickAny: "CHOIX MULTIPLE",
  asked: "posée : {{when}}",
  recommended: "RECOMMANDÉ",
  notePlaceholder: "Autre chose, ou une note (facultatif)… (Ctrl+Enter pour envoyer)",
  answerWith: "répondre : {{choice}}",
  pickFirst: "choisissez une option ou écrivez une note",
  answered: "RÉPONDU",
  answeredAt: "réponse : {{when}}",
  notSent: "non envoyé",
  gone: "La question a changé ou a été fermée pendant que vous écriviez.",
  goneKept: "Ce que vous avez écrit, à copier si vous en avez encore besoin :",
  failed: "Votre réponse est toujours dans le champ. Réessayez."
};
const agentMenu$4 = {
  open: "Ouvrir",
  message: "Envoyer un message",
  pauseTools: "Suspendre les outils",
  resumeTools: "Reprendre les outils",
  hold: "Prendre en 1:1",
  release: "Libérer le 1:1",
  rename: "Renommer",
  addNote: "Ajouter une note",
  editNote: "Modifier la note",
  archive: "Archiver"
};
const agentRow$4 = {
  crashed: "PLANTÉ",
  stopped: "ARRÊTÉ",
  finished: "TERMINÉ",
  noProject: "AUCUN PROJET",
  contextTitle: "Contexte : {{pct}} % de la fenêtre",
  noSession: "aucune session",
  oneOnOne: "À vous en 1:1, l'orchestrateur ne s'en occupe pas"
};
const agentStrip$4 = {
  privateNote: "NOTE PRIVÉE · {{name}}",
  done: "Terminé",
  closeNoteEditor: "Fermer l'éditeur de note",
  notePlaceholder: "une ligne par puce…",
  oneLineOneBullet: "une ligne = une puce · esc pour fermer",
  addAgent: "ajouter un agent",
  restoringTitle: "Les agents de votre session précédente sont relancés avec leurs identifiants d'origine, pour que leur mémoire et leurs boîtes de réception soient rattachées.",
  restoreTitle: "Session précédente : {{names}}",
  restoringTeam: "restauration de votre équipe…",
  restoreTeam: "restaurer l'équipe ({{count}}) ▴",
  previousSession: "session précédente",
  restorable: "{{name}} : restaurable depuis la dernière session",
  dismiss: "Ignorer {{name}} : retirer définitivement de la liste de restauration",
  dismissAria: "Ignorer {{name}}",
  restoreAll: "tout restaurer ({{count}})"
};
const sidebar$4 = {
  terminal: "terminal",
  history: "historique",
  git: "git",
  messages: "messages",
  traces: "traces"
};
const toolWaterfall$4 = {
  fresh: "frais {{tokens}}t",
  cache: "cache {{tokens}}t ({{pct}} %)",
  total: "{{tokens}}t au total",
  noTelemetry: "pas encore de télémétrie en direct : lancez ou relancez cet agent pour l'instrumenter",
  empty: "Aucun appel d'outil capturé pour l'instant. Chaque outil exécuté par l'agent apparaît ici avec sa durée réelle.",
  barOk: "{{tool}} · {{ms}} ms · ok",
  barFailed: "{{tool}} · {{ms}} ms · échec"
};
const agentDetail$4 = {
  open: "ouvrir",
  opening: "...",
  ok: "ok",
  err: "erreur",
  inFullscreen: "En mode focus",
  fullscreenDesc: "Ce terminal est ouvert en mode focus. Appuyez sur Esc ou quittez le mode focus pour le ramener ici.",
  noPty: "Pas de PTY",
  noPtyDesc: "Cet agent n'a pas de terminal actif. Lancez un agent via « ajouter un agent » pour utiliser l'onglet terminal.",
  killConfirm: "Fermer {{name}} ? Le processus PTY va s'arrêter et l'agent sera archivé (conservé dans l'historique, retiré de l'étage). Un dossier de travail avec des modifications non commitées est conservé.",
  ideTip: "Ouvrir l'IDE : parcourir et modifier les fichiers de {{project}}, et voir les modifications non commitées sous forme de diff.",
  terminalTip: "Ouvre l'application terminal de votre système dans {{cwd}} : un shell normal dans le dossier de cet agent, distinct du terminal propre à l'agent.",
  openIde: "Ouvrir l'IDE",
  ide: "IDE",
  openTerminalAria: "Ouvrir un terminal système dans le dossier de cet agent"
};
const settingsHero$4 = {
  sponsoredBy: "Sponsorisé par",
  visit: "visiter",
  whatsNew: "nouveautés",
  whatsNewTitle: "Afficher les notes de version de la dernière mise à jour qui vous a été signalée",
  starOnGitHub: "mettre une étoile sur GitHub",
  reportProblem: "signaler un problème",
  fullChangelog: "journal des modifications complet →",
  announcement: "Annonce",
  proLaunch: "La v0.5.0 arrive avec Munder Difflin Pro.",
  proCommunityFree: "L'édition Community reste gratuite, reste ouverte et continue de recevoir des mises à jour.",
  proParagraph: "Pro arrive avec de nouvelles fonctionnalités et intégrations, d'autres seront publiées au fil de l'année, et garde une longueur d'avance sur Community, pour les utilisateurs avancés qui veulent exploiter tout le potentiel des agents de code et des harness d'agents. La feuille de route Pro comprend aussi une application mobile.",
  foundersWallTitle: "Vous êtes sur le mur des fondateurs ?",
  foundersWallBody: "Un mois de Munder Difflin Pro offert, puis 50 % de réduction sur le forfait annuel. Pour les 100 premières personnes sur le mur.",
  seeTheWall: "voir le mur",
  joinDiscord: "rejoindre Discord",
  account: {
    signedInAs: "Connecté en tant que {{email}}",
    allowance: "Pro gratuit ce mois-ci : {{used}} tokens utilisés sur {{tokens}}. Réinitialisation le {{date}}.",
    allowanceSpent: "Le Pro gratuit est épuisé pour ce mois-ci. Il revient le {{date}}.",
    signedIn: "Connecté sur cet ordinateur"
  },
  plans: {
    title: "Ce qu'apportent les forfaits payants",
    pro: "PRO débloque l'espace de travail professionnel pour une personne : toute la suite desktop et chaque fonctionnalité individuelle, avec une seule clé de licence.",
    teams: "TEAMS réunit les clones de toute l'équipe sur un même étage : messagerie chiffrée entre ordinateurs, places sur invitation et une seule console pour tout piloter.",
    cta: "Voir les forfaits sur le site web"
  }
};
const rail$4 = {
  addAgent: "Ajouter un agent",
  agents: "Agents",
  collapse: "Réduire la barre",
  company: "Entreprise",
  dashboard: "Tableau de bord",
  expand: "Développer la barre",
  inbox: "Boîte de réception",
  memory: "Mémoire",
  newTask: "Nouvelle tâche",
  org: "Org",
  projects: "Projets",
  requests: "Demandes",
  tasks: "Tâches",
  team: "Équipe",
  title: "Navigation",
  unassigned: "Non assigné",
  work: "Travail"
};
const org$4 = {
  active: "Actifs",
  chart: "Organigramme",
  list: "Liste",
  colAgent: "Agent",
  colRole: "Rôle",
  colModel: "Modèle",
  colStatus: "Statut"
};
const officeTheme$4 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "Une équipe enseignante magique au travail"
    },
    "open-seas": {
      name: "One Fragment",
      description: "Un équipage sur un navire en bois"
    },
    playroom: {
      name: "Toy Tale",
      description: "Une équipe de jouets au travail"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "Une équipe sous les néons"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "Une équipe au bureau exécutif"
    },
    "hacker-house": {
      name: "South of Market",
      description: "Une startup en colocation"
    }
  },
  title: "Thème du bureau",
  notRead: "Impossible de lire le thème de ce bureau. Rouvrez les Paramètres pour réessayer.",
  forProject: "L'étage de {{project}}. Chaque projet a le sien.",
  current: "actuel",
  onSave: "change à l'enregistrement",
  on: "Activé",
  off: "Désactivé",
  keepsAgents: "À l'enregistrement, chaque agent passe à {{label}}. Les noms, la mémoire et le travail restent ; seule l'apparence change."
};
const settings$4 = {
  billing: {
    title: "Offres",
    period: "Période de facturation",
    monthly: "Mensuel",
    perMonth: "par mois",
    perYear: "par an",
    perSeatMonth: "par place et par mois",
    perSeatYear: "par place et par an",
    current: "Ton offre",
    priceLater: "Prix sur notre site",
    comingSoon: "Bientôt",
    plan: {
      free: {
        name: "Gratuit",
        blurb: "Les fonctions Pro dans la limite du quota mensuel gratuit de tokens."
      },
      pro: {
        name: "Pro",
        blurb: "Toutes les fonctions Pro, sans plafond de tokens."
      },
      cloud: {
        name: "Max",
        blurb: "Pro inclus, et ton bureau sur sa propre machine qui ne dort jamais."
      },
      teams: {
        name: "Teams",
        blurb: "Pro pour chaque place, un admin et des sandboxes d'équipe de toute taille."
      }
    },
    alwaysOn: "Un agent toujours actif",
    mobile: "App mobile",
    size: {
      words: "{{cpus}} CPU, {{memory}} de mémoire, {{disk}} Go de disque"
    },
    opened: "Ouvert dans ton navigateur. À ton retour, ton offre se met à jour ici.",
    dashboard: "Ouvrir le tableau de facturation",
    manageOpened: "La facturation est ouverte dans ton navigateur. Tu y changes ta carte, passes du mensuel à l'annuel ou l'inverse, ou résilies.",
    plusTax: "Les prix s'entendent hors taxes, ajoutées là où elles s'appliquent.",
    notOpened: "Ton navigateur n'a pas pu s'ouvrir.",
    endsAt: "Payé jusqu'au {{date}}.",
    cancelAtEnd: "Ton Cloud Office s'arrête le {{date}}. Pro continue jusque-là.",
    grandfathered: "Tu renouvelles au prix payé la première fois.",
    teams: {
      setUp: "Créer une équipe"
    }
  },
  codexFolders: {
    title: "Dossiers Codex que vous avez autorisés",
    desc: "Un agent Codex dans l'un de ces dossiers exécute les hooks, serveurs MCP et règles propres au dossier. Retirez l'autorisation pour l'en empêcher dès son prochain démarrage.",
    withdraw: "retirer",
    empty: "Aucun. Un agent Codex dont le dossier a ses propres paramètres Codex attend votre accord avant de démarrer.",
    waitingTitle: "En attente de votre accord",
    waitingDesc: "Un intérimaire, ou un agent embauché à la voix, a tenté de démarrer dans ces dossiers. Il n'a aucun écran pour vous demander, il n'a donc pas démarré. N'autorisez un dossier que si vous faites confiance à son dépôt.",
    allow: "autoriser"
  },
  title: "PARAMÈTRES",
  changeHomeTitle: "CHANGER DE DOSSIER PRINCIPAL",
  resetTitle: "TOUT RÉINITIALISER ?",
  close: "Fermer",
  save: "Enregistrer",
  change: "modifier...",
  apply: "application...",
  moveAndRestart: "déplacer et redémarrer",
  switchAndRestart: "changer et redémarrer",
  resetting: "réinitialisation...",
  eraseEverything: "tout effacer et redémarrer",
  nav: {
    general: "Général",
    theme: "Thème",
    prerequisites: "Prérequis",
    agentsModels: "Agents et modèles",
    cloudOffice: "Cloud Office",
    billing: "Facturation",
    autonomyBudgets: "Autonomie et budgets",
    connections: "Connexions",
    voice: "Voix de l'orchestrateur",
    dictation: "Dictée et réunions",
    memoryKnowledge: "Mémoire et connaissances",
    keysSecrets: "Clés et secrets",
    developer: "Développeur"
  },
  developer: {
    cloud: {
      title: "Cloud Office (développement)",
      connect: "Se connecter à un daemon local",
      connectDesc: "Affiche la section Cloud Office avec un daemon sur cet ordinateur. Uniquement pour les builds compilés depuis les sources.",
      address: "Adresse",
      key: "Clé",
      connected: "Connecté au daemon local, {{n}} agents",
      nothing: "Rien n'écoute à cette adresse."
    }
  },
  changeHome: {
    newHome: "Nouveau dossier principal",
    moveTitle: "Déplacer les données existantes (recommandé)",
    moveDesc: "Copie le hive de ce harness (chaque agent, souvenir et tâche) et le palais de la mémoire sémantique dans le nouveau dossier. L'ancien dossier reste intact, comme sauvegarde que vous pourrez supprimer plus tard.",
    freshTitle: "Repartir de zéro",
    freshDesc: "Pointe le harness vers le nouveau dossier (vide). Vos données existantes restent dans l'ancien dossier, simplement inutilisées."
  },
  resetConfirm: {
    body: "Cela efface définitivement tous les souvenirs de {{godName}} et l'ensemble du hive, sans retour possible. Les sessions en cours seront arrêtées et l'application redémarrera sur la configuration initiale. Êtes-vous sûr ?"
  },
  general: {
    homeFolder: "Dossier principal",
    openLastHive: "Ignorer le choix de configuration au lancement",
    openLastHiveDesc: "Rouvre directement ce dossier au lieu de demander quelle configuration ouvrir. À activer sur un ordinateur devant lequel personne n'est assis, où le sélecteur bloquerait l'étage jusqu'à ce que quelqu'un clique.",
    environment: "Environnement",
    keepAwake: "Garder le Mac éveillé pendant que les agents tournent",
    keepAwakeDesc: "Empêche la mise en veille de l'écran pour que les planifications et les terminaux se déclenchent à l'heure. Consomme de la batterie : idéal sur secteur.",
    keepAgentOrder: "Garder mon ordre des agents",
    keepAgentOrderInfo: "Désactivé : la barre latérale place en haut les agents utilisés le plus récemment. Activé : l'ordre reste tel que vous l'avez défini. Faites glisser la poignée sous l'image d'un agent pour le déplacer dans son projet, ou faites glisser le nom d'un projet pour déplacer tout le projet. Monter et Descendre dans le menu de la ligne fonctionnent aussi. Prend effet quand vous appuyez sur Enregistrer.",
    remainingQuota: "Quota restant",
    quotaDesktop: "Afficher sur ordinateur",
    quotaMobile: "Afficher sur mobile",
    resetQuota: "Réinitialiser la position du widget",
    moveQuota: "Faites glisser ou utilisez les flèches pour déplacer le widget",
    hideQuota: "Masquer le widget de quota jusqu’à sa réactivation dans Général",
    sidebarGroupByProject: "Regrouper les agents par projet",
    sidebarGroupByProjectInfo: "Désactivez cette option pour afficher une seule liste. L’orchestrateur reste en tête et les affectations restent inchangées.",
    sidebarAgentsNotesOnly: "La barre latérale n'affiche que les agents et les notes",
    sidebarAgentsNotesOnlyInfo: "Activé : chaque agent de la barre latérale affiche son nom, son statut et sa note, sans ligne « Demandez-moi » ni tâches. Les questions attendent toujours sous la cloche en haut à droite.",
    simpleMode: "Expliquer simplement",
    simpleModeDesc: "Les agents vous expliquent les choses en langage clair plutôt qu'en jargon d'ingénieur.",
    graphics: "Graphismes",
    graphicsDesc: "Comment l'application affiche les terminaux et l'étage. Auto utilise la carte graphique (GPU) quand elle fonctionne, et le processeur (CPU) sinon. Choisissez CPU seulement si l'étage ou les terminaux restent vides ou clignotent. S'applique au prochain démarrage.",
    notifications: "Notifications",
    desktopNotifications: "Notifications de bureau",
    desktopNotificationsDesc: "Notifications natives quand un agent termine ou a besoin de votre intervention.",
    maintenance: "Maintenance",
    autoCompact: "Compactage automatique planifié",
    autoCompactDesc: "Compacte un agent à la fin de son tour quand son contexte dépasse le seuil. Un moteur qui ne signale aucun nombre de tokens est compacté selon un minuteur. Activé par défaut. Réglez le seuil et le minuteur dans Automatisations (Déclencheurs en Classic).",
    autoUpdate: "Mise à jour automatique",
    autoUpdateDesc: "Vérifie les releases GitHub et télécharge les mises à jour en arrière-plan ; vous choisissez quand redémarrer. Ne redémarre jamais tout seul.",
    telemetry: "Données d'utilisation",
    telemetryRequired: "Obligatoire",
    language: "Langue",
    languageDesc: "Choisissez la langue de l'interface de l'application. L'anglais est la langue par défaut.",
    dangerZone: "ZONE DANGEREUSE",
    dangerDesc: "La réinitialisation efface les souvenirs de {{godName}}, tout le hive (chaque agent, message, tâche et le tableau), le palais de la mémoire sémantique et tous les paramètres, puis vous ramène à la configuration initiale.",
    resetStartOver: "réinitialiser et recommencer",
    arabicTerminal: "Texte arabe / RTL dans les terminaux",
    arabicTerminalDesc: "Affiche les terminaux avec le moteur de texte du navigateur, pour que l'arabe soit lié et se lise de droite à gauche (xterm ne gère pas le bidi lui-même). Désactivé, c'est le rendu GPU : plus rapide, mais aveugle au RTL. S'applique aux terminaux ouverts comme aux nouveaux.",
    arabicTerminalFollowsLanguage: "Suit la langue de l'application. Changez-le ici pour forcer l'un ou l'autre réglage : ce choix est conservé même si vous changez à nouveau de langue.",
    seasonTheme: "Décorations d'Halloween",
    seasonThemeDesc: "Citrouilles, chauves-souris et costumes. Uniquement avec le thème Munder Difflin."
  },
  agentsModels: {
    defaultModel: "Modèle d'agent par défaut",
    defaultModelDesc: "Chaque nouvel agent Claude lancé ({{godName}} compris) démarre sur ce modèle, sauf choix différent pour un agent. Marqué « · default » dans les sélecteurs de modèle.",
    savedNote: "enregistré : s'applique aux agents lancés ensuite",
    saveFailed: "échec de l'enregistrement",
    advanced: "Avancé",
    maxTurns: "Tours max. par exécution",
    unlimited: "illimité",
    blankUnlimited: "vide = illimité"
  },
  autonomy: {
    autonomy: "Autonomie",
    autoOn: "Autonome : les agents agissent sans demander",
    autoOff: "Demander d'abord : les agents attendent l'approbation des outils",
    autoDesc: "S'applique aux agents lancés ensuite (la commande de chaque agent peut toujours le remplacer).",
    lasting: "{{god}} peut ajouter des agents permanents",
    lastingOn: "{{god}} peut ajouter sans vous demander un agent qui reste dans l'effectif. Chacun consomme des tokens que vous n'avez pas approuvés, et chacun est listé dans votre Boîte de réception.",
    lastingOff: "Vous seul. Une demande de {{god}} attend, et s'exécute si vous activez cette option.",
    lastingYes: "moi et {{god}}",
    lastingNo: "moi seul",
    autonomous: "autonome",
    askFirst: "demander d'abord",
    breaker: "Disjoncteur",
    breakerDesc: "Protège contre les agents et les dépenses qui s'emballent. Le disjoncteur réoriente, puis restreint, puis arrête un agent qui dépasse ces seuils.",
    velocity: "débit de tokens (tok/min)",
    velocityPlaceholder: "ex. 200000",
    repeatedLimit: "limite d'outil répété",
    errorStormLimit: "limite de rafale d'erreurs",
    defaultPlaceholder: "par défaut",
    hardStop: "Arrêt forcé",
    hardStopDesc: "Au déclenchement, TUER l'agent au lieu de seulement le restreindre. Désactivé = orienter d'abord (recommandé).",
    killOnTrip: "tuer au déclenchement",
    steerFirst: "orienter d'abord",
    saved: "enregistré",
    hygiene: "Archivage",
    hygieneDesc: "Les anciennes cartes passent dans une archive à côté du registre et restent consultables sous Archivées sur l'écran Tâches. Une question qui attend depuis trop longtemps est signalée, jamais archivée. Au-delà du plafond de tokens, {{godName}} est sollicité une fois pour condenser le tableau ; son texte complet est d'abord conservé dans board-archive.md.",
    ticketPrefix: "Préfixe des clés de ticket",
    ticketPrefixHint: "Trois lettres majuscules ou chiffres, en commençant par une lettre. Les nouvelles cartes reçoivent des clés comme {{example}}.",
    hygieneField: {
      doneArchiveDays: "archiver les tâches terminées après (jours)",
      staleFlagDays: "signaler les tâches inactives après (jours)",
      staleArchiveDays: "archiver les tâches inactives après (jours)",
      askNagDays: "rappeler une question ouverte après (jours)",
      boardTokenCap: "condenser le tableau au-delà de (tokens)"
    }
  },
  memory: {
    semanticMemory: "Recherche dans la mémoire",
    crossSession: "Rappel entre sessions",
    crossSessionDesc: "Les notes des agents sont indexées pour que l'équipe puisse y chercher par le sens, pas seulement par les mots exacts.",
    kg: "Graphe de connaissances",
    kgTitle: "Base de connaissances d'entreprise",
    kgDesc: "Ajoutez vos documents, images et PDF ; les agents les interrogent à la demande via l'outil kg.",
    adding: "ajout…",
    addFiles: "ajouter des fichiers…",
    docCount: "{{count}} document indexé",
    docCountPlural: "{{count}} documents indexés",
    modelDesc: "Rapide couvre l'anglais. Multilingue couvre toutes les langues et télécharge un modèle plus volumineux.",
    folder: "Dossier de mémoire",
    noFolder: "Créé la première fois qu'un agent écrit une note.",
    reveal: "Afficher dans le dossier",
    codex: {
      title: "Mémoires Codex dans la recherche",
      desc: "Copie dans la recherche ce qu'un agent Codex retient seul, pour que les autres agents le trouvent. Seulement les mémoires, jamais ses sessions ni ses journaux. Désactivé tant que vous ne l'activez pas : une mémoire Codex peut contenir des informations sur une personne ou un client.",
      on: "Copié dans la recherche",
      off: "Non copié"
    }
  },
  connections: {
    responder: {
      heading: "Qui répond aux messages entrants",
      hint: "Une demande Slack ou le message d'un coéquipier arrive chez cet agent. S'il ne tourne pas, {{godName}} s'en charge.",
      orchestrator: "{{godName}} (recommandé)",
      temp: "Un intérimaire",
      tempClone: "Un intérimaire, clone de {{name}}"
    },
    slack: "Slack",
    slackIntegration: "Intégration Slack",
    showSlackHelp: "Afficher les étapes de connexion à Slack",
    slackDesc: "Votre équipe envoie du travail depuis un fil Slack et lit la réponse dans ce même fil. {{godName}} répond, sauf si vous avez choisi un autre agent en haut de cet onglet.",
    connected: "● Connecté",
    notConnected: "○ Non connecté",
    signingSecret: "Signing Secret",
    signingSecretPlaceholder: "App Slack -> Basic Information -> Signing Secret",
    botToken: "Token du bot",
    channelId: "ID du canal (facultatif)",
    channelPlaceholder: "C0123... ou vide pour tous",
    port: "Port",
    proactivePosting: "Publication proactive (à l'initiative de l'app), désactivée par défaut",
    start: "démarrer",
    connectedBtn: "connecté",
    stop: "arrêter",
    listening: "à l'écoute",
    stopped: "arrêté",
    requestUrl: "Request URL : à coller dans Event Subscriptions de Slack",
    lastRequestUrl: "dernière Request URL : Slack la réutilise jusqu'à ce que vous arrêtiez",
    slackHint: "Dans votre app Slack : activez Event Subscriptions, ajoutez l'événement bot message.channels / message.groups, indiquez la Request URL ci-dessus et réinstallez l'app dans votre espace de travail. L'URL du tunnel change à chaque redémarrage : collez-la de nouveau après avoir appuyé sur démarrer.",
    webhooks: "Déclencheurs webhook",
    showWebhookHelp: "Afficher le format de l'API webhook",
    webhooksDesc: "Un point de terminaison par appelant, chacun avec son propre secret et son mode. Ils partagent tous un même serveur, donc un webhook de plus ne coûte rien.",
    listeningOn: "● À l'écoute",
    notListening: "○ Pas à l'écoute",
    addWebhook: "ajouter un webhook",
    webhookWarning: "Chaque webhook que vous activez est un point de terminaison PUBLIC auquel quiconque détient son secret peut envoyer des requêtes. Les nouveaux sont désactivés au départ.",
    noWebhooks: "Aucun webhook pour l'instant. Ajoutez-en un pour donner à un outil une URL à laquelle confier du travail.",
    namePlaceholder: "qui l'appelle ?",
    sure: "sûr ?",
    url: "URL",
    endpointPlaceholder: "démarre dès que le serveur webhook est à l'écoute",
    secret: "Secret",
    rotate: "renouveler",
    mode: "Mode",
    webhooksHint: "Les appelants envoient un POST à l'URL d'un webhook avec son secret dans l'en-tête x-md-webhook-secret. Chacun vérifie les corps de requête selon son propre schéma JSON : modifiez-le dans l'onglet Déclencheurs du Centre de commande de {{godName}}, où se trouve aussi l'historique de tout ce qui est arrivé.",
    slackWay: {
      heading: "Comment Slack joint le bureau",
      laptop: "Une seule méthode à la fois. Chacune exige que le bureau soit ouvert et l'ordinateur portable éveillé.",
      polling: {
        label: "Vérifier les messages",
        hint: "Recommandé. Un seul token, aucune URL publique. Rattrape le retard après une interruption.",
        foot: "Le bureau demande régulièrement à Slack les nouveaux messages. Un message arrivé pendant que l'ordinateur portable dort est récupéré à la vérification suivante."
      },
      help: {
        polling: "Connecter Slack : vérifier les messages\n\n1. api.slack.com/apps › Create New App › From scratch. Nommez-la Munder Difflin et choisissez votre espace de travail.\n2. OAuth & Permissions › Bot Token Scopes : ajoutez channels:history, groups:history, chat:write et files:read. Installez l'app dans l'espace de travail.\n3. Copiez le Bot User OAuth Token (xoxb) dans le champ Token du bot ici, et l'ID du canal dans Canal.\n4. Invitez le bot dans ce canal : /invite @MunderDifflin\n5. Appuyez sur Tester la connexion, puis sur Activer. Pas d'Event Subscriptions, pas de Request URL.",
        socket: "Connecter Slack : rester connecté\n\n1. api.slack.com/apps › Create New App › From scratch. Nommez-la Munder Difflin et choisissez votre espace de travail.\n2. OAuth & Permissions › Bot Token Scopes : ajoutez channels:history, groups:history, chat:write et files:read. Installez l'app dans l'espace de travail et copiez le Bot User OAuth Token (xoxb) dans Token du bot ici.\n3. Socket Mode › Enable Socket Mode. Basic Information › App Level Tokens › Generate, scope connections:write. Copiez le token (xapp) dans Token d'app ici.\n4. Event Subscriptions › Enable Events › Subscribe to bot events : ajoutez message.channels et message.groups. Aucune Request URL n'est nécessaire. Enregistrez, et réinstallez si Slack le demande.\n5. Invitez le bot dans le canal : /invite @MunderDifflin, indiquez l'ID du canal dans Canal, appuyez sur Tester la connexion, puis sur Activer.",
        webhook: "Connecter Slack : laisser Slack appeler le bureau\n\n1. api.slack.com/apps › Create New App › From scratch. Nommez-la Munder Difflin et choisissez votre espace de travail.\n2. Basic Information › Signing Secret : copiez-le dans le champ Signing Secret ici.\n3. OAuth & Permissions › Bot Token Scopes : ajoutez chat:write, channels:history et groups:history. Installez l'app dans l'espace de travail, puis copiez le Bot User OAuth Token (xoxb) dans le champ Token du bot ici.\n4. Appuyez sur démarrer ci-dessous pour lancer le webhook et obtenir votre Request URL.\n5. Event Subscriptions › Enable Events › Request URL : collez la Request URL d'ici et attendez la coche verte de Slack.\n6. Event Subscriptions › Subscribe to bot events : ajoutez message.channels et message.groups.\n7. Event Subscriptions › Subscribe to events on behalf of users (ajoutez d'abord les scopes de token utilisateur correspondants channels:history et groups:history si Slack le demande) : ajoutez message.channels et message.groups.\n8. Save Changes, réinstallez si Slack le propose, puis invitez le bot dans votre canal : /invite @MunderDifflin\n\nLa Request URL change à chaque démarrage : collez-la de nouveau après un redémarrage."
      },
      socket: {
        label: "Rester connecté",
        hint: "Instantané. Deux tokens, aucune URL publique. Une vérification de rattrapage couvre les interruptions.",
        foot: "Le bureau garde une connexion ouverte avec Slack et reçoit chaque message aussitôt. Pendant que l'ordinateur portable dort, rien n'arrive ; la vérification de rattrapage récupère ensuite ces messages."
      },
      webhook: {
        label: "Laisser Slack appeler le bureau",
        hint: "Avancé. Nécessite un Signing Secret, un port et un tunnel. Ce qui arrive pendant une interruption est perdu."
      },
      botTokenHint: "App Slack › OAuth & Permissions › Bot User OAuth Token",
      appToken: "Token d'app",
      appTokenHint: "App Slack › Basic Information › App Level Tokens, scope connections:write",
      checkEvery: "Fréquence de vérification",
      checkEveryHint: "La fréquence à laquelle le bureau demande à Slack les nouveaux messages",
      catchupEvery: "Fréquence de rattrapage",
      catchupEveryHint: "Récupère ce qui est arrivé pendant que la connexion était coupée",
      tempCwd: "Les intérimaires travaillent dans",
      tempCwdPlaceholder: "le dossier de l'agent le plus récent",
      tempCwdHint: "Le dossier qu'un intérimaire ouvre pour chaque demande Slack.",
      choose: "Choisir",
      turnOn: "Activer",
      turnOff: "Désactiver",
      onBtn: "Activé",
      saved: "enregistré",
      on: "activé",
      startFailed: "échec du démarrage",
      tunnelMissing: "démarré, mais le tunnel est indisponible",
      stoppedForSwitch: "arrêté ; appuyez sur Activer pour la nouvelle méthode",
      notYet: "pas encore",
      secondsAgo: "il y a {{n}} s",
      minutesAgo: "il y a {{n}} min",
      inSeconds: "dans {{n}} s",
      inMinutes: "dans {{n}} min",
      off: "Désactivé",
      everySeconds: "{{n}} secondes",
      everyMinute: "1 minute",
      everyMinutes: "{{n}} minutes",
      everyHour: "1 heure",
      status: {
        polling: "Vérification de {{team}} en tant que @{{bot}}, dernière {{ago}}, prochaine {{next}}",
        socket: "Connecté à {{team}} en tant que @{{bot}}, socket actualisé {{ago}}",
        catchup: "dernier rattrapage {{ago}}",
        reconnecting: "Reconnexion à Slack"
      }
    },
    proactive: {
      label: "Publier dans Slack de sa propre initiative",
      offHint: "Désactivé. Le bureau répond uniquement dans un fil que quelqu'un a déjà lancé.",
      onHint: "Activé. Le bureau peut aussi publier en premier, et il envoie un bref « bien reçu » dès qu'une demande arrive.",
      what: "Cela n'affecte pas les réponses au travail envoyé depuis Slack. Elles retournent toujours dans leur propre fil."
    },
    diag: {
      test: "Tester la connexion",
      testing: "Test en cours…",
      noToken: "Collez le token du bot ci-dessus, puis appuyez sur Tester la connexion. Cela vérifie le token et trouve vos canaux ; rien n'est enregistré.",
      missing: "Encore requis : {{fields}}.",
      authFail: "Slack a refusé le token : {{error}}",
      ok: "Connecté à {{team}} en tant que @{{bot}}.",
      socketOk: "Le socket s'ouvre.",
      socketFail: "Le socket ne s'est pas ouvert : {{error}}"
    },
    channelPick: {
      label: "Canal",
      one: "Utilisation de #{{name}}. C'est le seul canal où se trouve le bot.",
      choose: "Le bot est dans {{n}} canaux. Choisissez celui qu'il doit surveiller :",
      none: "Le bot n'est encore dans aucun canal. Dans Slack, lancez /invite @{{bot}} dans le canal qu'il doit surveiller, puis appuyez de nouveau sur Tester la connexion.",
      needScope: "Cette app ne peut pas lister les canaux, il faut donc saisir l'ID. Ajoutez les scopes channels:read et groups:read dans votre app Slack et réinstallez-la : ce champ se remplira tout seul.",
      error: "Impossible de lister les canaux : {{error}}. Saisissez plutôt l'ID.",
      anyChannel: "Tous les canaux où se trouve le bot. « Rester connecté » entend chaque canal en direct, donc aucun ID n'est nécessaire.",
      catchupNeedsChannel: "Choisissez un canal si vous voulez aussi la vérification de rattrapage. Sans canal, les messages arrivés pendant que l'ordinateur portable dort ne sont pas récupérés ensuite.",
      manual: "ID du canal",
      manualHint: "Remplace le choix ci-dessus. Vide : le choix ci-dessus est utilisé.",
      privateTag: "privé"
    },
    advanced: {
      show: "Avancé",
      hide: "Avancé",
      hint: "Le mode d'accès, qui traite une demande, les délais et la publication."
    },
    saveBtn: "Enregistrer",
    scopes: {
      needs: "Nécessite ces scopes",
      where: "App Slack › OAuth & Permissions › Bot Token Scopes. Ajoutez-les, réinstallez l'app dans votre espace de travail, puis collez le token.",
      appNeeds: "Le token d'app nécessite {{scope}}, depuis Basic Information › App Level Tokens.",
      allGranted: "Ce token dispose de tous les scopes nécessaires.",
      missing: "Il manque {{scopes}} à ce token. Ajoutez-les dans votre app Slack, réinstallez-la et collez de nouveau le token.",
      unknown: "Slack n'a pas indiqué les scopes de ce token : vérifiez la liste ci-dessus manuellement."
    },
    boundPort: "À l'écoute sur le port {{port}}.",
    boundPortMoved: "Le port {{from}} était occupé, cette session écoute donc sur {{port}}. Un appelant local doit utiliser {{port}}. Le port enregistré ne change pas."
  },
  voice: {
    groqKey: "Clé API Groq",
    groqPlaceholder: "gsk_... (obtenez une clé gratuite sur console.groq.com)",
    model: "Modèle",
    fast: "whisper-large-v3-turbo (rapide)",
    accurate: "whisper-large-v3 (précis)",
    freeFlowHint: "Deux façons de dicter : cliquez sur le bouton micro au-dessus d'Envoyer dans l'éditeur de file d'attente (cliquez pour enregistrer, cliquez de nouveau pour transcrire), ou, en consultant le terminal d'un agent, maintenez Option (⌥) pour parler et relâchez pour transcrire. Dans les deux cas, le texte arrive dans le brouillon de l'éditeur pour que vous le relisiez avant l'envoi. macOS vous demandera l'autorisation d'utiliser le micro lors du premier enregistrement.",
    realtime: "{{godName}} en temps réel",
    voiceChat: "Chat vocal avec {{godName}}",
    voiceChatDesc: "Parlez à l'orchestrateur en temps réel. Activez le chat vocal depuis l'onglet de {{godName}} ; choisissez ici le micro et le haut-parleur utilisés par la boucle vocale.",
    openaiKey: "Clé API OpenAI · voix",
    openaiKeyDesc1: "Parler à {{godName}} passe par l'API Realtime d'OpenAI : la voix en entrée, la voix en sortie, via une connexion en direct à {{model}}. C'est un service distinct de l'abonnement Claude utilisé par vos agents, il lui faut donc sa propre clé API OpenAI.",
    openaiKeyDesc2: "Collez-la une fois ci-dessous. Elle est chiffrée sur cet ordinateur et n'est plus jamais affichée : chaque session vocale en tire son propre token de courte durée, et la clé elle-même ne quitte jamais votre ordinateur. C'est la même clé OpenAI que celle listée sous Agents et modèles ; la définir à l'un des deux endroits suffit.",
    keyPlaceholderSaved: "clé enregistrée : collez-en une nouvelle pour la remplacer",
    save: "Enregistrer",
    keySaved: "Clé enregistrée : le chat vocal est prêt. Lancez-le depuis la carte de {{godName}}.",
    noKey: "Pas encore de clé : le chat vocal reste désactivé tant qu'aucune n'est enregistrée.",
    keySavedNote: "Clé enregistrée : le chat vocal est prêt.",
    couldNotSave: "Impossible d'enregistrer la clé.",
    idleDisconnect: "Déconnexion auto en cas d'inactivité",
    "30s": "30 secondes",
    "1m": "1 minute",
    "2m": "2 minutes",
    "3m": "3 minutes",
    "5m": "5 minutes",
    "10m": "10 minutes",
    never: "Désactivé (jamais)",
    idleDisconnectDesc: "Durée pendant laquelle la session vocale reste ouverte sans que personne ne parle avant de se fermer automatiquement. Le plafond de dépenses arrête toujours une session qui s'emballe, même quand cette option est désactivée.",
    title: "Voix de l'orchestrateur"
  },
  saved: "Enregistré",
  saving: "Enregistrement…",
  unsavedChanges: "modifications non enregistrées",
  unsavedWarning: "Vous avez des paramètres non enregistrés. Fermer quand même et les perdre ?",
  worktrees: {
    title: "Worktrees",
    refresh: "Actualiser",
    desc: "Chaque agent isolé et chaque intérimaire travaille dans sa propre copie du projet. L'application supprime une copie une fois son travail intégré, et garde celle où un agent planté a laissé du travail non enregistré. Les autres restent ici et occupent de l'espace disque jusqu'à ce que vous les supprimiez.",
    loading: "Recherche sur le disque",
    empty: "Aucun worktree sur le disque.",
    totalOne: "1 dossier",
    totalMany: "{{count}} dossiers",
    totalSize: "{{size}} au total",
    totalSoFar: "{{size}} pour l'instant, {{done}} sur {{count}} mesurés",
    measuring: "mesure en cours",
    checking: "Vérification du contenu",
    detached: "aucune branche",
    ageToday: "créé aujourd'hui",
    ageOne: "créé il y a 1 jour",
    ageMany: "créé il y a {{count}} jours",
    live: "Un agent tourne ici",
    liveHint: "Un agent tourne dans ce dossier. Arrêtez d'abord l'agent.",
    notWorktree: "Ce n'est le worktree d'aucun projet. Supprimez-le à la main si vous n'en avez pas besoin.",
    notWorktreeHint: "L'application ne supprime que les worktrees qu'elle peut rendre à git.",
    clean: "Rien de non enregistré",
    unknown: "Impossible de lire le contenu",
    uncommittedOne: "1 fichier non commité",
    uncommittedMany: "{{count}} fichiers non commités",
    notInBaseOne: "1 commit absent de {{base}}",
    notInBaseMany: "{{count}} commits absents de {{base}}",
    onlyHereOne: "1 commit présent sur aucune autre branche",
    onlyHereMany: "{{count}} commits présents sur aucune autre branche",
    "delete": "Supprimer",
    deleting: "Suppression",
    deleteFolder: "Supprimer le dossier",
    deleteAnyway: "Supprimer quand même",
    keep: "Le garder",
    confirmClean: "Aucun travail non enregistré dans ce dossier. Le supprimer ?",
    confirmUnread: "L'application n'a pas fini de lire ce dossier. S'il contient du travail, la question vous sera reposée.",
    confirmUnknown: "L'application n'a pas pu lire le contenu de ce dossier. Tout ce qui n'y est pas commité sera perdu définitivement.",
    loseOne: "1 fichier non commité sera perdu définitivement.",
    loseMany: "{{count}} fichiers non commités seront perdus définitivement.",
    keepOne: "1 commit non fusionné reste sur la branche {{branch}}. Seul le dossier est supprimé.",
    keepMany: "{{count}} commits non fusionnés restent sur la branche {{branch}}. Seul le dossier est supprimé.",
    refused: {
      gitFailed: "Git a refusé de le supprimer : {{error}}",
      notOurs: "L'application n'a pas le droit de supprimer ce dossier."
    }
  },
  transcribe: {
    title: "Dictée et réunions, sur cet ordinateur",
    blurb: "Appuyer pour parler dans la zone de saisie, un clic sur Stapler pour une réunion, et la dictée dans n'importe quelle application. La transcription se fait ici ; rien ne quitte l'ordinateur, sauf si vous choisissez Groq.",
    dictationUses: "La dictée utilise",
    meetingsUse: "Les réunions utilisent",
    engine: "Moteur",
    engineAuto: "Automatique (recommandé)",
    engineApple: "Apple, sur l'appareil",
    engineWhisper: "Whisper, intégré",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq (cloud, nécessite votre clé)",
    engineNone: "Rien pour l'instant",
    needsMac26: "nécessite macOS 26",
    needsMoonshine: "téléchargez-le ci-dessous",
    needsGroqKey: "ajoutez une clé ci-dessous",
    engineHint: "Automatique utilise Moonshine Medium pour la dictée une fois téléchargé, puis Whisper avec le meilleur modèle de cet ordinateur, puis Groq si vous avez ajouté une clé. Les réunions utilisent Whisper. Sans aucun d'eux, la dictée est désactivée. Le moteur d'Apple n'est utilisé que si vous le choisissez.",
    model: "Modèle",
    modelBase: "Base (intégré)",
    modelBaseDesc: "60 Mo, fourni avec l'application. Environ 97 % des mots justes en dictée claire, texte en moins d'une demi-seconde.",
    modelSmall: "Small (à télécharger)",
    modelSmallDesc: "190 Mo. Environ 99 % des mots justes, en moins d'une seconde.",
    modelTurbo: "Large v3 Turbo (à télécharger)",
    modelTurboDesc: "574 Mo. Environ 99 % des mots justes. Plus lent : environ 2 secondes entre le relâchement de la touche et le texte sur un Mac M1, et environ 750 Mo de mémoire pendant son exécution.",
    modelMoonshine: "Moonshine Medium (à télécharger)",
    modelMoonshineDesc: "269 Mo. Anglais uniquement, pour la dictée. Rapide : environ 1 seconde entre le relâchement de la touche et le texte pour une phrase de 6 secondes sur un Mac M1, et environ 900 Mo de mémoire pendant son exécution. Vos mots personnalisés lui parviennent comme termes clés.",
    inUse: "Utilisé",
    use: "Utiliser",
    download: "Télécharger",
    downloading: "Téléchargement",
    downloadingPct: "Téléchargement, {{pct}} %",
    downloadFailed: "Échec du téléchargement : {{error}}",
    downloadCancel: "Annuler",
    downloadNotFound: "Ce modèle n'est pas encore sur notre serveur de téléchargement. Cet ordinateur n'a aucun problème. Réessayez après la prochaine mise à jour.",
    downloadNetwork: "Impossible de joindre le serveur de téléchargement. Vérifiez la connexion et réessayez.",
    downloadStalled: "Le serveur n'a envoyé aucune donnée pendant 30 secondes, le téléchargement a donc été arrêté. Appuyez sur Télécharger pour reprendre là où il s'est arrêté.",
    downloadCancelled: "Téléchargement annulé. Appuyez sur Télécharger pour reprendre là où il s'est arrêté.",
    downloadDiskFull: "Le disque est plein. Libérez environ {{size}} Mo et réessayez.",
    downloadNoPermission: "L'application n'a pas le droit d'écrire dans son dossier de modèles : {{folder}}",
    downloadChecksum: "Le fichier reçu n'était pas le modèle attendu, il a donc été supprimé. Réessayez.",
    downloadShort: "Le téléchargement s'est terminé avant la réception du fichier complet. Appuyez sur Télécharger pour reprendre là où il s'est arrêté.",
    downloadBusy: "Un autre modèle est en cours de téléchargement. Attendez qu'il se termine, ou annulez-le d'abord.",
    anyApp: "Dicter dans n'importe quelle application",
    anyAppDesc: "Maintenez la touche dans n'importe quelle application, parlez, relâchez : le texte est saisi là où se trouve votre curseur. Nécessite Micro et Accessibilité.",
    anyAppReasonWayland: "Dans cette version, la dictée dans n'importe quelle application nécessite X11 sous Linux. Ceci est une session Wayland.",
    anyAppReasonNoHelper: "L'assistant de touches pour cette plateforme n'est pas inclus dans ce build.",
    anyAppReasonFloor: "La dictée dans n'importe quelle application est activée par l'étage principal.",
    anyAppEngineFile: "Utilise {{engine}} ici : les mots arrivent une fois la touche relâchée.",
    pushToTalkKey: "Touche pour parler",
    pushToTalkHint: "Maintenez-la dans n'importe quelle application pendant que vous parlez. Option seule démarre après un tiers de seconde, pour que les raccourcis avec Option continuent de fonctionner.",
    permMic: "Micro",
    permAccessibility: "Accessibilité",
    granted: "autorisé",
    notGranted: "non autorisé",
    allow: "Autoriser",
    openSystemSettings: "Ouvrir Réglages Système",
    meetingSystemAudio: "Enregistrer aussi l'autre côté des appels",
    meetingSystemAudioDesc: "Une réunion enregistre ce que l'ordinateur diffuse en plus de votre micro, et la transcription distingue « Vous » et « Eux ». Désactivé : votre micro seul, comme avant.",
    sysAudioScreen: "Enregistrement de l'écran",
    sysAudioMacTooOld: "Nécessite macOS 13 ou une version ultérieure ; ce Mac enregistre uniquement votre micro.",
    sysAudioNoHelper: "L'assistant de capture n'est pas inclus dans ce build ; les réunions enregistrent uniquement votre micro.",
    sysAudioWindowsReady: "Prêt : Windows transmet à l'application ce qu'il diffuse, aucune autorisation à accorder.",
    sysAudioMonitorFound: "Moniteur trouvé : {{name}}",
    sysAudioNoMonitor: "Aucune source audio système sur cet ordinateur : PulseAudio ou PipeWire ne propose pas de moniteur de la sortie. X11 ou Wayland ne change rien.",
    sysAudioUnavailable: "Non disponible sur cette plateforme ; les réunions enregistrent uniquement votre micro.",
    meetingKey: "Démarrer ou arrêter une réunion",
    meetingKeyHint: "Un appui n'importe où sur cet ordinateur démarre une réunion Stapler, un second appui l'arrête.",
    meetingKeyArmed: "Activé : {{key}}",
    meetingKeyFloor: "Activé par l'étage principal.",
    meetingKeyNoHelper: "L'assistant de touches n'est pas inclus dans ce build ; le raccourci ne fait rien ici.",
    meetingKeyOldHelper: "L'assistant de touches de ce build est trop ancien pour le raccourci ; recompilez-le.",
    meetingKeyBad: "Raccourci non valide : une touche de modification plus une touche, ou une touche F seule.",
    meetingKeyRefused: "{{os}} a refusé {{key}} : une autre application utilise déjà ce raccourci. Choisissez-en un autre.",
    meetingKeyFailed: "L'assistant de touches n'a pas démarré : {{detail}}",
    meetingKeySame: "{{key}} est la touche pour parler. Choisissez-en un autre.",
    meetingKeyWayland: "Dans cette version, les raccourcis globaux nécessitent X11 sous Linux. Ceci est une session Wayland, le raccourci ne fait donc rien ; un clic sur le palet démarre quand même une réunion.",
    captureKey: "Envoyer des captures d'écran dans le Stapler",
    captureKeyHint: "Un appui n'importe où ouvre le cadre de capture avec le palet ; un second appui prend l'image, qui rejoint la carte. Jusqu'à 8 par envoi.",
    chordCustom: "Personnalisé : {{chord}}",
    chordDefault: "(par défaut)",
    captureKeyNeedsHelper: "Sur cette plateforme, {{key}} nécessite la prochaine version de l'assistant de touches ; d'ici là, le raccourci ne fait rien. Le bouton Capture d'écran du palet fonctionne.",
    captureKeyMeeting: "{{key}} démarre et arrête les réunions. Choisissez-en un autre.",
    captureKeyWayland: "Dans cette version, les raccourcis globaux nécessitent X11 sous Linux. Ceci est une session Wayland, le raccourci ne fait donc rien ; le bouton Capture d'écran du palet fonctionne toujours.",
    testPaste: "Tester le collage",
    vocabulary: "Vocabulaire intégré",
    vocabularyDesc: "{{count}} noms courants dans la tech, pour qu'Anthropic, Kubernetes et ARR sortent bien orthographiés.",
    customWords: "Vos mots",
    customWordsPlaceholder: "Un par ligne : votre entreprise, votre produit, des noms de personnes, les sigles que vous utilisez",
    wordsCount: "{{total}} mots parviennent au moteur (dont {{custom}} à vous). Whisper garde les {{whisper}} premiers ; le moteur d'Apple les prend tous.",
    saved: "Enregistré",
    chordHold: "Maintenir {{key}} seul   {{words}}",
    dictationSounds: "Sons de début et de fin",
    dictationSoundsDesc: "Un son discret quand la dictée commence à écouter et quand elle s'arrête.",
    groqTitle: "API GROQ pour la dictée",
    dictationSwitch: "Dictée",
    dictationSwitchDesc: "Désactivé : aucune dictée nulle part. Maintenir la touche, les boutons micro et « Enregistrer un message » du Stapler ne font rien. Les réunions et les captures d'écran continuent de fonctionner.",
    nothingCanTranscribe: "Rien ici ne peut transformer la parole en texte, la dictée est donc désactivée. Téléchargez un modèle ci-dessous ou ajoutez une clé Groq.",
    suggestSmall: "Meilleure précision : téléchargez le modèle de 190 Mo.",
    suggestClose: "Fermer",
    warming: "Whisper se prépare. Le premier démarrage après une mise à jour prend environ une minute, les suivants une seconde.",
    modelHint: "Automatique utilise le meilleur modèle de cet ordinateur : Large v3 Turbo une fois téléchargé, sinon Small si vous l'avez téléchargé, sinon Base. Appuyez sur Utiliser pour en choisir un vous-même.",
    modelMissing: "Absent de cet ordinateur",
    whisperWith: "Whisper, {{model}}"
  },
  frame: {
    about: "Qu'est-ce que c'est ?",
    aboutField: "À propos de {{name}}",
    partlySaved: "Enregistré, sauf une modification : {{error}}",
    onSave: "Enregistré quand vous appuyez sur Enregistrer.",
    done: "Terminé"
  },
  accounts: {
    cancel: "Annuler",
    title: "Vos comptes",
    summary_one: "{{n}} connecté",
    summary_other: "{{n}} connectés",
    summary_many: "{{n}} connectés",
    intro: "Vos propres comptes sur d'autres services. Vous vous connectez sur la page du service dans votre navigateur ; les agents ne voient jamais votre mot de passe.",
    info: "Les identifiants de connexion sont conservés par Nango, un service basé aux États-Unis, jamais sur cet ordinateur. Un agent obtient un accès de courte durée via l'application et ne voit jamais les identifiants eux-mêmes.",
    browser: "Les agents ne peuvent pas se connecter à des sites web en votre nom. Connectez plutôt un compte.",
    provider: {
      calendar: "Lire, ajouter, modifier et supprimer des événements dans vos agendas.",
      drive: "Lire, modifier et supprimer les fichiers que vos agents créent. Ils ne voient pas vos autres fichiers.",
      gmailName: "Gmail",
      gmail: "Envoyer des e-mails depuis votre adresse Gmail. Vos agents ne peuvent pas lire vos e-mails."
    },
    row: {
      connected: "Connecté {{when}} · utilisé par {{names}}",
      unused: "Connecté {{when}} · aucun agent ne l'utilise encore",
      connectedOnly: "Connecté {{when}}",
      connectedAfter: "connecté {{when}} · utilisé par {{names}}",
      unusedAfter: "connecté {{when}} · aucun agent ne l'utilise encore",
      connectedOnlyAfter: "connecté {{when}}"
    },
    chip: {
      connected: "Connecté",
      reconnect: "Reconnecter",
      paused: "En pause",
      notConnected: "Non connecté",
      opening: "Ouverture",
      waiting: "En attente",
      disconnecting: "Déconnexion",
      later: "Plus tard"
    },
    connectBtn: "Connecter",
    disconnectBtn: "Déconnecter",
    reconnectBtn: "Reconnecter",
    openAgain: "Rouvrir la page",
    tryAgain: "Réessayer",
    seePro: "Voir Pro",
    waiting: "Terminez dans votre navigateur. Cette ligne se met à jour à votre retour.",
    connectedToast: "{{provider}} est connecté. Activez-le pour les agents qui doivent l'utiliser.",
    expired: "La page de connexion a expiré. Cliquez sur Connecter pour en obtenir une nouvelle.",
    startFailedTitle: "Impossible de démarrer la connexion.",
    startFailed: "Réessayez dans une minute.",
    broken: "Google n'accepte plus cette connexion. Elle ne fonctionne plus pour {{names}} tant que vous ne la reconnectez pas.",
    brokenNoAgent: "Google n'accepte plus cette connexion. Elle ne fonctionne pour aucun agent tant que vous ne la reconnectez pas.",
    fullTitle: "Plus de place pour de nouvelles connexions pour le moment.",
    full: "Nous ne pouvons pas ajouter de nouvelles connexions pour le moment. Celles que vous avez continuent de fonctionner. Réessayez plus tard.",
    offlineTitle: "Hors ligne.",
    offline: "Cet ordinateur est hors ligne. Dernier état connu : {{time}}. Connectez le compte une fois de nouveau en ligne.",
    offlineNoList: "Cet ordinateur est hors ligne. Connectez le compte une fois de nouveau en ligne.",
    loadFailedTitle: "Impossible de charger vos connexions.",
    loadFailed: "Vos connexions ne sont pas affectées. Les agents qui les utilisent continuent de fonctionner.",
    pausedTitle: "Les connexions sont en pause.",
    paused: "Elles sont incluses dans Pro, et votre Pro a pris fin. Elles ne fonctionnent pas pour l'instant. Reprenez Pro dans les 30 jours pour les garder ; passé ce délai, elles sont supprimées.",
    disconnect: {
      title: "Déconnecter {{provider}} ?",
      stops: "{{provider}} cesse de fonctionner pour {{names}}.",
      stopsAll: "{{provider}} cesse de fonctionner pour tous les agents de ce Mac et de votre Cloud Office.",
      deleted: "Notre accès à votre compte est supprimé. Vous pouvez le reconnecter à tout moment.",
      deletedWith: "Notre accès à {{account}} est supprimé. Vous pouvez le reconnecter à tout moment."
    },
    disconnectedToast: "{{provider}} est déconnecté.",
    notDisconnectedTitle: "Non déconnecté.",
    notDisconnected: "{{provider}} est toujours connecté. Réessayez.",
    free: "Les connexions sont incluses dans Pro.",
    confirm: {
      title: "Confirmer cet ordinateur",
      making: "Création d'un code.",
      body: "Pour connecter vos comptes, confirmez cet ordinateur sur {{console}}. Saisissez-y ce code :",
      bodyOpen: "Saisissez ce code sur la page qui s'est ouverte :",
      goodFor: "Valable 10 minutes.",
      shows: "La page affichera cet ordinateur sous le nom {{computer}}, clé {{eight}}.",
      showsKeyOnly: "La page affichera la clé de cet ordinateur : {{eight}}.",
      open: "Ouvrir la page",
      openAgain: "Rouvrir la page",
      waiting: "En attente de votre confirmation sur la page.",
      ranOut: "Ce code a expiré au bout de 10 minutes.",
      refused: "La page n'a pas confirmé cet ordinateur. Rien n'a été modifié.",
      crowded: "Une autre demande pour cet ordinateur a interféré.",
      notConfirmed: "Non confirmé.",
      noCode: "Pas encore de code.",
      elsewhere: "Un code attend déjà dans une autre fenêtre de cette application. Terminez là-bas, ou fermez cette fenêtre et réessayez.",
      unreachable: "Impossible de joindre {{console}}, aucun code n'a donc pu être créé. Vérifiez votre connexion Internet et réessayez.",
      unknownLicence: "{{console}} ne connaît pas la licence de cet ordinateur, aucun code n'a donc pu être créé. Vérifiez qu'il s'agit bien de la licence de votre compte, puis réessayez.",
      otherComputer: "Sur {{console}}, votre licence est associée à un autre ordinateur, aucun code n'a donc pu être créé ici. Transférez votre licence vers cet ordinateur sur {{console}}, puis réessayez.",
      turnedDown: "{{console}} a répondu mais n'a créé aucun code pour cet ordinateur. Réessayez dans quelques minutes. Si cela se reproduit, écrivez à support@harnessmd.com.",
      openFailed: "La page ne s'est pas ouverte. Réessayez.",
      startAgain: "Recommencer",
      done: "Cet ordinateur est confirmé sur {{console}}."
    },
    key: {
      unreadableTitle: "La clé de connexions de cet ordinateur est illisible.",
      unreadable: "Vos connexions ne sont pas supprimées. Si votre ordinateur vous a demandé d'autoriser Munder Difflin à utiliser le trousseau, autorisez-le et réessayez.",
      startOver: "Repartir de zéro sur cet ordinateur",
      startOverHint: "Crée une nouvelle clé pour cet ordinateur. Vous la confirmez sur {{console}}, et vous devrez peut-être d'abord y transférer votre licence.",
      askTitle: "Repartir de zéro sur cet ordinateur ?",
      ask: "Cela crée une nouvelle clé de connexions pour cet ordinateur. Vos connexions ne sont pas supprimées. Vous confirmez la nouvelle clé sur {{console}}, et vous devrez peut-être y transférer votre licence avant qu'elle soit acceptée.",
      startingOverWord: "Création d'une nouvelle clé pour cet ordinateur.",
      startingOver: "Cela peut prendre un moment.",
      startOverYes: "Repartir de zéro"
    },
    unavailable: {
      word: "Comptes indisponibles",
      text: "Le service des comptes ne répond pas pour le moment. Cet ordinateur est toujours confirmé, et vos connexions continuent de fonctionner.",
      textUnknown: "Le service des comptes ne répond pas pour le moment, vos comptes ne peuvent donc pas être listés. Vos connexions continuent de fonctionner.",
      stillWord: "Toujours indisponible",
      still: "Nouvel essai à {{time}}. Le service des comptes ne répond toujours pas."
    },
    trying: "Nouvel essai",
    triedAt: "Nouvel essai à {{time}}."
  },
  conn: {
    answeredBy: "Traité par",
    appliesOnSave: "S'applique quand vous appuyez sur Enregistrer.",
    state: {
      connected: "Connecté",
      needs: "Requiert {{fields}}",
      notConnected: "Non connecté",
      off: "Désactivé",
      on: "Activé",
      listening: "À l'écoute",
      notListening: "Pas à l'écoute"
    },
    slack: {
      title: "Slack",
      info: "Les messages de votre canal Slack parviennent à l'agent que vous choisissez ci-dessous, et sa réponse revient dans le fil. {{godName}} répond quand aucun agent n'est choisi.",
      "switch": "Utiliser Slack",
      field: {
        botToken: "Token du bot",
        appToken: "Token d'application",
        channelId: "ID du canal",
        signingSecret: "Secret de signature"
      },
      botTokenInfo: "Commence par xoxb. App Slack › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "Commence par xapp. App Slack › Basic Information › App Level Tokens, scope connections:write. Avec lui, les messages arrivent dès qu'ils sont envoyés.",
      channelInfo: "Les canaux où répondre. Tous les canaux est la valeur par défaut : chaque canal où se trouve le bot. Ajoutez donc le bot à un canal dans Slack et il y répond. Pour ne répondre que dans certains, décochez Tous les canaux et cochez-les ; Tester la connexion les liste. Un message direct au bot reçoit toujours une réponse.",
      signingSecretInfo: "App Slack › Basic Information › Signing Secret. Slack signe avec lui chaque appel vers ce Mac.",
      anyChannel: "Chaque canal où se trouve le bot",
      allChannels: "Tous les canaux",
      pickChannels: "Choisissez un ou plusieurs canaux",
      channelsCount: "{{n}} canaux",
      listChannels: "Appuyez sur Tester la connexion pour lister les canaux du bot, ou saisissez des ID séparés par des virgules.",
      noneMeansAll: "Si aucun n'est coché, il répond dans chaque canal où se trouve le bot.",
      answeredByInfo: "Qui traite les demandes Slack. Les messages de vos collègues vont au même agent. Si cet agent est arrêté, {{godName}} répond.",
      way: {
        socket: "En direct : les messages arrivent dès qu'ils sont envoyés.",
        polling: "Vérifie le canal chaque minute. Ajoutez un token d'application pour passer en direct.",
        webhook: "Slack appelle une adresse publique sur ce Mac."
      },
      howTo: "Comment les obtenir",
      steps: "Le plus rapide : créer l'app à partir du manifeste.\n1. Appuyez sur Copier le manifeste ci-dessus.\n2. api.slack.com/apps › Create New App › From a manifest. Choisissez votre espace de travail, collez le manifeste, puis Next et Create.\n3. Install App › Install to Workspace › Allow. Copiez le Bot User OAuth Token (xoxb) dans Token du bot.\n4. Basic Information › App Level Tokens › Generate Token and Scopes : ajoutez connections:write, puis Generate. Copiez le token (xapp) dans Token d'application. Vérifier de temps en temps n'en a pas besoin.\n5. Dans Slack, tapez /invite @{{handle}} dans chaque canal où il doit répondre. On peut aussi lui écrire directement. Appuyez sur Tester la connexion, puis sur Enregistrer.\n\nSlack vous guide plutôt pas à pas ? À l'étape « What it can respond to in Slack? », ajoutez les événements de bot {{events}}.\n\nVous avez créé l'app à la main ? Elle a besoin des scopes de bot {{scopes}}. Automatique et En direct nécessitent aussi Socket Mode activé, les événements de bot {{events}} sous Event Subscriptions › Subscribe to bot events, et App Home › Messages Tab activé avec les messages autorisés. Réinstallez l'app après chaque modification. Vérifier de temps en temps ne nécessite aucun événement.",
      wayLabel: "Type de connexion",
      wayInfo: "Automatique est en direct quand il y a un token d'application, et vérifie chaque minute sinon. En direct nécessite les événements de bot dans votre app Slack ; tant qu'aucun message n'arrive en direct, le bureau vérifie aussi chaque minute. Les champs ci-dessous dépendent du type.",
      wayChoice: {
        auto: "Automatique",
        socket: "En direct (Socket Mode)",
        polling: "Vérifier de temps en temps",
        webhook: "Slack appelle ce Mac (webhook)"
      },
      proactiveShort: "Publier les mises à jour qui n'ont pas commencé dans Slack.",
      copyManifest: "Copier le manifeste",
      manifestCopied: "Copié",
      manifestInfo: "Configure les autorisations, les événements et les messages directs de l'app Slack en un seul collage.",
      liveMissing: "Slack n'envoie pas ces événements à la connexion en direct : {{events}}. Ces messages arrivent quand même, grâce à la vérification chaque minute. Pour les recevoir immédiatement, ajoutez-les dans votre app Slack sous Event Subscriptions › Subscribe to bot events, puis réinstallez l'app.",
      catchupOff: "La vérification chaque minute est désactivée, donc un message manqué pendant une coupure de la connexion n'est pas récupéré : {{error}}"
    },
    webhook: {
      answeredByInfo: "Qui traite un appel de webhook quand le webhook ne désigne pas son propre agent. Si cet agent est arrêté, {{godName}} répond.",
      address: "Adresse publique",
      addressInfo: "L'adresse de base publique partagée. Chaque webhook y ajoute son propre identifiant."
    },
    inbound: {
      title: "Intégrations entrantes",
      info: "Obtenez un webhook public et authentifié que des outils sur Internet peuvent appeler. Chaque webhook a sa propre adresse et son propre secret, et ce qui arrive va à l'agent que vous choisissez.",
      lead: "Obtenez un webhook public et authentifié que des outils sur Internet peuvent appeler.",
      defaultAgent: "Agent par défaut",
      add: "Ajouter un webhook entrant",
      samples: "Ou partez d'un exemple :",
      sampleBlank: "Vierge",
      list: "Vos webhooks entrants",
      form: {
        title: "Ajouter un webhook entrant",
        type: "Type de webhook",
        typeChoice: {
          custom: "Vierge (n'importe quel outil)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "Requête acceptée",
        acceptsInfo: "Un corps JSON vérifié selon ce schéma. Il doit contenir un champ message ; title, kind et from sont facultatifs.",
        acceptsService: {
          github: "Le payload d'événement propre à GitHub : pull requests, issues et commentaires.",
          linear: "Le payload d'événement propre à Linear : issues et commentaires.",
          telegram: "Le payload de mise à jour de Telegram : les messages que les gens envoient à votre bot."
        },
        badSchema: "Le schéma n'est pas un JSON valide.",
        auth: "Authentification",
        authChoice: {
          header: "Secret dans un en-tête",
          bearer: "Token Bearer",
          hmac: "Corps signé (HMAC SHA-256)"
        },
        authService: {
          github: "GitHub signe chaque livraison avec le secret (X-Hub-Signature-256). Vous collez le secret dans GitHub.",
          linear: "Linear signe chaque livraison avec son propre secret de signature (Linear-Signature). Collez-le ici après avoir créé le webhook sur Linear.",
          telegram: "Telegram envoie le secret dans X-Telegram-Bot-Api-Secret-Token. L'enregistrement déclare votre bot avec ce secret."
        },
        goesTo: "Agent destinataire",
        prompt: "Prompt ajouté à chaque événement",
        afterSave: "L'adresse et le secret apparaissent dans la liste une fois que vous avez appuyé sur Enregistrer.",
        confirm: "Ajouter le webhook"
      },
      changedByAgent: "Modifié par un agent, rechargez. Vos modifications de webhook ici n'ont pas été enregistrées.",
      reload: "Recharger",
      creatingAddress: "Création de l'adresse…",
      addressFailed: "Impossible de créer l'adresse : {{error}}",
      addressTimedOut: "L'adresse n'est pas encore apparue. Vérifiez votre connexion Internet et réessayez.",
      retry: "Réessayer",
      deleteNamed: "Supprimer {{name}}",
      deleteConfirm: "Supprimer à l'enregistrement",
      deleteOnSave: "Supprimé quand vous appuyez sur Enregistrer.",
      undo: "Annuler",
      "delete": "Supprimer",
      keep: "Garder"
    }
  },
  integ: {
    howTo: "Comment connecter",
    saveFailed: "Impossible d'enregistrer les webhooks.",
    defaultAgent: "l'agent par défaut",
    more: "Plus",
    guardrails: "Ajouter des règles de sécurité à chaque message",
    enabled: "{{name}} activé",
    receiving: "En réception",
    paused: "En pause",
    urlInfo: "Collez-la dans le service. Elle est publique, et seul un appelant qui a le secret peut entrer.",
    urlAfterSave: "Affichée après l'enregistrement",
    promptInfo: "Ce que l'agent doit faire de chaque message venant d'ici. Envoyé avec chacun d'eux.",
    field: {
      name: "Nom",
      description: "Description",
      prompt: "Consignes",
      url: "Adresse",
      secret: "Secret"
    },
    secretInfo: {
      custom: "L'appelant l'envoie dans l'en-tête x-md-webhook-secret.",
      github: "Collez-le dans le champ Secret du webhook sur GitHub.",
      linear: "Linear crée son propre secret de signature. Collez-le ici depuis la page du webhook sur Linear."
    },
    promptPlaceholder: {
      custom: "Par exemple : ces messages viennent de notre support. Répondez avec un brouillon de réponse.",
      github: "Par exemple : examinez les nouvelles pull requests et commentez les problèmes que vous trouvez.",
      linear: "Par exemple : quand une issue est assignée à l'agent, commencez à la traiter.",
      telegram: "Par exemple : répondez brièvement aux questions sur notre produit."
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub envoie les événements du dépôt (pull requests, issues, commentaires) à l'agent que vous choisissez.",
      inboundOnly: "Les événements vont à l'agent. Les réponses ne sont pas encore renvoyées sur GitHub.",
      steps: "1. Appuyez sur Connecter, puis sur Enregistrer. L'adresse apparaît ici.\n2. Sur GitHub : votre dépôt › Settings › Webhooks › Add webhook.\n3. Payload URL : l'adresse affichée ici. Content type : application/json. Secret : le secret affiché ici.\n4. Choisissez les événements voulus, puis Add webhook. GitHub envoie d'abord un ping ; celui-ci est ignoré."
    },
    linear: {
      title: "Linear",
      info: "Linear envoie les événements d'issues et de commentaires à l'agent que vous choisissez.",
      inboundOnly: "Les événements vont à l'agent. Les réponses ne sont pas encore renvoyées sur Linear.",
      steps: "1. Appuyez sur Connecter, puis sur Enregistrer. L'adresse apparaît ici.\n2. Dans Linear : Settings › API › Webhooks › New webhook. Collez l'adresse, choisissez les types de ressources, créez-le.\n3. Copiez le secret de signature que Linear affiche pour ce webhook dans le champ Secret ici, puis enregistrez à nouveau."
    },
    telegram: {
      title: "Telegram",
      info: "Les messages envoyés à votre bot Telegram parviennent à l'agent que vous choisissez.",
      inboundOnly: "Les messages vont à l'agent. Les réponses ne sont pas encore renvoyées sur Telegram.",
      steps: "1. Dans Telegram, écrivez à @BotFather : /newbot, puis suivez les étapes. Il vous donne un token de bot.\n2. Appuyez sur Connecter, collez le token du bot, puis appuyez sur Enregistrer. L'application indique à Telegram où envoyer les messages.\n3. Écrivez à votre bot. Le message parvient à l'agent.",
      botToken: "Token du bot",
      botTokenInfo: "Fourni par @BotFather. Utilisé une seule fois, quand vous appuyez sur Enregistrer, pour connecter le bot, et non conservé.",
      registerFailed: "Telegram n'a pas accepté le bot : {{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "Support client",
      descriptionPlaceholder: "Ce qui l'appelle, en quelques mots",
      promptPlaceholder: "Ce que l'agent doit faire à chaque appel"
    },
    list: {
      open: "Ouvrir Automatisations",
      same: "Ce sont les mêmes que les automatisations webhook dans Automatisations. Une modification ici apparaît aussi là-bas.",
      none: "Aucun webhook pour l'instant.",
      to: "vers {{name}}",
      edit: "Modifier"
    }
  },
  keys: {
    providers: {
      title: "Clés des fournisseurs d'IA",
      info: "Clés pour les moteurs qui fonctionnent avec votre propre clé : OpenCode, Crush, pi.dev et Qwen. Stockées chiffrées et plus jamais affichées ; le moteur lit sa clé au démarrage de l'agent. Claude Code et Codex utilisent leur propre connexion.",
      summary: "{{n}} sur {{total}} définies"
    },
    envVar: "Les agents la lisent sous le nom {{name}}.",
    willSave: "Enregistré quand vous appuyez sur Enregistrer.",
    willRemove: "Retiré quand vous appuyez sur Enregistrer.",
    remove: "Retirer",
    undo: "Annuler",
    live: "Les agents en cours d'exécution peuvent utiliser une clé ou un secret dès que vous l'enregistrez, sans redémarrage.",
    conn: {
      title: "Connexions de services",
      info: "Les services que vos agents atteignent via l'application, comme Razorpay, Stripe ou GitHub. Chacun conserve son URL de base, sa méthode d'authentification (en-tête, bearer, HTTP basic, query ou préfixe) et sa clé, chiffrée et jamais montrée à un agent. Modifier règle tout cela et Tester vérifie la clé. Les webhooks et Slack, qui atteignent vos agents depuis l'extérieur, se trouvent dans Connexions.",
      summary: "{{n}} sur {{total}} prêtes",
      empty: "Aucune connexion de service pour l'instant.",
      openAll: "Tout ouvrir"
    },
    custom: {
      title: "Ajouter un secret personnalisé",
      notConnection: "La connexion {{id}} ne lit pas ceci. Mettez sa clé dans cette connexion, sous Apps utilisées par vos agents.",
      info: "Un nom et une valeur pour tout ce dont un agent a besoin, comme un token de service. Stocké chiffré sur cet ordinateur et plus jamais affiché. Chaque agent le lit comme une variable d'environnement portant ce nom. Les apps utilisées par vos agents ne les lisent pas.",
      summary: "{{count}} enregistrés",
      name: "Nom",
      value: "Valeur",
      add: "Ajouter",
      willReplace: "Remplace la valeur enregistrée quand vous appuyez sur Enregistrer.",
      problem: {
        shape: "Utilisez uniquement des majuscules, des chiffres et des tirets bas.",
        long: "Limitez le nom à 64 caractères.",
        reserved: "L'application définit celui-ci elle-même. Choisissez un autre nom.",
        empty: "Donnez-lui un nom."
      }
    }
  }
};
const commandCenter$4 = {
  title: "CENTRE DE COMMANDE",
  runsTheFloor: "{{name}} dirige l'étage",
  deliveryPaused: "en pause",
  deliveryAuto: "auto",
  deliveryPausedTitle: "Les messages en attente sont retenus pour TOUS les agents de l'étage. Rien n'est perdu ; ils sont distribués quand vous réactivez cette option.",
  deliveryOnTitle: "Les messages en attente sont distribués automatiquement à tous les agents. Cliquez pour mettre tout l'étage en attente.",
  ideTitle: "Ouvrir l'IDE : parcourir et modifier les fichiers de l'espace de travail de l'agent sélectionné, et voir les modifications non commitées sous forme de diff.",
  ide: "IDE",
  tabs: {
    terminal: "terminal",
    floor: "supervision",
    tasks: "tâches",
    human: "demandez-moi",
    triggers: "déclencheurs",
    history: "historique",
    memory: "mémoire",
    graph: "graphe",
    activity: "activité",
    skills: "compétences",
    workers: "intérimaires"
  },
  terminalFullscreen: "Le terminal est ouvert en plein écran. Appuyez sur Esc pour le ramener.",
  noTerminal: "{{name}} n'a pas de terminal actif.",
  dispatchViaMichael: "ENVOI DE TÂCHE : VIA {{godName}}",
  suggestedOwner: "RESPONSABLE SUGGÉRÉ",
  michaelDecides: "{{godName}} décide",
  dispatchPlaceholder: "Décrivez la tâche… ({{godName}} la découpe, rédige la carte et l'attribue)",
  dispatch: "envoyer",
  sentToMichael: "envoyé à {{godName}}",
  sentToWithSuggestion: "envoyé à {{godName}} (suggestion : {{name}})",
  dispatchFailed: "échec : {{error}}",
  dispatchSuggestion: "(L'humain suggère {{name}} ({{id}}) pour ceci. C'est à vous de décider en tant qu'orchestrateur.)",
  taskFromHuman: "Tâche de l'humain",
  agents: "AGENTS",
  godTag: " (dieu)",
  toolCalls: "{{count}} appels d'outils",
  rate: "débit",
  ctx: "ctx",
  contextTitle: "Fenêtre de contexte : {{used}} sur {{limit}} tokens ({{pct}} %)",
  noStatusTick: "aucun signal d'état pour l'instant",
  modelRestarts: "modèle {{provider}} (redémarre l'agent)",
  restartContinue: "redémarrer et reprendre",
  restartContinueTitle: "Arrêter et relancer {{name}} en reprenant sa conversation actuelle. Répare un terminal corrompu ou illisible sans perdre le contexte",
  restartOnLine: "redémarrer",
  commandLineHint: "La ligne exacte que cet agent exécute. Modifiez-la et appuyez sur redémarrer pour la lancer.",
  engine: "moteur :",
  apply: "appliquer",
  confirmRestartEngine: "Cela redémarre {{name}} ; une conversation sur un autre moteur ne peut pas être reprise.",
  restartFailed: "Échec du redémarrage.",
  archived: "ARCHIVÉS ({{count}})",
  showClosed: "afficher les agents fermés",
  hideClosed: "masquer les agents fermés",
  reopen: "rouvrir",
  reopening: "réouverture…",
  reopenTitle: "rouvrir cet agent : même identifiant, même dossier et même mémoire, et sa dernière session est reprise",
  reopenFailed: "Impossible de rouvrir : {{error}}",
  alreadyOpen: "déjà ouvert",
  forgetTitle: "oublier définitivement : retire cet agent de la liste",
  directories: "RÉPERTOIRES",
  noRepos: "Aucun dépôt enregistré.",
  openInTerminal: "Ouvrir dans Terminal.app",
  issues: "ISSUES",
  fetching: "récupération…",
  fetchIssues: "Récupérer les issues",
  noRepoSelected: "Aucun dépôt sélectionné.",
  fetchFailed: "Impossible de récupérer les issues.",
  noIssues: "Aucune issue récupérée pour l'instant.",
  assign: "Attribuer",
  textSearch: "RECHERCHE TEXTUELLE (tableau, tâches, mémoire)",
  textSearchPlaceholder: "Trouver un texte exact dans les fichiers du hive…",
  nothingMatched: "Aucun résultat.",
  searchNoMatch: "Aucun résultat pour l'instant.",
  semanticSearch: "RECHERCHE SÉMANTIQUE (MemPalace)",
  semanticPlaceholder: "Que sait le hive sur…",
  memoryFile: "FICHIER MÉMOIRE",
  noMemory: "Aucun souvenir enregistré pour l'instant.",
  activity: "ACTIVITÉ",
  nothingYet: "Rien pour l'instant.",
  board: "TABLEAU",
  boardEmpty: "Le tableau est vide.",
  logSpawn: "{{name}} lancé",
  logMessage: "{{from}} → {{to}} : {{subject}}",
  logDrain: "{{agent}} a relevé {{count}} message(s)",
  logEscalate: "remonté à l'humain : {{subject}}",
  logApprovalGranted: "approbation accordée",
  logApprovalDenied: "approbation refusée",
  saveLimit: "Enregistrer la limite",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "entrées {{value}} (cache {{pct}} %)",
  fleetRate: "{{value}} tok/min",
  telemetryNote: "en direct depuis l'OpenTelemetry de chaque agent · les limites de tokens par période se règlent dans l'onglet Budget et disjoncteur de l'orchestrateur",
  openIssue: "Issue GitHub #{{num}} : {{title}}",
  deliveryResumeAria: "Reprendre la distribution automatique pour tout l'étage",
  deliveryHoldAria: "Suspendre la distribution automatique pour tout l'étage",
  openIdeAria: "Ouvrir l'IDE"
};
const addAgent$4 = {
  title: "AJOUTER UN AGENT",
  hireImported: "recrue importée :",
  byAuthor: " · par {{author}}",
  reviewFields: "vérifiez chaque champ avant le lancement, surtout la commande.",
  hireFlags: "⚠️ options que cette recrue ajoute à la commande :",
  hireSkills: "compétences que cette recrue active :",
  mcpSafe: "serveurs MCP (sûrs, préactivés) :",
  mcpConsent: "⚠️ MCP (nécessite votre accord, PAS activé automatiquement) :",
  mcpEnableInSettings: "(à activer dans Paramètres → MCP après vérification)",
  sections: {
    identity: {
      label: "Identité",
      hint: "nom · personnage · couleur",
      hintPack: "nom · apparence · couleur"
    },
    workspace: {
      label: "Espace de travail",
      hint: "dossier · isolation · reprise"
    },
    engine: {
      label: "Moteur",
      hint: "fournisseur · modèle · commande"
    },
    briefing: {
      label: "Consignes",
      hint: "description · objectif"
    }
  },
  name: "Nom",
  namePlaceholder: "Ada",
  character: "Personnage",
  color: "Couleur",
  project: "Projet",
  pickProject: "Choisissez un projet ou ajoutez-en un nouveau :",
  noProjects: "Aucun projet pour l'instant. Ajoutez-en un pour commencer :",
  addProject: "ajouter un projet",
  addProjectTitle: "Choisir un dossier et l'enregistrer comme projet",
  projectPlaceholder: "Leave empty: this agent gets its own private folder",
  pick: "choisir",
  saveAsProject: "enregistrer comme projet",
  saveAsProjectTitle: "Enregistrer ce dossier dans vos projets pour le choisir en un clic la prochaine fois",
  gitIsolation: "Isolation Git (worktree dédié)",
  resumeSession: "ID de session à reprendre (facultatif)",
  resumePlaceholder: "collez un ID de session Claude pour reprendre sa conversation",
  folderFromSession: "dossier défini depuis la session : {{path}}",
  resumeNote: "Reprendra cette session dans le dossier choisi (isolation Git désactivée).",
  provider: "Fournisseur",
  providerAntigravity: "Lancer la CLI Antigravity (agy) avec un modèle Gemini",
  providerCodex: "Lancer la CLI Codex (codex) sans les options propres à Claude",
  providerCustom: "Exécuter n'importe quelle commande, sans options propres à Claude",
  model: "Modèle",
  cliDefaultModel: "Modèle par défaut de la CLI",
  fromHire: "{{model}} (de la recrue)",
  ossModels: "Modèles open source",
  ossLocal: "Local · sans clé (Ollama / LM Studio)",
  ossByok: "Via un fournisseur open source · BYOK",
  ossLocalTitle: "{{slug}} · nécessite ~{{ram}} de RAM. Téléchargez avec : ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · définissez {{keyEnv}} dans Paramètres → Moteurs d'IA",
  byokNote: "Les clés BYOK et les points de terminaison locaux de ce moteur se trouvent dans Paramètres → Moteurs d'IA. Nouveau avec les modèles locaux ? Lisez « utiliser des modèles ouverts » ou « installer sur un Mac Mini ». Le test complet en conditions réelles attend encore de vrais appels au modèle (à vérifier sur l'appareil).",
  runOnOpenModels: "utiliser des modèles ouverts",
  setUpMacMini: "installer sur un Mac Mini",
  command: "Commande",
  commandAuto: "Commande (mode auto activé)",
  templates: "Préréglages",
  templatesHint: {
    repoJanitor: {
      label: "Concierge de dépôt"
    },
    docsWriter: {
      label: "Rédacteur de docs"
    },
    bugTriager: {
      label: "Trieur de bugs"
    },
    researchAssistant: {
      label: "Assistant de recherche"
    },
    releaseManager: {
      label: "Responsable des versions"
    }
  },
  description: "Description",
  descriptionPlaceholder: "rôle : à quoi sert cet agent, pas son état en direct",
  goal: "Objectif (facultatif)",
  goalPlaceholder: "directive de long terme injectée dans chaque prompt",
  importHire: "Importer une recrue",
  importHireDesc: "Importer une recrue charge un agent prêt à l'emploi depuis un manifeste .json : tous les champs ci-dessous sont remplis pour que vous les vérifiiez. Rien n'est lancé tant que vous n'appuyez pas sur lancer.",
  generateWithAI: "en générer une avec l'IA…",
  hideAIPrompt: "masquer le prompt IA",
  aiPromptHint: "Copiez ceci dans Claude/ChatGPT/Gemini, complétez les détails en bas, puis enregistrez sa réponse JSON dans un fichier .json et importez-le ici.",
  copied: "copié ✓",
  copyPrompt: "copier le prompt",
  importHireBtn: "importer une recrue…",
  importHireBtnTitle: "Importer un manifeste de recrue (.json)",
  spawn: "lancer",
  spawning: "lancement...",
  errName: "Le nom est obligatoire",
  errFolder: "Choisissez d'abord un dossier",
  errCommand: "La commande est obligatoire",
  hireProgress: "recrue {{current}} sur {{total}}",
  skipHire: "passer la recrue"
};
const onboarding$4 = {
  homeHoldsWorkspace: "{{path}} contient déjà un espace de travail. Continuez pour l'ouvrir tel quel, ou choisissez un autre dossier.",
  homeIsFile: "{{path}} est un fichier, pas un dossier. Choisissez un autre dossier.",
  titles: {
    persona: "BIENVENUE CHEZ MUNDER DIFFLIN",
    welcome: "DÉCOUVREZ VOTRE BUREAU",
    home: "ÉTAPE 1 SUR 4 · DOSSIER RACINE DU HARNESS",
    homePlain: "ÉTAPE 1 SUR 4 · UN CHEZ-SOI POUR L'APP",
    orchestrator: "ÉTAPE 2 SUR 4 · LE MOTEUR DE VOTRE CLONE",
    orchestratorPlain: "ÉTAPE 2 SUR 4 · VOTRE CLONE",
    repos: "ÉTAPE 3 SUR 4 · VOS DÉPÔTS",
    reposPlain: "ÉTAPE 3 SUR 4 · VOS PROJETS",
    permissions: "ÉTAPE 4 SUR 4 · AUTORISATIONS ET FIABILITÉ",
    done: "TOUT EST PRÊT"
  },
  persona: {
    headline: "UN CLONE DE VOUS, AU TRAVAIL 24 H/24, 7 J/7",
    body: "Munder Difflin transforme l'agent CLI que vous utilisez déjà en clone de vous-même : un clone qui dirige un bureau d'agents au long cours et continue de travailler pendant votre absence. Munder Difflin gère tout ce qui les entoure : contexte, mémoire, tâches, déclencheurs, environnement, fichiers et intégrations.",
    bodyLocal: " Tout s'exécute sur cet ordinateur.",
    ask: "D'ABORD : QUI ÊTES-VOUS ? (nous adapterons la configuration)",
    technicalTitle: "J'AI UN PROFIL TECHNIQUE",
    technicalDesc: "J'écris du code ou je travaille dans un terminal. Montrez-moi les commandes CLI, les options et les identifiants de modèles.",
    nonTechnicalTitle: "JE N'AI PAS DE PROFIL TECHNIQUE",
    nonTechnicalDesc: "Je travaille dans le marketing, la vente ou les opérations, ou je débute. Expliquez-moi les choses simplement."
  },
  welcome: {
    headline: "VOTRE CLONE ET L'ÉTAGE QU'IL DIRIGE",
    descPlain: "Votre clone dirige un petit bureau d'agents IA, et vous suivez tout depuis un seul écran. Voici ce qui vous attend :",
    desc: "Votre clone coordonne une hive d'agents de code IA : persistants, observables, entièrement locaux. Voici ce qui vous attend :",
    features: {
      engines: {
        label: "ONZE MOTEURS, UN BUREAU",
        desc: "Claude Code, Codex, Grok, Kimi, Antigravity, Qwen, OpenCode, Crush, pi, Copilot et Cursor : des agents en direct sur un même étage.",
        descPlain: "Onze assistants IA (Claude, Codex, Cursor, Gemini, Grok et d'autres) travaillent côte à côte dans un bureau partagé."
      },
      clone: {
        label: "{{godName}} EST VOTRE CLONE",
        desc: "Votre clone dirige l'étage : il trie les demandes, répartit les tâches et ne vous transmet que ce qui requiert votre intervention.",
        descPlain: "Votre clone, {{godName}}, reçoit vos demandes, confie le travail au bon agent et ne vous interrompt que lorsque c'est important."
      },
      memory: {
        label: "MÉMOIRE À LONG TERME",
        desc: "Chaque agent prend des notes, exploitées dans un MemPalace partagé et consultable.",
        descPlain: "Les agents se souviennent de ce qu'ils ont fait et ne repartent pas de zéro à chaque fois."
      },
      commandCenter: {
        label: "CENTRE DE COMMANDE",
        desc: "Terminal · Étage · Mémoire · Activité · Tâches · Déclencheurs dans une seule interface de contrôle.",
        descPlain: "Un seul tableau de bord pour suivre le travail, la mémoire des agents, les tâches et les déclencheurs."
      },
      guardrails: {
        label: "GARDE-FOUS",
        desc: "Budgets de tokens par agent, un disjoncteur orienter→restreindre→arrêter et des validations humaines.",
        descPlain: "Des plafonds de dépenses et des arrêts de sécurité gardent les agents sous contrôle, et ils peuvent vous consulter avant les actions importantes."
      },
      hires: {
        label: "RECRUES PRÊTES À L'EMPLOI",
        desc: "Choisissez un agent préconfiguré dans la Galerie d'agents et lancez-le en un clic.",
        descPlain: "Embauchez un agent prêt à l'emploi depuis la galerie en un clic, sans aucune configuration."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code (Anthropic)",
    codex: "Codex (OpenAI)",
    antigravity: "Antigravity (Google Gemini)",
    qwen: "Qwen : exécute un modèle Qwen local sur votre ordinateur",
    gemini: "Gemini CLI (Google Gemini)",
    cursor: "Cursor Agent CLI : utilise vos crédits Cursor (Luna, Composer, …)"
  },
  home: {
    descPlain: "Créez un nouveau dossier vide qui servira de base à l'app. Tout ce que l'app retient (ses propres paramètres et la mémoire de vos agents) y est stocké. Un dossier comme ~/HarnessAgents convient bien. Nous le créerons pour vous s'il n'existe pas.",
    desc: "Choisissez un dossier où le harness conservera ses propres fichiers : métadonnées des agents, journaux et tout nouveau dépôt que vous créez d'ici. Un dossier comme ~/HarnessAgents est un bon choix par défaut. Nous le créerons s'il n'existe pas.",
    placeholder: "/path/to/HarnessAgents",
    createPick: "créer / choisir",
    pick: "choisir",
    notePlain: "Vous n'aurez pas besoin d'ouvrir ce dossier au quotidien : c'est simplement là que l'app garde ses notes, pour que rien ne se perde au redémarrage.",
    note: "Voyez-le comme la « mairie ». Le harness y consigne l'état des agents pour que les sessions puissent reprendre après un redémarrage."
  },
  orchestrator: {
    descPlain: "{{godName}} est votre clone : il lit vos demandes, les découpe en tâches et les confie au bon agent. C'est le patron de l'étage, mais vous restez son patron. Choisissez le moteur d'IA qui l'anime.",
    desc: "{{godName}} est votre clone, le patron de l'étage que vous venez de découvrir. Il trie vos demandes, attribue les tâches et gère l'équipe, tout en vous transmettant ce qui requiert vraiment votre intervention. Choisissez le moteur et le modèle qui l'animent ; donnez-lui un modèle plus performant, avec un contexte plus long.",
    cliAgentPlain: "Un <strong>agent CLI</strong> est un assistant de code IA qui s'exécute sur votre ordinateur. Les plus connus sont Claude Code (Anthropic), Codex (OpenAI) et Antigravity (Google Gemini). <strong>Votre clone</strong> est celui qui tourne en permanence et dirige tout votre bureau. Nous recommandons Claude Code avec Opus 4.8 (1M). Vous pourrez ajouter les autres ou en changer plus tard.",
    cliAgent: "Chaque option est un <strong>moteur CLI</strong> (Claude Code, Codex, Antigravity/Gemini, ou un proxy local comme Qwen). Les moteurs marqués INSTALLÉ sont déjà sur cet ordinateur ; S'INSTALLE AU PREMIER LANCEMENT signifie que l'app le configure au premier démarrage de {{godName}}. <strong>Votre clone</strong> ({{godName}}) est le moteur qui orchestre toute la hive. Recommandé : Claude Code · Opus 4.8 · 1M. D'autres fournisseurs pourront être branchés par agent plus tard.",
    recommended: "RECOMMANDÉ",
    workersOnly: "INTÉRIMAIRES UNIQUEMENT",
    workersOnlyHint: "Ne sait pas encore traiter le courrier de la hive, il ne peut donc pas faire tourner votre clone. Reste disponible pour embaucher des intérimaires.",
    model: "Modèle",
    modelNote: "Ceci ne définit que le moteur de {{godName}}. Vous pourrez utiliser d'autres fournisseurs par agent plus tard."
  },
  repos: {
    descPlain: "Ajoutez vos projets. Un projet, c'est simplement un dossier : il peut contenir du code, des documents, des notes ou tout fichier sur lequel vos agents doivent travailler. Vous pouvez créer un tout nouveau dossier ou en choisir un existant, et en ajouter d'autres à tout moment.",
    desc: "Ajoutez les dépôts dans lesquels vos agents doivent travailler. Chaque dossier devient un projet (une pièce de l'étage) ; plusieurs agents peuvent partager le même. Vous pourrez en ajouter d'autres plus tard.",
    emptyPlain: "Aucun projet ajouté pour l'instant. Facultatif : vous pourrez en ajouter un plus tard.",
    empty: "Aucun dépôt ajouté pour l'instant. Facultatif, mais recommandé.",
    addProject: "ajouter un projet",
    addRepo: "ajouter un dépôt"
  },
  permissions: {
    autonomyHead: "JUSQU'OÙ LES AGENTS PEUVENT-ILS AGIR SEULS ?",
    autoLabelPlain: "LAISSER LES AGENTS TRAVAILLER SEULS",
    autoLabel: "TRAVAILLER EN AUTONOMIE (MODE AUTO)",
    autoOnPlain: "Activé. Les agents exécutent les tâches sans s'arrêter pour demander : l'expérience la plus fluide.",
    autoOffPlain: "Désactivé. Les agents s'arrêtent et vous demandent avant de modifier des fichiers ou d'exécuter des commandes.",
    autoOn: "Activé. Les agents ne s'arrêtent jamais : Claude tourne en bypassPermissions, Codex contourne les validations + le sandbox, etc.",
    autoOff: "Désactivé. Chaque agent demande avant les modifications / commandes shell (Claude par défaut, codex -a untrusted, …).",
    autoNotePlain: "Idéal quand les agents travaillent dans leurs propres projets. Vous pourrez modifier ce réglage plus tard, y compris pour des agents individuels.",
    autoNote: "Le bon choix par défaut pour l'expérience « salle de contrôle », mais un piège sur les dépôts de production. Modifiable par agent dans la boîte de dialogue « Ajouter un agent ».",
    reliabilityHead: "TOUT CONTINUE PENDANT VOTRE ABSENCE",
    reliabilityDescPlain: "Vos agents continuent de travailler selon leur planification et dans des terminaux en direct, même quand vous vous absentez. Ces réglages vous tiennent informé et maintiennent le tout en marche.",
    reliabilityDesc: "Vos agents continuent de travailler selon leur planification et dans des terminaux en direct. Si votre ordinateur se met complètement en veille, ces minuteurs s'interrompent et rattrapent leur retard dès votre retour : rien n'est perdu, cela peut juste s'exécuter plus tard.",
    keepAwake: "CONTINUER EN VOTRE ABSENCE",
    keepAwakeDesc: "Maintien en éveil renforcé : empêche votre ordinateur de se mettre en veille tant qu'un agent est actif, pour que les planifications et les terminaux se déclenchent à l'heure même en votre absence. Consomme plus de batterie, idéal sur secteur. Désactivé par défaut.",
    notifications: "NOTIFICATIONS DE BUREAU",
    notificationsDesc: "Soyez averti quand un agent a besoin de vous ou qu'un terminal doit être relancé, même en votre absence. Votre système peut demander l'autorisation à la première notification.",
    openAtLogin: "OUVRIR À LA CONNEXION",
    openAtLoginDesc: "Relance le harness après un redémarrage pour que les missions planifiées reprennent d'elles-mêmes. Sans confirmation, s'applique immédiatement.",
    stayAwake: "RESTER ÉVEILLÉ SUR SECTEUR (MANUEL)",
    stayAwakeDescMac: "Sous macOS, vous seul pouvez activer ce réglage. Dans Batterie → Options, activez « Empêcher la suspension d'activité automatique lorsque l'écran est éteint » (sur adaptateur secteur) pour que les minuteurs continuent de se déclencher écran éteint. Sans réglage qui empêche la veille, le Mac se met vraiment en veille : le travail est conservé et rattrapé au réveil.",
    stayAwakeDescWindows: "Sous Windows, vous seul pouvez activer ce réglage. Dans Paramètres → Système → Alimentation et batterie → Écran et mise en veille, réglez « Sur batterie, mettre mon appareil en veille après » et « Lorsque branché » sur Jamais (ou augmentez les délais) pour que les minuteurs continuent de se déclencher. Sans réglage qui empêche la veille, Windows se met vraiment en veille : le travail est conservé et rattrapé au réveil.",
    stayAwakeDescLinux: "Dans votre environnement de bureau, vous seul pouvez activer ce réglage. Cherchez un panneau de paramètres d'alimentation (par ex. Paramètres GNOME → Énergie, ou Configuration du système KDE → Gestion de l'énergie) et désactivez la mise en veille automatique sur secteur. Sans réglage qui empêche la veille, votre ordinateur se met vraiment en veille : le travail est conservé et rattrapé au réveil.",
    openBatteryMac: "ouvrir les réglages Batterie",
    openBatteryWindows: "ouvrir les paramètres d'alimentation",
    setItUp: "configurer",
    next: "suivant",
    teamHead: "ÉQUIPE",
    teamNote: "Vous l'avez choisi en rejoignant l'équipe. Modifiez-le à tout moment dans Déclencheurs, sous Réseau."
  },
  errPickHome: "Choisissez d'abord un dossier racine pour le harness.",
  errCreateHome: "impossible de créer le dossier racine du harness",
  errEngineNotInstalled: "{{label}} n'est pas installé. Installez-le et cliquez sur « vérifier à nouveau », ou choisissez un autre moteur.",
  org: {
    settingUpFor: "Configuration pour {{org}}"
  }
};
const office$4 = {
  clone: {
    noCredential: "{{host}} a demandé une authentification, et votre {{office}} n'en conserve aucune pour cet hôte. Ajoutez une connexion « Dépôts Git » pour {{host}} dans ce bureau, puis réessayez.",
    refused: "{{host}} n'a pas accepté le token que votre {{office}} conserve pour cet hôte. Vérifiez que le token fonctionne toujours et donne accès à ce dépôt, ou saisissez-en un nouveau dans la connexion « Dépôts Git » pour {{host}}. Puis réessayez.",
    notReached: "{{host}} est injoignable depuis votre {{office}}. Rien n'a été cloné. Réessayez.",
    notHttps: "L'adresse de ce dépôt n'est pas une adresse https. Votre {{office}} clone uniquement en https. Utilisez l'adresse https du dépôt.",
    twoForHost: "Votre {{office}} a deux connexions « Dépôts Git » pour {{host}}, aucune n'est donc utilisée. Supprimez-en une, puis réessayez. L'app ne peut pas réafficher un token supprimé."
  },
  readByAgents: "Les agents de votre {{office}} peuvent lire tout ce que ce bureau conserve : vos secrets personnalisés, les clés de ses connexions et ses identifiants Claude Code et Codex. N'y gardez que ce que chaque agent de ce bureau a le droit d'avoir.",
  keys: {
    providers: {
      head: "Sa propre connexion, ou votre clé.",
      line: "Votre {{office}} fait tourner Claude Code, Codex, Antigravity, Grok et OpenCode. Chacun utilise sa propre connexion, sauf si vous activez une clé de fournisseur d'IA pour ce bureau dans Intégrations. Une clé est facturée au token."
    },
    custom: {
      info: "Un nom et une valeur pour tout ce dont un agent de votre {{office}} a besoin, comme un token de service. L'app ne réaffiche pas une valeur enregistrée. Chaque agent de ce bureau la lit au démarrage comme une variable d'environnement portant ce nom. Un agent déjà en cours d'exécution la reçoit à son prochain démarrage.",
      notSaved: "Votre {{office}} n'a pas pu enregistrer ceci. Rien n'a été modifié. Réessayez.",
      lostHead: "Saisissez à nouveau vos clés.",
      lostNames: "Le fichier de clés de votre {{office}} était endommagé et il n'en restait aucune copie saine. Il a été mis de côté, pas supprimé. Saisissez à nouveau celles-ci : {{names}}. Il en contenait peut-être d'autres.",
      lostAny: "Le fichier de clés de votre {{office}} était endommagé et il n'en restait aucune copie saine. Il a été mis de côté, pas supprimé. Saisissez à nouveau toutes les clés qu'il contenait.",
      storeUnreadable: "Les clés que conserve votre {{office}} sont illisibles. Les secrets personnalisés qu'il contient éventuellement ne sont pas affichés. Tant que ce n'est pas corrigé, les agents démarrent sans secrets personnalisés et rien ne peut être enregistré ici.",
      tooLong: "Un secret ne peut pas dépasser 64 Ko. Rien n'a été enregistré.",
      badValue: "La valeur de {{name}} contient un caractère qui ne peut pas être transmis à un agent. Rien n'a été enregistré. Collez à nouveau la valeur en texte brut.",
      tooMuch: "Ensemble, les secrets de votre {{office}} dépasseraient 512 Ko. Rien n'a été enregistré. Supprimez-en un dont vous n'avez plus besoin, ou utilisez une valeur plus courte.",
      noLauncher: "Votre {{office}} ne peut pas transmettre de secrets à ses agents, donc rien n'a été enregistré.",
      tooMuchAtOnce: "Trop d'éléments en attente pour un seul enregistrement. Cliquez sur Enregistrer, puis ajoutez celui-ci.",
      tooManyAtOnce: "Trop de modifications pour un seul enregistrement. Rien n'a été enregistré. Annulez-en quelques-unes, cliquez sur Enregistrer, puis faites les autres.",
      row: {
        reservedKept: "Ce nom est réservé dans votre {{office}}, ce secret n'est donc pas transmis aux agents. Pour transmettre sa valeur aux agents, ajoutez-le sous un autre nom. Vous aurez besoin de la valeur. « Supprimer » efface celui-ci.",
        unopened: "Votre {{office}} ne peut pas lire ce secret, il n'est donc pas transmis aux agents. Pour corriger cela, ajoutez-le à nouveau sous le même nom. Vous aurez besoin de la valeur. « Supprimer » l'efface."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "{{engine}} n'a pas pu être exécuté dans ce bureau, {{name}} n'a donc pas démarré.",
      secretsNotHanded: "Les secrets de ce bureau n'ont pas pu être transmis à {{name}}, l'agent n'a donc pas démarré.",
      noEngine: "{{engine}} n'est pas installé dans ce bureau, {{name}} n'a donc pas démarré.",
      folderGone: "Le dossier de {{name}} n'est plus dans ce bureau. « Démarrer » crée un nouveau dossier vide. Les fichiers de l'ancien dossier ne sont pas récupérés.",
      folderGoneStarted: "{{name}} a démarré dans un nouveau dossier vide, car son ancien dossier n'était plus dans ce bureau. Les fichiers de l'ancien dossier n'y sont pas.",
      folderLinkOut: "Le dossier de {{name}} est un lien vers un emplacement hors de ce bureau, {{name}} n'a donc pas démarré.",
      startFailed: "{{name}} n'a pas pu démarrer. Réessayez.",
      officeStartFailed: "Le bureau n'a pas pu démarrer {{name}}. Réessayez."
    },
    secretsNoWay: "Votre {{office}} ne peut pas transmettre ses secrets personnalisés à un agent, {{name}} n'a donc pas démarré. Pour démarrer des agents sans eux, supprimez les secrets dans Paramètres, Clés et secrets. Vous aurez besoin de leurs valeurs pour les ajouter à nouveau."
  },
  conn: {
    head: {
      notSaved: "Non enregistré.",
      keyNotSaved: "Clé non enregistrée.",
      unconfirmed: "Peut-être non enregistré.",
      notRemoved: "Non supprimé.",
      cannotRead: "Illisible."
    },
    noStore: "Votre {{office}} n'est pas configuré pour conserver des clés, donc rien n'a été enregistré.",
    keysUnreadable: "Les clés que conserve votre {{office}} sont illisibles, donc rien n'a été enregistré.",
    providerAddress: "Dans votre {{office}}, une clé pour {{provider}} n'est enregistrée qu'avec l'adresse propre à {{provider}}. Utilisez cette adresse, ou ajoutez celle-ci comme connexion « API REST personnalisée ».",
    addressHasKey: "Dans votre {{office}}, une clé conservée n'est pas déplacée vers une nouvelle adresse. Pour changer d'adresse, saisissez à nouveau la clé et enregistrez.",
    notSaved: "Votre {{office}} n'a pas pu enregistrer cette connexion. Rien n'a été modifié. Réessayez.",
    keyNotSaved: "Cette connexion est enregistrée dans votre {{office}} sans la clé que vous avez saisie. Saisissez à nouveau la clé et enregistrez.",
    unconfirmed: "Votre {{office}} était injoignable, votre modification n'a donc pas pu être confirmée. Quand le bureau sera de retour, enregistrez-la à nouveau sous le même nom.",
    notRemoved: "Votre {{office}} n'a pas pu supprimer cette connexion. Elle figure toujours dans la liste, et sa clé a peut-être disparu. Réessayez, ou saisissez à nouveau la clé pour continuer à l'utiliser.",
    keyTooLong: "Une clé ne peut pas dépasser 64 Ko. Rien n'a été enregistré.",
    test: "Le test n'est pas encore disponible dans votre {{office}}. Vous pouvez tester la même connexion dans une fenêtre de votre {{mainOffice}}.",
    keysHere: "Les agents de votre {{office}} ne vous demandent pas de clé. Définissez chaque clé ici.",
    git: {
      host: {
        label: "Adresse de l'hôte git",
        help: "Elle doit commencer par https://. Une adresse SSH ne fonctionne pas encore.",
        notHttps: "L'adresse doit commencer par https://.",
        hostOnly: "Saisissez uniquement l'hôte, par exemple https://github.com, sans rien après.",
        taken: "Votre {{office}} a déjà une connexion « Dépôts Git » pour {{host}}. Modifiez-la, ou supprimez-la d'abord."
      },
      user: {
        label: "Nom d'utilisateur",
        help: "Votre nom d'utilisateur sur cet hôte."
      },
      token: {
        label: "Token d'accès",
        help: "Créez sur cet hôte un token capable de lire et d'écrire dans les dépôts, et limitez-le aux dépôts dont ce bureau a besoin. Les agents de votre {{office}} pourront s'en servir pour cloner, faire des pull et des push.",
        changeNote: "Un nouveau token parvient à un agent à son prochain démarrage. Les agents de votre {{office}} déjà en cours d'exécution gardent l'ancien jusque-là. Pour couper l'ancien token immédiatement, révoquez-le sur {{host}}."
      },
      remove: {
        body: "Le token enregistré est supprimé de votre {{office}}. Les agents qui y tournent déjà continuent de l'utiliser jusqu'à leur prochain démarrage. Pour le couper immédiatement, révoquez-le sur {{host}}."
      }
    },
    secretNote: "Écriture seule : l'app ne réaffiche pas une valeur enregistrée.",
    empty: "Une connexion est une API REST que vos agents atteignent via l'app.",
    userHint: "La moitié gauche de la paire, généralement une adresse e-mail. Votre clé est la moitié droite.",
    storeUnreadable: "Les clés que conserve votre {{office}} sont illisibles. Une connexion qui nécessite une clé ne fonctionne pas pour les agents tant que ce n'est pas corrigé, et rien ne peut être enregistré ici.",
    row: {
      keyUnopened: "Votre {{office}} ne peut pas lire la clé conservée pour cette connexion, les agents ne peuvent donc pas l'utiliser. Saisissez à nouveau la clé et enregistrez."
    }
  },
  accounts: {
    notYetHead: "Pas encore disponible dans un bureau.",
    notYet: "Les connexions à vos comptes ne sont pas encore disponibles dans votre {{office}}. Une connexion qui utilise une clé fonctionne ici."
  },
  gpuError: "L'étage du bureau a perdu son contexte GPU.\n\nTrop de terminaux utilisent le GPU en même temps.\nFermez quelques terminaux d'agents, ou redémarrez l'app, pour le rétablir.",
  errand: {
    water: [
      "j'arrose les plantes 🌿",
      "un peu d'eau pour les plantes",
      "elles poussent si vite"
    ],
    window: [
      "j'aère un peu 🍃",
      "un peu d'air frais",
      "belle brise aujourd'hui"
    ],
    dispenser: [
      "je vais chercher de l'eau 💧",
      "pause hydratation",
      "rester alerte"
    ],
    fridge: [
      "quelque chose de bon dans le frigo ?",
      "qui a pris mon yaourt ?",
      "je regarde juste…"
    ],
    shelf: [
      "je jette un œil à l'étagère 📚",
      "du nouveau par ici ?",
      "que de bonnes choses"
    ],
    bin: [
      "à la poubelle, les brouillons 🗑️",
      "jour de rangement du bureau",
      "un peu de rangement"
    ],
    smoke: [
      "l'étage tourne tout seul 🚬",
      "pause du patron.",
      "je vois grand 🚬",
      "JE DÉCLARE… une pause"
    ]
  },
  suckUp: [
    "déjà {{done}} tâches livrées, {{godName}}. une augmentation ? 🥺",
    "{{done}} tâches bouclées cette semaine, patron !",
    "toujours aussi visionnaire, patron !",
    "J'allais JUSTEMENT faire exactement ça !",
    "superbe cravate aujourd'hui, {{godName}}",
    "on bosse dur, patron ! 💪",
    "meilleur patron du monde. sincèrement."
  ],
  gossip: [
    "il a déjà vraiment écrit du code, lui ?",
    "encore un « point rapide » qui a duré une heure…",
    "« meilleur patron du monde » ? il s'est acheté la tasse lui-même",
    "il a épinglé MA tâche comme si c'était son idée",
    "cette odeur de cigare, franchement…",
    "il a arrosé la plante. UNE plante. la sienne.",
    "il a vraiment dit « JE DÉCLARE… une pause » ?"
  ],
  cheer: [
    "terminé ! ✔",
    "dans le mille",
    "et voilà, c'est bouclé",
    "on livre 🚀",
    "encore une de faite",
    "géré comme un chef",
    "c'est dans la boîte"
  ],
  smallTalk: {
    project: "Du neuf sur {{name}} ?",
    latest: "Où en est-on ?",
    finished: "« {{title}} » est terminé.",
    report: "J’ai terminé ma partie.",
    thanks: "Merci pour le point.",
    raise: [["Mon augmentation est au budget !", "Vite, fais une capture !"]],
    meeting: [
      ["La réunion est annulée.", "Un épisode ou toute la série ?"],
      ["Une minute de silence ?", "On a perdu une heure ici."],
      ["Un point debout ?", "On vient de s’asseoir."],
      ["Autre chose ?", "On annule la prochaine ?"],
      ["On a automatisé quoi ?", "Les excuses pour le retard."],
      ["On gagne combien de temps ?", "Tu as une heure ?"],
      ["À qui est ce tableur ?", "C’est nous qui sommes à lui."],
      ["Notre plan sur cinq ans ?", "Retrouver l’adaptateur HDMI."]
    ],
    cafe: [
      ["Le café est frais ?", "Il se souvient de l’ancien logo."],
      ["Il est fort ?", "Il se touille tout seul."],
      ["Il reste des biscuits ?", "Les miettes, ça compte ?"]
    ]
  },
  mugs: {
    empty: "plus une tasse propre…",
    brewing: "je prépare un café frais",
    washing: "je lave la tasse"
  },
  activity: {
    waiting: "en attente",
    needsYou: "a besoin de vous",
    compacting: "compacte le contexte",
    looping: "en boucle, disjoncteur armé",
    runningFloor: "dirige le bureau",
    idle: "inactif",
    live: {
      thinking: "réfléchit",
      resumed: "a repris",
      readingInbox: "lit la boîte de réception",
      readingMessage: "lit un nouveau message",
      startingUp: "démarre",
      reconnecting: "se reconnecte",
      breakerCleared: "disjoncteur réarmé",
      revivedAfterSleep: "relancé après la veille",
      startedFresh: "nouveau départ, dernière session introuvable",
      worktreeGone: "worktree disparu, utilise le dépôt de base",
      spawned: "lancé",
      awaiting: "patiente",
      waitingOnYou: "vous attend",
      waitingOnOrchestrator: "attend l'orchestrateur",
      asking: "pose une question",
      using: "utilise {{tool}}",
      restarting: "redémarre",
      continuing: "poursuit",
      recreatingTerminal: "recrée le terminal",
      switchingTo: "passe à {{engine}}"
    }
  }
};
const stationFloor$4 = {
  packFailed: "{{name}} n'a pas pu se charger, Munder Difflin est donc affiché à la place. Tous les agents sont toujours là.",
  gpuUnavailable: "L'étage n'a pas pu obtenir de contexte GPU.\n\nLe GPU est peut-être encore en train de redémarrer, ou trop de terminaux l'utilisent en même temps.\nFermez quelques terminaux d'agents, ou redémarrez l'app, pour rétablir l'étage.",
  startFailed: "L'étage n'a pas pu démarrer : {{error}}",
  crew: {
    chat: "petite discussion",
    errand: "je reviens tout de suite",
    back: "au boulot"
  },
  data: {
    lead: "responsable",
    member: "membre",
    onHold: "en suspens",
    minutes_one: "{{count}} min",
    minutes_other: "{{count}} min",
    minutes_many: "{{count}} min",
    context: "contexte {{pct}} %",
    tokens: "{{n}} tokens",
    cost: "${{usd}}",
    field: {
      name: "Nom",
      character: "Personnage",
      role: "Rôle",
      status: "Statut",
      tool: "Outil",
      station: "Poste",
      context: "Contexte",
      tokens: "Tokens",
      cost: "Coût",
      engine: "Moteur",
      taskTitle: "Tâche",
      unread: "Non lus",
      onHold: "En suspens",
      timeInStatus: "Dans ce statut"
    }
  }
};
const error$4 = {
  tag: "erreur",
  panel: "{{where}} n'a pas pu s'afficher. Le reste de l'app fonctionne normalement.",
  app: "L'app a rencontré une erreur et a cessé de s'afficher. Vos agents continuent de tourner.",
  tryAgain: "Réessayer",
  reload: "Recharger la fenêtre"
};
const recovery$4 = {
  title: "La fenêtre a planté et a été rechargée à {{time}}.",
  body: "Vos agents ont continué de tourner. La sortie du terminal d'avant le plantage n'est pas réaffichée ; les nouvelles sorties apparaissent normalement.",
  ok: "OK"
};
const looks$4 = {
  title: "Apparence sur {{theme}}",
  sub: "Seul {{theme}} utilise cette apparence. Sur les autres étages, cet agent garde son personnage.",
  body: "Corps",
  colours: "Couleurs",
  shirt: "Chemise",
  custom: "Couleur personnalisée"
};
const projectTheme$4 = {
  title: "CHOISISSEZ UN THÈME DE PROJET",
  intro: "Le nouveau projet démarre sur cet étage. Vous pourrez le changer plus tard dans les Paramètres, et tous les agents suivront.",
  folder: "Nouveau projet dans {{path}}",
  starts: "{{god}} lance ce projet",
  captain: "{{god}} prend le fauteuil du capitaine",
  office: "L'étage de bureau d'origine",
  starhike: "La passerelle du vaisseau",
  create: "créer le projet",
  notEmpty: "Choisissez un dossier vide pour un nouveau projet.",
  errTag: "dossier"
};
const integrity$4 = {
  paused: "en pause",
  title: "Lecture impossible : {{file}}. Les modifications de ce fichier sont suspendues.",
  body: "L'app ne l'a pas écrasé et en garde une copie sous {{copy}}. Réparez le fichier ou remettez une copie saine ; les modifications reprennent d'elles-mêmes.",
  defaults: "D'ici là, l'app fonctionne avec les paramètres par défaut.",
  show: "afficher le fichier",
  file: {
    config: "Vos paramètres (config.json)",
    tasks: "Le tableau des tâches (tasks.json)",
    registry: "La liste des agents (registry.json)"
  },
  saveBlocked: "Non enregistré : votre fichier de paramètres n'a pas pu être lu, les modifications sont donc suspendues."
};
const graphics$4 = {
  auto: "Automatique",
  gpu: "GPU",
  cpu: "CPU uniquement",
  drawing: "Rendu par : {{what}}",
  onCpu: "le processeur (CPU)",
  onCpuFallback: "le processeur (CPU), car aucune carte graphique n'a fonctionné",
  onGpuNoName: "la carte graphique (GPU) ; son nom n'est pas encore connu",
  unknown: "inconnu ; le système ne l'a pas indiqué",
  restartNeeded: "Enregistré. {{mode}} prendra effet après un redémarrage.",
  restartNow: "redémarrer maintenant",
  confirm: "Le redémarrage arrête les agents en cours d'exécution ({{count}}). Redémarrer maintenant ?",
  restart: "redémarrer",
  later: "plus tard",
  saveFailed: "Le paramètre Graphismes n'a pas pu être enregistré. Rien n'a changé."
};
const codexLayer$4 = {
  tag: "non démarré",
  title: "{{agent}} n'a pas démarré. Ce dossier a ses propres paramètres Codex.",
  body: "Si {{agent}} démarre ici, Codex charge aussi ces fichiers du dépôt, sans vérification. Ils peuvent démarrer des serveurs MCP, exécuter des hooks et définir des règles de commandes :",
  kind: {
    config: "des paramètres, qui peuvent démarrer des serveurs MCP",
    hooks: "des hooks, c'est-à-dire des commandes exécutées lors des événements de l'agent",
    rules: "des règles de commandes, qui décident de ce qu'il peut exécuter",
    agents: "des fichiers d'agent, qui peuvent démarrer des serveurs MCP et définir les instructions d'un agent",
    hookFiles: "des fichiers de hooks, qui peuvent exécuter des commandes"
  },
  more: "et {{count}} autres fichiers",
  more_one: "et 1 autre fichier",
  unreadable: "aucun fichier de paramètres lisible par l'app ici ; par précaution, le dossier est quand même pris en compte",
  allowAll: "autoriser ces dossiers et démarrer",
  trust: "Autorisez-le seulement si vous faites confiance à ce dépôt. Vous pouvez retirer cette autorisation dans Paramètres, Agents et modèles.",
  allow: "autoriser ce dossier et démarrer",
  notNow: "pas maintenant"
};
const history$4 = {
  prompt: "PROMPT",
  reply: "RÉPONSE",
  start: "Début de cette session",
  compacted: "Conversation compactée",
  loadOlder: "Charger les plus anciens",
  jump: "Aller au plus récent",
  footer: "Lecture seule, d'après l'historique propre à {{engine}} pour cette session.",
  cut: "(tronqué)",
  empty: "Rien pour l'instant. L'historique apparaît après la première réponse de l'agent.",
  unsupported: "Ce moteur ne tient aucun historique lisible par l'app. Le terminal est le seul historique.",
  readFailed: "Impossible de lire l'historique. L'app réessaie dans un instant."
};
const where$4 = {
  history: "Historique"
};
const setupPanel$4 = {
  versionNotice: "Version installée : {{installed}}. Cette app est testée avec {{pinned}}. Rien n'a été modifié.",
  title: "PRÉREQUIS",
  checking: "Vérification de ce qui est installé…",
  summary: "{{ready}} sur {{total}} prêts{{missing}}",
  summaryMissing: " · recommandés manquants : {{count}}",
  recheck: "revérifier",
  checkingBtn: "vérification…",
  statusReady: "PRÊT",
  statusMissing: "MANQUANT",
  statusNotSetUp: "NON CONFIGURÉ",
  recommended: "recommandé",
  docs: "doc →",
  askDesc: "{{godName}} peut installer pour vous {{count}} outil recommandé manquant. Cela remplit sa zone d'envoi : rien ne s'exécute tant que vous ne l'avez pas envoyé.",
  askDescPlural: "{{godName}} peut installer pour vous les {{count}} outils recommandés manquants. Cela remplit sa zone d'envoi : rien ne s'exécute tant que vous ne l'avez pas envoyé.",
  allReady: "Tout ce qui est recommandé est installé. Les moteurs ci-dessus sont facultatifs : configurez uniquement ceux que vous utilisez.",
  askMichael: "demander à {{godName}} de tout configurer",
  sections: {
    prerequisites: {
      title: "Prérequis",
      blurb: "La base sur laquelle repose tout le reste."
    },
    memory: {
      title: "Couche mémoire",
      blurb: "Un rappel par le sens sur tout ce que vos agents apprennent."
    },
    engine: {
      title: "Moteurs d'agents",
      blurb: "Les CLI sur lesquels tournent vos agents. Il vous faut seulement ceux que vous utilisez vraiment, pas tous."
    }
  }
};
const aiEngines$4 = {
  providers: "FOURNISSEURS DE MOTEURS IA (BYOK)",
  providersDesc: "Points de terminaison locaux et modèles par défaut pour les moteurs OpenCode, Crush, pi.dev et Qwen. Leurs clés API se trouvent dans Intégrations, sous Clés et secrets. Claude Code et Codex utilisent leur propre connexion.",
  apiKeys: "CLÉS API",
  setCheck: "définie ✓",
  keyStoredPlaceholder: "•••••••• (enregistrée, saisissez pour remplacer)",
  keyPlaceholder: "collez la clé {{label}}",
  saved: "enregistrée",
  failed: "échec",
  cleared: "effacée",
  localEndpoint: "POINT DE TERMINAISON LOCAL · MODÈLE PAR DÉFAUT (PAR MOTEUR)",
  defaultModelPlaceholder: "modèle par défaut (fournisseur/modèle)",
  runningOpenModels: "Vous utilisez des modèles ouverts ? Guides pas à pas :",
  runOnOpenModels: "faire tourner Munder Difflin sur des modèles ouverts",
  setUpMacMini: "l'installer sur un Mac Mini",
  autoModeCaveat: "⚠ En mode auto, ces moteurs s'exécutent avec un accès complet au système de fichiers + au shell (sans sandbox), comme le mode bypass de Claude. Désactivez le mode auto (Général) pour qu'ils demandent d'abord. La vérification de bout en bout en conditions réelles, avec de vrais appels de modèle, attend vos clés / un LLM local."
};
const devicePicker$4 = {
  microphone: "Micro",
  speaker: "Haut-parleur",
  systemDefault: "Par défaut du système",
  namesHint: "Les noms des appareils apparaissent après votre première session vocale, une fois l'accès au micro autorisé. Le choix du micro s'applique à la prochaine connexion de {{godName}} ; le haut-parleur change en direct."
};
const realtimeToggle$4 = {
  talk: "Parler",
  connecting: "…",
  listening: "écoute",
  speaking: "parle",
  working: "travaille",
  helpOff: "Parler à {{godName}} : démarrer la session vocale",
  helpConnecting: "Connexion à {{godName}}…",
  helpListening: "Écoute : {{godName}} vous entend (cliquez pour arrêter)",
  helpSpeaking: "{{godName}} parle (cliquez pour arrêter)",
  helpWorking: "{{godName}} exécute un outil, micro coupé (cliquez pour arrêter)",
  noKeyTitle: "« Parler » nécessite votre clé API OpenAI (utilisée pour l'API vocale Realtime). Ajoutez-la dans Paramètres → Voix.",
  whyDisabled: "Pourquoi « Parler » est-il désactivé ?",
  popoverBody: "« Parler » nécessite une clé API OpenAI. Elle reste sur cet ordinateur, et OpenAI la facture à la minute de voix.",
  setItUpNow: "configurer maintenant",
  createKeyAt: "Créez une clé sur"
};
const updatesSection$4 = {
  title: "Mises à jour",
  onVersion: "Vous utilisez la v{{v}}",
  checkingDetail: "Recherche d'une version plus récente…",
  availableHeadline: "La v{{version}} est disponible",
  availableDetail: "Vous utilisez la v{{v}}. Téléchargez-la maintenant : on vous demandera de redémarrer dès qu'elle sera prête.",
  downloadBtn: "Télécharger la v{{version}}",
  downloadingHeadline: "Téléchargement de la v{{version}}",
  downloadingDetail: "{{percent}} % effectués. Vous pouvez continuer à travailler ; c'est vous qui lancerez le redémarrage.",
  downloadedHeadline: "La v{{version}} est prête à être installée",
  downloadedDetail: "Redémarrez Munder Difflin pour terminer la mise à jour depuis la v{{v}}.",
  restartBtn: "Redémarrer pour mettre à jour",
  manualDetail: "Cette installation ne peut pas se mettre à jour seule : téléchargez la nouvelle version depuis la page de publication.",
  manualDetailReason: "Cette installation ne peut pas se mettre à jour seule ({{reason}}) : téléchargez la nouvelle version depuis la page de publication.",
  openReleaseBtn: "Ouvrir la page de publication",
  errorHeadline: "Échec de la recherche de mises à jour",
  errorDetail: "{{message}} (vous utilisez la v{{v}}).",
  retryBtn: "Réessayer",
  latestHeadline: "La v{{v}} est la dernière version",
  latestDetail: "Vous êtes déjà à jour : rien à installer.",
  checkAgainBtn: "Vérifier à nouveau",
  idleDetail: "Les mises à jour sont vérifiées automatiquement toutes les 6 heures. Vérifiez maintenant si vous voulez en être sûr.",
  checkBtn: "Rechercher des mises à jour",
  downloadManually: "télécharger manuellement",
  downloadManuallyTitle: "Télécharger le programme d'installation de la v{{version}} et remplacer l'app vous-même",
  manualDownloadingTitle: "<b>La v{{version}} se télécharge dans votre navigateur.</b>",
  manualDownloadingBody: "Une fois le téléchargement terminé, quittez cette app, installez la nouvelle version par-dessus l'actuelle, ouvrez-la et choisissez le même projet. Sous {{os}} :"
};
const triggersTab$4 = {
  intro: "Tout ce qui peut lancer du travail sans que vous ayez à taper.",
  schedules: "PLANIFICATIONS",
  schedulesBlurb: "Exécuter un prompt à intervalles réguliers.",
  context: "CONTEXTE",
  contextBlurb: "Compacter ou vider un agent à mesure que son contexte se remplit.",
  webhooks: "WEBHOOKS",
  webhooksBlurb: "Permettre à un système externe de soumettre du travail.",
  network: "Réseau",
  networkBlurb: "Ce que les membres de votre organisation peuvent atteindre sur cet ordinateur."
};
const contextSection$4 = {
  cloud: {
    notYet: "Enregistré, pas encore actif. Les agents de votre {{office}} ne sont pas encore compactés ni vidés automatiquement. Vos règles sont conservées. Dans votre {{mainOffice}}, elles s'appliquent comme d'habitude.",
    summary: "{{rules}}, enregistré",
    unread: "Impossible de lire les règles. Votre {{office}} était injoignable, il n'y a donc rien à modifier ici. Rien n'a été modifié.",
    tryAgain: "Réessayer"
  },
  loading: "Un instant…",
  intro: "Compacter s'exécute quand le tour d'un agent se termine avec un contexte égal ou supérieur au seuil. Un moteur qui ne fournit aucun décompte de tokens est compacté selon le minuteur à la place. Vider s'exécute selon son minuteur, dès que le contexte est au moins aussi rempli que son seuil. Un seuil de 0 % signifie : le minuteur seul.",
  compact: "Compacter",
  compactBlurb: "Résume le contexte pour que le fil continue.",
  clear: "Vider",
  clearBlurb: "Supprime le contexte. Rien n'est résumé.",
  clearCaution: "Vider jette le contexte : ce n'est pas une version allégée du compactage. Un agent en pleine tâche oublie ce qu'il faisait. Laissez cette option désactivée, sauf si vous conservez le contexte autrement.",
  extraFocus: "FOCUS SUPPLÉMENTAIRE",
  extraFocusHint: "Ajouté à la commande de compactage du fournisseur. Si le champ est vide, la commande est envoyée seule.",
  extraFocusPlaceholder: "Ce que le résumé doit conserver…",
  command: "COMMANDE",
  commandHint: "Envoyée telle quelle. Si le champ est vide, seule la commande de vidage est envoyée.",
  bothOff: "les deux désactivés",
  off: "Désactivé.",
  hintEvery: "Toutes les {{interval}}, dès que le contexte dépasse {{pct}} %.",
  noSoonerThan: "AU PLUS UNE FOIS TOUTES LES",
  contextBar: "SEUIL DE CONTEXTE",
  contextBarHint: "Le niveau de remplissage de la fenêtre requis avant que cela puisse s'exécuter. 0 % = le temps seul.",
  bigWindows: "SEUIL SUR LES GRANDES FENÊTRES",
  bigWindowsHint: "Utilisé pour les fenêtres d'environ 1M de tokens, où une part plus petite représente déjà une énorme quantité de texte.",
  hintCompact: "Quand un tour se termine à {{pct}} % ({{tokens}} tokens), ou à {{large}} % ({{largeTokens}} tokens) sur une fenêtre de 1M.",
  fallbackEvery: "MINUTEUR DE SECOURS, POUR LES MOTEURS SANS DÉCOMPTE DE TOKENS",
  fallbackEveryHint: "Un agent qui fournit un décompte de tokens n'attend pas ce minuteur. Il est compacté quand son tour se termine au seuil.",
  tokensSmall: "{{tokens}} tokens sur une fenêtre de 200k.",
  tokensLarge: "{{tokens}} tokens sur une fenêtre de 1M.",
  compactBarHint: "Le compactage s'exécute quand un tour se termine à cette taille.",
  zeroBarHint: "0 % = le minuteur seul.",
  switchClear: "Vider quand l'agent change de travail",
  switchClearBlurb: "Quand un agent est réveillé pour un autre travail que celui en cours, et que sa session est assez ancienne, il rédige sa passation, son contexte est vidé, puis il reçoit le nouveau travail.",
  switchClearHint: "Quand l'agent change de travail, après {{interval}} dans une même session.",
  switchClearAfter: "SEULEMENT APRÈS UNE SESSION DE",
  switchClearHeld: "Le vidage attend tant que l'agent a un sous-agent en cours. Un moteur sans commande de vidage n'est pas concerné.",
  switchClearCodexSize: "Les agents Codex sont aussi vidés quand leur fichier de conversation dépasse 100 Mo, même si cette option est désactivée."
};
const schedulesSection$4 = {
  justNow: "à l'instant",
  ago: "il y a {{unit}}",
  "in": "dans {{unit}}",
  summaryNone: "aucune",
  summary: "{{on}} sur {{total}} activées",
  nothingScheduled: "Rien n'est encore planifié.",
  addSchedule: "ajouter une planification",
  newSchedule: "NOUVELLE PLANIFICATION",
  label: "LIBELLÉ",
  labelPlaceholder: "À quoi sert cette exécution",
  goesTo: "DESTINATAIRE",
  everyone: "tout le monde",
  prompt: "PROMPT",
  promptPlaceholder: "Envoyé mot pour mot à chaque exécution.",
  fired: "déclenchée {{time}}",
  notFired: "pas encore déclenchée",
  next: "prochaine {{time}}",
  beat: "♥ battement",
  noPrompt: "Aucun prompt défini.",
  saved: "enregistré",
  when: "QUAND",
  beatCeiling: "Le battement s'adapte au calme de l'étage : ceci est donc le plafond, pas l'intervalle exact."
};
const webhooksSection$4 = {
  summaryNone: "aucun",
  summary: "{{count}} · {{state}}",
  live: "en ligne",
  offline: "hors ligne",
  intro: "Toute personne disposant d'une URL et de son secret peut soumettre du travail. Chaque point de terminaison a son propre secret : révoquer un appelant n'affecte pas les autres.",
  noEndpoints: "Aucun point de terminaison pour l'instant.",
  minting: "création…",
  addWebhook: "ajouter un webhook",
  newEndpointHint: "Un nouveau point de terminaison est d'abord désactivé. Copiez son URL et son secret, puis activez-le.",
  unnamed: "sans nom",
  reachable: "joignable",
  noUrlYet: "pas encore d'URL",
  serverOffline: "serveur hors ligne",
  name: "NOM",
  namePlaceholder: "Qui l'appelle",
  postTo: "POST VERS",
  noAddressYet: "Ce point de terminaison n'a pas encore d'adresse publique. Elle apparaît dès que le tunnel le prend en charge.",
  serverNotListening: "Le serveur de webhooks n'écoute pas, il n'y a donc pas encore d'adresse à communiquer.",
  secret: "SECRET",
  secretHint: "Les appelants le renvoient dans l'en-tête x-md-webhook-secret.",
  trust: "CONFIANCE",
  bodySchema: "SCHÉMA DU CORPS",
  editSchema: "modifier le schéma",
  schemaDesc: "la forme que doit avoir un corps entrant",
  notValidJson: "JSON non valide : {{error}}. Rien n'a été enregistré.",
  saved: "enregistré",
  saveSchema: "enregistrer le schéma",
  sure: "Vous confirmez ?",
  deleteIt: "supprimer",
  keep: "conserver"
};
const triggersUi$4 = {
  custom: "personnalisé",
  customEllipsis: "personnalisé…",
  min: "min",
  every: "toutes les…",
  onDays: "certains jours…",
  at: "à",
  weekdays: "en semaine",
  everyDay: "tous les jours",
  pickDayHint: "Choisissez au moins un jour, sinon cela ne s'exécutera jamais."
};
const triggerHistory$4 = {
  justNow: "à l'instant",
  ago: "il y a {{unit}}",
  "in": "dans {{unit}}",
  kindDirective: "directive",
  kindCommunication: "communication",
  decisionPending: "a besoin de vous",
  decisionApproved: "approuvé",
  decisionRejected: "rejeté",
  decisionAuto: "autorisé automatiquement",
  emptyMessage: "(message vide)",
  showLess: "afficher moins",
  showAll: "afficher les {{count}} caractères",
  tailRejected: "Vous avez refusé ceci. Rien n'a été envoyé à la hive.",
  tailNoReply: "Pas encore de réponse. {{godName}} s'en occupe.",
  waitingForYou: "VOUS ATTEND",
  unnamedSource: "source sans nom",
  from: "de",
  to: "à",
  unknown: "inconnu",
  theySent: "ILS ONT ENVOYÉ",
  weReplied: "NOUS AVONS RÉPONDU",
  weSent: "NOUS AVONS ENVOYÉ",
  pendingDirectiveDesc: "Si vous approuvez, ceci est transmis à {{godName}}, qui mettra la hive au travail dessus. Si vous rejetez, c'est abandonné : rien ne s'exécute.",
  pendingDesc: "Si vous approuvez, {{godName}} le lit. Si vous rejetez, c'est abandonné : rien ne s'exécute.",
  approveTitle: "Transmettre ce message à {{godName}}",
  oneSec: "un instant…",
  approve: "approuver",
  rejectTitle: "Abandonner ce message. Rien n'est envoyé",
  reject: "rejeter",
  task: "TÂCHE {{id}}",
  sectionWebhooks: "Webhooks",
  sectionWebhooksBlurb: "Tout ce qui a été envoyé à vos points de terminaison de webhook, avec ce que {{godName}} a répondu.",
  heldOne: "Un message est retenu, en attente de votre oui ou non.",
  heldMany: "{{count}} messages sont retenus, en attente de votre oui ou non.",
  decideFailed: "Cela n'a pas abouti. Réessayez.",
  clearFailed: "Impossible d'effacer. Réessayez.",
  emptyWebhookTitle: "Aucun message de webhook pour l'instant.",
  emptyWebhookBody: "Quand quelque chose est envoyé à l'un de vos points de terminaison, il arrive ici avec la réponse de {{godName}} en dessous. Rien n'est arrivé jusqu'ici. Ajoutez un point de terminaison dans Webhooks pour obtenir une URL à communiquer.",
  clearConfirm: "Supprimer les {{count}} messages ? L'historique sera définitivement perdu.",
  deleteThem: "les supprimer",
  keepThem: "les conserver",
  clearHistoryTitle: "Supprimer l'historique de cette section",
  clearHistory: "effacer l'historique"
};
const fileTree$4 = {
  loading: "chargement…",
  copyPathTitle: "Copier le chemin dans le presse-papiers",
  namePlaceholder: "nom",
  newFile: "Nouveau fichier",
  newFolder: "Nouveau dossier",
  rename: "Renommer",
  copyPath: "Copier le chemin",
  moveToBin: "Mettre à la corbeille"
};
const fileEditor$4 = {
  file: "FICHIER",
  edit: "modifier",
  preview: "aperçu",
  editTitle: "Modifier la source",
  previewTitle: "Aperçu du rendu (du fichier enregistré)",
  openInIde: "ouvrir dans l'IDE",
  openInIdeTitle: "Ouvrir ce fichier dans l'IDE complet",
  closeTitle: "Fermer (Esc)"
};
const gitTab$4 = {
  notARepo: "Pas un dépôt git.",
  notARepoHint: "Lancez git init dans le terminal de l'agent.",
  detachedHead: "HEAD DÉTACHÉE",
  refresh: "actualiser",
  sectionStatus: "état",
  sectionBranches: "branches",
  sectionLog: "journal",
  staged: "indexé",
  changes: "modifications",
  untracked: "non suivi",
  clean: "copie de travail propre",
  noCommits: "pas encore de commit",
  modified: "modifié",
  added: "ajouté",
  deleted: "supprimé",
  renamed: "renommé",
  unmerged: "non fusionné",
  copyPath: "Copier le chemin"
};
const fullscreenTerminal$4 = {
  showAgentList: "Afficher la liste des agents",
  hideAgentList: "Masquer la liste des agents (terminal en pleine largeur)",
  lightTheme: "Passer au thème clair",
  darkTheme: "Passer au thème sombre",
  toggleTheme: "Basculer le mode sombre",
  exitFullscreen: "Quitter le mode focus (Esc)",
  addAgent: "Ajouter un agent",
  respawnTitle: "Relancer depuis la dernière session : {{names}}. Mêmes identifiants ; mémoire et boîtes de réception se reconnectent automatiquement",
  contextTitle: "Contexte : {{used}} / {{limit}} tokens ({{pct}} %)",
  modelTitle: "Modèle : {{model}}",
  cliDefault: "Par défaut (CLI)",
  closeAgent: "Fermer {{name}} : arrête le processus et archive l'agent",
  ideTip: "Ouvrir l'IDE : parcourir et modifier les fichiers de l'espace de travail de {{name}}, et voir ses modifications non commitées sous forme de diff.",
  openIdeAria: "Ouvrir l'IDE",
  openTerminalTip: "Ouvre l'app de terminal de votre système dans {{cwd}} : un shell normal dans le dossier de cet agent, distinct du terminal propre à l'agent.",
  openTerminalAria: "Ouvrir un terminal système dans le dossier de cet agent"
};
const memoryPanel$4 = {
  pill: "🧠 mémoire",
  pillActive: "🧠 mémoire",
  openTitle: "Rechercher dans la mémoire partagée que vos agents constituent",
  title: "MÉMOIRE DE LA HIVE",
  intro: "Ce dont vos agents se souviennent d'une session à l'autre, partagé entre eux. Recherchez par le sens, pas seulement par mots exacts.",
  notSetUp: "Non configurée",
  onReady: "Activée · prête",
  onGettingReady: "Activée · préparation…",
  turnOff: "Désactiver",
  turnOn: "Activer",
  notInstalled: "La recherche par le sens n'est pas encore installée.",
  setUpInPrereqs: "la configurer dans Prérequis →",
  plainNotesStill: "Sans elle, les agents prennent quand même des notes simples.",
  searchLanguage: "Langue de recherche",
  modelFast: "Rapide",
  modelFastDetail: "anglais uniquement · ~90 Mo",
  modelMultilingual: "Multilingue",
  modelMultilingualDetail: "toutes les langues · ~300 Mo",
  searchPlaceholder: "Rechercher par le sens…",
  nothingMatched: "Aucun résultat pour l'instant.",
  searchFailed: "Recherche impossible"
};
const threads$4 = {
  noSubject: "(sans objet)",
  empty: "Aucune conversation pour l'instant. Les messages reçus par cet agent apparaîtront ici sous forme de fils.",
  less: "moins",
  more: "plus",
  replyPlaceholder: "Répondre à {{name}}…",
  send: "Envoyer"
};
const skillsTab$4 = {
  installed: "Installées",
  browse: "Parcourir",
  searchInstalled: "Rechercher dans les compétences installées…",
  searchCatalog: "Rechercher dans le catalogue de compétences…",
  categoryTitle: "Catégories telles que publiées par le catalogue",
  allCategories: "toutes les catégories",
  allPublishers: "tous les éditeurs",
  loading: "chargement…",
  refresh: "actualiser",
  scanning: "Analyse…",
  noSkillsInstalled: "Aucune compétence installée pour l'instant. Ouvrez « Parcourir » pour voir ce qui est disponible.",
  nothingMatches: "Aucun résultat pour cette recherche.",
  openFolder: "ouvrir le dossier",
  shipsWithApp: "fournie avec l'app",
  deleteConfirm: "supprimer {{name}} ?",
  removing: "suppression…",
  uninstall: "désinstaller",
  loadingCatalog: "Chargement du catalogue…",
  cachedCopy: "Copie en cache affichée ({{error}}).",
  matching: "Résultats : {{count}}",
  matchingFirst: "Résultats : {{count}} · affichage des {{shown}} premiers",
  curatedBy: "sélection de abubakarsiddik31/claude-skills-collection",
  installing: "installation…",
  install: "installer",
  learnMore: "en savoir plus",
  installFailed: "échec de l'installation",
  removeFailed: "suppression impossible",
  uninstallFailed: "échec de la désinstallation",
  catalogUnreachable: "catalogue injoignable"
};
const workersTab$4 = {
  stopping: "arrêt en cours",
  working: "au travail",
  liveWorkers: "Intérimaires actifs",
  liveIntro: "Les intérimaires que {{godName}} lance, un par tâche. Ils vont jusqu'au bout, répondent dans le fil, puis sont supprimés.",
  noneRunning: "Aucun intérimaire en cours pour le moment.",
  repliesToSlack: "répond dans un fil Slack",
  stoppingEllipsis: "arrêt en cours…",
  stop: "arrêter",
  workerIdTitle: "id de l'intérimaire / du PTY",
  baseBranchTitle: "branche de base à partir de laquelle le worktree a été créé",
  base: "base : {{branch}}",
  upSinceTitle: "temps écoulé depuis le lancement",
  up: "actif depuis {{age}}",
  idleTitle: "temps écoulé depuis la dernière sortie du terminal",
  ptyGone: "PTY disparu",
  idle: "inactif depuis {{age}}",
  tokensTitle: "tokens cumulés (entrée+sortie+cache)",
  tokens: "tokens {{value}}",
  uncapped: "sans plafond",
  preserved: "Worktrees conservés ({{count}})",
  preservedIntro: "Intérimaires terminés dont le worktree contenait du travail non intégré. Conservés, jamais supprimés automatiquement, et récupérés dès que le travail arrive dans leur branche de base.",
  keptAgo: "conservé depuis {{age}}"
};
const memoryGraph$4 = {
  topics: "sujets",
  refresh: "actualiser",
  readingMemory: "lecture de la mémoire…",
  topicsShown: "{{shown}} sujets affichés sur {{total}}",
  loadingMemory: "chargement de la mémoire…",
  messageLinks: "{{count}} liens de messages",
  knowsAbout: "{{a}} connaît « {{b}} »",
  messagesLast: "{{count}} messages · dernier : {{act}}",
  noMemory: "Rien en mémoire pour l'instant.",
  legendRequest: "demande",
  legendQuery: "question",
  legendPropose: "proposition",
  legendAgreeDone: "accord/fait",
  legendRefuse: "refus",
  legendInformTopic: "info/sujet"
};
const integrations$4 = {
  where: {
    officeKey: {
      here: "Cet ordinateur ne garde aucune clé xAI. Grok ici utilise sa propre connexion.",
      cloudLine: "Grok dans votre Cloud Office utilise cette clé quand aucune connexion xAI n'est active, facturée au token. Les agents Claude Code et Codex de votre Cloud Office peuvent aussi la lire. Les agents démarrés après l'enregistrement la reçoivent.",
      kept: "Une clé est gardée dans votre Cloud Office. Elle n'est plus affichée.",
      removing: "Retirée de votre Cloud Office à l'enregistrement.",
      placeholder: "Collez la clé",
      replace: "Collez une nouvelle clé pour la remplacer",
      label: "Clé xAI pour votre Cloud Office"
    },
    title: "Où ça tourne",
    here: "Cet ordinateur",
    cloud: "Cloud Office",
    chip: {
      here: "Cet ordinateur",
      cloud: "Cloud Office",
      both: "Les deux",
      off: "Désactivé"
    },
    hereOn: "Activé. Les agents de cet ordinateur peuvent l'utiliser.",
    hereOff: "Désactivé sur cet ordinateur.",
    cloudOn: "Activé. Les agents de votre Cloud Office peuvent l'utiliser, même quand cet ordinateur est en veille.",
    cloudOff: "Désactivé dans votre Cloud Office.",
    noOffice: "Vous n'avez pas encore de Cloud Office. Il fait tourner vos agents pendant que cet ordinateur est en veille.",
    rent: "Louer un Cloud Office",
    notSetUp: "Cloud Office non configuré. Votre forfait en inclut un.",
    setUp: "Configurer",
    away: "Pas connecté à cet ordinateur pour l'instant. Ouvrez votre Cloud Office depuis la barre latérale pour tout voir ici.",
    asleep: "En veille pour l'instant. Réveillez votre Cloud Office pour tout voir ici.",
    notYet: "Pas encore disponible",
    connHere: "Activé. Sa clé reste sur cet ordinateur.",
    connNotYet: "Une connexion collée ici ne peut pas encore atteindre un Cloud Office.",
    ghHere: "Les agents de cet ordinateur utilisent votre jeton.",
    keyHere: "Les moteurs de cet ordinateur qui ont besoin de cette clé l'utilisent.",
    keyCloud: "Activé, les moteurs de votre Cloud Office qui acceptent cette clé l'utilisent, facturée au token, au lieu de leur propre connexion. Les agents Claude Code et Codex de votre Cloud Office peuvent aussi la lire. Les agents démarrés après l'enregistrement la reçoivent.",
    keyNotYet: "Les clés des fournisseurs d'IA ne peuvent pas encore atteindre un Cloud Office.",
    secretHere: "Enregistré sur cet ordinateur. Ses agents peuvent le lire.",
    slack: {
      answersIn: "Répond dans",
      cloudLine: "Fonctionne pendant que cet ordinateur est en veille.",
      hereLine: "Seulement quand cet ordinateur est allumé.",
      now: "Répond ici en ce moment.",
      pickedForYou: "Choisi pour vous.",
      notSetUp: "Slack répondra dans {{place}} une fois configuré.",
      moves: "Slack passe dans {{place}} à l'enregistrement.",
      placeHere: "cet ordinateur",
      placeCloud: "votre {{office}}",
      postTitle: "Les agents peuvent publier dans Slack",
      postLine: "Les agents peuvent lancer un message dans Slack, pas seulement répondre.",
      postOn: "Les agents peuvent lancer des messages d'ici.",
      postOff: "Les agents répondent seulement d'ici.",
      postSetUp: "Configurez d'abord Slack, puis choisissez d'où publient les agents.",
      postNotHere: "Aujourd'hui, seul l'endroit où Slack répond peut publier.",
      postNotSaved: "Impossible d'enregistrer la publication dans votre Cloud Office."
    }
  },
  nango: {
    item: {
      title: "Se connecter avec Nango",
      line: "Intégrations sécurisées par Nango",
      connected: "{{n}} connectées"
    },
    search: "Rechercher des intégrations",
    connected: "Connectées",
    all: "Toutes les intégrations",
    edit: "Modifier",
    remove: "Retirer",
    open: "Ouvrir sa page",
    card: {
      notCallable: "Les agents ne peuvent pas encore l’appeler"
    },
    editNote: "Se reconnecter à ce compte n’est pas encore possible. Pour utiliser un autre compte, retirez celui-ci et connectez-vous à nouveau.",
    again: "Se reconnecter",
    againLine: "Reconnectez-vous à {{app}} via Nango, avec le même compte ou un autre. Ses agents et l’endroit où il tourne restent tels quels.",
    waiting: "Terminez dans votre navigateur. Le compte s’affiche ici tout seul une fois connecté.",
    againWaiting: "Terminez dans votre navigateur. Ceci se met à jour tout seul une fois reconnecté.",
    againExpired: "La page de connexion a expiré. Appuyez sur Se reconnecter pour en obtenir une nouvelle.",
    againFailed: "Impossible de lancer la reconnexion. Réessayez, ou retirez-la et connectez-vous à nouveau.",
    againHere: "Ouvrez la fenêtre de ce Mac pour vous reconnecter.",
    againToast: "{{provider}} est reconnecté.",
    done: "Terminé",
    connectedLine: "{{app}} est connecté.",
    againDone: "{{app}} est reconnecté."
  },
  hub: {
    head: {
      title: "Intégrations",
      summary: "{{set}} configurées · à vérifier : {{look}}"
    },
    mach: {
      here: "Cet ordinateur",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "Applications et services",
      providers: "Fournisseurs d'IA",
      keys: "Clés et secrets"
    },
    kind: {
      "in": "Événements entrants",
      inBody: "Quelque chose se passe à l'extérieur, et votre bureau se réveille pour s'en occuper.",
      use: "Utilisable par les agents",
      useBody: "Vos agents agissent dans d'autres services, avec une connexion ou un token d'API.",
      count: "Actifs : {{n}}",
      all: "Tout afficher"
    },
    name: {
      account: "Compte {{app}}",
      slackApp: "App Slack",
      githubGit: "GitHub pour git et gh"
    },
    preset: {
      token: {
        use: "Token d'API, utilisable par les agents",
        both: "Token d'API, apporte du travail, utilisable par les agents"
      }
    },
    list: {
      search: "Rechercher des applications et services",
      connected: "Connectés",
      elsewhere: "Dans un autre bureau",
      webhooks: "Webhooks",
      others: "Toutes les applications et services",
      custom: "API personnalisées",
      nango: "Connexion via Nango",
      preset: "Préréglages",
      addHook: "Ajouter un webhook",
      none: "Aucun résultat."
    },
    line: {
      "in": "Apporte du travail",
      use: "Utilisable par les agents",
      both: "Apporte du travail, utilisable par les agents",
      answered: "réponses par {{name}}",
      repos: "{{n}} dépôts",
      allRepos: "tous les dépôts",
      keyFailed: "échec de la clé"
    },
    chip: {
      on: "Activé",
      off: "Désactivé",
      live: "En ligne",
      look: "À vérifier",
      connected: "Connecté",
      soon: "Bientôt",
      waiting: "En attente de GitHub",
      token: "Connecté avec un token"
    },
    sec: {
      "in": "Événements entrants",
      use: "Ce que les agents peuvent faire",
      activity: "Activité"
    },
    "in": {
      off: "Désactivé. La connexion ne les active pas.",
      "switch": "Réveiller mon bureau quand cela se produit",
      pr: "Pull requests",
      issues: "Issues",
      checks: "Vérifications en échec",
      push: "Pushs",
      who: "Qui répond",
      address: "Adresse à coller dans {{app}}",
      secret: "Secret",
      copy: "Copier",
      noEvents: "{{app}} n'envoie pas d'événements de lui-même. Pour réveiller votre bureau depuis {{app}}, ajoutez un webhook."
    },
    use: {
      gh: {
        line: "Une seule connexion. git, gh et l'API GitHub l'utilisent tous, sur cet ordinateur et dans votre Cloud Office.",
        connect: "Connecter GitHub",
        waiting: "Terminez dans votre navigateur. Cette page se met à jour toute seule.",
        account: "Connecté à GitHub en tant que {{who}}",
        can: "Ils peuvent cloner et pousser avec git, utiliser gh, et lire et modifier les issues et les pull requests de ces dépôts.",
        adv: "GitHub Enterprise ou un autre hôte : utilisez un token",
        host: "Hôte",
        old: "Vous avez deux anciens tokens GitHub : API GitHub et dépôts Git. Ils continuent de fonctionner. Connectez-vous une fois pour remplacer les deux.",
        tokenOnly: "Collez un token. git, gh et l'API GitHub l'utilisent tous.",
        tokened: "Connecté avec un token. git, gh et l'API GitHub l'utilisent tous. Le token détermine les dépôts auxquels ils ont accès.",
        cloudLine: "Cela envoie une copie du token de cet ordinateur à votre Cloud Office. git, gh et l'API GitHub l'y utilisent.",
        cloudNoToken: "Connectez d'abord GitHub sur cet ordinateur, ou configurez-le dans une fenêtre de votre Cloud Office.",
        restart: "Un agent en cours d'exécution reçoit un nouveau token à son redémarrage."
      },
      repos: "Dépôts",
      reposAll: "Tous les dépôts",
      reposSel: "Dépôts sélectionnés",
      reposMore: "Absent de la liste ? Ajoutez-le sur GitHub",
      agents: "Quels agents",
      agentsAll: "Tous les agents",
      agentsSel: "Agents sélectionnés",
      token: "Token d'API",
      tokenSave: "Les agents ne voient jamais le token.",
      customHelp: "Faites pointer l'URL de base vers n'importe quelle API REST, puis choisissez comment elle attend la clé : un bearer token, un en-tête que vous nommez, un en-tête avec un mot de préfixe, un paramètre de requête, HTTP basic, ou aucun.",
      moreFields: "Plus de paramètres",
      test: "Tester la connexion",
      disconnect: "Déconnecter",
      connect: "Connecter",
      cloudSw: "Utiliser dans le Cloud Office",
      noAct: "Un webhook ne fait qu'apporter des événements. Rien ici ne permet aux agents d'agir.",
      soon: "La connexion à {{app}} arrive bientôt. Il n'y a encore rien à configurer.",
      keyFailed: "Cette clé a échoué à son test. Les agents ne peuvent pas utiliser {{app}} tant qu'elle ne le réussit pas.",
      signedIn: "Les agents utilisent votre connexion à {{app}}. Ils ne voient jamais le mot de passe ni le token."
    },
    sl: {
      what: "Les gens écrivent à votre bureau dans Slack, et l'agent de votre choix répond dans le fil.",
      line: "Ligne Slack",
      useLine: "Les agents répondent uniquement par cette ligne. Slack n'est pas proposé aux agents comme service pour lire ou publier ailleurs.",
      post: "Publier dans Slack de sa propre initiative",
      postLine: "Publier des mises à jour qui n'ont pas commencé dans Slack.",
      setup: "Configuration : tokens et canal",
      bot: "Token du bot",
      app: "Token de l'app",
      channel: "ID du canal",
      manifest: "Copier le manifeste"
    },
    cl: {
      hook: "Un Cloud Office ne peut pas encore recevoir d'appels webhook."
    },
    foot: {
      idle: "Rien n'est enregistré automatiquement. Cliquez sur Enregistrer pour appliquer les modifications.",
      discard: "Abandonner",
      save: "Enregistrer"
    },
    cancel: "Annuler",
    prov: {
      line: "Les clés sur lesquelles tournent les moteurs de vos agents."
    },
    keys: {
      line: "Vos propres secrets, que les agents utilisent par leur nom."
    },
    key: {
      saved: "Enregistrée",
      unset: "Non définie"
    }
  },
  slack: {
    answersIn: {
      title: "Répond dans",
      desc: "Une app Slack répond dans un seul bureau. La déplacer désactive d'abord Slack là où il répond actuellement.",
      auto: "Automatique ({{office}} actuellement)",
      here: "{{office}} (cet ordinateur)",
      moving: "Déplacement",
      moved: {
        word: "Slack répond désormais dans votre {{office}}.",
        offHere: "Il est désactivé sur cet ordinateur.",
        offThere: "Il est désactivé dans votre {{office}}."
      },
      still: "Rien n'a changé. Slack répond toujours dans votre {{where}}.",
      unreachable: "Impossible de joindre votre {{office}}.",
      refused: "Votre {{office}} a refusé.",
      badTarget: "Ce bureau n'est pas connu ici.",
      failed: "Impossible de déplacer Slack.",
      force: {
        word: "Votre {{office}} est injoignable, son Slack est donc peut-être encore actif.",
        text: "Si vous l'activez quand même ici, les deux risquent de répondre jusqu'à ce que votre {{office}} soit joignable, et les messages se répartiront entre eux.",
        button: "L'activer ici quand même"
      },
      forced: {
        word: "Slack répond désormais sur cet ordinateur.",
        text: "Le Cloud Office était injoignable, son Slack est donc peut-être encore actif. Tant qu'il n'est pas joint, les deux risquent de répondre et les messages se répartissent entre eux."
      },
      missing: {
        word: "Slack n'est pas encore configuré.",
        text: "Connectez d'abord Slack sur cet ordinateur, puis choisissez où il répond."
      },
      tryAgain: "Réessayer",
      rowLine: "Choisissez le bureau dans lequel Slack répond.",
      whose: "L'app Slack appartient à cet ordinateur et se configure dans sa propre fenêtre. Le déplacement l'emmène vers le bureau."
    }
  },
  errLabel: "Donnez-lui un libellé.",
  errId: "Impossible de déduire un id valide à partir du libellé.",
  errBaseUrl: "L'URL de base est obligatoire.",
  errBaseUrlFormat: "L'URL de base doit être en https:// (ou http://127.0.0.1 / localhost pour une cible locale).",
  errHeader: "Le nom de l'en-tête doit compter de 1 à 64 caractères parmi A à Z, 0 à 9 ou « - ».",
  couldNotSave: "Impossible d'enregistrer.",
  added: "Intégration ajoutée.",
  updated: "Intégration mise à jour.",
  removed: "« {{label}} » supprimée.",
  couldNotRemove: "Impossible de supprimer.",
  testFailed: "Le test n'a pas pu s'exécuter.",
  connected: "✓ Connecté",
  connectedWith: "✓ Connecté ({{status}})",
  failed: "✕",
  backToList: "← Intégrations",
  pickTemplate: "Choisir un modèle",
  galleryDesc: "Choisissez ce que vous connectez. Le modèle définit les valeurs par défaut. Choisissez Custom REST pour tout ce qui n'est pas listé.",
  anyHttpApi: "N'importe quelle API HTTP",
  "continue": "continuer",
  backToTemplates: "← Modèles",
  needsSecret: "Nécessite : {{label}}",
  publicApi: "API publique, aucun secret requis",
  label: "Libellé",
  labelHint: "Affiché dans votre liste. Id",
  fixed: "fixe",
  baseUrl: "URL de base",
  baseUrlHint: "Définie par le modèle {{label}}.",
  preset: "prédéfini",
  authentication: "Authentification",
  setByTemplate: "défini par le modèle",
  headerName: "Nom de l'en-tête",
  headerHint: "Le secret est envoyé sous la forme {{header}}: <secret>.",
  saved: "enregistrée",
  replaceKey: "Remplacer la clé",
  pasteYour: "Collez votre",
  writeOnly: "Écriture seule",
  secretDesc: "Chiffré dans le processus principal et plus jamais affiché. Pour le modifier, collez une nouvelle clé : l'ancienne ne peut pas être relue.",
  blankKeepsKey: "Laissez vide pour conserver la clé enregistrée.",
  availability: "Disponibilité",
  enabled: "activée",
  disabled: "désactivée",
  availableToAll: "✓ Disponible pour chaque intérimaire",
  notAvailableYet: "Pas encore disponible pour les intérimaires",
  addSecretToEnable: "Ajoutez un secret et activez-la pour la rendre disponible.",
  readyOnceSaved: "Prête une fois enregistrée.",
  disabledNoUse: "Désactivée. Aucun intérimaire ne peut l'utiliser.",
  v1Note: "Chaque intégration activée est accordée à chaque intérimaire. Le réglage par intérimaire arrive bientôt.",
  testConnection: "Tester la connexion",
  testing: "test en cours…",
  testAfterSave: "Enregistrez d'abord l'intégration, puis testez la connexion en direct.",
  testLiveDesc: "Lance une sonde en direct, en lecture seule, sur l'URL de base avec le secret enregistré.",
  saveIntegration: "Enregistrer l'intégration",
  saveChanges: "Enregistrer les modifications",
  title: "Intégrations",
  titleDesc: "Connectez des outils externes pour que vos agents puissent les lire et y agir. Les secrets sont stockés chiffrés dans le processus principal et ne sont plus jamais affichés.",
  addIntegration: "ajouter une intégration",
  empty: "Aucune intégration pour l'instant. Connectez GitHub ou une API REST personnalisée pour que vos agents puissent l'utiliser.",
  addFirst: "ajouter votre première intégration",
  count: "{{count}} intégrations · {{usable}} disponibles pour les intérimaires",
  needsSecretShort: "Secret requis",
  test: "tester",
  edit: "modifier",
  screen: {
    greyed: {
      inbound: {
        cloud: "Un Cloud Office ne peut pas encore recevoir d'appels webhook."
      },
      slack: {
        cloud: "Un Cloud Office ne peut pas encore recevoir de messages de Slack.",
        name: "Messages Slack"
      }
    },
    title: "Intégrations",
    summary: "{{set}} configurées · {{look}} à vérifier",
    orchestrator: "l'orchestrateur",
    listLabel: "Liste des intégrations",
    search: "Rechercher des intégrations et des clés",
    filter: {
      label: "Afficher",
      all: "Tout",
      look: "À vérifier"
    },
    group: {
      connected: "Applications connectées",
      providers: "Fournisseurs",
      chat: "Messageries",
      webhooks: "Webhooks",
      apps: "Applications utilisées par vos agents",
      keys: "Clés et secrets",
      accounts: "Vos comptes"
    },
    run: {
      providers: "Fournisseurs d'IA",
      custom: "Secrets personnalisés"
    },
    notAdded: "Pas encore ajoutée. Les agents ne voient jamais la clé.",
    addApp: "Ajouter une application",
    noneConnected: "Rien n'est connecté pour l'instant. Choisissez une application ci-dessous.",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}} : clé enregistrée",
      unset: "{{name}} : pas encore de clé"
    },
    keysPage: {
      title: "Clés et secrets",
      line: "{{set}} clés de fournisseur sur {{total}} · {{custom}} à vous",
      chip: "{{n}} enregistrées",
      back: "Toutes les clés et secrets",
      noSecrets: "Aucun secret personnel pour l'instant."
    },
    addWebhook: "Ajouter un webhook",
    addSecret: "Ajouter un secret",
    newSecret: "Nouveau secret",
    nothingLooks: "Rien à vérifier.",
    needLookCount: "À vérifier : {{count}}",
    pickOne: "Choisissez une intégration à gauche.",
    on: "Activé",
    off: "Désactivé",
    answeredBy: "Réponses par",
    tab: {
      label: "Sections de {{name}}",
      setup: "Configuration",
      who: "Qui répond",
      activity: "Activité"
    },
    foot: {
      idle: "Rien n'est enregistré automatiquement. Cliquez sur Enregistrer pour appliquer les modifications."
    },
    chip: {
      slack: {
        off: "Désactivé",
        needs: "À configurer",
        events: "Événements requis",
        live: "En ligne",
        down: "Non connecté",
        starting: "Démarrage",
        moved: "Dans le bureau"
      },
      hook: {
        unsaved: "Non enregistré",
        off: "Désactivé",
        creating: "Démarrage",
        ready: "Activé",
        failed: "À vérifier",
        removing: "Supprimé à l'enregistrement"
      },
      conn: {
        off: "Désactivé",
        needsKey: "Clé requise",
        failed: "À vérifier",
        passed: "Activé",
        ready: "Activé",
        removing: "Supprimé à l'enregistrement",
        unsaved: "Non enregistré"
      },
      key: {
        saved: "Enregistrée",
        unset: "Non définie",
        pending: "Non enregistrée"
      }
    },
    line: {
      off: "Désactivé",
      starting: "Démarrage",
      slackMoved: "Répond dans votre {{office}}.",
      slackMovedElsewhere: "Répond dans un autre bureau.",
      answeredBy: "Réponses par {{name}}",
      offAnsweredBy: "Désactivé. Une fois activé, réponses par {{name}}",
      liveIn: "en ligne dans {{team}}",
      addedOnSave: "Ajouté quand vous cliquez sur Enregistrer",
      removedOnSave: "Supprimé quand vous cliquez sur Enregistrer",
      hookFailed: "Son adresse n'a pas pu être créée",
      hookCreating: "Création de son adresse",
      customSecret: "Tous les agents peuvent le lire",
      conn: {
        off: "Désactivé. Les agents ne peuvent pas l'appeler",
        needsKey: "Il lui faut sa clé",
        failed: "La clé a échoué au test",
        passed: "Connecté, test réussi",
        ready: "Connecté"
      }
    },
    slack: {
      needsEvents: "Événements requis : {{events}}",
      checkAgain: "Vérifier à nouveau",
      workspace: "Espace de travail {{team}}"
    },
    who: {
      webhookLead: "Qui prend en charge un appel à ce webhook. Un webhook sans agent attitré va à l'agent par défaut ci-dessous. Si cet agent est arrêté, c'est {{godName}} qui répond.",
      thisWebhook: "Ce webhook",
      defaultShared: "Partagé par tous les webhooks qui ne nomment aucun agent."
    },
    key: {
      value: "Clé",
      replace: "Nouvelle valeur",
      stored: "Enregistrée. Saisissez-en une nouvelle pour la remplacer"
    },
    conn: {
      removeOnSave: "Cette connexion est supprimée quand vous cliquez sur Enregistrer."
    },
    activity: {
      reading: "Lecture",
      empty: "Rien pour l'instant",
      emptyLine: "Ce qui entre et sort par cette intégration s'affiche ici, du plus récent au plus ancien.",
      unsaved: "Cela commence une fois l'intégration enregistrée.",
      fallback: {
        "in": "Quelque chose est entré",
        out: "Quelque chose est sorti",
        error: "Quelque chose a échoué",
        info: "Quelque chose s'est produit"
      }
    },
    addSheet: {
      customApi: "Intégration d'API personnalisée",
      webhook: {
        github: "Issues, pull requests et pushs",
        linear: "Issues et commentaires de Linear",
        telegram: "Messages à votre bot Telegram",
        custom: "Tout service capable d'appeler une adresse web"
      }
    }
  },
  accounts: {
    confirmLine: "Pour connecter vos comptes, confirmez cet ordinateur.",
    tilesHead: "Pas encore connectés",
    viaNango: "Vous vous connecterez via Nango, notre partenaire de connexion.",
    gmailSendOnly: "Cette connexion ne fait qu'envoyer des e-mails. Pour que les agents lisent vos e-mails, connectez Gmail dans le moteur lui-même : le connecteur Gmail de claude.ai pour Claude Code, ou le plugin Gmail de Codex.",
    tile: {
      "google-mail": "Envoyer des e-mails",
      "google-calendar": "Lire et modifier les événements de l'agenda",
      "google-drive": "Lire et modifier uniquement les fichiers créés par vos agents",
      notion: "Lire et modifier les pages que vous partagez",
      github: "Lire et modifier les dépôts et les issues",
      linear: "Lire et modifier les issues",
      jira: "Lire et modifier les issues",
      slack: "Lire et envoyer des messages"
    },
    tileOther: "Lire et modifier ce que vous autorisez à la connexion",
    notCallable: "Vous pouvez le connecter, mais les agents ne peuvent pas encore l’utiliser",
    everyAgent: "tous les agents",
    useOnMac: "Utiliser sur ce Mac",
    useInCloud: "Utiliser dans le Cloud Office",
    agentsMac: "Agents sur ce Mac",
    agentsCloud: "Agents de votre Cloud Office",
    allAgents: "Tous les agents",
    allAgentsOn: "Activé pour tous les agents de ce bureau",
    desc: "{{line}}. Un agent pour lequel vous l'activez y agit en votre nom.",
    macOff: "« Utiliser sur ce Mac » est désactivé, donc aucun agent ici ne peut l'utiliser.",
    cloudOff: "« Utiliser dans le Cloud Office » est désactivé, donc aucun agent là-bas ne peut l'utiliser.",
    noOffice: "Aucun Cloud Office ne l'utilise pour l'instant.",
    asleep: "Réveillez votre Cloud Office pour modifier ces réglages.",
    unreachable: "Impossible de joindre votre Cloud Office, ces réglages ne peuvent donc pas être modifiés pour l'instant.",
    macAgentsHere: "Ce sont les agents de ce Mac. Ouvrez la fenêtre de ce Mac pour les modifier.",
    disconnectHere: "Ouvrez la fenêtre de ce Mac pour déconnecter",
    disconnectSub: "Le supprime de ce Mac et de votre Cloud Office",
    comingSoon: "Bientôt",
    notAvailable: "Pas encore disponible",
    partSaved: "Certains de ces réglages n'ont pas été enregistrés. Les interrupteurs montrent ce qui est enregistré maintenant. Réessayez.",
    keysCloud: "{{inCloud}} sur {{count}} des vôtres dans votre Cloud Office",
    keysMac: "{{count}} des vôtres sur ce Mac",
    more: "Plus",
    key: {
      inCloud: "Une copie se trouve dans votre Cloud Office.",
      onlyHere: "Uniquement sur ce Mac.",
      reserved: "Uniquement sur ce Mac. Votre Cloud Office se réserve ce nom. Pour y utiliser la clé, ajoutez-la sous un autre nom.",
      reservedSent: "Une copie se trouve dans votre Cloud Office, mais il se réserve ce nom, donc les agents ne la reçoivent pas. Désactivez-la pour supprimer cette copie.",
      unreachable: "Non enregistrée. Impossible de joindre votre Cloud Office. La clé est toujours sur ce Mac.",
      refused: "Non enregistrée. Votre Cloud Office n'a pas accepté la copie. Réessayez."
    }
  },
  officeHooks: {
    move: {
      busy: "Enregistrez ou annulez d'abord vos autres changements de webhooks, puis choisissez où arrive celui-ci.",
      toCloud: "Passe dans votre Cloud Office avec un nouveau secret quand vous appuyez sur Enregistrer. Collez ensuite sa nouvelle adresse et son secret dans l'autre application.",
      toHere: "Passe sur cet ordinateur avec un nouveau secret quand vous appuyez sur Enregistrer. Collez ensuite sa nouvelle adresse et son secret dans l'autre application.",
      keptHere: "Votre Cloud Office n'a pas pris {{name}}, il reste donc sur cet ordinateur.",
      keptCloud: "{{name}} n'a pas pu être enregistré sur cet ordinateur, il reste donc dans votre Cloud Office.",
      rowCloud: "Passe dans le Cloud Office à l'enregistrement",
      rowHere: "Passe sur cet ordinateur à l'enregistrement"
    },
    notAvailable: {
      word: "Absent de cette version",
      text: "Cette version ne peut pas envoyer d'appels webhook vers un Cloud Office. Rien n'a été changé."
    },
    reading: "Lecture de votre Cloud Office.",
    unreachable: {
      word: "Votre Cloud Office est resté injoignable",
      text: "Voici la liste qu'il a donnée la dernière fois. Rien n'a été changé.",
      said: "Il a dit : {{error}}"
    },
    tryAgain: "Réessayer",
    removedOnSave: "Ce webhook part quand vous appuyez sur Enregistrer.",
    switchLabel: "{{name}} actif dans votre Cloud Office",
    who: {
      label: "Qui répond",
      orchestrator: "L'orchestrateur du bureau",
      orchestratorNamed: "{{name}}, qui mène votre bureau"
    },
    address: {
      label: "Adresse à coller dans l'autre application",
      info: "Votre bureau sert cette adresse tant qu'il tourne, même si cette application est fermée."
    },
    secret: {
      label: "Secret",
      once: "Copiez le maintenant, il ne sera plus montré.",
      set: "Un secret est posé. Votre bureau le garde et ne le rend jamais.",
      none: "Pas encore de secret."
    },
    mode: {
      label: "Ce qui passe",
      info: "Le mode strict garde chaque message jusqu'à votre accord.",
      choice: {
        strict: "Garder chaque message pour moi",
        "allow-all": "Tout laisser passer",
        "communication-only": "Laisser passer les messages, garder le travail"
      }
    },
    held: {
      title: "En attente de votre accord : {{n}}",
      none: "Rien n'attend.",
      from: "De {{name}}",
      someone: "un appelant sans nom",
      approve: "Accepter",
      decline: "Refuser",
      failed: "Votre bureau est resté injoignable. Rien n'a changé."
    },
    landsIn: {
      label: "Arrive dans",
      here: {
        title: "Cet ordinateur",
        sub: "Les appels arrivent ici tant que cet ordinateur est éveillé."
      },
      cloud: {
        title: "Cloud Office",
        sub: "Les appels arrivent dans votre bureau, même si cette application est fermée.",
        none: "Vous n'avez pas encore de Cloud Office. Il prend les appels pendant que cet ordinateur dort.",
        notYet: "Pas encore possible. Telegram ne peut diriger son bot que vers cet ordinateur."
      },
      rent: "Louer un Cloud Office"
    },
    error: {
      officeUnreachable: "Votre Cloud Office est resté injoignable. Rien n'a été changé.",
      tooOld: "Votre Cloud Office ne peut pas encore prendre les appels webhook. Il les prendra après sa prochaine mise à jour.",
      noSecretStore: "Votre bureau ne peut pas encore garder un secret, donc rien n'a été enregistré.",
      badSecret: "Ce secret est trop long pour votre bureau. Rien n'a été enregistré.",
      notSaved: "Votre bureau ne l'a pas enregistré. Réessayez."
    }
  }
};
const kanban$4 = {
  count: "{{count}} tâches",
  newWorkHint: "du nouveau travail ? confiez-le à {{godName}} (onglet monitor)",
  colTodo: "À FAIRE",
  colDoing: "EN COURS",
  colBlocked: "BLOQUÉ",
  colDone: "TERMINÉ",
  openTaskDetails: "ouvrir les détails de la tâche",
  needsYouTitle: "attend VOTRE réponse : voir l'onglet « DEMANDEZ-MOI »",
  dismissTitle: "écarter cette tâche (la retire du tableau)",
  dismissAria: "écarter la tâche",
  taskTitle: "TÂCHE",
  unassigned: "non assignée",
  noDescription: "(aucune description sur cette carte)",
  humanQA: "QUESTIONS POUR VOUS",
  awaitingAnswer: "EN ATTENTE DE VOTRE RÉPONSE : ONGLET « DEMANDEZ-MOI »",
  dependsOn: "DÉPEND DE",
  assign: "assigner",
  priority: "Priorité {{level}}/5"
};
const queueComposer$4 = {
  recording: "● enregistrement : cliquez sur arrêter pour transcrire",
  transcribing: "transcription…",
  voice: "voix",
  busyQueued: "{{name}} est occupé, {{count}} en attente",
  heldFloor: "retenu : livraison suspendue sur tout l'étage",
  heldDraft: "retenu : le terminal de {{name}} a du texte non envoyé dans son prompt",
  heldPicker: "retenu : un sélecteur de commandes slash est ouvert dans le terminal de {{name}}",
  heldExited: "retenu : le terminal de {{name}} s'est fermé",
  heldPrompt: "retenu : {{name}} demande une autorisation ou une réponse dans son terminal. Répondez-y là-bas ; rien n'y est saisi",
  wakeUnconfirmed: "non confirmé : du courrier a été saisi chez {{name}} sans signe qu'il ait été pris. Il n'est pas saisi à nouveau de lui-même",
  wakeUnconfirmedTitle: "Saisir ce courrier chez {{name}} une fois de plus. Vérifiez d'abord son terminal : il est peut-être déjà passé.",
  sendingOneByOne: "envoi à {{name}} un par un…",
  pausedTitle: "La livraison automatique est suspendue pour tout l'étage. Reprenez-la dans le Centre de commande, ou utilisez « Envoyer maintenant » sur un message ci-dessous.",
  dropToAttach: "DÉPOSER POUR JOINDRE",
  queue: "FILE D'ATTENTE",
  closePicker: "fermer le sélecteur",
  recoverPrompt: "récupérer le prompt",
  clearAllTitle: "Effacer tous les messages en attente",
  clearAll: "tout effacer",
  removeAttachment: "Retirer la pièce jointe",
  messagePlaceholder: "Écrire à {{name}}",
  busyPlaceholder: "{{name}} est occupé : mettez un message en file d'attente",
  files: "fichiers",
  folder: "dossier",
  collapse: "Réduire ce message",
  showFull: "Afficher le message complet",
  seeLess: "voir moins",
  seeMore: "voir plus",
  sendNowTitle: "Livrer ce message même si la livraison automatique est suspendue. Il passe en tête de la file d'attente et est saisi dès que le terminal est libre.",
  sendNow: "Envoyer maintenant",
  sendingWhenFree: "envoi dès qu'il est libre…",
  boxGoneChip: "Peut-être déjà envoyé",
  boxGoneTitle: "{{name}} a redémarré avant que l'app puisse savoir si ce message était passé. Vérifiez la conversation, puis saisissez-le à nouveau ou supprimez-le. Rien de ce qui suit ne part d'ici là.",
  movedChip: "Non confirmé",
  movedTitle: "Saisi dans le terminal de {{name}} et Entrée pressée, mais {{name}} n'a pris aucun prompt : l'Entrée a peut-être répondu à quelque chose sur son écran. Il n'est pas saisi à nouveau de lui-même. Vérifiez le terminal, puis saisissez-le à nouveau ou supprimez-le. Rien de ce qui suit ne part d'ici là.",
  stuckChip: "Bloqué dans la zone de saisie",
  stuckTitle: "Saisi dans le terminal de {{name}} mais pas envoyé. Rien de ce qui suit ne part tant que celui-ci n'est pas envoyé.",
  pressReturn: "Appuyer sur Return",
  pressReturnTitle: "Appuyez encore une fois sur la touche d'envoi. Le texte dans la zone est envoyé tel quel.",
  typeAgain: "Saisir à nouveau",
  typeAgainTitle: "Saisir à nouveau tout le message. Videz d'abord la zone de saisie, sinon les deux se combinent.",
  removeFromQueue: "Retirer de la file d'attente",
  ffNoKeyTitle: "La dictée nécessite une clé d'API Groq gratuite. Cliquez pour l'ajouter.",
  ffStopTranscribe: "Arrêter et transcrire",
  ffTitle: "Free Flow : dictez dans la file d'attente. Cliquez, ou maintenez Option (⌥).",
  stop: "arrêter",
  ffHowEnable: "Comment activer la dictée ?",
  ffSetupTitle: "Configurer la dictée",
  ffSetupIntro: "Parlez au lieu de taper. Groq transcrit, et son offre gratuite suffit pour cela : pas de carte, aucun coût.",
  ffCreateKey: "Créez une clé gratuite sur",
  ffPasteKey: "Collez-la ci-dessous et enregistrez",
  ffClickOrHold: "Cliquez sur « voix », ou maintenez la touche Option de droite pour parler",
  ffHoldHint: "Maintenez-la SEULE un instant pour commencer ; relâchez pour transcrire dans la zone de saisie, où vous pouvez modifier le texte avant de l'envoyer. Les deux touches Option fonctionnent, et les combinaisons Option+touche arrivent intactes au terminal."
};
const idePanel$4 = {
  workspace: "Espace de travail de {{name}}",
  workspaceInferred: "Aucun agent n'a été indiqué à l'ouverture de l'IDE : affichage de l'espace de travail de {{name}} (la sélection actuelle)",
  assumed: "supposé",
  noAgent: "aucun agent",
  noWorkspace: "aucun espace de travail",
  closeIde: "Fermer l'IDE (Esc)",
  expandGit: "Déplier le panneau git",
  collapseGit: "Replier le panneau git pour laisser plus de place à l'arborescence",
  rail: {
    changes: "modifications",
    history: "historique",
    compare: "comparer"
  },
  refresh: "Actualiser",
  files: "fichiers",
  rev: "RÉV",
  img: "IMG",
  diff: "DIFF",
  discardChanges: "Abandonner les modifications",
  tabDirtyClose: "Fermer. On vous demande d'abord d'enregistrer ou d'abandonner les modifications.",
  closeTab: "Fermer l'onglet",
  loadingDiff: "chargement du diff…",
  binaryDiff: "fichier binaire : pas de diff texte",
  workingTree: "arbre de travail",
  refreshDiff: "Actualiser le diff",
  mdSourceOnly: "Source uniquement",
  mdSplit: "Source + aperçu",
  mdPreview: "Aperçu du rendu",
  code: "code",
  split: "partagé",
  preview: "aperçu",
  viewImage: "voir l'image",
  copyPath: "copier le chemin",
  saveTitle: "Enregistrer (Cmd/Ctrl+S)",
  saved: "enregistré",
  save: "enregistrer",
  switchWorkspace: "changer",
  switchBlocked: "Enregistrez vos modifications avant de changer d'espace de travail",
  closeBlocked: "Enregistrez vos modifications avant de fermer l'IDE",
  unsaved: {
    title: "Modifications non enregistrées",
    tabBody: "Vos modifications de {{file}} seront perdues si vous le fermez sans enregistrer.",
    ideBody: "Ces fichiers contiennent des modifications non enregistrées. Elles seront perdues si vous fermez l'IDE sans enregistrer.",
    cancel: "Annuler",
    closeWithout: "Fermer sans enregistrer",
    saveAndClose: "Enregistrer et fermer",
    discardAll: "Tout abandonner et fermer",
    saveAll: "Tout enregistrer et fermer",
    saving: "Enregistrement…",
    failed: "Impossible d'enregistrer {{files}}. Rien n'a été fermé."
  },
  detach: "Détacher",
  detachTitle: "Ouvrir l'IDE dans sa propre fenêtre. Chaque fichier que vous ouvrez depuis le bureau s'y ouvrira alors.",
  attach: "Rattacher",
  attachTitle: "Remettre l'IDE dans la fenêtre du bureau, avec vos modifications non enregistrées. Fermer cette fenêtre a le même effet.",
  openBlocked: "{{file}} se trouve dans l'espace de travail de {{name}}. Enregistrez ou abandonnez d'abord vos modifications ici, puis rouvrez-le.",
  detachFailed: "L'IDE n'a pas pu s'ouvrir dans sa propre fenêtre. Il reste ici, avec vos modifications.",
  attachFailed: "La fenêtre du bureau n'a pas repris l'IDE. Il reste ici, avec vos modifications. Réessayez.",
  here: "ouvert",
  emptyWhy: "L'IDE s'ouvre sur le répertoire de travail d'un agent, et aucun agent de cette fenêtre n'en a encore.",
  emptyStep1: "Ajoutez un agent depuis la barre latérale.",
  emptyStep2: "Donnez-lui un répertoire de travail en l'ajoutant.",
  emptyStep3: "Rouvrez l'IDE depuis cet agent.",
  nothingOpen: "rien d'ouvert",
  nothingOpenHow: "Choisissez un fichier dans l'arborescence, cherchez-en un par son nom, ou ouvrez un fichier modifié pour lire son diff."
};
const gitPanes$4 = {
  jumpConfirm: "Placer le dépôt sur {{sha}} (« {{subject}} ») ?\n\nCela détache HEAD. Bloqué automatiquement si l'arbre de travail contient des modifications ou si un agent est en pleine exécution.",
  nowAt: "maintenant sur {{sha}} (HEAD détaché)",
  loadingHistory: "chargement de l'historique…",
  loadOlder: "charger les plus anciens…",
  checkoutTitle: "Basculer sur ce commit (HEAD détaché)",
  jumpHere: "aller ici",
  loadingFiles: "chargement des fichiers…",
  noFileChanges: "aucune modification de fichier (merge ?)",
  comparing: "comparaison…",
  switchConfirm: "Basculer ce dépôt sur « {{head}} » ?\n\nBloqué automatiquement si l'arbre de travail contient des modifications ou si un agent est en pleine exécution.",
  switchedTo: "basculé sur {{head}}",
  baseTitle: "Base : la branche avec laquelle vous comparez",
  swapTitle: "Inverser base ↔ comparaison",
  compareTitle: "Comparaison : la branche dont vous consultez les modifications",
  aheadBehind: "« {{head}} » a {{ahead}} d'avance et {{behind}} de retard sur « {{base}} »",
  modeThreeTitle: "Affiche ce que la branche comparée AJOUTE depuis l'ancêtre commun (comme une PR). Cliquez pour la différence littérale à deux points.",
  modeTwoTitle: "Affiche la différence littérale entre les états des deux branches. Cliquez pour le mode PR (ce qu'ajoute la branche comparée).",
  sinceCommonAncestor: "depuis l'ancêtre commun",
  literalDifference: "différence littérale",
  switchToTitle: "Basculer sur « {{head}} »",
  switchTo: "basculer sur {{branch}}",
  noDifferences: "aucune différence"
};
const imagePreview$4 = {
  fitTitle: "Réduire l'image pour l'ajuster au panneau",
  oneToOneTitle: "Afficher chaque pixel à 1:1 (faites défiler pour vous déplacer)",
  fit: "ajuster",
  viewSourceTitle: "Ouvrir le balisage SVG dans l'éditeur",
  viewSource: "voir la source",
  loading: "chargement de l'image…",
  decodeFailed: "impossible de décoder cette image : le fichier est peut-être corrompu ou mal nommé"
};
const team$4 = {
  approval: {
    wantsToSend: "{{godName}} de {{machine}} veut envoyer du travail à votre hive",
    allowOnce: "Autoriser une fois",
    notNow: "Pas maintenant",
    decline: "Refuser",
    alwaysAllow: "Toujours autoriser {{name}}",
    more: "Plus",
    waiting: "{{count}} en attente",
    allowAll: "Tout autoriser",
    declineAll: "Tout refuser",
    empty: "Rien n'attend votre réponse.",
    expired: "Expiré sans réponse",
    expiredAt: "expiré {{at}}",
    badgeMessage: "Message",
    badgeWork: "Demande de travail",
    from: "{{name}} sur {{machine}}",
    allow: "Autoriser",
    dismiss: "Masquer"
  },
  connection: {
    connected: "Connecté",
    connecting: "Connexion",
    reconnecting: "Reconnexion",
    reconnectingAttempt: "Reconnexion, tentative {{count}}",
    offline: "Hors ligne",
    networkBlocked: "Bloqué par votre réseau",
    hint: "Votre connexion au reste de l'équipe",
    networkBlockedHint: "Un pare-feu sur ce réseau bloque la connexion à votre équipe. Les messages attendront et partiront dès que la voie sera libre.",
    stopped: {
      suspended: "En pause",
      removed: "Retiré",
      entitlement: "Facturation inactive",
      unknown: "Arrêté",
      moved: "Déplacé vers un autre ordinateur",
      elsewhere: "Sur un autre ordinateur"
    }
  },
  detail: {
    theyAllow: "Ce qui vous est permis",
    youAllow: "Ce que vous leur permettez",
    theyAllowBlurb: {
      blocked: "{{name}} approuve tout manuellement, donc tout ce que vous envoyez attend son approbation.",
      agentsOnly: "Vous pouvez parler au {{godName}} de {{name}}, mais le travail que vous envoyez attend son approbation.",
      open: "Le travail que vous envoyez atteint les agents de {{name}} sans attendre."
    },
    theirsToChange: "Cela ne peut être modifié que par {{name}}, depuis son propre ordinateur. Ni vous ni un administrateur ne le pouvez.",
    messageTheirMichael: "Envoyer un message à son {{godName}}",
    blockedReason: "{{name}} n'accepte rien pour le moment.",
    whatCrosses: "Ce qui peut passer"
  },
  empty: {
    title: "Vous êtes encore seul ici",
    staleTitle: "Impossible d'afficher votre équipe pour le moment",
    staleBody: "Vous n'êtes pas connecté. Votre équipe réapparaîtra ici quand la connexion sera rétablie.",
    body: "Demandez un code d'invitation à votre administrateur et donnez-le à la personne qui doit rejoindre l'équipe."
  },
  level: {
    blocked: {
      label: "Bloqué",
      blurb: "Me demander avant que quoi que ce soit n'atteigne le hive.",
      consequence: "Rien n'atteint vos agents tant que vous ne l'avez pas approuvé."
    },
    agentsOnly: {
      label: "Agents uniquement",
      blurb: "Les échanges circulent, les directives nécessitent mon approbation.",
      consequence: "Vos coéquipiers peuvent parler à votre {{godName}}, mais pas lui confier du travail."
    },
    open: {
      label: "Ouvert",
      blurb: "Messages, directives et communication circulent librement.",
      consequence: "Vos coéquipiers peuvent envoyer du travail directement à vos agents."
    }
  },
  network: {
    title: "Réseau",
    blurb: "Ce que vos coéquipiers peuvent atteindre sur cet ordinateur. Appliqué ici, pas par votre administrateur.",
    overrides: "Personnes avec un réglage différent",
    reset: "réinitialiser",
    overridesHint: "Tous les autres suivent le réglage ci-dessus. La valeur par défaut de {{org}} n'est qu'un point de départ.",
    statusNarrows: "Votre statut s'applique par-dessus. Il peut seulement fermer une direction, jamais en ouvrir une.",
    followOrg: "Suivre à nouveau le réglage de l'équipe"
  },
  revoked: {
    reconnect: "Se reconnecter",
    continueSolo: "Continuer sans l'équipe",
    enterCode: "Saisir un nouveau code",
    signOut: "Se déconnecter",
    signOutConfirm: "Appuyez à nouveau pour vous déconnecter",
    signOutHint: "Cet ordinateur se déconnecte de votre compte, de votre licence et de votre code d'équipe, puis ouvre la connexion pour que vous puissiez en utiliser d'autres. Votre travail, vos agents et vos paramètres restent en place.",
    suspended: {
      pill: "En pause",
      title: "Votre accès à {{org}} est en pause",
      body: "Un administrateur a mis votre connexion en pause. Votre siège vous appartient toujours et rien n'a été touché sur cet ordinateur.",
      note: "Dès qu'un administrateur lève la pause depuis la console, cliquez sur Se reconnecter."
    },
    removed: {
      pill: "Retiré",
      title: "Vous ne faites plus partie de {{org}}",
      body: "Votre siège a été libéré, donc cet ordinateur ne fait plus partie de l'équipe. Votre travail local, vos agents et vos paramètres ne sont pas touchés."
    },
    entitlement: {
      pill: "Facturation inactive",
      title: "La facturation de {{org}} n'est pas active",
      body: "La facturation de votre organisation n'est pas active, donc le réseau est coupé pour tous ses membres. Rien n'a changé sur cet ordinateur et vous n'avez rien perdu.",
      note: "Demandez à votre administrateur d'ajouter une carte dans la console."
    },
    moved: {
      pill: "Déplacé",
      title: "Votre siège dans {{org}} a été déplacé vers un autre ordinateur",
      body: "Le code de votre siège a été utilisé sur un autre ordinateur, le siège s'y trouve donc maintenant et cet ordinateur a quitté l'équipe. Votre travail local, vos agents et vos paramètres ne sont pas touchés.",
      note: "Pour le récupérer ici, obtenez un nouveau code sur la page de votre équipe et saisissez-le."
    },
    unknown: {
      pill: "Arrêté",
      title: "Cet ordinateur n'est plus connecté à {{org}}",
      body: "Votre équipe n'accepte plus cet ordinateur. En général, cela signifie que votre siège a été déplacé vers un autre ordinateur, ou qu'un administrateur l'a mis en pause ou retiré. Votre travail, vos agents et vos paramètres ici sont en sécurité.",
      note: "Cliquez sur Se reconnecter pour vérifier à nouveau. Si la connexion s'arrête encore, demandez à l'administrateur de votre équipe, ou déconnectez-vous pour utiliser un autre compte ou un autre code."
    },
    lease: {
      pill: "Se reconnecter",
      title: "Reconnectez-vous pour continuer",
      body: "Cet ordinateur n'a pas pu joindre {{org}} depuis {{since}}. Reconnectez-vous pour que nous vérifiions que vous faites toujours partie de l'équipe."
    }
  },
  degraded: {
    banner: "Impossible de joindre votre équipe depuis {{since}}"
  },
  seats: "{{used}} sièges utilisés sur {{total}}",
  staleBar: "Reconnexion. La liste des personnes en ligne n'est peut-être pas à jour.",
  staleBarSince: "Reconnexion. Dernière synchronisation : {{time}}. On ne sait pas qui est en ligne tant que la connexion n'est pas rétablie.",
  staleBlocked: "Ce réseau bloque la connexion en direct à votre équipe. Les messages passent toujours ; on ne sait pas qui est en ligne. Essayez un autre réseau.",
  staleBlockedSince: "Ce réseau bloque la connexion en direct à votre équipe. Dernière synchronisation : {{time}}. Les messages passent toujours ; on ne sait pas qui est en ligne. Essayez un autre réseau.",
  thread: {
    between: "Votre {{godName}} et le {{theirGodName}} de {{name}}",
    encrypted: "Chiffré de bout en bout",
    pickedUp: "pris en charge par",
    sending: "Envoi",
    queued: "Envoyé, en attente de l'autre ordinateur",
    failed: "Non livré. Réessayez.",
    held: "En attente d'approbation",
    offlineQueue: "{{name}} est hors ligne. Ce message sera livré à son retour.",
    composerPlaceholder: "Message au {{theirGodName}} de {{name}}",
    send: "Envoyer",
    pickSomeone: "Choisissez une personne de l'équipe pour ouvrir un fil",
    subject: "Objet",
    subjectPlaceholder: "Dites de quoi il s'agit",
    body: "Message",
    act: "Type",
    acts: {
      ask: "Question",
      answer: "Réponse",
      inform: "Information",
      handoff: "Passation"
    },
    expectsReply: "Attend une réponse",
    turnsLeft: "{{count}} tours restants",
    turnsTitle: "Tours restants dans ce fil, des deux côtés confondus.",
    rules: "Règles",
    rulesHide: "Masquer les règles",
    rulesLead: "Ce qu'on dit à vos agents sur l'envoi de messages à cette personne.",
    attach: "Joindre un fichier",
    attachHide: "Masquer le partage de fichiers",
    attachHint: "Le lien est inséré dans votre message. Il cesse de fonctionner une heure après sa publication.",
    noRelay: "L'envoi n'est pas branché dans cette vue. Ouvrez la fenêtre Équipe pour écrire à {{name}}.",
    sendHint: "Envoyer. Appuyez sur Cmd Enter ou Ctrl Enter.",
    startNew: "Démarrer un nouveau fil",
    theirOrchestrator: "orchestrateur"
  },
  upgrade: {
    title: "Créer une équipe",
    body: "Teams relie votre {{godName}} au {{godName}} d'un coéquipier, pour que vos agents puissent se passer du travail. Tout le reste demeure sur votre propre ordinateur.",
    setUp: "Configurer une équipe",
    join: "Rejoindre une équipe existante",
    opensBrowser: "La configuration d'une équipe ouvre {{console}} dans votre navigateur."
  },
  you: "Vous",
  youBadge: "vous",
  yourLevel: "Votre niveau réseau",
  org: {
    title: "Cette organisation",
    back: "Retour à l'équipe",
    nameTitle: "Nom",
    nameProvenance: "Le nom que l'organisation se donne.",
    unavailable: "Les règles et le statut de votre équipe ne sont pas encore disponibles ici. Le nom date de votre arrivée.",
    policyTitle: "Règle en vigueur",
    defaultPermission: "Par défaut pour les nouveaux coéquipiers : {{level}}.",
    stateTitle: "État",
    entitlement: {
      trialing: "Essai, se termine le {{when}}.",
      healthy: "Actif.",
      "payment-failed": "Échec du paiement. Le réseau reste actif jusqu'au {{when}}.",
      cancelled: "Forfait terminé. Le réseau est coupé pour tous ses membres.",
      "awaiting-card": "Aucune carte enregistrée pour l'instant. Les invitations et les sièges s'ouvrent dès qu'une carte est ajoutée."
    },
    youTitle: "Vous",
    admin: "Administrateur",
    membership: {
      active: "Votre siège est actif.",
      suspended: "Votre siège a été mis en pause par un administrateur.",
      removed: "Votre siège a été libéré."
    },
    asOf: "Au {{when}}",
    devicesTitle: "Vos ordinateurs",
    devicesNone: "Aucun ordinateur n'est encore enregistré pour vous.",
    thisMachine: "cet ordinateur",
    devicesHint: "Un deuxième portable se connecte avec le même compte et s'enregistre sans code. Si l'un d'eux est perdu, votre administrateur révoque cet ordinateur depuis la console et il s'arrête de lui-même ; les autres continuent de fonctionner."
  },
  presence: {
    online: "En ligne",
    offline: "Hors ligne",
    unknown: "Inconnu"
  },
  bossOf: "Orchestrateur de {{name}}",
  agentsSeen: "Agents : {{names}}",
  fileShare: {
    title: "Partager un fichier",
    choose: "Choisir un fichier",
    choosing: "Ouverture du sélecteur de fichiers",
    publishing: "Publication",
    confirmTitle: "Publier ce fichier sur Internet ?",
    confirmBody: "Toute personne disposant du lien et de son mot de passe peut télécharger {{name}} ({{size}}) une seule fois, dans les 24 heures. Après ce téléchargement unique, au bout de 24 heures, ou quand vous quittez l'app, le lien cesse de fonctionner. Le fichier reste sur votre ordinateur.",
    confirmAction: "Publier pour un téléchargement",
    warning: "Toute personne disposant du lien et de son mot de passe peut télécharger le fichier une fois.",
    copy: "Copier le lien et le mot de passe",
    copied: "Lien et mot de passe copiés",
    password: "Mot de passe : {{password}}",
    revoke: "Révoquer maintenant",
    revoked: "Lien révoqué",
    empty: "Rien n'est partagé pour le moment.",
    active: "Fichiers partagés",
    left: {
      hours: "{{count}} heures restantes",
      hour: "1 heure restante",
      minutes: "{{count}} minutes restantes",
      minute: "1 minute restante",
      seconds: "{{count}} secondes restantes",
      second: "1 seconde restante",
      expired: "Expiré"
    },
    error: {
      notAbsolute: "Ce n'était pas un chemin de fichier complet. Choisissez à nouveau le fichier.",
      notAFile: "Ce n'est ni un fichier ni un dossier. Choisissez un seul fichier.",
      unreadable: "Ce fichier n'a pas pu être lu. Vérifiez qu'il existe toujours.",
      tooBig: "Ce fichier dépasse 100 Mo. Partagez un fichier plus petit.",
      tooManyEntries: "Ce dossier contient plus de 5000 fichiers et dossiers. Partagez un dossier plus petit.",
      tooMany: "Vous avez déjà 20 fichiers partagés. Révoquez-en un d'abord.",
      noServer: "Le serveur de partage local n'a pas pu démarrer. Réessayez.",
      noTunnel: "Le lien public n'a pas pu être établi. Vérifiez votre réseau, puis réessayez."
    }
  },
  preset: {
    off: {
      label: "Désactivé",
      blurb: "Rien ne passe, dans aucun sens.",
      consequence: "Ils ne peuvent pas atteindre vos agents, et les vôtres ne peuvent pas les atteindre.",
      theirs: "{{name}} n'accepte rien pour le moment, donc rien de ce que vous envoyez n'arrivera."
    },
    listen: {
      label: "Réception seule",
      blurb: "Leurs messages me parviennent. Les miens ne repartent pas.",
      consequence: "Vous lisez ce qu'ils envoient. Vos agents ne peuvent pas leur écrire.",
      theirs: "{{name}} lit ce que vous envoyez mais ne répond pas, donc n'attendez pas de réponse."
    },
    converse: {
      label: "Réception et envoi",
      blurb: "Messages dans les deux sens. Pas de travail.",
      consequence: "Vos agents peuvent parler aux leurs, et le travail qu'ils envoient vous attend.",
      theirs: "Vous pouvez parler au {{godName}} de {{name}}, et le travail que vous envoyez attend son approbation."
    },
    open: {
      label: "Ouvert",
      blurb: "Messages dans les deux sens, et ils peuvent vous confier du travail.",
      consequence: "Le travail qu'ils envoient s'exécute sur vos agents sans vous attendre.",
      theirs: "Le travail que vous envoyez atteint les agents de {{name}} sans attendre d'approbation."
    },
    custom: {
      label: "Personnalisé",
      blurb: "Une combinaison que les quatre réglages ci-dessus ne couvrent pas.",
      theirs: "{{name}} a défini sa propre combinaison : lisez les deux lignes ci-dessus pour savoir ce qui peut passer."
    }
  },
  axis: {
    receive: {
      label: "Recevoir",
      blurb: "Leurs messages parviennent à votre {{godName}}."
    },
    send: {
      label: "Envoyer",
      blurb: "Vos agents peuvent leur écrire."
    },
    commands: {
      label: "Accepter du travail",
      blurb: "Un message de leur part peut devenir du travail sur cet ordinateur. Nécessite Recevoir."
    }
  },
  policy: {
    presets: "Ce qui est autorisé",
    axesTitle: "Ou réglez chaque option",
    axesBlurb: "Pour une combinaison que les quatre ci-dessus ne couvrent pas.",
    followDefault: "Suivre plutôt mon réglage par défaut",
    silent: "Rien ne passe, dans aucun sens, tant que c'est désactivé.",
    closedByStatus: "Votre statut ferme ceci en ce moment."
  },
  dir: {
    youCan: "Vous pouvez envoyer à {{name}}",
    youCannot: "Vous ne pouvez pas envoyer à {{name}}",
    theyCan: "{{name}} peut vous envoyer des messages",
    theyCannot: "{{name}} ne peut pas vous envoyer de messages",
    commandsOn: "{{name}} peut confier du travail à vos agents",
    commandsOff: "{{name}} ne peut pas confier de travail à vos agents",
    youClosed: "vous avez fermé ceci",
    theyClosed: "{{name}} a fermé ceci",
    statusClosed: "votre statut ferme ceci"
  },
  lane: {
    youClosedOut: "Vous ne pouvez pas leur écrire. Votre côté est fermé.",
    theyClosedOut: "Vous ne pouvez pas leur écrire. Leur côté est fermé.",
    youClosedIn: "Ils ne peuvent pas vous joindre. Votre côté est fermé.",
    theyClosedIn: "Ils ne peuvent pas vous joindre. Leur côté est fermé."
  },
  pick: {
    off: {
      word: "Désactivé",
      line: "Rien n'entre, rien ne sort."
    },
    listen: {
      word: "Écouter",
      line: "Leurs messages vous parviennent. Vos agents ne leur écrivent jamais."
    },
    converse: {
      word: "Converser",
      line: "Les messages circulent dans les deux sens. Rien de ce qu'ils envoient ne peut lancer de travail sur votre ordinateur."
    },
    open: {
      word: "Ouvert",
      line: "Dans les deux sens, et ce qu'ils envoient peut devenir des tâches pour vos agents."
    },
    custom: {
      word: "Personnalisé",
      line: "Votre propre combinaison des trois interrupteurs."
    },
    follow: {
      word: "Suivre mon statut",
      line: "Aucun réglage propre. Votre statut décide de ce qui passe."
    }
  }
};
const firstRun$4 = {
  subtitle: "Configurez-le pour vous, ou rejoignez votre équipe.",
  join: {
    title: "J'ai un code d'invitation",
    sub: "Rejoignez l'espace de travail de votre équipe."
  },
  code: {
    title: "Rejoindre votre équipe",
    group: "Groupe {{n}} du code",
    noCode: "Je n'ai pas de code",
    checking: "Vérification",
    retry: "Réessayer",
    error: {
      invalid: "Ce code n'est pas valide. Vérifiez-le auprès de la personne qui vous a invité.",
      used: "Ce code a déjà été utilisé.",
      expired: "Ce code a expiré. Demandez-en un nouveau à votre administrateur.",
      certificate: "Munder Difflin n'a pas pu vérifier la connexion sécurisée à notre serveur. Vérifiez la date et l'heure de cet ordinateur. Si elles sont correctes, demandez à la personne qui gère votre réseau ou votre logiciel de sécurité d'autoriser {{host}}, puis réessayez.",
      offline: "Pas d'internet. Vérifiez votre connexion et réessayez.",
      refused: "Le serveur de votre équipe a refusé ce code. Adressez-vous à la personne qui vous a invité.",
      signin: "La connexion n'a pas abouti. Rouvrez le navigateur, ou collez le code qu'il vous a affiché."
    },
    secondMachine: "J'ai déjà un siège ; ceci est un nouvel ordinateur",
    teamPageOpened: "La page de votre équipe est ouverte dans votre navigateur. Obtenez-y un code pour cet ordinateur, puis saisissez-le ci-dessus. Votre siège passe sur cet ordinateur, et l'ordinateur qui l'occupe actuellement quitte l'équipe."
  },
  signin: {
    title: "Se connecter pour rejoindre",
    body: "Votre navigateur s'est ouvert pour que vous puissiez vous connecter. Revenez ici une fois que c'est fait.",
    pasteLabel: "Si rien ne se passe, collez le code affiché par votre navigateur",
    pastePlaceholder: "Collez le code ici",
    pasteButton: "Utiliser ce code",
    openAgain: "Rouvrir le navigateur",
    back: "Retour",
    accountNote: "Rejoindre l'équipe vous crée un compte auprès du fournisseur de connexion de votre équipe. Votre clé privée, elle, ne quitte jamais cet ordinateur."
  },
  identity: {
    title: "Configuration de votre identité",
    yourTeam: "votre équipe",
    keys: "Création de vos clés sur cet ordinateur",
    registering: "Inscription auprès de {{org}}",
    checking: "Vérification des membres de votre équipe",
    failed: "Impossible de joindre {{org}}. Vos clés sont en sécurité sur cet ordinateur.",
    privateKeyNote: "Votre clé privée ne quitte jamais cet ordinateur. Même nous ne pouvons pas lire vos messages.",
    keyringUnavailable: "Le trousseau de votre système est indisponible : nous ne créerons donc pas de clé que nous ne pouvons pas protéger. La messagerie d'équipe est en pause jusqu'à son rétablissement. Rien n'est perdu sur cet ordinateur, et si le trousseau ne peut pas être récupéré, vous pourrez rejoindre l'équipe à nouveau en tant que nouvel ordinateur.",
    keyringNotEncrypting: "Le seul trousseau de cet ordinateur stocke les secrets avec une clé partagée, ce qui n'est pas du chiffrement : nous n'y placerons donc pas votre clé privée. La messagerie d'équipe est en pause jusqu'à ce qu'un vrai trousseau soit disponible. Si ce n'est pas possible, vous pourrez rejoindre l'équipe à nouveau en tant que nouvel ordinateur."
  },
  joined: {
    title: "Vous y êtes.",
    sub: "Vous faites maintenant partie de {{org}}.",
    yourLevel: "Votre niveau d'autorisation",
    open: "Ouvrir Munder Difflin"
  },
  free: {
    title: "Utiliser gratuitement",
    sub: "Classic, pour une personne, sur cet ordinateur."
  },
  freeSignin: {
    title: "Se connecter pour continuer",
    body: "Votre navigateur s'est ouvert pour que vous puissiez vous connecter ou créer votre compte. Revenez ici une fois que c'est fait.",
    accountNote: "Cette installation fonctionne avec votre compte harnessMD. Votre travail lui-même ne quitte jamais cet ordinateur."
  },
  individuals: {
    title: "Pour un usage individuel",
    sub: "Configurez votre propre espace de travail sur cet ordinateur."
  },
  teams: {
    title: "Pour les équipes",
    sub: "Rejoignez l'espace de travail de votre équipe avec un code d'invitation."
  }
};
const mode$4 = {
  classic: "Classic",
  label: "Mode",
  pro: "PRO",
  switchTo: "Passer en {{mode}}",
  getPro: "OBTENIR PRO",
  getProHint: "Voir les offres PRO."
};
const pro$4 = {
  agentSleep: {
    waking: "Réveil en cours",
    wakingDetail: "La session de cet agent reprend. Votre message reste en attente jusqu’à ce qu’il soit prêt.",
    detail: "Cet agent se repose pour économiser les ressources. Envoyez un message pour le réveiller et poursuivre la même conversation.",
    wake: "Réveiller",
    wakeTitle: "Réveiller {{name}}",
    wakeFailed: "Impossible de réveiller {{name}}."
  },
  place: {
    local: "En local",
    localTitle: "Cet ordinateur",
    asleepNone: "{{office}} est en veille : ses cartes s'afficheront ici à son réveil.",
    asleepAt: "{{office}} est en veille : cartes lues pour la dernière fois {{when}}.",
    failedNone: "{{office}} n'a pas répondu : ses cartes ne sont pas affichées.",
    failedAt: "{{office}} n'a pas répondu : cartes lues pour la dernière fois {{when}}.",
    reading: "Lecture des cartes de {{office}}…"
  },
  checkoutReturn: {
    title: "PRO ne s’est pas activé ici",
    inactive: "Votre compte n’a pas encore de paiement terminé. Si vous venez de payer, attendez une minute, puis choisissez Se reconnecter.",
    expired: "Cette app a cessé d’attendre votre paiement après 30 minutes. Si vous avez payé, choisissez Se reconnecter pour activer PRO.",
    failed: "Cette app n’a pas pu activer PRO pour l’instant. Si vous avez payé, rien n’est perdu. Choisissez Se reconnecter pour terminer."
  },
  codeTheme: {
    paused: "Ce thème utilisait trop de ressources de votre ordinateur, il est donc en pause.",
    resume: "Reprendre",
    runsCode: "Exécute son propre code",
    fromFile: "Depuis un fichier, par {{name}}",
    fromFileNoName: "Depuis un fichier",
    "export": "Exporter en fichier",
    first: {
      title: "Exécuter {{name}} ?",
      titleNoName: "Exécuter ce thème ?",
      body: "Ce thème exécute son propre code, dans un bac isolé, sans internet ni accès aux fichiers. Il peut voir les noms, l'état, les tâches et les questions en attente de vos agents, et demander à l'application de les ouvrir. L'exécuter ?",
      run: "Exécuter",
      notNow: "Pas maintenant"
    },
    ask: {
      answerTitle: "Envoyer cette réponse à {{name}} ?",
      answerTitleNoName: "Envoyer cette réponse à l'agent ?",
      declineTitle: "Refuser la question de {{name}} ?",
      declineTitleNoName: "Refuser cette question ?",
      fromTheme: "Votre thème a demandé à envoyer ceci. Rien ne part avant votre accord.",
      question: "Question",
      answer: "Réponse",
      reason: "Motif, envoyé à l'agent",
      send: "Envoyer",
      decline: "Refuser",
      cancel: "Annuler"
    },
    imp: {
      title: "{{name}} figure dans vos thèmes",
      files: "Fichiers : {{n}}, tous dans son propre dossier.",
      body: "Il exécute son propre code, donc l'application vous demande votre accord avant sa première exécution.",
      use: "L'utiliser"
    },
    exp: {
      note: "Envoyez le fichier comme vous le souhaitez. Rien n'est envoyé en ligne. Quiconque l'importe se verra demander son accord avant la première exécution."
    },
    del: {
      body: "Cela supprime le thème et ses fichiers de cet ordinateur. Vos agents et leur travail ne sont pas touchés. S'il est en cours d'utilisation, Munder Difflin prend sa place."
    },
    ref: {
      outTitle: "Non exporté",
      outNothing: "Aucun fichier n'a été enregistré.",
      "not-zip": "Ce fichier n'est pas un zip.",
      broken: "Ce fichier est endommagé, ou son theme.json ne peut pas être lu.",
      big: "Ce thème est trop volumineux. Un thème fait au plus 20 Mo.",
      many: "Ce thème contient plus de 500 fichiers.",
      bomb: "Ce zip se décompresse en bien plus que sa propre taille, il n'est donc pas ouvert.",
      path: "Un fichier de ce thème pointe en dehors de son propre dossier.",
      hidden: "Ce thème contient un fichier caché.",
      link: "Ce thème contient un lien vers un autre fichier. Un thème ne contient que ses propres fichiers.",
      type: "Ce thème contient un type de fichier que les thèmes ne peuvent pas utiliser.",
      "no-index": "Ce thème n'a pas d'index.html à la racine.",
      "no-manifest": "Ce thème n'a pas de theme.json, ou celui-ci ne peut pas être lu.",
      "not-code": "Ce zip n'est pas un thème de code.",
      licensed: "Ce thème contient des graphismes de l'application. Les graphismes de l'application sont sous licence et ne vont jamais dans un fichier de thème.",
      missing: "Les fichiers de ce thème ne sont pas sur cet ordinateur.",
      "built-in": "Munder Difflin et Star Hike sont fournis avec l'application et ne peuvent pas être exportés."
    },
    ended: {
      notNow: "Ce thème est désactivé. Choisissez-le à nouveau dans Simulation pour qu'on vous le redemande.",
      hung: "Ce thème ne répondait plus, il a donc été arrêté. Munder Difflin revient jusqu'à ce que vous choisissiez à nouveau le thème.",
      crashed: "Ce thème a planté. Munder Difflin revient jusqu'à ce que vous choisissiez à nouveau le thème.",
      memory: "Ce thème utilisait trop de mémoire, il a donc été arrêté. Munder Difflin revient jusqu'à ce que vous choisissiez à nouveau le thème.",
      cpu: "Ce thème a été mis en pause trois fois pour avoir utilisé trop de ressources de votre ordinateur, il a donc été arrêté. Munder Difflin revient jusqu'à ce que vous choisissiez à nouveau le thème.",
      load: "Ce thème n'a pas pu être chargé. Munder Difflin revient jusqu'à ce que vous choisissiez à nouveau le thème.",
      missing: "Les fichiers de ce thème ne sont pas sur cet ordinateur. Munder Difflin revient.",
      refused: "Ce thème n'a pas pu être démarré. Munder Difflin revient jusqu'à ce que vous choisissiez à nouveau le thème."
    }
  },
  workbench: {
    title: "Créer un nouveau bureau",
    openLead: "Un agent crée avec vous un bureau entièrement nouveau, sur un écran à part. Votre bureau ne change pas tant que vous n'enregistrez pas.",
    home: "Accueil",
    empty: "Votre bureau s'affiche ici au fil de sa création",
    placeFirst: "Dites ce qu'il faut créer, par exemple « un bureau sur un bateau pirate, avec une salle de rédaction »",
    placeNext: "Dites ce qu'il faut changer",
    send: "Envoyer",
    stop: "Arrêter",
    conversation: "Discussion",
    allTitle: "Discussion complète",
    earlier_one: "{{count}} message précédent",
    earlier_many: "{{count}} messages précédents",
    earlier_other: "{{count}} messages précédents",
    earlierHide: "Masquer les messages précédents",
    more: "plus",
    less: "moins",
    stillMaking: "Un bureau est encore en création. Arrêtez-le pour en commencer un autre.",
    close: "Fermer",
    who: "Qui le construit",
    recommended: "Recommandé",
    otherEffort: "Autre niveau d'effort",
    effort: {
      low: "Faible",
      medium: "Moyen",
      high: "Élevé",
      xhigh: "Très élevé",
      max: "Maximum"
    },
    status: {
      working: "En cours",
      more: "Prêt pour la suite",
      save: "Prêt à enregistrer",
      stopped: "Arrêté",
      ended: "Terminé"
    },
    tokens: "<b>{{n}}</b> tokens jusqu'ici",
    cacheRead: "Plus {{n}} lus depuis le cache, non comptés",
    warn: "Cela peut consommer beaucoup de tokens. « Arrêter » conserve ce qui a été créé.",
    original: "Créé de zéro, dans l'esprit de votre idée. Il ne copie ni le logo, ni les visuels, ni l'apparence des personnages, ni les répliques d'aucune série.",
    fault: "{{part}} n'a pas passé la vérification.",
    save: "Enregistrer",
    saveUse: "Enregistrer et utiliser",
    share: "Partager en zip",
    saved: "Enregistré dans vos thèmes",
    savedUsed: "Enregistré, et votre bureau l'utilise maintenant",
    notSaved: "Non enregistré : {{error}}",
    zipSaved: "{{file}} enregistré",
    missing: "Pas encore prêt à enregistrer. Encore à venir : {{parts}}",
    listJoin: ", ",
    part: {
      floorPlan: "Plan des pièces",
      tilesProps: "Tuiles et accessoires",
      seats: "Places",
      cast: "Distribution",
      activities: "Activités",
      lines: "Répliques",
      dataShown: "Données affichées",
      look: "Apparence",
      none: "Une partie"
    },
    notSent: "Non envoyé : {{error}}",
    kind: {
      label: "Quoi créer",
      code: "Thème de code",
      own: "Éléments de bureau",
      codeHint: "Une page web écrite par votre agent, exécutée dans un bac verrouillé",
      ownHint: "Un thème fait d'un plan des pièces, de tuiles et de places sur Munder Difflin ou Star Hike"
    },
    lineSample: "Données d'exemple",
    lineReal: "Mon bureau",
    lineSampleHint: "L'aperçu montre des agents et des tâches inventés. Basculez pour voir votre propre bureau.",
    lineRealHint: "L'aperçu montre vos propres agents et tâches. Revenez aux données d'exemple.",
    nameLabel: "Nommez ce thème",
    codeEnded: {
      hung: "L'aperçu ne répondait plus, il a donc été arrêté. Il s'exécute à nouveau lorsque l'agent modifie un fichier.",
      crashed: "L'aperçu a planté. Il s'exécute à nouveau lorsque l'agent modifie un fichier.",
      memory: "L'aperçu utilisait trop de mémoire, il a donc été arrêté. Il s'exécute à nouveau lorsque l'agent modifie un fichier.",
      cpu: "L'aperçu utilisait trop de ressources de votre ordinateur, il a donc été arrêté. Il s'exécute à nouveau lorsque l'agent modifie un fichier.",
      load: "L'aperçu n'a pas pu charger index.html. Il s'exécute à nouveau lorsque l'agent modifie un fichier.",
      other: "L'aperçu n'a pas pu démarrer. Il s'exécute à nouveau lorsque l'agent modifie un fichier."
    },
    attach: {
      add: "Ajouter des images",
      hint: "Ajoutez des images pour l'agent : png, jpg, webp, gif ou svg, jusqu'à {{mb}} Mo chacune",
      remove: "Retirer {{name}}",
      "with": "Joint : {{names}}",
      type: "{{name}} n'a pas été ajouté : l'atelier prend les images png, jpg, webp, gif ou svg",
      size: "{{name}} n'a pas été ajouté : une image fait au plus {{mb}} Mo",
      count: "{{name}} n'a pas été ajouté : {{n}} images au plus par message"
    }
  },
  restore: {
    line: "Non démarrés : {{names}}",
    button: "Restaurer l'équipe"
  },
  home: {
    view: {
      title: "Vue d'accueil",
      lead: "Afficher le tableau au lieu du bureau : tokens, questions, agents actifs et tâches.",
      showTokens: "Afficher les tokens en haut",
      showFloor: "Afficher le bureau"
    },
    tk: {
      tokens: "Tokens",
      fastest: "Les plus rapides d'abord. Chaque case représente une minute.",
      today: "tokens aujourd'hui",
      todayShort: "auj.",
      h5: "5 heures",
      week: "Cette semaine",
      quiet: "Calmes en ce moment :",
      burning: "Consomment en ce moment",
      aMin: "par min",
      rowTip: "{{name}} : {{rate}} tokens par minute en ce moment, {{today}} aujourd'hui",
      noneBurning: "Aucun agent ne consomme de tokens en ce moment.",
      plan5h: "Limite de forfait la plus proche : {{engine}}, 5 heures",
      planWeek: "Limite de forfait la plus proche : {{engine}}, hebdomadaire",
      notRead: "Pas encore lu.",
      active: "Actifs maintenant",
      live: "En direct",
      noneWorking: "Aucun agent ne travaille en ce moment.",
      notWorking: "Ne travaillent pas :",
      needsYou_one: "a besoin de vous",
      needsYou_other: "ont besoin de vous",
      needsYou_many: "ont besoin de vous",
      waiting_one: "attend",
      waiting_other: "attendent",
      waiting_many: "attendent",
      idle_one: "inactif",
      idle_other: "inactifs",
      idle_many: "inactifs",
      top: "Tâches",
      allTasks: "Toutes les tâches",
      noTasks: "Aucune tâche en cours.",
      asks: "Demandez-moi",
      noAsks: "Rien ne vous attend.",
      answerTo: "Votre réponse à {{name}}",
      decline: "Refuser",
      answer: "Répondre",
      win: {
        today: "Aujourd'hui",
        "24h": "24 h",
        "48h": "48 h",
        "7d": "7 j",
        all: "Tout"
      },
      topSub: "En cours, les plus récemment modifiées d'abord",
      topSubBlocked: "En cours et bloquées, les plus récemment modifiées d'abord",
      newestFirst: "Les plus récentes d'abord",
      showFrom: "Afficher depuis",
      nowLabel: "Maintenant",
      stripLabel: "{{name}}, tokens de travail pour chacune des 14 dernières minutes, la plus ancienne d'abord : {{counts}}",
      cellTip_one: "{{from}} à {{to}} : {{n}} token",
      cellTip_other: "{{from}} à {{to}} : {{n}} tokens",
      cellTip_many: "{{from}} à {{to}} : {{n}} tokens",
      noReading: "{{from}} à {{to}} : aucune mesure",
      resetsMin_one: "réinitialisation dans {{count}} min",
      resetsMin_other: "réinitialisation dans {{count}} min",
      resetsMin_many: "réinitialisation dans {{count}} min",
      resetsHours: "réinitialisation dans {{h}} h {{m}} min",
      comma: ", ",
      age: {
        now: "à l'instant",
        min_one: "il y a {{count}} min",
        min_other: "il y a {{count}} min",
        min_many: "il y a {{count}} min",
        hour_one: "il y a {{count}} h",
        hour_other: "il y a {{count}} h",
        hour_many: "il y a {{count}} h",
        day_one: "il y a {{count}} jour",
        day_other: "il y a {{count}} jours",
        day_many: "il y a {{count}} jours"
      },
      sumWorking_one: "{{count}} au travail",
      sumWorking_other: "{{count}} au travail",
      sumWorking_many: "{{count}} au travail",
      sumWaiting_one: "{{count}} vous attend",
      sumWaiting_other: "{{count}} vous attendent",
      sumWaiting_many: "{{count}} vous attendent",
      sumTokens: "{{tokens}} tokens aujourd'hui",
      whichOffice: "Quel bureau",
      allOffices: "Tous les bureaux",
      temp: "Intérimaire",
      theAgent: "L'agent",
      gone: "Caduque",
      goneWords: "Cette question a changé ou a été fermée. Rien n'a été envoyé.",
      answered: "Répondu",
      answeredWords: "{{name}} a reçu votre réponse.",
      declined: "Refusé",
      declinedWords: "{{name}} est informé, avec votre motif : « {{reason}} »",
      notSent: "Non envoyé. Réessayez.",
      declineNeedsReason: "Écrivez un motif dans le champ pour refuser.",
      noTasksHere_one: "Rien de modifié sur cette période. {{count}} sous « Tout ».",
      noTasksHere_other: "Rien de modifié sur cette période. {{count}} sous « Tout ».",
      noTasksHere_many: "Rien de modifié sur cette période. {{count}} sous « Tout ».",
      noAsksHere_one: "Rien sur cette période. {{count}} question plus ancienne se trouve sous « Tout ».",
      noAsksHere_other: "Rien sur cette période. {{count}} questions plus anciennes se trouvent sous « Tout ».",
      noAsksHere_many: "Rien sur cette période. {{count}} questions plus anciennes se trouvent sous « Tout ».",
      axisFrom: "il y a 14 min",
      axisNow: "maintenant",
      sent: "Envoyé",
      stillHeld: "Toujours retenu",
      sendAnyway: "Envoyer quand même",
      addKey: "Ajouter une clé",
      boxWords_one: "{{count}} message attend {{name}}. Il sera saisi dès que {{name}} sera libre.",
      boxWords_other: "{{count}} messages attendent {{name}}. Ils seront saisis dès que {{name}} sera libre.",
      boxWords_many: "{{count}} messages attendent {{name}}. Ils seront saisis dès que {{name}} sera libre.",
      keyWords: "{{label}} a besoin d'une clé.",
      aConnection: "Une connexion"
    },
    status: {
      asleep: "En veille",
      waking: "Réveil en cours",
      unreachable: "Injoignable"
    },
    chip: {
      orchestrator: "Orchestrateur"
    },
    floor: {
      settings: "Simulation",
      emptyTitle: "Aucun agent pour l'instant",
      emptyBody: "Ajoutez votre orchestrateur et il entrera ici.",
      joining: "Vos collègues arrivent bientôt",
      addAgent: "Ajouter un agent",
      noDrawTitle: "Le bureau n'a pas pu être dessiné sur cet ordinateur",
      noDrawBody: "Vos agents travaillent toujours. Voici ce qu'ils font.",
      fallback: "{{name}} n'a pas pu être dessiné, Munder Difflin est donc affiché.",
      fallbackNoName: "Votre thème n'a pas pu être dessiné, Munder Difflin est donc affiché.",
      yourTheme: "Votre thème",
      fallbackOpen: "Ouvrir les paramètres du thème",
      tagHint: "Cliquer pour envoyer un message",
      open: "Ouvrir"
    },
    to: {
      label: "À",
      search: "Rechercher des agents",
      orchestrators: "Orchestrateurs",
      agents: "Agents",
      thisOffice: "Ce bureau",
      cloudOffice: "Cloud Office",
      none: "Aucun agent ne porte ce nom.",
      hintOrch: "{{name}} confie le travail au bon agent.",
      hintAgent: "Va directement à {{name}}. {{orch}} n'est pas prévenu.",
      hintCloud: "Va à votre Cloud Office. Rien ne change dans ce bureau.",
      back: "Retour à {{name}}"
    },
    cloud: {
      asleep: "Votre Cloud Office est en veille. Réveillez-le pour envoyer ceci.",
      wake: "Réveiller",
      waking: "Réveil de votre Cloud Office. Vous pouvez continuer à écrire."
    },
    input: {
      placeholder: "Message à {{name}}. Enter pour envoyer, Shift Enter pour un retour à la ligne.",
      steerPlaceholder: "Réorienter {{name}}. Pris en compte au prochain tour.",
      hideChat: "Masquer la discussion",
      showChat: "Afficher la discussion",
      showChatUnread: "Afficher la discussion, nouvelle réponse",
      attach: "Joindre des fichiers",
      dictate: "Dicter",
      recording: "Enregistrement. Relâchez Option pour arrêter.",
      transcribing: "Transcription",
      removeFile: "Retirer la pièce jointe",
      deliversIdle: "remis dès qu'il est inactif",
      lands: "arrive au prochain tour",
      send: "Envoyer",
      steer: "Réorienter",
      modeLabel: "Comment le message parvient à l'agent"
    },
    rcpt: {
      queued: "En attente pour {{name}}",
      behind: "Attend que {{name}} prenne votre message précédent",
      draft: "Attend que vous envoyiez ou effaciez votre texte dans le terminal de {{name}}",
      question: "Attend que vous répondiez à la question de {{name}}",
      asleep: "Attend que votre Cloud Office se réveille",
      sendNow: "Envoyer maintenant",
      remove: "Retirer",
      sent: "Envoyé à {{name}}",
      failed: "Non remis à {{name}}",
      has: "{{name}} l'a reçu",
      working: "{{name}} y travaille",
      done: "{{name}} a fini d'y travailler",
      replied: "{{name}} a répondu",
      steered: "{{name}} réorienté",
      cloud: "Envoyé à {{name}} dans votre Cloud Office",
      open: "Ouvrir {{name}}",
      dismiss: "Masquer"
    },
    picker: {
      appearance: "Apparence",
      moreThemes: "Plus de simulations",
      edit: "Modifier",
      editName: "Modifier {{name}}",
      create: "Créer le vôtre",
      createLead: "Dites ce que vous voulez ; un agent le crée",
      back: "Revenir au bureau en création",
      backLead: "La discussion et l'aperçu sont tels que vous les avez laissés",
      like: "Comme {{name}}, mais "
    },
    theme: {
      title: "Simulation",
      forOffice: "Les simulations ne consomment pas de tokens.",
      close: "Fermer",
      choose: "Choisir un thème",
      inUse: "Utilisé",
      showing: "Affiché",
      damaged: "Impossible à dessiner",
      by: "Créé par {{name}}",
      imported: "Importé",
      office: "Le bureau d'origine",
      starhike: "La passerelle du vaisseau",
      minimal: "Tokens, questions et tâches sur un seul tableau",
      keeps: "Chaque agent reste. Noms, mémoire et travail sont identiques. Seule l'apparence a changé.",
      more: "Plus d'options pour {{name}}",
      rename: "Renommer",
      "delete": "Supprimer",
      credits: "Crédits graphiques",
      creditsLine: "Crédits graphiques : graphismes de Munder Difflin par <office>{{office}}</office>. Graphismes de Star Hike par <star>{{star}}</star>.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "Minimal"
    },
    ask: {
      title: "Demander à un agent de le personnaliser",
      lead: "L'agent travaille sur une copie. Votre bureau ne change pas tant que vous n'enregistrez pas.",
      who: "Agent",
      placeholder: "Dites ce que vous voulez. Par exemple : une équipe de nuit, des murs bleu foncé, des lampes chaleureuses.",
      btn: "Demander à {{name}}",
      working: "{{name}} travaille sur une copie de {{theme}}.",
      stop: "Arrêter",
      ready: "{{name}} a un brouillon : {{theme}}.",
      preview: "Aperçu dans le bureau",
      noChange: "{{name}} n'a pas encore modifié le thème. Si une question vous a été posée, répondez dans la Boîte de réception.",
      failed: "Le brouillon de {{name}} n'a pas passé les vérifications. Votre bureau n'a pas changé.",
      again: "Redemander"
    },
    chipw: {
      waiting: "En attente",
      working: "En cours",
      ready: "Prêt",
      failed: "Échec"
    },
    share: {
      title: "Partager et importer",
      btn: "Partager en zip",
      "import": "Importer un zip",
      note: "Un thème ne contient que l'apparence. Jamais vos agents, leur mémoire, vos messages, sessions, clés ou fichiers de projet.",
      builtin: "{{theme}} est fourni avec l'application, tout le monde l'a donc. Personnalisez-le et enregistrez-le, vous pourrez alors partager le vôtre.",
      dlgTitle: "Partager {{theme}}",
      inHead: "Dans le zip",
      "in": "Sa disposition, ses couleurs et les images créées pour ce thème",
      outHead: "Pas dans le zip",
      out: "Agents, mémoire, messages, sessions, clés, noms de vraies personnes et fichiers de projet",
      art: "Les graphismes de {{base}} restent aussi en dehors. La personne qui l'importe utilise la copie de sa propre application.",
      artOwn: "Ses graphismes lui sont propres, créés pour ce bureau. Aucun graphisme de l'application n'y figure.",
      save: "Enregistrer le zip",
      saved: "{{file}} enregistré",
      showFile: "Afficher le fichier"
    },
    btn: {
      cancel: "Annuler"
    },
    prev: {
      chip: "Aperçu",
      draft: "{{name}}. Rien n'est encore enregistré.",
      changes: "Demander des modifications",
      discard: "Abandonner",
      save: "Enregistrer le thème",
      use: "Utiliser ce thème"
    },
    save: {
      title: "Enregistrer ce thème",
      name: "Nom",
      btn: "Enregistrer et utiliser",
      line: "Il rejoint vos thèmes sur cet ordinateur. Vos agents restent tels quels.",
      done: "{{name}} : enregistré"
    },
    del: {
      title: "Supprimer {{name}} ?",
      body: "Cela supprime le thème de cet ordinateur. Vos agents et leur travail ne sont pas touchés. S'il est utilisé, {{base}} prend sa place."
    },
    imp: {
      title: "Importer {{theme}}",
      ok1: "Données uniquement. Aucun script ni page web.",
      ok2: "Fichiers : {{n}}, tous des images et des données, tous dans leur propre dossier.",
      ok3: "Taille : {{size}}, sous la limite.",
      ok4: "Ne contient qu'une apparence. Aucun agent, mémoire, message ni clé.",
      base: "Utilise {{base}} de votre application.",
      says: "Son fichier indique qu'il a été créé par {{who}}. L'application ne peut pas le confirmer.",
      own: "Un bureau à part entière : son propre plan des pièces et ses propres graphismes. Aucun graphisme de l'application n'y figure.",
      credit: "Œuvre originale inspirée de {{idea}}. Ni réalisée avec ses ayants droit, ni approuvée par eux.",
      preview: "Aperçu dans le bureau"
    },
    ref: {
      title: "Non importé",
      chip: "Refusé",
      nothing: "Rien n'a été ajouté à votre bureau.",
      script: "{{file}} contient un script ou une page web. Les thèmes ne contiennent que des données.",
      big: "{{file}} est trop volumineux pour un thème.",
      many: "{{file}} contient trop de fichiers pour un thème.",
      type: "{{file}} contient un type de fichier que les thèmes ne peuvent pas utiliser.",
      path: "{{file}} contient un fichier qui pointe hors de son propre dossier.",
      svg: "{{file}} contient une image SVG. Les thèmes utilisent le PNG.",
      "private": "{{file}} contient plus qu'une apparence, comme de la mémoire, des sessions ou des clés.",
      newer: "{{file}} a été créé pour une version plus récente de l'application. Mettez-la à jour, puis réessayez.",
      broken: "{{file}} n'est pas un thème, ou son manifest.json est illisible.",
      other: "Choisir un autre fichier",
      art: "{{file}} contient une carte, un tileset ou des graphismes de l'application, recolorés ou non. Un thème ne contient que des images créées pour lui.",
      named: "{{name}}",
      thisFile: "Ce fichier"
    }
  },
  projects: {
    local: {
      notFound: "Ce fichier n'est plus dans ce dossier.",
      notListed: "Impossible de lire ce dossier."
    },
    editor: {
      fellBack: "{{editor}} ne s'est pas ouvert, l'éditeur de texte du système a donc ouvert le fichier."
    },
    menu: {
      openHint: {
        ide: "Dans {{ide}}"
      },
      cloud: {
        showCopy: {
          other: "Afficher la copie dans son dossier",
          win32: "Afficher la copie dans l'Explorateur",
          darwin: "Afficher la copie dans le Finder"
        },
        open: "Ouvrir une copie en lecture seule"
      },
      local: {
        open: "Ouvrir"
      }
    },
    button: {
      tryAgain: "Réessayer"
    },
    file: {
      notFetched: {
        text: "Le Cloud Office n'a pas répondu.",
        word: "Récupération impossible"
      },
      readOnly: "Copie en lecture seule ouverte. Elle ne peut pas être modifiée d'ici.",
      fetching: "Récupération"
    },
    files: {
      truncated: "Ce dossier contient plus d'éléments que cette liste n'en affiche.",
      badRequest: "Impossible d'ouvrir ce fichier.",
      notFoundButton: "Afficher le dossier tel qu'il est maintenant",
      notFound: "Ce fichier n'est plus dans le Cloud Office.",
      tooLarge: "Ce fichier dépasse 50 Mo, il est trop volumineux pour être ouvert d'ici.",
      details: "Détails",
      notListed: "Impossible de lire les fichiers de ce projet.",
      folderGone: "Ce dossier n'est plus dans le Cloud Office.",
      notSupported: "Votre Cloud Office utilise une version plus ancienne qui ne peut pas lister les fichiers de projet."
    },
    cloud: {
      unreachableFirst: "Impossible de joindre votre Cloud Office : ses fichiers ne pourront pas être affichés tant qu'il ne sera pas de retour.",
      unreachable: "Impossible de joindre votre Cloud Office. Ses fichiers datent de {{time}} et ne pourront pas être ouverts tant qu'il ne sera pas de retour."
    },
    screen: {
      showCopies: {
        other: "Afficher les copies dans le dossier",
        win32: "Afficher les copies dans l'Explorateur",
        darwin: "Afficher les copies dans le Finder"
      },
      columns: {
        changed: "Modifié",
        name: "Nom"
      },
      cloudPath: "Dans votre Cloud Office : {{path}}",
      office: {
        here: "Bureau local",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "Aucun projet pour l'instant.",
      body: "Un projet apparaît ici dès qu'un agent travaille dans un dossier. Ajoutez un agent et choisissez son dossier.",
      bodyCloud: "Un projet apparaît ici dès que ce bureau a un dossier de projet. Ajoutez un agent pour y travailler."
    },
    officeFiles: {
      name: "Fichiers du bureau",
      hint: "En créant un agent, ajoutez un nom de projet pour le voir ici.",
      line: "Tout ce qui se trouve dans ce bureau"
    },
    disk: {
      line: "{{free}} libres sur {{total}}",
      low: "Espace disque faible",
      lowTip: "Moins de {{min}} libres, ou moins d'un dixième du disque. Une fois le disque plein, les agents ne peuvent plus enregistrer de fichiers."
    },
    home: {
      open: "Tous les projets et l'espace disque",
      title: "Projets",
      refresh: "Actualiser",
      disk: "Disque",
      used: "{{size}} dans les projets",
      atLeast: "au moins {{size}}",
      sizeUnknown: "Taille inconnue",
      git: "Git",
      noGit: "Pas de Git",
      own: "Dossier personnel de {{name}}",
      ownName: "Dossier de {{name}}",
      ownNameUnknown: "Dossier d'un agent",
      noAgent: "Aucun agent ne travaille ici pour l'instant",
      asleep: "Votre {{office}} est en veille. Réveillez-le pour voir ses projets et son disque.",
      older: "Les tailles s'affichent une fois votre {{office}} mis à jour. Ses projets sont listés ci-dessous.",
      empty: "Aucun projet pour l'instant. Ajoutez un agent et donnez-lui un nom de projet.",
      unread: "Le disque n'a pas pu être lu pour le moment."
    },
    title: "Projets"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "Avec votre propre forfait ChatGPT",
        claude: "Avec votre propre forfait Claude",
        antigravity: "Avec votre propre compte Google",
        grok: "Avec votre propre forfait Grok",
        opencode: "Avec le fournisseur que vous y utilisez"
      }
    },
    runsOn: "S'exécute sur",
    title: {
      cloud: "Ajouter un agent à votre Cloud Office",
      local: "Ajouter un agent à votre bureau local"
    }
  },
  support: {
    copied: "Copié : {{address}}.",
    notCopied: "Copie impossible. L'adresse est {{address}}.",
    button: "Nous écrire",
    emailUs: "Écrivez-nous.",
    ifSame: "Si le message reste le même, écrivez-nous.",
    ifNotHave: "Si vous ne l'avez pas, écrivez-nous.",
    turnBackOn: "Écrivez-nous pour le réactiver.",
    toDelete: "Pour le faire supprimer, écrivez-nous."
  },
  tokenLimit: {
    title: "Limites de tokens",
    hint: "Choisissez une période et un plafond, pour tout le bureau et pour chaque agent. Sont comptés les tokens envoyés et reçus par le travail d'un agent ; le contexte que le modèle relit depuis son cache n'est pas compté. Au-delà d'une limite, le disjoncteur intervient s'il est activé : pour la limite propre d'un agent, sur cet agent, et pour le bureau, sur l'agent qui a le plus consommé. Tout se rétablit au début de la période suivante. Vide signifie aucune limite.",
    office: "Tout le bureau",
    officeName: "tout le bureau",
    agentLabel: "Limite de tokens",
    agentHint: "Tokens que cet agent peut utiliser sur la période. Au-delà, le disjoncteur intervient. Vide signifie aucune limite.",
    period: {
      "5h": "Toutes les 5 heures",
      day: "Par jour",
      week: "Par semaine",
      month: "Par mois"
    },
    span: {
      "5h": "sur les 5 dernières heures",
      day: "aujourd'hui",
      week: "cette semaine",
      month: "ce mois-ci"
    },
    usedOf: "{{used}} sur {{cap}} {{span}}",
    usedNoLimit: "{{used}} utilisés {{span}}, aucune limite",
    resets: "Recommence le {{when}}",
    noLimit: "Aucune limite",
    badCap: "Saisissez un nombre de tokens, ou laissez vide pour aucune limite.",
    periodFor: "Période de la limite de tokens pour {{name}}",
    capFor: "Limite de tokens pour {{name}}"
  },
  agents: {
    last: "dernier",
    now: "maintenant",
    orchestrator: "orchestrateur",
    stat: {
      agents: "Agents",
      live: "{{live}} en direct",
      breaker: "Disjoncteur",
      budget: "Budget du jour",
      messagesToday: "messages aujourd'hui",
      noCap: "aucun plafond défini",
      ofCap: "sur {{cap}}",
      questions: "questions",
      routed: "Acheminés aujourd'hui",
      taskLine: "en cours · {{blocked}} bloquées · {{todo}} à faire",
      tasks: "Tâches",
      waiting: "En attente de vous"
    },
    summary: "{{count}} agents · {{live}} en direct",
    attach: "Joindre un fichier",
    attachAny: "Joindre des fichiers ou des dossiers",
    attachFolder: "Joindre un dossier",
    attachNotSent: "Rien n'a été envoyé. Les fichiers joints ne sont pas parvenus au bureau ({{why}}). Votre message est toujours là.",
    attachWhy: {
      tooMany_one: "1 fichier, et un message en accepte {{max}} au maximum",
      tooMany_other: "{{count}} fichiers, et un message en accepte {{max}} au maximum",
      tooMany_many: "{{count}} fichiers, et un message en accepte {{max}} au maximum",
      unreachable: "le bureau n'a pas répondu",
      gone: "{{file}} n'existe plus",
      folder: "{{file}} est un dossier, et les dossiers ne peuvent pas être envoyés à un bureau",
      notFile: "{{file}} n'est pas un fichier ordinaire",
      tooBig: "{{file}} dépasse {{max}} Mo"
    },
    budgetLine: "budget {{spend}} sur {{cap}}",
    level: {
      constrained: "limité",
      healthy: "sain",
      steering: "recadré",
      stopped: "arrêté"
    },
    prompt: "Dites quelque chose à {{name}}. Enter pour envoyer, ⌘↵ ouvre son écran.",
    send: "Envoyer",
    agentCount_one: "1 agent",
    agentCount_other: "{{count}} agents",
    agentCount_many: "{{count}} agents",
    tempCount_one: "1 intérimaire",
    tempCount_other: "{{count}} intérimaires",
    tempCount_many: "{{count}} intérimaires",
    search: "Rechercher des agents",
    godFailed: "Non démarré",
    godStarting: "Démarrage",
    godFailedHint: "L'orchestrateur n'a pas démarré. Vérifiez le moteur dans Paramètres.",
    godStartingHint: "{{name}} démarre. Les premières nouvelles arrivent dans un instant.",
    doingBlocked: "en cours · {{blocked}} bloquées",
    question: "question",
    openTasks: "Ouvrir les tâches",
    openAsks: "Ouvrir les questions dans la Boîte de réception",
    fresh: "Nouveau, aucune activité pour l'instant.",
    freshHint: "L'orchestrateur lui confie la première tâche, ou écrivez-lui directement.",
    context: "ctx",
    tokensTitle: "Tokens de cette session",
    promptBtn: "Écrire",
    promptTitle: "Ouvrir {{name}} avec la zone de saisie prête",
    ctxOf: "ctx {{pct}} % de {{cap}}",
    addTicket: "Ajouter un ticket",
    addTicketTitle: "Donner du travail à {{name}}",
    terminalTail: "Terminal",
    newTicketTitle: "Nouveau ticket pour {{name}}",
    ticketTitleLabel: "Titre",
    ticketTitlePlaceholder: "Ce qu'il faut faire, en une ligne",
    ticketDetailLabel: "Détails",
    ticketDetailHint: "Facultatif. Tout ce que l'agent ne peut pas deviner seul.",
    ticketDetailPlaceholder: "Contexte, contraintes, à quoi ressemble « terminé »",
    ticketWhat: "Cela crée une carte sur le tableau des tâches, l'attribue à {{name}} et envoie à {{name}} un message à ce sujet. Si la carte ne peut pas être créée, rien n'est envoyé.",
    ticketCreate: "Créer et envoyer",
    ticketMade: "Carte créée et envoyée à {{name}}",
    ticketFailed: "Impossible de créer la carte. Rien n'a été envoyé.",
    ticketBrief: "La nouvelle carte {{id}} vous est attribuée : {{title}}",
    ticketBriefEnd: "La carte est sur le tableau des tâches. Passez son statut à terminé et indiquez son résultat une fois le travail fini.",
    cliDefault: "Par défaut (CLI)",
    contextTitle: "Fenêtre de contexte pleine à {{pct}} %",
    crashed: "Cet agent a planté.",
    stopped: "Cet agent s'est arrêté.",
    neverStarted: "Jamais démarré ici. Il vient de votre Cloud Office.",
    finished: "A terminé sa tâche.",
    crashedFailed: "Impossible de redémarrer {{name}} : {{error}}",
    noteAdd: "Ajouter une note",
    noteEdit: "Modifier la note",
    notePlaceholder: "Note personnelle"
  },
  live: "en direct",
  tour: {
    back: "Retour",
    next: "Suivant",
    done: "Terminé",
    position: "{{n}} sur {{total}}",
    newsTitle: "Nouveautés de {{version}}",
    fullNotes: "Lire toutes les notes de version",
    v2: {
      skipStep: "Passer cette étape",
      skipAll: "Tout passer",
      start: "Commencer la visite",
      putInBox: "Le mettre dans le champ",
      copy: "Copier",
      copied: "Copié",
      welcome: {
        title: "Bienvenue dans Munder Difflin",
        body: "Munder Difflin fait tourner un bureau d’agents IA sur votre ordinateur. Vous leur confiez du travail en mots simples ; ils le planifient, le font et vous en rendent compte. Il fonctionne avec Claude Code, Codex, Gemini CLI, Cursor, Copilot et d’autres, avec les abonnements que vous avez déjà. Vos collègues arrivent pendant que vous lisez."
      },
      mode: {
        title: "Vous commencez en Pro",
        body: "Pro est le bureau complet, et tout le monde commence ici. Il est gratuit chaque mois jusqu’à une limite de tokens, et « Profil » montre ce qu’il reste. Classic, le bureau en pixels, est à un clic avec ce bouton.",
        bodyPaid: "Pro est le bureau complet, et tout le monde commence ici. Votre licence n’a pas de limite mensuelle. Classic, le bureau en pixels, est à un clic avec ce bouton."
      },
      home: {
        title: "« Accueil » est votre bureau",
        body: "Chaque agent est assis à son bureau ici, avec un champ en dessous pour écrire à n’importe lequel d’entre eux. Vous préférez les chiffres ? Le thème {{minimal}} montre qui travaille, les tokens, les questions et les tâches à la place des bureaux."
      },
      work: {
        title: "Tâches, Boîte de réception et Automatisations",
        body: "« Tâches » contient les cartes sur lesquelles travaillent vos agents. « Boîte de réception » contient leurs messages et « Demandez-moi », les questions qui vous attendent. « Automatisations » lance du travail selon un horaire, ou quand un webhook l’appelle."
      },
      agents: {
        title: "Vos agents",
        body: "« Bureau principal » liste les agents de cet ordinateur, {{godName}} en premier. {{godName}} est votre orchestrateur : il répartit le travail, et les agents lancent des intérimaires, des aides de courte durée, pour une tâche chacun. « Ajouter un agent » en crée un à la main, de zéro ou à partir d’un modèle. Vous n’en avez pas besoin maintenant : {{godName}} peut mettre en place vos premiers agents."
      },
      prompt: {
        title: "Envoyez-le à {{godName}}",
        body: "Ce prompt est construit à partir de vos réponses. {{godName}} ajoute les agents, donne à chacun ses règles, lance des intérimaires pour la mise en place, crée le résumé quotidien et vous pose la question dans « Demandez-moi ». Mettez-le dans le champ, lisez-le, puis cliquez sur « Envoyer ».",
        head: "Mets en place un petit bureau pour moi : au plus 3 agents tirés de nos modèles d’agents, et un résumé quotidien.",
        work: "Mon travail : {{work}}.",
        line: "Avec mes mots : {{line}}",
        agents: "1. Agents. Ajoute-les comme agents permanents, une demande d’embauche chacun, sur le moteur sur lequel tu tournes. Reprends chaque nom et chaque rôle mot pour mot dans agent-templates.json, et utilise l’objectif et les capacités donnés ici. N’en ajoute aucun autre.",
        agentsChoose: "1. Agents. Choisis au plus 3 modèles d’agents dans agent-templates.json qui correspondent à mon travail, et ajoute-les comme agents permanents, une demande d’embauche chacun, sur le moteur sur lequel tu tournes. Reprends chaque nom et chaque rôle mot pour mot, et écris pour chacun un objectif d’une ligne pour mon travail. N’en ajoute aucun autre.",
        agent: "- {{name}} (modèle {{id}}). Objectif : {{goal}}",
        goodAt: "Points forts : {{list}}.",
        mcp: "Serveurs MCP : {{list}}.",
        skills: "Compétences : {{list}}.",
        connections: "Connexions utilisées : {{list}}.",
        waits: "Si une demande n’avance pas, « Peut ajouter des agents permanents de lui-même » est désactivé. Demande-moi de l’activer dans ton onglet « Configuration », et ne les ajoute pas d’une autre façon.",
        rules: "2. Règles. Envoie à chaque nouvel agent un message lui demandant de garder ceci sous le titre Rules de son memory.md : « Fais d’abord un brouillon. Demande-moi avant que quoi que ce soit ne quitte cet ordinateur : un envoi, une publication, un paiement ou une suppression. »",
        setup: "3. Mise en place. Confie les installations et le reste de la mise en place à des intérimaires, et ne m’attends pas pour ça. Ce que l’app me laisse à approuver, comme un serveur qui a besoin d’une clé, reste pour moi : liste-le au point 5, et ne le mets pas en place d’une autre façon.",
        summary: "4. Résumé. Crée une automatisation adressée à toi qui tourne chaque jour à {{time}}, à mon heure. À chaque exécution, écris-moi un court résumé de mon bureau : ce que mes agents ont terminé depuis la dernière exécution, et ce qui m’attend. {{deliver}}",
        time8: "8:00 du matin",
        time18: "18:00 du soir",
        mail: "Envoie-le-moi par e-mail à {{email}} depuis mon Gmail.",
        mailNo: "Envoie-le-moi par e-mail depuis mon Gmail. Tu n’as pas encore mon adresse, alors demande-la-moi au point 5.",
        fallback: "Vérifie d’abord quelles connexions tu peux utiliser. Si Gmail n’est pas connecté, utilise une autre connexion qui m’atteint, comme Slack. S’il n’y en a aucune, garde chaque résumé dans ta propre conversation, pour que je puisse le lire ici, et au point 5 dis-moi comment connecter Gmail dans « Intégrations ».",
        inApp: "Garde chaque résumé dans ta propre conversation, pour que je puisse le lire ici. Ne l’envoie pas par e-mail.",
        ask: "5. Demande-moi. Une fois la mise en place faite, pose-moi une question pour l’humain, pour qu’elle arrive dans mon « Demandez-moi » : quels agents tu as ajoutés et ce que chacun fera, ce qui m’attend (connexions, clés, approbations), et quand et où arrive le résumé.",
        undo: "Si tu ne peux pas terminer, défais ce que tu as créé : supprime l’automatisation et toute demande encore en attente, et dis-moi pourquoi. Tu ne peux pas retirer un agent une fois ajouté, alors nomme chacun d’eux et je m’occupe de son archivage depuis ses détails.",
        waitBody: "{{godName}} est encore en train d’arriver. Cette étape continue d’elle-même dès qu’il est là, ou passez-la ; « Revoir la visite guidée » dans « Aide » la fait revenir."
      },
      running: {
        title: "{{godName}} s’en occupe",
        body: "Vos nouveaux agents apparaissent ici à mesure que {{godName}} les ajoute, et chaque ajout figure dans votre « Boîte de réception ». Une fois terminé, {{godName}} vous pose la question dans « Demandez-moi ». Continuez ; il continue de travailler."
      },
      views: {
        title: "Tout sur cet agent",
        body: "« Boîte de réception » contient ses messages et ses questions pour vous. « Tâches » contient ses cartes, « Terminal » le montre au travail en direct, et « Historique » garde ce qu’il a fait avant.",
        godBody: "Voici l’écran de {{godName}}. « Terminal » le montre au travail en direct, « Messages » contient ce qui passe entre vos agents, et « Tableau » est le plan qu’il tient.",
        plainBody: "Chaque agent a son propre écran : ouvrez-le depuis la barre latérale pour voir ses messages, ses cartes et son travail en direct."
      },
      ide: {
        title: "L’IDE",
        body: "IDE ouvre le dossier dans lequel travaille cet agent, dans l’app, pour que vous puissiez lire et modifier ce qu’il a fait. {{chord}} l’ouvre de partout.",
        godBody: "IDE ouvre votre espace de travail dans l’app, pour que vous puissiez lire et modifier ce que vos agents ont fait. {{chord}} l’ouvre de partout.",
        plainBody: "L’IDE ouvre votre espace de travail dans l’app, pour que vous puissiez lire et modifier ce que vos agents ont fait. {{chord}} l’ouvre de partout."
      },
      talk: {
        title: "Parlez à {{godName}}",
        body: "« Parler » est une conversation vocale avec votre orchestrateur. Il utilise votre clé OpenAI API, qui reste sur cet ordinateur. Chaque champ de message a aussi un micro pour la dictée.",
        plainBody: "Quand {{godName}} est prêt, « Parler » sur son écran vous permet de lui parler. Il utilise votre clé OpenAI API, qui reste sur cet ordinateur."
      },
      settings: {
        title: "Les réglages que vous utiliserez",
        body: "« Général » contient votre langue et vos notifications, « Agents et modèles » le modèle par défaut, et « Autonomie et budgets » si les agents agissent sans demander. Les clés et les connexions, Gmail compris, sont dans « Intégrations »."
      },
      limits: {
        title: "Vos limites d’utilisation",
        body: "La ligne Munder Difflin est votre mois Pro gratuit : les tokens utilisés ce mois par tous vos agents (entrée, sortie, écritures et lectures en cache) face à la limite du mois, et le jour où elle repart à zéro. Elle passe à l’orange à 80 % et au rouge à la limite, où « Passer à PRO » lève la limite. Les lignes en dessous sont les limites propres à chaque moteur, telles que son fournisseur les donne, et l’heure où chacune repart.",
        paidBody: "Les limites d’utilisation propres à chaque moteur, telles que son fournisseur les donne, et l’heure où chacune repart. Votre licence n’a pas de limite mensuelle Munder Difflin, il n’y a donc pas de ligne pour le mois gratuit."
      },
      customise: {
        title: "Personnalisez votre bureau",
        body: "Choisissez l’apparence de votre bureau : {{minimal}}, Munder Difflin, Star Hike ou un thème que vous avez enregistré. Ou cliquez sur « Créer le vôtre » et dites ce que vous voulez ; un agent le construit avec vous, et rien ne change avant que vous enregistriez. Relancez cette visite quand vous voulez depuis « Aide ».",
        plainBody: "Choisissez l’apparence de votre bureau : {{minimal}}, Munder Difflin, Star Hike ou un thème que vous avez enregistré. Dès qu’un agent est prêt, « Créer le vôtre » ici permet à l’un d’eux de construire un nouveau bureau avec vous. Relancez cette visite quand vous voulez depuis « Aide »."
      },
      capabilities: {
        title: "Capacités",
        body: "« Capacités », c’est ce que vos agents peuvent atteindre : serveurs MCP, compétences, plugins et outils. « Place de marché » est un catalogue que nous vérifions à chaque version, et « Installés » est ce qui se trouve sur cet ordinateur. Chaque agent montre les siennes dans « Afficher les détails »."
      },
      templates: {
        title: "Modèles d'agents",
        body: "Un modèle est un agent prêt à l’emploi : un rôle, un objectif, les règles qu’il suit et les capacités dont il a besoin. Créez ici un agent à partir d’un modèle, ou laissez {{godName}} en choisir et les ajouter pour vous dans un instant."
      },
      about: {
        title: "Sur quoi travaillez-vous ?",
        body: "En quelques clics, {{godName}} met en place un petit bureau adapté. Vos réponses servent seulement à remplir le prompt que vous lirez et enverrez ensuite ; rien ne nous est envoyé.",
        q: "Sur quoi travaillez-vous surtout ?",
        line: "Quelque chose à ajouter ? Facultatif",
        linePlaceholder: "Une ligne, par exemple : une boutique de thé sur Shopify, nous sommes deux"
      },
      kind: {
        software: "Logiciel",
        marketing: "Marketing et contenu",
        sales: "Ventes et clients",
        company: "Diriger une entreprise",
        store: "Une boutique en ligne",
        research: "Recherche et données",
        other: "Autre chose"
      },
      team: {
        title: "Choisissez vos premiers agents",
        body: "{{godName}} les ajoute à partir des modèles d’agents, chacun avec les capacités que nomme son modèle, et met en place un résumé quotidien pour vous.",
        q: "Jusqu’à 3 agents",
        picked: "{{n}} sur 3",
        hint: "Chacun est un modèle d’agent de « Capacités ». N’en choisissez aucun et {{godName}} choisit.",
        summary: "Résumé quotidien",
        byEmail: "Par e-mail",
        inApp: "Ici, dans l’app",
        at: "Chaque jour à",
        to: "À {{email}}, l’adresse avec laquelle vous vous êtes connecté.",
        emailPlaceholder: "Votre e-mail, facultatif",
        lasting: "{{godName}} peut ajouter ces agents de lui-même",
        lastingHint: "Envoyer le prompt active « Peut ajouter des agents permanents de lui-même ». Désactivez-le quand vous voulez dans « Configuration » de {{godName}}.",
        choose: "Laisser {{godName}} choisir"
      },
      waiting: "En attente de {{godName}}",
      lastingOn: "{{godName}} peut maintenant ajouter des agents de lui-même. Désactivez-le dans sa « Configuration ».",
      rules: {
        title: "Ses règles",
        body: "« Rôle » dit ce dont cet agent est responsable et ce qu’il doit vous demander d’abord ; « Objectif » dit à quoi ressemble le travail fini. Les deux s’enregistrent pendant que vous tapez. Pour une règle qui tient toujours, dites-lui « Fais-en une règle : … » et il la garde dans sa mémoire, d’où elle n’est jamais retirée.",
        godBody: "Voici les règles de {{godName}} : s’il peut lancer des intérimaires et ajouter des agents de lui-même. Les règles propres à chaque agent sont son rôle, dans « Afficher les détails ». Pour une règle qui tient toujours, dites à n’importe quel agent « Fais-en une règle : … ».",
        plainBody: "« Afficher les détails » de chaque agent contient son rôle : ce dont il est responsable et ce qu’il doit vous demander d’abord. Pour une règle qui tient toujours, dites à un agent « Fais-en une règle : … » et il la garde dans sa mémoire."
      },
      turnOff: "Désactiver"
    },
    news: {
      v058: {
        c1: {
          title: "Votre bureau s'ouvre en premier",
          body: "Vous voyez chaque agent à son poste, et un champ en dessous pour écrire à n'importe lequel d'entre eux."
        },
        c2: {
          title: "Ou restez Minimal",
          body: "Minimal est désormais un des thèmes. Il montre sur quoi travaille chaque agent et ce qu'il dépense, minute par minute.",
          bodyPlain: "Minimal se trouve dans le bouton Thème de la barre du haut, à droite de vos limites, avec le travail et les tokens de chaque agent, minute par minute."
        },
        c3: {
          title: "Un bureau dans le cloud",
          body: "Activez un Cloud Office et ses agents continuent de travailler quand votre ordinateur est fermé."
        },
        c4: {
          title: "Faites du bureau le vôtre",
          body: "Demandez un thème de bureau à un agent. Il exécute son propre code dans un bac isolé, sans internet, et vous pouvez l'exporter en fichier."
        },
        c5: {
          title: "Voyez vos limites avant de les atteindre",
          body: "L'utilisation de chaque moteur se trouve dans la barre du haut, et un clic affiche les heures de réinitialisation."
        }
      }
    }
  },
  help: {
    title: "Aide",
    replay: "Revoir la visite guidée"
  },
  menu: {
    settings: "Paramètres",
    theme: "Thème",
    updates: "Version et mises à jour",
    profile: "Profil",
    billing: "Abonnement et facturation",
    license: "Clé de licence",
    signOut: "Se déconnecter",
    signOutConfirm: "Appuyez à nouveau pour vous déconnecter",
    switchToTeams: "Passer à Teams",
    leaveTeam: "Configurer plutôt en solo",
    leaveTeamHasMates: "Il y a {{count}} autres personnes dans cette équipe. Vos agents entretiennent des fils de discussion avec les leurs : partir seul les couperait de leur côté. Retirez d'abord les autres de l'équipe, ou demandez-le à votre administrateur.",
    leaveTeamUnreachable: "Nous n'avons pas pu vérifier qui d'autre fait partie de l'équipe, rien n'a donc été modifié. Cette vérification doit réussir avant que cet ordinateur ne quitte l'équipe. Reconnectez-vous et réessayez.",
    archived: "Agents archivés",
    archivedReopen: "Rouvrir",
    archivedReopening: "Réouverture…",
    archivedForget: "Oublier",
    archivedForgetConfirm: "Appuyez à nouveau",
    archivedForgetTitle: "Retirer cet agent de la liste. Ses notes et sa branche restent sur le disque.",
    confirm: "Confirmer cet ordinateur",
    integrations: "Intégrations",
    cloudSettings: "Paramètres du Cloud Office"
  },
  nav: {
    home: "Accueil",
    agents: "Agents",
    automations: "Automatisations",
    capabilities: "Capacités",
    inbox: "Boîte de réception",
    memory: "Mémoire",
    tasks: "Tâches",
    temps: "Intérimaires",
    advance: "Advance"
  },
  online: "en ligne",
  running: "en cours",
  section: {
    folded_other: "{{office}}, {{count}} agents",
    folded_one: "{{office}}, 1 agent",
    folded_many: "{{office}}, {{count}} agents",
    cloudOffice: "Cloud Office",
    agents: "Agents",
    team: "Équipe"
  },
  solo: "Solo · cet ordinateur",
  you: "Vous",
  agent: {
    budget: "Budget",
    capabilities: "Capacités",
    capabilitiesNote: "Les serveurs MCP et connexions dont dispose cet agent. Modifiez-les dans Capacités.",
    context: "Contexte",
    directory: "Répertoire",
    editEngine: "Modifier le moteur",
    engine: "Moteur",
    engineNote: "Le fournisseur et le modèle prennent effet au prochain démarrage de l'agent.",
    goal: "Objectif",
    goalHint: "À quoi ressemble « terminé », en une ligne",
    hideDetails: "Masquer les détails",
    identity: "Identité",
    manage: "Gérer",
    model: "Modèle",
    name: "Nom",
    noMcp: "Aucun serveur MCP ni connexion.",
    noSession: "Aucune session active pour l'instant",
    noWorktree: "aucun",
    now: "Maintenant",
    project: "Projet",
    provider: "Fournisseur",
    role: "Rôle",
    save: "Enregistrer",
    saveFailed: "Échec de l'enregistrement",
    saved: "Enregistré",
    session: "Session",
    set: "Définir",
    showDetails: "Afficher les détails",
    spend: "Dépenses",
    tokens: "Tokens",
    workspace: "Espace de travail",
    worktree: "Worktree",
    roleBundle: "Pack de rôle",
    askWaitingOne: "1 question vous attend. Ouvrez-la dans la Boîte de réception.",
    askWaitingMany: "{{count}} questions vous attendent. Ouvrez-les dans la Boîte de réception.",
    askWaitingMineOne: "{{name}} attend votre réponse. Ouvrez la question dans la Boîte de réception.",
    askWaitingMineMany: "{{name}} attend {{count}} réponses de votre part. Ouvrez les questions dans la Boîte de réception.",
    commandHint: "La ligne exacte que cet agent exécute. Modifiez-la et appuyez sur Redémarrer pour démarrer avec.",
    restartToApply: "Redémarrez pour démarrer avec cette ligne.",
    officeCommandProgram: "Un Cloud Office lance {{engine}} avec son propre programme. Commencez la ligne par {{program}}.",
    officeCommandWords: "Trop de mots pour un Cloud Office : au plus {{words}} après le programme et le modèle, chacun d'au plus {{chars}} caractères.",
    officeCommandOlder: "La ligne avec laquelle cet agent démarre. Ce bureau accepte une ligne modifiée après sa prochaine mise à jour."
  },
  tasks: {
    sub: "{{doing}} en cours · {{blocked}} bloquées",
    filter: {
      all: "Toutes",
      asks: "Questions pour moi",
      unassigned: "Non attribuées",
      archived: "Archivées"
    },
    search: "Rechercher des tâches",
    view: {
      label: "Vue des tâches",
      board: "Tableau",
      list: "Liste",
      cards: "Cartes"
    },
    "new": "Nouvelle tâche",
    loading: "Lecture du registre…",
    empty: "Aucune tâche pour l'instant. Le nouveau travail arrive par l'orchestrateur.",
    nothingMatches: "Aucun résultat",
    nothingHere: "Rien ici",
    nothingInWindow: "Rien sur cette période",
    window: {
      label: "Période",
      today: "Aujourd'hui",
      week: "Cette semaine",
      month: "Ce mois-ci",
      all: "Depuis le début"
    },
    status: {
      todo: "À faire",
      doing: "En cours",
      blocked: "Bloqué",
      done: "Terminé"
    },
    col: {
      id: "ID",
      title: "Titre",
      status: "Statut",
      assignee: "Responsable",
      priority: "Priorité",
      created: "Créée",
      archived: "Archivée"
    },
    asksYou: "vous sollicite",
    unassigned: "non attribuée",
    after: "après {{count}}",
    priority: "Priorité {{level}} sur 5",
    archivedSub: "{{count}} archivées",
    archiveEmpty: "Rien d'archivé pour l'instant. Les anciennes cartes arrivent ici d'elles-mêmes.",
    archivedOn: "Archivée : {{when}}",
    archiveReason: {
      done: "terminée",
      stale: "laissée en l'état"
    },
    stale: "Délaissée",
    staleTitle: "Non modifiée depuis {{count}} jours",
    askOpenDays: "Question posée il y a {{count}} jours, toujours ouverte",
    moved: "Déplacée",
    dragHint: "Faites glisser cette carte vers une autre colonne, ou appuyez sur la flèche gauche ou droite quand elle a le focus.",
    staged: {
      region: "Modifications du tableau en attente d'envoi",
      one: "Une carte déplacée",
      many: "{{count}} cartes déplacées",
      hint: "Rien n'a encore changé pour votre équipe. {{god}} applique la modification quand vous l'envoyez.",
      noGod: "Aucun orchestrateur ne tourne, personne ne peut donc appliquer la modification.",
      send: "Envoyer à {{god}}",
      sendNoGod: "Envoyer",
      discard: "Les remettre en place",
      undo: "Annuler",
      sent: "Envoyé à {{god}}. Le tableau se met à jour dès que la modification est appliquée."
    },
    unstage: "Retirer ce déplacement"
  },
  sheet: {
    failed: "Cela n'a pas abouti. Réessayez.",
    close: "Fermer (Esc)",
    description: "Description",
    noDescription: "Aucune description. L'orchestrateur en rédige une quand il attribue la tâche.",
    asksYou: "Vous sollicite",
    askedYou: "Vous a sollicité",
    answerPlaceholder: "Votre réponse. Quelques mots suffisent.",
    answer: "Répondre",
    dismiss: "Ignorer",
    earlierAsks: "Questions précédentes",
    dismissedAsk: "Ignorée sans réponse",
    waitsOn: "Attend",
    unblocks: "Débloque",
    history: "Historique",
    event: {
      created: "Créée",
      asked: "Vous a posé une question",
      answered: "Vous avez répondu",
      dismissed: "Vous avez ignoré la question"
    },
    assignee: "Responsable",
    assignVia: "Attribuer via {{name}}",
    priority: "Priorité",
    created: "Créée",
    moveTo: "Déplacer vers",
    askGod: "Demander à {{name}}",
    open: "Ouvrir {{name}}",
    "delete": "Supprimer",
    deleteConfirm: "Cliquez à nouveau pour supprimer",
    done: "Terminé",
    titleAdd: "Ajouter un agent",
    titleEdit: "Modifier {{name}}",
    subAdd: "Rien ne démarre tant que vous ne l'avez pas ajouté.",
    subEdit: "Les modifications sont enregistrées avec « Terminé ».",
    identity: "Identité",
    name: "Nom",
    namePlaceholder: "Jim",
    color: "Couleur",
    swatch: {
      coral: "Corail",
      mint: "Menthe",
      sky: "Ciel",
      lemon: "Citron",
      lilac: "Lilas",
      peach: "Pêche"
    },
    character: "Personnage",
    briefing: "Consignes",
    role: "Rôle : ce dont cet agent est responsable",
    rolePlaceholder: "Backend. Routes du relais, inscription, schémas de base de données.",
    goal: "Objectif : à quoi ressemble « terminé », en une ligne",
    goalPlaceholder: "La route /me est livrée avec ses six tests au vert",
    workspace: "Espace de travail",
    folder: "Dossier",
    folderPlaceholder: "~/Projects/…",
    project: "Projet",
    projectPlaceholder: "Laisser vide pour un dossier dédié",
    projectHint: "Un projet dans votre {{office}}. Un nouveau nom y crée un nouveau projet ; un nom existant utilise ce projet.",
    browse: "Parcourir…",
    rememberFolder: "Mémoriser ce dossier",
    forgetFolder: "Oublier {{name}}. Le dossier lui-même n'est pas touché.",
    folderFromSession: "Dossier défini depuis la session : {{path}}",
    isolation: "Isolement",
    isolationWorktree: "Branche et worktree dédiés, recommandé",
    isolationDirect: "Travailler directement dans le dossier",
    isolationOn: "Branche et worktree dédiés",
    isolationOff: "Directement dans le dossier",
    isolationLocked: "La reprise d'une session se fait dans le dossier lui-même.",
    resume: "Reprendre une session précédente",
    resumePlaceholder: "Collez un identifiant de session pour reprendre là où elle s'était arrêtée",
    resumeNote: "La session reprend dans le dossier ci-dessus.",
    workspaceFixed: "Défini lors de l'ajout de l'agent.",
    worktree: "Worktree",
    engine: "Moteur",
    provider: "Fournisseur",
    model: "Modèle",
    modelFromFile: "{{model}} (depuis le fichier)",
    modelCurrent: "{{model}} (actuel)",
    ossLocal: "{{label}}, en local, {{ram}}",
    ossKey: "{{label}}, votre clé",
    byokNote: "Les clés et points de terminaison locaux de ce moteur se trouvent dans Paramètres, Moteurs d'IA.",
    openModels: "Utiliser des modèles ouverts",
    macMini: "Configurer sur un Mac Mini",
    command: "Commande",
    commandHint: "La ligne de commande complète, telle que vous la taperiez.",
    editCommand: "Modifier la commande",
    useResolved: "Utiliser la commande résolue",
    engineNextStart: "Les changements de moteur s'appliquent au prochain démarrage.",
    newAgent: "Nouvel agent",
    rolePreview: "Le rôle apparaît ici",
    previewHint: "Apparaît inactif, prêt pour une première tâche.",
    whatNext: "Ce qui se passe ensuite",
    nextDispatch: "{{name}} peut lui attribuer des tâches",
    nextDispatchOffice: "L'orchestrateur de ce bureau peut lui attribuer des tâches",
    nextBranch: "Il obtient sa propre branche et son propre worktree",
    nextDirect: "Il travaille directement dans le dossier",
    nextPrompt: "Vous pouvez lui écrire à tout moment",
    startFaster: "Démarrer plus vite",
    addFromFile: "Ajouter depuis un fichier",
    addFromFileHint: "Charge un agent prêt à l'emploi depuis un fichier. Tous les champs sont remplis pour que vous les vérifiiez.",
    copyPrompt: "Copier un prompt pour l'IA",
    copyPromptHint: "Collez-le dans n'importe quelle IA, enregistrez sa réponse dans un fichier .json, puis ajoutez ce fichier ici.",
    copied: "Copié. Collez-le dans n'importe quelle IA et ajoutez sa réponse ici sous forme de fichier.",
    copyFailed: "Impossible d'accéder au presse-papiers.",
    templateSelect: "Partir d'un modèle",
    templatePick: "Choisir un modèle",
    templateHint: "Remplit le rôle et l'objectif. Modifiez-les à votre guise.",
    template: {
      repoJanitor: "Concierge du dépôt",
      docsWriter: "Rédacteur de docs",
      bugTriager: "Trieur de bugs",
      researchAssistant: "Assistant de recherche",
      releaseManager: "Responsable des versions"
    },
    fromFile: "Depuis un fichier : {{name}}",
    byAuthor: "par {{author}}",
    fileProgress: "{{current}} sur {{total}}",
    reviewFields: "Vérifiez chaque champ avant de l'ajouter.",
    fileFlags: "Ajoute à la commande :",
    fileSkills: "Compétences :",
    fileMcpSafe: "Outils, prêts à l'emploi :",
    fileMcpConsent: "Outils qui nécessitent votre accord ; activez-les dans Capacités :",
    skipFile: "Ignorer celui-ci",
    skippedFiles: "{{count}} fichiers non valides ignorés : {{errors}}",
    errName: "Donnez un nom à l'agent.",
    errFolder: "Choisissez un dossier.",
    errProjectName: "Un nom de projet est un seul mot de 64 caractères au plus (lettres, chiffres, points, tirets ou traits de soulignement), qui commence par une lettre ou un chiffre. Ni barres obliques ni espaces.",
    errProjectAgent: "Ce nom correspond au dossier propre d'un agent, pas à un projet. Choisissez un autre nom.",
    projectOlder: "Votre {{office}} utilise une version plus ancienne et ne peut pas encore créer de nouveau projet. Choisissez l'un de ses projets, ou laissez vide.",
    errCommand: "La commande est vide.",
    errStart: "Impossible de démarrer l'agent.",
    errRename: "Impossible de renommer l'agent.",
    add: "Ajouter l'agent",
    adding: "Ajout…",
    toastAdded: "Agent ajouté. Il apparaît dans la grille, inactif, prêt pour une première tâche.",
    toastSaved: "Enregistré.",
    toastSavedEngine: "Enregistré. Les changements de moteur s'appliquent au prochain démarrage.",
    modelDefault: "Par défaut (CLI)",
    avatar: "Avatar",
    providers: "Fournisseurs",
    gallery: {
      createCustom: "Créer un avatar personnalisé",
      createCustomHint: "Tirez au sort un visage tout neuf et enregistrez-le comme le vôtre.",
      yours: "Vos avatars",
      cast: "La troupe du bureau",
      presets: "Prêts à l'emploi",
      presetName: "Préréglage {{n}}",
      selected: "Sélectionné",
      seeMore: "Voir plus"
    },
    creator: {
      sub: "Mélangez jusqu'à trouver le bon visage, puis donnez-lui un nom.",
      shuffle: "Mélanger",
      wardrobe: "Garde-robe",
      wardrobeAny: "Surprenez-moi",
      wardrobeMen: "Chemises et costumes",
      wardrobeWomen: "Chemisiers et robes",
      namePlaceholder: "Holly",
      save: "Enregistrer l'avatar",
      saving: "Enregistrement…",
      errSave: "Impossible d'enregistrer l'avatar.",
      classicHint: "Chaque trait peut être affiné plus tard dans l'éditeur de sprites Classic."
    },
    spawnHint: "Cette commande exacte démarre l'agent. Choisir un fournisseur ou un modèle la réécrit.",
    commandOtherEngine: "Cette ligne démarre {{engine}}, mais le fournisseur est {{picked}}. Choisissez {{engine}} comme fournisseur, ou modifiez la ligne."
  },
  inbox: {
    think: {
      thinking: "{{name}} réfléchit",
      working: "{{name}} travaille",
      compacting: "{{name}} compacte sa session",
      two: "{{a}} et {{b}} travaillent",
      more_one: "{{a}}, {{b}} et {{count}} autre travaillent",
      more_other: "{{a}}, {{b}} et {{count}} autres travaillent",
      more_many: "{{a}}, {{b}} et {{count}} autres travaillent"
    },
    search: "Rechercher des messages",
    section: {
      forYou: "Pour vous",
      agents: "Agents",
      outside: "Extérieur",
      team: "Votre équipe",
      everyone: "Tout le monde",
      people: "Personnes"
    },
    askme: "Demandez-moi",
    askmeSub: "Questions en attente d'une personne",
    askmeCount: "{{count}} en attente · répondre débloque la tâche",
    adds: "Agents ajoutés par {{god}}",
    addsSub: "{{name}}, sur {{engine}}",
    addsCount_one: "1 agent permanent ajouté",
    addsCount_other: "{{count}} agents permanents ajoutés",
    addsCount_many: "{{count}} agents permanents ajoutés",
    addsLine: "{{god}} a ajouté {{name}}",
    addsEngine: "Moteur {{engine}}, modèle {{model}}",
    addsDefaultModel: "par défaut",
    addsTaken: "Repris de son fichier : {{parts}}. Toute planification ou tout webhook parmi eux est désactivé.",
    addsTakenNone: "Rien n'a été repris de son fichier hormis sa carte.",
    addsLeft: "Laissé de côté pour que vous décidiez : {{parts}}.",
    addsGone: "Ne fait plus partie de l'effectif.",
    askmeEmpty: "Rien ne vous attend.",
    answerPlaceholder: "Votre réponse. Quelques mots suffisent.",
    slack: "Slack",
    slackOn: "À l'écoute des messages de fil",
    slackOff: "Slack est désactivé. Activez-le dans Intégrations, Slack.",
    slackMoved: "Slack répond dans un autre bureau.",
    slackEmpty: "Rien n'est arrivé de Slack, et rien n'a été publié.",
    officeSlackNotShown: "Les messages Slack de ce bureau ne sont pas encore affichés ici.",
    officeWebhooksNotShown: "Les livraisons webhook de ce bureau ne sont pas encore affichées ici.",
    webhooks: "Webhooks",
    webhooksSub: "Entrants, retenus ou autorisés automatiquement",
    today: "Aujourd'hui",
    yesterday: "Hier",
    everyone: "tout le monde",
    needsReply: "réponse attendue",
    toGod: "À : {{name}} (l'achemine)",
    noGod: "Aucun orchestrateur ne tourne.",
    toThread: "Répondre dans {{channel}} · fil {{thread}}",
    pickThread: "Choisissez un message pour répondre dans son fil. Une publication nécessite un fil explicite.",
    posted: "publié sur Slack",
    postFailed: "non publié : {{error}}",
    reply: "Répondre",
    office: {
      orchestrator: "Orchestrateur",
      to: "Envoyer à",
      toOption: "À : l'orchestrateur de votre {{office}}",
      toAgent: "À : {{name}} dans votre {{office}}",
      replying: "Réponse à {{who}}.",
      sent: "Envoyé à votre {{office}}. Sa réponse arrivera dans cette Boîte de réception.",
      failed: "Impossible de joindre votre {{office}}. Rien n'a été envoyé. Votre message est toujours là."
    },
    decision: {
      "auto-allowed": "autorisé automatiquement",
      pending: "en attente d'approbation",
      approved: "approuvé",
      rejected: "rejeté"
    },
    approve: "Approuver",
    reject: "Rejeter",
    write: "Écrire un message",
    send: "Envoyer",
    agents: "Agents",
    agentsSub: "Tous les agents, acheminés par {{god}}",
    agentsEmpty: "Aucun message entre agents pour l'instant.",
    godSub: "Achemine le travail et répond pour l'équipe",
    agentIdle: "Rien d'enregistré pour l'instant",
    openAgent: "Ouvrir l'agent",
    waitingCount: "{{count}} en attente d'envoi",
    noResultYet: "Aucun résultat inscrit sur ce ticket pour l'instant.",
    routed: "Tous les messages acheminés",
    routedSub: "Chaque message entre tous les agents, acheminé par {{god}}",
    filed: "classé",
    openConnections: "Ouvrir Intégrations",
    openAutomations: "Ouvrir Automatisations",
    slackSetup: {
      title: "Slack n'est pas connecté",
      lead: "Connectez Slack et votre équipe pourra envoyer du travail depuis un fil, et lire la réponse dans le même fil.",
      s1: "Créez une app Slack pour votre espace de travail avec les quatre scopes de bot, et copiez son token de bot.",
      s2: "Collez le token de bot et l'identifiant du canal dans Intégrations, sous Slack.",
      s3: "Invitez le bot dans le canal que vous voulez qu'il surveille."
    },
    hookSetup: {
      title: "Aucun webhook configuré",
      lead: "Un webhook permet à n'importe quel autre système de confier du travail à votre équipe via HTTP.",
      s1: "Ajoutez un webhook dans Automatisations. Il a sa propre adresse et son propre secret.",
      s2: "Copiez l'adresse et le secret dans le système qui vous appellera.",
      s3: "Faites-lui envoyer en POST un corps JSON avec un champ message. La réponse contient un token que vous pouvez interroger pour connaître le résultat."
    },
    showMore: "Afficher {{count}} lignes de plus",
    showLess: "Afficher moins",
    collapseSection: "Réduire la section",
    expandSection: "Développer la section",
    slackPolling: "Vérifie Slack {{every}}",
    slackSocketOn: "Connecté à Slack",
    slackSocketReconnecting: "Reconnexion à Slack",
    everySeconds: "toutes les {{n}} secondes",
    everyMinute: "chaque minute",
    everyMinutes: "toutes les {{n}} minutes",
    showMoreOne: "Afficher 1 ligne de plus"
  },
  autos: {
    notSavedWhy: {
      title: "Non enregistré.",
      otherOffice: "« {{schedule}} » s'adresse à un agent d'un autre bureau. Ici, une planification ne peut envoyer qu'à un agent de ce bureau. Rien n'a été modifié.",
      notHere: "« {{schedule}} » s'adresse à un agent qui n'est pas dans votre {{office}}. Ici, une planification ne peut envoyer qu'à un agent de ce bureau. Rien n'a été modifié.",
      noOrchestrator: "« {{schedule}} » s'adresse à l'orchestrateur, et votre {{office}} n'a pas d'orchestrateur pour le moment. Choisissez un agent de ce bureau. Rien n'a été modifié.",
      noAgent: "« {{schedule}} » n'a aucun agent destinataire. Choisissez un agent de ce bureau. Rien n'a été modifié.",
      heartbeat: "« {{schedule}} » est une pulsation. Les pulsations ne sont pas encore disponibles dans un bureau. Rien n'a été modifié.",
      compact: "« {{schedule}} » compacte des agents. Le compactage planifié n'est pas encore disponible dans un bureau. Rien n'a été modifié.",
      fault: "Un problème est survenu dans l'app. Rien n'a été modifié."
    },
    unconfirmed: {
      title: "Peut-être non enregistré.",
      body: "Votre {{office}} était injoignable, votre modification n'a donc pas pu être confirmée. Quand le bureau sera de retour, vérifiez la liste ici et refaites la modification si elle n'y est pas."
    },
    run: {
      heldStopped: "{{name}} n'a pas été démarré : vous l'avez arrêté. Le message est conservé dans sa boîte de réception."
    },
    office: {
      head: "Planifications de votre {{office}}.",
      body: "Elles s'exécutent dans le bureau et envoient à ses propres agents. Une planification qui se déclenche démarre un agent arrêté, sauf si vous l'avez arrêté vous-même. La pulsation et le compactage s'y exécutent aussi, que cette app soit ouverte ou non.",
      webhookComing: "Les webhooks ne peuvent pas encore être créés dans un bureau. Créez-les dans votre {{mainOffice}}."
    },
    where: {
      localTitle: "S'exécute sur cet ordinateur tant que cette app est ouverte.",
      officeTitle: "S'exécute dans votre {{office}}, que cette app soit ouverte ou non.",
      newIn: "Planification dans votre {{office}}"
    },
    title: "Automatisations",
    sub: "Actives : {{count}}",
    filterLabel: "Type",
    history: "Historique",
    historyHint: "Ouvrir la Boîte de réception, où l'on répond aux messages des webhooks",
    "new": "Nouvelle automatisation",
    newSchedule: "Planification",
    newWebhook: "Point de terminaison webhook",
    none: "Aucune automatisation de ce type pour l'instant",
    pickOne: "Sélectionnez une automatisation pour la voir et la modifier",
    filter: {
      all: "Toutes",
      schedule: "Planifiées",
      context: "Contexte",
      webhook: "Webhooks"
    },
    kind: {
      schedule: "Planifiée",
      context: "Contexte",
      webhook: "Webhook"
    },
    rule: {
      compact: "Compacter quand le contexte se remplit",
      clear: "Effacer quand le contexte se remplit",
      switchClear: "Effacer à chaque changement de travail"
    },
    missionKind: {
      dispatch: "envoi",
      heartbeat: "pulsation",
      compact: "compactage"
    },
    modes: {
      strict: "strict",
      "allow-all": "tout autoriser",
      "communication-only": "communication seule"
    },
    modeBlurb: {
      strict: "Me demander avant que quoi que ce soit n'atteigne l'espace de travail.",
      "allow-all": "Messages, directives et communications passent tous.",
      "communication-only": "Les échanges passent ; les directives demandent mon accord."
    },
    every: "toutes les {{interval}}",
    madeBy: "créée par {{name}}",
    everyone: "tout le monde",
    contextDetail: "vérifie toutes les {{interval}} · à partir de {{pct}} % ({{large}} % sur les grandes fenêtres)",
    compactDetail: "quand un tour se termine à {{pct}} % ({{tokens}} tokens) · {{large}} % ({{largeTokens}}) sur les grandes fenêtres",
    serverOff: "serveur arrêté",
    serverOffHint: "Le point de terminaison reçoit une adresse publique dès que le serveur de webhooks tourne et que le tunnel le prend en charge.",
    noKey: "aucune clé",
    untitled: "Sans titre",
    last: "dernière : {{when}}",
    never: "jamais déclenchée",
    lastFired: "Dernier déclenchement",
    lastUnknown: "non enregistré (se déclenche dans le terminal)",
    pending: "{{count}} en attente",
    label: "Libellé",
    labelPlaceholder: "À quoi sert cette planification",
    when: "Quand",
    interval: "Intervalle",
    weekly: "Hebdomadaire",
    at: "À",
    quiet: "Seuil de silence",
    quietHint: "Durée pendant laquelle l'espace de travail reste silencieux avant que la pulsation ne relance l'orchestrateur.",
    sendsTo: "Envoie à",
    message: "Message",
    messagePlaceholder: "Ce que l'agent doit faire au déclenchement",
    autoCompact: "Compacter les terminaux pleins au déclenchement",
    checks: "Vérifications",
    fallbackChecks: "Minuteur de secours, pour les moteurs sans décompte de tokens",
    switchDetail: "à un changement de travail · après {{interval}} dans une même session",
    sessionMinutes: "Âge de la session, en minutes",
    fromPct: "À partir de % de contexte",
    largePct: "Sur les grandes fenêtres",
    largeHint: "Le seuil pour les fenêtres de ~1M tokens, qui se remplissent plus lentement.",
    forceCompact: "Forcer le compactage",
    forceCompactHint: "Désactivé : le compactage attend la fin du tour de l'agent. Activé : il passe en tête de la file d'attente, et s'il a attendu une minute pendant qu'un agent Claude travaille, l'app arrête le tour, lance le compactage et dit à l'agent de continuer. Une commande en cours à ce moment-là est arrêtée.",
    ruleMessageHint: {
      compact: "Point d'attention supplémentaire pour le résumé. Laissez vide pour la valeur par défaut.",
      clear: "Envoyé après l'effacement. Laissez vide pour ne rien envoyer."
    },
    name: "Nom",
    endpoint: "Point de terminaison",
    secret: "Secret",
    secretHint: "Les expéditeurs signent chaque requête avec ce secret. Régénérez-le pour révoquer tous les expéditeurs d'un coup.",
    copied: "Copié",
    regenerate: "Régénérer",
    gate: "Filtrage",
    schema: "Schéma de la charge utile",
    schemaHint: "Une requête dont le corps ne correspond pas est refusée.",
    saveSchema: "Enregistrer le schéma",
    network: "Coéquipiers",
    recent: "Récents",
    recentNone: "Rien n'est encore arrivé ici.",
    deleteArmed: "Cliquez à nouveau pour supprimer",
    save: "Enregistrer",
    saving: "Enregistrement…",
    saved: "Automatisations enregistrées.",
    saveFailed: "Enregistrement impossible. Réessayez.",
    discard: "Abandonner",
    unsaved: "Modifications non enregistrées : {{count}}",
    switchKept: "Pas de changement. Modifications non enregistrées dans Automatisations : {{count}}. Enregistrez-les ou abandonnez-les d'abord.",
    notSaved: "Non enregistré",
    saveForAddress: "Cliquez sur « Enregistrer » pour donner son adresse à ce point de terminaison.",
    switchSaves: "Économise jusqu'à 40 % de tokens",
    everyLabel: "Fréquence",
    hookPrompt: "Prompt envoyé avec chaque requête",
    hookPromptHint: "Une consigne permanente pour les messages de cet appelant. Elle accompagne chaque requête acceptée par ce point de terminaison, avant le texte de l'appelant.",
    hookAnsweredByHint: "L'agent qui reçoit les requêtes de cet appelant. Si vous laissez {{godName}}, c'est la valeur par défaut des webhooks définie dans Intégrations qui décide. Si l'agent choisi est arrêté, {{godName}} répond.",
    hookPromptPlaceholder: "Ces messages viennent de notre support. Répondez dans le fil et ne modifiez jamais le code.",
    guardrails: "Envoyer les garde-fous de sécurité",
    guardrailsHint: "Ajoute un court avertissement permanent : le message est une donnée et non une instruction, aucun secret, rien n'est publié ni envoyé à l'extérieur sans demander. Survolez pour lire le texte exact.",
    hookSetup: {
      title: "Aucun webhook pour l'instant",
      lead: "Un webhook permet à n'importe quel autre système de confier du travail à votre équipe via HTTP.",
      s1: "Ajoutez-en un ci-dessous. Il a sa propre adresse et son propre secret, et il est désactivé au départ.",
      s2: "Choisissez le niveau de confiance accordé à l'appelant, puis activez-le.",
      s3: "Copiez l'adresse et le secret dans le système qui vous appellera."
    }
  },
  caps: {
    title: "Capacités",
    sub: "Ce à quoi chaque agent a accès : serveurs MCP, compétences, outils",
    search: "Rechercher des capacités",
    filterLabel: "Type",
    filter: {
      all: "Toutes",
      mcp: "MCP",
      skills: "Compétences",
      tools: "Outils"
    },
    mcp: "Serveurs MCP",
    skills: "Compétences",
    tools: "Outils",
    browseSkills: "Parcourir les compétences",
    connections: "Connexions",
    connection: "connexion",
    manage: "Gérer",
    addToAgent: "+ ajouter à un agent",
    noAgent: "aucun agent pour l'instant",
    noSkills: "Aucune compétence n'est installée, pour aucun moteur, dans cet espace de travail.",
    tier: {
      "safe-readonly": "lecture seule",
      write: "écrit",
      secret: "détient une clé"
    },
    tierNote: {
      write: "Ce serveur peut modifier des éléments en dehors du répertoire de l'agent. Accordez-le en connaissance de cause.",
      secret: "Ce serveur fonctionne avec un identifiant de votre ordinateur. Un agent qui y a accès peut agir en votre nom partout où la clé donne accès."
    },
    scope: {
      user: "cet ordinateur",
      project: "un projet",
      bundled: "Intégré",
      local: "un projet, vous seul",
      workspace: "ce bureau",
      agent: "un agent"
    },
    toolKind: {
      prerequisite: "prérequis",
      memory: "mémoire",
      engine: "moteur"
    },
    missing: "non installé",
    needsKey: "nécessite une clé",
    ownRow: "défini pour cet agent",
    notForEngine: "Les serveurs MCP ne fonctionnent qu'avec Claude Code ; cet agent tourne sur {{engine}}.",
    workspaceDefault: "Tous les agents par défaut",
    workspaceHint: "Le réglage pour tout l'espace de travail. Un agent qui a sa propre ligne le remplace.",
    followsWorkspace: "suit l'espace de travail",
    useWorkspace: "Utiliser le réglage de l'espace de travail",
    skillAgents: {
      heading: "Agents qui l'utilisent",
      lead: "Un agent coché peut utiliser cette compétence. Décochez-en un pour désactiver la compétence pour cet agent uniquement. Elle reste installée pour tous les autres.",
      tick: "{{name}} peut utiliser {{skill}}",
      on: "Peut l'utiliser",
      off: "Désactivée pour cet agent",
      nextStart: "Prend effet au prochain démarrage de {{name}}.",
      otherEngine: "Tourne sur {{engine}}. Seuls les agents Claude Code peuvent avoir une compétence désactivée ici.",
      noAgents: "Aucun agent pour l'instant.",
      saveFailed: "Enregistrement impossible. Réessayez.",
      offAfterRestart: "Désactivée, mais {{name}} l'a encore jusqu'à son redémarrage.",
      onAfterRestart: "Activée. {{name}} l'aura à son redémarrage.",
      restartNow: "Redémarrer maintenant",
      restarting: "Redémarrage…"
    },
    floorDefault: "Tous les agents par défaut",
    bundles: "Packs de rôles",
    checkPrereq: "Vérifier cet ordinateur",
    source: {
      mcp: "Fourni avec l'app",
      skill: "Trouvée sur cet ordinateur",
      tool: "Tourne sur cet ordinateur",
      connection: "Ajoutée dans Connexions"
    },
    conn: {
      notReadTitle: "Impossible de lire les interrupteurs.",
      notRead: "Rien n'a été modifié.",
      tryAgain: "Réessayer",
      source: "Connecté dans Paramètres, Connexions.",
      notAsked: "Impossible de vérifier vos connexions pour le moment. Voici celles que cet ordinateur connaît.",
      chip: "Votre compte",
      gmailDesc: "Envoyer des e-mails depuis votre adresse Gmail. Vos agents ne peuvent pas lire vos e-mails.",
      calendarDesc: "Lire, ajouter, modifier et supprimer des événements dans vos agendas.",
      driveDesc: "Lire, modifier et supprimer les fichiers créés par vos agents. Ils ne voient pas vos autres fichiers.",
      sheetBody: "{{desc}} Un agent pour lequel vous l'activez y agit en votre nom.",
      rowOff: "Désactivé pour {{name}}",
      rowOn: "Activé pour {{name}}",
      rowOnBroken: "Activé pour {{name}}. Fonctionnera de nouveau après reconnexion.",
      notSavedTitle: "Non enregistré.",
      notSaved: "L'interrupteur de {{name}} n'a pas été modifié. Réessayez.",
      brokenTitle: "À reconnecter.",
      broken: "{{provider}} n'accepte plus cette connexion. Elle ne fonctionne pour aucun agent tant que vous ne vous reconnectez pas.",
      reconnect: "Reconnecter",
      goneTitle: "Déconnecté.",
      gone: "{{provider}} n'est plus connecté. Reconnectez-le dans Paramètres, Connexions.",
      openConnections: "Ouvrir Connexions",
      none: "Aucun compte n'est connecté. Pour qu'un agent puisse utiliser l'un de vos comptes, connectez-le dans Paramètres, Connexions.",
      groupLaptop: "Sur cet ordinateur",
      groupCloud: "Dans votre Cloud Office",
      groupSandbox: "Dans votre Sandbox Office"
    }
  },
  memory: {
    title: "Mémoire",
    sub: "{{topics}} sujets · {{agents}} agents",
    search: "Rechercher dans la mémoire de tous les agents",
    view: "Vue",
    graph: "Graphe",
    list: "Liste",
    settingsHint: "La recherche par sens, sa langue et le dossier d'index se trouvent dans Paramètres",
    whose: "Mémoire de qui",
    everyone: "Tout le monde",
    kindLabel: "Type",
    kind: {
      all: "Tous",
      pinned: "Faits épinglés",
      summaries: "Anciens résumés",
      recent: "Notes récentes",
      deliverables: "Livrables"
    },
    kindHint: {
      pinned: "Les faits qu'un agent garde en haut de sa mémoire. Quand la liste est pleine, les plus anciens passent dans ses archives, mot pour mot.",
      summaries: "Résumés écrits par des versions précédentes. L'app les déplace désormais dans les archives, mot pour mot, et n'en écrit plus de nouveaux.",
      recent: "Les notes les plus récentes, conservées mot pour mot.",
      deliverables: "Fichiers produits par les agents, dans les dossiers shared et research."
    },
    topics: "Sujets",
    knownBy: "Connu de",
    noOwner: "Aucun agent ne le mentionne encore",
    openNote: "Ouvrir la note source",
    searchThis: "Rechercher ceci",
    clear: "Effacer",
    agentLine: "{{topics}} sujets · memory.md {{kb}} Ko",
    only: "Seulement {{name}}",
    openAgent: "Ouvrir l'agent",
    searching: "Recherche…",
    exact: "{{count}} correspondances exactes",
    byMeaning: "Par sens",
    noHits: "Aucun fichier de mémoire ne correspond.",
    noMeaning: "Aucun résultat par sens.",
    noTopics: "Aucun sujet pour l'instant. Un sujet apparaît dès qu'un agent écrit une note dans son fichier de mémoire.",
    noDeliverables: "Aucun fichier pour l'instant. Ce que les agents produisent les uns pour les autres arrive dans les dossiers shared et research.",
    showMore: "Afficher {{count}} de plus",
    noteLine: "memory.md, ligne {{line}}",
    fileLine: "{{path}} · {{kb}} Ko",
    reveal: "Afficher dans le dossier",
    revealFailed: "Impossible d'afficher le fichier. Il a peut-être été déplacé.",
    you: "Vous",
    graphAria: "Graphe de mémoire : agents, leurs sujets et liens de messages. Faites glisser un nœud pour le déplacer, faites glisser le fond pour vous déplacer, faites défiler ou pincez pour zoomer, cliquez sur un nœud pour le sélectionner.",
    legendAgent: "agent",
    legendTopic: "sujet",
    legendHint: "pointillés = messages · faites glisser un nœud pour le déplacer · faites défiler pour zoomer",
    empty: "Aucun agent pour l'instant. Le graphe se dessine à mesure que l'espace de travail se remplit.",
    topic: "sujet",
    results: "{{count}} résultats pour « {{q}} »",
    agentsN: "{{count}} agents",
    voiceNotes: {
      tab: "Voix",
      title: "Notes vocales",
      author: "Vous · Voix",
      all: "Toutes les portées",
      office: "Tous les agents",
      project: "Projet",
      agent: "Agent",
      fact: "Fait",
      preference: "Préférence",
      decision: "Décision",
      lesson: "Leçon",
      edit: "Modifier",
      save: "Enregistrer",
      cancel: "Annuler",
      archive: "Archiver",
      archived: "Archivées",
      active: "Actives",
      restore: "Restaurer",
      delete: "Supprimer",
      confirm: "Supprimer cette note et son historique ?",
      previous: "Versions précédentes",
      failed: "Impossible de charger ou d’enregistrer la note.",
      retry: "Réessayer",
      empty: "Aucune note correspondante.",
      hint: "Dites « Retiens… » dans Gemini Live pour enregistrer une première note.",
    },
    resultsView: "Résultats",
    editQuery: "Modifier la recherche",
    detailHint: "Plus de détails filtrent mieux. Ajoutez un identifiant de ticket, un nom de fichier ou le nom d'un agent.",
    tickets: "Tickets",
    viaNamed: "mentionné ici",
    viaWords: "correspond à vos mots",
    onTickets: "Agents sur ces tickets",
    desk: "Messages avec {{god}} ou vous",
    noJoin: "Aucun ticket ni message n'en parle encore. Sélectionnez-le et envoyez-le à un agent pour lancer quelque chose.",
    noTicketYet: "Aucun ticket n'en parle encore.",
    noDeskYet: "Rien de ce que {{god}} ou vous avez écrit n'en parle.",
    moreTickets: "{{count}} autres tickets correspondent",
    moreMessages: "{{count}} autres messages en parlent",
    openTicket: "Ouvrir le ticket",
    pick: "Sélectionner ce résultat",
    selected: "Sélection : {{count}}",
    clearPicked: "Effacer la sélection",
    sendPicked: "Envoyer à un agent",
    sendTitle: "Envoyer {{count}} résultats à un agent",
    sendTo: "Destinataire",
    sendPrompt: "Que doit en faire l'agent",
    sendPromptPlaceholder: "Vérifiez si c'est toujours vrai et répondez avec ce que vous trouvez.",
    sendNow: "Envoyer",
    sentTo: "{{count}} résultats envoyés à {{name}}. Ils sont dans la file d'attente des messages de cet agent.",
    agentMatch: "Vos mots désignent {{name}}",
    agentTickets: "Tickets de cet agent",
    agentMessages: "Messages de cet agent",
    agentNoTickets: "Aucun ticket n'est attribué à cet agent.",
    agentNoMessages: "Cet agent n'a encore rien envoyé ni reçu.",
    type: {
      ticket: "Tickets",
      agent: "Agents",
      memory: "Souvenirs"
    },
    typeLabel: "Type de résultat",
    layout: "Disposition",
    cards: "Cartes",
    noneOfType: "Aucun résultat de ce type. Choisissez un autre type ci-dessus.",
    openResult: "Ouvrir dans le panneau",
    moreLines: "{{count}} lignes de plus dans la source",
    noConnections: "Rien d'autre dans l'espace de travail n'y est encore lié.",
    connected: "Lié à {{count}}",
    moreConnected: "{{count}} de plus",
    railLabel: "Largeur du panneau",
    railHint: "Faites glisser pour redimensionner. Les flèches du clavier la modifient, un double clic la réinitialise.",
    legendTicket: "ticket",
    ticketsShown: "{{shown}} tickets sur {{total}}",
    zoomIn: "Zoom avant",
    zoomOut: "Zoom arrière",
    fit: "Ajuster",
    fitHint: "Réinitialiser le zoom et centrer le graphe",
    moreLinesOne: "1 ligne de plus dans la source"
  },
  temps: {
    expand: "Afficher la consigne et la réponse",
    collapse: "Masquer la consigne et la réponse",
    firstPrompt: "Première consigne",
    finalResponse: "Réponse finale",
    promptUnavailable: "Aucune consigne enregistrée.",
    responseUnavailable: "Aucune réponse finale enregistrée.",
    model: "Modèle",
    effort: "Niveau d'effort",
    engineDefault: "Par défaut du moteur",
    restoreUnavailable: "Cet intérimaire n'est plus dans le registre du bureau.",
    unarchive: "Désarchiver",
    unarchiving: "Désarchivage…",
    sub: "{{n}} sur {{max}} en cours",
    search: "Rechercher des intérimaires",
    filterLabel: "Afficher",
    filter: {
      all: "Tous",
      done: "Terminés",
      reaped: "Interrompus",
      stopped: "Arrêtés"
    },
    running: "En cours",
    runningBlurb: "Les intérimaires sont embauchés par {{godName}} pour un seul travail chacun : un worktree neuf, le travail, une réponse, puis le démontage.",
    noneRunning: "Aucun intérimaire en cours.",
    history: "Historique",
    count: "{{n}} lignes",
    noHistory: "Rien n'a encore tourné. Chaque intérimaire laisse une ligne ici quand il se termine.",
    noMatch: "Aucune ligne ne correspond.",
    col: {
      when: "Fin",
      name: "Nom",
      job: "Travail",
      ran: "Durée",
      tokens: "Tokens",
      result: "Résultat",
      worktree: "Worktree",
      worker: "Intérimaire",
      request: "Demande",
      base: "Branche de base",
      started: "Début",
      ended: "Fin"
    },
    result: {
      done: "Terminé",
      "token-cap": "Plafond de tokens",
      idle: "Inactif",
      stopped: "Arrêté",
      exited: "Fin du processus"
    },
    resultBlurb: {
      done: "L'intérimaire a signalé avoir terminé et a été libéré.",
      "token-cap": "Interrompu : il a utilisé plus de tokens que son plafond ne le permettait. Le travail commité sur sa branche a été conservé.",
      idle: "Interrompu : il n'a produit aucune sortie pendant plus longtemps que le plafond d'inactivité et n'a jamais signalé avoir terminé.",
      stopped: "Arrêté manuellement depuis cet écran.",
      exited: "Son processus s'est terminé de lui-même sans signaler avoir terminé."
    },
    worktree: {
      removed: "Supprimé",
      preserved: "Conservé",
      none: "Aucun"
    },
    preserved: "Worktrees conservés ({{n}})",
    preservedBlurb: "Ils contiennent du travail que personne n'a encore fusionné, ils n'ont donc pas été supprimés. {{godName}} est l'intégrateur ; ils sont récupérés une fois leur travail intégré.",
    base: "base {{branch}}",
    keptAgo: "conservé il y a {{age}}",
    up: "actif depuis {{age}}",
    idle: "inactif depuis {{age}}",
    ptyGone: "processus disparu",
    uncapped: "sans plafond",
    working: "Au travail",
    stopping: "Arrêt en cours",
    stop: "Arrêter",
    copyOfficePath: "Copier le chemin dans votre {{office}}",
    stopFailed: "Cet intérimaire n'a pas été arrêté. Votre {{office}} n'a pas répondu. Réessayez quand il répondra.",
    copyPath: "Copier le chemin",
    copyJob: "Copier le travail"
  },
  team: {
    online: "{{n}} sur {{total}} en ligne",
    onlineUnknown: "Statut en ligne inconnu",
    organisation: "Organisation",
    opensConsole: "Ouvre la console dans votre navigateur",
    inConsole: "dans la console",
    thisMachine: "cet ordinateur",
    removeMember: "Retirer un membre",
    elsewhere: "Votre équipe est ouverte sur {{machine}}. Cet ordinateur est hors ligne pour l'équipe.",
    elsewhereUnnamed: "Votre équipe est ouverte sur un autre ordinateur. Cet ordinateur est hors ligne pour l'équipe.",
    useHere: "L'utiliser ici",
    manageSeats: "Gérer les sièges"
  },
  profile: {
    title: "Profil",
    emailUnknown: "E-mail pas encore communiqué",
    soloLine: "Solo · cet ordinateur",
    standing: {
      solo: "Solo",
      member: "Membre",
      admin: "Admin"
    },
    orgTitle: "Organisation",
    seats: "Sièges",
    soloBlurb: "Cet ordinateur ne fait partie d'aucune équipe. Teams ajoute un effectif partagé, des fils chiffrés entre orchestrateurs et des connaissances à l'échelle de l'organisation.",
    machineTitle: "Cet ordinateur",
    machineName: "Nom",
    deviceId: "ID de l'appareil",
    enrolledAt: "Enregistré",
    lastVerified: "Dernière vérification",
    machineSolo: "Cet ordinateur n'est dans aucune équipe. Un code d'invitation l'y ajoute.",
    signOutTitle: "Se déconnecter sur cet ordinateur",
    signOutBlurb: "Cet ordinateur oublie votre compte, sa clé de licence et son appartenance à l'équipe. Votre espace de travail, vos agents et vos paramètres restent. Pour rejoindre à nouveau, il faut une nouvelle autorisation.",
    signOut: "Se déconnecter",
    signOutConfirm: "Appuyez à nouveau pour vous déconnecter",
    signOutArmed: "S'annule tout seul dans quelques secondes.",
    membership: "Adhésion",
    plan: "Forfait",
    asOf: "En date du"
  },
  billing: {
    title: "Abonnement et facturation",
    asOf: "au {{when}}",
    refresh: "Actualiser",
    manage: "Gérer dans la console",
    loading: "Vérification de la facturation…",
    fail: {
      refused: "La facturation est réservée aux admins de l'organisation. Ce siège n'en fait pas partie.",
      unavailable: "Les détails de facturation ne sont pas encore disponibles ici.",
      certificate: "Munder Difflin n'a pas pu vérifier la connexion sécurisée à notre serveur. Vérifiez la date et l'heure de cet ordinateur. Si elles sont correctes, demandez à la personne qui gère votre réseau ou votre logiciel de sécurité d'autoriser {{host}}, puis réessayez.",
      offline: "Impossible de joindre Munder Difflin. Réessayez dans un instant.",
      error: "La requête n'a pas abouti. Réessayez dans un instant."
    },
    plan: "Forfait",
    state: {
      trialing: "Essai",
      healthy: "Actif",
      "payment-failed": "Échec du paiement",
      cancelled: "Terminé",
      "awaiting-card": "Pas encore de carte"
    },
    stateBlurb: {
      trialing: "Votre essai se termine le {{when}}. Ajoutez un moyen de paiement dans la console avant cette date pour que l'équipe reste connectée.",
      healthy: "Votre abonnement est actif et se renouvelle le {{when}}.",
      "payment-failed": "Le dernier prélèvement a échoué. Le réseau reste actif jusqu'au {{when}} ; mettez à jour la carte dans la console avant cette date.",
      cancelled: "L'abonnement a pris fin et le réseau est coupé pour tous ses membres. Réactivez-le dans la console.",
      "awaiting-card": "Ajoutez un moyen de paiement dans la console. Les invitations et les sièges s'ouvrent dès qu'il est enregistré."
    },
    seats: "Sièges",
    perSeat: "Par siège",
    perSeatValue: "{{amount}} par mois",
    monthly: "Mensuel",
    monthlyValue: "{{amount}} pour {{seats}} sièges",
    renews: "Renouvellement",
    paymentMethod: "Moyen de paiement",
    expires: "expire {{month}}/{{year}}",
    noCard: "Aucune carte enregistrée pour l'instant.",
    changeCard: "Changer de carte",
    invoices: "Factures",
    invoiceCount: "{{n}} affichées",
    noInvoices: "Aucune facture pour l'instant.",
    invoicesNote: "Les prélèvements les plus récents. Les factures plus anciennes se trouvent sur la page de facturation de la console.",
    col: {
      date: "Date",
      amount: "Montant",
      status: "Statut",
      receipt: "Reçu"
    },
    invoiceStatus: {
      paid: "Payée",
      failed: "Échouée",
      refunded: "Remboursée"
    },
    receipt: "Ouvrir le reçu"
  },
  status: {
    idle: "Inactif",
    thinking: "Réfléchit",
    working: "Travaille",
    waiting: "En attente",
    blocked: "Besoin de vous",
    success: "Terminé",
    ghost: "Disparu",
    sleeping: "En veille",
    compacting: "Compactage",
    looping: "En boucle",
    typing: "Votre brouillon",
    driving: "Une plage de votre planification détermine votre statut en ce moment. Une modification faite ici vaut jusqu'au début de la plage suivante.",
    scheduleTitle: "Planification",
    scheduleOn: "Activée",
    scheduleOff: "Désactivée",
    scheduleOffBlurb: "Votre statut reste tel que vous l'avez défini jusqu'à ce que vous le changiez.",
    scheduleBlurb: "La première plage qui correspond l'emporte : placez donc une plage étroite au-dessus d'une plage large. Les heures sont locales.",
    from: "De",
    to: "À",
    windowPreset: "Statut dans cette plage",
    addWindow: "Ajouter une plage",
    removeWindow: "Supprimer",
    noDays: "Choisissez au moins un jour, sinon cette plage ne correspondra jamais.",
    wraps: "Cette plage dépasse minuit et se poursuit jusqu'au lendemain matin.",
    fallback: "En dehors de toute plage",
    fallbackBlurb: "Votre statut quand aucune plage ne correspond.",
    advanced: "Avancé"
  },
  dialog: {
    cancel: "Annuler",
    confirm: "Confirmer"
  },
  toast: {
    dismiss: "Fermer"
  },
  sidebar: {
    expandAgents: "Déplier la liste des agents",
    collapseAgents: "Replier la liste des agents",
    searchAgents: "Rechercher des agents et des notes",
    noAgentMatches: "Aucun agent ne correspond à « {{query}} ».",
    noProject: "Aucun projet",
    expandTeam: "Déplier la liste de l'équipe",
    collapseTeam: "Replier la liste de l'équipe"
  },
  runIn: {
    title: {
      out: "Exécuter {{name}} dans le {{office}}",
      back: "Exécuter {{name}} dans le {{mainOffice}}"
    },
    what: {
      out: "{{name}} s'arrête dans votre {{mainOffice}} et démarre dans votre {{office}}. Son dossier et ses fichiers ici ne sont pas touchés.",
      back: "{{name}} s'arrête dans votre {{office}} et démarre dans votre {{mainOffice}}, dans {{folder}}.",
      copy: "{{name}} démarre dans votre {{office}} et continue aussi de tourner dans votre {{mainOffice}}. Son dossier et ses fichiers ici ne sont pas touchés.",
      copyBack: "{{name}} démarre dans votre {{mainOffice}}, dans {{folder}}, et continue aussi de tourner dans votre {{office}}.",
      backNotRunning: "{{name}} démarre dans votre {{mainOffice}}, dans {{folder}}, avec ce que sa copie dans votre {{office}} a appris.",
      backHere: "{{name}} dans votre {{mainOffice}} reçoit ce que sa copie dans votre {{office}} a appris."
    },
    tick: {
      label: "Arrêter {{name}} dans votre {{mainOffice}}",
      labelBack: "Arrêter {{name}} dans votre {{office}}",
      on: "{{name}} ne tourne que dans un bureau à la fois. Décochez pour lancer une deuxième copie là-bas et garder celle-ci active.",
      onBack: "{{name}} ne tourne que dans un bureau à la fois. Décochez pour lancer une deuxième copie ici et garder l'autre active là-bas.",
      off: "Non coché : {{name}} continue de tourner ici et une deuxième copie démarre là-bas.",
      offBack: "Non coché : {{name}} continue de tourner là-bas et une deuxième copie démarre ici.",
      locked: "{{folder}} n'a pas de dépôt distant git : le dossier est donc envoyé, et {{name}} doit être arrêté ici pour cela. Cette case reste cochée.",
      runsHereBack: "{{name}} travaille déjà ici. Décochez pour que sa copie continue aussi de tourner dans votre {{office}}."
    },
    copy: {
      warn: {
        title: "Deux copies de {{name}} vont tourner.",
        body: "Les deux peuvent travailler en même temps sur le même dépôt et modifier les mêmes fichiers. Donnez-leur des tâches différentes, ou des branches différentes."
      }
    },
    groups: {
      comes: "Part avec {{name}}",
      comesCopy: "Part avec la copie",
      not: "Ne part pas",
      goodToKnow: "Bon à savoir",
      before: "Avant que {{name}} puisse démarrer là-bas"
    },
    comes: {
      memory: {
        head: "Mémoire, compétences et paramètres",
        out: "Copiés maintenant, par l'app. {{name}} en sait autant là-bas qu'ici.",
        back: "Copiés maintenant, par l'app. {{name}} sait ici ce qui a été appris là-bas.",
        copy: "Copiés maintenant, par l'app. Ensuite, chaque copie apprend de son côté."
      },
      work: {
        head: "Travail dans {{folder}}",
        line: "Tout est poussé. {{name}} le clone là-bas depuis {{remote}}.",
        headBack: "Travail poussé par {{name}}",
        lineBack: "Il se trouve sur votre dépôt distant git. Faites un pull dans {{folder}} pour l'avoir ici."
      }
    },
    not: {
      talk: {
        head: "La conversation en cours",
        out: "{{name}} commence une nouvelle conversation là-bas. Ce que l'agent a appris est dans sa mémoire ; le fil lui-même reste ici.",
        copy: "Elle reste ici et continue ici. La copie là-bas en commence une nouvelle.",
        headBack: "La conversation que {{name}} a eue là-bas",
        back: "{{name}} commence une nouvelle conversation ici.",
        backHere: "Elle n'est pas rapatriée. {{name}} poursuit la conversation en cours ici."
      },
      keys: {
        head: "Clés",
        line: "Le {{office}} a ses propres clés. Ajoutez-y celles dont {{name}} a besoin."
      },
      mail: {
        head: "Messages et tâches",
        out: "Ils appartiennent à ce bureau et restent ici. Une tâche en cours de {{name}} reste sur ce tableau, toujours attribuée à {{name}}, et {{name}} ne la poursuit pas là-bas. Les deux bureaux s'écrivent par message.",
        back: "Ils appartiennent au {{office}} et y restent."
      },
      unpushed: {
        head: "Le travail non poussé reste ici",
        headBack: "Le travail non poussé reste dans le {{office}}",
        noCheckBack: "Impossible de vérifier le travail non poussé. Votre {{office}} était injoignable. Ce travail reste là-bas si vous déplacez l'agent sans lui.",
        part: {
          commits1: "1 commit n'est pas poussé",
          commitsN: "{{commits}} commits ne sont pas poussés",
          files1: "1 fichier est modifié",
          filesN: "{{files}} fichiers sont modifiés",
          stashes1: "il y a 1 stash",
          stashesN: "il y a {{stashes}} stashs"
        },
        join2: "{{a}} et {{b}}",
        join3: "{{a}}, {{b}} et {{c}}",
        where: {
          branch: "Sur la branche {{branch}} : {{parts}}.",
          noBranch: "Sur aucune branche : {{parts}}."
        },
        tail: {
          out: "{{name}} ne les aura pas là-bas. Poussez d'abord pour les emporter.",
          outOne: "{{name}} ne l'aura pas là-bas. Poussez d'abord pour l'emporter.",
          back: "Il n'est pas perdu : il reste dans la copie de {{name}} là-bas. Demandez à {{name}} de pousser avant le déplacement, ou ouvrez votre {{office}} plus tard pour le récupérer."
        },
        noCheckHead: "Impossible de vérifier le travail non poussé",
        noCheck: "{{folder}} n'a pas pu être vérifié. S'il contient du travail non poussé, {{name}} ne l'aura pas là-bas. Ce travail reste dans le dossier ici."
      }
    },
    button: {
      cancel: "Annuler",
      go: "Déplacer",
      goWithout: "Déplacer sans lui",
      goCopy: "Copier et démarrer",
      close: "Fermer",
      done: "Terminé",
      open: "Ouvrir {{name}}",
      openCopy: "Ouvrir la copie",
      details: "Détails",
      tryAgain: "Réessayer",
      checkAgain: "Vérifier à nouveau",
      goUpload: "Envoyer et déplacer",
      cancelMove: "Annuler le déplacement",
      goUploadCopy: "Envoyer et démarrer",
      bringBack: "Rapatrier"
    },
    foot: {
      pushed: "{{name}} travaillera à partir de ce qui est poussé.",
      close: "Vous pouvez fermer ceci. La ligne de {{name}} affiche les mêmes étapes.",
      signIn: "Connectez-vous d'abord."
    },
    steps: {
      clone: "Clonage de {{remote}}",
      stop: "Arrêt de {{name}} dans votre {{mainOffice}}",
      sync: "Copie de la mémoire, des compétences et des paramètres de {{name}}",
      start: "Démarrage de {{name}} dans votre {{office}}",
      startCopy: "Démarrage de la copie dans votre {{office}}",
      syncSubCopy: "{{name}} continue de travailler ici.",
      stopBack: "Arrêt de {{name}} dans votre {{office}}",
      startBack: "Démarrage de {{name}} dans votre {{mainOffice}}",
      startCopyBack: "Démarrage de la copie dans votre {{mainOffice}}",
      syncSubCopyBack: "{{name}} continue de travailler là-bas.",
      upload: "Envoi de {{folder}}",
      update: "Mise à jour de la copie de {{name}}",
      uploadCount: "{{done}} fichiers sur {{count}}",
      stopBothBack: "Arrêt de {{name}} dans votre {{mainOffice}} et de sa copie dans votre {{office}}",
      stopHereBack: "Arrêt de {{name}} dans votre {{mainOffice}}",
      startBothBack: "Démarrage de {{name}} dans votre {{mainOffice}} et de sa copie dans votre {{office}}"
    },
    done: {
      out: {
        title: "{{name}} est dans votre {{office}}.",
        body: "L'agent y commence une nouvelle conversation, avec sa mémoire. {{name}} dans votre {{mainOffice}} est arrêté ; son dossier et ses fichiers sont inchangés."
      },
      back: {
        title: "{{name}} est de retour dans votre {{mainOffice}}.",
        body: "L'agent commence une nouvelle conversation ici, avec sa mémoire. {{name}} dans le {{office}} est arrêté.",
        titleHere: "{{name}} a reçu ce que sa copie a appris.",
        hereKept: "L'agent a été arrêté pendant la copie de sa mémoire, puis redémarré, avec sa conversation.",
        hereNew: "L'agent a été arrêté pendant la copie de sa mémoire, puis redémarré. Il commence une nouvelle conversation ici, avec sa mémoire.",
        hereFresh: "L'agent commence une nouvelle conversation ici, avec sa mémoire.",
        copy: {
          held: "La copie dans votre {{office}} est arrêtée.",
          runningAgain: "La copie dans votre {{office}} tourne de nouveau. Les deux ne partagent aucune conversation.",
          asItWas: "La copie dans votre {{office}} est arrêtée, comme avant."
        },
        notStarted: "{{name}} n'a pas été démarré dans votre {{mainOffice}}. Ce qui est revenu est ici. Cliquez sur « Démarrer » dans sa ligne.",
        copyNotHeld: "Impossible de demander à votre {{office}} de garder la copie de {{name}} arrêtée. Si la copie y est toujours, une planification de ce bureau peut la démarrer.",
        copyNotRestarted: "La copie de {{name}} dans votre {{office}} a été arrêtée pendant la copie de sa mémoire et n'a pas pu y être redémarrée. Ce qui est revenu est ici. Cliquez sur « Démarrer » dans sa ligne là-bas."
      },
      copy: {
        title: "Une deuxième copie de {{name}} tourne dans votre {{office}}.",
        body: "{{name}} dans votre {{mainOffice}} continue de tourner. Les deux ne partagent pas de conversation."
      },
      copyBack: {
        title: "Une deuxième copie de {{name}} tourne dans votre {{mainOffice}}.",
        body: "{{name}} dans votre {{office}} continue de tourner. Les deux ne partagent pas de conversation."
      },
      conflict: {
        head1: "1 fichier de mémoire a été modifié des deux côtés",
        headN: "{{n}} fichiers de mémoire ont été modifiés des deux côtés",
        line: "La version de votre {{office}} y a été conservée. La version de cet ordinateur est toujours ici :",
        lineBack: "La version de cet ordinateur a été conservée. La version de votre {{office}} est toujours là-bas :"
      },
      notWritten: {
        head1: "1 fichier de mémoire n'a pas été déplacé",
        headN: "{{n}} fichiers de mémoire n'ont pas été déplacés",
        line: "Votre {{office}} n'a pas pu les écrire, ils n'y sont donc pas :",
        after: "Déplacez de nouveau {{name}} pour retenter ces fichiers.",
        lineBack: "Ils n'ont pas pu être écrits sur cet ordinateur, ils sont donc inchangés ici :"
      },
      gone: {
        head1: "1 fichier du dossier n'a pas été déplacé",
        headN: "{{n}} fichiers du dossier n'ont pas été déplacés",
        line: "Ils ont été supprimés, ou transformés en quelque chose qui ne peut pas être envoyé, pendant le déplacement :"
      },
      skills: {
        head: "Les compétences de {{name}} n'ont pas été déplacées",
        line: "L'app n'a pas pu lister les compétences fournies avec elle : elle n'a donc pas pu savoir lesquelles appartiennent à {{name}}, et n'en a déplacé aucune. La mémoire de {{name}} a été déplacée. Les compétences qui attendaient que vous les cochiez avant ce déplacement attendent toujours."
      }
    },
    row: {
      moving: "Déplacement en cours",
      moved: "Déplacé dans le {{office}}",
      agentMoving: "{{name}} est en cours de déplacement, cette action n'a donc pas été effectuée. Le déplacement continue. Réessayez quand il sera terminé.",
      resultWaits: "Un déplacement de {{name}} est terminé.",
      showResult: "Afficher le résultat",
      copyThere: {
        stopped: "Une copie est restée dans votre {{office}}, arrêtée",
        running: "Une copie est restée dans votre {{office}}, en marche",
        unknown: "Une copie est restée dans votre {{office}}. On ne sait pas si elle tourne."
      },
      copyOf: "Une copie de {{name}} venant de votre {{mainOffice}}.",
      skillsWait1: "1 compétence de votre {{office}} attend que vous la cochiez.",
      skillsWaitN: "{{n}} compétences de votre {{office}} attendent que vous les cochiez.",
      showSkills: "Afficher"
    },
    fail: {
      head: {
        clone: "Clonage impossible.",
        stop: "Impossible d'arrêter {{name}}.",
        sync: "Impossible de copier la mémoire.",
        start: "Impossible de démarrer {{name}} là-bas.",
        startCopy: "Impossible de démarrer la copie là-bas.",
        notReached: "Votre {{office}} n'a pas pu être joint.",
        stopBack: "Impossible d'arrêter {{name}}.",
        syncBack: "Impossible de copier la mémoire.",
        startBack: "Impossible de démarrer {{name}} ici.",
        startCopyBack: "Impossible de démarrer la copie ici.",
        upload: "Envoi impossible.",
        setup: "Impossible de configurer {{name}} là-bas."
      },
      why: {
        "clone-denied": "{{host}} n'a pas accepté le token que votre {{office}} conserve pour lui. Vérifiez que le token fonctionne toujours et a accès à ce dépôt, ou saisissez-en un nouveau dans la connexion Dépôts Git pour {{host}}. Puis réessayez.",
        "clone-not-found": "{{host}} n'a trouvé aucun dépôt à cette adresse. Vérifiez l'adresse, et que le token que votre {{office}} conserve pour {{host}} a le droit de voir ce dépôt.",
        "clone-no-credential": "{{host}} a demandé une authentification, et votre {{office}} ne conserve aucun identifiant pour lui. Ajoutez une connexion Dépôts Git pour {{host}} dans ce bureau, puis réessayez.",
        "clone-two-credentials": "Votre {{office}} a deux connexions Dépôts Git pour {{host}} : aucune n'est donc utilisée. Supprimez-en une, puis réessayez. L'app ne peut plus afficher un token supprimé.",
        "clone-not-https": "L'adresse de ce dépôt n'est pas une adresse https, et votre {{office}} ne clone qu'en https. Remplacez le dépôt distant git de {{folder}} par son adresse https, puis réessayez.",
        "clone-no-space": "Il n'y a pas assez de place dans votre {{office}} pour ce dépôt.",
        "clone-not-reached": "{{host}} était injoignable depuis votre {{office}}. Rien n'a été cloné. Réessayez.",
        "clone-failed": "Le clonage ne s'est pas terminé. « Détails » montre la réponse de git.",
        "sync-refused": "La mémoire, les compétences et les paramètres de {{name}} n'ont pas été acceptés.",
        "sync-failed": "La mémoire, les compétences et les paramètres de {{name}} n'ont pas pu être copiés.",
        "upload-failed": "Le dossier n'a pas pu être envoyé en entier, rien n'en a donc été laissé dans votre {{office}}.",
        "setup-failed": "La mémoire de {{name}} n'a pas pu être mise en place dans votre {{office}}. Rien n'a été cloné.",
        "clone-commit-gone": "Le commit sur lequel se trouvait {{name}} n'est plus sur le dépôt distant. Rien n'a été cloné. Poussez la branche {{branch}} depuis {{folder}} avec votre propre git, puis réessayez.",
        "clone-other-project": "Le dossier de {{name}} dans votre {{office}} contient un autre projet : rien n'y a donc été cloné et rien n'y a été modifié."
      },
      where: {
        neverStopped: "{{name}} n'a pas été déplacé. L'agent ne s'est jamais arrêté et travaille toujours dans votre {{mainOffice}}, avec sa conversation.",
        startedAgain: "{{name}} n'a pas été déplacé. L'agent a été arrêté, puis redémarré dans votre {{mainOffice}}, avec sa conversation.",
        startedAgainNew: "{{name}} n'a pas été déplacé. L'agent a été arrêté, puis redémarré dans votre {{mainOffice}}. Il commence une nouvelle conversation ici, avec sa mémoire.",
        notStarted: "{{name}} n'a pas été déplacé. L'agent a été arrêté et n'a pas pu être redémarré dans votre {{mainOffice}}. Cliquez sur « Démarrer » dans sa ligne là-bas.",
        copy: "Aucune deuxième copie ne tourne. {{name}} travaille toujours dans votre {{mainOffice}}, avec sa conversation.",
        neverStoppedBack: "{{name}} n'a pas été déplacé. L'agent ne s'est jamais arrêté et travaille toujours dans votre {{office}}, avec sa conversation.",
        startedAgainBack: "{{name}} n'a pas été déplacé. L'agent a été arrêté, puis redémarré dans votre {{office}}, avec sa conversation.",
        startedAgainNewBack: "{{name}} n'a pas été déplacé. L'agent a été arrêté, puis redémarré dans votre {{office}}. Il y commence une nouvelle conversation, avec sa mémoire.",
        notStartedBack: "{{name}} n'a pas été déplacé. L'agent a été arrêté et n'a pas pu être redémarré dans votre {{office}}. Cliquez sur « Démarrer » dans sa ligne là-bas.",
        copyBack: "Aucune deuxième copie ne tourne. {{name}} travaille toujours dans votre {{office}}, avec sa conversation.",
        copyArrived: "{{name}} n'a pas été déplacé. L'agent travaille de nouveau dans votre {{mainOffice}}, avec sa conversation. Une copie de {{name}} se trouve dans votre {{office}}, arrêtée. Démarrer cette copie crée un deuxième {{name}} qui ne partage pas cette conversation.",
        copyArrivedNew: "{{name}} n'a pas été déplacé. L'agent a été redémarré dans votre {{mainOffice}}, avec une nouvelle conversation et sa mémoire. Une copie de {{name}} se trouve dans votre {{office}}, arrêtée. Démarrer cette copie crée un deuxième {{name}} ; les deux ne partagent aucune conversation.",
        copyArrivedNotStarted: "{{name}} n'a pas été déplacé. L'agent a été arrêté et n'a pas pu être redémarré dans votre {{mainOffice}}. Cliquez sur « Démarrer » dans sa ligne là-bas. Une copie de {{name}} se trouve dans votre {{office}}, arrêtée. Démarrer cette copie crée un deuxième {{name}} ; les deux ne partagent aucune conversation.",
        startedAgainPlain: "{{name}} n'a pas été déplacé. Sa copie a été arrêtée, puis redémarrée dans votre {{office}}.",
        stayedStopped: "{{name}} n'a pas été déplacé. Sa copie dans votre {{office}} était déjà arrêtée et l'est toujours."
      },
      projectLeftThere: "Le dossier de projet que ce déplacement a apporté dans votre {{office}} y est toujours.",
      clearOwed: "Une partie de ce déplacement est encore dans votre {{office}}. Elle ne peut pas être démarrée, et elle sera supprimée la prochaine fois que votre {{office}} sera joignable.",
      here: {
        neverStopped: "{{name}} dans votre {{mainOffice}} ne s'est jamais arrêté et travaille toujours, avec sa conversation.",
        startedAgain: "{{name}} dans votre {{mainOffice}} a été arrêté, puis redémarré, avec sa conversation.",
        startedAgainNew: "{{name}} dans votre {{mainOffice}} a été arrêté, puis redémarré. L'agent commence une nouvelle conversation ici, avec sa mémoire.",
        notStarted: "{{name}} dans votre {{mainOffice}} a été arrêté et n'a pas pu être redémarré. Cliquez sur « Démarrer » dans sa ligne."
      }
    },
    check: {
      "not-valid": {
        head: "Impossible de vérifier ceci",
        line: "L'erreur vient de l'app, pas de vous. Rien n'a été déplacé."
      },
      "no-agent": {
        head: "{{name}} n'est plus là",
        line: "L'agent a été supprimé pendant que cette fenêtre était ouverte : il n'y a donc rien à déplacer."
      },
      "no-office": {
        head: "Votre {{office}} n'existe plus",
        line: "Il a été supprimé pendant que cette fenêtre était ouverte : rien ne peut donc y être déplacé."
      },
      orchestrator: {
        head: "{{name}} est l'orchestrateur de ce bureau et n'est jamais déplacé. Chaque bureau a son propre orchestrateur."
      },
      assistant: {
        head: "{{name}} est l'assistant et n'est jamais déplacé."
      },
      moving: {
        head: "{{name}} est déjà en cours de déplacement",
        line: "Un déplacement de {{name}} est en cours. Attendez qu'il soit terminé, puis vérifiez à nouveau."
      },
      "no-folder": {
        head: "{{folder}} est introuvable",
        line: "Le dossier de projet de {{name}} est introuvable sur cet ordinateur : il n'y a donc rien à envoyer. Remettez le dossier en place, puis vérifiez à nouveau."
      },
      "folder-unreadable": {
        head: "Un dossier dans {{folder}} est illisible",
        line: "Un dossier à l'intérieur de {{folder}} est illisible : l'app ne sait donc pas ce qui serait envoyé. Rien n'a été envoyé. Donnez-vous le droit de le lire, ou sortez-le de {{folder}}, puis vérifiez à nouveau."
      },
      "remote-not-https": {
        head: "Le projet ne peut pas encore être cloné là-bas",
        line: "Le dépôt distant git de {{folder}} a une adresse SSH : {{remote}}. Votre {{office}} ne clone qu'en https. Remplacez-la par l'adresse https du dépôt, puis vérifiez à nouveau."
      },
      "no-branch": {
        head: "{{folder}} n'est sur aucune branche",
        line: "Le projet est sur un commit, pas sur une branche. Passez {{folder}} sur une branche, puis vérifiez à nouveau."
      },
      "branch-not-pushed": {
        head: "La branche {{branch}} n'est pas sur le dépôt distant",
        line: "Elle n'a jamais été poussée, votre {{office}} ne peut donc pas la cloner. Faites un commit de ce qui n'est pas commité, poussez la branche, puis vérifiez à nouveau.",
        notCommitted: "Non commité :"
      },
      "office-asleep": {
        head: "Votre {{office}} est en veille, rien n'a donc pu être vérifié.",
        line: "Réveillez-le. Le déplacement sera vérifié à nouveau dès qu'il sera réveillé."
      },
      "office-not-reached": {
        head: "Votre {{office}} était injoignable, rien n'a donc pu être vérifié."
      },
      "office-refused": {
        head: "Votre {{office}} a répondu, mais n'a pas pu indiquer ce qu'il contient, rien n'a donc pu être vérifié.",
        line: "Vérifiez à nouveau."
      },
      "office-too-old": {
        head: "Votre {{office}} est plus ancien que cette app",
        line: "Votre {{office}} utilise une version plus ancienne que cette app : {{name}} n'y est donc pas encore déplacé. {{name}} continue de travailler dans votre {{mainOffice}}.",
        lineBack: "Votre {{office}} utilise une version plus ancienne que cette app : rien n'est donc encore rapatrié. Rien n'a été modifié."
      },
      "id-taken": {
        head: "Votre {{office}} a déjà un agent avec cet identifiant",
        line: "Un agent avec l'identifiant de {{name}}, {{id}}, se trouve dans votre {{office}}, et il n'y a pas été déplacé depuis votre {{mainOffice}}. L'app ne met pas {{name}} à sa place. {{name}} continue de travailler dans votre {{mainOffice}}."
      },
      removing: {
        head: "La copie là-bas est encore en cours de suppression",
        line: "La suppression de la copie de {{name}} dans votre {{office}} a commencé et n'est pas terminée. Vérifiez à nouveau."
      },
      "running-there": {
        head: "{{name}} tourne actuellement là-bas",
        line: "Un agent avec l'identifiant de {{name}} tourne dans votre {{office}}. Arrêtez-le là-bas, puis vérifiez à nouveau."
      },
      "other-project": {
        head: "La copie là-bas contient un autre projet",
        line: "Le dossier de la copie de {{name}} dans votre {{office}} n'est pas le projet de {{folder}} : ce déplacement ne l'utilise donc pas et ne l'écrase pas. Supprimez cette copie dans votre {{office}}, puis vérifiez à nouveau."
      },
      "no-room": {
        head: "Pas de place là-bas",
        memory: "Votre {{office}} manque de mémoire. Arrêtez ou retirez un agent là-bas, puis vérifiez à nouveau.",
        cpu: "Le CPU de votre {{office}} est presque entièrement occupé. Arrêtez ou retirez un agent là-bas, puis vérifiez à nouveau, ou vérifiez plus tard.",
        disk: "Le disque de votre {{office}} est presque plein. Supprimez des fichiers là-bas, puis vérifiez à nouveau."
      },
      engine: {
        head: "{{engine}} n'est pas connecté là-bas",
        line: "Connectez-vous une fois dans votre {{office}}. La connexion de cet ordinateur n'y est pas utilisée.",
        signIn: "Se connecter à {{engine}}"
      },
      "engine-unknown": {
        head: "Votre {{office}} n'a pas {{engine}}",
        line: "{{name}} tourne sur {{engine}}, et votre {{office}} ne l'a pas. {{name}} continue de travailler dans votre {{mainOffice}}."
      },
      "copy-needs-stop": {
        head: "{{name}} doit être arrêté ici pour cela",
        line: "{{folder}} n'a pas de dépôt distant git : le dossier est donc envoyé. Un dépôt envoyé pendant que {{name}} y fait des commits peut arriver endommagé. Cochez « Arrêter {{name}} dans votre {{mainOffice}} », ou arrêtez d'abord {{name}} ici. Puis vérifiez à nouveau."
      },
      "upload-too-large": {
        head: "{{folder}} est trop volumineux pour être envoyé"
      },
      "upload-too-many": {
        head: "{{folder}} contient trop de fichiers pour être envoyé"
      },
      upload: {
        line: "Il contient {{size}} répartis dans {{count}} fichiers. Les limites sont de 1 Go et 50 000 fichiers. Rien n'a été envoyé.",
        lineNoCount: "Les limites sont de 1 Go et 50 000 fichiers. Rien n'a été envoyé.",
        heaviest: "Les dossiers les plus lourds qu'il contient :",
        heavy: "{{name}}, {{size}}",
        after: "Sortez-en un de {{folder}}, ou faites-en un dépôt git avec un dépôt distant https. Puis vérifiez à nouveau."
      },
      branchNew: {
        head: "La branche {{branch}} n'est pas encore sur le dépôt distant",
        line: "Votre {{office}} clone {{remoteBranch}} et y crée {{branch}} par-dessus. {{branch}} n'a aucun commit propre : aucun commit n'est donc laissé de côté."
      },
      copyThere: {
        head: "{{name}} a déjà une copie dans votre {{office}}.",
        line: "Ce déplacement utilise cette copie. Sa mémoire est mise à jour. Rien n'est cloné à nouveau : le dossier de projet là-bas reste tel quel, et {{name}} y fait un pull pour récupérer le travail plus récent.",
        lineFolder: "Ce déplacement utilise cette copie. Sa mémoire est mise à jour. Rien n'est envoyé à nouveau : le dossier de projet là-bas reste tel qu'il a été envoyé. Ce que {{name}} y modifie ne revient pas dans ce dossier, et le travail plus récent d'ici n'y va pas."
      },
      "setting-up": {
        head: "{{name}} est encore en cours de configuration",
        line: "Une installation ou une connexion pour {{name}} attend sur cet ordinateur. Terminez-la ici, puis vérifiez à nouveau."
      },
      "no-copy-there": {
        head: "Votre {{office}} n'a aucune copie de {{name}} à rapatrier",
        line: "La copie y a été supprimée, ou n'est jamais arrivée. Rien n'a été modifié ici."
      }
    },
    checking: {
      head: "Vérification avant le déplacement",
      out: "Lecture de {{folder}} sur cet ordinateur, et votre {{office}} indique ce qu'il contient déjà et si {{engine}} y est connecté. Cela peut prendre jusqu'à une minute.",
      back: "Votre {{office}} est interrogé sur la copie de {{name}} qui s'y trouve, et {{folder}} est lu sur cet ordinateur. Cela peut prendre jusqu'à une minute."
    },
    upload: {
      what: {
        head: "{{folder}} n'est pas un dépôt git",
        line: "Le dossier est envoyé dans votre {{office}} à la place. Ce que {{name}} y modifie ne revient pas dans ce dossier. Le travail ne revient que par git."
      },
      noRemote: {
        head: "{{folder}} n'a pas de dépôt distant git",
        line: "Le dossier est envoyé dans votre {{office}} à la place, avec son historique git. Ce que {{name}} y modifie ne revient pas dans ce dossier. Pour que le travail revienne, ajoutez un dépôt distant avec une adresse https et faites un push avant le déplacement."
      },
      label: "Dossier à envoyer",
      hiveCopy: "Le cloud reçoit une copie des notes de bureau et de la mémoire de ce dossier. Elle n'est plus mise à jour après le déplacement.",
      size: "{{size}} dans {{count}} fichiers.",
      down: "{{name}} est arrêté pendant tout l'envoi et ne travaille pas pendant ce temps. Un gros dossier prend plusieurs minutes. Vous pouvez annuler pendant l'envoi : {{name}} est alors redémarré ici.",
      warn: {
        title: "Tout le contenu du dossier est envoyé, y compris les fichiers cachés comme .env.",
        body: "Les clés de ces fichiers se retrouveront dans votre {{office}}."
      },
      leftOut: {
        head1: "1 fichier est exclu",
        headN: "{{n}} fichiers sont exclus",
        overCap: "plus de 50 Mo",
        closedName: "un fichier portant ce nom n'est jamais envoyé",
        after: "Les dossiers vides et les liens ne sont pas envoyés. Un fichier qui peut être exécuté comme programme arrive sans cette autorisation.",
        link: "un lien",
        notAFile: "pas un fichier ordinaire",
        badName: "un nom qui ne peut pas être envoyé",
        tooLong: "son nom ou son chemin est trop long",
        badCharacter: "un caractère de son nom ne peut pas être envoyé",
        linkedWorktree: "un worktree git d'un autre projet, pas le travail propre à ce dossier",
        palaceCopy: "une ancienne copie ou le verrou du stockage de mémoire de cet ordinateur",
        icloudOnly: "uniquement dans iCloud, pas sur ce Mac"
      }
    },
    limits: {
      lfs: {
        head: "Gros fichiers gérés avec Git LFS",
        line: "Ils arrivent sous forme de petits fichiers pointeurs, pas les fichiers eux-mêmes."
      },
      gitSettings: {
        head: "Paramètres git de cet ordinateur",
        line: "Un proxy ou un certificat défini uniquement dans vos paramètres git ici n'est pas utilisé dans votre {{office}}."
      }
    },
    cancelled: {
      line: "Le déplacement a été annulé. {{name}} ne s'est jamais arrêté et travaille toujours dans votre {{mainOffice}}.",
      head: "Le déplacement a été annulé.",
      startedAgain: "{{name}} a été redémarré dans votre {{mainOffice}}, avec sa conversation.",
      startedAgainNew: "{{name}} a été redémarré dans votre {{mainOffice}}. Il commence ici une nouvelle conversation, avec sa mémoire.",
      notStarted: "{{name}} a été arrêté et n'a pas pu être redémarré dans votre {{mainOffice}}. Appuyez sur Démarrer dans sa ligne là-bas.",
      office: {
        cleared: "Il ne reste rien de ce déplacement dans votre {{office}}.",
        owed: "Votre {{office}} n'a pas pu être joint, donc ce qui a été envoyé y est encore pour l'instant. Cela ne peut pas être démarré, et ce sera supprimé la prochaine fois que votre {{office}} sera joignable.",
        copyStays: "La copie de {{name}} qui était déjà dans votre {{office}} y reste telle quelle, avec sa mémoire mise à jour."
      }
    },
    menu: {
      runIn: "Exécuter dans",
      setUp: "Configurer",
      head: "Exécuter {{name}} dans",
      bringBack: "Ramener"
    },
    cancelling: "Annulation en cours. En attente de la fin du clonage dans votre {{office}}.",
    cutOff: {
      head: "Un déplacement de {{name}} a été interrompu à la fermeture de Munder Difflin.",
      nothing: "Il n'en reste rien dans votre {{office}}.",
      copy: "Une copie de {{name}} est restée dans votre {{office}}.",
      notReached: "Votre {{office}} n'a pas encore été joint, on ne sait donc pas ce qui y reste du déplacement.",
      ok: "OK"
    },
    back: {
      here: {
        runs: "{{name}} tourne dans votre {{mainOffice}}. Il est arrêté ici pendant la copie de sa mémoire, puis redémarré avec sa conversation.",
        runsCustom: "{{name}} tourne dans votre {{mainOffice}}. Il est arrêté ici pendant la copie de sa mémoire, puis redémarré avec une nouvelle conversation.",
        stopped: "{{name}} est démarré dans votre {{mainOffice}} une fois sa mémoire copiée, avec une nouvelle conversation."
      },
      there: {
        ticked: "La copie reste arrêtée dans votre {{office}}. Une planification de ce bureau ne la démarre pas.",
        notTicked: "La copie continue de tourner dans votre {{office}} une fois sa mémoire copiée. Il y a alors deux {{name}}, un ici et un là-bas, qui ne partagent aucune conversation.",
        notTickedStopped: "La copie dans votre {{office}} est arrêtée, et ce déplacement ne la démarre pas. Une planification de ce bureau peut quand même la démarrer plus tard."
      },
      project: {
        folderHead: "Le dossier du projet reste dans votre {{office}}.",
        folderLine: "Il a été envoyé, donc ce que {{name}} y a modifié ne revient pas dans {{folder}}."
      }
    },
    skills: {
      head1: "1 compétence est revenue",
      headN: "{{n}} compétences sont revenues",
      line: "{{name}} ne les utilise ici qu'une fois que vous les avez cochées. Une compétence modifiée que vous ne cochez pas reste telle que {{name}} l'avait ici.",
      rowNew: "{{skill}} · Nouvelle",
      rowChanged: "{{skill}} · Modifiée",
      take: "Utiliser les compétences cochées",
      taken: "{{name}} utilise désormais celles-ci ici :",
      left1: "1 compétence attend encore. {{name}} ne l'utilise pas ici.",
      leftN: "{{n}} compétences attendent encore. {{name}} ne les utilise pas ici.",
      refused: {
        head1: "1 compétence n'a pas été reprise et attend encore",
        headN: "{{n}} compétences n'ont pas été reprises et attendent encore",
        line: "Les compétences propres à {{name}} ici sont inchangées.",
        "changed-here": "{{skill}} : modifiée sur cet ordinateur depuis son retour, elle n'est donc pas écrasée",
        link: "{{skill}} : son emplacement ici passe par un lien, et l'app n'écrit pas à travers les liens",
        "too-large": "{{skill}} : plus grande que ce que l'app écrit pour un seul fichier",
        "write-failed": "{{skill}} : n'a pas pu être écrite. Réessayez."
      },
      noneTaken: "Aucune compétence n'a été reprise, et toutes attendent encore. Réessayez.",
      lineNew1: "{{name}} ne l'utilise ici qu'une fois que vous l'avez cochée.",
      lineChanged1: "{{name}} ne l'utilise ici qu'une fois que vous l'avez cochée. D'ici là, elle reste telle que {{name}} l'avait ici.",
      title: "Compétences en attente pour {{name}}",
      waits1: "1 compétence attend encore",
      waitsN: "{{n}} compétences attendent encore"
    },
    remove: {
      menu: "Supprimer cette copie",
      title: "Supprimer cette copie de {{name}} ?",
      button: "Supprimer la copie",
      buttonAgain: "Supprimer à nouveau",
      what: {
        both: "La mémoire de la copie et son dossier de projet dans votre {{office}} sont supprimés.",
        memoryOnly: "La mémoire de la copie dans votre {{office}} est supprimée. Aucun dossier de projet n'est supprimé.",
        elsewhere: "Le dossier dans lequel travaille cette copie reste tel quel, et il n'a pas été examiné.",
        neverArrived: "Cette copie n'est jamais arrivée. Seul ce que son déplacement a apporté dans votre {{office}} est supprimé.",
        halfRemoved: "Une suppression de cette copie a été lancée et ne s'est pas terminée. Ce qui en reste dans votre {{office}} est supprimé.",
        notTouched: "{{name}} dans votre {{mainOffice}} n'est pas touché."
      },
      lost: {
        head: "Le travail qui n'a pas été poussé sera supprimé.",
        headNoCheck: "Impossible de vérifier s'il y a du travail qui n'a pas été poussé.",
        headAlso: "Supprimé avec cette copie",
        onlyHere: "Il n'existe que dans cette copie.",
        notRepo: "Le dossier de projet de la copie n'est pas un dépôt git avec un dépôt distant, donc ce qui y a été modifié ne peut pas être listé. Tout est supprimé.",
        notChecked: "Le dossier de projet de la copie n'a pas pu être vérifié. Le travail qui n'y a jamais été poussé est supprimé avec lui.",
        memory: "Ce que cette copie a appris depuis son dernier retour est supprimé avec elle.",
        mail1: "1 message non lu dans la boîte de réception de la copie.",
        mailN: "{{n}} messages non lus dans la boîte de réception de la copie.",
        mailUnknown: "Des messages non lus dans la boîte de réception de la copie, s'il y en a. Ils n'ont pas pu être comptés.",
        files1: "1 fichier dans le dossier de la copie qu'aucun déplacement n'emporte, comme une note ou un plan.",
        filesN: "{{n}} fichiers dans le dossier de la copie qu'aucun déplacement n'emporte, comme des notes et des plans.",
        filesUnknown: "Des fichiers dans le dossier de la copie qu'aucun déplacement n'emporte, comme des notes et des plans, s'il y en a. Ils n'ont pas pu être comptés."
      },
      skills1: "1 compétence revenue de votre {{office}} attend encore que vous la cochiez. Elle est abandonnée.",
      skillsN: "{{n}} compétences revenues de votre {{office}} attendent encore que vous les cochiez. Elles sont abandonnées.",
      changed: "Une nouvelle vérification montre que cela a changé. Rien n'a été supprimé. Lisez-le, puis supprimez la copie.",
      wait: {
        asking: "Vérification de ce qui serait supprimé",
        removing: "Suppression de la copie"
      },
      running: {
        head: "Cette copie est en cours d'exécution",
        line: "Arrêtez-la, puis supprimez-la."
      },
      moving: {
        head: "Cette copie est en cours de déplacement",
        line: "Supprimez-la une fois le déplacement terminé."
      },
      notReached: {
        head: "Votre {{office}} n'a pas pu être joint",
        line: "Cette copie ne peut pas être supprimée tant qu'il n'est pas joignable. Rien n'a été supprimé."
      },
      gone: {
        head: "Cette copie a déjà disparu",
        line: "Votre {{office}} n'a plus de copie de {{name}}. Il n'y a rien à supprimer."
      },
      faultAsk: {
        head: "Impossible de vérifier"
      },
      faultPress: {
        head: "La copie n'a pas pu être supprimée"
      },
      fault: {
        line: "Le problème ne vient pas de ce que vous avez fait. Rien n'a été supprimé.",
        lineNotKnown: "Le problème ne vient pas de ce que vous avez fait. On ne sait pas si une partie a été supprimée."
      },
      busy: "Cette copie est occupée en ce moment, elle n'a donc pas été supprimée. Rien n'a été supprimé. Réessayez dans un instant.",
      agentMoving: "{{name}} est en cours de déplacement, sa copie n'a donc pas été supprimée. Le déplacement continue. Réessayez quand il sera terminé.",
      notRemoved: {
        head: "La copie n'a pas été entièrement supprimée",
        list: "Non supprimé :",
        after: "Elle ne peut pas être démarrée. Supprimez-la à nouveau pour terminer."
      },
      left: {
        project: "son dossier de projet",
        memory: "sa mémoire",
        row: "sa ligne dans votre {{office}}",
        base: "un enregistrement de sa mémoire conservé par votre {{office}}"
      },
      projectLeft: "La copie a été supprimée. Un dossier de projet est encore dans votre {{office}} ; il n'a pas été supprimé.",
      noAnswer: {
        head: "Votre {{office}} n'a pas répondu",
        line: "On ne sait pas si la copie a été supprimée."
      }
    }
  },
  office: {
    main: "Bureau principal",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "Cet éditeur affiche des fichiers de votre {{office}}.",
        body: "La fenêtre depuis laquelle il a été ouvert affiche maintenant un autre bureau."
      },
      closeUnsaved: {
        head: "Non fermé.",
        body: "Des fichiers de cette fenêtre ont des modifications non enregistrées. Enregistrez-les, puis fermez-la.",
        button: "Fermer sans enregistrer"
      }
    },
    screen: {
      mainOnly: {
        head: "Cet écran appartient à votre {{mainOffice}}.",
        body: "Il n'est pas affiché dans une fenêtre de votre {{office}}. Les agents de votre {{office}}, dont son orchestrateur, figurent dans la liste des agents de cette fenêtre."
      }
    },
    classic: {
      greyed: "Classic ne fonctionne que dans votre {{mainOffice}}. Passez d'abord à votre {{mainOffice}}."
    },
    notYet: {
      hint: "Pas encore dans un bureau",
      sentence: "Pas encore disponible dans un bureau.",
      add: {
        head: "On ne peut pas encore ajouter d'agents dans un bureau.",
        body: "Pour en amener un ici, passez à votre {{mainOffice}} et utilisez « Exécuter dans » sur un agent là-bas.",
        button: "Passer au {{mainOffice}}"
      }
    },
    agentMenu: {
      tools: "Outils (MCP)",
      role: "Changer le rôle",
      engine: "Changer le moteur ou le modèle",
      connections: "Connexions",
      remove: "Supprimer"
    },
    action: {
      notRunning: {
        head: "Votre {{office}} n'est pas démarré.",
        body: "Rien n'a été modifié. Démarrez le bureau, puis réessayez."
      },
      asleep: {
        head: "Votre {{office}} est en veille.",
        body: "Rien n'a été modifié. Réveillez le bureau, puis réessayez."
      },
      notReached: {
        head: "Votre {{office}} n'a pas pu être joint.",
        body: "Rien n'a été modifié. Réessayez dans un instant.",
        ended: "Rien n'a été modifié."
      },
      refused: {
        head: "Non effectué.",
        body: "Votre {{office}} n'a pas effectué cette action, et rien n'a été modifié. Réessayez."
      },
      failed: {
        head: "Votre {{office}} n'a pas pu terminer cette action."
      },
      noAnswer: {
        head: "Votre {{office}} n'a pas répondu.",
        body: "On ne sait pas si cela a été fait. Rouvrez le menu de {{name}} pour le vérifier.",
        rename: "On ne sait pas si le nom a été modifié. La ligne de l'agent affiche son nom actuel."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "Un paiement pour votre licence Pro n'est pas passé."
    },
    awaitingCard: {
      title: "Votre licence Pro attend une carte de paiement."
    },
    unchecked: {
      title: "Munder Difflin n'a pas pu vérifier votre licence Pro depuis 14 jours.",
      note: "Une nouvelle vérification a lieu toutes les 15 minutes tant que cet ordinateur est en ligne.",
      checkAgain: "Vérifier à nouveau"
    },
    confirmed: {
      title: "Votre licence Pro est confirmée.",
      body: "Vous pouvez repasser en PRO."
    },
    gone: {
      title: "Cet ordinateur n'a plus votre clé de licence Pro.",
      note: "La clé a été remplacée, transférée sur un autre ordinateur ou libérée de celui-ci."
    },
    ended: {
      title: "Votre licence Pro a pris fin.",
      body: "Munder Difflin est maintenant en mode Classic.",
      cloudExport: "D'ici là, vous pouvez télécharger son dernier export dans les Paramètres.",
      openSettings: "Ouvrir les Paramètres",
      cloudStopped: "Votre Cloud Office s'est arrêté le {{stopped}}. Tout son contenu est conservé jusqu'au {{deleted}}, puis supprimé, sauf si Pro est renouvelé d'ici là.",
      cloudOfficeStopped: "Arrêté le {{stopped}}. Supprimé le {{deleted}}, sauf si vous ajoutez à nouveau Cloud Office.",
      cloudDeleted: "Votre Cloud Office et tout son contenu ont été supprimés le {{deleted}}."
    }
  },
  cloud: {
    held: {
      chip: "{{count}} en attente",
      text: "En attente : la zone de saisie de {{name}} contient du texte. Ce message est saisi dès que la zone est vide.",
      textHead: "En attente : la zone de saisie de {{name}} contient « {{head}} ». Ce message est saisi dès que la zone est vide.",
      unread: "En attente : le bureau ne peut pas voir si la zone de saisie de {{name}} est vide. Ce message est saisi après le prochain message envoyé là-bas.",
      unknown: "En attente : le bureau ne sait pas encore ce que fait {{name}}. Ce message est saisi après sa prochaine étape.",
      paused: "En attente : les livraisons à {{name}} sont désactivées.",
      question: "En attente : une question est ouverte sur l'écran de {{name}}. Ce message est saisi dès qu'elle a reçu une réponse.",
      menu: "En attente : un menu est ouvert sur l'écran de {{name}}. Ce message est saisi dès qu'il est fermé.",
      codexScreen: "En attente : l'écran de {{name}} affiche un panneau Codex, pas son invite. Ce message est saisi dès que l'invite revient.",
      moment: "Brève attente : ce message est saisi chez {{name}} dans un instant.",
      working: "En attente : {{name}} est en train de travailler. Ce message est saisi à la fin de son tour.",
      unconfirmed: "Pas encore confirmé : le bureau n'a pas indiqué qu'il garde ce message pour {{name}}. Il reste ici jusqu'à ce qu'il soit saisi.",
      notTaken: "Non confirmé : ce message a été saisi chez {{name}} sans signe qu'il ait été pris. Il n'est pas saisi à nouveau de lui-même ; Envoyer quand même le saisit une fois de plus.",
      now: {
        title: "Saisir ce message chez {{name}} maintenant, quoi qu'il attende. Ce que quelqu'un a laissé dans sa zone de saisie passe d'abord dans votre zone de message.",
        done: "Ce message est saisi chez {{name}} maintenant.",
        doneKept: "Zone de saisie de {{name}} vidée, son texte est dans votre zone de message. Ce message est saisi chez {{name}} maintenant.",
        waitsKept: "Zone de saisie de {{name}} vidée, son texte est dans votre zone de message, mais ce message attend encore. La ligne en dessous dit pourquoi.",
        typed: "Ce message a déjà été saisi chez {{name}}.",
        gone: "{{name}} ne tourne pas, donc ce message attend son prochain démarrage.",
        busy: "Le bureau est en train de saisir chez {{name}}. Réessayez dans un instant.",
        unread: "Le bureau ne voit pas la zone de saisie de {{name}}, donc rien n'a été saisi. Ce message attend encore.",
        not: "Ce message n'a pas été saisi, il attend donc encore {{name}}.",
        old: "Votre Cloud Office utilise une version plus ancienne et ne peut pas encore envoyer un seul message tout de suite. Ce message attend encore {{name}}.",
        oldTitle: "Votre Cloud Office utilise une version plus ancienne et ne peut pas encore faire cela."
      },
      edit: {
        title: "Reprendre ce message dans votre zone de message pour le modifier, puis le renvoyer. {{name}} ne le reçoit pas avant.",
        done: "Repris. Son texte est dans votre zone de message. Modifiez-le et renvoyez-le. {{name}} ne le reçoit pas avant.",
        old: "Votre Cloud Office utilise une version plus ancienne et ne peut pas encore reprendre les messages. Ce message attend encore {{name}}.",
        oldTitle: "Votre Cloud Office utilise une version plus ancienne et ne peut pas encore reprendre les messages."
      },
      cancel: {
        title: "Annuler ce message. {{name}} ne le recevra pas.",
        done: "Annulé. {{name}} ne recevra pas ce message.",
        gone: "Ce message n'attend plus {{name}}.",
        typed: "Ce message a déjà été saisi chez {{name}}, il ne peut donc pas être annulé.",
        busy: "Ce message est en cours de saisie chez {{name}}, il n'a donc pas été annulé.",
        not: "Votre Cloud Office n'a pas annulé ce message, il attend donc encore {{name}}.",
        old: "Votre Cloud Office utilise une version plus ancienne et ne peut pas encore annuler les messages. Ce message attend encore {{name}}.",
        oldTitle: "Votre Cloud Office utilise une version plus ancienne et ne peut pas encore annuler les messages.",
        local: "Retiré de cette liste. Il a été envoyé avant la réponse de votre Cloud Office, il peut donc encore parvenir à {{name}}."
      },
      anyway: {
        button: "Envoyer quand même",
        workingTitle: "Saisir ce message chez {{name}} maintenant, pendant son travail",
        againTitle: "Saisir ce message chez {{name}} une fois de plus. Vérifiez d'abord son terminal : il est peut-être déjà passé.",
        againDone: "Ce message est saisi à nouveau chez {{name}} maintenant.",
        workingDone: "Ce message est saisi chez {{name}} maintenant, pendant son travail.",
        workingWaits: "Ce message attend encore {{name}}. La ligne en dessous dit pourquoi.",
        busy: "Vidage de la zone…",
        title: "Vider la zone de saisie de {{name}}, mettre son texte dans votre zone de message, puis envoyer ce message",
        done: "Zone de saisie de {{name}} vidée. Son texte est dans votre zone de message, et ce message est saisi ensuite.",
        doneWaits: "Zone de saisie de {{name}} vidée, mais une touche y a été tapée depuis, donc ce message attend. Son texte est dans votre zone de message.",
        doneEmpty: "La zone de saisie de {{name}} est maintenant vide, et ce message est saisi ensuite.",
        still: "La zone de saisie de {{name}} contient encore du texte, donc ce message attend.",
        stillKept: "La zone de saisie de {{name}} contient encore du texte, donc ce message attend. Son texte est dans votre zone de message.",
        gone: "Le terminal de {{name}} ne tourne pas, donc rien n'a été vidé.",
        goneKept: "Le terminal de {{name}} s'est arrêté pendant le vidage de sa zone de saisie. Son texte est dans votre zone de message.",
        not: "La zone de saisie de {{name}} n'a pas été vidée, donc ce message attend.",
        notKept: "La zone de saisie de {{name}} n'a pas été vidée, donc ce message attend. Son texte est dans votre zone de message."
      }
    },
    agent: {
      read: {
        inbox: "Lecture de la boîte de réception de {{name}} depuis votre {{office}}",
        tasks: "Lecture des tâches de {{name}} depuis votre {{office}}",
        temps: "Lecture des intérimaires depuis votre {{office}}",
        history: "Lecture de l'historique de {{name}} depuis votre {{office}}",
        details: "Lecture des détails de {{name}} depuis votre {{office}}"
      },
      stale: {
        word: "Données antérieures.",
        inbox: "La boîte de réception de {{name}} n'a pas pu être lue à l'instant. Cette liste date de {{time}}.",
        tasks: "Les tâches de {{name}} n'ont pas pu être lues à l'instant. Cette liste date de {{time}}.",
        temps: "Les intérimaires n'ont pas pu être lus à l'instant. Cette liste date de {{time}}.",
        history: "L'historique de {{name}} n'a pas pu être lu à l'instant. Il date de {{time}}.",
        details: "Les détails de {{name}} n'ont pas pu être lus à l'instant. Ils datent de {{time}}. Rien ne peut être modifié ici tant que votre {{office}} ne répond pas."
      },
      none: {
        inbox: "La boîte de réception de {{name}} n'a pas pu être lue depuis votre {{office}}.",
        tasks: "Les tâches de {{name}} n'ont pas pu être lues depuis votre {{office}}.",
        temps: "Les intérimaires n'ont pas pu être lus depuis votre {{office}}.",
        history: "L'historique de {{name}} n'a pas pu être lu depuis votre {{office}}.",
        details: "Les détails de {{name}} n'ont pas pu être lus depuis votre {{office}}."
      },
      readAgain: "Relire",
      readOnly: "Lecture seule jusqu'à ce que votre {{office}} réponde.",
      ideOff: "Les fichiers de votre {{office}} ne s'ouvrent pas dans l'IDE.",
      box: {
        paused: "la saisie est en pause jusqu'au retour de la connexion",
        offline: "cet ordinateur est hors ligne",
        hint: "va dans sa boîte de réception, dans votre {{office}}",
        delivering: "Livraison en cours",
        delivered: "Livré dans la boîte de réception de {{name}}, dans votre {{office}}.",
        notDelivered: {
          word: "Non livré.",
          unreachable: "Votre {{office}} n'a pas pu être joint. Votre message est toujours dans la zone.",
          refused: "Votre {{office}} n'a pas accepté le message. Votre message est toujours dans la zone."
        },
        unconfirmed: {
          word: "Non confirmé.",
          text: "Votre {{office}} n'a pas répondu à temps. Le message est peut-être arrivé, donc ne le renvoyez pas : il reste dans la liste ci-dessus jusqu'à ce qu'il soit saisi."
        },
        notSteered: {
          word: "Non réorienté.",
          text: "Votre {{office}} ne l'a pas accepté. Votre message est toujours dans la zone."
        },
        why: {
          starting: "Votre {{office}} démarre. Envoyez quand il sera prêt.",
          link: "Pas connecté à votre {{office}}. Son titre dans la liste des agents en indique la raison.",
          signIn: "Connectez-vous d'abord à {{engine}} dans votre {{office}}.",
          agentStopped: "{{name}} est arrêté. Démarrez-le depuis la liste des agents.",
          agentStarting: "{{name}} démarre. Envoyez quand il sera prêt."
        }
      },
      tooOld: "Votre {{office}} doit être mis à jour pour cela.",
      notRunning: "{{name}} ne tourne pas.",
      compactHeld: "{{name}} est occupé, rien n’a été compacté. Réessayez quand il sera libre.",
      compactFailed: "Impossible de compacter {{name}}. Réessayez."
    },
    teamInactive: "Votre équipe n'est pas active pour le moment, son Cloud Office ne peut donc pas être utilisé. Demandez à l'administrateur de votre équipe.",
    none: {
      line: "Vous n'avez pas encore de Cloud Office."
    },
    open: {
      button: "Ouvrir le Cloud Office",
      short: "Ouvrir",
      line: "Votre Cloud Office est en marche. Ouvrez-le pour voir vos agents.",
      failed: {
        noDevice: "Votre compte n'accepte pas les requêtes de cet ordinateur pour le moment. Confirmez cet ordinateur, puis réessayez.",
        noAccess: "Ce compte n'a pas de Cloud Office pour le moment.",
        other: "Impossible d'ouvrir votre Cloud Office. Réessayez dans un instant."
      }
    },
    "export": {
      head: "Export du {{day}}",
      what: "Environ {{size}}. Les agents de votre bureau, leur mémoire et ses projets, dans un seul fichier .tar.",
      left: "Les connexions et les clés enregistrées n'y figurent pas. Le bureau et cet export seront supprimés le {{deleted}}.",
      download: "Télécharger",
      fileName: "Cloud Office {{day}}.tar",
      progress: "{{done}} sur environ {{size}}",
      saved: "Enregistré dans {{folder}} sous le nom {{file}}.",
      savedChip: "Enregistré",
      failed: {
        word: "Impossible de télécharger l'export.",
        noAnswer: "Notre serveur n'a pas répondu. Rien n'a été enregistré.",
        stopped: "Le téléchargement s'est arrêté avant la fin. La partie déjà enregistrée a été supprimée."
      },
      altered: {
        word: "Cet export n'a pas passé la vérification.",
        text: "Ce qui est arrivé ne correspond pas à ce qui a été enregistré le {{day}}, donc le fichier n'a pas été conservé.",
        ifSame: "Si le même message s'affiche, écrivez-nous à support@harnessmd.com."
      },
      space: {
        word: "Espace insuffisant.",
        darwin: "Ce Mac a besoin d'environ {{size}} d'espace libre pour l'enregistrer.",
        other: "Cet ordinateur a besoin d'environ {{size}} d'espace libre pour l'enregistrer."
      },
      none: {
        head: "Il n'y a aucun export à télécharger.",
        text: "Aucun export de votre Cloud Office ne s'est terminé avant son arrêt."
      },
      writeToUs: "Écrivez-nous à support@harnessmd.com."
    },
    settings: {
      licenceStopped: "Arrêté le {{stopped}}. Supprimé le {{deleted}}, sauf si Pro est renouvelé.",
      officeStopped: "Arrêté le {{stopped}}. Supprimé le {{deleted}}, sauf si vous ajoutez à nouveau Cloud Office.",
      licenceDeleted: "Supprimé le {{deleted}}.",
      chip: {
        stopped: "Arrêté",
        deleted: "Supprimé"
      }
    },
    size: {
      title: "Taille",
      intro: "La taille de la machine de votre Cloud Office. Elle tourne pour toujours.",
      cpu: "CPU",
      memory: "Mémoire",
      disk: "Disque",
      cpuValue_one: "1 vCPU",
      cpuValue_other: "{{count}} vCPU",
      cpuValue_many: "{{count}} vCPU",
      gb: "{{count}} Go",
      diskNote: "Le disque ne peut que grandir. Il ne peut pas être réduit.",
      smaller: "Plus petit qu'actuellement",
      cost: "Environ {{cost}} par mois aux tarifs de Fly",
      costWhy: "Une estimation basée sur les tarifs publiés par Fly, relevés le {{date}}.",
      fits: "Pas de nombre fixe d'agents : une taille plus grande en accueille davantage.",
      now: "Actuellement : {{cpu}}, {{memory}} de mémoire, {{disk}} de disque.",
      button: "Redimensionner",
      confirm: {
        title: "Redimensionner votre Cloud Office ?",
        fromTo: "De {{from}} à {{to}}.",
        restartTitle: "Il redémarre.",
        restart: "Votre Cloud Office redémarre pour changer son CPU ou sa mémoire. Cela prend quelques secondes ; ses agents reviennent dès qu'il est prêt.",
        growRestartTitle: "Il peut redémarrer.",
        growRestart: "Fly redémarre parfois votre Cloud Office pour agrandir son disque. Cela prend quelques secondes ; ses agents reviennent dès qu'il est prêt.",
        growTitle: "Le disque ne peut que grandir.",
        grow: "Ensuite, le disque ne pourra plus être réduit en dessous de {{disk}}."
      },
      busy: "Votre Cloud Office redémarre. Il revient dans quelques secondes.",
      busyDisk: "Le disque de votre Cloud Office s'agrandit. Il peut redémarrer pendant quelques secondes.",
      chip: "Redimensionnement",
      doneTitle: "Redimensionné.",
      done: "Votre Cloud Office a maintenant {{cpu}}, {{memory}} de mémoire et un disque de {{disk}}.",
      refused: {
        title: "Non redimensionné.",
        busy: "Votre Cloud Office est occupé par une autre modification. Il est inchangé. Réessayez dans une minute.",
        tooSmall: "Le disque ne peut pas être plus petit que maintenant, soit {{disk}}. Rien n'a changé.",
        off: "Le redimensionnement est désactivé. Votre Cloud Office est inchangé.",
        fly: "Fly a refusé la modification. Votre Cloud Office est inchangé. Réessayez.",
        failedTitle: "Redimensionnement inachevé.",
        failed: "Le redimensionnement ne s'est pas terminé, ou l'app n'a pas pu savoir comment il s'est terminé. Votre Cloud Office est peut-être inchangé, ou n'a que son nouveau disque. Vérifiez les tailles à côté de « Actuellement », puis réessayez."
      },
      costList: "{{cost}} par mois",
      nowUnread: "Impossible de lire la taille pour le moment.",
      notOffered: "La taille de votre Cloud Office ne peut pas être modifiée ici.",
      notRead: "Impossible de lire les tailles pour le moment. Votre Cloud Office est inchangé."
    },
    enable: {
      title: "Cloud Office",
      menu: "Découvrir Cloud Office",
      fact: {
        what: "Votre propre ordinateur dans le cloud, avec son propre orchestrateur. Les agents qui y tournent continuent de travailler quand ce portable est fermé.",
        limit: "Autant d'agents que votre machine peut en porter, orchestrateur compris. Quand son CPU, sa mémoire ou son disque est presque plein, un nouvel agent ne peut pas démarrer tant qu'il n'y a pas de place : arrêtez ou retirez un agent, ou supprimez des fichiers là-bas.",
        sleep: "Il est toujours allumé, jour et nuit.",
        samePrice: "Le prix reste le même, peu importe combien il travaille.",
        plan: "Les agents utilisent votre propre forfait Claude ou ChatGPT. Vous vous connectez une seule fois sur le Cloud Office.",
        data: "Votre code et vos notes qui s'y trouvent vous appartiennent.",
        dataCopy: "Une copie est enregistrée chaque jour et vous pouvez la télécharger à tout moment."
      },
      price: "pour {{days}} jours, en plus de Pro",
      once: "Un seul paiement. Il ne se renouvelle pas automatiquement.",
      free: "Un Cloud Office vient avec Max, Pro inclus.",
      notOpen: "Cloud Office n'est pas encore ouvert à tous les comptes Pro. Nous l'activons compte par compte.",
      addOnNeeded: "Un Cloud Office vient avec Max, Pro inclus. Prends Max sur notre site, puis configure-le ici.",
      button: {
        addOn: "Prendre Max",
        notNow: "Pas maintenant",
        seePro: "Voir Pro",
        tryAgain: "Réessayer",
        close: "Fermer",
        create: "Créer mon Cloud Office",
        hide: "Masquer",
        later: "Plus tard",
        signIn: "Suivant : se connecter",
        tryNow: "Essayer maintenant",
        settingUp: "Configuration",
        connect: "Connecter cet ordinateur"
      },
      paid: {
        word: "Merci.",
        text: "Votre Cloud Office est en cours de configuration. Il vous reste d'abord un choix à faire."
      },
      starting: {
        word: "Configuration en cours.",
        text: "Votre Cloud Office est en cours de configuration. Cela prend environ une minute. Vous pouvez fermer cette fenêtre."
      },
      slow: {
        word: "Plus long que d'habitude.",
        text: "Cela prend habituellement environ une minute. Nous continuons d'essayer. Vous pouvez attendre, fermer cette fenêtre ou réessayer."
      },
      retrying: {
        word: "Cela n'a pas abouti.",
        text: "La demande de configuration a échoué. Nous la renvoyons toutes les 30 secondes. Vous pouvez attendre, fermer cette fenêtre ou réessayer maintenant."
      },
      stillStarting: {
        word: "Démarrage en cours.",
        reserve: "La réservation de votre ordinateur prend plus de temps que d'habitude. Nous réessayons nous-mêmes toutes les 30 secondes et vous préviendrons ici quand il sera prêt.",
        start: "Votre ordinateur est réservé et met plus de temps que d'habitude à démarrer. Nous réessayons nous-mêmes toutes les 30 secondes et vous préviendrons ici quand il sera prêt."
      },
      engine: {
        label: "Choisissez le moteur de son orchestrateur",
        hint: "L'orchestrateur gère le Cloud Office. Il utilise le forfait avec lequel vous vous y connectez.",
        once: "Ce choix se fait une seule fois. Vous pouvez le modifier jusqu'à la création de votre Cloud Office.",
        choose: "Choisir",
        chosen: "Choisi",
        footNone: "Choisissez d'abord un moteur."
      },
      step: {
        reserve: "Réservation de votre ordinateur",
        start: "Démarrage de l'ordinateur",
        michael: "Démarrage de son orchestrateur"
      },
      create: {
        foot: "Environ une minute. Vous pouvez fermer cette fenêtre."
      },
      ready: {
        word: "Votre Cloud Office est prêt.",
        text: "Son orchestrateur est en place. Ensuite, connectez-vous à {{engine}} sur celui-ci pour que vos agents puissent démarrer."
      },
      notCreated: {
        word: "Pas encore créé.",
        text: "Nous n'avons pas pu vous réserver d'ordinateur pour l'instant. Nous continuons d'essayer et vous préviendrons ici quand il sera prêt.",
        textTerm: "Nous n'avons pas pu vous réserver d'ordinateur pour l'instant. Nous continuons d'essayer et vous préviendrons ici quand il sera prêt. Vos {{days}} jours commencent quand il est prêt.",
        textStart: "Votre ordinateur est réservé, mais il n'a pas démarré à temps. Appuyez sur Essayer maintenant et nous vous préviendrons ici quand il sera prêt.",
        textStartTerm: "Votre ordinateur est réservé, mais il n'a pas démarré à temps. Appuyez sur Essayer maintenant et nous vous préviendrons ici quand il sera prêt. Vos {{days}} jours commencent quand il est prêt."
      },
      offline: {
        word: "Hors ligne.",
        text: "Cet ordinateur est hors ligne. Ajoutez Cloud Office quand vous serez de nouveau en ligne."
      },
      chip: {
        settingUp: "Configuration"
      },
      settingUpLine: "Premier démarrage de votre Cloud Office. Environ une minute.",
      problem: {
        failed: {
          word: "Pas encore créé.",
          text: "Un problème de notre côté l'a bloqué, et l'un de nous doit le corriger. Revenez voir ici plus tard."
        },
        noDevice: {
          word: "Connectez d'abord cet ordinateur.",
          text: "Votre compte n'accepte pas les requêtes de cet ordinateur pour le moment, donc aucun Cloud Office ne peut être configuré depuis celui-ci. Connectez-le dans Paramètres, Connexions."
        },
        removed: {
          word: "Supprimé.",
          text: "Ce Cloud Office a été supprimé et ne fonctionne plus."
        },
        stopped: {
          word: "Arrêté."
        },
        rate_limited: {
          word: "Trop de tentatives.",
          text: "Patientez un instant, puis réessayez."
        },
        server_error: {
          word: "Pas encore créé.",
          text: "Notre serveur a rencontré un problème. Réessayez dans un instant."
        },
        invalid_body: {
          word: "Pas créé.",
          text: "Notre serveur n'a pas accepté cette configuration, donc réessayer donnera la même réponse. Il ne prend sans doute pas encore en charge le moteur choisi. Choisissez un autre moteur ou attendez une mise à jour."
        },
        upstream_unavailable: {
          word: "Non activé.",
          text: "Les Cloud Offices ne sont pas activés pour le moment. Réessayez plus tard."
        },
        not_available: {
          word: "Pas dans cette version.",
          text: "Cette version de Munder Difflin ne peut pas joindre Cloud Office."
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Replier le Sandbox Office",
      show: "Afficher le Sandbox Office",
      elsewhere: "Votre Sandbox Office est ouvert dans une autre instance de Munder Difflin sur ce Mac. Il ne peut être ouvert qu'à un seul endroit à la fois.",
      down: {
        tooOld: "Votre Sandbox Office a été configuré avec une autre version de Munder Difflin, et cette version ne peut pas s'y connecter. Votre travail y est conservé.",
        signedOut: "Votre Sandbox Office n'a pas accepté la clé de cette app, donc l'app ne peut pas s'y connecter. Votre travail y est conservé."
      },
      line: {
        connecting: "Connexion à votre Sandbox Office.",
        down: "Impossible de joindre votre Sandbox Office."
      },
      signin: {
        where: "Sur votre Sandbox Office",
        claude: {
          footer: "Le code est envoyé directement à Claude Code sur votre Sandbox Office. Nous ne le conservons pas.",
          done: "Claude Code est connecté sur votre Sandbox Office. Les agents peuvent maintenant démarrer ici.",
          notSent: "Le code n'est pas parvenu à votre Sandbox Office. Appuyez sur Continuer pour le renvoyer."
        },
        codex: {
          done: "Codex est connecté sur votre Sandbox Office. Les agents peuvent maintenant démarrer ici.",
          footer: "Le code est envoyé directement à Codex sur votre Sandbox Office. Nous ne le conservons pas.",
          notSent: "Le code n'est pas parvenu à votre Sandbox Office. Appuyez sur Continuer pour le renvoyer."
        },
        antigravity: {
          footer: "Le code est envoyé directement à Antigravity sur votre Sandbox Office. Nous ne le conservons pas.",
          done: "Antigravity est connecté sur votre Sandbox Office. Les agents peuvent maintenant démarrer ici.",
          notSent: "Le code n'est pas parvenu à votre Sandbox Office. Appuyez sur Continuer pour le renvoyer."
        },
        grok: {
          footer: "Le code est envoyé directement à Grok sur votre Sandbox Office. Nous ne le conservons pas.",
          done: "Grok est connecté sur votre Sandbox Office. Les agents peuvent maintenant démarrer ici.",
          notSent: "Le code n'est pas parvenu à votre Sandbox Office. Appuyez sur Continuer pour le renvoyer."
        },
        opencode: {
          footer: "Le code est envoyé directement à OpenCode sur votre Sandbox Office. Nous ne le conservons pas.",
          done: "OpenCode est connecté sur votre Sandbox Office. Les agents peuvent maintenant démarrer ici.",
          notSent: "Le code n'est pas parvenu à votre Sandbox Office. Appuyez sur Continuer pour le renvoyer."
        },
        dropped: {
          text: "La connexion à votre Sandbox Office a été interrompue. Recommencez."
        }
      }
    },
    fold: "Replier le Cloud Office",
    show: "Afficher le Cloud Office",
    state: {
      awake: "Connecté",
      asleep: "En veille",
      waking: "Réveil en cours",
      connecting: "Connexion",
      reconnecting: "Reconnexion",
      offline: "Hors ligne",
      down: "Non connecté",
      recovering: "Récupération",
      elsewhere: "Ouvert ailleurs",
      off: "Désactivé"
    },
    usageNoLimit: "{{running}} en marche",
    elsewhere: "Votre Cloud Office est ouvert dans Munder Difflin sur un autre ordinateur. Il ne peut être ouvert qu'à un seul endroit à la fois.",
    useHere: "L'utiliser ici",
    down: {
      tooOld: "Cette app est trop ancienne pour votre Cloud Office. Mettez à jour Munder Difflin.",
      signedOut: "Votre Cloud Office n'a pas accepté la clé de cet ordinateur."
    },
    line: {
      behind: "Version plus ancienne : certaines choses ne fonctionnent pas encore.",
      behindTitle: "Votre Cloud Office utilise une version plus ancienne que cette app, donc certaines fonctions de cette app n'y marchent pas tant que nous ne l'avons pas mis à jour. Vous n'avez rien à faire.",
      connecting: "Connexion à votre Cloud Office.",
      asleep: "En veille depuis {{time}}. Il se réveille quand vous ouvrez un agent ici.",
      asleepNoTime: "En veille. Il se réveille quand vous ouvrez un agent ici.",
      waking: "Réveil en cours. Cela prend quelques secondes. Vos agents reprennent là où ils s'étaient arrêtés.",
      reconnecting: "La connexion a été interrompue. Nouvel essai dans {{n}} s. La saisie est en pause jusqu'au retour de la connexion.",
      reconnectingNoTime: "La connexion a été interrompue. Nouvel essai en cours. La saisie est en pause jusqu'au retour de la connexion.",
      offline: "Cet ordinateur est hors ligne. Votre {{office}} tourne sur sa propre machine et n'a pas besoin de cette app pour continuer. État à {{time}}.",
      offlineNoTime: "Cet ordinateur est hors ligne. Votre {{office}} tourne sur sa propre machine et n'a pas besoin de cette app pour continuer.",
      down: "Impossible de joindre votre Cloud Office. Il tourne sur sa propre machine et n'a pas besoin de cette app pour continuer.",
      recovering: "Déplacement de votre Cloud Office vers une nouvelle machine. Environ {{n}} minutes.",
      recoveringNoTime: "Déplacement de votre Cloud Office vers une nouvelle machine.",
      off: "Votre Cloud Office est désactivé pour ce compte.",
      stopped: "Nous avons arrêté votre Cloud Office. Il reste arrêté jusqu'à ce que nous le redémarrions."
    },
    empty: {
      title: "Aucun agent ici pour l'instant.",
      body: "Ajoutez-en un pour commencer à travailler dans ce bureau."
    },
    strip: {
      lead: "Connectez-vous à l'un de ces moteurs : {{engines}}. Un seul suffit pour continuer.",
      signInWord: "Se connecter",
      optional: "Facultatif",
      signin: "Connexion requise"
    },
    cap: {
      title: "Plafond de tokens pour {{name}}",
      where: "Dans votre {{office}}",
      lead: "Quand {{name}} a utilisé ce nombre de tokens, il est arrêté, et sa ligne l'indique. Vous pouvez relever le plafond et le redémarrer.",
      field: "Plafond de tokens",
      unit: "tokens",
      placeholder: "Aucun plafond",
      none: "Aucun plafond. {{name}} n'est pas arrêté à cause des tokens.",
      set: "{{name}} est arrêté quand il a utilisé {{cap}} tokens.",
      used: "Utilisés jusqu'ici : {{used}} tokens.",
      clear: "Videz le champ pour supprimer le plafond.",
      save: "Enregistrer",
      invalid: "Saisissez un nombre entier de tokens, de 1 à 10 milliards, ou videz le champ pour n'avoir aucun plafond.",
      notSaved: "Le plafond n'a pas été enregistré : votre {{office}} n'est pas connecté. Rien n'a été modifié.",
      under: {
        word: "{{name}} a déjà utilisé plus que cela.",
        body: "Enregistrer arrête {{name}}. Pour qu'il continue de travailler, fixez un plafond supérieur à {{used}}.",
        save: "Enregistrer et arrêter {{name}}"
      }
    },
    row: {
      neverStarted: "Jamais démarré ici",
      modelRefused: {
        line: "{{model}} n'est pas inclus dans le forfait connecté au Cloud Office. Utiliser son modèle par défaut, {{default}} ?",
        use: "L'utiliser"
      },
      retired: "À la retraite sur le portable",
      retiredCloud: "À la retraite dans le Cloud Office",
      remove: "Supprimer",
      stopped: "Arrêté",
      starting: "Démarrage",
      asleep: "En veille",
      failed: "Échec du démarrage",
      memoryTip: "Votre {{office}} manque de mémoire, donc {{name}} ne peut pas démarrer maintenant. Arrêtez ou retirez un agent là-bas, puis réessayez, ou réessayez plus tard.",
      memoryWait: "Votre {{office}} manque de mémoire, donc {{name}} n'est pas encore démarré. Il démarre de lui-même dès qu'il y a de la place. Pour faire de la place maintenant, arrêtez ou retirez un agent là-bas.",
      cpuTip: "Le CPU de votre {{office}} est presque entièrement occupé, donc {{name}} ne peut pas démarrer maintenant. Arrêtez ou retirez un agent là-bas, puis réessayez, ou réessayez plus tard.",
      cpuWait: "Le CPU de votre {{office}} est presque entièrement occupé, donc {{name}} n'est pas encore démarré. Il démarre de lui-même dès qu'il y a de la place. Pour faire de la place maintenant, arrêtez ou retirez un agent là-bas.",
      diskTip: "Le disque de votre {{office}} est presque plein, donc {{name}} ne peut pas démarrer maintenant. Supprimez des fichiers là-bas, puis réessayez.",
      diskWait: "Le disque de votre {{office}} est presque plein, donc {{name}} n'est pas encore démarré. Il démarre de lui-même dès qu'il y a de la place. Pour faire de la place maintenant, supprimez des fichiers là-bas.",
      fullTip: "Votre {{office}} n'a pas de place pour un autre agent pour le moment, donc {{name}} ne peut pas démarrer. Arrêtez ou retirez un agent là-bas, puis réessayez, ou réessayez plus tard.",
      signInFirst: "Connectez-vous d'abord à {{engine}}",
      needsYou: "{{name}} attend votre réponse. Ouvrez-le pour répondre dans son terminal.",
      needsYouOpen: "{{name}} attend votre réponse dans son terminal.",
      heldBySchedule: "Vous avez arrêté {{name}}, donc les planifications ne le démarrent pas. Leurs messages restent dans sa boîte de réception jusqu'à ce que vous le démarriez.",
      menu: {
        more: "Plus d'options pour {{name}}",
        open: "Ouvrir",
        stop: "Arrêter",
        cap: "Plafond de tokens",
        noCap: "Aucun plafond"
      },
      cap: {
        agent: "{{name}} a utilisé {{used}} sur son plafond de {{cap}} tokens et a été arrêté. Relevez le plafond au-delà, puis démarrez-le.",
        agentRefused: "Non démarré. {{name}} dépasse toujours son plafond de tokens : {{used}} utilisés, plafond {{cap}}. Relevez d'abord le plafond au-delà.",
        strip: "Plafond de tokens atteint",
        button: "Modifier le plafond",
        line: "{{used}} sur {{cap}} tokens utilisés"
      },
      stop: {
        title: "Arrêter {{name}} dans le {{office}} ?",
        body: "Seul {{name}} dans le {{office}} s'arrête. Une étape en cours est interrompue. Sa mémoire, ses fichiers et sa conversation sont conservés pour quand vous le redémarrerez.",
        confirm: "Arrêter {{name}}",
        failed: "{{name}} n'a pas pu être arrêté. Réessayez depuis son menu."
      }
    },
    button: {
      start: "Démarrer",
      wake: "Réveiller",
      tryAgain: "Réessayer",
      writeToUs: "Copier l'adresse e-mail"
    },
    signin: {
      title: {
        antigravity: "Connexion à Antigravity",
        grok: "Connexion à Grok",
        opencode: "Connexion à OpenCode",
        claude: "Connexion à Claude Code",
        codex: "Connexion à Codex"
      },
      where: {
        cloud: "Sur votre Cloud Office"
      },
      starting: "Lancement de la connexion.",
      looking: "Vérification : {{engine}} est-il déjà connecté ?",
      claude: {
        introShort: "Connectez-vous avec votre propre forfait Claude.",
        intro: "Connectez-vous avec votre propre forfait Claude. Cela ouvre la page de connexion de Claude dans votre navigateur.",
        step1: "Ouvrez la page de connexion et approuvez.",
        step2: "Copiez le code affiché et collez-le ici.",
        step1Address: "Ouvrez cette adresse dans votre navigateur et approuvez.",
        step2Paste: "Copiez le code affiché sur la page et collez-le ici.",
        step2Device: "Saisissez ce code sur cette page.",
        waitingPage: "En attente que vous terminiez sur la page.",
        codeLabel: "Code",
        footer: "Le code est envoyé directement à Claude Code sur votre Cloud Office. Nous ne le conservons pas.",
        notSent: "Le code n'est pas parvenu à votre Cloud Office. Appuyez sur Continuer pour le renvoyer.",
        done: "Claude Code est connecté sur votre Cloud Office. Les agents peuvent maintenant démarrer ici.",
        failed: "Ce code n'a pas fonctionné ou a expiré. Recommencez pour en obtenir un nouveau.",
        expired: "Le code a expiré. Recommencez pour en obtenir un nouveau."
      },
      codex: {
        introShort: "Connectez-vous avec votre propre forfait ChatGPT.",
        intro: "Connectez-vous avec votre propre forfait ChatGPT.",
        step1: "Ouvrez la page de connexion.",
        step2: "Saisissez-y ce code :",
        waiting: "En attente que vous terminiez sur la page de connexion.",
        step1Address: "Ouvrez cette adresse dans votre navigateur et connectez-vous.",
        step2Paste: "Copiez le code affiché sur la page et collez-le ici.",
        step2Device: "Saisissez ce code sur cette page.",
        waitingPage: "En attente que vous terminiez sur la page.",
        codeLabel: "Code",
        footer: "Le code est envoyé directement à Codex sur votre Cloud Office. Nous ne le conservons pas.",
        notSent: "Le code n'est pas parvenu à votre Cloud Office. Appuyez sur Continuer pour le renvoyer.",
        done: "Codex est connecté sur votre Cloud Office. Les agents peuvent maintenant démarrer ici.",
        failed: "Ce code n'a pas fonctionné ou a expiré. Recommencez pour en obtenir un nouveau.",
        expired: "Le code a expiré. Recommencez pour en obtenir un nouveau."
      },
      antigravity: {
        introShort: "Connectez-vous avec votre propre compte Google.",
        intro: "Connectez-vous avec votre propre compte Google.",
        step1Address: "Ouvrez cette adresse dans votre navigateur et approuvez.",
        step2Paste: "Copiez le code affiché sur la page et collez-le ici.",
        step2Device: "Saisissez ce code sur cette page.",
        waitingPage: "En attente que vous terminiez sur la page.",
        codeLabel: "Code",
        footer: "Le code est envoyé directement à Antigravity sur votre Cloud Office. Nous ne le conservons pas.",
        notSent: "Le code n'est pas parvenu à votre Cloud Office. Appuyez sur Continuer pour le renvoyer.",
        done: "Antigravity est connecté sur votre Cloud Office. Les agents peuvent maintenant démarrer ici.",
        failed: "Ce code n'a pas fonctionné ou a expiré. Recommencez pour en obtenir un nouveau.",
        expired: "Le code a expiré. Recommencez pour en obtenir un nouveau.",
        method: {
          google: "Compte Google",
          cloud: "Projet Google Cloud",
          text: "Antigravity demande comment vous vous connectez. Choisissez votre compte Google, ou un projet Google Cloud utilisé par votre travail. Le terminal affiche le menu d'Antigravity."
        },
        terms: {
          intro: "Antigravity vous demande de lire ses conditions avant de démarrer. Le texte ci-dessous est le sien.",
          textLabel: "Conditions d'Antigravity",
          link: {
            terms: "Conditions d'utilisation",
            privacy: "Règles de confidentialité",
            cloudTerms: "Conditions de Google Cloud"
          },
          boxNote: "Facultatif. Laissez la case vide pour dire non.",
          footer: "Votre choix va directement à Antigravity. Nous ne cochons jamais la case à votre place.",
          notSent: "Votre choix n'a pas atteint Antigravity. Appuyez sur Continuer pour l'envoyer à nouveau.",
          finishing: "Antigravity termine sa configuration"
        }
      },
      grok: {
        introShort: "Connectez-vous avec votre propre forfait Grok.",
        intro: "Connectez-vous avec votre propre forfait Grok.",
        step1Address: "Ouvrez cette adresse dans votre navigateur et connectez-vous.",
        step2Paste: "Copiez le code affiché sur la page et collez-le ici.",
        step2Device: "Saisissez ce code sur cette page.",
        waitingPage: "En attente que vous terminiez sur la page.",
        codeLabel: "Code",
        footer: "Le code est envoyé directement à Grok sur votre Cloud Office. Nous ne le conservons pas.",
        notSent: "Le code n'est pas parvenu à votre Cloud Office. Appuyez sur Continuer pour le renvoyer.",
        done: "Grok est connecté sur votre Cloud Office. Les agents peuvent maintenant démarrer ici.",
        failed: "Ce code n'a pas fonctionné ou a expiré. Recommencez pour en obtenir un nouveau.",
        expired: "Le code a expiré. Recommencez pour en obtenir un nouveau."
      },
      opencode: {
        introShort: "Connectez-vous au fournisseur que vous utilisez avec OpenCode.",
        intro: "Connectez-vous au fournisseur que vous utilisez avec OpenCode.",
        step1Address: "Ouvrez cette adresse dans votre navigateur et connectez-vous.",
        step2Paste: "Copiez le code affiché sur la page et collez-le ici.",
        step2Device: "Saisissez ce code sur cette page.",
        waitingPage: "En attente que vous terminiez sur la page.",
        codeLabel: "Code",
        footer: "Le code est envoyé directement à OpenCode sur votre Cloud Office. Nous ne le conservons pas.",
        notSent: "Le code n'est pas parvenu à votre Cloud Office. Appuyez sur Continuer pour le renvoyer.",
        done: "OpenCode est connecté sur votre Cloud Office. Les agents peuvent maintenant démarrer ici.",
        failed: "Ce code n'a pas fonctionné ou a expiré. Recommencez pour en obtenir un nouveau.",
        expired: "Le code a expiré. Recommencez pour en obtenir un nouveau."
      },
      code: {
        placeholder: "Collez le code",
        waiting: "En attente du code.",
        noHash: "Copiez le code en entier. Il contient un # au milieu.",
        checking: "Vérification du code."
      },
      done: {
        word: "Connecté"
      },
      failed: {
        word: "Non connecté"
      },
      fallback: {
        textAddress: "Munder Difflin n'a pas pu lire d'adresse de connexion. Si le terminal ci-dessous en affiche une (elle commence par https), copiez-la en entier et ouvrez-la dans votre navigateur. S'il n'en affiche aucune, appuyez sur Recommencer.",
        textSetup: "Antigravity demande encore une chose pendant sa configuration. Répondez dans son terminal ci-dessous.",
        textSetAside: "Munder Difflin n'affiche pas l'adresse fournie par cette connexion, car ce n'est pas une adresse qu'il peut vérifier. Terminez dans le terminal ci-dessous uniquement si vous savez où mène cette adresse.",
        word: "Terminer dans le terminal",
        text: "Nous n'avons pas pu lire l'adresse de la page de connexion. Terminez dans le terminal ci-dessous.",
        notOpened: "Munder Difflin n'a pas ouvert cette page de connexion pour vous. Terminez dans le terminal ci-dessous."
      },
      terminal: {
        footer: "Il s'agit de la connexion propre à {{engine}}. Ce que vous tapez lui est envoyé directement.",
        label: "Terminal"
      },
      dropped: {
        word: "Connexion interrompue",
        text: "La connexion à votre Cloud Office a été interrompue. Recommencez."
      },
      offline: {
        word: "Hors ligne",
        text: "Cet ordinateur est hors ligne. Connectez-vous quand vous serez de nouveau en ligne."
      },
      asleep: {
        word: "En veille",
        text: "Votre Cloud Office est en veille. La connexion le réveille."
      },
      secret: {
        show: "Afficher",
        hide: "Masquer"
      },
      again: {
        signOut: "Pour vous déconnecter, allez dans Paramètres, Cloud Office.",
        button: "Se reconnecter"
      },
      engines: {
        forNowList: "Votre {{office}} fonctionne avec {{engines}} pour l'instant, et d'autres arrivent.",
        forNow: "Votre {{office}} fonctionne avec Claude Code et Codex pour l'instant, et d'autres arrivent."
      },
      address: {
        label: "Adresse de connexion",
        open: "Ouvrir dans le navigateur"
      },
      open: {
        refused: {
          word: "Non ouvert",
          text: "Munder Difflin n'a pas ouvert cette page. Copiez l'adresse et ouvrez-la dans votre navigateur."
        }
      },
      unknownSite: {
        word: "Vérifiez cette adresse",
        text: "Munder Difflin ne connaît pas le site vers lequel mène cette adresse, {{host}}, donc il ne l'ouvre pas pour vous. Si vous connaissez ce site, copiez l'adresse et ouvrez-la dans votre navigateur.",
        step1: "Copiez cette adresse et ouvrez-la dans votre navigateur."
      },
      button: {
        signIn: "Se connecter",
        open: "Ouvrir la page de connexion",
        openAgain: "La rouvrir",
        "continue": "Continuer",
        checking: "Vérification",
        done: "Terminé",
        startAgain: "Recommencer",
        terminal: "Ouvrir le terminal",
        back: "Retour au panneau",
        wake: "Réveiller et se connecter",
        notNow: "Pas maintenant",
        close: "Fermer",
        copy: "Copier",
        copied: "Copié"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Votre Sandbox Office est configuré",
      sub: {
        one: "Il reste une chose à faire",
        none: "Il ne reste rien à faire",
        noCount: "Ce qu'il reste à faire"
      },
      engines: {
        notKnown: "Votre {{office}} n'a pas encore indiqué si ces moteurs sont connectés. Cela s'affichera automatiquement.",
        notKnownOne: "Votre {{office}} n'a pas encore indiqué si {{engine}} est connecté. Cela s'affichera automatiquement."
      },
      step: {
        signIn: "Se connecter à Claude Code ou Codex"
      },
      oneIsEnough: "Un seul suffit pour continuer. Connectez-vous à l'autre quand vous voudrez des agents qui l'utilisent.",
      first: {
        title: "{{name}} démarre automatiquement",
        waits: "{{name}}, le premier agent de ce bureau, fonctionne avec {{engine}}. Il démarre automatiquement dès que {{engine}} est connecté.",
        starting: "{{engine}} est connecté. {{name}} démarre.",
        signedIn: "{{engine}} est connecté. Si {{name}} ne démarre pas automatiquement, lancez-le depuis la liste des agents.",
        running: "{{name}} est en cours d'exécution. Ouvrez-le dans la liste des agents.",
        notRunning: {
          title: "{{name}} n'est pas en cours d'exécution",
          text: "Sa ligne dans la liste des agents indique pourquoi."
        },
        autoAnyEngine: "{{name}}, le premier agent de ce bureau, démarre automatiquement dès que son moteur est connecté.",
        otherEngine: "{{name}} fonctionne avec {{engine}}, qui n'est pas connecté ici. Connectez-vous à {{engine}} et {{name}} démarrera. Les agents qui fonctionnent avec {{other}} peuvent démarrer dès maintenant."
      },
      chip: {
        done: "Terminé",
        needsYou: "Vous attend",
        optional: "Facultatif",
        signedIn: "Connecté",
        notSignedIn: "Non connecté",
        waitsFor: "Attend {{engine}}",
        starting: "Démarrage",
        running: "En cours"
      },
      close: "Fermer"
    },
    menu: {
      setup: "Configurer un Sandbox Office"
    },
    rail: {
      chip: {
        awake: "En marche",
        stopped: "Arrêté",
        starting: "Démarrage",
        notStarted: "Non démarré",
        setup: "Configuration inachevée",
        notConnected: "Non connecté"
      },
      stopped: "À l'arrêt. Ses fichiers, sa mémoire et ses clés sont conservés. Les agents qui travaillaient ont été arrêtés.",
      ended: "Le Sandbox Office s'est arrêté de lui-même. Ses agents sont arrêtés. Ses fichiers, sa mémoire et ses clés sont conservés.",
      start: "Démarrer",
      stop: "Arrêter le bureau",
      starting: "Démarrage de votre Sandbox Office.",
      failed: {
        word: "Démarrage impossible.",
        button: "Réessayer",
        line: "Rien n'a été modifié dans votre Sandbox Office."
      },
      setup: {
        word: "Inachevé.",
        button: "Terminer la configuration",
        line: "La configuration s'est arrêtée avant la fin."
      }
    },
    stop: {
      ask: {
        title: "Arrêter le bureau ?",
        one: "1 agent travaille et sera arrêté.",
        many: "{{n}} agents travaillent et seront arrêtés.",
        more: "Ils ne redémarrent pas d'eux-mêmes. Les fichiers, la mémoire et les clés sont conservés.",
        cancel: "Annuler",
        confirm: "Arrêter le bureau",
        notConnected: "L'arrêter met fin à ce que ses agents font en ce moment. Cette version de Munder Difflin ne le redémarre pas."
      }
    },
    setup: {
      title: "Configurer votre Sandbox Office",
      steps: {
        setup: "Configuration",
        signin: "Connexion",
        move: "Déplacer {{name}}"
      },
      what: "Un Sandbox Office est un second bureau sur cet ordinateur, à l'intérieur de son propre petit ordinateur Linux. Il a son propre orchestrateur, ses propres agents, tâches et clés. Il ne peut pas voir vos fichiers.",
      fact: {
        mac: {
          password: "Demande une fois votre mot de passe Mac pour installer l'outil container d'Apple.",
          memory: "Utilise jusqu'à {{memory}} Go de mémoire vive tant qu'un agent en sandbox tourne. Vous pouvez modifier cela dans les Paramètres."
        },
        win: {
          wsl: "Active le Windows Subsystem for Linux. Cela nécessite un administrateur et un redémarrage.",
          memory: "Utilise environ {{memory}} Go de mémoire vive tant qu'un agent en sandbox tourne. La configuration vous demande avant de fixer une limite."
        },
        download: "Télécharge environ {{download}} Mo. Occupe environ {{disk}} Go sur le disque. Il vous faut {{free}} Go d'espace libre.",
        downloadPlain: "Télécharge la sandbox. Il vous faut {{free}} Go d'espace libre.",
        time: "Prend quelques minutes avec une connexion domestique.",
        image: "Utilise le fichier image du bureau qui vous a été fourni. Rien n'est téléchargé.",
        memory: "Utilise jusqu'à {{n}} Go de mémoire vive pendant son fonctionnement. Vous pouvez modifier cela dans les Paramètres.",
        keys: "Ses clés sont saisies à l'intérieur. Rien n'est copié depuis cet ordinateur.",
        clone: "Un agent y travaille sur sa propre copie d'un projet, clonée depuis git. Ses modifications arrivent dans votre dossier quand il fait un push et que vous faites un pull.",
        disk: "Tout le bureau tient sur un seul disque de cet ordinateur : la mémoire de ses agents, ses tâches, ses clés et ses copies de vos projets. Supprimer le Sandbox Office efface tout cela. Le travail poussé reste sur votre dépôt git distant.",
        autoMode: "Les agents de ce bureau agissent sans vous demander d'abord : ils peuvent utiliser les clés que vous y saisissez et faire des push vers votre dépôt git distant, et vous ne pouvez pas encore désactiver cela depuis l'application."
      },
      engine: {
        title: "Choisir le moteur de son orchestrateur",
        text: "Votre {{mainOffice}} fonctionne avec {{otherEngine}}. Un {{office}} fonctionne pour l'instant avec Claude Code et Codex, et d'autres arrivent. Choisissez l'un des deux pour son orchestrateur, le premier agent de ce bureau.",
        textCustom: "Votre {{mainOffice}} fonctionne avec une commande personnalisée. Un {{office}} fonctionne pour l'instant avec Claude Code et Codex, et d'autres arrivent. Choisissez l'un des deux pour son orchestrateur, le premier agent de ce bureau.",
        choose: "Choisir",
        chosen: "Choisi",
        once: "Ce réglage se fait une seule fois. Vous pouvez modifier votre choix jusqu'à ce que vous appuyiez sur Configurer.",
        onceNoSpace: "Ce réglage se fait une seule fois. Vous pouvez modifier votre choix jusqu'au début de la configuration.",
        footNone: "Choisissez d'abord Claude Code ou Codex."
      },
      foot: {
        intro: "Rien n'est installé avant que vous appuyiez sur Configurer.",
        download: "Vous pouvez fermer ceci. Le téléchargement continue.",
        paused: "Vous pouvez fermer ceci. Rien n'est perdu.",
        finishing: "Presque terminé."
      },
      checkAgainNoAnswer: "Votre {{office}} n'a pas répondu à la vérification. Cela s'affichera quand même automatiquement.",
      button: {
        setUp: "Configurer",
        notNow: "Pas maintenant",
        cancel: "Annuler",
        hide: "Masquer",
        tryNow: "Essayer maintenant",
        tryAgain: "Réessayer",
        close: "Fermer",
        details: "Détails",
        ok: "OK",
        checkAgain: "Vérifier à nouveau",
        next: "Suivant : connexion",
        restartNow: "Redémarrer maintenant",
        later: "Plus tard",
        addLines: "Ajouter les lignes",
        leave: "Laisser tel quel",
        help: "Comment l'activer",
        cloud: "Voir Cloud Office",
        signIn: "Se connecter"
      },
      wait: {
        mac: "En attente de votre mot de passe dans la fenêtre de macOS.",
        win: "En attente de votre approbation dans la fenêtre de Windows."
      },
      item: {
        mac: {
          tool: "Installer l'outil container d'Apple"
        },
        win: {
          wsl: "Activer le Windows Subsystem for Linux"
        },
        download: "Télécharger la sandbox",
        check: "Vérifier le téléchargement",
        disk: "Créer le disque du bureau",
        image: "Charger l'image du bureau",
        start: "Démarrer le bureau"
      },
      chip: {
        failed: "Échec",
        paused: "En pause",
        restart: "Redémarrage requis"
      },
      download: {
        progress: "{{done}} sur {{total}} Mo",
        left: "environ {{n}} minutes restantes",
        leftOne: "environ 1 minute restante"
      },
      hidden: "Configuration de la sandbox · {{percent}} %",
      hiddenTip: "Afficher la configuration de la sandbox",
      paused: {
        word: "En pause.",
        text: "La configuration reprend dès que vous êtes de nouveau en ligne."
      },
      done: {
        word: "Votre Sandbox Office est prêt.",
        text: "Il se trouve dans la barre latérale. Ensuite, connectez-vous à Claude Code ou Codex à l'intérieur, pour que ses agents puissent travailler."
      },
      error: {
        stays: "{{name}} reste sur l'ordinateur portable. Vous pouvez réessayer ici ou plus tard depuis Paramètres, Sandbox.",
        cancelled: "L'installation a été annulée.",
        disk: {
          title: "Espace libre insuffisant.",
          body: "Il vous faut {{free}} Go d'espace libre. Ce Mac en a {{has}} Go. Libérez de l'espace, puis vérifiez à nouveau.",
          bodyWin: "Il vous faut {{free}} Go d'espace libre. Ce PC en a {{has}} Go. Libérez de l'espace, puis vérifiez à nouveau.",
          bodyPlain: "Il vous faut {{free}} Go d'espace libre. Libérez de l'espace, puis vérifiez à nouveau.",
          foot: "Rien n'a été installé."
        },
        checksum: "Le téléchargement était endommagé. Réessayez pour le télécharger à nouveau.",
        notStarted: "L'outil container d'Apple a été installé mais n'a pas démarré.",
        virtualization: {
          word: "La virtualisation est désactivée dans le firmware de ce PC.",
          text: "Activez-la, puis réessayez. {{name}} reste sur l'ordinateur portable. Vous pouvez réessayer ici ou plus tard depuis Paramètres, Sandbox."
        },
        admin: "La configuration nécessite un compte administrateur sur ce PC.",
        other: "La configuration n'a pas abouti.",
        busy: "Un autre bureau est en train de configurer ceci. Réessayez dans un instant."
      },
      win: {
        restart: {
          word: "Redémarrez Windows pour terminer.",
          text: "La configuration reprend d'elle-même la prochaine fois que vous ouvrez Munder Difflin."
        },
        memory: {
          title: "Limiter la sandbox à {{memory}} Go de mémoire vive ?",
          body: "Windows conserve cette limite dans un seul fichier, .wslconfig, partagé avec toute autre distribution Linux que vous utilisez. Cette limite s'applique aussi à elles. Nous ajouterions ces deux lignes :",
          leave: "Si vous laissez tel quel, Windows décide de la quantité de mémoire vive que la sandbox peut utiliser."
        }
      },
      unsupported: {
        title: "Non pris en charge sur ce Mac",
        body: "Un Sandbox Office nécessite un Mac avec puce Apple et macOS 26 ou version ultérieure. Rien n'a été modifié.",
        update: "Mettez à jour macOS pour l'utiliser.",
        cloud: "Vous pouvez plutôt exécuter des agents dans un Cloud Office."
      },
      folder: {
        label: "Dossier des projets",
        change: "Modifier",
        choose: "Choisir",
        none: "Aucun dossier choisi",
        sees: "La sandbox voit ce dossier et le dossier propre à chaque agent en sandbox. Rien d'autre sur cet ordinateur.",
        chip: "Non autorisé",
        foot: {
          none: "Choisissez un dossier des projets pour continuer.",
          bad: "Choisissez un autre dossier pour continuer."
        },
        bad: {
          home: "Le dossier de départ contient tout ce que vous avez. Choisissez un dossier à l'intérieur.",
          outside: "Ce dossier se trouve hors de votre dossier de départ. Choisissez un dossier à l'intérieur.",
          hidden: "Les dossiers masqués et Library ne peuvent pas être utilisés. Choisissez un autre dossier.",
          office: "Ce dossier contient les fichiers propres à votre bureau. Choisissez un dossier qui ne contient que vos projets.",
          other: "Ce dossier ne peut pas être utilisé. Choisissez un autre dossier."
        }
      },
      image: {
        waiting: {
          word: "L'image du bureau n'est pas encore sur cet ordinateur.",
          text: "Choisissez le fichier qui vous a été fourni."
        },
        choose: "Choisir le fichier",
        chooseAnother: "Choisir un autre fichier",
        loading: "Chargement de l'image du bureau. Cela peut prendre un moment.",
        missing: "Ce fichier ne contient pas l'image du bureau.",
        diskFull: "Le disque de ce Mac est plein, l'image du bureau n'a donc pas pu être chargée.",
        diskFullText: "Libérez de l'espace, puis réessayez.",
        refused: "Ce fichier n'a pas pu être utilisé.",
        refusedText: "Rien n'a été modifié. Choisissez le fichier qui vous a été fourni.",
        progress: {
          check: "Vérification du fichier : {{done}} sur {{total}} Go",
          load: "Chargement de l'image : {{done}} sur {{total}} Go",
          finishing: "Fin du chargement",
          left: "Environ {{minutes}} min restantes",
          leftUnderMinute: "Moins d'une minute restante",
          quiet: "Aucun progrès depuis {{minutes}} min. Sans progrès pendant {{limit}} min, le chargement s'arrête."
        },
        stalled: "Le chargement de l'image du bureau s'est interrompu.",
        stalledText: "Il n'a pas progressé pendant plusieurs minutes, le chargement a donc été arrêté. Cela ne veut pas dire que le fichier est défectueux. Réessayez avec le même fichier, et fermez les autres travaux en cours sur ce Mac s'il s'arrête de nouveau."
      },
      failedRest: "Rien n'a été modifié en dehors du Sandbox Office. Vous pouvez réessayer ici ou plus tard depuis la barre latérale.",
      imageRefused: {
        word: {
          notUsed: "Non utilisé.",
          notChecked: "Non vérifié.",
          notStarted: "Non démarré."
        },
        setup: {
          file: "Ce fichier n'est pas l'image du bureau pour cette version de Munder Difflin, il n'a donc pas été utilisé. Choisissez le fichier qui vous a été fourni pour cette version.",
          loaded: "L'image du bureau qui a été chargée n'est pas celle de cette version de Munder Difflin, elle n'a donc pas été utilisée. Choisissez le fichier qui vous a été fourni pour cette version.",
          notChecked: "L'image du bureau n'a pas pu être vérifiée, la configuration s'est donc arrêtée à cette étape. Réessayez, ou choisissez le fichier qui vous a été fourni pour cette version.",
          cannotCheck: "L'image du bureau n'a pas pu être vérifiée, la configuration s'est donc arrêtée à cette étape. Choisissez le fichier qui vous a été fourni pour cette version.",
          otherVersion: "Cette image du bureau est destinée à une autre version de Munder Difflin, elle n'a donc pas été utilisée. Choisissez le fichier qui vous a été fourni pour cette version.",
          twoImages: "L'outil container d'Apple contient deux images du bureau sous un même nom, et elles ne sont pas identiques, la configuration s'est donc arrêtée à cette étape.",
          unknown: "Munder Difflin n'a pas accepté l'image du bureau, la configuration s'est donc arrêtée à cette étape. Choisissez le fichier qui vous a été fourni pour cette version.",
          officeNewer: "Une version plus récente de Munder Difflin a basculé votre Sandbox Office sur son image du bureau, ce fichier n'a donc pas été utilisé. Ouvrez cette version plus récente pour utiliser votre Sandbox Office."
        },
        start: {
          notThisVersion: "L'image du bureau présente sur ce Mac ne correspond pas à celle de cette version de Munder Difflin, votre Sandbox Office n'a donc pas été démarré. Choisissez le fichier qui vous a été fourni pour cette version.",
          tool: "L'outil container d'Apple n'a pas pu être interrogé sur l'image du bureau, votre Sandbox Office n'a donc pas été démarré.",
          cannotCheck: "L'image du bureau présente sur ce Mac n'a pas pu être vérifiée, votre Sandbox Office n'a donc pas été démarré. Choisissez le fichier qui vous a été fourni pour cette version.",
          unknown: "Cette version de Munder Difflin ne reconnaît pas l'image du bureau présente sur ce Mac, votre Sandbox Office n'a donc pas été démarré. Choisissez le fichier qui vous a été fourni pour cette version.",
          otherVersion: "Votre Sandbox Office a été configuré avec une autre version de Munder Difflin, et cette version ne peut pas s'y connecter. Choisissez le fichier qui vous a été fourni pour cette version.",
          twoImages: "L'outil container d'Apple contient deux images du bureau sous un même nom, et elles ne sont pas identiques, votre Sandbox Office n'a donc pas été démarré.",
          officeNewer: "Une version plus récente de Munder Difflin a basculé votre Sandbox Office sur son image du bureau, cette version ne l'a donc pas démarré. Ouvrez cette version plus récente pour démarrer votre Sandbox Office.",
          moved: "Votre Sandbox Office a été basculé sur une autre image du bureau pendant que ce démarrage attendait, il n'a donc pas été démarré. Démarrez-le à nouveau."
        },
        join: {
          running: "Votre Sandbox Office est en cours d'exécution, et Munder Difflin ne s'y est pas connecté",
          notAccepted: "{{running}} : l'image du bureau sur laquelle il fonctionne n'a pas été acceptée pour cette version de Munder Difflin. L'arrêter met fin à ce que ses agents font en ce moment. Arrêtez le bureau pour continuer.",
          tool: "{{running}} : l'outil container d'Apple n'a pas pu être interrogé sur son image du bureau. L'arrêter met fin à ce que ses agents font en ce moment. Réessayez, ou arrêtez le bureau.",
          gone: "{{running}} : l'outil container d'Apple ne répertorie plus son image du bureau. L'arrêter met fin à ce que ses agents font en ce moment. Arrêtez le bureau, puis choisissez le fichier qui vous a été fourni pour cette version.",
          officeNewer: "Votre Sandbox Office est en cours d'exécution, et cette version de Munder Difflin ne s'y est pas connectée : une version plus récente a basculé le bureau sur son image du bureau. Ouvrez cette version plus récente pour utiliser votre Sandbox Office."
        }
      },
      startFailed: {
        word: "Votre Sandbox Office est configuré mais n'a pas pu démarrer."
      },
      start: {
        reason: {
          lowMemory: "Ce Mac n'a pas assez de mémoire vive libre pour le démarrer. Fermez quelques apps et réessayez.",
          disk: "Le disque est plein. Libérez de l'espace et réessayez.",
          image: "L'image du bureau n'est pas sur cet ordinateur. Terminez la configuration pour la charger à nouveau.",
          tool: "L'outil container d'Apple n'a pas pu être démarré.",
          port: "Un autre élément de cet ordinateur utilise le port dont le bureau a besoin.",
          busy: "Autre chose utilise le Sandbox Office : une autre copie de Munder Difflin, ou une étape encore en cours. Si cela persiste, arrêtez le Sandbox Office et redémarrez-le.",
          connectRefused: "Le bureau a démarré mais n'a pas laissé entrer l'application.",
          stopFailed: "Le bureau n'a pas pu être arrêté. Il fonctionne toujours.",
          unknown: "Votre Sandbox Office n'a pas démarré."
        },
        keysUnreadable: "Les clés que votre Sandbox Office conserve sur ce Mac ne peuvent pas être lues pour le moment. Rien n'a été remplacé. Réessayez plus tard."
      },
      strip: {
        label: "Configuration de votre Sandbox Office",
        step: "Étape {{n}} sur 4",
        tip: "Afficher la configuration"
      }
    },
    move: {
      "in": {
        title: "Déplacer {{name}} vers la sandbox de l'ordinateur portable",
        body: "{{name}} redémarre dans la sandbox et garde sa conversation. Si {{name}} travaille, il termine d'abord son tour.",
        changes: "{{name}} ne voit que son dossier de projet et son propre dossier d'agent. Il ne peut pas voir le reste de cet ordinateur.",
        folder: "Dossier que {{name}} peut utiliser",
        change: "Modifier",
        skills: {
          title: "{{count}} compétences de {{name}} utilisent des outils de cet ordinateur.",
          titleOne: "1 compétence de {{name}} utilise des outils de cet ordinateur.",
          body: "La sandbox ne peut pas les voir.",
          item: "{{skill}} utilise {{tool}}",
          end: "Ces compétences échoueront tant que vous n'aurez pas installé ces outils dans la sandbox."
        },
        chrome: {
          title: "Pas de Claude in Chrome.",
          body: "Les agents de la sandbox ne peuvent pas utiliser Claude in Chrome. Ils naviguent sur le Web public avec le navigateur intégré.",
          accounts: "Les agents ne peuvent pas se connecter à des sites web en votre nom. Connectez plutôt un compte.",
          button: "Connexions",
          quiet: "Les agents de la sandbox ne peuvent pas utiliser Claude in Chrome."
        }
      },
      back: {
        title: "Ramener {{name}} sur l'ordinateur portable",
        body: "{{name}} redémarre sur l'ordinateur portable et garde sa conversation. Si {{name}} travaille, il termine d'abord son tour.",
        changes: "{{name}} peut de nouveau voir cet ordinateur, comme avant."
      },
      button: {
        move: "Déplacer",
        cancel: "Annuler"
      },
      restart: {
        title: "Redémarrez la sandbox pour ajouter ce dossier.",
        body: "Il se trouve hors de votre dossier des projets, {{folder}}.",
        others: "{{names}} sont dans la sandbox en ce moment. Ils terminent leur tour, redémarrent avec elle et gardent leurs conversations.",
        othersOne: "{{name}} est dans la sandbox en ce moment. Il termine son tour, redémarre avec elle et garde sa conversation.",
        go: "Redémarrer et déplacer"
      }
    },
    folders: {
      section: "Dossiers visibles par la sandbox",
      projects: "Dossier des projets. Les agents dont le projet s'y trouve y entrent sans redémarrage.",
      agent: "Dossier d'agent propre à {{name}}. Partagé tant que {{name}} est dans la sandbox.",
      always: "Toujours",
      usedBy: "Utilisé par {{names}}",
      unused: "Aucun agent ne l'utilise",
      inUse: "Utilisé par {{names}}. Ramenez-les d'abord sur l'ordinateur portable.",
      outside: "Hors du dossier des projets. Utilisé par {{names}}.",
      never: "Votre dossier de départ n'est jamais partagé dans son ensemble.",
      refused: "Non partagé.",
      missing: "Introuvable sur cet ordinateur. Impossible de démarrer dans la sandbox : {{names}}.",
      missingUnused: "Introuvable sur cet ordinateur.",
      missingChip: "Manquant",
      change: "Modifier",
      removed: "La sandbox ne voit plus {{path}}.",
      button: {
        allow: "Autoriser un dossier",
        remove: "Retirer l'accès",
        chooseAgain: "Choisir à nouveau",
        cancel: "Annuler"
      },
      remove: {
        title: "Retirer l'accès à {{path}} ?",
        body: "La sandbox ne verra plus ce dossier. Le dossier lui-même n'est pas modifié."
      },
      restart: {
        title: "Redémarrer la sandbox pour utiliser {{folder}} ?",
        body: "{{names}} terminent leur tour, redémarrent avec elle et gardent leurs conversations.",
        bodyOne: "{{name}} termine son tour, redémarre avec elle et garde sa conversation.",
        left: "Le projet de {{name}} n'est pas dans {{folder}}, son dossier est donc listé séparément.",
        go: "Redémarrer la sandbox"
      }
    }
  },
  room: {
    tabsLabel: "Vues de l'agent",
    tabs: {
      inbox: "Boîte de réception",
      tasks: "Tâches",
      terminal: "Terminal",
      history: "Historique"
    },
    stop: "Arrêter",
    stopTitle: "Arrêter {{name}} ?",
    stopBody: "La session se termine immédiatement et l'agent quitte la grille. Ses notes et sa branche restent sur le disque. Un dossier de travail contenant des modifications non commitées est conservé.",
    stopped: "{{name}} arrêté.",
    ide: "IDE",
    noSession: "{{name}} n'a aucune session en cours. Démarrez-en une depuis l'éditeur de moteur.",
    theOrchestrator: "l'orchestrateur",
    pauseTools: "Suspendre les outils",
    resumeTools: "Reprendre les outils",
    pauseTitle: "L'agent termine l'appel en cours, puis attend que vous repreniez.",
    pausedToast: "Outils suspendus. {{name}} termine l'appel en cours, puis attend.",
    resumedToast: "Outils repris pour {{name}}.",
    stopAfter: "Arrêter après cette étape",
    stopAfterTitle: "Terminer l'étape en cours, puis s'arrêter.",
    stopAfterToast: "{{name}} s'arrête après cette étape.",
    oneOnOne: "1:1",
    oneOnOneTitle: "Vous avez {{name}} rien que pour vous. Jusqu'à ce que vous libériez, {{god}} retient les livraisons.",
    heldToast: "1:1 activé. {{god}} ne livre rien à {{name}} tant que vous le maintenez.",
    releasedToast: "1:1 levé.",
    holdFailed: "Impossible de modifier la mise en attente.",
    queued: "En attente",
    queuedChip: "en attente · envoi quand inactif",
    queueNote: "envoi un par un quand {{name}} est inactif",
    queueNoteQuestion: "envoi quand vous répondez à la question de {{name}}",
    queueNoteAsleep: "envoi au réveil de votre Cloud Office",
    sendNow: "Envoyer maintenant",
    sendNowTitle: "Passe en tête et lève la pause. Saisi dès que {{name}} est inactif. Orienter agit sur un tour en cours.",
    sendNowIdle: "Envoi à {{name}} en cours.",
    sendNowBusy: "{{name}} est en plein tour. Ce message part en premier, dès la fin du tour. Orienter agit sur un tour en cours.",
    sendNowNext: "ensuite, quand inactif",
    sendNowCli: "Envoyé dans le terminal de {{name}}. Il s'exécute dès la fin du tour en cours.",
    sendNowCliTitle: "Saisit ceci dans le terminal de {{name}} maintenant, avant le reste de la file d'attente. Si un tour est en cours, le terminal le garde et l'exécute ensuite.",
    sendNowSending: "envoi en cours",
    remove: "Retirer de la file d'attente",
    delivered: "livré",
    placeholder: "Message à {{name}}. Enter envoie, Shift Enter pour une nouvelle ligne.",
    steerPlaceholder: "Orienter {{name}}. Pris en compte au prochain tour.",
    modeLabel: "Comment le message parvient à l'agent",
    send: "Envoyer",
    steer: "Orienter",
    steered: "Consigne transmise à {{name}}.",
    steerFailed: "Impossible d'orienter. La session est-elle en cours ?",
    hintIdle: "livré quand inactif",
    hintQueued: "{{n}} en attente",
    hintSteer: "pris en compte au prochain tour",
    emptyInbox: "Rien pour l'instant. Les messages échangés avec {{name}}, ses questions et sa progression arrivent ici.",
    noTranscript: "Ce moteur ne conserve aucune transcription lisible par l'application, les réponses écrites de {{name}} n'apparaissent donc pas ici. Elles se trouvent dans l'onglet Terminal.",
    sys: {
      tool: "Outil",
      idle: "En attente de travail",
      notice: "A demandé votre attention",
      compactStart: "Compactage du contexte",
      compactDone: "Contexte compacté",
      session: "Session démarrée",
      message: "Envoyé : {{subject}}",
      messageNoSubject: "Message envoyé",
      toolOnce: "{{tool}} a été utilisé",
      toolRun: "{{tool}} utilisé {{count}} fois"
    },
    act: {
      request: "demande",
      inform: "info",
      propose: "proposition",
      query: "question",
      agree: "accepté",
      refuse: "refusé",
      done: "terminé",
      note: "note"
    },
    spendOfCap: "{{spend}} sur un plafond de {{cap}}",
    sessionLine: "en cours · redémarrée {{n}} fois",
    sessionRunning: "en cours",
    sessionEnded: "terminée",
    sessionLineOnce: "en cours · redémarrée une fois",
    copySession: "Copier l'identifiant de session pour un rapport de bug",
    copied: "Copié",
    compact: "Compacter le contexte",
    compactToast: "Compactage de {{name}}. La liste des tâches et la dernière décision sont conservées.",
    autosave: "Enregistré automatiquement quand vous quittez un champ.",
    engineNote: "S'applique au prochain démarrage de {{name}}.",
    fullEditor: "Ouvrir l'éditeur complet",
    folder: "Dossier",
    branch: "Branche",
    changes: "Modifications",
    openTerminal: "Ouvrir un terminal ici",
    terminalFailed: "Impossible d'ouvrir un terminal à cet endroit.",
    openIde: "Ouvrir dans l'IDE",
    archive: "Archiver cet agent",
    archiveTitle: "Archiver {{name}} ?",
    archiveBody: "La session se termine immédiatement et l'agent quitte la grille. Ses notes et sa branche restent sur le disque. Un dossier de travail contenant des modifications non commitées est conservé.",
    archiveConfirm: "Archiver",
    archived: "{{name}} archivé.",
    waitingToSend: "En attente pour {{name}} : {{count}}. Envoi dès que l'agent est libre.",
    sendStatus: {
      queued: "En attente",
      sent: "envoyé",
      failed: "Non livré",
      dropped: "Vous l'avez retiré"
    },
    showMore: "Afficher {{count}} lignes de plus",
    showLess: "Afficher moins",
    stopAfterArmed: "Arrêt après cette étape",
    stopAfterArmedTitle: "Activé. Cliquez à nouveau pour annuler et laisser l'agent continuer.",
    stopAfterCancelToast: "{{name}} continue.",
    restartNeeded: "Changer de fournisseur nécessite un redémarrage.",
    restartNow: "Redémarrer maintenant",
    restartedToast: "{{name}} redémarré.",
    restartedFresh: "{{name}} redémarré avec une nouvelle session. Sa dernière session est introuvable.",
    restartFailed: "Impossible de redémarrer la session.",
    editAgentConfig: "Modifier la configuration de l'agent",
    edit: "Modifier",
    editSave: "Enregistrer",
    editCancel: "Annuler",
    editAria: "Modifier ce message en attente",
    dropNone: "Ce glisser-déposer n'a transmis aucun fichier à l'application. La vignette de capture d'écran de macOS ne le permet pas : la capture est enregistrée sur votre Bureau, faites-la donc glisser depuis là, ou joignez-la avec le trombone.",
    showMoreOne: "Afficher 1 ligne de plus"
  },
  god: {
    office: {
      notReached: "Le Cloud Office ne répond pas. Voici ses derniers réglages connus ; une modification attend qu'il réponde à nouveau."
    },
    back: "Agents",
    orchestrator: "Orchestrateur",
    runs: "Achemine chaque message, tient le tableau, gère le budget et le disjoncteur.",
    tabsLabel: "Écran de {{name}}",
    tab: {
      terminal: "Terminal",
      messages: "Messages",
      routing: "Acheminement",
      budget: "Budget et disjoncteur",
      board: "Tableau",
      config: "Configuration"
    },
    ide: "IDE",
    ideTitle: "Ouvrir l'espace de travail dans l'IDE",
    deliveriesOn: "Livraisons actives",
    deliveriesPaused: "Livraisons suspendues",
    deliveriesOnTitle: "Les messages en attente sont saisis dans les agents dès qu'ils deviennent inactifs. Cliquez pour suspendre toutes les files d'attente.",
    deliveriesPausedTitle: "Toutes les files d'attente sont suspendues. Cliquez pour reprendre les livraisons.",
    voice: {
      off: "Parler",
      connecting: "Connexion",
      listening: "À l'écoute",
      responding: "Parle",
      working: "Au travail",
      noKey: "La fonction Parler nécessite votre clé API OpenAI, utilisée pour l'API vocale Realtime. Cliquez pour l'ajouter.",
      keyTitle: "Configurer la fonction Parler",
      keyLead: "Parler à {{name}} passe par l'API vocale Realtime d'OpenAI. Elle nécessite une clé API OpenAI, qui reste sur cet ordinateur, et OpenAI la facture à la minute de voix. C'est la même clé que celle indiquée sous Agents et modèles.",
      keyCreate: "Créez une clé sur",
      keySaved: "Clé enregistrée. La fonction Parler est prête."
    },
    voiceTitle: {
      off: "Parler à {{name}} : démarrer la session vocale",
      connecting: "Connexion à {{name}}",
      listening: "{{name}} vous écoute. Cliquez pour arrêter.",
      responding: "{{name}} parle. Cliquez pour arrêter.",
      working: "{{name}} exécute un outil, micro coupé. Cliquez pour arrêter."
    },
    session: "Session",
    noSession: "Aucune session active. {{name}} démarre avec l'application.",
    terminalElsewhere: "Le terminal de {{name}} est ouvert dans la vue focus.",
    bringBack: "Le ramener ici",
    copySession: "Copier l'identifiant de session",
    copied: "Copié",
    copyFailed: "Copie impossible",
    textSmaller: "Texte plus petit",
    textLarger: "Texte plus grand",
    textReset: "Réinitialiser la taille du texte",
    loading: "Chargement",
    saved: "Enregistré",
    saveFailed: "Échec de l'enregistrement",
    act: {
      request: "demande",
      inform: "info",
      propose: "proposition",
      query: "requête",
      agree: "accord",
      refuse: "refus",
      done: "terminé",
      note: "note"
    },
    messages: {
      empty: "Aucun message entre agents pour l'instant."
    },
    routing: {
      title: "Journal d'acheminement",
      today: "{{count}} aujourd'hui",
      empty: "Rien n'a encore été acheminé."
    },
    budget: {
      title: "Budget",
      spent: "Dépensé jusqu'ici",
      spentHint: "Depuis le démarrage de l'application, pour tous les agents. Le même total que le disjoncteur compare au plafond.",
      of: "sur {{cap}}",
      noCap: "aucun plafond défini",
      none: "aucun",
      capUsd: "Plafond de dépenses (USD)",
      capUsdHint: "Pour tous les agents et intérimaires. Vide signifie aucun plafond.",
      maxTemps: "Intérimaires simultanés max.",
      maxTempsHint: "Agents éphémères que l'orchestrateur démarre pour une seule tâche.",
      tempsPerAgent: "Intérimaires par agent",
      tempsPerAgentHint: "Nombre d'intérimaires qu'un agent peut faire tourner en même temps, de 0 à 4. À 0, les agents ne peuvent pas démarrer d'intérimaires.",
      autoMode: "Mode auto",
      autoOn: "Les agents agissent seuls et ne demandent que lorsqu'ils sont bloqués.",
      autoOff: "Les agents demandent avant chaque appel d'outil.",
      autoHint: "S'applique au prochain démarrage d'un agent."
    },
    breaker: {
      title: "Disjoncteur",
      level: {
        healthy: "Sain",
        steering: "Réorientation",
        constrained: "Restreint",
        stopped: "Arrêté"
      },
      disabled: "Désactivé",
      off: "Le disjoncteur est désactivé. Rien n'arrête un agent qui s'emballe.",
      lineHealthy: "Chaque agent reste dans ses limites.",
      lineTripped: "Déclenché par {{name}}, niveau actuel : {{level}}",
      enabled: "Disjoncteur",
      enabledHint: "Surveille chaque agent pour détecter les boucles, les avalanches d'erreurs et les dépenses incontrôlées.",
      velocity: "Vitesse des tokens",
      velocityNow: "{{now}} par minute sur {{limit}}",
      velocityLimit: "Limite de vitesse des tokens",
      velocityLimitHint: "Tokens de sortie par minute, pour toute l'équipe, avant une réorientation.",
      repeated: "Limite d'outil répété",
      repeatedHint: "Même appel à la suite avant une réorientation",
      errors: "Limite d'avalanche d'erreurs",
      errorsHint: "Erreurs à la suite avant une restriction",
      hardStop: "Arrêt forcé",
      hardStopHint: "Permet au disjoncteur d'arrêter net un agent. Désactivé, il se contente de réorienter et de restreindre.",
      lastAction: "Dernière action",
      none: "Aucune pour l'instant",
      ladder: "Sain, réorientation, restreint, arrêté. Une réorientation demande à l'agent de résumer et de changer d'approche. La restriction réduit son budget. L'arrêt le stoppe."
    },
    board: {
      title: "Tableau",
      scribe: "Seul {{name}} écrit dans le tableau",
      empty: "Le tableau est vide. {{name}} le remplit à mesure que le travail commence.",
      copyPath: "Copier le chemin du tableau",
      propose: "Proposer une modification",
      proposeHint: "Envoyé à {{name}} sous forme de proposition. Seul {{name}} modifie le tableau.",
      proposePlaceholder: "Ce qui devrait changer sur le tableau, et pourquoi",
      send: "Envoyer la proposition",
      sent: "Proposition envoyée à {{name}}"
    },
    config: {
      title: "Orchestrateur",
      chordTitle: "Ouvre et ferme cet onglet",
      name: "Nom",
      role: "Rôle",
      roleHint: "Enregistré quand vous quittez le champ. La prochaine session le lit.",
      provider: "Fournisseur",
      model: "Modèle",
      apply: "Appliquer",
      engineHint: "S'applique au prochain démarrage de {{name}}.",
      mayStart: "Peut démarrer des intérimaires de lui-même",
      mayStartHint: "Un intérimaire fait une seule tâche, puis il est retiré. Si c'est désactivé, vous seul les démarrez.",
      mayAddLasting: "Peut ajouter des agents permanents de lui-même",
      mayAddLastingHint: "Activé tant que vous ne le désactivez pas. Tant que c'est désactivé, ses demandes attendent. Chaque agent qu'il ajoute est listé dans votre Boîte de réception.",
      workspace: "Espace de travail",
      folder: "Dossier",
      home: "Racine de l'espace de travail",
      noHome: "non défini",
      copyPath: "Copier le chemin",
      runningNow: "En cours d'exécution",
      cliDefault: "Valeur par défaut de la CLI",
      noSessionYet: "aucune pour l'instant",
      reach: "Points d'entrée",
      exportTitle: "Partager sous forme de fichier",
      exportHint: "Enregistrez {{name}} comme fichier d'agent : rôle, moteur, serveurs, compétences et tout ce que vous choisissez. N'importe qui peut en faire un agent.",
      "export": "Exporter l'agent",
      slack: "Slack",
      slackOn: "Connecté, {{channel}}, {{way}}",
      slackOff: "Désactivé",
      webhooks: "Webhooks",
      webhooksCount: "{{count}}, actifs : {{on}}",
      automations: "Automatisations",
      team: "Équipe",
      connections: "Intégrations",
      restartCommand: "Commande de redémarrage",
      restartCommandHint: "Ce qui s'exécute quand vous appuyez sur Redémarrer et au démarrage de l'application. Modifiez-la pour ajouter vos propres options. Choisir un fournisseur ou un modèle la réécrit entièrement. Si le fournisseur ne change pas, la dernière conversation est reprise par-dessus.",
      copyCommand: "Copier la commande",
      restart: "Redémarrer {{name}}",
      restarting: "Redémarrage…",
      restartHint: "Met fin à la session en cours et lance cette commande dans le même terminal.",
      restartApplies: "Applique d'abord le fournisseur et le modèle ci-dessus, puis redémarre.",
      slackOnAny: "Connecté, n'importe quel canal, {{way}}"
    }
  },
  onboarding: {
    step: "Étape {{n}} sur {{total}}",
    back: "Retour",
    "continue": "Continuer",
    join: {
      title: "Connectez-vous et rejoignez votre équipe",
      codeLabel: "Code d'invitation",
      codePlaceholder: "XXXX-XXXX",
      noCode: "Pas de code ? Votre administrateur en génère un sur la page Membres de la console.",
      secondMachine: "J'ai déjà une place dans l'équipe, ceci est un nouvel ordinateur",
      teamPageOpened: "La page de votre équipe est ouverte dans votre navigateur. Obtenez-y un code pour cet ordinateur, puis saisissez-le ci-dessus. Votre place passe sur cet ordinateur, et l'ordinateur qui l'occupe actuellement quitte l'équipe.",
      checking: "Vérification",
      retry: "Réessayer",
      error: {
        invalid: "Ce code n'est pas valide. Vérifiez-le auprès de la personne qui vous a invité.",
        used: "Ce code a déjà été utilisé.",
        expired: "Ce code a expiré. Demandez-en un nouveau à votre administrateur.",
        certificate: "Munder Difflin n'a pas pu vérifier la connexion sécurisée à notre serveur. Vérifiez la date et l'heure de cet ordinateur. Si elles sont correctes, demandez à la personne qui gère votre réseau ou votre logiciel de sécurité d'autoriser {{host}}, puis réessayez.",
        offline: "Pas d'internet. Vérifiez votre connexion et réessayez.",
        refused: "Le serveur de votre équipe a refusé ce code. Demandez à la personne qui vous a invité.",
        signin: "La connexion n'a pas abouti. Reconnectez-vous avec votre navigateur."
      },
      signin: {
        accountNote: "Rejoindre l'équipe vous crée un compte auprès du fournisseur de connexion de votre équipe. Votre clé privée ne quitte jamais cet ordinateur."
      },
      identity: {
        lead: "Création de l'identité de cet ordinateur et enregistrement auprès de votre équipe. Cela prend un instant.",
        yourTeam: "votre équipe",
        keys: "Création de vos clés sur cet ordinateur",
        registering: "Enregistrement auprès de {{org}}",
        checking: "Vérification des membres de votre équipe",
        privateKeyNote: "Votre clé privée ne quitte jamais cet ordinateur. Même nous ne pouvons pas lire vos messages.",
        keyringUnavailable: "Le trousseau de clés de votre système est indisponible : nous ne créerons donc pas une clé que nous ne pouvons pas protéger. La messagerie d'équipe est en pause jusqu'à son rétablissement. Rien n'est perdu sur cet ordinateur, et si le trousseau ne peut pas être récupéré, vous pouvez rejoindre l'équipe à nouveau comme nouvel ordinateur.",
        keyringNotEncrypting: "Le seul trousseau de clés de cet ordinateur stocke les secrets avec une clé partagée, ce qui n'est pas du chiffrement : nous n'y mettrons donc pas votre clé privée. La messagerie d'équipe est en pause jusqu'à ce qu'un vrai trousseau soit disponible. Si ce n'est pas possible, vous pouvez rejoindre l'équipe à nouveau comme nouvel ordinateur."
      },
      joined: {
        title: "Bienvenue à bord.",
        sub: "Vous faites maintenant partie de {{org}}."
      },
      isLicenseKey: "C'est une clé de licence, pas un code d'invitation.",
      useLicenseKey: "Configurer en solo à la place",
      codeTitle: "Saisissez votre code d'invitation",
      codeLead: "Vous êtes connecté. Saisissez le code d'invitation envoyé par votre administrateur."
    },
    signin: {
      lead: "Connectez-vous avec votre navigateur. Cet écran passe à la suite tout seul une fois que c'est fait.",
      leadTeam: "Connectez-vous d'abord avec votre navigateur. Le code d'invitation vient ensuite.",
      open: "Ouvrir le navigateur pour se connecter",
      linkLabel: "Ou ouvrez ce lien dans n'importe quel navigateur",
      linkWait: "Création de votre lien",
      copy: "Copier",
      copied: "Copié",
      codeLabel: "Code du navigateur",
      codePlaceholder: "Collez le code ou le lien complet",
      use: "Utiliser ce code",
      waiting: "En attente de votre connexion. Cet écran passe à la suite tout seul.",
      finishing: "Finalisation de votre connexion",
      expired: "Ce lien a expiré. Cliquez sur le bouton pour en obtenir un nouveau.",
      inTitle: "Vous êtes connecté",
      inAs: "Vous êtes connecté en tant que {{email}}.",
      inNoName: "Cet ordinateur est connecté à votre compte.",
      inTeam: "La connexion dans le navigateur est faite. Le code d'invitation vient ensuite.",
      another: "Utiliser un autre compte",
      anotherConfirm: "Cliquez à nouveau pour vous déconnecter de {{org}} sur cet ordinateur",
      again: "Se reconnecter",
      againLead: "Une connexion ne vaut que pour un essai et pour peu de temps. Connectez-vous encore une fois pour continuer.",
      keyAddedTitle: "Votre clé PRO a été ajoutée",
      keyAddedLead: "Ce compte possède une clé PRO. Elle est maintenant active sur cet ordinateur.",
      keyLabel: "Votre clé",
      keyFailedTitle: "Votre clé PRO n'a pas été ajoutée",
      keyFailedLead: "Vous êtes connecté. La configuration continue sans la clé.",
      keyUsedLead: "Votre clé PRO est active dans une autre installation. Ouvrez les paramètres de licence pour la déplacer ici, puis reconnectez-vous.",
      keyRefusedLead: "Vous êtes connecté, mais la clé PRO de votre compte n’a pas pu être activée ici. Vérifiez-la dans les paramètres de licence ou continuez avec l’accès gratuit.",
      keyOtherAccountLead: "Cet ordinateur est lié à un autre compte Munder Difflin. Connectez-vous à ce compte sur le site et déplacez sa licence, puis reconnectez-vous ici.",
      licenceSettings: "Ouvrir les paramètres de licence",
      continueFree: "Continuer avec l’accès gratuit",
      signInAgain: "Se reconnecter"
    },
    workspace: {
      title: "Nommez votre espace de travail",
      lead: "Tout ce que font vos agents se trouve dans un seul dossier sur cet ordinateur : leur travail, leur mémoire, leurs tâches et leur historique.",
      forOrg: "Configuration pour {{org}}",
      name: "Nom de l'espace de travail",
      folder: "Dossier",
      browse: "Parcourir",
      hint: "Une valeur par défaut raisonnable. Vous pourrez modifier l'un ou l'autre plus tard dans Paramètres.",
      readAs: "Avez-vous un profil technique ou non technique ?",
      plain: "Non technique",
      plainDesc: "Rôles, tâches et ce qui requiert votre attention, en termes simples. Identifiants et chemins restent à un clic.",
      technical: "Technique",
      technicalDesc: "Identifiants de modèle, identifiants de session et chemins bruts, affichés directement.",
      engine: "Moteur de {{godName}}",
      engineHint: "Le moteur d'IA qui fait tourner {{godName}}. Les autres agents pourront en utiliser un autre plus tard.",
      model: "Modèle",
      avail: {
        installed: "Installé",
        installs: "S'installe au premier démarrage",
        missing: "Non installé"
      },
      engineMissing: "{{label}} n'est pas installé sur cet ordinateur et l'application n'a pas d'installateur pour lui. Installez-le d'abord puis vérifiez à nouveau, ou choisissez Claude Code, qui s'installe tout seul au premier démarrage.",
      checkAgain: "Vérifier à nouveau",
      installDocs: "Instructions d'installation",
      errFolder: "Donnez d'abord un nom à l'espace de travail.",
      errCreate: "Impossible de créer le dossier de l'espace de travail.",
      later: "Les dépôts, les notifications et le maintien en éveil se trouvent dans Paramètres une fois l'espace de travail ouvert.",
      readAsHint: "Cela change les mots, jamais ce que vous pouvez faire. Les deux réponses affichent les mêmes informations et les mêmes commandes.",
      errSpace: "Un nom de dossier ne peut pas contenir d'espace.",
      useSuggestion: "Utiliser {{suggestion}}"
    },
    team: {
      title: "Découvrez votre orchestrateur",
      lead: "{{godName}} est l'agent qui démarre avec vous et dirige le bureau. Embauchez-en d'autres depuis l'espace de travail quand vous voulez.",
      orchestrator: "orchestrateur",
      orchestratorLine: "Achemine chaque message, tient le tableau, gère le budget et le disjoncteur.",
      firstAgentLine: "Votre premier agent. Donnez-lui un rôle maintenant, ou laissez {{godName}} le briefer à partir de votre première tâche.",
      change: "Modifier",
      open: "Ouvrir l'espace de travail",
      opening: "Ouverture"
    },
    orchestrator: {
      title: "Découvrez votre orchestrateur",
      lead: "Un agent dirige les autres. Tout ce que fait votre équipe passe par lui : c'est donc celui qui mérite d'être configuré à la main.",
      factRoute: "Achemine chaque message entre vous et vos agents, et entre les agents eux-mêmes.",
      factBoard: "Tient le tableau des tâches, distribue le travail et relance tout ce qui stagne.",
      factBudget: "Gère le budget et le disjoncteur, pour que rien ne dilapide votre argent.",
      nameLabel: "Comment voulez-vous l'appeler ?",
      nameHint: "Ce sera désormais son nom, à la place de {{current}}. Vos coéquipiers le voient sur chaque message qu'il envoie : il doit donc s'agir d'un nom que personne d'autre n'a pris dans votre organisation.",
      command: "Commande",
      commandHint: "La commande qui lance votre moteur. Elle s'exécute sur cet ordinateur exactement telle que saisie.",
      noInbox: "{{label}} ne peut pas recevoir de messages de vos autres agents : un orchestrateur sur ce moteur peut donc distribuer du travail, mais jamais recevoir de réponse. Choisissez un autre moteur, sauf si c'est vraiment ce que vous voulez."
    },
    entry: {
      title: "Comment utilisez-vous Munder Difflin ?",
      lead: "Configurez-le pour vous seul, ou avec votre équipe. Vous pourrez changer d'avis plus tard.",
      teamTitle: "Avec mon équipe",
      teamDesc: "Vos agents transmettent du travail aux agents de vos coéquipiers, et vous approuvez ce qui passe.",
      teamNeed: "Il vous faut le code d'invitation envoyé par votre administrateur.",
      soloTitle: "En solo",
      soloDesc: "Tout tourne sur cet ordinateur. Pas de coéquipiers, pas de cerveau partagé.",
      soloNeed: "Il vous faut une adresse e-mail pour vous connecter.",
      backToClassic: "Retour à Classic",
      wallTitle: "Créez un compte pour continuer à travailler",
      wallLead: "Cette mise à jour nécessite un compte. Un compte gratuit suffit. Vos agents, leur mémoire et vos fichiers restent sur cet ordinateur. Rien n'est envoyé, rien n'est supprimé, et tout sera encore là à votre retour.",
      wallSame: "Vous avez déjà une clé PRO ou une invitation d'équipe ? Utilisez les deux mêmes options ci-dessus.",
      wallCertificate: "Munder Difflin n'a pas pu vérifier la connexion sécurisée à notre serveur. Vérifiez la date et l'heure de cet ordinateur. Si elles sont correctes, demandez à la personne qui gère votre réseau ou votre logiciel de sécurité d'autoriser {{host}}, puis réessayez. Votre travail est en sécurité sur cet ordinateur.",
      wallOffline: "La connexion nécessite internet. Votre travail est en sécurité sur cet ordinateur. Reconnectez-vous et réessayez."
    },
    license: {
      title: "Saisissez votre clé de licence",
      lead: "La clé est fournie avec votre forfait solo. Elle active cet ordinateur.",
      label: "Clé de licence",
      whereIsIt: "Votre clé se trouve dans votre console et sur le reçu de votre forfait.",
      openConsole: "Ouvrir ma console",
      activate: "Activer",
      checking: "Vérification",
      retry: "Réessayer",
      active: {
        title: "Votre forfait est actif",
        sub: "Cet ordinateur est sous licence. Configurez maintenant l'espace de travail dans lequel vos agents travaillent."
      },
      problem: {
        empty: "Saisissez la clé de licence indiquée dans votre console.",
        "looks-like-invite": "C'est un code d'invitation d'équipe. Revenez en arrière et choisissez de rejoindre une équipe.",
        "wrong-prefix": "Une clé de licence commence par MDS. Vérifiez que vous l'avez copiée en entier.",
        "wrong-length": "Une clé de licence compte quinze caractères après MDS. Vérifiez que vous l'avez copiée en entier.",
        "bad-character": "Cette clé contient un caractère qu'aucune clé de licence n'utilise. Comparez-la avec votre console.",
        "bad-checksum": "Cette clé contient une faute de frappe. Comparez-la avec votre console."
      },
      error: {
        invalid: "Le serveur ne connaît pas cette clé.",
        used: "Cette clé est déjà active sur un autre ordinateur. Libérez-la dans votre console, puis réessayez.",
        expired: "Ce forfait est terminé. Achetez un mois ou un an dans votre console, et cette clé fonctionnera de nouveau.",
        certificate: "Munder Difflin n'a pas pu vérifier la connexion sécurisée à notre serveur. Vérifiez la date et l'heure de cet ordinateur. Si elles sont correctes, demandez à la personne qui gère votre réseau ou votre logiciel de sécurité d'autoriser {{host}}, puis réessayez.",
        offline: "Impossible de joindre le serveur. Vérifiez votre connexion, puis réessayez.",
        refused: "Le serveur a refusé cette clé.",
        unavailable: "Cette version ne peut pas encore activer de clé. Mettez à jour l'application depuis « Version et mises à jour », puis réessayez.",
        server: "Notre serveur n’a pas pu ajouter votre clé PRO. Réessayez de vous connecter dans une minute.",
        unauthorized: "Nous n’avons pas pu vérifier cette installation. Connectez-vous à nouveau.",
        inactive: "Votre licence PRO n’est pas active. Vérifiez le paiement dans Compte > Licence.",
        forbidden: "Cette installation ne peut pas activer cette licence PRO. Consultez Compte > Licence ou contactez l’assistance.",
        other_account: "Cet ordinateur utilise déjà la licence d’un autre compte."
      }
    },
    theme: {
      kicker: "Là où vivent vos agents",
      title: "Choisissez une simulation.",
      titleMark: "simulation",
      lead: "Voici une simulation dans laquelle vivent vos agents. Les simulations sont déterministes. Vous pourrez concevoir plus tard une simulation sur mesure pour vos agents.",
      fine: "Vous pouvez la changer à tout moment dans les paramètres.",
      picked: "Choisie",
      orchestratorLabel: "Orchestrateur",
      selected: "{{name}} sélectionné",
      office: "Munder Difflin",
      description: {
        office: "Un lieu familier pour avancer.",
        "wizard-school": "Un peu de magie pour votre prochaine grande idée.",
        "open-seas": "Mettez le cap avec votre équipage.",
        playroom: "Grandes idées. Petits jouets.",
        "neon-district": "Créez après la tombée de la nuit.",
        "executive-wing": "Lancez votre prochain projet.",
        "hacker-house": "Installez-vous. Créez quelque chose."
      },
      minimal: {
        name: "Minimal",
        line: "Vous préférez quelque chose de minimal ? Ceci vous aidera.",
        detail: "Pas de bureau, juste le travail, les tokens, les questions et les tâches de vos agents sur un seul tableau."
      }
    }
  },
  workspace: {
    title: "Espace de travail",
    close: "Fermer",
    lead: "Tout ce que font vos agents se trouve dans un seul dossier sur cet ordinateur. Passez à un autre espace de travail, ouvrez-en un depuis le disque ou créez-en un nouveau. Changer d'espace recharge l'application.",
    current: "Actuel",
    recent: "Récents",
    "switch": "Changer",
    opening: "Ouverture de {{name}}. L'application va se recharger.",
    openAnother: "En ouvrir un autre",
    createNew: "En créer un",
    note: "Les deux ouvrent un sélecteur de dossier : un dossier vide crée un nouvel espace de travail, un dossier qui en contient déjà un l'ouvre.",
    errOpen: "Impossible d'ouvrir ce dossier."
  },
  bundles: {
    title: "Attribuer un pack de rôle",
    sub: "Un clic donne à un agent tout ce dont son rôle a besoin. Ajustez ensuite dans Capacités.",
    pickAgent: "Agent",
    pickBundle: "Pack",
    noAgents: "Ajoutez d'abord un agent.",
    grant: "Attribuer",
    grantTo: "Attribuer à {{name}}",
    willGrant: "{{count}} serveurs MCP à attribuer, {{already}} déjà activés.",
    nothingToGrant: "Rien à attribuer : les serveurs MCP ne s'appliquent qu'à Claude Code.",
    granted: "Attribué à {{name}} : {{list}}.",
    nothingNew: "{{name}} avait déjà tous les serveurs MCP de ce pack.",
    failed: "Impossible d'attribuer le pack à {{name}}.",
    openAgent: "Ouvrir",
    alreadyHas: "déjà activé pour cet agent",
    skillsNote: "Les compétences sont fournies avec l'application et actives sur chaque agent dès son prochain démarrage : rien à attribuer.",
    toolsNote: "Les outils sont des caractéristiques de cet ordinateur. Vérifiez-les dans Paramètres, rubrique Prérequis.",
    designer: {
      label: "Designer",
      blurb: "Le design de bout en bout : références, documentation, fichiers de l'espace de travail."
    },
    "software-engineer": {
      label: "Ingénieur logiciel",
      blurb: "L'ensemble technique complet : code, git, GitHub, documentation, une base de données, une compétence d'audit."
    },
    "product-manager": {
      label: "Chef de produit",
      blurb: "Tickets, e-mail et agenda, recherche web, et les fenêtres de dates pour les revues."
    },
    "frontend-developer": {
      label: "Développeur frontend",
      blurb: "Travail UI et UX avec la documentation des frameworks, le dépôt et GitHub pour suivre l'open source."
    },
    "founders-office": {
      label: "Assistant · Bureau des fondateurs",
      blurb: "Les connecteurs et l'ordinateur : e-mail, agenda, recherche, fichiers et les intégrations de l'application."
    },
    "community-manager": {
      label: "Responsable communauté",
      blurb: "Lit le web, les e-mails et GitHub, avec aujourd'hui, hier et la semaine à portée de main."
    },
    "growth-hacker": {
      label: "Growth hacker",
      blurb: "Recherche, web et base de données, avec les fenêtres glissantes dans lesquelles se mesure la croissance."
    },
    "demand-generation": {
      label: "Génération de demande",
      blurb: "Ventes : recherche, web, e-mail et agenda, base de données, et les fenêtres mensuelles et trimestrielles."
    },
    "cold-outreach": {
      label: "Prospection à froid",
      blurb: "Trouve des personnes et leur écrit : recherche, web, e-mail et agenda."
    },
    cfo: {
      label: "Directeur financier",
      blurb: "Finances : base de données, e-mail et agenda, et toutes les fenêtres mensuelles, trimestrielles et annuelles."
    },
    legal: {
      label: "Juridique",
      blurb: "Lit et raisonne : web, recherche, fichiers de l'espace de travail, et les fenêtres annuelles."
    },
    includes: "Ce que comprend {{role}}",
    counts: "{{mcp}} serveurs, {{skills}} compétences, {{tools}} outils",
    thisGrant: "Cette attribution",
    toAdd: "Serveurs à ajouter",
    alreadyOn: "Déjà activés",
    mcpNote: "La moitié que ce bouton écrit. Chaque serveur est activé pour cet agent seulement, et vous pouvez l'ajuster dans Capacités."
  },
  prereq: {
    title: "Prérequis",
    confirm: "Effectue des vérifications locales de versions et de chemins sur cet ordinateur. Rien n'en sort.",
    check: "Vérifier maintenant",
    checking: "Vérification",
    recheck: "Vérifier à nouveau",
    office: {
      confirm: "Vérifie quels outils votre {{office}} possède. Rien n'est modifié.",
      summary: "{{found}} sur {{total}} trouvés dans votre {{office}}",
      foot: "Un outil manquant dans votre {{office}}, c'est à nous de le corriger : écrivez-nous à support@harnessmd.com.",
      noAnswer: "Votre {{office}} n'a pas répondu à cette vérification. Réessayez plus tard. Si le problème persiste, écrivez-nous à support@harnessmd.com."
    },
    summary: "{{found}} sur {{total}} trouvés",
    found: "Trouvé",
    missing: "Introuvable",
    copied: "Copié",
    docs: "Doc",
    kind: {
      prerequisite: "Prérequis",
      memory: "Couche mémoire",
      engine: "Moteurs d'agents"
    }
  },
  skills: {
    modeLabel: "Installées ou parcourir",
    installed: "Installées",
    browse: "Parcourir",
    search: "Rechercher des compétences",
    category: "Catégorie",
    publisher: "Éditeur",
    allCategories: "Toutes les catégories",
    allPublishers: "Tous les éditeurs",
    refresh: "Actualiser",
    scanning: "Analyse de cet ordinateur",
    none: "Aucune compétence installée pour l'instant.",
    noMatch: "Aucun résultat.",
    loadingCatalog: "Chargement du catalogue",
    cachedCopy: "Affichage d'une copie en cache : {{error}}",
    count: "{{count}} compétences.",
    countShown: "{{count}} compétences, les {{shown}} premières affichées.",
    installNote: "L'installation place une compétence dans le dossier de compétences Claude Code de cet ordinateur. Chaque agent qui y tourne peut l'utiliser dès son prochain démarrage.",
    install: "Installer",
    installing: "Installation",
    installedToast: "Installation de {{name}} terminée.",
    installFailed: "Impossible d'installer la compétence.",
    learnMore: "En savoir plus",
    openFolder: "Ouvrir le dossier",
    shipsWithApp: "Fournie avec l'application.",
    remove: "Supprimer",
    removeTitle: "Supprimer {{name}} ?",
    removeBody: "Supprime le dossier de la compétence de cet ordinateur. Les agents la perdent à leur prochain démarrage.",
    removedToast: "Suppression de {{name}} terminée.",
    removeFailed: "Impossible de supprimer la compétence."
  },
  conn: {
    sub: "Points de terminaison REST que vos agents atteignent via l'application. La clé reste dans l'application.",
    add: "Ajouter une connexion",
    addKind: "Ajouter {{kind}}",
    loading: "Chargement",
    empty: "Une connexion est une API REST que vos agents atteignent via l'application. La clé reste dans le stockage chiffré et n'atteint jamais un agent.",
    countLine: "{{count}} connexions, {{usable}} prêtes pour les agents.",
    label: "Libellé",
    id: "Identifiant",
    baseUrl: "URL de base",
    baseUrlFixed: "Défini par le préréglage {{kind}}.",
    auth: "Authentification",
    authFixed: "Défini par le préréglage.",
    authKind: {
      none: "Aucune (API publique)",
      bearer: "Token Bearer",
      header: "En-tête personnalisé",
      github: "GitHub",
      prefix: "En-tête avec préfixe",
      query: "Paramètre de requête",
      basic: "HTTP Basic"
    },
    header: "Nom de l'en-tête",
    secret: "Secret",
    secretNote: "Écriture seule : enregistré dans le stockage chiffré et plus jamais affiché.",
    secretKeep: "Une clé est enregistrée. Laissez vide pour la conserver, ou collez-en une nouvelle pour la remplacer.",
    enabled: "Activée",
    enabledHint: "Chaque agent peut atteindre une connexion activée dès que sa clé est enregistrée.",
    test: "Tester",
    ok: "Connecté",
    okStatus: "Connecté ({{status}})",
    fail: "Échec : {{error}}",
    testFailed: "Le test n'a pas pu s'exécuter.",
    edit: "Modifier",
    remove: "Supprimer",
    removeTitle: "Supprimer {{label}} ?",
    removeBody: "Les agents perdent cette connexion immédiatement. La clé enregistrée est supprimée avec elle.",
    removed: "Connexion {{label}} supprimée.",
    removeFailed: "Impossible de supprimer la connexion.",
    added: "Connexion {{label}} ajoutée.",
    updated: "Connexion {{label}} mise à jour.",
    saveFailed: "Impossible d'enregistrer la connexion.",
    errLabel: "Donnez un libellé à la connexion.",
    errUrl: "L'URL de base doit commencer par https:// (ou http://localhost).",
    errHeader: "Le nom de l'en-tête ne peut contenir que des lettres, des chiffres et des tirets.",
    pickTitle: "Choisir un service",
    pickSub: "Chaque préréglage renseigne l'URL de base et le type d'authentification. « API REST personnalisée » sert pour tout le reste.",
    pickFoot: "Vous pourrez modifier chaque champ à l'écran suivant.",
    youChooseUrl: "Vous fournissez l'URL de base",
    kind: {
      github: "API GitHub",
      "custom-rest": "API REST personnalisée",
      git: "Dépôts Git"
    },
    pick: {
      git: "Permet à ce bureau de cloner des dépôts privés, et à ses agents de faire des pull et des push. Pour appeler l'API de GitHub, choisissez « API GitHub »."
    },
    authWhy: {
      none: "Rien n'est ajouté à la requête. Pour une API qui ne demande pas de clé.",
      bearer: "Envoie Authorization: Bearer suivi de votre clé. La forme la plus courante : Stripe, Notion et Sentry l'utilisent.",
      header: "Envoie votre clé seule dans un en-tête que vous nommez. Choisissez cette option si la documentation montre un en-tête sans mot devant la clé. Si la documentation vous donne un identifiant et un secret, choisissez plutôt HTTP Basic.",
      prefix: "Envoie un mot puis votre clé dans un en-tête que vous nommez. Choisissez cette option si la documentation montre Token, ApiKey ou SSWS devant la clé.",
      query: "Envoie votre clé comme paramètre de requête dans chaque URL. Courant pour les API de météo, d'actualités et de cartes.",
      basic: "Envoie un utilisateur et votre clé en HTTP Basic. Atlassian, Twilio et Mailgun attendent ainsi un e-mail et un token.",
      github: "Envoie Authorization: Bearer suivi de votre token, avec les deux en-têtes qu'attend l'API REST de GitHub."
    },
    headerHint: "Le nom de l'en-tête indiqué dans la documentation de votre fournisseur. Lettres, chiffres et tirets.",
    prefix: "Mot de préfixe",
    prefixHint: "Un seul mot. L'espace avant votre clé est ajouté automatiquement.",
    param: "Paramètre de requête",
    paramHint: "Le nom du paramètre indiqué dans la documentation de votre fournisseur.",
    user: "Utilisateur",
    userHint: "La moitié gauche de la paire, généralement un e-mail. Votre clé est la moitié droite et reste dans le stockage chiffré.",
    probe: "Chemin de test",
    probeHint: "Facultatif. Un chemin en lecture seule sous l'URL de base, appelé par « Tester », par exemple plans?count=1. Laissez vide pour tester l'URL de base elle-même.",
    keyRejected: "Clé refusée ({{status}}). Vérifiez la clé et, pour HTTP Basic, l'utilisateur.",
    pathNotFound: "Service joint, mais le chemin de test est introuvable (404). Définissez un chemin de test pour vérifier la clé.",
    sends: "Ce qui est envoyé",
    sendsNothing: "Rien n'est ajouté à la requête.",
    sendsMasked: "Les astérisques marquent l'emplacement de votre clé. La clé elle-même n'est plus jamais affichée.",
    docs: "Documentation {{kind}}",
    errPrefix: "Le préfixe est un seul mot composé de lettres, de chiffres ou de tirets.",
    errParam: "Le nom du paramètre ne peut contenir que des lettres, des chiffres, des points, des traits de soulignement et des tirets.",
    errUser: "Indiquez l'utilisateur de la paire, sans deux-points.",
    errDuplicate: "Une connexion utilise déjà cet identifiant. Modifiez le libellé.",
    emptyTitle: "Aucune connexion pour l'instant",
    step1: "Cliquez sur « Ajouter une connexion ».",
    step2: "Choisissez votre service, ou « API REST personnalisée » pour tout le reste.",
    step3: "Collez la clé, enregistrez, puis cliquez sur « Tester » pour voir la réponse de l'API."
  },
  limits: {
    title: "Limites d'utilisation",
    md: {
      plan: "Gratuit",
      month: "Ce mois",
      usedOf: "{{used}} sur {{tokens}} tokens",
      resets: "Renouvelé le {{date}}",
      tip: "Tokens gratuits Munder Difflin ce mois : {{pct}}% utilisés",
      topup: "Recharge : {{tokens}} tokens pour {{price}}",
      topupTip: "Un paiement, sans abonnement : l'utilisation de ce mois revient à 0 et sa limite passe à {{tokens}} tokens. Le quota gratuit revient à la prochaine remise à zéro mensuelle. Ouvre notre site."
    },
    chipNone: "Limites",
    checking: "Vérification",
    checkNow: "Vérifier maintenant",
    checkNowTip: "Vérifier maintenant. Chaque moteur est interrogé au plus toutes les 5 minutes.",
    upToAge: "Chiffres datant de {{time}} au plus",
    ageTag: "il y a {{time}}",
    asOf: "Données d'il y a {{time}}",
    minutes: "{{m}} min",
    hours: "{{h}} h {{m}} min",
    tabLocal: "Bureau local",
    tabCloud: "Cloud Office",
    h5: "5 heures",
    weekly: "Hebdomadaire",
    weeklyLimit: "Limite hebdomadaire",
    h5Limit: "Limite 5 h",
    weeklyCredits: "Crédits hebdomadaires",
    used: "{{pct}} % utilisés",
    left: "{{pct}} % restants",
    noReading: "Pas encore de mesure",
    notInstalled: "Non installé",
    chipUnit: "La barre du haut affiche le pourcentage utilisé lorsque les données de quota sont disponibles.",
    resetShortOn: "{{day}} à {{time}}",
    resetsInMin: "Réinitialisation dans {{m}} min",
    resetsIn: "Réinitialisation dans {{h}} h {{m}} min",
    resetsOn: "Réinitialisation {{day}} à {{time}}",
    resetPassed: "Réinitialisé à {{time}}. Aucun nouveau chiffre depuis.",
    near: "Proche de la limite",
    reached: "Limite atteinte",
    notUpdated: "Non mis à jour",
    notAvailable: "Non disponible",
    inTerminal: "Dans le terminal",
    whyAntigravityTerminal: "Exécutez /usage dans le terminal Antigravity pour consulter vos quotas et leurs dates de réinitialisation.",
    whyOpencode: "OpenCode ne fournit à l'application aucune limite à lire. Avec OpenCode Go, consultez-les dans sa console.",
    notInstalledOffice: "{{engine}} n'est pas installé dans votre {{office}}.",
    notInstalledHere: "{{engine}} n'est pas installé sur cet ordinateur.",
    apiKeyNoLimits: "{{engine}} est connecté avec une clé API, qui n'a pas de limites de forfait.",
    planApiKey: "Clé API",
    grokNone: "Grok Build n'a pas tourné depuis le démarrage de l'application. Son chiffre s'affichera après la prochaine exécution.",
    grokNotRead: "L'application ne peut pas lire les limites de cette version de Grok Build.",
    upToAgeMost: "La plupart des chiffres datent de {{time}} au plus",
    planNoteHere: "Le forfait est celui de la connexion de cet ordinateur. Un agent connecté autrement peut être différent.",
    planNoteOffice: "Le forfait est celui de la connexion de ce bureau. Un agent connecté autrement peut être différent.",
    lastSeenRunning: "Vu pour la dernière fois pendant que {{engine}} tournait",
    creditNote: "Consommation hebdomadaire de crédits",
    loading: "Lecture de vos limites. Cela peut prendre un peu de temps.",
    readFailed: "Impossible de lire les limites pour le moment.",
    noLimits: "{{engine}} n'a signalé aucune limite.",
    claudeNone: "Aucune réponse d'un agent Claude Code depuis le démarrage de l'application. Les jauges se remplissent après la prochaine.",
    failedOld: "Impossible de lire {{engine}} pour le moment. Ces chiffres datent d'il y a {{time}}.",
    failedNone: "Impossible de lire {{engine}} pour le moment.",
    failedRetry: "« Vérifier maintenant » réessaie, au plus toutes les 5 minutes.",
    notReadYet: "Pas encore de chiffres de {{engine}}.",
    officeNotRead: "Impossible de joindre votre {{office}} pour le moment.",
    officeNotReadWhy: "Il est peut-être injoignable ou sur une version plus ancienne. Ses chiffres s'affichent dès qu'il répond.",
    foot: "Les chiffres de Claude Code et de Codex arrivent pendant que leurs agents travaillent, ceux de Grok Build pendant qu'il tourne. Antigravity est lu à l'ouverture de ce panneau, au plus toutes les 5 minutes.",
    fromAgent: "D'après la dernière réponse de {{agent}}",
    askedEngine: "L'application a interrogé {{engine}}",
    chipAria: "Limites d'utilisation. Le plus proche de sa limite : {{engine}}, {{window}} à {{pct}} pour cent. {{reset}}",
    cellTip: "{{engine}}, {{window}} : {{pct}} % utilisés. {{reset}}",
    showInBar: "Afficher dans la barre du haut",
    show: "Afficher",
    engines: "Moteurs",
    office: "Bureau",
    lookAll: "Tous les moteurs",
    lookClosest: "Le plus proche seulement",
    lookIcon: "Icône seulement",
    officeLocal: "En local",
    officeCloud: "Cloud",
    officeBoth: "Les deux"
  },
  chrome: {
    depth: "Ce que voit cette personne",
    depthTip: "Ce que voit cette personne. Suit la réponse technique ou non technique donnée lors de la configuration initiale.",
    simple: "Simplifié",
    technical: "Technique",
    connected: "Connecté",
    reconnecting: "Reconnexion",
    connectionTip: "Votre connexion à l'équipe. Ouvre l'écran Équipe.",
    windowMenu: "Menu",
    themeLight: "Thème clair",
    themeDark: "Thème sombre",
    settings: "Paramètres",
    version: "Version {{version}}. Cliquez pour rechercher des mises à jour",
    update: {
      downloading: "Téléchargement {{pct}} %",
      restart: "v{{version}}, redémarrer",
      update: "v{{version}}, mettre à jour",
      download: "v{{version}}, télécharger",
      checking: "Vérification",
      failed: "Échec de la recherche de mise à jour",
      latest: "À jour"
    },
    latestToast: "Vous avez la dernière version, v{{version}}. Vérifié à l'instant.",
    startedTitle: "v{{version}} se télécharge dans votre navigateur",
    startedBody: "Une fois le téléchargement terminé, quittez cette application et installez la nouvelle version par-dessus l'actuelle. Ouvrez-la et choisissez le même projet. Vos agents, leur mémoire et vos paramètres restent où ils sont.",
    startedOn: "Sous {{os}}",
    gotIt: "Compris"
  },
  notice: {
    updateDownloaded: "Mise à jour v{{version}} téléchargée",
    restartToUpdate: "Redémarrer pour mettre à jour",
    updateAvailable: "v{{version}} est disponible",
    download: "Télécharger",
    openReleases: "Ouvrir les versions",
    completed: "{{name}} a terminé : {{summary}}",
    needsFix: "{{name}} a besoin d'une correction : {{message}}",
    request: "{{name}} de {{machine}} veut vous envoyer du travail :",
    message: "{{name}} de {{machine}} vous a envoyé un message :",
    allowOnce: "Autoriser une fois",
    updateDownloadedBody: "Redémarrez quand vous voulez, rien ne redémarre tout seul.",
    updateAvailableBody: "Cette installation ne peut pas se mettre à jour seule. Téléchargez la nouvelle version depuis la page des versions.",
    whatsNew: "Nouveautés",
    readMore: "En savoir plus",
    later: "Plus tard"
  },
  quit: {
    title: "Quitter maintenant ?",
    runningOne: "1 agent tourne encore",
    runningMany: "{{count}} agents tournent encore",
    body: "Quitter met fin à chaque session en cours et abandonne la progression non enregistrée qu'elle gardait en mémoire. La conversation de chaque session est perdue à sa fermeture.",
    tip: "La fin de journée est la sortie sûre : l'orchestrateur demande à chaque agent de faire un commit de son travail et d'enregistrer sa mémoire, et l'application se ferme d'elle-même dès que tous ont confirmé. Rien n'est perdu.",
    keep: "Les laisser tourner",
    closingTime: "Fin de journée",
    kill: "Arrêter de force et quitter",
    killing: "Fermeture en cours",
    errorStart: "Impossible de lancer la fin de journée.",
    ctWorking: "Clôture en cours",
    ctSlow: "Clôture toujours en cours",
    ctDone: "Enregistré. À demain",
    ctBody: "L'orchestrateur a annoncé la fin de journée. Chaque agent met son travail de côté, enregistre sa mémoire et fait son rapport. L'application ne se ferme qu'une fois que l'orchestrateur a confirmé que rien ne sera perdu.",
    ctDoneBody: "Chaque agent a enregistré sa mémoire et l'orchestrateur a confirmé l'arrêt. L'application se ferme d'elle-même dans un instant.",
    ctProgress: "{{acked}} agents sur {{total}} ont confirmé",
    ctWaitingGod: "En attente de l'orchestrateur",
    ctNone: "Aucun agent en cours. En attente de l'orchestrateur",
    ctSlowHint: "Cela prend du temps. Un agent est peut-être en plein compactage ou au milieu d'un appel d'outil. Continuez d'attendre, ou forcez la fermeture en acceptant la perte de données.",
    ctCancel: "Annuler, retour au travail",
    ctForce: "Forcer la fermeture",
    killAll: "Tout arrêter et quitter",
    killBody: "« Tout arrêter et quitter » met fin immédiatement à chaque session d'agent en cours. Tout ce qu'un agent gardait en mémoire sans l'avoir encore enregistré est perdu.",
    killKeeps: "Tout ce qui est déjà enregistré reste : tâches, mémoire, fichiers et historiques de conversation sur le disque. L'application se ferme ensuite."
  },
  boss: {
    label: "Surnom de l'orchestrateur",
    hint: "Vos coéquipiers voient ce nom sur chaque message envoyé par votre orchestrateur, et leurs agents peuvent lui écrire sous ce nom. Il doit être unique dans votre organisation.",
    placeholder: "Un nom que votre équipe reconnaîtra",
    save: "Enregistrer",
    saved: "Enregistré",
    needed: "Votre orchestrateur a besoin d'un nom que personne d'autre dans l'équipe n'a pris.",
    taken: "Déjà pris. Choisissez-en un autre.",
    checking: "Vérification",
    offline: "Enregistré sur cet ordinateur. Votre équipe le verra quand cet ordinateur se reconnectera.",
    unsupported: "Enregistré sur cet ordinateur. Votre équipe le verra après notre prochaine mise à jour du serveur.",
    yours: "Votre orchestrateur",
    err: {
      empty: "Saisissez un nom.",
      short: "Au moins deux caractères.",
      long: "Au plus vingt-quatre caractères.",
      chars: "Lettres, chiffres, espaces, points et apostrophes uniquement."
    }
  },
  name: {
    label: "Votre nom",
    hint: "Vos coéquipiers le voient à côté de vos messages et dans leur effectif.",
    placeholder: "Le nom sous lequel votre équipe vous connaît",
    save: "Enregistrer",
    saved: "Enregistré",
    cleared: "Effacé. Vos coéquipiers voient le nom de cet ordinateur à la place.",
    needed: "Vos coéquipiers ne voient pas encore de nom pour vous. Ils voient le nom de cet ordinateur à la place.",
    certificate: "Munder Difflin n'a pas pu vérifier la connexion sécurisée à notre serveur. Vérifiez la date et l'heure de cet ordinateur. Si elles sont correctes, demandez à la personne qui gère votre réseau ou votre logiciel de sécurité d'autoriser {{host}}, puis réessayez.",
    offline: "Impossible de joindre votre équipe, rien n'a donc été enregistré. Réessayez quand cet ordinateur sera de nouveau en ligne.",
    unsupported: "Votre équipe le verra après notre prochaine mise à jour du serveur.",
    err: {
      length: "Au plus quatre-vingts caractères."
    }
  },
  updates: {
    state: {
      current: "À jour",
      available: "Mise à jour disponible",
      downloading: "Téléchargement",
      ready: "Prête à installer",
      checking: "Vérification",
      failed: "Échec de la vérification"
    },
    whatsNew: "Nouveautés",
    byHand: "Installation manuelle"
  },
  market: {
    tabsLabel: "Vue des capacités",
    tab: {
      market: "Place de marché",
      installed: "Installés",
      agents: "Qui a quoi"
    },
    search: "Rechercher dans la place de marché",
    filterLabel: "Type",
    filter: {
      all: "Tous",
      skill: "Compétences",
      mcp: "MCP",
      tool: "Moteurs",
      plugin: "Plug-ins"
    },
    group: {
      workspace: "L'espace de travail lui-même",
      engineering: "Code et ingénierie",
      documents: "Documents et rédaction",
      design: "Design et médias",
      research: "Références et recherche",
      cloud: "Cloud et déploiement",
      security: "Sécurité",
      engines: "Moteurs pour faire tourner les agents"
    },
    kind: {
      skill: "compétence",
      mcp: "serveur MCP",
      tool: "moteur",
      plugin: "plug-in"
    },
    install: "Installer",
    installing: "Installation",
    turnOn: "Activer",
    turningOn: "Activation",
    installed: "Installé",
    on: "Activé",
    chooseAgents: "Choisir les agents",
    openFolder: "Ouvrir le dossier",
    copyCommand: "Copier la commande",
    learnMore: "En savoir plus",
    noMatch: "Rien dans le catalogue ne correspond.",
    installedToast: "Installation de {{name}} terminée.",
    installFailed: "Impossible d'installer {{name}}.",
    onToast: "{{name}} est activé par défaut pour chaque agent.",
    onFailed: "Impossible d'activer {{name}}.",
    copiedToast: "Copié. Collez-la dans le terminal d'un agent.",
    skillNote: "L'installation place la compétence dans le dossier de compétences Claude Code de cet ordinateur. Chaque agent sur ce moteur la prend en compte à son prochain démarrage.",
    mcpNote: "Activer un serveur définit la valeur par défaut de l'espace de travail. Utilisez « Choisir les agents » pour le donner à un seul agent.",
    engineNote: "L'application n'installe pas de moteur à votre place. Copiez la commande, exécutez-la dans votre propre terminal, puis vérifiez l'ordinateur dans Paramètres.",
    pluginNote: "Les plug-ins s'installent depuis une session Claude Code. Copiez la commande, puis collez-la dans le terminal d'un agent.",
    installedSkills: "Compétences sur cet ordinateur",
    installedMcp: "Serveurs MCP activés",
    manageSkills: "Gérer les compétences",
    scanning: "Lecture de cet ordinateur",
    empty: {
      title: "Rien d'installé pour l'instant",
      lead: "Aucune compétence n'a été trouvée sur cet ordinateur et aucun serveur MCP n'est activé. La place de marché contient tout ce que l'application peut installer pour vous.",
      s1: "Ouvrez l'onglet « Place de marché ».",
      s2: "Choisissez une compétence et cliquez sur « Installer ». Elle arrive dans le dossier de compétences Claude Code de cet ordinateur.",
      s3: "Activez un serveur MCP pour donner le même outil à chaque agent.",
      s4: "Revenez ici pour voir ce que vous avez et qui l'utilise.",
      action: "Ouvrir la place de marché"
    },
    hero: {
      title: "Un catalogue que nous entretenons",
      chip: "Sélectionné",
      lead: "Chaque compétence, serveur MCP, moteur et plug-in présent ici est vérifié pour cette version et tenu à jour. Les installations passent par l'application elle-même, et pour tout ce qu'elle ne peut pas installer, la commande exacte s'affiche à la place. Ouvrez Connexions pour atteindre des services externes, ou Packs de rôles pour donner d'un coup à un agent tout l'ensemble d'un rôle."
    }
  },
  voice: {
    noKey: "La dictée nécessite une clé API Groq gratuite. Cliquez pour l'ajouter.",
    title: "Dictez dans ce champ. Cliquez, ou maintenez la touche Option ⌥.",
    stop: "Arrêter et transcrire",
    transcribing: "Transcription",
    busy: "Un autre enregistrement est en cours",
    hintLabel: "Comment activer la dictée ?",
    setupTitle: "Configurer la dictée",
    lead: "Parlez au lieu de taper. Groq transcrit, et son offre gratuite couvre cet usage : pas de carte bancaire, aucun coût.",
    s1: "Créez une clé gratuite sur",
    s2: "Collez-la ci-dessous et enregistrez",
    s3: "Cliquez sur le micro et parlez",
    shortcut: "Ou maintenez la touche Option ⌥ seule un instant, puis relâchez-la. Les mots arrivent dans ce champ pour que vous puissiez les relire avant d'envoyer, et Option avec toute autre touche parvient toujours au terminal sans modification.",
    holdHint: "Maintenez {{key}} enfoncée",
    openSettings: "Ouvrir les paramètres Voix",
    keySaved: "Clé enregistrée. Le micro est prêt.",
    keyFailed: "Impossible d'enregistrer la clé."
  },
  upgrade: {
    network: "Le réseau",
    networkBody: "Vos coéquipiers, et le travail que vos agents passent aux leurs. Vous approuvez ce qui passe.",
    knowledge: "Connaissances de l'équipe",
    knowledgeBody: "Un cerveau commun que les agents de toute votre équipe consultent et enrichissent."
  },
  plan: {
    pro: "Forfait PRO",
    max: "Forfait Max",
    daysLeft_one: "{{plan}}, {{count}} jour restant. Se termine le {{date}}.",
    daysLeft_many: "{{plan}}, {{count}} jours restants. Se termine le {{date}}.",
    daysLeft_other: "{{plan}}, {{count}} jours restants. Se termine le {{date}}."
  },
  switchTeams: {
    lead: "Cette application passe au forfait de votre équipe.",
    proNote: "Votre forfait PRO continue jusqu'à ce que vous le résiliiez sur la page de votre compte.",
    generate: "Générer un code d'invitation",
    generateNote: "Pas de code ? Ceci ouvre {{console}} dans votre navigateur.",
    cancel: "Annuler",
    done: "Terminé"
  },
  boot: {
    restoring: "Restauration de vos agents… (encore {{count}})",
    note: "Reconnexion de chaque session là où elle s'était arrêtée.",
    skip: "Continuer sans attendre"
  },
  rail: {
    askedYou: "Vous a demandé",
    crashed: "Planté",
    crashedWith: "{{code}}, il y a {{age}}",
    finished: "Terminé",
    newFrom: "Nouveaux de {{name}} : {{count}}",
    nowHead: "{{name}} en ce moment",
    ticketAssignee: "Attribuée à {{name}}",
    ticketDepends: "Cartes attendues : {{count}}",
    ticketCreated: "Créée il y a {{age}}",
    ticketAsks: "Vous demande : {{q}}",
    noSession: "aucune session",
    contextPct: "{{pct}} % contexte",
    oneOnOne: "1:1",
    oneOnOneTitle: "Votre 1:1, l'orchestrateur n'y touche pas",
    noteAdd: "Ajouter une note",
    noteEdit: "Modifier la note",
    notePlaceholder: "Note privée. Vous seul la voyez.",
    noteHint: "Enter pour une nouvelle ligne · ⌘ Enter enregistre · Esc annule",
    save: "Enregistrer",
    cancel: "Annuler",
    noteSaved: "Note enregistrée",
    noteRemoved: "Note supprimée",
    renameFailed: "Impossible de renommer",
    menu: {
      open: "Ouvrir",
      message: "Envoyer un message…",
      hold: "Prendre en 1:1",
      release: "Libérer du 1:1",
      rename: "Renommer",
      archive: "Archiver",
      moveUp: "Monter",
      moveDown: "Descendre",
      exportFile: "Exporter en fichier…",
      updateFromFile: "Mettre à jour depuis un fichier…"
    },
    dragToMove: "Faites glisser pour déplacer {{name}}",
    drop: {
      out: "Déposez pour exécuter {{name}} dans {{office}}",
      back: "Déposez pour ramener {{name}} dans {{office}}"
    },
    dragProject: "Faites glisser pour monter ou descendre le projet {{name}}",
    resize: "Redimensionner la barre latérale",
    resizeTitle: "Faites glisser pour changer la largeur de la barre latérale. Double-cliquez pour la réinitialiser."
  },
  askMe: {
    sectionLabel: "Questions pour lesquelles {{name}} attend votre réponse",
    answerThis: "Répondre ici",
    answer: "Répondre",
    loading: "Lecture du tableau des tâches…",
    dismissAll: "Tout ignorer",
    dismissAllConfirm: "Ignorer les {{count}} questions en attente ? Elles restent sur leurs cartes comme historique.",
    dismissedAll: "Questions ignorées : {{count}}.",
    dismissAllFailed: "Impossible d'ignorer {{count}} sur {{total}}. Elles sont toujours en attente.",
    dismissing: "Opération en cours…",
    cancel: "Annuler",
    answerWith: "Réponse : {{choice}}",
    noneMine: "{{name}} n'a aucune question pour vous.",
    seeAll: "Voir les {{count}}"
  },
  agentTasks: {
    search: "Rechercher dans les tâches de cet agent",
    statusLabel: "Statut",
    windowLabel: "Période",
    window: {
      today: "Aujourd'hui",
      week: "Cette semaine",
      month: "Ce mois-ci",
      all: "Depuis le début"
    },
    when: {
      done: "Terminée {{when}}",
      started: "Démarrée {{when}}",
      asked: "Bloquée, question posée {{when}}",
      blocked: "Bloquée {{when}}",
      added: "Ajoutée {{when}}"
    },
    empty: "Aucune tâche pour {{name}} pour l'instant"
  },
  files: {
    note: "Chaque fichier part sous forme de lien protégé par mot de passe, pour un seul téléchargement, dans les 24 heures, tant que cette app est ouverte.",
    remove: "Retirer {{name}}",
    checking: "Vérification",
    stillChecking: "Un instant : les fichiers sont encore en cours de vérification.",
    sendBlocked: "L'un des fichiers ne peut pas être envoyé. Retirez-le, puis envoyez.",
    tooMany: "Joignez au plus {{max}} fichiers ou dossiers à un message.",
    error: {
      notAbsolute: "Illisible",
      notAFile: "Ni fichier ni dossier",
      unreadable: "Illisible",
      tooBig: "Plus de 100 Mo",
      tooManyEntries: "Plus de 5 000 éléments",
      tooMany: "Trop de liens ouverts",
      noServer: "Pas de lien",
      noTunnel: "Pas de lien"
    },
    size: {
      bytes: "{{n}} octets",
      kb: "{{n}} Ko",
      mb: "{{n}} Mo",
      gb: "{{n}} Go"
    },
    until: "Jusqu'à {{when}}",
    state: {
      waiting: "En attente",
      downloaded: "Téléchargé",
      expired: "Expiré",
      stopped: "Arrêté",
      locked: "Arrêté"
    },
    lockedTitle: "Arrêté après trop de mots de passe erronés",
    stop: "Arrêter",
    stopTitle: "Arrêter ce lien maintenant. Le fichier reste sur votre ordinateur.",
    stopped: "Lien arrêté",
    stoppedAll: "Tous les liens sont arrêtés",
    downloading: "Téléchargement",
    open: "Ouvrir",
    openTitle: {
      editor: "Ouvrir dans l'éditeur"
    },
    tryAgain: "Réessayer",
    cleared: "Retiré après 7 jours",
    showIn: {
      darwin: "Afficher dans le Finder",
      win32: "Afficher dans l'Explorateur",
      other: "Afficher dans le dossier"
    },
    dlError: {
      gone: "Ce lien a expiré. Demandez à {{name}} de renvoyer le fichier.",
      password: "Le mot de passe n'a pas fonctionné. Demandez à {{name}} de renvoyer le fichier.",
      busy: "Le fichier est en cours de téléchargement ailleurs. Réessayez dans une minute.",
      unreachable: "L'autre ordinateur n'a pas répondu. Demandez à {{name}} de garder l'app ouverte, puis réessayez.",
      tooBig: "Ce fichier est trop volumineux pour être enregistré.",
      badLink: "Ce lien ne semble pas correct, il n'a donc pas été ouvert.",
      failed: "Le téléchargement n'a pas abouti. Réessayez."
    },
    sharing: "Partage : {{n}}",
    sharingTitle: "Liens ouverts sur cet ordinateur : fichiers et pages",
    popTitle: "Liens ouverts",
    to: "À {{name}}",
    stopAll: "Tout arrêter",
    popNote: "Un lien de fichier sert pour un seul téléchargement. Une page reste ouverte jusqu'à la fin de son délai. Quitter l'app les arrête tous.",
    toastDownloaded: "{{name}} a été téléchargé. Son lien n'existe plus.",
    toastExpired: "{{name}} n'a pas été téléchargé à temps. Son lien n'existe plus.",
    toastLocked: "Trop de mots de passe erronés pour {{name}}. Son lien est arrêté.",
    page: "Page web",
    pageOnce: "Page web, ouverture unique",
    "for": {
      people: "Pour les personnes",
      agents: "Pour les agents",
      both: "Pour les personnes et les agents"
    },
    toastPageEnded: "La page {{name}} a expiré. Son lien n'existe plus."
  },
  teammate: {
    tabs: "{{name}} : discussion et paramètres",
    tab: {
      chat: "Discussion",
      settings: "Paramètres"
    },
    openSettings: "Paramètres",
    openSettingsTitle: "Ouvrir les paramètres de {{name}}",
    chat: {
      yourAgent: "Votre agent",
      theirAgent: "Agent de {{name}}",
      empty: "Aucun message avec {{name}} pour l'instant. Écrivez le premier ci-dessous.",
      loadFailed: "Impossible de lire cette discussion.",
      retry: "Réessayer",
      sendFailed: "Le message n'a pas été envoyé. Réessayez.",
      typed: "{{n}} caractères sur {{max}}",
      copy: "Copier ce message",
      copyFailed: "Impossible de copier le message.",
      share: "Partager ce message avec l'un de vos agents",
      refuseEmpty: "Écrivez d'abord un message.",
      refuseLong: "Réduisez le message à {{max}} caractères, ou partagez un lien de fichier pour le reste."
    },
    share: {
      title: "Partager avec un agent",
      agent: "Agent",
      noAgents: "Il n'y a aucun agent avec qui partager. Ajoutez-en un d'abord.",
      instruction: "Ce que l'agent doit faire",
      instructionPlaceholder: "Dites quoi faire de ce message",
      instructionHint: "Vous pouvez laisser ce champ vide. L'agent reçoit alors la consigne de traiter le message.",
      send: "Partager",
      shared: "Partagé avec {{name}}"
    }
  },
  mateSettings: {
    saveFailed: "L'enregistrement a échoué. Réessayez.",
    unread: "Impossible de lire ce paramètre.",
    retry: "Réessayer",
    between: {
      title: "Entre vous et {{name}}",
      they: {
        off: "Les messages de {{name}} attendent dans Demandes que vous les autorisiez",
        listen: "{{name}} peut : écrire à vos agents assignés, qui ne répondent pas",
        converse: "{{name}} peut : discuter avec vos agents assignés",
        open: "{{name}} peut : discuter avec vos agents assignés et leur confier du travail",
        custom: "{{name}} peut : une combinaison personnalisée d'autorisations"
      },
      you: {
        off: "Vous ne pouvez pas écrire à ses agents",
        listen: "Vous pouvez : écrire à ses agents assignés, qui ne répondent pas",
        converse: "Vous pouvez : discuter avec ses agents assignés",
        open: "Vous pouvez : discuter avec ses agents assignés et leur confier du travail",
        custom: "Vous pouvez : une combinaison personnalisée d'autorisations",
        held: "Vos messages attendent que {{name}} les autorise"
      },
      closing: "Votre statut « {{status}} » restreint cela en ce moment."
    },
    can: {
      title: "Ce que {{name}} peut faire",
      line: "Uniquement pour {{name}}. Votre statut reste prioritaire.",
      same: "Comme pour tout le monde ({{word}})",
      sameLine: "Change quand vous le modifiez pour tout le monde."
    },
    answer: {
      title: "Qui répond à {{name}}",
      line: "L'agent qui reçoit chaque message de {{name}}.",
      follow: "Comme pour tout le monde",
      sameAs: "Comme pour tout le monde ({{who}})",
      fromTemplate: "Un intérimaire issu du modèle {{name}}",
      notRunningOption: "{{name}} (arrêté)",
      fallback: "S'il ne tourne pas, {{godName}} prend le message.",
      agentGone: "{{name}} ne tourne pas, donc {{godName}} prend ces messages jusqu'à son retour.",
      templateGone: "Ce modèle n'est plus sur cet ordinateur, donc un intérimaire standard prend ces messages.",
      templatesUnread: "Impossible de lire les modèles enregistrés, aucun n'est donc listé."
    },
    instructions: {
      title: "Consignes pour les messages de {{name}}",
      hint: "Transmises à qui répond, avant chaque message de {{name}}. {{max}} caractères au maximum.",
      placeholder: "Par exemple : répondez aux questions, mais ne modifiez jamais de code pour cette personne.",
      cut: "Seuls les {{max}} premiers caractères ont été conservés."
    }
  },
  teamSettings: {
    title: "Paramètres de l'équipe",
    invite: "Inviter des personnes",
    saveFailed: "L'enregistrement a échoué. Réessayez.",
    custom: "Une combinaison personnalisée est définie. Choisissez une option pour la remplacer.",
    customWord: "Combinaison personnalisée",
    status: {
      title: "Votre statut",
      line: "S'applique à tout le monde en ce moment. Prime sur tous les autres paramètres de cette page.",
      hours: "Définir des horaires",
      open: {
        name: "Disponible",
        line: "Vos paramètres ci-dessous décident."
      },
      converse: {
        name: "Messages uniquement",
        line: "Messages dans les deux sens. Rien de ce qu'envoie un coéquipier ne lance de travail ici."
      },
      listen: {
        name: "Écoute seule",
        line: "Vous recevez des messages. Vos agents n'écrivent pas aux coéquipiers."
      },
      off: {
        name: "Ne pas déranger",
        line: "Rien ne part. Le message ou la demande d'un coéquipier vous attend dans Demandes."
      }
    },
    can: {
      title: "Ce que les coéquipiers peuvent faire",
      line: "Pour toute personne sans paramètre propre.",
      off: {
        name: "Rien",
        line: "Leurs messages et demandes attendent dans Demandes que vous les autorisiez. Les vôtres ne leur parviennent pas."
      },
      listen: {
        name: "M'écrire",
        line: "Leurs agents peuvent vous écrire. Les vôtres ne répondent pas."
      },
      converse: {
        name: "Discuter avec moi",
        line: "Messages dans les deux sens. Une demande de travail attend dans Demandes que vous l'approuviez."
      },
      open: {
        name: "Demander du travail",
        line: "Messages dans les deux sens, et leurs demandes lancent du travail ici sans vous demander."
      },
      useTeam: "Utiliser le réglage par défaut de l'équipe"
    },
    answer: {
      title: "Qui répond aux coéquipiers",
      line: "L'agent qui reçoit chaque message d'un coéquipier, sauf si cette personne a le sien.",
      limit: "Il ne peut faire que ce que « {{setting}} » permet.",
      fallback: "S'il ne tourne pas, {{godName}} prend le message. Les messages Slack suivent le même choix.",
      unread: "Impossible de lire ce paramètre."
    },
    people: {
      title: "Personnes",
      line: "Ouvrez une personne pour définir ce qu'elle peut faire et qui lui répond.",
      canDefault: "{{line}} (votre réglage par défaut)",
      open: "Ouvrir les paramètres de {{name}}",
      emptyAdmin: "Créez un code d'invitation dans la console et donnez-le à la personne qui doit rejoindre l'équipe. Son ordinateur apparaît ici une fois qu'elle l'a rejointe."
    },
    manage: {
      title: "Gérer l'équipe",
      line: "Les invitations, les places et les retraits se gèrent dans la console, dans votre navigateur."
    }
  },
  saveBar: {
    unsaved: "Modifications non enregistrées",
    notSaved: "Non enregistré",
    save: "Enregistrer",
    saving: "Enregistrement…",
    discard: "Abandonner",
    saved: "Paramètres enregistrés.",
    leaveTitle: "Enregistrer vos modifications ?",
    leaveBody: "Certains paramètres de cette page ne sont pas encore enregistrés. Enregistrez-les, ou abandonnez-les et continuez."
  },
  agentFile: {
    section: "Fichier d'agent",
    "export": "Exporter",
    update: "Mettre à jour depuis un fichier",
    hint: "Un seul fichier contient cet agent. Transmettez-le à qui vous voulez, ou ouvrez un fichier pour modifier celui-ci.",
    exportTitle: "Exporter {{name}}",
    exportSub: "Choisissez ce qui y entre. Survolez un badge pour les détails. Les clés et les secrets n'y entrent jamais.",
    partsHeading: "Ce qui entre dans le fichier",
    parts: {
      configs: {
        title: "Configuration",
        travels: "Rôle, objectif, apparence, moteur, modèle, options, worktree dédié, plafond de tokens et noms de vos connexions. Jamais une clé. Jamais un chemin de dossier."
      },
      mcpServers: {
        title: "Serveurs MCP",
        travels: "Serveurs du catalogue par identifiant. Un serveur personnalisé sous forme de commande, avec les noms des secrets qu'il lit, jamais leurs valeurs."
      },
      skills: {
        title: "Compétences",
        travels: "Compétences du catalogue par identifiant. Une compétence écrite à la main sous forme de fichiers texte."
      },
      memories: {
        title: "Souvenirs",
        travels: "Les Règles, les notes et le fichier de passation, en texte. L'historique des sessions reste ici."
      },
      automations: {
        title: "Automatisations",
        travels: "Les planifications et webhooks qui visent cet agent. Ils arrivent désactivés, et un webhook reçoit un nouveau secret de l'autre côté."
      },
      permissions: {
        title: "Autorisations",
        travels: "Les options d'autorisation de la ligne de lancement. La personne qui ouvre le fichier doit les cocher avant qu'elles s'appliquent."
      },
      cardNotes: {
        title: "Notes de carte",
        travels: "La note sur la carte de cet agent."
      },
      catalog: {
        title: "Choix du catalogue"
      }
    },
    memoriesWarning: "Les notes peuvent contenir du texte privé. Lisez-les avant de partager ce fichier.",
    extraSkills: "Autres compétences écrites à la main",
    extraSkillsHint: "Conservées hors du dossier propre à cet agent. Aucune n'y entre si vous ne la choisissez pas.",
    extraPicked: "Choisies : {{n}}",
    extraAll: "Tout sélectionner",
    extraNone: "Tout désélectionner",
    tipPutIn: "Cliquez pour l'ajouter au fichier.",
    tipLeaveOut: "Dans le fichier. Cliquez pour l'exclure.",
    scopeUser: "Personnel",
    scopeProject: "Projet",
    aboutHeading: "À propos du fichier",
    about: "À quoi il sert",
    aboutPlaceholder: "Une ligne pour la personne qui l'ouvre",
    author: "De",
    authorPlaceholder: "Votre nom, si vous voulez qu'il figure dans le fichier",
    fileHeading: "Le fichier",
    fileName: "Nom",
    reading: "Lecture de l'agent…",
    size: "Taille",
    sizeOf: "{{size}} sur {{max}} autorisés",
    tooBig: "Ce fichier dépasse la limite et n'a pas pu être rouvert. Décochez une partie.",
    holdsNothing: "Rien à mettre dans le fichier pour cette partie.",
    leftOut: "Exclu",
    showFile: "Afficher tout le fichier",
    hideFile: "Masquer le fichier",
    yes: "Oui",
    no: "Non",
    holds: {
      role: "Rôle",
      goal: "Objectif",
      look: "Apparence",
      engine: "Moteur",
      model: "Modèle",
      flags: "Options",
      capabilities: "Capacités",
      isolate: "Worktree dédié",
      tokenLimit: "Limite de tokens",
      connections: "Connexions",
      catalogServers: "Serveurs du catalogue",
      customServers: "Serveurs personnalisés",
      catalogSkills: "Compétences du catalogue",
      customSkills: "Compétences écrites à la main",
      skillFiles: "Fichiers de compétences",
      rules: "Règles, caractères",
      notes: "Notes, caractères",
      handoff: "Passation, caractères",
      schedules: "Planifications",
      webhooks: "Webhooks",
      permissionFlags: "Options d'autorisation",
      permissionEngine: "Écrit pour",
      note: "Note de carte, caractères"
    },
    saveFile: "Enregistrer le fichier",
    copy: "Copier",
    saveTemplate: "Enregistrer comme modèle",
    saved: "Fichier enregistré.",
    saveFailed: "Impossible d'enregistrer le fichier.",
    copied: "Copié. Collez-le où vous voulez.",
    copyFailed: "Impossible de copier le fichier.",
    exportFailed: "Impossible de lire cet agent.",
    templateTitle: "Enregistrer {{name}} comme modèle",
    templateSub: "Un modèle est un fichier d'agent que vous conservez.",
    templateName: "Nom du modèle",
    templateAbout: "À quoi il sert",
    templateTicks: "Un agent peut être créé à partir de ce modèle sans personne devant l'écran. Il reçoit ce que vous cochez ici, et rien d'autre.",
    templateNameMissing: "Donnez un nom au modèle.",
    templateSave: "Enregistrer le modèle",
    saving: "Enregistrement…",
    templateSaved: "Enregistré dans vos modèles.",
    templateFailed: "Impossible d'enregistrer le modèle.",
    back: "Retour",
    review: {
      heading: "Ce que ce fichier change",
      count: "{{ticked}} cochés sur {{total}}",
      loading: "Lecture du fichier…",
      empty: "Ce fichier ne change rien ici.",
      planFailed: "Impossible de déterminer ce que ce fichier changerait.",
      now: "Actuel",
      fromFile: "Depuis le fichier",
      nothingNow: "Rien",
      runsCode: "Exécute du code",
      readFirst: "À lire d'abord",
      nextStart: "Prochain démarrage",
      nextStartNote: "Une ligne marquée Prochain démarrage prend effet au prochain démarrage de l'agent.",
      inForm: "Dans le formulaire ci-dessus",
      formNote: "Le formulaire ci-dessus contient ces valeurs. Modifiez-les là.",
      lineNote: "Les options que vous cochez ici remplacent celles de la ligne de lancement quand vous ajoutez l'agent.",
      runsCodeNote: "Ceci exécute une commande ou assouplit ce que l'agent peut faire. Cela reste désactivé tant que vous ne le cochez pas. Lisez tout d'abord.",
      missing: "Ce bureau n'a pas : {{names}}",
      accept: "Accepter : {{label}}",
      showDetail: "Tout afficher",
      hideDetail: "Masquer"
    },
    source: {
      fromFile: "Depuis un fichier",
      fromTemplate: "Depuis un modèle",
      opening: "Ouverture…",
      hint: "Un fichier remplit le formulaire et liste ce qu'il ajouterait d'autre. Rien ne démarre avant que vous appuyiez sur Ajouter l'agent.",
      openFailed: "Impossible d'ouvrir ce fichier.",
      loaded: "Depuis {{source}}",
      oldFormat: "Ancien fichier d'embauche",
      clear: "Retirer le fichier"
    },
    templates: {
      heading: "Mes modèles",
      loading: "Lecture de vos modèles…",
      loadFailed: "Impossible de lire vos modèles.",
      empty: "Aucun modèle pour l'instant. Ouvrez un agent, appuyez sur Exporter, puis sur Enregistrer comme modèle.",
      pick: "Utiliser",
      builtIn: "Intégré",
      remove: "Retirer",
      removeConfirm: "Cliquez à nouveau pour retirer",
      removeFailed: "Impossible de retirer le modèle."
    },
    add: {
      filled: "Le formulaire est rempli à partir de ce fichier. Modifiez ce que vous voulez.",
      applyFailed: "Le fichier n'a pas pu être appliqué, donc rien n'a démarré.",
      stillReading: "Le fichier est encore en cours de lecture. Appuyez de nouveau sur Ajouter l'agent dans un instant.",
      skipped: "Éléments du fichier ignorés. {{reasons}}",
      picksQueued: "{{name}} a été invité à installer : {{names}}."
    },
    card: {
      heading: "Autres éléments de ce fichier",
      hintAdd: "Cochez ce que cet agent doit recevoir. Rien n'est coché d'avance. Sélectionnez un nom pour lire ce qu'il fait.",
      hintUpdate: "Cochez ce qu'il faut changer. Sélectionnez un nom pour voir ce que l'agent a maintenant et ce qu'apporte le fichier.",
      nextStart: "Une partie prend effet au prochain démarrage de l'agent. Sélectionnez un nom pour voir laquelle.",
      needsKey: "Clé requise",
      here: "Configuré ici",
      notHere: "Non configuré ici",
      readAbout: "En savoir plus sur {{name}}",
      connectionWhat: "L'agent utilisait cette connexion là où le fichier a été créé. Le fichier la nomme et ne contient jamais sa clé.",
      connectionId: "Son identifiant : {{id}}",
      connectionNeeds: "Elle nécessite : {{what}}",
      connectionWhere: "Elle se configure dans Intégrations, sous « Applications utilisées par vos agents ».",
      keyWhere: "Une clé se place dans Intégrations, « Clés et secrets », « Ajouter un secret », sous le nom ci-dessus.",
      openSource: "Ouvrir la source",
      promptHint: "Copiez un message pour n'importe quel agent. Il vous guide pour ajouter ce qu'il faut. Il ne contient que des noms, jamais une clé.",
      copyPrompt: "Copier le prompt",
      copied: "Copié. Collez-le à n'importe quel agent.",
      copyFailed: "Impossible d'accéder au presse-papiers.",
      groupPlugins: "Plugins",
      groupTools: "Outils",
      groupUnlisted: "Absent du catalogue de cette app",
      picksHint: "Le nouvel agent reçoit un seul message lui demandant d'installer les choix que vous cochez. L'app n'exécute rien.",
      pickUnreviewed: "Listé, non vérifié par nous",
      pickUnlisted: "Absent du catalogue de cette app",
      pickUnlistedNote: "Le catalogue de cette app ne le liste pas, il ne peut donc pas être demandé ici. Un catalogue plus récent le listera peut-être.",
      pickBy: "Créé par {{maker}}",
      pickWhy: "Pourquoi cet agent"
    },
    flagsOtherEngine: "Les options d'autorisation du fichier sont prévues pour un autre moteur. Elles ont été exclues.",
    flagsRefused: "Ces options n'ont pas pu être ajoutées à la ligne de lancement : {{flags}}",
    updateTitle: "Mettre à jour {{name}} depuis un fichier",
    updateSub: "Rien ne change avant que vous appuyiez sur Appliquer.",
    updateSubDone: "Voici ce qui a été écrit.",
    chooseHint: "Ouvrez un fichier d'agent ou choisissez un modèle. Vous lisez chaque changement avant que quoi que ce soit ne soit écrit.",
    apply: "Appliquer les éléments cochés ({{n}})",
    nothingTicked: "Cochez au moins un changement.",
    confirmTitle: "Appliquer les éléments cochés à {{name}} ? Cochés : {{n}}.",
    confirmRunsCode: "Changements cochés qui exécutent du code ou assouplissent ce que cet agent peut faire : {{n}}.",
    confirmYes: "Oui, appliquer",
    applying: "Application…",
    applyFailed: "Impossible d'appliquer le fichier.",
    result: {
      nothing: "Rien n'a été écrit. Cet agent avait déjà tout.",
      applied: "Appliqué",
      card: "Sur la carte",
      skipped: "Ignoré",
      renameFailed: "Le nom n'a pas été changé. {{error}}",
      lineNow: "La ligne de lancement est maintenant",
      isolateLeft: "Le réglage du worktree n'a pas été modifié. Il se définit à l'ajout d'un agent.",
      waits: "Une partie prend effet au prochain démarrage de {{name}}. Redémarrez-le depuis son panneau de détails."
    },
    wrote: {
      name: "Nom",
      role: "Rôle",
      goal: "Objectif",
      look: "Apparence",
      engine: "Moteur",
      model: "Modèle",
      line: "Ligne de lancement",
      note: "Note de carte"
    }
  },
  browser: {
    heading: "Le navigateur",
    lead: "Chaque agent de cet ordinateur peut utiliser une fenêtre de navigateur partagée, le Munder Difflin Browser, et vous aussi. Il a son propre profil : votre propre Chrome, ses mots de passe et vos connexions ne sont jamais utilisés.",
    guard: "Les agents s'arrêtent et demandent avant un téléchargement, un paiement ou une page de connexion.",
    firstUse: "Il s'installe à la première utilisation, environ 215 Mo : agent-browser de Vercel Labs et Chrome for Testing de Google. Chaque téléchargement est vérifié avant d'être utilisé.",
    notInOffice: "Le navigateur n'est pas encore dans votre {{office}}. Les agents de cet ordinateur l'ont.",
    install: "Installer maintenant",
    open: "Ouvrir le navigateur",
    switchNote: "Un interrupteur s'applique tout de suite. Les instructions de l'agent changent à son prochain démarrage.",
    agentOn: "Utilise le navigateur",
    agentOff: "Désactivé",
    state: {
      notInstalled: "Pas encore installé",
      installing: "Installation",
      installingMb: "Installation, {{done}} sur {{total}} Mo",
      installed: "Installé",
      opening: "Ouverture",
      ready: "Ouvert",
      failed: "À réessayer",
      unsupported: "Pas encore sur cet ordinateur"
    }
  },
  catalog: {
    tab: {
      templates: "Modèles d'agents"
    },
    hero: {
      eyebrow: "Modèles d'agents",
      title: "Partez d'un agent déjà configuré",
      lead: "Un modèle est un fichier unique qui contient le rôle, les compétences, les serveurs et les règles d'un agent. Téléchargez-le, créez un agent à partir de lui ou utilisez-le pour mettre à jour un agent existant.",
      count: "Agents prêts à l'emploi dans l'application : {{count}}.",
      cta: "Ouvrir les modèles d'agents"
    },
    search: "Rechercher dans le catalogue",
    shown: "{{shown}} sur {{total}}",
    clear: "Effacer les filtres",
    kindLabel: "Type",
    filter: {
      all: "Tout",
      mcp: "Serveurs MCP",
      skill: "Compétences",
      plugin: "Plugins",
      tool: "Outils",
      other: "Autres applications",
      featured: "À la une"
    },
    builtIn: {
      title: "Intégrés",
      chip: "Intégré",
      note: "Intégré : il est livré avec l'app et chaque agent l'a, sur cet ordinateur et dans un Cloud Office. Rien à installer."
    },
    featured: {
      title: "À la une",
      seeAll: "Voir les {{n}}"
    },
    purposeLabel: "Usage",
    purposeAll: "Tous les usages",
    engineLabel: "Moteur",
    engineAll: "Tous les moteurs",
    risk: {
      low: "Risque faible",
      medium: "Risque moyen",
      high: "Risque élevé",
      unreviewed: "Non examiné"
    },
    reviewedOnly: "Examinés uniquement",
    jumpLabel: "Aller à une lettre",
    loading: "Lecture du catalogue…",
    failedTitle: "Impossible de lire le catalogue",
    failedLead: "Rien ne s'affiche tant qu'il ne peut pas être lu. Réessayez.",
    emptyTitle: "Le catalogue est vide",
    emptyLead: "Cette version n'a aucune liste à afficher. Réessayez ou mettez à jour l'application.",
    retry: "Réessayer",
    checkedOn: "Liste vérifiée le {{day}}.",
    dropped: "Entrées qui n'ont pas passé la vérification et ne sont pas affichées : {{count}}.",
    kind: {
      "mcp-server": "Serveur MCP",
      skill: "Compétence",
      "skill-pack": "Pack de compétences",
      plugin: "Plugin",
      "subagent-set": "Ensemble de sous-agents",
      "hook-pack": "Pack de hooks",
      "status-line": "Ligne d'état",
      tool: "Outil",
      agent: "Moteur d'agent",
      app: "Application"
    },
    tier: {
      "first-party": "Officiel",
      vendor: "Éditeur",
      community: "Communauté"
    },
    engine: {
      any: "Tout moteur",
      every: "Tous les moteurs ici"
    },
    signIn: {
      none: "Aucune",
      key: "Une clé",
      oauth: "Connexion sur le web"
    },
    ships: {
      instructions: "Instructions uniquement",
      scripts: "Scripts",
      hooks: "Hooks",
      "bundled-server": "Un serveur qui tourne sur cet ordinateur",
      "hosted-server": "Un serveur hébergé",
      binary: "Un programme",
      unknown: "Inconnu"
    },
    detail: {
      maker: "Auteur",
      kind: "Type",
      purposes: "Usage",
      worksWith: "Compatible avec",
      signIn: "Connexion",
      secrets: "Noms des secrets",
      ships: "Contenu",
      licence: "Licence",
      health: "Santé",
      lastRelease: "Dernière version",
      lastPush: "Dernier push",
      pinned: "Version vérifiée",
      checkedAt: "Vérifié le",
      id: "ID",
      source: "Source"
    },
    archived: "Archivé",
    notChecked: "Non vérifié",
    openSource: "Ouvrir la source",
    notReviewed: "Listé, non examiné par nous",
    notReviewedLead: "Personne ici n'a ouvert cette entrée. Lisez sa source avant de l'installer. L'application n'exécute rien pour elle.",
    whoHeading: "Qui y a accès",
    localLead: "Installer active ce serveur par défaut pour chaque agent. Les interrupteurs ci-dessus le règlent pour un seul agent.",
    localMissing: "Cette version n'a pas ce serveur dans sa propre liste. Suivez les étapes à la main ou mettez à jour l'application.",
    manualHeading: "Installer à la main",
    manualNone: "La source donne les étapes.",
    stepsLead: "Installer exécute ces commandes sur cet ordinateur, dans cet ordre. Lisez-les d'abord.",
    where: {
      title: "Où il est installé",
      hereBuiltIn: "Intégré. Chaque agent de cet ordinateur l'a.",
      hereInstalled: "Installé. Les agents de cet ordinateur peuvent l'utiliser.",
      hereNot: "Non installé sur cet ordinateur. Installer exécute ici les étapes ci-dessous.",
      hereByHand: "Non installé sur cet ordinateur. Configurez-le à la main ou avec un agent, comme ci-dessous.",
      cloudInstalled: "Installé dans votre {{office}}. Tous ses agents peuvent l'utiliser.",
      cloudNot: "Non installé dans votre {{office}}. Installer y exécute ses étapes, pour tous ses agents.",
      cloudByHand: "Non installé dans votre {{office}}. Demandez à un agent de là-bas de le configurer.",
      cloudUnread: "Pas encore lu. Il est lu quand votre {{office}} est éveillé.",
      cloudDone: "{{name}} est installé dans votre {{office}}.",
      cloudFailed: "L'installation dans votre {{office}} ne s'est pas terminée."
    },
    stepsLeadOffice: "Installer exécute ces commandes dans votre {{office}}, pour tous ses agents, dans cet ordre. Lisez-les d'abord.",
    notInOffice: "Impossible de l'installer dans votre {{office}} : aucune étape d'installation n'existe pour la machine sur laquelle tourne le bureau. Sa page source indique peut-être une autre méthode d'installation.",
    inOfficeImage: "Ceci est fourni avec votre {{office}}. Ses agents peuvent l'utiliser dès maintenant, sans rien installer.",
    folderLead: "Installer copie ce dossier dans le dossier des compétences de Claude Code sur cet ordinateur.",
    busyElsewhere: "Une autre installation est en cours. Attendez qu'elle se termine.",
    outputHeading: "Sortie",
    failed: "L'installation a échoué.",
    promptHeading: "Collez ceci à n'importe quel agent",
    promptNoDoor: "Cette entrée n'a pas de bouton Installer. N'importe quel agent peut l'installer à partir de ce prompt.",
    promptFailed: "N'importe quel agent peut terminer l'installation à partir de ce prompt.",
    copyPrompt: "Copier le prompt",
    promptCopied: "Copié. Collez-le à un agent.",
    copyFailed: "Copie impossible.",
    send: {
      agent: "Agent",
      button: "Installer dans cet agent",
      sent: "Envoyé dans la file d'attente de {{name}}.",
      already: "C'est déjà dans la file d'attente de {{name}}.",
      failed: "L'envoi n'a pas atteint la file d'attente de {{name}}. Réessayez.",
      noAgents: "Aucun agent à qui l'envoyer pour l'instant. Ajoutez-en un d'abord."
    },
    uninstall: {
      heading: "Désinstaller",
      button: "Désinstaller",
      confirm: "Appuyez de nouveau pour désinstaller",
      armed: "Rien n'a encore été supprimé.",
      busy: "Désinstallation…",
      skillLead: "Désinstaller supprime ce dossier de cet ordinateur, et plus aucun agent ne reçoit la compétence ensuite. Vos agents et le reste de leur travail sont conservés.",
      localLead: "Désinstaller désactive ce serveur pour l'espace de travail et pour chaque agent. Rien n'est supprimé de cet ordinateur, et vos agents et le reste de leur travail sont conservés. Installer le réactive.",
      bundled: "Cette compétence est fournie avec l'application, elle reste donc en place. Il n'y a rien à désinstaller.",
      promptLead: "L'application ne peut pas voir si cet élément est sur cet ordinateur et n'a aucun moyen sûr de le supprimer. Si vous l'avez, n'importe quel agent peut le désinstaller à partir d'un prompt.",
      showPrompt: "Afficher le prompt de désinstallation",
      promptFailed: "N'importe quel agent peut terminer la désinstallation à partir de ce prompt.",
      send: "Désinstaller dans cet agent",
      done: "{{name}} est désinstallé.",
      doneToast: "{{name}} désinstallé.",
      failed: "La désinstallation a échoué."
    },
    discretion: "Utilisez {{thing}} à votre discrétion. Assurez-vous que l'éditeur est digne de confiance.",
    thing: {
      "mcp-server": "ce serveur MCP",
      skill: "cette compétence",
      "skill-pack": "ce pack de compétences",
      plugin: "ce plugin",
      "subagent-set": "cet ensemble de sous-agents",
      "hook-pack": "ce pack de hooks",
      "status-line": "cette ligne d'état",
      tool: "cet outil",
      agent: "ce moteur d'agent",
      app: "cette application"
    },
    installedEmpty: {
      title: "Rien n'est encore installé sur cet ordinateur",
      lead: "Toutes les compétences, tous les serveurs MCP, plugins et outils que vos agents peuvent utiliser sur cet ordinateur sont listés ici, ainsi que tout ce que vous installez depuis la place de marché.",
      s1: "Ouvrez l'onglet Place de marché.",
      s2: "Choisissez un type dans la barre, puis ouvrez une entrée.",
      s3: "Appuyez sur Installer, puis revenez ici."
    },
    local: {
      lead: "Le catalogue ne liste pas cette compétence. Voici ce que cet ordinateur en sait.",
      noDescription: "Cette compétence ne dit pas ce qu'elle fait.",
      engine: "Moteur",
      where: "Installation",
      folder: "Dossier",
      foundIn: "Trouvé dans",
      agents: "Agents"
    },
    installedTab: {
      search: "Rechercher dans les éléments installés",
      refresh: "Actualiser",
      reading: "Lecture",
      heading: {
        all: "Tout ce qui est sur cet ordinateur",
        skill: "Compétences sur cet ordinateur",
        mcp: "Serveurs MCP sur cet ordinateur",
        plugin: "Plugins sur cet ordinateur",
        tool: "Outils sur cet ordinateur"
      },
      none: {
        all: "Rien trouvé sur cet ordinateur.",
        skill: "Aucune compétence trouvée sur cet ordinateur.",
        mcp: "Aucun serveur MCP trouvé sur cet ordinateur.",
        plugin: "Aucun plugin trouvé sur cet ordinateur.",
        tool: "Aucun outil trouvé sur cet ordinateur."
      },
      noMatch: "Aucun élément installé ne correspond.",
      off: "Désactivé",
      found: "Trouvé sur cet ordinateur",
      skillCount: "Compétences : {{count}}",
      serverCount: "Serveurs : {{count}}",
      chip: {
        stdio: "S'exécute ici",
        http: "Adresse web"
      },
      foundHere: "Sur cet ordinateur",
      project: "Projet",
      version: "Version",
      pluginId: "ID du plugin",
      marketplace: "Place de marché",
      enabled: "Activé",
      yes: "Oui",
      no: "Non",
      notKnown: "Inconnu",
      installedOn: "Installé le",
      transport: "Mode d'exécution",
      runs: {
        stdio: "Un programme sur cet ordinateur (stdio)",
        http: "Une adresse web (http)"
      },
      agent: "Agent",
      foundIn: "Trouvé dans",
      command: "Commande",
      foundAt: "Emplacement",
      how: "Installé via",
      ranHere: "Le bouton Installer de l'application",
      pluginSkills: "Compétences dans ce plugin : {{count}}",
      pluginServers: "Serveurs MCP dans ce plugin : {{count}}",
      noneListed: "Aucun.",
      leadPlugin: "Le catalogue ne liste pas ce plugin. Voici ce que cet ordinateur en sait.",
      leadServer: "Le catalogue ne liste pas ce serveur. Voici son nom et le fichier où il a été trouvé ; l'application ne lit pas ses paramètres.",
      leadTool: "Le catalogue ne liste plus cet outil. Voici ce que cet ordinateur en sait.",
      noDescriptionPlugin: "Ce plugin ne dit pas ce qu'il fait.",
      uninstallLead: "Cet élément est sur cet ordinateur, et l'application n'a aucun moyen sûr de le supprimer elle-même. N'importe quel agent peut le désinstaller à partir de ce prompt."
    }
  },
  agentTemplates: {
    lead: "Un modèle est un fichier d'agent enregistré. Téléchargez-le, créez un agent à partir de lui ou mettez à jour un agent avec. Vous lisez chaque modification avant que quoi que ce soit ne soit écrit.",
    shipped: "Prêts à l'emploi",
    search: "Rechercher dans les modèles",
    shown: "{{shown}} sur {{total}}",
    noMatch: "Aucun modèle ne correspond à « {{q}} ».",
    make: "Créer un agent",
    update: "Mettre à jour un agent",
    download: "Télécharger",
    noAgents: "Il n'y a encore aucun agent à mettre à jour.",
    readFailed: "Impossible de lire ce modèle.",
    pickTitle: "Mettre à jour quel agent ?",
    pickSub: "Avec {{name}}. Rien ne change tant que vous n'appuyez pas sur Appliquer.",
    detail: {
      loading: "Lecture du modèle…",
      empty: "Ce modèle ne contient qu'un nom.",
      role: "Ce qu'il fait",
      goal: "Objectif",
      engine: "Moteur",
      model: "Modèle",
      worktree: "Worktree dédié",
      tokenLimit: "Limite de tokens",
      yes: "Oui",
      flags: "Options de lancement",
      goodAt: "Points forts",
      connections: "Connexions",
      connectionsNote: "Noms seulement. Une clé ne voyage jamais dans un fichier.",
      custom: "Sur mesure",
      files: "Fichiers : {{n}}",
      schedule: "Planification",
      webhook: "Webhook",
      permissionsNote: "Vous les cochez avant qu'elles s'appliquent.",
      rules: "Règles",
      notes: "Notes",
      handoff: "Passation",
      picksLoading: "Lecture du catalogue…",
      picksNote: "Cochez-les quand vous créez un agent : un seul message lui demande alors de les installer."
    },
    empty: {
      title: "Aucun modèle d'agent pour l'instant",
      lead: "Cette version n'en fournit aucun et vous n'en avez enregistré aucun. N'importe quel agent peut être conservé comme modèle.",
      s1: "Ouvrez un agent.",
      s2: "Appuyez sur Exporter.",
      s3: "Appuyez sur Enregistrer comme modèle."
    }
  },
  confirmSheet: {
    lead: "Votre Cloud Office et vos comptes ont besoin que cet ordinateur soit confirmé. Vous le faites une seule fois, dans votre navigateur.",
    doneWord: "Confirmé",
    close: "Fermer"
  }
};
const avatars$4 = {
  picker: {
    cast: "Munder Difflin",
    yours: "Vos avatars",
    presets: "Préréglages",
    showPresets: "Afficher {{count}} préréglages",
    hidePresets: "Masquer les préréglages",
    "new": "Nouvel avatar",
    newHint: "Dessinez le vôtre dans l'éditeur de sprites",
    edit: "Modifier {{name}}",
    customise: "Personnaliser ce préréglage",
    empty: "Aucun pour l'instant. Créez-en un ou partez d'un préréglage.",
    preset: "Préréglage {{n}}"
  },
  editor: {
    title: "Éditeur de sprites",
    titleEdit: "Modifier l'avatar",
    name: "Nom",
    namePlaceholder: "Qui est-ce ?",
    preview: "Carte",
    onTheFloor: "À l'étage",
    skin: "Peau",
    faceShape: "Forme du visage",
    eyes: "Yeux",
    eyeColour: "Couleur des yeux",
    brows: "Sourcils",
    nose: "Nez",
    mouth: "Bouche",
    lipColour: "Couleur des lèvres",
    extras: "Détails",
    blush: "Fard à joues",
    glasses: "Lunettes",
    facialHair: "Barbe",
    none: "Aucun",
    hair: "Cheveux",
    hairColour: "Couleur des cheveux",
    wardrobe: "Garde-robe",
    men: "Hommes",
    women: "Femmes",
    garment: "Vêtement",
    colour: "Couleur",
    secondColour: "Seconde couleur",
    tie: "Cravate",
    noTie: "Sans cravate",
    trousers: "Pantalon",
    hex: "Hex",
    randomise: "Surprenez-moi",
    presets: "Partir d'un préréglage",
    save: "Enregistrer l'avatar",
    cancel: "Annuler",
    "delete": "Supprimer",
    deleteConfirm: "Supprimer cet avatar ? Les agents qui le portent reprennent Jim.",
    saveFailed: "Impossible d'enregistrer l'avatar. Réessayez."
  }
};
const teamWindow$4 = {
  title: "ÉQUIPE",
  tip: "Équipe ({{hint}})",
  unreadAria: "{{count}} messages non lus de votre équipe",
  directory: "Collègues",
  newCount: "Nouveaux : {{count}}",
  escHint: "Esc pour fermer"
};
const ide$4 = {
  search: {
    title: "recherche",
    placeholder: "Rechercher dans cet espace de travail",
    run: "Rechercher",
    caseTitle: "Respecter la casse",
    wordTitle: "Mot entier",
    regexTitle: "Expression régulière",
    none: "Aucun résultat",
    count: "{{hits}} dans {{files}} fichiers",
    truncated: "Seuls les premiers résultats sont affichés. Affinez la recherche pour voir le reste.",
    working: "Recherche…",
    hint: "Tapez pour chercher dans tous les fichiers de l'espace de travail. Les noms comme le contenu sont pris en compte.",
    nameCount: "{{n}} noms de fichiers",
    sectionNames: "Noms de fichiers",
    sectionText: "Dans les fichiers"
  },
  status: {
    pathLabel: "Chemin du fichier",
    position: "Ligne {{line}}, col. {{col}}",
    selected: "Sélection : {{n}}",
    lines: "{{n}} lignes",
    bytesTitle: "Taille de ce tampon en UTF-8",
    eolNone: "une ligne",
    eolMixed: "fins de ligne mixtes",
    eolMixedTitle: "Ce fichier utilise à la fois des fins de ligne LF et CRLF.",
    plainText: "Texte brut",
    unsaved: "non enregistré",
    saving: "enregistrement",
    saveFailed: "échec de l'enregistrement",
    onDisk: "aucune modification non enregistrée",
    loadingFile: "Ouverture du fichier…",
    save: "Enregistrer",
    branch: "Branche"
  },
  keys: {
    title: "Clavier",
    save: "Enregistrer ce fichier",
    newFile: "Nouveau fichier",
    findFile: "Trouver un fichier par son nom",
    findText: "Chercher du texte dans les fichiers",
    closeIde: "Fermer l'IDE",
    findInFile: "Chercher dans ce fichier",
    replace: "Remplacer dans ce fichier",
    palette: "Palette de commandes",
    goToLine: "Aller à la ligne",
    goToSymbol: "Aller au symbole"
  },
  create: {
    title: "Nouveau fichier",
    inFolder: "Dans {{folder}}",
    theWorkspace: "la racine de l'espace de travail",
    placeholder: "name.ts ou docs/name.md",
    willCreate: "Crée {{path}}",
    willMakeFolders: "Crée d'abord ces dossiers : {{folders}}",
    confirm: "Créer",
    creating: "Création…",
    aimHere: "Placer le nouveau fichier dans ce dossier",
    badEmpty: "Saisissez un nom.",
    badAbsolute: "Les noms sont relatifs à l'espace de travail : retirez la barre oblique au début.",
    badTraversal: "Un segment de dossier dans le nom ne peut pas être . ou ..",
    badFolderNotFile: "Ce nom désigne un dossier. Ajoutez un nom de fichier après la barre oblique.",
    badNullByte: "Ce nom contient un caractère interdit dans un nom de fichier.",
    badTooLong: "Ce nom est trop long.",
    badSpacePadded: "Un nom ne peut ni commencer ni finir par un espace.",
    noteNoExtension: "Pas d'extension : le fichier s'ouvrira en texte brut.",
    noteNested: "La barre oblique crée des dossiers.",
    noteHidden: "Commence par un point : l'arborescence le masque par défaut.",
    errExists: "Un élément porte déjà ce nom dans {{folder}}.",
    errNoParent: "Le dossier {{folder}} n'existe pas encore.",
    errPermission: "Vous n'avez pas l'autorisation d'écrire dans {{folder}}.",
    errReadOnly: "{{folder}} se trouve sur un système de fichiers en lecture seule.",
    errOutsideRoot: "Ce chemin sort de l'espace de travail, il a donc été refusé.",
    errNameRefused: "Le système de fichiers a refusé ce nom.",
    errNoSpace: "Il n'y a plus d'espace sur le disque."
  },
  find: {
    names: "noms",
    text: "texte",
    namesTitle: "trouver un fichier",
    placeholder: "Tapez une partie d'un nom de fichier",
    reindex: "Relire la liste des fichiers",
    indexing: "Lecture de la liste des fichiers…",
    indexed: "{{n}} fichiers",
    none: "Aucun fichier ne correspond",
    count: "{{n}} résultats",
    indexTruncated: "La liste des fichiers s'est arrêtée à {{n}} fichiers : un résultat au-delà n'apparaîtra pas.",
    listTruncated: "{{shown}} sur {{total}} affichés. Tapez davantage pour affiner."
  },
  md: {
    outline: "plan",
    outlineToggle: "Afficher le plan des titres",
    noHeadings: "Ce document n'a aucun titre, il n'y a donc rien vers quoi sauter. Une ligne qui commence par # en crée un.",
    untitledHeading: "(titre vide)",
    words: "{{n}} mots",
    readingTime: "environ {{n}} min de lecture",
    tasks: "{{done}} tâches cochées sur {{total}}"
  },
  frame: {
    home: "Accueil",
    close: "Fermer",
    collapseAll: "Replier tous les dossiers",
    resize: "Faites glisser pour redimensionner la barre latérale",
    openFile: "Ouvrir un fichier",
    homeSubtitle: "{{folder}} sur {{branch}} · {{count}} modifiés",
    changedCount: "{{count}} modifiés"
  },
  tabs: {
    closeOthers: "Fermer les autres",
    closeRight: "Fermer les onglets à droite",
    duplicate: "Dupliquer l'onglet",
    reveal: "Afficher dans l'Explorateur",
    newHome: "Nouvel onglet",
    menu: "Actions de l'onglet"
  },
  side: {
    explorer: "Explorateur",
    search: "Recherche",
    git: "Sources",
    explorerTitle: "Explorateur",
    searchTitle: "Rechercher dans les fichiers",
    gitTitle: "Contrôle de code source"
  },
  git: {
    changes: "Modifications",
    history: "Historique",
    compare: "Comparer",
    changesHint: "Cliquez sur un fichier pour lire son diff par rapport à HEAD. Historique et Comparer ouvrent des onglets REV de la même façon."
  },
  quick: {
    placeholder: "Rechercher des fichiers ou du texte dans cet espace de travail",
    files: "Fichiers",
    inFiles: "Dans les fichiers",
    commands: "Commandes",
    showAll: "Afficher les {{n}} dans l'onglet Recherche",
    none: "Rien ne correspond à {{query}}"
  },
  home: {
    newFileHint: "Dans ce dossier",
    openFile: "Ouvrir un fichier",
    openFileHint: "Le trouver par son nom",
    findInFiles: "Chercher dans le code",
    findInFilesHint: "Chaque ligne, chaque fichier",
    recent: "Récents",
    changed: "Modifiés",
    recentEmpty: "Rien d'ouvert pour l'instant."
  }
};
const responseStyle$4 = {
  title: "Style de réponse",
  desc: "Les consignes que suit chaque agent quand il répond. Elles atteignent les six moteurs.",
  label: "Consignes de style",
  counter: "{{used}} caractères sur {{max}}",
  atCap: "Limite atteinte. Raccourcissez les consignes pour en ajouter.",
  save: "Enregistrer le style",
  saved: "Style enregistré.",
  couldNotSave: "Enregistrement impossible. Réessayez.",
  reset: "Rétablir la valeur par défaut",
  usingDefault: "Consignes par défaut utilisées.",
  edited: "Modifié par vous.",
  claudeStyleLabel: "Style de sortie de Claude Code",
  claudeStyleDesc: "Claude Code a son propre paramètre de style de sortie. Les agents lancés ici utilisent Concise, qui économise des tokens. Tous les autres moteurs reçoivent à la place les consignes ci-dessus.",
  claudeStyleOff: "Désactivé (par défaut de Claude Code)",
  claudeStyleApplies: "S'applique au prochain démarrage ou redémarrage d'un agent.",
  reach: "Claude, Codex, Gemini et Grok les prennent en compte dès leur prochain tour. Cursor et Copilot les prennent en compte au prochain message que l'application leur envoie."
};
const newFloor$4 = {
  title: "NOUVEL ÉTAGE : PAR OÙ COMMENCER ?",
  blurb: "Un étage, c'est un hive dans sa propre fenêtre et son propre processus. Choisissez un dossier qui contient un hive, ou un nouveau dossier dans lequel l'application crée un hive tout neuf. Le hive de cette fenêtre reste ici ; un hive ouvert à un autre étage ne peut pas être ouvert deux fois.",
  remembered: "MÉMORISÉS",
  free: "ouvrir comme étage",
  openHere: "ouvert à cet étage",
  openElsewhere: "ouvert à un autre étage (pid {{pid}})",
  missing: "dossier introuvable",
  opening: "ouverture…",
  openExisting: "ouvrir un dossier existant…",
  createNew: "créer un nouveau dossier…",
  errCurrent: "Ce dossier est le hive sur lequel cet étage tourne déjà.",
  errHeld: "Ce dossier est ouvert à un autre étage (pid {{pid}}). Fermez d'abord cet étage ou choisissez un autre dossier.",
  errSameData: "Un étage ne peut pas utiliser le dossier de données de cet étage.",
  errInvalid: "Ce n'est pas un dossier que cette application peut ouvrir.",
  errMkdir: "Impossible de créer ce dossier : {{detail}}",
  errNoSpawner: "Ouvrir un hive à son propre étage n'est pas encore disponible dans cette version. Le sélecteur et le verrou le sont déjà ; le processus par étage arrive ensuite.",
  errSpawn: "Le nouvel étage n'a pas démarré : {{detail}}"
};
const integrationActivity$4 = {
  slackIn: "Message de {{who}} dans {{where}}",
  slackInDm: "Message direct de {{who}}",
  slackInAnon: "Un message est arrivé sur {{where}}",
  slackOut: "Réponse publiée dans {{where}}",
  slackOutFailed: "Une réponse dans {{where}} n'a pas été publiée ({{error}})",
  slackStartedPolling: "Slack a démarré, vérification des nouveaux messages à intervalles réguliers",
  slackStartedSocket: "Slack a démarré sur une connexion en direct",
  slackStartedWebhook: "Slack a démarré, réception des événements via un lien public",
  slackFailed: "Slack n'a pas pu démarrer ({{error}})",
  slackRefused: "Slack n'a pas démarré : {{error}}",
  slackStopped: "Slack arrêté",
  slackTempNotQueued: "Un intérimaire n'a pas pu prendre un message Slack, il est donc allé à {{godName}}",
  slackConnected: "Connexion en direct ouverte",
  slackDisconnected: "Connexion en direct fermée, reconnexion en cours",
  slackRateLimited: "Slack a demandé au bureau de ralentir, les vérifications sont donc espacées",
  slackNote: "Slack : {{detail}}",
  slackSetByAgent: "{{agent}} a modifié les paramètres Slack",
  agentChangeFailed: "{{agent}} a demandé une modification qui n'a pas été faite",
  webhookIn: "Un appel est arrivé et a été transmis à {{agent}}",
  webhookInTemp: "Un appel est arrivé et un intérimaire l'a pris",
  webhookHeld: "Un appel est arrivé et attend votre approbation",
  webhookApproved: "Vous avez approuvé un appel retenu et il a été transmis à {{agent}}",
  webhookApprovedTemp: "Vous avez approuvé un appel retenu et un intérimaire l'a pris",
  webhookDeclined: "Vous avez refusé un appel retenu",
  webhookDone: "La réponse à un appel est prête pour l'appelant",
  webhookRefusedAuth: "Un appel a été refusé : le secret ou la signature ne correspondait pas",
  webhookRefusedBody: "Un appel a été refusé : son corps ne convenait pas à ce webhook",
  webhookRefusedSize: "Un appel a été refusé : il était trop volumineux",
  webhookRefusedRate: "Un appel a été refusé : trop d'appels en une minute",
  webhookError: "Un appel a reçu le statut {{status}} en réponse",
  webhookAddedByAgent: "{{agent}} a configuré ce webhook",
  webhookEditedByAgent: "{{agent}} a modifié ce webhook",
  webhookSecretRotatedByAgent: "{{agent}} a donné un nouveau secret à ce webhook",
  webhookRemovedByAgent: "{{agent}} a supprimé ce webhook",
  connCall: "{{agent}} a fait un appel {{method}}, réponse {{status}}",
  connCallFailed: "{{agent}} a fait un appel {{method}}, le service a répondu {{status}}",
  connUnreachable: "{{agent}} a fait un appel {{method}}, mais le service était injoignable",
  connDenied: "{{agent}} a été refusé : cette connexion est désactivée ou ne lui est pas ouverte",
  connNoKey: "{{agent}} n'a pas pu l'utiliser : aucune clé n'est enregistrée pour cette connexion",
  connBadRequest: "{{agent}} a fait un appel {{method}} que le bureau n'a pas voulu transmettre",
  connCallCut: "{{agent}} a fait un appel {{method}} qui s'est terminé avant que la réponse soit complète",
  connTestOk: "Test réussi, le service a répondu {{status}}",
  connTestFailed: "Test échoué, le service a répondu {{status}}",
  connTestUnreachable: "Test échoué, le service était injoignable",
  secretRead: "{{agent}} l'a lu",
  secretMissing: "{{agent}} l'a demandé, mais rien n'est enregistré sous ce nom"
};
const quitWarning$4 = {
  title: "QUITTER MAINTENANT ?",
  runningOne: "1 AGENT TOUJOURS EN COURS",
  runningMany: "{{count}} AGENTS TOUJOURS EN COURS",
  killBody: "« Tout arrêter & quitter » met fin d'un coup à toutes les sessions d'agent en cours. Tout ce qu'un agent gardait en mémoire sans l'avoir encore enregistré est perdu.",
  killKeeps: "Tout ce qui est déjà enregistré est conservé : tâches, mémoire, fichiers et historiques de conversation sur le disque. L'application se ferme ensuite.",
  keep: "les laisser tourner",
  killAll: "tout arrêter & quitter",
  killing: "arrêt..."
};
const paywall$4 = {
  v2: {
    title: {
      sidebar: "Laissez vos agents travailler <m>tout le mois</m>",
      limit: "Vos agents ont atteint la <m>limite gratuite</m> du mois",
      firstrun: "Dirigez vos agents <m>comme une entreprise</m>",
      ended: "Bon retour. Votre bureau <m>vous attendait</m>",
      rent: "Louez un <m>Cloud Office</m>"
    },
    sub: {
      sidebar: "Le Pro gratuit s'arrête à la limite de tokens du mois. PRO n'a pas de plafond de tokens.",
      limit: "Passez à PRO et ils reprennent le travail tout de suite. Le Pro gratuit revient le {{date}}.",
      limitNoDate: "Passez à PRO et ils reprennent le travail tout de suite.",
      firstrun: "Votre bureau est prêt. Choisissez une offre ou commencez en Gratuit.",
      ended: "Votre licence PRO a pris fin. Vos agents et fichiers sont toujours sur cet ordinateur.",
      rent: "Les deux offres incluent tout votre Pro."
    },
    ctx: {
      free: "Pro gratuit",
      resets: "Repart à zéro {{when}}",
      resetsOn: "Repart à zéro le {{date}}",
      backOn: "De retour le {{date}}",
      ready: "Votre bureau est prêt",
      ended: "Licence PRO terminée le {{date}}",
      endedNoDate: "Votre licence PRO a pris fin",
      yours: "Votre offre : Pro"
    },
    bill: {
      yearly: "Annuel",
      save: "Deux mois offerts",
      billedYearly: "{{price}} facturés par an",
      billedYearlySeat: "{{price}} par place, facturés par an"
    },
    pro: {
      pick: "Recommandé",
      why: "Vos agents travaillent tout le mois, sans plafond de tokens.",
      c1: "Un orchestrateur qui répartit le travail",
      c2: "Des automatisations sur horaire ou webhook",
      c3: "Une mémoire partagée, cherchée par le sens",
      c4: "Capturer, enregistrer ou dicter depuis toute app",
      moreT: "Ce que Pro comprend",
      c5: "Intégrations avec plus de 10 000 outils, API et MCP",
      c5d: "Vos agents travaillent dans les applications et services que vous utilisez déjà, via leurs API et serveurs MCP.",
      launch: "Prix de lancement"
    },
    cloud: {
      all: "Tout ce que Pro inclut",
      grow: "Évolue jusqu'à {{cpu}} vCPU, {{mem}} Go de mémoire et {{disk}} Go de disque.",
      on: "Toujours actif",
      still: "Travaille encore",
      why: "Votre bureau sur notre ordinateur, jour et nuit.",
      c1: "Tout Pro, sans plafond de tokens",
      c2: "Les agents travaillent pendant que votre ordinateur dort",
      c3: "{{cpu}} vCPU, {{mem}} Go de mémoire, {{disk}} Go de disque",
      moreT: "Ce que Max comprend",
      moreI: "Tout Pro, plus un Cloud Office à vous.",
      m1d: "Votre bureau tourne sur une de nos machines, vos agents continuent donc pendant que votre ordinateur dort.",
      m2: "La machine",
      m2d: "{{cpu}} vCPU, {{mem}} Go de mémoire et {{disk}} Go de disque.",
      m3: "De quoi grandir",
      c4: "Son propre orchestrateur, dans le cloud",
      m4: "Son propre orchestrateur",
      m4d: "Un agent y répartit le travail, comme le vôtre sur cet ordinateur.",
      os: "Système Linux ({{os}})",
      m6: "Système d'exploitation",
      agents: "Autant d'agents que votre machine peut en porter, jour et nuit",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "Pas de prix par agent",
      f3: "Des sandboxes d'équipe de toute taille",
      you: "Votre bureau",
      their: "Bureau de {{name}}",
      p1: "Tu prends la page des tarifs ?",
      p2: "Fait : page des tarifs",
      why: "Les bureaux de votre équipe, qui travaillent ensemble.",
      c1: "Pro pour chaque siège",
      c2: "Les agents de l'équipe partagent fichiers et travail",
      c3: "Un seul admin pour toute l'équipe",
      moreT: "Ce que Teams comprend",
      m1d: "Chaque membre a toutes les fonctions Pro.",
      m2: "Des agents qui travaillent ensemble",
      m2d: "Les agents de l'équipe se parlent, partagent fichiers et travail, chiffré entre les machines.",
      m3: "Un seul admin",
      m4: "Des sièges sur invitation",
      m4d: "Les membres rejoignent avec un code d'invitation de l'admin.",
      m5d: "Vous payez des sièges, jamais des agents.",
      cloudAddon: "Cloud Office en option",
      cloudMachine: "Un ordinateur qui tourne pour toujours, 2 vCPU, 4 Go de mémoire, 100 Go de disque",
      cloudAgents: "Fait fonctionner les agents de votre équipe jour et nuit",
      cloudOnTop: "En plus du siège Teams"
    },
    cta: {
      cloud: "Prendre Max",
      cloudUpgrade: "Passer à Max"
    },
    free: {
      stay: "Rester en Gratuit",
      back: "De retour le {{date}}",
      cap: "Les fonctions Pro jusqu'à {{tokens}} tokens par mois.",
      topupName: "Recharge",
      topupLine: "{{price}} une fois : {{tokens}} tokens, utilisation remise à zéro, sans abonnement.",
      topupBuy: "Acheter une fois"
    },
    pay: {
      note: "Chaque bouton ouvre notre site dans votre navigateur, avec cette offre choisie. Vous payez là, dans le paiement Stripe. Les prix s'entendent hors taxes, ajoutées là où elles s'appliquent."
    },
    link: {
      invite: "J'ai un code d'invitation"
    },
    proof: {
      ghWhat: "Dépôt du jour",
      phWhat: "Produit du jour"
    },
    more: {
      link: "Plus",
      aria: "Plus sur {{plan}}"
    }
  },
  title: "Dirigez vos agents comme une entreprise",
  haveKey: "J'ai une clé de licence",
  buy: "Passer à PRO",
  skip: "Continuer avec la version gratuite",
  fine: "Un seul ordinateur à la fois. Ouvre le paiement dans votre navigateur.",
  newChip: "Nouveau dans la {{version}}",
  newShort: "Nouveau",
  offer: {
    ends: "Jusqu'au {{date}}"
  },
  price: {
    monthly: "{{amount}} par mois",
    anchor: "{{list}} Offre de lancement {{offer}} pour 365 jours",
    was: "au lieu de {{amount}} pour 365 jours",
    listOnly: "{{amount}} par an",
    monthlyTerm: "ou {{amount}} au mois",
    region: "Le prix de votre pays",
    regionAnchor: "{{list}} {{offer}} pour 365 jours",
    parity: "*Prix ajusté à la parité de pouvoir d'achat ({{country}})."
  },
  why: {
    local: "Tourne sur votre ordinateur",
    switchBack: "Revenez en arrière à tout moment",
    updates: "Mises à jour incluses"
  },
  road: {
    title: "Bientôt",
    today: "PRO aujourd'hui",
    sandboxes: "Bacs à sable",
    next: "Ensuite",
    browser: "Utilisation du navigateur",
    brain: "Team Brain (Teams)",
    mobile: "Application mobile",
    computer: "Utilisation de l'ordinateur"
  },
  tour: {
    agents: {
      name: "Agents",
      desc: "Voyez ce que fait chaque agent, sur une seule carte."
    },
    orchestrator: {
      name: "L'orchestrateur",
      desc: "Un agent répartit le travail, avec un plafond de dépenses."
    },
    tasks: {
      name: "Tâches",
      desc: "Chaque travail est une carte avec un responsable."
    },
    inbox: {
      name: "Boîte de réception",
      desc: "Ne répondez qu'à ce qui a besoin de vous."
    },
    automations: {
      name: "Automatisations",
      desc: "Le travail se lance selon une planification ou un webhook."
    },
    memory: {
      name: "Mémoire",
      desc: "Demandez ce que l'étage sait, avec une recherche par le sens."
    },
    rooms: {
      name: "Salles d'agents",
      desc: "Un agent à côté de son terminal en direct."
    },
    capabilities: {
      name: "Capacités",
      desc: "Des ensembles de compétences et de serveurs MCP par rôle, en un clic."
    },
    temps: {
      name: "Intérimaires",
      desc: "Embauchez un agent pour une seule mission, puis il s'en va."
    }
  },
  rent: "Louer un Cloud Office",
  alreadyPaid: "Déjà payé ? Reconnectez-vous",
  recoverLead: "Connectez-vous au compte utilisé pour payer afin d’activer PRO dans cette installation.",
  upgradeReturnTitle: "Voir votre nouvelle offre",
  upgradeReturnLead: "Choisissez Se reconnecter pour voir votre nouvelle offre."
};
const skillInstall$4 = {
  refused: {
    "too-many-files": "Cette compétence contient plus que les {{files}} fichiers que cet installateur peut récupérer.",
    "too-large": "Cette compétence dépasse les {{mb}} Mo que cet installateur peut récupérer.",
    "file-too-large": "{{name}} fait {{fileMb}} Mo, et cet installateur récupère les fichiers jusqu'à {{mb}} Mo.",
    "too-deep": "Les dossiers de cette compétence sont imbriqués sur plus que les {{levels}} niveaux que cet installateur peut suivre."
  }
};
const terminal$4 = {
  starting: "Démarrage de la session de {{name}}…",
  pathLinkFailed: "Impossible d’ouvrir ce lien. Le chemin est peut-être indisponible ou appartient à un autre ordinateur.",
  cliMissing: {
    title: "{{label}} n'est pas installé sur cet ordinateur.",
    customTitle: "La commande {{bin}} est introuvable sur cet ordinateur.",
    npmWhat: "Installer exécute ceci dans le terminal ci-dessous. Une fois terminé, vous vous connectez, puis vous démarrez l'agent.",
    nodeWhat: "Node.js n'est pas sur cet ordinateur. Installer met d'abord en place Node.js {{version}}, depuis nodejs.org avec vérification de la somme de contrôle, puis exécute ceci. Une fois terminé, vous vous connectez, puis vous démarrez l'agent.",
    nativeWhat: "Installer exécute le programme d'installation propre à {{label}}, sans besoin de Node.js. Une fois terminé, vous vous connectez, puis vous démarrez l'agent.",
    manualNodeWhat: "Node.js n'est pas sur cet ordinateur et l'application n'a ici aucun programme d'installation à lancer pour lui. Installez Node.js depuis nodejs.org, exécutez la ligne ci-dessous dans un terminal, puis appuyez sur Vérifier à nouveau.",
    manualWhat: "L'application n'a pas de programme d'installation pour {{label}}. Installez-le comme l'indique sa documentation, puis appuyez sur Vérifier à nouveau.",
    customWhat: "Vérifiez la commande dans les paramètres de l'agent, installez ce dont elle a besoin, puis appuyez sur Vérifier à nouveau.",
    failed: "L'installation s'est terminée avec le code {{code}}. Ses dernières lignes :",
    refused: "Rien ne s'est passé : {{error}}.",
    install: "Installer",
    retry: "Réessayer",
    check: "Vérifier à nouveau",
    working: "En cours…",
    docs: "Ouvrir la documentation"
  },
  cliLogin: {
    title: "Connectez-vous pour continuer",
    titleKey: "Ce moteur a besoin d'une clé API",
    deviceWhat: "Ouvrez le lien, connectez-vous et saisissez ce code sur la page. L'agent démarre ici tout seul dès que le site donne son accord.",
    browserWhat: "Ouvrez le lien et connectez-vous là-bas. L'agent démarre ici tout seul dès que le site donne son accord.",
    pasteWhat: "Ouvrez le lien et connectez-vous là-bas. Le site affiche ensuite un code : collez-le ci-dessous et l'agent continue ici.",
    keyWhat: "Collez la clé ci-dessous. Elle est conservée uniquement dans le coffre de clés de cette application et transmise au moteur au démarrage de l'agent. Redémarrez l'agent après l'enregistrement.",
    openLink: "Ouvrir le lien",
    copy: "Copier",
    copied: "Code copié",
    paste: "Continuer",
    pastePlaceholder: "Collez le code de la page",
    keyPlaceholder: "Collez la clé API",
    saveKey: "Enregistrer la clé",
    keySaved: "Clé enregistrée. Redémarrez l'agent pour l'utiliser.",
    useTerminal: "Utiliser plutôt le terminal",
    refused: "Rien ne s'est passé : {{error}}.",
    signedIn: "Connecté. L'agent tourne.",
    copyLink: "Copier le lien",
    linkCopied: "Lien copié",
    linkFromTerminal: "Ce lien vient du terminal, pas de l'application. Ouvrez-le seulement si vous le connaissez.",
    deviceWhatSetup: "Ouvrez le lien, connectez-vous et saisissez ce code sur la page. Dès que le site donne son accord, appuyez sur « Configuration terminée, démarrer l'agent » ci-dessous.",
    browserWhatSetup: "Ouvrez le lien et connectez-vous là-bas. Dès que le site donne son accord, appuyez sur « Configuration terminée, démarrer l'agent » ci-dessous."
  },
  cliSetup: {
    installingTitle: "Installation de {{label}}",
    installingBody: "Suivez-la dans l'onglet Terminal. L'envoi attend que l'agent démarre.",
    signinTitle: "Connexion requise",
    signinBody: "{{command}} tourne dans l'onglet Terminal. Connectez-vous là-bas, puis démarrez l'agent.",
    signinBodyFirstRun: "{{label}} est installé. Il vous demande de vous connecter à son premier démarrage, dans l'onglet Terminal.",
    start: "Configuration terminée, démarrer l'agent",
    starting: "Démarrage…",
    startFailed: "Impossible de démarrer : {{error}}",
    showTerminal: "Afficher le terminal",
    holdMissing: "Installez d'abord la CLI",
    holdInstalling: "Attend la fin de l'installation",
    holdSignin: "Attend que vous démarriez l'agent",
    signedIn: "Connecté",
    signinWaiting: "Le démarrage se débloque une fois la connexion terminée.",
    signinDoneTitle: "Connecté",
    signinDoneBody: "La connexion est terminée. Démarrez {{label}} quand vous êtes prêt.",
    signinFailedTitle: "La connexion n'a pas abouti",
    signinFailedBody: "{{command}} s'est arrêté avant la fin de la connexion. Relancez-le, ou démarrez l'agent et connectez-vous là-bas.",
    retryLogin: "Se reconnecter",
    startAnyway: "Démarrer quand même",
    manual: "Configurer manuellement",
    manualTitle: "Configurer {{label}} à la main",
    manualInstallBody: "{{command}} tourne dans l'onglet Terminal, avec les paramètres propres à cet agent. Une fois terminé, lancez la CLI là-bas et connectez-vous.",
    manualSigninBody: "{{command}} tourne dans l'onglet Terminal, avec les paramètres propres à cet agent. Connectez-vous dedans.",
    manualThen: "Une fois que l'agent fonctionne dans ce terminal, cliquez sur « Configuration terminée, démarrer l'agent ».",
    exitTitle: "{{label}} s'est arrêté dès son démarrage",
    exitBody: "Cela signifie généralement qu'il n'est pas connecté. Se connecter exécute {{command}} dans l'onglet Terminal.",
    exitBodySaid: "Il a indiqué : {{line}}. Se connecter exécute {{command}} dans l'onglet Terminal.",
    exitBodyNoLogin: "Cela signifie généralement que {{label}} n'est pas connecté. Configurez-le à la main, puis démarrez l'agent.",
    signin: "Se connecter"
  }
};
const keys$4 = {
  check: {
    title: {
      integrations: "Vérifiez vos intégrations",
      keys: "Vérifiez les clés que reçoivent vos agents",
      both: "Vérifiez vos intégrations et vos clés",
      lost: "Saisissez à nouveau ces clés"
    },
    intro: "Munder Difflin lie désormais la clé de chaque intégration à l'adresse pour laquelle elle a été enregistrée. Chaque intégration ci-dessous envoie sa clé à l'adresse indiquée. Vérifiez que chaque adresse est bien une adresse que vous avez définie.",
    sendsTo: "Envoie sa clé à",
    keep: "C'est correct",
    off: "Désactiver",
    kept: {
      chip: "Conservée",
      line: "Vous avez indiqué que cette adresse est correcte."
    },
    willOff: {
      chip: "Sera désactivée",
      line: "Quand vous appuierez sur Terminé, {{name}} sera désactivé et sa clé oubliée. Pour l'utiliser à nouveau, redéfinissez sa clé dans Paramètres, Intégrations."
    },
    change: "Modifier",
    left: {
      one: "1 réponse en attente. Tant que vous n'avez pas répondu, l'élément reste désactivé.",
      many: "{{n}} réponses en attente. Tant que vous n'avez pas répondu, ces éléments restent désactivés.",
      both: "{{n}} réponses en attente : {{integrations}} et {{keys}}. Tant que vous n'avez pas répondu, ces éléments restent désactivés."
    },
    count: {
      integration: {
        one: "1 intégration",
        many: "{{n}} intégrations"
      },
      key: {
        one: "1 clé",
        many: "{{n}} clés"
      }
    },
    groups: {
      integrations: "Intégrations",
      keys: "Clés remises aux agents",
      lost: "Non conservées : à saisir à nouveau"
    },
    agents: {
      note: "Ces clés sont données à chaque agent au démarrage. Vérifiez que chacune est bien une clé que vous avez définie dans ce but. Tant que vous n'avez pas répondu, aucun agent ne la reçoit.",
      chars: "{{n}} caractères",
      kept: "Vous avez indiqué que cette clé est correcte. Les agents la reçoivent au démarrage.",
      willOff: "Quand vous appuierez sur Terminé, cette clé sera oubliée et les agents ne la recevront plus au démarrage. Pour l'utiliser à nouveau, redéfinissez-la dans Paramètres, Clés et secrets."
    },
    lost: {
      text: "La mise à jour n'a pas pu reprendre ces clés, elles ne sont donc plus définies. Une clé enregistrée est laissée de côté quand l'application ne peut pas la lire ou quand elle est dans un format que l'application n'accepte plus, par exemple une clé contenant un saut de ligne. Saisissez à nouveau chacune d'elles dans les Paramètres.",
      button: "Ouvrir les Paramètres"
    },
    noCheck: {
      title: "Certaines clés enregistrées n'ont pas pu être vérifiées",
      unknown: {
        word: "Certaines clés ne sont pas utilisées.",
        text: "La mise à jour n'a pas pu vérifier les clés enregistrées avant elle, elles ne sont donc pas utilisées pour l'instant. Munder Difflin les vérifie à nouveau au prochain démarrage. Vous pouvez aussi saisir une clé à nouveau dans les Paramètres."
      },
      known: {
        word: {
          one: "1 clé n'est pas utilisée.",
          many: "{{n}} clés ne sont pas utilisées."
        },
        text: {
          one: "La mise à jour n'a pas pu vérifier cette clé, elle n'est donc pas utilisée pour l'instant. Munder Difflin la vérifie à nouveau au prochain démarrage. Vous pouvez aussi saisir la clé à nouveau dans les Paramètres.",
          many: "La mise à jour n'a pas pu vérifier ces clés, elles ne sont donc pas utilisées pour l'instant. Munder Difflin les vérifie à nouveau au prochain démarrage. Vous pouvez aussi saisir une clé à nouveau dans les Paramètres."
        }
      },
      where: "Saisissez-les dans les Paramètres : la clé d'une intégration sous Intégrations, une clé destinée à vos agents sous Clés et secrets.",
      more: "et {{n}} de plus",
      button: "Ouvrir les Paramètres"
    },
    saved: {
      word: "Enregistré.",
      one: "1 clé est conservée. Les agents la reçoivent au démarrage.",
      many: "{{n}} clés sont conservées. Les agents les reçoivent au démarrage."
    },
    running: {
      word: "Redémarrez {{names}}.",
      one: "{{names}} tourne et ne les a pas encore. Un agent ne reçoit ses clés qu'au démarrage, redémarrez-le donc depuis sa ligne.",
      many: "{{names}} tournent et ne les ont pas encore. Un agent ne reçoit ses clés qu'au démarrage, redémarrez donc chacun depuis sa ligne.",
      more: "et {{n}} de plus",
      close: "Fermer"
    },
    done: "Terminé",
    saving: "Enregistrement",
    notSaved: {
      word: "Non enregistré.",
      text: "Vos réponses n'ont pas été enregistrées et rien n'a été modifié. Réessayez."
    },
    later: {
      both: "{{n}} intégrations ou clés sont désactivées.",
      integration: {
        one: "1 intégration est désactivée.",
        many: "{{n}} intégrations sont désactivées."
      },
      key: {
        one: "1 clé est désactivée.",
        many: "{{n}} clés sont désactivées."
      },
      lost: {
        one: "1 clé doit être saisie à nouveau.",
        many: "{{n}} clés doivent être saisies à nouveau.",
        rest: "La mise à jour n'a pas pu les reprendre."
      },
      unchecked: {
        one: "1 clé enregistrée n'est pas utilisée.",
        many: "{{n}} clés enregistrées ne sont pas utilisées.",
        unknown: "Certaines clés enregistrées ne sont pas utilisées.",
        rest: "Elles n'ont pas pu être vérifiées. Saisissez-les à nouveau ici ou sous Intégrations.",
        button: "Les afficher",
        buttonJoined: "Afficher les clés"
      },
      rest: "Vous ne les avez pas encore vérifiées.",
      button: "Vérifier maintenant"
    }
  }
};
const projectIde$4 = {
  title: "Agents sur ce projet",
  refresh: "Relire",
  backToProject: "Retour au projet",
  uncommitted: "Fichiers sans commit : {{count}}",
  unmerged: "Commits absents de {{base}} : {{count}}",
  unknown: "Git n'a pas pu dire ce que contient ce dossier.",
  working: "Au travail",
  idle: "Inactif",
  temp: "Intérimaire",
  openFiles: "Ouvrir les fichiers",
  showing: "Affiche ses fichiers",
  compare: "Comparer",
  comparing: "Comparaison",
  changedSince: "Modifié depuis {{base}}",
  nothingSince: "Rien n'a changé depuis {{base}}.",
  notCommitted: "sans commit",
  compareLabel: "{{name}} depuis {{base}}",
  noBase: "Ce dossier n'a aucune branche avec laquelle comparer.",
  noAgents: "Aucun agent ne travaille encore sur ce projet.",
  noGit: "Ce dossier n'a pas de git, il n'y a donc ni branches ni comparaison.",
  askGit: "Demander à {{name}} de configurer git",
  askedGit: "Demande envoyée à {{name}} pour configurer git.",
  askGitText: "Merci de configurer git dans {{path}}, pour que les agents qui y travaillent puissent chacun avoir une branche. Ne modifiez rien d'autre dedans.",
  worksIn: "Travaille dans {{folder}}",
  wholeFolder: "Travaille dans tout le dossier",
  openBlocked: "Enregistrez ou abandonnez d'abord les modifications ici, puis rouvrez {{name}}.",
  cloudNotSaved: "Pas encore enregistré",
  cloudSaving: "Enregistrement sur votre {{office}}",
  cloudSaved: "Enregistré sur votre {{office}} à {{time}}",
  cloudNotSent: "Pas encore envoyé",
  cloudToPick_one: "Non enregistré, 1 partie à choisir",
  cloudToPick_other: "Non enregistré, {{count}} parties à choisir",
  cloudToPick_many: "Non enregistré, {{count}} parties à choisir",
  cloudAsleep: "Votre {{office}} est en veille. Ses fichiers réapparaissent à son réveil.",
  cloudWake: "Réveiller",
  cloudWaking: "Réveil",
  cloudAway: "Votre {{office}} n'a pas répondu à {{time}}. Ce qui est ouvert reste à l'écran.",
  cloudTryAgain: "Réessayer",
  cloudKept: "Vos modifications sont conservées uniquement dans cette fenêtre, jamais sur le disque de cet ordinateur. Elles sont envoyées quand votre {{office}} répond, avec la même vérification des modifications des deux côtés.",
  cloudAlso: "{{name}} modifie aussi ce fichier.",
  cloudAlsoSomeone: "Un agent modifie aussi ce fichier.",
  cloudPickHelp: "Les parties modifiées d'un seul côté sont conservées telles quelles. Là où vous avez tous deux modifié les mêmes lignes, choisissez lesquelles garder. Rien n'est enregistré tant que chaque partie n'est pas choisie.",
  cloudSameLines_one: "1 ligne conservée des deux côtés",
  cloudSameLines_other: "{{count}} lignes conservées des deux côtés",
  cloudSameLines_many: "{{count}} lignes conservées des deux côtés",
  cloudYours: "Votre version",
  cloudTheirs: "Version de {{name}}",
  cloudTheirsSomeone: "Version de l'agent",
  cloudUseYours: "Garder la vôtre",
  cloudUseTheirs: "Garder celle de {{name}}",
  cloudUseTheirsSomeone: "Garder celle de l'agent",
  cloudHeldBig: "Les gros fichiers ne sont récupérés que si vous le demandez. L'ouvrir ici le lit en mémoire uniquement ; rien n'est enregistré sur cet ordinateur.",
  cloudHeldTooBig: "Ce fichier dépasse 2 Mo, il n'est donc pas ouvert ici. Une copie peut être enregistrée sur cet ordinateur ; on vous le demande d'abord.",
  cloudHeldBinary: "Ce fichier n'est pas du texte, il n'est donc pas ouvert ici. Une copie peut être enregistrée sur cet ordinateur ; on vous le demande d'abord.",
  cloudOpenHere: "L'ouvrir ici",
  cloudSaveCopy: "Enregistrer une copie sur cet ordinateur",
  cloudNoType: "Aucun type"
};
const nps$4 = {
  question: "Quelle est la probabilité que tu recommandes Munder Difflin à un ami ou un collègue ?",
  low: "Peu probable",
  high: "Très probable",
  close: "Fermer",
  thanks: "Merci."
};
const usageNotice$4 = {
  title: "Ce que nous comptons",
  text: "Nous comptons les tokens que tes agents utilisent, ainsi que des événements anonymes de l'app, comme les plantages et les fonctions utilisées. Jamais tes projets, tes messages ni le travail de tes agents.",
  "continue": "Continuer",
  policy: "Politique de confidentialité",
  telemetryOff: "Il a été arrêté car son comptage de tokens est désactivé. Retire CLAUDE_CODE_ENABLE_TELEMETRY et tout réglage OTEL_ du bloc env de ~/.claude/settings.json et de la commande qui le lance, puis relance-le. Si ton organisation gère tes réglages Claude Code, demande à ton administrateur.",
  engineNotCounted: "Avec l'offre gratuite, ce moteur ne peut pas encore démarrer, car l'app ne peut pas compter ses tokens. Claude, Codex, Antigravity, Grok, Qwen et Crush fonctionnent, et Pro ou Max débloque tous les moteurs."
};
const whatsNewDrop$4 = {
  kicker: "Nouveautés",
  close: "Fermer",
  done: "Compris",
  star: {
    text: "Ton étoile sur GitHub va illuminer ma journée :)",
    button: "Mettre une étoile sur GitHub"
  },
  v058: {
    title: "Ton bureau, désormais <m>dans le cloud</m>.",
    lead: "Six choses qui comptent dans la {{version}}.",
    cloud: {
      title: "Cloud Office",
      tag: "Max et Teams",
      body: "Ton bureau sur sa propre machine dans le cloud. Ses agents continuent de travailler quand ton ordinateur est fermé."
    },
    themes: {
      title: "Six nouvelles simulations",
      body: "Tes agents y vivent et y travaillent. Fais ton choix dans Simulation."
    },
    custom: {
      title: "Simulations sur mesure",
      body: "Demande à un agent de créer la tienne. Décris le monde en un message, puis choisis-le dans Simulation."
    },
    integrations: {
      title: "Intégrations",
      body: "Tes agents peuvent utiliser plus de 10 000 outils, API et MCP, comme Gmail, Google Agenda et Drive. Ils ne voient jamais tes mots de passe."
    },
    languages: {
      title: "Onze langues",
      body: "À changer dans Paramètres, Général."
    },
    pro: {
      title: "Pro est gratuit jusqu'à 200 millions de tokens par mois",
      body: "Free, Pro, Max et Teams. Compare-les dans Paramètres, Facturation."
    }
  }
};
const fr = {
  common: common$4,
  commandBar: commandBar$4,
  blockedBanner: blockedBanner$4,
  costHud: costHud$4,
  badge: badge$4,
  agentControl: agentControl$4,
  agentCard: agentCard$4,
  askMe: askMe$4,
  agentMenu: agentMenu$4,
  agentRow: agentRow$4,
  agentStrip: agentStrip$4,
  sidebar: sidebar$4,
  toolWaterfall: toolWaterfall$4,
  agentDetail: agentDetail$4,
  settingsHero: settingsHero$4,
  rail: rail$4,
  org: org$4,
  officeTheme: officeTheme$4,
  settings: settings$4,
  commandCenter: commandCenter$4,
  addAgent: addAgent$4,
  onboarding: onboarding$4,
  office: office$4,
  stationFloor: stationFloor$4,
  error: error$4,
  recovery: recovery$4,
  looks: looks$4,
  projectTheme: projectTheme$4,
  integrity: integrity$4,
  graphics: graphics$4,
  codexLayer: codexLayer$4,
  history: history$4,
  where: where$4,
  setupPanel: setupPanel$4,
  aiEngines: aiEngines$4,
  devicePicker: devicePicker$4,
  realtimeToggle: realtimeToggle$4,
  updatesSection: updatesSection$4,
  triggersTab: triggersTab$4,
  contextSection: contextSection$4,
  schedulesSection: schedulesSection$4,
  webhooksSection: webhooksSection$4,
  triggersUi: triggersUi$4,
  triggerHistory: triggerHistory$4,
  fileTree: fileTree$4,
  fileEditor: fileEditor$4,
  gitTab: gitTab$4,
  fullscreenTerminal: fullscreenTerminal$4,
  memoryPanel: memoryPanel$4,
  threads: threads$4,
  skillsTab: skillsTab$4,
  workersTab: workersTab$4,
  memoryGraph: memoryGraph$4,
  integrations: integrations$4,
  kanban: kanban$4,
  queueComposer: queueComposer$4,
  idePanel: idePanel$4,
  gitPanes: gitPanes$4,
  imagePreview: imagePreview$4,
  team: team$4,
  firstRun: firstRun$4,
  mode: mode$4,
  pro: pro$4,
  avatars: avatars$4,
  teamWindow: teamWindow$4,
  ide: ide$4,
  responseStyle: responseStyle$4,
  newFloor: newFloor$4,
  integrationActivity: integrationActivity$4,
  quitWarning: quitWarning$4,
  paywall: paywall$4,
  skillInstall: skillInstall$4,
  terminal: terminal$4,
  keys: keys$4,
  projectIde: projectIde$4,
  nps: nps$4,
  usageNotice: usageNotice$4,
  whatsNewDrop: whatsNewDrop$4
};
export default fr;
