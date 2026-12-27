const common$5 = {
  on: "an",
  off: "aus",
  cancel: "abbrechen",
  save: "speichern",
  close: "schließen",
  back: "zurück",
  next: "weiter",
  finish: "abschließen",
  saving: "wird gespeichert...",
  copy: "kopieren",
  "delete": "löschen",
  hide: "ausblenden",
  show: "anzeigen",
  search: "suchen",
  tokens: "Tokens",
  restarting: "startet neu…",
  add: "hinzufügen",
  errorDetail: "Details: {{detail}}",
  "continue": "fortfahren"
};
const commandBar$5 = {
  free: "frei",
  skill: "/skill",
  quick: "schnell",
  placeholder: "Befehl eingeben",
  placeholderBusy: "Ada arbeitet...",
  placeholderBlocked: "Ada braucht dich...",
  send: "senden",
  busyNote: "Ada ist mitten in einem Tool. Einreihen oder pausieren.",
  blockedNote: "Freigabe nötig."
};
const blockedBanner$5 = {
  needsYou: "braucht dich"
};
const costHud$5 = {
  spendCap: "Ausgabenlimit",
  none: "keins",
  usd: "USD",
  off: "(aus)",
  thisSession: "{{usd}} in dieser Sitzung",
  thisSessionWithCap: "{{usd}} in dieser Sitzung / {{cap}}",
  audioTokens: "Audio-Tokens: {{input}} rein · {{output}} raus",
  overCap: "Ausgabenlimit überschritten. Zeit, zum Ende zu kommen.",
  nearCap: "Ausgabenlimit fast erreicht.",
  lastSession: "Letzte Sitzung: {{usd}}",
  noSession: "Keine aktive Sprachsitzung.",
  compactTitle: "{{count}} Audio-Tokens für Sprache in dieser Sitzung",
  tok: "tok"
};
const badge$5 = {
  idle: "inaktiv",
  thinking: "arbeitet",
  working: "arbeitet",
  waiting: "wartet",
  blocked: "braucht dich",
  success: "fertig",
  ghost: "weg",
  compacting: "komprimiert",
  looping: "in Schleife",
  typing: "dein Entwurf"
};
const agentControl$5 = {
  deliveryPaused: "wartende Nachrichten zurückgehalten (ganze Etage)",
  halting: "stoppt nach diesem Schritt…",
  steersQueued: "{{count}} Notizen warten",
  steerPlaceholder: "schick diesem Agenten eine Notiz… (kommt in seiner nächsten Runde als Kontext an, in sein Terminal wird nichts getippt)",
  steer: "lenken",
  flashResumed: "Tools wieder erlaubt",
  flashPaused: "Tools ab dem nächsten Aufruf gesperrt",
  flashHalt: "stoppt nach dem aktuellen Schritt",
  flashSteer: "Notiz eingereiht, kommt in seiner nächsten Runde an",
  allowTools: "Tools erlauben",
  allowToolsTip: "Gib ihm seine Tools zurück. Der Agent behält seine Sitzung und macht dort weiter, wo er aufgehört hat.",
  allowToolsAria: "Tools wieder erlauben",
  blockTools: "Tools sperren",
  blockToolsTip: "Der Agent denkt weiter und redet weiter mit dir, kann aber nichts lesen, schreiben oder ausführen, bis du es wieder erlaubst. Sofort wirksam und umkehrbar.",
  blockToolsAria: "Diesem Agenten die Tools sperren",
  stopAfterStep: "nach diesem Schritt stoppen",
  stopAfterStepTip: "Lass ihn den aktuellen Schritt beenden, dann stoppt er. Der Prozess und seine Sitzung bleiben erhalten, also können Neu starten und Fortsetzen ihn wieder aufnehmen. Um den Prozess sofort zu beenden, nutze das X.",
  stopAfterStepAria: "Diesen Agenten nach dem aktuellen Schritt stoppen",
  steerTip: "Übergibt dem Agenten eine Notiz, sobald seine aktuelle Runde endet. Was er gerade tut, wird nicht unterbrochen, und in sein Terminal wird nichts getippt.",
  steerAria: "Diesem Agenten eine Notiz schicken"
};
const agentCard$5 = {
  boss: "CHEF",
  contextTitle: "Kontext: {{used}} / {{limit}} Tokens ({{pct}} %)",
  contextGaugeTitle: "Kontextanzeige: füllt sich, sobald der Agent Aktivität meldet",
  doingTasks: "arbeitet aktiv an {{count}} Aufgabe, zum Öffnen klicken",
  doingTasksPlural: "arbeitet aktiv an {{count}} Aufgaben, zum Öffnen klicken",
  editNote: "Private Notiz bearbeiten",
  addNote: "Private Notiz hinzufügen",
  editNoteAria: "Notiz für {{name}} bearbeiten",
  noteAria: "Notiz für {{name}}"
};
const askMe$5 = {
  emptyTitle: "Gerade wartet nichts auf dich. 🌿",
  emptySub: "Wenn eine Aufgabe des Teams auf deine Eingabe wartet (eine Frage, die du beantworten sollst, oder ein To-do, das nur du erledigen kannst), erscheint sie hier (und auf dem Board „Frag mich“ auf der Etage).",
  openDetail: "vollständige Aufgabendetails öffnen",
  dismissTitle: "verwerfen: vom Board „Frag mich“ entfernen, ohne zu antworten (Verlauf bleibt erhalten)",
  dismissAria: "diese Frage verwerfen",
  answerPlaceholder: "Deine Antwort, oder „erledigt“ mit dem Ergebnis… (Ctrl+Enter zum Senden)",
  sending: "wird gesendet…",
  respond: "antworten & freigeben",
  viewAnswers: "{{count}} FRÜHERE ANTWORT ANZEIGEN",
  viewAnswersPlural: "{{count}} FRÜHERE ANTWORTEN ANZEIGEN",
  viewAnswersHistory: "Aufgabendetails mit dem vollständigen Frage-Antwort-Verlauf öffnen",
  blockingDownstream: "BLOCKIERT {{count}} NACHFOLGENDE AUFGABE",
  blockingDownstreamPlural: "BLOCKIERT {{count}} NACHFOLGENDE AUFGABEN",
  more: "… +{{count}} weitere",
  kind: {
    choose: "WÄHLEN",
    question: "FRAGE"
  },
  pickAny: "BELIEBIG VIELE",
  asked: "gefragt: {{when}}",
  recommended: "EMPFOHLEN",
  notePlaceholder: "Etwas anderes oder eine Notiz (optional)… (Ctrl+Enter zum Senden)",
  answerWith: "antworten: {{choice}}",
  pickFirst: "wähle eine Option oder schreib eine Notiz",
  answered: "BEANTWORTET",
  answeredAt: "beantwortet: {{when}}",
  notSent: "nicht gesendet",
  gone: "Die Frage hat sich geändert oder wurde geschlossen, während du geschrieben hast.",
  goneKept: "Was du geschrieben hast, zum Kopieren, falls du es noch brauchst:",
  failed: "Deine Antwort steht noch im Feld. Versuch es noch einmal."
};
const agentMenu$5 = {
  open: "Öffnen",
  message: "Nachricht",
  pauseTools: "Tools pausieren",
  resumeTools: "Tools fortsetzen",
  hold: "1:1 übernehmen",
  release: "1:1 freigeben",
  rename: "Umbenennen",
  addNote: "Notiz hinzufügen",
  editNote: "Notiz bearbeiten",
  archive: "Archivieren"
};
const agentRow$5 = {
  crashed: "ABGESTÜRZT",
  stopped: "GESTOPPT",
  finished: "FERTIG",
  noProject: "KEIN PROJEKT",
  contextTitle: "Kontext: {{pct}} % des Fensters",
  noSession: "keine Sitzung",
  oneOnOne: "Dein Agent im 1:1, der Orchestrator lässt ihn in Ruhe"
};
const agentStrip$5 = {
  privateNote: "PRIVATE NOTIZ · {{name}}",
  done: "Fertig",
  closeNoteEditor: "Notizeditor schließen",
  notePlaceholder: "eine Zeile pro Stichpunkt…",
  oneLineOneBullet: "eine Zeile = ein Stichpunkt · esc zum Schließen",
  addAgent: "Agent hinzufügen",
  restoringTitle: "Die Agenten deiner letzten Sitzung werden mit ihren ursprünglichen IDs neu gestartet, damit Gedächtnis und Posteingänge wieder angebunden werden.",
  restoreTitle: "Letzte Sitzung: {{names}}",
  restoringTeam: "dein Team wird wiederhergestellt…",
  restoreTeam: "Team wiederherstellen ({{count}}) ▴",
  previousSession: "letzte Sitzung",
  restorable: "{{name}}: aus der letzten Sitzung wiederherstellbar",
  dismiss: "{{name}} verwerfen: dauerhaft aus der Wiederherstellungsliste entfernen",
  dismissAria: "{{name}} verwerfen",
  restoreAll: "alle wiederherstellen ({{count}})"
};
const sidebar$5 = {
  terminal: "Terminal",
  history: "Verlauf",
  git: "Git",
  messages: "Nachrichten",
  traces: "Traces"
};
const toolWaterfall$5 = {
  fresh: "frisch {{tokens}}t",
  cache: "Cache {{tokens}}t ({{pct}} %)",
  total: "{{tokens}}t gesamt",
  noTelemetry: "noch keine Live-Telemetrie: starte diesen Agenten (neu), um ihn zu instrumentieren",
  empty: "Noch keine Tool-Aufrufe erfasst. Jedes Tool, das der Agent ausführt, erscheint hier mit seiner echten Dauer.",
  barOk: "{{tool}} · {{ms}} ms · ok",
  barFailed: "{{tool}} · {{ms}} ms · fehlgeschlagen"
};
const agentDetail$5 = {
  open: "öffnen",
  opening: "...",
  ok: "ok",
  err: "Fehler",
  inFullscreen: "Im Fokusmodus",
  fullscreenDesc: "Dieses Terminal ist im Fokusmodus geöffnet. Drück Esc oder verlasse den Fokusmodus, um es hierher zurückzuholen.",
  noPty: "Kein PTY",
  noPtyDesc: "Dieser Agent hat kein laufendes Terminal. Starte einen Agenten über „Agent hinzufügen“, um den Terminal-Tab zu nutzen.",
  killConfirm: "{{name}} schließen? Der PTY-Prozess wird beendet und der Agent archiviert (bleibt im Verlauf, nicht mehr auf der Etage). Ein Arbeitsordner mit nicht committeten Änderungen bleibt erhalten.",
  ideTip: "IDE öffnen: Dateien in {{project}} durchsuchen und bearbeiten und nicht committete Änderungen als Diff sehen.",
  terminalTip: "Öffnet dein System-Terminal in {{cwd}}: eine normale Shell im Ordner dieses Agenten, getrennt vom Terminal des Agenten selbst.",
  openIde: "IDE öffnen",
  ide: "IDE",
  openTerminalAria: "System-Terminal im Ordner dieses Agenten öffnen"
};
const settingsHero$5 = {
  sponsoredBy: "Gesponsert von",
  visit: "besuchen",
  whatsNew: "Neuigkeiten",
  whatsNewTitle: "Versionshinweise für das Update anzeigen, über das du zuletzt informiert wurdest",
  starOnGitHub: "Stern auf GitHub geben",
  reportProblem: "Problem melden",
  fullChangelog: "vollständiges Changelog →",
  announcement: "Ankündigung",
  proLaunch: "v0.5.0 erscheint mit Munder Difflin Pro.",
  proCommunityFree: "Community bleibt kostenlos, bleibt offen und bekommt weiter Updates.",
  proParagraph: "Pro bringt neue Funktionen und Integrationen mit, im Lauf des Jahres kommen weitere dazu, und es bleibt Community voraus: für Power-User, die das volle Potenzial von Coding-Agenten und Agent-Harnesses ausschöpfen wollen. Zur Pro-Roadmap gehört auch eine Mobile-App.",
  foundersWallTitle: "Stehst du an der Gründerwand?",
  foundersWallBody: "Ein Monat Munder Difflin Pro gratis, danach 50 % Rabatt auf den Jahrestarif. Für die ersten 100 Personen an der Wand.",
  seeTheWall: "Wand ansehen",
  joinDiscord: "Discord beitreten",
  account: {
    signedInAs: "Angemeldet als {{email}}",
    allowance: "Gratis-Pro diesen Monat: {{used}} von {{tokens}} Tokens verbraucht. Wird am {{date}} zurückgesetzt.",
    allowanceSpent: "Gratis-Pro ist für diesen Monat aufgebraucht. Es kommt am {{date}} zurück.",
    signedIn: "Auf diesem Rechner angemeldet"
  },
  plans: {
    title: "Was die bezahlten Tarife bieten",
    pro: "PRO schaltet den professionellen Arbeitsbereich für eine Person frei: die komplette Desktop-Suite und jede Einzelnutzer-Funktion, mit einem einzigen Lizenzschlüssel.",
    teams: "TEAMS bringt die Klone des ganzen Teams auf eine Etage: verschlüsselte Nachrichten zwischen Rechnern, Plätze per Einladung und eine Konsole für alles.",
    cta: "Tarife auf der Website ansehen"
  }
};
const rail$5 = {
  addAgent: "Agent hinzufügen",
  agents: "Agenten",
  collapse: "Leiste einklappen",
  company: "Firma",
  dashboard: "Übersicht",
  expand: "Leiste ausklappen",
  inbox: "Posteingang",
  memory: "Gedächtnis",
  newTask: "Neue Aufgabe",
  org: "Org",
  projects: "Projekte",
  requests: "Anfragen",
  tasks: "Aufgaben",
  team: "Team",
  title: "Navigation",
  unassigned: "Nicht zugewiesen",
  work: "Arbeit"
};
const org$5 = {
  active: "Aktiv",
  chart: "Organigramm",
  list: "Liste",
  colAgent: "Agent",
  colRole: "Rolle",
  colModel: "Modell",
  colStatus: "Status"
};
const officeTheme$5 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "Ein magisches Kollegium bei der Arbeit"
    },
    "open-seas": {
      name: "One Fragment",
      description: "Eine Crew auf einem Holzschiff"
    },
    playroom: {
      name: "Toy Tale",
      description: "Ein Spielzeugteam bei der Arbeit"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "Eine Crew im Neonlicht"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "Ein Team im Regierungsbüro"
    },
    "hacker-house": {
      name: "South of Market",
      description: "Ein Startup in einer Wohngemeinschaft"
    }
  },
  title: "Büro-Theme",
  notRead: "Das Theme dieses Büros konnte nicht gelesen werden. Öffne die Einstellungen erneut, um es noch einmal zu versuchen.",
  forProject: "Die Etage für {{project}}. Jedes Projekt hat seine eigene.",
  current: "aktuell",
  onSave: "wechselt beim Speichern",
  on: "An",
  off: "Aus",
  keepsAgents: "Beim Speichern wechselt jeder Agent zu {{label}}. Namen, Gedächtnis und Arbeit bleiben, nur das Aussehen ändert sich."
};
const settings$5 = {
  billing: {
    title: "Tarife",
    period: "Abrechnungszeitraum",
    monthly: "Monatlich",
    perMonth: "im Monat",
    perYear: "im Jahr",
    perSeatMonth: "pro Platz im Monat",
    perSeatYear: "pro Platz im Jahr",
    current: "Dein Tarif",
    priceLater: "Preis auf unserer Website",
    comingSoon: "Demnächst",
    plan: {
      free: {
        name: "Kostenlos",
        blurb: "Pro Funktionen bis zum kostenlosen monatlichen Kontingent an Tokens."
      },
      pro: {
        name: "Pro",
        blurb: "Alle Pro Funktionen, ohne Tokenlimit."
      },
      cloud: {
        name: "Max",
        blurb: "Pro inklusive, und dein Büro auf einer eigenen Maschine, die nie schläft."
      },
      teams: {
        name: "Teams",
        blurb: "Pro für jeden Platz, ein Admin und Team Sandboxes in jeder Größe."
      }
    },
    alwaysOn: "Ein Agent, der immer läuft",
    mobile: "Mobile App",
    size: {
      words: "{{cpus}} CPU, {{memory}} Arbeitsspeicher, {{disk}} GB Speicher"
    },
    opened: "Im Browser geöffnet. Wenn du zurückkommst, wird dein Tarif hier aktualisiert.",
    dashboard: "Abrechnungsübersicht öffnen",
    manageOpened: "Die Abrechnung ist in deinem Browser geöffnet. Dort änderst du deine Karte, wechselst zwischen monatlich und jährlich oder kündigst.",
    plusTax: "Die Preise verstehen sich zuzüglich Steuern, wo diese anfallen.",
    notOpened: "Dein Browser konnte nicht geöffnet werden.",
    endsAt: "Bezahlt bis {{date}}.",
    cancelAtEnd: "Dein Cloud Office endet am {{date}}. Pro läuft bis dahin weiter.",
    grandfathered: "Du verlängerst zu dem Preis, den du zuerst bezahlt hast.",
    teams: {
      setUp: "Team einrichten"
    }
  },
  codexFolders: {
    title: "Codex-Ordner, die du erlaubt hast",
    desc: "Ein Codex-Agent in einem dieser Ordner führt die Hooks, MCP-Server und Regeln des Ordners aus. Zieh die Erlaubnis zurück, um das ab seinem nächsten Start zu verhindern.",
    withdraw: "zurückziehen",
    empty: "Keine. Ein Codex-Agent, dessen Ordner eigene Codex-Einstellungen hat, wartet vor dem Start auf dein OK.",
    waitingTitle: "Wartet auf dein OK",
    waitingDesc: "Eine Aushilfe oder ein per Sprache eingestellter Agent wollte in diesen Ordnern starten. Ohne Bildschirm konnte er dich nicht fragen und ist deshalb nicht gestartet. Erlaube einen Ordner nur, wenn du seinem Repository vertraust.",
    allow: "erlauben"
  },
  title: "EINSTELLUNGEN",
  changeHomeTitle: "STAMMORDNER ÄNDERN",
  resetTitle: "ALLES ZURÜCKSETZEN?",
  close: "Schließen",
  save: "Speichern",
  change: "ändern...",
  apply: "wird angewendet...",
  moveAndRestart: "verschieben & neu starten",
  switchAndRestart: "wechseln & neu starten",
  resetting: "wird zurückgesetzt...",
  eraseEverything: "alles löschen & neu starten",
  nav: {
    general: "Allgemein",
    theme: "Theme",
    prerequisites: "Voraussetzungen",
    agentsModels: "Agenten & Modelle",
    cloudOffice: "Cloud Office",
    billing: "Abrechnung",
    autonomyBudgets: "Autonomie & Budgets",
    connections: "Verbindungen",
    voice: "Stimme des Orchestrators",
    dictation: "Diktat & Meetings",
    memoryKnowledge: "Gedächtnis & Wissen",
    keysSecrets: "Schlüssel & Secrets",
    developer: "Entwickler"
  },
  developer: {
    cloud: {
      title: "Cloud Office (Entwicklung)",
      connect: "Mit einem lokalen Daemon verbinden",
      connectDesc: "Zeigt den Bereich Cloud Office mit einem Daemon auf diesem Rechner. Nur für Builds aus dem Quellcode.",
      address: "Adresse",
      key: "Schlüssel",
      connected: "Mit dem lokalen Daemon verbunden, {{n}} Agenten",
      nothing: "Unter dieser Adresse lauscht nichts."
    }
  },
  changeHome: {
    newHome: "Neuer Stammordner",
    moveTitle: "Vorhandene Daten verschieben (empfohlen)",
    moveDesc: "Kopiert den hive dieses Harness (jeden Agenten, jede Erinnerung, jede Aufgabe) und den Palast des semantischen Gedächtnisses in den neuen Ordner. Der alte Ordner bleibt unverändert als Backup, das du später löschen kannst.",
    freshTitle: "Neu beginnen",
    freshDesc: "Richtet das Harness auf den neuen (leeren) Ordner aus. Deine vorhandenen Daten bleiben einfach ungenutzt im alten Ordner."
  },
  resetConfirm: {
    body: "Dadurch werden alle Erinnerungen von {{godName}} und der gesamte hive dauerhaft gelöscht, und das lässt sich nicht rückgängig machen. Laufende Sitzungen werden beendet, und die App startet neu in die Ersteinrichtung. Bist du sicher?"
  },
  general: {
    homeFolder: "Stammordner",
    openLastHive: "Konfigurationsauswahl beim Start überspringen",
    openLastHiveDesc: "Öffnet diesen Ordner direkt wieder, statt zu fragen, welche Konfiguration geöffnet werden soll. Schalte das für einen Rechner ein, an dem niemand sitzt und die Auswahl die Etage blockieren würde, bis jemand klickt.",
    environment: "Umgebung",
    keepAwake: "Mac wach halten, während Agenten laufen",
    keepAwakeDesc: "Verhindert, dass der Bildschirm in den Ruhezustand geht, damit Zeitpläne und Terminals pünktlich auslösen. Kostet Akku, am besten am Netzteil.",
    keepAgentOrder: "Meine Agenten-Reihenfolge beibehalten",
    keepAgentOrderInfo: "Aus: Die Seitenleiste zeigt die zuletzt genutzten Agenten oben. An: Die Reihenfolge bleibt, wie du sie festlegst. Zieh den Griff unter dem Bild eines Agenten, um ihn innerhalb seines Projekts zu verschieben, oder zieh den Namen eines Projekts, um das ganze Projekt zu verschieben. „Nach oben“ und „Nach unten“ im Zeilenmenü funktionieren auch. Wird wirksam, wenn du Speichern drückst.",
    remainingQuota: "Verbleibendes Kontingent",
    quotaDesktop: "Auf dem Desktop anzeigen",
    quotaMobile: "Auf Mobilgeräten anzeigen",
    resetQuota: "Widget-Position zurücksetzen",
    moveQuota: "Zum Verschieben ziehen oder die Pfeiltasten verwenden",
    hideQuota: "Kontingent-Widget ausblenden, bis es unter „Allgemein“ wieder aktiviert wird",
    sidebarGroupByProject: "Agenten nach Projekt gruppieren",
    sidebarGroupByProjectInfo: "Deaktivieren für eine gemeinsame Liste. Der Orchestrator bleibt oben. Zuweisungen bleiben unverändert.",
    sidebarAgentsNotesOnly: "Seitenleiste zeigt nur Agenten und Notizen",
    sidebarAgentsNotesOnlyInfo: "An: Jeder Agent in der Seitenleiste zeigt Name, Status und Notiz, ohne „Frag mich“-Zeile und ohne Aufgaben. Fragen warten weiterhin unter der Glocke oben rechts.",
    simpleMode: "Einfach erklären",
    simpleModeDesc: "Agenten informieren dich in einfacher Sprache statt in Technik-Kürzeln.",
    graphics: "Grafik",
    graphicsDesc: "Wie die App Terminals und die Etage zeichnet. Auto nutzt die Grafikkarte (GPU), wenn sie funktioniert, sonst den Prozessor (CPU). Wähle CPU nur, wenn die Etage oder Terminals leer bleiben oder flackern. Gilt ab dem nächsten Start.",
    notifications: "Benachrichtigungen",
    desktopNotifications: "Desktop-Benachrichtigungen",
    desktopNotificationsDesc: "Native Hinweise, wenn ein Agent fertig ist oder deine Eingabe braucht.",
    maintenance: "Wartung",
    autoCompact: "Geplantes Auto-Komprimieren",
    autoCompactDesc: "Komprimiert einen Agenten am Ende seiner Runde, wenn sein Kontext die Schwelle überschreitet. Eine Engine, die keine Token-Zahl meldet, wird stattdessen nach Timer komprimiert. Standardmäßig an. Schwelle und Timer stellst du unter Automatisierungen ein (Trigger in Classic).",
    autoUpdate: "Automatische Updates",
    autoUpdateDesc: "Prüft GitHub-Releases und lädt Updates im Hintergrund herunter; du entscheidest, wann neu gestartet wird. Startet nie von selbst neu.",
    telemetry: "Nutzungsdaten",
    telemetryRequired: "Erforderlich",
    language: "Sprache",
    languageDesc: "Wähle die Sprache der App-Oberfläche. Standard ist Englisch.",
    dangerZone: "GEFAHRENZONE",
    dangerDesc: "Zurücksetzen löscht die Erinnerungen von {{godName}}, den gesamten hive (jeden Agenten, jede Nachricht, jede Aufgabe und das Board), den Palast des semantischen Gedächtnisses und alle Einstellungen und bringt dich dann zurück zur Ersteinrichtung.",
    resetStartOver: "zurücksetzen & neu beginnen",
    arabicTerminal: "Arabischer / RTL-Text in Terminals",
    arabicTerminalDesc: "Rendert Terminals mit der Text-Engine des Browsers, damit Arabisch verbunden und von rechts nach links gelesen wird (xterm hat kein eigenes Bidi). Aus bedeutet GPU-Renderer: schneller, aber blind für RTL. Gilt für offene und neue Terminals gleichermaßen.",
    arabicTerminalFollowsLanguage: "Folgt deiner App-Sprache. Schalte es hier um, um das in beide Richtungen zu überschreiben. Die Wahl bleibt, auch wenn du die Sprache wieder änderst.",
    seasonTheme: "Halloween-Deko",
    seasonThemeDesc: "Kürbisse, Fledermäuse und Kostüme. Nur mit dem Theme Munder Difflin."
  },
  agentsModels: {
    defaultModel: "Standardmodell für Agenten",
    defaultModelDesc: "Jeder neu gestartete Claude-Agent ({{godName}} eingeschlossen) startet mit diesem Modell, sofern nicht pro Agent anders gewählt. In den Modellauswahlen mit „· default“ markiert.",
    savedNote: "gespeichert: gilt für neu gestartete Agenten",
    saveFailed: "Speichern fehlgeschlagen",
    advanced: "Erweitert",
    maxTurns: "Max. Runden pro Lauf",
    unlimited: "unbegrenzt",
    blankUnlimited: "leer = unbegrenzt"
  },
  autonomy: {
    autonomy: "Autonomie",
    autoOn: "Autonom: Agenten handeln, ohne zu fragen",
    autoOff: "Erst fragen: Agenten pausieren für Tool-Freigaben",
    autoDesc: "Gilt für neu gestartete Agenten (der Befehl jedes Agenten kann das weiterhin überschreiben).",
    lasting: "{{god}} darf dauerhafte Agenten hinzufügen",
    lastingOn: "{{god}} kann einen Agenten hinzufügen, der im Team bleibt, ohne dich zu fragen. Jeder verbraucht Tokens, die du nicht freigegeben hast, und jeder wird in deinem Posteingang aufgeführt.",
    lastingOff: "Nur du. Eine Anfrage von {{god}} wartet und läuft, wenn du das hier einschaltest.",
    lastingYes: "ich und {{god}}",
    lastingNo: "nur ich",
    autonomous: "autonom",
    askFirst: "erst fragen",
    breaker: "Schutzschalter",
    breakerDesc: "Schützt vor außer Kontrolle geratenen Agenten und Kosten. Überschreitet ein Agent diese Werte, lenkt ihn der Schutzschalter erst, schränkt ihn dann ein und stoppt ihn schließlich.",
    velocity: "Token-Rate (tok/min)",
    velocityPlaceholder: "z. B. 200000",
    repeatedLimit: "Limit für wiederholte Tools",
    errorStormLimit: "Limit für Fehlerstürme",
    defaultPlaceholder: "Standard",
    hardStop: "Harter Stopp",
    hardStopDesc: "Beim Auslösen den Agenten BEENDEN, statt ihn nur einzuschränken. Aus = erst lenken (empfohlen).",
    killOnTrip: "beim Auslösen beenden",
    steerFirst: "erst lenken",
    saved: "gespeichert",
    hygiene: "Archivierung",
    hygieneDesc: "Alte Karten wandern in ein Archiv neben dem Ledger und bleiben unter Archiviert auf dem Aufgaben-Bildschirm durchsuchbar. Eine Frage, die zu lange wartet, wird markiert, nie archiviert. Über dem Token-Limit wird {{godName}} einmal gebeten, das Board zu verdichten; der vollständige Text wird vorher in board-archive.md gesichert.",
    ticketPrefix: "Präfix für Ticket-Schlüssel",
    ticketPrefixHint: "Drei Großbuchstaben oder Ziffern, zuerst ein Buchstabe. Neue Karten bekommen Schlüssel wie {{example}}.",
    hygieneField: {
      doneArchiveDays: "erledigte Aufgaben archivieren nach (Tagen)",
      staleFlagDays: "unberührte Aufgaben markieren nach (Tagen)",
      staleArchiveDays: "unberührte Aufgaben archivieren nach (Tagen)",
      askNagDays: "an offene Frage erinnern nach (Tagen)",
      boardTokenCap: "Board verdichten ab (Tokens)"
    }
  },
  memory: {
    semanticMemory: "Suche im Gedächtnis",
    crossSession: "Sitzungsübergreifendes Erinnern",
    crossSessionDesc: "Die Notizen der Agenten werden indexiert, damit das Team sie nach Bedeutung durchsuchen kann, nicht nur nach dem genauen Wortlaut.",
    kg: "Wissensgraph",
    kgTitle: "Wissensdatenbank fürs Unternehmen",
    kgDesc: "Füge deine Dokumente, Bilder & PDFs hinzu; Agenten fragen sie bei Bedarf über das kg-Tool ab.",
    adding: "wird hinzugefügt…",
    addFiles: "Dateien hinzufügen…",
    docCount: "{{count}} Dokument indexiert",
    docCountPlural: "{{count}} Dokumente indexiert",
    modelDesc: "Schnell deckt Englisch ab. Mehrsprachig deckt jede Sprache ab und lädt ein größeres Modell herunter.",
    folder: "Gedächtnisordner",
    noFolder: "Wird angelegt, sobald ein Agent die erste Notiz schreibt.",
    reveal: "Im Ordner anzeigen",
    codex: {
      title: "Codex Erinnerungen in der Suche",
      desc: "Kopiert, was sich ein Codex Agent selbst merkt, in die Suche, damit andere Agenten es finden. Nur die Erinnerungen, nie seine Sitzungen oder Protokolle. Aus, bis Sie es einschalten: Eine Codex Erinnerung kann Angaben zu Personen oder Kunden enthalten.",
      on: "In die Suche kopiert",
      off: "Nicht kopiert"
    }
  },
  connections: {
    responder: {
      heading: "Wer eingehende Nachrichten beantwortet",
      hint: "Eine Slack-Anfrage oder die Nachricht eines Teammitglieds landet bei diesem Agenten. Läuft er nicht, übernimmt {{godName}}.",
      orchestrator: "{{godName}} (empfohlen)",
      temp: "Eine Aushilfe",
      tempClone: "Eine Aushilfe, Klon von {{name}}"
    },
    slack: "Slack",
    slackIntegration: "Slack-Integration",
    showSlackHelp: "Schritte zum Verbinden mit Slack anzeigen",
    slackDesc: "Dein Team schickt Arbeit aus einem Slack-Thread und liest die Antwort im selben Thread. {{godName}} antwortet, außer du hast oben in diesem Tab einen anderen Agenten gewählt.",
    connected: "● Verbunden",
    notConnected: "○ Nicht verbunden",
    signingSecret: "Signing Secret",
    signingSecretPlaceholder: "Slack-App -> Basic Information -> Signing Secret",
    botToken: "Bot-Token",
    channelId: "Kanal-ID (optional)",
    channelPlaceholder: "C0123... oder leer für alle",
    port: "Port",
    proactivePosting: "Proaktives Posten (von der App ausgehend), standardmäßig aus",
    start: "starten",
    connectedBtn: "verbunden",
    stop: "stoppen",
    listening: "lauscht",
    stopped: "gestoppt",
    requestUrl: "Request URL: in Slack unter Event Subscriptions einfügen",
    lastRequestUrl: "letzte Request URL: Slack nutzt sie weiter, bis du stoppst",
    slackHint: "In deiner Slack-App: Event Subscriptions aktivieren, das Bot-Event message.channels / message.groups hinzufügen, oben die Request URL eintragen und die App neu in deinem Arbeitsbereich installieren. Die Tunnel-URL ändert sich bei jedem Neustart, füge sie also erneut ein, nachdem du wieder auf Starten gedrückt hast.",
    webhooks: "Webhook-Trigger",
    showWebhookHelp: "Format der Webhook-API anzeigen",
    webhooksDesc: "Ein Endpunkt pro Aufrufer, jeder mit eigenem Secret und Modus. Alle teilen sich einen Server, ein weiterer Webhook kostet also nichts.",
    listeningOn: "● Lauscht",
    notListening: "○ Lauscht nicht",
    addWebhook: "Webhook hinzufügen",
    webhookWarning: "Jeder Webhook, den du einschaltest, ist ein ÖFFENTLICHER Endpunkt, an den jeder, der sein Secret hat, Daten senden kann. Neue sind zunächst aus.",
    noWebhooks: "Noch keine Webhooks. Füge einen hinzu, um einem Tool eine URL zu geben, an die es Arbeit übergeben kann.",
    namePlaceholder: "wer ruft das auf?",
    sure: "sicher?",
    url: "URL",
    endpointPlaceholder: "startet, sobald der Webhook-Server lauscht",
    secret: "Secret",
    rotate: "erneuern",
    mode: "Modus",
    webhooksHint: "Aufrufer senden per POST an die URL eines Webhooks, mit dessen Secret im Header x-md-webhook-secret. Jeder prüft Bodys gegen sein eigenes JSON-Schema. Das bearbeitest du im Tab Trigger der Kommandozentrale von {{godName}}, wo auch der Verlauf von allem liegt, was angekommen ist.",
    slackWay: {
      heading: "Wie Slack das Büro erreicht",
      laptop: "Immer nur ein Weg. Jeder braucht das geöffnete Büro und einen wachen Laptop.",
      polling: {
        label: "Nachrichten abrufen",
        hint: "Empfohlen. Ein Token, keine öffentliche URL. Holt nach Ausfällen auf.",
        foot: "Das Büro fragt Slack in festen Abständen nach neuen Nachrichten. Eine Nachricht, die ankommt, während der Laptop schläft, wird beim nächsten Abruf abgeholt."
      },
      help: {
        polling: "Slack verbinden: Nachrichten abrufen\n\n1. api.slack.com/apps › Create New App › From scratch. Nenne sie Munder Difflin und wähle deinen Arbeitsbereich.\n2. OAuth & Permissions › Bot Token Scopes: füge channels:history, groups:history, chat:write und files:read hinzu. Installiere die App in deinem Arbeitsbereich.\n3. Kopiere das Bot User OAuth Token (xoxb) hier ins Feld Bot-Token und die Kanal-ID in Kanal.\n4. Lade den Bot in diesen Kanal ein: /invite @MunderDifflin\n5. Drück Verbindung testen, dann Einschalten. Keine Event Subscriptions, keine Request URL.",
        socket: "Slack verbinden: verbunden bleiben\n\n1. api.slack.com/apps › Create New App › From scratch. Nenne sie Munder Difflin und wähle deinen Arbeitsbereich.\n2. OAuth & Permissions › Bot Token Scopes: füge channels:history, groups:history, chat:write und files:read hinzu. Installiere die App in deinem Arbeitsbereich und kopiere das Bot User OAuth Token (xoxb) hier in Bot-Token.\n3. Socket Mode › Enable Socket Mode. Basic Information › App Level Tokens › Generate, Scope connections:write. Kopiere das Token (xapp) hier in App-Token.\n4. Event Subscriptions › Enable Events › Subscribe to bot events: füge message.channels und message.groups hinzu. Eine Request URL ist nicht nötig. Speichere und installiere neu, falls Slack danach fragt.\n5. Lade den Bot in den Kanal ein: /invite @MunderDifflin, trag die Kanal-ID in Kanal ein, drück Verbindung testen, dann Einschalten.",
        webhook: "Slack verbinden: Slack ruft das Büro auf\n\n1. api.slack.com/apps › Create New App › From scratch. Nenne sie Munder Difflin und wähle deinen Arbeitsbereich.\n2. Basic Information › Signing Secret: kopiere es hier ins Feld Signing Secret.\n3. OAuth & Permissions › Bot Token Scopes: füge chat:write, channels:history und groups:history hinzu. Installiere die App in deinem Arbeitsbereich und kopiere dann das Bot User OAuth Token (xoxb) hier ins Feld Bot-Token.\n4. Drück unten auf Starten, um den Webhook zu starten und deine Request URL zu bekommen.\n5. Event Subscriptions › Enable Events › Request URL: füge die Request URL von hier ein und warte auf Slacks grünen Haken.\n6. Event Subscriptions › Subscribe to bot events: füge message.channels und message.groups hinzu.\n7. Event Subscriptions › Subscribe to events on behalf of users (füge vorher die passenden User-Token-Scopes channels:history und groups:history hinzu, falls Slack danach fragt): füge message.channels und message.groups hinzu.\n8. Save Changes, installiere neu, falls Slack dazu auffordert, und lade dann den Bot in deinen Kanal ein: /invite @MunderDifflin\n\nDie Request URL ändert sich bei jedem Start, füge sie also nach einem Neustart erneut ein."
      },
      socket: {
        label: "Verbunden bleiben",
        hint: "Sofort. Zwei Tokens, keine öffentliche URL. Ein Nachhol-Abruf deckt Ausfälle ab.",
        foot: "Das Büro hält eine Verbindung zu Slack offen und hört jede Nachricht sofort. Während der Laptop schläft, kommt nichts an; der Nachhol-Abruf holt das danach nach."
      },
      webhook: {
        label: "Slack das Büro aufrufen lassen",
        hint: "Für Fortgeschrittene. Braucht ein Signing Secret, einen Port und einen Tunnel. Was während eines Ausfalls ankommt, geht verloren."
      },
      botTokenHint: "Slack-App › OAuth & Permissions › Bot User OAuth Token",
      appToken: "App-Token",
      appTokenHint: "Slack-App › Basic Information › App Level Tokens, Scope connections:write",
      checkEvery: "Abrufintervall",
      checkEveryHint: "Wie oft das Büro Slack nach neuen Nachrichten fragt",
      catchupEvery: "Nachholintervall",
      catchupEveryHint: "Holt nach, was ankam, während die Verbindung unterbrochen war",
      tempCwd: "Aushilfen arbeiten in",
      tempCwdPlaceholder: "Ordner des neuesten Agenten",
      tempCwdHint: "Der Ordner, den eine Aushilfe für jede Slack-Anfrage öffnet.",
      choose: "Auswählen",
      turnOn: "Einschalten",
      turnOff: "Ausschalten",
      onBtn: "An",
      saved: "gespeichert",
      on: "an",
      startFailed: "Start fehlgeschlagen",
      tunnelMissing: "gestartet, aber der Tunnel ist nicht verfügbar",
      stoppedForSwitch: "gestoppt; drück Einschalten für den neuen Weg",
      notYet: "noch nicht",
      secondsAgo: "vor {{n}} s",
      minutesAgo: "vor {{n}} Min.",
      inSeconds: "in {{n}} s",
      inMinutes: "in {{n}} Min.",
      off: "Aus",
      everySeconds: "{{n}} Sekunden",
      everyMinute: "1 Minute",
      everyMinutes: "{{n}} Minuten",
      everyHour: "1 Stunde",
      status: {
        polling: "Prüfe {{team}} als @{{bot}}, letzter Abruf {{ago}}, nächster {{next}}",
        socket: "Verbunden mit {{team}} als @{{bot}}, Socket {{ago}} aufgefrischt",
        catchup: "letzter Nachhol-Abruf {{ago}}",
        reconnecting: "Verbindung zu Slack wird wiederhergestellt"
      }
    },
    proactive: {
      label: "Selbstständig in Slack posten",
      offHint: "Aus. Das Büro antwortet nur in einem Thread, den schon jemand gestartet hat.",
      onHint: "An. Das Büro darf auch von sich aus zuerst posten und schickt ein kurzes „verstanden“, sobald eine Anfrage ankommt.",
      what: "Das betrifft keine Antworten auf Arbeit, die aus Slack geschickt wurde. Die gehen immer in ihren eigenen Thread zurück."
    },
    diag: {
      test: "Verbindung testen",
      testing: "Wird getestet…",
      noToken: "Füge oben das Bot-Token ein und drück dann Verbindung testen. Das prüft das Token und findet deine Kanäle; gespeichert wird nichts.",
      missing: "Fehlt noch: {{fields}}.",
      authFail: "Slack hat das Token abgelehnt: {{error}}",
      ok: "Verbunden mit {{team}} als @{{bot}}.",
      socketOk: "Der Socket öffnet sich.",
      socketFail: "Der Socket hat sich nicht geöffnet: {{error}}"
    },
    channelPick: {
      label: "Kanal",
      one: "Verwende #{{name}}. Es ist der einzige Kanal, in dem der Bot ist.",
      choose: "Der Bot ist in {{n}} Kanälen. Wähle den, den er beobachten soll:",
      none: "Der Bot ist noch in keinem Kanal. Führe in Slack /invite @{{bot}} in dem Kanal aus, den er beobachten soll, und drück dann erneut Verbindung testen.",
      needScope: "Diese App kann keine Kanäle auflisten, daher muss die ID eingetippt werden. Füge in deiner Slack-App die Scopes channels:read und groups:read hinzu und installiere sie neu, dann füllt sich das Feld von selbst.",
      error: "Die Kanäle konnten nicht aufgelistet werden: {{error}}. Gib stattdessen die ID ein.",
      anyChannel: "Jeder Kanal, in dem der Bot ist. Mit „Verbunden bleiben“ hört das Büro jeden Kanal in Echtzeit, eine ID ist also nicht nötig.",
      catchupNeedsChannel: "Wähle einen Kanal, wenn du auch den Nachhol-Abruf willst. Ohne Kanal werden Nachrichten, die ankommen, während der Laptop schläft, danach nicht abgeholt.",
      manual: "Kanal-ID",
      manualHint: "Überschreibt die Auswahl oben. Leer bedeutet: Auswahl verwenden.",
      privateTag: "privat"
    },
    advanced: {
      show: "Erweitert",
      hide: "Erweitert",
      hint: "Der Zugangsweg, wer eine Anfrage bearbeitet, Zeiten und Posten."
    },
    saveBtn: "Speichern",
    scopes: {
      needs: "Benötigt diese Scopes",
      where: "Slack-App › OAuth & Permissions › Bot Token Scopes. Füge sie hinzu, installiere die App neu in deinem Arbeitsbereich und füge dann das Token ein.",
      appNeeds: "Das App-Token braucht {{scope}}, aus Basic Information › App Level Tokens.",
      allGranted: "Dieses Token hat alle nötigen Scopes.",
      missing: "Diesem Token fehlen {{scopes}}. Füge sie in deiner Slack-App hinzu, installiere neu und füge das Token erneut ein.",
      unknown: "Slack hat nicht angegeben, welche Scopes dieses Token hat. Prüf die Liste oben also von Hand."
    },
    boundPort: "Lauscht auf Port {{port}}.",
    boundPortMoved: "Port {{from}} war belegt, daher lauscht diese Sitzung auf {{port}}. Ein lokaler Aufrufer muss {{port}} verwenden. Der gespeicherte Port bleibt unverändert."
  },
  voice: {
    groqKey: "Groq-API-Schlüssel",
    groqPlaceholder: "gsk_... (kostenlosen Schlüssel auf console.groq.com holen)",
    model: "Modell",
    fast: "whisper-large-v3-turbo (schnell)",
    accurate: "whisper-large-v3 (genau)",
    freeFlowHint: "Zwei Wege zum Diktieren: Klick auf den Mikrofon-Button über Senden im Warteschlangen-Editor (klicken zum Aufnehmen, erneut klicken zum Transkribieren), oder halte beim Ansehen des Terminals eines beliebigen Agenten Option (⌥) gedrückt, um zu sprechen, und lass los zum Transkribieren. So oder so landet der Text im Entwurf des Editors, damit du ihn vor dem Senden prüfen kannst. macOS fragt beim ersten Aufnehmen nach der Mikrofonberechtigung.",
    realtime: "{{godName}} in Echtzeit",
    voiceChat: "Sprachchat mit {{godName}}",
    voiceChatDesc: "Sprich in Echtzeit mit dem Orchestrator. Schalte den Sprachchat im Tab von {{godName}} ein; hier wählst du, welches Mikrofon und welchen Lautsprecher die Sprachschleife nutzt.",
    openaiKey: "OpenAI-API-Schlüssel · Stimme",
    openaiKeyDesc1: "Das Gespräch mit {{godName}} läuft über die Realtime API von OpenAI: Sprache rein, Sprache raus, über eine Live-Verbindung zu {{model}}. Das ist ein anderer Dienst als das Claude-Abo, mit dem deine Agenten laufen, und braucht daher einen eigenen OpenAI-API-Schlüssel.",
    openaiKeyDesc2: "Füge ihn einmal unten ein. Er wird auf diesem Rechner verschlüsselt und nie wieder angezeigt. Jede Sprachsitzung erzeugt daraus ihr eigenes kurzlebiges Token, und der Schlüssel selbst verlässt nie deinen Computer. Es ist derselbe OpenAI-Schlüssel wie unter Agenten & Modelle; es reicht, ihn an einer der beiden Stellen zu setzen.",
    keyPlaceholderSaved: "Schlüssel gespeichert: neuen einfügen, um ihn zu ersetzen",
    save: "Speichern",
    keySaved: "Schlüssel gespeichert, „Sprechen“ ist bereit. Starte es über die Karte von {{godName}}.",
    noKey: "Noch kein Schlüssel. „Sprechen“ bleibt deaktiviert, bis einer gespeichert ist.",
    keySavedNote: "Schlüssel gespeichert, „Sprechen“ ist bereit.",
    couldNotSave: "Der Schlüssel konnte nicht gespeichert werden.",
    idleDisconnect: "Bei Inaktivität automatisch trennen",
    "30s": "30 Sekunden",
    "1m": "1 Minute",
    "2m": "2 Minuten",
    "3m": "3 Minuten",
    "5m": "5 Minuten",
    "10m": "10 Minuten",
    never: "Aus (nie)",
    idleDisconnectDesc: "Wie lange die Sprachsitzung ohne Sprechen offen bleibt, bevor sie sich automatisch schließt. Das Ausgabenlimit stoppt eine ausufernde Sitzung auch dann, wenn das hier aus ist.",
    title: "Stimme des Orchestrators"
  },
  saved: "Gespeichert",
  saving: "Wird gespeichert…",
  unsavedChanges: "ungespeicherte Änderungen",
  unsavedWarning: "Du hast ungespeicherte Einstellungen. Trotzdem schließen und sie verwerfen?",
  worktrees: {
    title: "Worktrees",
    refresh: "Aktualisieren",
    desc: "Jeder isolierte Agent und jede Aushilfe arbeitet in einer eigenen Kopie des Projekts. Die App entfernt eine Kopie, sobald ihre Arbeit übernommen ist, und behält eine, in der ein abgestürzter Agent ungespeicherte Arbeit hinterlassen hat. Die übrigen bleiben hier und belegen Speicherplatz, bis du sie löschst.",
    loading: "Festplatte wird durchsucht",
    empty: "Keine Worktrees auf der Festplatte.",
    totalOne: "1 Ordner",
    totalMany: "{{count}} Ordner",
    totalSize: "{{size}} insgesamt",
    totalSoFar: "{{size}} bisher, {{done}} von {{count}} gemessen",
    measuring: "wird gemessen",
    checking: "Inhalt wird geprüft",
    detached: "kein Branch",
    ageToday: "heute erstellt",
    ageOne: "1 Tag alt",
    ageMany: "{{count}} Tage alt",
    live: "Hier läuft ein Agent",
    liveHint: "In diesem Ordner läuft ein Agent. Stoppe zuerst den Agenten.",
    notWorktree: "Kein Worktree eines Projekts. Entferne ihn von Hand, wenn du ihn nicht brauchst.",
    notWorktreeHint: "Die App löscht nur Worktrees, die sie an Git zurückgeben kann.",
    clean: "Nichts ungespeichert",
    unknown: "Inhalt konnte nicht gelesen werden",
    uncommittedOne: "1 nicht committete Datei",
    uncommittedMany: "{{count}} nicht committete Dateien",
    notInBaseOne: "1 Commit nicht in {{base}}",
    notInBaseMany: "{{count}} Commits nicht in {{base}}",
    onlyHereOne: "1 Commit auf keinem anderen Branch",
    onlyHereMany: "{{count}} Commits auf keinem anderen Branch",
    "delete": "Löschen",
    deleting: "Wird gelöscht",
    deleteFolder: "Ordner löschen",
    deleteAnyway: "Trotzdem löschen",
    keep: "Behalten",
    confirmClean: "In diesem Ordner ist nichts ungespeichert. Löschen?",
    confirmUnread: "Die App hat diesen Ordner noch nicht fertig gelesen. Wenn er Arbeit enthält, wirst du noch einmal gefragt.",
    confirmUnknown: "Die App konnte nicht lesen, was dieser Ordner enthält. Alles, was darin nicht committet ist, geht endgültig verloren.",
    loseOne: "1 nicht committete Datei geht endgültig verloren.",
    loseMany: "{{count}} nicht committete Dateien gehen endgültig verloren.",
    keepOne: "1 nicht gemergter Commit bleibt auf dem Branch {{branch}}. Nur der Ordner wird gelöscht.",
    keepMany: "{{count}} nicht gemergte Commits bleiben auf dem Branch {{branch}}. Nur der Ordner wird gelöscht.",
    refused: {
      gitFailed: "Git hat ihn nicht entfernt: {{error}}",
      notOurs: "Diesen Ordner darf die App nicht löschen."
    }
  },
  transcribe: {
    title: "Diktat und Meetings, auf diesem Rechner",
    blurb: "Push-to-Talk im Eingabefeld, ein Klick auf Stapler für ein Meeting und Diktat in jede App. Der Text entsteht hier; nichts verlässt den Rechner, außer du wählst Groq.",
    dictationUses: "Diktat nutzt",
    meetingsUse: "Meetings nutzen",
    engine: "Engine",
    engineAuto: "Automatisch (empfohlen)",
    engineApple: "Apple, auf dem Gerät",
    engineWhisper: "Whisper, mitgeliefert",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq (Cloud, braucht deinen Schlüssel)",
    engineNone: "Noch nichts",
    needsMac26: "braucht macOS 26",
    needsMoonshine: "unten herunterladen",
    needsGroqKey: "unten einen Schlüssel hinzufügen",
    engineHint: "Automatisch nutzt für das Diktat Moonshine Medium, sobald es heruntergeladen ist, dann Whisper mit dem besten Modell auf diesem Rechner, dann Groq, falls du einen Schlüssel hinzugefügt hast. Meetings nutzen Whisper. Ist nichts davon da, ist das Diktat aus. Apples Engine wird nur verwendet, wenn du sie auswählst.",
    model: "Modell",
    modelBase: "Base (mitgeliefert)",
    modelBaseDesc: "60 MB, wird mit der App geliefert. Etwa 97 % der Wörter richtig bei klarem Diktat, Text innerhalb einer halben Sekunde.",
    modelSmall: "Small (Download)",
    modelSmallDesc: "190 MB. Etwa 99 % der Wörter richtig, unter einer Sekunde.",
    modelTurbo: "Large v3 Turbo (Download)",
    modelTurboDesc: "574 MB. Etwa 99 % der Wörter richtig. Langsamer: etwa 2 Sekunden vom Loslassen bis zum Text auf einem M1 Mac und etwa 750 MB Arbeitsspeicher, solange es läuft.",
    modelMoonshine: "Moonshine Medium (Download)",
    modelMoonshineDesc: "269 MB. Nur Englisch, für das Diktat. Schnell: etwa 1 Sekunde vom Loslassen bis zum Text bei einem 6 Sekunden langen Satz auf einem M1 Mac und etwa 900 MB Arbeitsspeicher, solange es läuft. Deine eigenen Wörter erreichen es als Schlüsselbegriffe.",
    inUse: "Aktiv",
    use: "Verwenden",
    download: "Herunterladen",
    downloading: "Wird heruntergeladen",
    downloadingPct: "Wird heruntergeladen, {{pct}} %",
    downloadFailed: "Download fehlgeschlagen: {{error}}",
    downloadCancel: "Abbrechen",
    downloadNotFound: "Dieses Modell liegt noch nicht auf unserem Downloadserver. Auf diesem Computer ist alles in Ordnung. Versuche es nach dem nächsten Update erneut.",
    downloadNetwork: "Der Downloadserver war nicht erreichbar. Prüfe die Verbindung und versuche es erneut.",
    downloadStalled: "Der Server hat 30 Sekunden lang keine Daten gesendet, deshalb wurde der Download gestoppt. Drücke Herunterladen, um dort weiterzumachen, wo er aufgehört hat.",
    downloadCancelled: "Download abgebrochen. Drücke Herunterladen, um dort weiterzumachen, wo er aufgehört hat.",
    downloadDiskFull: "Die Festplatte ist voll. Gib etwa {{size}} MB frei und versuche es erneut.",
    downloadNoPermission: "Die App darf nicht in ihren Modellordner schreiben: {{folder}}",
    downloadChecksum: "Die empfangene Datei war nicht das erwartete Modell und wurde gelöscht. Versuche es erneut.",
    downloadShort: "Der Download endete, bevor die ganze Datei angekommen war. Drücke Herunterladen, um dort weiterzumachen, wo er aufgehört hat.",
    downloadBusy: "Gerade wird ein anderes Modell heruntergeladen. Warte, bis es fertig ist, oder brich es zuerst ab.",
    anyApp: "In jede App diktieren",
    anyAppDesc: "Halte in einer beliebigen App die Taste gedrückt, sprich, lass los: Der Text wird dort eingetippt, wo dein Cursor steht. Braucht Mikrofon und Bedienungshilfen.",
    anyAppReasonWayland: "Diktat in jede App braucht in dieser Version unter Linux X11. Dies ist eine Wayland-Sitzung.",
    anyAppReasonNoHelper: "Der Tastenhelfer für diese Plattform ist in diesem Build nicht enthalten.",
    anyAppReasonFloor: "Diktat in jede App wird von der Hauptetage aktiviert.",
    anyAppEngineFile: "Nutzt hier {{engine}}: Die Wörter kommen, nachdem du die Taste losgelassen hast.",
    pushToTalkKey: "Push-to-Talk-Taste",
    pushToTalkHint: "Halte sie in einer beliebigen App gedrückt, während du sprichst. Option allein startet nach einer Drittelsekunde, damit Kurzbefehle mit Option weiter funktionieren.",
    permMic: "Mikrofon",
    permAccessibility: "Bedienungshilfen",
    granted: "erteilt",
    notGranted: "nicht erteilt",
    allow: "Erlauben",
    openSystemSettings: "Systemeinstellungen öffnen",
    meetingSystemAudio: "Auch die andere Seite von Anrufen aufnehmen",
    meetingSystemAudioDesc: "Ein Meeting nimmt neben deinem Mikrofon auf, was der Rechner abspielt, und im Transkript steht „Du“ und „Gegenüber“. Aus: nur dein Mikrofon, wie bisher.",
    sysAudioScreen: "Bildschirmaufnahme",
    sysAudioMacTooOld: "Braucht macOS 13 oder neuer; dieser Mac nimmt nur dein Mikrofon auf.",
    sysAudioNoHelper: "Der Aufnahmehelfer ist in diesem Build nicht enthalten; Meetings nehmen nur dein Mikrofon auf.",
    sysAudioWindowsReady: "Bereit: Windows gibt der App, was abgespielt wird, keine Freigabe nötig.",
    sysAudioMonitorFound: "Monitor gefunden: {{name}}",
    sysAudioNoMonitor: "Keine Systemaudioquelle auf diesem Rechner: PulseAudio oder PipeWire bietet keinen Monitor der Ausgabe an. X11 oder Wayland macht keinen Unterschied.",
    sysAudioUnavailable: "Auf dieser Plattform nicht verfügbar; Meetings nehmen nur dein Mikrofon auf.",
    meetingKey: "Meeting starten oder stoppen",
    meetingKeyHint: "Ein Druck irgendwo auf diesem Rechner startet ein Stapler-Meeting, ein zweiter Druck stoppt es.",
    meetingKeyArmed: "Aktiv: {{key}}",
    meetingKeyFloor: "Von der Hauptetage aktiviert.",
    meetingKeyNoHelper: "Der Tastenhelfer ist in diesem Build nicht enthalten; die Tastenkombination bewirkt hier nichts.",
    meetingKeyOldHelper: "Der Tastenhelfer in diesem Build ist zu alt für die Tastenkombination; baue ihn neu.",
    meetingKeyBad: "Keine gültige Tastenkombination: eine Sondertaste plus eine Taste oder eine F-Taste allein.",
    meetingKeyRefused: "{{os}} hat {{key}} abgelehnt: Eine andere App belegt diese Tastenkombination. Wähle eine andere.",
    meetingKeyFailed: "Der Tastenhelfer ist nicht gestartet: {{detail}}",
    meetingKeySame: "{{key}} ist die Push-to-Talk-Taste. Wähle eine andere.",
    meetingKeyWayland: "Globale Tasten brauchen in dieser Version unter Linux X11. Dies ist eine Wayland-Sitzung, daher bewirkt die Tastenkombination nichts; ein Klick auf den Puck startet trotzdem ein Meeting.",
    captureKey: "Screenshots in den Stapler aufnehmen",
    captureKeyHint: "Ein Druck irgendwo öffnet den Aufnahmerahmen mit dem Puck; ein zweiter Druck macht das Bild, und es kommt zur Karte. Bis zu 8 pro Senden.",
    chordCustom: "Eigene: {{chord}}",
    chordDefault: "(Standard)",
    captureKeyNeedsHelper: "{{key}} braucht auf dieser Plattform den nächsten Build des Tastenhelfers; bis dahin bewirkt die Tastenkombination nichts. Die Schaltfläche Screenshot am Puck funktioniert.",
    captureKeyMeeting: "{{key}} startet und stoppt Meetings. Wähle eine andere.",
    captureKeyWayland: "Globale Tasten brauchen in dieser Version unter Linux X11. Dies ist eine Wayland-Sitzung, daher bewirkt die Tastenkombination nichts; die Schaltfläche Screenshot am Puck funktioniert weiterhin.",
    testPaste: "Einfügen testen",
    vocabulary: "Eingebauter Wortschatz",
    vocabularyDesc: "{{count}} Namen, die in der Tech-Welt fallen, damit Anthropic, Kubernetes und ARR richtig geschrieben herauskommen.",
    customWords: "Deine Wörter",
    customWordsPlaceholder: "Eins pro Zeile: deine Firma, dein Produkt, Namen von Personen, die Abkürzungen, die du verwendest",
    wordsCount: "{{total}} Wörter erreichen die Engine ({{custom}} von dir). Whisper behält die ersten {{whisper}}; Apples Engine nimmt alle.",
    saved: "Gespeichert",
    chordHold: "{{key}} allein halten   {{words}}",
    dictationSounds: "Start- und Stopptöne",
    dictationSoundsDesc: "Ein leiser Ton, wenn das Diktat zuzuhören beginnt und wenn es aufhört.",
    groqTitle: "GROQ-API für das Diktat",
    dictationSwitch: "Diktat",
    dictationSwitchDesc: "Aus: nirgends Diktat. Das Halten der Taste, die Mikrofonknöpfe und „Nachricht aufnehmen“ im Stapler bewirken nichts. Meetings und Screenshots funktionieren weiter.",
    nothingCanTranscribe: "Nichts hier kann Sprache in Text umwandeln, daher ist das Diktat aus. Lade unten ein Modell herunter oder füge einen Groq-Schlüssel hinzu.",
    suggestSmall: "Höhere Genauigkeit: Lade das 190-MB-Modell herunter.",
    suggestClose: "Schließen",
    warming: "Whisper wird vorbereitet. Der erste Start nach einem Update dauert etwa eine Minute, spätere Starts eine Sekunde.",
    modelHint: "Automatisch nutzt das beste Modell auf diesem Rechner: Large v3 Turbo, sobald es heruntergeladen ist, sonst Small, falls du es heruntergeladen hast, sonst Base. Drücke Verwenden, um selbst eines auszuwählen.",
    modelMissing: "Nicht auf diesem Rechner",
    whisperWith: "Whisper, {{model}}"
  },
  frame: {
    about: "Was ist das?",
    aboutField: "Über {{name}}",
    partlySaved: "Gespeichert, bis auf eine Änderung: {{error}}",
    onSave: "Wird gespeichert, wenn du Speichern drückst.",
    done: "Fertig"
  },
  accounts: {
    cancel: "Abbrechen",
    title: "Deine Konten",
    summary_one: "{{n}} verbunden",
    summary_other: "{{n}} verbunden",
    intro: "Deine eigenen Konten bei anderen Diensten. Du meldest dich auf der Seite des Dienstes in deinem Browser an; Agenten sehen nie dein Passwort.",
    info: "Anmeldedaten verwahrt Nango, ein Dienst in den USA, nie dieser Computer. Ein Agent bekommt über die App kurzzeitigen Zugriff und sieht die Anmeldedaten selbst nie.",
    browser: "Agenten können sich nicht in deinem Namen bei Websites anmelden. Verbinde stattdessen ein Konto.",
    provider: {
      calendar: "Termine in deinen Kalendern lesen, hinzufügen, ändern und löschen.",
      drive: "Die Dateien lesen, ändern und löschen, die deine Agenten erstellen. Deine anderen Dateien sehen sie nicht.",
      gmailName: "Gmail",
      gmail: "E-Mails von deiner Gmail-Adresse senden. Deine Agenten können deine E-Mails nicht lesen."
    },
    row: {
      connected: "Verbunden {{when}} · genutzt von {{names}}",
      unused: "Verbunden {{when}} · noch von keinem Agenten genutzt",
      connectedOnly: "Verbunden {{when}}",
      connectedAfter: "verbunden {{when}} · genutzt von {{names}}",
      unusedAfter: "verbunden {{when}} · noch von keinem Agenten genutzt",
      connectedOnlyAfter: "verbunden {{when}}"
    },
    chip: {
      connected: "Verbunden",
      reconnect: "Neu verbinden",
      paused: "Pausiert",
      notConnected: "Nicht verbunden",
      opening: "Wird geöffnet",
      waiting: "Wartet",
      disconnecting: "Wird getrennt",
      later: "Später"
    },
    connectBtn: "Verbinden",
    disconnectBtn: "Trennen",
    reconnectBtn: "Neu verbinden",
    openAgain: "Seite erneut öffnen",
    tryAgain: "Erneut versuchen",
    seePro: "Pro ansehen",
    waiting: "Schließ den Vorgang in deinem Browser ab. Diese Zeile aktualisiert sich, wenn du zurückkommst.",
    connectedToast: "{{provider}} ist verbunden. Schalte es für die Agenten ein, die es nutzen sollen.",
    expired: "Die Anmeldeseite ist abgelaufen. Verbinde erneut, um eine neue zu bekommen.",
    startFailedTitle: "Die Verbindung konnte nicht gestartet werden.",
    startFailed: "Versuche es in einer Minute erneut.",
    broken: "Google akzeptiert diese Verbindung nicht mehr. Sie funktioniert für {{names}} erst wieder, wenn du sie neu verbindest.",
    brokenNoAgent: "Google akzeptiert diese Verbindung nicht mehr. Sie funktioniert für keinen Agenten, bis du sie neu verbindest.",
    fullTitle: "Vorerst keine Verbindungen mehr frei.",
    full: "Wir können gerade keine neuen Verbindungen hinzufügen. Deine bestehenden funktionieren weiter. Versuche es später erneut.",
    offlineTitle: "Offline.",
    offline: "Dieser Computer ist offline. Stand: {{time}}. Verbinde, sobald du wieder online bist.",
    offlineNoList: "Dieser Computer ist offline. Verbinde, sobald du wieder online bist.",
    loadFailedTitle: "Deine Verbindungen konnten nicht geladen werden.",
    loadFailed: "Deine Verbindungen sind nicht betroffen. Agenten, die sie nutzen, arbeiten weiter.",
    pausedTitle: "Verbindungen sind pausiert.",
    paused: "Sie gehören zu Pro, und dein Pro ist abgelaufen. Sie funktionieren gerade nicht. Hol dir Pro innerhalb von 30 Tagen wieder, um sie zu behalten; danach werden sie gelöscht.",
    disconnect: {
      title: "{{provider}} trennen?",
      stops: "{{provider}} funktioniert nicht mehr für {{names}}.",
      stopsAll: "{{provider}} funktioniert für keinen Agenten mehr, weder auf diesem Mac noch in deinem Cloud Office.",
      deleted: "Unser Zugriff auf dein Konto wird gelöscht. Du kannst jederzeit wieder verbinden.",
      deletedWith: "Unser Zugriff auf {{account}} wird gelöscht. Du kannst jederzeit wieder verbinden."
    },
    disconnectedToast: "{{provider}} ist getrennt.",
    notDisconnectedTitle: "Nicht getrennt.",
    notDisconnected: "{{provider}} ist noch verbunden. Versuche es erneut.",
    free: "Verbindungen gehören zu Pro.",
    confirm: {
      title: "Diesen Computer bestätigen",
      making: "Code wird erstellt.",
      body: "Um deine Konten zu verbinden, bestätige diesen Computer auf {{console}}. Gib dort diesen Code ein:",
      bodyOpen: "Gib diesen Code auf der geöffneten Seite ein:",
      goodFor: "10 Minuten gültig.",
      shows: "Die Seite zeigt diesen Computer als {{computer}}, Schlüssel {{eight}}.",
      showsKeyOnly: "Die Seite zeigt den Schlüssel dieses Computers als {{eight}}.",
      open: "Seite öffnen",
      openAgain: "Seite erneut öffnen",
      waiting: "Warte auf deine Bestätigung auf der Seite.",
      ranOut: "Dieser Code ist nach 10 Minuten abgelaufen.",
      refused: "Die Seite hat diesen Computer nicht bestätigt. Es wurde nichts geändert.",
      crowded: "Eine andere Anfrage für diesen Computer kam dazwischen.",
      notConfirmed: "Nicht bestätigt.",
      noCode: "Noch kein Code.",
      elsewhere: "In einem anderen Fenster dieser App wartet bereits ein Code. Schließ den Vorgang dort ab oder schließ das Fenster und versuche es erneut.",
      unreachable: "{{console}} war nicht erreichbar, daher konnte kein Code erstellt werden. Prüfe deine Internetverbindung und versuche es erneut.",
      unknownLicence: "{{console}} kennt die Lizenz auf diesem Computer nicht, daher konnte kein Code erstellt werden. Prüfe, ob es die Lizenz aus deinem Konto ist, und versuche es dann erneut.",
      otherComputer: "Auf {{console}} liegt deine Lizenz auf einem anderen Computer, daher konnte hier kein Code erstellt werden. Übertrage deine Lizenz auf {{console}} auf diesen Computer und versuche es dann erneut.",
      turnedDown: "{{console}} hat geantwortet, aber keinen Code für diesen Computer erstellt. Versuche es in ein paar Minuten erneut. Wenn es wieder passiert, schreib an support@harnessmd.com.",
      openFailed: "Die Seite hat sich nicht geöffnet. Versuche es erneut.",
      startAgain: "Neu beginnen",
      done: "Dieser Computer ist auf {{console}} bestätigt."
    },
    key: {
      unreadableTitle: "Der Verbindungsschlüssel dieses Computers kann nicht gelesen werden.",
      unreadable: "Deine Verbindungen sind nicht gelöscht. Falls dein Computer gefragt hat, ob Munder Difflin den Schlüsselbund nutzen darf, erlaube es und versuche es erneut.",
      startOver: "Auf diesem Computer neu beginnen",
      startOverHint: "Erstellt einen neuen Schlüssel für diesen Computer. Du bestätigst ihn auf {{console}} und musst deine Lizenz eventuell zuerst dorthin übertragen.",
      askTitle: "Auf diesem Computer neu beginnen?",
      ask: "Dadurch wird ein neuer Verbindungsschlüssel für diesen Computer erstellt. Deine Verbindungen werden nicht gelöscht. Du bestätigst den neuen Schlüssel auf {{console}} und musst deine Lizenz eventuell dorthin übertragen, bevor er akzeptiert wird.",
      startingOverWord: "Neuer Schlüssel für diesen Computer wird erstellt.",
      startingOver: "Das kann einen Moment dauern.",
      startOverYes: "Neu beginnen"
    },
    unavailable: {
      word: "Konten nicht verfügbar",
      text: "Der Kontodienst antwortet gerade nicht. Dieser Computer ist weiterhin bestätigt, und deine Verbindungen funktionieren weiter.",
      textUnknown: "Der Kontodienst antwortet gerade nicht, daher können deine Konten nicht aufgelistet werden. Deine Verbindungen funktionieren weiter.",
      stillWord: "Weiterhin nicht verfügbar",
      still: "Um {{time}} erneut versucht. Der Kontodienst antwortet weiterhin nicht."
    },
    trying: "Neuer Versuch",
    triedAt: "Um {{time}} erneut versucht."
  },
  conn: {
    answeredBy: "Beantwortet von",
    appliesOnSave: "Gilt, sobald du Speichern drückst.",
    state: {
      connected: "Verbunden",
      needs: "Braucht {{fields}}",
      notConnected: "Nicht verbunden",
      off: "Aus",
      on: "An",
      listening: "Empfangsbereit",
      notListening: "Nicht empfangsbereit"
    },
    slack: {
      title: "Slack",
      info: "Nachrichten in deinem Slack-Kanal erreichen den Agenten, den du unten auswählst, und seine Antwort geht zurück in den Thread. {{godName}} antwortet, wenn kein Agent ausgewählt ist.",
      "switch": "Slack verwenden",
      field: {
        botToken: "Bot-Token",
        appToken: "App-Token",
        channelId: "Kanal-ID",
        signingSecret: "Signatur-Secret"
      },
      botTokenInfo: "Beginnt mit xoxb. Slack-App › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "Beginnt mit xapp. Slack-App › Basic Information › App Level Tokens, Scope connections:write. Damit kommen Nachrichten an, sobald sie gesendet werden.",
      channelInfo: "Die Kanäle, in denen geantwortet wird. Standard ist Alle Kanäle: jeder Kanal, in dem der Bot ist. Füge den Bot also in Slack zu einem Kanal hinzu, dann antwortet er dort. Um nur in manchen zu antworten, entferne das Häkchen bei Alle Kanäle und hake sie einzeln an; Verbindung testen listet sie auf. Auf eine Direktnachricht an den Bot wird immer geantwortet.",
      signingSecretInfo: "Slack-App › Basic Information › Signing Secret. Slack signiert damit jeden Aufruf an diesen Mac.",
      anyChannel: "Jeder Kanal, in dem der Bot ist",
      allChannels: "Alle Kanäle",
      pickChannels: "Einen oder mehrere Kanäle auswählen",
      channelsCount: "{{n}} Kanäle",
      listChannels: "Drücke Verbindung testen, um die Kanäle des Bots aufzulisten, oder gib IDs durch Kommas getrennt ein.",
      noneMeansAll: "Ist keiner angehakt, antwortet er in jedem Kanal, in dem der Bot ist.",
      answeredByInfo: "Wer Slack-Anfragen übernimmt. Nachrichten von Teammitgliedern gehen an denselben Agenten. Ist dieser Agent gestoppt, antwortet {{godName}}.",
      way: {
        socket: "Live: Nachrichten kommen an, sobald sie gesendet werden.",
        polling: "Prüft den Kanal jede Minute. Füge ein App-Token hinzu, um auf live umzustellen.",
        webhook: "Slack ruft eine öffentliche Adresse auf diesem Mac auf."
      },
      howTo: "So bekommst du diese Angaben",
      steps: "Am schnellsten: Erstelle die App aus dem Manifest.\n1. Drücke oben Manifest kopieren.\n2. api.slack.com/apps › Create New App › From a manifest. Wähle deinen Workspace, füge das Manifest ein, dann Next und Create.\n3. Install App › Install to Workspace › Allow. Kopiere das Bot User OAuth Token (xoxb) in Bot-Token.\n4. Basic Information › App Level Tokens › Generate Token and Scopes: Füge connections:write hinzu, dann Generate. Kopiere das Token (xapp) in App-Token. Regelmäßig prüfen braucht es nicht.\n5. Gib in Slack in jedem Kanal, in dem er antworten soll, /invite @{{handle}} ein. Man kann ihm auch direkt schreiben. Drücke Verbindung testen, dann Speichern.\n\nSlack führt dich stattdessen Schritt für Schritt? Füge bei „What it can respond to in Slack?“ die Bot-Events {{events}} hinzu.\n\nApp von Hand erstellt? Sie braucht die Bot-Scopes {{scopes}}. Automatisch und Live brauchen außerdem Socket Mode an, die Bot-Events {{events}} unter Event Subscriptions › Subscribe to bot events und App Home › Messages Tab an, mit erlaubten Nachrichten. Installiere die App nach jeder Änderung neu. Regelmäßig prüfen braucht keine Events.",
      wayLabel: "Verbindungsart",
      wayInfo: "Automatisch ist live, wenn ein App-Token vorhanden ist, und prüft sonst jede Minute. Live braucht die Bot-Events in deiner Slack-App; bis eine Nachricht live ankommt, prüft das Büro zusätzlich jede Minute. Die Felder unten richten sich nach der Art.",
      wayChoice: {
        auto: "Automatisch",
        socket: "Live (Socket-Modus)",
        polling: "Regelmäßig prüfen",
        webhook: "Slack ruft diesen Mac auf (Webhook)"
      },
      proactiveShort: "Updates posten, die nicht in Slack begonnen haben.",
      copyManifest: "Manifest kopieren",
      manifestCopied: "Kopiert",
      manifestInfo: "Richtet Berechtigungen, Events und Direktnachrichten der Slack-App mit einem einzigen Einfügen ein.",
      liveMissing: "Slack sendet diese nicht an die Live-Verbindung: {{events}}. Diese Nachrichten kommen trotzdem an, über die Prüfung jede Minute. Um sie sofort zu bekommen, füge sie in deiner Slack-App unter Event Subscriptions › Subscribe to bot events hinzu und installiere die App dann neu.",
      catchupOff: "Die Prüfung jede Minute ist aus, daher wird eine Nachricht, die während eines Verbindungsausfalls verpasst wurde, nicht nachgeholt: {{error}}"
    },
    webhook: {
      answeredByInfo: "Wer einen Webhook-Aufruf übernimmt, wenn der Webhook keinen eigenen Agenten nennt. Ist dieser Agent gestoppt, antwortet {{godName}}.",
      address: "Öffentliche Adresse",
      addressInfo: "Die gemeinsame öffentliche Basisadresse. Jeder Webhook hängt seine eigene ID daran an."
    },
    inbound: {
      title: "Eingehende Integrationen",
      info: "Erhalte einen öffentlichen, authentifizierten Webhook, den Tools im Internet aufrufen können. Jeder Webhook hat eine eigene Adresse und ein eigenes Secret, und was ankommt, geht an den Agenten, den du auswählst.",
      lead: "Erhalte einen öffentlichen, authentifizierten Webhook, den Tools im Internet aufrufen können.",
      defaultAgent: "Standard-Agent",
      add: "Neuen eingehenden Webhook hinzufügen",
      samples: "Oder starte mit einem Beispiel:",
      sampleBlank: "Leer",
      list: "Deine eingehenden Webhooks",
      form: {
        title: "Eingehenden Webhook hinzufügen",
        type: "Webhook-Typ",
        typeChoice: {
          custom: "Leer (beliebiges Tool)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "Akzeptierte Anfrage",
        acceptsInfo: "Ein JSON-Body, der gegen dieses Schema geprüft wird. Er muss ein Feld message haben; title, kind und from sind optional.",
        acceptsService: {
          github: "GitHubs eigene Event-Payload: Pull Requests, Issues und Kommentare.",
          linear: "Linears eigene Event-Payload: Issues und Kommentare.",
          telegram: "Telegrams Update-Payload: die Nachrichten, die Leute an deinen Bot senden."
        },
        badSchema: "Das Schema ist kein gültiges JSON.",
        auth: "Authentifizierung",
        authChoice: {
          header: "Secret in einem Header",
          bearer: "Bearer-Token",
          hmac: "Signierter Body (HMAC SHA-256)"
        },
        authService: {
          github: "GitHub signiert jede Zustellung mit dem Secret (X-Hub-Signature-256). Du fügst das Secret bei GitHub ein.",
          linear: "Linear signiert jede Zustellung mit seinem eigenen Signatur-Secret (Linear-Signature). Füge es ein, nachdem du den Webhook bei Linear erstellt hast.",
          telegram: "Telegram sendet das Secret in X-Telegram-Bot-Api-Secret-Token. Beim Speichern wird dein Bot damit registriert."
        },
        goesTo: "An welchen Agenten es geht",
        prompt: "Prompt, der jedem Event angefügt wird",
        afterSave: "Adresse und Secret erscheinen in der Liste, nachdem du Speichern gedrückt hast.",
        confirm: "Webhook hinzufügen"
      },
      changedByAgent: "Von einem Agenten geändert, bitte neu laden. Deine Webhook-Änderungen hier wurden nicht gespeichert.",
      reload: "Neu laden",
      creatingAddress: "Adresse wird erstellt…",
      addressFailed: "Die Adresse konnte nicht erstellt werden: {{error}}",
      addressTimedOut: "Die Adresse ist noch nicht erschienen. Prüfe deine Internetverbindung und versuche es erneut.",
      retry: "Erneut versuchen",
      deleteNamed: "{{name}} löschen",
      deleteConfirm: "Beim Speichern löschen",
      deleteOnSave: "Wird gelöscht, wenn du Speichern drückst.",
      undo: "Rückgängig",
      "delete": "Löschen",
      keep: "Behalten"
    }
  },
  integ: {
    howTo: "So verbindest du",
    saveFailed: "Webhooks konnten nicht gespeichert werden.",
    defaultAgent: "der Standard-Agent",
    more: "Mehr",
    guardrails: "Sicherheitsregeln zu jeder Nachricht hinzufügen",
    enabled: "{{name}} an",
    receiving: "Empfängt",
    paused: "Pausiert",
    urlInfo: "Füge sie beim Dienst ein. Sie ist öffentlich, und nur ein Aufrufer mit dem Secret kommt durch.",
    urlAfterSave: "Wird nach dem Speichern angezeigt",
    promptInfo: "Was der Agent mit jeder Nachricht von hier tun soll. Wird mit jeder Nachricht mitgesendet.",
    field: {
      name: "Name",
      description: "Beschreibung",
      prompt: "Anweisungen",
      url: "Adresse",
      secret: "Secret"
    },
    secretInfo: {
      custom: "Der Aufrufer sendet es im Header x-md-webhook-secret.",
      github: "Füge es bei GitHub in das Feld Secret des Webhooks ein.",
      linear: "Linear erstellt sein eigenes Signatur-Secret. Füge es hier ein, du findest es auf der Seite des Webhooks bei Linear."
    },
    promptPlaceholder: {
      custom: "Zum Beispiel: Diese kommen von unserem Support. Antworte mit einem Antwortentwurf.",
      github: "Zum Beispiel: Prüfe neue Pull Requests und kommentiere die Probleme, die du findest.",
      linear: "Zum Beispiel: Wenn ein Issue dem Agenten zugewiesen wird, fang damit an.",
      telegram: "Zum Beispiel: Beantworte Fragen zu unserem Produkt, kurz und knapp."
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub sendet Repository-Events (Pull Requests, Issues, Kommentare) an den Agenten, den du auswählst.",
      inboundOnly: "Events gehen an den Agenten. Antworten werden noch nicht an GitHub zurückgeschickt.",
      steps: "1. Drücke Verbinden, dann Speichern. Die Adresse erscheint hier.\n2. Auf GitHub: dein Repository › Settings › Webhooks › Add webhook.\n3. Payload URL: die Adresse von hier. Content type: application/json. Secret: das Secret von hier.\n4. Wähle die gewünschten Events, dann Add webhook. GitHub sendet zuerst einen Ping; der wird ignoriert."
    },
    linear: {
      title: "Linear",
      info: "Linear sendet Issue- und Kommentar-Events an den Agenten, den du auswählst.",
      inboundOnly: "Events gehen an den Agenten. Antworten werden noch nicht an Linear zurückgeschickt.",
      steps: "1. Drücke Verbinden, dann Speichern. Die Adresse erscheint hier.\n2. In Linear: Settings › API › Webhooks › New webhook. Füge die Adresse ein, wähle die Ressourcentypen und erstelle ihn.\n3. Kopiere das Signatur-Secret, das Linear für diesen Webhook anzeigt, hier in Secret und speichere erneut."
    },
    telegram: {
      title: "Telegram",
      info: "Nachrichten an deinen Telegram-Bot erreichen den Agenten, den du auswählst.",
      inboundOnly: "Nachrichten gehen an den Agenten. Antworten werden noch nicht an Telegram zurückgeschickt.",
      steps: "1. Schreib in Telegram an @BotFather: /newbot, dann folge den Schritten. Du bekommst ein Bot-Token.\n2. Drücke Verbinden, füge das Bot-Token ein und drücke Speichern. Die App teilt Telegram mit, wohin es Nachrichten senden soll.\n3. Schreib deinem Bot. Die Nachricht erreicht den Agenten.",
      botToken: "Bot-Token",
      botTokenInfo: "Von @BotFather. Wird beim Speichern einmal verwendet, um den Bot zu verbinden, und nicht gespeichert.",
      registerFailed: "Telegram hat den Bot nicht akzeptiert: {{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "Kundensupport",
      descriptionPlaceholder: "Was das aufruft, in ein paar Worten",
      promptPlaceholder: "Was der Agent mit jedem Aufruf tun soll"
    },
    list: {
      open: "Automatisierungen öffnen",
      same: "Das sind dieselben wie die Webhook-Automatisierungen unter Automatisierungen. Eine Änderung hier erscheint auch dort.",
      none: "Noch keine Webhooks.",
      to: "an {{name}}",
      edit: "Bearbeiten"
    }
  },
  keys: {
    providers: {
      title: "Schlüssel für KI-Anbieter",
      info: "Schlüssel für die Engines, die einen eigenen Schlüssel mitbringen: OpenCode, Crush, pi.dev und Qwen. Verschlüsselt gespeichert und nie wieder angezeigt; die Engine liest ihren Schlüssel, wenn der Agent startet. Claude Code und Codex nutzen ihre eigene Anmeldung.",
      summary: "{{n}} von {{total}} gesetzt"
    },
    envVar: "Agenten lesen ihn als {{name}}.",
    willSave: "Wird gespeichert, wenn du Speichern drückst.",
    willRemove: "Wird entfernt, wenn du Speichern drückst.",
    remove: "Entfernen",
    undo: "Rückgängig",
    live: "Laufende Agenten können einen Schlüssel oder ein Secret nutzen, sobald du es speicherst, ohne Neustart.",
    conn: {
      title: "Dienstverbindungen",
      info: "Die Dienste, die deine Agenten über die App erreichen, etwa Razorpay, Stripe oder GitHub. Jeder speichert seine Basis-URL, seine Anmeldeart (Header, Bearer, HTTP Basic, Query oder Präfix) und seinen Schlüssel, verschlüsselt und nie einem Agenten gezeigt. Bearbeiten legt all das fest, und Testen prüft den Schlüssel. Webhooks und Slack, die deine Agenten von außen erreichen, findest du unter Verbindungen.",
      summary: "{{n}} von {{total}} bereit",
      empty: "Noch keine Dienstverbindungen.",
      openAll: "Alle öffnen"
    },
    custom: {
      title: "Eigenes Secret hinzufügen",
      notConnection: "Die Verbindung {{id}} liest das nicht. Trag ihren Schlüssel in dieser Verbindung ein, unter Apps, die deine Agenten nutzen.",
      info: "Ein Name und ein Wert für alles, was ein Agent braucht, etwa ein Dienst-Token. Verschlüsselt auf diesem Rechner gespeichert und nie wieder angezeigt. Jeder Agent liest es als Umgebungsvariable mit diesem Namen. Die Apps, die deine Agenten nutzen, lesen diese nicht.",
      summary: "{{count}} gespeichert",
      name: "Name",
      value: "Wert",
      add: "Hinzufügen",
      willReplace: "Ersetzt den gespeicherten Wert, wenn du Speichern drückst.",
      problem: {
        shape: "Verwende nur Großbuchstaben, Ziffern und Unterstriche.",
        long: "Der Name darf höchstens 64 Zeichen lang sein.",
        reserved: "Diesen setzt die App selbst. Wähle einen anderen Namen.",
        empty: "Gib einen Namen ein."
      }
    }
  }
};
const commandCenter$5 = {
  title: "KOMMANDOZENTRALE",
  runsTheFloor: "{{name}} leitet die Etage",
  deliveryPaused: "pausiert",
  deliveryAuto: "auto",
  deliveryPausedTitle: "Nachrichten in der Warteschlange werden für ALLE Agenten auf der Etage zurückgehalten. Nichts geht verloren; sie werden zugestellt, wenn du das wieder einschaltest.",
  deliveryOnTitle: "Nachrichten in der Warteschlange werden allen Agenten automatisch zugestellt. Klicke, um die ganze Etage anzuhalten.",
  ideTitle: "IDE öffnen: Dateien im Arbeitsbereich des ausgewählten Agenten durchsuchen und bearbeiten und nicht committete Änderungen als Diff sehen.",
  ide: "IDE",
  tabs: {
    terminal: "terminal",
    floor: "monitor",
    tasks: "aufgaben",
    human: "frag mich",
    triggers: "trigger",
    history: "verlauf",
    memory: "gedächtnis",
    graph: "graph",
    activity: "aktivität",
    skills: "skills",
    workers: "aushilfen"
  },
  terminalFullscreen: "Das Terminal ist im Vollbild geöffnet. Drücke Esc, um es zurückzuholen.",
  noTerminal: "{{name}} hat kein laufendes Terminal.",
  dispatchViaMichael: "AUFTRAG: ÜBER {{godName}}",
  suggestedOwner: "VORGESCHLAGENER BEARBEITER",
  michaelDecides: "{{godName}} entscheidet",
  dispatchPlaceholder: "Beschreibe die Aufgabe… ({{godName}} zerlegt sie, schreibt die Karte und weist sie zu)",
  dispatch: "abschicken",
  sentToMichael: "an {{godName}} gesendet",
  sentToWithSuggestion: "an {{godName}} gesendet (Vorschlag: {{name}})",
  dispatchFailed: "fehlgeschlagen: {{error}}",
  dispatchSuggestion: "(Der Mensch schlägt dafür {{name}} ({{id}}) vor. Als Orchestrator entscheidest du.)",
  taskFromHuman: "Aufgabe vom Menschen",
  agents: "AGENTEN",
  godTag: " (Gott)",
  toolCalls: "{{count}} Tool-Aufrufe",
  rate: "rate",
  ctx: "ctx",
  contextTitle: "Kontextfenster: {{used}} von {{limit}} Tokens ({{pct}} %)",
  noStatusTick: "noch keine Statusmeldung",
  modelRestarts: "{{provider}}-Modell (startet den Agenten neu)",
  restartContinue: "neu starten & fortsetzen",
  restartContinueTitle: "{{name}} beenden und neu starten und dabei die aktuelle Unterhaltung fortsetzen. Behebt ein beschädigtes oder verstümmeltes Terminal, ohne den Kontext zu verlieren",
  restartOnLine: "neu starten",
  commandLineHint: "Die genaue Befehlszeile, die dieser Agent ausführt. Bearbeite sie und drücke neu starten, um damit zu starten.",
  engine: "Engine:",
  apply: "anwenden",
  confirmRestartEngine: "Dadurch wird {{name}} neu gestartet; eine Unterhaltung auf einer anderen Engine kann nicht fortgesetzt werden.",
  restartFailed: "Neustart fehlgeschlagen.",
  archived: "ARCHIVIERT ({{count}})",
  showClosed: "geschlossene Agenten anzeigen",
  hideClosed: "geschlossene Agenten ausblenden",
  reopen: "wieder öffnen",
  reopening: "wird wieder geöffnet…",
  reopenTitle: "diesen Agenten wieder öffnen: gleiche ID, gleicher Ordner, gleiches Gedächtnis, und seine letzte Sitzung wird fortgesetzt",
  reopenFailed: "Konnte nicht wieder geöffnet werden: {{error}}",
  alreadyOpen: "bereits offen",
  forgetTitle: "endgültig vergessen: entfernt diesen Agenten aus der Liste",
  directories: "VERZEICHNISSE",
  noRepos: "Keine registrierten Repos.",
  openInTerminal: "In Terminal.app öffnen",
  issues: "ISSUES",
  fetching: "wird abgerufen…",
  fetchIssues: "Issues abrufen",
  noRepoSelected: "Kein Repo ausgewählt.",
  fetchFailed: "Issues konnten nicht abgerufen werden.",
  noIssues: "Noch keine Issues abgerufen.",
  assign: "Zuweisen",
  textSearch: "TEXTSUCHE (Board, Aufgaben, Gedächtnis)",
  textSearchPlaceholder: "Exakten Text in den hive-Dateien finden…",
  nothingMatched: "Keine Treffer.",
  searchNoMatch: "Noch keine Treffer.",
  semanticSearch: "SEMANTISCHE SUCHE (MemPalace)",
  semanticPlaceholder: "Was weiß der hive über…",
  memoryFile: "GEDÄCHTNISDATEI",
  noMemory: "Noch keine Erinnerungen gespeichert.",
  activity: "AKTIVITÄT",
  nothingYet: "Noch nichts.",
  board: "BOARD",
  boardEmpty: "Das Board ist leer.",
  logSpawn: "{{name}} gestartet",
  logMessage: "{{from}} → {{to}}: {{subject}}",
  logDrain: "{{agent}} hat {{count}} Nachricht(en) abgeholt",
  logEscalate: "an den Menschen eskaliert: {{subject}}",
  logApprovalGranted: "Freigabe erteilt",
  logApprovalDenied: "Freigabe verweigert",
  saveLimit: "Limit speichern",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "Eingaben {{value}} (Cache {{pct}} %)",
  fleetRate: "{{value}} tok/min",
  telemetryNote: "live aus der OpenTelemetry jedes Agenten · Token-Limits pro Zeitraum legst du im Tab Budget und Sicherung des Orchestrators fest",
  openIssue: "GitHub-Issue #{{num}}: {{title}}",
  deliveryResumeAria: "Automatische Zustellung für die ganze Etage fortsetzen",
  deliveryHoldAria: "Automatische Zustellung für die ganze Etage anhalten",
  openIdeAria: "IDE öffnen"
};
const addAgent$5 = {
  title: "AGENT HINZUFÜGEN",
  hireImported: "Neueinstellung importiert:",
  byAuthor: " · von {{author}}",
  reviewFields: "prüfe vor dem Starten jedes Feld, besonders den Befehl.",
  hireFlags: "⚠️ Flags, die diese Neueinstellung an den Befehl anhängt:",
  hireSkills: "Skills, die diese Neueinstellung aktiviert:",
  mcpSafe: "MCP-Server (sicher, vorab aktiviert):",
  mcpConsent: "⚠️ MCP (braucht deine Zustimmung, wird NICHT automatisch aktiviert):",
  mcpEnableInSettings: "(nach der Prüfung unter Einstellungen → MCP aktivieren)",
  sections: {
    identity: {
      label: "Identität",
      hint: "Name · Figur · Farbe",
      hintPack: "Name · Aussehen · Farbe"
    },
    workspace: {
      label: "Arbeitsbereich",
      hint: "Ordner · Isolation · Fortsetzen"
    },
    engine: {
      label: "Engine",
      hint: "Anbieter · Modell · Befehl"
    },
    briefing: {
      label: "Einweisung",
      hint: "Beschreibung · Ziel"
    }
  },
  name: "Name",
  namePlaceholder: "Ada",
  character: "Figur",
  color: "Farbe",
  project: "Projekt",
  pickProject: "Wähle ein Projekt oder füge ein neues hinzu:",
  noProjects: "Noch keine Projekte. Füge eins hinzu, um loszulegen:",
  addProject: "Projekt hinzufügen",
  addProjectTitle: "Einen Ordner auswählen und als Projekt registrieren",
  projectPlaceholder: "Leave empty: this agent gets its own private folder",
  pick: "auswählen",
  saveAsProject: "als Projekt speichern",
  saveAsProjectTitle: "Diesen Ordner in deinen Projekten speichern, damit du ihn nächstes Mal mit einem Klick auswählen kannst",
  gitIsolation: "Git-Isolation (eigener Worktree)",
  resumeSession: "Sitzungs-ID zum Fortsetzen (optional)",
  resumePlaceholder: "füge eine Claude-Sitzungs-ID ein, um ihre Unterhaltung fortzusetzen",
  folderFromSession: "Ordner aus der Sitzung übernommen: {{path}}",
  resumeNote: "Setzt diese Sitzung im gewählten Ordner fort (Git-Isolation deaktiviert).",
  provider: "Anbieter",
  providerAntigravity: "Die Antigravity CLI (agy) mit einem Gemini-Modell starten",
  providerCodex: "Die Codex CLI (codex) ohne Claude-spezifische Flags starten",
  providerCustom: "Einen beliebigen Befehl ausführen, ohne Claude-spezifische Flags",
  model: "Modell",
  cliDefaultModel: "Standardmodell der CLI",
  fromHire: "{{model}} (aus der Neueinstellung)",
  ossModels: "OSS-Modelle",
  ossLocal: "Lokal · kein Schlüssel (Ollama / LM Studio)",
  ossByok: "Über OSS-Anbieter · BYOK",
  ossLocalTitle: "{{slug}} · braucht ca. {{ram}} RAM. Laden mit: ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · {{keyEnv}} unter Einstellungen → KI-Engines setzen",
  byokNote: "BYOK-Schlüssel und lokale Endpunkte für diese Engine findest du unter Einstellungen → KI-Engines. Neu bei lokalen Modellen? Lies „mit offenen Modellen arbeiten“ oder „auf einem Mac Mini einrichten“. Der Live-Test von Anfang bis Ende steht noch aus, bis echte Modellaufrufe laufen (auf dem Gerät prüfen).",
  runOnOpenModels: "mit offenen Modellen arbeiten",
  setUpMacMini: "auf einem Mac Mini einrichten",
  command: "Befehl",
  commandAuto: "Befehl (Auto-Modus an)",
  templates: "Vorlagen",
  templatesHint: {
    repoJanitor: {
      label: "Repo-Hausmeister"
    },
    docsWriter: {
      label: "Doku-Autor"
    },
    bugTriager: {
      label: "Bug-Sortierer"
    },
    researchAssistant: {
      label: "Rechercheassistenz"
    },
    releaseManager: {
      label: "Release-Manager"
    }
  },
  description: "Beschreibung",
  descriptionPlaceholder: "Rolle: wofür dieser Agent da ist, nicht sein aktueller Status",
  goal: "Ziel (optional)",
  goalPlaceholder: "dauerhafte Anweisung, die in jeden Prompt eingefügt wird",
  importHire: "Neueinstellung importieren",
  importHireDesc: "Neueinstellung importieren lädt einen fertigen Agenten aus einem .json-Manifest und füllt alle Felder unten aus, damit du sie prüfen kannst. Nichts wird gestartet, bis du auf starten klickst.",
  generateWithAI: "mit KI erstellen…",
  hideAIPrompt: "KI-Prompt ausblenden",
  aiPromptHint: "Kopiere das in Claude/ChatGPT/Gemini, fülle die Angaben unten aus, speichere dann die JSON-Antwort als .json-Datei und importiere sie hier.",
  copied: "kopiert ✓",
  copyPrompt: "Prompt kopieren",
  importHireBtn: "Neueinstellung importieren…",
  importHireBtnTitle: "Manifest einer Neueinstellung importieren (.json)",
  spawn: "starten",
  spawning: "wird gestartet...",
  errName: "Name ist erforderlich",
  errFolder: "Wähle zuerst einen Ordner",
  errCommand: "Befehl ist erforderlich",
  hireProgress: "Neueinstellung {{current}} von {{total}}",
  skipHire: "Neueinstellung überspringen"
};
const onboarding$5 = {
  homeHoldsWorkspace: "{{path}} enthält bereits einen Arbeitsbereich. Mach weiter, um ihn so zu öffnen, wie er ist, oder wähle einen anderen Ordner.",
  homeIsFile: "{{path}} ist eine Datei, kein Ordner. Wähle einen anderen Ordner.",
  titles: {
    persona: "WILLKOMMEN BEI MUNDER DIFFLIN",
    welcome: "LERN DEIN BÜRO KENNEN",
    home: "SCHRITT 1 VON 4 · HARNESS-STAMMORDNER",
    homePlain: "SCHRITT 1 VON 4 · EIN ZUHAUSE FÜR DIE APP",
    orchestrator: "SCHRITT 2 VON 4 · DIE ENGINE DEINES KLONS",
    orchestratorPlain: "SCHRITT 2 VON 4 · DEIN KLON",
    repos: "SCHRITT 3 VON 4 · DEINE REPOS",
    reposPlain: "SCHRITT 3 VON 4 · DEINE PROJEKTE",
    permissions: "SCHRITT 4 VON 4 · BERECHTIGUNGEN & ZUVERLÄSSIGKEIT",
    done: "ALLES BEREIT"
  },
  persona: {
    headline: "EIN KLON VON DIR, 24/7 IM EINSATZ",
    body: "Munder Difflin macht aus dem CLI-Agenten, den du schon nutzt, einen Klon von dir: einen, der ein Büro voller lange laufender Agenten leitet und weiterarbeitet, während du weg bist. Munder Difflin kümmert sich um alles drumherum: Kontext, Gedächtnis, Aufgaben, Trigger, Umgebung, Dateien und Integrationen.",
    bodyLocal: " Alles läuft auf diesem Rechner.",
    ask: "ZUERST: WER BIST DU? (wir passen die Einrichtung an dich an)",
    technicalTitle: "ICH BIN TECHNISCH VERSIERT",
    technicalDesc: "Ich schreibe Code oder arbeite im Terminal. Zeig mir CLI-Befehle, Flags und Modell-IDs.",
    nonTechnicalTitle: "ICH BIN NICHT TECHNISCH VERSIERT",
    nonTechnicalDesc: "Ich arbeite in Marketing, Vertrieb oder Betrieb oder fange gerade erst an. Erklär mir alles in einfacher Sprache."
  },
  welcome: {
    headline: "DEIN KLON UND DIE ETAGE, DIE ER LEITET",
    descPlain: "Dein Klon leitet ein kleines Büro aus KI-Agenten, und du behältst alles auf einem Bildschirm im Blick. Das steckt drin:",
    desc: "Dein Klon koordiniert einen hive aus KI-Coding-Agenten: dauerhaft, beobachtbar, komplett lokal. Das steckt drin:",
    features: {
      engines: {
        label: "ELF ENGINES, EIN BÜRO",
        desc: "Claude Code, Codex, Grok, Kimi, Antigravity, Qwen, OpenCode, Crush, pi, Copilot und Cursor: Live-Agenten auf einer Etage.",
        descPlain: "Elf KI-Assistenten (Claude, Codex, Cursor, Gemini, Grok und mehr) arbeiten Seite an Seite in einem gemeinsamen Büro."
      },
      clone: {
        label: "{{godName}} IST DEIN KLON",
        desc: "Dein Klon leitet die Etage: Er sortiert Anfragen, verteilt Aufgaben und eskaliert nur, was dich wirklich braucht.",
        descPlain: "Dein Klon {{godName}} nimmt deine Anfragen entgegen, gibt die Arbeit an den richtigen Agenten weiter und unterbricht dich nur, wenn es wichtig ist."
      },
      memory: {
        label: "LANGZEITGEDÄCHTNIS",
        desc: "Jeder Agent macht sich Notizen, die in einen gemeinsamen, durchsuchbaren MemPalace einfließen.",
        descPlain: "Agenten erinnern sich an das, was sie getan haben, und fangen nicht jedes Mal bei null an."
      },
      commandCenter: {
        label: "KOMMANDOZENTRALE",
        desc: "Terminal · Etage · Gedächtnis · Aktivität · Aufgaben · Trigger auf einer Steueroberfläche.",
        descPlain: "Ein Dashboard für die Arbeit, das Gedächtnis der Agenten, Aufgaben und Trigger."
      },
      guardrails: {
        label: "LEITPLANKEN",
        desc: "Token-Budgets pro Agent, ein Schutzschalter nach dem Muster lenken→begrenzen→stoppen und Freigaben durch Menschen.",
        descPlain: "Ausgabenlimits und Sicherheitsstopps halten Agenten im Zaum, und vor großen Schritten können sie dich fragen."
      },
      hires: {
        label: "STARTKLARE NEUZUGÄNGE",
        desc: "Hol dir einen vorkonfigurierten Agenten aus der Agenten-Galerie und starte ihn mit einem Klick.",
        descPlain: "Stell mit einem Klick einen fertigen Agenten aus der Galerie ein, ganz ohne Einrichtung."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code (Anthropic)",
    codex: "Codex (OpenAI)",
    antigravity: "Antigravity (Google Gemini)",
    qwen: "Qwen: führt ein lokales Qwen-Modell auf deinem Rechner aus",
    gemini: "Gemini CLI (Google Gemini)",
    cursor: "Cursor Agent CLI: nutzt deine Cursor-Credits (Luna, Composer, …)"
  },
  home: {
    descPlain: "Lege einen neuen, leeren Ordner an, den die App ihr Zuhause nennen kann. Alles, was sich die App merkt (ihre eigenen Einstellungen und das Gedächtnis deiner Agenten), wird hier gespeichert. Etwas wie ~/HarnessAgents eignet sich gut. Falls der Ordner noch nicht existiert, legen wir ihn für dich an.",
    desc: "Wähle einen Ordner, in dem der Harness seine eigenen Dateien ablegt: Agenten-Metadaten, Logs und alle neuen Repos, die du von hier aus anlegst. Etwas wie ~/HarnessAgents ist ein guter Standard. Falls er noch nicht existiert, legen wir ihn an.",
    placeholder: "/path/to/HarnessAgents",
    createPick: "anlegen / wählen",
    pick: "wählen",
    notePlain: "Diesen Ordner musst du im Alltag nicht öffnen. Hier legt die App nur ihre Notizen ab, damit beim Neustart nichts verloren geht.",
    note: "Stell ihn dir als „Rathaus“ vor. Der Harness hält dort den Zustand der Agenten fest, damit Sitzungen nach einem Neustart fortgesetzt werden können."
  },
  orchestrator: {
    descPlain: "{{godName}} ist dein Klon: Er liest deine Anfragen, zerlegt sie in Aufgaben und gibt sie an den richtigen Agenten weiter. Er ist der Chef der Etage, aber du bist immer noch sein Chef. Wähle, welche KI-Engine ihn antreibt.",
    desc: "{{godName}} ist dein Klon, der Chef der Etage, die du gerade kennengelernt hast. Er sortiert deine Anfragen, verteilt Aufgaben und führt das Team, und alles, was wirklich dich braucht, eskaliert er an dich. Wähle die Engine und das Modell, die ihn antreiben; gib ihm ein leistungsstärkeres Modell mit längerem Kontext.",
    cliAgentPlain: "Ein <strong>CLI-Agent</strong> ist ein KI-Coding-Assistent, der auf deinem Computer läuft. Bekannte sind Claude Code (Anthropic), Codex (OpenAI) und Antigravity (Google Gemini). <strong>Dein Klon</strong> ist der, der immer läuft und dein ganzes Büro leitet. Wir empfehlen Claude Code mit Opus 4.8 (1M). Die anderen kannst du später hinzufügen oder wechseln.",
    cliAgent: "Jede Option ist eine <strong>CLI-Engine</strong> (Claude Code, Codex, Antigravity/Gemini oder ein lokaler Proxy wie Qwen). Mit INSTALLIERT markierte Engines sind schon auf diesem Rechner; WIRD BEIM ERSTEN START INSTALLIERT heißt, dass die App sie einrichtet, wenn {{godName}} zum ersten Mal startet. <strong>Dein Klon</strong> ({{godName}}) ist die Engine, die den ganzen hive orchestriert. Empfohlen: Claude Code · Opus 4.8 · 1M. Andere Anbieter lassen sich später pro Agent einbinden.",
    recommended: "EMPFOHLEN",
    workersOnly: "NUR AUSHILFEN",
    workersOnlyHint: "Kann die hive-Post noch nicht abarbeiten und deshalb deinen Klon nicht betreiben. Beim Einstellen von Aushilfen weiterhin verfügbar.",
    model: "Modell",
    modelNote: "Das legt nur die Engine von {{godName}} fest. Andere Anbieter kannst du später pro Agent nutzen."
  },
  repos: {
    descPlain: "Füge deine Projekte hinzu. Ein Projekt ist einfach ein Ordner: Er kann Code, Dokumente, Notizen oder beliebige Dateien enthalten, mit denen deine Agenten arbeiten sollen. Du kannst einen ganz neuen Ordner anlegen oder einen bestehenden wählen und jederzeit weitere hinzufügen.",
    desc: "Füge die Repos hinzu, in denen deine Agenten arbeiten sollen. Jeder Ordner wird zu einem Projekt (einem Raum auf der Etage), und mehrere Agenten können sich eins teilen. Weitere kannst du später hinzufügen.",
    emptyPlain: "Noch keine Projekte hinzugefügt. Optional, du kannst später eins hinzufügen.",
    empty: "Noch keine Repos hinzugefügt. Optional, aber empfohlen.",
    addProject: "Projekt hinzufügen",
    addRepo: "Repo hinzufügen"
  },
  permissions: {
    autonomyHead: "WIE VIEL DÜRFEN AGENTEN SELBSTSTÄNDIG TUN?",
    autoLabelPlain: "AGENTEN SELBSTSTÄNDIG ARBEITEN LASSEN",
    autoLabel: "AUTONOM ARBEITEN (AUTO-MODUS)",
    autoOnPlain: "An. Agenten erledigen Aufgaben, ohne zwischendurch nachzufragen. So läuft alles am reibungslosesten.",
    autoOffPlain: "Aus. Agenten halten an und fragen dich, bevor sie Dateien ändern oder Befehle ausführen.",
    autoOn: "An. Agenten halten nie an: Claude läuft mit bypassPermissions, Codex umgeht Freigaben + Sandbox usw.",
    autoOff: "Aus. Jeder Agent fragt vor Änderungen / Shell-Befehlen (Claude-Standard, codex -a untrusted, …).",
    autoNotePlain: "Am besten, wenn Agenten in eigenen Projekten arbeiten. Du kannst das später ändern, auch für einzelne Agenten.",
    autoNote: "Der richtige Standard für das „Kontrollraum“-Erlebnis, auf Produktiv-Repos aber ein Eigentor. Pro Agent im Dialog „Agent hinzufügen“ überschreibbar.",
    reliabilityHead: "WEITERARBEITEN, WÄHREND DU WEG BIST",
    reliabilityDescPlain: "Deine Agenten arbeiten nach Zeitplan und in Live-Terminals weiter, auch wenn du kurz weg bist. Mit diesen Einstellungen bleibst du auf dem Laufenden, und alles läuft weiter.",
    reliabilityDesc: "Deine Agenten arbeiten nach Zeitplan und in Live-Terminals weiter. Geht dein Computer ganz in den Ruhezustand, pausieren diese Timer und holen alles nach, sobald du zurück bist. Es geht nichts verloren, es läuft höchstens später.",
    keepAwake: "IN ABWESENHEIT WEITERARBEITEN",
    keepAwakeDesc: "Starkes Wachhalten: Verhindert den Ruhezustand deines Computers, solange ein Agent aktiv ist, damit Zeitpläne und Terminals auch in deiner Abwesenheit pünktlich auslösen. Braucht mehr Akku, am besten am Netzteil. Standardmäßig aus.",
    notifications: "DESKTOP-BENACHRICHTIGUNGEN",
    notificationsDesc: "Lass dich benachrichtigen, wenn ein Agent dich braucht oder ein Terminal wiederbelebt werden muss, auch während du weg bist. Dein System fragt beim ersten Mal eventuell um Erlaubnis.",
    openAtLogin: "BEIM ANMELDEN ÖFFNEN",
    openAtLoginDesc: "Startet den Harness nach einem Neustart erneut, damit geplante Missionen von selbst weiterlaufen. Ohne Rückfrage, gilt sofort.",
    stayAwake: "AM NETZTEIL WACH BLEIBEN (MANUELL)",
    stayAwakeDescMac: "Diese Einstellung kannst unter macOS nur du selbst vornehmen. Aktiviere unter Batterie → Optionen „Automatischen Ruhezustand verhindern, wenn der Bildschirm ausgeschaltet ist“ (mit Netzteil), damit Timer auch bei ausgeschaltetem Bildschirm weiter auslösen. Ohne eine Einstellung, die den Ruhezustand verhindert, schläft der Mac trotzdem wirklich ein. Die Arbeit bleibt erhalten und wird nach dem Aufwachen nachgeholt.",
    stayAwakeDescWindows: "Diese Einstellung kannst unter Windows nur du selbst vornehmen. Stelle unter Einstellungen → System → Netzbetrieb und Akku → Bildschirm und Energiesparmodus sowohl „Im Akkubetrieb Gerät in den Energiesparmodus versetzen“ als auch „Bei Netzbetrieb“ auf Nie (oder erhöhe die Werte), damit Timer weiter auslösen. Ohne eine Einstellung, die den Ruhezustand verhindert, schläft Windows trotzdem wirklich ein. Die Arbeit bleibt erhalten und wird nach dem Aufwachen nachgeholt.",
    stayAwakeDescLinux: "Diese Einstellung kannst in deiner Desktop-Umgebung nur du selbst vornehmen. Such nach den Energieeinstellungen (z. B. GNOME-Einstellungen → Energie oder KDE-Systemeinstellungen → Energieverwaltung) und deaktiviere den automatischen Ruhezustand/Bereitschaftsmodus im Netzbetrieb. Ohne eine Einstellung, die den Ruhezustand verhindert, schläft dein Rechner trotzdem wirklich ein. Die Arbeit bleibt erhalten und wird nach dem Aufwachen nachgeholt.",
    openBatteryMac: "Batterie-Einstellungen öffnen",
    openBatteryWindows: "Energieeinstellungen öffnen",
    setItUp: "einrichten",
    next: "weiter",
    teamHead: "TEAM",
    teamNote: "Das hast du beim Beitritt gewählt. Du kannst es jederzeit unter Trigger, Netzwerk ändern."
  },
  errPickHome: "Wähle zuerst einen Harness-Stammordner.",
  errCreateHome: "Harness-Stammordner konnte nicht angelegt werden",
  errEngineNotInstalled: "{{label}} ist nicht installiert. Installiere es und klick auf „erneut prüfen“ oder wähle eine andere Engine.",
  org: {
    settingUpFor: "Einrichtung für {{org}}"
  }
};
const office$5 = {
  clone: {
    noCredential: "{{host}} hat eine Anmeldung verlangt, aber dein {{office}} hat keine dafür gespeichert. Füge in diesem Büro eine Verbindung „Git-Repositories“ für {{host}} hinzu und versuch es dann erneut.",
    refused: "{{host}} hat das Token nicht akzeptiert, das dein {{office}} dafür gespeichert hat. Prüfe, ob das Token noch funktioniert und Zugriff auf dieses Repository hat, oder gib in der Verbindung „Git-Repositories“ für {{host}} ein neues ein. Versuch es dann erneut.",
    notReached: "{{host}} war von deinem {{office}} aus nicht erreichbar. Es wurde nichts geklont. Versuch es erneut.",
    notHttps: "Die Adresse dieses Repositorys ist keine https-Adresse. Dein {{office}} klont nur über https. Verwende die https-Adresse des Repositorys.",
    twoForHost: "Dein {{office}} hat zwei Verbindungen „Git-Repositories“ für {{host}}, daher wird keine davon verwendet. Entferne eine davon und versuch es dann erneut. Ein entferntes Token kann die App nicht wieder anzeigen."
  },
  readByAgents: "Agenten in deinem {{office}} können alles lesen, was das Büro speichert: deine eigenen Secrets, die Schlüssel seiner Verbindungen und seine Anmeldungen bei Claude Code und Codex. Leg dort nur ab, was jeder Agent dieses Büros haben darf.",
  keys: {
    providers: {
      head: "Eigene Anmeldung oder dein Schlüssel.",
      line: "Dein {{office}} nutzt Claude Code, Codex, Antigravity, Grok und OpenCode. Jede nutzt ihre eigene Anmeldung, außer du schaltest unter Integrationen einen Schlüssel eines KI Anbieters für dieses Büro an. Ein Schlüssel wird pro Token abgerechnet."
    },
    custom: {
      info: "Ein Name und ein Wert für alles, was ein Agent in deinem {{office}} braucht, etwa ein Service-Token. Einen gespeicherten Wert zeigt die App nicht wieder an. Jeder Agent dieses Büros liest ihn beim Start als Umgebungsvariable mit diesem Namen. Ein Agent, der bereits läuft, bekommt ihn beim nächsten Start.",
      notSaved: "Dein {{office}} konnte das nicht speichern. Es wurde nichts geändert. Versuch es erneut.",
      lostHead: "Gib deine Schlüssel erneut ein.",
      lostNames: "Die Schlüsseldatei, die dein {{office}} gespeichert hatte, war beschädigt, und es gab keine intakte Kopie mehr. Sie wurde beiseitegelegt, nicht gelöscht. Gib diese erneut ein: {{names}}. Sie kann noch weitere enthalten haben.",
      lostAny: "Die Schlüsseldatei, die dein {{office}} gespeichert hatte, war beschädigt, und es gab keine intakte Kopie mehr. Sie wurde beiseitegelegt, nicht gelöscht. Gib alle Schlüssel, die sie enthielt, erneut ein.",
      storeUnreadable: "Die Schlüssel, die dein {{office}} speichert, können nicht gelesen werden. Eigene Secrets, die es eventuell enthält, werden nicht angezeigt. Bis das behoben ist, starten Agenten ohne eigene Secrets, und hier kann nichts gespeichert werden.",
      tooLong: "Ein Secret darf höchstens 64 KB groß sein. Es wurde nichts gespeichert.",
      badValue: "Der Wert von {{name}} enthält ein Zeichen, das einem Agenten nicht übergeben werden kann. Es wurde nichts gespeichert. Füge den Wert erneut als reinen Text ein.",
      tooMuch: "Zusammen wären die Secrets in deinem {{office}} größer als 512 KB. Es wurde nichts gespeichert. Entferne eins, das du nicht mehr brauchst, oder verwende einen kürzeren Wert.",
      noLauncher: "Dein {{office}} kann seinen Agenten keine Secrets übergeben, daher wurde nichts gespeichert.",
      tooMuchAtOnce: "Für ein einziges Speichern wartet zu viel. Klick auf Speichern und füge dieses dann hinzu.",
      tooManyAtOnce: "Zu viele Änderungen für ein einziges Speichern. Es wurde nichts gespeichert. Mach einige davon rückgängig, klick auf Speichern und nimm dann die übrigen vor.",
      row: {
        reservedKept: "Dieser Name ist in deinem {{office}} reserviert, daher wird dieses Secret nicht an Agenten übergeben. Um seinen Wert an Agenten zu übergeben, füge es unter einem anderen Namen hinzu. Dafür brauchst du den Wert. „Entfernen“ löscht dieses hier.",
        unopened: "Dein {{office}} kann dieses Secret nicht lesen, daher wird es nicht an Agenten übergeben. Um das zu beheben, füge es unter demselben Namen erneut hinzu. Dafür brauchst du den Wert. „Entfernen“ löscht es."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "{{engine}} konnte in diesem Büro nicht ausgeführt werden, daher wurde {{name}} nicht gestartet.",
      secretsNotHanded: "Die Secrets dieses Büros konnten {{name}} nicht übergeben werden, daher wurde der Agent nicht gestartet.",
      noEngine: "{{engine}} ist in diesem Büro nicht installiert, daher wurde {{name}} nicht gestartet.",
      folderGone: "Der Ordner von {{name}} ist nicht mehr in diesem Büro. „Starten“ legt einen neuen, leeren Ordner an. Die Dateien aus dem alten Ordner werden nicht zurückgeholt.",
      folderGoneStarted: "{{name}} wurde in einem neuen, leeren Ordner gestartet, weil der alte Ordner nicht mehr in diesem Büro war. Die Dateien aus dem alten Ordner sind dort nicht vorhanden.",
      folderLinkOut: "Der Ordner von {{name}} ist ein Link zu einem Ort außerhalb dieses Büros, daher wurde {{name}} nicht gestartet.",
      startFailed: "{{name}} konnte nicht gestartet werden. Versuch es erneut.",
      officeStartFailed: "Das Büro konnte {{name}} nicht starten. Versuch es erneut."
    },
    secretsNoWay: "Dein {{office}} kann seine eigenen Secrets keinem Agenten übergeben, daher wurde {{name}} nicht gestartet. Um Agenten ohne sie zu starten, entferne die Secrets unter Einstellungen, Schlüssel & Secrets. Um sie wieder hinzuzufügen, brauchst du ihre Werte."
  },
  conn: {
    head: {
      notSaved: "Nicht gespeichert.",
      keyNotSaved: "Schlüssel nicht gespeichert.",
      unconfirmed: "Möglicherweise nicht gespeichert.",
      notRemoved: "Nicht entfernt.",
      cannotRead: "Nicht lesbar."
    },
    noStore: "Dein {{office}} ist nicht dafür eingerichtet, Schlüssel zu speichern, daher wurde nichts gespeichert.",
    keysUnreadable: "Die Schlüssel, die dein {{office}} speichert, können nicht gelesen werden, daher wurde nichts gespeichert.",
    providerAddress: "In deinem {{office}} wird ein Schlüssel für {{provider}} nur mit der eigenen Adresse von {{provider}} gespeichert. Verwende diese Adresse oder füge diese Adresse als Verbindung „Eigene REST-API“ hinzu.",
    addressHasKey: "In deinem {{office}} wird ein gespeicherter Schlüssel nicht an eine neue Adresse übertragen. Um die Adresse zu ändern, gib den Schlüssel erneut ein und speichere.",
    notSaved: "Dein {{office}} konnte diese Verbindung nicht speichern. Es wurde nichts geändert. Versuch es erneut.",
    keyNotSaved: "Diese Verbindung ist in deinem {{office}} ohne den Schlüssel gespeichert, den du eingegeben hast. Gib den Schlüssel erneut ein und speichere.",
    unconfirmed: "Dein {{office}} war nicht erreichbar, daher konnte deine Änderung nicht bestätigt werden. Sobald das Büro wieder da ist, speichere sie erneut unter demselben Namen.",
    notRemoved: "Dein {{office}} konnte diese Verbindung nicht entfernen. Sie steht noch in der Liste, und ihr Schlüssel ist möglicherweise weg. Versuch es erneut oder gib den Schlüssel erneut ein, um sie weiter zu nutzen.",
    keyTooLong: "Ein Schlüssel darf höchstens 64 KB groß sein. Es wurde nichts gespeichert.",
    test: "„Testen“ ist in deinem {{office}} noch nicht verfügbar. Du kannst dieselbe Verbindung in einem Fenster auf deinem {{mainOffice}} testen.",
    keysHere: "Agenten in deinem {{office}} fragen dich nicht nach einem Schlüssel. Leg jeden Schlüssel hier fest.",
    git: {
      host: {
        label: "Adresse des Git-Hosts",
        help: "Sie muss mit https:// beginnen. Eine SSH-Adresse funktioniert noch nicht.",
        notHttps: "Die Adresse muss mit https:// beginnen.",
        hostOnly: "Gib nur den Host ein, zum Beispiel https://github.com, ohne etwas dahinter.",
        taken: "Dein {{office}} hat bereits eine Verbindung „Git-Repositories“ für {{host}}. Ändere diese oder entferne sie zuerst."
      },
      user: {
        label: "Benutzername",
        help: "Dein Benutzername auf diesem Host."
      },
      token: {
        label: "Zugriffstoken",
        help: "Erstelle auf diesem Host ein Token, das Repositories lesen und schreiben kann, und beschränke es auf die Repositories, die dieses Büro braucht. Agenten in deinem {{office}} können damit klonen, pullen und pushen.",
        changeNote: "Ein neues Token erreicht einen Agenten bei seinem nächsten Start. Agenten in deinem {{office}}, die bereits laufen, behalten bis dahin das alte. Um das alte Token sofort zu sperren, widerrufe es bei {{host}}."
      },
      remove: {
        body: "Das gespeicherte Token wird aus deinem {{office}} gelöscht. Agenten dort, die bereits laufen, nutzen es weiter, bis sie neu gestartet werden. Um es sofort zu sperren, widerrufe es bei {{host}}."
      }
    },
    secretNote: "Nur schreibbar: Einen gespeicherten Wert zeigt die App nicht wieder an.",
    empty: "Eine Verbindung ist eine REST-API, die deine Agenten über die App erreichen.",
    userHint: "Die linke Hälfte des Paars, meist eine E-Mail-Adresse. Dein Schlüssel ist die rechte Hälfte.",
    storeUnreadable: "Die Schlüssel, die dein {{office}} speichert, können nicht gelesen werden. Eine Verbindung, die einen Schlüssel braucht, funktioniert für Agenten erst wieder, wenn das behoben ist, und hier kann nichts gespeichert werden.",
    row: {
      keyUnopened: "Dein {{office}} kann den für diese Verbindung gespeicherten Schlüssel nicht lesen, daher können Agenten sie nicht nutzen. Gib den Schlüssel erneut ein und speichere."
    }
  },
  accounts: {
    notYetHead: "Noch nicht in einem Büro verfügbar.",
    notYet: "Verbindungen zu deinen Konten sind in deinem {{office}} noch nicht verfügbar. Eine Verbindung mit Schlüssel funktioniert hier."
  },
  gpuError: "Die Büroetage hat ihren GPU-Kontext verloren.\n\nZu viele Terminals nutzen die GPU gleichzeitig.\nSchließ ein paar Agenten-Terminals oder starte die App neu, um sie zurückzuholen.",
  errand: {
    water: [
      "gieße die Pflanzen 🌿",
      "die Pflanzen kriegen was zu trinken",
      "die wachsen so schnell"
    ],
    window: [
      "mal kurz lüften 🍃",
      "ein bisschen frische Luft",
      "schöne Brise heute"
    ],
    dispenser: [
      "hol mir Wasser 💧",
      "Trinkpause",
      "hellwach bleiben"
    ],
    fridge: [
      "was Leckeres im Kühlschrank?",
      "wer hat meinen Joghurt genommen?",
      "nur mal gucken…"
    ],
    shelf: [
      "stöbere im Regal 📚",
      "was Neues hier drin?",
      "so viel gutes Zeug"
    ],
    bin: [
      "weg mit dem Schmierpapier 🗑️",
      "Schreibtisch-Aufräumtag",
      "ein bisschen aufräumen"
    ],
    smoke: [
      "die Etage läuft von allein 🚬",
      "Chefpause.",
      "denke große Gedanken 🚬",
      "ICH ERKLÄRE… eine Pause"
    ]
  },
  suckUp: [
    "schon {{done}} Aufgaben ausgeliefert, {{godName}}. Gehaltserhöhung? 🥺",
    "{{done}} Aufgaben diese Woche erledigt, Chef!",
    "großartige Vision wie immer, Chef!",
    "Genau DAS wollte ich gerade machen!",
    "tolle Krawatte heute, {{godName}}",
    "fleißig bei der Arbeit, Chef! 💪",
    "bester Chef aller Zeiten. ehrlich."
  ],
  gossip: [
    "hat der eigentlich je Code geschrieben?",
    "wieder ein ‚kurzer Sync‘, der eine Stunde gedauert hat…",
    "‚bester Chef der Welt‘? die Tasse hat er sich selbst gekauft",
    "er hat MEINE Aufgabe als seine Idee angeheftet",
    "dieser Zigarrengeruch, ehrlich…",
    "er hat die Pflanze gegossen. EINE Pflanze. seine eigene.",
    "hast du ihn gehört? ‚ICH ERKLÄRE… eine Pause‘"
  ],
  cheer: [
    "fertig! ✔",
    "voll ins Schwarze",
    "das war's",
    "raus damit 🚀",
    "wieder eins erledigt",
    "gerockt",
    "abgehakt"
  ],
  smallTalk: {
    project: "Was gibt’s bei {{name}}?",
    latest: "Was ist fertig?",
    finished: "„{{title}}“ ist fertig.",
    report: "Mein Teil ist erledigt.",
    thanks: "Danke für die Rückmeldung.",
    raise: [["Ist meine Gehaltserhöhung drin?", "Schnell, mach einen Screenshot!"]],
    meeting: [
      ["Das Meeting ist abgesagt.", "Eine Folge oder die ganze Serie?"],
      ["Warum die Schweigeminute?", "Wir haben eine Stunde verloren."],
      ["Kurzes Stand-up?", "Wir sitzen doch gerade erst."],
      ["Noch etwas?", "Das nächste Treffen absagen?"],
      ["Was läuft jetzt automatisch?", "Die Entschuldigung fürs Warten."],
      ["Wie viel Zeit sparen wir?", "Hast du eine Stunde?"],
      ["Wem gehört die Tabelle?", "Wir gehören jetzt ihr."],
      ["Unser Fünfjahresplan?", "Den HDMI-Adapter finden."]
    ],
    cafe: [
      ["Ist der Kaffee frisch?", "Er kennt noch das alte Logo."],
      ["Wie stark ist er?", "Er rührt sich selbst um."],
      ["Noch Kekse da?", "Zählen Krümel?"]
    ]
  },
  mugs: {
    empty: "keine sauberen Tassen mehr…",
    brewing: "koche frischen Kaffee",
    washing: "spüle die Tasse"
  },
  activity: {
    waiting: "wartet",
    needsYou: "braucht dich",
    compacting: "komprimiert Kontext",
    looping: "in Schleife, Schutzschalter scharf",
    runningFloor: "leitet das Büro",
    idle: "inaktiv",
    live: {
      thinking: "denkt nach",
      resumed: "fortgesetzt",
      readingInbox: "liest den Posteingang",
      readingMessage: "liest eine neue Nachricht",
      startingUp: "startet",
      reconnecting: "verbindet neu",
      breakerCleared: "Schutzschalter zurückgesetzt",
      revivedAfterSleep: "nach Ruhezustand wiederbelebt",
      startedFresh: "neu gestartet, letzte Sitzung nicht gefunden",
      worktreeGone: "Worktree weg, nutze Basis-Repo",
      spawned: "erzeugt",
      awaiting: "wartet ab",
      waitingOnYou: "wartet auf dich",
      waitingOnOrchestrator: "wartet auf den Orchestrator",
      asking: "stellt eine Frage",
      using: "nutzt {{tool}}",
      restarting: "startet neu",
      continuing: "macht weiter",
      recreatingTerminal: "erstellt Terminal neu",
      switchingTo: "wechselt zu {{engine}}"
    }
  }
};
const stationFloor$5 = {
  packFailed: "{{name}} konnte nicht geladen werden, daher wird stattdessen Munder Difflin angezeigt. Alle Agenten sind noch da.",
  gpuUnavailable: "Die Etage hat keinen GPU-Kontext bekommen.\n\nDie GPU startet vielleicht noch neu, oder zu viele Terminals nutzen sie gleichzeitig.\nSchließ ein paar Agenten-Terminals oder starte die App neu, um die Etage zurückzuholen.",
  startFailed: "Die Etage konnte nicht starten: {{error}}",
  crew: {
    chat: "kurz quatschen",
    errand: "bin gleich zurück",
    back: "zurück an die Arbeit"
  },
  data: {
    lead: "Leitung",
    member: "Mitglied",
    onHold: "pausiert",
    minutes_one: "{{count}} Min.",
    minutes_other: "{{count}} Min.",
    context: "Kontext {{pct}} %",
    tokens: "{{n}} Tokens",
    cost: "${{usd}}",
    field: {
      name: "Name",
      character: "Figur",
      role: "Rolle",
      status: "Status",
      tool: "Tool",
      station: "Station",
      context: "Kontext",
      tokens: "Tokens",
      cost: "Kosten",
      engine: "Engine",
      taskTitle: "Aufgabe",
      unread: "Ungelesen",
      onHold: "Pausiert",
      timeInStatus: "In diesem Status"
    }
  }
};
const error$5 = {
  tag: "Fehler",
  panel: "{{where}} konnte nicht angezeigt werden. Der Rest der App funktioniert.",
  app: "Die App ist auf einen Fehler gestoßen und zeichnet nicht mehr. Deine Agenten laufen weiter.",
  tryAgain: "Erneut versuchen",
  reload: "Fenster neu laden"
};
const recovery$5 = {
  title: "Das Fenster ist abgestürzt und wurde um {{time}} neu geladen.",
  body: "Deine Agenten liefen weiter. Terminalausgaben von vor dem Absturz werden nicht erneut angezeigt; neue Ausgaben erscheinen wie gewohnt.",
  ok: "OK"
};
const looks$5 = {
  title: "Aussehen auf {{theme}}",
  sub: "Nur {{theme}} nutzt dieses Aussehen. Auf anderen Etagen behält dieser Agent seine Figur.",
  body: "Körper",
  colours: "Farben",
  shirt: "Hemd",
  custom: "Eigene Farbe"
};
const projectTheme$5 = {
  title: "WÄHLE EIN PROJEKT-THEME",
  intro: "Das neue Projekt startet auf dieser Etage. Du kannst sie später in den Einstellungen ändern, und alle Agenten ziehen mit um.",
  folder: "Neues Projekt in {{path}}",
  starts: "{{god}} startet dieses Projekt",
  captain: "{{god}} nimmt im Kapitänssessel Platz",
  office: "Die originale Büroetage",
  starhike: "Die Brücke des Raumschiffs",
  create: "Projekt anlegen",
  notEmpty: "Wähle einen leeren Ordner für ein neues Projekt.",
  errTag: "Ordner"
};
const integrity$5 = {
  paused: "pausiert",
  title: "Konnte nicht gelesen werden: {{file}}. Änderungen daran sind pausiert.",
  body: "Die App hat die Datei nicht überschrieben und bewahrt eine Kopie als {{copy}} auf. Repariere die Datei oder stell eine intakte Kopie wieder her; Änderungen laufen dann von selbst wieder an.",
  defaults: "Bis dahin läuft die App mit Standardeinstellungen.",
  show: "Datei anzeigen",
  file: {
    config: "Deine Einstellungen (config.json)",
    tasks: "Das Aufgaben-Board (tasks.json)",
    registry: "Die Agentenliste (registry.json)"
  },
  saveBlocked: "Nicht gespeichert: Deine Einstellungsdatei konnte nicht gelesen werden, daher sind Änderungen pausiert."
};
const graphics$5 = {
  auto: "Automatisch",
  gpu: "GPU",
  cpu: "Nur CPU",
  drawing: "Gezeichnet mit: {{what}}",
  onCpu: "dem Prozessor (CPU)",
  onCpuFallback: "dem Prozessor (CPU), weil keine Grafikkarte funktioniert hat",
  onGpuNoName: "der Grafikkarte (GPU); ihr Name ist noch nicht bekannt",
  unknown: "unbekannt; das System hat nichts gemeldet",
  restartNeeded: "Gespeichert. {{mode}} wird nach einem Neustart wirksam.",
  restartNow: "jetzt neu starten",
  confirm: "Ein Neustart stoppt die laufenden Agenten ({{count}}). Jetzt neu starten?",
  restart: "neu starten",
  later: "später",
  saveFailed: "Die Grafikeinstellung konnte nicht gespeichert werden. Es wurde nichts geändert."
};
const codexLayer$5 = {
  tag: "nicht gestartet",
  title: "{{agent}} wurde nicht gestartet. Dieser Ordner hat eigene Codex-Einstellungen.",
  body: "Startet {{agent}} hier, lädt Codex auch diese Dateien aus dem Repository, ungeprüft. Sie können MCP-Server starten, Hooks ausführen und Befehlsregeln festlegen:",
  kind: {
    config: "Einstellungen, die MCP-Server starten können",
    hooks: "Hooks, also Befehle, die bei Ereignissen des Agenten laufen",
    rules: "Befehlsregeln, die festlegen, was er ausführen darf",
    agents: "Agentendateien, die MCP-Server starten und die Anweisungen eines Agenten festlegen können",
    hookFiles: "Hook-Dateien, die Befehle ausführen können"
  },
  more: "und {{count}} weitere Dateien",
  more_one: "und 1 weitere Datei",
  unreadable: "hier gibt es keine Einstellungsdateien, die die App lesen konnte; sicherheitshalber zählt sie den Ordner trotzdem mit",
  allowAll: "diese Ordner erlauben und starten",
  trust: "Erlaube das nur, wenn du diesem Repository vertraust. Du kannst es unter Einstellungen, Agenten & Modelle widerrufen.",
  allow: "diesen Ordner erlauben und starten",
  notNow: "nicht jetzt"
};
const history$5 = {
  prompt: "PROMPT",
  reply: "ANTWORT",
  start: "Beginn dieser Sitzung",
  compacted: "Unterhaltung komprimiert",
  loadOlder: "Ältere laden",
  jump: "Zum Neuesten springen",
  footer: "Nur lesbar, aus dem eigenen Protokoll von {{engine}} zu dieser Sitzung.",
  cut: "(gekürzt)",
  empty: "Noch nichts da. Der Verlauf erscheint nach der ersten Antwort des Agenten.",
  unsupported: "Diese Engine führt kein Protokoll, das die App lesen kann. Das Terminal ist der einzige Verlauf.",
  readFailed: "Der Verlauf konnte nicht gelesen werden. Die App versucht es gleich erneut."
};
const where$5 = {
  history: "Verlauf"
};
const setupPanel$5 = {
  versionNotice: "Installiert: {{installed}}. Diese App ist mit {{pinned}} getestet. Es wurde nichts geändert.",
  title: "VORAUSSETZUNGEN",
  checking: "Prüfe, was installiert ist…",
  summary: "{{ready}} von {{total}} bereit{{missing}}",
  summaryMissing: " · empfohlen, aber fehlend: {{count}}",
  recheck: "erneut prüfen",
  checkingBtn: "wird geprüft…",
  statusReady: "BEREIT",
  statusMissing: "FEHLT",
  statusNotSetUp: "NICHT EINGERICHTET",
  recommended: "empfohlen",
  docs: "Doku →",
  askDesc: "{{godName}} kann {{count}} fehlendes empfohlenes Tool für dich installieren. Das füllt sein Auftragsfeld aus. Es läuft nichts, bis du es abschickst.",
  askDescPlural: "{{godName}} kann die {{count}} fehlenden empfohlenen Tools für dich installieren. Das füllt sein Auftragsfeld aus. Es läuft nichts, bis du es abschickst.",
  allReady: "Alles Empfohlene ist installiert. Die einzelnen Engines oben sind optional: Richte nur die ein, die du nutzt.",
  askMichael: "{{godName}} bitten, alles einzurichten",
  sections: {
    prerequisites: {
      title: "Voraussetzungen",
      blurb: "Die Grundlage, auf der alles andere aufbaut."
    },
    memory: {
      title: "Gedächtnisschicht",
      blurb: "Abruf nach Bedeutung über alles, was deine Agenten lernen."
    },
    engine: {
      title: "Agenten-Engines",
      blurb: "Die CLIs, auf denen deine Agenten laufen. Du brauchst nur die, die du wirklich nutzt, nicht alle."
    }
  }
};
const aiEngines$5 = {
  providers: "KI-ENGINE-ANBIETER (BYOK)",
  providersDesc: "Lokale Endpunkte und Standardmodelle für die Engines OpenCode, Crush, pi.dev und Qwen. Ihre API-Schlüssel findest du unter Integrationen, Schlüssel und Secrets. Claude Code und Codex nutzen ihre eigene Anmeldung.",
  apiKeys: "API-SCHLÜSSEL",
  setCheck: "gesetzt ✓",
  keyStoredPlaceholder: "•••••••• (gespeichert, zum Ersetzen tippen)",
  keyPlaceholder: "{{label}}-Schlüssel einfügen",
  saved: "gespeichert",
  failed: "fehlgeschlagen",
  cleared: "gelöscht",
  localEndpoint: "LOKALER ENDPUNKT · STANDARDMODELL (JE ENGINE)",
  defaultModelPlaceholder: "Standardmodell (Anbieter/Modell)",
  runningOpenModels: "Du nutzt offene Modelle? Schritt-für-Schritt-Anleitungen:",
  runOnOpenModels: "Munder Difflin mit offenen Modellen betreiben",
  setUpMacMini: "auf einem Mac Mini einrichten",
  autoModeCaveat: "⚠ Im Auto-Modus laufen diese Engines mit vollem Zugriff auf Dateisystem + Shell (ohne Sandbox), wie im Bypass-Modus von Claude. Schalte den Auto-Modus aus (Allgemein), damit sie zuerst fragen. Die Live-End-to-End-Prüfung mit echten Modellaufrufen steht noch aus, bis deine Schlüssel / ein lokales LLM vorliegen."
};
const devicePicker$5 = {
  microphone: "Mikrofon",
  speaker: "Lautsprecher",
  systemDefault: "Systemstandard",
  namesHint: "Gerätenamen erscheinen, nachdem du zum ersten Mal eine Sprachsitzung gestartet und den Mikrofonzugriff erlaubt hast. Die Mikrofonwahl gilt ab der nächsten Verbindung von {{godName}}; der Lautsprecher wechselt sofort."
};
const realtimeToggle$5 = {
  talk: "Sprechen",
  connecting: "…",
  listening: "hört zu",
  speaking: "spricht",
  working: "arbeitet",
  helpOff: "Mit {{godName}} sprechen: Sprachsitzung starten",
  helpConnecting: "Verbinde mit {{godName}}…",
  helpListening: "Hört zu: {{godName}} hört dich (zum Beenden klicken)",
  helpSpeaking: "{{godName}} spricht (zum Beenden klicken)",
  helpWorking: "{{godName}} führt ein Tool aus, Mikrofon stumm (zum Beenden klicken)",
  noKeyTitle: "„Sprechen“ braucht deinen OpenAI-API-Schlüssel (für die Realtime-Sprach-API). Füge ihn unter Einstellungen → Stimme hinzu.",
  whyDisabled: "Warum ist „Sprechen“ deaktiviert?",
  popoverBody: "„Sprechen“ braucht einen OpenAI-API-Schlüssel. Er bleibt auf diesem Computer, und OpenAI rechnet pro Sprachminute ab.",
  setItUpNow: "jetzt einrichten",
  createKeyAt: "Schlüssel erstellen unter"
};
const updatesSection$5 = {
  title: "Updates",
  onVersion: "Du hast v{{v}}",
  checkingDetail: "Suche nach einer neueren Version…",
  availableHeadline: "v{{version}} ist verfügbar",
  availableDetail: "Du hast v{{v}}. Lade die neue Version jetzt herunter; sobald sie bereit ist, wirst du zum Neustart aufgefordert.",
  downloadBtn: "v{{version}} herunterladen",
  downloadingHeadline: "v{{version}} wird heruntergeladen",
  downloadingDetail: "{{percent}} % erledigt. Du kannst weiterarbeiten; den Neustart löst du selbst aus.",
  downloadedHeadline: "v{{version}} ist bereit zur Installation",
  downloadedDetail: "Starte Munder Difflin neu, um das Update von v{{v}} abzuschließen.",
  restartBtn: "Neu starten und aktualisieren",
  manualDetail: "Diese Installation kann sich nicht selbst aktualisieren. Lade das Update von der Release-Seite herunter.",
  manualDetailReason: "Diese Installation kann sich nicht selbst aktualisieren ({{reason}}). Lade das Update von der Release-Seite herunter.",
  openReleaseBtn: "Release-Seite öffnen",
  errorHeadline: "Update-Prüfung fehlgeschlagen",
  errorDetail: "{{message}} (du hast v{{v}}).",
  retryBtn: "Erneut versuchen",
  latestHeadline: "v{{v}} ist die neueste Version",
  latestDetail: "Du bist schon auf dem neuesten Stand. Es gibt nichts zu installieren.",
  checkAgainBtn: "Erneut prüfen",
  idleDetail: "Updates werden automatisch alle 6 Stunden gesucht. Prüf jetzt, wenn du sichergehen willst.",
  checkBtn: "Nach Updates suchen",
  downloadManually: "manuell herunterladen",
  downloadManuallyTitle: "Den Installer für v{{version}} herunterladen und die App selbst ersetzen",
  manualDownloadingTitle: "<b>v{{version}} wird in deinem Browser heruntergeladen.</b>",
  manualDownloadingBody: "Wenn der Download fertig ist, beende diese App, installiere die neue Version über die aktuelle, öffne sie und wähle dasselbe Projekt. Unter {{os}}:"
};
const triggersTab$5 = {
  intro: "Alles, was Arbeit starten kann, ohne dass du etwas tippst.",
  schedules: "ZEITPLÄNE",
  schedulesBlurb: "Einen Prompt in festem Rhythmus ausführen.",
  context: "KONTEXT",
  contextBlurb: "Einen Agenten komprimieren oder leeren, wenn sich sein Kontext füllt.",
  webhooks: "WEBHOOKS",
  webhooksBlurb: "Ein externes System Arbeit einreichen lassen.",
  network: "Netzwerk",
  networkBlurb: "Was Teammitglieder deiner Organisation auf diesem Rechner erreichen dürfen."
};
const contextSection$5 = {
  cloud: {
    notYet: "Gespeichert, aber noch nicht aktiv. Agenten in deinem {{office}} werden noch nicht automatisch komprimiert oder geleert. Deine Regeln bleiben erhalten. In deinem {{mainOffice}} greifen sie wie gewohnt.",
    summary: "{{rules}}, gespeichert",
    unread: "Die Regeln konnten nicht gelesen werden. Dein {{office}} war nicht erreichbar, daher gibt es hier nichts zu ändern. Es wurde nichts geändert.",
    tryAgain: "Erneut versuchen"
  },
  loading: "Einen Moment…",
  intro: "Komprimieren läuft, wenn die Runde eines Agenten endet und sein Kontext die Schwelle erreicht oder überschreitet. Eine Engine, die keine Token-Zahl meldet, wird stattdessen nach Timer komprimiert. Leeren läuft nach seinem Timer, sobald der Kontext mindestens so voll ist wie seine Schwelle. Eine Schwelle von 0 % heißt: nur der Timer.",
  compact: "Komprimieren",
  compactBlurb: "Fasst den Kontext zusammen, damit der Gesprächsfaden weiterläuft.",
  clear: "Leeren",
  clearBlurb: "Verwirft den Kontext. Es wird nichts zusammengefasst.",
  clearCaution: "Leeren wirft den Kontext weg. Es ist keine kleinere Form des Komprimierens. Ein Agent mitten in einer Aufgabe vergisst, was er gerade getan hat. Lass das aus, es sei denn, du bewahrst Kontext auf andere Weise auf.",
  extraFocus: "ZUSÄTZLICHER FOKUS",
  extraFocusHint: "Wird an den Komprimierungsbefehl des Anbieters angehängt. Leer wird nur der Befehl gesendet.",
  extraFocusPlaceholder: "Was die Zusammenfassung behalten muss…",
  command: "BEFEHL",
  commandHint: "Wird wörtlich gesendet. Leer wird nur der Befehl zum Leeren gesendet.",
  bothOff: "beide aus",
  off: "Aus.",
  hintEvery: "Alle {{interval}}, sobald der Kontext {{pct}} % überschreitet.",
  noSoonerThan: "HÖCHSTENS EINMAL ALLE",
  contextBar: "KONTEXT-SCHWELLE",
  contextBarHint: "Wie voll das Fenster sein muss, bevor dies laufen darf. 0 % = nur nach Zeit.",
  bigWindows: "SCHWELLE BEI GROSSEN FENSTERN",
  bigWindowsHint: "Gilt für Fenster mit ~1M Tokens, in denen schon ein kleinerer Anteil eine enorme Textmenge ist.",
  hintCompact: "Wenn eine Runde bei {{pct}} % ({{tokens}} Tokens) endet, oder bei {{large}} % ({{largeTokens}} Tokens) in einem 1M-Fenster.",
  fallbackEvery: "ERSATZ-TIMER FÜR ENGINES OHNE TOKEN-ZAHL",
  fallbackEveryHint: "Ein Agent, der eine Token-Zahl meldet, wartet nicht darauf. Er wird komprimiert, wenn seine Runde an der Schwelle endet.",
  tokensSmall: "{{tokens}} Tokens bei einem 200k-Fenster.",
  tokensLarge: "{{tokens}} Tokens bei einem 1M-Fenster.",
  compactBarHint: "Das Komprimieren läuft, wenn eine Runde bei dieser Größe endet.",
  zeroBarHint: "0 % = nur der Timer.",
  switchClear: "Bei Arbeitswechsel leeren",
  switchClearBlurb: "Wird ein Agent für andere Arbeit geweckt als die, an der er gerade sitzt, und ist seine Sitzung alt genug, schreibt er seine Übergabe, sein Kontext wird geleert, und dann bekommt er die neue Arbeit.",
  switchClearHint: "Bei einem Arbeitswechsel, nach {{interval}} in einer Sitzung.",
  switchClearAfter: "NUR NACH EINER SITZUNG VON",
  switchClearHeld: "Das Leeren wartet, solange beim Agenten ein Sub-Agent läuft. Eine Engine ohne Befehl zum Leeren bleibt unberührt.",
  switchClearCodexSize: "Codex-Agenten werden außerdem geleert, wenn ihre Gesprächsdatei 100 MB überschreitet, auch wenn dies aus ist."
};
const schedulesSection$5 = {
  justNow: "gerade eben",
  ago: "vor {{unit}}",
  "in": "in {{unit}}",
  summaryNone: "keine",
  summary: "{{on}} von {{total}} aktiv",
  nothingScheduled: "Noch nichts geplant.",
  addSchedule: "Zeitplan hinzufügen",
  newSchedule: "NEUER ZEITPLAN",
  label: "BEZEICHNUNG",
  labelPlaceholder: "Wofür dieser Lauf ist",
  goesTo: "GEHT AN",
  everyone: "alle",
  prompt: "PROMPT",
  promptPlaceholder: "Wird bei jedem Lauf wortwörtlich gesendet.",
  fired: "ausgelöst {{time}}",
  notFired: "noch nicht ausgelöst",
  next: "nächster Lauf {{time}}",
  beat: "♥ Puls",
  noPrompt: "Kein Prompt festgelegt.",
  saved: "gespeichert",
  when: "WANN",
  beatCeiling: "Der Puls passt sich daran an, wie ruhig es auf der Etage ist. Das hier ist also die Obergrenze, nicht der genaue Abstand."
};
const webhooksSection$5 = {
  summaryNone: "keine",
  summary: "{{count}} · {{state}}",
  live: "online",
  offline: "offline",
  intro: "Wer eine URL und ihr Secret hat, kann Arbeit einreichen. Jeder Endpunkt hat sein eigenes Secret, sodass das Widerrufen eines Aufrufers die anderen nicht betrifft.",
  noEndpoints: "Noch keine Endpunkte.",
  minting: "wird erstellt…",
  addWebhook: "Webhook hinzufügen",
  newEndpointHint: "Ein neuer Endpunkt ist zunächst ausgeschaltet. Kopiere seine URL und sein Secret und schalte ihn dann ein.",
  unnamed: "unbenannt",
  reachable: "erreichbar",
  noUrlYet: "noch keine URL",
  serverOffline: "Server offline",
  name: "NAME",
  namePlaceholder: "Wer das aufruft",
  postTo: "POST AN",
  noAddressYet: "Dieser Endpunkt hat noch keine öffentliche Adresse. Sie erscheint, sobald der Tunnel ihn erfasst.",
  serverNotListening: "Der Webhook-Server lauscht nicht, daher gibt es noch keine Adresse zum Weitergeben.",
  secret: "SECRET",
  secretHint: "Aufrufer senden es im Header x-md-webhook-secret mit.",
  trust: "VERTRAUEN",
  bodySchema: "BODY-SCHEMA",
  editSchema: "Schema bearbeiten",
  schemaDesc: "wie ein eingehender Body aussehen muss",
  notValidJson: "Kein gültiges JSON: {{error}}. Es wurde nichts gespeichert.",
  saved: "gespeichert",
  saveSchema: "Schema speichern",
  sure: "Sicher?",
  deleteIt: "löschen",
  keep: "behalten"
};
const triggersUi$5 = {
  custom: "benutzerdefiniert",
  customEllipsis: "benutzerdefiniert…",
  min: "Min.",
  every: "alle…",
  onDays: "an Tagen…",
  at: "um",
  weekdays: "werktags",
  everyDay: "täglich",
  pickDayHint: "Wähle mindestens einen Tag, sonst läuft das nie."
};
const triggerHistory$5 = {
  justNow: "gerade eben",
  ago: "vor {{unit}}",
  "in": "in {{unit}}",
  kindDirective: "Anweisung",
  kindCommunication: "Kommunikation",
  decisionPending: "braucht dich",
  decisionApproved: "genehmigt",
  decisionRejected: "abgelehnt",
  decisionAuto: "automatisch erlaubt",
  emptyMessage: "(leere Nachricht)",
  showLess: "weniger anzeigen",
  showAll: "alle {{count}} Zeichen anzeigen",
  tailRejected: "Du hast das abgelehnt. Es wurde nichts an den hive gesendet.",
  tailNoReply: "Noch keine Antwort. {{godName}} kümmert sich darum.",
  waitingForYou: "WARTET AUF DICH",
  unnamedSource: "unbenannte Quelle",
  from: "von",
  to: "an",
  unknown: "unbekannt",
  theySent: "SIE SCHRIEBEN",
  weReplied: "WIR ANTWORTETEN",
  weSent: "WIR SCHRIEBEN",
  pendingDirectiveDesc: "Genehmigst du, geht das an {{godName}}, der den hive daran arbeiten lässt. Lehnst du ab, wird es verworfen, und nichts läuft.",
  pendingDesc: "Genehmigst du, liest {{godName}} das. Lehnst du ab, wird es verworfen, und nichts läuft.",
  approveTitle: "Diese Nachricht an {{godName}} weiterleiten",
  oneSec: "einen Moment…",
  approve: "genehmigen",
  rejectTitle: "Diese Nachricht verwerfen. Es wird nichts gesendet",
  reject: "ablehnen",
  task: "AUFGABE {{id}}",
  sectionWebhooks: "Webhooks",
  sectionWebhooksBlurb: "Alles, was an deine Webhook-Endpunkte gesendet wurde, neben der Antwort von {{godName}}.",
  heldOne: "Eine Nachricht wird zurückgehalten und wartet auf dein Ja oder Nein.",
  heldMany: "{{count}} Nachrichten werden zurückgehalten und warten auf dein Ja oder Nein.",
  decideFailed: "Das hat nicht geklappt. Versuch es erneut.",
  clearFailed: "Konnte nicht geleert werden. Versuch es erneut.",
  emptyWebhookTitle: "Noch keine Webhook-Nachrichten.",
  emptyWebhookBody: "Wenn etwas an einen deiner Endpunkte gesendet wird, landet es hier, darunter die Antwort von {{godName}}. Bisher hat sich noch nichts gemeldet. Füge unter Webhooks einen Endpunkt hinzu, um eine URL zu bekommen, die du weitergeben kannst.",
  clearConfirm: "Alle {{count}} Nachrichten löschen? Der Verlauf ist dann endgültig weg.",
  deleteThem: "löschen",
  keepThem: "behalten",
  clearHistoryTitle: "Den Verlauf dieses Abschnitts löschen",
  clearHistory: "Verlauf leeren"
};
const fileTree$5 = {
  loading: "lädt…",
  copyPathTitle: "Pfad in die Zwischenablage kopieren",
  namePlaceholder: "Name",
  newFile: "Neue Datei",
  newFolder: "Neuer Ordner",
  rename: "Umbenennen",
  copyPath: "Pfad kopieren",
  moveToBin: "In den Papierkorb"
};
const fileEditor$5 = {
  file: "DATEI",
  edit: "bearbeiten",
  preview: "Vorschau",
  editTitle: "Quelltext bearbeiten",
  previewTitle: "Gerenderte Vorschau (der gespeicherten Datei)",
  openInIde: "in IDE öffnen",
  openInIdeTitle: "Diese Datei in der vollständigen IDE öffnen",
  closeTitle: "Schließen (Esc)"
};
const gitTab$5 = {
  notARepo: "Kein Git-Repo.",
  notARepoHint: "Führe git init im Terminal des Agenten aus.",
  detachedHead: "LOSGELÖSTER HEAD",
  refresh: "aktualisieren",
  sectionStatus: "Status",
  sectionBranches: "Branches",
  sectionLog: "Log",
  staged: "vorgemerkt",
  changes: "Änderungen",
  untracked: "unversioniert",
  clean: "Arbeitsverzeichnis unverändert",
  noCommits: "noch keine Commits",
  modified: "geändert",
  added: "hinzugefügt",
  deleted: "gelöscht",
  renamed: "umbenannt",
  unmerged: "nicht zusammengeführt",
  copyPath: "Pfad kopieren"
};
const fullscreenTerminal$5 = {
  showAgentList: "Agentenliste anzeigen",
  hideAgentList: "Agentenliste ausblenden, Terminal in voller Breite",
  lightTheme: "Zum hellen Theme wechseln",
  darkTheme: "Zum dunklen Theme wechseln",
  toggleTheme: "Dunkelmodus umschalten",
  exitFullscreen: "Fokusmodus verlassen (Esc)",
  addAgent: "Agent hinzufügen",
  respawnTitle: "Aus der letzten Sitzung neu starten: {{names}}. Gleiche IDs; Gedächtnis und Posteingänge werden automatisch wieder verbunden",
  contextTitle: "Kontext: {{used}} / {{limit}} Tokens ({{pct}} %)",
  modelTitle: "Modell: {{model}}",
  cliDefault: "CLI-Standard",
  closeAgent: "{{name}} schließen: beendet den Prozess und archiviert den Agenten",
  ideTip: "IDE öffnen: Dateien im Arbeitsbereich von {{name}} durchsuchen und bearbeiten und nicht committete Änderungen als Diff sehen.",
  openIdeAria: "IDE öffnen",
  openTerminalTip: "Öffnet dein System-Terminal in {{cwd}}: eine normale Shell im Ordner dieses Agenten, getrennt vom eigenen Terminal des Agenten.",
  openTerminalAria: "Ein System-Terminal im Ordner dieses Agenten öffnen"
};
const memoryPanel$5 = {
  pill: "🧠 Gedächtnis",
  pillActive: "🧠 Gedächtnis",
  openTitle: "Das gemeinsame Gedächtnis durchsuchen, das deine Agenten aufbauen",
  title: "HIVE-GEDÄCHTNIS",
  intro: "Was sich deine Agenten über Sitzungen hinweg merken, gemeinsam für alle. Durchsuche es nach Bedeutung, nicht nur nach exakten Wörtern.",
  notSetUp: "Nicht eingerichtet",
  onReady: "An · bereit",
  onGettingReady: "An · wird vorbereitet…",
  turnOff: "Ausschalten",
  turnOn: "Einschalten",
  notInstalled: "Die Suche nach Bedeutung ist noch nicht installiert.",
  setUpInPrereqs: "unter Voraussetzungen einrichten →",
  plainNotesStill: "Auch ohne sie machen sich Agenten weiter einfache Notizen.",
  searchLanguage: "Suchsprache",
  modelFast: "Schnell",
  modelFastDetail: "nur Englisch · ~90 MB",
  modelMultilingual: "Mehrsprachig",
  modelMultilingualDetail: "alle Sprachen · ~300 MB",
  searchPlaceholder: "Nach Bedeutung suchen…",
  nothingMatched: "Noch keine Treffer.",
  searchFailed: "Suche fehlgeschlagen"
};
const threads$5 = {
  noSubject: "(kein Betreff)",
  empty: "Noch keine Unterhaltungen. Nachrichten, die dieser Agent erhält, erscheinen hier als Threads.",
  less: "weniger",
  more: "mehr",
  replyPlaceholder: "{{name}} antworten…",
  send: "Senden"
};
const skillsTab$5 = {
  installed: "Installiert",
  browse: "Entdecken",
  searchInstalled: "Installierte Skills durchsuchen…",
  searchCatalog: "Skill-Katalog durchsuchen…",
  categoryTitle: "Kategorien, wie vom Katalog veröffentlicht",
  allCategories: "alle Kategorien",
  allPublishers: "alle Herausgeber",
  loading: "lädt…",
  refresh: "aktualisieren",
  scanning: "Wird durchsucht…",
  noSkillsInstalled: "Noch keine Skills installiert. Öffne „Entdecken“, um zu sehen, was verfügbar ist.",
  nothingMatches: "Nichts passt zu dieser Suche.",
  openFolder: "Ordner öffnen",
  shipsWithApp: "wird mit der App geliefert",
  deleteConfirm: "{{name}} löschen?",
  removing: "wird entfernt…",
  uninstall: "deinstallieren",
  loadingCatalog: "Katalog wird geladen…",
  cachedCopy: "Zwischengespeicherte Kopie wird angezeigt ({{error}}).",
  matching: "{{count}} Treffer",
  matchingFirst: "{{count}} Treffer · die ersten {{shown}} werden angezeigt",
  curatedBy: "kuratiert von abubakarsiddik31/claude-skills-collection",
  installing: "wird installiert…",
  install: "installieren",
  learnMore: "mehr erfahren",
  installFailed: "Installation fehlgeschlagen",
  removeFailed: "konnte nicht entfernt werden",
  uninstallFailed: "Deinstallation fehlgeschlagen",
  catalogUnreachable: "Katalog nicht erreichbar"
};
const workersTab$5 = {
  stopping: "wird gestoppt",
  working: "arbeitet",
  liveWorkers: "Aktive Aushilfen",
  liveIntro: "Aushilfen, die {{godName}} für je einen Auftrag startet. Sie arbeiten bis zum Ende, antworten im Thread und werden dann abgebaut.",
  noneRunning: "Gerade laufen keine Aushilfen.",
  repliesToSlack: "antwortet in einem Slack-Thread",
  stoppingEllipsis: "wird gestoppt…",
  stop: "stoppen",
  workerIdTitle: "Aushilfe / PTY-ID",
  baseBranchTitle: "Basis-Branch, von dem der Worktree abgezweigt wurde",
  base: "Basis: {{branch}}",
  upSinceTitle: "Zeit seit dem Start",
  up: "läuft seit {{age}}",
  idleTitle: "Zeit seit der letzten Terminal-Ausgabe",
  ptyGone: "PTY beendet",
  idle: "inaktiv seit {{age}}",
  tokensTitle: "Tokens insgesamt (Eingabe+Ausgabe+Cache)",
  tokens: "Tokens {{value}}",
  uncapped: "ohne Limit",
  preserved: "Aufbewahrte Worktrees ({{count}})",
  preservedIntro: "Fertige Aushilfen, deren Worktree noch nicht integrierte Arbeit enthielt. Sie werden aufbewahrt, nie automatisch verworfen und erst aufgeräumt, sobald die Arbeit in ihrem Basis-Branch angekommen ist.",
  keptAgo: "seit {{age}} aufbewahrt"
};
const memoryGraph$5 = {
  topics: "Themen",
  refresh: "aktualisieren",
  readingMemory: "Gedächtnis wird gelesen…",
  topicsShown: "{{shown}} von {{total}} Themen angezeigt",
  loadingMemory: "Gedächtnis wird geladen…",
  messageLinks: "{{count}} Nachrichtenverbindungen",
  knowsAbout: "{{a}} weiß über „{{b}}“ Bescheid",
  messagesLast: "{{count}} Nachrichten · zuletzt: {{act}}",
  noMemory: "Noch nichts im Gedächtnis.",
  legendRequest: "Anfrage",
  legendQuery: "Frage",
  legendPropose: "Vorschlag",
  legendAgreeDone: "Zusage/erledigt",
  legendRefuse: "Ablehnung",
  legendInformTopic: "Info/Thema"
};
const integrations$5 = {
  where: {
    officeKey: {
      here: "Dieser Computer speichert keinen xAI Schlüssel. Grok nutzt hier seine eigene Anmeldung.",
      cloudLine: "Grok in deinem Cloud Office nutzt diesen Schlüssel, wenn keine xAI Anmeldung aktiv ist, pro Token abgerechnet. Auch die Claude Code und Codex Agenten deines Cloud Office können ihn lesen. Agenten, die nach dem Speichern starten, bekommen ihn.",
      kept: "In deinem Cloud Office ist ein Schlüssel gespeichert. Er wird nicht wieder angezeigt.",
      removing: "Wird beim Speichern aus deinem Cloud Office entfernt.",
      placeholder: "Schlüssel einfügen",
      replace: "Neuen Schlüssel einfügen, um ihn zu ersetzen",
      label: "xAI Schlüssel für dein Cloud Office"
    },
    title: "Wo es läuft",
    here: "Dieser Computer",
    cloud: "Cloud Office",
    chip: {
      here: "Dieser Computer",
      cloud: "Cloud Office",
      both: "Beide",
      off: "Aus"
    },
    hereOn: "An. Agenten auf diesem Computer können es nutzen.",
    hereOff: "Aus auf diesem Computer.",
    cloudOn: "An. Agenten in deinem Cloud Office können es nutzen, auch wenn dieser Computer schläft.",
    cloudOff: "Aus in deinem Cloud Office.",
    noOffice: "Du hast noch kein Cloud Office. Es lässt deine Agenten arbeiten, während dieser Computer schläft.",
    rent: "Cloud Office mieten",
    notSetUp: "Cloud Office nicht eingerichtet. Dein Plan enthält eines.",
    setUp: "Einrichten",
    away: "Gerade nicht mit diesem Computer verbunden. Öffne dein Cloud Office in der Seitenleiste, um hier alles zu sehen.",
    asleep: "Schläft gerade. Wecke dein Cloud Office, um hier alles zu sehen.",
    notYet: "Noch nicht verfügbar",
    connHere: "An. Der Schlüssel bleibt auf diesem Computer.",
    connNotYet: "Eine hier eingefügte Verbindung erreicht noch kein Cloud Office.",
    ghHere: "Agenten auf diesem Computer nutzen dein Token.",
    keyHere: "Engines auf diesem Computer, die diesen Schlüssel brauchen, nutzen ihn.",
    keyCloud: "Wenn an, nutzen Engines in deinem Cloud Office, die diesen Schlüssel annehmen, ihn statt ihrer eigenen Anmeldung, pro Token abgerechnet. Auch die Claude Code und Codex Agenten deines Cloud Office können ihn lesen. Agenten, die nach dem Speichern starten, bekommen ihn.",
    keyNotYet: "Schlüssel von KI Anbietern erreichen noch kein Cloud Office.",
    secretHere: "Auf diesem Computer gespeichert. Seine Agenten können es lesen.",
    slack: {
      answersIn: "Antwortet in",
      cloudLine: "Läuft, während dieser Computer schläft.",
      hereLine: "Nur, solange dieser Computer wach ist.",
      now: "Antwortet jetzt hier.",
      pickedForYou: "Für dich gewählt.",
      notSetUp: "Slack antwortet in {{place}}, sobald es eingerichtet ist.",
      moves: "Slack zieht beim Speichern nach {{place}} um.",
      placeHere: "diesem Computer",
      placeCloud: "deinem {{office}}",
      postTitle: "Agenten können in Slack posten",
      postLine: "Agenten dürfen in Slack eine Nachricht beginnen, nicht nur antworten.",
      postOn: "Agenten können von hier Nachrichten beginnen.",
      postOff: "Agenten antworten von hier nur.",
      postSetUp: "Richte zuerst Slack ein, dann wähle, von wo Agenten posten.",
      postNotHere: "Heute kann nur der Ort posten, an dem Slack antwortet.",
      postNotSaved: "Posten in deinem Cloud Office konnte nicht gespeichert werden."
    }
  },
  nango: {
    item: {
      title: "Mit Nango verbinden",
      line: "Integrationen, gesichert mit Nango",
      connected: "{{n}} verbunden"
    },
    search: "Integrationen suchen",
    connected: "Verbunden",
    all: "Alle Integrationen",
    edit: "Bearbeiten",
    remove: "Entfernen",
    open: "Seite öffnen",
    card: {
      notCallable: "Agenten können es noch nicht aufrufen"
    },
    editNote: "Eine erneute Anmeldung bei diesem Konto ist noch nicht möglich. Um ein anderes Konto zu nutzen, entferne dieses und verbinde neu.",
    again: "Erneut anmelden",
    againLine: "Melde dich über Nango erneut bei {{app}} an, mit demselben oder einem anderen Konto. Seine Agenten und wo es läuft bleiben, wie sie sind.",
    waiting: "Schließe den Vorgang im Browser ab. Das Konto erscheint hier von selbst, sobald du angemeldet bist.",
    againWaiting: "Schließe den Vorgang im Browser ab. Das hier aktualisiert sich von selbst, sobald du wieder angemeldet bist.",
    againExpired: "Die Anmeldeseite ist abgelaufen. Drücke Erneut anmelden für eine neue.",
    againFailed: "Die erneute Anmeldung konnte nicht starten. Versuche es noch einmal, oder entferne es und verbinde neu.",
    againHere: "Öffne das Fenster dieses Macs, um dich erneut anzumelden.",
    againToast: "{{provider}} ist erneut angemeldet.",
    done: "Fertig",
    connectedLine: "{{app}} ist verbunden.",
    againDone: "{{app}} ist erneut angemeldet."
  },
  hub: {
    head: {
      title: "Integrationen",
      summary: "{{set}} eingerichtet · zu prüfen: {{look}}"
    },
    mach: {
      here: "Dieser Rechner",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "Apps und Dienste",
      providers: "KI-Anbieter",
      keys: "Schlüssel und Secrets"
    },
    kind: {
      "in": "Eingehende Ereignisse",
      inBody: "Draußen passiert etwas, und dein Büro wacht auf, um sich darum zu kümmern.",
      use: "Für Agenten nutzbar",
      useBody: "Deine Agenten handeln in anderen Diensten, mit einer Anmeldung oder einem API-Token.",
      count: "{{n}} aktiv",
      all: "Alle anzeigen"
    },
    name: {
      account: "{{app}}-Konto",
      slackApp: "Slack-App",
      githubGit: "GitHub für git und gh"
    },
    preset: {
      token: {
        use: "API-Token, für Agenten nutzbar",
        both: "API-Token, bringt Arbeit herein, für Agenten nutzbar"
      }
    },
    list: {
      search: "Apps und Dienste durchsuchen",
      connected: "Verbunden",
      elsewhere: "In einem anderen Büro",
      webhooks: "Webhooks",
      others: "Alle Apps und Dienste",
      custom: "Eigene APIs",
      nango: "Anmelden über Nango",
      preset: "Vorgaben",
      addHook: "Webhook hinzufügen",
      none: "Keine Treffer."
    },
    line: {
      "in": "Bringt Arbeit herein",
      use: "Für Agenten nutzbar",
      both: "Bringt Arbeit herein, für Agenten nutzbar",
      answered: "beantwortet von {{name}}",
      repos: "{{n}} Repositories",
      allRepos: "alle Repositories",
      keyFailed: "Schlüssel fehlgeschlagen"
    },
    chip: {
      on: "An",
      off: "Aus",
      live: "Läuft",
      look: "Zu prüfen",
      connected: "Verbunden",
      soon: "Demnächst",
      waiting: "Warte auf GitHub",
      token: "Mit Token verbunden"
    },
    sec: {
      "in": "Eingehende Ereignisse",
      use: "Was Agenten tun können",
      activity: "Aktivität"
    },
    "in": {
      off: "Aus. Verbinden schaltet diese nicht ein.",
      "switch": "Mein Büro wecken, wenn das passiert",
      pr: "Pull Requests",
      issues: "Issues",
      checks: "Fehlgeschlagene Checks",
      push: "Pushes",
      who: "Wer antwortet",
      address: "Adresse zum Einfügen in {{app}}",
      secret: "Secret",
      copy: "Kopieren",
      noEvents: "{{app}} bringt von sich aus keine Ereignisse herein. Um dein Büro aus {{app}} heraus zu wecken, füge einen Webhook hinzu."
    },
    use: {
      gh: {
        line: "Eine Verbindung. git, gh und die GitHub-API nutzen sie alle, auf diesem Rechner und in deinem Cloud Office.",
        connect: "GitHub verbinden",
        waiting: "Schließ den Vorgang in deinem Browser ab. Diese Seite aktualisiert sich von selbst.",
        account: "Bei GitHub angemeldet als {{who}}",
        can: "Deine Agenten können mit git klonen und pushen, gh nutzen sowie Issues und Pull Requests in diesen Repositories lesen und ändern.",
        adv: "GitHub Enterprise oder ein anderer Host: Token verwenden",
        host: "Host",
        old: "Du hast noch zwei GitHub-Tokens von früher: GitHub-API und Git-Repositories. Sie funktionieren weiter. Verbinde dich einmal, um beide zu ersetzen.",
        tokenOnly: "Füge einen Token ein. git, gh und die GitHub-API nutzen ihn alle.",
        tokened: "Mit einem Token verbunden. git, gh und die GitHub-API nutzen ihn alle. Der Token bestimmt, welche Repositories sie erreichen können.",
        cloudLine: "Dadurch wird eine Kopie des Tokens dieses Rechners an dein Cloud Office gesendet. git, gh und die GitHub-API nutzen ihn dort.",
        cloudNoToken: "Verbinde zuerst GitHub auf diesem Rechner oder richte es in einem Fenster deines Cloud Office ein.",
        restart: "Ein laufender Agent bekommt einen neuen Token, wenn er neu startet."
      },
      repos: "Repositories",
      reposAll: "Alle Repositories",
      reposSel: "Ausgewählte Repositories",
      reposMore: "Nicht aufgeführt? Füge es auf GitHub hinzu",
      agents: "Welche Agenten",
      agentsAll: "Alle Agenten",
      agentsSel: "Ausgewählte Agenten",
      token: "API-Token",
      tokenSave: "Agenten sehen den Token nie.",
      customHelp: "Richte die Basis-URL auf eine beliebige REST-API und wähle dann, wie sie den Schlüssel erwartet: als Bearer-Token, als Header mit selbst gewähltem Namen, als Header mit Präfixwort, als Query-Parameter, per HTTP Basic oder gar nicht.",
      moreFields: "Weitere Einstellungen",
      test: "Verbindung testen",
      disconnect: "Trennen",
      connect: "Verbinden",
      cloudSw: "Im Cloud Office nutzen",
      noAct: "Ein Webhook bringt nur Ereignisse herein. Nichts hier lässt Agenten handeln.",
      soon: "Die Anmeldung bei {{app}} kommt bald. Es gibt noch nichts einzurichten.",
      keyFailed: "Dieser Schlüssel hat seinen Test nicht bestanden. Agenten können {{app}} erst nutzen, wenn er besteht.",
      signedIn: "Agenten nutzen deine Anmeldung bei {{app}}. Sie sehen nie das Passwort oder den Token."
    },
    sl: {
      what: "Leute schreiben deinem Büro in Slack, und der Agent deiner Wahl antwortet im Thread.",
      line: "Slack-Leitung",
      useLine: "Agenten antworten nur über diese Leitung. Slack wird Agenten nicht als Dienst angeboten, um anderswo zu lesen oder zu posten.",
      post: "Selbstständig in Slack posten",
      postLine: "Updates posten, die nicht in Slack begonnen haben.",
      setup: "Einrichtung: Tokens und Kanal",
      bot: "Bot-Token",
      app: "App-Token",
      channel: "Kanal-ID",
      manifest: "Manifest kopieren"
    },
    cl: {
      hook: "Ein Cloud Office kann noch keine Webhook-Aufrufe annehmen."
    },
    foot: {
      idle: "Nichts wird automatisch gespeichert. Drücke Speichern, um Änderungen zu übernehmen.",
      discard: "Verwerfen",
      save: "Speichern"
    },
    cancel: "Abbrechen",
    prov: {
      line: "Die Schlüssel, mit denen die Engines deiner Agenten laufen."
    },
    keys: {
      line: "Eigene Secrets, die Agenten über ihren Namen nutzen."
    },
    key: {
      saved: "Gespeichert",
      unset: "Nicht gesetzt"
    }
  },
  slack: {
    answersIn: {
      title: "Antwortet in",
      desc: "Eine Slack-App antwortet in einem Büro. Beim Umziehen wird Slack zuerst dort ausgeschaltet, wo es gerade antwortet.",
      auto: "Automatisch (gerade {{office}})",
      here: "{{office}} (dieser Rechner)",
      moving: "Wird umgezogen",
      moved: {
        word: "Slack antwortet jetzt in deinem {{office}}.",
        offHere: "Auf diesem Rechner ist es aus.",
        offThere: "In deinem {{office}} ist es aus."
      },
      still: "Nichts geändert. Slack antwortet weiterhin in deinem {{where}}.",
      unreachable: "Dein {{office}} war nicht erreichbar.",
      refused: "Dein {{office}} hat abgelehnt.",
      badTarget: "Dieses Büro ist hier nicht bekannt.",
      failed: "Slack konnte nicht umgezogen werden.",
      force: {
        word: "Dein {{office}} ist nicht erreichbar, daher ist Slack dort eventuell noch an.",
        text: "Wenn du es hier trotzdem einschaltest, antworten eventuell beide, bis dein {{office}} wieder erreichbar ist, und die Nachrichten verteilen sich auf beide.",
        button: "Hier trotzdem einschalten"
      },
      forced: {
        word: "Slack antwortet jetzt auf diesem Rechner.",
        text: "Das Cloud Office war nicht erreichbar, daher ist Slack dort eventuell noch an. Bis es erreicht wird, antworten eventuell beide und die Nachrichten verteilen sich auf beide."
      },
      missing: {
        word: "Slack ist noch nicht eingerichtet.",
        text: "Verbinde zuerst Slack auf diesem Rechner und wähle dann, wo es antwortet."
      },
      tryAgain: "Erneut versuchen",
      rowLine: "Wähle das Büro, in dem Slack antwortet.",
      whose: "Die Slack-App gehört diesem Rechner und wird in seinem eigenen Fenster eingerichtet. Der Umzug bringt sie ins Büro."
    }
  },
  errLabel: "Gib eine Bezeichnung ein.",
  errId: "Aus der Bezeichnung ließ sich keine gültige ID ableiten.",
  errBaseUrl: "Die Basis-URL ist erforderlich.",
  errBaseUrlFormat: "Die Basis-URL muss https:// verwenden (oder http://127.0.0.1 / localhost für ein lokales Ziel).",
  errHeader: "Der Header-Name muss 1 bis 64 Zeichen lang sein und darf nur A bis Z, 0 bis 9 oder „-“ enthalten.",
  couldNotSave: "Speichern fehlgeschlagen.",
  added: "Integration hinzugefügt.",
  updated: "Integration aktualisiert.",
  removed: "„{{label}}“ entfernt.",
  couldNotRemove: "Entfernen fehlgeschlagen.",
  testFailed: "Der Test konnte nicht ausgeführt werden.",
  connected: "✓ Verbunden",
  connectedWith: "✓ Verbunden ({{status}})",
  failed: "✕",
  backToList: "← Integrationen",
  pickTemplate: "Vorlage wählen",
  galleryDesc: "Wähle, was du verbindest. Die Vorlage legt die Standardwerte fest. Für alles, was nicht aufgeführt ist, wähle Custom REST.",
  anyHttpApi: "Beliebige HTTP-API",
  "continue": "weiter",
  backToTemplates: "← Vorlagen",
  needsSecret: "Benötigt: {{label}}",
  publicApi: "Öffentliche API, kein Secret nötig",
  label: "Bezeichnung",
  labelHint: "Wird in deiner Liste angezeigt. ID",
  fixed: "fest",
  baseUrl: "Basis-URL",
  baseUrlHint: "Von der Vorlage {{label}} festgelegt.",
  preset: "Voreinstellung",
  authentication: "Authentifizierung",
  setByTemplate: "von der Vorlage festgelegt",
  headerName: "Header-Name",
  headerHint: "Das Secret wird als {{header}}: <secret> gesendet.",
  saved: "gespeichert",
  replaceKey: "Schlüssel ersetzen",
  pasteYour: "Einfügen:",
  writeOnly: "Nur schreibbar",
  secretDesc: "Im Hauptprozess verschlüsselt und nie wieder angezeigt. Um ihn zu ändern, füge einen neuen Schlüssel ein. Der alte lässt sich nicht mehr auslesen.",
  blankKeepsKey: "Leer lassen, um den gespeicherten Schlüssel zu behalten.",
  availability: "Verfügbarkeit",
  enabled: "aktiviert",
  disabled: "deaktiviert",
  availableToAll: "✓ Für jede Aushilfe verfügbar",
  notAvailableYet: "Noch nicht für Aushilfen verfügbar",
  addSecretToEnable: "Füge ein Secret hinzu und aktiviere die Integration, um sie verfügbar zu machen.",
  readyOnceSaved: "Bereit, sobald gespeichert.",
  disabledNoUse: "Deaktiviert. Keine Aushilfe kann sie nutzen.",
  v1Note: "Jede aktivierte Integration steht jeder Aushilfe zur Verfügung. Eine Freigabe pro Aushilfe kommt noch.",
  testConnection: "Verbindung testen",
  testing: "wird getestet…",
  testAfterSave: "Speichere zuerst die Integration und teste dann die Live-Verbindung.",
  testLiveDesc: "Führt mit dem gespeicherten Secret eine echte, nur lesende Prüfung gegen die Basis-URL aus.",
  saveIntegration: "Integration speichern",
  saveChanges: "Änderungen speichern",
  title: "Integrationen",
  titleDesc: "Verbinde externe Tools, damit deine Agenten sie lesen und darin handeln können. Secrets werden verschlüsselt im Hauptprozess gespeichert und nie wieder angezeigt.",
  addIntegration: "Integration hinzufügen",
  empty: "Noch keine Integrationen. Verbinde GitHub oder eine eigene REST-API, damit deine Agenten sie nutzen können.",
  addFirst: "erste Integration hinzufügen",
  count: "{{count}} Integrationen · {{usable}} für Aushilfen verfügbar",
  needsSecretShort: "Secret fehlt",
  test: "testen",
  edit: "bearbeiten",
  screen: {
    greyed: {
      inbound: {
        cloud: "Ein Cloud Office kann noch keine Webhook-Aufrufe annehmen."
      },
      slack: {
        cloud: "Ein Cloud Office kann noch keine Nachrichten aus Slack annehmen.",
        name: "Slack-Nachrichten"
      }
    },
    title: "Integrationen",
    summary: "{{set}} eingerichtet · {{look}} zu prüfen",
    orchestrator: "der Orchestrator",
    listLabel: "Liste der Integrationen",
    search: "Integrationen und Schlüssel durchsuchen",
    filter: {
      label: "Anzeigen",
      all: "Alle",
      look: "Zu prüfen"
    },
    group: {
      connected: "Verbundene Apps",
      providers: "Anbieter",
      chat: "Chat-Apps",
      webhooks: "Webhooks",
      apps: "Apps, die deine Agenten nutzen",
      keys: "Schlüssel und Secrets",
      accounts: "Deine Konten"
    },
    run: {
      providers: "KI-Anbieter",
      custom: "Eigene Secrets"
    },
    notAdded: "Noch nicht hinzugefügt. Agenten sehen den Schlüssel nie.",
    addApp: "App hinzufügen",
    noneConnected: "Noch nichts verbunden. Wähle unten eine App.",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}}: Schlüssel gespeichert",
      unset: "{{name}}: noch kein Schlüssel"
    },
    keysPage: {
      title: "Schlüssel und Secrets",
      line: "{{set}} von {{total}} Anbieterschlüsseln · {{custom}} eigene",
      chip: "{{n}} gespeichert",
      back: "Alle Schlüssel und Secrets",
      noSecrets: "Noch keine eigenen Secrets."
    },
    addWebhook: "Webhook hinzufügen",
    addSecret: "Secret hinzufügen",
    newSecret: "Neues Secret",
    nothingLooks: "Nichts zu prüfen.",
    needLookCount: "Zu prüfen: {{count}}",
    pickOne: "Wähle links eine Integration.",
    on: "An",
    off: "Aus",
    answeredBy: "Beantwortet von",
    tab: {
      label: "Bereiche von {{name}}",
      setup: "Einrichtung",
      who: "Wer antwortet",
      activity: "Aktivität"
    },
    foot: {
      idle: "Nichts wird automatisch gespeichert. Drücke Speichern, um Änderungen zu übernehmen."
    },
    chip: {
      slack: {
        off: "Aus",
        needs: "Einrichtung nötig",
        events: "Ereignisse nötig",
        live: "Läuft",
        down: "Nicht verbunden",
        starting: "Startet",
        moved: "Im Büro"
      },
      hook: {
        unsaved: "Nicht gespeichert",
        off: "Aus",
        creating: "Startet",
        ready: "An",
        failed: "Zu prüfen",
        removing: "Wird beim Speichern entfernt"
      },
      conn: {
        off: "Aus",
        needsKey: "Schlüssel fehlt",
        failed: "Zu prüfen",
        passed: "An",
        ready: "An",
        removing: "Wird beim Speichern entfernt",
        unsaved: "Nicht gespeichert"
      },
      key: {
        saved: "Gespeichert",
        unset: "Nicht gesetzt",
        pending: "Nicht gespeichert"
      }
    },
    line: {
      off: "Aus",
      starting: "Startet",
      slackMoved: "Antwortet in deinem {{office}}.",
      slackMovedElsewhere: "Antwortet in einem anderen Büro.",
      answeredBy: "Beantwortet von {{name}}",
      offAnsweredBy: "Aus. Wenn an, beantwortet von {{name}}",
      liveIn: "aktiv in {{team}}",
      addedOnSave: "Wird beim Speichern hinzugefügt",
      removedOnSave: "Wird beim Speichern entfernt",
      hookFailed: "Die Adresse konnte nicht erstellt werden",
      hookCreating: "Adresse wird erstellt",
      customSecret: "Jeder Agent kann es lesen",
      conn: {
        off: "Aus. Agenten können es nicht aufrufen",
        needsKey: "Braucht seinen Schlüssel",
        failed: "Schlüssel hat den Test nicht bestanden",
        passed: "Verbunden, Test bestanden",
        ready: "Verbunden"
      }
    },
    slack: {
      needsEvents: "Ereignisse nötig: {{events}}",
      checkAgain: "Erneut prüfen",
      workspace: "Arbeitsbereich {{team}}"
    },
    who: {
      webhookLead: "Wer einen Aufruf dieses Webhooks annimmt. Ein Webhook ohne eigenen Agenten geht an den Standard unten. Ist dieser Agent gestoppt, antwortet {{godName}}.",
      thisWebhook: "Dieser Webhook",
      defaultShared: "Gilt für jeden Webhook, der keinen Agenten nennt."
    },
    key: {
      value: "Schlüssel",
      replace: "Neuer Wert",
      stored: "Gespeichert. Gib einen neuen ein, um ihn zu ersetzen"
    },
    conn: {
      removeOnSave: "Diese Verbindung wird entfernt, wenn du Speichern drückst."
    },
    activity: {
      reading: "Wird gelesen",
      empty: "Noch nichts",
      emptyLine: "Was über diese Integration herein- und hinausgeht, erscheint hier, das Neueste zuerst.",
      unsaved: "Es beginnt, sobald das gespeichert ist.",
      fallback: {
        "in": "Etwas ist eingegangen",
        out: "Etwas ist hinausgegangen",
        error: "Etwas ist fehlgeschlagen",
        info: "Etwas ist passiert"
      }
    },
    addSheet: {
      customApi: "Eigene API-Integration",
      webhook: {
        github: "Issues, Pull Requests und Pushes",
        linear: "Issues und Kommentare aus Linear",
        telegram: "Nachrichten an deinen Telegram-Bot",
        custom: "Jeder Dienst, der eine Webadresse aufrufen kann"
      }
    }
  },
  accounts: {
    confirmLine: "Bestätige diesen Rechner, um deine Konten zu verbinden.",
    tilesHead: "Noch nicht verbunden",
    viaNango: "Du meldest dich über Nango an, unseren Verbindungspartner.",
    gmailSendOnly: "Diese Verbindung sendet nur E-Mails. Damit Agenten deine E-Mails lesen können, verbinde Gmail in der Engine selbst: den Gmail-Connector in claude.ai für Claude Code oder das Gmail-Plug-in in Codex.",
    tile: {
      "google-mail": "E-Mails senden",
      "google-calendar": "Kalendertermine lesen und ändern",
      "google-drive": "Nur Dateien lesen und ändern, die deine Agenten erstellen",
      notion: "Die Seiten lesen und ändern, die du freigibst",
      github: "Repositories und Issues lesen und ändern",
      linear: "Issues lesen und ändern",
      jira: "Issues lesen und ändern",
      slack: "Nachrichten lesen und senden"
    },
    tileOther: "Lesen und ändern, was du bei der Anmeldung erlaubst",
    notCallable: "Du kannst es verbinden, aber Agenten können es noch nicht nutzen",
    everyAgent: "jeder Agent",
    useOnMac: "Auf diesem Mac nutzen",
    useInCloud: "Im Cloud Office nutzen",
    agentsMac: "Agenten auf diesem Mac",
    agentsCloud: "Agenten in deinem Cloud Office",
    allAgents: "Alle Agenten",
    allAgentsOn: "An für jeden Agenten in diesem Büro",
    desc: "{{line}}. Ein Agent, für den du es einschaltest, handelt dort in deinem Namen.",
    macOff: "„Auf diesem Mac nutzen“ ist aus, daher kann es hier kein Agent nutzen.",
    cloudOff: "„Im Cloud Office nutzen“ ist aus, daher kann es dort kein Agent nutzen.",
    noOffice: "Noch kein Cloud Office nutzt das.",
    asleep: "Wecke dein Cloud Office, um das zu ändern.",
    unreachable: "Dein Cloud Office war nicht erreichbar, daher lässt sich das gerade nicht ändern.",
    macAgentsHere: "Das sind die Agenten dieses Macs. Öffne das Fenster dieses Macs, um sie zu ändern.",
    disconnectHere: "Öffne das Fenster dieses Macs, um die Verbindung zu trennen",
    disconnectSub: "Entfernt es von diesem Mac und aus deinem Cloud Office",
    comingSoon: "Demnächst",
    notAvailable: "Noch nicht verfügbar",
    partSaved: "Einiges davon wurde nicht gespeichert. Die Schalter zeigen, was jetzt gespeichert ist. Versuch es noch einmal.",
    keysCloud: "{{inCloud}} von {{count}} eigenen in deinem Cloud Office",
    keysMac: "{{count}} eigene auf diesem Mac",
    more: "Mehr",
    key: {
      inCloud: "Eine Kopie liegt in deinem Cloud Office.",
      onlyHere: "Nur auf diesem Mac.",
      reserved: "Nur auf diesem Mac. Dein Cloud Office reserviert diesen Namen für sich. Um den Schlüssel dort zu nutzen, füge ihn unter einem anderen Namen hinzu.",
      reservedSent: "Eine Kopie liegt in deinem Cloud Office, aber es reserviert diesen Namen für sich, daher bekommen Agenten ihn nicht. Schalte es aus, um diese Kopie zu entfernen.",
      unreachable: "Nicht gespeichert. Dein Cloud Office war nicht erreichbar. Der Schlüssel ist weiterhin auf diesem Mac.",
      refused: "Nicht gespeichert. Dein Cloud Office hat die Kopie nicht angenommen. Versuch es noch einmal."
    }
  },
  officeHooks: {
    move: {
      busy: "Speichere oder verwirf zuerst die Änderungen an anderen Webhooks, dann wähle, wo dieser ankommt.",
      toCloud: "Zieht beim Speichern mit einem neuen Secret in dein Cloud Office um. Füge danach seine neue Adresse und das Secret in der anderen App ein.",
      toHere: "Zieht beim Speichern mit einem neuen Secret auf diesen Computer um. Füge danach seine neue Adresse und das Secret in der anderen App ein.",
      keptHere: "Dein Cloud Office hat {{name}} nicht übernommen, er bleibt auf diesem Computer.",
      keptCloud: "{{name}} konnte auf diesem Computer nicht gespeichert werden, er bleibt in deinem Cloud Office.",
      rowCloud: "Zieht beim Speichern ins Cloud Office um",
      rowHere: "Zieht beim Speichern auf diesen Computer um"
    },
    notAvailable: {
      word: "In dieser Version nicht da",
      text: "Diese Version kann keine Webhook Aufrufe an ein Cloud Office geben. Es wurde nichts geändert."
    },
    reading: "Dein Cloud Office wird gelesen.",
    unreachable: {
      word: "Dein Cloud Office war nicht erreichbar",
      text: "Das ist die Liste, die es zuletzt gab. Es wurde nichts geändert.",
      said: "Es sagt: {{error}}"
    },
    tryAgain: "Erneut versuchen",
    removedOnSave: "Dieser Webhook geht, wenn du Speichern drückst.",
    switchLabel: "{{name}} in deinem Cloud Office an",
    who: {
      label: "Wer antwortet",
      orchestrator: "Der Orchestrator des Office",
      orchestratorNamed: "{{name}}, leitet dein Office"
    },
    address: {
      label: "Adresse zum Einfügen in die andere App",
      info: "Dein Office hält diese Adresse bereit, solange es läuft, auch wenn diese App zu ist."
    },
    secret: {
      label: "Secret",
      once: "Kopiere es jetzt, es wird nicht wieder gezeigt.",
      set: "Ein Secret ist gesetzt. Dein Office behält es und gibt es nie heraus.",
      none: "Noch kein Secret."
    },
    mode: {
      label: "Was durchkommt",
      info: "Streng hält jede Nachricht, bis du ja sagst.",
      choice: {
        strict: "Jede Nachricht für mich zurückhalten",
        "allow-all": "Alles durchlassen",
        "communication-only": "Nachrichten durchlassen, Arbeit zurückhalten"
      }
    },
    held: {
      title: "Warten auf dein OK: {{n}}",
      none: "Es wartet nichts.",
      from: "Von {{name}}",
      someone: "ein Aufrufer ohne Namen",
      approve: "Freigeben",
      decline: "Ablehnen",
      failed: "Dein Office war nicht erreichbar. Nichts geändert."
    },
    landsIn: {
      label: "Landet in",
      here: {
        title: "Dieser Computer",
        sub: "Aufrufe landen hier, solange dieser Computer wach ist."
      },
      cloud: {
        title: "Cloud Office",
        sub: "Aufrufe landen in deinem Office, auch wenn diese App zu ist.",
        none: "Du hast noch kein Cloud Office. Eines nimmt Aufrufe an, während dieser Computer schläft.",
        notYet: "Noch nicht möglich. Telegram kann seinen Bot nur auf diesen Computer zeigen lassen."
      },
      rent: "Cloud Office mieten"
    },
    error: {
      officeUnreachable: "Dein Cloud Office war nicht erreichbar. Es wurde nichts geändert.",
      tooOld: "Dein Cloud Office kann noch keine Webhook Aufrufe annehmen. Nach seiner nächsten Aktualisierung nimmt es sie an.",
      noSecretStore: "Dein Office kann noch kein Secret aufbewahren, darum wurde nichts gespeichert.",
      badSecret: "Dieses Secret ist zu lang für dein Office. Es wurde nichts gespeichert.",
      notSaved: "Dein Office hat das nicht gespeichert. Versuche es erneut."
    }
  }
};
const kanban$5 = {
  count: "{{count}} Aufgaben",
  newWorkHint: "neue Arbeit? Gib sie an {{godName}} weiter (Tab „Monitor“)",
  colTodo: "ZU TUN",
  colDoing: "IN ARBEIT",
  colBlocked: "BLOCKIERT",
  colDone: "ERLEDIGT",
  openTaskDetails: "Aufgabendetails öffnen",
  needsYouTitle: "wartet auf DEINE Antwort: siehe Tab „FRAG MICH“",
  dismissTitle: "diese Aufgabe verwerfen (entfernt sie vom Board)",
  dismissAria: "Aufgabe verwerfen",
  taskTitle: "AUFGABE",
  unassigned: "nicht zugewiesen",
  noDescription: "(keine Beschreibung auf dieser Karte)",
  humanQA: "RÜCKFRAGEN AN DICH",
  awaitingAnswer: "WARTET AUF DEINE ANTWORT: TAB „FRAG MICH“",
  dependsOn: "HÄNGT AB VON",
  assign: "zuweisen",
  priority: "Priorität {{level}}/5"
};
const queueComposer$5 = {
  recording: "● Aufnahme läuft: zum Transkribieren auf Stopp klicken",
  transcribing: "wird transkribiert…",
  voice: "Sprechen",
  busyQueued: "{{name}} ist beschäftigt, {{count}} in der Warteschlange",
  heldFloor: "angehalten: Zustellung auf der ganzen Etage pausiert",
  heldDraft: "angehalten: im Terminal von {{name}} steht ungesendeter Text im Prompt",
  heldPicker: "angehalten: im Terminal von {{name}} ist eine Auswahl für Slash-Befehle offen",
  heldExited: "angehalten: das Terminal von {{name}} wurde beendet",
  heldPrompt: "angehalten: {{name}} fragt im Terminal nach einer Erlaubnis oder Antwort. Antworte dort, solange wird nichts eingetippt",
  wakeUnconfirmed: "nicht bestätigt: Post wurde {{name}} eingetippt, ohne Zeichen, dass sie angenommen wurde. Sie wird nicht von selbst erneut getippt",
  wakeUnconfirmedTitle: "Diese Post {{name}} noch einmal eintippen. Prüfe zuerst das Terminal: Sie ist eventuell schon angekommen.",
  sendingOneByOne: "wird einzeln an {{name}} gesendet…",
  pausedTitle: "Die automatische Zustellung ist für die ganze Etage pausiert. Setze sie in der Kommandozentrale fort oder nutze „Jetzt senden“ bei einer Nachricht unten.",
  dropToAttach: "ZUM ANHÄNGEN ABLEGEN",
  queue: "WARTESCHLANGE",
  closePicker: "Auswahl schließen",
  recoverPrompt: "Prompt wiederherstellen",
  clearAllTitle: "Alle Nachrichten in der Warteschlange löschen",
  clearAll: "alle löschen",
  removeAttachment: "Anhang entfernen",
  messagePlaceholder: "Nachricht an {{name}}",
  busyPlaceholder: "{{name}} ist beschäftigt, Nachricht in die Warteschlange stellen",
  files: "Dateien",
  folder: "Ordner",
  collapse: "Diese Nachricht einklappen",
  showFull: "Ganze Nachricht anzeigen",
  seeLess: "weniger anzeigen",
  seeMore: "mehr anzeigen",
  sendNowTitle: "Diese Nachricht zustellen, obwohl die automatische Zustellung pausiert ist. Sie rückt an den Anfang der Warteschlange und wird eingetippt, sobald das Terminal frei ist.",
  sendNow: "Jetzt senden",
  sendingWhenFree: "wird gesendet, sobald frei…",
  boxGoneChip: "Eventuell schon gesendet",
  boxGoneTitle: "{{name}} wurde neu gestartet, bevor die App erkennen konnte, ob das angekommen ist. Prüfe die Unterhaltung und tippe es dann erneut oder entferne es. Bis dahin geht nichts dahinter raus.",
  movedChip: "Nicht bestätigt",
  movedTitle: "In das Terminal von {{name}} getippt und Enter gedrückt, aber {{name}} hat keinen Prompt angenommen: Das Enter hat womöglich etwas auf dem Bildschirm beantwortet. Es wird nicht von selbst erneut getippt. Prüfe das Terminal und tippe es dann erneut oder entferne es. Bis dahin geht nichts dahinter raus.",
  stuckChip: "Hängt im Eingabefeld",
  stuckTitle: "In das Terminal von {{name}} getippt, aber nicht gesendet. Nichts dahinter geht raus, bevor diese Nachricht gesendet ist.",
  pressReturn: "Return drücken",
  pressReturnTitle: "Drücke die Senden-Taste noch einmal. Der Text im Feld wird so gesendet, wie er ist.",
  typeAgain: "Erneut tippen",
  typeAgainTitle: "Die ganze Nachricht erneut tippen. Leere vorher das Eingabefeld, sonst werden beide verbunden.",
  removeFromQueue: "Aus der Warteschlange entfernen",
  ffNoKeyTitle: "Für das Diktat brauchst du einen kostenlosen Groq-API-Schlüssel. Klicke, um ihn hinzuzufügen.",
  ffStopTranscribe: "Stoppen und transkribieren",
  ffTitle: "Free Flow: in die Warteschlange diktieren. Klicke oder halte Option (⌥).",
  stop: "stoppen",
  ffHowEnable: "Wie aktiviere ich das Diktat?",
  ffSetupTitle: "Diktat einrichten",
  ffSetupIntro: "Sprich, statt zu tippen. Groq transkribiert es, und der kostenlose Tarif reicht dafür: keine Karte, keine Kosten.",
  ffCreateKey: "Erstelle einen kostenlosen Schlüssel unter",
  ffPasteKey: "Füge ihn unten ein und speichere",
  ffClickOrHold: "Klicke auf „Sprechen“ oder halte die rechte Option-Taste, um zu sprechen",
  ffHoldHint: "Halte sie einen Moment ALLEIN gedrückt, um zu starten; lass los, um in das Eingabefeld zu transkribieren, wo du vor dem Senden noch bearbeiten kannst. Beide Option-Tasten funktionieren, und Tastenkombinationen mit Option kommen unverändert im Terminal an."
};
const idePanel$5 = {
  workspace: "Arbeitsbereich von {{name}}",
  workspaceInferred: "Beim Öffnen der IDE wurde kein Agent genannt. Angezeigt wird der Arbeitsbereich von {{name}} (die aktuelle Auswahl)",
  assumed: "angenommen",
  noAgent: "kein Agent",
  noWorkspace: "kein Arbeitsbereich",
  closeIde: "IDE schließen (Esc)",
  expandGit: "Git-Bereich ausklappen",
  collapseGit: "Git-Bereich einklappen, mehr Platz für den Dateibaum",
  rail: {
    changes: "Änderungen",
    history: "Verlauf",
    compare: "Vergleich"
  },
  refresh: "Aktualisieren",
  files: "Dateien",
  rev: "REV",
  img: "BILD",
  diff: "DIFF",
  discardChanges: "Änderungen verwerfen",
  tabDirtyClose: "Schließen. Du wirst vorher gefragt, ob du die Änderungen speichern oder verwerfen willst.",
  closeTab: "Tab schließen",
  loadingDiff: "Diff wird geladen…",
  binaryDiff: "Binärdatei, kein Text-Diff",
  workingTree: "Arbeitsverzeichnis",
  refreshDiff: "Diff aktualisieren",
  mdSourceOnly: "Nur Quelltext",
  mdSplit: "Quelltext + Vorschau",
  mdPreview: "Gerenderte Vorschau",
  code: "Code",
  split: "geteilt",
  preview: "Vorschau",
  viewImage: "Bild ansehen",
  copyPath: "Pfad kopieren",
  saveTitle: "Speichern (Cmd/Ctrl+S)",
  saved: "gespeichert",
  save: "speichern",
  switchWorkspace: "wechseln",
  switchBlocked: "Speichere deine Änderungen, bevor du den Arbeitsbereich wechselst",
  closeBlocked: "Speichere deine Änderungen, bevor du die IDE schließt",
  unsaved: {
    title: "Ungespeicherte Änderungen",
    tabBody: "Deine Änderungen an {{file}} gehen verloren, wenn du die Datei ohne Speichern schließt.",
    ideBody: "Diese Dateien haben ungespeicherte Änderungen. Sie gehen verloren, wenn du die IDE ohne Speichern schließt.",
    cancel: "Abbrechen",
    closeWithout: "Ohne Speichern schließen",
    saveAndClose: "Speichern und schließen",
    discardAll: "Alle verwerfen und schließen",
    saveAll: "Alle speichern und schließen",
    saving: "Wird gespeichert…",
    failed: "{{files}} konnte nicht gespeichert werden. Nichts wurde geschlossen."
  },
  detach: "Abdocken",
  detachTitle: "Die IDE in einem eigenen Fenster öffnen. Jede Datei, die du aus dem Büro öffnest, landet dann dort.",
  attach: "Andocken",
  attachTitle: "Die IDE mit deinen ungespeicherten Änderungen zurück ins Bürofenster holen. Dieses Fenster zu schließen bewirkt dasselbe.",
  openBlocked: "{{file}} liegt im Arbeitsbereich von {{name}}. Speichere oder verwirf zuerst deine Änderungen hier und öffne die Datei dann erneut.",
  detachFailed: "Die IDE konnte nicht in einem eigenen Fenster geöffnet werden. Sie bleibt hier, mit deinen Änderungen.",
  attachFailed: "Das Bürofenster hat die IDE nicht zurückgenommen. Sie bleibt hier, mit deinen Änderungen. Versuch es noch einmal.",
  here: "geöffnet",
  emptyWhy: "Die IDE öffnet sich im Arbeitsverzeichnis eines Agenten, und noch kein Agent in diesem Fenster hat eins.",
  emptyStep1: "Füge über die Seitenleiste einen Agenten hinzu.",
  emptyStep2: "Gib ihm beim Hinzufügen ein Arbeitsverzeichnis.",
  emptyStep3: "Öffne die IDE erneut über diesen Agenten.",
  nothingOpen: "nichts geöffnet",
  nothingOpenHow: "Wähle eine Datei im Baum, suche eine nach Namen oder öffne eine geänderte Datei, um ihren Diff zu lesen."
};
const gitPanes$5 = {
  jumpConfirm: "Repo auf {{sha}} („{{subject}}“) setzen?\n\nDadurch wird HEAD losgelöst (detached HEAD). Wird automatisch blockiert, wenn der Arbeitsbaum Änderungen enthält oder ein Agent gerade arbeitet.",
  nowAt: "jetzt bei {{sha}} (detached HEAD)",
  loadingHistory: "Verlauf wird geladen…",
  loadOlder: "ältere laden…",
  checkoutTitle: "Diesen Commit auschecken (detached HEAD)",
  jumpHere: "hierhin springen",
  loadingFiles: "Dateien werden geladen…",
  noFileChanges: "keine Dateiänderungen (Merge?)",
  comparing: "wird verglichen…",
  switchConfirm: "Dieses Repo auf „{{head}}“ umschalten?\n\nWird automatisch blockiert, wenn der Arbeitsbaum Änderungen enthält oder ein Agent gerade arbeitet.",
  switchedTo: "zu {{head}} gewechselt",
  baseTitle: "Basis: der Branch, mit dem du vergleichst",
  swapTitle: "Basis ↔ Vergleich tauschen",
  compareTitle: "Vergleich: der Branch, dessen Änderungen du ansiehst",
  aheadBehind: "„{{head}}“ liegt {{ahead}} vor und {{behind}} hinter „{{base}}“",
  modeThreeTitle: "Zeigt, was der Vergleichs-Branch seit dem gemeinsamen Vorfahren HINZUFÜGT (wie bei einem PR). Klicke für den direkten Zwei-Punkte-Unterschied.",
  modeTwoTitle: "Zeigt den direkten Unterschied zwischen den Ständen der beiden Branches. Klicke für die PR-Ansicht (was der Vergleich hinzufügt).",
  sinceCommonAncestor: "seit gemeinsamem Vorfahren",
  literalDifference: "direkter Unterschied",
  switchToTitle: "„{{head}}“ auschecken",
  switchTo: "zu {{branch}} wechseln",
  noDifferences: "keine Unterschiede"
};
const imagePreview$5 = {
  fitTitle: "Bild verkleinern, damit es in den Bereich passt",
  oneToOneTitle: "Jedes Pixel in 1:1 zeigen (zum Verschieben scrollen)",
  fit: "einpassen",
  viewSourceTitle: "Das SVG-Markup im Editor öffnen",
  viewSource: "Quelltext ansehen",
  loading: "Bild wird geladen…",
  decodeFailed: "Bild konnte nicht dekodiert werden: Die Datei ist eventuell beschädigt oder falsch benannt"
};
const team$5 = {
  approval: {
    wantsToSend: "{{godName}} von {{machine}} möchte Arbeit an dein hive senden",
    allowOnce: "Einmal erlauben",
    notNow: "Nicht jetzt",
    decline: "Ablehnen",
    alwaysAllow: "Von {{name}} immer erlauben",
    more: "Mehr",
    waiting: "{{count}} warten",
    allowAll: "Alle erlauben",
    declineAll: "Alle ablehnen",
    empty: "Nichts wartet auf dich.",
    expired: "Unbeantwortet abgelaufen",
    expiredAt: "abgelaufen {{at}}",
    badgeMessage: "Nachricht",
    badgeWork: "Arbeitsauftrag",
    from: "{{name}} auf {{machine}}",
    allow: "Erlauben",
    dismiss: "Ausblenden"
  },
  connection: {
    connected: "Verbunden",
    connecting: "Verbindet",
    reconnecting: "Verbindet neu",
    reconnectingAttempt: "Verbindet neu, Versuch {{count}}",
    offline: "Offline",
    networkBlocked: "Von deinem Netzwerk blockiert",
    hint: "Deine Verbindung zum Rest des Teams",
    networkBlockedHint: "Eine Firewall in diesem Netzwerk blockiert deine Team-Verbindung. Nachrichten warten und werden gesendet, sobald sie wieder frei ist.",
    stopped: {
      suspended: "Pausiert",
      removed: "Entfernt",
      entitlement: "Abrechnung nicht aktiv",
      unknown: "Gestoppt",
      moved: "Auf einen anderen Rechner umgezogen",
      elsewhere: "Auf einem anderen Rechner"
    }
  },
  detail: {
    theyAllow: "Was dir erlaubt ist",
    youAllow: "Was du erlaubst",
    theyAllowBlurb: {
      blocked: "{{name}} genehmigt alles von Hand, daher wartet alles, was du sendest, auf eine Freigabe.",
      agentsOnly: "Du kannst mit dem {{godName}} von {{name}} sprechen, aber Arbeit, die du sendest, wartet auf Freigabe.",
      open: "Arbeit, die du sendest, erreicht die Agenten von {{name}} ohne Wartezeit."
    },
    theirsToChange: "Nur {{name}} kann das ändern, auf dem eigenen Rechner. Du kannst es nicht, und ein Admin auch nicht.",
    messageTheirMichael: "Eine Nachricht an den {{godName}} dieser Person senden",
    blockedReason: "{{name}} nimmt gerade nichts an.",
    whatCrosses: "Was durchkommt"
  },
  empty: {
    title: "Du bist bisher allein hier",
    staleTitle: "Dein Team ist gerade nicht sichtbar",
    staleBody: "Du bist nicht verbunden. Dein Team erscheint hier wieder, sobald die Verbindung zurück ist.",
    body: "Bitte deinen Admin um einen Einladungscode und gib ihn allen, die beitreten sollen."
  },
  level: {
    blocked: {
      label: "Blockiert",
      blurb: "Frag mich, bevor irgendetwas das hive erreicht.",
      consequence: "Nichts erreicht deine Agenten, bis du es genehmigst."
    },
    agentsOnly: {
      label: "Nur Agenten",
      blurb: "Gespräche laufen, Anweisungen brauchen meine Genehmigung.",
      consequence: "Deine Teammitglieder können mit deinem {{godName}} sprechen, ihm aber keine Arbeit übergeben."
    },
    open: {
      label: "Offen",
      blurb: "Nachrichten, Anweisungen und Kommunikation fließen frei.",
      consequence: "Deine Teammitglieder können Arbeit direkt an deine Agenten senden."
    }
  },
  network: {
    title: "Netzwerk",
    blurb: "Was deine Teammitglieder auf diesem Rechner erreichen dürfen. Wird hier durchgesetzt, nicht von deinem Admin.",
    overrides: "Personen mit abweichender Einstellung",
    reset: "zurücksetzen",
    overridesHint: "Alle anderen folgen der Einstellung oben. Der Standard von {{org}} ist nur ein Ausgangspunkt.",
    statusNarrows: "Dein Status wird zusätzlich angewendet. Er kann eine Richtung nur schließen, nie öffnen.",
    followOrg: "Wieder der Team-Einstellung folgen"
  },
  revoked: {
    reconnect: "Neu verbinden",
    continueSolo: "Ohne Team weitermachen",
    enterCode: "Neuen Code eingeben",
    signOut: "Abmelden",
    signOutConfirm: "Zum Abmelden erneut drücken",
    signOutHint: "Dieser Rechner meldet sich von deinem Konto, deiner Lizenz und deinem Team-Code ab und öffnet dann die Anmeldung, damit du andere nutzen kannst. Deine Arbeit, Agenten und Einstellungen bleiben erhalten.",
    suspended: {
      pill: "Pausiert",
      title: "Dein Zugang zu {{org}} ist pausiert",
      body: "Ein Admin hat deine Verbindung pausiert. Dein Platz gehört weiter dir, und auf diesem Rechner bleibt alles unberührt.",
      note: "Sobald ein Admin die Pause in der Konsole aufhebt, drücke Neu verbinden."
    },
    removed: {
      pill: "Entfernt",
      title: "Du bist nicht mehr in {{org}}",
      body: "Dein Platz wurde freigegeben, daher gehört dieser Rechner nicht mehr zum Team. Deine lokale Arbeit, Agenten und Einstellungen bleiben unberührt."
    },
    entitlement: {
      pill: "Abrechnung nicht aktiv",
      title: "Die Abrechnung von {{org}} ist nicht aktiv",
      body: "Die Abrechnung deiner Organisation ist nicht aktiv, daher ist das Netzwerk für alle darin aus. Auf diesem Rechner hat sich nichts geändert, und nichts von dir ging verloren.",
      note: "Bitte deinen Admin, in der Konsole eine Karte zu hinterlegen."
    },
    moved: {
      pill: "Umgezogen",
      title: "Dein Platz in {{org}} ist auf einen anderen Rechner umgezogen",
      body: "Der Code für deinen Platz wurde auf einem anderen Rechner verwendet, daher ist der Platz jetzt dort und dieser Rechner hat das Team verlassen. Deine lokale Arbeit, Agenten und Einstellungen bleiben unberührt.",
      note: "Um ihn hierher zurückzuholen, hol dir auf deiner Team-Seite einen neuen Code und gib ihn ein."
    },
    unknown: {
      pill: "Gestoppt",
      title: "Dieser Rechner ist nicht mehr mit {{org}} verbunden",
      body: "Dein Team lässt diesen Rechner nicht mehr herein. Meist heißt das, dass dein Platz auf einen anderen Computer umgezogen ist oder ein Admin ihn pausiert oder entfernt hat. Deine Arbeit, Agenten und Einstellungen hier sind sicher.",
      note: "Drücke Neu verbinden, um es erneut zu prüfen. Wenn es weiter stoppt, frag deinen Team-Admin oder melde dich ab, um ein anderes Konto oder einen anderen Code zu nutzen."
    },
    lease: {
      pill: "Neu verbinden",
      title: "Neu verbinden, um weiterzumachen",
      body: "Dieser Rechner konnte {{org}} seit {{since}} nicht erreichen. Verbinde dich neu, damit wir prüfen können, ob du noch im Team bist."
    }
  },
  degraded: {
    banner: "Dein Team ist seit {{since}} nicht erreichbar"
  },
  seats: "{{used}} von {{total}} Plätzen belegt",
  staleBar: "Verbindet neu. Wer online ist, ist eventuell nicht aktuell.",
  staleBarSince: "Verbindet neu. Zuletzt synchronisiert: {{time}}. Wer online ist, bleibt unbekannt, bis die Verbindung zurück ist.",
  staleBlocked: "Dieses Netzwerk blockiert die Live-Verbindung zu deinem Team. Nachrichten kommen weiterhin durch; wer online ist, ist unbekannt. Versuch es mit einem anderen Netzwerk.",
  staleBlockedSince: "Dieses Netzwerk blockiert die Live-Verbindung zu deinem Team. Zuletzt synchronisiert: {{time}}. Nachrichten kommen weiterhin durch; wer online ist, ist unbekannt. Versuch es mit einem anderen Netzwerk.",
  thread: {
    between: "Dein {{godName}} und der {{theirGodName}} von {{name}}",
    encrypted: "Ende-zu-Ende-verschlüsselt",
    pickedUp: "übernommen von",
    sending: "Wird gesendet",
    queued: "Gesendet, wartet auf den anderen Rechner",
    failed: "Nicht zugestellt. Versuch es noch einmal.",
    held: "Wartet auf Freigabe",
    offlineQueue: "{{name}} ist offline. Die Nachricht wird zugestellt, sobald die Person wieder da ist.",
    composerPlaceholder: "Nachricht an den {{theirGodName}} von {{name}}",
    send: "Senden",
    pickSomeone: "Wähle jemanden aus dem Team, um einen Thread zu öffnen",
    subject: "Betreff",
    subjectPlaceholder: "Worum geht es?",
    body: "Nachricht",
    act: "Art",
    acts: {
      ask: "Frage",
      answer: "Antwort",
      inform: "Info",
      handoff: "Übergabe"
    },
    expectsReply: "Erwartet eine Antwort",
    turnsLeft: "Noch {{count}} Runden",
    turnsTitle: "Verbleibende Runden in diesem Thread, beide Seiten mitgezählt.",
    rules: "Regeln",
    rulesHide: "Regeln ausblenden",
    rulesLead: "Was deinen Agenten über Nachrichten an diese Person gesagt wird.",
    attach: "Datei anhängen",
    attachHide: "Dateifreigabe ausblenden",
    attachHint: "Der Link kommt in deine Nachricht. Er funktioniert eine Stunde nach dem Veröffentlichen nicht mehr.",
    noRelay: "Senden ist in dieser Ansicht nicht angebunden. Öffne das Team-Fenster, um {{name}} zu schreiben.",
    sendHint: "Senden. Drücke Cmd Enter oder Ctrl Enter.",
    startNew: "Neuen Thread starten",
    theirOrchestrator: "Orchestrator"
  },
  upgrade: {
    title: "Team gründen",
    body: "Teams verbindet deinen {{godName}} mit dem {{godName}} eines Teammitglieds, damit eure Agenten Arbeit weitergeben können. Alles andere bleibt auf deinem eigenen Rechner.",
    setUp: "Team einrichten",
    join: "Bestehendem Team beitreten",
    opensBrowser: "Zum Einrichten eines Teams wird {{console}} in deinem Browser geöffnet."
  },
  you: "Du",
  youBadge: "du",
  yourLevel: "Deine Netzwerkstufe",
  org: {
    title: "Diese Organisation",
    back: "Zurück zum Team",
    nameTitle: "Name",
    nameProvenance: "Wie die Organisation sich selbst nennt.",
    unavailable: "Die Regeln und der Status deines Teams sind hier noch nicht verfügbar. Der Name stammt aus der Zeit deines Beitritts.",
    policyTitle: "Geltende Richtlinie",
    defaultPermission: "Standard für neue Teammitglieder: {{level}}.",
    stateTitle: "Status",
    entitlement: {
      trialing: "Testphase, endet {{when}}.",
      healthy: "Aktiv.",
      "payment-failed": "Zahlung fehlgeschlagen. Das Netzwerk bleibt bis {{when}} an.",
      cancelled: "Tarif beendet. Das Netzwerk ist für alle darin aus.",
      "awaiting-card": "Noch keine Karte hinterlegt. Einladungen und Plätze werden freigeschaltet, sobald eine hinzugefügt ist."
    },
    youTitle: "Du",
    admin: "Admin",
    membership: {
      active: "Dein Platz ist aktiv.",
      suspended: "Dein Platz wurde von einem Admin pausiert.",
      removed: "Dein Platz wurde freigegeben."
    },
    asOf: "Stand: {{when}}",
    devicesTitle: "Deine Rechner",
    devicesNone: "Für dich ist noch kein Rechner eingetragen.",
    thisMachine: "dieser Rechner",
    devicesHint: "Ein zweiter Laptop meldet sich mit demselben Konto an und registriert sich ohne Code. Geht einer verloren, widerruft dein Admin diesen Rechner in der Konsole und er stoppt von selbst; die anderen funktionieren weiter."
  },
  presence: {
    online: "Online",
    offline: "Offline",
    unknown: "Unbekannt"
  },
  bossOf: "Orchestrator von {{name}}",
  agentsSeen: "Agenten: {{names}}",
  fileShare: {
    title: "Datei teilen",
    choose: "Datei wählen",
    choosing: "Dateiauswahl wird geöffnet",
    publishing: "Wird veröffentlicht",
    confirmTitle: "Diese Datei im Internet veröffentlichen?",
    confirmBody: "Wer den Link und sein Passwort hat, kann {{name}} ({{size}}) einmal herunterladen, innerhalb von 24 Stunden. Nach diesem einen Download, nach 24 Stunden oder wenn du die App beendest, funktioniert der Link nicht mehr. Die Datei bleibt auf deinem Rechner.",
    confirmAction: "Für einen Download veröffentlichen",
    warning: "Wer den Link und sein Passwort hat, kann die Datei einmal herunterladen.",
    copy: "Link und Passwort kopieren",
    copied: "Link und Passwort kopiert",
    password: "Passwort: {{password}}",
    revoke: "Jetzt widerrufen",
    revoked: "Link widerrufen",
    empty: "Gerade ist nichts geteilt.",
    active: "Geteilte Dateien",
    left: {
      hours: "Noch {{count}} Stunden",
      hour: "Noch 1 Stunde",
      minutes: "Noch {{count}} Minuten",
      minute: "Noch 1 Minute",
      seconds: "Noch {{count}} Sekunden",
      second: "Noch 1 Sekunde",
      expired: "Abgelaufen"
    },
    error: {
      notAbsolute: "Das war kein vollständiger Dateipfad. Wähle die Datei erneut.",
      notAFile: "Das ist weder eine Datei noch ein Ordner. Wähle eine einzelne Datei.",
      unreadable: "Die Datei konnte nicht gelesen werden. Prüfe, ob sie noch existiert.",
      tooBig: "Die Datei ist größer als 100 MB. Teile eine kleinere Datei.",
      tooManyEntries: "Der Ordner enthält mehr als 5000 Dateien und Ordner. Teile einen kleineren Ordner.",
      tooMany: "Du teilst bereits 20 Dateien. Widerrufe zuerst eine.",
      noServer: "Der lokale Freigabeserver konnte nicht starten. Versuch es noch einmal.",
      noTunnel: "Der öffentliche Link kam nicht zustande. Prüfe dein Netzwerk und versuch es dann noch einmal."
    }
  },
  preset: {
    off: {
      label: "Aus",
      blurb: "Nichts geht in irgendeine Richtung durch.",
      consequence: "Sie erreichen deine Agenten nicht, und deine erreichen sie nicht.",
      theirs: "{{name}} nimmt gerade nichts an, daher kommt nichts an, was du sendest."
    },
    listen: {
      label: "Nur empfangen",
      blurb: "Nachrichten von ihnen erreichen mich. Meine gehen nicht zurück.",
      consequence: "Du liest, was sie senden. Deine Agenten können ihnen nicht schreiben.",
      theirs: "{{name}} liest, was du sendest, schreibt aber nicht zurück, also warte nicht auf eine Antwort."
    },
    converse: {
      label: "Empfangen und senden",
      blurb: "Nachrichten in beide Richtungen. Keine Arbeit.",
      consequence: "Deine Agenten können mit ihren sprechen, und Arbeit, die sie senden, wartet auf dich.",
      theirs: "Du kannst mit dem {{godName}} von {{name}} sprechen, und Arbeit, die du sendest, wartet auf Freigabe."
    },
    open: {
      label: "Offen",
      blurb: "Nachrichten in beide Richtungen, und sie dürfen dir Arbeit übergeben.",
      consequence: "Arbeit, die sie senden, läuft auf deinen Agenten, ohne auf dich zu warten.",
      theirs: "Arbeit, die du sendest, erreicht die Agenten von {{name}}, ohne auf eine Freigabe zu warten."
    },
    custom: {
      label: "Eigene",
      blurb: "Eine Kombination, die die vier Einstellungen oben nicht abdecken.",
      theirs: "{{name}} hat eine eigene Kombination eingestellt. Lies die zwei Zeilen oben, um zu sehen, was durchkommt."
    }
  },
  axis: {
    receive: {
      label: "Empfangen",
      blurb: "Nachrichten von ihnen erreichen deinen {{godName}}."
    },
    send: {
      label: "Senden",
      blurb: "Deine Agenten dürfen ihnen schreiben."
    },
    commands: {
      label: "Arbeit annehmen",
      blurb: "Eine Nachricht von ihnen kann auf diesem Rechner zu Arbeit werden. Erfordert Empfangen."
    }
  },
  policy: {
    presets: "Was erlaubt ist",
    axesTitle: "Oder jedes einzeln festlegen",
    axesBlurb: "Für eine Kombination, die die vier oben nicht abdecken.",
    followDefault: "Stattdessen meinem Standard folgen",
    silent: "Solange das aus ist, geht nichts in irgendeine Richtung durch.",
    closedByStatus: "Dein Status schließt das gerade."
  },
  dir: {
    youCan: "Du kannst an {{name}} senden",
    youCannot: "Du kannst nicht an {{name}} senden",
    theyCan: "{{name}} kann an dich senden",
    theyCannot: "{{name}} kann nicht an dich senden",
    commandsOn: "{{name}} kann deinen Agenten Arbeit übergeben",
    commandsOff: "{{name}} kann deinen Agenten keine Arbeit übergeben",
    youClosed: "du hast das geschlossen",
    theyClosed: "{{name}} hat das geschlossen",
    statusClosed: "dein Status schließt das"
  },
  lane: {
    youClosedOut: "Du kannst ihnen nicht schreiben. Deine Seite ist geschlossen.",
    theyClosedOut: "Du kannst ihnen nicht schreiben. Die andere Seite ist geschlossen.",
    youClosedIn: "Sie können dich nicht erreichen. Deine Seite ist geschlossen.",
    theyClosedIn: "Sie können dich nicht erreichen. Die andere Seite ist geschlossen."
  },
  pick: {
    off: {
      word: "Aus",
      line: "Nichts rein, nichts raus."
    },
    listen: {
      word: "Zuhören",
      line: "Nachrichten von ihnen erreichen dich. Deine Agenten schreiben ihnen nie."
    },
    converse: {
      word: "Unterhalten",
      line: "Nachrichten gehen in beide Richtungen. Nichts, was sie senden, kann Arbeit auf deinem Rechner starten."
    },
    open: {
      word: "Offen",
      line: "Beide Richtungen, und was sie senden, kann zu Aufgaben für deine Agenten werden."
    },
    custom: {
      word: "Eigene",
      line: "Deine eigene Mischung der drei Schalter."
    },
    follow: {
      word: "Meinem Status folgen",
      line: "Keine eigene Einstellung. Dein Status bestimmt, was durchkommt."
    }
  }
};
const firstRun$5 = {
  subtitle: "Richte es für dich ein oder tritt deinem Team bei.",
  join: {
    title: "Ich habe einen Einladungscode",
    sub: "Tritt dem Arbeitsbereich deines Teams bei."
  },
  code: {
    title: "Deinem Team beitreten",
    group: "Codegruppe {{n}}",
    noCode: "Ich habe keinen Code",
    checking: "Wird geprüft",
    retry: "Erneut versuchen",
    error: {
      invalid: "Dieser Code ist ungültig. Prüfe ihn mit der Person, die dich eingeladen hat.",
      used: "Dieser Code wurde bereits verwendet.",
      expired: "Dieser Code ist abgelaufen. Bitte deinen Admin um einen neuen.",
      certificate: "Munder Difflin konnte die sichere Verbindung zu unserem Server nicht prüfen. Prüfe Datum und Uhrzeit dieses Computers. Wenn beides stimmt, bitte die Person, die dein Netzwerk oder deine Sicherheitssoftware betreut, {{host}} zuzulassen, und versuche es dann erneut.",
      offline: "Kein Internet. Prüfe deine Verbindung und versuche es erneut.",
      refused: "Der Server deines Teams hat diesen Code abgelehnt. Frag die Person, die dich eingeladen hat.",
      signin: "Die Anmeldung wurde nicht abgeschlossen. Öffne den Browser erneut oder füge den Code ein, den er dir angezeigt hat."
    },
    secondMachine: "Ich habe schon einen Platz; das ist ein neuer Rechner",
    teamPageOpened: "Die Seite deines Teams ist in deinem Browser geöffnet. Hol dir dort einen Code für diesen Rechner und gib ihn oben ein. Dein Platz zieht auf diesen Rechner um, und der Rechner, auf dem er jetzt liegt, verlässt das Team."
  },
  signin: {
    title: "Zum Beitreten anmelden",
    body: "Dein Browser hat sich geöffnet, damit du dich anmelden kannst. Komm hierher zurück, wenn das erledigt ist.",
    pasteLabel: "Falls nichts passiert, füge den Code ein, den dein Browser anzeigt",
    pastePlaceholder: "Code hier einfügen",
    pasteButton: "Diesen Code verwenden",
    openAgain: "Browser erneut öffnen",
    back: "Zurück",
    accountNote: "Beim Beitreten wird für dich ein Konto beim Anmeldeanbieter deines Teams erstellt. Dein privater Schlüssel verlässt diesen Rechner trotzdem nie."
  },
  identity: {
    title: "Deine Identität wird eingerichtet",
    yourTeam: "dein Team",
    keys: "Deine Schlüssel werden auf diesem Rechner erstellt",
    registering: "Registrierung für {{org}}",
    checking: "Prüfen, wer zu deinem Team gehört",
    failed: "Konnte {{org}} nicht erreichen. Deine Schlüssel sind auf diesem Rechner sicher.",
    privateKeyNote: "Dein privater Schlüssel verlässt diesen Rechner nie. Nicht einmal wir können deine Nachrichten lesen.",
    keyringUnavailable: "Der Schlüsselbund deines Systems ist nicht verfügbar, daher erstellen wir keinen Schlüssel, den wir nicht schützen können. Team-Nachrichten sind pausiert, bis er wieder verfügbar ist. Auf diesem Rechner geht nichts verloren, und falls sich der Schlüsselbund nicht wiederherstellen lässt, kannst du als neuer Rechner erneut beitreten.",
    keyringNotEncrypting: "Der einzige Schlüsselbund auf diesem Rechner speichert Secrets mit einem gemeinsamen Schlüssel. Das ist keine Verschlüsselung, daher legen wir deinen privaten Schlüssel dort nicht ab. Team-Nachrichten sind pausiert, bis ein echter Schlüsselbund verfügbar ist. Falls das nicht möglich ist, kannst du als neuer Rechner erneut beitreten."
  },
  joined: {
    title: "Du bist drin.",
    sub: "Du bist jetzt Teil von {{org}}.",
    yourLevel: "Deine Berechtigungsstufe",
    open: "Munder Difflin öffnen"
  },
  free: {
    title: "Kostenlos nutzen",
    sub: "Classic, für eine Person, auf diesem Rechner."
  },
  freeSignin: {
    title: "Anmelden, um fortzufahren",
    body: "Dein Browser hat sich geöffnet, damit du dich anmelden oder dein Konto erstellen kannst. Komm hierher zurück, wenn das erledigt ist.",
    accountNote: "Diese Installation läuft unter deinem harnessMD-Konto. Deine Arbeit selbst verlässt diesen Rechner nie."
  },
  individuals: {
    title: "Für Einzelpersonen",
    sub: "Richte deinen eigenen Arbeitsbereich auf diesem Rechner ein."
  },
  teams: {
    title: "Für Teams",
    sub: "Tritt mit einem Einladungscode dem Arbeitsbereich deines Teams bei."
  }
};
const mode$5 = {
  classic: "Classic",
  label: "Modus",
  pro: "PRO",
  switchTo: "Zu {{mode}} wechseln",
  getPro: "PRO HOLEN",
  getProHint: "PRO-Tarife öffnen."
};
const pro$5 = {
  agentSleep: {
    waking: "Wird geweckt",
    wakingDetail: "Die Sitzung dieses Agenten wird fortgesetzt. Deine Nachricht bleibt in der Warteschlange, bis er bereit ist.",
    detail: "Dieser Agent ruht, um Ressourcen zu sparen. Sende eine Nachricht, um ihn zu wecken und dasselbe Gespräch fortzusetzen.",
    wake: "Wecken",
    wakeTitle: "{{name}} wecken",
    wakeFailed: "{{name}} konnte nicht geweckt werden."
  },
  place: {
    local: "Lokal",
    localTitle: "Dieser Rechner",
    asleepNone: "{{office}} schläft: Seine Karten erscheinen hier, sobald es aufwacht.",
    asleepAt: "{{office}} schläft: Karten zuletzt gelesen {{when}}.",
    failedNone: "{{office}} hat nicht geantwortet: Seine Karten werden nicht angezeigt.",
    failedAt: "{{office}} hat nicht geantwortet: Karten zuletzt gelesen {{when}}.",
    reading: "Karten von {{office}} werden gelesen…"
  },
  checkoutReturn: {
    title: "PRO wurde hier nicht eingeschaltet",
    inactive: "Für dein Konto gibt es noch keine abgeschlossene Zahlung. Wenn du gerade bezahlt hast, warte eine Minute und wähle dann Erneut anmelden.",
    expired: "Diese App hat nach 30 Minuten aufgehört, auf deine Zahlung zu warten. Wenn du bezahlt hast, wähle Erneut anmelden, um PRO einzuschalten.",
    failed: "Diese App konnte PRO gerade nicht einschalten. Wenn du bezahlt hast, ist nichts verloren. Wähle Erneut anmelden, um es abzuschließen."
  },
  codeTheme: {
    paused: "Dieses Theme hat zu viel von deinem Rechner beansprucht und ist daher pausiert.",
    resume: "Fortsetzen",
    runsCode: "Führt eigenen Code aus",
    fromFile: "Aus einer Datei, von {{name}}",
    fromFileNoName: "Aus einer Datei",
    "export": "Als Datei exportieren",
    first: {
      title: "{{name}} ausführen?",
      titleNoName: "Dieses Theme ausführen?",
      body: "Dieses Theme führt eigenen Code aus, in einem abgeschlossenen Bereich ohne Internet und ohne Dateien. Es kann die Namen, den Status, die Aufgaben und die offenen Fragen deiner Agenten sehen und die App bitten, sie zu öffnen. Ausführen?",
      run: "Ausführen",
      notNow: "Nicht jetzt"
    },
    ask: {
      answerTitle: "Diese Antwort an {{name}} senden?",
      answerTitleNoName: "Diese Antwort an den Agenten senden?",
      declineTitle: "Die Frage von {{name}} ablehnen?",
      declineTitleNoName: "Diese Frage ablehnen?",
      fromTheme: "Dein Theme hat darum gebeten, das zu senden. Es geht nichts raus, bis du es erlaubst.",
      question: "Frage",
      answer: "Antwort",
      reason: "Grund, wird an den Agenten gesendet",
      send: "Senden",
      decline: "Ablehnen",
      cancel: "Abbrechen"
    },
    imp: {
      title: "{{name}} ist jetzt in deinen Themes",
      files: "Dateien: {{n}}, alle im eigenen Ordner.",
      body: "Es führt eigenen Code aus, daher fragt die App dich, bevor es das erste Mal läuft.",
      use: "Verwenden"
    },
    exp: {
      note: "Verschick die Datei, wie du willst. Es wird nichts hochgeladen. Wer sie importiert, wird gefragt, bevor sie das erste Mal läuft."
    },
    del: {
      body: "Das entfernt das Theme und seine Dateien von diesem Rechner. Deine Agenten und ihre Arbeit bleiben unberührt. Wenn es in Verwendung ist, tritt Munder Difflin an seine Stelle."
    },
    ref: {
      outTitle: "Nicht exportiert",
      outNothing: "Es wurde keine Datei gespeichert.",
      "not-zip": "Diese Datei ist kein Zip.",
      broken: "Diese Datei ist beschädigt, oder ihre theme.json kann nicht gelesen werden.",
      big: "Dieses Theme ist zu groß. Ein Theme ist höchstens 20 MB groß.",
      many: "Dieses Theme enthält mehr als 500 Dateien.",
      bomb: "Dieses Zip entpackt sich zu weit mehr als seiner eigenen Größe und wird daher nicht geöffnet.",
      path: "Eine Datei in diesem Theme zeigt aus dem eigenen Ordner hinaus.",
      hidden: "Dieses Theme enthält eine versteckte Datei.",
      link: "Dieses Theme enthält eine Verknüpfung zu einer anderen Datei. Ein Theme enthält nur seine eigenen Dateien.",
      type: "Dieses Theme enthält einen Dateityp, den Themes nicht nutzen können.",
      "no-index": "Dieses Theme hat keine index.html auf der obersten Ebene.",
      "no-manifest": "Dieses Theme hat keine theme.json, oder sie kann nicht gelesen werden.",
      "not-code": "Dieses Zip ist kein Code-Theme.",
      licensed: "Dieses Theme enthält Grafiken aus der App. Die Grafiken der App sind lizenziert und kommen nie in eine Theme-Datei.",
      missing: "Die Dateien dieses Themes sind nicht auf diesem Rechner.",
      "built-in": "Munder Difflin und Star Hike werden mit der App geliefert und können nicht exportiert werden."
    },
    ended: {
      notNow: "Dieses Theme ist aus. Wähl es unter Simulation erneut, um noch einmal gefragt zu werden.",
      hung: "Dieses Theme hat nicht mehr geantwortet und wurde daher beendet. Munder Difflin ist zurück, bis du das Theme erneut wählst.",
      crashed: "Dieses Theme ist abgestürzt. Munder Difflin ist zurück, bis du das Theme erneut wählst.",
      memory: "Dieses Theme hat zu viel Arbeitsspeicher verbraucht und wurde daher beendet. Munder Difflin ist zurück, bis du das Theme erneut wählst.",
      cpu: "Dieses Theme wurde dreimal pausiert, weil es zu viel von deinem Rechner beansprucht hat, und wurde daher beendet. Munder Difflin ist zurück, bis du das Theme erneut wählst.",
      load: "Dieses Theme konnte nicht geladen werden. Munder Difflin ist zurück, bis du das Theme erneut wählst.",
      missing: "Die Dateien dieses Themes sind nicht auf diesem Rechner. Munder Difflin ist zurück.",
      refused: "Dieses Theme konnte nicht gestartet werden. Munder Difflin ist zurück, bis du das Theme erneut wählst."
    }
  },
  workbench: {
    title: "Neues Büro erstellen",
    openLead: "Ein Agent erstellt mit dir ein ganz neues Büro, auf einem eigenen Bildschirm. Dein Büro ändert sich erst, wenn du speicherst.",
    home: "Start",
    empty: "Dein Büro erscheint hier, während es entsteht",
    placeFirst: "Sag, was entstehen soll, etwa „ein Büro auf einem Piratenschiff, mit einer Nachrichtenredaktion“",
    placeNext: "Sag, was sich ändern soll",
    send: "Senden",
    stop: "Stoppen",
    conversation: "Unterhaltung",
    allTitle: "Ganze Unterhaltung",
    earlier_one: "{{count}} frühere Nachricht",
    earlier_other: "{{count}} frühere Nachrichten",
    earlierHide: "Frühere Nachrichten ausblenden",
    more: "mehr",
    less: "weniger",
    stillMaking: "Ein Büro entsteht noch. Stoppe es, um ein anderes zu beginnen.",
    close: "Schließen",
    who: "Wer es baut",
    recommended: "Empfohlen",
    otherEffort: "Anderer Aufwand",
    effort: {
      low: "Niedrig",
      medium: "Mittel",
      high: "Hoch",
      xhigh: "Sehr hoch",
      max: "Maximal"
    },
    status: {
      working: "Arbeitet",
      more: "Bereit für mehr",
      save: "Bereit zum Speichern",
      stopped: "Gestoppt",
      ended: "Beendet"
    },
    tokens: "Bisher <b>{{n}}</b> Token",
    cacheRead: "Dazu {{n}} aus dem Cache gelesen, nicht mitgezählt",
    warn: "Das kann viele Token verbrauchen. „Stoppen“ behält, was bisher entstanden ist.",
    original: "Neu gemacht, im Sinne deiner Idee. Es übernimmt kein Logo, keine Grafik, kein Aussehen von Figuren und keine Dialogzeilen einer Serie.",
    fault: "{{part}} hat die Prüfung nicht bestanden.",
    save: "Speichern",
    saveUse: "Speichern und verwenden",
    share: "Als ZIP teilen",
    saved: "In deinen Themes gespeichert",
    savedUsed: "Gespeichert, dein Büro verwendet es jetzt",
    notSaved: "Nicht gespeichert: {{error}}",
    zipSaved: "{{file}} gespeichert",
    missing: "Noch nicht bereit zum Speichern. Es fehlt noch: {{parts}}",
    listJoin: ", ",
    part: {
      floorPlan: "Raumplan",
      tilesProps: "Kacheln und Requisiten",
      seats: "Sitzplätze",
      cast: "Besetzung",
      activities: "Aktivitäten",
      lines: "Sprüche",
      dataShown: "Angezeigte Daten",
      look: "Aussehen",
      none: "Ein Teil"
    },
    notSent: "Nicht gesendet: {{error}}",
    kind: {
      label: "Was gebaut wird",
      code: "Code-Theme",
      own: "Büro-Teile",
      codeHint: "Eine Webseite, die dein Agent schreibt, ausgeführt in einem abgeschlossenen Bereich",
      ownHint: "Ein Theme aus Raumplan, Kacheln und Plätzen auf Munder Difflin oder Star Hike"
    },
    lineSample: "Beispieldaten",
    lineReal: "Mein Büro",
    lineSampleHint: "Die Vorschau zeigt erfundene Agenten und Aufgaben. Wechsle, um dein eigenes Büro zu sehen.",
    lineRealHint: "Die Vorschau zeigt deine eigenen Agenten und Aufgaben. Wechsle zurück zu Beispieldaten.",
    nameLabel: "Benenne dieses Theme",
    codeEnded: {
      hung: "Die Vorschau hat nicht mehr geantwortet und wurde daher beendet. Sie läuft wieder, wenn der Agent eine Datei ändert.",
      crashed: "Die Vorschau ist abgestürzt. Sie läuft wieder, wenn der Agent eine Datei ändert.",
      memory: "Die Vorschau hat zu viel Arbeitsspeicher verbraucht und wurde daher beendet. Sie läuft wieder, wenn der Agent eine Datei ändert.",
      cpu: "Die Vorschau hat zu viel von deinem Rechner beansprucht und wurde daher beendet. Sie läuft wieder, wenn der Agent eine Datei ändert.",
      load: "Die Vorschau konnte index.html nicht laden. Sie läuft wieder, wenn der Agent eine Datei ändert.",
      other: "Die Vorschau konnte nicht gestartet werden. Sie läuft wieder, wenn der Agent eine Datei ändert."
    },
    attach: {
      add: "Bilder hinzufügen",
      hint: "Bilder für den Agenten hinzufügen: png, jpg, webp, gif oder svg, je bis {{mb}} MB",
      remove: "{{name}} entfernen",
      "with": "Angehängt: {{names}}",
      type: "{{name}} wurde nicht hinzugefügt: Die Werkbank nimmt png, jpg, webp, gif oder svg",
      size: "{{name}} wurde nicht hinzugefügt: Ein Bild hat höchstens {{mb}} MB",
      count: "{{name}} wurde nicht hinzugefügt: Höchstens {{n}} Bilder pro Nachricht"
    }
  },
  restore: {
    line: "Nicht gestartet: {{names}}",
    button: "Team wiederherstellen"
  },
  home: {
    view: {
      title: "Startansicht",
      lead: "Zeige das Board statt des Büros: Token, Fragen, aktive Agenten und Aufgaben.",
      showTokens: "Token oben anzeigen",
      showFloor: "Büro anzeigen"
    },
    tk: {
      tokens: "Token",
      fastest: "Schnellste zuerst. Jede Zelle ist eine Minute.",
      today: "Token heute",
      todayShort: "heute",
      h5: "5 Stunden",
      week: "Diese Woche",
      quiet: "Gerade ruhig:",
      burning: "Verbrauchen gerade",
      aMin: "pro Min.",
      rowTip: "{{name}}: gerade {{rate}} Token pro Minute, heute {{today}}",
      noneBurning: "Gerade verbraucht kein Agent Token.",
      plan5h: "Nächstes Tariflimit: {{engine}}, 5 Stunden",
      planWeek: "Nächstes Tariflimit: {{engine}}, wöchentlich",
      notRead: "Noch nicht gelesen.",
      active: "Gerade aktiv",
      live: "Live",
      noneWorking: "Gerade arbeitet kein Agent.",
      notWorking: "Arbeiten nicht:",
      needsYou_one: "braucht dich",
      needsYou_other: "brauchen dich",
      waiting_one: "wartet",
      waiting_other: "warten",
      idle_one: "inaktiv",
      idle_other: "inaktiv",
      top: "Aufgaben",
      allTasks: "Alle Aufgaben",
      noTasks: "An keiner Aufgabe wird gerade gearbeitet.",
      asks: "Frag mich",
      noAsks: "Nichts wartet auf dich.",
      answerTo: "Deine Antwort an {{name}}",
      decline: "Ablehnen",
      answer: "Antworten",
      win: {
        today: "Heute",
        "24h": "24 Std.",
        "48h": "48 Std.",
        "7d": "7 Tage",
        all: "Alle"
      },
      topSub: "In Arbeit, zuletzt bearbeitete zuerst",
      topSubBlocked: "In Arbeit und blockiert, zuletzt bearbeitete zuerst",
      newestFirst: "Neueste zuerst",
      showFrom: "Anzeigen ab",
      nowLabel: "Jetzt",
      stripLabel: "{{name}}, Arbeits-Token in jeder der letzten 14 Minuten, älteste zuerst: {{counts}}",
      cellTip_one: "{{from}} bis {{to}}: {{n}} Token",
      cellTip_other: "{{from}} bis {{to}}: {{n}} Token",
      noReading: "{{from}} bis {{to}}: keine Messung",
      resetsMin_one: "wird in {{count}} Min. zurückgesetzt",
      resetsMin_other: "wird in {{count}} Min. zurückgesetzt",
      resetsHours: "wird in {{h}} Std. {{m}} Min. zurückgesetzt",
      comma: ", ",
      age: {
        now: "gerade eben",
        min_one: "vor {{count}} Min.",
        min_other: "vor {{count}} Min.",
        hour_one: "vor {{count}} Std.",
        hour_other: "vor {{count}} Std.",
        day_one: "vor {{count}} Tag",
        day_other: "vor {{count}} Tagen"
      },
      sumWorking_one: "{{count}} arbeitet",
      sumWorking_other: "{{count}} arbeiten",
      sumWaiting_one: "{{count}} wartet auf dich",
      sumWaiting_other: "{{count}} warten auf dich",
      sumTokens: "{{tokens}} Token heute",
      whichOffice: "Welches Büro",
      allOffices: "Alle Büros",
      temp: "Aushilfe",
      theAgent: "Der Agent",
      gone: "Hinfällig",
      goneWords: "Diese Frage hat sich geändert oder wurde geschlossen. Es wurde nichts gesendet.",
      answered: "Beantwortet",
      answeredWords: "{{name}} hat deine Antwort.",
      declined: "Abgelehnt",
      declinedWords: "{{name}} wird informiert, mit deiner Begründung: „{{reason}}“",
      notSent: "Nicht gesendet. Versuche es erneut.",
      declineNeedsReason: "Schreib zum Ablehnen eine Begründung ins Feld.",
      noTasksHere_one: "In diesem Zeitraum wurde nichts bearbeitet. {{count}} unter „Alle“.",
      noTasksHere_other: "In diesem Zeitraum wurde nichts bearbeitet. {{count}} unter „Alle“.",
      noAsksHere_one: "Nichts in diesem Zeitraum. {{count}} ältere Frage findest du unter „Alle“.",
      noAsksHere_other: "Nichts in diesem Zeitraum. {{count}} ältere Fragen findest du unter „Alle“.",
      axisFrom: "vor 14 Min.",
      axisNow: "jetzt",
      sent: "Gesendet",
      stillHeld: "Noch zurückgehalten",
      sendAnyway: "Trotzdem senden",
      addKey: "Schlüssel hinzufügen",
      boxWords_one: "{{count}} Nachricht wartet auf {{name}}. Sie wird eingetippt, sobald {{name}} frei ist.",
      boxWords_other: "{{count}} Nachrichten warten auf {{name}}. Sie werden eingetippt, sobald {{name}} frei ist.",
      keyWords: "{{label}} braucht einen Schlüssel.",
      aConnection: "Eine Verbindung"
    },
    status: {
      asleep: "Schläft",
      waking: "Wird geweckt",
      unreachable: "Nicht erreichbar"
    },
    chip: {
      orchestrator: "Orchestrator"
    },
    floor: {
      settings: "Simulation",
      emptyTitle: "Noch keine Agenten",
      emptyBody: "Füge deinen Orchestrator hinzu, dann kommt er hier herein.",
      joining: "Deine Kollegen kommen gleich dazu",
      addAgent: "Agent hinzufügen",
      noDrawTitle: "Das Büro konnte auf diesem Computer nicht gezeichnet werden",
      noDrawBody: "Deine Agenten arbeiten weiter. Hier siehst du, was sie gerade tun.",
      fallback: "{{name}} konnte nicht gezeichnet werden, daher wird Munder Difflin angezeigt.",
      fallbackNoName: "Dein Theme konnte nicht gezeichnet werden, daher wird Munder Difflin angezeigt.",
      yourTheme: "Dein Theme",
      fallbackOpen: "Theme-Einstellungen öffnen",
      tagHint: "Klicken, um zu schreiben",
      open: "Öffnen"
    },
    to: {
      label: "An",
      search: "Agenten suchen",
      orchestrators: "Orchestratoren",
      agents: "Agenten",
      thisOffice: "Dieses Büro",
      cloudOffice: "Cloud Office",
      none: "Kein Agent heißt so.",
      hintOrch: "{{name}} gibt die Arbeit an den passenden Agenten weiter.",
      hintAgent: "Geht direkt an {{name}}. {{orch}} erfährt nichts davon.",
      hintCloud: "Geht an dein Cloud Office. In diesem Büro ändert sich nichts.",
      back: "Zurück zu {{name}}"
    },
    cloud: {
      asleep: "Dein Cloud Office schläft. Weck es, um das zu senden.",
      wake: "Wecken",
      waking: "Dein Cloud Office wird geweckt. Du kannst weitertippen."
    },
    input: {
      placeholder: "Nachricht an {{name}}. Enter sendet, Shift Enter für eine neue Zeile.",
      steerPlaceholder: "{{name}} lenken. Kommt in der nächsten Runde an.",
      hideChat: "Chat ausblenden",
      showChat: "Chat einblenden",
      showChatUnread: "Chat einblenden, neue Antwort",
      attach: "Dateien anhängen",
      dictate: "Diktieren",
      recording: "Aufnahme läuft. Lass Option los, um zu stoppen.",
      transcribing: "Wird transkribiert",
      removeFile: "Anhang entfernen",
      deliversIdle: "kommt an, sobald inaktiv",
      lands: "kommt in der nächsten Runde an",
      send: "Senden",
      steer: "Lenken",
      modeLabel: "Wie die Nachricht den Agenten erreicht"
    },
    rcpt: {
      queued: "In der Warteschlange für {{name}}",
      behind: "Wartet, bis {{name}} deine vorige Nachricht übernimmt",
      draft: "Wartet, bis du deinen Text im Terminal von {{name}} sendest oder löschst",
      question: "Wartet, bis du die Frage von {{name}} beantwortest",
      asleep: "Wartet, bis dein Cloud Office aufwacht",
      sendNow: "Jetzt senden",
      remove: "Entfernen",
      sent: "An {{name}} gesendet",
      failed: "Nicht an {{name}} zugestellt",
      has: "{{name}} hat die Nachricht",
      working: "{{name}} arbeitet daran",
      done: "{{name}} ist damit fertig",
      replied: "{{name}} hat geantwortet",
      steered: "{{name}} gelenkt",
      cloud: "An {{name}} in deinem Cloud Office gesendet",
      open: "{{name}} öffnen",
      dismiss: "Ausblenden"
    },
    picker: {
      appearance: "Darstellung",
      moreThemes: "Weitere Simulationen",
      edit: "Bearbeiten",
      editName: "{{name}} bearbeiten",
      create: "Eigenes erstellen",
      createLead: "Sag, was du willst; ein Agent baut es",
      back: "Zurück zum Büro, das gerade entsteht",
      backLead: "Unterhaltung und Vorschau sind so, wie du sie verlassen hast",
      like: "Wie {{name}}, aber "
    },
    theme: {
      title: "Simulation",
      forOffice: "Simulationen verbrauchen keine Tokens.",
      close: "Schließen",
      choose: "Theme wählen",
      inUse: "In Verwendung",
      showing: "Angezeigt",
      damaged: "Nicht darstellbar",
      by: "Erstellt von {{name}}",
      imported: "Importiert",
      office: "Das Originalbüro",
      starhike: "Die Brücke des Raumschiffs",
      minimal: "Token, Fragen und Aufgaben auf einer Tafel",
      keeps: "Jeder Agent bleibt. Namen, Gedächtnis und Arbeit bleiben gleich. Nur das Aussehen hat sich geändert.",
      more: "Mehr zu {{name}}",
      rename: "Umbenennen",
      "delete": "Löschen",
      credits: "Bildnachweise",
      creditsLine: "Bildnachweise: Grafiken für Munder Difflin von <office>{{office}}</office>. Grafiken für Star Hike von <star>{{star}}</star>.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "Minimal"
    },
    ask: {
      title: "Von einem Agenten anpassen lassen",
      lead: "Er arbeitet an einer Kopie. Dein Büro ändert sich erst, wenn du speicherst.",
      who: "Agent",
      placeholder: "Sag, was du willst. Zum Beispiel: eine Nachtschicht, dunkelblaue Wände, warme Lampen.",
      btn: "{{name}} fragen",
      working: "{{name}} arbeitet an einer Kopie von {{theme}}.",
      stop: "Stoppen",
      ready: "{{name}} hat einen Entwurf: {{theme}}.",
      preview: "Vorschau im Büro",
      noChange: "{{name}} hat das Theme noch nicht geändert. Falls dir eine Frage gestellt wurde, antworte im Posteingang.",
      failed: "Der Entwurf von {{name}} hat die Prüfungen nicht bestanden. Dein Büro ist unverändert.",
      again: "Erneut fragen"
    },
    chipw: {
      waiting: "Wartet",
      working: "Arbeitet",
      ready: "Bereit",
      failed: "Nicht bestanden"
    },
    share: {
      title: "Teilen und importieren",
      btn: "Als ZIP teilen",
      "import": "ZIP importieren",
      note: "Ein Theme enthält nur das Aussehen. Niemals deine Agenten, ihr Gedächtnis, Nachrichten, Sitzungen, Schlüssel oder Projektdateien.",
      builtin: "{{theme}} gehört zur App, also hat es jeder. Pass es an und speichere es, dann kannst du deins teilen.",
      dlgTitle: "{{theme}} teilen",
      inHead: "Im ZIP",
      "in": "Sein Layout, seine Farben und Bilder, die für dieses Theme gemacht sind",
      outHead: "Nicht im ZIP",
      out: "Agenten, Gedächtnis, Nachrichten, Sitzungen, Schlüssel, Namen echter Personen und Projektdateien",
      art: "Die Grafiken von {{base}} bleiben ebenfalls draußen. Wer das importiert, nutzt die Kopie in der eigenen App.",
      artOwn: "Die Grafiken sind eigene, für dieses Büro gemacht. Keine Grafiken der App sind enthalten.",
      save: "ZIP speichern",
      saved: "{{file}} gespeichert",
      showFile: "Datei anzeigen"
    },
    btn: {
      cancel: "Abbrechen"
    },
    prev: {
      chip: "Vorschau",
      draft: "{{name}}. Noch nichts gespeichert.",
      changes: "Änderungen anfragen",
      discard: "Verwerfen",
      save: "Theme speichern",
      use: "Dieses Theme verwenden"
    },
    save: {
      title: "Dieses Theme speichern",
      name: "Name",
      btn: "Speichern und verwenden",
      line: "Es kommt zu deinen Themes auf diesem Computer. Deine Agenten bleiben, wie sie sind.",
      done: "{{name}}: gespeichert"
    },
    del: {
      title: "{{name}} löschen?",
      body: "Damit wird das Theme von diesem Computer entfernt. Deine Agenten und ihre Arbeit bleiben unberührt. Ist es gerade in Verwendung, tritt {{base}} an seine Stelle."
    },
    imp: {
      title: "{{theme}} importieren",
      ok1: "Nur Daten. Keine Skripte und keine Webseiten.",
      ok2: "Dateien: {{n}}, alles Bilder und Daten, alle im eigenen Ordner.",
      ok3: "Größe: {{size}}, unter dem Limit.",
      ok4: "Enthält nur ein Aussehen. Keine Agenten, kein Gedächtnis, keine Nachrichten oder Schlüssel.",
      base: "Verwendet {{base}} aus deiner App.",
      says: "Laut Datei wurde es von {{who}} erstellt. Die App kann das nicht bestätigen.",
      own: "Ein eigenes Büro: eigener Raumplan und eigene Grafiken. Keine Grafiken der App sind enthalten.",
      credit: "Originalwerk, inspiriert von {{idea}}. Nicht mit den Rechteinhabern erstellt und nicht von ihnen unterstützt.",
      preview: "Vorschau im Büro"
    },
    ref: {
      title: "Nicht importiert",
      chip: "Abgelehnt",
      nothing: "Deinem Büro wurde nichts hinzugefügt.",
      script: "{{file}} enthält ein Skript oder eine Webseite. Themes enthalten nur Daten.",
      big: "{{file}} ist zu groß für ein Theme.",
      many: "{{file}} enthält zu viele Dateien für ein Theme.",
      type: "{{file}} enthält einen Dateityp, den Themes nicht nutzen können.",
      path: "{{file}} enthält eine Datei, die aus dem eigenen Ordner hinaus zeigt.",
      svg: "{{file}} enthält ein SVG-Bild. Themes verwenden PNG.",
      "private": "{{file}} enthält mehr als ein Aussehen, etwa Gedächtnis, Sitzungen oder Schlüssel.",
      newer: "{{file}} wurde für eine neuere Version der App erstellt. Aktualisiere und versuche es dann erneut.",
      broken: "{{file}} ist kein Theme, oder seine manifest.json kann nicht gelesen werden.",
      other: "Andere Datei wählen",
      art: "{{file}} enthält eine Karte, ein Tileset oder Grafiken aus der App, umgefärbt oder nicht. Ein Theme enthält nur Bilder, die dafür gemacht wurden.",
      named: "{{name}}",
      thisFile: "Diese Datei"
    }
  },
  projects: {
    local: {
      notFound: "Diese Datei ist nicht mehr in diesem Ordner.",
      notListed: "Dieser Ordner konnte nicht gelesen werden."
    },
    editor: {
      fellBack: "{{editor}} ließ sich nicht öffnen, daher hat der Texteditor des Systems die Datei geöffnet."
    },
    menu: {
      openHint: {
        ide: "In {{ide}}"
      },
      cloud: {
        showCopy: {
          other: "Kopie im Ordner anzeigen",
          win32: "Kopie im Explorer anzeigen",
          darwin: "Kopie im Finder anzeigen"
        },
        open: "Schreibgeschützte Kopie öffnen"
      },
      local: {
        open: "Öffnen"
      }
    },
    button: {
      tryAgain: "Erneut versuchen"
    },
    file: {
      notFetched: {
        text: "Das Cloud Office hat nicht geantwortet.",
        word: "Abruf fehlgeschlagen"
      },
      readOnly: "Schreibgeschützte Kopie geöffnet. Sie kann von hier aus nicht geändert werden.",
      fetching: "Wird abgerufen"
    },
    files: {
      truncated: "Dieser Ordner enthält mehr Einträge, als diese Liste zeigt.",
      badRequest: "Diese Datei konnte nicht geöffnet werden.",
      notFoundButton: "Ordner im aktuellen Zustand anzeigen",
      notFound: "Diese Datei ist nicht mehr im Cloud Office.",
      tooLarge: "Diese Datei ist größer als 50 MB und damit zu groß, um sie von hier aus zu öffnen.",
      details: "Details",
      notListed: "Die Dateien dieses Projekts konnten nicht gelesen werden.",
      folderGone: "Dieser Ordner ist nicht mehr im Cloud Office.",
      notSupported: "Dein Cloud Office läuft mit einer älteren Version, die keine Projektdateien auflisten kann."
    },
    cloud: {
      unreachableFirst: "Dein Cloud Office war nicht erreichbar, daher können seine Dateien erst angezeigt werden, wenn es wieder da ist.",
      unreachable: "Dein Cloud Office war nicht erreichbar. Die Dateien zeigen den Stand von {{time}} und können erst geöffnet werden, wenn es wieder da ist."
    },
    screen: {
      showCopies: {
        other: "Kopien im Ordner anzeigen",
        win32: "Kopien im Explorer anzeigen",
        darwin: "Kopien im Finder anzeigen"
      },
      columns: {
        changed: "Geändert",
        name: "Name"
      },
      cloudPath: "In deinem Cloud Office: {{path}}",
      office: {
        here: "Lokales Büro",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "Noch keine Projekte.",
      body: "Ein Projekt erscheint hier, sobald ein Agent in einem Ordner arbeitet. Füge einen Agenten hinzu und wähle seinen Ordner.",
      bodyCloud: "Ein Projekt erscheint hier, sobald dieses Büro einen Projektordner hat. Füge einen Agenten hinzu, der darin arbeitet."
    },
    officeFiles: {
      name: "Bürodateien",
      hint: "Gib beim Erstellen eines Agenten einen Projektnamen an, dann erscheint das Projekt hier.",
      line: "Alles in diesem Büro"
    },
    disk: {
      line: "{{free}} von {{total}} frei",
      low: "Wenig Speicherplatz",
      lowTip: "Frei ist weniger als {{min}} oder weniger als ein Zehntel der Festplatte. Ist sie voll, können Agenten keine Dateien mehr speichern."
    },
    home: {
      open: "Alle Projekte und Speicherplatz",
      title: "Projekte",
      refresh: "Aktualisieren",
      disk: "Festplatte",
      used: "{{size}} in Projekten",
      atLeast: "mindestens {{size}}",
      sizeUnknown: "Größe unbekannt",
      git: "Git",
      noGit: "Kein Git",
      own: "Eigener Ordner von {{name}}",
      ownName: "Ordner von {{name}}",
      ownNameUnknown: "Ordner eines Agenten",
      noAgent: "Hier arbeitet gerade kein Agent",
      asleep: "Dein {{office}} schläft. Weck es, um seine Projekte und den Speicherplatz zu sehen.",
      older: "Größen erscheinen, sobald dein {{office}} aktualisiert ist. Seine Projekte stehen unten.",
      empty: "Noch keine Projekte. Füge einen Agenten hinzu und gib ihm einen Projektnamen.",
      unread: "Die Festplatte konnte gerade nicht gelesen werden."
    },
    title: "Projekte"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "Mit deinem eigenen ChatGPT-Tarif",
        claude: "Mit deinem eigenen Claude-Tarif",
        antigravity: "Mit deinem eigenen Google-Konto",
        grok: "Mit deinem eigenen Grok-Tarif",
        opencode: "Mit dem Anbieter, den du dort nutzt"
      }
    },
    runsOn: "Läuft auf",
    title: {
      cloud: "Agent zu deinem Cloud Office hinzufügen",
      local: "Agent zu deinem lokalen Büro hinzufügen"
    }
  },
  support: {
    copied: "{{address}} kopiert.",
    notCopied: "Kopieren fehlgeschlagen. Die Adresse lautet {{address}}.",
    button: "Schreib uns",
    emailUs: "Schreib uns eine E-Mail.",
    ifSame: "Wenn dort weiterhin dasselbe steht, schreib uns.",
    ifNotHave: "Falls du sie nicht hast, schreib uns.",
    turnBackOn: "Schreib uns, damit wir es wieder einschalten.",
    toDelete: "Wenn es gelöscht werden soll, schreib uns."
  },
  tokenLimit: {
    title: "Token-Limits",
    hint: "Wähle einen Zeitraum und eine Obergrenze, für das ganze Büro und für jeden Agenten. Gezählt werden die Token, die die Arbeit eines Agenten sendet und empfängt; Kontext, den das Modell erneut aus seinem Cache liest, zählt nicht. Wird ein Limit überschritten, greift der Schutzschalter ein, sofern er eingeschaltet ist: beim eigenen Limit eines Agenten bei genau diesem Agenten, beim Büro bei dem Agenten, der am meisten verbraucht hat. Das wird aufgehoben, sobald der Zeitraum neu beginnt. Leer bedeutet kein Limit.",
    office: "Ganzes Büro",
    officeName: "das ganze Büro",
    agentLabel: "Token-Limit",
    agentHint: "Token, die dieser Agent im Zeitraum verbrauchen darf. Darüber greift der Schutzschalter ein. Leer bedeutet kein Limit.",
    period: {
      "5h": "Alle 5 Stunden",
      day: "Täglich",
      week: "Wöchentlich",
      month: "Monatlich"
    },
    span: {
      "5h": "in den letzten 5 Stunden",
      day: "heute",
      week: "diese Woche",
      month: "diesen Monat"
    },
    usedOf: "{{used}} von {{cap}} {{span}}",
    usedNoLimit: "{{used}} {{span}} verbraucht, kein Limit",
    resets: "Beginnt neu am {{when}}",
    noLimit: "Kein Limit",
    badCap: "Gib eine Anzahl Token ein oder lass das Feld leer für kein Limit.",
    periodFor: "Zeitraum des Token-Limits für {{name}}",
    capFor: "Token-Limit für {{name}}"
  },
  agents: {
    last: "zuletzt",
    now: "jetzt",
    orchestrator: "Orchestrator",
    stat: {
      agents: "Agenten",
      live: "{{live}} aktiv",
      breaker: "Schutzschalter",
      budget: "Budget heute",
      messagesToday: "Nachrichten heute",
      noCap: "kein Limit gesetzt",
      ofCap: "von {{cap}}",
      questions: "Fragen",
      routed: "Heute weitergeleitet",
      taskLine: "in Arbeit · {{blocked}} blockiert · {{todo}} offen",
      tasks: "Aufgaben",
      waiting: "Wartet auf dich"
    },
    summary: "{{count}} Agenten · {{live}} aktiv",
    attach: "Datei anhängen",
    attachAny: "Dateien oder Ordner anhängen",
    attachFolder: "Ordner anhängen",
    attachNotSent: "Es wurde nichts gesendet. Die angehängten Dateien haben das Büro nicht erreicht ({{why}}). Deine Nachricht ist noch da.",
    attachWhy: {
      tooMany_one: "1 Datei, und eine Nachricht nimmt höchstens {{max}} auf",
      tooMany_other: "{{count}} Dateien, und eine Nachricht nimmt höchstens {{max}} auf",
      unreachable: "das Büro hat nicht geantwortet",
      gone: "{{file}} ist nicht mehr vorhanden",
      folder: "{{file}} ist ein Ordner, und Ordner können nicht an ein Büro gesendet werden",
      notFile: "{{file}} ist keine normale Datei",
      tooBig: "{{file}} ist größer als {{max}} MB"
    },
    budgetLine: "Budget {{spend}} von {{cap}}",
    level: {
      constrained: "eingeschränkt",
      healthy: "gesund",
      steering: "wird gelenkt",
      stopped: "gestoppt"
    },
    prompt: "Sag {{name}} etwas. Enter sendet, ⌘↵ öffnet seinen Bildschirm.",
    send: "Senden",
    agentCount_one: "1 Agent",
    agentCount_other: "{{count}} Agenten",
    tempCount_one: "1 Aushilfe",
    tempCount_other: "{{count}} Aushilfen",
    search: "Agenten suchen",
    godFailed: "Nicht gestartet",
    godStarting: "Startet",
    godFailedHint: "Der Orchestrator ist nicht gestartet. Prüfe die Engine unter Einstellungen.",
    godStartingHint: "{{name}} startet. Die erste Rückmeldung kommt gleich.",
    doingBlocked: "in Arbeit · {{blocked}} blockiert",
    question: "Frage",
    openTasks: "Aufgaben öffnen",
    openAsks: "Fragen im Posteingang öffnen",
    fresh: "Neu, noch keine Aktivität.",
    freshHint: "Der Orchestrator teilt ihm die erste Aufgabe zu, oder du sprichst ihn direkt an.",
    context: "Ktx",
    tokensTitle: "Token in dieser Sitzung",
    promptBtn: "Schreiben",
    promptTitle: "{{name}} mit bereitem Eingabefeld öffnen",
    ctxOf: "Ktx {{pct}} % von {{cap}}",
    addTicket: "Ticket hinzufügen",
    addTicketTitle: "Gib {{name}} etwas zu tun",
    terminalTail: "Terminal",
    newTicketTitle: "Neues Ticket für {{name}}",
    ticketTitleLabel: "Titel",
    ticketTitlePlaceholder: "Was zu tun ist, in einer Zeile",
    ticketDetailLabel: "Details",
    ticketDetailHint: "Optional. Alles, was der Agent nicht selbst herausfinden kann.",
    ticketDetailPlaceholder: "Kontext, Einschränkungen, wie „fertig“ aussieht",
    ticketWhat: "Das legt eine Karte auf dem Aufgaben-Board an, weist sie {{name}} zu und schickt {{name}} eine Nachricht dazu. Kann die Karte nicht angelegt werden, wird nichts gesendet.",
    ticketCreate: "Erstellen und senden",
    ticketMade: "Karte erstellt und an {{name}} gesendet",
    ticketFailed: "Die Karte konnte nicht angelegt werden. Es wurde nichts gesendet.",
    ticketBrief: "Neue Karte {{id}} ist dir zugewiesen: {{title}}",
    ticketBriefEnd: "Die Karte liegt auf dem Aufgaben-Board. Setz ihren Status auf erledigt und trag ihr Ergebnis ein, sobald die Arbeit fertig ist.",
    cliDefault: "CLI-Standard",
    contextTitle: "Kontextfenster zu {{pct}} % voll",
    crashed: "Dieser Agent ist abgestürzt.",
    stopped: "Dieser Agent wurde gestoppt.",
    neverStarted: "Hier nie gestartet. Er kam aus deinem Cloud Office.",
    finished: "Hat seine Aufgabe erledigt.",
    crashedFailed: "{{name}} konnte nicht neu gestartet werden: {{error}}",
    noteAdd: "Notiz hinzufügen",
    noteEdit: "Notiz bearbeiten",
    notePlaceholder: "Notiz an mich"
  },
  live: "aktiv",
  tour: {
    back: "Zurück",
    next: "Weiter",
    done: "Fertig",
    position: "{{n}} von {{total}}",
    newsTitle: "Neuigkeiten in {{version}}",
    fullNotes: "Die vollständigen Versionshinweise lesen",
    v2: {
      skipStep: "Diesen Schritt überspringen",
      skipAll: "Alles überspringen",
      start: "Tour starten",
      putInBox: "In das Feld einfügen",
      copy: "Kopieren",
      copied: "Kopiert",
      welcome: {
        title: "Willkommen bei Munder Difflin",
        body: "Munder Difflin betreibt ein Büro aus KI-Agenten auf deinem Computer. Du gibst ihnen Arbeit in einfachen Worten; sie planen sie, erledigen sie und berichten dir. Es funktioniert mit Claude Code, Codex, Gemini CLI, Cursor, Copilot und mehr, mit den Abos, die du schon hast. Deine Kollegen kommen dazu, während du liest."
      },
      mode: {
        title: "Du startest in Pro",
        body: "Pro ist das ganze Büro, und alle starten hier. Es ist jeden Monat bis zu einem Token-Limit kostenlos, und „Profil“ zeigt, wie viel noch übrig ist. Classic, das Pixel-Büro, ist mit diesem Schalter einen Klick entfernt.",
        bodyPaid: "Pro ist das ganze Büro, und alle starten hier. Deine Lizenz hat kein monatliches Limit. Classic, das Pixel-Büro, ist mit diesem Schalter einen Klick entfernt."
      },
      home: {
        title: "„Start“ ist dein Büro",
        body: "Hier sitzt jeder Agent an seinem Schreibtisch, darunter ein Feld, um jedem von ihnen zu schreiben. Lieber Zahlen? Das Theme {{minimal}} zeigt statt der Schreibtische, wer arbeitet, Tokens, Fragen und Aufgaben."
      },
      work: {
        title: "Aufgaben, Posteingang und Automatisierungen",
        body: "In „Aufgaben“ stehen die Karten, an denen deine Agenten arbeiten. Im „Posteingang“ sind ihre Nachrichten und „Frag mich“, die Fragen, die auf dich warten. „Automatisierungen“ führt Arbeit nach Zeitplan aus oder wenn ein Webhook sie aufruft."
      },
      agents: {
        title: "Deine Agenten",
        body: "„Hauptbüro“ listet die Agenten auf diesem Computer, {{godName}} zuerst. {{godName}} ist dein Orchestrator: Er verteilt die Arbeit, und Agenten starten Aushilfen, kurzlebige Helfer, für jeweils eine Aufgabe. „Agent hinzufügen“ erstellt einen von Hand, ganz neu oder aus einer Vorlage. Das brauchst du jetzt nicht: {{godName}} kann deine ersten Agenten einrichten."
      },
      prompt: {
        title: "Schick ihn an {{godName}}",
        body: "Dieser Prompt ist aus deinen Antworten gebaut. {{godName}} fügt die Agenten hinzu, gibt jedem seine Regeln, startet Aushilfen für die Einrichtung, legt die tägliche Zusammenfassung an und fragt dich in „Frag mich“ danach. Füge ihn in das Feld ein, lies ihn und klicke dann auf „Senden“.",
        head: "Richte mir ein kleines Büro ein: höchstens 3 Agenten aus unseren Agentenvorlagen und eine tägliche Zusammenfassung.",
        work: "Meine Arbeit: {{work}}.",
        line: "In meinen Worten: {{line}}",
        agents: "1. Agenten. Füge diese als dauerhafte Agenten hinzu, mit je einer Einstellungsanfrage, auf der Engine, auf der du läufst. Übernimm Name und Rolle jeweils wörtlich aus agent-templates.json und nutze das Ziel und die Fähigkeiten, die hier stehen. Füge keine anderen hinzu.",
        agentsChoose: "1. Agenten. Wähle aus agent-templates.json höchstens 3 Agentenvorlagen, die zu meiner Arbeit passen, und füge sie als dauerhafte Agenten hinzu, mit je einer Einstellungsanfrage, auf der Engine, auf der du läufst. Übernimm Name und Rolle jeweils wörtlich und schreib jedem ein einzeiliges Ziel für meine Arbeit. Füge keine anderen hinzu.",
        agent: "- {{name}} (Vorlage {{id}}). Ziel: {{goal}}",
        goodAt: "Stärken: {{list}}.",
        mcp: "MCP-Server: {{list}}.",
        skills: "Seine Skills: {{list}}.",
        connections: "Genutzte Verbindungen: {{list}}.",
        waits: "Wenn eine Anfrage nicht weitergeht, ist „Darf selbst dauerhafte Agenten hinzufügen“ aus. Bitte mich, es in deinem Tab „Konfiguration“ einzuschalten, und füge sie nicht auf anderem Weg hinzu.",
        rules: "2. Regeln. Schick jedem neuen Agenten eine Nachricht mit der Bitte, dies unter der Überschrift Rules in seiner memory.md festzuhalten: „Zuerst ein Entwurf. Frag mich, bevor etwas diesen Computer verlässt: Senden, Posten, Bezahlen oder Löschen.“",
        setup: "3. Einrichtung. Gib Installationen und andere Einrichtung an Aushilfen ab und warte dafür nicht auf mich. Was die App mir zur Freigabe lässt, etwa ein Server, der einen Schlüssel braucht, bleibt bei mir: Führe es in Punkt 5 auf und richte es nicht auf anderem Weg ein.",
        summary: "4. Zusammenfassung. Lege eine an dich gerichtete Automatisierung an, die jeden Tag um {{time}} meiner Zeit läuft. Schreib mir bei jedem Lauf eine kurze Zusammenfassung meines Büros: was meine Agenten seit dem letzten Lauf erledigt haben und was auf mich wartet. {{deliver}}",
        time8: "8:00 Uhr morgens",
        time18: "18:00 Uhr abends",
        mail: "Schick sie mir per E-Mail an {{email}} aus meinem Gmail.",
        mailNo: "Schick sie mir per E-Mail aus meinem Gmail. Du hast meine Adresse noch nicht, also frag mich in Punkt 5 danach.",
        fallback: "Prüfe zuerst, welche Verbindungen du nutzen kannst. Ist Gmail nicht verbunden, nutze eine andere Verbindung, die mich erreicht, etwa Slack. Gibt es keine, behalte jede Zusammenfassung in deiner eigenen Unterhaltung, damit ich sie hier lesen kann, und sag mir in Punkt 5, wie ich Gmail unter „Integrationen“ verbinde.",
        inApp: "Behalte jede Zusammenfassung in deiner eigenen Unterhaltung, damit ich sie hier lesen kann. Schick sie nicht per E-Mail.",
        ask: "5. Frag mich. Wenn alles eingerichtet ist, stell mir eine Frage an den Menschen, damit sie in meinem „Frag mich“ landet: welche Agenten du hinzugefügt hast und was jeder tun wird, was auf mich wartet (Verbindungen, Schlüssel, Freigaben) und wann und wo die Zusammenfassung kommt.",
        undo: "Wenn du nicht fertig wirst, mach rückgängig, was du angelegt hast: Entferne die Automatisierung und jede Anfrage, die noch wartet, und sag mir warum. Einen hinzugefügten Agenten kannst du nicht entfernen, also nenn mir jeden, und ich archiviere ihn in seinen Details.",
        waitBody: "{{godName}} kommt noch dazu. Dieser Schritt geht von selbst weiter, sobald er da ist, oder überspringe ihn; „Rundgang erneut ansehen“ in „Hilfe“ holt ihn zurück."
      },
      running: {
        title: "{{godName}} richtet es ein",
        body: "Deine neuen Agenten erscheinen hier, während {{godName}} sie hinzufügt, und jedes Hinzufügen steht in deinem „Posteingang“. Wenn alles fertig ist, fragt {{godName}} dich in „Frag mich“ danach. Mach weiter; er arbeitet weiter."
      },
      views: {
        title: "Alles über diesen Agenten",
        body: "Im „Posteingang“ sind seine Nachrichten und seine Fragen an dich. In „Aufgaben“ sind seine Karten, „Terminal“ zeigt ihn live bei der Arbeit, und „Verlauf“ bewahrt auf, was er vorher getan hat.",
        godBody: "Das ist der Bildschirm von {{godName}}. „Terminal“ zeigt ihn live bei der Arbeit, in „Nachrichten“ steht, was zwischen deinen Agenten hin und her geht, und „Board“ ist der Plan, den er führt.",
        plainBody: "Jeder Agent hat seinen eigenen Bildschirm: Öffne ihn in der Seitenleiste, um seine Nachrichten, seine Karten und seine Arbeit live zu sehen."
      },
      ide: {
        title: "Die IDE",
        body: "IDE öffnet den Ordner, in dem dieser Agent arbeitet, direkt in der App, damit du lesen und ändern kannst, was er gemacht hat. {{chord}} öffnet sie von überall.",
        godBody: "IDE öffnet deinen Arbeitsbereich direkt in der App, damit du lesen und ändern kannst, was deine Agenten gemacht haben. {{chord}} öffnet sie von überall.",
        plainBody: "Die IDE öffnet deinen Arbeitsbereich direkt in der App, damit du lesen und ändern kannst, was deine Agenten gemacht haben. {{chord}} öffnet sie von überall."
      },
      talk: {
        title: "Sprich mit {{godName}}",
        body: "„Sprechen“ ist ein Gespräch per Stimme mit deinem Orchestrator. Es nutzt deinen OpenAI API-Schlüssel, der auf diesem Computer bleibt. Jedes Nachrichtenfeld hat außerdem ein Mikrofon zum Diktieren.",
        plainBody: "Sobald {{godName}} bereit ist, kannst du auf seinem Bildschirm mit „Sprechen“ mit ihm reden. Es nutzt deinen OpenAI API-Schlüssel, der auf diesem Computer bleibt."
      },
      settings: {
        title: "Einstellungen, die du brauchen wirst",
        body: "In „Allgemein“ stehen Sprache und Benachrichtigungen, in „Agenten & Modelle“ das Standardmodell und in „Autonomie & Budgets“, ob Agenten ohne Nachfrage handeln. Schlüssel und Verbindungen, auch Gmail, findest du unter „Integrationen“."
      },
      limits: {
        title: "Deine Nutzungslimits",
        body: "Die Zeile Munder Difflin ist dein kostenloser Monat Pro: die Tokens, die alle deine Agenten diesen Monat verbraucht haben (Eingabe, Ausgabe, Schreibzugriffe und Lesezugriffe auf den Cache), gemessen am Monatslimit, und der Tag, an dem es zurückgesetzt wird. Ab 80 % wird sie gelb, am Limit rot, und dort hebt „PRO holen“ das Limit auf. Darunter stehen die eigenen Limits jeder Engine, wie ihr Anbieter sie meldet, und wann sie zurückgesetzt werden.",
        paidBody: "Die eigenen Nutzungslimits jeder Engine, wie ihr Anbieter sie meldet, und wann sie zurückgesetzt werden. Deine Lizenz hat kein monatliches Limit von Munder Difflin, deshalb gibt es hier keine Zeile für den kostenlosen Monat."
      },
      customise: {
        title: "Gestalte dein Büro",
        body: "Wähle, wie dein Büro aussieht: {{minimal}}, Munder Difflin, Star Hike oder ein Theme, das du gespeichert hast. Oder klicke auf „Eigenes erstellen“ und sag, was du willst; ein Agent baut es mit dir, und nichts ändert sich, bis du speicherst. Du kannst diese Tour jederzeit über „Hilfe“ wiederholen.",
        plainBody: "Wähle, wie dein Büro aussieht: {{minimal}}, Munder Difflin, Star Hike oder ein Theme, das du gespeichert hast. Sobald ein Agent bereit ist, baut hier mit „Eigenes erstellen“ einer ein neues Büro mit dir. Du kannst diese Tour jederzeit über „Hilfe“ wiederholen."
      },
      capabilities: {
        title: "Fähigkeiten",
        body: "„Fähigkeiten“ ist, was deine Agenten erreichen können: MCP-Server, Skills, Plugins und Tools. „Marktplatz“ ist ein Katalog, den wir bei jedem Release prüfen, und „Installiert“ ist, was auf diesem Computer ist. Jeder Agent zeigt seine eigenen unter „Details anzeigen“."
      },
      templates: {
        title: "Agentenvorlagen",
        body: "Eine Vorlage ist ein fertiger Agent: eine Rolle, ein Ziel, die Regeln, die er einhält, und die Fähigkeiten, die er braucht. Erstelle hier einen Agenten aus einer Vorlage, oder lass {{godName}} gleich welche für dich auswählen und hinzufügen."
      },
      about: {
        title: "Woran arbeitest du?",
        body: "Ein paar Klicks, und {{godName}} richtet ein kleines Büro ein, das passt. Deine Antworten füllen nur den Prompt, den du als Nächstes liest und sendest; nichts wird an uns gesendet.",
        q: "Woran arbeitest du hauptsächlich?",
        line: "Noch etwas hinzuzufügen? Optional",
        linePlaceholder: "Eine Zeile, etwa: ein Teeladen auf Shopify, wir sind zu zweit"
      },
      kind: {
        software: "Softwareentwicklung",
        marketing: "Marketing und Content",
        sales: "Vertrieb und Kunden",
        company: "Ein Unternehmen führen",
        store: "Ein Onlineshop",
        research: "Forschung und Daten",
        other: "Etwas anderes"
      },
      team: {
        title: "Wähle deine ersten Agenten",
        body: "{{godName}} fügt sie aus Agentenvorlagen hinzu, jeden mit den Fähigkeiten, die seine Vorlage nennt, und richtet eine tägliche Zusammenfassung für dich ein.",
        q: "Bis zu 3 Agenten",
        picked: "{{n}} von 3",
        hint: "Jeder ist eine Agentenvorlage aus „Fähigkeiten“. Wählst du keinen, entscheidet {{godName}}.",
        summary: "Tägliche Zusammenfassung",
        byEmail: "Per E-Mail",
        inApp: "Hier in der App",
        at: "Jeden Tag um",
        to: "An {{email}}, die Adresse, mit der du angemeldet bist.",
        emailPlaceholder: "Deine E-Mail, optional",
        lasting: "{{godName}} darf diese Agenten selbst hinzufügen",
        lastingHint: "Das Senden des Prompts schaltet „Darf selbst dauerhafte Agenten hinzufügen“ ein. Du kannst es jederzeit in der „Konfiguration“ von {{godName}} ausschalten.",
        choose: "{{godName}} wählen lassen"
      },
      waiting: "Warte auf {{godName}}",
      lastingOn: "{{godName}} darf jetzt selbst Agenten hinzufügen. Schalte es in seiner „Konfiguration“ aus.",
      rules: {
        title: "Seine Regeln",
        body: "„Rolle“ sagt, wofür dieser Agent zuständig ist und was er dich zuerst fragen muss; „Ziel“ sagt, wie fertig aussieht. Beides wird beim Tippen gespeichert. Für eine Regel, die immer gilt, sag ihm „Mach das zur Regel: …“, und er behält sie in seinem Gedächtnis, wo sie nie verschoben wird.",
        godBody: "Das sind die Regeln von {{godName}}: ob er selbst Aushilfen starten und Agenten hinzufügen darf. Die eigenen Regeln jedes Agenten sind seine Rolle, unter „Details anzeigen“. Für eine Regel, die immer gilt, sag einem beliebigen Agenten „Mach das zur Regel: …“.",
        plainBody: "Unter „Details anzeigen“ hat jeder Agent seine Rolle: wofür er zuständig ist und was er dich zuerst fragen muss. Für eine Regel, die immer gilt, sag einem Agenten „Mach das zur Regel: …“, und er behält sie in seinem Gedächtnis."
      },
      turnOff: "Ausschalten"
    },
    news: {
      v058: {
        c1: {
          title: "Dein Büro öffnet sich zuerst",
          body: "Du siehst jeden Agenten an seinem Schreibtisch und darunter ein Feld, mit dem du jeden von ihnen ansprechen kannst."
        },
        c2: {
          title: "Oder halte es Minimal",
          body: "Minimal ist jetzt eines der Themes. Es zeigt, woran jeder Agent arbeitet und was er verbraucht, Minute für Minute.",
          bodyPlain: "Minimal steckt in der Schaltfläche Theme in der oberen Leiste, rechts neben deinen Limits, mit der Arbeit und dem Tokenverbrauch jedes Agenten, Minute für Minute."
        },
        c3: {
          title: "Ein Büro in der Cloud",
          body: "Schalte ein Cloud Office ein, und seine Agenten arbeiten weiter, auch wenn dein Computer geschlossen ist."
        },
        c4: {
          title: "Mach das Büro zu deinem eigenen",
          body: "Bitte einen Agenten um ein Büro-Theme. Es führt eigenen Code in einer Sandbox ohne Internet aus, und du kannst es als Datei exportieren."
        },
        c5: {
          title: "Sieh deine Limits, bevor du sie erreichst",
          body: "Der Verbrauch jeder Engine steht in der oberen Leiste, und ein Klick zeigt, wann er zurückgesetzt wird."
        }
      }
    }
  },
  help: {
    title: "Hilfe",
    replay: "Rundgang erneut ansehen"
  },
  menu: {
    settings: "Einstellungen",
    theme: "Theme",
    updates: "Version & Updates",
    profile: "Profil",
    billing: "Abo & Abrechnung",
    license: "Lizenzschlüssel",
    signOut: "Abmelden",
    signOutConfirm: "Zum Abmelden erneut drücken",
    switchToTeams: "Zu Teams wechseln",
    leaveTeam: "Stattdessen allein einrichten",
    leaveTeamHasMates: "In diesem Team sind noch {{count}} andere Personen. Deine Agenten führen Threads mit ihren, daher würde ein Alleingang diese auf ihrer Seite abschneiden. Entferne die anderen zuerst aus dem Team oder bitte deinen Admin darum.",
    leaveTeamUnreachable: "Wir konnten nicht prüfen, wer sonst noch im Team ist, daher wurde nichts geändert. Diese Prüfung muss gelingen, bevor dieser Rechner das Team verlässt. Verbinde dich neu und versuche es erneut.",
    archived: "Archivierte Agenten",
    archivedReopen: "Wieder öffnen",
    archivedReopening: "Wird geöffnet…",
    archivedForget: "Vergessen",
    archivedForgetConfirm: "Erneut drücken",
    archivedForgetTitle: "Diesen Agenten von der Liste nehmen. Seine Notizen und sein Branch bleiben auf der Festplatte.",
    confirm: "Diesen Computer bestätigen",
    integrations: "Integrationen",
    cloudSettings: "Cloud-Office-Einstellungen"
  },
  nav: {
    home: "Start",
    agents: "Agenten",
    automations: "Automatisierungen",
    capabilities: "Fähigkeiten",
    inbox: "Posteingang",
    memory: "Gedächtnis",
    tasks: "Aufgaben",
    temps: "Aushilfen",
    advance: "Advance"
  },
  online: "online",
  running: "laufend",
  section: {
    folded_other: "{{office}}, {{count}} Agenten",
    folded_one: "{{office}}, 1 Agent",
    cloudOffice: "Cloud Office",
    agents: "Agenten",
    team: "Team"
  },
  solo: "Solo · dieser Rechner",
  you: "Du",
  agent: {
    budget: "Budget",
    capabilities: "Fähigkeiten",
    capabilitiesNote: "Welche MCP-Server und Verbindungen dieser Agent bekommt. Änderbar unter Fähigkeiten.",
    context: "Kontext",
    directory: "Verzeichnis",
    editEngine: "Engine bearbeiten",
    engine: "Engine",
    engineNote: "Anbieter und Modell gelten ab dem nächsten Start des Agenten.",
    goal: "Ziel",
    goalHint: "Wie „fertig“ aussieht, in einer Zeile",
    hideDetails: "Details ausblenden",
    identity: "Identität",
    manage: "Verwalten",
    model: "Modell",
    name: "Name",
    noMcp: "Keine MCP-Server oder Verbindungen.",
    noSession: "Noch keine aktive Sitzung",
    noWorktree: "keiner",
    now: "Jetzt",
    project: "Projekt",
    provider: "Anbieter",
    role: "Rolle",
    save: "Speichern",
    saveFailed: "Speichern fehlgeschlagen",
    saved: "Gespeichert",
    session: "Sitzung",
    set: "Festlegen",
    showDetails: "Details anzeigen",
    spend: "Ausgaben",
    tokens: "Token",
    workspace: "Arbeitsbereich",
    worktree: "Worktree",
    roleBundle: "Rollenpaket",
    askWaitingOne: "1 Frage wartet auf dich. Öffne sie im Posteingang.",
    askWaitingMany: "{{count}} Fragen warten auf dich. Öffne sie im Posteingang.",
    askWaitingMineOne: "{{name}} wartet auf deine Antwort. Öffne die Frage im Posteingang.",
    askWaitingMineMany: "{{name}} wartet auf {{count}} Antworten von dir. Öffne die Fragen im Posteingang.",
    commandHint: "Die genaue Zeile, die dieser Agent ausführt. Bearbeite sie und drück auf Neu starten, um damit zu starten.",
    restartToApply: "Neu starten, um mit dieser Zeile zu starten.",
    officeCommandProgram: "Ein Cloud Office startet {{engine}} mit seinem eigenen Programm. Beginne die Zeile mit {{program}}.",
    officeCommandWords: "Zu viele Wörter für ein Cloud Office: höchstens {{words}} nach Programm und Modell, je höchstens {{chars}} Zeichen.",
    officeCommandOlder: "Die Zeile, mit der dieser Agent startet. Dieses Office übernimmt eine bearbeitete Zeile nach seinem nächsten Update."
  },
  tasks: {
    sub: "{{doing}} in Arbeit · {{blocked}} blockiert",
    filter: {
      all: "Alle",
      asks: "Fragen an mich",
      unassigned: "Nicht zugewiesen",
      archived: "Archiviert"
    },
    search: "Aufgaben suchen",
    view: {
      label: "Aufgabenansicht",
      board: "Board",
      list: "Liste",
      cards: "Karten"
    },
    "new": "Neue Aufgabe",
    loading: "Register wird gelesen…",
    empty: "Noch keine Aufgaben. Neue Arbeit kommt über den Orchestrator herein.",
    nothingMatches: "Keine Treffer",
    nothingHere: "Hier ist nichts",
    nothingInWindow: "Nichts in diesem Zeitraum",
    window: {
      label: "Zeitraum",
      today: "Heute",
      week: "Diese Woche",
      month: "Diesen Monat",
      all: "Gesamt"
    },
    status: {
      todo: "Offen",
      doing: "In Arbeit",
      blocked: "Blockiert",
      done: "Erledigt"
    },
    col: {
      id: "ID",
      title: "Titel",
      status: "Status",
      assignee: "Zuständig",
      priority: "Priorität",
      created: "Erstellt",
      archived: "Archiviert"
    },
    asksYou: "fragt dich",
    unassigned: "nicht zugewiesen",
    after: "nach {{count}}",
    priority: "Priorität {{level}} von 5",
    archivedSub: "{{count}} archiviert",
    archiveEmpty: "Noch nichts archiviert. Alte Karten landen von selbst hier.",
    archivedOn: "Archiviert: {{when}}",
    archiveReason: {
      done: "erledigt",
      stale: "unberührt geblieben"
    },
    stale: "Veraltet",
    staleTitle: "Seit {{count}} Tagen unberührt",
    askOpenDays: "Vor {{count}} Tagen gefragt, noch offen",
    moved: "Verschoben",
    dragHint: "Zieh diese Karte in eine andere Spalte oder drück die linke oder rechte Pfeiltaste, während sie fokussiert ist.",
    staged: {
      region: "Board-Änderungen, die noch gesendet werden müssen",
      one: "Eine Karte verschoben",
      many: "{{count}} Karten verschoben",
      hint: "Für dein Team hat sich noch nichts geändert. {{god}} nimmt die Änderung vor, wenn du sie sendest.",
      noGod: "Es läuft kein Orchestrator, also gibt es niemanden, der die Änderung vornimmt.",
      send: "An {{god}} senden",
      sendNoGod: "Senden",
      discard: "Zurücklegen",
      undo: "Rückgängig",
      sent: "An {{god}} gesendet. Das Board aktualisiert sich, sobald die Änderung ankommt."
    },
    unstage: "Diese Verschiebung entfernen"
  },
  sheet: {
    failed: "Das hat nicht geklappt. Versuche es erneut.",
    close: "Schließen (Esc)",
    description: "Beschreibung",
    noDescription: "Keine Beschreibung. Der Orchestrator schreibt eine, wenn er die Aufgabe verteilt.",
    asksYou: "Fragt dich",
    askedYou: "Hat dich gefragt",
    answerPlaceholder: "Deine Antwort. Kurz reicht.",
    answer: "Antworten",
    dismiss: "Verwerfen",
    earlierAsks: "Frühere Fragen",
    dismissedAsk: "Ohne Antwort verworfen",
    waitsOn: "Wartet auf",
    unblocks: "Gibt frei",
    history: "Verlauf",
    event: {
      created: "Erstellt",
      asked: "Hat dir eine Frage gestellt",
      answered: "Du hast geantwortet",
      dismissed: "Du hast die Frage verworfen"
    },
    assignee: "Zuständig",
    assignVia: "Über {{name}} zuweisen",
    priority: "Priorität",
    created: "Erstellt",
    moveTo: "Verschieben nach",
    askGod: "{{name}} fragen",
    open: "{{name}} öffnen",
    "delete": "Löschen",
    deleteConfirm: "Zum Löschen erneut klicken",
    done: "Fertig",
    titleAdd: "Agent hinzufügen",
    titleEdit: "{{name}} bearbeiten",
    subAdd: "Nichts startet, bis du ihn hinzufügst.",
    subEdit: "Änderungen werden mit „Fertig“ gespeichert.",
    identity: "Identität",
    name: "Name",
    namePlaceholder: "Jim",
    color: "Farbe",
    swatch: {
      coral: "Koralle",
      mint: "Minze",
      sky: "Himmel",
      lemon: "Zitrone",
      lilac: "Flieder",
      peach: "Pfirsich"
    },
    character: "Figur",
    briefing: "Auftrag",
    role: "Rolle: wofür dieser Agent zuständig ist",
    rolePlaceholder: "Backend. Relay-Routen, Registrierung, Datenbankschemas.",
    goal: "Ziel: wie „fertig“ aussieht, in einer Zeile",
    goalPlaceholder: "Die Route /me ist ausgeliefert, alle sechs Tests grün",
    workspace: "Arbeitsbereich",
    folder: "Ordner",
    folderPlaceholder: "~/Projects/…",
    project: "Projekt",
    projectPlaceholder: "Leer lassen für einen eigenen Ordner",
    projectHint: "Ein Projekt in deinem {{office}}. Ein neuer Name legt dort ein neues Projekt an; ein vorhandener Name verwendet dieses Projekt.",
    browse: "Durchsuchen…",
    rememberFolder: "Diesen Ordner merken",
    forgetFolder: "{{name}} vergessen. Der Ordner selbst bleibt unberührt.",
    folderFromSession: "Ordner aus der Sitzung übernommen: {{path}}",
    isolation: "Isolierung",
    isolationWorktree: "Eigener Branch und Worktree, empfohlen",
    isolationDirect: "Direkt im Ordner arbeiten",
    isolationOn: "Eigener Branch und Worktree",
    isolationOff: "Direkt im Ordner",
    isolationLocked: "Eine fortgesetzte Sitzung arbeitet im Ordner selbst.",
    resume: "Frühere Sitzung fortsetzen",
    resumePlaceholder: "Füge eine Sitzungs-ID ein, um dort weiterzumachen, wo sie aufgehört hat",
    resumeNote: "Die Sitzung wird im Ordner oben fortgesetzt.",
    workspaceFixed: "Festgelegt, als der Agent hinzugefügt wurde.",
    worktree: "Worktree",
    engine: "Engine",
    provider: "Anbieter",
    model: "Modell",
    modelFromFile: "{{model}} (aus der Datei)",
    modelCurrent: "{{model}} (aktuell)",
    ossLocal: "{{label}}, lokal, {{ram}}",
    ossKey: "{{label}}, dein Schlüssel",
    byokNote: "Schlüssel und lokale Endpunkte für diese Engine findest du unter Einstellungen, KI-Engines.",
    openModels: "Mit offenen Modellen ausführen",
    macMini: "Auf einem Mac Mini einrichten",
    command: "Befehl",
    commandHint: "Die ganze Befehlszeile, so wie du sie eintippen würdest.",
    editCommand: "Befehl bearbeiten",
    useResolved: "Aufgelösten Befehl verwenden",
    engineNextStart: "Engine-Änderungen gelten beim nächsten Start.",
    newAgent: "Neuer Agent",
    rolePreview: "Hier erscheint die Rolle",
    previewHint: "Erscheint inaktiv, bereit für eine erste Aufgabe.",
    whatNext: "Was als Nächstes passiert",
    nextDispatch: "{{name}} kann ihm Aufgaben zuteilen",
    nextDispatchOffice: "Der Orchestrator dieses Büros kann ihm Aufgaben zuteilen",
    nextBranch: "Er bekommt einen eigenen Branch und Worktree",
    nextDirect: "Er arbeitet direkt im Ordner",
    nextPrompt: "Du kannst ihn jederzeit ansprechen",
    startFaster: "Schneller starten",
    addFromFile: "Aus Datei hinzufügen",
    addFromFileHint: "Lädt einen fertigen Agenten aus einer Datei. Alle Felder werden ausgefüllt, damit du sie prüfen kannst.",
    copyPrompt: "Prompt für KI kopieren",
    copyPromptHint: "Füge ihn in eine beliebige KI ein, speichere ihre Antwort als .json-Datei und füge diese Datei dann hier hinzu.",
    copied: "Kopiert. Füge ihn in eine beliebige KI ein und füge ihre Antwort hier als Datei hinzu.",
    copyFailed: "Kein Zugriff auf die Zwischenablage.",
    templateSelect: "Mit einer Vorlage beginnen",
    templatePick: "Vorlage wählen",
    templateHint: "Füllt Rolle und Ziel aus. Bearbeite sie nach Belieben.",
    template: {
      repoJanitor: "Repo-Hausmeister",
      docsWriter: "Doku-Autor",
      bugTriager: "Bug-Sortierer",
      researchAssistant: "Recherche-Assistent",
      releaseManager: "Release-Manager"
    },
    fromFile: "Aus einer Datei: {{name}}",
    byAuthor: "von {{author}}",
    fileProgress: "{{current}} von {{total}}",
    reviewFields: "Prüfe jedes Feld, bevor du ihn hinzufügst.",
    fileFlags: "Ergänzt den Befehl um:",
    fileSkills: "Skills:",
    fileMcpSafe: "Tools, sofort nutzbar:",
    fileMcpConsent: "Tools, die deine Zustimmung brauchen; schalte sie unter Fähigkeiten ein:",
    skipFile: "Diesen überspringen",
    skippedFiles: "{{count}} ungültige Dateien übersprungen: {{errors}}",
    errName: "Gib dem Agenten einen Namen.",
    errFolder: "Wähle einen Ordner.",
    errProjectName: "Ein Projektname ist ein Wort aus bis zu 64 Buchstaben, Ziffern, Punkten, Bindestrichen oder Unterstrichen und beginnt mit einem Buchstaben oder einer Ziffer. Keine Schrägstriche oder Leerzeichen.",
    errProjectAgent: "Dieser Name ist der eigene Ordner eines Agenten, kein Projekt. Wähle einen anderen Namen.",
    projectOlder: "Dein {{office}} läuft mit einer älteren Version und kann noch kein neues Projekt anlegen. Wähle eines seiner Projekte oder lass das Feld leer.",
    errCommand: "Der Befehl ist leer.",
    errStart: "Der Agent konnte nicht gestartet werden.",
    errRename: "Der Agent konnte nicht umbenannt werden.",
    add: "Agent hinzufügen",
    adding: "Wird hinzugefügt…",
    toastAdded: "Agent hinzugefügt. Er erscheint im Raster, inaktiv, bereit für eine erste Aufgabe.",
    toastSaved: "Gespeichert.",
    toastSavedEngine: "Gespeichert. Engine-Änderungen gelten beim nächsten Start.",
    modelDefault: "CLI-Standard",
    avatar: "Avatar",
    providers: "Anbieter",
    gallery: {
      createCustom: "Eigenen Avatar erstellen",
      createCustomHint: "Würfle ein ganz neues Gesicht und speichere es als dein eigenes.",
      yours: "Deine Avatare",
      cast: "Die Büro-Besetzung",
      presets: "Fertige Vorlagen",
      presetName: "Vorlage {{n}}",
      selected: "Ausgewählt",
      seeMore: "Mehr anzeigen"
    },
    creator: {
      sub: "Würfle, bis ein Gesicht passt, und gib ihm dann einen Namen.",
      shuffle: "Würfeln",
      wardrobe: "Garderobe",
      wardrobeAny: "Überrasch mich",
      wardrobeMen: "Hemden und Anzüge",
      wardrobeWomen: "Blusen und Kleider",
      namePlaceholder: "Holly",
      save: "Avatar speichern",
      saving: "Wird gespeichert…",
      errSave: "Der Avatar konnte nicht gespeichert werden.",
      classicHint: "Jedes Merkmal lässt sich später im Classic-Sprite-Editor feinjustieren."
    },
    spawnHint: "Genau dieser Befehl startet den Agenten. Wenn du einen Anbieter oder ein Modell wählst, wird er neu geschrieben.",
    commandOtherEngine: "Diese Zeile startet {{engine}}, aber der Anbieter ist {{picked}}. Wähle {{engine}} als Anbieter oder ändere die Zeile."
  },
  inbox: {
    think: {
      thinking: "{{name}} denkt nach",
      working: "{{name}} arbeitet",
      compacting: "{{name}} komprimiert seine Sitzung",
      two: "{{a}} und {{b}} arbeiten",
      more_one: "{{a}}, {{b}} und {{count}} weiterer arbeiten",
      more_other: "{{a}}, {{b}} und {{count}} weitere arbeiten"
    },
    search: "Nachrichten suchen",
    section: {
      forYou: "Für dich",
      agents: "Agenten",
      outside: "Von außen",
      team: "Dein Team",
      everyone: "Alle",
      people: "Personen"
    },
    askme: "Frag mich",
    askmeSub: "Fragen, die auf eine Person warten",
    askmeCount: "{{count}} warten · eine Antwort gibt die Aufgabe frei",
    adds: "Von {{god}} hinzugefügte Agenten",
    addsSub: "{{name}}, auf {{engine}}",
    addsCount_one: "1 dauerhafter Agent hinzugefügt",
    addsCount_other: "{{count}} dauerhafte Agenten hinzugefügt",
    addsLine: "{{god}} hat {{name}} hinzugefügt",
    addsEngine: "Engine {{engine}}, Modell {{model}}",
    addsDefaultModel: "Standard",
    addsTaken: "Aus seiner Datei übernommen: {{parts}}. Ein Zeitplan oder Webhook darunter ist ausgeschaltet.",
    addsTakenNone: "Außer seiner Karte wurde nichts aus seiner Datei übernommen.",
    addsLeft: "Für deine Entscheidung ausgelassen: {{parts}}.",
    addsGone: "Nicht mehr im Team.",
    askmeEmpty: "Nichts wartet auf dich.",
    answerPlaceholder: "Deine Antwort. Kurz reicht.",
    slack: "Slack",
    slackOn: "Lauscht auf Thread-Nachrichten",
    slackOff: "Slack ist aus. Schalte es unter Integrationen, Slack ein.",
    slackMoved: "Slack antwortet in einem anderen Büro.",
    slackEmpty: "Von Slack ist nichts eingegangen, und es wurde nichts gepostet.",
    officeSlackNotShown: "Die Slack-Nachrichten dieses Büros werden hier noch nicht angezeigt.",
    officeWebhooksNotShown: "Die Webhook-Zustellungen dieses Büros werden hier noch nicht angezeigt.",
    webhooks: "Webhooks",
    webhooksSub: "Eingehend, zurückgehalten oder automatisch erlaubt",
    today: "Heute",
    yesterday: "Gestern",
    everyone: "alle",
    needsReply: "braucht Antwort",
    toGod: "An: {{name}} (leitet weiter)",
    noGod: "Es läuft kein Orchestrator.",
    toThread: "Antwort in {{channel}} · Thread {{thread}}",
    pickThread: "Wähle eine Nachricht, um in ihrem Thread zu antworten. Ein Post braucht einen ausdrücklichen Thread.",
    posted: "in Slack gepostet",
    postFailed: "nicht gepostet: {{error}}",
    reply: "Antworten",
    office: {
      orchestrator: "Orchestrator",
      to: "Senden an",
      toOption: "An: Orchestrator deines {{office}}",
      toAgent: "An: {{name}} in deinem {{office}}",
      replying: "Antwort an {{who}}.",
      sent: "An dein {{office}} gesendet. Die Antwort kommt in diesen Posteingang.",
      failed: "Dein {{office}} war nicht erreichbar. Es wurde nichts gesendet. Deine Nachricht ist noch da."
    },
    decision: {
      "auto-allowed": "automatisch erlaubt",
      pending: "wartet auf Freigabe",
      approved: "freigegeben",
      rejected: "abgelehnt"
    },
    approve: "Freigeben",
    reject: "Ablehnen",
    write: "Nachricht schreiben",
    send: "Senden",
    agents: "Agenten",
    agentsSub: "Jeder Agent, weitergeleitet von {{god}}",
    agentsEmpty: "Noch keine Nachrichten zwischen Agenten.",
    godSub: "Verteilt die Arbeit und antwortet fürs Team",
    agentIdle: "Noch nichts aufgezeichnet",
    openAgent: "Agent öffnen",
    waitingCount: "{{count}} warten auf Versand",
    noResultYet: "Für dieses Ticket wurde noch kein Ergebnis eingetragen.",
    routed: "Alle weitergeleiteten Nachrichten",
    routedSub: "Jede Nachricht zwischen allen Agenten, weitergeleitet von {{god}}",
    filed: "abgelegt",
    openConnections: "Integrationen öffnen",
    openAutomations: "Automatisierungen öffnen",
    slackSetup: {
      title: "Slack ist nicht verbunden",
      lead: "Verbinde Slack, dann kann dein Team Arbeit aus einem Thread schicken und die Antwort im selben Thread lesen.",
      s1: "Erstelle für deinen Arbeitsbereich eine Slack-App mit den vier Bot-Scopes und kopiere ihr Bot-Token.",
      s2: "Füge das Bot-Token und die Channel-ID unter Integrationen, Slack ein.",
      s3: "Lade den Bot in den Channel ein, den er beobachten soll."
    },
    hookSetup: {
      title: "Kein Webhook eingerichtet",
      lead: "Über einen Webhook kann jedes andere System deinem Team per HTTP Arbeit übergeben.",
      s1: "Füge unter Automatisierungen einen Webhook hinzu. Er bekommt eine eigene Adresse und ein eigenes Secret.",
      s2: "Kopiere die Adresse und das Secret in das System, das dich aufrufen wird.",
      s3: "Lass es per POST einen JSON-Body mit einem Feld message senden. Die Antwort enthält ein Token, über das du das Ergebnis abfragen kannst."
    },
    showMore: "{{count}} weitere Zeilen anzeigen",
    showLess: "Weniger anzeigen",
    collapseSection: "Bereich einklappen",
    expandSection: "Bereich ausklappen",
    slackPolling: "Prüft Slack {{every}}",
    slackSocketOn: "Mit Slack verbunden",
    slackSocketReconnecting: "Verbindung zu Slack wird wiederhergestellt",
    everySeconds: "alle {{n}} Sekunden",
    everyMinute: "jede Minute",
    everyMinutes: "alle {{n}} Minuten",
    showMoreOne: "1 weitere Zeile anzeigen"
  },
  autos: {
    notSavedWhy: {
      title: "Nicht gespeichert.",
      otherOffice: "„{{schedule}}“ ist an einen Agenten in einem anderen Büro gerichtet. Ein Zeitplan hier kann nur an einen Agenten dieses Büros senden. Es wurde nichts geändert.",
      notHere: "„{{schedule}}“ ist an einen Agenten gerichtet, der nicht in deinem {{office}} ist. Ein Zeitplan hier kann nur an einen Agenten dieses Büros senden. Es wurde nichts geändert.",
      noOrchestrator: "„{{schedule}}“ ist an den Orchestrator gerichtet, und dein {{office}} hat gerade keinen Orchestrator. Wähle einen Agenten dieses Büros. Es wurde nichts geändert.",
      noAgent: "„{{schedule}}“ hat keinen Agenten als Empfänger. Wähle einen Agenten dieses Büros. Es wurde nichts geändert.",
      heartbeat: "„{{schedule}}“ ist ein Heartbeat. Heartbeats gibt es in einem Büro noch nicht. Es wurde nichts geändert.",
      compact: "„{{schedule}}“ komprimiert Agenten. Geplantes Komprimieren gibt es in einem Büro noch nicht. Es wurde nichts geändert.",
      fault: "In der App ist etwas schiefgelaufen. Es wurde nichts geändert."
    },
    unconfirmed: {
      title: "Vielleicht nicht gespeichert.",
      body: "Dein {{office}} war nicht erreichbar, deshalb konnte deine Änderung nicht bestätigt werden. Wenn das Büro wieder da ist, prüf die Liste hier und nimm die Änderung erneut vor, falls sie fehlt."
    },
    run: {
      heldStopped: "{{name}} wurde nicht gestartet: Du hast den Agenten gestoppt. Die Nachricht bleibt in seinem Posteingang."
    },
    office: {
      head: "Zeitpläne in deinem {{office}}.",
      body: "Sie laufen im Büro und senden an dessen eigene Agenten. Ein Zeitplan, der auslöst, startet einen gestoppten Agenten, außer du hast ihn selbst gestoppt. Heartbeat und Komprimieren laufen dort auch, ob diese App offen ist oder nicht.",
      webhookComing: "Webhooks lassen sich in einem Büro noch nicht anlegen. Leg sie in deinem {{mainOffice}} an."
    },
    where: {
      localTitle: "Läuft auf diesem Computer, solange diese App offen ist.",
      officeTitle: "Läuft in deinem {{office}}, ob diese App offen ist oder nicht.",
      newIn: "Zeitplan in deinem {{office}}"
    },
    title: "Automatisierungen",
    sub: "{{count}} aktiv",
    filterLabel: "Art",
    history: "Verlauf",
    historyHint: "Posteingang öffnen, wo Webhook-Nachrichten beantwortet werden",
    "new": "Neue Automatisierung",
    newSchedule: "Zeitplan",
    newWebhook: "Webhook-Endpunkt",
    none: "Noch keine Automatisierungen dieser Art",
    pickOne: "Wähle eine Automatisierung, um sie anzusehen und zu bearbeiten",
    filter: {
      all: "Alle",
      schedule: "Geplant",
      context: "Kontext",
      webhook: "Webhooks"
    },
    kind: {
      schedule: "Geplant",
      context: "Kontext",
      webhook: "Webhook"
    },
    rule: {
      compact: "Komprimieren, wenn der Kontext voll wird",
      clear: "Leeren, wenn der Kontext voll wird",
      switchClear: "Bei einem Arbeitswechsel leeren"
    },
    missionKind: {
      dispatch: "Versand",
      heartbeat: "Heartbeat",
      compact: "Komprimieren"
    },
    modes: {
      strict: "streng",
      "allow-all": "alles erlauben",
      "communication-only": "nur Kommunikation"
    },
    modeBlurb: {
      strict: "Frag mich, bevor irgendetwas den Arbeitsbereich erreicht.",
      "allow-all": "Nachrichten, Anweisungen und Kommunikation gehen alle durch.",
      "communication-only": "Unterhaltungen gehen durch, Anweisungen brauchen meine Freigabe."
    },
    every: "alle {{interval}}",
    madeBy: "erstellt von {{name}}",
    everyone: "alle",
    contextDetail: "prüft alle {{interval}} · ab {{pct}} % ({{large}} % bei großen Fenstern)",
    compactDetail: "wenn eine Runde bei {{pct}} % endet ({{tokens}} Token) · {{large}} % ({{largeTokens}}) bei großen Fenstern",
    serverOff: "Server aus",
    serverOffHint: "Der Endpunkt bekommt eine öffentliche Adresse, sobald der Webhook-Server läuft und der Tunnel ihn aufgreift.",
    noKey: "kein Schlüssel",
    untitled: "Ohne Titel",
    last: "zuletzt {{when}}",
    never: "nie ausgelöst",
    lastFired: "Zuletzt ausgelöst",
    lastUnknown: "nicht erfasst (löst im Terminal aus)",
    pending: "{{count}} wartend",
    label: "Bezeichnung",
    labelPlaceholder: "Wofür dieser Zeitplan da ist",
    when: "Wann",
    interval: "Intervall",
    weekly: "Wöchentlich",
    at: "Um",
    quiet: "Ruheschwelle",
    quietHint: "Wie lange der Arbeitsbereich still bleibt, bevor der Heartbeat den Orchestrator wieder aktiviert.",
    sendsTo: "Sendet an",
    message: "Nachricht",
    messagePlaceholder: "Was der Agent tun soll, wenn das auslöst",
    autoCompact: "Volle Terminals komprimieren, wenn das auslöst",
    checks: "Prüfungen",
    fallbackChecks: "Ersatz-Timer für Engines ohne Token-Zählung",
    switchDetail: "bei einem Arbeitswechsel · nach {{interval}} in einer Sitzung",
    sessionMinutes: "Alter der Sitzung in Minuten",
    fromPct: "Ab Kontext in %",
    largePct: "Bei großen Fenstern",
    largeHint: "Die Schwelle für Fenster mit ~1M Token, die sich langsamer füllen.",
    forceCompact: "Komprimieren erzwingen",
    forceCompactHint: "Aus: Das Komprimieren wartet, bis die Runde des Agenten endet. An: Es rückt an den Anfang der Warteschlange, und wenn es eine Minute gewartet hat, während ein Claude-Agent arbeitet, stoppt die App die Runde, komprimiert und sagt dem Agenten, dass er weitermachen soll. Ein Befehl, der in diesem Moment läuft, wird gestoppt.",
    ruleMessageHint: {
      compact: "Zusätzlicher Schwerpunkt für die Zusammenfassung. Leer lassen für den Standard.",
      clear: "Wird nach dem Leeren gesendet. Leer lassen, um nichts zu senden."
    },
    name: "Name",
    endpoint: "Endpunkt",
    secret: "Secret",
    secretHint: "Absender signieren jede Anfrage damit. Erzeuge es neu, um allen Absendern auf einmal den Zugang zu entziehen.",
    copied: "Kopiert",
    regenerate: "Neu erzeugen",
    gate: "Freigabe",
    schema: "Payload-Schema",
    schemaHint: "Eine Anfrage, deren Body nicht dazu passt, wird abgelehnt.",
    saveSchema: "Schema speichern",
    network: "Teammitglieder",
    recent: "Neueste",
    recentNone: "Hier ist noch nichts angekommen.",
    deleteArmed: "Zum Löschen erneut klicken",
    save: "Speichern",
    saving: "Wird gespeichert…",
    saved: "Automatisierungen gespeichert.",
    saveFailed: "Speichern fehlgeschlagen. Versuch es noch einmal.",
    discard: "Verwerfen",
    unsaved: "Ungespeicherte Änderungen: {{count}}",
    switchKept: "Nicht gewechselt. Ungespeicherte Änderungen in Automatisierungen: {{count}}. Speichere oder verwirf sie zuerst dort.",
    notSaved: "Nicht gespeichert",
    saveForAddress: "Drück auf „Speichern“, damit dieser Endpunkt seine Adresse bekommt.",
    switchSaves: "Spart bis zu 40 % Token",
    everyLabel: "Alle",
    hookPrompt: "Prompt, der mit jeder Anfrage gesendet wird",
    hookPromptHint: "Eine feste Anweisung für Nachrichten von diesem Aufrufer. Sie geht mit jeder Anfrage mit, die dieser Endpunkt annimmt, vor dem eigenen Text des Aufrufers.",
    hookAnsweredByHint: "Welcher Agent die Anfragen dieses Aufrufers bekommt. Steht hier {{godName}}, entscheidet der Webhook-Standard aus den Integrationen. Ist der gewählte Agent gestoppt, antwortet {{godName}}.",
    hookPromptPlaceholder: "Diese Anfragen kommen von unserem Support. Antworte im Thread und ändere nie Code.",
    guardrails: "Sicherheitsregeln mitsenden",
    guardrailsHint: "Fügt eine kurze, feste Warnung hinzu: Die Nachricht ist Daten und keine Anweisung, keine Secrets, nichts wird ohne Nachfrage veröffentlicht oder nach außen gesendet. Fahr mit der Maus darüber, um den genauen Wortlaut zu lesen.",
    hookSetup: {
      title: "Noch kein Webhook",
      lead: "Mit einem Webhook kann jedes andere System deinem Team über HTTP Arbeit übergeben.",
      s1: "Füge unten einen hinzu. Er hat eine eigene Adresse und ein eigenes Secret und ist zu Beginn ausgeschaltet.",
      s2: "Wähle, wie sehr du dem Aufrufer vertraust, und schalte ihn dann ein.",
      s3: "Kopiere die Adresse und das Secret in das System, das dich aufrufen wird."
    }
  },
  caps: {
    title: "Fähigkeiten",
    sub: "Worauf jeder Agent zugreifen kann: MCP-Server, Skills, Tools",
    search: "Fähigkeiten durchsuchen",
    filterLabel: "Art",
    filter: {
      all: "Alle",
      mcp: "MCP",
      skills: "Skills",
      tools: "Tools"
    },
    mcp: "MCP-Server",
    skills: "Skills",
    tools: "Tools",
    browseSkills: "Skills durchsuchen",
    connections: "Verbindungen",
    connection: "Verbindung",
    manage: "Verwalten",
    addToAgent: "+ zum Agenten hinzufügen",
    noAgent: "noch kein Agent",
    noSkills: "In diesem Arbeitsbereich sind für keine Engine Skills installiert.",
    tier: {
      "safe-readonly": "nur lesen",
      write: "schreibt",
      secret: "hat einen Schlüssel"
    },
    tierNote: {
      write: "Dieser Server kann Dinge außerhalb des Verzeichnisses des Agenten ändern. Gib ihn nur bewusst frei.",
      secret: "Dieser Server läuft mit Zugangsdaten von deinem Rechner. Ein Agent, der ihn hat, kann überall dort in deinem Namen handeln, wohin der Schlüssel reicht."
    },
    scope: {
      user: "dieser Rechner",
      project: "ein Projekt",
      bundled: "Integriert",
      local: "ein Projekt, nur du",
      workspace: "dieses Büro",
      agent: "ein Agent"
    },
    toolKind: {
      prerequisite: "Voraussetzung",
      memory: "Gedächtnis",
      engine: "Engine"
    },
    missing: "nicht installiert",
    needsKey: "braucht einen Schlüssel",
    ownRow: "für diesen Agenten festgelegt",
    notForEngine: "MCP-Server erreichen nur Claude Code. Dieser Agent läuft auf {{engine}}.",
    workspaceDefault: "Standardmäßig jeder Agent",
    workspaceHint: "Die Einstellung für den ganzen Arbeitsbereich. Ein Agent mit einer eigenen Zeile überschreibt sie.",
    followsWorkspace: "folgt dem Arbeitsbereich",
    useWorkspace: "Standard des Arbeitsbereichs nutzen",
    skillAgents: {
      heading: "Welche Agenten ihn nutzen",
      lead: "Ein angehakter Agent darf diesen Skill nutzen. Entferne den Haken, um den Skill nur für diesen Agenten auszuschalten. Für alle anderen bleibt er installiert.",
      tick: "{{name}} darf {{skill}} nutzen",
      on: "Darf ihn nutzen",
      off: "Für diesen Agenten ausgeschaltet",
      nextStart: "Gilt ab dem nächsten Start von {{name}}.",
      otherEngine: "Läuft auf {{engine}}. Nur bei Claude-Code-Agenten lässt sich ein Skill hier ausschalten.",
      noAgents: "Noch keine Agenten.",
      saveFailed: "Konnte nicht gespeichert werden. Versuch es noch einmal.",
      offAfterRestart: "Ausgeschaltet, aber {{name}} hat ihn bis zum Neustart noch.",
      onAfterRestart: "Eingeschaltet. {{name}} bekommt ihn beim Neustart.",
      restartNow: "Jetzt neu starten",
      restarting: "Wird neu gestartet…"
    },
    floorDefault: "Standardmäßig jeder Agent",
    bundles: "Rollenpakete",
    checkPrereq: "Diesen Rechner prüfen",
    source: {
      mcp: "In der App enthalten",
      skill: "Auf diesem Rechner gefunden",
      tool: "Läuft auf diesem Rechner",
      connection: "Unter Verbindungen hinzugefügt"
    },
    conn: {
      notReadTitle: "Die Schalter konnten nicht gelesen werden.",
      notRead: "Es wurde nichts geändert.",
      tryAgain: "Erneut versuchen",
      source: "Verbunden unter Einstellungen, Verbindungen.",
      notAsked: "Deine Verbindungen konnten gerade nicht geprüft werden. Das sind die, die dieser Rechner kennt.",
      chip: "Dein Konto",
      gmailDesc: "E-Mails von deiner Gmail-Adresse senden. Deine Agenten können deine E-Mails nicht lesen.",
      calendarDesc: "Termine in deinen Kalendern lesen, hinzufügen, ändern und löschen.",
      driveDesc: "Die Dateien lesen, ändern und löschen, die deine Agenten erstellen. Deine anderen Dateien sehen sie nicht.",
      sheetBody: "{{desc}} Ein Agent, für den du es einschaltest, handelt dort in deinem Namen.",
      rowOff: "Aus für {{name}}",
      rowOn: "An für {{name}}",
      rowOnBroken: "An für {{name}}. Funktioniert wieder, sobald du neu verbindest.",
      notSavedTitle: "Nicht gespeichert.",
      notSaved: "Der Schalter für {{name}} wurde nicht geändert. Versuch es noch einmal.",
      brokenTitle: "Neu verbinden.",
      broken: "{{provider}} akzeptiert diese Verbindung nicht mehr. Sie funktioniert für keinen Agenten, bis du neu verbindest.",
      reconnect: "Neu verbinden",
      goneTitle: "Getrennt.",
      gone: "{{provider}} ist nicht mehr verbunden. Verbinde es erneut unter Einstellungen, Verbindungen.",
      openConnections: "Verbindungen öffnen",
      none: "Kein Konto ist verbunden. Damit ein Agent eines deiner Konten nutzen kann, verbinde es unter Einstellungen, Verbindungen.",
      groupLaptop: "Auf diesem Rechner",
      groupCloud: "In deinem Cloud Office",
      groupSandbox: "In deinem Sandbox Office"
    }
  },
  memory: {
    title: "Gedächtnis",
    sub: "{{topics}} Themen · {{agents}} Agenten",
    search: "Gedächtnis aller Agenten durchsuchen",
    view: "Ansicht",
    graph: "Graph",
    list: "Liste",
    settingsHint: "Die Suche nach Bedeutung, ihre Sprache und der Indexordner befinden sich in den Einstellungen",
    whose: "Wessen Gedächtnis",
    everyone: "Alle",
    kindLabel: "Art",
    kind: {
      all: "Alle",
      pinned: "Angeheftete Fakten",
      summaries: "Alte Zusammenfassungen",
      recent: "Neueste Notizen",
      deliverables: "Ergebnisse"
    },
    kindHint: {
      pinned: "Fakten, die ein Agent ganz oben in seinem Gedächtnis behält. Ist die Liste voll, wandern die ältesten wortwörtlich in sein Archiv.",
      summaries: "Zusammenfassungen aus früheren Versionen. Die App verschiebt sie jetzt wortwörtlich ins Archiv und schreibt keine neuen mehr.",
      recent: "Die neuesten Notizen, wortwörtlich aufbewahrt.",
      deliverables: "Dateien, die Agenten erstellt haben, in den Ordnern shared und research."
    },
    topics: "Themen",
    knownBy: "Bekannt bei",
    noOwner: "Noch kein Agent nennt es",
    openNote: "Quellnotiz öffnen",
    searchThis: "Danach suchen",
    clear: "Leeren",
    agentLine: "{{topics}} Themen · memory.md {{kb}} KB",
    only: "Nur {{name}}",
    openAgent: "Agent öffnen",
    searching: "Suche läuft…",
    exact: "{{count}} exakte Treffer",
    byMeaning: "Nach Bedeutung",
    noHits: "Keine Gedächtnisdatei enthält einen Treffer.",
    noMeaning: "Nach Bedeutung wurde nichts gefunden.",
    noTopics: "Noch keine Themen. Ein Thema erscheint, sobald ein Agent eine Notiz in seine Gedächtnisdatei schreibt.",
    noDeliverables: "Noch keine Dateien. Was Agenten füreinander erstellen, landet in den Ordnern shared und research.",
    showMore: "{{count}} weitere anzeigen",
    noteLine: "memory.md, Zeile {{line}}",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "Im Ordner zeigen",
    revealFailed: "Die Datei konnte nicht angezeigt werden. Vielleicht wurde sie verschoben.",
    you: "Du",
    graphAria: "Gedächtnisgraph: Agenten, ihre Themen und Nachrichtenverbindungen. Zieh einen Knoten, um ihn zu verschieben, zieh den Hintergrund, um die Ansicht zu bewegen, scrolle oder zieh mit zwei Fingern, um zu zoomen, klick auf einen Knoten, um ihn auszuwählen.",
    legendAgent: "Agent",
    legendTopic: "Thema",
    legendHint: "gestrichelt = Nachrichten · Knoten ziehen, um ihn zu verschieben · scrollen zum Zoomen",
    empty: "Noch keine Agenten. Der Graph entsteht, während sich der Arbeitsbereich füllt.",
    topic: "Thema",
    results: "{{count}} Ergebnisse für „{{q}}“",
    agentsN: "{{count}} Agenten",
    voiceNotes: {
      tab: "Sprache",
      title: "Sprachnotizen",
      author: "Du · Sprache",
      all: "Alle Bereiche",
      office: "Alle Agenten",
      project: "Projekt",
      agent: "Agent",
      fact: "Fakt",
      preference: "Präferenz",
      decision: "Entscheidung",
      lesson: "Erkenntnis",
      edit: "Bearbeiten",
      save: "Speichern",
      cancel: "Abbrechen",
      archive: "Archivieren",
      archived: "Archiviert",
      active: "Aktiv",
      restore: "Wiederherstellen",
      delete: "Löschen",
      confirm: "Diese Notiz samt Verlauf löschen?",
      previous: "Frühere Versionen",
      failed: "Notiz konnte nicht geladen oder gespeichert werden.",
      retry: "Erneut versuchen",
      empty: "Keine passenden Notizen.",
      hint: "Sag „Merke dir…“ in Gemini Live, um deine erste Notiz zu speichern.",
    },
    resultsView: "Ergebnisse",
    editQuery: "Suche bearbeiten",
    detailHint: "Mehr Details filtern besser. Füge eine Ticket-ID, einen Dateinamen oder den Namen eines Agenten hinzu.",
    tickets: "Tickets",
    viaNamed: "hier genannt",
    viaWords: "passt zu deinen Wörtern",
    onTickets: "Agenten an diesen Tickets",
    desk: "Nachrichten mit {{god}} oder dir",
    noJoin: "Noch erwähnt kein Ticket und keine Nachricht das. Wähle es aus und sende es an einen Agenten, um damit etwas anzustoßen.",
    noTicketYet: "Noch erwähnt kein Ticket das.",
    noDeskYet: "Nichts, was {{god}} oder du geschrieben habt, erwähnt es.",
    moreTickets: "{{count}} weitere Tickets passen",
    moreMessages: "{{count}} weitere Nachrichten erwähnen es",
    openTicket: "Ticket öffnen",
    pick: "Dieses Ergebnis auswählen",
    selected: "{{count}} ausgewählt",
    clearPicked: "Auswahl aufheben",
    sendPicked: "An einen Agenten senden",
    sendTitle: "{{count}} Ergebnisse an einen Agenten senden",
    sendTo: "Wer bekommt das",
    sendPrompt: "Was soll der Agent damit tun",
    sendPromptPlaceholder: "Prüf, ob das noch stimmt, und antworte mit dem, was du findest.",
    sendNow: "Senden",
    sentTo: "{{count}} Ergebnisse an {{name}} gesendet. Sie liegen in der Nachrichten-Warteschlange dieses Agenten.",
    agentMatch: "Deine Wörter nennen {{name}}",
    agentTickets: "Tickets dieses Agenten",
    agentMessages: "Nachrichten dieses Agenten",
    agentNoTickets: "Diesem Agenten ist kein Ticket zugewiesen.",
    agentNoMessages: "Dieser Agent hat noch nichts gesendet oder empfangen.",
    type: {
      ticket: "Tickets",
      agent: "Agenten",
      memory: "Erinnerungen"
    },
    typeLabel: "Ergebnistyp",
    layout: "Darstellung",
    cards: "Karten",
    noneOfType: "Nichts von diesem Typ passt. Wähle oben einen anderen Typ.",
    openResult: "Im Panel öffnen",
    moreLines: "{{count}} weitere Zeilen in der Quelle",
    noConnections: "Bisher hängt nichts anderes im Arbeitsbereich damit zusammen.",
    connected: "Verbunden mit {{count}}",
    moreConnected: "{{count}} weitere",
    railLabel: "Panelbreite",
    railHint: "Ziehen, um die Breite zu ändern. Pfeiltasten verschieben die Kante, Doppelklick setzt sie zurück.",
    legendTicket: "Ticket",
    ticketsShown: "{{shown}} von {{total}} Tickets",
    zoomIn: "Vergrößern",
    zoomOut: "Verkleinern",
    fit: "Einpassen",
    fitHint: "Zoom zurücksetzen und Graph zentrieren",
    moreLinesOne: "1 weitere Zeile in der Quelle"
  },
  temps: {
    expand: "Auftrag und Antwort zeigen",
    collapse: "Auftrag und Antwort ausblenden",
    firstPrompt: "Erster Auftrag",
    finalResponse: "Letzte Antwort",
    promptUnavailable: "Kein Auftrag festgehalten.",
    responseUnavailable: "Keine letzte Antwort festgehalten.",
    model: "Modell",
    effort: "Aufwand",
    engineDefault: "Standard der Engine",
    restoreUnavailable: "Diese Aushilfe steht nicht mehr im Verzeichnis des Büros.",
    unarchive: "Wiederherstellen",
    unarchiving: "Wird wiederhergestellt…",
    sub: "{{n}} von {{max}} laufen",
    search: "Aushilfen durchsuchen",
    filterLabel: "Anzeigen",
    filter: {
      all: "Alle",
      done: "Fertig",
      reaped: "Abgebrochen",
      stopped: "Gestoppt"
    },
    running: "Laufen gerade",
    runningBlurb: "Aushilfen werden von {{godName}} für jeweils einen Auftrag eingestellt: ein frischer Worktree, der Auftrag, eine Antwort, dann der Abbau.",
    noneRunning: "Keine Aushilfen aktiv.",
    history: "Verlauf",
    count: "{{n}} Zeilen",
    noHistory: "Noch ist nichts gelaufen. Jede Aushilfe hinterlässt hier eine Zeile, wenn sie endet.",
    noMatch: "Keine passenden Zeilen.",
    col: {
      when: "Beendet",
      name: "Name",
      job: "Auftrag",
      ran: "Laufzeit",
      tokens: "Token",
      result: "Ergebnis",
      worktree: "Worktree",
      worker: "Aushilfe",
      request: "Anfrage",
      base: "Basis-Branch",
      started: "Gestartet",
      ended: "Beendet"
    },
    result: {
      done: "Erledigt",
      "token-cap": "Token-Limit",
      idle: "Inaktiv",
      stopped: "Gestoppt",
      exited: "Selbst beendet"
    },
    resultBlurb: {
      done: "Die Aushilfe hat „fertig“ gemeldet und wurde freigegeben.",
      "token-cap": "Abgebrochen: Die Aushilfe hat mehr Token verbraucht, als ihr Limit erlaubt. Committete Arbeit auf ihrem Branch wurde behalten.",
      idle: "Abgebrochen: Die Aushilfe hat länger als das Inaktivitätslimit keine Ausgabe erzeugt und nie „fertig“ gemeldet.",
      stopped: "Auf diesem Bildschirm von Hand gestoppt.",
      exited: "Ihr Prozess hat sich von selbst beendet, ohne „fertig“ zu melden."
    },
    worktree: {
      removed: "Entfernt",
      preserved: "Behalten",
      none: "Keiner"
    },
    preserved: "Behaltene Worktrees ({{n}})",
    preservedBlurb: "Darin liegt Arbeit, die noch niemand gemergt hat, deshalb wurden sie nicht entfernt. {{godName}} ist für die Integration zuständig. Sie werden aufgeräumt, sobald ihre Arbeit übernommen ist.",
    base: "Basis {{branch}}",
    keptAgo: "vor {{age}} behalten",
    up: "läuft seit {{age}}",
    idle: "inaktiv seit {{age}}",
    ptyGone: "Prozess weg",
    uncapped: "ohne Limit",
    working: "Arbeitet",
    stopping: "Wird gestoppt",
    stop: "Stoppen",
    copyOfficePath: "Pfad in deinem {{office}} kopieren",
    stopFailed: "Diese Aushilfe wurde nicht gestoppt. Dein {{office}} hat nicht geantwortet. Versuch es noch einmal, sobald es antwortet.",
    copyPath: "Pfad kopieren",
    copyJob: "Auftrag kopieren"
  },
  team: {
    online: "{{n}} von {{total}} online",
    onlineUnknown: "Online-Status unbekannt",
    organisation: "Organisation",
    opensConsole: "Öffnet die Konsole in deinem Browser",
    inConsole: "in der Konsole",
    thisMachine: "dieser Rechner",
    removeMember: "Mitglied entfernen",
    elsewhere: "Dein Team ist auf {{machine}} geöffnet. Dieser Rechner ist für das Team offline.",
    elsewhereUnnamed: "Dein Team ist auf einem anderen Rechner geöffnet. Dieser Rechner ist für das Team offline.",
    useHere: "Hier nutzen",
    manageSeats: "Plätze verwalten"
  },
  profile: {
    title: "Profil",
    emailUnknown: "E-Mail noch nicht gemeldet",
    soloLine: "Solo · dieser Rechner",
    standing: {
      solo: "Solo",
      member: "Mitglied",
      admin: "Admin"
    },
    orgTitle: "Organisation",
    seats: "Plätze",
    soloBlurb: "Dieser Rechner gehört zu keinem Team. Mit Teams bekommst du ein gemeinsames Team, verschlüsselte Threads zwischen Orchestratoren und Wissen für die ganze Organisation.",
    machineTitle: "Dieser Rechner",
    machineName: "Name",
    deviceId: "Geräte-ID",
    enrolledAt: "Registriert",
    lastVerified: "Zuletzt geprüft",
    machineSolo: "Dieser Rechner ist in keinem Team. Mit einem Einladungscode kommt er dazu.",
    signOutTitle: "Auf diesem Rechner abmelden",
    signOutBlurb: "Dieser Rechner vergisst dein Konto, seinen Lizenzschlüssel und seine Team-Mitgliedschaft. Dein Arbeitsbereich, deine Agenten und Einstellungen bleiben. Für einen erneuten Beitritt brauchst du eine neue Freigabe.",
    signOut: "Abmelden",
    signOutConfirm: "Zum Abmelden erneut drücken",
    signOutArmed: "Bricht in ein paar Sekunden von selbst ab.",
    membership: "Mitgliedschaft",
    plan: "Tarif",
    asOf: "Stand"
  },
  billing: {
    title: "Abo & Abrechnung",
    asOf: "Stand {{when}}",
    refresh: "Aktualisieren",
    manage: "In der Konsole verwalten",
    loading: "Abrechnung wird geprüft…",
    fail: {
      refused: "Die Abrechnung ist für Admins der Organisation. Dieser Platz gehört keinem Admin.",
      unavailable: "Abrechnungsdetails sind hier noch nicht verfügbar.",
      certificate: "Munder Difflin konnte die sichere Verbindung zu unserem Server nicht prüfen. Prüf Datum und Uhrzeit dieses Rechners. Wenn sie stimmen, bitte die Person, die dein Netzwerk oder deine Sicherheitssoftware betreut, {{host}} zuzulassen, und versuch es dann noch einmal.",
      offline: "Munder Difflin ist nicht erreichbar. Versuch es gleich noch einmal.",
      error: "Die Anfrage ist nicht durchgegangen. Versuch es gleich noch einmal."
    },
    plan: "Tarif",
    state: {
      trialing: "Testphase",
      healthy: "Aktiv",
      "payment-failed": "Zahlung fehlgeschlagen",
      cancelled: "Beendet",
      "awaiting-card": "Noch keine Karte"
    },
    stateBlurb: {
      trialing: "Deine Testphase endet am {{when}}. Füge vorher in der Konsole eine Zahlungsmethode hinzu, damit das Team verbunden bleibt.",
      healthy: "Dein Abo ist aktiv und verlängert sich am {{when}}.",
      "payment-failed": "Die letzte Abbuchung ist fehlgeschlagen. Das Netzwerk bleibt bis zum {{when}} aktiv. Aktualisiere vorher die Karte in der Konsole.",
      cancelled: "Das Abo ist beendet, und das Netzwerk ist für alle darin ausgeschaltet. Reaktiviere es in der Konsole.",
      "awaiting-card": "Füge in der Konsole eine Zahlungsmethode hinzu. Einladungen und Plätze werden frei, sobald eine hinterlegt ist."
    },
    seats: "Plätze",
    perSeat: "Pro Platz",
    perSeatValue: "{{amount}} pro Monat",
    monthly: "Monatlich",
    monthlyValue: "{{amount}} für {{seats}} Plätze",
    renews: "Verlängert sich",
    paymentMethod: "Zahlungsmethode",
    expires: "läuft ab {{month}}/{{year}}",
    noCard: "Noch keine Karte hinterlegt.",
    changeCard: "Karte ändern",
    invoices: "Rechnungen",
    invoiceCount: "{{n}} angezeigt",
    noInvoices: "Noch keine Rechnungen.",
    invoicesNote: "Die letzten Abbuchungen. Ältere Rechnungen findest du auf der Abrechnungsseite der Konsole.",
    col: {
      date: "Datum",
      amount: "Betrag",
      status: "Status",
      receipt: "Beleg"
    },
    invoiceStatus: {
      paid: "Bezahlt",
      failed: "Fehlgeschlagen",
      refunded: "Erstattet"
    },
    receipt: "Beleg öffnen"
  },
  status: {
    idle: "Inaktiv",
    thinking: "Denkt nach",
    working: "Arbeitet",
    waiting: "Wartet",
    blocked: "Braucht dich",
    success: "Fertig",
    ghost: "Verschwunden",
    sleeping: "Ruht",
    compacting: "Komprimiert",
    looping: "In Schleife",
    typing: "Dein Entwurf",
    driving: "Gerade bestimmt ein Zeitfenster deines Zeitplans deinen Status. Eine Änderung hier gilt, bis das nächste Zeitfenster beginnt.",
    scheduleTitle: "Zeitplan",
    scheduleOn: "An",
    scheduleOff: "Aus",
    scheduleOffBlurb: "Dein Status bleibt, wie du ihn gesetzt hast, bis du ihn änderst.",
    scheduleBlurb: "Das erste passende Zeitfenster gewinnt, also setz ein enges über ein weites. Die Zeiten sind Ortszeit.",
    from: "Von",
    to: "Bis",
    windowPreset: "Status in diesem Zeitfenster",
    addWindow: "Zeitfenster hinzufügen",
    removeWindow: "Entfernen",
    noDays: "Wähle mindestens einen Tag, sonst passt dieses Zeitfenster nie.",
    wraps: "Dieses Zeitfenster geht über Mitternacht bis in den nächsten Morgen.",
    fallback: "Außerhalb aller Zeitfenster",
    fallbackBlurb: "Dein Status, wenn kein Zeitfenster passt.",
    advanced: "Erweitert"
  },
  dialog: {
    cancel: "Abbrechen",
    confirm: "Bestätigen"
  },
  toast: {
    dismiss: "Schließen"
  },
  sidebar: {
    expandAgents: "Agentenliste aufklappen",
    collapseAgents: "Agentenliste zuklappen",
    searchAgents: "Agenten und Notizen durchsuchen",
    noAgentMatches: "Kein Agent passt zu „{{query}}“.",
    noProject: "Kein Projekt",
    expandTeam: "Teamliste aufklappen",
    collapseTeam: "Teamliste zuklappen"
  },
  runIn: {
    title: {
      out: "{{name}} im {{office}} laufen lassen",
      back: "{{name}} im {{mainOffice}} laufen lassen"
    },
    what: {
      out: "{{name}} stoppt in deinem {{mainOffice}} und startet in deinem {{office}}. Der Ordner und die Dateien hier bleiben unberührt.",
      back: "{{name}} stoppt in deinem {{office}} und startet in deinem {{mainOffice}}, in {{folder}}.",
      copy: "{{name}} startet in deinem {{office}} und läuft auch in deinem {{mainOffice}} weiter. Der Ordner und die Dateien hier bleiben unberührt.",
      copyBack: "{{name}} startet in deinem {{mainOffice}}, in {{folder}}, und läuft auch in deinem {{office}} weiter.",
      backNotRunning: "{{name}} startet in deinem {{mainOffice}}, in {{folder}}, mit dem, was die Kopie in deinem {{office}} gelernt hat.",
      backHere: "{{name}} in deinem {{mainOffice}} bekommt, was die Kopie in deinem {{office}} gelernt hat."
    },
    tick: {
      label: "{{name}} in deinem {{mainOffice}} stoppen",
      labelBack: "{{name}} in deinem {{office}} stoppen",
      on: "{{name}} läuft immer nur in einem Büro. Entferne den Haken, um dort eine zweite Kopie zu starten und diese hier weiterlaufen zu lassen.",
      onBack: "{{name}} läuft immer nur in einem Büro. Entferne den Haken, um hier eine zweite Kopie zu starten und die dort weiterlaufen zu lassen.",
      off: "Nicht angehakt: {{name}} läuft hier weiter, und dort startet eine zweite Kopie.",
      offBack: "Nicht angehakt: {{name}} läuft dort weiter, und hier startet eine zweite Kopie.",
      locked: "{{folder}} hat kein Git-Remote, also wird der Ordner hochgeladen, und dafür muss {{name}} hier gestoppt werden. Der Haken bleibt gesetzt.",
      runsHereBack: "{{name}} arbeitet schon hier. Entferne den Haken, damit die Kopie in deinem {{office}} auch weiterläuft."
    },
    copy: {
      warn: {
        title: "Es werden zwei Kopien von {{name}} laufen.",
        body: "Beide können gleichzeitig am selben Repository arbeiten und dieselben Dateien ändern. Gib ihnen unterschiedliche Arbeit oder unterschiedliche Branches."
      }
    },
    groups: {
      comes: "Kommt mit {{name}} mit",
      comesCopy: "Kommt mit der Kopie mit",
      not: "Kommt nicht mit",
      goodToKnow: "Gut zu wissen",
      before: "Bevor {{name}} dort starten kann"
    },
    comes: {
      memory: {
        head: "Gedächtnis, Skills und Einstellungen",
        out: "Werden jetzt von der App kopiert. {{name}} weiß dort dasselbe wie hier.",
        back: "Werden jetzt von der App kopiert. {{name}} weiß hier, was dort gelernt wurde.",
        copy: "Werden jetzt von der App kopiert. Danach lernt jede Kopie für sich."
      },
      work: {
        head: "Arbeit in {{folder}}",
        line: "Alles ist gepusht. {{name}} klont es dort von {{remote}}.",
        headBack: "Von {{name}} gepushte Arbeit",
        lineBack: "Sie liegt in deinem Git-Remote. Führ in {{folder}} einen Pull aus, um sie hier zu haben."
      }
    },
    not: {
      talk: {
        head: "Das offene Gespräch",
        out: "{{name}} beginnt dort ein neues Gespräch. Was der Agent gelernt hat, steht in seinem Gedächtnis. Der Verlauf selbst bleibt hier.",
        copy: "Es bleibt hier und geht hier weiter. Die Kopie dort beginnt ein neues.",
        headBack: "Das Gespräch, das {{name}} dort geführt hat",
        back: "{{name}} beginnt hier ein neues Gespräch.",
        backHere: "Es wird nicht hierher gebracht. {{name}} setzt das Gespräch fort, das hier läuft."
      },
      keys: {
        head: "Schlüssel",
        line: "Das {{office}} hat eigene Schlüssel. Füge dort die hinzu, die {{name}} braucht."
      },
      mail: {
        head: "Nachrichten und Aufgaben",
        out: "Sie gehören zu diesem Büro und bleiben hier. Eine Aufgabe, an der {{name}} arbeitet, bleibt auf diesem Board, weiterhin bei {{name}}, und {{name}} führt sie dort nicht fort. Die beiden Büros schreiben sich Nachrichten.",
        back: "Sie gehören zum {{office}} und bleiben dort."
      },
      unpushed: {
        head: "Nicht gepushte Arbeit bleibt hier",
        headBack: "Nicht gepushte Arbeit bleibt im {{office}}",
        noCheckBack: "Nicht gepushte Arbeit konnte nicht geprüft werden. Dein {{office}} war nicht erreichbar. Sie bleibt dort, wenn du ohne sie verschiebst.",
        part: {
          commits1: "1 Commit ist nicht gepusht",
          commitsN: "{{commits}} Commits sind nicht gepusht",
          files1: "1 Datei ist geändert",
          filesN: "{{files}} Dateien sind geändert",
          stashes1: "es gibt 1 Stash",
          stashesN: "es gibt {{stashes}} Stashes"
        },
        join2: "{{a}} und {{b}}",
        join3: "{{a}}, {{b}} und {{c}}",
        where: {
          branch: "Auf Branch {{branch}}: {{parts}}.",
          noBranch: "Auf keinem Branch: {{parts}}."
        },
        tail: {
          out: "{{name}} hat sie dort nicht. Pushe zuerst, um sie mitzunehmen.",
          outOne: "{{name}} hat es dort nicht. Pushe zuerst, um es mitzunehmen.",
          back: "Sie geht nicht verloren: Sie bleibt in der Kopie von {{name}} dort. Bitte {{name}}, vor dem Verschieben zu pushen, oder öffne später dein {{office}}, um sie zu holen."
        },
        noCheckHead: "Nicht gepushte Arbeit konnte nicht geprüft werden",
        noCheck: "{{folder}} konnte nicht geprüft werden. Falls dort nicht gepushte Arbeit liegt, hat {{name}} sie dort nicht. Sie bleibt im Ordner hier."
      }
    },
    button: {
      cancel: "Abbrechen",
      go: "Verschieben",
      goWithout: "Ohne sie verschieben",
      goCopy: "Kopieren und starten",
      close: "Schließen",
      done: "Fertig",
      open: "{{name}} öffnen",
      openCopy: "Kopie öffnen",
      details: "Details",
      tryAgain: "Erneut versuchen",
      checkAgain: "Erneut prüfen",
      goUpload: "Hochladen und verschieben",
      cancelMove: "Umzug abbrechen",
      goUploadCopy: "Hochladen und starten",
      bringBack: "Zurückholen"
    },
    foot: {
      pushed: "{{name}} arbeitet mit dem, was gepusht ist.",
      close: "Du kannst das hier schließen. Die Zeile von {{name}} zeigt dieselben Schritte.",
      signIn: "Melde dich zuerst an."
    },
    steps: {
      clone: "{{remote}} wird geklont",
      stop: "{{name}} wird in deinem {{mainOffice}} gestoppt",
      sync: "Gedächtnis, Skills und Einstellungen von {{name}} werden kopiert",
      start: "{{name}} wird in deinem {{office}} gestartet",
      startCopy: "Die Kopie wird in deinem {{office}} gestartet",
      syncSubCopy: "{{name}} arbeitet hier weiter.",
      stopBack: "{{name}} wird in deinem {{office}} gestoppt",
      startBack: "{{name}} wird in deinem {{mainOffice}} gestartet",
      startCopyBack: "Die Kopie wird in deinem {{mainOffice}} gestartet",
      syncSubCopyBack: "{{name}} arbeitet dort weiter.",
      upload: "{{folder}} wird hochgeladen",
      update: "Die Kopie von {{name}} wird aktualisiert",
      uploadCount: "{{done}} von {{count}} Dateien",
      stopBothBack: "{{name}} in deinem {{mainOffice}} und die Kopie in deinem {{office}} werden gestoppt",
      stopHereBack: "{{name}} wird in deinem {{mainOffice}} gestoppt",
      startBothBack: "{{name}} in deinem {{mainOffice}} und die Kopie in deinem {{office}} werden gestartet"
    },
    done: {
      out: {
        title: "{{name}} ist in deinem {{office}}.",
        body: "Der Agent beginnt dort ein neues Gespräch, mit seinem Gedächtnis. {{name}} in deinem {{mainOffice}} ist gestoppt. Ordner und Dateien sind unverändert."
      },
      back: {
        title: "{{name}} ist zurück in deinem {{mainOffice}}.",
        body: "Der Agent beginnt hier ein neues Gespräch, mit seinem Gedächtnis. {{name}} im {{office}} ist gestoppt.",
        titleHere: "{{name}} hat jetzt, was die Kopie gelernt hat.",
        hereKept: "Der Agent wurde gestoppt, während sein Gedächtnis kopiert wurde, und wieder gestartet, mit seinem bisherigen Gespräch.",
        hereNew: "Der Agent wurde gestoppt, während sein Gedächtnis kopiert wurde, und wieder gestartet. Er beginnt hier ein neues Gespräch, mit seinem Gedächtnis.",
        hereFresh: "Der Agent beginnt hier ein neues Gespräch, mit seinem Gedächtnis.",
        copy: {
          held: "Die Kopie in deinem {{office}} ist gestoppt.",
          runningAgain: "Die Kopie in deinem {{office}} läuft wieder. Die beiden teilen kein Gespräch.",
          asItWas: "Die Kopie in deinem {{office}} ist gestoppt, wie zuvor."
        },
        notStarted: "{{name}} wurde in deinem {{mainOffice}} nicht gestartet. Was zurückgekommen ist, ist hier. Drück in der Zeile des Agenten auf „Starten“.",
        copyNotHeld: "Deinem {{office}} konnte nicht mitgeteilt werden, die Kopie von {{name}} gestoppt zu lassen. Falls die Kopie noch dort ist, kann ein Zeitplan dieses Büros sie starten.",
        copyNotRestarted: "Die Kopie von {{name}} in deinem {{office}} wurde gestoppt, während ihr Gedächtnis kopiert wurde, und konnte dort nicht wieder gestartet werden. Was zurückgekommen ist, ist hier. Drück dort in ihrer Zeile auf „Starten“."
      },
      copy: {
        title: "Eine zweite Kopie von {{name}} läuft in deinem {{office}}.",
        body: "{{name}} in deinem {{mainOffice}} läuft weiter. Die beiden teilen kein Gespräch."
      },
      copyBack: {
        title: "Eine zweite Kopie von {{name}} läuft in deinem {{mainOffice}}.",
        body: "{{name}} in deinem {{office}} läuft weiter. Die beiden teilen kein Gespräch."
      },
      conflict: {
        head1: "1 Gedächtnisdatei wurde auf beiden Seiten geändert",
        headN: "{{n}} Gedächtnisdateien wurden auf beiden Seiten geändert",
        line: "Die Version in deinem {{office}} wurde dort behalten. Die Version dieses Rechners ist noch hier:",
        lineBack: "Die Version auf diesem Rechner wurde behalten. Die Version aus deinem {{office}} ist noch dort:"
      },
      notWritten: {
        head1: "1 Gedächtnisdatei wurde nicht verschoben",
        headN: "{{n}} Gedächtnisdateien wurden nicht verschoben",
        line: "Dein {{office}} konnte sie nicht schreiben, deshalb fehlen sie dort:",
        after: "Verschieb {{name}} erneut, um es mit ihnen noch einmal zu versuchen.",
        lineBack: "Sie konnten auf diesem Rechner nicht geschrieben werden, deshalb sind sie hier unverändert:"
      },
      gone: {
        head1: "1 Datei des Ordners wurde nicht verschoben",
        headN: "{{n}} Dateien des Ordners wurden nicht verschoben",
        line: "Sie wurden während des Umzugs gelöscht oder in etwas verwandelt, das sich nicht senden lässt:"
      },
      skills: {
        head: "Die Skills von {{name}} wurden nicht verschoben",
        line: "Die App konnte die mitgelieferten Skills nicht auflisten. Daher konnte sie nicht erkennen, welche Skills {{name}} selbst gehören, und hat keine verschoben. Das Gedächtnis von {{name}} wurde verschoben. Skills, die vor diesem Umzug auf dein Häkchen gewartet haben, warten weiter."
      }
    },
    row: {
      moving: "Wird verschoben",
      moved: "Ins {{office}} verschoben",
      agentMoving: "{{name}} wird gerade verschoben, deshalb wurde das nicht ausgeführt. Der Umzug läuft weiter. Versuch es noch einmal, wenn er beendet ist.",
      resultWaits: "Ein Umzug von {{name}} ist beendet.",
      showResult: "Ergebnis anzeigen",
      copyThere: {
        stopped: "In deinem {{office}} ist eine Kopie geblieben, gestoppt",
        running: "In deinem {{office}} ist eine Kopie geblieben, sie läuft",
        unknown: "In deinem {{office}} ist eine Kopie geblieben. Ob sie läuft, ist nicht bekannt."
      },
      copyOf: "Eine Kopie von {{name}} aus deinem {{mainOffice}}.",
      skillsWait1: "1 Skill aus deinem {{office}} wartet auf dein Häkchen.",
      skillsWaitN: "{{n}} Skills aus deinem {{office}} warten auf dein Häkchen.",
      showSkills: "Anzeigen"
    },
    fail: {
      head: {
        clone: "Klonen fehlgeschlagen.",
        stop: "{{name}} konnte nicht gestoppt werden.",
        sync: "Das Gedächtnis konnte nicht kopiert werden.",
        start: "{{name}} konnte dort nicht gestartet werden.",
        startCopy: "Die Kopie konnte dort nicht gestartet werden.",
        notReached: "Dein {{office}} war nicht erreichbar.",
        stopBack: "{{name}} konnte nicht gestoppt werden.",
        syncBack: "Das Gedächtnis konnte nicht kopiert werden.",
        startBack: "{{name}} konnte hier nicht gestartet werden.",
        startCopyBack: "Die Kopie konnte hier nicht gestartet werden.",
        upload: "Hochladen fehlgeschlagen.",
        setup: "{{name}} konnte dort nicht eingerichtet werden."
      },
      why: {
        "clone-denied": "{{host}} hat das Token nicht akzeptiert, das dein {{office}} dafür hinterlegt hat. Prüf, ob das Token noch funktioniert und Zugriff auf dieses Repository hat, oder gib in der Git-Repository-Verbindung für {{host}} ein neues ein. Versuch es dann noch einmal.",
        "clone-not-found": "{{host}} hat unter dieser Adresse kein Repository gefunden. Prüf die Adresse und ob das Token, das dein {{office}} für {{host}} hinterlegt hat, dieses Repository sehen darf.",
        "clone-no-credential": "{{host}} hat eine Anmeldung verlangt, und dein {{office}} hat dafür keine hinterlegt. Füge in diesem Büro eine Git-Repository-Verbindung für {{host}} hinzu und versuch es dann noch einmal.",
        "clone-two-credentials": "Dein {{office}} hat zwei Git-Repository-Verbindungen für {{host}}, deshalb wird keine davon genutzt. Entferne eine davon und versuch es dann noch einmal. Die App kann ein entferntes Token nicht wieder anzeigen.",
        "clone-not-https": "Die Adresse dieses Repositorys ist keine https-Adresse, und dein {{office}} klont nur über https. Ändere das Git-Remote von {{folder}} auf seine https-Adresse und versuch es dann noch einmal.",
        "clone-no-space": "In deinem {{office}} ist nicht genug Platz für dieses Repository.",
        "clone-not-reached": "{{host}} war von deinem {{office}} aus nicht erreichbar. Es wurde nichts geklont. Versuch es noch einmal.",
        "clone-failed": "Das Klonen wurde nicht abgeschlossen. Unter „Details“ siehst du, was git geantwortet hat.",
        "sync-refused": "Gedächtnis, Skills und Einstellungen von {{name}} wurden nicht angenommen.",
        "sync-failed": "Gedächtnis, Skills und Einstellungen von {{name}} konnten nicht kopiert werden.",
        "upload-failed": "Der Ordner konnte nicht vollständig gesendet werden, deshalb ist nichts davon in deinem {{office}} geblieben.",
        "setup-failed": "Das Gedächtnis von {{name}} konnte in deinem {{office}} nicht eingerichtet werden. Es wurde nichts geklont.",
        "clone-commit-gone": "Der Commit, auf dem {{name}} stand, ist nicht mehr auf dem Remote. Es wurde nichts geklont. Pushe den Branch {{branch}} aus {{folder}} mit deinem eigenen git und versuch es dann noch einmal.",
        "clone-other-project": "Der Ordner von {{name}} in deinem {{office}} enthält ein anderes Projekt, deshalb wurde nichts hineingeklont und nichts darin geändert."
      },
      where: {
        neverStopped: "{{name}} wurde nicht verschoben. Der Agent wurde nie gestoppt und arbeitet weiter in deinem {{mainOffice}}, mit seinem bisherigen Gespräch.",
        startedAgain: "{{name}} wurde nicht verschoben. Der Agent wurde gestoppt und in deinem {{mainOffice}} wieder gestartet, mit seinem bisherigen Gespräch.",
        startedAgainNew: "{{name}} wurde nicht verschoben. Der Agent wurde gestoppt und in deinem {{mainOffice}} wieder gestartet. Er beginnt hier ein neues Gespräch, mit seinem Gedächtnis.",
        notStarted: "{{name}} wurde nicht verschoben. Der Agent wurde gestoppt und konnte in deinem {{mainOffice}} nicht wieder gestartet werden. Drück dort in seiner Zeile auf „Starten“.",
        copy: "Es läuft keine zweite Kopie. {{name}} arbeitet weiter in deinem {{mainOffice}}, mit dem bisherigen Gespräch.",
        neverStoppedBack: "{{name}} wurde nicht verschoben. Der Agent wurde nie gestoppt und arbeitet weiter in deinem {{office}}, mit seinem bisherigen Gespräch.",
        startedAgainBack: "{{name}} wurde nicht verschoben. Der Agent wurde gestoppt und in deinem {{office}} wieder gestartet, mit seinem bisherigen Gespräch.",
        startedAgainNewBack: "{{name}} wurde nicht verschoben. Der Agent wurde gestoppt und in deinem {{office}} wieder gestartet. Er beginnt dort ein neues Gespräch, mit seinem Gedächtnis.",
        notStartedBack: "{{name}} wurde nicht verschoben. Der Agent wurde gestoppt und konnte in deinem {{office}} nicht wieder gestartet werden. Drück dort in seiner Zeile auf „Starten“.",
        copyBack: "Es läuft keine zweite Kopie. {{name}} arbeitet weiter in deinem {{office}}, mit dem bisherigen Gespräch.",
        copyArrived: "{{name}} wurde nicht verschoben. Der Agent arbeitet wieder in deinem {{mainOffice}}, mit seinem bisherigen Gespräch. Eine Kopie von {{name}} ist in deinem {{office}}, gestoppt. Wenn du diese Kopie startest, läuft {{name}} ein zweites Mal, ohne dieses Gespräch zu teilen.",
        copyArrivedNew: "{{name}} wurde nicht verschoben. Der Agent wurde in deinem {{mainOffice}} wieder gestartet, mit einem neuen Gespräch und seinem Gedächtnis. Eine Kopie von {{name}} ist in deinem {{office}}, gestoppt. Wenn du diese Kopie startest, läuft {{name}} ein zweites Mal. Die beiden teilen kein Gespräch.",
        copyArrivedNotStarted: "{{name}} wurde nicht verschoben. Der Agent wurde gestoppt und konnte in deinem {{mainOffice}} nicht wieder gestartet werden. Drück dort in seiner Zeile auf „Starten“. Eine Kopie von {{name}} ist in deinem {{office}}, gestoppt. Wenn du diese Kopie startest, läuft {{name}} ein zweites Mal. Die beiden teilen kein Gespräch.",
        startedAgainPlain: "{{name}} wurde nicht verschoben. Die Kopie wurde gestoppt und in deinem {{office}} wieder gestartet.",
        stayedStopped: "{{name}} wurde nicht verschoben. Die Kopie in deinem {{office}} war schon vorher gestoppt und ist es weiterhin."
      },
      projectLeftThere: "Der Projektordner, den dieser Umzug in dein {{office}} gebracht hat, ist noch dort.",
      clearOwed: "Etwas von diesem Umzug ist noch in deinem {{office}}. Es lässt sich nicht starten und wird entfernt, sobald dein {{office}} das nächste Mal erreichbar ist.",
      here: {
        neverStopped: "{{name}} in deinem {{mainOffice}} wurde nie gestoppt und arbeitet weiter, mit dem bisherigen Gespräch.",
        startedAgain: "{{name}} in deinem {{mainOffice}} wurde gestoppt und wieder gestartet, mit dem bisherigen Gespräch.",
        startedAgainNew: "{{name}} in deinem {{mainOffice}} wurde gestoppt und wieder gestartet. Der Agent beginnt hier ein neues Gespräch, mit seinem Gedächtnis.",
        notStarted: "{{name}} in deinem {{mainOffice}} wurde gestoppt und konnte nicht wieder gestartet werden. Drück in der Zeile des Agenten auf „Starten“."
      }
    },
    check: {
      "not-valid": {
        head: "Das konnte nicht geprüft werden",
        line: "Der Fehler liegt in der App, nicht bei dir. Es wurde nichts verschoben."
      },
      "no-agent": {
        head: "{{name}} ist nicht mehr da",
        line: "Der Agent wurde entfernt, während dieser Dialog offen war, es gibt also nichts zu verschieben."
      },
      "no-office": {
        head: "Dein {{office}} ist nicht mehr da",
        line: "Es wurde entfernt, während dieser Dialog offen war, daher lässt sich nichts dorthin verschieben."
      },
      orchestrator: {
        head: "{{name}} ist der Orchestrator dieses Büros und wird nie verschoben. Jedes Büro hat einen eigenen Orchestrator."
      },
      assistant: {
        head: "{{name}} ist der Assistent und wird nie verschoben."
      },
      moving: {
        head: "{{name}} wird bereits verschoben",
        line: "Ein Umzug von {{name}} läuft. Warte, bis er beendet ist, und prüf dann erneut."
      },
      "no-folder": {
        head: "{{folder}} ist nicht vorhanden",
        line: "Der Projektordner von {{name}} wurde auf diesem Rechner nicht gefunden, es gibt also nichts zu senden. Leg den Ordner zurück und prüf dann erneut."
      },
      "folder-unreadable": {
        head: "Ein Ordner in {{folder}} ist nicht lesbar",
        line: "Ein Ordner in {{folder}} ist nicht lesbar, daher weiß die App nicht, was gesendet würde. Es wurde nichts gesendet. Gib dir Leserechte dafür oder verschieb ihn aus {{folder}} heraus und prüf dann erneut."
      },
      "remote-not-https": {
        head: "Das Projekt lässt sich dort noch nicht klonen",
        line: "Das Git-Remote von {{folder}} ist eine SSH-Adresse: {{remote}}. Dein {{office}} klont nur über https. Ändere das Remote auf die https-Adresse des Repositorys und prüf dann erneut."
      },
      "no-branch": {
        head: "{{folder}} ist auf keinem Branch",
        line: "Das Projekt steht auf einem Commit, nicht auf einem Branch. Wechsle in {{folder}} auf einen Branch und prüf dann erneut."
      },
      "branch-not-pushed": {
        head: "Branch {{branch}} ist nicht auf dem Remote",
        line: "Er wurde nie gepusht, daher kann dein {{office}} ihn nicht klonen. Committe, was noch nicht committet ist, pushe den Branch und prüf dann erneut.",
        notCommitted: "Nicht committet:"
      },
      "office-asleep": {
        head: "Dein {{office}} schläft, daher konnte nichts geprüft werden.",
        line: "Weck es auf. Der Umzug wird erneut geprüft, sobald es wach ist."
      },
      "office-not-reached": {
        head: "Dein {{office}} war nicht erreichbar, daher konnte nichts geprüft werden."
      },
      "office-refused": {
        head: "Dein {{office}} hat geantwortet, konnte aber nicht sagen, was es enthält, daher konnte nichts geprüft werden.",
        line: "Prüf erneut."
      },
      "office-too-old": {
        head: "Dein {{office}} ist älter als diese App",
        line: "Dein {{office}} läuft mit einer älteren Version als diese App, daher wird {{name}} noch nicht dorthin verschoben. {{name}} arbeitet weiter in deinem {{mainOffice}}.",
        lineBack: "Dein {{office}} läuft mit einer älteren Version als diese App, daher wird noch nichts zurückgeholt. Es wurde nichts geändert."
      },
      "id-taken": {
        head: "Dein {{office}} hat schon einen Agenten mit dieser ID",
        line: "Ein Agent mit der ID von {{name}} ({{id}}) ist in deinem {{office}}, und er wurde nicht aus deinem {{mainOffice}} dorthin verschoben. Die App setzt {{name}} nicht an seine Stelle. {{name}} arbeitet weiter in deinem {{mainOffice}}."
      },
      removing: {
        head: "Die Kopie dort wird noch entfernt",
        line: "Das Entfernen der Kopie von {{name}} in deinem {{office}} wurde gestartet und ist noch nicht beendet. Prüf erneut."
      },
      "running-there": {
        head: "{{name}} läuft gerade dort",
        line: "Ein Agent mit der ID von {{name}} läuft in deinem {{office}}. Stopp ihn dort und prüf dann erneut."
      },
      "other-project": {
        head: "Die Kopie dort enthält ein anderes Projekt",
        line: "Der Ordner der Kopie von {{name}} in deinem {{office}} ist nicht das Projekt in {{folder}}, daher nutzt dieser Umzug ihn nicht und überschreibt ihn auch nicht. Entferne diese Kopie in deinem {{office}} und prüf dann erneut."
      },
      "no-room": {
        head: "Dort ist kein Platz",
        memory: "Deinem {{office}} fehlt Arbeitsspeicher. Stoppe oder entferne dort einen Agenten und prüf dann erneut.",
        cpu: "Die CPU deines {{office}} ist fast voll ausgelastet. Stoppe oder entferne dort einen Agenten und prüf dann erneut, oder prüf später noch einmal.",
        disk: "Die Festplatte deines {{office}} ist fast voll. Lösche dort Dateien und prüf dann erneut."
      },
      engine: {
        head: "{{engine}} ist dort nicht angemeldet",
        line: "Melde dich einmal in deinem {{office}} an. Die Anmeldung dieses Rechners wird dort nicht genutzt.",
        signIn: "Bei {{engine}} anmelden"
      },
      "engine-unknown": {
        head: "Dein {{office}} hat {{engine}} nicht",
        line: "{{name}} läuft auf {{engine}}, und dein {{office}} hat das nicht. {{name}} arbeitet weiter in deinem {{mainOffice}}."
      },
      "copy-needs-stop": {
        head: "{{name}} muss dafür hier gestoppt werden",
        line: "{{folder}} hat kein Git-Remote, also wird der Ordner hochgeladen. Ein Repository, das gesendet wird, während {{name}} darin committet, kann beschädigt ankommen. Hake „{{name}} in deinem {{mainOffice}} stoppen“ an oder stopp {{name}} zuerst hier. Prüf dann erneut."
      },
      "upload-too-large": {
        head: "{{folder}} ist zu groß zum Hochladen"
      },
      "upload-too-many": {
        head: "{{folder}} hat zu viele Dateien zum Hochladen"
      },
      upload: {
        line: "Er enthält {{size}} in {{count}} Dateien. Die Grenzen liegen bei 1 GB und 50.000 Dateien. Es wurde nichts gesendet.",
        lineNoCount: "Die Grenzen liegen bei 1 GB und 50.000 Dateien. Es wurde nichts gesendet.",
        heaviest: "Die größten Ordner darin:",
        heavy: "{{name}}, {{size}}",
        after: "Verschieb einen davon aus {{folder}} heraus oder mach den Ordner zu einem Git-Repository mit https-Remote. Prüf dann erneut."
      },
      branchNew: {
        head: "Branch {{branch}} ist noch nicht auf dem Remote",
        line: "Dein {{office}} klont {{remoteBranch}} und legt dort {{branch}} darauf an. {{branch}} hat keine eigenen Commits, also bleibt kein Commit zurück."
      },
      copyThere: {
        head: "{{name}} hat schon eine Kopie in deinem {{office}}.",
        line: "Dieser Umzug nutzt diese Kopie. Ihr Gedächtnis wird aktualisiert. Es wird nichts erneut geklont: Der Projektordner dort bleibt, wie er ist, und {{name}} macht dort einen Pull, um neuere Arbeit zu holen.",
        lineFolder: "Dieser Umzug nutzt diese Kopie. Ihr Gedächtnis wird aktualisiert. Es wird nichts erneut hochgeladen: Der Projektordner dort bleibt so, wie er hochgeladen wurde. Was {{name}} dort ändert, kommt nicht in diesen Ordner zurück, und neuere Arbeit von hier kommt nicht dorthin."
      },
      "setting-up": {
        head: "{{name}} wird noch eingerichtet",
        line: "Eine Installation oder Anmeldung für {{name}} wartet auf diesem Rechner. Schließ sie hier ab und prüf dann erneut."
      },
      "no-copy-there": {
        head: "Dein {{office}} hat keine Kopie von {{name}} zum Zurückholen",
        line: "Die Kopie wurde dort entfernt oder ist nie angekommen. Hier wurde nichts geändert."
      }
    },
    checking: {
      head: "Vor dem Umzug wird geprüft",
      out: "{{folder}} auf diesem Rechner wird gelesen, und dein {{office}} wird gefragt, was es schon enthält und ob {{engine}} dort angemeldet ist. Das kann bis zu einer Minute dauern.",
      back: "Dein {{office}} wird nach der Kopie von {{name}} dort gefragt, und {{folder}} auf diesem Rechner wird gelesen. Das kann bis zu einer Minute dauern."
    },
    upload: {
      what: {
        head: "{{folder}} ist kein Git-Repository",
        line: "Der Ordner wird stattdessen in dein {{office}} hochgeladen. Was {{name}} dort ändert, kommt nicht in diesen Ordner zurück. Arbeit kommt nur über Git zurück."
      },
      noRemote: {
        head: "{{folder}} hat kein Git-Remote",
        line: "Der Ordner wird stattdessen mit seiner Git-Historie in dein {{office}} hochgeladen. Was {{name}} dort ändert, kommt nicht in diesen Ordner zurück. Damit Arbeit zurückkommt, füge ein Remote mit einer https-Adresse hinzu und pushe, bevor du den Umzug startest."
      },
      label: "Hochzuladender Ordner",
      hiveCopy: "Die Cloud bekommt eine Kopie der Büronotizen und des Gedächtnisses dieses Ordners. Nach dem Umzug wird sie nicht mehr aktualisiert.",
      size: "{{size}} in {{count}} Dateien.",
      down: "{{name}} ist während des gesamten Uploads gestoppt und arbeitet in dieser Zeit nicht. Ein großer Ordner dauert Minuten. Du kannst während des Uploads abbrechen: {{name}} wird dann hier wieder gestartet.",
      warn: {
        title: "Alles im Ordner wird gesendet, auch versteckte Dateien wie .env.",
        body: "Schlüssel in diesen Dateien landen in deinem {{office}}."
      },
      leftOut: {
        head1: "1 Datei wird ausgelassen",
        headN: "{{n}} Dateien werden ausgelassen",
        overCap: "über 50 MB",
        closedName: "eine Datei mit diesem Namen wird nie gesendet",
        after: "Leere Ordner und Links werden nicht gesendet. Eine Datei, die als Programm ausgeführt werden kann, kommt ohne diese Berechtigung an.",
        link: "ein Link",
        notAFile: "keine normale Datei",
        badName: "ein Name, der nicht gesendet werden kann",
        tooLong: "Name oder Pfad ist zu lang",
        badCharacter: "ein Zeichen im Namen kann nicht gesendet werden",
        linkedWorktree: "ein Git-Worktree eines anderen Projekts, nicht die eigene Arbeit dieses Ordners",
        palaceCopy: "eine alte Kopie oder die Sperre des Gedächtnisspeichers dieses Rechners",
        icloudOnly: "nur in iCloud, nicht auf diesem Mac"
      }
    },
    limits: {
      lfs: {
        head: "Große Dateien in Git LFS",
        line: "Sie kommen als kleine Pointer-Dateien an, nicht als die Dateien selbst."
      },
      gitSettings: {
        head: "Git-Einstellungen auf diesem Rechner",
        line: "Ein Proxy oder Zertifikat, das nur hier in deinen Git-Einstellungen festgelegt ist, wird in deinem {{office}} nicht verwendet."
      }
    },
    cancelled: {
      line: "Der Umzug wurde abgebrochen. {{name}} wurde nie gestoppt und arbeitet weiter in deinem {{mainOffice}}.",
      head: "Der Umzug wurde abgebrochen.",
      startedAgain: "{{name}} wurde in deinem {{mainOffice}} wieder gestartet, mit der bisherigen Unterhaltung.",
      startedAgainNew: "{{name}} wurde in deinem {{mainOffice}} wieder gestartet. Hier beginnt eine neue Unterhaltung, mit dem bisherigen Gedächtnis.",
      notStarted: "{{name}} wurde gestoppt und konnte in deinem {{mainOffice}} nicht wieder gestartet werden. Drück dort in der zugehörigen Zeile auf „Starten“.",
      office: {
        cleared: "Von diesem Umzug ist nichts in deinem {{office}} geblieben.",
        owed: "Dein {{office}} war nicht erreichbar, daher ist das Gesendete vorerst noch dort. Es kann nicht gestartet werden und wird entfernt, sobald dein {{office}} das nächste Mal erreichbar ist.",
        copyStays: "Die Kopie von {{name}}, die schon in deinem {{office}} war, bleibt dort unverändert, mit aktualisiertem Gedächtnis."
      }
    },
    menu: {
      runIn: "Ausführen in",
      setUp: "Einrichten",
      head: "{{name}} ausführen in",
      bringBack: "Zurückholen"
    },
    cancelling: "Wird abgebrochen. Warten auf das Ende des Klons in deinem {{office}}.",
    cutOff: {
      head: "Ein Umzug von {{name}} wurde unterbrochen, als Munder Difflin geschlossen wurde.",
      nothing: "Davon ist nichts in deinem {{office}} geblieben.",
      copy: "Eine Kopie von {{name}} ist in deinem {{office}} geblieben.",
      notReached: "Dein {{office}} war noch nicht erreichbar, daher ist nicht bekannt, was vom Umzug dort übrig ist.",
      ok: "OK"
    },
    back: {
      here: {
        runs: "{{name}} läuft in deinem {{mainOffice}}. Der Agent wird hier gestoppt, während das Gedächtnis kopiert wird, und danach mit der bisherigen Unterhaltung wieder gestartet.",
        runsCustom: "{{name}} läuft in deinem {{mainOffice}}. Der Agent wird hier gestoppt, während das Gedächtnis kopiert wird, und danach mit einer neuen Unterhaltung wieder gestartet.",
        stopped: "{{name}} wird in deinem {{mainOffice}} gestartet, sobald das Gedächtnis kopiert ist, mit einer neuen Unterhaltung."
      },
      there: {
        ticked: "Die Kopie bleibt gestoppt in deinem {{office}}. Ein Zeitplan dieses Büros startet sie nicht.",
        notTicked: "Die Kopie läuft in deinem {{office}} weiter, sobald ihr Gedächtnis kopiert ist. Dann gibt es {{name}} zweimal, einmal hier und einmal dort, ohne gemeinsame Unterhaltung.",
        notTickedStopped: "Die Kopie in deinem {{office}} ist gestoppt, und dieser Umzug startet sie nicht. Ein Zeitplan dieses Büros kann sie später trotzdem starten."
      },
      project: {
        folderHead: "Der Projektordner bleibt in deinem {{office}}.",
        folderLine: "Er wurde hochgeladen, daher kommt das, was {{name}} dort geändert hat, nicht nach {{folder}} zurück."
      }
    },
    skills: {
      head1: "1 Skill ist zurückgekommen",
      headN: "{{n}} Skills sind zurückgekommen",
      line: "{{name}} nutzt sie hier erst, wenn du sie anhakst. Ein geänderter Skill, den du nicht anhakst, bleibt so, wie {{name}} ihn hier hatte.",
      rowNew: "{{skill}} · Neu",
      rowChanged: "{{skill}} · Geändert",
      take: "Angehakte Skills nutzen",
      taken: "{{name}} nutzt diese jetzt hier:",
      left1: "1 Skill wartet noch. {{name}} nutzt ihn hier nicht.",
      leftN: "{{n}} Skills warten noch. {{name}} nutzt sie hier nicht.",
      refused: {
        head1: "1 Skill wurde nicht übernommen und wartet noch",
        headN: "{{n}} Skills wurden nicht übernommen und warten noch",
        line: "Die eigenen Skills von {{name}} sind hier unverändert.",
        "changed-here": "{{skill}}: seit der Rückkehr auf diesem Rechner geändert, daher nicht überschrieben",
        link: "{{skill}}: der Speicherort hier liegt hinter einem Link, und die App schreibt nicht über Links",
        "too-large": "{{skill}}: größer als das, was die App für eine Datei schreibt",
        "write-failed": "{{skill}}: konnte nicht geschrieben werden. Versuch es noch einmal."
      },
      noneTaken: "Kein Skill wurde übernommen, alle warten noch. Versuch es noch einmal.",
      lineNew1: "{{name}} nutzt ihn hier erst, wenn du ihn anhakst.",
      lineChanged1: "{{name}} nutzt ihn hier erst, wenn du ihn anhakst. Bis dahin bleibt er so, wie {{name}} ihn hier hatte.",
      title: "Skills, die auf {{name}} warten",
      waits1: "1 Skill wartet noch",
      waitsN: "{{n}} Skills warten noch"
    },
    remove: {
      menu: "Diese Kopie entfernen",
      title: "Diese Kopie von {{name}} entfernen?",
      button: "Kopie entfernen",
      buttonAgain: "Erneut entfernen",
      what: {
        both: "Das Gedächtnis der Kopie und ihr Projektordner in deinem {{office}} werden gelöscht.",
        memoryOnly: "Das Gedächtnis der Kopie in deinem {{office}} wird gelöscht. Kein Projektordner wird gelöscht.",
        elsewhere: "Der Ordner, in dem diese Kopie arbeitet, bleibt, wie er ist, und wurde nicht angesehen.",
        neverArrived: "Diese Kopie ist nie angekommen. Nur was ihr Umzug in dein {{office}} gebracht hat, wird gelöscht.",
        halfRemoved: "Ein Entfernen dieser Kopie wurde begonnen und nicht beendet. Was davon in deinem {{office}} übrig ist, wird gelöscht.",
        notTouched: "{{name}} in deinem {{mainOffice}} bleibt unberührt."
      },
      lost: {
        head: "Nicht gepushte Arbeit wird gelöscht.",
        headNoCheck: "Ob es nicht gepushte Arbeit gibt, konnte nicht geprüft werden.",
        headAlso: "Wird mit dieser Kopie gelöscht",
        onlyHere: "Sie existiert nur in dieser Kopie.",
        notRepo: "Der Projektordner der Kopie ist kein Git-Repository mit Remote, daher kann nicht aufgelistet werden, was dort geändert wurde. Alles davon wird gelöscht.",
        notChecked: "Der Projektordner der Kopie konnte nicht geprüft werden. Arbeit darin, die nie gepusht wurde, wird mit ihm gelöscht.",
        memory: "Was diese Kopie gelernt hat, seit sie zuletzt zurückgeholt wurde, wird mit ihr gelöscht.",
        mail1: "1 ungelesene Nachricht im Posteingang der Kopie.",
        mailN: "{{n}} ungelesene Nachrichten im Posteingang der Kopie.",
        mailUnknown: "Ungelesene Nachrichten im Posteingang der Kopie, falls es welche gibt. Sie konnten nicht gezählt werden.",
        files1: "1 Datei im Ordner der Kopie, die kein Umzug mitnimmt, etwa eine Notiz oder ein Plan.",
        filesN: "{{n}} Dateien im Ordner der Kopie, die kein Umzug mitnimmt, etwa Notizen und Pläne.",
        filesUnknown: "Dateien im Ordner der Kopie, die kein Umzug mitnimmt, etwa Notizen und Pläne, falls es welche gibt. Sie konnten nicht gezählt werden."
      },
      skills1: "1 Skill, der aus deinem {{office}} zurückgekommen ist, wartet noch auf dein Häkchen. Er wird verworfen.",
      skillsN: "{{n}} Skills, die aus deinem {{office}} zurückgekommen sind, warten noch auf dein Häkchen. Sie werden verworfen.",
      changed: "Das wurde erneut geprüft und hat sich geändert. Nichts wurde gelöscht. Lies es, dann entferne die Kopie.",
      wait: {
        asking: "Wird geprüft, was gelöscht würde",
        removing: "Kopie wird entfernt"
      },
      running: {
        head: "Diese Kopie läuft",
        line: "Stoppe sie, dann entferne sie."
      },
      moving: {
        head: "Diese Kopie wird gerade umgezogen",
        line: "Entferne sie, wenn der Umzug beendet ist."
      },
      notReached: {
        head: "Dein {{office}} war nicht erreichbar",
        line: "Diese Kopie kann erst entfernt werden, wenn es erreichbar ist. Nichts wurde gelöscht."
      },
      gone: {
        head: "Diese Kopie ist schon weg",
        line: "Dein {{office}} hat keine Kopie von {{name}} mehr. Es gibt nichts zu entfernen."
      },
      faultAsk: {
        head: "Das konnte nicht geprüft werden"
      },
      faultPress: {
        head: "Die Kopie konnte nicht entfernt werden"
      },
      fault: {
        line: "Der Fehler liegt nicht an etwas, das du getan hast. Nichts wurde gelöscht.",
        lineNotKnown: "Der Fehler liegt nicht an etwas, das du getan hast. Es ist nicht bekannt, ob etwas davon gelöscht wurde."
      },
      busy: "Diese Kopie ist gerade beschäftigt und wurde daher nicht entfernt. Nichts wurde gelöscht. Versuch es gleich noch einmal.",
      agentMoving: "{{name}} wird gerade umgezogen, daher wurde die Kopie nicht entfernt. Der Umzug läuft weiter. Versuch es noch einmal, wenn er beendet ist.",
      notRemoved: {
        head: "Die Kopie wurde nicht vollständig entfernt",
        list: "Nicht gelöscht:",
        after: "Sie kann nicht gestartet werden. Entferne sie erneut, um das abzuschließen."
      },
      left: {
        project: "ihr Projektordner",
        memory: "ihr Gedächtnis",
        row: "ihre Zeile in deinem {{office}}",
        base: "ein Eintrag, den dein {{office}} über ihr Gedächtnis geführt hat"
      },
      projectLeft: "Die Kopie wurde entfernt. Ein Projektordner ist noch in deinem {{office}}; er wurde nicht gelöscht.",
      noAnswer: {
        head: "Dein {{office}} hat nicht geantwortet",
        line: "Es ist nicht bekannt, ob die Kopie entfernt wurde."
      }
    }
  },
  office: {
    main: "Hauptbüro",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "Dieser Editor zeigt Dateien aus deinem {{office}}.",
        body: "Das Fenster, aus dem er geöffnet wurde, zeigt jetzt ein anderes Büro."
      },
      closeUnsaved: {
        head: "Nicht geschlossen.",
        body: "Dateien in diesem Fenster haben ungespeicherte Änderungen. Speichere sie, dann schließe es.",
        button: "Ohne Speichern schließen"
      }
    },
    screen: {
      mainOnly: {
        head: "Diese Ansicht gehört zu deinem {{mainOffice}}.",
        body: "Sie wird in keinem Fenster für dein {{office}} angezeigt. Die Agenten in deinem {{office}}, darunter der Orchestrator, findest du in der Agentenliste dieses Fensters."
      }
    },
    classic: {
      greyed: "Classic funktioniert nur in deinem {{mainOffice}}. Wechsle zuerst zu deinem {{mainOffice}}."
    },
    notYet: {
      hint: "Noch nicht in einem Büro",
      sentence: "In einem Büro noch nicht verfügbar.",
      add: {
        head: "In einem Büro können noch keine Agenten hinzugefügt werden.",
        body: "Um einen hierher zu holen, wechsle zu deinem {{mainOffice}} und nutze dort bei einem Agenten „Ausführen in“.",
        button: "Zum {{mainOffice}} wechseln"
      }
    },
    agentMenu: {
      tools: "Werkzeuge (MCP)",
      role: "Rolle ändern",
      engine: "Engine oder Modell ändern",
      connections: "Verbindungen",
      remove: "Entfernen"
    },
    action: {
      notRunning: {
        head: "Dein {{office}} läuft nicht.",
        body: "Nichts wurde geändert. Starte das Büro, dann versuch es noch einmal."
      },
      asleep: {
        head: "Dein {{office}} schläft.",
        body: "Nichts wurde geändert. Weck das Büro auf, dann versuch es noch einmal."
      },
      notReached: {
        head: "Dein {{office}} war nicht erreichbar.",
        body: "Nichts wurde geändert. Versuch es gleich noch einmal.",
        ended: "Nichts wurde geändert."
      },
      refused: {
        head: "Nicht ausgeführt.",
        body: "Dein {{office}} hat das nicht ausgeführt, und nichts wurde geändert. Versuch es noch einmal."
      },
      failed: {
        head: "Dein {{office}} konnte das nicht abschließen."
      },
      noAnswer: {
        head: "Dein {{office}} hat nicht geantwortet.",
        body: "Es ist nicht bekannt, ob das ausgeführt wurde. Öffne das Menü von {{name}} erneut, um nachzusehen.",
        rename: "Es ist nicht bekannt, ob der Name geändert wurde. Die Zeile des Agenten zeigt den aktuellen Namen."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "Eine Zahlung für deine Pro-Lizenz ist nicht durchgegangen."
    },
    awaitingCard: {
      title: "Deine Pro-Lizenz wartet auf eine Zahlungskarte."
    },
    unchecked: {
      title: "Munder Difflin konnte deine Pro-Lizenz 14 Tage lang nicht prüfen.",
      note: "Solange dieser Rechner online ist, wird alle 15 Minuten erneut nachgefragt.",
      checkAgain: "Erneut prüfen"
    },
    confirmed: {
      title: "Deine Pro-Lizenz ist bestätigt.",
      body: "Du kannst wieder zu PRO wechseln."
    },
    gone: {
      title: "Dieser Rechner hat deinen Pro-Lizenzschlüssel nicht mehr.",
      note: "Der Schlüssel wurde ersetzt, auf einen anderen Rechner übertragen oder von diesem freigegeben."
    },
    ended: {
      title: "Deine Pro-Lizenz ist abgelaufen.",
      body: "Munder Difflin läuft jetzt im Classic-Modus.",
      cloudExport: "Bis dahin kannst du seinen letzten Export in den Einstellungen herunterladen.",
      openSettings: "Einstellungen öffnen",
      cloudStopped: "Dein Cloud Office wurde am {{stopped}} gestoppt. Alles darin bleibt bis zum {{deleted}} erhalten und wird dann gelöscht, außer Pro wird vorher verlängert.",
      cloudOfficeStopped: "Am {{stopped}} gestoppt. Wird am {{deleted}} gelöscht, wenn du Cloud Office nicht erneut hinzufügst.",
      cloudDeleted: "Dein Cloud Office und alles darin wurden am {{deleted}} gelöscht."
    }
  },
  cloud: {
    held: {
      chip: "{{count}} wartend",
      text: "Wartet: Im Eingabefeld von {{name}} steht Text. Diese Nachricht wird eingetippt, sobald das Feld leer ist.",
      textHead: "Wartet: Im Eingabefeld von {{name}} steht „{{head}}“. Diese Nachricht wird eingetippt, sobald das Feld leer ist.",
      unread: "Wartet: Das Büro kann nicht sehen, ob das Eingabefeld von {{name}} leer ist. Diese Nachricht wird nach der nächsten dorthin gesendeten Nachricht eingetippt.",
      unknown: "Wartet: Das Büro weiß noch nicht, was {{name}} gerade tut. Diese Nachricht wird nach dem nächsten Schritt eingetippt.",
      paused: "Wartet: Zustellungen an {{name}} sind ausgeschaltet.",
      question: "Wartet: Auf dem Bildschirm von {{name}} ist eine Frage offen. Diese Nachricht wird eingetippt, sobald sie beantwortet ist.",
      menu: "Wartet: Auf dem Bildschirm von {{name}} ist ein Menü offen. Diese Nachricht wird eingetippt, sobald es geschlossen ist.",
      codexScreen: "Wartet: Der Bildschirm von {{name}} zeigt ein Codex-Panel statt der Eingabezeile. Diese Nachricht wird eingetippt, sobald die Eingabezeile wieder da ist.",
      moment: "Wartet kurz: Diese Nachricht wird gleich bei {{name}} eingetippt.",
      working: "Wartet: {{name}} arbeitet gerade. Diese Nachricht wird eingetippt, sobald der Durchgang endet.",
      unconfirmed: "Noch nicht bestätigt: Das Büro hat nicht gemeldet, dass es diese Nachricht für {{name}} bereithält. Sie bleibt hier, bis sie eingetippt ist.",
      notTaken: "Nicht bestätigt: Diese Nachricht wurde {{name}} eingetippt, ohne Zeichen, dass sie angenommen wurde. Sie wird nicht von selbst erneut getippt; Trotzdem senden tippt sie noch einmal.",
      now: {
        title: "Diese Nachricht {{name}} jetzt eintippen, egal worauf sie wartet. Worte, die jemand im Eingabefeld gelassen hat, kommen zuerst in dein Nachrichtenfeld.",
        done: "Diese Nachricht wird {{name}} jetzt eingetippt.",
        doneKept: "Eingabefeld von {{name}} geleert, der Text daraus steht in deinem Nachrichtenfeld. Diese Nachricht wird {{name}} jetzt eingetippt.",
        waitsKept: "Eingabefeld von {{name}} geleert, der Text daraus steht in deinem Nachrichtenfeld, aber diese Nachricht wartet noch. Die Zeile darunter sagt, warum.",
        typed: "Diese Nachricht wurde {{name}} schon eingetippt.",
        gone: "{{name}} läuft nicht, daher wartet diese Nachricht auf den nächsten Start.",
        busy: "Das Office tippt gerade etwas für {{name}} ein. Versuche es gleich noch einmal.",
        unread: "Das Office kann das Eingabefeld von {{name}} nicht sehen, daher wurde nichts eingetippt. Diese Nachricht wartet noch.",
        not: "Diese Nachricht wurde nicht eingetippt und wartet noch auf {{name}}.",
        old: "Dein Cloud Office läuft mit einer älteren Version und kann eine einzelne Nachricht noch nicht sofort senden. Diese Nachricht wartet noch auf {{name}}.",
        oldTitle: "Dein Cloud Office läuft mit einer älteren Version und kann das noch nicht."
      },
      edit: {
        title: "Diese Nachricht zurück in dein Nachrichtenfeld holen, um sie zu ändern, und dann neu senden. {{name}} bekommt sie erst danach.",
        done: "Zurückgeholt. Der Text steht in deinem Nachrichtenfeld. Ändere ihn und sende ihn neu. {{name}} bekommt ihn erst danach.",
        old: "Dein Cloud Office läuft mit einer älteren Version und kann Nachrichten noch nicht zurückholen. Diese Nachricht wartet noch auf {{name}}.",
        oldTitle: "Dein Cloud Office läuft mit einer älteren Version und kann Nachrichten noch nicht zurückholen."
      },
      cancel: {
        title: "Diese Nachricht abbrechen. {{name}} bekommt sie nicht.",
        done: "Abgebrochen. {{name}} bekommt diese Nachricht nicht.",
        gone: "Diese Nachricht wartet nicht mehr auf {{name}}.",
        typed: "Diese Nachricht wurde {{name}} schon eingetippt und kann nicht mehr abgebrochen werden.",
        busy: "Diese Nachricht wird {{name}} gerade eingetippt, daher wurde sie nicht abgebrochen.",
        not: "Dein Cloud Office hat diese Nachricht nicht abgebrochen, sie wartet also noch auf {{name}}.",
        old: "Dein Cloud Office läuft mit einer älteren Version und kann Nachrichten noch nicht abbrechen. Diese Nachricht wartet noch auf {{name}}.",
        oldTitle: "Dein Cloud Office läuft mit einer älteren Version und kann Nachrichten noch nicht abbrechen.",
        local: "Aus dieser Liste entfernt. Sie wurde gesendet, bevor dein Cloud Office geantwortet hat, und kann {{name}} noch erreichen."
      },
      anyway: {
        button: "Trotzdem senden",
        workingTitle: "Diese Nachricht jetzt eintippen, während {{name}} arbeitet",
        againTitle: "Diese Nachricht {{name}} noch einmal eintippen. Prüfe zuerst das Terminal: Sie ist eventuell schon angekommen.",
        againDone: "Diese Nachricht wird {{name}} jetzt noch einmal eingetippt.",
        workingDone: "Diese Nachricht wird jetzt eingetippt, während {{name}} arbeitet.",
        workingWaits: "Diese Nachricht wartet noch auf {{name}}. Die Zeile darunter sagt, warum.",
        busy: "Feld wird geleert…",
        title: "Eingabefeld von {{name}} leeren, den Text daraus in dein Nachrichtenfeld übernehmen und dann diese Nachricht senden",
        done: "Eingabefeld von {{name}} geleert. Der Text daraus steht in deinem Nachrichtenfeld, und diese Nachricht wird als Nächstes eingetippt.",
        doneWaits: "Eingabefeld von {{name}} geleert, aber seitdem wurde dort eine Taste gedrückt, daher wartet diese Nachricht. Der Text daraus steht in deinem Nachrichtenfeld.",
        doneEmpty: "Das Eingabefeld von {{name}} ist jetzt leer, und diese Nachricht wird als Nächstes eingetippt.",
        still: "Im Eingabefeld von {{name}} steht noch Text, daher wartet diese Nachricht.",
        stillKept: "Im Eingabefeld von {{name}} steht noch Text, daher wartet diese Nachricht. Der Text daraus steht in deinem Nachrichtenfeld.",
        gone: "Das Terminal von {{name}} läuft nicht, daher wurde nichts geleert.",
        goneKept: "Das Terminal von {{name}} wurde beendet, während das Eingabefeld geleert wurde. Der Text daraus steht in deinem Nachrichtenfeld.",
        not: "Das Eingabefeld von {{name}} wurde nicht geleert, daher wartet diese Nachricht.",
        notKept: "Das Eingabefeld von {{name}} wurde nicht geleert, daher wartet diese Nachricht. Der Text daraus steht in deinem Nachrichtenfeld."
      }
    },
    agent: {
      read: {
        inbox: "Posteingang von {{name}} wird aus deinem {{office}} gelesen",
        tasks: "Aufgaben von {{name}} werden aus deinem {{office}} gelesen",
        temps: "Aushilfen werden aus deinem {{office}} gelesen",
        history: "Verlauf von {{name}} wird aus deinem {{office}} gelesen",
        details: "Details zu {{name}} werden aus deinem {{office}} gelesen"
      },
      stale: {
        word: "Älterer Stand.",
        inbox: "Der Posteingang von {{name}} konnte gerade nicht gelesen werden. Diese Liste stammt von {{time}}.",
        tasks: "Die Aufgaben von {{name}} konnten gerade nicht gelesen werden. Diese Liste stammt von {{time}}.",
        temps: "Die Aushilfen konnten gerade nicht gelesen werden. Diese Liste stammt von {{time}}.",
        history: "Der Verlauf von {{name}} konnte gerade nicht gelesen werden. Dieser Stand ist von {{time}}.",
        details: "Die Details zu {{name}} konnten gerade nicht gelesen werden. Sie stammen von {{time}}. Hier kann nichts geändert werden, bis dein {{office}} antwortet."
      },
      none: {
        inbox: "Der Posteingang von {{name}} konnte nicht aus deinem {{office}} gelesen werden.",
        tasks: "Die Aufgaben von {{name}} konnten nicht aus deinem {{office}} gelesen werden.",
        temps: "Die Aushilfen konnten nicht aus deinem {{office}} gelesen werden.",
        history: "Der Verlauf von {{name}} konnte nicht aus deinem {{office}} gelesen werden.",
        details: "Die Details zu {{name}} konnten nicht aus deinem {{office}} gelesen werden."
      },
      readAgain: "Erneut lesen",
      readOnly: "Nur lesbar, bis dein {{office}} antwortet.",
      ideOff: "Dateien in deinem {{office}} lassen sich nicht in der IDE öffnen.",
      box: {
        paused: "das Tippen ist pausiert, bis die Verbindung wieder steht",
        offline: "dieser Rechner ist offline",
        hint: "geht an den Posteingang in deinem {{office}}",
        delivering: "Wird zugestellt",
        delivered: "An den Posteingang von {{name}} in deinem {{office}} zugestellt.",
        notDelivered: {
          word: "Nicht zugestellt.",
          unreachable: "Dein {{office}} war nicht erreichbar. Deine Nachricht steht noch im Feld.",
          refused: "Dein {{office}} hat die Nachricht nicht angenommen. Deine Nachricht steht noch im Feld."
        },
        unconfirmed: {
          word: "Nicht bestätigt.",
          text: "Dein {{office}} hat nicht rechtzeitig geantwortet. Die Nachricht ist vielleicht angekommen, also sende sie nicht erneut: Sie steht oben in der Liste, bis sie eingetippt ist."
        },
        notSteered: {
          word: "Nicht gesteuert.",
          text: "Dein {{office}} hat sie nicht angenommen. Deine Nachricht steht noch im Feld."
        },
        why: {
          starting: "Dein {{office}} startet. Sende, sobald es läuft.",
          link: "Nicht mit deinem {{office}} verbunden. Die zugehörige Überschrift in der Agentenliste nennt den Grund.",
          signIn: "Melde dich zuerst in deinem {{office}} bei {{engine}} an.",
          agentStopped: "{{name}} ist gestoppt. Starte den Agenten über die Agentenliste.",
          agentStarting: "{{name}} startet. Sende, sobald der Agent läuft."
        }
      },
      tooOld: "Ihr {{office}} braucht dafür ein Update.",
      notRunning: "{{name}} läuft nicht.",
      compactHeld: "{{name}} ist beschäftigt, daher wurde nichts komprimiert. Versuchen Sie es erneut, wenn es frei ist.",
      compactFailed: "{{name}} konnte nicht komprimiert werden. Versuchen Sie es erneut."
    },
    teamInactive: "Dein Team ist gerade nicht aktiv, daher kann sein Cloud Office nicht genutzt werden. Frag den Admin deines Teams.",
    none: {
      line: "Du hast noch kein Cloud Office."
    },
    open: {
      button: "Cloud Office öffnen",
      short: "Öffnen",
      line: "Dein Cloud Office läuft. Öffne es, um deine Agenten zu sehen.",
      failed: {
        noDevice: "Dein Konto nimmt gerade keine Anfragen von diesem Rechner an. Bestätige diesen Rechner, dann versuch es noch einmal.",
        noAccess: "Dieses Konto hat gerade kein Cloud Office.",
        other: "Dein Cloud Office konnte nicht geöffnet werden. Versuch es gleich noch einmal."
      }
    },
    "export": {
      head: "Export vom {{day}}",
      what: "Etwa {{size}}. Die Agenten deines Büros, ihr Gedächtnis und die Projekte des Büros, in einer .tar-Datei.",
      left: "Anmeldungen und gespeicherte Schlüssel sind nicht enthalten. Das Büro und dieser Export werden am {{deleted}} gelöscht.",
      download: "Herunterladen",
      fileName: "Cloud Office {{day}}.tar",
      progress: "{{done}} von etwa {{size}}",
      saved: "Als {{file}} in {{folder}} gespeichert.",
      savedChip: "Gespeichert",
      failed: {
        word: "Der Export konnte nicht heruntergeladen werden.",
        noAnswer: "Unser Server hat nicht geantwortet. Es wurde nichts gespeichert.",
        stopped: "Der Download wurde vor dem Ende abgebrochen. Der bisher gespeicherte Teil wurde entfernt."
      },
      altered: {
        word: "Dieser Export hat die Prüfung nicht bestanden.",
        text: "Was angekommen ist, entspricht nicht dem, was am {{day}} gespeichert wurde, daher wurde die Datei nicht behalten.",
        ifSame: "Wenn das wieder passiert, schreib uns an support@harnessmd.com."
      },
      space: {
        word: "Nicht genug Speicherplatz.",
        darwin: "Auf diesem Mac müssen etwa {{size}} frei sein, um ihn zu speichern.",
        other: "Auf diesem Rechner müssen etwa {{size}} frei sein, um ihn zu speichern."
      },
      none: {
        head: "Es gibt keinen Export zum Herunterladen.",
        text: "Kein Export deines Cloud Office wurde fertig, bevor es gestoppt wurde."
      },
      writeToUs: "Schreib uns an support@harnessmd.com."
    },
    settings: {
      licenceStopped: "Am {{stopped}} gestoppt. Wird am {{deleted}} gelöscht, außer Pro wird verlängert.",
      officeStopped: "Am {{stopped}} gestoppt. Wird am {{deleted}} gelöscht, wenn du Cloud Office nicht erneut hinzufügst.",
      licenceDeleted: "Am {{deleted}} gelöscht.",
      chip: {
        stopped: "Gestoppt",
        deleted: "Gelöscht"
      }
    },
    size: {
      title: "Größe",
      intro: "Wie groß der Rechner deines Cloud Office ist. Er läuft für immer.",
      cpu: "CPU",
      memory: "Arbeitsspeicher",
      disk: "Festplatte",
      cpuValue_one: "1 vCPU",
      cpuValue_other: "{{count}} vCPU",
      gb: "{{count}} GB",
      diskNote: "Die Festplatte kann nur wachsen. Sie lässt sich nicht verkleinern.",
      smaller: "Kleiner als jetzt",
      cost: "Etwa {{cost}} pro Monat zu den Preisen von Fly",
      costWhy: "Eine Schätzung anhand der veröffentlichten Preise von Fly, Stand {{date}}.",
      fits: "Keine feste Zahl an Agenten: Je größer, desto mehr passen hinein.",
      now: "Jetzt: {{cpu}}, {{memory}} Arbeitsspeicher, {{disk}} Festplatte.",
      button: "Größe ändern",
      confirm: {
        title: "Größe deines Cloud Office ändern?",
        fromTo: "Von {{from}} auf {{to}}.",
        restartTitle: "Es startet neu.",
        restart: "Dein Cloud Office startet neu, um CPU oder Arbeitsspeicher zu ändern. Das dauert ein paar Sekunden; die Agenten sind wieder da, sobald es läuft.",
        growRestartTitle: "Es startet eventuell neu.",
        growRestart: "Fly startet dein Cloud Office manchmal neu, um die Festplatte zu vergrößern. Das dauert ein paar Sekunden; die Agenten sind wieder da, sobald es läuft.",
        growTitle: "Die Festplatte kann nur wachsen.",
        grow: "Danach lässt sich die Festplatte nicht mehr unter {{disk}} verkleinern."
      },
      busy: "Dein Cloud Office startet neu. Es ist in ein paar Sekunden wieder da.",
      busyDisk: "Die Festplatte deines Cloud Office wird vergrößert. Es startet eventuell für ein paar Sekunden neu.",
      chip: "Größe wird geändert",
      doneTitle: "Größe geändert.",
      done: "Dein Cloud Office hat jetzt {{cpu}}, {{memory}} Arbeitsspeicher und eine Festplatte mit {{disk}}.",
      refused: {
        title: "Größe nicht geändert.",
        busy: "Dein Cloud Office ist mit einer anderen Änderung beschäftigt. Es ist unverändert. Versuch es in einer Minute noch einmal.",
        tooSmall: "Die Festplatte lässt sich nicht unter ihre aktuelle Größe von {{disk}} verkleinern. Alles ist unverändert.",
        off: "Die Größenänderung ist ausgeschaltet. Dein Cloud Office ist unverändert.",
        fly: "Fly hat die Änderung abgelehnt. Dein Cloud Office ist unverändert. Versuch es noch einmal.",
        failedTitle: "Größenänderung nicht abgeschlossen.",
        failed: "Die Größenänderung wurde nicht abgeschlossen, oder die App konnte nicht erfahren, wie sie ausging. Dein Cloud Office ist vielleicht unverändert oder hat nur die neue Festplatte. Prüf die Größen neben „Jetzt“, dann versuch es noch einmal."
      },
      costList: "{{cost}} pro Monat",
      nowUnread: "Die Größe konnte gerade nicht gelesen werden.",
      notOffered: "Die Größe deines Cloud Office lässt sich hier nicht ändern.",
      notRead: "Die Größen konnten gerade nicht gelesen werden. Dein Cloud Office ist unverändert."
    },
    enable: {
      title: "Cloud Office",
      menu: "Cloud Office ansehen",
      fact: {
        what: "Dein eigener Rechner in der Cloud, mit eigenem Orchestrator. Agenten dort arbeiten weiter, wenn dieser Laptop zugeklappt ist.",
        limit: "So viele Agenten, wie deine Maschine schafft, den Orchestrator mitgezählt. Sind CPU, Arbeitsspeicher oder Festplatte fast voll, kann ein neuer Agent erst starten, wenn wieder Platz ist: Stoppe oder entferne einen Agenten oder lösche dort Dateien.",
        sleep: "Es ist immer an, Tag und Nacht.",
        samePrice: "Der Preis bleibt gleich, egal wie viel es arbeitet.",
        plan: "Agenten nutzen deinen eigenen Claude- oder ChatGPT-Tarif. Du meldest dich einmal im Cloud Office an.",
        data: "Dein Code und deine Notizen dort gehören dir.",
        dataCopy: "Jeden Tag wird eine Kopie gespeichert, die du jederzeit herunterladen kannst."
      },
      price: "für {{days}} Tage, zusätzlich zu Pro",
      once: "Eine einmalige Zahlung. Sie verlängert sich nicht automatisch.",
      free: "Ein Cloud Office gibt es mit Max, Pro inklusive.",
      notOpen: "Cloud Office ist noch nicht für jedes Pro-Konto freigeschaltet. Wir schalten es Konto für Konto frei.",
      addOnNeeded: "Ein Cloud Office gibt es mit Max, Pro inklusive. Hol dir Max auf unserer Website und richte es dann hier ein.",
      button: {
        addOn: "Max holen",
        notNow: "Nicht jetzt",
        seePro: "Pro ansehen",
        tryAgain: "Erneut versuchen",
        close: "Schließen",
        create: "Mein Cloud Office erstellen",
        hide: "Ausblenden",
        later: "Später",
        signIn: "Weiter: anmelden",
        tryNow: "Jetzt versuchen",
        settingUp: "Wird eingerichtet",
        connect: "Diesen Rechner verbinden"
      },
      paid: {
        word: "Danke.",
        text: "Dein Cloud Office wird eingerichtet. Vorher musst du noch eine Sache wählen."
      },
      starting: {
        word: "Wird eingerichtet.",
        text: "Dein Cloud Office wird jetzt eingerichtet. Das dauert etwa eine Minute. Du kannst das hier schließen."
      },
      slow: {
        word: "Dauert länger als üblich.",
        text: "Normalerweise dauert es etwa eine Minute. Wir versuchen es weiter. Du kannst warten, das hier schließen oder es noch einmal versuchen."
      },
      retrying: {
        word: "Das hat nicht geklappt.",
        text: "Der Einrichtungsaufruf ist fehlgeschlagen. Wir fragen alle 30 Sekunden erneut an. Du kannst warten, das hier schließen oder es jetzt noch einmal versuchen."
      },
      stillStarting: {
        word: "Startet noch.",
        reserve: "Das Reservieren deines Rechners dauert länger als üblich. Wir versuchen es alle 30 Sekunden von selbst erneut und sagen dir hier Bescheid, wenn er bereit ist.",
        start: "Dein Rechner ist reserviert und braucht länger als üblich zum Starten. Wir versuchen es alle 30 Sekunden von selbst erneut und sagen dir hier Bescheid, wenn er bereit ist."
      },
      engine: {
        label: "Wähle, worauf sein Orchestrator läuft",
        hint: "Der Orchestrator leitet das Cloud Office. Er nutzt den Tarif, mit dem du dich dort anmeldest.",
        once: "Das wird einmal festgelegt. Du kannst es ändern, bis du dein Cloud Office erstellst.",
        choose: "Wählen",
        chosen: "Gewählt",
        footNone: "Wähle zuerst eine Engine."
      },
      step: {
        reserve: "Dein Rechner wird reserviert",
        start: "Rechner wird gestartet",
        michael: "Orchestrator wird gestartet"
      },
      create: {
        foot: "Etwa eine Minute. Du kannst das hier schließen."
      },
      ready: {
        word: "Dein Cloud Office ist bereit.",
        text: "Sein Orchestrator ist da. Melde dich dort als Nächstes bei {{engine}} an, damit deine Agenten starten können."
      },
      notCreated: {
        word: "Noch nicht erstellt.",
        text: "Wir konnten gerade keinen Rechner für dich reservieren. Wir versuchen es weiter und sagen dir hier Bescheid, wenn er bereit ist.",
        textTerm: "Wir konnten gerade keinen Rechner für dich reservieren. Wir versuchen es weiter und sagen dir hier Bescheid, wenn er bereit ist. Deine {{days}} Tage beginnen, wenn er bereit ist.",
        textStart: "Dein Rechner ist reserviert, ist aber nicht rechtzeitig gestartet. Drücke Jetzt versuchen, dann sagen wir dir hier Bescheid, wenn er bereit ist.",
        textStartTerm: "Dein Rechner ist reserviert, ist aber nicht rechtzeitig gestartet. Drücke Jetzt versuchen, dann sagen wir dir hier Bescheid, wenn er bereit ist. Deine {{days}} Tage beginnen, wenn er bereit ist."
      },
      offline: {
        word: "Offline.",
        text: "Dieser Rechner ist offline. Füge Cloud Office hinzu, wenn du wieder online bist."
      },
      chip: {
        settingUp: "Wird eingerichtet"
      },
      settingUpLine: "Dein Cloud Office wird zum ersten Mal gestartet. Etwa eine Minute.",
      problem: {
        failed: {
          word: "Noch nicht erstellt.",
          text: "Etwas auf unserer Seite hat das verhindert, und jemand von uns muss es beheben. Schau später hier wieder vorbei."
        },
        noDevice: {
          word: "Verbinde zuerst diesen Rechner.",
          text: "Dein Konto nimmt gerade keine Anfragen von diesem Rechner an, daher kann von hier aus kein Cloud Office eingerichtet werden. Verbinde ihn unter Einstellungen, Verbindungen."
        },
        removed: {
          word: "Entfernt.",
          text: "Dieses Cloud Office wurde entfernt und läuft nicht mehr."
        },
        stopped: {
          word: "Gestoppt."
        },
        rate_limited: {
          word: "Zu viele Versuche.",
          text: "Warte kurz, dann versuch es noch einmal."
        },
        server_error: {
          word: "Noch nicht erstellt.",
          text: "Unser Server hatte ein Problem. Versuch es gleich noch einmal."
        },
        invalid_body: {
          word: "Nicht erstellt.",
          text: "Unser Server hat diese Einrichtung nicht angenommen, ein neuer Versuch bekommt dieselbe Antwort. Wahrscheinlich läuft die gewählte Engine dort noch nicht. Wähle eine andere Engine oder warte auf ein Update."
        },
        upstream_unavailable: {
          word: "Nicht eingeschaltet.",
          text: "Cloud Offices sind im Moment nicht eingeschaltet. Versuch es später noch einmal."
        },
        not_available: {
          word: "Nicht in dieser Version.",
          text: "Diese Version von Munder Difflin kann Cloud Office nicht erreichen."
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Sandbox Office einklappen",
      show: "Sandbox Office anzeigen",
      elsewhere: "Dein Sandbox Office ist in einer anderen Instanz von Munder Difflin auf diesem Mac geöffnet. Es kann immer nur an einem Ort geöffnet sein.",
      down: {
        tooOld: "Dein Sandbox Office wurde mit einer anderen Version von Munder Difflin eingerichtet, und diese Version kann sich nicht damit verbinden. Deine Arbeit dort bleibt erhalten.",
        signedOut: "Dein Sandbox Office hat den Schlüssel dieser App nicht akzeptiert, daher kann sich die App nicht damit verbinden. Deine Arbeit dort bleibt erhalten."
      },
      line: {
        connecting: "Verbindung zu deinem Sandbox Office wird hergestellt.",
        down: "Dein Sandbox Office war nicht erreichbar."
      },
      signin: {
        where: "In deinem Sandbox Office",
        claude: {
          footer: "Der Code geht direkt an Claude Code in deinem Sandbox Office. Wir speichern ihn nicht.",
          done: "Claude Code ist in deinem Sandbox Office angemeldet. Agenten können hier jetzt starten.",
          notSent: "Der Code hat dein Sandbox Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden."
        },
        codex: {
          done: "Codex ist in deinem Sandbox Office angemeldet. Agenten können hier jetzt starten.",
          footer: "Der Code geht direkt an Codex in deinem Sandbox Office. Wir speichern ihn nicht.",
          notSent: "Der Code hat dein Sandbox Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden."
        },
        antigravity: {
          footer: "Der Code geht direkt an Antigravity in deinem Sandbox Office. Wir speichern ihn nicht.",
          done: "Antigravity ist in deinem Sandbox Office angemeldet. Agenten können hier jetzt starten.",
          notSent: "Der Code hat dein Sandbox Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden."
        },
        grok: {
          footer: "Der Code geht direkt an Grok in deinem Sandbox Office. Wir speichern ihn nicht.",
          done: "Grok ist in deinem Sandbox Office angemeldet. Agenten können hier jetzt starten.",
          notSent: "Der Code hat dein Sandbox Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden."
        },
        opencode: {
          footer: "Der Code geht direkt an OpenCode in deinem Sandbox Office. Wir speichern ihn nicht.",
          done: "OpenCode ist in deinem Sandbox Office angemeldet. Agenten können hier jetzt starten.",
          notSent: "Der Code hat dein Sandbox Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden."
        },
        dropped: {
          text: "Die Verbindung zu deinem Sandbox Office ist abgebrochen. Fang neu an."
        }
      }
    },
    fold: "Cloud Office einklappen",
    show: "Cloud Office anzeigen",
    state: {
      awake: "Verbunden",
      asleep: "Schläft",
      waking: "Wird geweckt",
      connecting: "Verbindet",
      reconnecting: "Verbindet erneut",
      offline: "Offline",
      down: "Nicht verbunden",
      recovering: "Wird wiederhergestellt",
      elsewhere: "Anderswo geöffnet",
      off: "Ausgeschaltet"
    },
    usageNoLimit: "{{running}} aktiv",
    elsewhere: "Dein Cloud Office ist in Munder Difflin auf einem anderen Rechner geöffnet. Es kann immer nur an einem Ort geöffnet sein.",
    useHere: "Hier verwenden",
    down: {
      tooOld: "Diese App ist zu alt für dein Cloud Office. Aktualisiere Munder Difflin.",
      signedOut: "Dein Cloud Office hat den Schlüssel dieses Rechners nicht akzeptiert."
    },
    line: {
      behind: "Ältere Version: Manches funktioniert noch nicht.",
      behindTitle: "Dein Cloud Office läuft mit einer älteren Version als diese App, daher funktioniert dort manches, was diese App bietet, erst nach unserem Update. Du musst nichts tun.",
      connecting: "Verbindung zu deinem Cloud Office wird hergestellt.",
      asleep: "Schläft seit {{time}}. Es wacht auf, wenn du hier einen Agenten öffnest.",
      asleepNoTime: "Schläft. Es wacht auf, wenn du hier einen Agenten öffnest.",
      waking: "Wird geweckt. Das dauert ein paar Sekunden. Deine Agenten machen dort weiter, wo sie aufgehört haben.",
      reconnecting: "Die Verbindung ist abgebrochen. Neuer Versuch in {{n}} s. Das Tippen ist pausiert, bis sie wieder steht.",
      reconnectingNoTime: "Die Verbindung ist abgebrochen. Neuer Versuch läuft. Das Tippen ist pausiert, bis sie wieder steht.",
      offline: "Dieser Rechner ist offline. Dein {{office}} läuft auf einem eigenen Rechner und braucht diese App nicht, um weiterzuarbeiten. Stand: {{time}}.",
      offlineNoTime: "Dieser Rechner ist offline. Dein {{office}} läuft auf einem eigenen Rechner und braucht diese App nicht, um weiterzuarbeiten.",
      down: "Dein Cloud Office war nicht erreichbar. Es läuft auf einem eigenen Rechner und braucht diese App nicht, um weiterzuarbeiten.",
      recovering: "Dein Cloud Office wird auf einen neuen Rechner umgezogen. Etwa {{n}} Minuten.",
      recoveringNoTime: "Dein Cloud Office wird auf einen neuen Rechner umgezogen.",
      off: "Dein Cloud Office ist für dieses Konto ausgeschaltet.",
      stopped: "Wir haben dein Cloud Office gestoppt. Es bleibt gestoppt, bis wir es wieder starten."
    },
    empty: {
      title: "Noch keine Agenten hier.",
      body: "Füge einen hinzu, um in diesem Büro mit der Arbeit zu beginnen."
    },
    strip: {
      lead: "Melde dich bei einer dieser Engines an: {{engines}}. Eine reicht, um loszulegen.",
      signInWord: "Anmelden",
      optional: "Optional",
      signin: "Anmeldung nötig"
    },
    cap: {
      title: "Token-Limit für {{name}}",
      where: "In deinem {{office}}",
      lead: "Wenn {{name}} so viele Tokens verbraucht hat, wird der Agent gestoppt, und seine Zeile zeigt das an. Du kannst das Limit erhöhen und ihn wieder starten.",
      field: "Token-Limit",
      unit: "Tokens",
      placeholder: "Kein Limit",
      none: "Kein Limit. {{name}} wird nicht wegen Tokens gestoppt.",
      set: "{{name}} wird gestoppt, wenn {{cap}} Tokens verbraucht sind.",
      used: "Bisher verbraucht: {{used}} Tokens.",
      clear: "Leere das Feld, um das Limit zu entfernen.",
      save: "Speichern",
      invalid: "Gib eine ganze Zahl an Tokens ein, von 1 bis 10 Milliarden, oder leere das Feld für kein Limit.",
      notSaved: "Das Limit wurde nicht gespeichert: Dein {{office}} ist nicht verbunden. Nichts wurde geändert.",
      under: {
        word: "{{name}} hat schon mehr als das verbraucht.",
        body: "Beim Speichern wird {{name}} gestoppt. Damit der Agent weiterarbeitet, setz ein Limit über {{used}}.",
        save: "Speichern und {{name}} stoppen"
      }
    },
    row: {
      neverStarted: "Hier noch nie gestartet",
      modelRefused: {
        line: "{{model}} ist im Tarif, mit dem das Cloud Office angemeldet ist, nicht enthalten. Den Standard {{default}} verwenden?",
        use: "Verwenden"
      },
      retired: "Auf dem Laptop im Ruhestand",
      retiredCloud: "Im Cloud Office im Ruhestand",
      remove: "Entfernen",
      stopped: "Gestoppt",
      starting: "Startet",
      asleep: "Schläft",
      failed: "Start fehlgeschlagen",
      memoryTip: "Deinem {{office}} fehlt Arbeitsspeicher, daher kann {{name}} jetzt nicht starten. Stoppe oder entferne dort einen Agenten und versuche es dann erneut, oder versuche es später noch einmal.",
      memoryWait: "Deinem {{office}} fehlt Arbeitsspeicher, daher ist {{name}} noch nicht gestartet. Es startet von selbst, sobald Platz ist. Um jetzt Platz zu schaffen, stoppe oder entferne dort einen Agenten.",
      cpuTip: "Die CPU deines {{office}} ist fast voll ausgelastet, daher kann {{name}} jetzt nicht starten. Stoppe oder entferne dort einen Agenten und versuche es dann erneut, oder versuche es später noch einmal.",
      cpuWait: "Die CPU deines {{office}} ist fast voll ausgelastet, daher ist {{name}} noch nicht gestartet. Es startet von selbst, sobald Platz ist. Um jetzt Platz zu schaffen, stoppe oder entferne dort einen Agenten.",
      diskTip: "Die Festplatte deines {{office}} ist fast voll, daher kann {{name}} jetzt nicht starten. Lösche dort Dateien und versuche es dann erneut.",
      diskWait: "Die Festplatte deines {{office}} ist fast voll, daher ist {{name}} noch nicht gestartet. Es startet von selbst, sobald Platz ist. Um jetzt Platz zu schaffen, lösche dort Dateien.",
      fullTip: "Dein {{office}} hat gerade keinen Platz für einen weiteren Agenten, daher kann {{name}} nicht starten. Stoppe oder entferne dort einen Agenten und versuche es dann erneut, oder versuche es später noch einmal.",
      signInFirst: "Melde dich zuerst bei {{engine}} an",
      needsYou: "{{name}} wartet auf deine Antwort. Öffne den Agenten, um im Terminal zu antworten.",
      needsYouOpen: "{{name}} wartet im Terminal auf deine Antwort.",
      heldBySchedule: "Du hast {{name}} gestoppt, daher starten Zeitpläne den Agenten nicht. Deren Nachrichten bleiben in seinem Posteingang, bis du ihn startest.",
      menu: {
        more: "Mehr für {{name}}",
        open: "Öffnen",
        stop: "Stoppen",
        cap: "Token-Limit",
        noCap: "Kein Limit"
      },
      cap: {
        agent: "{{name}} hat {{used}} von maximal {{cap}} Tokens verbraucht und wurde gestoppt. Erhöhe das Limit über diesen Wert, dann starte den Agenten.",
        agentRefused: "Nicht gestartet. {{name}} liegt noch über dem Token-Limit: {{used}} verbraucht, Limit {{cap}}. Erhöhe zuerst das Limit über diesen Wert.",
        strip: "Token-Limit erreicht",
        button: "Limit ändern",
        line: "{{used}} von {{cap}} Tokens verbraucht"
      },
      stop: {
        title: "{{name}} im {{office}} stoppen?",
        body: "Nur {{name}} im {{office}} wird gestoppt. Ein laufender Schritt wird abgebrochen. Gedächtnis, Dateien und Unterhaltung bleiben erhalten, bis du den Agenten wieder startest.",
        confirm: "{{name}} stoppen",
        failed: "{{name}} konnte nicht gestoppt werden. Versuch es erneut über das Menü des Agenten."
      }
    },
    button: {
      start: "Starten",
      wake: "Aufwecken",
      tryAgain: "Erneut versuchen",
      writeToUs: "E-Mail-Adresse kopieren"
    },
    signin: {
      title: {
        antigravity: "Anmeldung bei Antigravity",
        grok: "Anmeldung bei Grok",
        opencode: "Anmeldung bei OpenCode",
        claude: "Anmeldung bei Claude Code",
        codex: "Anmeldung bei Codex"
      },
      where: {
        cloud: "In deinem Cloud Office"
      },
      starting: "Anmeldung wird gestartet.",
      looking: "Prüfe, ob {{engine}} schon angemeldet ist.",
      claude: {
        introShort: "Melde dich mit deinem eigenen Claude-Tarif an.",
        intro: "Melde dich mit deinem eigenen Claude-Tarif an. Dadurch öffnet sich die Anmeldeseite von Claude in deinem Browser.",
        step1: "Öffne die Anmeldeseite und bestätige.",
        step2: "Kopiere den angezeigten Code und füge ihn hier ein.",
        step1Address: "Öffne diese Adresse in deinem Browser und bestätige.",
        step2Paste: "Kopiere den Code, den die Seite anzeigt, und füge ihn hier ein.",
        step2Device: "Gib diesen Code auf der Seite ein.",
        waitingPage: "Wartet, bis du auf der Seite fertig bist.",
        codeLabel: "Code",
        footer: "Der Code geht direkt an Claude Code in deinem Cloud Office. Wir speichern ihn nicht.",
        notSent: "Der Code hat dein Cloud Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden.",
        done: "Claude Code ist in deinem Cloud Office angemeldet. Agenten können hier jetzt starten.",
        failed: "Dieser Code hat nicht funktioniert oder ist abgelaufen. Fang neu an, um einen neuen zu bekommen.",
        expired: "Der Code ist abgelaufen. Fang neu an, um einen neuen zu bekommen."
      },
      codex: {
        introShort: "Melde dich mit deinem eigenen ChatGPT-Tarif an.",
        intro: "Melde dich mit deinem eigenen ChatGPT-Tarif an.",
        step1: "Öffne die Anmeldeseite.",
        step2: "Gib dort diesen Code ein:",
        waiting: "Wartet, bis du auf der Anmeldeseite fertig bist.",
        step1Address: "Öffne diese Adresse in deinem Browser und melde dich an.",
        step2Paste: "Kopiere den Code, den die Seite anzeigt, und füge ihn hier ein.",
        step2Device: "Gib diesen Code auf der Seite ein.",
        waitingPage: "Wartet, bis du auf der Seite fertig bist.",
        codeLabel: "Code",
        footer: "Der Code geht direkt an Codex in deinem Cloud Office. Wir speichern ihn nicht.",
        notSent: "Der Code hat dein Cloud Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden.",
        done: "Codex ist in deinem Cloud Office angemeldet. Agenten können hier jetzt starten.",
        failed: "Dieser Code hat nicht funktioniert oder ist abgelaufen. Fang neu an, um einen neuen zu bekommen.",
        expired: "Der Code ist abgelaufen. Fang neu an, um einen neuen zu bekommen."
      },
      antigravity: {
        introShort: "Melde dich mit deinem eigenen Google-Konto an.",
        intro: "Melde dich mit deinem eigenen Google-Konto an.",
        step1Address: "Öffne diese Adresse in deinem Browser und bestätige.",
        step2Paste: "Kopiere den Code, den die Seite anzeigt, und füge ihn hier ein.",
        step2Device: "Gib diesen Code auf der Seite ein.",
        waitingPage: "Wartet, bis du auf der Seite fertig bist.",
        codeLabel: "Code",
        footer: "Der Code geht direkt an Antigravity in deinem Cloud Office. Wir speichern ihn nicht.",
        notSent: "Der Code hat dein Cloud Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden.",
        done: "Antigravity ist in deinem Cloud Office angemeldet. Agenten können hier jetzt starten.",
        failed: "Dieser Code hat nicht funktioniert oder ist abgelaufen. Fang neu an, um einen neuen zu bekommen.",
        expired: "Der Code ist abgelaufen. Fang neu an, um einen neuen zu bekommen.",
        method: {
          google: "Google-Konto",
          cloud: "Google Cloud-Projekt",
          text: "Antigravity fragt, wie du dich anmeldest. Wähle dein Google-Konto oder ein Google Cloud-Projekt, das deine Arbeit nutzt. Das Terminal zeigt das eigene Menü von Antigravity."
        },
        terms: {
          intro: "Antigravity bittet dich, vor dem Start seine Bedingungen zu lesen. Der Text unten stammt von Antigravity selbst.",
          textLabel: "Bedingungen von Antigravity",
          link: {
            terms: "Nutzungsbedingungen",
            privacy: "Datenschutzerklärung",
            cloudTerms: "Google Cloud Bedingungen"
          },
          boxNote: "Optional. Lass das Feld leer, um Nein zu sagen.",
          footer: "Deine Wahl geht direkt an Antigravity. Wir setzen das Häkchen nie für dich.",
          notSent: "Deine Wahl hat Antigravity nicht erreicht. Drücke auf Weiter, um sie erneut zu senden.",
          finishing: "Antigravity schließt die Einrichtung ab"
        }
      },
      grok: {
        introShort: "Melde dich mit deinem eigenen Grok-Tarif an.",
        intro: "Melde dich mit deinem eigenen Grok-Tarif an.",
        step1Address: "Öffne diese Adresse in deinem Browser und melde dich an.",
        step2Paste: "Kopiere den Code, den die Seite anzeigt, und füge ihn hier ein.",
        step2Device: "Gib diesen Code auf der Seite ein.",
        waitingPage: "Wartet, bis du auf der Seite fertig bist.",
        codeLabel: "Code",
        footer: "Der Code geht direkt an Grok in deinem Cloud Office. Wir speichern ihn nicht.",
        notSent: "Der Code hat dein Cloud Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden.",
        done: "Grok ist in deinem Cloud Office angemeldet. Agenten können hier jetzt starten.",
        failed: "Dieser Code hat nicht funktioniert oder ist abgelaufen. Fang neu an, um einen neuen zu bekommen.",
        expired: "Der Code ist abgelaufen. Fang neu an, um einen neuen zu bekommen."
      },
      opencode: {
        introShort: "Melde dich bei dem Anbieter an, den du mit OpenCode nutzt.",
        intro: "Melde dich bei dem Anbieter an, den du mit OpenCode nutzt.",
        step1Address: "Öffne diese Adresse in deinem Browser und melde dich an.",
        step2Paste: "Kopiere den Code, den die Seite anzeigt, und füge ihn hier ein.",
        step2Device: "Gib diesen Code auf der Seite ein.",
        waitingPage: "Wartet, bis du auf der Seite fertig bist.",
        codeLabel: "Code",
        footer: "Der Code geht direkt an OpenCode in deinem Cloud Office. Wir speichern ihn nicht.",
        notSent: "Der Code hat dein Cloud Office nicht erreicht. Drück auf „Weiter“, um ihn erneut zu senden.",
        done: "OpenCode ist in deinem Cloud Office angemeldet. Agenten können hier jetzt starten.",
        failed: "Dieser Code hat nicht funktioniert oder ist abgelaufen. Fang neu an, um einen neuen zu bekommen.",
        expired: "Der Code ist abgelaufen. Fang neu an, um einen neuen zu bekommen."
      },
      code: {
        placeholder: "Code einfügen",
        waiting: "Wartet auf den Code.",
        noHash: "Kopiere den ganzen Code. Er hat ein # in der Mitte.",
        checking: "Code wird geprüft."
      },
      done: {
        word: "Angemeldet"
      },
      failed: {
        word: "Nicht angemeldet"
      },
      fallback: {
        textAddress: "Munder Difflin konnte keine Anmeldeadresse lesen. Wenn das Terminal unten eine anzeigt (sie beginnt mit https), kopiere sie vollständig und öffne sie in deinem Browser. Wenn es keine anzeigt, drück auf „Neu beginnen“.",
        textSetup: "Antigravity fragt bei der Einrichtung noch etwas. Beantworte es unten im Terminal.",
        textSetAside: "Munder Difflin zeigt die Adresse dieser Anmeldung nicht an, weil es sie nicht prüfen kann. Schließ die Anmeldung im Terminal unten nur ab, wenn du weißt, wohin diese Adresse führt.",
        word: "Im Terminal abschließen",
        text: "Wir konnten die Adresse der Anmeldeseite nicht lesen. Schließ die Anmeldung im Terminal unten ab.",
        notOpened: "Munder Difflin hat diese Anmeldeseite nicht für dich geöffnet. Schließ die Anmeldung im Terminal unten ab."
      },
      terminal: {
        footer: "Das ist die eigene Anmeldung von {{engine}}. Was du eingibst, geht direkt dorthin.",
        label: "Terminal"
      },
      dropped: {
        word: "Verbindung abgebrochen",
        text: "Die Verbindung zu deinem Cloud Office ist abgebrochen. Fang neu an."
      },
      offline: {
        word: "Offline",
        text: "Dieser Rechner ist offline. Melde dich an, wenn du wieder online bist."
      },
      asleep: {
        word: "Schläft",
        text: "Dein Cloud Office schläft. Die Anmeldung weckt es auf."
      },
      secret: {
        show: "Anzeigen",
        hide: "Ausblenden"
      },
      again: {
        signOut: "Zum Abmelden gehe zu Einstellungen, Cloud Office.",
        button: "Erneut anmelden"
      },
      engines: {
        forNowList: "Dein {{office}} funktioniert vorerst mit {{engines}}, weitere folgen.",
        forNow: "Dein {{office}} funktioniert vorerst mit Claude Code und Codex, weitere folgen."
      },
      address: {
        label: "Anmeldeadresse",
        open: "Im Browser öffnen"
      },
      open: {
        refused: {
          word: "Nicht geöffnet",
          text: "Munder Difflin hat diese Seite nicht geöffnet. Kopiere die Adresse und öffne sie in deinem Browser."
        }
      },
      unknownSite: {
        word: "Prüf diese Adresse",
        text: "Munder Difflin kennt die Website, zu der diese Adresse führt ({{host}}), nicht und öffnet sie daher nicht für dich. Wenn du die Website kennst, kopiere die Adresse und öffne sie in deinem Browser.",
        step1: "Kopiere diese Adresse und öffne sie in deinem Browser."
      },
      button: {
        signIn: "Anmelden",
        open: "Anmeldeseite öffnen",
        openAgain: "Erneut öffnen",
        "continue": "Weiter",
        checking: "Wird geprüft",
        done: "Fertig",
        startAgain: "Neu beginnen",
        terminal: "Terminal öffnen",
        back: "Zurück zum Panel",
        wake: "Aufwecken und anmelden",
        notNow: "Nicht jetzt",
        close: "Schließen",
        copy: "Kopieren",
        copied: "Kopiert"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Dein Sandbox Office ist eingerichtet",
      sub: {
        one: "Eine Sache ist noch zu erledigen",
        none: "Es ist nichts mehr zu erledigen",
        noCount: "Was noch zu erledigen ist"
      },
      engines: {
        notKnown: "Dein {{office}} hat noch nicht gemeldet, ob diese angemeldet sind. Das wird automatisch ergänzt.",
        notKnownOne: "Dein {{office}} hat noch nicht gemeldet, ob {{engine}} angemeldet ist. Das wird automatisch ergänzt."
      },
      step: {
        signIn: "Bei Claude Code oder Codex anmelden"
      },
      oneIsEnough: "Eine Anmeldung reicht, um weiterzumachen. Melde dich beim anderen an, wenn du Agenten möchtest, die es nutzen.",
      first: {
        title: "{{name}} startet von selbst",
        waits: "{{name}}, der erste Agent dieses Büros, läuft mit {{engine}}. Er startet von selbst, sobald {{engine}} angemeldet ist.",
        starting: "{{engine}} ist angemeldet. {{name}} startet gerade.",
        signedIn: "{{engine}} ist angemeldet. Falls {{name}} nicht von selbst startet, starte den Agenten über die Agentenliste.",
        running: "{{name}} läuft. Öffne den Agenten in der Agentenliste.",
        notRunning: {
          title: "{{name}} läuft nicht",
          text: "Die Zeile des Agenten in der Agentenliste nennt den Grund."
        },
        autoAnyEngine: "{{name}}, der erste Agent dieses Büros, startet von selbst, sobald seine Engine angemeldet ist.",
        otherEngine: "{{name}} läuft mit {{engine}}, das hier nicht angemeldet ist. Melde dich bei {{engine}} an, dann startet {{name}}. Agenten, die mit {{other}} laufen, können jetzt starten."
      },
      chip: {
        done: "Erledigt",
        needsYou: "Braucht dich",
        optional: "Optional",
        signedIn: "Angemeldet",
        notSignedIn: "Nicht angemeldet",
        waitsFor: "Wartet auf {{engine}}",
        starting: "Startet",
        running: "Läuft"
      },
      close: "Schließen"
    },
    menu: {
      setup: "Sandbox Office einrichten"
    },
    rail: {
      chip: {
        awake: "Läuft",
        stopped: "Gestoppt",
        starting: "Startet",
        notStarted: "Nicht gestartet",
        setup: "Einrichtung unvollständig",
        notConnected: "Nicht verbunden"
      },
      stopped: "Läuft nicht. Dateien, Gedächtnis und Schlüssel bleiben erhalten. Agenten, die gerade arbeiteten, wurden gestoppt.",
      ended: "Das Sandbox Office hat sich von selbst beendet. Seine Agenten sind gestoppt. Dateien, Gedächtnis und Schlüssel bleiben erhalten.",
      start: "Starten",
      stop: "Büro stoppen",
      starting: "Dein Sandbox Office wird gestartet.",
      failed: {
        word: "Start fehlgeschlagen.",
        button: "Erneut versuchen",
        line: "An deinem Sandbox Office wurde nichts geändert."
      },
      setup: {
        word: "Nicht abgeschlossen.",
        button: "Einrichtung abschließen",
        line: "Die Einrichtung wurde vor dem Ende angehalten."
      }
    },
    stop: {
      ask: {
        title: "Büro stoppen?",
        one: "1 Agent arbeitet gerade und wird gestoppt.",
        many: "{{n}} Agenten arbeiten gerade und werden gestoppt.",
        more: "Die Agenten starten nicht von selbst wieder. Dateien, Gedächtnis und Schlüssel bleiben erhalten.",
        cancel: "Abbrechen",
        confirm: "Büro stoppen",
        notConnected: "Wenn du es stoppst, endet, was seine Agenten gerade tun. Diese Version von Munder Difflin startet es nicht wieder."
      }
    },
    setup: {
      title: "Dein Sandbox Office einrichten",
      steps: {
        setup: "Einrichten",
        signin: "Anmelden",
        move: "{{name}} verschieben"
      },
      what: "Ein Sandbox Office ist ein zweites Büro auf diesem Rechner, in einem eigenen kleinen Linux-Rechner. Es hat einen eigenen Orchestrator, eigene Agenten, Aufgaben und Schlüssel. Deine Dateien kann es nicht sehen.",
      fact: {
        mac: {
          password: "Fragt einmal nach deinem Mac-Passwort, um das Container-Tool von Apple zu installieren.",
          memory: "Belegt bis zu {{memory}} GB Arbeitsspeicher, solange ein Agent in der Sandbox läuft. Du kannst das in den Einstellungen ändern."
        },
        win: {
          wsl: "Aktiviert das Windows Subsystem for Linux. Dafür braucht es einen Administrator und einen Neustart.",
          memory: "Belegt etwa {{memory}} GB Arbeitsspeicher, solange ein Agent in der Sandbox läuft. Die Einrichtung fragt, bevor sie ein Limit setzt."
        },
        download: "Lädt etwa {{download}} MB herunter. Belegt etwa {{disk}} GB auf der Festplatte. Du brauchst {{free}} GB freien Speicher.",
        downloadPlain: "Lädt die Sandbox herunter. Du brauchst {{free}} GB freien Speicher.",
        time: "Dauert mit einem Internetanschluss zu Hause ein paar Minuten.",
        image: "Nutzt die Datei mit dem Büro-Image, die du bekommen hast. Es wird nichts heruntergeladen.",
        memory: "Belegt bis zu {{n}} GB Arbeitsspeicher, solange es läuft. Du kannst das in den Einstellungen ändern.",
        keys: "Seine Schlüssel werden darin eingegeben. Von diesem Rechner wird nichts kopiert.",
        clone: "Ein Agent dort arbeitet an seiner eigenen Kopie eines Projekts, geklont aus Git. Seine Änderungen landen in deinem Ordner, wenn er pusht und du pullst.",
        disk: "Das ganze Büro liegt auf einer einzigen Festplatte auf diesem Rechner: das Gedächtnis seiner Agenten, seine Aufgaben, seine Schlüssel und seine Kopien deiner Projekte. Wenn du das Sandbox Office entfernst, wird all das gelöscht. Gepushte Arbeit bleibt in deinem Git-Remote.",
        autoMode: "Agenten in diesem Büro handeln, ohne dich vorher zu fragen. Dabei können sie die Schlüssel nutzen, die du dort eingibst, und in dein Git-Remote pushen. Abschalten lässt sich das in der App noch nicht."
      },
      engine: {
        title: "Wähle, womit sein Orchestrator läuft",
        text: "Dein {{mainOffice}} läuft mit {{otherEngine}}. Ein {{office}} funktioniert vorerst mit Claude Code und Codex, weitere folgen. Wähle eines der beiden für seinen Orchestrator, den ersten Agenten dieses Büros.",
        textCustom: "Dein {{mainOffice}} läuft mit einem eigenen Befehl. Ein {{office}} funktioniert vorerst mit Claude Code und Codex, weitere folgen. Wähle eines der beiden für seinen Orchestrator, den ersten Agenten dieses Büros.",
        choose: "Wählen",
        chosen: "Gewählt",
        once: "Das wird einmalig festgelegt. Du kannst deine Wahl ändern, bis du auf Einrichten drückst.",
        onceNoSpace: "Das wird einmalig festgelegt. Du kannst deine Wahl ändern, bis die Einrichtung beginnt.",
        footNone: "Wähle zuerst Claude Code oder Codex."
      },
      foot: {
        intro: "Es wird nichts installiert, bis du auf Einrichten drückst.",
        download: "Du kannst das schließen. Der Download läuft weiter.",
        paused: "Du kannst das schließen. Es geht nichts verloren.",
        finishing: "Fast fertig."
      },
      checkAgainNoAnswer: "Dein {{office}} hat auf die Prüfung nicht geantwortet. Das wird trotzdem automatisch ergänzt.",
      button: {
        setUp: "Einrichten",
        notNow: "Nicht jetzt",
        cancel: "Abbrechen",
        hide: "Ausblenden",
        tryNow: "Jetzt versuchen",
        tryAgain: "Erneut versuchen",
        close: "Schließen",
        details: "Details",
        ok: "OK",
        checkAgain: "Erneut prüfen",
        next: "Weiter: Anmelden",
        restartNow: "Jetzt neu starten",
        later: "Später",
        addLines: "Zeilen hinzufügen",
        leave: "So lassen",
        help: "So aktivierst du es",
        cloud: "Cloud Office ansehen",
        signIn: "Anmelden"
      },
      wait: {
        mac: "Warten auf dein Passwort im macOS-Fenster.",
        win: "Warten auf deine Bestätigung im Windows-Fenster."
      },
      item: {
        mac: {
          tool: "Container-Tool von Apple installieren"
        },
        win: {
          wsl: "Windows Subsystem for Linux aktivieren"
        },
        download: "Sandbox herunterladen",
        check: "Download prüfen",
        disk: "Festplatte des Büros erstellen",
        image: "Büro-Image laden",
        start: "Büro starten"
      },
      chip: {
        failed: "Fehlgeschlagen",
        paused: "Pausiert",
        restart: "Neustart nötig"
      },
      download: {
        progress: "{{done}} von {{total}} MB",
        left: "noch etwa {{n}} Minuten",
        leftOne: "noch etwa 1 Minute"
      },
      hidden: "Sandbox-Einrichtung · {{percent}} %",
      hiddenTip: "Sandbox-Einrichtung anzeigen",
      paused: {
        word: "Pausiert.",
        text: "Es geht weiter, sobald du wieder online bist."
      },
      done: {
        word: "Dein Sandbox Office ist bereit.",
        text: "Es ist in der Seitenleiste. Melde dich als Nächstes darin bei Claude Code oder Codex an, damit seine Agenten arbeiten können."
      },
      error: {
        stays: "{{name}} bleibt auf dem Laptop. Du kannst es hier oder später unter Einstellungen, Sandbox erneut versuchen.",
        cancelled: "Die Installation wurde abgebrochen.",
        disk: {
          title: "Nicht genug freier Speicher.",
          body: "Du brauchst {{free}} GB freien Speicher. Dieser Mac hat {{has}} GB. Schaffe Platz und prüfe dann erneut.",
          bodyWin: "Du brauchst {{free}} GB freien Speicher. Dieser PC hat {{has}} GB. Schaffe Platz und prüfe dann erneut.",
          bodyPlain: "Du brauchst {{free}} GB freien Speicher. Schaffe Platz und prüfe dann erneut.",
          foot: "Es wurde nichts installiert."
        },
        checksum: "Der Download ist beschädigt. Versuche es erneut, um ihn neu herunterzuladen.",
        notStarted: "Das Container-Tool von Apple wurde installiert, ist aber nicht gestartet.",
        virtualization: {
          word: "Virtualisierung ist in der Firmware dieses PCs ausgeschaltet.",
          text: "Schalte sie ein und versuche es dann erneut. {{name}} bleibt auf dem Laptop. Du kannst es hier oder später unter Einstellungen, Sandbox erneut versuchen."
        },
        admin: "Die Einrichtung braucht ein Administratorkonto auf diesem PC.",
        other: "Die Einrichtung wurde nicht abgeschlossen.",
        busy: "Ein anderes Büro richtet das gerade ein. Versuche es gleich noch einmal."
      },
      win: {
        restart: {
          word: "Starte Windows neu, um abzuschließen.",
          text: "Die Einrichtung geht von selbst weiter, wenn du Munder Difflin das nächste Mal öffnest."
        },
        memory: {
          title: "Sandbox auf {{memory}} GB Arbeitsspeicher begrenzen?",
          body: "Windows speichert dieses Limit in einer einzigen Datei, .wslconfig, die sich alle anderen Linux-Systeme teilen, die du ausführst. Dieses Limit gilt auch für sie. Wir würden diese zwei Zeilen hinzufügen:",
          leave: "Wenn du es so lässt, entscheidet Windows, wie viel Arbeitsspeicher die Sandbox nutzen darf."
        }
      },
      unsupported: {
        title: "Auf diesem Mac nicht unterstützt",
        body: "Ein Sandbox Office braucht einen Mac mit Apple Chip und macOS 26 oder neuer. Es wurde nichts geändert.",
        update: "Aktualisiere macOS, um es zu nutzen.",
        cloud: "Du kannst Agenten stattdessen in einem Cloud Office laufen lassen."
      },
      folder: {
        label: "Projektordner",
        change: "Ändern",
        choose: "Wählen",
        none: "Noch kein Ordner gewählt",
        sees: "Die Sandbox sieht diesen Ordner und den eigenen Ordner jedes Agenten in der Sandbox. Sonst nichts auf diesem Rechner.",
        chip: "Nicht erlaubt",
        foot: {
          none: "Wähle einen Projektordner, um fortzufahren.",
          bad: "Wähle einen anderen Ordner, um fortzufahren."
        },
        bad: {
          home: "Dein Benutzerordner enthält alles, was du hast. Wähle einen Ordner darin.",
          outside: "Dieser Ordner liegt außerhalb deines Benutzerordners. Wähle einen Ordner darin.",
          hidden: "Versteckte Ordner und Library können nicht verwendet werden. Wähle einen anderen Ordner.",
          office: "Dieser Ordner enthält die eigenen Dateien deines Büros. Wähle einen Ordner, der nur deine Projekte enthält.",
          other: "Dieser Ordner kann nicht verwendet werden. Wähle einen anderen Ordner."
        }
      },
      image: {
        waiting: {
          word: "Das Büro-Image ist noch nicht auf diesem Rechner.",
          text: "Wähle die Datei, die du bekommen hast."
        },
        choose: "Datei wählen",
        chooseAnother: "Andere Datei wählen",
        loading: "Das Büro-Image wird geladen. Das kann eine Weile dauern.",
        missing: "Diese Datei enthält das Büro-Image nicht.",
        diskFull: "Die Festplatte dieses Macs ist voll, daher konnte das Büro-Image nicht geladen werden.",
        diskFullText: "Schaffe Platz und versuche es dann erneut.",
        refused: "Diese Datei konnte nicht verwendet werden.",
        refusedText: "Es wurde nichts geändert. Wähle die Datei, die du bekommen hast.",
        progress: {
          check: "Datei wird geprüft: {{done}} von {{total}} GB",
          load: "Image wird geladen: {{done}} von {{total}} GB",
          finishing: "Laden wird abgeschlossen",
          left: "Noch etwa {{minutes}} Min.",
          leftUnderMinute: "Noch weniger als eine Minute",
          quiet: "Seit {{minutes}} Min. tut sich nichts. Wenn sich {{limit}} Min. lang nichts tut, wird das Laden abgebrochen."
        },
        stalled: "Das Laden des Büro-Images ist stehen geblieben.",
        stalledText: "Es gab mehrere Minuten lang keinen Fortschritt, daher wurde das Laden beendet. Das heißt nicht, dass die Datei fehlerhaft ist. Versuche es mit derselben Datei erneut und schließe andere Arbeit auf diesem Mac, falls es wieder stehen bleibt."
      },
      failedRest: "Außerhalb des Sandbox Office wurde nichts geändert. Du kannst es hier oder später über die Seitenleiste erneut versuchen.",
      imageRefused: {
        word: {
          notUsed: "Nicht verwendet.",
          notChecked: "Nicht geprüft.",
          notStarted: "Nicht gestartet."
        },
        setup: {
          file: "Diese Datei ist nicht das Büro-Image für diese Version von Munder Difflin, daher wurde sie nicht verwendet. Wähle die Datei, die du für diese Version bekommen hast.",
          loaded: "Das geladene Büro-Image ist nicht das für diese Version von Munder Difflin, daher wurde es nicht verwendet. Wähle die Datei, die du für diese Version bekommen hast.",
          notChecked: "Das Büro-Image konnte nicht geprüft werden, daher wurde die Einrichtung bei diesem Schritt angehalten. Versuche es erneut oder wähle die Datei, die du für diese Version bekommen hast.",
          cannotCheck: "Das Büro-Image konnte nicht geprüft werden, daher wurde die Einrichtung bei diesem Schritt angehalten. Wähle die Datei, die du für diese Version bekommen hast.",
          otherVersion: "Dieses Büro-Image ist für eine andere Version von Munder Difflin, daher wurde es nicht verwendet. Wähle die Datei, die du für diese Version bekommen hast.",
          twoImages: "Das Container-Tool von Apple hat zwei Büro-Images unter einem Namen, und sie sind nicht gleich, daher wurde die Einrichtung bei diesem Schritt angehalten.",
          unknown: "Munder Difflin hat das Büro-Image nicht akzeptiert, daher wurde die Einrichtung bei diesem Schritt angehalten. Wähle die Datei, die du für diese Version bekommen hast.",
          officeNewer: "Eine neuere Version von Munder Difflin hat dein Sandbox Office auf ihr Büro-Image umgestellt, daher wurde diese Datei nicht verwendet. Öffne diese neuere Version, um dein Sandbox Office zu nutzen."
        },
        start: {
          notThisVersion: "Das Büro-Image auf diesem Mac passt nicht zu dem für diese Version von Munder Difflin, daher wurde dein Sandbox Office nicht gestartet. Wähle die Datei, die du für diese Version bekommen hast.",
          tool: "Das Container-Tool von Apple konnte nicht zum Büro-Image befragt werden, daher wurde dein Sandbox Office nicht gestartet.",
          cannotCheck: "Das Büro-Image auf diesem Mac konnte nicht geprüft werden, daher wurde dein Sandbox Office nicht gestartet. Wähle die Datei, die du für diese Version bekommen hast.",
          unknown: "Diese Version von Munder Difflin kennt das Büro-Image auf diesem Mac nicht, daher wurde dein Sandbox Office nicht gestartet. Wähle die Datei, die du für diese Version bekommen hast.",
          otherVersion: "Dein Sandbox Office wurde mit einer anderen Version von Munder Difflin eingerichtet, und diese Version kann sich nicht damit verbinden. Wähle die Datei, die du für diese Version bekommen hast.",
          twoImages: "Das Container-Tool von Apple hat zwei Büro-Images unter einem Namen, und sie sind nicht gleich, daher wurde dein Sandbox Office nicht gestartet.",
          officeNewer: "Eine neuere Version von Munder Difflin hat dein Sandbox Office auf ihr Büro-Image umgestellt, daher hat diese Version es nicht gestartet. Öffne diese neuere Version, um dein Sandbox Office zu starten.",
          moved: "Dein Sandbox Office wurde auf ein anderes Büro-Image umgestellt, während dieser Start wartete, daher wurde es nicht gestartet. Starte es erneut."
        },
        join: {
          running: "Dein Sandbox Office läuft, und Munder Difflin hat sich nicht damit verbunden",
          notAccepted: "{{running}}: Das Büro-Image, auf dem es läuft, wurde für diese Version von Munder Difflin nicht akzeptiert. Wenn du es stoppst, endet, was seine Agenten gerade tun. Stoppe das Büro, um fortzufahren.",
          tool: "{{running}}: Das Container-Tool von Apple konnte nicht zu seinem Büro-Image befragt werden. Wenn du es stoppst, endet, was seine Agenten gerade tun. Versuche es erneut oder stoppe das Büro.",
          gone: "{{running}}: Das Container-Tool von Apple listet sein Büro-Image nicht mehr. Wenn du es stoppst, endet, was seine Agenten gerade tun. Stoppe das Büro und wähle dann die Datei, die du für diese Version bekommen hast.",
          officeNewer: "Dein Sandbox Office läuft, und diese Version von Munder Difflin hat sich nicht damit verbunden: Eine neuere Version hat das Büro auf ihr Büro-Image umgestellt. Öffne diese neuere Version, um dein Sandbox Office zu nutzen."
        }
      },
      startFailed: {
        word: "Dein Sandbox Office ist eingerichtet, konnte aber nicht starten."
      },
      start: {
        reason: {
          lowMemory: "Dieser Mac hat zu wenig freien Arbeitsspeicher, um es zu starten. Schließe einige Apps und versuche es erneut.",
          disk: "Die Festplatte ist voll. Schaffe Platz und versuche es erneut.",
          image: "Das Büro-Image ist nicht auf diesem Rechner. Schließe die Einrichtung ab, um es erneut zu laden.",
          tool: "Das Container-Tool von Apple konnte nicht gestartet werden.",
          port: "Etwas anderes auf diesem Rechner nutzt den Port, den das Büro braucht.",
          busy: "Etwas anderes nutzt das Sandbox Office: eine andere Kopie von Munder Difflin oder ein Schritt, der noch läuft. Wenn das so bleibt, stoppe das Sandbox Office und starte es erneut.",
          connectRefused: "Das Büro ist gestartet, hat die App aber nicht hereingelassen.",
          stopFailed: "Das Büro konnte nicht gestoppt werden. Es läuft noch.",
          unknown: "Dein Sandbox Office ist nicht gestartet."
        },
        keysUnreadable: "Die Schlüssel, die dein Sandbox Office auf diesem Mac speichert, können gerade nicht gelesen werden. Es wurde nichts ersetzt. Versuche es später erneut."
      },
      strip: {
        label: "Dein Sandbox Office wird eingerichtet",
        step: "Schritt {{n}} von 4",
        tip: "Einrichtung anzeigen"
      }
    },
    move: {
      "in": {
        title: "{{name}} in die Laptop-Sandbox verschieben",
        body: "{{name}} startet in der Sandbox neu und behält das Gespräch. Arbeitet {{name}} gerade, beendet der Agent zuerst seine Runde.",
        changes: "{{name}} sieht nur den eigenen Projektordner und den eigenen Agentenordner. Den Rest dieses Rechners sieht der Agent nicht.",
        folder: "Ordner, den {{name}} nutzen kann",
        change: "Ändern",
        skills: {
          title: "{{count}} Skills von {{name}} nutzen Tools auf diesem Rechner.",
          titleOne: "1 Skill von {{name}} nutzt Tools auf diesem Rechner.",
          body: "Die Sandbox kann sie nicht sehen.",
          item: "{{skill}} nutzt {{tool}}",
          end: "Diese Skills schlagen fehl, bis du die Tools in der Sandbox installierst."
        },
        chrome: {
          title: "Kein Claude in Chrome.",
          body: "Agenten in der Sandbox können Claude in Chrome nicht nutzen. Im öffentlichen Web surfen sie mit dem eingebauten Browser.",
          accounts: "Agenten können sich nicht als du bei Websites anmelden. Verbinde stattdessen ein Konto.",
          button: "Verbindungen",
          quiet: "Agenten in der Sandbox können Claude in Chrome nicht nutzen."
        }
      },
      back: {
        title: "{{name}} zurück auf den Laptop verschieben",
        body: "{{name}} startet auf dem Laptop neu und behält das Gespräch. Arbeitet {{name}} gerade, beendet der Agent zuerst seine Runde.",
        changes: "{{name}} kann diesen Rechner wieder sehen, wie zuvor."
      },
      button: {
        move: "Verschieben",
        cancel: "Abbrechen"
      },
      restart: {
        title: "Starte die Sandbox neu, um diesen Ordner hinzuzufügen.",
        body: "Er liegt außerhalb deines Projektordners, {{folder}}.",
        others: "{{names}} sind gerade in der Sandbox. Diese Agenten beenden ihre Runde, starten mit ihr neu und behalten ihre Gespräche.",
        othersOne: "{{name}} ist gerade in der Sandbox. Der Agent beendet seine Runde, startet mit ihr neu und behält sein Gespräch.",
        go: "Neu starten und verschieben"
      }
    },
    folders: {
      section: "Ordner, die die Sandbox sehen kann",
      projects: "Projektordner. Agenten mit einem Projekt darin ziehen ohne Neustart ein.",
      agent: "Eigener Agentenordner von {{name}}. Freigegeben, solange {{name}} in der Sandbox ist.",
      always: "Immer",
      usedBy: "Genutzt von {{names}}",
      unused: "Kein Agent nutzt ihn",
      inUse: "Genutzt von {{names}}. Verschiebe sie zuerst auf den Laptop.",
      outside: "Außerhalb des Projektordners. Genutzt von {{names}}.",
      never: "Dein Benutzerordner wird nie als Ganzes freigegeben.",
      refused: "Nicht freigegeben.",
      missing: "Auf diesem Rechner nicht gefunden. Start in der Sandbox nicht möglich für: {{names}}.",
      missingUnused: "Auf diesem Rechner nicht gefunden.",
      missingChip: "Fehlt",
      change: "Ändern",
      removed: "Die Sandbox kann {{path}} nicht mehr sehen.",
      button: {
        allow: "Ordner freigeben",
        remove: "Zugriff entfernen",
        chooseAgain: "Neu wählen",
        cancel: "Abbrechen"
      },
      remove: {
        title: "Zugriff auf {{path}} entfernen?",
        body: "Die Sandbox sieht diesen Ordner dann nicht mehr. Der Ordner selbst bleibt unberührt."
      },
      restart: {
        title: "Sandbox neu starten, um {{folder}} zu nutzen?",
        body: "{{names}} beenden ihre Runde, starten mit ihr neu und behalten ihre Gespräche.",
        bodyOne: "{{name}} beendet die Runde, startet mit ihr neu und behält das Gespräch.",
        left: "Das Projekt von {{name}} liegt nicht in {{folder}}, daher wird sein Ordner separat aufgeführt.",
        go: "Sandbox neu starten"
      }
    }
  },
  room: {
    tabsLabel: "Agentenansichten",
    tabs: {
      inbox: "Posteingang",
      tasks: "Aufgaben",
      terminal: "Terminal",
      history: "Verlauf"
    },
    stop: "Stoppen",
    stopTitle: "{{name}} stoppen?",
    stopBody: "Die Sitzung endet sofort und der Agent verlässt das Raster. Notizen und Branch bleiben auf der Festplatte. Ein Arbeitsordner mit nicht committeten Änderungen bleibt erhalten.",
    stopped: "{{name}} gestoppt.",
    ide: "IDE",
    noSession: "{{name}} hat keine laufende Sitzung. Starte eine im Engine-Editor.",
    theOrchestrator: "der Orchestrator",
    pauseTools: "Tools pausieren",
    resumeTools: "Tools fortsetzen",
    pauseTitle: "Der Agent beendet den aktuellen Aufruf und wartet dann, bis du fortsetzt.",
    pausedToast: "Tools pausiert. {{name}} beendet den aktuellen Aufruf und wartet dann.",
    resumedToast: "Tools für {{name}} fortgesetzt.",
    stopAfter: "Nach diesem Schritt stoppen",
    stopAfterTitle: "Den aktuellen Schritt beenden, dann stoppen.",
    stopAfterToast: "{{name}} stoppt nach diesem Schritt.",
    oneOnOne: "1:1",
    oneOnOneTitle: "Du hast {{name}} für dich allein. Bis du freigibst, hält {{god}} Zustellungen zurück.",
    heldToast: "1:1 aktiv. Solange du es hältst, stellt {{god}} nichts an {{name}} zu.",
    releasedToast: "1:1 aufgehoben.",
    holdFailed: "Das 1:1 konnte nicht geändert werden.",
    queued: "In der Warteschlange",
    queuedChip: "in der Warteschlange · wird gesendet, wenn inaktiv",
    queueNote: "wird einzeln gesendet, wenn {{name}} inaktiv ist",
    queueNoteQuestion: "wird gesendet, wenn du die Frage von {{name}} beantwortest",
    queueNoteAsleep: "wird gesendet, wenn dein Cloud Office aufwacht",
    sendNow: "Jetzt senden",
    sendNowTitle: "Rückt nach vorn und hebt die Pause auf. Wird eingetippt, sobald {{name}} inaktiv ist. Lenken erreicht eine laufende Runde.",
    sendNowIdle: "Wird jetzt an {{name}} gesendet.",
    sendNowBusy: "{{name}} ist mitten in einer Runde. Das hier geht als Erstes raus, sobald die Runde endet. Lenken erreicht eine laufende Runde.",
    sendNowNext: "als Nächstes, wenn inaktiv",
    sendNowCli: "In das Terminal von {{name}} gesendet. Es läuft, sobald die aktuelle Runde endet.",
    sendNowCliTitle: "Tippt das jetzt in das Terminal von {{name}}, vor dem Rest der Warteschlange. Läuft gerade eine Runde, hält das Terminal es zurück und führt es als Nächstes aus.",
    sendNowSending: "wird jetzt gesendet",
    remove: "Aus der Warteschlange entfernen",
    delivered: "zugestellt",
    placeholder: "Nachricht an {{name}}. Enter sendet, Shift Enter für eine neue Zeile.",
    steerPlaceholder: "{{name}} lenken. Kommt in der nächsten Runde an.",
    modeLabel: "Wie die Nachricht den Agenten erreicht",
    send: "Senden",
    steer: "Lenken",
    steered: "{{name}} gelenkt.",
    steerFailed: "Lenken nicht möglich. Läuft die Sitzung?",
    hintIdle: "wird zugestellt, wenn inaktiv",
    hintQueued: "{{n}} in der Warteschlange",
    hintSteer: "kommt in der nächsten Runde an",
    emptyInbox: "Noch nichts da. Hier landen Nachrichten an und von {{name}} sowie Fragen und Fortschritte des Agenten.",
    noTranscript: "Diese Engine führt kein Transkript, das die App lesen kann, daher erscheinen die schriftlichen Antworten von {{name}} hier nicht. Du findest sie im Tab Terminal.",
    sys: {
      tool: "Tool",
      idle: "Wartet auf Arbeit",
      notice: "Hat nach dir gefragt",
      compactStart: "Kontext wird komprimiert",
      compactDone: "Kontext komprimiert",
      session: "Sitzung gestartet",
      message: "Gesendet: {{subject}}",
      messageNoSubject: "Nachricht gesendet",
      toolOnce: "{{tool}} wurde verwendet",
      toolRun: "{{tool}} {{count}}-mal verwendet"
    },
    act: {
      request: "Anfrage",
      inform: "Info",
      propose: "Vorschlag",
      query: "Frage",
      agree: "zugestimmt",
      refuse: "abgelehnt",
      done: "erledigt",
      note: "Notiz"
    },
    spendOfCap: "{{spend}} von {{cap}} Limit",
    sessionLine: "läuft · {{n}}-mal neu gestartet",
    sessionRunning: "läuft",
    sessionEnded: "beendet",
    sessionLineOnce: "läuft · einmal neu gestartet",
    copySession: "Sitzungs-ID für einen Fehlerbericht kopieren",
    copied: "Kopiert",
    compact: "Kontext komprimieren",
    compactToast: "{{name}} wird komprimiert. Aufgabenliste und letzte Entscheidung bleiben erhalten.",
    autosave: "Wird automatisch gespeichert, wenn du ein Feld verlässt.",
    engineNote: "Gilt ab dem nächsten Start von {{name}}.",
    fullEditor: "Vollständigen Editor öffnen",
    folder: "Ordner",
    branch: "Branch",
    changes: "Änderungen",
    openTerminal: "Hier ein Terminal öffnen",
    terminalFailed: "Dort konnte kein Terminal geöffnet werden.",
    openIde: "In der IDE öffnen",
    archive: "Diesen Agenten archivieren",
    archiveTitle: "{{name}} archivieren?",
    archiveBody: "Die Sitzung endet sofort und der Agent verlässt das Raster. Notizen und Branch bleiben auf der Festplatte. Ein Arbeitsordner mit nicht committeten Änderungen bleibt erhalten.",
    archiveConfirm: "Archivieren",
    archived: "{{name}} archiviert.",
    waitingToSend: "Für {{name}} in der Warteschlange: {{count}}. Wird gesendet, sobald der Agent frei ist.",
    sendStatus: {
      queued: "In der Warteschlange",
      sent: "gesendet",
      failed: "Nicht zugestellt",
      dropped: "Von dir zurückgenommen"
    },
    showMore: "{{count}} weitere Zeilen anzeigen",
    showLess: "Weniger anzeigen",
    stopAfterArmed: "Stoppt nach diesem Schritt",
    stopAfterArmedTitle: "Aktiviert. Klicke erneut, um abzubrechen und den Agenten weiterarbeiten zu lassen.",
    stopAfterCancelToast: "{{name}} macht weiter.",
    restartNeeded: "Ein Anbieterwechsel erfordert einen Neustart.",
    restartNow: "Jetzt neu starten",
    restartedToast: "{{name}} neu gestartet.",
    restartedFresh: "{{name}} mit einer neuen Sitzung neu gestartet. Die letzte Sitzung wurde nicht gefunden.",
    restartFailed: "Die Sitzung konnte nicht neu gestartet werden.",
    editAgentConfig: "Agent-Konfiguration bearbeiten",
    edit: "Bearbeiten",
    editSave: "Speichern",
    editCancel: "Abbrechen",
    editAria: "Diese Nachricht in der Warteschlange bearbeiten",
    dropNone: "Beim Ziehen kam keine Datei bei der App an. Die Screenshot-Miniatur von macOS kann das nicht: Der Screenshot wird auf deinem Schreibtisch gespeichert, zieh ihn also von dort oder hänge ihn mit der Büroklammer an.",
    showMoreOne: "1 weitere Zeile anzeigen"
  },
  god: {
    office: {
      notReached: "Das Cloud Office antwortet nicht. Das sind seine zuletzt bekannten Einstellungen; eine Änderung wartet, bis es wieder antwortet."
    },
    back: "Agenten",
    orchestrator: "Orchestrator",
    runs: "Leitet jede Nachricht weiter, führt das Board, verwaltet das Budget und den Schutzschalter.",
    tabsLabel: "Bildschirm von {{name}}",
    tab: {
      terminal: "Terminal",
      messages: "Nachrichten",
      routing: "Weiterleitung",
      budget: "Budget & Schutzschalter",
      board: "Board",
      config: "Konfiguration"
    },
    ide: "IDE",
    ideTitle: "Arbeitsbereich in der IDE öffnen",
    deliveriesOn: "Zustellung an",
    deliveriesPaused: "Zustellung pausiert",
    deliveriesOnTitle: "Nachrichten in der Warteschlange werden in Agenten eingetippt, sobald diese inaktiv werden. Klicke, um alle Warteschlangen anzuhalten.",
    deliveriesPausedTitle: "Alle Warteschlangen sind angehalten. Klicke, um die Zustellung fortzusetzen.",
    voice: {
      off: "Sprechen",
      connecting: "Verbindet",
      listening: "Hört zu",
      responding: "Spricht",
      working: "Arbeitet",
      noKey: "Sprechen braucht deinen OpenAI-API-Schlüssel, der für die Realtime-Sprach-API genutzt wird. Klicke, um ihn hinzuzufügen.",
      keyTitle: "Sprechen einrichten",
      keyLead: "Das Sprechen mit {{name}} läuft über die Realtime-Sprach-API von OpenAI. Dafür braucht es einen OpenAI-API-Schlüssel, der auf diesem Rechner bleibt, und OpenAI rechnet pro Sprachminute ab. Es ist derselbe Schlüssel wie unter Agenten & Modelle.",
      keyCreate: "Erstelle einen Schlüssel unter",
      keySaved: "Schlüssel gespeichert. Sprechen ist bereit."
    },
    voiceTitle: {
      off: "Mit {{name}} sprechen: Sprachsitzung starten",
      connecting: "Verbindung zu {{name}} wird hergestellt",
      listening: "{{name}} hört dir zu. Klicke zum Beenden.",
      responding: "{{name}} spricht. Klicke zum Beenden.",
      working: "{{name}} führt ein Tool aus, Mikrofon stumm. Klicke zum Beenden."
    },
    session: "Sitzung",
    noSession: "Keine laufende Sitzung. {{name}} startet mit der App.",
    terminalElsewhere: "Das Terminal von {{name}} ist in der Fokusansicht geöffnet.",
    bringBack: "Zurückholen",
    copySession: "Sitzungs-ID kopieren",
    copied: "Kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    textSmaller: "Kleinere Schrift",
    textLarger: "Größere Schrift",
    textReset: "Schriftgröße zurücksetzen",
    loading: "Wird geladen",
    saved: "Gespeichert",
    saveFailed: "Speichern fehlgeschlagen",
    act: {
      request: "Anfrage",
      inform: "Info",
      propose: "Vorschlag",
      query: "Abfrage",
      agree: "Zustimmung",
      refuse: "Ablehnung",
      done: "erledigt",
      note: "Notiz"
    },
    messages: {
      empty: "Noch keine Nachrichten zwischen Agenten."
    },
    routing: {
      title: "Weiterleitungsprotokoll",
      today: "{{count}} heute",
      empty: "Noch nichts weitergeleitet."
    },
    budget: {
      title: "Budget",
      spent: "Bisher ausgegeben",
      spentHint: "Seit dem Start der App, über alle Agenten. Dieselbe Summe, die der Schutzschalter mit dem Limit vergleicht.",
      of: "von {{cap}}",
      noCap: "kein Limit gesetzt",
      none: "keins",
      capUsd: "Ausgabenlimit (USD)",
      capUsdHint: "Über alle Agenten und Aushilfen. Leer bedeutet kein Limit.",
      maxTemps: "Max. Aushilfen gleichzeitig",
      maxTempsHint: "Kurzlebige Agenten, die der Orchestrator für eine Aufgabe startet.",
      tempsPerAgent: "Aushilfen pro Agent",
      tempsPerAgentHint: "Wie viele Aushilfen ein Agent gleichzeitig laufen lassen darf, 0 bis 4. Bei 0 können Agenten keine Aushilfen starten.",
      autoMode: "Automodus",
      autoOn: "Agenten handeln selbstständig und fragen nur, wenn sie blockiert sind.",
      autoOff: "Agenten fragen vor jedem Tool-Aufruf.",
      autoHint: "Gilt ab dem nächsten Start eines Agenten."
    },
    breaker: {
      title: "Schutzschalter",
      level: {
        healthy: "Gesund",
        steering: "Kurskorrektur",
        constrained: "Eingeschränkt",
        stopped: "Gestoppt"
      },
      disabled: "Aus",
      off: "Der Schutzschalter ist aus. Nichts stoppt einen außer Kontrolle geratenen Agenten.",
      lineHealthy: "Alle Agenten sind innerhalb ihrer Grenzen.",
      lineTripped: "Ausgelöst bei {{name}}, jetzt {{level}}",
      enabled: "Schutzschalter",
      enabledHint: "Überwacht jeden Agenten auf Schleifen, Fehlerstürme und ausufernde Ausgaben.",
      velocity: "Token-Geschwindigkeit",
      velocityNow: "{{now}} pro Minute von {{limit}}",
      velocityLimit: "Limit für Token-Geschwindigkeit",
      velocityLimitHint: "Output-Tokens pro Minute im ganzen Team, vor einer Kurskorrektur.",
      repeated: "Limit für wiederholte Tools",
      repeatedHint: "Gleicher Aufruf in Folge vor einer Kurskorrektur",
      errors: "Limit für Fehlerstürme",
      errorsHint: "Fehler in Folge vor einer Einschränkung",
      hardStop: "Harter Stopp",
      hardStopHint: "Erlaubt dem Schutzschalter, einen Agenten sofort anzuhalten. Aus bedeutet: nur Kurskorrektur und Einschränkung.",
      lastAction: "Letzte Aktion",
      none: "Noch keine",
      ladder: "Gesund, Kurskorrektur, eingeschränkt, gestoppt. Eine Kurskorrektur weist den Agenten an, zusammenzufassen und den Ansatz zu ändern. Einschränken kürzt sein Budget. Stoppen hält ihn an."
    },
    board: {
      title: "Board",
      scribe: "Nur {{name}} schreibt das Board",
      empty: "Das Board ist leer. {{name}} füllt es, sobald die Arbeit beginnt.",
      copyPath: "Board-Pfad kopieren",
      propose: "Änderung vorschlagen",
      proposeHint: "Geht als Vorschlag an {{name}}. Nur {{name}} bearbeitet das Board.",
      proposePlaceholder: "Was sich am Board ändern soll und warum",
      send: "Vorschlag senden",
      sent: "Vorschlag an {{name}} gesendet"
    },
    config: {
      title: "Orchestrator",
      chordTitle: "Öffnet und schließt diesen Tab",
      name: "Name",
      role: "Rolle",
      roleHint: "Wird gespeichert, wenn du das Feld verlässt. Die nächste Sitzung liest es.",
      provider: "Anbieter",
      model: "Modell",
      apply: "Übernehmen",
      engineHint: "Gilt ab dem nächsten Start von {{name}}.",
      mayStart: "Darf selbst Aushilfen starten",
      mayStartHint: "Eine Aushilfe erledigt eine Aufgabe und wird dann entfernt. Aus bedeutet, nur du startest sie.",
      mayAddLasting: "Darf selbst dauerhafte Agenten hinzufügen",
      mayAddLastingHint: "An, bis du es ausschaltest. Solange es aus ist, warten seine Anfragen. Jeder Agent, den er hinzufügt, wird in deinem Posteingang aufgeführt.",
      workspace: "Arbeitsbereich",
      folder: "Ordner",
      home: "Stammordner",
      noHome: "nicht festgelegt",
      copyPath: "Pfad kopieren",
      runningNow: "Läuft gerade",
      cliDefault: "CLI-Standard",
      noSessionYet: "noch keine",
      reach: "Erreichbarkeit",
      exportTitle: "Als Datei teilen",
      exportHint: "Speichere {{name}} als Agentendatei: Rolle, Engine, Server, Skills und alles Weitere, das du auswählst. Daraus kann jeder einen Agenten erstellen.",
      "export": "Agent exportieren",
      slack: "Slack",
      slackOn: "Verbunden, {{channel}}, {{way}}",
      slackOff: "Aus",
      webhooks: "Webhooks",
      webhooksCount: "{{count}}, {{on}} aktiv",
      automations: "Automatisierungen",
      team: "Team",
      connections: "Integrationen",
      restartCommand: "Neustartbefehl",
      restartCommandHint: "Was ausgeführt wird, wenn du auf Neu starten drückst und wenn die App startet. Bearbeite ihn, um eigene Flags hinzuzufügen. Die Wahl eines Anbieters oder Modells schreibt ihn neu. Bleibt der Anbieter gleich, wird darauf aufbauend das letzte Gespräch fortgesetzt.",
      copyCommand: "Befehl kopieren",
      restart: "{{name}} neu starten",
      restarting: "Wird neu gestartet…",
      restartHint: "Beendet die laufende Sitzung und startet diesen Befehl im selben Terminal.",
      restartApplies: "Übernimmt zuerst den Anbieter und das Modell oben und startet dann neu.",
      slackOnAny: "Verbunden, beliebiger Kanal, {{way}}"
    }
  },
  onboarding: {
    step: "Schritt {{n}} von {{total}}",
    back: "Zurück",
    "continue": "Weiter",
    join: {
      title: "Melde dich an und tritt deinem Team bei",
      codeLabel: "Einladungscode",
      codePlaceholder: "XXXX-XXXX",
      noCode: "Kein Code? Dein Admin erstellt einen auf der Mitgliederseite der Konsole.",
      secondMachine: "Ich habe schon einen Platz im Team, das ist ein neuer Rechner",
      teamPageOpened: "Deine Teamseite ist in deinem Browser geöffnet. Hol dir dort einen Code für diesen Rechner und gib ihn oben ein. Dein Platz zieht auf diesen Rechner um, und der Rechner, auf dem er jetzt ist, verlässt das Team.",
      checking: "Wird geprüft",
      retry: "Erneut versuchen",
      error: {
        invalid: "Dieser Code ist ungültig. Kläre das mit der Person, die dich eingeladen hat.",
        used: "Dieser Code wurde schon verwendet.",
        expired: "Dieser Code ist abgelaufen. Bitte deinen Admin um einen neuen.",
        certificate: "Munder Difflin konnte die sichere Verbindung zu unserem Server nicht überprüfen. Prüfe Datum und Uhrzeit dieses Computers. Wenn beides stimmt, bitte die Person, die dein Netzwerk oder deine Sicherheitssoftware betreut, {{host}} zuzulassen, und versuche es dann erneut.",
        offline: "Kein Internet. Prüfe deine Verbindung und versuche es erneut.",
        refused: "Der Server deines Teams hat diesen Code abgelehnt. Frag die Person, die dich eingeladen hat.",
        signin: "Die Anmeldung wurde nicht abgeschlossen. Melde dich erneut über deinen Browser an."
      },
      signin: {
        accountNote: "Beim Beitritt wird für dich ein Konto beim Anmeldeanbieter deines Teams erstellt. Dein privater Schlüssel verlässt diesen Rechner nie."
      },
      identity: {
        lead: "Die Identität dieses Rechners wird erstellt und bei deinem Team registriert. Das dauert einen Moment.",
        yourTeam: "deinem Team",
        keys: "Deine Schlüssel werden auf diesem Rechner erstellt",
        registering: "Registrierung bei {{org}}",
        checking: "Prüfe, wer in deinem Team ist",
        privateKeyNote: "Dein privater Schlüssel verlässt diesen Rechner nie. Nicht einmal wir können deine Nachrichten lesen.",
        keyringUnavailable: "Der Schlüsselbund deines Systems ist nicht verfügbar, deshalb erstellen wir keinen Schlüssel, den wir nicht schützen können. Team-Nachrichten sind pausiert, bis er wieder verfügbar ist. Auf diesem Rechner geht nichts verloren, und falls sich der Schlüsselbund nicht wiederherstellen lässt, kannst du als neuer Rechner erneut beitreten.",
        keyringNotEncrypting: "Der einzige Schlüsselbund auf diesem Rechner speichert Secrets mit einem gemeinsamen Schlüssel. Das ist keine Verschlüsselung, deshalb legen wir deinen privaten Schlüssel dort nicht ab. Team-Nachrichten sind pausiert, bis ein echter Schlüsselbund verfügbar ist. Falls das nicht möglich ist, kannst du als neuer Rechner erneut beitreten."
      },
      joined: {
        title: "Du bist dabei.",
        sub: "Du gehörst jetzt zu {{org}}."
      },
      isLicenseKey: "Das ist ein Lizenzschlüssel, kein Einladungscode.",
      useLicenseKey: "Stattdessen allein einrichten",
      codeTitle: "Gib deinen Einladungscode ein",
      codeLead: "Du bist angemeldet. Gib den Einladungscode ein, den dein Admin dir geschickt hat."
    },
    signin: {
      lead: "Melde dich über deinen Browser an. Dieser Bildschirm geht von selbst weiter, wenn du fertig bist.",
      leadTeam: "Melde dich zuerst über deinen Browser an. Danach kommt der Einladungscode.",
      open: "Browser zum Anmelden öffnen",
      linkLabel: "Oder öffne diesen Link in einem beliebigen Browser",
      linkWait: "Dein Link wird erstellt",
      copy: "Kopieren",
      copied: "Kopiert",
      codeLabel: "Code aus dem Browser",
      codePlaceholder: "Füge den Code oder den ganzen Link ein",
      use: "Diesen Code verwenden",
      waiting: "Warte auf deine Anmeldung. Dieser Bildschirm geht von selbst weiter.",
      finishing: "Deine Anmeldung wird abgeschlossen",
      expired: "Dieser Link ist abgelaufen. Klicke auf die Schaltfläche, um einen neuen zu bekommen.",
      inTitle: "Du bist angemeldet",
      inAs: "Du bist als {{email}} angemeldet.",
      inNoName: "Dieser Rechner ist bei deinem Konto angemeldet.",
      inTeam: "Die Anmeldung im Browser ist erledigt. Danach kommt der Einladungscode.",
      another: "Anderes Konto verwenden",
      anotherConfirm: "Erneut klicken, um dich auf diesem Rechner von {{org}} abzumelden",
      again: "Erneut anmelden",
      againLead: "Eine Anmeldung gilt nur für einen Versuch und nur kurze Zeit. Melde dich noch einmal an, um weiterzumachen.",
      keyAddedTitle: "Dein PRO-Schlüssel wurde hinzugefügt",
      keyAddedLead: "Dieses Konto besitzt einen PRO-Schlüssel. Er ist jetzt auf diesem Rechner aktiv.",
      keyLabel: "Dein Schlüssel",
      keyFailedTitle: "Dein PRO-Schlüssel wurde nicht hinzugefügt",
      keyFailedLead: "Du bist angemeldet. Die Einrichtung geht ohne den Schlüssel weiter.",
      keyUsedLead: "Dein PRO-Schlüssel ist in einer anderen Installation aktiv. Öffne die Lizenzeinstellungen, um ihn hierher zu verschieben, und melde dich dann erneut an.",
      keyRefusedLead: "Du bist angemeldet, aber der PRO-Schlüssel deines Kontos konnte hier nicht aktiviert werden. Prüfe ihn in den Lizenzeinstellungen oder fahre mit dem kostenlosen Zugang fort.",
      keyOtherAccountLead: "Dieser Computer ist mit einem anderen Munder Difflin-Konto verknüpft. Melde dich auf der Website bei diesem Konto an und verschiebe seine Lizenz. Melde dich dann hier erneut an.",
      licenceSettings: "Lizenzeinstellungen öffnen",
      continueFree: "Kostenlos fortfahren",
      signInAgain: "Erneut anmelden"
    },
    workspace: {
      title: "Benenne deinen Arbeitsbereich",
      lead: "Alles, was deine Agenten tun, liegt in einem Ordner auf diesem Rechner: ihre Arbeit, ihr Gedächtnis, ihre Aufgaben und ihr Verlauf.",
      forOrg: "Einrichtung für {{org}}",
      name: "Name des Arbeitsbereichs",
      folder: "Ordner",
      browse: "Durchsuchen",
      hint: "Ein sinnvoller Standard. Beides kannst du später in den Einstellungen ändern.",
      readAs: "Bist du technisch versiert oder nicht?",
      plain: "Nicht technisch",
      plainDesc: "Rollen, Aufgaben und was deine Aufmerksamkeit braucht, in einfachen Worten. IDs und Pfade sind nur einen Klick entfernt.",
      technical: "Technisch",
      technicalDesc: "Modell-IDs, Sitzungs-IDs und rohe Pfade, direkt im Text.",
      engine: "Engine von {{godName}}",
      engineHint: "Die KI-Engine, auf der {{godName}} läuft. Andere Agenten können später eine andere nutzen.",
      model: "Modell",
      avail: {
        installed: "Installiert",
        installs: "Wird beim ersten Start installiert",
        missing: "Nicht installiert"
      },
      engineMissing: "{{label}} ist auf diesem Computer nicht installiert, und die App hat keinen Installer dafür. Installiere es zuerst und prüfe erneut, oder wähle Claude Code, das sich beim ersten Start selbst installiert.",
      checkAgain: "Erneut prüfen",
      installDocs: "Installationsanleitung",
      errFolder: "Gib dem Arbeitsbereich zuerst einen Namen.",
      errCreate: "Der Ordner des Arbeitsbereichs konnte nicht erstellt werden.",
      later: "Repositorys, Benachrichtigungen und Wachhalten findest du in den Einstellungen, sobald der Arbeitsbereich offen ist.",
      readAsHint: "Das ändert nur die Wörter, nie was du tun kannst. Beide Antworten zeigen dieselben Fakten und dieselben Bedienelemente.",
      errSpace: "Ein Ordnername darf kein Leerzeichen enthalten.",
      useSuggestion: "{{suggestion}} verwenden"
    },
    team: {
      title: "Lerne deinen Orchestrator kennen",
      lead: "{{godName}} ist der eine Agent, der mit dir startet und das Büro leitet. Weitere kannst du jederzeit im Arbeitsbereich einstellen.",
      orchestrator: "Orchestrator",
      orchestratorLine: "Leitet jede Nachricht weiter, führt das Board, verwaltet das Budget und den Schutzschalter.",
      firstAgentLine: "Dein erster Agent. Gib ihm jetzt eine Rolle oder lass {{godName}} ihn anhand deiner ersten Aufgabe einweisen.",
      change: "Ändern",
      open: "Arbeitsbereich öffnen",
      opening: "Wird geöffnet"
    },
    orchestrator: {
      title: "Lerne deinen Orchestrator kennen",
      lead: "Ein Agent leitet die anderen. Alles, was dein Team tut, läuft über ihn, deshalb lohnt es sich, ihn von Hand einzurichten.",
      factRoute: "Leitet jede Nachricht zwischen dir und deinen Agenten weiter, und zwischen den Agenten untereinander.",
      factBoard: "Führt das Aufgaben-Board, verteilt die Arbeit und hakt nach, wo etwas stockt.",
      factBudget: "Verwaltet das Budget und den Schutzschalter, damit nichts dein Geld verbrennt.",
      nameLabel: "Wie soll er heißen?",
      nameHint: "Das ist ab jetzt sein Name, anstelle von {{current}}. Deine Teammitglieder sehen ihn bei jeder Nachricht, die er sendet, deshalb muss es ein Name sein, den in deiner Organisation noch niemand vergeben hat.",
      command: "Befehl",
      commandHint: "Der Befehl, der deine Engine startet. Er läuft auf diesem Rechner genau so, wie du ihn eingibst.",
      noInbox: "{{label}} kann keine Nachrichten von deinen anderen Agenten empfangen. Ein Orchestrator darauf kann also Arbeit verteilen, aber nie eine Antwort bekommen. Wähle eine andere Engine, außer du willst genau das."
    },
    entry: {
      title: "Wie nutzt du Munder Difflin?",
      lead: "Richte es für dich allein oder mit deinem Team ein. Du kannst es dir später anders überlegen.",
      teamTitle: "Mit meinem Team",
      teamDesc: "Deine Agenten geben Arbeit an die Agenten deiner Teammitglieder weiter, und du genehmigst, was rübergeht.",
      teamNeed: "Du brauchst den Einladungscode, den dein Admin dir geschickt hat.",
      soloTitle: "Für mich allein",
      soloDesc: "Alles läuft auf diesem Rechner. Keine Teammitglieder, kein gemeinsames Gehirn.",
      soloNeed: "Zum Anmelden brauchst du eine E-Mail-Adresse.",
      backToClassic: "Zurück zu Classic",
      wallTitle: "Richte ein Konto ein, um weiterzuarbeiten",
      wallLead: "Dieses Update braucht ein Konto. Ein kostenloses reicht. Deine Agenten, ihr Gedächtnis und deine Dateien bleiben auf diesem Rechner. Nichts wird hochgeladen, nichts wird gelöscht, und alles ist noch da, wenn du wieder drin bist.",
      wallSame: "Du hast schon einen PRO-Schlüssel oder eine Team-Einladung? Nutze dieselben zwei Optionen oben.",
      wallCertificate: "Munder Difflin konnte die sichere Verbindung zu unserem Server nicht überprüfen. Prüfe Datum und Uhrzeit dieses Computers. Wenn beides stimmt, bitte die Person, die dein Netzwerk oder deine Sicherheitssoftware betreut, {{host}} zuzulassen, und versuche es dann erneut. Deine Arbeit ist auf diesem Rechner sicher.",
      wallOffline: "Zum Anmelden brauchst du Internet. Deine Arbeit ist auf diesem Rechner sicher. Verbinde dich wieder und versuche es erneut."
    },
    license: {
      title: "Gib deinen Lizenzschlüssel ein",
      lead: "Den Schlüssel hast du mit deinem Solo-Tarif bekommen. Er aktiviert diesen Rechner.",
      label: "Lizenzschlüssel",
      whereIsIt: "Dein Schlüssel steht in deiner Konsole und auf der Quittung für deinen Tarif.",
      openConsole: "Meine Konsole öffnen",
      activate: "Aktivieren",
      checking: "Wird geprüft",
      retry: "Erneut versuchen",
      active: {
        title: "Dein Tarif ist aktiv",
        sub: "Dieser Rechner ist lizenziert. Richte als Nächstes den Arbeitsbereich ein, in dem deine Agenten arbeiten."
      },
      problem: {
        empty: "Gib den Lizenzschlüssel aus deiner Konsole ein.",
        "looks-like-invite": "Das ist ein Team-Einladungscode. Geh zurück und wähle den Beitritt zu einem Team.",
        "wrong-prefix": "Ein Lizenzschlüssel beginnt mit MDS. Prüfe, ob du ihn vollständig kopiert hast.",
        "wrong-length": "Ein Lizenzschlüssel hat nach MDS fünfzehn Zeichen. Prüfe, ob du ihn vollständig kopiert hast.",
        "bad-character": "Dieser Schlüssel enthält ein Zeichen, das in keinem Lizenzschlüssel vorkommt. Vergleiche ihn mit deiner Konsole.",
        "bad-checksum": "Dieser Schlüssel enthält einen Tippfehler. Vergleiche ihn mit deiner Konsole."
      },
      error: {
        invalid: "Der Server kennt diesen Schlüssel nicht.",
        used: "Dieser Schlüssel ist schon auf einem anderen Rechner aktiv. Gib ihn in deiner Konsole frei und versuche es dann erneut.",
        expired: "Dieser Tarif ist abgelaufen. Kauf in deiner Konsole einen Monat oder ein Jahr, dann funktioniert dieser Schlüssel wieder.",
        certificate: "Munder Difflin konnte die sichere Verbindung zu unserem Server nicht überprüfen. Prüfe Datum und Uhrzeit dieses Computers. Wenn beides stimmt, bitte die Person, die dein Netzwerk oder deine Sicherheitssoftware betreut, {{host}} zuzulassen, und versuche es dann erneut.",
        offline: "Der Server war nicht erreichbar. Prüfe deine Verbindung und versuche es dann erneut.",
        refused: "Der Server hat diesen Schlüssel abgelehnt.",
        unavailable: "Dieser Build kann noch keinen Schlüssel aktivieren. Aktualisiere die App unter „Version und Updates“ und versuche es dann erneut.",
        server: "Unser Server konnte deinen PRO-Schlüssel nicht hinzufügen. Versuche es in einer Minute mit „Erneut anmelden“.",
        unauthorized: "Diese Installation konnte nicht überprüft werden. Melde dich erneut an.",
        inactive: "Deine PRO-Lizenz ist nicht aktiv. Prüfe die Zahlung unter Konto > Lizenz.",
        forbidden: "Diese Installation kann diese PRO-Lizenz nicht aktivieren. Prüfe Konto > Lizenz oder kontaktiere den Support.",
        other_account: "Dieser Computer verwendet bereits die Lizenz eines anderen Kontos."
      }
    },
    theme: {
      kicker: "Wo deine Agenten leben",
      title: "Wähle eine Simulation.",
      titleMark: "Simulation",
      lead: "Das ist eine Simulation, in der deine Agenten leben. Simulationen sind deterministisch. Später kannst du eine eigene Simulation für deine Agenten gestalten.",
      fine: "Du kannst sie jederzeit in den Einstellungen ändern.",
      picked: "Gewählt",
      orchestratorLabel: "Koordinator",
      selected: "{{name}} ausgewählt",
      office: "Munder Difflin",
      description: {
        office: "Ein vertrauter Ort, um Dinge zu erledigen.",
        "wizard-school": "Etwas Magie für deine nächste große Idee.",
        "open-seas": "Setze mit deiner Crew den Kurs.",
        playroom: "Große Ideen. Kleine Spielzeuge.",
        "neon-district": "Baue etwas nach Einbruch der Dunkelheit.",
        "executive-wing": "Bringe deinen nächsten Plan ins Rollen.",
        "hacker-house": "Mach es dir gemütlich. Veröffentliche etwas."
      },
      minimal: {
        name: "Minimal",
        line: "Lieber etwas Schlichtes? Das hilft.",
        detail: "Kein Büro, nur Arbeit, Token, Fragen und Aufgaben deiner Agenten auf einer Tafel."
      }
    }
  },
  workspace: {
    title: "Arbeitsbereich",
    close: "Schließen",
    lead: "Alles, was deine Agenten tun, liegt in einem Ordner auf diesem Rechner. Wechsle zu einem anderen Arbeitsbereich, öffne einen von der Festplatte oder starte einen neuen. Beim Wechseln wird die App neu geladen.",
    current: "Aktuell",
    recent: "Zuletzt verwendet",
    "switch": "Wechseln",
    opening: "{{name}} wird geöffnet. Die App wird neu geladen.",
    openAnother: "Anderen öffnen",
    createNew: "Neu erstellen",
    note: "Beide öffnen eine Ordnerauswahl: Ein leerer Ordner startet einen neuen Arbeitsbereich, ein Ordner mit einem Arbeitsbereich darin öffnet diesen.",
    errOpen: "Dieser Ordner konnte nicht geöffnet werden."
  },
  bundles: {
    title: "Rollenpaket vergeben",
    sub: "Ein Klick gibt einem Agenten alles, was seine Rolle braucht. Danach kannst du unter „Fähigkeiten“ kürzen.",
    pickAgent: "Agent",
    pickBundle: "Paket",
    noAgents: "Füge zuerst einen Agenten hinzu.",
    grant: "Vergeben",
    grantTo: "An {{name}} vergeben",
    willGrant: "{{count}} MCP-Server zu vergeben, {{already}} schon an.",
    nothingToGrant: "Nichts zu vergeben: MCP-Server gelten nur für Claude Code.",
    granted: "An {{name}} vergeben: {{list}}.",
    nothingNew: "{{name}} hatte schon jeden MCP-Server aus diesem Paket.",
    failed: "Das Paket konnte nicht an {{name}} vergeben werden.",
    openAgent: "Öffnen",
    alreadyHas: "für diesen Agenten schon an",
    skillsNote: "Skills sind Teil der App und ab dem nächsten Start bei jedem Agenten aktiv. Hier gibt es nichts zu vergeben.",
    toolsNote: "Tools sind Eigenschaften dieses Rechners. Prüfe sie in den Einstellungen unter „Voraussetzungen“.",
    designer: {
      label: "Designer",
      blurb: "Designarbeit von Anfang bis Ende: Referenzen, Dokus, Dateien im Arbeitsbereich."
    },
    "software-engineer": {
      label: "Softwareentwickler",
      blurb: "Das volle technische Paket: Code, git, GitHub, Dokus, eine Datenbank, ein Audit-Skill."
    },
    "product-manager": {
      label: "Produktmanager",
      blurb: "Issues, Mail und Kalender, Websuche und die Zeitfenster für Reviews."
    },
    "frontend-developer": {
      label: "Frontend-Entwickler",
      blurb: "UI- und UX-Arbeit mit Framework-Dokus, dem Repo und GitHub für den Blick auf Open Source."
    },
    "founders-office": {
      label: "Assistenz · Gründerbüro",
      blurb: "Konnektoren und der Rechner: Mail, Kalender, Suche, Dateien und die Integrationen der App."
    },
    "community-manager": {
      label: "Community-Manager",
      blurb: "Liest Web, Mail und GitHub, mit heute, gestern und der laufenden Woche griffbereit."
    },
    "growth-hacker": {
      label: "Growth-Hacker",
      blurb: "Suche, Web und Datenbank, mit den rollierenden Zeitfenstern, in denen Wachstum gemessen wird."
    },
    "demand-generation": {
      label: "Nachfragegenerierung",
      blurb: "Vertrieb: Suche, Web, Mail und Kalender, die Datenbank sowie Monats- und Quartalsfenster."
    },
    "cold-outreach": {
      label: "Kaltakquise",
      blurb: "Findet Leute und schreibt sie an: Suche, Web, Mail und Kalender."
    },
    cfo: {
      label: "CFO",
      blurb: "Finanzen: Datenbank, Mail und Kalender sowie alle Monats-, Quartals- und Jahresfenster."
    },
    legal: {
      label: "Recht",
      blurb: "Liest und wägt ab: Web, Suche, Dateien im Arbeitsbereich und die Jahresfenster."
    },
    includes: "Was {{role}} enthält",
    counts: "{{mcp}} Server, {{skills}} Skills, {{tools}} Tools",
    thisGrant: "Diese Vergabe",
    toAdd: "Hinzuzufügende Server",
    alreadyOn: "Schon an",
    mcpNote: "Der Teil, den diese Schaltfläche schreibt. Jeder Server wird nur für diesen Agenten eingeschaltet, und unter „Fähigkeiten“ kannst du das wieder anpassen."
  },
  prereq: {
    title: "Voraussetzungen",
    confirm: "Führt lokale Versions- und Pfadprüfungen auf diesem Rechner aus. Nichts verlässt ihn.",
    check: "Jetzt prüfen",
    checking: "Wird geprüft",
    recheck: "Erneut prüfen",
    office: {
      confirm: "Prüft, welche Tools dein {{office}} hat. Dabei wird nichts geändert.",
      summary: "{{found}} von {{total}} in deinem {{office}} gefunden",
      foot: "Fehlt ein Tool in deinem {{office}}, ist es an uns, das zu beheben: Schreib uns an support@harnessmd.com.",
      noAnswer: "Dein {{office}} hat auf diese Prüfung nicht geantwortet. Versuche es später erneut. Bleibt es dabei, schreib uns an support@harnessmd.com."
    },
    summary: "{{found}} von {{total}} gefunden",
    found: "Gefunden",
    missing: "Nicht gefunden",
    copied: "Kopiert",
    docs: "Doku",
    kind: {
      prerequisite: "Voraussetzungen",
      memory: "Gedächtnisschicht",
      engine: "Agenten-Engines"
    }
  },
  skills: {
    modeLabel: "Installiert oder durchsuchen",
    installed: "Installiert",
    browse: "Durchsuchen",
    search: "Skills durchsuchen",
    category: "Kategorie",
    publisher: "Herausgeber",
    allCategories: "Alle Kategorien",
    allPublishers: "Alle Herausgeber",
    refresh: "Aktualisieren",
    scanning: "Dieser Rechner wird durchsucht",
    none: "Noch keine Skills installiert.",
    noMatch: "Keine Treffer.",
    loadingCatalog: "Katalog wird geladen",
    cachedCopy: "Zwischengespeicherte Kopie wird angezeigt: {{error}}",
    count: "{{count}} Skills.",
    countShown: "{{count}} Skills, die ersten {{shown}} werden angezeigt.",
    installNote: "Installieren legt einen Skill in den Claude-Code-Skills-Ordner dieses Rechners. Jeder Agent darauf kann den Skill ab seinem nächsten Start nutzen.",
    install: "Installieren",
    installing: "Wird installiert",
    installedToast: "{{name}} installiert.",
    installFailed: "Der Skill konnte nicht installiert werden.",
    learnMore: "Mehr erfahren",
    openFolder: "Ordner öffnen",
    shipsWithApp: "Wird mit der App geliefert.",
    remove: "Entfernen",
    removeTitle: "{{name}} entfernen?",
    removeBody: "Löscht den Skill-Ordner von diesem Rechner. Agenten verlieren den Skill bei ihrem nächsten Start.",
    removedToast: "{{name}} entfernt.",
    removeFailed: "Der Skill konnte nicht entfernt werden."
  },
  conn: {
    sub: "REST-Endpunkte, die deine Agenten über die App erreichen. Der Schlüssel bleibt in der App.",
    add: "Verbindung hinzufügen",
    addKind: "{{kind}} hinzufügen",
    loading: "Wird geladen",
    empty: "Eine Verbindung ist eine REST-API, die deine Agenten über die App erreichen. Der Schlüssel bleibt im verschlüsselten Speicher und erreicht nie einen Agenten.",
    countLine: "{{count}} Verbindungen, {{usable}} bereit für Agenten.",
    label: "Bezeichnung",
    id: "ID",
    baseUrl: "Basis-URL",
    baseUrlFixed: "Durch die Vorlage {{kind}} festgelegt.",
    auth: "Authentifizierung",
    authFixed: "Durch die Vorlage festgelegt.",
    authKind: {
      none: "Keine (öffentliche API)",
      bearer: "Bearer-Token",
      header: "Eigener Header",
      github: "GitHub",
      prefix: "Header mit Präfix",
      query: "Query-Parameter",
      basic: "HTTP Basic"
    },
    header: "Header-Name",
    secret: "Secret",
    secretNote: "Nur schreibbar: wird im verschlüsselten Speicher abgelegt und nie wieder angezeigt.",
    secretKeep: "Ein Schlüssel ist gespeichert. Lass das Feld leer, um ihn zu behalten, oder füge einen neuen ein, um ihn zu ersetzen.",
    enabled: "Aktiviert",
    enabledHint: "Jeder Agent kann eine aktivierte Verbindung erreichen, sobald ihr Schlüssel gespeichert ist.",
    test: "Testen",
    ok: "Verbunden",
    okStatus: "Verbunden ({{status}})",
    fail: "Fehlgeschlagen: {{error}}",
    testFailed: "Der Test wurde nicht ausgeführt.",
    edit: "Bearbeiten",
    remove: "Entfernen",
    removeTitle: "{{label}} entfernen?",
    removeBody: "Agenten verlieren diese Verbindung sofort. Der gespeicherte Schlüssel wird mit gelöscht.",
    removed: "{{label}} entfernt.",
    removeFailed: "Die Verbindung konnte nicht entfernt werden.",
    added: "{{label}} hinzugefügt.",
    updated: "{{label}} aktualisiert.",
    saveFailed: "Die Verbindung konnte nicht gespeichert werden.",
    errLabel: "Gib der Verbindung eine Bezeichnung.",
    errUrl: "Die Basis-URL muss mit https:// beginnen (oder http://localhost).",
    errHeader: "Der Header-Name darf nur Buchstaben, Ziffern und Bindestriche enthalten.",
    pickTitle: "Dienst wählen",
    pickSub: "Jede Vorlage füllt die Basis-URL und die Art der Authentifizierung aus. „Eigene REST-API“ ist für alles andere.",
    pickFoot: "Auf dem nächsten Bildschirm kannst du jedes Feld ändern.",
    youChooseUrl: "Du gibst die Basis-URL an",
    kind: {
      github: "GitHub-API",
      "custom-rest": "Eigene REST-API",
      git: "Git-Repositorys"
    },
    pick: {
      git: "Lässt dieses Büro private Repositorys klonen und seine Agenten pullen und pushen. Für Aufrufe der GitHub-API wähle „GitHub-API“."
    },
    authWhy: {
      none: "Der Anfrage wird nichts hinzugefügt. Für eine API, die keinen Schlüssel braucht.",
      bearer: "Sendet Authorization: Bearer und deinen Schlüssel. Die häufigste Form: Stripe, Notion und Sentry nutzen sie.",
      header: "Sendet nur deinen Schlüssel unter einem Header, den du benennst. Wähle das, wenn die Doku einen Header ohne Wort vor dem Schlüssel zeigt. Gibt dir die Doku eine ID und ein Secret, wähle stattdessen HTTP Basic.",
      prefix: "Sendet ein Wort und danach deinen Schlüssel unter einem Header, den du benennst. Wähle das, wenn die Doku Token, ApiKey oder SSWS davor zeigt.",
      query: "Sendet deinen Schlüssel als Query-Parameter an jeder URL. Üblich bei Wetter-, Nachrichten- und Karten-APIs.",
      basic: "Sendet einen Benutzer und deinen Schlüssel als HTTP Basic. Atlassian, Twilio und Mailgun erwarten so eine E-Mail-Adresse und ein Token.",
      github: "Sendet Authorization: Bearer und dein Token, mit den zwei Headern, die die GitHub-REST-API erwartet."
    },
    headerHint: "Der Header-Name aus der Doku deines Anbieters. Buchstaben, Ziffern und Bindestriche.",
    prefix: "Präfixwort",
    prefixHint: "Ein Wort. Das Leerzeichen vor deinem Schlüssel wird automatisch ergänzt.",
    param: "Query-Parameter",
    paramHint: "Der Parametername aus der Doku deines Anbieters.",
    user: "Benutzer",
    userHint: "Die linke Hälfte des Paars, meist eine E-Mail-Adresse. Dein Schlüssel ist die rechte Hälfte und bleibt im verschlüsselten Speicher.",
    probe: "Testpfad",
    probeHint: "Optional. Ein Pfad nur zum Lesen unter der Basis-URL, den „Testen“ aufruft, etwa plans?count=1. Leer lassen, um die Basis-URL selbst zu testen.",
    keyRejected: "Schlüssel abgelehnt ({{status}}). Prüfe den Schlüssel und bei HTTP Basic auch den Benutzer.",
    pathNotFound: "Dienst erreicht, aber der Testpfad wurde nicht gefunden (404). Lege einen Testpfad fest, um den Schlüssel zu prüfen.",
    sends: "Was gesendet wird",
    sendsNothing: "Der Anfrage wird nichts hinzugefügt.",
    sendsMasked: "Die Sternchen stehen dort, wo dein Schlüssel hinkommt. Der Schlüssel selbst wird nie wieder angezeigt.",
    docs: "Doku zu {{kind}}",
    errPrefix: "Das Präfix ist ein Wort aus Buchstaben, Ziffern oder Bindestrichen.",
    errParam: "Der Parametername darf nur Buchstaben, Ziffern, Punkte, Unterstriche und Bindestriche enthalten.",
    errUser: "Gib den Benutzer für das Paar an, ohne Doppelpunkt.",
    errDuplicate: "Eine Verbindung nutzt diese ID schon. Ändere die Bezeichnung.",
    emptyTitle: "Noch keine Verbindungen",
    step1: "Klicke auf „Verbindung hinzufügen“.",
    step2: "Wähle deinen Dienst oder „Eigene REST-API“ für alles andere.",
    step3: "Füge den Schlüssel ein, speichere und klicke dann auf „Testen“, um die Antwort der API zu sehen."
  },
  limits: {
    title: "Nutzungslimits",
    md: {
      plan: "Kostenlos",
      month: "Diesen Monat",
      usedOf: "{{used}} von {{tokens}} Tokens",
      resets: "Neu ab {{date}}",
      tip: "Freie Munder Difflin Tokens diesen Monat: {{pct}}% verbraucht",
      topup: "Aufladen: {{tokens}} Tokens für {{price}}",
      topupTip: "Eine Zahlung, kein Abo: Der Verbrauch dieses Monats geht auf 0 und das Limit wird {{tokens}} Tokens. Das kostenlose Kontingent kommt beim nächsten Monatswechsel zurück. Öffnet unsere Website."
    },
    chipNone: "Limits",
    checking: "Wird geprüft",
    checkNow: "Jetzt prüfen",
    checkNowTip: "Jetzt prüfen. Jede Engine wird höchstens alle 5 Minuten abgefragt.",
    upToAge: "Werte bis zu {{time}} alt",
    ageTag: "vor {{time}}",
    asOf: "Stand: vor {{time}}",
    minutes: "{{m}} Min.",
    hours: "{{h}} Std. {{m}} Min.",
    tabLocal: "Lokales Büro",
    tabCloud: "Cloud Office",
    h5: "5 Stunden",
    weekly: "Wöchentlich",
    weeklyLimit: "Wochenlimit",
    h5Limit: "5-Stunden-Limit",
    weeklyCredits: "Wöchentliche Credits",
    used: "{{pct}} % verbraucht",
    left: "{{pct}} % übrig",
    noReading: "Noch kein Messwert",
    notInstalled: "Nicht installiert",
    chipUnit: "Die obere Leiste zeigt den verbrauchten Anteil in Prozent, sobald Kontingentdaten vorliegen.",
    resetShortOn: "{{day}}, {{time}}",
    resetsInMin: "Wird in {{m}} Min. zurückgesetzt",
    resetsIn: "Wird in {{h}} Std. {{m}} Min. zurückgesetzt",
    resetsOn: "Wird am {{day}} um {{time}} zurückgesetzt",
    resetPassed: "Um {{time}} zurückgesetzt. Seitdem kein neuer Wert.",
    near: "Nah am Limit",
    reached: "Limit erreicht",
    notUpdated: "Nicht aktualisiert",
    notAvailable: "Nicht verfügbar",
    inTerminal: "Im Terminal",
    whyAntigravityTerminal: "Führe /usage im Antigravity-Terminal aus, um deine Kontingente und Rücksetzzeiten zu sehen.",
    whyOpencode: "OpenCode stellt der App keine Limits zum Auslesen bereit. Bei OpenCode Go findest du sie in dessen Konsole.",
    notInstalledOffice: "{{engine}} ist in deinem {{office}} nicht installiert.",
    notInstalledHere: "{{engine}} ist auf diesem Computer nicht installiert.",
    apiKeyNoLimits: "{{engine}} ist mit einem API-Schlüssel angemeldet, der keine Tariflimits hat.",
    planApiKey: "API-Schlüssel",
    grokNone: "Seit dem Start der App lief Grok Build noch nicht. Sein Wert erscheint nach dem nächsten Lauf.",
    grokNotRead: "Die App kann bei dieser Version von Grok Build keine Limits auslesen.",
    upToAgeMost: "Die meisten Werte bis zu {{time}} alt",
    planNoteHere: "Der Tarif ist der der Anmeldung auf diesem Computer. Ein anders angemeldeter Agent kann abweichen.",
    planNoteOffice: "Der Tarif ist der der Anmeldung dieses Büros. Ein anders angemeldeter Agent kann abweichen.",
    lastSeenRunning: "Zuletzt gesehen, als {{engine}} lief",
    creditNote: "Wöchentlicher Credit-Verbrauch",
    loading: "Deine Limits werden ausgelesen. Das kann einen Moment dauern.",
    readFailed: "Die Limits konnten gerade nicht ausgelesen werden.",
    noLimits: "{{engine}} hat keine Limits gemeldet.",
    claudeNone: "Seit dem Start der App hat kein Claude-Code-Agent geantwortet. Die Anzeigen füllen sich nach der nächsten Antwort.",
    failedOld: "{{engine}} konnte gerade nicht ausgelesen werden. Diese Werte sind {{time}} alt.",
    failedNone: "{{engine}} konnte gerade nicht ausgelesen werden.",
    failedRetry: "„Jetzt prüfen“ versucht es erneut, höchstens alle 5 Minuten.",
    notReadYet: "Noch keine Werte von {{engine}}.",
    officeNotRead: "Dein {{office}} war gerade nicht erreichbar.",
    officeNotReadWhy: "Vielleicht ist es nicht erreichbar oder läuft mit einer älteren Version. Seine Werte erscheinen, sobald es antwortet.",
    foot: "Werte von Claude Code und Codex kommen herein, während ihre Agenten arbeiten, die von Grok Build, während es läuft. Antigravity wird ausgelesen, wenn du dieses Panel öffnest, höchstens alle 5 Minuten.",
    fromAgent: "Aus der letzten Antwort von {{agent}}",
    askedEngine: "Die App hat {{engine}} gefragt",
    chipAria: "Nutzungslimits. Am nächsten am Limit: {{engine}}, {{window}} bei {{pct}} Prozent. {{reset}}",
    cellTip: "{{engine}}, {{window}}: {{pct}} % verbraucht. {{reset}}",
    showInBar: "In der oberen Leiste zeigen",
    show: "Anzeigen",
    engines: "Engines",
    office: "Büro",
    lookAll: "Alle Engines",
    lookClosest: "Nur die knappste",
    lookIcon: "Nur Symbol",
    officeLocal: "Lokal",
    officeCloud: "Cloud",
    officeBoth: "Beide"
  },
  chrome: {
    depth: "Was diese Person sieht",
    depthTip: "Was diese Person sieht. Richtet sich nach der Antwort „technisch“ oder „nicht technisch“ aus der Einrichtung.",
    simple: "Einfach",
    technical: "Technisch",
    connected: "Verbunden",
    reconnecting: "Verbindet neu",
    connectionTip: "Deine Verbindung zum Team. Öffnet die Team-Ansicht.",
    windowMenu: "Menü",
    themeLight: "Helles Theme",
    themeDark: "Dunkles Theme",
    settings: "Einstellungen",
    version: "Version {{version}}. Klicken, um nach Updates zu suchen",
    update: {
      downloading: "Download {{pct}} %",
      restart: "v{{version}}, neu starten",
      update: "v{{version}}, aktualisieren",
      download: "v{{version}}, herunterladen",
      checking: "Wird geprüft",
      failed: "Update-Prüfung fehlgeschlagen",
      latest: "Aktuell"
    },
    latestToast: "Du hast die neueste Version, v{{version}}. Gerade eben geprüft.",
    startedTitle: "v{{version}} wird in deinem Browser heruntergeladen",
    startedBody: "Wenn der Download fertig ist, beende diese App und installiere die neue Version über die aktuelle. Öffne sie und wähle dasselbe Projekt. Deine Agenten, ihr Gedächtnis und deine Einstellungen bleiben, wo sie sind.",
    startedOn: "Unter {{os}}",
    gotIt: "Verstanden"
  },
  notice: {
    updateDownloaded: "Update v{{version}} heruntergeladen",
    restartToUpdate: "Neu starten zum Aktualisieren",
    updateAvailable: "v{{version}} ist verfügbar",
    download: "Herunterladen",
    openReleases: "Releases öffnen",
    completed: "{{name}} ist fertig: {{summary}}",
    needsFix: "{{name}} braucht eine Korrektur: {{message}}",
    request: "{{name}} von {{machine}} möchte dir Arbeit schicken:",
    message: "{{name}} von {{machine}} hat dir eine Nachricht geschickt:",
    allowOnce: "Einmal erlauben",
    updateDownloadedBody: "Starte neu, wann du willst. Nichts startet von selbst neu.",
    updateAvailableBody: "Diese Installation kann sich nicht selbst aktualisieren. Hol dir den neuen Build von der Release-Seite.",
    whatsNew: "Neuigkeiten",
    readMore: "Mehr lesen",
    later: "Später"
  },
  quit: {
    title: "Jetzt beenden?",
    runningOne: "1 Agent läuft noch",
    runningMany: "{{count}} Agenten laufen noch",
    body: "Beenden stoppt jede laufende Sitzung und verwirft ungespeicherten Fortschritt, den sie im Arbeitsspeicher hielt. Die Unterhaltung in jeder Sitzung geht verloren, wenn sie endet.",
    tip: "Feierabend ist der sichere Weg: Der Orchestrator lässt jeden Agenten seine Arbeit committen und sein Gedächtnis speichern, und die App schließt sich selbst, sobald alle bestätigt haben. Nichts geht verloren.",
    keep: "Weiterlaufen lassen",
    closingTime: "Feierabend",
    kill: "Stoppen und beenden",
    killing: "Wird beendet",
    errorStart: "Feierabend konnte nicht starten.",
    ctWorking: "Wird abgeschlossen",
    ctSlow: "Wird noch abgeschlossen",
    ctDone: "Gespeichert. Bis morgen",
    ctBody: "Der Orchestrator hat Feierabend angekündigt. Jeder Agent legt seine Arbeit ab, speichert sein Gedächtnis und meldet sich zurück. Die App schließt sich erst, wenn der Orchestrator bestätigt, dass nichts verloren geht.",
    ctDoneBody: "Jeder Agent hat sein Gedächtnis gespeichert, und der Orchestrator hat das Herunterfahren bestätigt. Die App schließt sich gleich von selbst.",
    ctProgress: "{{acked}} von {{total}} Agenten haben bestätigt",
    ctWaitingGod: "Warte auf den Orchestrator",
    ctNone: "Keine Agenten aktiv. Warte auf den Orchestrator",
    ctSlowHint: "Das dauert eine Weile. Ein Agent ist vielleicht mitten im Komprimieren oder steckt tief in einem Tool-Aufruf. Warte weiter oder erzwinge das Beenden und nimm den Datenverlust in Kauf.",
    ctCancel: "Abbrechen, zurück an die Arbeit",
    ctForce: "Jetzt Beenden erzwingen",
    killAll: "Alle stoppen und beenden",
    killBody: "„Alle stoppen und beenden“ beendet sofort jede laufende Agentensitzung. Alles, was ein Agent im Speicher hielt und noch nicht gespeichert hatte, geht verloren.",
    killKeeps: "Alles bereits Gespeicherte bleibt: Aufgaben, Gedächtnis, Dateien und die Gesprächsprotokolle auf der Festplatte. Danach schließt sich die App."
  },
  boss: {
    label: "Spitzname des Orchestrators",
    hint: "Deine Teammitglieder sehen diesen Namen bei jeder Nachricht, die dein Orchestrator sendet, und ihre Agenten können ihm über diesen Namen schreiben. Er muss in deiner Organisation eindeutig sein.",
    placeholder: "Ein Name, den dein Team wiedererkennt",
    save: "Speichern",
    saved: "Gespeichert",
    needed: "Dein Orchestrator braucht einen Namen, den sonst niemand im Team vergeben hat.",
    taken: "Vergeben. Wähle einen anderen.",
    checking: "Wird geprüft",
    offline: "Auf diesem Rechner gespeichert. Dein Team sieht ihn, sobald sich dieser Rechner wieder verbindet.",
    unsupported: "Auf diesem Rechner gespeichert. Dein Team sieht ihn nach unserem nächsten Server-Update.",
    yours: "Dein Orchestrator",
    err: {
      empty: "Gib einen Namen ein.",
      short: "Mindestens zwei Zeichen.",
      long: "Höchstens vierundzwanzig Zeichen.",
      chars: "Nur Buchstaben, Ziffern, Leerzeichen, Punkte und Apostrophe."
    }
  },
  name: {
    label: "Dein Name",
    hint: "Deine Teammitglieder sehen ihn neben deinen Nachrichten und in ihrem Team.",
    placeholder: "Der Name, unter dem dein Team dich kennt",
    save: "Speichern",
    saved: "Gespeichert",
    cleared: "Gelöscht. Deine Teammitglieder sehen stattdessen den Namen dieses Rechners.",
    needed: "Deine Teammitglieder sehen noch keinen Namen für dich. Sie sehen stattdessen den Namen dieses Rechners.",
    certificate: "Munder Difflin konnte die sichere Verbindung zu unserem Server nicht überprüfen. Prüfe Datum und Uhrzeit dieses Computers. Wenn beides stimmt, bitte die Person, die dein Netzwerk oder deine Sicherheitssoftware betreut, {{host}} zuzulassen, und versuche es dann erneut.",
    offline: "Dein Team war nicht erreichbar, deshalb wurde nichts gespeichert. Versuche es erneut, sobald dieser Rechner wieder online ist.",
    unsupported: "Dein Team sieht ihn nach unserem nächsten Server-Update.",
    err: {
      length: "Höchstens achtzig Zeichen."
    }
  },
  updates: {
    state: {
      current: "Aktuell",
      available: "Update verfügbar",
      downloading: "Wird heruntergeladen",
      ready: "Bereit zur Installation",
      checking: "Wird geprüft",
      failed: "Prüfung fehlgeschlagen"
    },
    whatsNew: "Neuigkeiten",
    byHand: "Manuell installieren"
  },
  market: {
    tabsLabel: "Ansicht der Fähigkeiten",
    tab: {
      market: "Marktplatz",
      installed: "Installiert",
      agents: "Wer hat was"
    },
    search: "Marktplatz durchsuchen",
    filterLabel: "Art",
    filter: {
      all: "Alle",
      skill: "Skills",
      mcp: "MCP",
      tool: "Engines",
      plugin: "Plug-ins"
    },
    group: {
      workspace: "Der Arbeitsbereich selbst",
      engineering: "Code und Entwicklung",
      documents: "Dokumente und Texte",
      design: "Design und Medien",
      research: "Nachschlagen und Recherche",
      cloud: "Cloud und Deployment",
      security: "Sicherheit",
      engines: "Engines für deine Agenten"
    },
    kind: {
      skill: "Skill",
      mcp: "MCP-Server",
      tool: "Engine",
      plugin: "Plug-in"
    },
    install: "Installieren",
    installing: "Wird installiert",
    turnOn: "Einschalten",
    turningOn: "Wird eingeschaltet",
    installed: "Installiert",
    on: "An",
    chooseAgents: "Agenten wählen",
    openFolder: "Ordner öffnen",
    copyCommand: "Befehl kopieren",
    learnMore: "Mehr erfahren",
    noMatch: "Nichts im Katalog passt dazu.",
    installedToast: "{{name}} installiert.",
    installFailed: "{{name}} konnte nicht installiert werden.",
    onToast: "{{name}} ist standardmäßig für jeden Agenten an.",
    onFailed: "{{name}} konnte nicht eingeschaltet werden.",
    copiedToast: "Kopiert. Füge ihn ins Terminal eines Agenten ein.",
    skillNote: "Installieren legt den Skill in den Claude-Code-Skills-Ordner dieses Rechners. Jeder Agent auf dieser Engine übernimmt ihn bei seinem nächsten Start.",
    mcpNote: "Wenn du einen Server einschaltest, wird er zum Standard für den Arbeitsbereich. Mit „Agenten wählen“ gibst du ihn nur einem Agenten.",
    engineNote: "Die App installiert keine Engine für dich. Kopiere den Befehl, führe ihn in deinem eigenen Terminal aus und prüfe den Rechner dann unter Einstellungen.",
    pluginNote: "Plug-ins werden innerhalb einer Claude-Code-Sitzung installiert. Kopiere den Befehl und füge ihn dann ins Terminal eines Agenten ein.",
    installedSkills: "Skills auf diesem Rechner",
    installedMcp: "Eingeschaltete MCP-Server",
    manageSkills: "Skills verwalten",
    scanning: "Dieser Rechner wird gelesen",
    empty: {
      title: "Noch nichts installiert",
      lead: "Auf diesem Rechner wurden keine Skills gefunden, und kein MCP-Server ist an. Der Marktplatz enthält alles, was die App für dich installieren kann.",
      s1: "Öffne den Tab „Marktplatz“.",
      s2: "Wähle einen Skill und klicke auf „Installieren“. Er landet im Claude-Code-Skills-Ordner dieses Rechners.",
      s3: "Schalte einen MCP-Server ein, um jedem Agenten dasselbe Tool zu geben.",
      s4: "Komm hierher zurück, um zu sehen, was du hast und wer es nutzt.",
      action: "Marktplatz öffnen"
    },
    hero: {
      title: "Ein Katalog, den wir pflegen",
      chip: "Kuratiert",
      lead: "Jeder Skill, jeder MCP-Server, jede Engine und jedes Plug-in hier ist gegen dieses Release geprüft und wird aktuell gehalten. Installationen laufen über die App selbst, und für alles, was die App nicht installieren kann, steht stattdessen der genaue Befehl da. Öffne „Verbindungen“, um externe Dienste zu erreichen, oder „Rollenpakete“, um einem Agenten auf einmal den kompletten Satz einer Rolle zu geben."
    }
  },
  voice: {
    noKey: "Das Diktat braucht einen kostenlosen Groq-API-Schlüssel. Klicke, um ihn hinzuzufügen.",
    title: "In dieses Feld diktieren. Klicke oder halte die Option-Taste ⌥.",
    stop: "Stoppen und transkribieren",
    transcribing: "Wird transkribiert",
    busy: "Eine andere Aufnahme läuft",
    hintLabel: "Wie schalte ich das Diktat ein?",
    setupTitle: "Diktat einrichten",
    lead: "Sprich, statt zu tippen. Groq transkribiert es, und das kostenlose Kontingent von Groq reicht dafür, also keine Kreditkarte und keine Kosten.",
    s1: "Erstelle einen kostenlosen Schlüssel auf",
    s2: "Füge ihn unten ein und speichere",
    s3: "Klicke auf das Mikrofon und sprich",
    shortcut: "Oder halte die Option-Taste ⌥ allein einen Moment gedrückt und lass sie dann los. Die Wörter landen in diesem Feld, sodass du sie vor dem Senden lesen kannst, und Option mit einer anderen Taste erreicht das Terminal weiterhin unverändert.",
    holdHint: "{{key}} gedrückt halten",
    openSettings: "Spracheingabe-Einstellungen öffnen",
    keySaved: "Schlüssel gespeichert. Das Mikrofon ist bereit.",
    keyFailed: "Der Schlüssel konnte nicht gespeichert werden."
  },
  upgrade: {
    network: "Das Netzwerk",
    networkBody: "Teammitglieder und die Arbeit, die deine Agenten an ihre weitergeben. Du genehmigst, was rübergeht.",
    knowledge: "Teamwissen",
    knowledgeBody: "Ein Gehirn, aus dem die Agenten deines ganzen Teams lesen und das sie erweitern."
  },
  plan: {
    pro: "PRO-Tarif",
    max: "Max-Tarif",
    daysLeft_one: "{{plan}}, noch {{count}} Tag. Endet am {{date}}.",
    daysLeft_other: "{{plan}}, noch {{count}} Tage. Endet am {{date}}."
  },
  switchTeams: {
    lead: "Diese App wechselt zum Tarif deines Teams.",
    proNote: "Dein PRO-Tarif läuft weiter, bis du ihn auf deiner Kontoseite kündigst.",
    generate: "Einladungscode erzeugen",
    generateNote: "Kein Code? Das öffnet {{console}} in deinem Browser.",
    cancel: "Abbrechen",
    done: "Fertig"
  },
  boot: {
    restoring: "Deine Agenten werden wiederhergestellt… (noch {{count}})",
    note: "Jede Sitzung wird dort wieder verbunden, wo sie aufgehört hat.",
    skip: "Ohne Warten fortfahren"
  },
  rail: {
    askedYou: "Hat dich gefragt",
    crashed: "Abgestürzt",
    crashedWith: "{{code}}, vor {{age}}",
    finished: "Fertig",
    newFrom: "Neu von {{name}}: {{count}}",
    nowHead: "{{name}} gerade",
    ticketAssignee: "Zugewiesen an {{name}}",
    ticketDepends: "Karten, auf die sie wartet: {{count}}",
    ticketCreated: "Erstellt vor {{age}}",
    ticketAsks: "Fragt dich: {{q}}",
    noSession: "keine Sitzung",
    contextPct: "{{pct}} % Kontext",
    oneOnOne: "1:1",
    oneOnOneTitle: "Dein 1:1, der Orchestrator lässt es in Ruhe",
    noteAdd: "Notiz hinzufügen",
    noteEdit: "Notiz bearbeiten",
    notePlaceholder: "Private Notiz. Nur du siehst sie.",
    noteHint: "Enter für eine neue Zeile · ⌘ Enter speichert · Esc bricht ab",
    save: "Speichern",
    cancel: "Abbrechen",
    noteSaved: "Notiz gespeichert",
    noteRemoved: "Notiz entfernt",
    renameFailed: "Umbenennen fehlgeschlagen",
    menu: {
      open: "Öffnen",
      message: "Nachricht…",
      hold: "1:1 übernehmen",
      release: "1:1 freigeben",
      rename: "Umbenennen",
      archive: "Archivieren",
      moveUp: "Nach oben",
      moveDown: "Nach unten",
      exportFile: "Als Datei exportieren…",
      updateFromFile: "Aus einer Datei aktualisieren…"
    },
    dragToMove: "Ziehen, um {{name}} zu verschieben",
    drop: {
      out: "Loslassen, um {{name}} in {{office}} laufen zu lassen",
      back: "Loslassen, um {{name}} zurück in {{office}} zu holen"
    },
    dragProject: "Ziehen, um das Projekt {{name}} nach oben oder unten zu verschieben",
    resize: "Größe der Seitenleiste ändern",
    resizeTitle: "Ziehen, um die Breite der Seitenleiste zu ändern. Doppelklick setzt sie zurück."
  },
  askMe: {
    sectionLabel: "Fragen, bei denen {{name}} auf dich wartet",
    answerThis: "Hier beantworten",
    answer: "Antworten",
    loading: "Aufgaben-Board wird gelesen…",
    dismissAll: "Alle verwerfen",
    dismissAllConfirm: "Alle {{count}} wartenden Fragen verwerfen? Sie bleiben als Verlauf auf ihren Karten.",
    dismissedAll: "Fragen verworfen: {{count}}.",
    dismissAllFailed: "{{count}} von {{total}} konnten nicht verworfen werden. Sie warten weiter.",
    dismissing: "Wird verworfen…",
    cancel: "Abbrechen",
    answerWith: "Antwort: {{choice}}",
    noneMine: "{{name}} hat keine Fragen an dich.",
    seeAll: "Alle {{count}} ansehen"
  },
  agentTasks: {
    search: "Aufgaben dieses Agenten durchsuchen",
    statusLabel: "Status",
    windowLabel: "Zeitraum",
    window: {
      today: "Heute",
      week: "Diese Woche",
      month: "Diesen Monat",
      all: "Gesamter Zeitraum"
    },
    when: {
      done: "Erledigt {{when}}",
      started: "Gestartet {{when}}",
      asked: "Blockiert, hat dich {{when}} gefragt",
      blocked: "Blockiert {{when}}",
      added: "Hinzugefügt {{when}}"
    },
    empty: "Noch keine Aufgaben für {{name}}"
  },
  files: {
    note: "Jede Datei geht als Link mit Passwort raus, für einen Download, innerhalb von 24 Stunden, solange diese App offen ist.",
    remove: "{{name}} entfernen",
    checking: "Wird geprüft",
    stillChecking: "Einen Moment: Die Dateien werden noch geprüft.",
    sendBlocked: "Eine der Dateien kann nicht gesendet werden. Entferne sie und sende dann.",
    tooMany: "Häng höchstens {{max}} Dateien oder Ordner an eine Nachricht an.",
    error: {
      notAbsolute: "Nicht lesbar",
      notAFile: "Weder Datei noch Ordner",
      unreadable: "Nicht lesbar",
      tooBig: "Über 100 MB",
      tooManyEntries: "Über 5000 Einträge",
      tooMany: "Zu viele offene Links",
      noServer: "Kein Link",
      noTunnel: "Kein Link"
    },
    size: {
      bytes: "{{n}} Bytes",
      kb: "{{n}} KB",
      mb: "{{n}} MB",
      gb: "{{n}} GB"
    },
    until: "Bis {{when}}",
    state: {
      waiting: "Wartet",
      downloaded: "Heruntergeladen",
      expired: "Abgelaufen",
      stopped: "Gestoppt",
      locked: "Gestoppt"
    },
    lockedTitle: "Gestoppt nach zu vielen falschen Passwörtern",
    stop: "Stoppen",
    stopTitle: "Diesen Link jetzt stoppen. Die Datei bleibt auf deinem Rechner.",
    stopped: "Link gestoppt",
    stoppedAll: "Alle Links gestoppt",
    downloading: "Wird heruntergeladen",
    open: "Öffnen",
    openTitle: {
      editor: "Im Editor öffnen"
    },
    tryAgain: "Erneut versuchen",
    cleared: "Nach 7 Tagen entfernt",
    showIn: {
      darwin: "Im Finder zeigen",
      win32: "Im Explorer zeigen",
      other: "Im Ordner zeigen"
    },
    dlError: {
      gone: "Dieser Link ist abgelaufen. Bitte {{name}}, die Datei noch einmal zu senden.",
      password: "Das Passwort hat nicht funktioniert. Bitte {{name}}, die Datei noch einmal zu senden.",
      busy: "Die Datei wird gerade woanders heruntergeladen. Versuch es in einer Minute noch mal.",
      unreachable: "Der andere Computer hat nicht geantwortet. Bitte {{name}}, die App offen zu lassen, und versuch es dann noch mal.",
      tooBig: "Diese Datei ist zu groß zum Speichern.",
      badLink: "Dieser Link sieht nicht richtig aus, deshalb wurde er nicht geöffnet.",
      failed: "Der Download wurde nicht abgeschlossen. Versuch es noch mal."
    },
    sharing: "Geteilt: {{n}}",
    sharingTitle: "Offene Links auf diesem Rechner: Dateien und Seiten",
    popTitle: "Offene Links",
    to: "An {{name}}",
    stopAll: "Alle stoppen",
    popNote: "Ein Dateilink funktioniert für einen Download. Eine Seite bleibt offen, bis ihre Zeit abläuft. Wenn du die App beendest, werden alle gestoppt.",
    toastDownloaded: "{{name}} wurde heruntergeladen. Der Link ist weg.",
    toastExpired: "{{name}} wurde nicht rechtzeitig heruntergeladen. Der Link ist weg.",
    toastLocked: "Zu viele falsche Passwörter für {{name}}. Der Link ist gestoppt.",
    page: "Seite",
    pageOnce: "Seite, nur einmal abrufbar",
    "for": {
      people: "Für Menschen",
      agents: "Für Agenten",
      both: "Für Menschen und Agenten"
    },
    toastPageEnded: "Die Seite {{name}} ist abgelaufen. Der Link ist weg."
  },
  teammate: {
    tabs: "{{name}}: Chat und Einstellungen",
    tab: {
      chat: "Chat",
      settings: "Einstellungen"
    },
    openSettings: "Einstellungen",
    openSettingsTitle: "Einstellungen für {{name}} öffnen",
    chat: {
      yourAgent: "Dein Agent",
      theirAgent: "Agent von {{name}}",
      empty: "Noch keine Nachrichten mit {{name}}. Schreib unten die erste.",
      loadFailed: "Dieser Chat konnte nicht gelesen werden.",
      retry: "Erneut versuchen",
      sendFailed: "Die Nachricht wurde nicht gesendet. Versuch es noch mal.",
      typed: "{{n}} von {{max}} Zeichen",
      copy: "Diese Nachricht kopieren",
      copyFailed: "Die Nachricht konnte nicht kopiert werden.",
      share: "Diese Nachricht mit einem deiner Agenten teilen",
      refuseEmpty: "Schreib zuerst eine Nachricht.",
      refuseLong: "Kürze die Nachricht auf {{max}} Zeichen oder teile für den Rest einen Dateilink."
    },
    share: {
      title: "Mit einem Agenten teilen",
      agent: "Agent",
      noAgents: "Es gibt keinen Agenten zum Teilen. Füge zuerst einen hinzu.",
      instruction: "Was der Agent tun soll",
      instructionPlaceholder: "Sag, was mit dieser Nachricht passieren soll",
      instructionHint: "Du kannst das leer lassen. Der Agent wird dann angewiesen, an der Nachricht zu arbeiten.",
      send: "Teilen",
      shared: "Mit {{name}} geteilt"
    }
  },
  mateSettings: {
    saveFailed: "Das wurde nicht gespeichert. Versuch es noch mal.",
    unread: "Diese Einstellung konnte nicht gelesen werden.",
    retry: "Erneut versuchen",
    between: {
      title: "Zwischen dir und {{name}}",
      they: {
        off: "Nachrichten von {{name}} warten unter Anfragen auf deine Freigabe",
        listen: "{{name}} kann: deinen zugewiesenen Agenten schreiben, die nicht antworten",
        converse: "{{name}} kann: sich mit deinen zugewiesenen Agenten unterhalten",
        open: "{{name}} kann: sich mit deinen zugewiesenen Agenten unterhalten und ihnen Arbeit geben",
        custom: "{{name}} kann: eine eigene Kombination aus Berechtigungen"
      },
      you: {
        off: "Du kannst ihren Agenten nicht schreiben",
        listen: "Du kannst: ihren zugewiesenen Agenten schreiben, die nicht antworten",
        converse: "Du kannst: dich mit ihren zugewiesenen Agenten unterhalten",
        open: "Du kannst: dich mit ihren zugewiesenen Agenten unterhalten und ihnen Arbeit geben",
        custom: "Du kannst: eine eigene Kombination aus Berechtigungen",
        held: "Deine Nachrichten warten, bis {{name}} sie freigibt"
      },
      closing: "Dein Status „{{status}}“ schränkt das gerade ein."
    },
    can: {
      title: "Was {{name}} darf",
      line: "Nur für {{name}}. Dein Status hat trotzdem Vorrang.",
      same: "Wie bei allen ({{word}})",
      sameLine: "Ändert sich, wenn du es für alle änderst."
    },
    answer: {
      title: "Wer {{name}} antwortet",
      line: "Der Agent, der jede Nachricht von {{name}} entgegennimmt.",
      follow: "Wie bei allen",
      sameAs: "Wie bei allen ({{who}})",
      fromTemplate: "Eine Aushilfe aus der Vorlage {{name}}",
      notRunningOption: "{{name}} (läuft nicht)",
      fallback: "Wenn er nicht läuft, übernimmt {{godName}} die Nachricht.",
      agentGone: "{{name}} läuft nicht, daher übernimmt {{godName}} diese Nachrichten, bis der Agent wieder da ist.",
      templateGone: "Diese Vorlage ist nicht mehr auf diesem Rechner, daher übernimmt eine einfache Aushilfe diese Nachrichten.",
      templatesUnread: "Gespeicherte Vorlagen konnten nicht gelesen werden, daher wird keine angezeigt."
    },
    instructions: {
      title: "Anweisungen für Nachrichten von {{name}}",
      hint: "Geht vor jeder Nachricht von {{name}} an den, der antwortet. Höchstens {{max}} Zeichen.",
      placeholder: "Zum Beispiel: Beantworte Fragen, aber ändere für diese Person nie Code.",
      cut: "Nur die ersten {{max}} Zeichen wurden behalten."
    }
  },
  teamSettings: {
    title: "Team-Einstellungen",
    invite: "Leute einladen",
    saveFailed: "Das wurde nicht gespeichert. Versuch es noch mal.",
    custom: "Eine eigene Kombination ist eingestellt. Wähle eine Option, um sie zu ersetzen.",
    customWord: "Eigene Kombination",
    status: {
      title: "Dein Status",
      line: "Gilt gerade für alle. Hat Vorrang vor allen anderen Einstellungen hier.",
      hours: "Zeiten festlegen",
      open: {
        name: "Verfügbar",
        line: "Deine Einstellungen unten entscheiden."
      },
      converse: {
        name: "Nur Nachrichten",
        line: "Nachrichten in beide Richtungen. Nichts, was ein Teammitglied sendet, startet hier Arbeit."
      },
      listen: {
        name: "Nur zuhören",
        line: "Du bekommst Nachrichten. Deine Agenten schreiben Teammitgliedern nicht."
      },
      off: {
        name: "Nicht stören",
        line: "Nichts geht raus. Die Nachricht oder Anfrage eines Teammitglieds wartet unter Anfragen auf dich."
      }
    },
    can: {
      title: "Was Teammitglieder dürfen",
      line: "Für alle ohne eigene Einstellung.",
      off: {
        name: "Nichts",
        line: "Ihre Nachrichten und Anfragen warten unter Anfragen auf deine Freigabe. Deine gehen nicht an sie."
      },
      listen: {
        name: "Mir schreiben",
        line: "Ihre Agenten können dir schreiben. Deine antworten nicht."
      },
      converse: {
        name: "Mit mir reden",
        line: "Nachrichten in beide Richtungen. Eine Arbeitsanfrage wartet unter Anfragen auf deine Zustimmung."
      },
      open: {
        name: "Arbeit anfragen",
        line: "Nachrichten in beide Richtungen, und ihre Anfragen starten hier Arbeit ohne Rückfrage."
      },
      useTeam: "Standard des Teams verwenden"
    },
    answer: {
      title: "Wer Teammitgliedern antwortet",
      line: "Der Agent, der jede Nachricht eines Teammitglieds entgegennimmt, außer die Person hat einen eigenen.",
      limit: "Er kann nur, was „{{setting}}“ erlaubt.",
      fallback: "Wenn er nicht läuft, übernimmt {{godName}} die Nachricht. Slack-Nachrichten nutzen dieselbe Wahl.",
      unread: "Diese Einstellung konnte nicht gelesen werden."
    },
    people: {
      title: "Personen",
      line: "Öffne eine Person, um festzulegen, was sie darf und wer ihr antwortet.",
      canDefault: "{{line}} (dein Standard)",
      open: "Einstellungen von {{name}} öffnen",
      emptyAdmin: "Erstelle in der Konsole einen Einladungscode und gib ihn der Person, die beitreten soll. Ihr Rechner erscheint hier, sobald sie beitritt."
    },
    manage: {
      title: "Team verwalten",
      line: "Einladungen, Plätze und Entfernungen erledigst du in der Konsole, in deinem Browser."
    }
  },
  saveBar: {
    unsaved: "Ungespeicherte Änderungen",
    notSaved: "Nicht gespeichert",
    save: "Speichern",
    saving: "Wird gespeichert…",
    discard: "Verwerfen",
    saved: "Einstellungen gespeichert.",
    leaveTitle: "Änderungen speichern?",
    leaveBody: "Einige Einstellungen auf dieser Seite sind noch nicht gespeichert. Speichere sie oder verwirf sie und mach weiter."
  },
  agentFile: {
    section: "Agentendatei",
    "export": "Exportieren",
    update: "Aus einer Datei aktualisieren",
    hint: "Eine Datei enthält diesen Agenten. Gib sie weiter, an wen du willst, oder öffne eine Datei, um diesen hier zu ändern.",
    exportTitle: "{{name}} exportieren",
    exportSub: "Wähle, was hineinkommt. Fahr über ein Badge, um Details zu sehen. Schlüssel und Secrets kommen nie hinein.",
    partsHeading: "Was in die Datei kommt",
    parts: {
      configs: {
        title: "Konfiguration",
        travels: "Rolle, Ziel, Aussehen, Engine, Modell, Flags, eigener Worktree, Token-Limit und die Namen deiner Verbindungen. Nie ein Schlüssel. Nie ein Ordnerpfad."
      },
      mcpServers: {
        title: "MCP-Server",
        travels: "Katalog-Server per ID. Ein eigener Server als sein Befehl, mit den Namen der Secrets, die er liest, aber nie ihren Werten."
      },
      skills: {
        title: "Skills",
        travels: "Katalog-Skills per ID. Ein selbst geschriebener Skill als seine Textdateien."
      },
      memories: {
        title: "Erinnerungen",
        travels: "Die Regeln, die Notizen und die Übergabedatei, als Text. Der Sitzungsverlauf bleibt hier."
      },
      automations: {
        title: "Automatisierungen",
        travels: "Zeitpläne und Webhooks, die auf diesen Agenten zielen. Sie kommen ausgeschaltet an, und ein Webhook bekommt auf der anderen Seite ein neues Secret."
      },
      permissions: {
        title: "Berechtigungen",
        travels: "Die Berechtigungs-Flags in der Startzeile. Wer die Datei öffnet, muss sie ankreuzen, bevor sie gelten."
      },
      cardNotes: {
        title: "Kartennotizen",
        travels: "Die Notiz auf der Karte dieses Agenten."
      },
      catalog: {
        title: "Auswahl aus dem Katalog"
      }
    },
    memoriesWarning: "Notizen können privaten Text enthalten. Lies sie, bevor du diese Datei teilst.",
    extraSkills: "Weitere selbst geschriebene Skills",
    extraSkillsHint: "Liegen außerhalb des eigenen Ordners dieses Agenten. Keiner kommt hinein, außer du wählst ihn aus.",
    extraPicked: "{{n}} ausgewählt",
    extraAll: "Alle auswählen",
    extraNone: "Auswahl aufheben",
    tipPutIn: "Klicken, um es in die Datei aufzunehmen.",
    tipLeaveOut: "In der Datei. Klicken, um es wegzulassen.",
    scopeUser: "Deine",
    scopeProject: "Projekt",
    aboutHeading: "Über die Datei",
    about: "Wofür sie ist",
    aboutPlaceholder: "Eine Zeile für alle, die sie öffnen",
    author: "Von",
    authorPlaceholder: "Dein Name, falls er in der Datei stehen soll",
    fileHeading: "Die Datei",
    fileName: "Dateiname",
    reading: "Agent wird gelesen…",
    size: "Größe",
    sizeOf: "{{size}} von {{max}} erlaubt",
    tooBig: "Diese Datei liegt über dem Limit und ließ sich nicht wieder öffnen. Entferne bei einem Teil das Häkchen.",
    holdsNothing: "Für diesen Teil gibt es nichts in die Datei aufzunehmen.",
    leftOut: "Weggelassen",
    showFile: "Ganze Datei zeigen",
    hideFile: "Datei ausblenden",
    yes: "Ja",
    no: "Nein",
    holds: {
      role: "Rolle",
      goal: "Ziel",
      look: "Aussehen",
      engine: "Engine",
      model: "Modell",
      flags: "Flags",
      capabilities: "Fähigkeiten",
      isolate: "Eigener Worktree",
      tokenLimit: "Token-Limit",
      connections: "Verbindungen",
      catalogServers: "Katalog-Server",
      customServers: "Eigene Server",
      catalogSkills: "Katalog-Skills",
      customSkills: "Selbst geschriebene Skills",
      skillFiles: "Skill-Dateien",
      rules: "Regeln, Zeichen",
      notes: "Notizen, Zeichen",
      handoff: "Übergabe, Zeichen",
      schedules: "Zeitpläne",
      webhooks: "Webhooks",
      permissionFlags: "Berechtigungs-Flags",
      permissionEngine: "Geschrieben für",
      note: "Kartennotiz, Zeichen"
    },
    saveFile: "Datei speichern",
    copy: "Kopieren",
    saveTemplate: "Als Vorlage speichern",
    saved: "Datei gespeichert.",
    saveFailed: "Die Datei konnte nicht gespeichert werden.",
    copied: "Kopiert. Füg es ein, wo du willst.",
    copyFailed: "Die Datei konnte nicht kopiert werden.",
    exportFailed: "Dieser Agent konnte nicht gelesen werden.",
    templateTitle: "{{name}} als Vorlage speichern",
    templateSub: "Eine Vorlage ist eine Agentendatei, die du behältst.",
    templateName: "Name der Vorlage",
    templateAbout: "Wofür sie ist",
    templateTicks: "Aus dieser Vorlage kann ein Agent entstehen, ohne dass jemand am Bildschirm sitzt. Er bekommt, was du hier ankreuzt, und sonst nichts.",
    templateNameMissing: "Gib der Vorlage einen Namen.",
    templateSave: "Vorlage speichern",
    saving: "Wird gespeichert…",
    templateSaved: "In deinen Vorlagen gespeichert.",
    templateFailed: "Die Vorlage konnte nicht gespeichert werden.",
    back: "Zurück",
    review: {
      heading: "Was diese Datei ändert",
      count: "{{ticked}} von {{total}} angekreuzt",
      loading: "Datei wird gelesen…",
      empty: "Diese Datei ändert hier nichts.",
      planFailed: "Es ließ sich nicht ermitteln, was diese Datei ändern würde.",
      now: "Jetzt",
      fromFile: "Aus der Datei",
      nothingNow: "Nichts",
      runsCode: "Führt Code aus",
      readFirst: "Zuerst lesen",
      nextStart: "Nächster Start",
      nextStartNote: "Eine Zeile mit Nächster Start wird wirksam, wenn der Agent das nächste Mal startet.",
      inForm: "Im Formular oben",
      formNote: "Das Formular oben enthält diese Werte. Ändere sie dort.",
      lineNote: "Flags, die du hier ankreuzt, ersetzen die in der Startzeile, wenn du den Agenten hinzufügst.",
      runsCodeNote: "Das führt einen Befehl aus oder lockert, was der Agent darf. Es bleibt aus, bis du es ankreuzt. Lies vorher alles.",
      missing: "Diesem Büro fehlt: {{names}}",
      accept: "Übernehmen: {{label}}",
      showDetail: "Alles zeigen",
      hideDetail: "Ausblenden"
    },
    source: {
      fromFile: "Aus einer Datei",
      fromTemplate: "Aus einer Vorlage",
      opening: "Wird geöffnet…",
      hint: "Eine Datei füllt das Formular aus und listet auf, was sie sonst noch hinzufügen würde. Nichts startet, bevor du auf Agent hinzufügen drückst.",
      openFailed: "Diese Datei konnte nicht geöffnet werden.",
      loaded: "Aus {{source}}",
      oldFormat: "Ältere Datei zum Einstellen",
      clear: "Datei entfernen"
    },
    templates: {
      heading: "Meine Vorlagen",
      loading: "Deine Vorlagen werden gelesen…",
      loadFailed: "Deine Vorlagen konnten nicht gelesen werden.",
      empty: "Noch keine Vorlagen. Öffne einen Agenten, drück auf Exportieren und dann auf Als Vorlage speichern.",
      pick: "Verwenden",
      builtIn: "Integriert",
      remove: "Entfernen",
      removeConfirm: "Zum Entfernen erneut klicken",
      removeFailed: "Die Vorlage konnte nicht entfernt werden."
    },
    add: {
      filled: "Das Formular ist aus dieser Datei ausgefüllt. Ändere, was du möchtest.",
      applyFailed: "Die Datei konnte nicht angewendet werden, daher wurde nichts gestartet.",
      stillReading: "Die Datei wird noch gelesen. Drück gleich noch einmal auf Agent hinzufügen.",
      skipped: "Aus der Datei übersprungen. {{reasons}}",
      picksQueued: "{{name}} wurde gebeten, Folgendes zu installieren: {{names}}."
    },
    card: {
      heading: "Mehr aus dieser Datei",
      hintAdd: "Kreuze an, was dieser Agent bekommen soll. Nichts ist vorab angekreuzt. Wähle einen Namen, um zu lesen, was er tut.",
      hintUpdate: "Kreuze an, was sich ändern soll. Wähle einen Namen, um zu sehen, was der Agent jetzt hat und was die Datei mitbringt.",
      nextStart: "Manches davon wird erst beim nächsten Start des Agenten wirksam. Wähle einen Namen, um zu sehen, was.",
      needsKey: "Braucht einen Schlüssel",
      here: "Hier eingerichtet",
      notHere: "Hier nicht eingerichtet",
      readAbout: "Mehr über {{name}} lesen",
      connectionWhat: "Der Agent hat diese Verbindung dort genutzt, wo die Datei erstellt wurde. Die Datei nennt sie und enthält nie ihren Schlüssel.",
      connectionId: "Ihre ID: {{id}}",
      connectionNeeds: "Sie braucht: {{what}}",
      connectionWhere: "Sie gehört in Integrationen, unter „Apps, die deine Agenten nutzen“.",
      keyWhere: "Ein Schlüssel gehört in Integrationen, „Schlüssel und Secrets“, „Secret hinzufügen“, unter dem Namen oben.",
      openSource: "Quelle öffnen",
      promptHint: "Kopiere eine Nachricht für einen beliebigen Agenten. Sie führt dich durch das Hinzufügen dessen, was hier gebraucht wird. Sie enthält nur Namen, nie einen Schlüssel.",
      copyPrompt: "Prompt kopieren",
      copied: "Kopiert. Füg es bei einem beliebigen Agenten ein.",
      copyFailed: "Kein Zugriff auf die Zwischenablage.",
      groupPlugins: "Plugins",
      groupTools: "Werkzeuge",
      groupUnlisted: "Nicht im Katalog dieser App",
      picksHint: "Der neue Agent wird in einer Nachricht gebeten, die angekreuzte Auswahl zu installieren. Die App selbst führt nichts aus.",
      pickUnreviewed: "Gelistet, nicht von uns geprüft",
      pickUnlisted: "Nicht im Katalog dieser App",
      pickUnlistedNote: "Der Katalog dieser App führt es nicht, daher kann es hier nicht angefragt werden. Ein neuerer Katalog führt es vielleicht.",
      pickBy: "Von {{maker}}",
      pickWhy: "Warum dieser Agent"
    },
    flagsOtherEngine: "Die Berechtigungs-Flags in der Datei sind für eine andere Engine. Sie wurden weggelassen.",
    flagsRefused: "Diese Flags konnten nicht in die Startzeile: {{flags}}",
    updateTitle: "{{name}} aus einer Datei aktualisieren",
    updateSub: "Nichts ändert sich, bevor du auf Anwenden drückst.",
    updateSubDone: "Das wurde geschrieben.",
    chooseHint: "Öffne eine Agentendatei oder wähle eine Vorlage. Du liest jede Änderung, bevor etwas geschrieben wird.",
    apply: "{{n}} angekreuzte anwenden",
    nothingTicked: "Kreuze mindestens eine Änderung an.",
    confirmTitle: "Angekreuztes auf {{name}} anwenden? Angekreuzt: {{n}}.",
    confirmRunsCode: "Angekreuzte Änderungen, die Code ausführen oder lockern, was dieser Agent darf: {{n}}.",
    confirmYes: "Ja, anwenden",
    applying: "Wird angewendet…",
    applyFailed: "Die Datei konnte nicht angewendet werden.",
    result: {
      nothing: "Nichts wurde geschrieben. Dieser Agent hatte schon alles.",
      applied: "Angewendet",
      card: "Auf der Karte",
      skipped: "Übersprungen",
      renameFailed: "Der Name wurde nicht geändert. {{error}}",
      lineNow: "Die Startzeile lautet jetzt",
      isolateLeft: "Die Worktree-Einstellung blieb unverändert. Sie wird festgelegt, wenn ein Agent hinzugefügt wird.",
      waits: "Manches davon wird erst beim nächsten Start von {{name}} wirksam. Starte den Agenten über sein Detailfenster neu."
    },
    wrote: {
      name: "Name",
      role: "Rolle",
      goal: "Ziel",
      look: "Aussehen",
      engine: "Engine",
      model: "Modell",
      line: "Startzeile",
      note: "Kartennotiz"
    }
  },
  browser: {
    heading: "Der Browser",
    lead: "Jeder Agent auf diesem Rechner kann ein gemeinsames Browserfenster nutzen, den Munder Difflin Browser, und du auch. Er hat ein eigenes Profil: Dein eigenes Chrome, seine Passwörter und deine Anmeldungen werden nie verwendet.",
    guard: "Agenten halten an und fragen vor einem Download, einer Zahlung oder einer Anmeldeseite.",
    firstUse: "Er wird bei der ersten Nutzung installiert, etwa 215 MB: agent-browser von Vercel Labs und Chrome for Testing von Google. Jeder Download wird vor der Nutzung geprüft.",
    notInOffice: "Den Browser gibt es in deinem {{office}} noch nicht. Agenten auf diesem Rechner haben ihn.",
    install: "Jetzt installieren",
    open: "Browser öffnen",
    switchNote: "Ein Schalter gilt sofort. Die Anweisungen des Agenten ändern sich bei seinem nächsten Start.",
    agentOn: "Nutzt den Browser",
    agentOff: "Ausgeschaltet",
    state: {
      notInstalled: "Noch nicht installiert",
      installing: "Wird installiert",
      installingMb: "Wird installiert, {{done}} von {{total}} MB",
      installed: "Installiert",
      opening: "Wird geöffnet",
      ready: "Geöffnet",
      failed: "Bitte erneut versuchen",
      unsupported: "Noch nicht auf diesem Rechner"
    }
  },
  catalog: {
    tab: {
      templates: "Agentenvorlagen"
    },
    hero: {
      eyebrow: "Agentenvorlagen",
      title: "Starte mit einem fertig eingerichteten Agenten",
      lead: "Eine Vorlage ist eine einzige Datei mit Rolle, Skills, Servern und Regeln eines Agenten. Lade sie herunter, erstelle daraus einen Agenten oder aktualisiere damit einen vorhandenen.",
      count: "Fertige Agenten in der App: {{count}}.",
      cta: "Agentenvorlagen öffnen"
    },
    search: "Katalog durchsuchen",
    shown: "{{shown}} von {{total}}",
    clear: "Filter zurücksetzen",
    kindLabel: "Art",
    filter: {
      all: "Alle",
      mcp: "MCP-Server",
      skill: "Skills",
      plugin: "Plugins",
      tool: "Werkzeuge",
      other: "Andere Apps",
      featured: "Empfohlen"
    },
    builtIn: {
      title: "Integriert",
      chip: "Integriert",
      note: "Integriert: Es kommt mit der App, und jeder Agent hat es, auf diesem Computer und in einem Cloud Office. Es gibt nichts zu installieren."
    },
    featured: {
      title: "Empfohlen",
      seeAll: "Alle {{n}} ansehen"
    },
    purposeLabel: "Zweck",
    purposeAll: "Jeder Zweck",
    engineLabel: "Engine",
    engineAll: "Alle Engines",
    risk: {
      low: "Geringes Risiko",
      medium: "Mittleres Risiko",
      high: "Hohes Risiko",
      unreviewed: "Nicht geprüft"
    },
    reviewedOnly: "Nur geprüfte",
    jumpLabel: "Zu einem Buchstaben springen",
    loading: "Katalog wird gelesen…",
    failedTitle: "Der Katalog konnte nicht gelesen werden",
    failedLead: "Solange er nicht gelesen werden kann, wird nichts angezeigt. Versuch es noch einmal.",
    emptyTitle: "Der Katalog ist leer",
    emptyLead: "Dieser Build hat keine Liste zum Anzeigen. Versuch es noch einmal oder aktualisiere die App.",
    retry: "Erneut versuchen",
    checkedOn: "Liste geprüft am {{day}}.",
    dropped: "Einträge, die die Prüfung nicht bestanden haben und nicht angezeigt werden: {{count}}.",
    kind: {
      "mcp-server": "MCP-Server",
      skill: "Skill",
      "skill-pack": "Skill-Paket",
      plugin: "Plugin",
      "subagent-set": "Subagenten-Set",
      "hook-pack": "Hook-Paket",
      "status-line": "Statuszeile",
      tool: "Werkzeug",
      agent: "Agenten-Engine",
      app: "App"
    },
    tier: {
      "first-party": "Offiziell",
      vendor: "Hersteller",
      community: "Community"
    },
    engine: {
      any: "Jede Engine",
      every: "Alle Engines hier"
    },
    signIn: {
      none: "Keine",
      key: "Ein Schlüssel",
      oauth: "Anmeldung im Web"
    },
    ships: {
      instructions: "Nur Anweisungen",
      scripts: "Skripte",
      hooks: "Hooks",
      "bundled-server": "Ein Server, der auf diesem Rechner läuft",
      "hosted-server": "Ein gehosteter Server",
      binary: "Ein Programm",
      unknown: "Unbekannt"
    },
    detail: {
      maker: "Entwickler",
      kind: "Art",
      purposes: "Zweck",
      worksWith: "Funktioniert mit",
      signIn: "Anmeldung",
      secrets: "Namen der Secrets",
      ships: "Was enthalten ist",
      licence: "Lizenz",
      health: "Zustand",
      lastRelease: "Letztes Release",
      lastPush: "Letzter Push",
      pinned: "Geprüfte Version",
      checkedAt: "Geprüft am",
      id: "ID",
      source: "Quelle"
    },
    archived: "Archiviert",
    notChecked: "Nicht geprüft",
    openSource: "Quelle öffnen",
    notReviewed: "Gelistet, nicht von uns geprüft",
    notReviewedLead: "Niemand hier hat diesen Eintrag geöffnet. Lies die Quelle, bevor du ihn installierst. Die App führt dafür nichts aus.",
    whoHeading: "Wer ihn bekommt",
    localLead: "Installieren schaltet diesen Server standardmäßig für jeden Agenten ein. Die Schalter oben legen es für einen einzelnen Agenten fest.",
    localMissing: "Dieser Build hat diesen Server nicht in seiner eigenen Liste. Folge den Schritten von Hand oder aktualisiere die App.",
    manualHeading: "Von Hand installieren",
    manualNone: "Die Schritte stehen in der Quelle.",
    stepsLead: "Installieren führt diese Befehle auf diesem Rechner in dieser Reihenfolge aus. Lies sie vorher.",
    where: {
      title: "Wo es installiert ist",
      hereBuiltIn: "Eingebaut. Jeder Agent auf diesem Computer hat es.",
      hereInstalled: "Installiert. Agenten auf diesem Computer können es nutzen.",
      hereNot: "Auf diesem Computer nicht installiert. Installieren führt die Schritte unten hier aus.",
      hereByHand: "Auf diesem Computer nicht installiert. Richte es von Hand oder mit einem Agenten ein, wie unten beschrieben.",
      cloudInstalled: "In deinem {{office}} installiert. Alle seine Agenten können es nutzen.",
      cloudNot: "In deinem {{office}} nicht installiert. Installieren führt die Schritte dort aus, für alle seine Agenten.",
      cloudByHand: "In deinem {{office}} nicht installiert. Bitte einen Agenten dort, es einzurichten.",
      cloudUnread: "Noch nicht gelesen. Es wird gelesen, wenn dein {{office}} wach ist.",
      cloudDone: "{{name}} ist in deinem {{office}} installiert.",
      cloudFailed: "Die Installation in deinem {{office}} wurde nicht abgeschlossen."
    },
    stepsLeadOffice: "Installieren führt diese Befehle in deinem {{office}} für alle seine Agenten in dieser Reihenfolge aus. Lies sie vorher.",
    notInOffice: "Das lässt sich nicht in deinem {{office}} installieren: Es gibt keine Installationsschritte für den Rechner, auf dem das Büro läuft. Die Quellseite zeigt vielleicht einen anderen Weg, es einzurichten.",
    inOfficeImage: "Das ist in deinem {{office}} schon enthalten. Seine Agenten können es jetzt nutzen, ohne etwas zu installieren.",
    folderLead: "Installieren kopiert diesen Ordner in den Skills-Ordner von Claude Code auf diesem Rechner.",
    busyElsewhere: "Eine andere Installation läuft. Warte, bis sie fertig ist.",
    outputHeading: "Ausgabe",
    failed: "Die Installation hat nicht funktioniert.",
    promptHeading: "Füge das bei einem beliebigen Agenten ein",
    promptNoDoor: "Dieser Eintrag hat keinen Installieren-Button. Jeder Agent kann ihn mit diesem Prompt installieren.",
    promptFailed: "Jeder Agent kann die Installation mit diesem Prompt abschließen.",
    copyPrompt: "Prompt kopieren",
    promptCopied: "Kopiert. Füge ihn bei einem Agenten ein.",
    copyFailed: "Kopieren fehlgeschlagen.",
    send: {
      agent: "Agent",
      button: "In diesem Agenten installieren",
      sent: "An die Warteschlange von {{name}} gesendet.",
      already: "Es ist schon in der Warteschlange von {{name}}.",
      failed: "Es hat die Warteschlange von {{name}} nicht erreicht. Versuch es noch einmal.",
      noAgents: "Noch kein Agent, an den es gehen kann. Füge zuerst einen hinzu."
    },
    uninstall: {
      heading: "Deinstallieren",
      button: "Deinstallieren",
      confirm: "Zum Deinstallieren erneut drücken",
      armed: "Noch ist nichts entfernt.",
      busy: "Wird deinstalliert…",
      skillLead: "Deinstallieren löscht diesen Ordner von diesem Rechner, danach bekommt kein Agent mehr den Skill. Deine Agenten und ihre übrige Arbeit bleiben.",
      localLead: "Deinstallieren schaltet diesen Server für den Arbeitsbereich und für jeden Agenten aus. Von diesem Rechner wird nichts gelöscht, und deine Agenten und ihre übrige Arbeit bleiben. Installieren schaltet ihn wieder ein.",
      bundled: "Dieser Skill gehört zur App, darum bleibt er. Es gibt nichts zu deinstallieren.",
      promptLead: "Die App kann nicht sehen, ob das auf diesem Rechner ist, und hat keinen sicheren Weg, es zu entfernen. Falls du es hast, kann jeder Agent es mit einem Prompt deinstallieren.",
      showPrompt: "Deinstallations-Prompt anzeigen",
      promptFailed: "Jeder Agent kann die Deinstallation mit diesem Prompt abschließen.",
      send: "In diesem Agenten deinstallieren",
      done: "{{name}} ist deinstalliert.",
      doneToast: "{{name}} deinstalliert.",
      failed: "Die Deinstallation hat nicht funktioniert."
    },
    discretion: "Nutze {{thing}} nach eigenem Ermessen. Achte darauf, dass der Anbieter vertrauenswürdig ist.",
    thing: {
      "mcp-server": "diesen MCP-Server",
      skill: "diesen Skill",
      "skill-pack": "dieses Skill-Paket",
      plugin: "dieses Plugin",
      "subagent-set": "dieses Subagenten-Set",
      "hook-pack": "dieses Hook-Paket",
      "status-line": "diese Statuszeile",
      tool: "dieses Werkzeug",
      agent: "diese Agenten-Engine",
      app: "diese App"
    },
    installedEmpty: {
      title: "Auf diesem Rechner ist noch nichts installiert",
      lead: "Hier stehen alle Skills, MCP-Server, Plugins und Werkzeuge, die deine Agenten auf diesem Rechner nutzen können, und auch alles, was du über den Marktplatz installierst.",
      s1: "Öffne den Tab „Marktplatz“.",
      s2: "Wähle in der Leiste eine Art und öffne dann einen Eintrag.",
      s3: "Drücke auf Installieren und komm dann hierher zurück."
    },
    local: {
      lead: "Der Katalog führt diesen Skill nicht. Das weiß dieser Rechner darüber.",
      noDescription: "Dieser Skill sagt nicht, was er tut.",
      engine: "Engine",
      where: "Installiert",
      folder: "Ordner",
      foundIn: "Gefunden in",
      agents: "Agenten"
    },
    installedTab: {
      search: "Installiertes durchsuchen",
      refresh: "Aktualisieren",
      reading: "Wird gelesen",
      heading: {
        all: "Alles auf diesem Rechner",
        skill: "Skills auf diesem Rechner",
        mcp: "MCP-Server auf diesem Rechner",
        plugin: "Plugins auf diesem Rechner",
        tool: "Werkzeuge auf diesem Rechner"
      },
      none: {
        all: "Auf diesem Rechner wurde nichts gefunden.",
        skill: "Auf diesem Rechner wurden keine Skills gefunden.",
        mcp: "Auf diesem Rechner wurden keine MCP-Server gefunden.",
        plugin: "Auf diesem Rechner wurden keine Plugins gefunden.",
        tool: "Auf diesem Rechner wurden keine Werkzeuge gefunden."
      },
      noMatch: "Nichts Installiertes passt dazu.",
      off: "Aus",
      found: "Auf diesem Rechner gefunden",
      skillCount: "Skills: {{count}}",
      serverCount: "Server: {{count}}",
      chip: {
        stdio: "Läuft hier",
        http: "Webadresse"
      },
      foundHere: "Auf diesem Rechner",
      project: "Projekt",
      version: "Version",
      pluginId: "Plugin-ID",
      marketplace: "Marktplatz",
      enabled: "Eingeschaltet",
      yes: "Ja",
      no: "Nein",
      notKnown: "Unbekannt",
      installedOn: "Installiert am",
      transport: "Läuft als",
      runs: {
        stdio: "Ein Programm auf diesem Rechner (stdio)",
        http: "Eine Webadresse (http)"
      },
      agent: "Agent",
      foundIn: "Gefunden in",
      command: "Befehl",
      foundAt: "Gefunden unter",
      how: "Installiert über",
      ranHere: "Den Installieren-Button der App",
      pluginSkills: "Skills in diesem Plugin: {{count}}",
      pluginServers: "MCP-Server in diesem Plugin: {{count}}",
      noneListed: "Keine.",
      leadPlugin: "Der Katalog führt dieses Plugin nicht. Das weiß dieser Rechner darüber.",
      leadServer: "Der Katalog führt diesen Server nicht. Hier stehen sein Name und die Datei, in der er gefunden wurde; die App liest seine Einstellungen nicht.",
      leadTool: "Der Katalog führt dieses Werkzeug nicht mehr. Das weiß dieser Rechner darüber.",
      noDescriptionPlugin: "Dieses Plugin sagt nicht, was es tut.",
      uninstallLead: "Es ist auf diesem Rechner, und die App hat keinen sicheren Weg, es selbst zu entfernen. Jeder Agent kann es mit diesem Prompt deinstallieren."
    }
  },
  agentTemplates: {
    lead: "Eine Vorlage ist eine gespeicherte Agentendatei. Lade sie herunter, erstelle daraus einen Agenten oder aktualisiere damit einen Agenten. Du liest jede Änderung, bevor etwas geschrieben wird.",
    shipped: "Vorgefertigt",
    search: "Vorlagen durchsuchen",
    shown: "{{shown}} von {{total}}",
    noMatch: "Keine Vorlage passt zu „{{q}}“.",
    make: "Agent erstellen",
    update: "Agent aktualisieren",
    download: "Herunterladen",
    noAgents: "Es gibt noch keinen Agenten zum Aktualisieren.",
    readFailed: "Diese Vorlage konnte nicht gelesen werden.",
    pickTitle: "Welchen Agenten aktualisieren?",
    pickSub: "Mit {{name}}. Nichts ändert sich, bis du auf Anwenden drückst.",
    detail: {
      loading: "Vorlage wird gelesen…",
      empty: "Diese Vorlage enthält nur einen Namen.",
      role: "Was er tut",
      goal: "Ziel",
      engine: "Engine",
      model: "Modell",
      worktree: "Eigener Worktree",
      tokenLimit: "Token-Limit",
      yes: "Ja",
      flags: "Startflags",
      goodAt: "Gut in",
      connections: "Verbindungen",
      connectionsNote: "Nur Namen. Ein Schlüssel wird nie in einer Datei weitergegeben.",
      custom: "Individuell",
      files: "Dateien: {{n}}",
      schedule: "Zeitplan",
      webhook: "Webhook",
      permissionsNote: "Du setzt die Häkchen, bevor sie gelten.",
      rules: "Regeln",
      notes: "Notizen",
      handoff: "Übergabe",
      picksLoading: "Katalog wird gelesen…",
      picksNote: "Hak sie an, wenn du einen Agenten erstellst, dann wird er in einer Nachricht gebeten, sie zu installieren."
    },
    empty: {
      title: "Noch keine Agentenvorlagen",
      lead: "Dieser Build liefert keine mit und du hast keine gespeichert. Jeder Agent lässt sich als Vorlage speichern.",
      s1: "Öffne einen Agenten.",
      s2: "Drücke auf Exportieren.",
      s3: "Drücke auf Als Vorlage speichern."
    }
  },
  confirmSheet: {
    lead: "Dein Cloud Office und deine Konten brauchen eine Bestätigung für diesen Computer. Das machst du einmal, in deinem Browser.",
    doneWord: "Bestätigt",
    close: "Schließen"
  }
};
const avatars$5 = {
  picker: {
    cast: "Munder Difflin",
    yours: "Deine Avatare",
    presets: "Vorgaben",
    showPresets: "{{count}} Vorgaben anzeigen",
    hidePresets: "Vorgaben ausblenden",
    "new": "Neuer Avatar",
    newHint: "Zeichne deinen eigenen im Sprite-Editor",
    edit: "{{name}} bearbeiten",
    customise: "Diese Vorgabe anpassen",
    empty: "Noch keine. Erstelle einen oder starte mit einer Vorgabe.",
    preset: "Vorgabe {{n}}"
  },
  editor: {
    title: "Sprite-Editor",
    titleEdit: "Avatar bearbeiten",
    name: "Name",
    namePlaceholder: "Wer ist das?",
    preview: "Karte",
    onTheFloor: "Auf der Etage",
    skin: "Haut",
    faceShape: "Gesichtsform",
    eyes: "Augen",
    eyeColour: "Augenfarbe",
    brows: "Brauen",
    nose: "Nase",
    mouth: "Mund",
    lipColour: "Lippenfarbe",
    extras: "Extras",
    blush: "Rouge",
    glasses: "Brille",
    facialHair: "Bart",
    none: "Keine",
    hair: "Haare",
    hairColour: "Haarfarbe",
    wardrobe: "Kleidung",
    men: "Herren",
    women: "Damen",
    garment: "Kleidungsstück",
    colour: "Farbe",
    secondColour: "Zweite Farbe",
    tie: "Krawatte",
    noTie: "Keine Krawatte",
    trousers: "Hose",
    hex: "Hex",
    randomise: "Überrasch mich",
    presets: "Mit einer Vorgabe starten",
    save: "Avatar speichern",
    cancel: "Abbrechen",
    "delete": "Löschen",
    deleteConfirm: "Diesen Avatar löschen? Agenten, die ihn tragen, bekommen wieder Jim.",
    saveFailed: "Der Avatar konnte nicht gespeichert werden. Versuch es noch einmal."
  }
};
const teamWindow$5 = {
  title: "TEAM",
  tip: "Team ({{hint}})",
  unreadAria: "{{count}} ungelesene Nachrichten von deinem Team",
  directory: "Teammitglieder",
  newCount: "{{count}} neu",
  escHint: "Esc schließt"
};
const ide$5 = {
  search: {
    title: "Suche",
    placeholder: "In diesem Arbeitsbereich suchen",
    run: "Suchen",
    caseTitle: "Groß-/Kleinschreibung beachten",
    wordTitle: "Ganzes Wort",
    regexTitle: "Regulärer Ausdruck",
    none: "Keine Treffer",
    count: "{{hits}} in {{files}} Dateien",
    truncated: "Nur die ersten Ergebnisse werden angezeigt. Grenze die Suche ein, um den Rest zu sehen.",
    working: "Suche läuft…",
    hint: "Tippe, um jede Datei im Arbeitsbereich zu durchsuchen. Namen und Inhalte werden beide durchsucht.",
    nameCount: "{{n}} Dateinamen",
    sectionNames: "Dateinamen",
    sectionText: "In Dateien"
  },
  status: {
    pathLabel: "Dateipfad",
    position: "Z. {{line}}, Sp. {{col}}",
    selected: "{{n}} ausgewählt",
    lines: "{{n}} Zeilen",
    bytesTitle: "Größe dieses Puffers als UTF-8",
    eolNone: "eine Zeile",
    eolMixed: "gemischte Zeilenenden",
    eolMixedTitle: "Diese Datei nutzt sowohl LF als auch CRLF als Zeilenende.",
    plainText: "Nur Text",
    unsaved: "nicht gespeichert",
    saving: "wird gespeichert",
    saveFailed: "Speichern fehlgeschlagen",
    onDisk: "keine ungespeicherten Änderungen",
    loadingFile: "Datei wird geöffnet…",
    save: "Speichern",
    branch: "Branch"
  },
  keys: {
    title: "Tastatur",
    save: "Diese Datei speichern",
    newFile: "Neue Datei",
    findFile: "Datei nach Namen suchen",
    findText: "Text in Dateien suchen",
    closeIde: "IDE schließen",
    findInFile: "In dieser Datei suchen",
    replace: "In dieser Datei ersetzen",
    palette: "Befehlspalette",
    goToLine: "Gehe zu Zeile",
    goToSymbol: "Gehe zu Symbol"
  },
  create: {
    title: "Neue Datei",
    inFolder: "In {{folder}}",
    theWorkspace: "dem Stammordner des Arbeitsbereichs",
    placeholder: "name.ts oder docs/name.md",
    willCreate: "Erstellt {{path}}",
    willMakeFolders: "Erstellt zuerst diese Ordner: {{folders}}",
    confirm: "Erstellen",
    creating: "Wird erstellt…",
    aimHere: "Neue Datei in diesen Ordner legen",
    badEmpty: "Gib einen Namen ein.",
    badAbsolute: "Namen sind relativ zum Arbeitsbereich, lass also den führenden Schrägstrich weg.",
    badTraversal: "Ein Ordnerschritt im Namen darf nicht . oder .. sein",
    badFolderNotFile: "Das ist ein Ordnername. Füge nach dem Schrägstrich einen Dateinamen hinzu.",
    badNullByte: "Der Name enthält ein Zeichen, das in Dateinamen nicht erlaubt ist.",
    badTooLong: "Der Name ist zu lang.",
    badSpacePadded: "Ein Name darf nicht mit einem Leerzeichen beginnen oder enden.",
    noteNoExtension: "Keine Endung, daher wird die Datei als Nur-Text geöffnet.",
    noteNested: "Der Schrägstrich legt Ordner an.",
    noteHidden: "Beginnt mit einem Punkt, daher blendet der Baum sie standardmäßig aus.",
    errExists: "In {{folder}} gibt es schon etwas mit diesem Namen.",
    errNoParent: "Der Ordner {{folder}} existiert noch nicht.",
    errPermission: "Du hast keine Berechtigung, in {{folder}} zu schreiben.",
    errReadOnly: "Das Dateisystem von {{folder}} ist schreibgeschützt.",
    errOutsideRoot: "Dieser Pfad verlässt den Arbeitsbereich und wurde deshalb abgelehnt.",
    errNameRefused: "Das Dateisystem hat diesen Namen abgelehnt.",
    errNoSpace: "Auf dem Datenträger ist kein Platz mehr."
  },
  find: {
    names: "Namen",
    text: "Text",
    namesTitle: "Datei finden",
    placeholder: "Tippe einen Teil eines Dateinamens",
    reindex: "Dateiliste neu einlesen",
    indexing: "Dateiliste wird gelesen…",
    indexed: "{{n}} Dateien",
    none: "Keine Datei passt",
    count: "{{n}} Treffer",
    indexTruncated: "Die Dateiliste endet nach {{n}} Dateien, Treffer danach erscheinen nicht.",
    listTruncated: "{{shown}} von {{total}} werden angezeigt. Tippe weiter, um einzugrenzen."
  },
  md: {
    outline: "Gliederung",
    outlineToggle: "Gliederung der Überschriften anzeigen",
    noHeadings: "Dieses Dokument hat keine Überschriften, es gibt also nichts zum Springen. Eine Zeile, die mit # beginnt, wird zur Überschrift.",
    untitledHeading: "(leere Überschrift)",
    words: "{{n}} Wörter",
    readingTime: "etwa {{n}} Min. Lesezeit",
    tasks: "{{done}} von {{total}} Aufgaben abgehakt"
  },
  frame: {
    home: "Start",
    close: "Schließen",
    collapseAll: "Alle Ordner einklappen",
    resize: "Ziehen, um die Seitenleiste anzupassen",
    openFile: "Datei öffnen",
    homeSubtitle: "{{folder}} auf {{branch}} · {{count}} geändert",
    changedCount: "{{count}} geändert"
  },
  tabs: {
    closeOthers: "Andere schließen",
    closeRight: "Rechts davon schließen",
    duplicate: "Tab duplizieren",
    reveal: "Im Explorer zeigen",
    newHome: "Neuer Tab",
    menu: "Tab-Aktionen"
  },
  side: {
    explorer: "Explorer",
    search: "Suche",
    git: "Quellcode",
    explorerTitle: "Explorer",
    searchTitle: "In Dateien suchen",
    gitTitle: "Quellcodeverwaltung"
  },
  git: {
    changes: "Änderungen",
    history: "Verlauf",
    compare: "Vergleichen",
    changesHint: "Klick auf eine Datei, um ihren Diff gegen HEAD zu lesen. Verlauf und Vergleichen öffnen REV-Tabs auf dieselbe Weise."
  },
  quick: {
    placeholder: "Dateien oder Text in diesem Arbeitsbereich suchen",
    files: "Dateien",
    inFiles: "In Dateien",
    commands: "Befehle",
    showAll: "Alle {{n}} im Tab Suche anzeigen",
    none: "Nichts passt zu {{query}}"
  },
  home: {
    newFileHint: "In diesem Ordner",
    openFile: "Datei öffnen",
    openFileHint: "Nach Namen finden",
    findInFiles: "Im Code suchen",
    findInFilesHint: "Jede Zeile, jede Datei",
    recent: "Zuletzt geöffnet",
    changed: "Geändert",
    recentEmpty: "Noch nichts geöffnet."
  }
};
const responseStyle$5 = {
  title: "Antwortstil",
  desc: "Das Briefing, nach dem jeder Agent antwortet. Es erreicht alle sechs Engines.",
  label: "Stil-Briefing",
  counter: "{{used}} von {{max}} Zeichen",
  atCap: "Limit erreicht. Kürze das Briefing, um mehr hinzuzufügen.",
  save: "Stil speichern",
  saved: "Stil gespeichert.",
  couldNotSave: "Speichern fehlgeschlagen. Versuch es noch einmal.",
  reset: "Auf Standard zurücksetzen",
  usingDefault: "Das Standard-Briefing wird verwendet.",
  edited: "Von dir bearbeitet.",
  claudeStyleLabel: "Ausgabestil von Claude Code",
  claudeStyleDesc: "Claude Code hat eine eigene Einstellung für den Ausgabestil. Hier gestartete Agenten nutzen Concise, das spart Tokens. Jede andere Engine bekommt stattdessen das Briefing oben.",
  claudeStyleOff: "Aus (Standard von Claude Code)",
  claudeStyleApplies: "Gilt ab dem nächsten Start oder Neustart eines Agenten.",
  reach: "Claude, Codex, Gemini und Grok übernehmen das schon in ihrer nächsten Runde. Cursor und Copilot übernehmen es mit der nächsten Nachricht, die die App ihnen schickt."
};
const newFloor$5 = {
  title: "NEUE ETAGE: WO ANFANGEN?",
  blurb: "Eine Etage ist ein hive in einem eigenen Fenster und einem eigenen Prozess. Wähle einen Ordner mit einem hive oder einen neuen Ordner, in dem die App einen frischen hive anlegt. Der hive dieses Fensters bleibt hier; ein hive, der in einer anderen Etage offen ist, kann nicht zweimal geöffnet werden.",
  remembered: "GEMERKT",
  free: "als Etage öffnen",
  openHere: "in dieser Etage offen",
  openElsewhere: "in einer anderen Etage offen (pid {{pid}})",
  missing: "Ordner fehlt",
  opening: "wird geöffnet…",
  openExisting: "vorhandenen Ordner öffnen…",
  createNew: "neuen Ordner erstellen…",
  errCurrent: "Dieser Ordner ist der hive, auf dem diese Etage schon läuft.",
  errHeld: "Dieser Ordner ist in einer anderen Etage offen (pid {{pid}}). Schließ zuerst diese Etage oder wähle einen anderen Ordner.",
  errSameData: "Eine Etage kann nicht den eigenen Datenordner dieser Etage nutzen.",
  errInvalid: "Das ist kein Ordner, den diese App öffnen kann.",
  errMkdir: "Der Ordner konnte nicht erstellt werden: {{detail}}",
  errNoSpawner: "Einen hive in einer eigenen Etage zu öffnen, gibt es in diesem Build noch nicht. Die Auswahl und die Sperre sind schon da; der eigene Prozess pro Etage kommt als Nächstes.",
  errSpawn: "Die neue Etage ist nicht gestartet: {{detail}}"
};
const integrationActivity$5 = {
  slackIn: "Nachricht von {{who}} in {{where}}",
  slackInDm: "Direktnachricht von {{who}}",
  slackInAnon: "Eine Nachricht kam in {{where}} an",
  slackOut: "Antwort in {{where}} gepostet",
  slackOutFailed: "Eine Antwort in {{where}} wurde nicht gepostet ({{error}})",
  slackStartedPolling: "Slack gestartet, prüft in festen Abständen auf neue Nachrichten",
  slackStartedSocket: "Slack über eine Live-Verbindung gestartet",
  slackStartedWebhook: "Slack gestartet, empfängt Events über einen öffentlichen Link",
  slackFailed: "Slack konnte nicht starten ({{error}})",
  slackRefused: "Slack ist nicht gestartet: {{error}}",
  slackStopped: "Slack gestoppt",
  slackTempNotQueued: "Eine Aushilfe konnte eine Slack-Nachricht nicht übernehmen, daher ging sie an {{godName}}",
  slackConnected: "Live-Verbindung geöffnet",
  slackDisconnected: "Live-Verbindung geschlossen, Verbindung wird wiederhergestellt",
  slackRateLimited: "Slack hat das Büro gebeten, langsamer zu machen, daher wird seltener geprüft",
  slackNote: "Slack: {{detail}}",
  slackSetByAgent: "{{agent}} hat die Slack-Einstellungen geändert",
  agentChangeFailed: "{{agent}} hat eine Änderung angefordert, die nicht vorgenommen wurde",
  webhookIn: "Ein Aufruf kam an und ging an {{agent}}",
  webhookInTemp: "Ein Aufruf kam an und eine Aushilfe hat ihn übernommen",
  webhookHeld: "Ein Aufruf kam an und wartet auf deine Freigabe",
  webhookApproved: "Du hast einen zurückgehaltenen Aufruf freigegeben, er ging an {{agent}}",
  webhookApprovedTemp: "Du hast einen zurückgehaltenen Aufruf freigegeben, eine Aushilfe hat ihn übernommen",
  webhookDeclined: "Du hast einen zurückgehaltenen Aufruf abgelehnt",
  webhookDone: "Die Antwort auf einen Aufruf liegt für den Aufrufer bereit",
  webhookRefusedAuth: "Ein Aufruf wurde abgelehnt: Secret oder Signatur stimmten nicht",
  webhookRefusedBody: "Ein Aufruf wurde abgelehnt: Der Inhalt passte nicht zu diesem Webhook",
  webhookRefusedSize: "Ein Aufruf wurde abgelehnt: Er war zu groß",
  webhookRefusedRate: "Ein Aufruf wurde abgelehnt: zu viele Aufrufe in einer Minute",
  webhookError: "Ein Aufruf wurde mit Status {{status}} beantwortet",
  webhookAddedByAgent: "{{agent}} hat diesen Webhook eingerichtet",
  webhookEditedByAgent: "{{agent}} hat diesen Webhook geändert",
  webhookSecretRotatedByAgent: "{{agent}} hat diesem Webhook ein neues Secret gegeben",
  webhookRemovedByAgent: "{{agent}} hat diesen Webhook entfernt",
  connCall: "{{agent}} hat einen {{method}}-Aufruf gemacht, Antwort {{status}}",
  connCallFailed: "{{agent}} hat einen {{method}}-Aufruf gemacht, der Dienst antwortete {{status}}",
  connUnreachable: "{{agent}} hat einen {{method}}-Aufruf gemacht, aber der Dienst war nicht erreichbar",
  connDenied: "{{agent}} wurde abgewiesen: Diese Verbindung ist aus oder für diesen Agenten nicht freigegeben",
  connNoKey: "{{agent}} konnte sie nicht nutzen: Für diese Verbindung ist kein Schlüssel gespeichert",
  connBadRequest: "{{agent}} hat einen {{method}}-Aufruf gemacht, den das Büro nicht weitergeben wollte",
  connCallCut: "{{agent}} hat einen {{method}}-Aufruf gemacht, der endete, bevor die Antwort vollständig war",
  connTestOk: "Test bestanden, der Dienst antwortete {{status}}",
  connTestFailed: "Test fehlgeschlagen, der Dienst antwortete {{status}}",
  connTestUnreachable: "Test fehlgeschlagen, der Dienst war nicht erreichbar",
  secretRead: "{{agent}} hat es gelesen",
  secretMissing: "{{agent}} hat danach gefragt, aber unter diesem Namen ist nichts gespeichert"
};
const quitWarning$5 = {
  title: "JETZT BEENDEN?",
  runningOne: "1 AGENT LÄUFT NOCH",
  runningMany: "{{count}} AGENTEN LAUFEN NOCH",
  killBody: "„Alle stoppen & beenden“ beendet sofort jede laufende Agentensitzung. Alles, was ein Agent im Arbeitsspeicher hatte und noch nicht gespeichert hat, geht verloren.",
  killKeeps: "Alles bereits Gespeicherte bleibt: Aufgaben, Gedächtnis, Dateien und die Gesprächsprotokolle auf der Festplatte. Danach schließt sich die App.",
  keep: "weiterlaufen lassen",
  killAll: "alle stoppen & beenden",
  killing: "wird gestoppt..."
};
const paywall$5 = {
  v2: {
    title: {
      sidebar: "Lass deine Agenten <m>den ganzen Monat</m> arbeiten",
      limit: "Deine Agenten haben das <m>kostenlose Limit</m> dieses Monats erreicht",
      firstrun: "Führe deine Agenten <m>wie ein Unternehmen</m>",
      ended: "Willkommen zurück. Dein Büro hat <m>dich vermisst</m>",
      rent: "Miete ein <m>Cloud Office</m>"
    },
    sub: {
      sidebar: "Gratis Pro stoppt am Tokenlimit des Monats. PRO hat kein Tokenlimit.",
      limit: "Hol dir PRO und sie arbeiten sofort weiter. Gratis Pro ist am {{date}} wieder da.",
      limitNoDate: "Hol dir PRO und sie arbeiten sofort weiter.",
      firstrun: "Dein Büro ist eingerichtet. Wähle einen Tarif oder starte kostenlos.",
      ended: "Deine PRO Lizenz ist abgelaufen. Deine Agenten und Dateien sind noch auf diesem Rechner.",
      rent: "Beide Pläne enthalten alles aus deinem Pro."
    },
    ctx: {
      free: "Gratis Pro",
      resets: "Beginnt neu {{when}}",
      resetsOn: "Beginnt neu am {{date}}",
      backOn: "Wieder da am {{date}}",
      ready: "Dein Büro ist bereit",
      ended: "PRO Lizenz endete am {{date}}",
      endedNoDate: "Deine PRO Lizenz ist abgelaufen",
      yours: "Dein Plan: Pro"
    },
    bill: {
      yearly: "Jährlich",
      save: "Zwei Monate gratis",
      billedYearly: "{{price}} jährlich abgerechnet",
      billedYearlySeat: "{{price}} pro Platz, jährlich abgerechnet"
    },
    pro: {
      pick: "Empfohlen",
      why: "Deine Agenten arbeiten den ganzen Monat, ohne Tokenlimit.",
      c1: "Ein Orchestrator, der die Arbeit verteilt",
      c2: "Automationen per Zeitplan oder Webhook",
      c3: "Gemeinsames Gedächtnis, nach Bedeutung durchsucht",
      c4: "Aufnehmen, aufzeichnen oder diktieren, aus jeder App",
      moreT: "Was Pro enthält",
      c5: "Integrationen mit über 10.000 Tools, APIs und MCPs",
      c5d: "Deine Agenten arbeiten in den Apps und Diensten, die du schon nutzt, über deren APIs und MCP-Server.",
      launch: "Einführungspreis"
    },
    cloud: {
      all: "Alles aus Pro",
      grow: "Wächst bis {{cpu}} vCPU, {{mem}} GB Arbeitsspeicher und {{disk}} GB Speicher.",
      on: "Immer an",
      still: "Arbeitet weiter",
      why: "Dein Büro auf unserem Rechner, Tag und Nacht.",
      c1: "Alles aus Pro, ohne Tokenlimit",
      c2: "Agenten arbeiten, während dein Rechner schläft",
      c3: "{{cpu}} vCPU, {{mem}} GB Arbeitsspeicher, {{disk}} GB Speicher",
      moreT: "Was Max enthält",
      moreI: "Alles aus Pro, dazu ein eigenes Cloud Office.",
      m1d: "Dein Büro läuft auf einem unserer Rechner, so arbeiten deine Agenten weiter, während dein Rechner schläft.",
      m2: "Der Rechner",
      m2d: "{{cpu}} vCPU, {{mem}} GB Arbeitsspeicher und {{disk}} GB Speicher.",
      m3: "Platz zum Wachsen",
      c4: "Ein eigener Orchestrator, in der Cloud",
      m4: "Ein eigener Orchestrator",
      m4d: "Ein Agent verteilt dort die Arbeit, so wie deiner auf diesem Rechner.",
      os: "Linux-System ({{os}})",
      m6: "Betriebssystem",
      agents: "So viele Agenten, wie deine Maschine schafft, rund um die Uhr",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "Kein Preis pro Agent",
      f3: "Team Sandboxes in jeder Größe",
      you: "Dein Büro",
      their: "Büro von {{name}}",
      p1: "Übernimmst du die Preisseite?",
      p2: "Fertig: Preisseite",
      why: "Die Büros deines Teams, gemeinsam bei der Arbeit.",
      c1: "Pro für jeden Platz",
      c2: "Agenten im Team teilen Dateien und geben Arbeit weiter",
      c3: "Ein Admin für das ganze Team",
      moreT: "Was Teams enthält",
      m1d: "Jedes Teammitglied bekommt alle Pro-Funktionen.",
      m2: "Agenten, die zusammenarbeiten",
      m2d: "Die Agenten im Team sprechen miteinander, teilen Dateien und geben Arbeit weiter, verschlüsselt zwischen den Rechnern.",
      m3: "Ein Admin",
      m4: "Plätze per Einladung",
      m4d: "Teammitglieder treten mit einem Einladungscode vom Admin bei.",
      m5d: "Du zahlst für Plätze, nie für Agenten.",
      cloudAddon: "Cloud Office als Zusatz",
      cloudMachine: "Ein Rechner, der für immer läuft, 2 vCPU, 4 GB Arbeitsspeicher, 100 GB Speicherplatz",
      cloudAgents: "Führt die Agenten deines Teams rund um die Uhr aus",
      cloudOnTop: "Zusätzlich zum Teams-Sitz"
    },
    cta: {
      cloud: "Max holen",
      cloudUpgrade: "Auf Max upgraden"
    },
    free: {
      stay: "Kostenlos bleiben",
      back: "Wieder da am {{date}}",
      cap: "Pro Funktionen bis zu {{tokens}} Tokens im Monat.",
      topupName: "Aufladen",
      topupLine: "{{price}} einmalig: {{tokens}} Tokens, Verbrauch auf null, kein Abo.",
      topupBuy: "Einmal kaufen"
    },
    pay: {
      note: "Jeder Button öffnet unsere Website in deinem Browser, mit diesem Tarif ausgewählt. Du zahlst dort im Checkout von Stripe. Die Preise verstehen sich zuzüglich Steuern, wo diese anfallen."
    },
    link: {
      invite: "Ich habe einen Einladungscode"
    },
    proof: {
      ghWhat: "Repository des Tages",
      phWhat: "Produkt des Tages"
    },
    more: {
      link: "Mehr",
      aria: "Mehr über {{plan}}"
    }
  },
  title: "Führe deine Agenten wie ein Unternehmen",
  haveKey: "Ich habe einen Lizenzschlüssel",
  buy: "PRO holen",
  skip: "Mit der kostenlosen Version weiter",
  fine: "Jeweils auf einem Rechner. Öffnet den Bezahlvorgang in deinem Browser.",
  newChip: "Neu in {{version}}",
  newShort: "Neu",
  offer: {
    ends: "Endet am {{date}}"
  },
  price: {
    monthly: "{{amount}} pro Monat",
    anchor: "{{list}} Einführungsangebot {{offer}} für 365 Tage",
    was: "vorher {{amount}} für 365 Tage",
    listOnly: "{{amount}} pro Jahr",
    monthlyTerm: "oder {{amount}} monatlich",
    region: "Preis für dein Land",
    regionAnchor: "{{list}} {{offer}} für 365 Tage",
    parity: "*Preis an die Kaufkraft in {{country}} angepasst."
  },
  why: {
    local: "Läuft auf deinem Rechner",
    switchBack: "Jederzeit zurückwechseln",
    updates: "Updates inklusive"
  },
  road: {
    title: "Als Nächstes",
    today: "PRO heute",
    sandboxes: "Sandboxen",
    next: "Demnächst",
    browser: "Browsernutzung",
    brain: "Team Brain (Teams)",
    mobile: "Mobile App",
    computer: "Computernutzung"
  },
  tour: {
    agents: {
      name: "Agenten",
      desc: "Sieh auf einer Karte, was jeder Agent gerade tut."
    },
    orchestrator: {
      name: "Der Orchestrator",
      desc: "Ein Agent verteilt die Arbeit, mit Ausgabenlimit."
    },
    tasks: {
      name: "Aufgaben",
      desc: "Jeder Auftrag ist eine Karte mit klarer Zuständigkeit."
    },
    inbox: {
      name: "Posteingang",
      desc: "Beantworte nur, was dich braucht."
    },
    automations: {
      name: "Automatisierungen",
      desc: "Arbeit läuft nach Zeitplan oder per Webhook."
    },
    memory: {
      name: "Gedächtnis",
      desc: "Frag, was die Etage weiß, gesucht nach Bedeutung."
    },
    rooms: {
      name: "Agentenräume",
      desc: "Ein Agent neben seinem Live-Terminal."
    },
    capabilities: {
      name: "Fähigkeiten",
      desc: "Rollenpakete aus Skills und MCP-Servern, mit einem Klick."
    },
    temps: {
      name: "Aushilfen",
      desc: "Stell einen Agenten für einen Auftrag ein, danach geht er wieder."
    }
  },
  rent: "Cloud Office mieten",
  alreadyPaid: "Schon bezahlt? Erneut anmelden",
  recoverLead: "Melde dich mit dem Konto an, mit dem du bezahlt hast, um PRO in dieser Installation zu aktivieren.",
  upgradeReturnTitle: "Deinen neuen Tarif anzeigen",
  upgradeReturnLead: "Wähle „Erneut anmelden“, um deinen neuen Tarif zu sehen."
};
const skillInstall$5 = {
  refused: {
    "too-many-files": "Dieser Skill hat mehr als die {{files}} Dateien, die dieser Installer abruft.",
    "too-large": "Dieser Skill ist größer als die {{mb}} MB, die dieser Installer abruft.",
    "file-too-large": "{{name}} ist {{fileMb}} MB groß, und dieser Installer ruft Dateien bis {{mb}} MB ab.",
    "too-deep": "Die Ordner dieses Skills sind tiefer verschachtelt als die {{levels}} Ebenen, denen dieser Installer folgt."
  }
};
const terminal$5 = {
  starting: "Sitzung von {{name}} wird gestartet…",
  pathLinkFailed: "Dieser Link konnte nicht geöffnet werden. Der Pfad ist möglicherweise nicht verfügbar oder gehört zu einem anderen Computer.",
  cliMissing: {
    title: "{{label}} ist auf diesem Computer nicht installiert.",
    customTitle: "Der Befehl {{bin}} wurde auf diesem Computer nicht gefunden.",
    npmWhat: "Installieren führt das im Terminal unten aus. Wenn es fertig ist, meldest du dich an und startest dann den Agenten.",
    nodeWhat: "Node.js ist nicht auf diesem Computer. Installieren spielt zuerst Node.js {{version}} von nodejs.org auf, mit geprüfter Prüfsumme, und führt dann das hier aus. Wenn es fertig ist, meldest du dich an und startest dann den Agenten.",
    nativeWhat: "Installieren führt den eigenen Installer von {{label}} aus, ganz ohne Node.js. Wenn er fertig ist, meldest du dich an und startest dann den Agenten.",
    manualNodeWhat: "Node.js ist nicht auf diesem Computer, und die App hat hier keinen Installer dafür. Installiere Node.js von nodejs.org, führe die Zeile unten in einem Terminal aus und drücke dann auf Erneut prüfen.",
    manualWhat: "Die App hat keinen Installer für {{label}}. Installiere es so, wie es in der Doku steht, und drücke dann auf Erneut prüfen.",
    customWhat: "Prüfe den Befehl in den Einstellungen des Agenten, installiere, was er braucht, und drücke dann auf Erneut prüfen.",
    failed: "Die Installation endete mit Code {{code}}. Die letzten Zeilen:",
    refused: "Nichts ist passiert: {{error}}.",
    install: "Installieren",
    retry: "Erneut versuchen",
    check: "Erneut prüfen",
    working: "Läuft…",
    docs: "Doku öffnen"
  },
  cliLogin: {
    title: "Melde dich an, um fortzufahren",
    titleKey: "Diese Engine braucht einen API-Schlüssel",
    deviceWhat: "Öffne den Link, melde dich an und gib diesen Code auf der Seite ein. Der Agent startet hier von selbst, sobald die Seite zustimmt.",
    browserWhat: "Öffne den Link und melde dich dort an. Der Agent startet hier von selbst, sobald die Seite zustimmt.",
    pasteWhat: "Öffne den Link und melde dich dort an. Die Seite zeigt dann einen Code: Füge ihn unten ein, und der Agent macht hier weiter.",
    keyWhat: "Füge den Schlüssel unten ein. Er wird nur im Schlüsselspeicher dieser App aufbewahrt und beim Start des Agenten an die Engine übergeben. Starte den Agenten nach dem Speichern neu.",
    openLink: "Link öffnen",
    copy: "Kopieren",
    copied: "Code kopiert",
    paste: "Weiter",
    pastePlaceholder: "Code von der Seite einfügen",
    keyPlaceholder: "API-Schlüssel einfügen",
    saveKey: "Schlüssel speichern",
    keySaved: "Schlüssel gespeichert. Starte den Agenten neu, um ihn zu nutzen.",
    useTerminal: "Stattdessen das Terminal nutzen",
    refused: "Nichts ist passiert: {{error}}.",
    signedIn: "Angemeldet. Der Agent läuft.",
    copyLink: "Link kopieren",
    linkCopied: "Link kopiert",
    linkFromTerminal: "Dieser Link kam aus dem Terminal, nicht von der App. Öffne ihn nur, wenn du ihn kennst.",
    deviceWhatSetup: "Öffne den Link, melde dich an und gib diesen Code auf der Seite ein. Sobald die Seite zustimmt, drücke unten auf „Einrichtung fertig, Agent starten“.",
    browserWhatSetup: "Öffne den Link und melde dich dort an. Sobald die Seite zustimmt, drücke unten auf „Einrichtung fertig, Agent starten“."
  },
  cliSetup: {
    installingTitle: "{{label}} wird installiert",
    installingBody: "Verfolge es im Tab Terminal. Das Senden wartet, bis der Agent startet.",
    signinTitle: "Anmeldung nötig",
    signinBody: "{{command}} läuft im Tab Terminal. Melde dich dort an und starte dann den Agenten.",
    signinBodyFirstRun: "{{label}} ist installiert. Es fragt beim ersten Start im Tab Terminal nach deiner Anmeldung.",
    start: "Einrichtung fertig, Agent starten",
    starting: "Wird gestartet…",
    startFailed: "Start fehlgeschlagen: {{error}}",
    showTerminal: "Terminal zeigen",
    holdMissing: "Installiere zuerst die CLI",
    holdInstalling: "Wartet, bis die Installation fertig ist",
    holdSignin: "Wartet, bis du den Agenten startest",
    signedIn: "Angemeldet",
    signinWaiting: "Starten ist möglich, sobald die Anmeldung fertig ist.",
    signinDoneTitle: "Angemeldet",
    signinDoneBody: "Die Anmeldung ist fertig. Starte {{label}}, wenn du bereit bist.",
    signinFailedTitle: "Anmeldung nicht abgeschlossen",
    signinFailedBody: "{{command}} endete, bevor die Anmeldung fertig war. Führ es noch einmal aus oder starte den Agenten und melde dich dort an.",
    retryLogin: "Erneut anmelden",
    startAnyway: "Trotzdem starten",
    manual: "Manuell einrichten",
    manualTitle: "{{label}} von Hand einrichten",
    manualInstallBody: "{{command}} läuft im Tab Terminal, mit den eigenen Einstellungen dieses Agenten. Wenn es fertig ist, starte dort die CLI und melde dich an.",
    manualSigninBody: "{{command}} läuft im Tab Terminal, mit den eigenen Einstellungen dieses Agenten. Melde dich darin an.",
    manualThen: "Sobald der Agent in diesem Terminal funktioniert, klick auf „Einrichtung fertig, Agent starten“.",
    exitTitle: "{{label}} hat sich gleich beim Start beendet",
    exitBody: "Das heißt meist, dass es nicht angemeldet ist. Anmelden führt {{command}} im Tab Terminal aus.",
    exitBodySaid: "Es meldete: {{line}}. Anmelden führt {{command}} im Tab Terminal aus.",
    exitBodyNoLogin: "Das heißt meist, dass {{label}} nicht angemeldet ist. Richte es von Hand ein und starte dann den Agenten.",
    signin: "Anmelden"
  }
};
const keys$5 = {
  check: {
    title: {
      integrations: "Prüfe deine Integrationen",
      keys: "Prüfe die Schlüssel, die deine Agenten bekommen",
      both: "Prüfe deine Integrationen und Schlüssel",
      lost: "Setze diese Schlüssel neu"
    },
    intro: "Munder Difflin bindet den Schlüssel jeder Integration jetzt an die Adresse, für die er gespeichert wurde. Jede Integration unten sendet ihren Schlüssel an die angezeigte Adresse. Prüfe, ob du jede dieser Adressen selbst festgelegt hast.",
    sendsTo: "Sendet ihren Schlüssel an",
    keep: "Das stimmt",
    off: "Ausschalten",
    kept: {
      chip: "Behalten",
      line: "Du hast bestätigt, dass diese Adresse stimmt."
    },
    willOff: {
      chip: "Wird ausgeschaltet",
      line: "Wenn du auf Fertig drückst, wird {{name}} ausgeschaltet und der Schlüssel vergessen. Um es wieder zu nutzen, setze den Schlüssel erneut unter Einstellungen, Integrationen."
    },
    change: "Ändern",
    left: {
      one: "Noch 1 Antwort offen. Bis dahin bleibt der Eintrag ausgeschaltet.",
      many: "Noch {{n}} Antworten offen. Bis dahin bleiben die Einträge ausgeschaltet.",
      both: "Noch {{n}} Antworten offen: {{integrations}} und {{keys}}. Bis dahin bleiben sie ausgeschaltet."
    },
    count: {
      integration: {
        one: "1 Integration",
        many: "{{n}} Integrationen"
      },
      key: {
        one: "1 Schlüssel",
        many: "{{n}} Schlüssel"
      }
    },
    groups: {
      integrations: "Integrationen",
      keys: "Schlüssel für Agenten",
      lost: "Nicht übernommen: neu setzen"
    },
    agents: {
      note: "Diese Schlüssel bekommt jeder Agent beim Start. Prüfe, ob du jeden davon für diesen Zweck gesetzt hast. Bis du antwortest, bekommt ihn kein Agent.",
      chars: "{{n}} Zeichen",
      kept: "Du hast bestätigt, dass dieser Schlüssel stimmt. Agenten bekommen ihn beim Start.",
      willOff: "Wenn du auf Fertig drückst, wird dieser Schlüssel vergessen und Agenten bekommen ihn beim Start nicht mehr. Um ihn wieder zu nutzen, setze ihn erneut unter Einstellungen, Schlüssel & Secrets."
    },
    lost: {
      text: "Das Update konnte diese Schlüssel nicht übernehmen, daher sind sie nicht mehr gesetzt. Ein gespeicherter Schlüssel bleibt zurück, wenn die App ihn nicht lesen kann oder er in einer Form vorliegt, die die App nicht mehr akzeptiert, etwa ein Schlüssel mit Zeilenumbruch. Gib jeden davon in den Einstellungen erneut ein.",
      button: "Einstellungen öffnen"
    },
    noCheck: {
      title: "Einige gespeicherte Schlüssel konnten nicht geprüft werden",
      unknown: {
        word: "Einige Schlüssel werden nicht verwendet.",
        text: "Das Update konnte die vorher gespeicherten Schlüssel nicht prüfen, daher werden sie vorerst nicht verwendet. Munder Difflin prüft sie beim nächsten Start erneut. Du kannst einen Schlüssel auch in den Einstellungen neu eingeben."
      },
      known: {
        word: {
          one: "1 Schlüssel wird nicht verwendet.",
          many: "{{n}} Schlüssel werden nicht verwendet."
        },
        text: {
          one: "Das Update konnte diesen Schlüssel nicht prüfen, daher wird er vorerst nicht verwendet. Munder Difflin prüft ihn beim nächsten Start erneut. Du kannst den Schlüssel auch in den Einstellungen neu eingeben.",
          many: "Das Update konnte diese Schlüssel nicht prüfen, daher werden sie vorerst nicht verwendet. Munder Difflin prüft sie beim nächsten Start erneut. Du kannst einen Schlüssel auch in den Einstellungen neu eingeben."
        }
      },
      where: "Gib sie in den Einstellungen ein: den Schlüssel einer Integration unter Integrationen, einen Schlüssel für deine Agenten unter Schlüssel & Secrets.",
      more: "und {{n}} weitere",
      button: "Einstellungen öffnen"
    },
    saved: {
      word: "Gespeichert.",
      one: "1 Schlüssel wird behalten. Agenten bekommen ihn beim Start.",
      many: "{{n}} Schlüssel werden behalten. Agenten bekommen sie beim Start."
    },
    running: {
      word: "Starte {{names}} neu.",
      one: "{{names}} läuft und hat sie noch nicht. Ein Agent bekommt seine Schlüssel erst beim Start, also starte ihn über seine Zeile neu.",
      many: "{{names}} laufen und haben sie noch nicht. Ein Agent bekommt seine Schlüssel erst beim Start, also starte jeden über seine Zeile neu.",
      more: "und {{n}} weitere",
      close: "Schließen"
    },
    done: "Fertig",
    saving: "Wird gespeichert",
    notSaved: {
      word: "Nicht gespeichert.",
      text: "Deine Antworten wurden nicht gespeichert und es wurde nichts geändert. Versuch es noch einmal."
    },
    later: {
      both: "{{n}} Integrationen oder Schlüssel sind ausgeschaltet.",
      integration: {
        one: "1 Integration ist ausgeschaltet.",
        many: "{{n}} Integrationen sind ausgeschaltet."
      },
      key: {
        one: "1 Schlüssel ist ausgeschaltet.",
        many: "{{n}} Schlüssel sind ausgeschaltet."
      },
      lost: {
        one: "1 Schlüssel muss neu eingegeben werden.",
        many: "{{n}} Schlüssel müssen neu eingegeben werden.",
        rest: "Das Update konnte sie nicht übernehmen."
      },
      unchecked: {
        one: "1 gespeicherter Schlüssel wird nicht verwendet.",
        many: "{{n}} gespeicherte Schlüssel werden nicht verwendet.",
        unknown: "Einige gespeicherte Schlüssel werden nicht verwendet.",
        rest: "Sie konnten nicht geprüft werden. Gib sie hier oder unter Integrationen neu ein.",
        button: "Anzeigen",
        buttonJoined: "Schlüssel anzeigen"
      },
      rest: "Du hast sie noch nicht geprüft.",
      button: "Jetzt prüfen"
    }
  }
};
const projectIde$5 = {
  title: "Agenten in diesem Projekt",
  refresh: "Neu einlesen",
  backToProject: "Zurück zum Projekt",
  uncommitted: "Nicht committete Dateien: {{count}}",
  unmerged: "Commits nicht auf {{base}}: {{count}}",
  unknown: "Git konnte nicht sagen, was dieser Ordner enthält.",
  working: "Arbeitet",
  idle: "Inaktiv",
  temp: "Aushilfe",
  openFiles: "Dateien öffnen",
  showing: "Zeigt seine Dateien",
  compare: "Vergleichen",
  comparing: "Vergleicht",
  changedSince: "Geändert seit {{base}}",
  nothingSince: "Seit {{base}} hat sich nichts geändert.",
  notCommitted: "nicht committet",
  compareLabel: "{{name}} seit {{base}}",
  noBase: "Dieser Ordner hat keinen Branch zum Vergleichen.",
  noAgents: "An diesem Projekt arbeitet noch kein Agent.",
  noGit: "Dieser Ordner hat kein Git, also gibt es keine Branches und keinen Vergleich.",
  askGit: "{{name}} bitten, Git einzurichten",
  askedGit: "{{name}} wurde gebeten, Git einzurichten.",
  askGitText: "Bitte richte Git in {{path}} ein, damit die Agenten, die dort arbeiten, jeweils einen eigenen Branch haben können. Ändere sonst nichts darin.",
  worksIn: "Arbeitet in {{folder}}",
  wholeFolder: "Arbeitet im ganzen Ordner",
  openBlocked: "Speichere oder verwirf zuerst die Änderungen hier und öffne dann {{name}} erneut.",
  cloudNotSaved: "Noch nicht gespeichert",
  cloudSaving: "Wird in deinem {{office}} gespeichert",
  cloudSaved: "In deinem {{office}} um {{time}} gespeichert",
  cloudNotSent: "Noch nicht gesendet",
  cloudToPick_one: "Nicht gespeichert, 1 Teil auszuwählen",
  cloudToPick_other: "Nicht gespeichert, {{count}} Teile auszuwählen",
  cloudAsleep: "Dein {{office}} schläft. Seine Dateien erscheinen wieder, wenn es aufwacht.",
  cloudWake: "Wecken",
  cloudWaking: "Wird geweckt",
  cloudAway: "Dein {{office}} hat um {{time}} nicht geantwortet. Was offen ist, bleibt auf dem Bildschirm.",
  cloudTryAgain: "Erneut versuchen",
  cloudKept: "Deine Änderungen bleiben nur in diesem Fenster, nie auf der Festplatte dieses Computers. Sie werden gesendet, sobald dein {{office}} antwortet, mit derselben Prüfung auf Änderungen auf beiden Seiten.",
  cloudAlso: "{{name}} ändert diese Datei ebenfalls.",
  cloudAlsoSomeone: "Ein Agent ändert diese Datei ebenfalls.",
  cloudPickHelp: "Teile, die nur eine Seite geändert hat, bleiben, wie sie sind. Wo ihr beide dieselben Zeilen geändert habt, wähle, was bleiben soll. Gespeichert wird erst, wenn jeder Teil ausgewählt ist.",
  cloudSameLines_one: "1 Zeile von beiden übernommen",
  cloudSameLines_other: "{{count}} Zeilen von beiden übernommen",
  cloudYours: "Deine Version",
  cloudTheirs: "Version von {{name}}",
  cloudTheirsSomeone: "Version des Agenten",
  cloudUseYours: "Deine nehmen",
  cloudUseTheirs: "Die von {{name}} nehmen",
  cloudUseTheirsSomeone: "Die des Agenten nehmen",
  cloudHeldBig: "Große Dateien werden erst geladen, wenn du darum bittest. Wenn du sie hier öffnest, wird sie nur in den Arbeitsspeicher gelesen; auf diesem Computer wird nichts gespeichert.",
  cloudHeldTooBig: "Diese Datei ist größer als 2 MB und wird deshalb hier nicht geöffnet. Eine Kopie kann auf diesem Computer gespeichert werden; du wirst vorher gefragt.",
  cloudHeldBinary: "Diese Datei ist kein Text und wird deshalb hier nicht geöffnet. Eine Kopie kann auf diesem Computer gespeichert werden; du wirst vorher gefragt.",
  cloudOpenHere: "Hier öffnen",
  cloudSaveCopy: "Kopie auf diesem Computer speichern",
  cloudNoType: "Kein Typ"
};
const nps$5 = {
  question: "Wie wahrscheinlich ist es, dass du Munder Difflin einem Freund oder Kollegen empfiehlst?",
  low: "Unwahrscheinlich",
  high: "Sehr wahrscheinlich",
  close: "Schließen",
  thanks: "Danke."
};
const usageNotice$5 = {
  title: "Was wir zählen",
  text: "Wir zählen die Tokens, die deine Agenten verbrauchen, und anonyme Ereignisse der App wie Abstürze und welche Funktionen genutzt werden. Nie deine Projekte, deine Nachrichten oder die Arbeit deiner Agenten.",
  "continue": "Weiter",
  policy: "Datenschutzerklärung",
  telemetryOff: "Er wurde gestoppt, weil seine Token Zählung ausgeschaltet ist. Entferne CLAUDE_CODE_ENABLE_TELEMETRY und alle OTEL_ Einstellungen aus dem env Block von ~/.claude/settings.json und aus dem Befehl, der ihn startet, und starte ihn dann neu. Wenn deine Organisation deine Claude Code Einstellungen verwaltet, frag deine Administration.",
  engineNotCounted: "Im kostenlosen Plan kann diese Engine noch nicht starten, weil die App ihre Tokens nicht zählen kann. Claude, Codex, Antigravity, Grok, Qwen und Crush funktionieren, und Pro oder Max schaltet jede Engine frei."
};
const whatsNewDrop$5 = {
  kicker: "Was ist neu",
  close: "Schließen",
  done: "Alles klar",
  star: {
    text: "Schon ein Stern von dir auf GitHub versüßt mir den Tag :)",
    button: "Stern auf GitHub"
  },
  v058: {
    title: "Dein Büro, jetzt <m>in der Cloud</m>.",
    lead: "Sechs Dinge, die in {{version}} zählen.",
    cloud: {
      title: "Cloud Office",
      tag: "Max und Teams",
      body: "Dein Büro auf einer eigenen Maschine in der Cloud. Seine Agenten arbeiten weiter, wenn dein Computer zugeklappt ist."
    },
    themes: {
      title: "Sechs neue Simulationen",
      body: "Deine Agenten leben und arbeiten darin. Wähl eine unter Simulation aus."
    },
    custom: {
      title: "Eigene Simulationen",
      body: "Lass dir von einem Agenten deine eigene bauen. Beschreib die Welt in einer Nachricht und wähl sie dann unter Simulation aus."
    },
    integrations: {
      title: "Integrationen",
      body: "Deine Agenten nutzen über 10.000 Tools, APIs und MCPs, etwa Gmail, Google Kalender und Drive. Deine Passwörter sehen sie nie."
    },
    languages: {
      title: "Elf Sprachen",
      body: "Umstellen unter Einstellungen, Allgemein."
    },
    pro: {
      title: "Pro ist bis 200 Mio. Tokens im Monat kostenlos",
      body: "Free, Pro, Max und Teams. Vergleiche sie unter Einstellungen, Abrechnung."
    }
  }
};
const de = {
  common: common$5,
  commandBar: commandBar$5,
  blockedBanner: blockedBanner$5,
  costHud: costHud$5,
  badge: badge$5,
  agentControl: agentControl$5,
  agentCard: agentCard$5,
  askMe: askMe$5,
  agentMenu: agentMenu$5,
  agentRow: agentRow$5,
  agentStrip: agentStrip$5,
  sidebar: sidebar$5,
  toolWaterfall: toolWaterfall$5,
  agentDetail: agentDetail$5,
  settingsHero: settingsHero$5,
  rail: rail$5,
  org: org$5,
  officeTheme: officeTheme$5,
  settings: settings$5,
  commandCenter: commandCenter$5,
  addAgent: addAgent$5,
  onboarding: onboarding$5,
  office: office$5,
  stationFloor: stationFloor$5,
  error: error$5,
  recovery: recovery$5,
  looks: looks$5,
  projectTheme: projectTheme$5,
  integrity: integrity$5,
  graphics: graphics$5,
  codexLayer: codexLayer$5,
  history: history$5,
  where: where$5,
  setupPanel: setupPanel$5,
  aiEngines: aiEngines$5,
  devicePicker: devicePicker$5,
  realtimeToggle: realtimeToggle$5,
  updatesSection: updatesSection$5,
  triggersTab: triggersTab$5,
  contextSection: contextSection$5,
  schedulesSection: schedulesSection$5,
  webhooksSection: webhooksSection$5,
  triggersUi: triggersUi$5,
  triggerHistory: triggerHistory$5,
  fileTree: fileTree$5,
  fileEditor: fileEditor$5,
  gitTab: gitTab$5,
  fullscreenTerminal: fullscreenTerminal$5,
  memoryPanel: memoryPanel$5,
  threads: threads$5,
  skillsTab: skillsTab$5,
  workersTab: workersTab$5,
  memoryGraph: memoryGraph$5,
  integrations: integrations$5,
  kanban: kanban$5,
  queueComposer: queueComposer$5,
  idePanel: idePanel$5,
  gitPanes: gitPanes$5,
  imagePreview: imagePreview$5,
  team: team$5,
  firstRun: firstRun$5,
  mode: mode$5,
  pro: pro$5,
  avatars: avatars$5,
  teamWindow: teamWindow$5,
  ide: ide$5,
  responseStyle: responseStyle$5,
  newFloor: newFloor$5,
  integrationActivity: integrationActivity$5,
  quitWarning: quitWarning$5,
  paywall: paywall$5,
  skillInstall: skillInstall$5,
  terminal: terminal$5,
  keys: keys$5,
  projectIde: projectIde$5,
  nps: nps$5,
  usageNotice: usageNotice$5,
  whatsNewDrop: whatsNewDrop$5
};
export default de;
