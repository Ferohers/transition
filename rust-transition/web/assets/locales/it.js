const common$3 = {
  on: "attivo",
  off: "disattivo",
  cancel: "annulla",
  save: "salva",
  close: "chiudi",
  back: "indietro",
  next: "avanti",
  finish: "fine",
  saving: "salvataggio...",
  copy: "copia",
  "delete": "elimina",
  hide: "nascondi",
  show: "mostra",
  search: "cerca",
  tokens: "token",
  restarting: "riavvio…",
  add: "aggiungi",
  errorDetail: "Dettaglio: {{detail}}",
  "continue": "continua"
};
const commandBar$3 = {
  free: "libero",
  skill: "/skill",
  quick: "rapido",
  placeholder: "Scrivi un comando",
  placeholderBusy: "Ada sta lavorando...",
  placeholderBlocked: "Ada ha bisogno di te...",
  send: "invia",
  busyNote: "Ada sta usando uno strumento. Metti in coda o premi pausa.",
  blockedNote: "Serve un'approvazione."
};
const blockedBanner$3 = {
  needsYou: "ha bisogno di te"
};
const costHud$3 = {
  spendCap: "Limite di spesa",
  none: "nessuno",
  usd: "USD",
  off: "(disattivato)",
  thisSession: "{{usd}} in questa sessione",
  thisSessionWithCap: "{{usd}} in questa sessione / {{cap}}",
  audioTokens: "token audio: {{input}} in entrata · {{output}} in uscita",
  overCap: "Limite di spesa superato: è ora di chiudere.",
  nearCap: "Ti stai avvicinando al limite di spesa.",
  lastSession: "Ultima sessione: {{usd}}",
  noSession: "Nessuna sessione vocale attiva.",
  compactTitle: "{{count}} token audio vocali in questa sessione",
  tok: "tok"
};
const badge$3 = {
  idle: "inattivo",
  thinking: "al lavoro",
  working: "al lavoro",
  waiting: "in attesa",
  blocked: "ha bisogno di te",
  success: "fatto",
  ghost: "uscito",
  compacting: "compattazione",
  looping: "in loop",
  typing: "la tua bozza"
};
const agentControl$3 = {
  deliveryPaused: "messaggi in coda trattenuti (tutto il piano)",
  halting: "arresto dopo questo passaggio…",
  steersQueued: "{{count}} note in attesa",
  steerPlaceholder: "invia una nota a questo agente… (arriva come contesto al suo prossimo turno, nel terminale non viene digitato nulla)",
  steer: "indirizza",
  flashResumed: "strumenti di nuovo consentiti",
  flashPaused: "strumenti bloccati dalla prossima chiamata",
  flashHalt: "si fermerà dopo il passaggio corrente",
  flashSteer: "nota in coda, arriva al suo prossimo turno",
  allowTools: "consenti strumenti",
  allowToolsTip: "Restituisci gli strumenti. L'agente mantiene la sessione e riprende da dove si era fermato.",
  allowToolsAria: "Consenti di nuovo gli strumenti",
  blockTools: "blocca strumenti",
  blockToolsTip: "L'agente continua a ragionare e a parlarti, ma non può leggere, scrivere o eseguire nulla finché non lo consenti di nuovo. Immediato e reversibile.",
  blockToolsAria: "Impedisci a questo agente di usare strumenti",
  stopAfterStep: "ferma dopo questo passaggio",
  stopAfterStepTip: 'Lascia che finisca il passaggio in corso, poi si ferma. Il processo e la sua sessione restano, quindi "riavvia e continua" può riprenderlo. Per terminare subito il processo, usa la X.',
  stopAfterStepAria: "Ferma questo agente dopo il passaggio corrente",
  steerTip: "Passa una nota all'agente alla fine del suo turno. Non interrompe ciò che sta facendo e nel suo terminale non viene digitato nulla.",
  steerAria: "Invia una nota a questo agente"
};
const agentCard$3 = {
  boss: "CAPO",
  contextTitle: "Contesto: {{used}} / {{limit}} token ({{pct}}%)",
  contextGaugeTitle: "Indicatore del contesto: si riempie quando l'agente segnala attività",
  doingTasks: "al lavoro su {{count}} attività: clicca per aprire",
  doingTasksPlural: "al lavoro su {{count}} attività: clicca per aprire",
  editNote: "Modifica nota privata",
  addNote: "Aggiungi nota privata",
  editNoteAria: "Modifica la nota per {{name}}",
  noteAria: "Nota per {{name}}"
};
const askMe$3 = {
  emptyTitle: "Al momento non serve nulla da te. 🌿",
  emptySub: "Quando il team blocca un'attività in attesa di un tuo input (una domanda a cui rispondere o un compito che solo tu puoi svolgere), compare qui (e sulla bacheca CHIEDIMI sul piano).",
  openDetail: "apri il dettaglio completo dell'attività",
  dismissTitle: "ignora: toglila dalla bacheca CHIEDIMI senza rispondere (la cronologia resta)",
  dismissAria: "ignora questa richiesta",
  answerPlaceholder: "La tua risposta, oppure 'fatto' con il risultato… (Ctrl+Enter per inviare)",
  sending: "invio…",
  respond: "rispondi e sblocca",
  viewAnswers: "VEDI {{count}} RISPOSTA PRECEDENTE",
  viewAnswersPlural: "VEDI {{count}} RISPOSTE PRECEDENTI",
  viewAnswersHistory: "apri il dettaglio dell'attività con tutta la cronologia di domande e risposte",
  blockingDownstream: "BLOCCA {{count}} ATTIVITÀ A VALLE",
  blockingDownstreamPlural: "BLOCCA {{count}} ATTIVITÀ A VALLE",
  more: "… +{{count}} altre",
  kind: {
    choose: "SCEGLI",
    question: "DOMANDA"
  },
  pickAny: "SCELTA MULTIPLA",
  asked: "chiesto {{when}}",
  recommended: "CONSIGLIATO",
  notePlaceholder: "Altro, oppure una nota (facoltativa)… (Ctrl+Enter per inviare)",
  answerWith: "risposta: {{choice}}",
  pickFirst: "scegli un'opzione o scrivi una nota",
  answered: "RISPOSTA DATA",
  answeredAt: "risposto {{when}}",
  notSent: "non inviato",
  gone: "La domanda è cambiata o è stata chiusa mentre scrivevi.",
  goneKept: "Ecco cosa avevi scritto, da copiare se ti serve ancora:",
  failed: "La tua risposta è ancora nel campo. Riprova."
};
const agentMenu$3 = {
  open: "Apri",
  message: "Invia messaggio",
  pauseTools: "Sospendi strumenti",
  resumeTools: "Riprendi strumenti",
  hold: "Prendi in 1:1",
  release: "Rilascia 1:1",
  rename: "Rinomina",
  addNote: "Aggiungi nota",
  editNote: "Modifica nota",
  archive: "Archivia"
};
const agentRow$3 = {
  crashed: "CRASH",
  stopped: "FERMATO",
  finished: "TERMINATO",
  noProject: "NESSUN PROGETTO",
  contextTitle: "Contesto al {{pct}}% della finestra",
  noSession: "nessuna sessione",
  oneOnOne: "In 1:1 con te, l'orchestratore non lo tocca"
};
const agentStrip$3 = {
  privateNote: "NOTA PRIVATA · {{name}}",
  done: "Fatto",
  closeNoteEditor: "Chiudi l'editor della nota",
  notePlaceholder: "una riga per punto…",
  oneLineOneBullet: "una riga = un punto · esc per chiudere",
  addAgent: "aggiungi agente",
  restoringTitle: "Gli agenti della sessione precedente vengono riavviati con i loro id originali, così memoria e posta in arrivo si ricollegano.",
  restoreTitle: "Sessione precedente: {{names}}",
  restoringTeam: "ripristino del team…",
  restoreTeam: "ripristina team ({{count}}) ▴",
  previousSession: "sessione precedente",
  restorable: "{{name}}: ripristinabile dall'ultima sessione",
  dismiss: "Scarta {{name}}: rimuovilo per sempre dall'elenco di ripristino",
  dismissAria: "Scarta {{name}}",
  restoreAll: "ripristina tutti ({{count}})"
};
const sidebar$3 = {
  terminal: "terminale",
  history: "cronologia",
  git: "git",
  messages: "messaggi",
  traces: "tracce"
};
const toolWaterfall$3 = {
  fresh: "nuovi {{tokens}}t",
  cache: "cache {{tokens}}t ({{pct}}%)",
  total: "{{tokens}}t in totale",
  noTelemetry: "ancora nessuna telemetria dal vivo: avvia o riavvia questo agente per strumentarlo",
  empty: "Ancora nessuna chiamata a strumenti registrata. Ogni strumento che l'agente esegue compare qui con la sua durata reale.",
  barOk: "{{tool}} · {{ms}}ms · riuscito",
  barFailed: "{{tool}} · {{ms}}ms · non riuscito"
};
const agentDetail$3 = {
  open: "apri",
  opening: "...",
  ok: "ok",
  err: "err",
  inFullscreen: "In modalità focus",
  fullscreenDesc: "Questo terminale è aperto in modalità focus. Premi Esc o esci dalla modalità focus per riportarlo qui.",
  noPty: "Nessun PTY",
  noPtyDesc: 'Questo agente non ha un terminale attivo. Avvia un agente con "aggiungi agente" per usare la scheda del terminale.',
  killConfirm: "Chiudere {{name}}? Il processo PTY verrà terminato e l'agente archiviato (resta nella cronologia, fuori dal piano). Una cartella di lavoro con modifiche non committate viene conservata.",
  ideTip: "Apri l'IDE: sfoglia e modifica i file in {{project}} e vedi le modifiche non committate come diff.",
  terminalTip: "Apri l'app terminale di sistema in {{cwd}}: una normale shell nella cartella di questo agente, separata dal terminale dell'agente.",
  openIde: "Apri l'IDE",
  ide: "IDE",
  openTerminalAria: "Apri un terminale di sistema nella cartella di questo agente"
};
const settingsHero$3 = {
  sponsoredBy: "Sponsorizzato da",
  visit: "visita",
  whatsNew: "novità",
  whatsNewTitle: "Mostra le note di rilascio dell'ultimo aggiornamento che ti è stato segnalato",
  starOnGitHub: "metti una stella su GitHub",
  reportProblem: "segnala un problema",
  fullChangelog: "changelog completo →",
  announcement: "Annuncio",
  proLaunch: "La v0.5.0 arriva con Munder Difflin Pro.",
  proCommunityFree: "Community resta gratuita, resta aperta e continua a ricevere aggiornamenti.",
  proParagraph: "Pro arriva con nuove funzioni e integrazioni, con altre in uscita durante l'anno, e resta un passo avanti a Community, per gli utenti esperti che vogliono tutto il potenziale degli agenti di programmazione e degli harness per agenti. La roadmap di Pro include anche un'app mobile.",
  foundersWallTitle: "Sei sul Muro dei fondatori?",
  foundersWallBody: "Un mese di Munder Difflin Pro gratis, poi il 50% di sconto sul piano annuale. Per le prime 100 persone sul muro.",
  seeTheWall: "vedi il muro",
  joinDiscord: "unisciti a Discord",
  account: {
    signedInAs: "Accesso effettuato come {{email}}",
    allowance: "Pro gratuito questo mese: {{used}} di {{tokens}} token usati. Si azzera il {{date}}.",
    allowanceSpent: "Il Pro gratuito di questo mese è esaurito. Torna disponibile il {{date}}.",
    signedIn: "Accesso effettuato su questo computer"
  },
  plans: {
    title: "Cosa aggiungono i piani a pagamento",
    pro: "PRO sblocca lo spazio di lavoro professionale per una persona: la suite desktop completa e tutte le funzioni per chi lavora da solo, con una sola chiave di licenza.",
    teams: "TEAMS mette i cloni di tutto il team su un unico piano: messaggi cifrati tra computer, posti su invito e un'unica console per gestire tutto.",
    cta: "Vedi i piani sul sito"
  }
};
const rail$3 = {
  addAgent: "Aggiungi un agente",
  agents: "Agenti",
  collapse: "Comprimi la barra laterale",
  company: "Azienda",
  dashboard: "Dashboard",
  expand: "Espandi la barra laterale",
  inbox: "Posta in arrivo",
  memory: "Memoria",
  newTask: "Nuova attività",
  org: "Organigramma",
  projects: "Progetti",
  requests: "Richieste",
  tasks: "Attività",
  team: "Team",
  title: "Navigazione",
  unassigned: "Non assegnate",
  work: "Lavoro"
};
const org$3 = {
  active: "Attivi",
  chart: "Schema",
  list: "Elenco",
  colAgent: "Agente",
  colRole: "Ruolo",
  colModel: "Modello",
  colStatus: "Stato"
};
const officeTheme$3 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "Un corpo docente magico al lavoro"
    },
    "open-seas": {
      name: "One Fragment",
      description: "Un equipaggio su una nave di legno"
    },
    playroom: {
      name: "Toy Tale",
      description: "Una squadra di giocattoli al lavoro"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "Una squadra sotto le luci al neon"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "Una squadra nell’ufficio esecutivo"
    },
    "hacker-house": {
      name: "South of Market",
      description: "Una startup in una casa condivisa"
    }
  },
  title: "Tema dell'ufficio",
  notRead: "Impossibile leggere il tema di questo ufficio. Riapri Impostazioni per riprovare.",
  forProject: "Il piano per {{project}}. Ogni progetto ha il suo.",
  current: "attuale",
  onSave: "cambia al salvataggio",
  on: "Attivo",
  off: "Disattivo",
  keepsAgents: "Al salvataggio, ogni agente passa a {{label}}. Nomi, memoria e lavoro restano; cambia solo l'aspetto."
};
const settings$3 = {
  billing: {
    title: "Piani",
    period: "Periodo di fatturazione",
    monthly: "Mensile",
    perMonth: "al mese",
    perYear: "all'anno",
    perSeatMonth: "a posto al mese",
    perSeatYear: "a posto all'anno",
    current: "Il tuo piano",
    priceLater: "Prezzo sul nostro sito",
    comingSoon: "In arrivo",
    plan: {
      free: {
        name: "Gratuito",
        blurb: "Le funzioni Pro fino alla quota mensile gratuita di token."
      },
      pro: {
        name: "Pro",
        blurb: "Tutte le funzioni Pro, senza limite di token."
      },
      cloud: {
        name: "Max",
        blurb: "Pro incluso, e il tuo ufficio su una macchina tutta sua che non si spegne mai."
      },
      teams: {
        name: "Teams",
        blurb: "Pro per ogni posto, un amministratore e sandbox di team di qualsiasi dimensione."
      }
    },
    alwaysOn: "Un agente sempre attivo",
    mobile: "App mobile",
    size: {
      words: "{{cpus}} CPU, {{memory}} di memoria, {{disk}} GB di disco"
    },
    opened: "Aperto nel browser. Quando torni, il tuo piano qui si aggiorna.",
    dashboard: "Apri il pannello di fatturazione",
    manageOpened: "La fatturazione è aperta nel browser. Lì cambi la carta, passi da mensile ad annuale o viceversa, oppure annulli.",
    plusTax: "I prezzi sono al netto delle tasse, aggiunte dove previste.",
    notOpened: "Non è stato possibile aprire il browser.",
    endsAt: "Pagato fino al {{date}}.",
    cancelAtEnd: "Il tuo Cloud Office si ferma il {{date}}. Pro resta attivo fino ad allora.",
    grandfathered: "Rinnovi al prezzo che hai pagato la prima volta.",
    teams: {
      setUp: "Crea un team"
    }
  },
  codexFolders: {
    title: "Cartelle Codex che hai consentito",
    desc: "Un agente Codex in una di queste cartelle esegue gli hook, i server MCP e le regole della cartella. Revoca per impedirlo dal prossimo avvio.",
    withdraw: "revoca",
    empty: "Nessuna. Un agente Codex la cui cartella ha impostazioni Codex proprie aspetta il tuo OK prima di avviarsi.",
    waitingTitle: "In attesa del tuo OK",
    waitingDesc: "Un agente temporaneo, o un agente assunto a voce, ha provato ad avviarsi in queste cartelle. Non ha uno schermo su cui chiedertelo, quindi non è partito. Consenti una cartella solo se ti fidi del suo repository.",
    allow: "consenti"
  },
  title: "IMPOSTAZIONI",
  changeHomeTitle: "CAMBIA CARTELLA HOME",
  resetTitle: "RIPRISTINARE TUTTO?",
  close: "Chiudi",
  save: "Salva",
  change: "cambia...",
  apply: "applicazione...",
  moveAndRestart: "sposta e riavvia",
  switchAndRestart: "cambia e riavvia",
  resetting: "ripristino...",
  eraseEverything: "cancella tutto e riavvia",
  nav: {
    general: "Generali",
    theme: "Tema",
    prerequisites: "Prerequisiti",
    agentsModels: "Agenti e modelli",
    cloudOffice: "Cloud Office",
    billing: "Fatturazione",
    autonomyBudgets: "Autonomia e budget",
    connections: "Connessioni",
    voice: "Voce dell'orchestratore",
    dictation: "Dettatura e riunioni",
    memoryKnowledge: "Memoria e conoscenza",
    keysSecrets: "Chiavi e segreti",
    developer: "Sviluppatore"
  },
  developer: {
    cloud: {
      title: "Cloud Office (sviluppo)",
      connect: "Connetti a un daemon locale",
      connectDesc: "Mostra la sezione Cloud Office collegata a un daemon su questo computer. Solo per build compilate dai sorgenti.",
      address: "Indirizzo",
      key: "Chiave",
      connected: "Connesso al daemon locale, {{n}} agenti",
      nothing: "Nessun servizio in ascolto su quell'indirizzo."
    }
  },
  changeHome: {
    newHome: "Nuova cartella home",
    moveTitle: "Sposta i dati esistenti (consigliato)",
    moveDesc: "Copia l'hive di questo harness (ogni agente, memoria, attività) e il palace della memoria semantica nella nuova cartella. La vecchia cartella resta intatta come backup da eliminare in seguito.",
    freshTitle: "Ricomincia da zero",
    freshDesc: "Punta l'harness sulla nuova cartella (vuota). I dati esistenti restano nella vecchia cartella, semplicemente inutilizzati."
  },
  resetConfirm: {
    body: "Questo cancella per sempre tutti i ricordi di {{godName}} e l'intero hive, e non si può annullare. Le sessioni in corso verranno terminate e l'app si riavvierà nella configurazione iniziale. Sei sicuro?"
  },
  general: {
    homeFolder: "Cartella home",
    openLastHive: "Salta la scelta della configurazione all'avvio",
    openLastHiveDesc: "Riapri subito questa cartella invece di chiedere quale configurazione aprire. Attivalo su un computer senza nessuno davanti, dove la scelta bloccherebbe tutto finché qualcuno non clicca.",
    environment: "Ambiente",
    keepAwake: "Tieni il Mac attivo mentre gli agenti lavorano",
    keepAwakeDesc: "Impedisce lo stop del display così pianificazioni e terminali continuano a partire in orario. Consuma batteria: meglio con l'alimentatore.",
    keepAgentOrder: "Mantieni il mio ordine degli agenti",
    keepAgentOrderInfo: "Disattivo: la barra laterale mette in cima gli agenti usati più di recente. Attivo: l'ordine resta come l'hai impostato. Trascina la maniglia sotto l'immagine di un agente per spostarlo nel suo progetto, o trascina il nome di un progetto per spostare l'intero progetto. Funzionano anche Sposta su e Sposta giù nel menu della riga. Ha effetto quando premi Salva.",
    remainingQuota: "Quota residua",
    quotaDesktop: "Mostra su desktop",
    quotaMobile: "Mostra su dispositivi mobili",
    resetQuota: "Ripristina posizione del widget",
    moveQuota: "Trascina o usa i tasti freccia per spostare il widget",
    hideQuota: "Nascondi il widget della quota fino alla riattivazione in Generali",
    sidebarGroupByProject: "Raggruppa gli agenti per progetto",
    sidebarGroupByProjectInfo: "Disattiva per mostrare un unico elenco. L’orchestratore resta in cima e le assegnazioni restano invariate.",
    sidebarAgentsNotesOnly: "La barra laterale mostra solo agenti e note",
    sidebarAgentsNotesOnlyInfo: "Attivo: ogni agente nella barra laterale mostra nome, stato e nota, senza la riga Chiedimi e senza attività. Le domande restano in attesa sotto la campanella in alto a destra.",
    simpleMode: "Spiega le cose in modo semplice",
    simpleModeDesc: "Gli agenti ti aggiornano con parole semplici invece che in gergo tecnico.",
    graphics: "Grafica",
    graphicsDesc: "Come l'app disegna i terminali e il piano. Auto usa la scheda grafica (GPU) quando funziona e il processore (CPU) quando no. Scegli CPU solo se il piano o i terminali restano vuoti o sfarfallano. Si applica dal prossimo avvio.",
    notifications: "Notifiche",
    desktopNotifications: "Notifiche desktop",
    desktopNotificationsDesc: "Notifiche native quando un agente finisce o ha bisogno di un tuo input.",
    maintenance: "Manutenzione",
    autoCompact: "Compattazione automatica pianificata",
    autoCompactDesc: "Compatta un agente quando il suo contesto supera la soglia, alla fine del turno. Un motore che non riporta il conteggio dei token viene invece compattato a intervalli. Attiva per impostazione predefinita. Imposta soglia e intervallo in Automazioni (Trigger in Classic).",
    autoUpdate: "Aggiornamento automatico",
    autoUpdateDesc: "Controlla le release su GitHub e scarica gli aggiornamenti in background; scegli tu quando riavviare. Non si riavvia mai da solo.",
    telemetry: "Dati di utilizzo",
    telemetryRequired: "Obbligatorio",
    language: "Lingua",
    languageDesc: "Scegli la lingua dell'interfaccia dell'app. L'inglese è quella predefinita.",
    dangerZone: "ZONA PERICOLOSA",
    dangerDesc: "Il ripristino cancella i ricordi di {{godName}}, l'intero hive (ogni agente, messaggio, attività e la bacheca), il palace della memoria semantica e tutte le impostazioni, poi ti riporta alla configurazione iniziale.",
    resetStartOver: "ripristina e ricomincia",
    arabicTerminal: "Testo arabo / RTL nei terminali",
    arabicTerminalDesc: "Disegna i terminali con il motore di testo del browser, così l'arabo si lega correttamente e si legge da destra a sinistra (xterm non ha un supporto bidi proprio). Disattivo usa il renderer GPU: più veloce, ma non gestisce l'RTL. Vale sia per i terminali aperti sia per quelli nuovi.",
    arabicTerminalFollowsLanguage: "Segue la lingua dell'app. Cambialo qui per scegliere tu in un senso o nell'altro: la scelta resta anche se cambi di nuovo lingua.",
    seasonTheme: "Decorazioni di Halloween",
    seasonThemeDesc: "Zucche, pipistrelli e costumi. Solo con il tema Munder Difflin."
  },
  agentsModels: {
    defaultModel: "Modello predefinito degli agenti",
    defaultModelDesc: 'Ogni nuovo agente Claude avviato ({{godName}} compreso) parte con questo modello, salvo scelta diversa per singolo agente. Indicato con "· predefinito" nei selettori dei modelli.',
    savedNote: "salvato: vale per i nuovi agenti avviati",
    saveFailed: "salvataggio non riuscito",
    advanced: "Avanzate",
    maxTurns: "Turni massimi per esecuzione",
    unlimited: "illimitati",
    blankUnlimited: "vuoto = illimitati"
  },
  autonomy: {
    autonomy: "Autonomia",
    autoOn: "Autonomo: gli agenti agiscono senza chiedere",
    autoOff: "Chiedi prima: gli agenti si fermano per l'approvazione degli strumenti",
    autoDesc: "Vale per i nuovi agenti avviati (il comando di ogni agente può comunque sovrascriverlo).",
    lasting: "{{god}} può aggiungere agenti permanenti",
    lastingOn: "{{god}} può aggiungere un agente che resta in organico senza chiedertelo. Ognuno spende token che non hai approvato e compare nella tua Posta in arrivo.",
    lastingOff: "Solo tu. Una richiesta di {{god}} resta in attesa e parte se attivi questa opzione.",
    lastingYes: "io e {{god}}",
    lastingNo: "solo io",
    autonomous: "autonomo",
    askFirst: "chiedi prima",
    breaker: "Interruttore di sicurezza",
    breakerDesc: "Protegge da agenti e spese fuori controllo. L'interruttore prima indirizza, poi limita, poi ferma un agente che supera queste soglie.",
    velocity: "velocità dei token (tok/min)",
    velocityPlaceholder: "es. 200000",
    repeatedLimit: "limite di strumenti ripetuti",
    errorStormLimit: "limite di raffiche di errori",
    defaultPlaceholder: "predefinito",
    hardStop: "Arresto forzato",
    hardStopDesc: "Quando scatta, TERMINA l'agente invece di limitarlo soltanto. Disattivo = prima indirizza (consigliato).",
    killOnTrip: "termina allo scatto",
    steerFirst: "prima indirizza",
    saved: "salvato",
    hygiene: "Archiviazione",
    hygieneDesc: "Le schede vecchie passano a un archivio accanto al registro e restano cercabili in Archiviate nella schermata Attività. Una domanda che aspetta da troppo viene segnalata, mai archiviata. Oltre il limite di token, a {{godName}} viene chiesto una volta di condensare la bacheca; prima il testo completo viene salvato in board-archive.md.",
    ticketPrefix: "Prefisso delle chiavi dei ticket",
    ticketPrefixHint: "Tre lettere maiuscole o cifre, la prima deve essere una lettera. Le nuove schede ricevono chiavi come {{example}}.",
    hygieneField: {
      doneArchiveDays: "archivia le attività completate dopo (giorni)",
      staleFlagDays: "segnala le attività ferme dopo (giorni)",
      staleArchiveDays: "archivia le attività ferme dopo (giorni)",
      askNagDays: "ricorda una domanda aperta dopo (giorni)",
      boardTokenCap: "condensa la bacheca oltre (token)"
    }
  },
  memory: {
    semanticMemory: "Cerca in tutta la memoria",
    crossSession: "Richiamo tra sessioni",
    crossSessionDesc: "Le note degli agenti vengono indicizzate, così il team può cercarle per significato e non solo per parole esatte.",
    kg: "Grafo della conoscenza",
    kgTitle: "Base di conoscenza aziendale",
    kgDesc: "Aggiungi documenti, immagini e PDF; gli agenti li consultano quando serve con lo strumento kg.",
    adding: "aggiunta…",
    addFiles: "aggiungi file…",
    docCount: "{{count}} documento indicizzato",
    docCountPlural: "{{count}} documenti indicizzati",
    modelDesc: "Veloce copre l'inglese. Multilingue copre tutte le lingue e scarica un modello più grande.",
    folder: "Cartella della memoria",
    noFolder: "Creata la prima volta che un agente scrive una nota.",
    reveal: "Mostra nella cartella",
    codex: {
      title: "Memorie di Codex nella ricerca",
      desc: "Copia nella ricerca ciò che un agente Codex ricorda da solo, così gli altri agenti possono trovarlo. Solo le memorie, mai le sue sessioni o i log. Disattivato finché non lo attivi: una memoria di Codex può contenere dati di una persona o di un cliente.",
      on: "Copiato nella ricerca",
      off: "Non copiato"
    }
  },
  connections: {
    responder: {
      heading: "Chi risponde ai messaggi in arrivo",
      hint: "Una richiesta da Slack o il messaggio di un collega arriva a questo agente. Se non è in esecuzione, se ne occupa {{godName}}.",
      orchestrator: "{{godName}} (consigliato)",
      temp: "Un agente temporaneo",
      tempClone: "Un agente temporaneo, clone di {{name}}"
    },
    slack: "Slack",
    slackIntegration: "Integrazione Slack",
    showSlackHelp: "Mostra i passaggi per collegare Slack",
    slackDesc: "Il tuo team invia lavoro da un thread di Slack e legge la risposta nello stesso thread. Risponde {{godName}}, a meno che tu non abbia scelto un altro agente in cima a questa scheda.",
    connected: "● Connesso",
    notConnected: "○ Non connesso",
    signingSecret: "Segreto di firma",
    signingSecretPlaceholder: "App Slack -> Basic Information -> Signing Secret",
    botToken: "Token del bot",
    channelId: "ID canale (facoltativo)",
    channelPlaceholder: "C0123... o vuoto per tutti",
    port: "Porta",
    proactivePosting: "Pubblicazione proattiva (avviata dall'app): disattivata per impostazione predefinita",
    start: "avvia",
    connectedBtn: "connesso",
    stop: "ferma",
    listening: "in ascolto",
    stopped: "fermato",
    requestUrl: "Request URL: incollalo in Event Subscriptions di Slack",
    lastRequestUrl: "ultimo Request URL: Slack lo riusa finché non premi Ferma",
    slackHint: "Nella tua app Slack: attiva Event Subscriptions, aggiungi l'evento bot message.channels / message.groups, imposta il Request URL qui sopra e reinstalla nel tuo spazio di lavoro. L'URL del tunnel cambia a ogni riavvio, quindi incollalo di nuovo dopo aver premuto ancora Avvia.",
    webhooks: "Trigger webhook",
    showWebhookHelp: "Mostra il formato API dei webhook",
    webhooksDesc: "Un endpoint per chiamante, ognuno con il suo segreto e la sua modalità. Condividono tutti un unico server, quindi un webhook in più non costa nulla.",
    listeningOn: "● In ascolto",
    notListening: "○ Non in ascolto",
    addWebhook: "aggiungi webhook",
    webhookWarning: "Ogni webhook che attivi è un endpoint PUBBLICO a cui chiunque abbia il suo segreto può inviare dati. Quelli nuovi partono disattivati.",
    noWebhooks: "Ancora nessun webhook. Aggiungine uno per dare a uno strumento un URL a cui passare lavoro.",
    namePlaceholder: "chi lo chiama?",
    sure: "sicuro?",
    url: "URL",
    endpointPlaceholder: "parte quando il server dei webhook è in ascolto",
    secret: "Segreto",
    rotate: "rigenera",
    mode: "Modalità",
    webhooksHint: "I chiamanti fanno POST all'URL di un webhook con il suo segreto nell'header x-md-webhook-secret. Ognuno verifica i body con il proprio schema JSON: modificalo nella scheda Trigger del Centro di comando di {{godName}}, dove c'è anche la cronologia di tutto ciò che è arrivato.",
    slackWay: {
      heading: "Come Slack raggiunge l'ufficio",
      laptop: "Uno alla volta. Ogni modo richiede l'ufficio aperto e il portatile acceso.",
      polling: {
        label: "Controlla i messaggi",
        hint: "Consigliato. Un token, nessun URL pubblico. Recupera dopo le interruzioni.",
        foot: "L'ufficio chiede a Slack i nuovi messaggi a intervalli regolari. Un messaggio arrivato mentre il portatile è in stop viene raccolto al controllo successivo."
      },
      help: {
        polling: "Collega Slack, controllando i messaggi\n\n1. api.slack.com/apps › Create New App › From scratch. Chiamala Munder Difflin e scegli il tuo spazio di lavoro.\n2. OAuth & Permissions › Bot Token Scopes: aggiungi channels:history, groups:history, chat:write e files:read. Installa nello spazio di lavoro.\n3. Copia il Bot User OAuth Token (xoxb) nel campo Token del bot qui, e l'ID del canale in Canale.\n4. Invita il bot in quel canale: /invite @MunderDifflin\n5. Premi Prova connessione, poi Attiva. Niente Event Subscriptions, niente Request URL.",
        socket: "Collega Slack, restando connesso\n\n1. api.slack.com/apps › Create New App › From scratch. Chiamala Munder Difflin e scegli il tuo spazio di lavoro.\n2. OAuth & Permissions › Bot Token Scopes: aggiungi channels:history, groups:history, chat:write e files:read. Installa nello spazio di lavoro e copia il Bot User OAuth Token (xoxb) in Token del bot qui.\n3. Socket Mode › Enable Socket Mode. Basic Information › App Level Tokens › Generate, scope connections:write. Copia il token (xapp) in Token dell'app qui.\n4. Event Subscriptions › Enable Events › Subscribe to bot events: aggiungi message.channels e message.groups. Il Request URL non serve. Salva, e reinstalla se Slack lo chiede.\n5. Invita il bot nel canale: /invite @MunderDifflin, metti l'ID del canale in Canale, premi Prova connessione, poi Attiva.",
        webhook: "Collega Slack, lasciando che Slack chiami l'ufficio\n\n1. api.slack.com/apps › Create New App › From scratch. Chiamala Munder Difflin e scegli il tuo spazio di lavoro.\n2. Basic Information › Signing Secret: copialo nel campo Segreto di firma qui.\n3. OAuth & Permissions › Bot Token Scopes: aggiungi chat:write, channels:history e groups:history. Installa nello spazio di lavoro, poi copia il Bot User OAuth Token (xoxb) nel campo Token del bot qui.\n4. Premi avvia qui sotto per avviare il webhook e ottenere il tuo Request URL.\n5. Event Subscriptions › Enable Events › Request URL: incolla il Request URL da qui e aspetta la spunta verde di Slack.\n6. Event Subscriptions › Subscribe to bot events: aggiungi message.channels e message.groups.\n7. Event Subscriptions › Subscribe to events on behalf of users (se Slack lo chiede, aggiungi prima gli scope utente corrispondenti channels:history e groups:history): aggiungi message.channels e message.groups.\n8. Save Changes, reinstalla se Slack lo chiede, poi invita il bot nel tuo canale: /invite @MunderDifflin\n\nIl Request URL cambia a ogni avvio, quindi incollalo di nuovo dopo un riavvio."
      },
      socket: {
        label: "Resta connesso",
        hint: "Istantaneo. Due token, nessun URL pubblico. Un controllo di recupero copre le interruzioni.",
        foot: "L'ufficio tiene aperta una connessione con Slack e riceve subito ogni messaggio. Mentre il portatile è in stop non arriva nulla; il controllo di recupero lo raccoglie dopo."
      },
      webhook: {
        label: "Lascia che Slack chiami l'ufficio",
        hint: "Avanzato. Richiede un segreto di firma, una porta e un tunnel. Ciò che arriva durante le interruzioni va perso."
      },
      botTokenHint: "App Slack › OAuth & Permissions › Bot User OAuth Token",
      appToken: "Token dell'app",
      appTokenHint: "App Slack › Basic Information › App Level Tokens, scope connections:write",
      checkEvery: "Controlla ogni",
      checkEveryHint: "Ogni quanto l'ufficio chiede a Slack i nuovi messaggi",
      catchupEvery: "Recupera ogni",
      catchupEveryHint: "Raccoglie ciò che è arrivato mentre la connessione era interrotta",
      tempCwd: "Gli agenti temporanei lavorano in",
      tempCwdPlaceholder: "la cartella dell'agente più recente",
      tempCwdHint: "La cartella che un agente temporaneo apre per ogni richiesta Slack.",
      choose: "Scegli",
      turnOn: "Attiva",
      turnOff: "Disattiva",
      onBtn: "Attivo",
      saved: "salvato",
      on: "attivo",
      startFailed: "avvio non riuscito",
      tunnelMissing: "avviato, ma il tunnel non è disponibile",
      stoppedForSwitch: "fermato; premi Attiva per il nuovo modo",
      notYet: "non ancora",
      secondsAgo: "{{n}} s fa",
      minutesAgo: "{{n}} min fa",
      inSeconds: "tra {{n}} s",
      inMinutes: "tra {{n}} min",
      off: "Disattivo",
      everySeconds: "{{n}} secondi",
      everyMinute: "1 minuto",
      everyMinutes: "{{n}} minuti",
      everyHour: "1 ora",
      status: {
        polling: "Controllo di {{team}} come @{{bot}}, ultimo controllo {{ago}}, prossimo {{next}}",
        socket: "Connesso a {{team}} come @{{bot}}, socket aggiornato {{ago}}",
        catchup: "ultimo recupero {{ago}}",
        reconnecting: "Riconnessione a Slack"
      }
    },
    proactive: {
      label: "Pubblica su Slack di sua iniziativa",
      offHint: "Disattivo. L'ufficio risponde solo dentro un thread già avviato da qualcuno.",
      onHint: `Attivo. L'ufficio può anche scrivere per primo e invia un breve "ricevuto" appena arriva una richiesta.`,
      what: "Questo non riguarda le risposte al lavoro inviato da Slack. Quelle tornano sempre nel loro thread."
    },
    diag: {
      test: "Prova connessione",
      testing: "Prova in corso…",
      noToken: "Incolla il token del bot qui sopra, poi premi Prova connessione. Verifica il token e trova i tuoi canali; non salva nulla.",
      missing: "Mancano ancora: {{fields}}.",
      authFail: "Slack ha rifiutato il token: {{error}}",
      ok: "Connesso a {{team}} come @{{bot}}.",
      socketOk: "Il socket si apre.",
      socketFail: "Il socket non si è aperto: {{error}}"
    },
    channelPick: {
      label: "Canale",
      one: "Uso #{{name}}. È l'unico canale in cui si trova il bot.",
      choose: "Il bot è in {{n}} canali. Scegli quello da seguire:",
      none: "Il bot non è ancora in nessun canale. In Slack, esegui /invite @{{bot}} nel canale che deve seguire, poi premi di nuovo Prova connessione.",
      needScope: "Questa app non può elencare i canali, quindi l'ID va digitato. Aggiungi gli scope channels:read e groups:read nella tua app Slack e reinstallala: questo campo si compilerà da solo.",
      error: "Impossibile elencare i canali: {{error}}. Digita invece l'ID.",
      anyChannel: "Tutti i canali in cui si trova il bot. Restando connesso riceve ogni canale in tempo reale, quindi non serve un ID.",
      catchupNeedsChannel: "Scegli un canale se vuoi anche il controllo di recupero. Senza, i messaggi che arrivano mentre il portatile è in stop non vengono raccolti dopo.",
      manual: "ID canale",
      manualHint: "Sostituisce la scelta qui sopra. Vuoto significa usare la scelta.",
      privateTag: "privato"
    },
    advanced: {
      show: "Avanzate",
      hide: "Avanzate",
      hint: "Modo di ingresso, chi gestisce una richiesta, tempi e pubblicazione."
    },
    saveBtn: "Salva",
    scopes: {
      needs: "Richiede questi scope",
      where: "App Slack › OAuth & Permissions › Bot Token Scopes. Aggiungili, reinstalla nel tuo spazio di lavoro, poi incolla il token.",
      appNeeds: "Il token dell'app richiede {{scope}}, da Basic Information › App Level Tokens.",
      allGranted: "Questo token ha tutti gli scope necessari.",
      missing: "A questo token mancano {{scopes}}. Aggiungili nella tua app Slack, reinstallala e incolla di nuovo il token.",
      unknown: "Slack non ha indicato quali scope ha questo token, quindi controlla a mano l'elenco qui sopra."
    },
    boundPort: "In ascolto sulla porta {{port}}.",
    boundPortMoved: "La porta {{from}} era occupata, quindi questa sessione ascolta sulla {{port}}. Un chiamante locale deve usare la {{port}}. La porta salvata non cambia."
  },
  voice: {
    groqKey: "Chiave API Groq",
    groqPlaceholder: "gsk_... (ottieni una chiave gratuita su console.groq.com)",
    model: "Modello",
    fast: "whisper-large-v3-turbo (veloce)",
    accurate: "whisper-large-v3 (preciso)",
    freeFlowHint: "Due modi per dettare: clicca il pulsante del microfono sopra Invia nel compositore della coda (clicca per registrare, clicca di nuovo per trascrivere), oppure, mentre guardi il terminale di un agente, tieni premuto Option (⌥) per parlare e rilascialo per trascrivere. In entrambi i casi il testo finisce nella bozza del compositore, da rivedere prima dell'invio. macOS chiederà il permesso per il microfono la prima volta che registri.",
    realtime: "{{godName}} in tempo reale",
    voiceChat: "Chat vocale con {{godName}}",
    voiceChatDesc: "Parla con l'orchestratore in tempo reale. Attivala dalla scheda di {{godName}}; qui scegli quale microfono e quale altoparlante usa la voce.",
    openaiKey: "Chiave API OpenAI · voce",
    openaiKeyDesc1: "Parlare con {{godName}} usa la Realtime API di OpenAI: voce in entrata, voce in uscita, su una connessione dal vivo a {{model}}. È un servizio diverso dall'abbonamento Claude su cui lavorano i tuoi agenti, quindi serve una chiave API OpenAI apposita.",
    openaiKeyDesc2: "Incollala una volta qui sotto. Viene cifrata su questo computer e non viene più mostrata: ogni sessione vocale ne ricava un proprio token di breve durata, e la chiave non lascia mai il tuo computer. È la stessa chiave OpenAI indicata in Agenti e modelli; basta impostarla in uno dei due posti.",
    keyPlaceholderSaved: "chiave salvata: incollane una nuova per sostituirla",
    save: "Salva",
    keySaved: "Chiave salvata: la chat vocale è pronta. Avviala dalla scheda di {{godName}}.",
    noKey: "Ancora nessuna chiave: la chat vocale resta disattivata finché non ne salvi una.",
    keySavedNote: "Chiave salvata: la chat vocale è pronta.",
    couldNotSave: "Impossibile salvare la chiave.",
    idleDisconnect: "Disconnessione automatica per inattività",
    "30s": "30 secondi",
    "1m": "1 minuto",
    "2m": "2 minuti",
    "3m": "3 minuti",
    "5m": "5 minuti",
    "10m": "10 minuti",
    never: "Disattivata (mai)",
    idleDisconnectDesc: "Per quanto la sessione vocale resta aperta senza che nessuno parli prima di chiudersi da sola. Il limite di spesa ferma comunque una sessione fuori controllo anche quando questa opzione è disattivata.",
    title: "Voce dell'orchestratore"
  },
  saved: "Salvato",
  saving: "Salvataggio…",
  unsavedChanges: "modifiche non salvate",
  unsavedWarning: "Hai impostazioni non salvate. Chiudere comunque e perderle?",
  worktrees: {
    title: "Worktree",
    refresh: "Aggiorna",
    desc: "Ogni agente isolato e ogni agente temporaneo lavora in una propria copia del progetto. L'app rimuove una copia quando il suo lavoro è stato integrato e conserva quella in cui un agente andato in crash ha lasciato lavoro non salvato. Le altre restano qui e occupano disco finché non le elimini.",
    loading: "Ricerca sul disco",
    empty: "Nessun worktree sul disco.",
    totalOne: "1 cartella",
    totalMany: "{{count}} cartelle",
    totalSize: "{{size}} in totale",
    totalSoFar: "{{size}} finora, {{done}} di {{count}} misurate",
    measuring: "misurazione",
    checking: "Controllo del contenuto",
    detached: "nessun branch",
    ageToday: "creato oggi",
    ageOne: "creato 1 giorno fa",
    ageMany: "creato {{count}} giorni fa",
    live: "Qui è in esecuzione un agente",
    liveHint: "In questa cartella è in esecuzione un agente. Prima fermalo.",
    notWorktree: "Non è un worktree di alcun progetto. Rimuovilo a mano se non ti serve.",
    notWorktreeHint: "L'app elimina solo i worktree che può restituire a git.",
    clean: "Niente di non salvato",
    unknown: "Impossibile leggere il contenuto",
    uncommittedOne: "1 file non committato",
    uncommittedMany: "{{count}} file non committati",
    notInBaseOne: "1 commit non presente in {{base}}",
    notInBaseMany: "{{count}} commit non presenti in {{base}}",
    onlyHereOne: "1 commit non presente in altri branch",
    onlyHereMany: "{{count}} commit non presenti in altri branch",
    "delete": "Elimina",
    deleting: "Eliminazione",
    deleteFolder: "Elimina cartella",
    deleteAnyway: "Elimina comunque",
    keep: "Tienila",
    confirmClean: "In questa cartella non c'è nulla di non salvato. Eliminarla?",
    confirmUnread: "L'app non ha finito di leggere questa cartella. Se contiene lavoro, te lo chiederà di nuovo.",
    confirmUnknown: "L'app non è riuscita a leggere il contenuto di questa cartella. Tutto ciò che non è committato andrà perso per sempre.",
    loseOne: "1 file non committato andrà perso per sempre.",
    loseMany: "{{count}} file non committati andranno persi per sempre.",
    keepOne: "1 commit non unito resta sul branch {{branch}}. Viene eliminata solo la cartella.",
    keepMany: "{{count}} commit non uniti restano sul branch {{branch}}. Viene eliminata solo la cartella.",
    refused: {
      gitFailed: "Git non l'ha rimossa: {{error}}",
      notOurs: "L'app non può eliminare questa cartella."
    }
  },
  transcribe: {
    title: "Dettatura e riunioni, su questo computer",
    blurb: "Premi per parlare nel compositore, un clic su Stapler per una riunione e dettatura in qualsiasi app. Le parole vengono generate qui; nulla lascia il computer a meno che tu non scelga Groq.",
    dictationUses: "La dettatura usa",
    meetingsUse: "Le riunioni usano",
    engine: "Motore",
    engineAuto: "Automatico (consigliato)",
    engineApple: "Apple, sul dispositivo",
    engineWhisper: "Whisper, incluso",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq (cloud, richiede la tua chiave)",
    engineNone: "Ancora nessuno",
    needsMac26: "richiede macOS 26",
    needsMoonshine: "scaricalo qui sotto",
    needsGroqKey: "aggiungi una chiave qui sotto",
    engineHint: "Automatico usa Moonshine Medium per la dettatura una volta scaricato, poi Whisper con il miglior modello su questo computer, poi Groq se hai aggiunto una chiave. Le riunioni usano Whisper. Senza nessuno di questi, la dettatura è disattivata. Il motore di Apple si usa solo se lo scegli tu.",
    model: "Modello",
    modelBase: "Base (incluso)",
    modelBaseDesc: "60 MB, incluso nell'app. Circa il 97% di parole corrette con una dettatura pulita, testo in mezzo secondo.",
    modelSmall: "Small (da scaricare)",
    modelSmallDesc: "190 MB. Circa il 99% di parole corrette, in meno di un secondo.",
    modelTurbo: "Large v3 Turbo (da scaricare)",
    modelTurboDesc: "574 MB. Circa il 99% di parole corrette. Più lento: circa 2 secondi dal rilascio al testo su un Mac M1, e circa 750 MB di memoria mentre è in esecuzione.",
    modelMoonshine: "Moonshine Medium (da scaricare)",
    modelMoonshineDesc: "269 MB. Solo inglese, per la dettatura. Veloce: circa 1 secondo dal rilascio al testo per una frase di 6 secondi su un Mac M1, e circa 900 MB di memoria mentre è in esecuzione. Le tue parole personalizzate gli arrivano come termini chiave.",
    inUse: "In uso",
    use: "Usa",
    download: "Scarica",
    downloading: "Download in corso",
    downloadingPct: "Download in corso, {{pct}}%",
    downloadFailed: "Download non riuscito: {{error}}",
    downloadCancel: "Annulla",
    downloadNotFound: "Questo modello non è ancora sul nostro server di download. Su questo computer non c'è nessun problema. Riprova dopo il prossimo aggiornamento.",
    downloadNetwork: "Impossibile raggiungere il server di download. Controlla la connessione e riprova.",
    downloadStalled: "Il server ha smesso di inviare dati per 30 secondi, quindi il download è stato interrotto. Premi Scarica per riprendere da dove si era fermato.",
    downloadCancelled: "Download annullato. Premi Scarica per riprendere da dove si era fermato.",
    downloadDiskFull: "Il disco è pieno. Libera circa {{size}} MB e riprova.",
    downloadNoPermission: "L'app non ha il permesso di scrivere nella sua cartella dei modelli: {{folder}}",
    downloadChecksum: "Il file ricevuto non era il modello previsto, quindi è stato eliminato. Riprova.",
    downloadShort: "Il download si è interrotto prima che arrivasse tutto il file. Premi Scarica per riprendere da dove si era fermato.",
    downloadBusy: "È in corso il download di un altro modello. Aspetta che finisca, o prima annullalo.",
    anyApp: "Detta in qualsiasi app",
    anyAppDesc: "Tieni premuto il tasto in qualsiasi app, parla, rilascia: il testo viene digitato dove si trova il cursore. Richiede Microfono e Accessibilità.",
    anyAppReasonWayland: "In questa versione, la dettatura in qualsiasi app richiede X11 su Linux. Questa è una sessione Wayland.",
    anyAppReasonNoHelper: "L'helper dei tasti per questa piattaforma non è incluso in questa build.",
    anyAppReasonFloor: "Detta in qualsiasi app è attivato dal piano principale.",
    anyAppEngineFile: "Qui usa {{engine}}: le parole arrivano dopo che rilasci il tasto.",
    pushToTalkKey: "Tasto per parlare",
    pushToTalkHint: "Tienilo premuto in qualsiasi app mentre parli. Option da solo parte dopo un terzo di secondo, così le scorciatoie con Option continuano a funzionare.",
    permMic: "Microfono",
    permAccessibility: "Accessibilità",
    granted: "concesso",
    notGranted: "non concesso",
    allow: "Consenti",
    openSystemSettings: "Apri Impostazioni di Sistema",
    meetingSystemAudio: "Registra anche l'altra parte delle chiamate",
    meetingSystemAudioDesc: "Una riunione registra ciò che il computer riproduce oltre al tuo microfono, e la trascrizione distingue Tu e Loro. Disattivo: solo il tuo microfono, come prima.",
    sysAudioScreen: "Registrazione schermo",
    sysAudioMacTooOld: "Richiede macOS 13 o successivo; questo Mac registra solo il tuo microfono.",
    sysAudioNoHelper: "L'helper di acquisizione non è incluso in questa build; le riunioni registrano solo il tuo microfono.",
    sysAudioWindowsReady: "Pronto: Windows passa all'app ciò che riproduce, nessun permesso da concedere.",
    sysAudioMonitorFound: "Monitor trovato: {{name}}",
    sysAudioNoMonitor: "Nessuna sorgente audio di sistema su questo computer: PulseAudio o PipeWire non offre un monitor dell'uscita. X11 o Wayland non fa differenza.",
    sysAudioUnavailable: "Non disponibile su questa piattaforma; le riunioni registrano solo il tuo microfono.",
    meetingKey: "Avvia o ferma una riunione",
    meetingKeyHint: "Una pressione ovunque su questo computer avvia una riunione Stapler, una seconda la ferma.",
    meetingKeyArmed: "Attivo: {{key}}",
    meetingKeyFloor: "Attivato dal piano principale.",
    meetingKeyNoHelper: "L'helper dei tasti non è incluso in questa build; qui la combinazione non fa nulla.",
    meetingKeyOldHelper: "L'helper dei tasti in questa build è troppo vecchio per la combinazione; ricompilalo.",
    meetingKeyBad: "Non è una combinazione: serve un modificatore più un tasto, o un tasto F da solo.",
    meetingKeyRefused: "{{os}} ha rifiutato {{key}}: un'altra app usa già quella combinazione. Scegline un'altra.",
    meetingKeyFailed: "L'helper dei tasti non si è avviato: {{detail}}",
    meetingKeySame: "{{key}} è il tasto per parlare. Scegline un altro.",
    meetingKeyWayland: "In questa versione, i tasti globali richiedono X11 su Linux. Questa è una sessione Wayland, quindi la combinazione non fa nulla; un clic sul widget avvia comunque una riunione.",
    captureKey: "Cattura screenshot nello Stapler",
    captureKeyHint: "Una pressione ovunque apre il riquadro di acquisizione con il widget; una seconda scatta l'immagine, che si aggiunge alla scheda. Fino a 8 per invio.",
    chordCustom: "Personalizzata: {{chord}}",
    chordDefault: "(predefinita)",
    captureKeyNeedsHelper: "{{key}} richiede la prossima build dell'helper dei tasti su questa piattaforma; fino ad allora la combinazione non fa nulla. Il pulsante Screenshot del widget funziona.",
    captureKeyMeeting: "{{key}} avvia e ferma le riunioni. Scegline un'altra.",
    captureKeyWayland: "In questa versione, i tasti globali richiedono X11 su Linux. Questa è una sessione Wayland, quindi la combinazione non fa nulla; il pulsante Screenshot del widget funziona comunque.",
    testPaste: "Prova incolla",
    vocabulary: "Vocabolario integrato",
    vocabularyDesc: "{{count}} nomi usati nel mondo tech, così Anthropic, Kubernetes e ARR vengono scritti correttamente.",
    customWords: "Le tue parole",
    customWordsPlaceholder: "Una per riga: la tua azienda, il tuo prodotto, nomi di persone, gli acronimi che usi",
    wordsCount: "{{total}} parole arrivano al motore ({{custom}} tue). Whisper tiene le prime {{whisper}}; il motore di Apple le prende tutte.",
    saved: "Salvato",
    chordHold: "Tieni premuto solo {{key}}   {{words}}",
    dictationSounds: "Suoni di avvio e arresto",
    dictationSoundsDesc: "Un suono leggero quando la dettatura inizia ad ascoltare e quando si ferma.",
    groqTitle: "API GROQ per la dettatura",
    dictationSwitch: "Dettatura",
    dictationSwitchDesc: "Disattivo: nessuna dettatura da nessuna parte. Tenere premuto il tasto, i pulsanti del microfono e Registra messaggio dello Stapler non fanno nulla. Riunioni e screenshot continuano a funzionare.",
    nothingCanTranscribe: "Qui niente può trasformare la voce in testo, quindi la dettatura è disattivata. Scarica un modello qui sotto o aggiungi una chiave Groq.",
    suggestSmall: "Più precisione: scarica il modello da 190 MB.",
    suggestClose: "Chiudi",
    warming: "Whisper si sta preparando. Il primo avvio dopo un aggiornamento richiede circa un minuto; i successivi un secondo.",
    modelHint: "Automatico usa il miglior modello su questo computer: Large v3 Turbo se è stato scaricato, altrimenti Small se l'hai scaricato, altrimenti Base. Premi Usa per sceglierne uno tu.",
    modelMissing: "Non presente su questo computer",
    whisperWith: "Whisper, {{model}}"
  },
  frame: {
    about: "Che cos'è?",
    aboutField: "Informazioni su {{name}}",
    partlySaved: "Salvato, tranne una modifica: {{error}}",
    onSave: "Salvato quando premi Salva.",
    done: "Fatto"
  },
  accounts: {
    cancel: "Annulla",
    title: "I tuoi account",
    summary_one: "{{n}} connesso",
    summary_other: "{{n}} connessi",
    summary_many: "{{n}} connessi",
    intro: "I tuoi account su altri servizi. Accedi dalla pagina del servizio nel browser; gli agenti non vedono mai la tua password.",
    info: "Gli accessi sono custoditi da Nango, un servizio negli Stati Uniti, mai su questo computer. Un agente ottiene tramite l'app un accesso di breve durata e non vede mai le credenziali.",
    browser: "Gli agenti non possono accedere ai siti web al posto tuo. Collega invece un account.",
    provider: {
      calendar: "Può leggere, aggiungere, modificare ed eliminare eventi nei tuoi calendari.",
      drive: "Può leggere, modificare ed eliminare i file creati dai tuoi agenti. Gli altri tuoi file restano invisibili.",
      gmailName: "Gmail",
      gmail: "Può inviare email dal tuo indirizzo Gmail. I tuoi agenti non possono leggere la tua posta."
    },
    row: {
      connected: "Connesso {{when}} · usato da {{names}}",
      unused: "Connesso {{when}} · nessun agente lo usa ancora",
      connectedOnly: "Connesso {{when}}",
      connectedAfter: "connesso {{when}} · usato da {{names}}",
      unusedAfter: "connesso {{when}} · nessun agente lo usa ancora",
      connectedOnlyAfter: "connesso {{when}}"
    },
    chip: {
      connected: "Connesso",
      reconnect: "Riconnetti",
      paused: "In pausa",
      notConnected: "Non connesso",
      opening: "Apertura",
      waiting: "In attesa",
      disconnecting: "Disconnessione",
      later: "Più tardi"
    },
    connectBtn: "Connetti",
    disconnectBtn: "Disconnetti",
    reconnectBtn: "Riconnetti",
    openAgain: "Riapri la pagina",
    tryAgain: "Riprova",
    seePro: "Scopri Pro",
    waiting: "Completa nel browser. Questa riga si aggiorna quando torni.",
    connectedToast: "{{provider}} è connesso. Attivalo per gli agenti che devono usarlo.",
    expired: "La pagina di accesso è scaduta. Premi Connetti per ottenerne una nuova.",
    startFailedTitle: "Impossibile avviare la connessione.",
    startFailed: "Riprova tra un minuto.",
    broken: "Google non accetta più questa connessione. Non funziona per {{names}} finché non la riconnetti.",
    brokenNoAgent: "Google non accetta più questa connessione. Non funziona per nessun agente finché non la riconnetti.",
    fullTitle: "Per ora le connessioni sono al completo.",
    full: "Al momento non possiamo aggiungere nuove connessioni. Quelle che hai continuano a funzionare. Riprova più tardi.",
    offlineTitle: "Sei offline.",
    offline: "Questo computer è offline. Dati aggiornati alle {{time}}. Connetti quando torni online.",
    offlineNoList: "Questo computer è offline. Connetti quando torni online.",
    loadFailedTitle: "Impossibile caricare le tue connessioni.",
    loadFailed: "Le tue connessioni non ne risentono. Gli agenti che le usano continuano a funzionare.",
    pausedTitle: "Le connessioni sono in pausa.",
    paused: "Sono incluse in Pro, e il tuo Pro è scaduto. Ora non funzionano. Riattiva Pro entro 30 giorni per mantenerle; dopo verranno eliminate.",
    disconnect: {
      title: "Disconnettere {{provider}}?",
      stops: "{{provider}} smetterà di funzionare per {{names}}.",
      stopsAll: "{{provider}} smetterà di funzionare per tutti gli agenti su questo Mac e nel tuo Cloud Office.",
      deleted: "Il nostro accesso al tuo account verrà eliminato. Puoi riconnetterti in qualsiasi momento.",
      deletedWith: "Il nostro accesso a {{account}} verrà eliminato. Puoi riconnetterti in qualsiasi momento."
    },
    disconnectedToast: "{{provider}} è disconnesso.",
    notDisconnectedTitle: "Non disconnesso.",
    notDisconnected: "{{provider}} è ancora connesso. Riprova.",
    free: "Le connessioni sono incluse in Pro.",
    confirm: {
      title: "Conferma questo computer",
      making: "Creazione del codice.",
      body: "Per collegare i tuoi account, conferma questo computer su {{console}}. Inserisci lì questo codice:",
      bodyOpen: "Inserisci questo codice nella pagina che si è aperta:",
      goodFor: "Valido per 10 minuti.",
      shows: "La pagina mostrerà questo computer come {{computer}}, chiave {{eight}}.",
      showsKeyOnly: "La pagina mostrerà la chiave di questo computer come {{eight}}.",
      open: "Apri la pagina",
      openAgain: "Riapri la pagina",
      waiting: "In attesa della tua conferma sulla pagina.",
      ranOut: "Quel codice è scaduto dopo 10 minuti.",
      refused: "La pagina non ha confermato questo computer. Non è stato modificato nulla.",
      crowded: "Un'altra richiesta per questo computer si è messa di mezzo.",
      notConfirmed: "Non confermato.",
      noCode: "Ancora nessun codice.",
      elsewhere: "Un codice è già in attesa in un'altra finestra di questa app. Completa lì, oppure chiudi quella finestra e riprova.",
      unreachable: "Impossibile raggiungere {{console}}, quindi non è stato possibile creare un codice. Controlla la connessione a internet e riprova.",
      unknownLicence: "{{console}} non riconosce la licenza su questo computer, quindi non è stato possibile creare un codice. Verifica che sia la licenza del tuo account, poi riprova.",
      otherComputer: "Su {{console}} la tua licenza risulta su un altro computer, quindi qui non è stato possibile creare un codice. Sposta la licenza su questo computer da {{console}}, poi riprova.",
      turnedDown: "{{console}} ha risposto ma non ha creato un codice per questo computer. Riprova tra qualche minuto. Se succede ancora, scrivi a support@harnessmd.com.",
      openFailed: "La pagina non si è aperta. Riprova.",
      startAgain: "Ricomincia",
      done: "Questo computer è confermato su {{console}}."
    },
    key: {
      unreadableTitle: "Impossibile leggere la chiave delle connessioni di questo computer.",
      unreadable: "Le tue connessioni non sono state eliminate. Se il computer ti ha chiesto di consentire a Munder Difflin di usare il portachiavi, consentilo e riprova.",
      startOver: "Ricomincia su questo computer",
      startOverHint: "Crea una nuova chiave per questo computer. La confermi su {{console}}, e potresti dover prima spostare lì la tua licenza.",
      askTitle: "Ricominciare su questo computer?",
      ask: "Viene creata una nuova chiave delle connessioni per questo computer. Le tue connessioni non vengono eliminate. Confermi la nuova chiave su {{console}}, e potresti dover spostare lì la tua licenza prima che venga accettata.",
      startingOverWord: "Creazione di una nuova chiave per questo computer.",
      startingOver: "Può richiedere un momento.",
      startOverYes: "Ricomincia"
    },
    unavailable: {
      word: "Account non disponibili",
      text: "Il servizio account non risponde in questo momento. Questo computer resta confermato e le tue connessioni continuano a funzionare.",
      textUnknown: "Il servizio account non risponde in questo momento, quindi non è possibile elencare i tuoi account. Le tue connessioni continuano a funzionare.",
      stillWord: "Ancora non disponibile",
      still: "Nuovo tentativo alle {{time}}. Il servizio account ancora non risponde."
    },
    trying: "Nuovo tentativo",
    triedAt: "Nuovo tentativo alle {{time}}."
  },
  conn: {
    answeredBy: "Risponde",
    appliesOnSave: "Si applica quando premi Salva.",
    state: {
      connected: "Connesso",
      needs: "Richiede {{fields}}",
      notConnected: "Non connesso",
      off: "Disattivo",
      on: "Attivo",
      listening: "In ascolto",
      notListening: "Non in ascolto"
    },
    slack: {
      title: "Slack",
      info: "I messaggi nel tuo canale Slack arrivano all'agente che scegli qui sotto, e la sua risposta torna nel thread. Se non scegli nessun agente, risponde {{godName}}.",
      "switch": "Usa Slack",
      field: {
        botToken: "Token del bot",
        appToken: "Token dell'app",
        channelId: "ID canale",
        signingSecret: "Segreto di firma"
      },
      botTokenInfo: "Inizia con xoxb. App Slack › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "Inizia con xapp. App Slack › Basic Information › App Level Tokens, scope connections:write. Con questo, i messaggi arrivano nel momento in cui vengono inviati.",
      channelInfo: "I canali in cui rispondere. Tutti i canali è l'impostazione predefinita: ogni canale in cui si trova il bot, quindi aggiungi il bot a un canale in Slack e risponderà lì. Per rispondere solo in alcuni, togli la spunta a Tutti i canali e seleziona quelli che vuoi; Prova connessione li elenca. Un messaggio diretto al bot riceve sempre risposta.",
      signingSecretInfo: "App Slack › Basic Information › Signing Secret. Slack lo usa per firmare ogni chiamata verso questo Mac.",
      anyChannel: "Tutti i canali in cui si trova il bot",
      allChannels: "Tutti i canali",
      pickChannels: "Scegli uno o più canali",
      channelsCount: "{{n}} canali",
      listChannels: "Premi Prova connessione per elencare i canali del bot, oppure digita gli ID separati da virgole.",
      noneMeansAll: "Se non ne selezioni nessuno, risponde in tutti i canali in cui si trova il bot.",
      answeredByInfo: "Chi gestisce le richieste da Slack. I messaggi dei colleghi vanno allo stesso agente. Se quell'agente è fermo, risponde {{godName}}.",
      way: {
        socket: "Dal vivo: i messaggi arrivano nel momento in cui vengono inviati.",
        polling: "Controlla il canale ogni minuto. Aggiungi un token dell'app per passare alla modalità dal vivo.",
        webhook: "Slack chiama un indirizzo pubblico su questo Mac."
      },
      howTo: "Come ottenerli",
      steps: `Il modo più rapido: crea l'app dal manifest.
1. Premi Copia manifest qui sopra.
2. api.slack.com/apps › Create New App › From a manifest. Scegli il tuo spazio di lavoro, incolla il manifest, poi Next e Create.
3. Install App › Install to Workspace › Allow. Copia il Bot User OAuth Token (xoxb) in Token del bot.
4. Basic Information › App Level Tokens › Generate Token and Scopes: aggiungi connections:write, poi Generate. Copia il token (xapp) in Token dell'app. Controlla ogni tanto non ne ha bisogno.
5. In Slack, scrivi /invite @{{handle}} in ogni canale in cui deve rispondere. Le persone possono anche scrivergli direttamente. Premi Prova connessione, poi Salva.

Slack ti guida invece passo passo? Alla voce "What it can respond to in Slack?" aggiungi gli eventi bot {{events}}.

Hai creato l'app a mano? Servono gli scope bot {{scopes}}. Automatico e Dal vivo richiedono anche Socket Mode attivo, gli eventi bot {{events}} in Event Subscriptions › Subscribe to bot events, e App Home › Messages Tab attivo con i messaggi consentiti. Reinstalla l'app dopo ogni modifica. Controlla ogni tanto non richiede eventi.`,
      wayLabel: "Tipo di connessione",
      wayInfo: "Automatico è dal vivo quando c'è un token dell'app e controlla ogni minuto quando non c'è. Dal vivo richiede gli eventi bot nella tua app Slack; finché non arriva un messaggio dal vivo, l'ufficio controlla anche ogni minuto. I campi qui sotto cambiano in base al tipo.",
      wayChoice: {
        auto: "Automatico",
        socket: "Dal vivo (socket mode)",
        polling: "Controlla ogni tanto",
        webhook: "Slack chiama questo Mac (webhook)"
      },
      proactiveShort: "Pubblica aggiornamenti che non sono partiti da Slack.",
      copyManifest: "Copia manifest",
      manifestCopied: "Copiato",
      manifestInfo: "Configura permessi, eventi e messaggi diretti dell'app Slack con un solo incolla.",
      liveMissing: "Slack non invia questi eventi alla connessione dal vivo: {{events}}. Quei messaggi arrivano comunque, con il controllo di ogni minuto. Per riceverli subito, aggiungili nella tua app Slack in Event Subscriptions › Subscribe to bot events, poi reinstalla l'app.",
      catchupOff: "Il controllo di ogni minuto è disattivato, quindi un messaggio perso mentre la connessione era interrotta non viene recuperato: {{error}}"
    },
    webhook: {
      answeredByInfo: "Chi gestisce una chiamata webhook quando il webhook non indica un proprio agente. Se quell'agente è fermo, risponde {{godName}}.",
      address: "Indirizzo pubblico",
      addressInfo: "L'indirizzo pubblico di base condiviso. Ogni webhook vi aggiunge il proprio ID."
    },
    inbound: {
      title: "Integrazioni in entrata",
      info: "Ottieni un webhook pubblico e autenticato che gli strumenti su internet possono chiamare. Ogni webhook ha il suo indirizzo e il suo segreto, e ciò che arriva va all'agente che scegli.",
      lead: "Ottieni un webhook pubblico e autenticato che gli strumenti su internet possono chiamare.",
      defaultAgent: "Agente predefinito",
      add: "Aggiungi un nuovo webhook in entrata",
      samples: "Oppure parti da un esempio:",
      sampleBlank: "Vuoto",
      list: "I tuoi webhook in entrata",
      form: {
        title: "Aggiungi webhook in entrata",
        type: "Tipo di webhook",
        typeChoice: {
          custom: "Vuoto (qualsiasi strumento)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "Richiesta accettata",
        acceptsInfo: "Un body JSON verificato con questo schema. Deve avere un campo message; title, kind e from sono facoltativi.",
        acceptsService: {
          github: "Il payload degli eventi di GitHub: pull request, issue e commenti.",
          linear: "Il payload degli eventi di Linear: issue e commenti.",
          telegram: "Il payload degli aggiornamenti di Telegram: i messaggi che le persone inviano al tuo bot."
        },
        badSchema: "Lo schema non è un JSON valido.",
        auth: "Autenticazione",
        authChoice: {
          header: "Segreto in un header",
          bearer: "Token bearer",
          hmac: "Body firmato (HMAC SHA-256)"
        },
        authService: {
          github: "GitHub firma ogni invio con il segreto (X-Hub-Signature-256). Il segreto lo incolli tu su GitHub.",
          linear: "Linear firma ogni invio con il proprio segreto di firma (Linear-Signature). Incollalo qui dopo aver creato il webhook su Linear.",
          telegram: "Telegram invia il segreto in X-Telegram-Bot-Api-Secret-Token. Salva registra il tuo bot con questo segreto."
        },
        goesTo: "A quale agente va",
        prompt: "Prompt aggiunto a ogni evento",
        afterSave: "L'indirizzo e il segreto compaiono nell'elenco dopo che premi Salva.",
        confirm: "Aggiungi webhook"
      },
      changedByAgent: "Modificato da un agente, ricarica. Le tue modifiche ai webhook qui non sono state salvate.",
      reload: "Ricarica",
      creatingAddress: "Creazione dell'indirizzo…",
      addressFailed: "Impossibile creare l'indirizzo: {{error}}",
      addressTimedOut: "L'indirizzo non è ancora comparso. Controlla la connessione a internet e riprova.",
      retry: "Riprova",
      deleteNamed: "Elimina {{name}}",
      deleteConfirm: "Elimina al salvataggio",
      deleteOnSave: "Eliminato quando premi Salva.",
      undo: "Annulla",
      "delete": "Elimina",
      keep: "Mantieni"
    }
  },
  integ: {
    howTo: "Come collegarlo",
    saveFailed: "Impossibile salvare i webhook.",
    defaultAgent: "l'agente predefinito",
    more: "Altro",
    guardrails: "Aggiungi regole di sicurezza a ogni messaggio",
    enabled: "{{name}} attivo",
    receiving: "In ricezione",
    paused: "In pausa",
    urlInfo: "Incollalo nel servizio. È pubblico, e solo chi ha il segreto può accedere.",
    urlAfterSave: "Visibile dopo il salvataggio",
    promptInfo: "Cosa deve fare l'agente con ogni messaggio da qui. Viene inviato insieme a ciascuno.",
    field: {
      name: "Nome",
      description: "Descrizione",
      prompt: "Istruzioni",
      url: "Indirizzo",
      secret: "Segreto"
    },
    secretInfo: {
      custom: "Il chiamante lo invia nell'header x-md-webhook-secret.",
      github: "Incollalo nel campo Secret del webhook su GitHub.",
      linear: "Linear crea il proprio segreto di firma. Incollalo qui dalla pagina del webhook su Linear."
    },
    promptPlaceholder: {
      custom: "Per esempio: arrivano dal nostro servizio di assistenza. Rispondi con una bozza di risposta.",
      github: "Per esempio: rivedi le nuove pull request e commenta i problemi che trovi.",
      linear: "Per esempio: quando una issue viene assegnata all'agente, inizia a lavorarci.",
      telegram: "Per esempio: rispondi in breve alle domande sul nostro prodotto."
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub invia gli eventi del repository (pull request, issue, commenti) all'agente che scegli.",
      inboundOnly: "Gli eventi vanno all'agente. Le risposte non vengono ancora pubblicate su GitHub.",
      steps: "1. Premi Connetti, poi Salva. L'indirizzo compare qui.\n2. Su GitHub: il tuo repository › Settings › Webhooks › Add webhook.\n3. Payload URL: l'indirizzo qui. Content type: application/json. Secret: il segreto qui.\n4. Scegli gli eventi che vuoi, poi Add webhook. GitHub invia prima un ping, che viene ignorato."
    },
    linear: {
      title: "Linear",
      info: "Linear invia gli eventi di issue e commenti all'agente che scegli.",
      inboundOnly: "Gli eventi vanno all'agente. Le risposte non vengono ancora pubblicate su Linear.",
      steps: "1. Premi Connetti, poi Salva. L'indirizzo compare qui.\n2. In Linear: Settings › API › Webhooks › New webhook. Incolla l'indirizzo, scegli i tipi di risorsa e crealo.\n3. Copia il segreto di firma che Linear mostra per quel webhook in Segreto qui, poi salva di nuovo."
    },
    telegram: {
      title: "Telegram",
      info: "I messaggi al tuo bot Telegram arrivano all'agente che scegli.",
      inboundOnly: "I messaggi vanno all'agente. Le risposte non vengono ancora inviate su Telegram.",
      steps: "1. In Telegram, scrivi a @BotFather: /newbot, poi segui i passaggi. Ti darà un token del bot.\n2. Premi Connetti, incolla il token del bot, premi Salva. L'app comunica a Telegram dove inviare i messaggi.\n3. Scrivi al tuo bot. Il messaggio arriva all'agente.",
      botToken: "Token del bot",
      botTokenInfo: "Da @BotFather. Usato una sola volta quando premi Salva per collegare il bot, e non viene conservato.",
      registerFailed: "Telegram non ha accettato il bot: {{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "Assistenza clienti",
      descriptionPlaceholder: "Chi lo chiama, in poche parole",
      promptPlaceholder: "Cosa deve fare l'agente con ogni chiamata"
    },
    list: {
      open: "Apri Automazioni",
      same: "Sono gli stessi delle automazioni webhook in Automazioni. Una modifica qui compare anche lì.",
      none: "Ancora nessun webhook.",
      to: "a {{name}}",
      edit: "Modifica"
    }
  },
  keys: {
    providers: {
      title: "Chiavi dei provider IA",
      info: "Chiavi per i motori che usano una propria chiave: OpenCode, Crush, pi.dev e Qwen. Salvate cifrate e mai più mostrate; il motore legge la sua chiave quando l'agente si avvia. Claude Code e Codex usano il proprio accesso.",
      summary: "{{n}} di {{total}} impostate"
    },
    envVar: "Gli agenti la leggono come {{name}}.",
    willSave: "Salvata quando premi Salva.",
    willRemove: "Rimossa quando premi Salva.",
    remove: "Rimuovi",
    undo: "Annulla",
    live: "Gli agenti in esecuzione possono usare una chiave o un segreto appena lo salvi, senza riavvio.",
    conn: {
      title: "Connessioni ai servizi",
      info: "I servizi che i tuoi agenti raggiungono tramite l'app, come Razorpay, Stripe o GitHub. Ognuno conserva il proprio URL di base, il modo di autenticarsi (header, bearer, HTTP basic, query o prefisso) e la sua chiave, cifrata e mai mostrata a un agente. Modifica imposta tutto e Prova verifica la chiave. Webhook e Slack, che raggiungono i tuoi agenti dall'esterno, sono in Connessioni.",
      summary: "{{n}} di {{total}} pronte",
      empty: "Ancora nessuna connessione ai servizi.",
      openAll: "Apri tutte"
    },
    custom: {
      title: "Aggiungi segreto personalizzato",
      notConnection: "La connessione {{id}} non legge questo valore. Inserisci la sua chiave in quella connessione, in App usate dai tuoi agenti.",
      info: "Un nome e un valore per qualsiasi cosa serva a un agente, come il token di un servizio. Salvato cifrato su questo computer e mai più mostrato. Ogni agente lo legge come variabile d'ambiente con quel nome. Le app usate dai tuoi agenti non leggono questi valori.",
      summary: "{{count}} salvati",
      name: "Nome",
      value: "Valore",
      add: "Aggiungi",
      willReplace: "Sostituisce il valore salvato quando premi Salva.",
      problem: {
        shape: "Usa solo lettere maiuscole, cifre e trattini bassi.",
        long: "Il nome deve avere al massimo 64 caratteri.",
        reserved: "Questo lo imposta l'app. Scegli un altro nome.",
        empty: "Dagli un nome."
      }
    }
  }
};
const commandCenter$3 = {
  title: "CENTRO DI COMANDO",
  runsTheFloor: "{{name}} gestisce il piano",
  deliveryPaused: "in pausa",
  deliveryAuto: "automatica",
  deliveryPausedTitle: "I messaggi in coda sono trattenuti per OGNI agente del piano. Non si perde nulla; vengono consegnati quando riattivi questa opzione.",
  deliveryOnTitle: "I messaggi in coda vengono consegnati automaticamente a ogni agente. Clicca per trattenerli su tutto il piano.",
  ideTitle: "Apri l'IDE: sfoglia e modifica i file nello spazio di lavoro dell'agente selezionato e vedi le modifiche non committate come diff.",
  ide: "IDE",
  tabs: {
    terminal: "terminale",
    floor: "monitoraggio",
    tasks: "attività",
    human: "chiedimi",
    triggers: "trigger",
    history: "cronologia",
    memory: "memoria",
    graph: "grafo",
    activity: "eventi",
    skills: "skill",
    workers: "temporanei"
  },
  terminalFullscreen: "Il terminale è aperto a schermo intero. Premi Esc per riportarlo qui.",
  noTerminal: "{{name}} non ha un terminale attivo.",
  dispatchViaMichael: "ASSEGNA · TRAMITE {{godName}}",
  suggestedOwner: "RESPONSABILE SUGGERITO",
  michaelDecides: "decide {{godName}}",
  dispatchPlaceholder: "Descrivi l'attività… ({{godName}} la scompone, scrive la scheda e la assegna)",
  dispatch: "assegna",
  sentToMichael: "inviato a {{godName}}",
  sentToWithSuggestion: "inviato a {{godName}} (suggerito: {{name}})",
  dispatchFailed: "non riuscito: {{error}}",
  dispatchSuggestion: "(L'umano suggerisce {{name}} ({{id}}) per questo: decidi tu come orchestratore.)",
  taskFromHuman: "Attività dall'umano",
  agents: "AGENTI",
  godTag: " (orchestratore)",
  toolCalls: "{{count}} chiamate a strumenti",
  rate: "velocità",
  ctx: "ctx",
  contextTitle: "Finestra di contesto: {{used}} di {{limit}} token ({{pct}}%)",
  noStatusTick: "ancora nessun aggiornamento di stato",
  modelRestarts: "modello {{provider}} (riavvia l'agente)",
  restartContinue: "riavvia e continua",
  restartContinueTitle: "Termina e riavvia {{name}}, riprendendo la conversazione attuale: sistema un terminale danneggiato o illeggibile senza perdere il contesto",
  restartOnLine: "riavvia",
  commandLineHint: "La riga esatta che esegue questo agente. Modificala e premi riavvia per ripartire con quella.",
  engine: "motore:",
  apply: "applica",
  confirmRestartEngine: "Questo riavvia {{name}}; una conversazione su un motore diverso non può essere ripresa.",
  restartFailed: "Riavvio non riuscito.",
  archived: "ARCHIVIATI ({{count}})",
  showClosed: "mostra gli agenti chiusi",
  hideClosed: "nascondi gli agenti chiusi",
  reopen: "riapri",
  reopening: "riapertura…",
  reopenTitle: "riapri questo agente: stesso id, cartella e memoria, e l'ultima sessione viene ripresa",
  reopenFailed: "Impossibile riaprire: {{error}}",
  alreadyOpen: "già aperto",
  forgetTitle: "dimentica per sempre: rimuove questo agente dall'elenco",
  directories: "CARTELLE",
  noRepos: "Nessun repository registrato.",
  openInTerminal: "Apri in Terminal.app",
  issues: "ISSUE",
  fetching: "recupero…",
  fetchIssues: "Recupera issue",
  noRepoSelected: "Nessun repository selezionato.",
  fetchFailed: "Impossibile recuperare le issue.",
  noIssues: "Ancora nessuna issue recuperata.",
  assign: "Assegna",
  textSearch: "RICERCA TESTUALE (bacheca, attività, memoria)",
  textSearchPlaceholder: "Trova testo esatto nei file dell'hive…",
  nothingMatched: "Nessun risultato.",
  searchNoMatch: "Ancora nessun risultato.",
  semanticSearch: "RICERCA SEMANTICA (MemPalace)",
  semanticPlaceholder: "Cosa sa l'hive su…",
  memoryFile: "FILE DI MEMORIA",
  noMemory: "Ancora nessuna memoria registrata.",
  activity: "EVENTI",
  nothingYet: "Ancora niente.",
  board: "BACHECA",
  boardEmpty: "La bacheca è vuota.",
  logSpawn: "avviato {{name}}",
  logMessage: "{{from}} → {{to}}: {{subject}}",
  logDrain: "{{agent}} ha smaltito {{count}} msg",
  logEscalate: "inoltrato all'umano: {{subject}}",
  logApprovalGranted: "approvazione concessa",
  logApprovalDenied: "approvazione negata",
  saveLimit: "Salva limite",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "input {{value}} (cache {{pct}}%)",
  fleetRate: "{{value}} tok/min",
  telemetryNote: "dal vivo dall'OpenTelemetry di ogni agente · i limiti di token per periodo si impostano nella scheda Budget e interruttore dell'orchestratore",
  openIssue: "Issue GitHub #{{num}}: {{title}}",
  deliveryResumeAria: "Riprendi la consegna automatica per tutto il piano",
  deliveryHoldAria: "Sospendi la consegna automatica per tutto il piano",
  openIdeAria: "Apri l'IDE"
};
const addAgent$3 = {
  title: "AGGIUNGI AGENTE",
  hireImported: "assunzione importata:",
  byAuthor: " · di {{author}}",
  reviewFields: "controlla ogni campo, soprattutto il comando, prima di avviare.",
  hireFlags: "⚠️ flag che questa assunzione aggiunge al comando:",
  hireSkills: "skill che questa assunzione attiva:",
  mcpSafe: "server MCP (sicuri, già attivi):",
  mcpConsent: "⚠️ MCP (richiede il tuo consenso, NON attivato automaticamente):",
  mcpEnableInSettings: "· attivalo in Impostazioni → MCP dopo averlo controllato",
  sections: {
    identity: {
      label: "Identità",
      hint: "nome · personaggio · colore",
      hintPack: "nome · aspetto · colore"
    },
    workspace: {
      label: "Spazio di lavoro",
      hint: "cartella · isolamento · ripresa"
    },
    engine: {
      label: "Motore",
      hint: "provider · modello · comando"
    },
    briefing: {
      label: "Incarico",
      hint: "descrizione · obiettivo"
    }
  },
  name: "Nome",
  namePlaceholder: "Ada",
  character: "Personaggio",
  color: "Colore",
  project: "Progetto",
  pickProject: "Scegli un progetto o aggiungine uno nuovo:",
  noProjects: "Ancora nessun progetto. Aggiungine uno per iniziare:",
  addProject: "aggiungi progetto",
  addProjectTitle: "Scegli una cartella e registrala come progetto",
  projectPlaceholder: "/percorso/del/tuo/progetto",
  pick: "scegli",
  saveAsProject: "salva come progetto",
  saveAsProjectTitle: "Salva questa cartella tra i tuoi progetti, così la prossima volta basta un clic",
  gitIsolation: "Isolamento Git (worktree proprio)",
  resumeSession: "ID della sessione da riprendere (facoltativo)",
  resumePlaceholder: "incolla l'id di una sessione Claude per continuarne la conversazione",
  folderFromSession: "cartella impostata dalla sessione: {{path}}",
  resumeNote: "Riprenderà questa sessione nella cartella scelta (isolamento git disattivato).",
  provider: "Provider",
  providerAntigravity: "Avvia la CLI di Antigravity (agy) con un modello Gemini",
  providerCodex: "Avvia la CLI di Codex (codex) senza i flag riservati a Claude",
  providerCustom: "Esegui qualsiasi comando, senza flag riservati a Claude",
  model: "Modello",
  cliDefaultModel: "Modello predefinito della CLI",
  fromHire: "{{model}} (dall'assunzione)",
  ossModels: "Modelli OSS",
  ossLocal: "Locale · senza chiave (Ollama / LM Studio)",
  ossByok: "Tramite provider OSS · BYOK",
  ossLocalTitle: "{{slug}} · richiede ~{{ram}} di RAM · scaricalo con: ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · imposta {{keyEnv}} in Impostazioni → Motori IA",
  byokNote: "Le chiavi BYOK e gli endpoint locali per questo motore si trovano in Impostazioni → Motori IA. Nuovo ai modelli locali? Leggi usa modelli aperti o configura su un Mac Mini. Il test completo dal vivo è in attesa di chiamate reali ai modelli (verifica sul dispositivo).",
  runOnOpenModels: "usa modelli aperti",
  setUpMacMini: "configura su un Mac Mini",
  command: "Comando",
  commandAuto: "Comando (modalità automatica attiva)",
  templates: "Modelli",
  templatesHint: {
    repoJanitor: {
      label: "Custode del repo"
    },
    docsWriter: {
      label: "Autore della documentazione"
    },
    bugTriager: {
      label: "Smistatore di bug"
    },
    researchAssistant: {
      label: "Assistente di ricerca"
    },
    releaseManager: {
      label: "Responsabile dei rilasci"
    }
  },
  description: "Descrizione",
  descriptionPlaceholder: "compito: a cosa serve questo agente, non lo stato attuale",
  goal: "Obiettivo (facoltativo)",
  goalPlaceholder: "direttiva a lungo termine inserita in ogni prompt",
  importHire: "Importa assunzione",
  importHireDesc: "Importa assunzione carica un agente già pronto da un manifest .json e compila tutti i campi qui sotto per farteli controllare. Non parte nulla finché non premi avvia.",
  generateWithAI: "generane uno con l'IA…",
  hideAIPrompt: "nascondi prompt IA",
  aiPromptHint: "Copialo in Claude/ChatGPT/Gemini, compila i dettagli in fondo, poi salva la risposta JSON come file .json e importala qui.",
  copied: "copiato ✓",
  copyPrompt: "copia prompt",
  importHireBtn: "importa assunzione…",
  importHireBtnTitle: "Importa un manifest di assunzione (.json)",
  spawn: "avvia",
  spawning: "avvio in corso...",
  errName: "Il nome è obbligatorio",
  errFolder: "Scegli prima una cartella",
  errCommand: "Il comando è obbligatorio",
  hireProgress: "assunzione {{current}} di {{total}}",
  skipHire: "salta assunzione"
};
const onboarding$3 = {
  homeHoldsWorkspace: "{{path}} contiene già uno spazio di lavoro. Continua per aprirlo così com'è, oppure scegli un'altra cartella.",
  homeIsFile: "{{path}} è un file, non una cartella. Scegli un'altra cartella.",
  titles: {
    persona: "TI DIAMO IL BENVENUTO IN MUNDER DIFFLIN",
    welcome: "ECCO IL TUO UFFICIO",
    home: "PASSO 1 DI 4 · CARTELLA DELL'HARNESS",
    homePlain: "PASSO 1 DI 4 · UNA CASA PER L'APP",
    orchestrator: "PASSO 2 DI 4 · IL MOTORE DEL TUO CLONE",
    orchestratorPlain: "PASSO 2 DI 4 · IL TUO CLONE",
    repos: "PASSO 3 DI 4 · I TUOI REPO",
    reposPlain: "PASSO 3 DI 4 · I TUOI PROGETTI",
    permissions: "PASSO 4 DI 4 · PERMESSI E AFFIDABILITÀ",
    done: "TUTTO PRONTO"
  },
  persona: {
    headline: "UN TUO CLONE, AL LAVORO 24/7",
    body: "Munder Difflin trasforma l'agente CLI che già usi in un tuo clone, che dirige un ufficio di agenti sempre attivi e continua a lavorare mentre sei via. Gestisce tutto ciò che li circonda: contesto, memoria, attività, trigger, ambiente, file e integrazioni.",
    bodyLocal: " Tutto gira su questo computer.",
    ask: "PRIMA DI TUTTO: CHI SEI? (adattiamo la configurazione a te)",
    technicalTitle: "HO UN PROFILO TECNICO",
    technicalDesc: "Scrivo codice o lavoro nel terminale. Mostrami comandi CLI, flag e ID dei modelli.",
    nonTechnicalTitle: "NON HO UN PROFILO TECNICO",
    nonTechnicalDesc: "Lavoro nel marketing, nelle vendite, nelle operations o sto iniziando ora. Spiegami le cose in modo semplice."
  },
  welcome: {
    headline: "IL TUO CLONE E IL PIANO CHE DIRIGE",
    descPlain: "Il tuo clone dirige un piccolo ufficio di agenti IA, e tu segui tutto da un'unica schermata. Ecco cosa trovi:",
    desc: "Il tuo clone coordina una squadra di agenti IA per il codice: persistenti, osservabili, tutti in locale. Ecco cosa trovi:",
    features: {
      engines: {
        label: "UNDICI MOTORI, UN SOLO UFFICIO",
        desc: "Claude Code, Codex, Grok, Kimi, Antigravity, Qwen, OpenCode, Crush, pi, Copilot e Cursor: agenti attivi su un unico piano.",
        descPlain: "Undici assistenti IA (Claude, Codex, Cursor, Gemini, Grok e altri) che lavorano fianco a fianco in un unico ufficio condiviso."
      },
      clone: {
        label: "{{godName}} È IL TUO CLONE",
        desc: "Il tuo clone dirige il piano: smista le richieste, assegna le attività e ti passa solo ciò che richiede te.",
        descPlain: "Il tuo clone, {{godName}}, raccoglie le tue richieste, affida il lavoro all'agente giusto e ti interrompe solo quando serve."
      },
      memory: {
        label: "MEMORIA A LUNGO TERMINE",
        desc: "Ogni agente prende appunti, raccolti in un MemPalace condiviso e consultabile.",
        descPlain: "Gli agenti ricordano cosa hanno fatto, così non ripartono da zero ogni volta."
      },
      commandCenter: {
        label: "CENTRO DI COMANDO",
        desc: "Terminale · Piano · Memoria · Cronologia · Attività · Trigger in un'unica console.",
        descPlain: "Un'unica dashboard per seguire il lavoro, la memoria degli agenti, le attività e i trigger."
      },
      guardrails: {
        label: "PROTEZIONI",
        desc: "Budget di token per agente, un interruttore di sicurezza guida→limita→ferma e approvazioni umane.",
        descPlain: "Limiti di spesa e blocchi di sicurezza tengono a bada gli agenti, che possono chiederti il permesso prima delle azioni importanti."
      },
      hires: {
        label: "AGENTI PRONTI DA ASSUMERE",
        desc: "Prendi un agente preconfigurato dalla Galleria agenti e avvialo con un clic.",
        descPlain: "Assumi un agente già pronto dalla galleria con un clic, senza configurare nulla."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code · Anthropic",
    codex: "Codex · OpenAI",
    antigravity: "Antigravity · Google Gemini",
    qwen: "Qwen · esegue un modello Qwen in locale sul tuo computer",
    gemini: "Gemini CLI · Google Gemini",
    cursor: "Cursor Agent CLI · usa i tuoi crediti Cursor (Luna, Composer, …)"
  },
  home: {
    descPlain: "Crea una nuova cartella vuota che faccia da casa all'app. Tutto ciò che l'app ricorda, cioè le sue impostazioni e la memoria dei tuoi agenti, viene salvato qui. Va bene qualcosa come ~/HarnessAgents. Se non esiste, la creiamo noi.",
    desc: "Scegli una cartella in cui l'harness terrà i propri file: metadati degli agenti, log e i nuovi repo che crei da qui. Qualcosa come ~/HarnessAgents va benissimo. Se non esiste, la creiamo noi.",
    placeholder: "/path/to/HarnessAgents",
    createPick: "crea / scegli",
    pick: "scegli",
    notePlain: "Non dovrai aprire questa cartella ogni giorno: è solo dove l'app tiene i suoi appunti, così non si perde nulla quando riavvii.",
    note: "Pensala come il «municipio». L'harness ci salva lo stato degli agenti, così le sessioni possono riprendere dopo un riavvio."
  },
  orchestrator: {
    descPlain: "{{godName}} è il tuo clone: legge le tue richieste, le divide in attività e le affida all'agente giusto. È il capo del piano, ma il suo capo resti tu. Scegli il motore IA che lo fa funzionare.",
    desc: "{{godName}} è il tuo clone, il capo del piano che hai appena conosciuto. Smista le tue richieste, assegna le attività e gestisce il team, passando a te solo ciò che richiede davvero il tuo intervento. Scegli il motore e il modello che lo alimentano: dagli un modello più capace e con un contesto più ampio.",
    cliAgentPlain: "Un <strong>agente CLI</strong> è un assistente IA per il codice che gira sul tuo computer: i più diffusi sono Claude Code (Anthropic), Codex (OpenAI) e Antigravity (Google Gemini). <strong>Il tuo clone</strong> è quello sempre attivo che dirige tutto l'ufficio. Consigliamo Claude Code con Opus 4.8 (1M). Puoi aggiungere o cambiare gli altri in seguito.",
    cliAgent: "Ogni opzione è un <strong>motore CLI</strong> (Claude Code, Codex, Antigravity/Gemini o un proxy locale come Qwen). I motori segnati INSTALLATO sono già su questo computer; SI INSTALLA AL PRIMO AVVIO significa che l'app lo configura al primo avvio di {{godName}}. <strong>Il tuo clone</strong> ({{godName}}) è il motore che orchestra tutto l'ufficio. Consigliato: Claude Code · Opus 4.8 · 1M. Altri provider si possono collegare in seguito, agente per agente.",
    recommended: "CONSIGLIATO",
    workersOnly: "SOLO AGENTI TEMPORANEI",
    workersOnlyHint: "Non sa ancora svuotare la posta dell'ufficio, quindi non può far funzionare il tuo clone. Resta disponibile per assumere agenti temporanei.",
    model: "Modello",
    modelNote: "Questo imposta solo il motore di {{godName}}. In seguito puoi usare altri provider per i singoli agenti."
  },
  repos: {
    descPlain: "Aggiungi i tuoi progetti. Un progetto è semplicemente una cartella: può contenere codice, documenti, note o qualsiasi file su cui vuoi far lavorare i tuoi agenti. Puoi creare una cartella nuova o sceglierne una esistente, e aggiungerne altre quando vuoi.",
    desc: "Aggiungi i repo in cui vuoi far lavorare i tuoi agenti. Ogni cartella diventa un progetto (una stanza sul piano), e più agenti possono condividerne uno. Puoi aggiungerne altri in seguito.",
    emptyPlain: "Nessun progetto aggiunto. È facoltativo: puoi aggiungerne uno in seguito.",
    empty: "Nessun repo aggiunto. Facoltativo, ma consigliato.",
    addProject: "aggiungi un progetto",
    addRepo: "aggiungi un repo"
  },
  permissions: {
    autonomyHead: "QUANTO POSSONO FARE GLI AGENTI DA SOLI?",
    autoLabelPlain: "LASCIA LAVORARE GLI AGENTI IN AUTONOMIA",
    autoLabel: "LAVORO AUTONOMO (MODALITÀ AUTO)",
    autoOnPlain: "Attivo. Gli agenti svolgono le attività senza fermarsi a chiedere: l'esperienza più fluida.",
    autoOffPlain: "Disattivo. Gli agenti si fermano e ti chiedono prima di modificare file o eseguire comandi.",
    autoOn: "Attivo. Gli agenti non si fermano mai: Claude usa bypassPermissions, Codex salta approvazioni + sandbox, ecc.",
    autoOff: "Disattivo. Ogni agente chiede prima di modifiche / comandi shell (Claude predefinito, codex -a untrusted, …).",
    autoNotePlain: "Ideale quando gli agenti lavorano in progetti tutti loro. Puoi cambiarlo in seguito, anche per i singoli agenti.",
    autoNote: "L'impostazione giusta per l'esperienza da «sala di controllo»; un rischio sui repo di produzione. Puoi cambiarla per singolo agente nella finestra Aggiungi agente.",
    reliabilityHead: "TIENI TUTTO IN FUNZIONE MENTRE SEI VIA",
    reliabilityDescPlain: "I tuoi agenti continuano a lavorare secondo la pianificazione e nei terminali attivi, anche quando ti allontani. Queste impostazioni ti tengono aggiornato e mantengono tutto in funzione.",
    reliabilityDesc: "I tuoi agenti continuano a lavorare secondo la pianificazione e nei terminali attivi. Se il computer entra in sospensione completa, i timer si fermano e recuperano appena torni: non si perde nulla, al massimo parte in ritardo.",
    keepAwake: "CONTINUA A LAVORARE IN TUA ASSENZA",
    keepAwakeDesc: "Modalità sempre attiva: impedisce al computer di andare in sospensione finché un agente è attivo, così pianificazioni e terminali partono in orario anche quando ti allontani. Consuma più batteria: meglio con l'alimentatore. Disattivata per impostazione predefinita.",
    notifications: "NOTIFICHE DESKTOP",
    notificationsDesc: "Ricevi un avviso quando un agente ha bisogno di te o un terminale va riattivato, anche mentre sei via. Il sistema potrebbe chiederti il permesso la prima volta che ne arriva una.",
    openAtLogin: "APRI ALL'ACCESSO",
    openAtLoginDesc: "Riapri l'harness dopo il riavvio del computer, così le missioni pianificate riprendono da sole. Nessuna richiesta: si applica subito.",
    stayAwake: "RESTA ATTIVO CON L'ALIMENTATORE (MANUALE)",
    stayAwakeDescMac: "macOS ti permette di impostarlo solo a mano. In Batteria → Opzioni, attiva «Impedisci lo stop automatico quando lo schermo è spento» (con alimentatore), così i timer continuano a partire anche a schermo spento. Senza un'impostazione che impedisca lo stop, il Mac va davvero in stop: il lavoro non si perde e riprende al risveglio.",
    stayAwakeDescWindows: "Windows ti permette di impostarlo solo a mano. In Impostazioni → Sistema → Alimentazione e batteria → Schermo e sospensione, imposta «Con alimentazione a batteria, metti il dispositivo in sospensione dopo» e «Quando collegato» su Mai (o aumenta i tempi), così i timer continuano a partire. Senza un'impostazione che impedisca la sospensione, Windows va davvero in sospensione: il lavoro non si perde e riprende al risveglio.",
    stayAwakeDescLinux: "Il tuo ambiente desktop ti permette di impostarlo solo a mano. Cerca un pannello delle impostazioni di alimentazione (ad es. Impostazioni di GNOME → Energia, o Impostazioni di sistema di KDE → Gestione energetica) e disattiva la sospensione automatica con l'alimentatore. Senza un'impostazione che impedisca la sospensione, il computer va davvero in sospensione: il lavoro non si perde e riprende al risveglio.",
    openBatteryMac: "apri le impostazioni Batteria",
    openBatteryWindows: "apri le impostazioni di alimentazione",
    setItUp: "configura",
    next: "avanti",
    teamHead: "TEAM",
    teamNote: "L'hai scelto al momento dell'iscrizione. Puoi cambiarlo quando vuoi in Trigger, sotto Rete."
  },
  errPickHome: "Scegli prima la cartella principale dell'harness.",
  errCreateHome: "impossibile creare la cartella dell'harness",
  errEngineNotInstalled: "{{label}} non è installato. Installalo e premi «controlla di nuovo», oppure scegli un altro motore.",
  org: {
    settingUpFor: "Configurazione per {{org}}"
  }
};
const office$3 = {
  clone: {
    noCredential: "{{host}} ha chiesto un accesso, ma il tuo {{office}} non ne conserva nessuno. Aggiungi in quell'ufficio una connessione Repository Git per {{host}}, poi riprova.",
    refused: "{{host}} non ha accettato il token che il tuo {{office}} conserva. Controlla che il token funzioni ancora e abbia accesso a questo repository, oppure inseriscine uno nuovo nella connessione Repository Git per {{host}}. Poi riprova.",
    notReached: "Il tuo {{office}} non è riuscito a raggiungere {{host}}. Non è stato clonato nulla. Riprova.",
    notHttps: "L'indirizzo di questo repository non è https. Il tuo {{office}} clona solo tramite https. Usa l'indirizzo https del repository.",
    twoForHost: "Il tuo {{office}} ha due connessioni Repository Git per {{host}}, quindi non ne usa nessuna. Rimuovine una, poi riprova. L'app non può più mostrare un token rimosso."
  },
  readByAgents: "Gli agenti del tuo {{office}} possono leggere tutto ciò che l'ufficio conserva: i tuoi segreti personalizzati, le chiavi delle sue connessioni e i suoi accessi a Claude Code e Codex. Tieni lì solo ciò che ogni agente di quell'ufficio può avere.",
  keys: {
    providers: {
      head: "Il proprio accesso, o la tua chiave.",
      line: "Il tuo {{office}} esegue Claude Code, Codex, Antigravity, Grok e OpenCode. Ognuno usa il proprio accesso, a meno che tu non attivi una chiave di un fornitore di IA per questo ufficio in Integrazioni. Una chiave è fatturata per token."
    },
    custom: {
      info: "Un nome e un valore per qualsiasi cosa serva a un agente del tuo {{office}}, come il token di un servizio. L'app non mostra più un valore salvato. Ogni agente di questo ufficio lo legge all'avvio come variabile d'ambiente con quel nome. Un agente già in esecuzione lo riceve al prossimo avvio.",
      notSaved: "Il tuo {{office}} non è riuscito a salvarlo. Non è cambiato nulla. Riprova.",
      lostHead: "Inserisci di nuovo le tue chiavi.",
      lostNames: "Il file delle chiavi del tuo {{office}} si è danneggiato e non ne è rimasta una copia valida. È stato messo da parte, non eliminato. Inserisci di nuovo queste: {{names}}. Potrebbe averne contenute altre.",
      lostAny: "Il file delle chiavi del tuo {{office}} si è danneggiato e non ne è rimasta una copia valida. È stato messo da parte, non eliminato. Inserisci di nuovo tutte le chiavi che conteneva.",
      storeUnreadable: "Le chiavi conservate dal tuo {{office}} non si possono leggere. Gli eventuali segreti personalizzati non vengono mostrati. Finché il problema non è risolto, gli agenti partono senza segreti personalizzati e qui non si può salvare nulla.",
      tooLong: "Un segreto può essere al massimo di 64 KB. Non è stato salvato nulla.",
      badValue: "Il valore di {{name}} contiene un carattere che non si può passare a un agente. Non è stato salvato nulla. Incolla di nuovo il valore come testo semplice.",
      tooMuch: "Nel complesso, i segreti del tuo {{office}} supererebbero i 512 KB. Non è stato salvato nulla. Rimuovine uno che non ti serve più, o usa un valore più corto.",
      noLauncher: "Il tuo {{office}} non può passare segreti ai suoi agenti, quindi non è stato salvato nulla.",
      tooMuchAtOnce: "C'è troppo in sospeso per un solo salvataggio. Premi Salva, poi aggiungi questo.",
      tooManyAtOnce: "Troppe modifiche per un solo salvataggio. Non è stato salvato nulla. Annullane alcune, premi Salva, poi fai le altre.",
      row: {
        reservedKept: "Questo nome è riservato nel tuo {{office}}, quindi questo segreto non viene passato agli agenti. Per passarne il valore agli agenti, aggiungilo con un altro nome. Ti servirà il valore. Rimuovi elimina questo.",
        unopened: "Il tuo {{office}} non riesce a leggere questo segreto, quindi non viene passato agli agenti. Per rimediare, aggiungilo di nuovo con lo stesso nome. Ti servirà il valore. Rimuovi lo elimina."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "Non è stato possibile eseguire {{engine}} in questo ufficio, quindi {{name}} non è partito.",
      secretsNotHanded: "Non è stato possibile passare i segreti di questo ufficio a {{name}}, quindi non è partito.",
      noEngine: "{{engine}} non è installato in questo ufficio, quindi {{name}} non è partito.",
      folderGone: "La cartella di {{name}} non è più in questo ufficio. Avvia crea una nuova cartella vuota. I file che erano in quella vecchia non vengono recuperati.",
      folderGoneStarted: "{{name}} è stato avviato in una nuova cartella vuota, perché la sua vecchia cartella non era più in questo ufficio. I file della vecchia cartella non ci sono.",
      folderLinkOut: "La cartella di {{name}} è un collegamento a una posizione fuori da questo ufficio, quindi {{name}} non è stato avviato.",
      startFailed: "Non è stato possibile avviare {{name}}. Riprova.",
      officeStartFailed: "L'ufficio non è riuscito ad avviare {{name}}. Riprova."
    },
    secretsNoWay: "Il tuo {{office}} non può passare i suoi segreti personalizzati a un agente, quindi {{name}} non è stato avviato. Per avviare gli agenti senza segreti, rimuovili in Impostazioni, Chiavi e segreti. Per aggiungerli di nuovo ti serviranno i loro valori."
  },
  conn: {
    head: {
      notSaved: "Non salvato.",
      keyNotSaved: "Chiave non salvata.",
      unconfirmed: "Forse non salvato.",
      notRemoved: "Non rimosso.",
      cannotRead: "Illeggibile."
    },
    noStore: "Il tuo {{office}} non è configurato per conservare chiavi, quindi non è stato salvato nulla.",
    keysUnreadable: "Le chiavi conservate dal tuo {{office}} non si possono leggere, quindi non è stato salvato nulla.",
    providerAddress: "Nel tuo {{office}}, una chiave per {{provider}} si salva solo con l'indirizzo di {{provider}}. Usa quell'indirizzo, o aggiungi questo come connessione API REST personalizzata.",
    addressHasKey: "Nel tuo {{office}}, una chiave salvata non viene spostata su un nuovo indirizzo. Per cambiare indirizzo, inserisci di nuovo la chiave e salva.",
    notSaved: "Il tuo {{office}} non è riuscito a salvare questa connessione. Non è cambiato nulla. Riprova.",
    keyNotSaved: "Questa connessione è salvata nel tuo {{office}} senza la chiave che hai inserito. Inserisci di nuovo la chiave e salva.",
    unconfirmed: "Non è stato possibile raggiungere il tuo {{office}}, quindi la modifica non è confermata. Quando l'ufficio torna disponibile, salvala di nuovo con lo stesso nome.",
    notRemoved: "Il tuo {{office}} non è riuscito a rimuovere questa connessione. È ancora nell'elenco, ma la sua chiave potrebbe non esserci più. Riprova, o inserisci di nuovo la chiave per continuare a usarla.",
    keyTooLong: "Una chiave può essere al massimo di 64 KB. Non è stato salvato nulla.",
    test: "Il test non è ancora disponibile nel tuo {{office}}. Puoi testare la stessa connessione in una finestra del tuo {{mainOffice}}.",
    keysHere: "Gli agenti del tuo {{office}} non ti chiedono chiavi. Imposta ogni chiave qui.",
    git: {
      host: {
        label: "Indirizzo dell'host git",
        help: "Deve iniziare con https://. Un indirizzo SSH per ora non funziona.",
        notHttps: "L'indirizzo deve iniziare con https://.",
        hostOnly: "Inserisci solo l'host, ad esempio https://github.com, senza nulla dopo.",
        taken: "Il tuo {{office}} ha già una connessione Repository Git per {{host}}. Modifica quella, oppure rimuovila prima."
      },
      user: {
        label: "Nome utente",
        help: "Il tuo nome utente su questo host."
      },
      token: {
        label: "Token di accesso",
        help: "Crea su questo host un token che possa leggere e scrivere i repository, e limitalo ai repository che servono a questo ufficio. Gli agenti del tuo {{office}} potranno usarlo per clone, pull e push.",
        changeNote: "Un nuovo token arriva a un agente al suo prossimo avvio. Fino ad allora, gli agenti del tuo {{office}} già in esecuzione tengono quello vecchio. Per bloccare subito il vecchio token, revocalo su {{host}}."
      },
      remove: {
        body: "Il token salvato viene eliminato dal tuo {{office}}. Gli agenti già in esecuzione lì continuano a usarlo finché non vengono riavviati. Per bloccarlo subito, revocalo su {{host}}."
      }
    },
    secretNote: "Sola scrittura: l'app non mostra più un valore salvato.",
    empty: "Una connessione è un'API REST che i tuoi agenti raggiungono tramite l'app.",
    userHint: "La metà sinistra della coppia, di solito un'email. La tua chiave è la metà destra.",
    storeUnreadable: "Le chiavi conservate dal tuo {{office}} non si possono leggere. Finché il problema non è risolto, una connessione che richiede una chiave non funziona per gli agenti e qui non si può salvare nulla.",
    row: {
      keyUnopened: "Il tuo {{office}} non riesce a leggere la chiave di questa connessione, quindi gli agenti non possono usarla. Inserisci di nuovo la chiave e salva."
    }
  },
  accounts: {
    notYetHead: "Non ancora disponibile in un ufficio.",
    notYet: "Le connessioni ai tuoi account non sono ancora disponibili nel tuo {{office}}. Qui funziona una connessione che usa una chiave."
  },
  gpuError: "Il piano dell'ufficio ha perso il contesto GPU.\n\nTroppi terminali stanno usando la GPU contemporaneamente.\nChiudi alcuni terminali degli agenti, o riavvia l'app, per ripristinarlo.",
  errand: {
    water: [
      "annaffio le piante 🌿",
      "do da bere alle piante",
      "crescono così in fretta"
    ],
    window: [
      "faccio entrare un po' d'aria 🍃",
      "un po' d'aria fresca",
      "che bel venticello oggi"
    ],
    dispenser: [
      "prendo un po' d'acqua 💧",
      "pausa idratazione",
      "resto sul pezzo"
    ],
    fridge: [
      "c'è qualcosa di buono in frigo?",
      "chi mi ha preso lo yogurt?",
      "do solo un'occhiata…"
    ],
    shelf: [
      "curioso nello scaffale 📚",
      "c'è qualcosa di nuovo qui?",
      "quanta bella roba"
    ],
    bin: [
      "via la carta straccia 🗑️",
      "giornata di pulizia della scrivania",
      "metto un po' in ordine"
    ],
    smoke: [
      "il piano va avanti da solo 🚬",
      "pausa del capo.",
      "penso in grande 🚬",
      "DICHIARO… una pausa"
    ]
  },
  suckUp: [
    "già consegnate {{done}} attività, {{godName}}. aumento? 🥺",
    "{{done}} attività fatte questa settimana, capo!",
    "che visione, come sempre, capo!",
    "stavo GIUSTO per fare proprio quello!",
    "bella la cravatta oggi, {{godName}}",
    "sgobbo sodo, capo! 💪",
    "miglior capo di sempre. sul serio."
  ],
  gossip: [
    "ma ha mai scritto una riga di codice?",
    "un altro 'allineamento veloce' durato un'ora…",
    "'miglior capo del mondo'? la tazza se l'è comprata da solo",
    "ha spacciato la MIA attività per un'idea sua",
    "quella puzza di sigaro, davvero…",
    "ha annaffiato la pianta. UNA pianta. la sua.",
    "l'hai sentito? 'DICHIARO… una pausa'"
  ],
  cheer: [
    "fatto! ✔",
    "centrato",
    "ed è fatta",
    "in produzione! 🚀",
    "un'altra fatta",
    "spaccato tutto",
    "archiviato"
  ],
  smallTalk: {
    project: "Novità su {{name}}?",
    latest: "Che cosa abbiamo finito?",
    finished: "Il lavoro su «{{title}}» è finito.",
    report: "Ho finito la mia parte.",
    thanks: "Grazie per avermi avvisato.",
    raise: [["Il mio aumento è in bilancio!", "Presto, fai uno screenshot!"]],
    meeting: [
      ["Ho annullato la riunione.", "Una puntata o tutta la serie?"],
      ["Un minuto di silenzio?", "Qui abbiamo perso un’ora."],
      ["Riunione in piedi?", "Ci siamo appena seduti."],
      ["Altro da discutere?", "Annulliamo la prossima?"],
      ["Cosa abbiamo automatizzato?", "Le scuse per il ritardo."],
      ["Quanto tempo risparmiamo?", "Hai un’ora?"],
      ["Di chi è il foglio di calcolo?", "Ormai siamo suoi."],
      ["Piano quinquennale?", "Trovare l’adattatore HDMI."]
    ],
    cafe: [
      ["Il caffè è fresco?", "Si ricorda il vecchio logo."],
      ["Quanto è forte?", "Si mescola da solo."],
      ["Ci sono biscotti?", "Contano le briciole?"]
    ]
  },
  mugs: {
    empty: "niente più tazze pulite…",
    brewing: "ne preparo uno fresco",
    washing: "lavo la tazza"
  },
  activity: {
    waiting: "in attesa",
    needsYou: "ha bisogno di te",
    compacting: "compatta il contesto",
    looping: "in loop, interruttore armato",
    runningFloor: "dirige l'ufficio",
    idle: "inattivo",
    live: {
      thinking: "sta pensando",
      resumed: "ripreso",
      readingInbox: "legge la posta in arrivo",
      readingMessage: "legge un nuovo messaggio",
      startingUp: "in avvio",
      reconnecting: "in riconnessione",
      breakerCleared: "interruttore ripristinato",
      revivedAfterSleep: "riattivato dopo la sospensione",
      startedFresh: "ripartito da zero, ultima sessione non trovata",
      worktreeGone: "worktree assente, usa il repo base",
      spawned: "avviato",
      awaiting: "in sospeso",
      waitingOnYou: "aspetta te",
      waitingOnOrchestrator: "aspetta l'orchestratore",
      asking: "fa una domanda",
      using: "usa {{tool}}",
      restarting: "in riavvio",
      continuing: "prosegue",
      recreatingTerminal: "ricrea il terminale",
      switchingTo: "passa a {{engine}}"
    }
  }
};
const stationFloor$3 = {
  packFailed: "Non è stato possibile caricare {{name}}, quindi viene mostrato Munder Difflin. Tutti gli agenti sono ancora qui.",
  gpuUnavailable: "Il piano non ha ottenuto un contesto GPU.\n\nLa GPU potrebbe essere ancora in riavvio, o troppi terminali la stanno usando contemporaneamente.\nChiudi alcuni terminali degli agenti, o riavvia l'app, per ripristinare il piano.",
  startFailed: "Impossibile avviare il piano: {{error}}",
  crew: {
    chat: "due parole",
    errand: "torno subito",
    back: "al lavoro"
  },
  data: {
    lead: "responsabile",
    member: "membro",
    onHold: "in sospeso",
    minutes_one: "{{count}} min",
    minutes_other: "{{count}} min",
    minutes_many: "{{count}} min",
    context: "contesto {{pct}}%",
    tokens: "{{n}} token",
    cost: "${{usd}}",
    field: {
      name: "Nome",
      character: "Personaggio",
      role: "Ruolo",
      status: "Stato",
      tool: "Strumento",
      station: "Postazione",
      context: "Contesto",
      tokens: "Token",
      cost: "Costo",
      engine: "Motore",
      taskTitle: "Attività",
      unread: "Non letti",
      onHold: "In sospeso",
      timeInStatus: "In questo stato"
    }
  }
};
const error$3 = {
  tag: "errore",
  panel: "Impossibile mostrare {{where}}. Il resto dell'app funziona.",
  app: "L'app ha riscontrato un errore e ha smesso di disegnare l'interfaccia. I tuoi agenti continuano a lavorare.",
  tryAgain: "Riprova",
  reload: "Ricarica la finestra"
};
const recovery$3 = {
  title: "La finestra si è bloccata ed è stata ricaricata alle {{time}}.",
  body: "I tuoi agenti hanno continuato a lavorare. L'output del terminale precedente al crash non viene più mostrato; il nuovo output compare come sempre.",
  ok: "OK"
};
const looks$3 = {
  title: "Aspetto su {{theme}}",
  sub: "Solo {{theme}} usa questo aspetto. Sugli altri piani questo agente mantiene il suo personaggio.",
  body: "Corpo",
  colours: "Colori",
  shirt: "Camicia",
  custom: "Colore personalizzato"
};
const projectTheme$3 = {
  title: "SCEGLI UN TEMA PER IL PROGETTO",
  intro: "Il nuovo progetto parte su questo piano. Puoi cambiarlo in seguito nelle Impostazioni, e tutti gli agenti ti seguono.",
  folder: "Nuovo progetto in {{path}}",
  starts: "{{god}} avvia questo progetto",
  captain: "{{god}} prende la poltrona del capitano",
  office: "Il piano dell'ufficio originale",
  starhike: "Il ponte di comando dell'astronave",
  create: "crea progetto",
  notEmpty: "Scegli una cartella vuota per un nuovo progetto.",
  errTag: "cartella"
};
const integrity$3 = {
  paused: "in pausa",
  title: "Impossibile leggere {{file}}. Le modifiche sono in pausa.",
  body: "L'app non l'ha sovrascritto e ne conserva una copia come {{copy}}. Correggi il file o rimetti una copia valida; le modifiche ripartono da sole.",
  defaults: "Fino ad allora l'app usa le impostazioni predefinite.",
  show: "mostra il file",
  file: {
    config: "Le tue impostazioni (config.json)",
    tasks: "La bacheca delle attività (tasks.json)",
    registry: "L'elenco degli agenti (registry.json)"
  },
  saveBlocked: "Non salvato: impossibile leggere il file delle impostazioni, quindi le modifiche sono in pausa."
};
const graphics$3 = {
  auto: "Automatico",
  gpu: "GPU",
  cpu: "Solo CPU",
  drawing: "Disegna con: {{what}}",
  onCpu: "il processore (CPU)",
  onCpuFallback: "il processore (CPU), perché nessuna scheda grafica ha funzionato",
  onGpuNoName: "la scheda grafica (GPU); il nome non è ancora noto",
  unknown: "sconosciuto; il sistema non l'ha indicato",
  restartNeeded: "Salvato. {{mode}} si applica dopo il riavvio.",
  restartNow: "riavvia ora",
  confirm: "Il riavvio ferma {{count}} agenti in esecuzione. Riavviare ora?",
  restart: "riavvia",
  later: "più tardi",
  saveFailed: "Impossibile salvare l'impostazione Grafica. Non è cambiato nulla."
};
const codexLayer$3 = {
  tag: "non avviato",
  title: "{{agent}} non è stato avviato. Questa cartella ha impostazioni Codex proprie.",
  body: "Se {{agent}} parte qui, Codex carica anche questi file dal repository, senza revisione. Possono avviare server MCP, eseguire hook e impostare regole sui comandi:",
  kind: {
    config: "impostazioni, che possono avviare server MCP",
    hooks: "hook, comandi eseguiti sugli eventi dell'agente",
    rules: "regole sui comandi, che decidono cosa può eseguire",
    agents: "file agente, che possono avviare server MCP e impostare le istruzioni di un agente",
    hookFiles: "file hook, che possono eseguire comandi"
  },
  more: "e altri {{count}} file",
  more_one: "e un altro file",
  unreadable: "nessun file di impostazioni leggibile dall'app qui; per sicurezza conta la cartella",
  allowAll: "consenti queste cartelle e avvia",
  trust: "Consentilo solo se ti fidi di questo repository. Puoi revocarlo in Impostazioni, Agenti e modelli.",
  allow: "consenti questa cartella e avvia",
  notNow: "non ora"
};
const history$3 = {
  prompt: "PROMPT",
  reply: "RISPOSTA",
  start: "Inizio di questa sessione",
  compacted: "Conversazione compattata",
  loadOlder: "Carica precedenti",
  jump: "Vai ai più recenti",
  footer: "Sola lettura, dal registro di {{engine}} per questa sessione.",
  cut: "(troncato)",
  empty: "Ancora niente. La cronologia compare dopo la prima risposta dell'agente.",
  unsupported: "Questo motore non tiene un registro leggibile dall'app. Il terminale è l'unica cronologia.",
  readFailed: "Impossibile leggere la cronologia. L'app riprova tra un attimo."
};
const where$3 = {
  history: "Cronologia"
};
const setupPanel$3 = {
  versionNotice: "Installata: {{installed}}. Questa app è testata con {{pinned}}. Non è cambiato nulla.",
  title: "PREREQUISITI",
  checking: "Controllo di ciò che è installato…",
  summary: "{{ready}} di {{total}} pronti{{missing}}",
  summaryMissing: " · {{count}} consigliati mancanti",
  recheck: "ricontrolla",
  checkingBtn: "controllo…",
  statusReady: "PRONTO",
  statusMissing: "MANCANTE",
  statusNotSetUp: "NON CONFIGURATO",
  recommended: "consigliato",
  docs: "documentazione →",
  askDesc: "{{godName}} può installare per te {{count}} strumento consigliato mancante. Questo compila la sua casella di assegnazione: non parte nulla finché non premi «assegna».",
  askDescPlural: "{{godName}} può installare per te i {{count}} strumenti consigliati mancanti. Questo compila la sua casella di assegnazione: non parte nulla finché non premi «assegna».",
  allReady: "Tutto ciò che è consigliato è installato. I singoli motori qui sopra sono facoltativi: configura solo quelli che usi.",
  askMichael: "chiedi a {{godName}} di configurare tutto",
  sections: {
    prerequisites: {
      title: "Prerequisiti",
      blurb: "Le basi su cui si regge tutto il resto."
    },
    memory: {
      title: "Livello di memoria",
      blurb: "Ricerca per significato in tutto ciò che i tuoi agenti imparano."
    },
    engine: {
      title: "Motori degli agenti",
      blurb: "Le CLI su cui girano i tuoi agenti. Ti servono solo quelle che usi davvero, non tutte."
    }
  }
};
const aiEngines$3 = {
  providers: "PROVIDER DEI MOTORI IA (BYOK)",
  providersDesc: "Endpoint locali e modelli predefiniti per i motori OpenCode, Crush, pi.dev e Qwen. Le loro chiavi API sono in Integrazioni, sotto Chiavi e segreti. Claude Code e Codex usano il proprio accesso.",
  apiKeys: "CHIAVI API",
  setCheck: "impostata ✓",
  keyStoredPlaceholder: "•••••••• (salvata: digita per sostituirla)",
  keyPlaceholder: "incolla la chiave {{label}}",
  saved: "salvato",
  failed: "non riuscito",
  cleared: "cancellato",
  localEndpoint: "ENDPOINT LOCALE · MODELLO PREDEFINITO (PER MOTORE)",
  defaultModelPlaceholder: "modello predefinito (provider/modello)",
  runningOpenModels: "Usi modelli open? Guide passo passo:",
  runOnOpenModels: "usa Munder Difflin con modelli open",
  setUpMacMini: "configuralo su un Mac Mini",
  autoModeCaveat: "⚠ In modalità auto questi motori girano con accesso completo a filesystem e shell (senza sandbox), come la modalità bypass di Claude. Disattiva la modalità auto (Generali) perché chiedano prima. La verifica end-to-end con chiamate reali ai modelli attende le tue chiavi o un LLM locale."
};
const devicePicker$3 = {
  microphone: "Microfono",
  speaker: "Altoparlante",
  systemDefault: "Predefinito di sistema",
  namesHint: "I nomi dei dispositivi compaiono dopo che avvii la prima sessione vocale e concedi l'accesso al microfono. La scelta del microfono si applica alla prossima connessione di {{godName}}; l'altoparlante cambia subito."
};
const realtimeToggle$3 = {
  talk: "parla",
  connecting: "…",
  listening: "in ascolto",
  speaking: "sta parlando",
  working: "al lavoro",
  helpOff: "Parla con {{godName}}: avvia la sessione vocale",
  helpConnecting: "Connessione a {{godName}}…",
  helpListening: "In ascolto: {{godName}} ti sente (clicca per fermare)",
  helpSpeaking: "{{godName}} sta parlando (clicca per fermare)",
  helpWorking: "{{godName}} sta usando uno strumento: microfono disattivato (clicca per fermare)",
  noKeyTitle: "Parla richiede la tua chiave API di OpenAI (usata per l'API vocale Realtime). Aggiungila in Impostazioni → Voce.",
  whyDisabled: "Perché Parla è disattivato?",
  popoverBody: "Parla richiede una chiave API di OpenAI. Resta su questo computer, e OpenAI la addebita al minuto di voce.",
  setItUpNow: "configuralo ora",
  createKeyAt: "Crea una chiave su"
};
const updatesSection$3 = {
  title: "Aggiornamenti",
  onVersion: "Stai usando la v{{v}}",
  checkingDetail: "Ricerca di una versione più recente…",
  availableHeadline: "La v{{version}} è disponibile",
  availableDetail: "Stai usando la v{{v}}. Scaricala ora: quando è pronta ti verrà chiesto di riavviare.",
  downloadBtn: "Scarica la v{{version}}",
  downloadingHeadline: "Download della v{{version}}",
  downloadingDetail: "{{percent}}% completato. Puoi continuare a lavorare; il riavvio lo decidi tu.",
  downloadedHeadline: "La v{{version}} è pronta da installare",
  downloadedDetail: "Riavvia Munder Difflin per completare l'aggiornamento dalla v{{v}}.",
  restartBtn: "Riavvia per aggiornare",
  manualDetail: "Questa installazione non può aggiornarsi da sola: scaricala dalla pagina di rilascio.",
  manualDetailReason: "Questa installazione non può aggiornarsi da sola ({{reason}}): scaricala dalla pagina di rilascio.",
  openReleaseBtn: "Apri la pagina di rilascio",
  errorHeadline: "Controllo aggiornamenti non riuscito",
  errorDetail: "{{message}} (stai usando la v{{v}}).",
  retryBtn: "Riprova",
  latestHeadline: "La v{{v}} è l'ultima versione",
  latestDetail: "È tutto aggiornato: niente da installare.",
  checkAgainBtn: "Controlla di nuovo",
  idleDetail: "Gli aggiornamenti vengono controllati automaticamente ogni 6 ore. Controlla ora, se vuoi la certezza.",
  checkBtn: "Cerca aggiornamenti",
  downloadManually: "scarica manualmente",
  downloadManuallyTitle: "Scarica il programma di installazione della v{{version}} e sostituisci tu l'app",
  manualDownloadingTitle: "<b>La v{{version}} si sta scaricando nel browser.</b>",
  manualDownloadingBody: "Quando ha finito, esci da questa app, installa la nuova versione sopra quella attuale, aprila e scegli lo stesso progetto. Su {{os}}:"
};
const triggersTab$3 = {
  intro: "Tutto ciò che può avviare il lavoro senza che tu scriva nulla.",
  schedules: "PIANIFICAZIONI",
  schedulesBlurb: "Esegui un prompt a intervalli regolari.",
  context: "CONTESTO",
  contextBlurb: "Compatta o svuota un agente man mano che il suo contesto si riempie.",
  webhooks: "WEBHOOK",
  webhooksBlurb: "Permetti a un sistema esterno di inviare lavoro.",
  network: "Rete",
  networkBlurb: "Cosa possono raggiungere su questo computer i membri della tua organizzazione."
};
const contextSection$3 = {
  cloud: {
    notYet: "Salvato, non ancora attivo. Gli agenti del tuo {{office}} non vengono ancora compattati o svuotati in automatico. Le tue regole sono conservate. Nel tuo {{mainOffice}} funzionano come sempre.",
    summary: "{{rules}}, salvate",
    unread: "Impossibile leggere le regole. Il tuo {{office}} non è raggiungibile, quindi qui non c'è nulla da modificare. Non è cambiato nulla.",
    tryAgain: "Riprova"
  },
  loading: "Un attimo…",
  intro: "Compatta si attiva quando il turno di un agente finisce con il contesto pari o sopra la soglia. Un motore che non riporta il conteggio dei token viene invece compattato a tempo. Svuota si attiva con il suo timer, quando il contesto è pieno almeno quanto la sua soglia. Una soglia dello 0% significa solo il timer.",
  compact: "Compatta",
  compactBlurb: "Riassume il contesto così la conversazione può continuare.",
  clear: "Svuota",
  clearBlurb: "Scarta il contesto. Non viene riassunto nulla.",
  clearCaution: "Svuotare butta via il contesto: non è una versione ridotta della compattazione. Un agente a metà di un'attività dimentica cosa stava facendo. Lascialo disattivato, a meno che tu non conservi il contesto in altro modo.",
  extraFocus: "FOCUS AGGIUNTIVO",
  extraFocusHint: "Aggiunto al comando di compattazione del provider. Se vuoto, invia il comando semplice.",
  extraFocusPlaceholder: "Cosa deve conservare il riassunto…",
  command: "COMANDO",
  commandHint: "Inviato alla lettera. Se vuoto, invia il semplice comando di svuotamento.",
  bothOff: "entrambi disattivati",
  off: "Disattivato.",
  hintEvery: "Ogni {{interval}}, quando il contesto supera il {{pct}}%.",
  noSoonerThan: "NON PRIMA DI OGNI",
  contextBar: "SOGLIA DI CONTESTO",
  contextBarHint: "Quanto deve essere piena la finestra prima che possa attivarsi. 0% = solo il tempo.",
  bigWindows: "SOGLIA SULLE FINESTRE GRANDI",
  bigWindowsHint: "Usata sulle finestre da ~1M di token, dove anche una fetta più piccola è un'enorme quantità di testo.",
  hintCompact: "Quando un turno finisce al {{pct}}% ({{tokens}} token), o al {{large}}% ({{largeTokens}} token) su una finestra da 1M.",
  fallbackEvery: "TIMER DI RISERVA, PER MOTORI SENZA CONTEGGIO TOKEN",
  fallbackEveryHint: "Un agente che riporta il conteggio dei token non aspetta questo timer. Viene compattato quando il suo turno finisce alla soglia.",
  tokensSmall: "{{tokens}} token su una finestra da 200k.",
  tokensLarge: "{{tokens}} token su una finestra da 1M.",
  compactBarHint: "La compattazione si attiva quando un turno finisce a quella dimensione.",
  zeroBarHint: "0% = solo il timer.",
  switchClear: "Svuota al cambio di lavoro",
  switchClearBlurb: "Quando un agente viene attivato per un lavoro diverso da quello in corso e la sua sessione è abbastanza vecchia, scrive il passaggio di consegne, il suo contesto viene svuotato e poi riceve il nuovo lavoro.",
  switchClearHint: "Al cambio di lavoro, dopo {{interval}} in una sessione.",
  switchClearAfter: "SOLO DOPO UNA SESSIONE DI",
  switchClearHeld: "Lo svuotamento aspetta finché l'agente ha un sottoagente in esecuzione. Un motore senza comando di svuotamento non viene toccato.",
  switchClearCodexSize: "Gli agenti Codex vengono svuotati anche quando il loro file di conversazione supera i 100 MB, anche con questa opzione disattivata."
};
const schedulesSection$3 = {
  justNow: "poco fa",
  ago: "{{unit}} fa",
  "in": "tra {{unit}}",
  summaryNone: "nessuna",
  summary: "{{on}} di {{total}} attive",
  nothingScheduled: "Ancora nessuna pianificazione.",
  addSchedule: "aggiungi una pianificazione",
  newSchedule: "NUOVA PIANIFICAZIONE",
  label: "ETICHETTA",
  labelPlaceholder: "A cosa serve questa esecuzione",
  goesTo: "DESTINATARIO",
  everyone: "tutti",
  prompt: "PROMPT",
  promptPlaceholder: "Inviato parola per parola a ogni esecuzione.",
  fired: "eseguita {{time}}",
  notFired: "non ancora eseguita",
  next: "prossima {{time}}",
  beat: "♥ battito",
  noPrompt: "Nessun prompt impostato.",
  saved: "salvato",
  when: "QUANDO",
  beatCeiling: "Il battito si adatta a quanto è tranquillo il piano, quindi questo è il limite massimo, non l'intervallo esatto."
};
const webhooksSection$3 = {
  summaryNone: "nessuno",
  summary: "{{count}} · {{state}}",
  live: "attivo",
  offline: "non attivo",
  intro: "Chiunque abbia un URL e il suo segreto può inviare lavoro. Ogni endpoint ha il proprio segreto, quindi revocarne uno non tocca gli altri.",
  noEndpoints: "Ancora nessun endpoint.",
  minting: "generazione…",
  addWebhook: "aggiungi webhook",
  newEndpointHint: "Un nuovo endpoint parte disattivato. Copia l'URL e il segreto, poi attivalo.",
  unnamed: "senza nome",
  reachable: "raggiungibile",
  noUrlYet: "ancora nessun URL",
  serverOffline: "server non attivo",
  name: "NOME",
  namePlaceholder: "Chi lo chiama",
  postTo: "POST A",
  noAddressYet: "Questo endpoint non ha ancora un indirizzo pubblico. Compare quando il tunnel lo rileva.",
  serverNotListening: "Il server webhook non è in ascolto, quindi non c'è ancora un indirizzo da condividere.",
  secret: "SEGRETO",
  secretHint: "Chi chiama lo ripete nell'header x-md-webhook-secret.",
  trust: "FIDUCIA",
  bodySchema: "SCHEMA DEL CORPO",
  editSchema: "modifica schema",
  schemaDesc: "come deve essere il corpo di una richiesta in arrivo",
  notValidJson: "JSON non valido: {{error}}. Non è stato salvato nulla.",
  saved: "salvato",
  saveSchema: "salva schema",
  sure: "Confermi?",
  deleteIt: "eliminalo",
  keep: "mantieni"
};
const triggersUi$3 = {
  custom: "personalizzato",
  customEllipsis: "personalizzato…",
  min: "min",
  every: "ogni…",
  onDays: "nei giorni…",
  at: "alle",
  weekdays: "giorni feriali",
  everyDay: "ogni giorno",
  pickDayHint: "Scegli almeno un giorno, altrimenti non verrà mai eseguito."
};
const triggerHistory$3 = {
  justNow: "poco fa",
  ago: "{{unit}} fa",
  "in": "tra {{unit}}",
  kindDirective: "direttiva",
  kindCommunication: "comunicazione",
  decisionPending: "aspetta te",
  decisionApproved: "approvato",
  decisionRejected: "rifiutato",
  decisionAuto: "consentito in automatico",
  emptyMessage: "(messaggio vuoto)",
  showLess: "mostra meno",
  showAll: "mostra tutti i {{count}} caratteri",
  tailRejected: "L'hai rifiutato. Non è stato inviato nulla all'ufficio.",
  tailNoReply: "Ancora nessuna risposta. Se ne occupa {{godName}}.",
  waitingForYou: "IN ATTESA DI TE",
  unnamedSource: "fonte senza nome",
  from: "da",
  to: "a",
  unknown: "sconosciuto",
  theySent: "HANNO INVIATO",
  weReplied: "ABBIAMO RISPOSTO",
  weSent: "ABBIAMO INVIATO",
  pendingDirectiveDesc: "Se approvi, va a {{godName}}, che metterà al lavoro l'ufficio. Se rifiuti, viene scartato: non parte nulla.",
  pendingDesc: "Se approvi, {{godName}} lo legge. Se rifiuti, viene scartato: non parte nulla.",
  approveTitle: "Inoltra questo messaggio a {{godName}}",
  oneSec: "un attimo…",
  approve: "approva",
  rejectTitle: "Scarta questo messaggio. Non viene inviato nulla",
  reject: "rifiuta",
  task: "ATTIVITÀ {{id}}",
  sectionWebhooks: "Webhook",
  sectionWebhooksBlurb: "Tutto ciò che arriva ai tuoi endpoint webhook, accanto alla risposta di {{godName}}.",
  heldOne: "Un messaggio è in attesa del tuo sì o no.",
  heldMany: "{{count}} messaggi sono in attesa del tuo sì o no.",
  decideFailed: "Non è andato a buon fine. Riprova.",
  clearFailed: "Impossibile cancellarla. Riprova.",
  emptyWebhookTitle: "Ancora nessun messaggio webhook.",
  emptyWebhookBody: "Quando qualcosa arriva a uno dei tuoi endpoint, compare qui con la risposta di {{godName}} sotto. Finora non è arrivato nulla. Aggiungi un endpoint in Webhook per avere un URL da condividere.",
  clearConfirm: "Eliminare tutti i {{count}} messaggi? Il registro sparirà per sempre.",
  deleteThem: "eliminali",
  keepThem: "mantienili",
  clearHistoryTitle: "Elimina la cronologia di questa sezione",
  clearHistory: "cancella cronologia"
};
const fileTree$3 = {
  loading: "caricamento…",
  copyPathTitle: "Copia il percorso negli appunti",
  namePlaceholder: "nome",
  newFile: "Nuovo file",
  newFolder: "Nuova cartella",
  rename: "Rinomina",
  copyPath: "Copia percorso",
  moveToBin: "Sposta nel Cestino"
};
const fileEditor$3 = {
  file: "FILE",
  edit: "modifica",
  preview: "anteprima",
  editTitle: "Modifica il sorgente",
  previewTitle: "Anteprima visualizzata (del file salvato)",
  openInIde: "apri nell'IDE",
  openInIdeTitle: "Apri questo file nell'IDE completo",
  closeTitle: "Chiudi (Esc)"
};
const gitTab$3 = {
  notARepo: "Non è un repo git.",
  notARepoHint: "Esegui git init nel terminale dell'agente.",
  detachedHead: "HEAD SCOLLEGATO",
  refresh: "aggiorna",
  sectionStatus: "stato",
  sectionBranches: "branch",
  sectionLog: "log",
  staged: "in staging",
  changes: "modifiche",
  untracked: "non tracciati",
  clean: "albero di lavoro pulito",
  noCommits: "ancora nessun commit",
  modified: "modificato",
  added: "aggiunto",
  deleted: "eliminato",
  renamed: "rinominato",
  unmerged: "non unito",
  copyPath: "Copia percorso"
};
const fullscreenTerminal$3 = {
  showAgentList: "Mostra l'elenco degli agenti",
  hideAgentList: "Nascondi l'elenco degli agenti: terminale a tutta larghezza",
  lightTheme: "Passa al tema chiaro",
  darkTheme: "Passa al tema scuro",
  toggleTheme: "Attiva/disattiva modalità scura",
  exitFullscreen: "Esci dalla modalità concentrazione (Esc)",
  addAgent: "Aggiungi agente",
  respawnTitle: "Riavvia dall'ultima sessione: {{names}}. Stessi ID, memoria e posta in arrivo si ricollegano in automatico",
  contextTitle: "Contesto: {{used}} / {{limit}} token ({{pct}}%)",
  modelTitle: "Modello: {{model}}",
  cliDefault: "Predefinito CLI",
  closeAgent: "Chiudi {{name}}: termina il processo e archivia l'agente",
  ideTip: "Apri l'IDE: sfoglia e modifica i file nello spazio di lavoro di {{name}} e vedi le modifiche non committate come diff.",
  openIdeAria: "Apri l'IDE",
  openTerminalTip: "Apri l'app terminale del sistema in {{cwd}}: una normale shell nella cartella di questo agente, separata dal terminale dell'agente.",
  openTerminalAria: "Apri un terminale di sistema nella cartella di questo agente"
};
const memoryPanel$3 = {
  pill: "🧠 memoria",
  pillActive: "🧠 memoria",
  openTitle: "Cerca nella memoria condivisa che i tuoi agenti costruiscono",
  title: "MEMORIA CONDIVISA",
  intro: "Ciò che i tuoi agenti ricordano tra una sessione e l'altra, condiviso tra loro. Cerca per significato, non solo per parole esatte.",
  notSetUp: "Non configurata",
  onReady: "Attiva · pronta",
  onGettingReady: "Attiva · in preparazione…",
  turnOff: "Disattiva",
  turnOn: "Attiva",
  notInstalled: "La ricerca per significato non è ancora installata.",
  setUpInPrereqs: "configurala in Prerequisiti →",
  plainNotesStill: "Anche senza, gli agenti tengono comunque note semplici.",
  searchLanguage: "Lingua di ricerca",
  modelFast: "Veloce",
  modelFastDetail: "Solo inglese · ~90 MB",
  modelMultilingual: "Multilingue",
  modelMultilingualDetail: "tutte le lingue · ~300 MB",
  searchPlaceholder: "Cerca per significato…",
  nothingMatched: "Ancora nessun risultato.",
  searchFailed: "Ricerca non riuscita"
};
const threads$3 = {
  noSubject: "(nessun oggetto)",
  empty: "Ancora nessuna conversazione. I messaggi che questo agente riceve compariranno qui come thread.",
  less: "meno",
  more: "altro",
  replyPlaceholder: "Rispondi a {{name}}…",
  send: "Invia"
};
const skillsTab$3 = {
  installed: "Installate",
  browse: "sfoglia",
  searchInstalled: "Cerca tra le skill installate…",
  searchCatalog: "Cerca nel catalogo delle skill…",
  categoryTitle: "Categorie come pubblicate dal catalogo",
  allCategories: "tutte le categorie",
  allPublishers: "tutti gli editori",
  loading: "caricamento…",
  refresh: "aggiorna",
  scanning: "Scansione…",
  noSkillsInstalled: "Ancora nessuna skill installata. Apri Sfoglia per vedere cosa è disponibile.",
  nothingMatches: "Nessun risultato per questa ricerca.",
  openFolder: "apri cartella",
  shipsWithApp: "inclusa nell'app",
  deleteConfirm: "eliminare {{name}}?",
  removing: "rimozione…",
  uninstall: "disinstalla",
  loadingCatalog: "Caricamento del catalogo…",
  cachedCopy: "Mostro una copia in cache: {{error}}.",
  matching: "{{count}} risultati",
  matchingFirst: "{{count}} risultati · mostro i primi {{shown}}",
  curatedBy: "a cura di abubakarsiddik31/claude-skills-collection",
  installing: "installazione…",
  install: "installa",
  learnMore: "scopri di più",
  installFailed: "installazione non riuscita",
  removeFailed: "impossibile rimuoverla",
  uninstallFailed: "disinstallazione non riuscita",
  catalogUnreachable: "impossibile raggiungere il catalogo"
};
const workersTab$3 = {
  stopping: "in arresto",
  working: "al lavoro",
  liveWorkers: "Agenti temporanei attivi",
  liveIntro: "Agenti temporanei che {{godName}} avvia per un solo lavoro ciascuno. Lavorano fino alla fine, rispondono nel thread, poi si chiudono.",
  noneRunning: "Nessun agente temporaneo in esecuzione al momento.",
  repliesToSlack: "risponde in un thread Slack",
  stoppingEllipsis: "arresto…",
  stop: "ferma",
  workerIdTitle: "ID agente temporaneo / PTY",
  baseBranchTitle: "branch base da cui è stato creato il worktree",
  base: "base: {{branch}}",
  upSinceTitle: "tempo dall'avvio",
  up: "attivo da {{age}}",
  idleTitle: "tempo dall'ultimo output del terminale",
  ptyGone: "pty chiuso",
  idle: "inattivo da {{age}}",
  tokensTitle: "token cumulativi (input+output+cache)",
  tokens: "token {{value}}",
  uncapped: "senza limite",
  preserved: "Worktree conservati ({{count}})",
  preservedIntro: "Agenti temporanei terminati il cui worktree conteneva lavoro non integrato. Conservati, mai scartati in automatico, e liberati quando il lavoro arriva nel branch base.",
  keptAgo: "conservato {{age}} fa"
};
const memoryGraph$3 = {
  topics: "argomenti",
  refresh: "aggiorna",
  readingMemory: "lettura della memoria…",
  topicsShown: "{{shown}} di {{total}} argomenti mostrati",
  loadingMemory: "caricamento della memoria…",
  messageLinks: "{{count}} collegamenti tra messaggi",
  knowsAbout: "{{a}} conosce «{{b}}»",
  messagesLast: "{{count}} messaggi · ultimo: {{act}}",
  noMemory: "Ancora nessuna memoria registrata.",
  legendRequest: "richiesta",
  legendQuery: "domanda",
  legendPropose: "proposta",
  legendAgreeDone: "accordo/fatto",
  legendRefuse: "rifiuto",
  legendInformTopic: "informazione/argomento"
};
const integrations$3 = {
  where: {
    officeKey: {
      here: "Questo computer non tiene nessuna chiave xAI. Grok qui usa il proprio accesso.",
      cloudLine: "Grok nel tuo Cloud Office usa questa chiave quando non è attivo un accesso xAI, fatturata per token. Anche gli agenti Claude Code e Codex del tuo Cloud Office possono leggerla. Gli agenti avviati dopo il salvataggio la ricevono.",
      kept: "Nel tuo Cloud Office è salvata una chiave. Non viene più mostrata.",
      removing: "Rimossa dal tuo Cloud Office al salvataggio.",
      placeholder: "Incolla la chiave",
      replace: "Incolla una nuova chiave per sostituirla",
      label: "Chiave xAI per il tuo Cloud Office"
    },
    title: "Dove funziona",
    here: "Questo computer",
    cloud: "Cloud Office",
    chip: {
      here: "Questo computer",
      cloud: "Cloud Office",
      both: "Entrambi",
      off: "Spento"
    },
    hereOn: "Acceso. Gli agenti su questo computer possono usarlo.",
    hereOff: "Spento su questo computer.",
    cloudOn: "Acceso. Gli agenti nel tuo Cloud Office possono usarlo, anche mentre questo computer dorme.",
    cloudOff: "Spento nel tuo Cloud Office.",
    noOffice: "Non hai ancora un Cloud Office. Fa lavorare i tuoi agenti mentre questo computer dorme.",
    rent: "Noleggia un Cloud Office",
    notSetUp: "Cloud Office non configurato. Il tuo piano ne include uno.",
    setUp: "Configura",
    away: "Al momento non è collegato a questo computer. Apri il tuo Cloud Office dalla barra laterale per vedere tutto qui.",
    asleep: "Al momento è in sospensione. Riattiva il tuo Cloud Office per vedere tutto qui.",
    notYet: "Non ancora disponibile",
    connHere: "Acceso. La sua chiave resta su questo computer.",
    connNotYet: "Una connessione incollata qui non può ancora raggiungere un Cloud Office.",
    ghHere: "Gli agenti su questo computer usano il tuo token.",
    keyHere: "I motori su questo computer che hanno bisogno di questa chiave la usano.",
    keyCloud: "Se acceso, i motori nel tuo Cloud Office che accettano questa chiave la usano, fatturata per token, invece del proprio accesso. Anche gli agenti Claude Code e Codex del tuo Cloud Office possono leggerla. Gli agenti avviati dopo il salvataggio la ricevono.",
    keyNotYet: "Le chiavi dei fornitori di IA non possono ancora raggiungere un Cloud Office.",
    secretHere: "Salvato su questo computer. I suoi agenti possono leggerlo.",
    slack: {
      answersIn: "Risponde in",
      cloudLine: "Funziona mentre questo computer dorme.",
      hereLine: "Solo mentre questo computer è acceso.",
      now: "Risponde qui ora.",
      pickedForYou: "Scelto per te.",
      notSetUp: "Slack risponderà in {{place}} una volta configurato.",
      moves: "Slack si sposta in {{place}} al salvataggio.",
      placeHere: "questo computer",
      placeCloud: "il tuo {{office}}",
      postTitle: "Gli agenti possono pubblicare su Slack",
      postLine: "Gli agenti possono iniziare un messaggio su Slack, non solo rispondere.",
      postOn: "Gli agenti possono iniziare messaggi da qui.",
      postOff: "Gli agenti rispondono solo da qui.",
      postSetUp: "Configura prima Slack, poi scegli da dove pubblicano gli agenti.",
      postNotHere: "Oggi può pubblicare solo il posto in cui risponde Slack.",
      postNotSaved: "Impossibile salvare la pubblicazione nel tuo Cloud Office."
    }
  },
  nango: {
    item: {
      title: "Connetti con Nango",
      line: "Integrazioni protette con Nango",
      connected: "{{n}} connesse"
    },
    search: "Cerca integrazioni",
    connected: "Connesse",
    all: "Tutte le integrazioni",
    edit: "Modifica",
    remove: "Rimuovi",
    open: "Apri la sua pagina",
    card: {
      notCallable: "Gli agenti non possono ancora usarla"
    },
    editNote: "Non è ancora possibile accedere di nuovo a questo account. Per usare un altro account, rimuovi questo e connettiti di nuovo.",
    again: "Accedi di nuovo",
    againLine: "Accedi di nuovo a {{app}} tramite Nango, con lo stesso account o con un altro. I suoi agenti e dove gira restano come sono.",
    waiting: "Completa nel browser. L’account compare qui da solo dopo l’accesso.",
    againWaiting: "Completa nel browser. Questo si aggiorna da solo dopo il nuovo accesso.",
    againExpired: "La pagina di accesso è scaduta. Premi Accedi di nuovo per averne una nuova.",
    againFailed: "Impossibile avviare un nuovo accesso. Riprova, oppure rimuovila e connettiti di nuovo.",
    againHere: "Apri la finestra di questo Mac per accedere di nuovo.",
    againToast: "{{provider}} ha eseguito di nuovo l’accesso.",
    done: "Fatto",
    connectedLine: "{{app}} è collegato.",
    againDone: "{{app}} ha eseguito di nuovo l’accesso."
  },
  hub: {
    head: {
      title: "Integrazioni",
      summary: "{{set}} configurate · da controllare: {{look}}"
    },
    mach: {
      here: "Questo computer",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "App e servizi",
      providers: "Provider IA",
      keys: "Chiavi e segreti"
    },
    kind: {
      "in": "Eventi in arrivo",
      inBody: "Succede qualcosa all'esterno e il tuo ufficio si attiva per gestirlo.",
      use: "Gli agenti possono usare",
      useBody: "I tuoi agenti agiscono in altri servizi, con un accesso o un token API.",
      count: "{{n}} attive",
      all: "Mostra tutto"
    },
    name: {
      account: "Account {{app}}",
      slackApp: "App Slack",
      githubGit: "GitHub per git e gh"
    },
    preset: {
      token: {
        use: "Token API, gli agenti possono usarlo",
        both: "Token API, porta lavoro, gli agenti possono usarlo"
      }
    },
    list: {
      search: "Cerca app e servizi",
      connected: "Connesse",
      elsewhere: "In un altro ufficio",
      webhooks: "Webhook",
      others: "Tutte le app e i servizi",
      custom: "API personalizzate",
      nango: "Accesso tramite Nango",
      preset: "Preimpostati",
      addHook: "Aggiungi un webhook",
      none: "Nessun risultato."
    },
    line: {
      "in": "Porta lavoro",
      use: "Gli agenti possono usarla",
      both: "Porta lavoro, gli agenti possono usarla",
      answered: "risponde {{name}}",
      repos: "{{n}} repository",
      allRepos: "tutti i repository",
      keyFailed: "chiave non valida"
    },
    chip: {
      on: "Attivo",
      off: "Disattivato",
      live: "In funzione",
      look: "Da controllare",
      connected: "Connesso",
      soon: "In arrivo",
      waiting: "In attesa di GitHub",
      token: "Connesso con un token"
    },
    sec: {
      "in": "Eventi in arrivo",
      use: "Cosa possono fare gli agenti",
      activity: "Attività recenti"
    },
    "in": {
      off: "Disattivati. Connettersi non li attiva.",
      "switch": "Attiva il mio ufficio quando succedono",
      pr: "Pull request",
      issues: "Issue",
      checks: "Controlli non superati",
      push: "Push",
      who: "Chi risponde",
      address: "Indirizzo da incollare in {{app}}",
      secret: "Segreto",
      copy: "Copia",
      noEvents: "{{app}} non porta eventi da solo. Per attivare il tuo ufficio da {{app}}, aggiungi un webhook."
    },
    use: {
      gh: {
        line: "Una sola connessione. La usano git, gh e l'API di GitHub, su questo computer e nel tuo Cloud Office.",
        connect: "Connetti GitHub",
        waiting: "Completa nel browser. Questa pagina si aggiorna da sola.",
        account: "Accesso a GitHub come {{who}}",
        can: "Possono fare clone e push con git, usare gh, e leggere e modificare issue e pull request in questi repository.",
        adv: "GitHub Enterprise o un altro host: usa un token",
        host: "Host",
        old: "Hai due token GitHub di prima: API di GitHub e Repository Git. Continuano a funzionare. Connettiti una volta per sostituirli entrambi.",
        tokenOnly: "Incolla un token. Lo usano git, gh e l'API di GitHub.",
        tokened: "Connesso con un token. Lo usano git, gh e l'API di GitHub. Il token decide quali repository possono raggiungere.",
        cloudLine: "Invia una copia del token di questo computer al tuo Cloud Office. Lì lo usano git, gh e l'API di GitHub.",
        cloudNoToken: "Connetti prima GitHub su questo computer, o impostalo in una finestra del tuo Cloud Office.",
        restart: "Un agente in esecuzione riceve il nuovo token al riavvio."
      },
      repos: "Repository",
      reposAll: "Tutti i repository",
      reposSel: "Repository selezionati",
      reposMore: "Non è in elenco? Aggiungilo su GitHub",
      agents: "Quali agenti",
      agentsAll: "Tutti gli agenti",
      agentsSel: "Agenti selezionati",
      token: "Token API",
      tokenSave: "Gli agenti non vedono mai il token.",
      customHelp: "Punta l'URL di base a qualsiasi API REST, poi scegli come vuole la chiave: un bearer token, un header con un nome a tua scelta, un header con un prefisso, un parametro di query, HTTP basic o nessuna.",
      moreFields: "Altre impostazioni",
      test: "Testa la connessione",
      disconnect: "Disconnetti",
      connect: "Connetti",
      cloudSw: "Usa nel Cloud Office",
      noAct: "Un webhook porta solo eventi in arrivo. Qui niente permette agli agenti di agire.",
      soon: "L'accesso a {{app}} arriverà presto. Per ora non c'è nulla da configurare.",
      keyFailed: "Questa chiave non ha superato il test. Gli agenti non possono usare {{app}} finché non lo supera.",
      signedIn: "Gli agenti usano il tuo accesso a {{app}}. Non vedono mai la password né il token."
    },
    sl: {
      what: "Le persone scrivono al tuo ufficio su Slack, e l'agente che scegli risponde nel thread.",
      line: "Linea Slack",
      useLine: "Gli agenti rispondono solo tramite questa linea. Slack non è offerto agli agenti come servizio per leggere o pubblicare altrove.",
      post: "Pubblica su Slack in autonomia",
      postLine: "Pubblica aggiornamenti nati fuori da Slack.",
      setup: "Configurazione: token e canale",
      bot: "Token del bot",
      app: "Token dell'app",
      channel: "ID del canale",
      manifest: "Copia manifest"
    },
    cl: {
      hook: "Un Cloud Office non può ancora ricevere chiamate webhook."
    },
    foot: {
      idle: "Non si salva nulla da solo. Premi Salva per applicare le modifiche.",
      discard: "Scarta",
      save: "Salva"
    },
    cancel: "Annulla",
    prov: {
      line: "Le chiavi con cui funzionano i motori dei tuoi agenti."
    },
    keys: {
      line: "I tuoi segreti, che gli agenti usano per nome."
    },
    key: {
      saved: "Salvata",
      unset: "Non impostata"
    }
  },
  slack: {
    answersIn: {
      title: "Risponde in",
      desc: "Un'app Slack risponde in un solo ufficio. Spostarla disattiva prima Slack dove risponde ora.",
      auto: "Automatico (ora {{office}})",
      here: "{{office}} (questo computer)",
      moving: "Spostamento",
      moved: {
        word: "Ora Slack risponde nel tuo {{office}}.",
        offHere: "È disattivato su questo computer.",
        offThere: "È disattivato nel tuo {{office}}."
      },
      still: "Non è cambiato nulla. Slack risponde ancora nel tuo {{where}}.",
      unreachable: "Impossibile raggiungere il tuo {{office}}.",
      refused: "Il tuo {{office}} l'ha rifiutato.",
      badTarget: "Quell'ufficio qui non è noto.",
      failed: "Impossibile spostare Slack.",
      force: {
        word: "Il tuo {{office}} non è raggiungibile, quindi il suo Slack potrebbe essere ancora attivo.",
        text: "Se lo attivi comunque qui, potrebbero rispondere entrambi finché il tuo {{office}} non viene raggiunto, e i messaggi si dividono tra i due.",
        button: "Attivalo comunque qui"
      },
      forced: {
        word: "Ora Slack risponde su questo computer.",
        text: "Il Cloud Office non è raggiungibile, quindi il suo Slack potrebbe essere ancora attivo. Finché non viene raggiunto, potrebbero rispondere entrambi e i messaggi si dividono tra i due."
      },
      missing: {
        word: "Slack non è ancora configurato.",
        text: "Connetti prima Slack su questo computer, poi scegli dove risponde."
      },
      tryAgain: "Riprova",
      rowLine: "Scegli l'ufficio in cui risponde Slack.",
      whose: "L'app Slack appartiene a questo computer ed è configurata nella sua finestra. Lo spostamento la porta nell'ufficio."
    }
  },
  errLabel: "Dagli un'etichetta.",
  errId: "Impossibile ricavare un ID valido dall'etichetta.",
  errBaseUrl: "L'URL di base è obbligatorio.",
  errBaseUrlFormat: "L'URL di base deve essere https:// (o http://127.0.0.1 / localhost per una destinazione locale).",
  errHeader: "Il nome dell'header deve avere da 1 a 64 caratteri tra A-Z, 0-9 o «-».",
  couldNotSave: "Impossibile salvare.",
  added: "Integrazione aggiunta.",
  updated: "Integrazione aggiornata.",
  removed: "«{{label}}» rimossa.",
  couldNotRemove: "Impossibile rimuovere.",
  testFailed: "Impossibile eseguire il test.",
  connected: "✓ Connessa",
  connectedWith: "✓ Connessa ({{status}})",
  failed: "✕",
  backToList: "← Integrazioni",
  pickTemplate: "Scegli un modello",
  galleryDesc: "Scegli cosa stai connettendo. Il modello imposta i valori predefiniti. Scegli REST personalizzata per tutto ciò che non è in elenco.",
  anyHttpApi: "Qualsiasi API HTTP",
  "continue": "continua",
  backToTemplates: "← Modelli",
  needsSecret: "Richiede {{label}}",
  publicApi: "API pubblica: nessun segreto richiesto",
  label: "Etichetta",
  labelHint: "Mostrata nel tuo elenco. ID",
  fixed: "fisso",
  baseUrl: "URL di base",
  baseUrlHint: "Impostato dal modello {{label}}.",
  preset: "predefinito",
  authentication: "Autenticazione",
  setByTemplate: "impostato dal modello",
  headerName: "Nome dell'header",
  headerHint: "Il segreto viene inviato come {{header}}: <secret>.",
  saved: "salvato",
  replaceKey: "Sostituisci chiave",
  pasteYour: "Incolla",
  writeOnly: "Sola scrittura",
  secretDesc: "Cifrata nel processo principale e mai più mostrata. Per cambiarla, incolla una nuova chiave: quella vecchia non si può rileggere.",
  blankKeepsKey: "Lascia vuoto per mantenere la chiave salvata.",
  availability: "Disponibilità",
  enabled: "attivata",
  disabled: "disattivata",
  availableToAll: "✓ Disponibile per ogni agente temporaneo",
  notAvailableYet: "Non ancora disponibile per gli agenti temporanei",
  addSecretToEnable: "Aggiungi un segreto e attivala per renderla disponibile.",
  readyOnceSaved: "Pronta una volta salvata.",
  disabledNoUse: "Disattivata. Nessun agente temporaneo può usarla.",
  v1Note: "Ogni integrazione attiva è concessa a tutti gli agenti temporanei. Presto potrai limitarla per singolo agente temporaneo.",
  testConnection: "Testa la connessione",
  testing: "test in corso…",
  testAfterSave: "Salva prima l'integrazione, poi testa la connessione reale.",
  testLiveDesc: "Esegue una verifica reale in sola lettura sull'URL di base con il segreto salvato.",
  saveIntegration: "Salva integrazione",
  saveChanges: "Salva modifiche",
  title: "Integrazioni",
  titleDesc: "Connetti strumenti esterni così i tuoi agenti possono leggerli e agire su di essi. I segreti vengono salvati cifrati nel processo principale e non vengono più mostrati.",
  addIntegration: "aggiungi integrazione",
  empty: "Ancora nessuna integrazione. Connetti GitHub o un'API REST personalizzata perché i tuoi agenti possano usarla.",
  addFirst: "aggiungi la tua prima integrazione",
  count: "{{count}} integrazioni · {{usable}} disponibili per gli agenti temporanei",
  needsSecretShort: "Serve un segreto",
  test: "testa",
  edit: "modifica",
  screen: {
    greyed: {
      inbound: {
        cloud: "Un Cloud Office non può ancora ricevere chiamate webhook."
      },
      slack: {
        cloud: "Un Cloud Office non può ancora ricevere messaggi da Slack.",
        name: "Messaggi Slack"
      }
    },
    title: "Integrazioni",
    summary: "{{set}} configurate · {{look}} da controllare",
    orchestrator: "l'orchestratore",
    listLabel: "Elenco integrazioni",
    search: "Cerca integrazioni e chiavi",
    filter: {
      label: "Mostra",
      all: "Tutte",
      look: "Da controllare"
    },
    group: {
      connected: "App connesse",
      providers: "Provider",
      chat: "App di chat",
      webhooks: "Webhook",
      apps: "App che usano i tuoi agenti",
      keys: "Chiavi e segreti",
      accounts: "I tuoi account"
    },
    run: {
      providers: "Provider IA",
      custom: "Segreti personalizzati"
    },
    notAdded: "Non ancora aggiunta. Gli agenti non vedono mai la chiave.",
    addApp: "Aggiungi un'app",
    noneConnected: "Ancora nulla di connesso. Scegli un'app qui sotto.",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}}: chiave salvata",
      unset: "{{name}}: ancora nessuna chiave"
    },
    keysPage: {
      title: "Chiavi e segreti",
      line: "{{set}} di {{total}} chiavi dei provider · {{custom}} tue",
      chip: "{{n}} salvate",
      back: "Tutte le chiavi e i segreti",
      noSecrets: "Ancora nessun segreto tuo."
    },
    addWebhook: "Aggiungi un webhook",
    addSecret: "Aggiungi un segreto",
    newSecret: "Nuovo segreto",
    nothingLooks: "Niente da controllare.",
    needLookCount: "Da controllare: {{count}}",
    pickOne: "Scegli un'integrazione a sinistra.",
    on: "Attivo",
    off: "Disattivato",
    answeredBy: "Risponde",
    tab: {
      label: "Sezioni di {{name}}",
      setup: "Configurazione",
      who: "Chi risponde",
      activity: "Attività recenti"
    },
    foot: {
      idle: "Non si salva nulla da solo. Premi Salva per applicare le modifiche."
    },
    chip: {
      slack: {
        off: "Disattivato",
        needs: "Da configurare",
        events: "Servono eventi",
        live: "In funzione",
        down: "Non connesso",
        starting: "In avvio",
        moved: "In ufficio"
      },
      hook: {
        unsaved: "Non salvato",
        off: "Disattivato",
        creating: "In avvio",
        ready: "Attivo",
        failed: "Da controllare",
        removing: "Rimosso al salvataggio"
      },
      conn: {
        off: "Disattivato",
        needsKey: "Serve una chiave",
        failed: "Da controllare",
        passed: "Attivo",
        ready: "Attivo",
        removing: "Rimosso al salvataggio",
        unsaved: "Non salvato"
      },
      key: {
        saved: "Salvata",
        unset: "Non impostata",
        pending: "Non salvata"
      }
    },
    line: {
      off: "Disattivato",
      starting: "In avvio",
      slackMoved: "Risponde nel tuo {{office}}.",
      slackMovedElsewhere: "Risponde in un altro ufficio.",
      answeredBy: "Risponde {{name}}",
      offAnsweredBy: "Disattivato. Quando è attivo, risponde {{name}}",
      liveIn: "attivo in {{team}}",
      addedOnSave: "Aggiunto quando premi Salva",
      removedOnSave: "Rimosso quando premi Salva",
      hookFailed: "Impossibile creare il suo indirizzo",
      hookCreating: "Creazione dell'indirizzo",
      customSecret: "Ogni agente può leggerlo",
      conn: {
        off: "Disattivata. Gli agenti non possono chiamarla",
        needsKey: "Serve la sua chiave",
        failed: "La chiave non ha superato il test",
        passed: "Connessa, test superato",
        ready: "Connessa"
      }
    },
    slack: {
      needsEvents: "Servono eventi: {{events}}",
      checkAgain: "Controlla di nuovo",
      workspace: "Spazio di lavoro {{team}}"
    },
    who: {
      webhookLead: "Chi riceve una chiamata a questo webhook. Un webhook senza un agente proprio va a quello predefinito qui sotto. Se quell'agente è fermo, risponde {{godName}}.",
      thisWebhook: "Questo webhook",
      defaultShared: "Condiviso da tutti i webhook che non indicano un agente."
    },
    key: {
      value: "Chiave",
      replace: "Nuovo valore",
      stored: "Salvata. Digitane una nuova per sostituirla"
    },
    conn: {
      removeOnSave: "Questa connessione viene rimossa quando premi Salva."
    },
    activity: {
      reading: "Lettura",
      empty: "Ancora niente",
      emptyLine: "Ciò che entra ed esce tramite questa integrazione compare qui, dal più recente.",
      unsaved: "Inizia una volta salvato.",
      fallback: {
        "in": "È arrivato qualcosa",
        out: "È uscito qualcosa",
        error: "Qualcosa non è riuscito",
        info: "È successo qualcosa"
      }
    },
    addSheet: {
      customApi: "Integrazione API personalizzata",
      webhook: {
        github: "Issue, pull request e push",
        linear: "Issue e commenti da Linear",
        telegram: "Messaggi al tuo bot Telegram",
        custom: "Qualsiasi servizio che può chiamare un indirizzo web"
      }
    }
  },
  accounts: {
    confirmLine: "Per connettere i tuoi account, conferma questo computer.",
    tilesHead: "Non ancora connessi",
    viaNango: "Accederai tramite Nango, il nostro partner per le connessioni.",
    gmailSendOnly: "Questa connessione invia soltanto email. Perché gli agenti leggano la tua posta, collega Gmail nel motore stesso: il connettore Gmail di claude.ai per Claude Code, o il plugin Gmail di Codex.",
    tile: {
      "google-mail": "Invia email",
      "google-calendar": "Legge e modifica gli eventi del calendario",
      "google-drive": "Legge e modifica solo i file creati dai tuoi agenti",
      notion: "Legge e modifica le pagine che condividi",
      github: "Legge e modifica repository e issue",
      linear: "Legge e modifica le issue",
      jira: "Legge e modifica le issue",
      slack: "Legge e invia messaggi"
    },
    tileOther: "Legge e modifica ciò che consenti all'accesso",
    notCallable: "Puoi collegarlo, ma gli agenti non possono ancora usarlo",
    everyAgent: "ogni agente",
    useOnMac: "Usa su questo Mac",
    useInCloud: "Usa nel Cloud Office",
    agentsMac: "Agenti su questo Mac",
    agentsCloud: "Agenti nel tuo Cloud Office",
    allAgents: "Tutti gli agenti",
    allAgentsOn: "Attivo per ogni agente di questo ufficio",
    desc: "{{line}}. Un agente per cui lo attivi agisce lì a tuo nome.",
    macOff: "Usa su questo Mac è disattivato, quindi nessun agente qui può usarlo.",
    cloudOff: "Usa nel Cloud Office è disattivato, quindi nessun agente lì può usarlo.",
    noOffice: "Nessun Cloud Office lo usa ancora.",
    asleep: "Riattiva il tuo Cloud Office per modificarli.",
    unreachable: "Impossibile raggiungere il tuo Cloud Office, quindi ora non si possono modificare.",
    macAgentsHere: "Questi sono gli agenti di questo Mac. Apri la finestra di questo Mac per modificarli.",
    disconnectHere: "Apri la finestra di questo Mac per disconnettere",
    disconnectSub: "Lo rimuove da questo Mac e dal tuo Cloud Office",
    comingSoon: "In arrivo",
    notAvailable: "Non ancora disponibile",
    partSaved: "Alcune di queste impostazioni non sono state salvate. Gli interruttori mostrano cosa è salvato ora. Riprova.",
    keysCloud: "{{inCloud}} di {{count}} tue nel tuo Cloud Office",
    keysMac: "{{count}} tue su questo Mac",
    more: "Altro",
    key: {
      inCloud: "Una copia è nel tuo Cloud Office.",
      onlyHere: "Solo su questo Mac.",
      reserved: "Solo su questo Mac. Il tuo Cloud Office riserva questo nome per sé. Per usare la chiave lì, aggiungila con un altro nome.",
      reservedSent: "Una copia è nel tuo Cloud Office, ma riserva questo nome per sé, quindi gli agenti non la ricevono. Disattivala per rimuovere quella copia.",
      unreachable: "Non salvata. Impossibile raggiungere il tuo Cloud Office. La chiave è ancora su questo Mac.",
      refused: "Non salvata. Il tuo Cloud Office non ha accettato la copia. Riprova."
    }
  },
  officeHooks: {
    move: {
      busy: "Salva o annulla prima le altre modifiche ai webhook, poi scegli dove arriva questo.",
      toCloud: "Passa al tuo Cloud Office con un nuovo segreto quando premi Salva. Poi incolla il nuovo indirizzo e il segreto nell'altra app.",
      toHere: "Passa a questo computer con un nuovo segreto quando premi Salva. Poi incolla il nuovo indirizzo e il segreto nell'altra app.",
      keptHere: "Il tuo Cloud Office non ha accettato {{name}}, quindi resta su questo computer.",
      keptCloud: "Non è stato possibile salvare {{name}} su questo computer, quindi resta nel tuo Cloud Office.",
      rowCloud: "Passa al Cloud Office al salvataggio",
      rowHere: "Passa a questo computer al salvataggio"
    },
    notAvailable: {
      word: "Non c'è in questa versione",
      text: "Questa versione non può mandare chiamate webhook a un Cloud Office. Niente è stato cambiato."
    },
    reading: "Lettura del tuo Cloud Office.",
    unreachable: {
      word: "Non è stato possibile raggiungere il tuo Cloud Office",
      text: "Questa è la lista che ha dato l'ultima volta. Niente è stato cambiato.",
      said: "Ha detto: {{error}}"
    },
    tryAgain: "Riprova",
    removedOnSave: "Questo webhook va via quando premi Salva.",
    switchLabel: "{{name}} attivo nel tuo Cloud Office",
    who: {
      label: "Chi risponde",
      orchestrator: "L'orchestratore dell'ufficio",
      orchestratorNamed: "{{name}}, che guida il tuo ufficio"
    },
    address: {
      label: "Indirizzo da incollare nell'altra app",
      info: "Il tuo ufficio tiene questo indirizzo finché è in funzione, anche con questa app chiusa."
    },
    secret: {
      label: "Segreto",
      once: "Copialo adesso, non viene mostrato di nuovo.",
      set: "Un segreto è impostato. Il tuo ufficio lo tiene e non lo restituisce.",
      none: "Ancora nessun segreto."
    },
    mode: {
      label: "Cosa passa",
      info: "Il modo rigido tiene ogni messaggio finché non dici sì.",
      choice: {
        strict: "Tieni ogni messaggio per me",
        "allow-all": "Lascia passare tutto",
        "communication-only": "Lascia passare i messaggi, tieni il lavoro"
      }
    },
    held: {
      title: "In attesa del tuo OK: {{n}}",
      none: "Non c'è niente in attesa.",
      from: "Da {{name}}",
      someone: "qualcuno senza nome",
      approve: "Approva",
      decline: "Rifiuta",
      failed: "Non è stato possibile raggiungere il tuo ufficio. Niente è cambiato."
    },
    landsIn: {
      label: "Arriva in",
      here: {
        title: "Questo computer",
        sub: "Le chiamate arrivano qui finché questo computer è sveglio."
      },
      cloud: {
        title: "Cloud Office",
        sub: "Le chiamate arrivano nel tuo ufficio, anche con questa app chiusa.",
        none: "Non hai ancora un Cloud Office. Riceve chiamate mentre questo computer dorme.",
        notYet: "Non ancora possibile. Telegram può puntare il suo bot solo su questo computer."
      },
      rent: "Affitta un Cloud Office"
    },
    error: {
      officeUnreachable: "Non è stato possibile raggiungere il tuo Cloud Office. Niente è stato cambiato.",
      tooOld: "Il tuo Cloud Office non può ancora ricevere chiamate webhook. Le riceverà dopo il prossimo aggiornamento.",
      noSecretStore: "Il tuo ufficio non può ancora tenere un segreto, quindi non è stato salvato niente.",
      badSecret: "Quel segreto è troppo lungo per il tuo ufficio. Non è stato salvato niente.",
      notSaved: "Il tuo ufficio non l'ha salvato. Riprova."
    }
  }
};
const kanban$3 = {
  count: "{{count}} attività",
  newWorkHint: "nuovo lavoro? assegnalo a {{godName}} (scheda monitor)",
  colTodo: "DA FARE",
  colDoing: "IN CORSO",
  colBlocked: "BLOCCATE",
  colDone: "FATTE",
  openTaskDetails: "apri i dettagli dell'attività",
  needsYouTitle: "aspetta la TUA risposta: vedi la scheda CHIEDIMI",
  dismissTitle: "scarta questa attività (la toglie dalla bacheca)",
  dismissAria: "scarta attività",
  taskTitle: "ATTIVITÀ",
  unassigned: "non assegnata",
  noDescription: "(nessuna descrizione su questa scheda)",
  humanQA: "DOMANDE PER TE",
  awaitingAnswer: "IN ATTESA DELLA TUA RISPOSTA: SCHEDA CHIEDIMI",
  dependsOn: "DIPENDE DA",
  assign: "assegna",
  priority: "Priorità {{level}}/5"
};
const queueComposer$3 = {
  recording: "● registrazione in corso: premi ferma per trascrivere",
  transcribing: "trascrizione…",
  voice: "voce",
  busyQueued: "{{name}} è occupato: {{count}} in coda",
  heldFloor: "trattenuto: consegna in pausa su tutto il piano",
  heldDraft: "trattenuto: il terminale di {{name}} ha testo non inviato nel prompt",
  heldPicker: "trattenuto: nel terminale di {{name}} è aperto un selettore di comandi slash",
  heldExited: "trattenuto: il terminale di {{name}} è terminato",
  heldPrompt: "trattenuto: {{name}} chiede un permesso o una risposta nel suo terminale. Rispondi lì; non viene digitato nulla",
  wakeUnconfirmed: "non confermato: della posta è stata digitata per {{name}} senza segno che l'abbia presa. Non viene digitata di nuovo da sola",
  wakeUnconfirmedTitle: "Digita quella posta per {{name}} ancora una volta. Controlla prima il suo terminale: potrebbe essere già entrata.",
  sendingOneByOne: "invio a {{name}} uno alla volta…",
  pausedTitle: "La consegna automatica è in pausa per tutto il piano. Riprendila dal Centro di comando, o usa «invia ora» su un messaggio qui sotto.",
  dropToAttach: "RILASCIA PER ALLEGARE",
  queue: "CODA",
  closePicker: "chiudi selettore",
  recoverPrompt: "recupera prompt",
  clearAllTitle: "Svuota tutti i messaggi in coda",
  clearAll: "svuota tutto",
  removeAttachment: "Rimuovi allegato",
  messagePlaceholder: "Scrivi a {{name}}",
  busyPlaceholder: "{{name}} è occupato: metti in coda un messaggio",
  files: "file",
  folder: "cartella",
  collapse: "Comprimi questo messaggio",
  showFull: "Mostra il messaggio completo",
  seeLess: "mostra meno",
  seeMore: "mostra altro",
  sendNowTitle: "Consegna questo messaggio anche se la consegna automatica è in pausa. Passa in cima alla coda e viene digitato appena il terminale è libero.",
  sendNow: "invia ora",
  sendingWhenFree: "invio appena libero…",
  boxGoneChip: "Forse già inviato",
  boxGoneTitle: "{{name}} si è riavviato prima che l'app potesse capire se questo era entrato. Controlla la conversazione, poi digitalo di nuovo o rimuovilo. Fino ad allora non parte nulla di ciò che segue.",
  movedChip: "Non confermato",
  movedTitle: "Digitato nel terminale di {{name}} e premuto Invio, ma {{name}} non l'ha preso come prompt: l'Invio potrebbe aver risposto a qualcosa sul suo schermo. Non viene digitato di nuovo da solo. Controlla il terminale, poi digitalo di nuovo o rimuovilo. Fino ad allora non parte nulla di ciò che segue.",
  stuckChip: "Bloccato nella casella di input",
  stuckTitle: "Digitato nel terminale di {{name}} ma non inviato. Nulla di ciò che segue parte finché non parte questo.",
  pressReturn: "Premi Invio",
  pressReturnTitle: "Premi ancora una volta il tasto di invio. Il testo nella casella viene inviato così com'è.",
  typeAgain: "Digita di nuovo",
  typeAgainTitle: "Digita di nuovo tutto il messaggio. Svuota prima la casella di input, o i due testi si uniscono.",
  removeFromQueue: "Rimuovi dalla coda",
  ffNoKeyTitle: "La dettatura richiede una chiave API gratuita di Groq. Clicca per aggiungerla.",
  ffStopTranscribe: "Ferma e trascrivi",
  ffTitle: "Free Flow: detta nella coda. Clicca, o tieni premuto Option (⌥).",
  stop: "ferma",
  ffHowEnable: "Come attivo la dettatura?",
  ffSetupTitle: "Configura la dettatura",
  ffSetupIntro: "Parla invece di scrivere. Groq trascrive, e il suo piano gratuito basta: niente carta, nessun costo.",
  ffCreateKey: "Crea una chiave gratuita su",
  ffPasteKey: "Incollala qui sotto e salva",
  ffClickOrHold: "Clicca voce, o tieni premuto il tasto Option destro per parlare",
  ffHoldHint: "Tienilo premuto DA SOLO per un attimo per iniziare; rilascialo per trascrivere nel compositore, dove puoi modificare prima di inviare. Funzionano entrambi i tasti Option, e le combinazioni Option+tasto arrivano comunque al terminale invariate."
};
const idePanel$3 = {
  workspace: "Spazio di lavoro di {{name}}",
  workspaceInferred: "All'apertura dell'IDE non è stato indicato nessun agente: mostro lo spazio di lavoro di {{name}} (la selezione attuale)",
  assumed: "presunto",
  noAgent: "nessun agente",
  noWorkspace: "nessuno spazio di lavoro",
  closeIde: "Chiudi IDE (Esc)",
  expandGit: "Espandi il pannello git",
  collapseGit: "Comprimi il pannello git: più spazio per l'albero dei file",
  rail: {
    changes: "modifiche",
    history: "cronologia",
    compare: "confronta"
  },
  refresh: "Aggiorna",
  files: "file",
  rev: "REV",
  img: "IMG",
  diff: "DIFF",
  discardChanges: "Scarta modifiche",
  tabDirtyClose: "Chiudi. Prima ti verrà chiesto di salvare o scartare le modifiche.",
  closeTab: "Chiudi scheda",
  loadingDiff: "caricamento diff…",
  binaryDiff: "file binario: nessun diff testuale",
  workingTree: "albero di lavoro",
  refreshDiff: "Aggiorna diff",
  mdSourceOnly: "Solo sorgente",
  mdSplit: "Sorgente + anteprima",
  mdPreview: "Anteprima visualizzata",
  code: "codice",
  split: "diviso",
  preview: "anteprima",
  viewImage: "vedi immagine",
  copyPath: "copia percorso",
  saveTitle: "Salva (Cmd/Ctrl+S)",
  saved: "salvato",
  save: "salva",
  switchWorkspace: "cambia",
  switchBlocked: "Salva le modifiche prima di cambiare spazio di lavoro",
  closeBlocked: "Salva le modifiche prima di chiudere l'IDE",
  unsaved: {
    title: "Modifiche non salvate",
    tabBody: "Le modifiche a {{file}} andranno perse se lo chiudi senza salvare.",
    ideBody: "Questi file hanno modifiche non salvate. Andranno perse se chiudi l'IDE senza salvare.",
    cancel: "Annulla",
    closeWithout: "Chiudi senza salvare",
    saveAndClose: "Salva e chiudi",
    discardAll: "Scarta tutto e chiudi",
    saveAll: "Salva tutto e chiudi",
    saving: "Salvataggio…",
    failed: "Impossibile salvare {{files}}. Non è stato chiuso nulla."
  },
  detach: "Stacca",
  detachTitle: "Apri l'IDE in una finestra separata. Da quel momento ogni file che apri dall'ufficio finisce lì.",
  attach: "Aggancia",
  attachTitle: "Riporta l'IDE nella finestra dell'ufficio, con le modifiche non salvate. Chiudere questa finestra fa lo stesso.",
  openBlocked: "{{file}} è nello spazio di lavoro di {{name}}. Prima salva o scarta qui le modifiche, poi riaprilo.",
  detachFailed: "Impossibile aprire l'IDE in una finestra separata. Resta qui, con le tue modifiche.",
  attachFailed: "La finestra dell'ufficio non ha ripreso l'IDE. Resta qui, con le tue modifiche. Riprova.",
  here: "apri",
  emptyWhy: "L'IDE si apre sulla cartella di lavoro di un agente, e nessun agente in questa finestra ne ha ancora una.",
  emptyStep1: "Aggiungi un agente dalla barra laterale.",
  emptyStep2: "Assegnagli una cartella di lavoro mentre lo aggiungi.",
  emptyStep3: "Riapri l'IDE da quell'agente.",
  nothingOpen: "niente di aperto",
  nothingOpenHow: "Scegli un file dall'albero, cercane uno per nome, o apri un file modificato per leggerne il diff."
};
const gitPanes$3 = {
  jumpConfirm: "Portare il repo a {{sha}} («{{subject}}»)?\n\nQuesto scollega HEAD. Bloccato in automatico se l'albero ha modifiche o un agente è al lavoro.",
  nowAt: "ora su {{sha}} (HEAD scollegato)",
  loadingHistory: "caricamento cronologia…",
  loadOlder: "carica precedenti…",
  checkoutTitle: "Fai il checkout di questo commit (HEAD scollegato)",
  jumpHere: "vai qui",
  loadingFiles: "caricamento file…",
  noFileChanges: "nessuna modifica ai file (merge?)",
  comparing: "confronto…",
  switchConfirm: "Passare questo repo a '{{head}}'?\n\nBloccato in automatico se l'albero ha modifiche o un agente è al lavoro.",
  switchedTo: "passato a {{head}}",
  baseTitle: "Base: il branch con cui stai confrontando",
  swapTitle: "Inverti base ↔ confronto",
  compareTitle: "Confronto: il branch di cui stai vedendo le modifiche",
  aheadBehind: "'{{head}}' è {{ahead}} avanti e {{behind}} indietro rispetto a '{{base}}'",
  modeThreeTitle: "Mostra cosa AGGIUNGE il branch di confronto dall'antenato comune (stile PR). Clicca per la differenza letterale a due punti.",
  modeTwoTitle: "Mostra la differenza letterale tra i due stati dei branch. Clicca per lo stile PR (cosa aggiunge il confronto).",
  sinceCommonAncestor: "dall'antenato comune",
  literalDifference: "differenza letterale",
  switchToTitle: "Fai il checkout di '{{head}}'",
  switchTo: "passa a {{branch}}",
  noDifferences: "nessuna differenza"
};
const imagePreview$3 = {
  fitTitle: "Riduci l'immagine per adattarla al riquadro",
  oneToOneTitle: "Mostra ogni pixel a 1:1 (scorri per spostarti)",
  fit: "adatta",
  viewSourceTitle: "Apri il markup SVG nell'editor",
  viewSource: "vedi sorgente",
  loading: "caricamento immagine…",
  decodeFailed: "impossibile decodificare l'immagine: il file potrebbe essere danneggiato o avere un nome sbagliato"
};
const team$3 = {
  approval: {
    wantsToSend: "{{godName}} da {{machine}} vuole inviare lavoro al tuo ufficio",
    allowOnce: "Consenti una volta",
    notNow: "Non ora",
    decline: "Rifiuta",
    alwaysAllow: "Consenti sempre da {{name}}",
    more: "Altro",
    waiting: "{{count}} in attesa",
    allowAll: "Consenti tutto",
    declineAll: "Rifiuta tutto",
    empty: "Niente in attesa di te.",
    expired: "Scaduta senza risposta",
    expiredAt: "scaduta {{at}}",
    badgeMessage: "Messaggio",
    badgeWork: "Richiesta di lavoro",
    from: "{{name}} su {{machine}}",
    allow: "Consenti",
    dismiss: "Ignora"
  },
  connection: {
    connected: "Connesso",
    connecting: "Connessione in corso",
    reconnecting: "Riconnessione in corso",
    reconnectingAttempt: "Riconnessione, tentativo {{count}}",
    offline: "Offline",
    networkBlocked: "Bloccato dalla tua rete",
    hint: "La tua connessione al resto del team",
    networkBlockedHint: "Un firewall su questa rete blocca la connessione al team. I messaggi resteranno in attesa e partiranno appena si sblocca.",
    stopped: {
      suspended: "In pausa",
      removed: "Rimosso",
      entitlement: "Fatturazione non attiva",
      unknown: "Interrotta",
      moved: "Spostata su un altro computer",
      elsewhere: "Su un altro computer"
    }
  },
  detail: {
    theyAllow: "Cosa consente",
    youAllow: "Cosa gli consenti",
    theyAllowBlurb: {
      blocked: "{{name}} approva tutto a mano, quindi quello che invii resta in attesa della sua approvazione.",
      agentsOnly: "Puoi parlare con {{godName}} di {{name}}, ma il lavoro che invii attende la sua approvazione.",
      open: "Il lavoro che invii arriva agli agenti di {{name}} senza attese."
    },
    theirsToChange: "Solo {{name}} può cambiarlo, dal proprio computer. Tu non puoi, e nemmeno un amministratore.",
    messageTheirMichael: "Scrivi al suo {{godName}}",
    blockedReason: "{{name}} al momento non accetta nulla.",
    whatCrosses: "Cosa può passare"
  },
  empty: {
    title: "Per ora ci sei solo tu",
    staleTitle: "Il tuo team non è visibile al momento",
    staleBody: "Non sei connesso. Il tuo team riappare qui quando torna la connessione.",
    body: "Chiedi un codice di invito al tuo amministratore e dallo a chi deve unirsi."
  },
  level: {
    blocked: {
      label: "Bloccato",
      blurb: "Chiedimi prima che qualsiasi cosa arrivi agli agenti.",
      consequence: "Niente raggiunge i tuoi agenti finché non lo approvi."
    },
    agentsOnly: {
      label: "Solo agenti",
      blurb: "Le chiacchiere passano, le direttive richiedono la mia approvazione.",
      consequence: "I tuoi colleghi possono parlare con il tuo {{godName}}, ma non affidargli lavoro."
    },
    open: {
      label: "Aperto",
      blurb: "Messaggi, direttive e comunicazioni passano tutti.",
      consequence: "I tuoi colleghi possono inviare lavoro direttamente ai tuoi agenti."
    }
  },
  network: {
    title: "Rete",
    blurb: "Cosa possono raggiungere i tuoi colleghi su questo computer. Applicato qui, non dal tuo amministratore.",
    overrides: "Persone con impostazioni diverse",
    reset: "ripristina",
    overridesHint: "Tutti gli altri seguono l'impostazione qui sopra. Il valore predefinito di {{org}} è solo un punto di partenza.",
    statusNarrows: "Il tuo stato si applica sopra a questo. Può solo chiudere una direzione, mai aprirne una.",
    followOrg: "Torna a seguire l'impostazione del team"
  },
  revoked: {
    reconnect: "Riconnetti",
    continueSolo: "Continua senza il team",
    enterCode: "Inserisci un nuovo codice",
    signOut: "Esci",
    signOutConfirm: "Premi di nuovo per uscire",
    signOutHint: "Questo computer esce da account, licenza e codice del team, poi apre l'accesso così puoi usarne uno diverso. Lavoro, agenti e impostazioni restano.",
    suspended: {
      pill: "In pausa",
      title: "Il tuo accesso a {{org}} è in pausa",
      body: "Un amministratore ha messo in pausa la tua connessione. Il tuo posto resta tuo e niente su questo computer è stato toccato.",
      note: "Quando un amministratore la riattiva dalla console, premi Riconnetti."
    },
    removed: {
      pill: "Rimosso",
      title: "Non fai più parte di {{org}}",
      body: "Il tuo posto è stato liberato, quindi questo computer non fa più parte del team. Lavoro locale, agenti e impostazioni sono intatti."
    },
    entitlement: {
      pill: "Fatturazione non attiva",
      title: "La fatturazione di {{org}} non è attiva",
      body: "La fatturazione della tua organizzazione non è attiva, quindi la rete è disattivata per tutti i membri. Su questo computer non è cambiato niente e non hai perso nulla.",
      note: "Chiedi al tuo amministratore di aggiungere una carta nella console."
    },
    moved: {
      pill: "Spostato",
      title: "Il tuo posto in {{org}} è passato a un altro computer",
      body: "Il codice del tuo posto è stato usato su un altro computer, quindi ora il posto è lì e questo computer ha lasciato il team. Lavoro locale, agenti e impostazioni sono intatti.",
      note: "Per riportarlo qui, ottieni un nuovo codice dalla pagina del team e inseriscilo."
    },
    unknown: {
      pill: "Interrotto",
      title: "Questo computer non è più connesso a {{org}}",
      body: "Il tuo team non lascia più entrare questo computer. Di solito significa che il tuo posto è passato a un altro computer, o che un amministratore l'ha messo in pausa o rimosso. Lavoro, agenti e impostazioni qui sono al sicuro.",
      note: "Premi Riconnetti per controllare di nuovo. Se si interrompe ancora, chiedi all'amministratore del team, oppure esci per usare un altro account o codice."
    },
    lease: {
      pill: "Riconnetti",
      title: "Riconnettiti per continuare",
      body: "Questo computer non riesce a raggiungere {{org}} da {{since}}. Riconnettiti così possiamo verificare che fai ancora parte del team."
    }
  },
  degraded: {
    banner: "Impossibile raggiungere il tuo team da {{since}}"
  },
  seats: "{{used}} posti usati su {{total}}",
  staleBar: "Riconnessione in corso. Chi è online potrebbe non essere aggiornato.",
  staleBarSince: "Riconnessione in corso. Ultima sincronizzazione: {{time}}. Non si sa chi è online finché la connessione non torna.",
  staleBlocked: "Questa rete blocca la connessione in tempo reale al tuo team. I messaggi passano comunque; non si sa chi è online. Prova un'altra rete.",
  staleBlockedSince: "Questa rete blocca la connessione in tempo reale al tuo team. Ultima sincronizzazione: {{time}}. I messaggi passano comunque; non si sa chi è online. Prova un'altra rete.",
  thread: {
    between: "Il tuo {{godName}} e {{theirGodName}} di {{name}}",
    encrypted: "Crittografia end-to-end",
    pickedUp: "preso in carico da",
    sending: "Invio in corso",
    queued: "Inviato, in attesa del suo computer",
    failed: "Non consegnato. Riprova.",
    held: "In attesa di approvazione",
    offlineQueue: "{{name}} è offline. Verrà consegnato quando torna online.",
    composerPlaceholder: "Scrivi a {{theirGodName}} di {{name}}",
    send: "Invia",
    pickSomeone: "Scegli qualcuno del team per aprire una conversazione",
    subject: "Oggetto",
    subjectPlaceholder: "Di cosa si tratta",
    body: "Messaggio",
    act: "Tipo",
    acts: {
      ask: "Domanda",
      answer: "Risposta",
      inform: "Informazione",
      handoff: "Passaggio di consegne"
    },
    expectsReply: "Richiede una risposta",
    turnsLeft: "{{count}} turni rimasti",
    turnsTitle: "Turni rimasti in questa conversazione, contando entrambe le parti.",
    rules: "Regole",
    rulesHide: "Nascondi regole",
    rulesLead: "Cosa viene detto ai tuoi agenti su come scrivere a questa persona.",
    attach: "Allega un file",
    attachHide: "Nascondi condivisione file",
    attachHint: "Il link va nel tuo messaggio. Smette di funzionare un'ora dopo la pubblicazione.",
    noRelay: "L'invio non è disponibile in questa vista. Apri la finestra Team per scrivere a {{name}}.",
    sendHint: "Invia. Premi Cmd Enter o Ctrl Enter.",
    startNew: "Avvia una nuova conversazione",
    theirOrchestrator: "orchestratore"
  },
  upgrade: {
    title: "Crea un team",
    body: "Teams collega il tuo {{godName}} al {{godName}} di un collega, così i vostri agenti possono passarsi il lavoro. Tutto il resto rimane sul tuo computer.",
    setUp: "Configura un team",
    join: "Unisciti a un team esistente",
    opensBrowser: "Per configurare un team si apre {{console}} nel browser."
  },
  you: "Tu",
  youBadge: "tu",
  yourLevel: "Il tuo livello di rete",
  org: {
    title: "Questa organizzazione",
    back: "Torna a Team",
    nameTitle: "Nome",
    nameProvenance: "Il nome che l'organizzazione si dà.",
    unavailable: "Le regole e lo stato del tuo team non sono ancora disponibili qui. Il nome è quello del momento in cui ti sei unito.",
    policyTitle: "Criteri in vigore",
    defaultPermission: "Predefinito per i nuovi colleghi: {{level}}.",
    stateTitle: "Stato",
    entitlement: {
      trialing: "Prova, termina {{when}}.",
      healthy: "Attivo.",
      "payment-failed": "Pagamento non riuscito. La rete resta attiva fino a {{when}}.",
      cancelled: "Piano terminato. La rete è disattivata per tutti i membri.",
      "awaiting-card": "Nessuna carta registrata. Inviti e posti si sbloccano appena ne aggiungi una."
    },
    youTitle: "Tu",
    admin: "Amministratore",
    membership: {
      active: "Il tuo posto è attivo.",
      suspended: "Il tuo posto è stato messo in pausa da un amministratore.",
      removed: "Il tuo posto è stato liberato."
    },
    asOf: "Aggiornato a {{when}}",
    devicesTitle: "I tuoi computer",
    devicesNone: "Non risulta ancora nessun computer a tuo nome.",
    thisMachine: "questo computer",
    devicesHint: "Un secondo portatile accede con lo stesso account e si registra senza codice. Se ne perdi uno, il tuo amministratore lo revoca dalla console e si ferma da solo; gli altri continuano a funzionare."
  },
  presence: {
    online: "Online",
    offline: "Offline",
    unknown: "Sconosciuto"
  },
  bossOf: "Orchestratore di {{name}}",
  agentsSeen: "Agenti: {{names}}",
  fileShare: {
    title: "Condividi un file",
    choose: "Scegli un file",
    choosing: "Apertura della selezione file",
    publishing: "Pubblicazione in corso",
    confirmTitle: "Pubblicare questo file su internet?",
    confirmBody: "Chiunque abbia il link e la password può scaricare {{name}} ({{size}}) una volta, entro 24 ore. Dopo quel download, dopo 24 ore o quando chiudi l'app, il link smette di funzionare. Il file resta sul tuo computer.",
    confirmAction: "Pubblica per un solo download",
    warning: "Chiunque abbia il link e la password può scaricare il file una volta.",
    copy: "Copia link e password",
    copied: "Link e password copiati",
    password: "Password: {{password}}",
    revoke: "Revoca ora",
    revoked: "Link revocato",
    empty: "Al momento non condividi nulla.",
    active: "File condivisi",
    left: {
      hours: "Ancora {{count}} ore",
      hour: "Ancora 1 ora",
      minutes: "Ancora {{count}} minuti",
      minute: "Ancora 1 minuto",
      seconds: "Ancora {{count}} secondi",
      second: "Ancora 1 secondo",
      expired: "Scaduto"
    },
    error: {
      notAbsolute: "Non era un percorso completo. Scegli di nuovo il file.",
      notAFile: "Non è un file né una cartella. Scegli un singolo file.",
      unreadable: "Impossibile leggere il file. Controlla che esista ancora.",
      tooBig: "Il file supera i 100 MB. Condividi un file più piccolo.",
      tooManyEntries: "La cartella contiene più di 5000 file e cartelle. Condividi una cartella più piccola.",
      tooMany: "Hai già 20 file condivisi. Revocane prima uno.",
      noServer: "Impossibile avviare il server di condivisione locale. Riprova.",
      noTunnel: "Il link pubblico non è stato creato. Controlla la rete, poi riprova."
    }
  },
  preset: {
    off: {
      label: "Disattivato",
      blurb: "Nulla passa in nessuna direzione.",
      consequence: "Non può raggiungere i tuoi agenti, e i tuoi non possono raggiungere i suoi.",
      theirs: "{{name}} al momento non accetta nulla, quindi niente di ciò che invii arriverà."
    },
    listen: {
      label: "Solo ricezione",
      blurb: "I suoi messaggi arrivano a me. I miei non tornano indietro.",
      consequence: "Leggi ciò che invia. I tuoi agenti non possono scrivere a questa persona.",
      theirs: "{{name}} legge ciò che invii ma non risponde, quindi non aspettare una risposta."
    },
    converse: {
      label: "Ricezione e invio",
      blurb: "Messaggi in entrambe le direzioni. Nessun lavoro.",
      consequence: "I tuoi agenti possono parlare con i suoi, e il lavoro che invia attende la tua approvazione.",
      theirs: "Puoi parlare con {{godName}} di {{name}}, e il lavoro che invii attende la sua approvazione."
    },
    open: {
      label: "Aperto",
      blurb: "Messaggi in entrambe le direzioni, e può affidarti lavoro.",
      consequence: "Il lavoro che invia viene eseguito dai tuoi agenti senza aspettare te.",
      theirs: "Il lavoro che invii arriva agli agenti di {{name}} senza attendere la sua approvazione."
    },
    custom: {
      label: "Personalizzato",
      blurb: "Una combinazione non coperta dalle quattro impostazioni qui sopra.",
      theirs: "{{name}} ha impostato una combinazione sua, quindi leggi le due righe qui sopra per sapere cosa può passare."
    }
  },
  axis: {
    receive: {
      label: "Ricezione",
      blurb: "I suoi messaggi arrivano al tuo {{godName}}."
    },
    send: {
      label: "Invio",
      blurb: "I tuoi agenti possono scrivere a questa persona."
    },
    commands: {
      label: "Accetta lavoro",
      blurb: "Un suo messaggio può diventare lavoro su questo computer. Richiede Ricezione."
    }
  },
  policy: {
    presets: "Cosa è consentito",
    axesTitle: "Oppure imposta ciascuno",
    axesBlurb: "Per una combinazione non coperta dalle quattro qui sopra.",
    followDefault: "Usa invece la mia impostazione predefinita",
    silent: "Finché è disattivato, nulla passa in nessuna direzione.",
    closedByStatus: "Il tuo stato lo sta chiudendo in questo momento."
  },
  dir: {
    youCan: "Puoi inviare a {{name}}",
    youCannot: "Non puoi inviare a {{name}}",
    theyCan: "{{name}} può inviarti messaggi",
    theyCannot: "{{name}} non può inviarti messaggi",
    commandsOn: "{{name}} può affidare lavoro ai tuoi agenti",
    commandsOff: "{{name}} non può affidare lavoro ai tuoi agenti",
    youClosed: "l'hai chiuso tu",
    theyClosed: "l'ha chiuso {{name}}",
    statusClosed: "il tuo stato lo sta chiudendo"
  },
  lane: {
    youClosedOut: "Non puoi scrivere a questa persona. Il tuo lato è chiuso.",
    theyClosedOut: "Non puoi scrivere a questa persona. Il suo lato è chiuso.",
    youClosedIn: "Non può raggiungerti. Il tuo lato è chiuso.",
    theyClosedIn: "Non può raggiungerti. Il suo lato è chiuso."
  },
  pick: {
    off: {
      word: "Disattivato",
      line: "Niente entra, niente esce."
    },
    listen: {
      word: "Ascolta",
      line: "I suoi messaggi ti arrivano. I tuoi agenti non scrivono mai a questa persona."
    },
    converse: {
      word: "Conversa",
      line: "I messaggi passano in entrambe le direzioni. Niente di ciò che invia può avviare lavoro sul tuo computer."
    },
    open: {
      word: "Aperto",
      line: "In entrambe le direzioni, e ciò che invia può diventare attività per i tuoi agenti."
    },
    custom: {
      word: "Personalizzato",
      line: "Una tua combinazione dei tre interruttori."
    },
    follow: {
      word: "Segui il mio stato",
      line: "Nessuna impostazione propria. Il tuo stato decide cosa passa."
    }
  }
};
const firstRun$3 = {
  subtitle: "Configuralo per te, oppure unisciti al tuo team.",
  join: {
    title: "Ho un codice di invito",
    sub: "Entra nello spazio di lavoro del tuo team."
  },
  code: {
    title: "Unisciti al tuo team",
    group: "Gruppo {{n}} del codice",
    noCode: "Non ho un codice",
    checking: "Verifica in corso",
    retry: "Riprova",
    error: {
      invalid: "Il codice non è valido. Verificalo con chi ti ha invitato.",
      used: "Questo codice è già stato usato.",
      expired: "Questo codice è scaduto. Chiedine uno nuovo al tuo amministratore.",
      certificate: "Munder Difflin non è riuscito a verificare la connessione sicura al nostro server. Controlla data e ora di questo computer. Se sono corrette, chiedi a chi gestisce la tua rete o il software di sicurezza di consentire {{host}}, poi riprova.",
      offline: "Nessuna connessione a internet. Controlla la connessione e riprova.",
      refused: "Il server del tuo team ha rifiutato questo codice. Chiedi a chi ti ha invitato.",
      signin: "L'accesso non è stato completato. Apri di nuovo il browser, o incolla il codice che ti ha mostrato."
    },
    secondMachine: "Ho già un posto; questo è un nuovo computer",
    teamPageOpened: "La pagina del tuo team è aperta nel browser. Ottieni lì un codice per questo computer, poi scrivilo qui sopra. Il tuo posto passa a questo computer, e quello su cui si trova ora lascia il team."
  },
  signin: {
    title: "Accedi per unirti",
    body: "Si è aperto il browser per farti accedere. Torna qui quando hai finito.",
    pasteLabel: "Se non succede nulla, incolla il codice mostrato dal browser",
    pastePlaceholder: "Incolla qui il codice",
    pasteButton: "Usa questo codice",
    openAgain: "Apri di nuovo il browser",
    back: "Indietro",
    accountNote: "Unendoti, viene creato un account presso il provider di accesso del tuo team. La tua chiave privata comunque non lascia mai questo computer."
  },
  identity: {
    title: "Configurazione della tua identità",
    yourTeam: "il tuo team",
    keys: "Creazione delle tue chiavi su questo computer",
    registering: "Registrazione presso {{org}}",
    checking: "Verifica dei membri del tuo team",
    failed: "Impossibile raggiungere {{org}}. Le tue chiavi sono al sicuro su questo computer.",
    privateKeyNote: "La tua chiave privata non lascia mai questo computer. Nemmeno noi possiamo leggere i tuoi messaggi.",
    keyringUnavailable: "Il portachiavi di sistema non è disponibile, quindi non creeremo una chiave che non possiamo proteggere. I messaggi del team sono in pausa finché non viene ripristinato. Su questo computer non si perde nulla, e se il portachiavi non si può recuperare puoi unirti di nuovo come nuovo computer.",
    keyringNotEncrypting: "L'unico portachiavi su questo computer conserva i segreti con una chiave condivisa, che non è crittografia, quindi non ci metteremo la tua chiave privata. I messaggi del team sono in pausa finché non è disponibile un vero portachiavi. Se non è possibile, puoi unirti di nuovo come nuovo computer."
  },
  joined: {
    title: "Sei dentro.",
    sub: "Ora fai parte di {{org}}.",
    yourLevel: "Il tuo livello di autorizzazione",
    open: "Apri Munder Difflin"
  },
  free: {
    title: "Usalo gratis",
    sub: "Classic, per una persona, su questo computer."
  },
  freeSignin: {
    title: "Accedi per continuare",
    body: "Si è aperto il browser per farti accedere o creare il tuo account. Torna qui quando hai finito.",
    accountNote: "Questa installazione usa il tuo account harnessMD. Il tuo lavoro non lascia mai questo computer."
  },
  individuals: {
    title: "Per singoli utenti",
    sub: "Configura il tuo spazio di lavoro su questo computer."
  },
  teams: {
    title: "Per i team",
    sub: "Entra nello spazio di lavoro del tuo team con un codice di invito."
  }
};
const mode$3 = {
  classic: "Classic",
  label: "Modalità",
  pro: "PRO",
  switchTo: "Passa a {{mode}}",
  getPro: "PASSA A PRO",
  getProHint: "Apri i piani PRO."
};
const pro$3 = {
  agentSleep: {
    waking: "Risveglio in corso",
    wakingDetail: "La sessione di questo agente sta riprendendo. Il tuo messaggio resta in coda finché non è pronto.",
    detail: "Questo agente riposa per risparmiare risorse. Invia un messaggio per svegliarlo e continuare la stessa conversazione.",
    wake: "Risveglia",
    wakeTitle: "Risveglia {{name}}",
    wakeFailed: "Impossibile risvegliare {{name}}."
  },
  place: {
    local: "Locale",
    localTitle: "Questo computer",
    asleepNone: "{{office}} è in pausa: le sue schede compariranno qui al risveglio.",
    asleepAt: "{{office}} è in pausa: schede lette l'ultima volta {{when}}.",
    failedNone: "{{office}} non ha risposto: le sue schede non sono mostrate.",
    failedAt: "{{office}} non ha risposto: schede lette l'ultima volta {{when}}.",
    reading: "Lettura delle schede di {{office}}…"
  },
  checkoutReturn: {
    title: "PRO non si è attivato qui",
    inactive: "Il tuo account non ha ancora un pagamento completato. Se hai appena pagato, attendi un minuto e poi scegli Accedi di nuovo.",
    expired: "Questa app ha smesso di attendere il pagamento dopo 30 minuti. Se hai pagato, scegli Accedi di nuovo per attivare PRO.",
    failed: "Questa app non è riuscita ad attivare PRO in questo momento. Se hai pagato, non è perso nulla. Scegli Accedi di nuovo per finire."
  },
  codeTheme: {
    paused: "Questo tema usava troppe risorse del computer, quindi è in pausa.",
    resume: "Riprendi",
    runsCode: "Esegue codice proprio",
    fromFile: "Da un file, di {{name}}",
    fromFileNoName: "Da un file",
    "export": "Esporta come file",
    first: {
      title: "Eseguire {{name}}?",
      titleNoName: "Eseguire questo tema?",
      body: "Questo tema esegue codice proprio, in un ambiente isolato senza internet né file. Può vedere nomi, stato, attività e domande aperte dei tuoi agenti, e può chiedere all'app di aprirli. Eseguirlo?",
      run: "Esegui",
      notNow: "Non ora"
    },
    ask: {
      answerTitle: "Inviare questa risposta a {{name}}?",
      answerTitleNoName: "Inviare questa risposta all'agente?",
      declineTitle: "Rifiutare la domanda di {{name}}?",
      declineTitleNoName: "Rifiutare questa domanda?",
      fromTheme: "Il tuo tema ha chiesto di inviarlo. Non parte nulla finché non confermi.",
      question: "Domanda",
      answer: "Risposta",
      reason: "Motivo, inviato all'agente",
      send: "Invia",
      decline: "Rifiuta",
      cancel: "Annulla"
    },
    imp: {
      title: "{{name}} è tra i tuoi temi",
      files: "File: {{n}}, tutti nella sua cartella.",
      body: "Esegue codice proprio, quindi l'app ti chiede conferma prima del primo avvio.",
      use: "Usalo"
    },
    exp: {
      note: "Invia il file come preferisci. Non viene caricato nulla. A chi lo importa viene chiesta conferma prima del primo avvio."
    },
    del: {
      body: "Rimuove il tema e i suoi file da questo computer. I tuoi agenti e il loro lavoro restano intatti. Se è in uso, lo sostituisce Munder Difflin."
    },
    ref: {
      outTitle: "Non esportato",
      outNothing: "Nessun file è stato salvato.",
      "not-zip": "Questo file non è uno zip.",
      broken: "Questo file è danneggiato, o il suo theme.json non è leggibile.",
      big: "Questo tema è troppo grande. Un tema può pesare al massimo 20 MB.",
      many: "Questo tema ha più di 500 file.",
      bomb: "Una volta estratto, questo zip occupa molto più della sua dimensione, quindi non viene aperto.",
      path: "Un file di questo tema punta fuori dalla sua cartella.",
      hidden: "Questo tema contiene un file nascosto.",
      link: "Questo tema contiene un collegamento a un altro file. Un tema contiene solo i propri file.",
      type: "Questo tema contiene un tipo di file che i temi non possono usare.",
      "no-index": "Questo tema non ha un index.html al primo livello.",
      "no-manifest": "Questo tema non ha un theme.json, oppure non è leggibile.",
      "not-code": "Questo zip non è un tema di codice.",
      licensed: "Questo tema contiene grafica dell'app. La grafica dell'app è concessa in licenza e non entra mai in un file di tema.",
      missing: "I file di questo tema non sono su questo computer.",
      "built-in": "Munder Difflin e Star Hike sono inclusi nell'app e non si possono esportare."
    },
    ended: {
      notNow: "Questo tema è disattivato. Sceglilo di nuovo in Simulazione per ricevere di nuovo la richiesta.",
      hung: "Questo tema ha smesso di rispondere, quindi è stato fermato. Torna Munder Difflin finché non scegli di nuovo il tema.",
      crashed: "Questo tema si è bloccato. Torna Munder Difflin finché non scegli di nuovo il tema.",
      memory: "Questo tema usava troppa memoria, quindi è stato fermato. Torna Munder Difflin finché non scegli di nuovo il tema.",
      cpu: "Questo tema è stato messo in pausa tre volte perché usava troppe risorse del computer, quindi è stato fermato. Torna Munder Difflin finché non scegli di nuovo il tema.",
      load: "Impossibile caricare questo tema. Torna Munder Difflin finché non scegli di nuovo il tema.",
      missing: "I file di questo tema non sono su questo computer. Torna Munder Difflin.",
      refused: "Impossibile avviare questo tema. Torna Munder Difflin finché non scegli di nuovo il tema."
    }
  },
  workbench: {
    title: "Crea un nuovo ufficio",
    openLead: "Un agente crea con te un ufficio tutto nuovo, su una schermata dedicata. Il tuo ufficio non cambia finché non salvi.",
    home: "Home",
    empty: "Il tuo ufficio appare qui mentre viene creato",
    placeFirst: "Di' cosa creare, ad esempio “un ufficio su una nave pirata, con una redazione”",
    placeNext: "Di' cosa cambiare",
    send: "Invia",
    stop: "Ferma",
    conversation: "Conversazione",
    allTitle: "Conversazione completa",
    earlier_one: "{{count}} messaggio precedente",
    earlier_many: "{{count}} messaggi precedenti",
    earlier_other: "{{count}} messaggi precedenti",
    earlierHide: "Nascondi i messaggi precedenti",
    more: "altro",
    less: "meno",
    stillMaking: "Un ufficio è ancora in creazione. Fermalo per iniziarne un altro.",
    close: "Chiudi",
    who: "Chi lo costruisce",
    recommended: "Consigliato",
    otherEffort: "Altro livello di impegno",
    effort: {
      low: "Basso",
      medium: "Medio",
      high: "Alto",
      xhigh: "Molto alto",
      max: "Massimo"
    },
    status: {
      working: "Al lavoro",
      more: "Pronto per altro",
      save: "Pronto da salvare",
      stopped: "Fermato",
      ended: "Terminato"
    },
    tokens: "<b>{{n}}</b> token finora",
    cacheRead: "Altri {{n}} letti dalla cache, non conteggiati",
    warn: "Può usare molti token. Ferma conserva ciò che è stato creato.",
    original: "Creato da zero, nello spirito della tua idea. Non copia logo, grafica, aspetto dei personaggi o battute di nessuna serie.",
    fault: "{{part}} non ha superato il controllo.",
    save: "Salva",
    saveUse: "Salva e usa",
    share: "Condividi come zip",
    saved: "Salvato nei tuoi temi",
    savedUsed: "Salvato, e ora il tuo ufficio lo usa",
    notSaved: "Non salvato: {{error}}",
    zipSaved: "{{file}} salvato",
    missing: "Non ancora pronto da salvare. Mancano ancora: {{parts}}",
    listJoin: ", ",
    part: {
      floorPlan: "Pianta delle stanze",
      tilesProps: "Piastrelle e oggetti",
      seats: "Postazioni",
      cast: "Personaggi",
      activities: "Attività",
      lines: "Battute",
      dataShown: "Dati mostrati",
      look: "Aspetto",
      none: "Una parte"
    },
    notSent: "Non inviato: {{error}}",
    kind: {
      label: "Cosa creare",
      code: "Tema di codice",
      own: "Parti dell'ufficio",
      codeHint: "Una pagina web scritta dal tuo agente, eseguita in un ambiente isolato",
      ownHint: "Un tema con pianta, piastrelle e postazioni su Munder Difflin o Star Hike"
    },
    lineSample: "Dati di esempio",
    lineReal: "Il mio ufficio",
    lineSampleHint: "L'anteprima mostra agenti e attività inventati. Cambia per vedere il tuo ufficio.",
    lineRealHint: "L'anteprima mostra i tuoi agenti e le tue attività. Torna ai dati di esempio.",
    nameLabel: "Dai un nome a questo tema",
    codeEnded: {
      hung: "L'anteprima ha smesso di rispondere, quindi è stata fermata. Riparte quando l'agente modifica un file.",
      crashed: "L'anteprima si è bloccata. Riparte quando l'agente modifica un file.",
      memory: "L'anteprima usava troppa memoria, quindi è stata fermata. Riparte quando l'agente modifica un file.",
      cpu: "L'anteprima usava troppe risorse del computer, quindi è stata fermata. Riparte quando l'agente modifica un file.",
      load: "L'anteprima non è riuscita a caricare index.html. Riparte quando l'agente modifica un file.",
      other: "Impossibile avviare l'anteprima. Riparte quando l'agente modifica un file."
    },
    attach: {
      add: "Aggiungi immagini",
      hint: "Aggiungi immagini per l'agente: png, jpg, webp, gif o svg, fino a {{mb}} MB ciascuna",
      remove: "Rimuovi {{name}}",
      "with": "Allegati: {{names}}",
      type: "{{name}} non è stato aggiunto: il banco di lavoro accetta immagini png, jpg, webp, gif o svg",
      size: "{{name}} non è stato aggiunto: un'immagine è al massimo {{mb}} MB",
      count: "{{name}} non è stato aggiunto: al massimo {{n}} immagini per messaggio"
    }
  },
  restore: {
    line: "Non avviati: {{names}}",
    button: "Ripristina team"
  },
  home: {
    view: {
      title: "Vista Home",
      lead: "Mostra la bacheca al posto dell'ufficio: token, domande, agenti attivi e attività.",
      showTokens: "Mostra Token in alto",
      showFloor: "Mostra l'ufficio"
    },
    tk: {
      tokens: "Token",
      fastest: "Prima i più veloci. Ogni cella è un minuto.",
      today: "token oggi",
      todayShort: "oggi",
      h5: "5 ore",
      week: "Questa settimana",
      quiet: "Inattivi ora:",
      burning: "In consumo ora",
      aMin: "al min",
      rowTip: "{{name}}: {{rate}} token al minuto ora, {{today}} oggi",
      noneBurning: "Nessun agente sta usando token in questo momento.",
      plan5h: "Limite del piano più vicino: {{engine}}, 5 ore",
      planWeek: "Limite del piano più vicino: {{engine}}, settimanale",
      notRead: "Non ancora letto.",
      active: "Attivi ora",
      live: "Live",
      noneWorking: "Nessun agente è al lavoro in questo momento.",
      notWorking: "Non al lavoro:",
      needsYou_one: "ha bisogno di te",
      needsYou_other: "hanno bisogno di te",
      needsYou_many: "hanno bisogno di te",
      waiting_one: "in attesa",
      waiting_other: "in attesa",
      waiting_many: "in attesa",
      idle_one: "inattivo",
      idle_other: "inattivi",
      idle_many: "inattivi",
      top: "Attività",
      allTasks: "Tutte le attività",
      noTasks: "Nessuna attività in lavorazione.",
      asks: "Chiedimi",
      noAsks: "Nulla è in attesa di te.",
      answerTo: "La tua risposta a {{name}}",
      decline: "Rifiuta",
      answer: "Rispondi",
      win: {
        today: "Oggi",
        "24h": "24h",
        "48h": "48h",
        "7d": "7g",
        all: "Tutto"
      },
      topSub: "In corso, dalla modifica più recente",
      topSubBlocked: "In corso e Bloccato, dalla modifica più recente",
      newestFirst: "Prima i più recenti",
      showFrom: "Mostra da",
      nowLabel: "Ora",
      stripLabel: "{{name}}, token di lavoro in ciascuno degli ultimi 14 minuti, dal più vecchio: {{counts}}",
      cellTip_one: "Da {{from}} a {{to}}: {{n}} token",
      cellTip_other: "Da {{from}} a {{to}}: {{n}} token",
      cellTip_many: "Da {{from}} a {{to}}: {{n}} token",
      noReading: "Da {{from}} a {{to}}: nessuna lettura",
      resetsMin_one: "si azzera tra {{count}} min",
      resetsMin_other: "si azzera tra {{count}} min",
      resetsMin_many: "si azzera tra {{count}} min",
      resetsHours: "si azzera tra {{h}} h {{m}} min",
      comma: ", ",
      age: {
        now: "adesso",
        min_one: "{{count}} min fa",
        min_other: "{{count}} min fa",
        min_many: "{{count}} min fa",
        hour_one: "{{count}} h fa",
        hour_other: "{{count}} h fa",
        hour_many: "{{count}} h fa",
        day_one: "{{count}} giorno fa",
        day_other: "{{count}} giorni fa",
        day_many: "{{count}} giorni fa"
      },
      sumWorking_one: "{{count}} al lavoro",
      sumWorking_other: "{{count}} al lavoro",
      sumWorking_many: "{{count}} al lavoro",
      sumWaiting_one: "{{count}} in attesa di te",
      sumWaiting_other: "{{count}} in attesa di te",
      sumWaiting_many: "{{count}} in attesa di te",
      sumTokens: "{{tokens}} token oggi",
      whichOffice: "Quale ufficio",
      allOffices: "Tutti gli uffici",
      temp: "Temporaneo",
      theAgent: "L'agente",
      gone: "Non più valida",
      goneWords: "Questa domanda è cambiata o è stata chiusa. Non è stato inviato nulla.",
      answered: "Risposta inviata",
      answeredWords: "{{name}} ha ricevuto la tua risposta.",
      declined: "Rifiutata",
      declinedWords: "Abbiamo informato {{name}}, con il tuo motivo: “{{reason}}”",
      notSent: "Non inviato. Riprova.",
      declineNeedsReason: "Scrivi un motivo nella casella per rifiutare.",
      noTasksHere_one: "Nulla in questo periodo. In Da sempre: {{count}}.",
      noTasksHere_other: "Nulla in questo periodo. In Da sempre: {{count}}.",
      noTasksHere_many: "Nulla in questo periodo. In Da sempre: {{count}}.",
      noAsksHere_one: "Nulla in questo periodo. {{count}} domanda precedente si trova in Da sempre.",
      noAsksHere_other: "Nulla in questo periodo. {{count}} domande precedenti si trovano in Da sempre.",
      noAsksHere_many: "Nulla in questo periodo. {{count}} domande precedenti si trovano in Da sempre.",
      axisFrom: "14 min fa",
      axisNow: "ora",
      sent: "Inviato",
      stillHeld: "Ancora trattenuto",
      sendAnyway: "Invia comunque",
      addKey: "Aggiungi chiave",
      boxWords_one: "{{count}} messaggio attende {{name}}. Verrà scritto quando {{name}} è disponibile.",
      boxWords_other: "{{count}} messaggi attendono {{name}}. Verranno scritti quando {{name}} è disponibile.",
      boxWords_many: "{{count}} messaggi attendono {{name}}. Verranno scritti quando {{name}} è disponibile.",
      keyWords: "{{label}} richiede una chiave.",
      aConnection: "Una connessione"
    },
    status: {
      asleep: "In sospensione",
      waking: "Riattivazione",
      unreachable: "Non raggiungibile"
    },
    chip: {
      orchestrator: "Orchestratore"
    },
    floor: {
      settings: "Simulazione",
      emptyTitle: "Ancora nessun agente",
      emptyBody: "Aggiungi il tuo orchestratore e lo vedrai entrare qui.",
      joining: "I tuoi colleghi arrivano a breve",
      addAgent: "Aggiungi agente",
      noDrawTitle: "Impossibile disegnare l'ufficio su questo computer",
      noDrawBody: "I tuoi agenti stanno ancora lavorando. Ecco cosa stanno facendo.",
      fallback: "Impossibile disegnare {{name}}, quindi viene mostrato Munder Difflin.",
      fallbackNoName: "Impossibile disegnare il tuo tema, quindi viene mostrato Munder Difflin.",
      yourTheme: "Il tuo tema",
      fallbackOpen: "Apri le impostazioni del tema",
      tagHint: "Clicca per scrivere",
      open: "Apri"
    },
    to: {
      label: "A",
      search: "Cerca agenti",
      orchestrators: "Orchestratori",
      agents: "Agenti",
      thisOffice: "Questo ufficio",
      cloudOffice: "Cloud Office",
      none: "Nessun agente con questo nome.",
      hintOrch: "{{name}} affida il lavoro all'agente giusto.",
      hintAgent: "Va direttamente a {{name}}. {{orch}} non viene informato.",
      hintCloud: "Va al tuo Cloud Office. In questo ufficio non cambia nulla.",
      back: "Torna a {{name}}"
    },
    cloud: {
      asleep: "Il tuo Cloud Office è in sospensione. Riattivalo per inviare.",
      wake: "Riattiva",
      waking: "Riattivazione del Cloud Office in corso. Puoi continuare a scrivere."
    },
    input: {
      placeholder: "Scrivi a {{name}}. Enter invia, Shift Enter per andare a capo.",
      steerPlaceholder: "Indirizza {{name}}. Arriva al turno successivo.",
      hideChat: "Nascondi chat",
      showChat: "Mostra chat",
      showChatUnread: "Mostra chat, nuova risposta",
      attach: "Allega file",
      dictate: "Detta",
      recording: "Registrazione. Rilascia Option per fermare.",
      transcribing: "Trascrizione in corso",
      removeFile: "Rimuovi allegato",
      deliversIdle: "consegnato quando è inattivo",
      lands: "arriva al turno successivo",
      send: "Invia",
      steer: "Indirizza",
      modeLabel: "Come il messaggio raggiunge l'agente"
    },
    rcpt: {
      queued: "In coda per {{name}}",
      behind: "Attende che {{name}} prenda il tuo messaggio precedente",
      draft: "Attende che tu invii o cancelli il testo nel terminale di {{name}}",
      question: "Attende che tu risponda alla domanda di {{name}}",
      asleep: "Attende che il tuo Cloud Office si riattivi",
      sendNow: "Invia ora",
      remove: "Rimuovi",
      sent: "Inviato a {{name}}",
      failed: "Non consegnato a {{name}}",
      has: "{{name}} l'ha ricevuto",
      working: "{{name}} ci sta lavorando",
      done: "{{name}} ha finito di lavorarci",
      replied: "{{name}} ha risposto",
      steered: "Indicazione inviata a {{name}}",
      cloud: "Inviato a {{name}} nel tuo Cloud Office",
      open: "Apri {{name}}",
      dismiss: "Chiudi"
    },
    picker: {
      appearance: "Aspetto",
      moreThemes: "Altre simulazioni",
      edit: "Modifica",
      editName: "Modifica {{name}}",
      create: "Crea il tuo",
      createLead: "Di' cosa vuoi; un agente lo costruisce",
      back: "Torna all'ufficio in creazione",
      backLead: "Conversazione e anteprima sono come le hai lasciate",
      like: "Come {{name}}, ma "
    },
    theme: {
      title: "Simulazione",
      forOffice: "Le simulazioni non consumano token.",
      close: "Chiudi",
      choose: "Scegli un tema",
      inUse: "In uso",
      showing: "Visualizzato",
      damaged: "Impossibile disegnarlo",
      by: "Creato da {{name}}",
      imported: "Importato",
      office: "L'ufficio originale",
      starhike: "Il ponte dell'astronave",
      minimal: "Token, domande e attività in un'unica bacheca",
      keeps: "Tutti gli agenti restano. Nomi, memoria e lavoro non cambiano. È cambiato solo l'aspetto.",
      more: "Altro per {{name}}",
      rename: "Rinomina",
      "delete": "Elimina",
      credits: "Crediti grafici",
      creditsLine: "Crediti grafici: grafica di Munder Difflin di <office>{{office}}</office>. Grafica di Star Hike di <star>{{star}}</star>.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "Minimale"
    },
    ask: {
      title: "Chiedi a un agente di personalizzarlo",
      lead: "Lavora su una copia. Il tuo ufficio non cambia finché non salvi.",
      who: "Agente",
      placeholder: "Di' cosa vuoi. Ad esempio: turno di notte, pareti blu scuro, luci calde.",
      btn: "Chiedi a {{name}}",
      working: "{{name}} sta lavorando a una copia di {{theme}}.",
      stop: "Ferma",
      ready: "{{name}} ha una bozza: {{theme}}.",
      preview: "Anteprima nell'ufficio",
      noChange: "{{name}} non ha ancora cambiato il tema. Se ti ha chiesto qualcosa, rispondi in Posta in arrivo.",
      failed: "La bozza di {{name}} non ha superato i controlli. Il tuo ufficio non è cambiato.",
      again: "Chiedi di nuovo"
    },
    chipw: {
      waiting: "In attesa",
      working: "Al lavoro",
      ready: "Pronto",
      failed: "Non superato"
    },
    share: {
      title: "Condividi e importa",
      btn: "Condividi come zip",
      "import": "Importa uno zip",
      note: "Un tema contiene solo l'aspetto. Mai i tuoi agenti, memoria, messaggi, sessioni, chiavi o file di progetto.",
      builtin: "{{theme}} è incluso nell'app, quindi ce l'hanno tutti. Personalizzalo e salvalo, poi potrai condividere il tuo.",
      dlgTitle: "Condividi {{theme}}",
      inHead: "Nello zip",
      "in": "La disposizione, i colori e le immagini create per questo tema",
      outHead: "Fuori dallo zip",
      out: "Agenti, memoria, messaggi, sessioni, chiavi, nomi di persone reali e file di progetto",
      art: "Anche la grafica di {{base}} resta fuori. Chi lo importa usa la copia presente nella propria app.",
      artOwn: "La grafica è sua, creata per questo ufficio. Non contiene grafica dell'app.",
      save: "Salva zip",
      saved: "{{file}} salvato",
      showFile: "Mostra file"
    },
    btn: {
      cancel: "Annulla"
    },
    prev: {
      chip: "Anteprima",
      draft: "{{name}}. Non è ancora salvato nulla.",
      changes: "Chiedi modifiche",
      discard: "Scarta",
      save: "Salva tema",
      use: "Usa questo tema"
    },
    save: {
      title: "Salva questo tema",
      name: "Nome",
      btn: "Salva e usa",
      line: "Si aggiunge ai tuoi temi su questo computer. I tuoi agenti restano come sono.",
      done: "{{name}}: salvato"
    },
    del: {
      title: "Eliminare {{name}}?",
      body: "Rimuove il tema da questo computer. I tuoi agenti e il loro lavoro restano intatti. Se è in uso, lo sostituisce {{base}}."
    },
    imp: {
      title: "Importa {{theme}}",
      ok1: "Solo dati. Nessuno script e nessuna pagina web.",
      ok2: "File: {{n}}, solo immagini e dati, tutti nella sua cartella.",
      ok3: "Dimensione: {{size}}, entro il limite.",
      ok4: "Contiene solo l'aspetto. Niente agenti, memoria, messaggi o chiavi.",
      base: "Usa {{base}} dalla tua app.",
      says: "Il file dice che è stato creato da {{who}}. L'app non può confermarlo.",
      own: "Un ufficio a sé: pianta e grafica proprie. Non contiene nulla della grafica dell'app.",
      credit: "Opera originale ispirata a {{idea}}. Non realizzata né approvata dai suoi proprietari.",
      preview: "Anteprima nell'ufficio"
    },
    ref: {
      title: "Non importato",
      chip: "Rifiutato",
      nothing: "Non è stato aggiunto nulla al tuo ufficio.",
      script: "{{file}} contiene uno script o una pagina web. I temi contengono solo dati.",
      big: "{{file}} è troppo grande per un tema.",
      many: "{{file}} contiene troppi file per un tema.",
      type: "{{file}} contiene un tipo di file che i temi non possono usare.",
      path: "{{file}} contiene un file che punta fuori dalla sua cartella.",
      svg: "{{file}} contiene un'immagine SVG. I temi usano PNG.",
      "private": "{{file}} contiene più dell'aspetto, ad esempio memoria, sessioni o chiavi.",
      newer: "{{file}} è stato creato per una versione più recente dell'app. Aggiorna, poi riprova.",
      broken: "{{file}} non è un tema, oppure il suo manifest.json non è leggibile.",
      other: "Scegli un altro file",
      art: "{{file}} contiene una mappa, un tileset o grafica dell'app, ricolorati o no. Un tema contiene solo immagini create apposta.",
      named: "{{name}}",
      thisFile: "Questo file"
    }
  },
  projects: {
    local: {
      notFound: "Questo file non è più in questa cartella.",
      notListed: "Impossibile leggere questa cartella."
    },
    editor: {
      fellBack: "{{editor}} non si è aperto, quindi l'ha aperto l'editor di testo di sistema."
    },
    menu: {
      openHint: {
        ide: "In {{ide}}"
      },
      cloud: {
        showCopy: {
          other: "Mostra la copia nella sua cartella",
          win32: "Mostra la copia in Esplora file",
          darwin: "Mostra la copia nel Finder"
        },
        open: "Apri una copia di sola lettura"
      },
      local: {
        open: "Apri"
      }
    },
    button: {
      tryAgain: "Riprova"
    },
    file: {
      notFetched: {
        text: "Il Cloud Office non ha risposto.",
        word: "Recupero non riuscito"
      },
      readOnly: "Aperta una copia di sola lettura. Non si può modificare da qui.",
      fetching: "Recupero in corso"
    },
    files: {
      truncated: "Questa cartella contiene più elementi di quelli mostrati qui.",
      badRequest: "Impossibile aprire questo file.",
      notFoundButton: "Mostra la cartella com'è ora",
      notFound: "Questo file non è più nel Cloud Office.",
      tooLarge: "Questo file supera i 50 MB, troppo grande per aprirlo da qui.",
      details: "Dettagli",
      notListed: "Impossibile leggere i file di questo progetto.",
      folderGone: "Questa cartella non è più nel Cloud Office.",
      notSupported: "Il tuo Cloud Office usa una versione precedente che non può elencare i file di progetto."
    },
    cloud: {
      unreachableFirst: "Impossibile raggiungere il tuo Cloud Office, quindi i suoi file non si possono mostrare finché non torna disponibile.",
      unreachable: "Impossibile raggiungere il tuo Cloud Office. I file sono aggiornati a {{time}} e non si possono aprire finché non torna disponibile."
    },
    screen: {
      showCopies: {
        other: "Mostra le copie nella cartella",
        win32: "Mostra le copie in Esplora file",
        darwin: "Mostra le copie nel Finder"
      },
      columns: {
        changed: "Modificato",
        name: "Nome"
      },
      cloudPath: "Nel tuo Cloud Office: {{path}}",
      office: {
        here: "Ufficio locale",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "Ancora nessun progetto.",
      body: "Un progetto appare qui quando un agente lavora in una cartella. Aggiungi un agente e scegli la sua cartella.",
      bodyCloud: "Un progetto appare qui quando questo ufficio ha una cartella di progetto. Aggiungi un agente che ci lavori."
    },
    officeFiles: {
      name: "File dell'ufficio",
      hint: "Quando crei un agente, aggiungi un nome di progetto per vederlo qui.",
      line: "Tutto ciò che c'è in questo ufficio"
    },
    disk: {
      line: "{{free}} liberi su {{total}}",
      low: "Spazio quasi esaurito",
      lowTip: "Restano meno di {{min}} liberi, o meno di un decimo del disco. Quando è pieno, gli agenti non possono salvare file."
    },
    home: {
      open: "Tutti i progetti e lo spazio su disco",
      title: "Progetti",
      refresh: "Aggiorna",
      disk: "Disco",
      used: "{{size}} nei progetti",
      atLeast: "almeno {{size}}",
      sizeUnknown: "Dimensione sconosciuta",
      git: "Git",
      noGit: "Senza git",
      own: "Cartella personale di {{name}}",
      ownName: "Cartella di {{name}}",
      ownNameUnknown: "Cartella di un agente",
      noAgent: "Nessun agente lavora qui ora",
      asleep: "Il tuo {{office}} è in sospensione. Riattivalo per vederne progetti e disco.",
      older: "Le dimensioni appaiono dopo l'aggiornamento del tuo {{office}}. I suoi progetti sono elencati qui sotto.",
      empty: "Ancora nessun progetto. Aggiungi un agente e assegnagli un nome di progetto.",
      unread: "Al momento non è stato possibile leggere il disco."
    },
    title: "Progetti"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "Con il tuo piano ChatGPT",
        claude: "Con il tuo piano Claude",
        antigravity: "Con il tuo account Google",
        grok: "Con il tuo piano Grok",
        opencode: "Con il provider che usi lì"
      }
    },
    runsOn: "Funziona su",
    title: {
      cloud: "Aggiungi un agente al tuo Cloud Office",
      local: "Aggiungi un agente al tuo Ufficio locale"
    }
  },
  support: {
    copied: "{{address}} copiato.",
    notCopied: "Impossibile copiare. L'indirizzo è {{address}}.",
    button: "Scrivici",
    emailUs: "Scrivici via email.",
    ifSame: "Se dice ancora lo stesso, scrivici.",
    ifNotHave: "Se non ce l'hai, scrivici.",
    turnBackOn: "Scrivici per riattivarlo.",
    toDelete: "Per farlo eliminare, scrivici."
  },
  tokenLimit: {
    title: "Limiti di token",
    hint: "Scegli un periodo e un tetto, per tutto l'ufficio e per ogni agente. Conta i token che il lavoro di un agente invia e riceve; il contesto che il modello rilegge dalla cache non viene conteggiato. Oltre un limite interviene l'interruttore di sicurezza, se è attivo: per il limite di un agente, su quell'agente; per l'ufficio, sull'agente che ne ha usati di più. Si azzera quando il periodo ricomincia. Vuoto significa nessun limite.",
    office: "Tutto l'ufficio",
    officeName: "tutto l'ufficio",
    agentLabel: "Limite di token",
    agentHint: "Token che questo agente può usare nel periodo. Oltre, interviene l'interruttore di sicurezza. Vuoto significa nessun limite.",
    period: {
      "5h": "Ogni 5 ore",
      day: "Giornaliero",
      week: "Settimanale",
      month: "Mensile"
    },
    span: {
      "5h": "nelle ultime 5 ore",
      day: "oggi",
      week: "questa settimana",
      month: "questo mese"
    },
    usedOf: "{{used}} su {{cap}} {{span}}",
    usedNoLimit: "{{used}} usati {{span}}, nessun limite",
    resets: "Ricomincia {{when}}",
    noLimit: "Nessun limite",
    badCap: "Scrivi un numero di token, o lascia vuoto per nessun limite.",
    periodFor: "Periodo del limite di token per {{name}}",
    capFor: "Limite di token per {{name}}"
  },
  agents: {
    last: "ultimo",
    now: "ora",
    orchestrator: "orchestratore",
    stat: {
      agents: "Agenti",
      live: "{{live}} attivi",
      breaker: "Interruttore di sicurezza",
      budget: "Budget di oggi",
      messagesToday: "messaggi oggi",
      noCap: "nessun tetto impostato",
      ofCap: "su {{cap}}",
      questions: "domande",
      routed: "Smistati oggi",
      taskLine: "in corso · {{blocked}} bloccate · {{todo}} da fare",
      tasks: "Attività",
      waiting: "In attesa di te"
    },
    summary: "{{count}} agenti · {{live}} attivi",
    attach: "Allega un file",
    attachAny: "Allega file o cartelle",
    attachFolder: "Allega una cartella",
    attachNotSent: "Non è stato inviato nulla. Gli allegati non hanno raggiunto l'ufficio ({{why}}). Il tuo messaggio è ancora qui.",
    attachWhy: {
      tooMany_one: "1 file, e un messaggio ne accetta al massimo {{max}}",
      tooMany_other: "{{count}} file, e un messaggio ne accetta al massimo {{max}}",
      tooMany_many: "{{count}} file, e un messaggio ne accetta al massimo {{max}}",
      unreachable: "l'ufficio non ha risposto",
      gone: "{{file}} non c'è più",
      folder: "{{file}} è una cartella, e le cartelle non si possono inviare a un ufficio",
      notFile: "{{file}} non è un file normale",
      tooBig: "{{file}} supera i {{max}} MB"
    },
    budgetLine: "budget {{spend}} su {{cap}}",
    level: {
      constrained: "limitato",
      healthy: "in salute",
      steering: "in correzione",
      stopped: "fermato"
    },
    prompt: "Di' qualcosa a {{name}}. Enter invia, ⌘↵ apre la sua schermata.",
    send: "Invia",
    agentCount_one: "1 agente",
    agentCount_other: "{{count}} agenti",
    agentCount_many: "{{count}} agenti",
    tempCount_one: "1 temporaneo",
    tempCount_other: "{{count}} temporanei",
    tempCount_many: "{{count}} temporanei",
    search: "Cerca agenti",
    godFailed: "Non avviato",
    godStarting: "Avvio in corso",
    godFailedHint: "L'orchestratore non si è avviato. Controlla il motore in Impostazioni.",
    godStartingHint: "{{name}} si sta avviando. Il primo aggiornamento arriva tra un attimo.",
    doingBlocked: "in corso · {{blocked}} bloccate",
    question: "domanda",
    openTasks: "Apri Attività",
    openAsks: "Apri le domande in Posta in arrivo",
    fresh: "Nuovo, ancora nessuna attività.",
    freshHint: "L'orchestratore assegna la prima attività, oppure scrivigli direttamente.",
    context: "ctx",
    tokensTitle: "Token in questa sessione",
    promptBtn: "Scrivi",
    promptTitle: "Apri {{name}} con il campo di testo pronto",
    ctxOf: "ctx {{pct}}% di {{cap}}",
    addTicket: "Aggiungi un ticket",
    addTicketTitle: "Dai a {{name}} qualcosa su cui lavorare",
    terminalTail: "Terminale",
    newTicketTitle: "Nuovo ticket per {{name}}",
    ticketTitleLabel: "Titolo",
    ticketTitlePlaceholder: "Cosa va fatto, in una riga",
    ticketDetailLabel: "Dettagli",
    ticketDetailHint: "Facoltativo. Tutto ciò che l'agente non può capire da solo.",
    ticketDetailPlaceholder: "Contesto, vincoli, quando si può dire finito",
    ticketWhat: "Crea una scheda sulla bacheca delle attività, la assegna a {{name}} e invia un messaggio a {{name}}. Se la scheda non si può creare, non viene inviato nulla.",
    ticketCreate: "Crea e invia",
    ticketMade: "Scheda creata e inviata a {{name}}",
    ticketFailed: "Impossibile creare la scheda. Non è stato inviato nulla.",
    ticketBrief: "Ti è stata assegnata la nuova scheda {{id}}: {{title}}",
    ticketBriefEnd: "La scheda è sulla bacheca delle attività. Quando il lavoro è finito, imposta il suo stato su done e scrivi il risultato.",
    cliDefault: "Predefinito della CLI",
    contextTitle: "Finestra di contesto piena al {{pct}}%",
    crashed: "Questo agente si è bloccato.",
    stopped: "Questo agente si è fermato.",
    neverStarted: "Mai avviato qui. Proviene dal tuo Cloud Office.",
    finished: "Ha finito la sua attività.",
    crashedFailed: "Impossibile riavviare {{name}}: {{error}}",
    noteAdd: "Aggiungi una nota",
    noteEdit: "Modifica nota",
    notePlaceholder: "Promemoria"
  },
  live: "live",
  tour: {
    back: "Indietro",
    next: "Avanti",
    done: "Fine",
    position: "{{n}} di {{total}}",
    newsTitle: "Novità della versione {{version}}",
    fullNotes: "Leggi le note di rilascio complete",
    v2: {
      skipStep: "Salta questo passaggio",
      skipAll: "Salta tutto",
      start: "Inizia il tour",
      putInBox: "Mettilo nella casella",
      copy: "Copia",
      copied: "Copiato",
      welcome: {
        title: "Benvenuto in Munder Difflin",
        body: "Munder Difflin gestisce un ufficio di agenti IA sul tuo computer. Dai loro lavoro con parole semplici; loro lo pianificano, lo svolgono e ti riferiscono. Funziona con Claude Code, Codex, Gemini CLI, Cursor, Copilot e altri, con gli abbonamenti che hai già. I tuoi colleghi arrivano mentre leggi."
      },
      mode: {
        title: "Inizi in Pro",
        body: "Pro è l’ufficio completo, e tutti iniziano qui. È gratis ogni mese fino a un limite di token, e «Profilo» mostra quanto ne resta. Classic, l’ufficio in pixel, è a un clic con questo interruttore.",
        bodyPaid: "Pro è l’ufficio completo, e tutti iniziano qui. La tua licenza non ha limiti mensili. Classic, l’ufficio in pixel, è a un clic con questo interruttore."
      },
      home: {
        title: "«Home» è il tuo ufficio",
        body: "Qui ogni agente siede alla sua scrivania, con una casella sotto per scrivere a chiunque di loro. Preferisci i numeri? Il tema {{minimal}} mostra chi lavora, i token, le domande e le attività al posto delle scrivanie."
      },
      work: {
        title: "Attività, Posta in arrivo e Automazioni",
        body: "«Attività» contiene le schede su cui lavorano i tuoi agenti. «Posta in arrivo» ha i loro messaggi e «Chiedimi», le domande che aspettano te. «Automazioni» esegue il lavoro secondo un orario, o quando un webhook lo chiama."
      },
      agents: {
        title: "I tuoi agenti",
        body: "«Ufficio principale» elenca gli agenti su questo computer, prima {{godName}}. {{godName}} è il tuo orchestratore: distribuisce il lavoro, e gli agenti avviano temporanei, aiutanti di breve durata, per un compito ciascuno. «Aggiungi un agente» ne crea uno a mano, da zero o da un modello. Ora non ti serve: {{godName}} può preparare i tuoi primi agenti."
      },
      prompt: {
        title: "Invialo a {{godName}}",
        body: "Questo prompt è costruito dalle tue risposte. {{godName}} aggiunge gli agenti, dà a ciascuno le sue regole, avvia temporanei per la preparazione, crea il riepilogo giornaliero e te ne chiede in «Chiedimi». Mettilo nella casella, leggilo, poi premi «Invia».",
        head: "Prepara per me un piccolo ufficio: al massimo 3 agenti dai nostri modelli di agenti, e un riepilogo giornaliero.",
        work: "Il mio lavoro: {{work}}.",
        line: "Con parole mie: {{line}}",
        agents: "1. Agenti. Aggiungi questi come agenti permanenti, una richiesta di assunzione per ciascuno, sul motore su cui giri tu. Prendi ogni nome e ruolo parola per parola da agent-templates.json, e usa l’obiettivo e le capacità indicati qui. Non aggiungerne altri.",
        agentsChoose: "1. Agenti. Scegli al massimo 3 modelli di agenti da agent-templates.json adatti al mio lavoro, e aggiungili come agenti permanenti, una richiesta di assunzione per ciascuno, sul motore su cui giri tu. Prendi ogni nome e ruolo parola per parola, e scrivi per ciascuno un obiettivo di una riga per il mio lavoro. Non aggiungerne altri.",
        agent: "- {{name}} (modello {{id}}). Obiettivo: {{goal}}",
        goodAt: "Punti di forza: {{list}}.",
        mcp: "Server MCP: {{list}}.",
        skills: "Skill: {{list}}.",
        connections: "Connessioni che usa: {{list}}.",
        waits: "Se una richiesta non va avanti, «Può aggiungere agenti permanenti da solo» è disattivato. Chiedimi di attivarlo nella tua scheda «Configurazione», e non aggiungerli in un altro modo.",
        rules: "2. Regole. Manda a ogni nuovo agente un messaggio per chiedergli di tenere questo sotto l’intestazione Rules del suo memory.md: «Prima una bozza. Chiedimi prima che qualcosa lasci questo computer: un invio, un post, un pagamento o un’eliminazione.»",
        setup: "3. Preparazione. Affida le installazioni e il resto della preparazione ai temporanei, e non aspettarmi per queste cose. Quello che l’app lascia a me da approvare, come un server che richiede una chiave, resta a me: elencalo al punto 5, e non impostarlo in un altro modo.",
        summary: "4. Riepilogo. Crea un’automazione rivolta a te che giri ogni giorno alle {{time}}, ora mia. A ogni esecuzione, scrivimi un breve riepilogo del mio ufficio: cosa hanno finito i miei agenti dall’ultima esecuzione e cosa aspetta me. {{deliver}}",
        time8: "8:00 del mattino",
        time18: "18:00 di sera",
        mail: "Mandamelo via e-mail a {{email}} dal mio Gmail.",
        mailNo: "Mandamelo via e-mail dal mio Gmail. Non hai ancora il mio indirizzo, quindi chiedimelo al punto 5.",
        fallback: "Prima controlla quali connessioni puoi usare. Se Gmail non è connesso, usa un’altra connessione che mi raggiunge, come Slack. Se non ce n’è nessuna, conserva ogni riepilogo nella tua conversazione, così posso leggerlo qui, e al punto 5 dimmi come collegare Gmail in «Integrazioni».",
        inApp: "Conserva ogni riepilogo nella tua conversazione, così posso leggerlo qui. Non mandarlo via e-mail.",
        ask: "5. Chiedimi. Quando è tutto impostato, fammi una domanda per l’umano, così arriva nel mio «Chiedimi»: quali agenti hai aggiunto e cosa farà ciascuno, cosa aspetta me (connessioni, chiavi, approvazioni), e quando e dove arriva il riepilogo.",
        undo: "Se non riesci a finire, annulla quello che hai creato: rimuovi l’automazione e ogni richiesta ancora in attesa, e dimmi perché. Non puoi rimuovere un agente una volta aggiunto, quindi nominali uno per uno e io li archivio dai loro dettagli.",
        waitBody: "{{godName}} sta ancora arrivando. Questo passaggio prosegue da solo appena arriva, oppure saltalo; «Rivedi la guida» in «Aiuto» lo riporta."
      },
      running: {
        title: "{{godName}} sta preparando tutto",
        body: "I tuoi nuovi agenti compaiono qui man mano che {{godName}} li aggiunge, e ogni aggiunta è elencata nella tua «Posta in arrivo». Quando ha finito, {{godName}} te ne chiede in «Chiedimi». Continua pure; lui continua a lavorare."
      },
      views: {
        title: "Tutto su questo agente",
        body: "«Posta in arrivo» ha i suoi messaggi e le sue domande per te. «Attività» ha le sue schede, «Terminale» lo mostra al lavoro dal vivo e «Cronologia» conserva ciò che ha fatto prima.",
        godBody: "Questa è la schermata di {{godName}}. «Terminale» lo mostra al lavoro dal vivo, «Messaggi» ha ciò che passa tra i tuoi agenti e «Bacheca» è il piano che tiene.",
        plainBody: "Ogni agente ha la sua schermata: aprila dalla barra laterale per vedere i suoi messaggi, le sue schede e il suo lavoro dal vivo."
      },
      ide: {
        title: "L’IDE",
        body: "IDE apre la cartella in cui lavora questo agente, dentro l’app, così puoi leggere e modificare ciò che ha fatto. {{chord}} lo apre da ovunque.",
        godBody: "IDE apre il tuo spazio di lavoro dentro l’app, così puoi leggere e modificare ciò che hanno fatto i tuoi agenti. {{chord}} lo apre da ovunque.",
        plainBody: "L’IDE apre il tuo spazio di lavoro dentro l’app, così puoi leggere e modificare ciò che hanno fatto i tuoi agenti. {{chord}} lo apre da ovunque."
      },
      talk: {
        title: "Parla con {{godName}}",
        body: "«Parla» è una conversazione a voce con il tuo orchestratore. Usa la tua chiave OpenAI API, che resta su questo computer. Ogni casella di messaggio ha anche un microfono per dettare.",
        plainBody: "Quando {{godName}} è pronto, «Parla» nella sua schermata ti permette di parlargli. Usa la tua chiave OpenAI API, che resta su questo computer."
      },
      settings: {
        title: "Impostazioni che userai",
        body: "«Generali» ha la lingua e le notifiche, «Agenti e modelli» il modello predefinito e «Autonomia e budget» se gli agenti agiscono senza chiedere. Chiavi e connessioni, Gmail compreso, sono in «Integrazioni»."
      },
      limits: {
        title: "I tuoi limiti di utilizzo",
        body: "La riga Munder Difflin è il tuo mese Pro gratuito: i token usati questo mese da tutti i tuoi agenti (input, output, scritture e letture in cache) rispetto al limite del mese, e il giorno in cui si azzera. Diventa ambra all’80% e rossa al limite, dove «Passa a PRO» toglie il limite. Le righe sotto sono i limiti di ciascun motore, come li riporta il suo fornitore, e quando ognuno si azzera.",
        paidBody: "I limiti di utilizzo di ciascun motore, come li riporta il suo fornitore, e quando ognuno si azzera. La tua licenza non ha un limite mensile di Munder Difflin, quindi qui non c’è la riga del mese gratuito."
      },
      customise: {
        title: "Personalizza il tuo ufficio",
        body: "Scegli l’aspetto del tuo ufficio: {{minimal}}, Munder Difflin, Star Hike o un tema che hai salvato. Oppure premi «Crea il tuo» e di’ cosa vuoi; un agente lo costruisce con te, e nulla cambia finché non salvi. Ripeti questo tour quando vuoi da «Aiuto».",
        plainBody: "Scegli l’aspetto del tuo ufficio: {{minimal}}, Munder Difflin, Star Hike o un tema che hai salvato. Quando un agente è pronto, «Crea il tuo» qui permette a uno di costruire con te un nuovo ufficio. Ripeti questo tour quando vuoi da «Aiuto»."
      },
      capabilities: {
        title: "Funzionalità",
        body: "«Funzionalità» è ciò che i tuoi agenti possono raggiungere: server MCP, skill, plugin e strumenti. «Marketplace» è un catalogo che verifichiamo a ogni release, e «Installati» è ciò che c’è su questo computer. Ogni agente mostra le sue in «Mostra dettagli»."
      },
      templates: {
        title: "Modelli di agenti",
        body: "Un modello è un agente pronto: un ruolo, un obiettivo, le regole che segue e le capacità che gli servono. Crea qui un agente da un modello, oppure lascia che {{godName}} li scelga e li aggiunga per te tra poco."
      },
      about: {
        title: "Di cosa ti occupi?",
        body: "Pochi tocchi e {{godName}} prepara un piccolo ufficio su misura. Le tue risposte riempiono solo il prompt che leggi e invii dopo; a noi non viene inviato nulla.",
        q: "Di cosa ti occupi soprattutto?",
        line: "Qualcosa da aggiungere? Facoltativo",
        linePlaceholder: "Una riga, per esempio: un negozio di tè su Shopify, siamo in due"
      },
      kind: {
        software: "Sviluppo software",
        marketing: "Marketing e contenuti",
        sales: "Vendite e clienti",
        company: "Gestire un’azienda",
        store: "Un negozio online",
        research: "Ricerca e dati",
        other: "Altro"
      },
      team: {
        title: "Scegli i tuoi primi agenti",
        body: "{{godName}} li aggiunge dai modelli di agenti, ciascuno con le capacità indicate dal suo modello, e prepara per te un riepilogo giornaliero.",
        q: "Fino a 3 agenti",
        picked: "{{n}} su 3",
        hint: "Ognuno è un modello di agente da «Funzionalità». Se non ne scegli nessuno, sceglie {{godName}}.",
        summary: "Riepilogo giornaliero",
        byEmail: "Via e-mail",
        inApp: "Qui nell’app",
        at: "Ogni giorno alle",
        to: "A {{email}}, l’indirizzo con cui hai effettuato l’accesso.",
        emailPlaceholder: "La tua e-mail, facoltativa",
        lasting: "{{godName}} può aggiungere questi agenti da solo",
        lastingHint: "Inviare il prompt attiva «Può aggiungere agenti permanenti da solo». Puoi disattivarlo quando vuoi in «Configurazione» di {{godName}}.",
        choose: "Lascia scegliere {{godName}}"
      },
      waiting: "In attesa di {{godName}}",
      lastingOn: "Ora {{godName}} può aggiungere agenti da solo. Disattivalo nella sua «Configurazione».",
      rules: {
        title: "Le sue regole",
        body: "«Ruolo» dice di cosa si occupa questo agente e cosa deve chiederti prima; «Obiettivo» dice com’è il lavoro finito. Entrambi si salvano mentre scrivi. Per una regola che vale sempre, digli «Rendi questa una regola: …» e la tiene nella sua memoria, da dove non viene mai spostata.",
        godBody: "Queste sono le regole di {{godName}}: se può avviare temporanei e aggiungere agenti da solo. Le regole di ogni agente sono il suo ruolo, in «Mostra dettagli». Per una regola che vale sempre, di’ a qualsiasi agente «Rendi questa una regola: …».",
        plainBody: "In «Mostra dettagli» ogni agente ha il suo ruolo: di cosa si occupa e cosa deve chiederti prima. Per una regola che vale sempre, di’ a un agente «Rendi questa una regola: …» e la tiene nella sua memoria."
      },
      turnOff: "Disattiva"
    },
    news: {
      v058: {
        c1: {
          title: "Il tuo ufficio si apre per primo",
          body: "Vedi ogni agente alla sua scrivania, e sotto un'unica casella per scrivere a chiunque di loro."
        },
        c2: {
          title: "Oppure scegli Minimale",
          body: "Minimale ora è uno dei temi. Mostra su cosa lavora ogni agente e quanto spende, minuto per minuto.",
          bodyPlain: "Minimale è nel pulsante Tema nella barra in alto, a destra dei tuoi limiti, con il lavoro e i token di ogni agente, minuto per minuto."
        },
        c3: {
          title: "Un ufficio nel cloud",
          body: "Attiva un Cloud Office e i suoi agenti continuano a lavorare anche a computer chiuso."
        },
        c4: {
          title: "Rendi tuo l'ufficio",
          body: "Chiedi a un agente un tema per l'ufficio. Esegue codice proprio in un ambiente isolato senza internet, e puoi esportarlo come file."
        },
        c5: {
          title: "Vedi i tuoi limiti prima di raggiungerli",
          body: "L'uso di ogni motore è nella barra in alto, e con un clic vedi quando si azzera."
        }
      }
    }
  },
  help: {
    title: "Aiuto",
    replay: "Rivedi la guida"
  },
  menu: {
    settings: "Impostazioni",
    theme: "Tema",
    updates: "Versione e aggiornamenti",
    profile: "Profilo",
    billing: "Abbonamento e fatturazione",
    license: "Chiave di licenza",
    signOut: "Esci",
    signOutConfirm: "Premi di nuovo per uscire",
    switchToTeams: "Passa a Teams",
    leaveTeam: "Configura per conto mio",
    leaveTeamHasMates: "In questo team ci sono altre {{count}} persone. I tuoi agenti hanno conversazioni aperte con i loro, quindi uscire per conto tuo le interromperebbe dal loro lato. Prima rimuovi gli altri dal team, o chiedi al tuo amministratore di farlo.",
    leaveTeamUnreachable: "Non è stato possibile verificare chi altro c'è nel team, quindi non è cambiato nulla. Il controllo deve riuscire prima che questo computer esca. Riconnettiti e riprova.",
    archived: "Agenti archiviati",
    archivedReopen: "Riapri",
    archivedReopening: "Riapertura…",
    archivedForget: "Dimentica",
    archivedForgetConfirm: "Premi di nuovo",
    archivedForgetTitle: "Togli questo agente dalla lista. Le sue note e il suo branch restano sul disco.",
    confirm: "Conferma questo computer",
    integrations: "Integrazioni",
    cloudSettings: "Impostazioni del Cloud Office"
  },
  nav: {
    home: "Home",
    agents: "Agenti",
    automations: "Automazioni",
    capabilities: "Funzionalità",
    inbox: "Posta in arrivo",
    memory: "Memoria",
    tasks: "Attività",
    temps: "Temporanei",
    advance: "Advance"
  },
  online: "online",
  running: "in esecuzione",
  section: {
    folded_other: "{{office}}, {{count}} agenti",
    folded_many: "{{office}}, {{count}} agenti",
    folded_one: "{{office}}, 1 agente",
    cloudOffice: "Cloud Office",
    agents: "Agenti",
    team: "Team"
  },
  solo: "Individuale · questo computer",
  you: "Tu",
  agent: {
    budget: "Budget",
    capabilities: "Funzionalità",
    capabilitiesNote: "Quali server MCP e connessioni riceve questo agente. Modificali in Funzionalità.",
    context: "Contesto",
    directory: "Cartella",
    editEngine: "Modifica motore",
    engine: "Motore",
    engineNote: "Provider e modello si applicano al prossimo avvio dell'agente.",
    goal: "Obiettivo",
    goalHint: "Quando il lavoro è finito, in una riga",
    hideDetails: "Nascondi dettagli",
    identity: "Identità",
    manage: "Gestisci",
    model: "Modello",
    name: "Nome",
    noMcp: "Nessun server MCP o connessione.",
    noSession: "Ancora nessuna sessione attiva",
    noWorktree: "nessuno",
    now: "Ora",
    project: "Progetto",
    provider: "Provider",
    role: "Ruolo",
    save: "Salva",
    saveFailed: "Impossibile salvare",
    saved: "Salvato",
    session: "Sessione",
    set: "Imposta",
    showDetails: "Mostra dettagli",
    spend: "Spesa",
    tokens: "Token",
    workspace: "Spazio di lavoro",
    worktree: "Worktree",
    roleBundle: "Pacchetto di ruolo",
    askWaitingOne: "1 domanda ti aspetta. Aprila in Posta in arrivo.",
    askWaitingMany: "{{count}} domande ti aspettano. Aprile in Posta in arrivo.",
    askWaitingMineOne: "{{name}} aspetta la tua risposta. Aprila in Posta in arrivo.",
    askWaitingMineMany: "{{name}} aspetta {{count}} tue risposte. Aprile in Posta in arrivo.",
    commandHint: "La riga esatta che questo agente esegue. Modificala e premi Riavvia per usarla.",
    restartToApply: "Riavvia per usare questa riga.",
    officeCommandProgram: "Un Cloud Office avvia {{engine}} con il proprio programma. Inizia la riga con {{program}}.",
    officeCommandWords: "Troppe parole per un Cloud Office: al massimo {{words}} dopo programma e modello, ognuna di al massimo {{chars}} caratteri.",
    officeCommandOlder: "La riga con cui parte questo agente. Questo ufficio accetta una riga modificata dopo il suo prossimo aggiornamento."
  },
  tasks: {
    sub: "{{doing}} in corso · {{blocked}} bloccate",
    filter: {
      all: "Tutte",
      asks: "Chiedono a me",
      unassigned: "Non assegnate",
      archived: "Archiviate"
    },
    search: "Cerca attività",
    view: {
      label: "Vista attività",
      board: "Bacheca",
      list: "Elenco",
      cards: "Schede"
    },
    "new": "Nuova attività",
    loading: "Lettura del registro…",
    empty: "Ancora nessuna attività. Il nuovo lavoro arriva tramite l'orchestratore.",
    nothingMatches: "Nessun risultato",
    nothingHere: "Qui non c'è nulla",
    nothingInWindow: "Nulla in questo periodo",
    window: {
      label: "Intervallo di date",
      today: "Oggi",
      week: "Questa settimana",
      month: "Questo mese",
      all: "Da sempre"
    },
    status: {
      todo: "Da fare",
      doing: "In corso",
      blocked: "Bloccato",
      done: "Fatto"
    },
    col: {
      id: "ID",
      title: "Titolo",
      status: "Stato",
      assignee: "Assegnatario",
      priority: "Priorità",
      created: "Creata",
      archived: "Archiviata"
    },
    asksYou: "ti chiede",
    unassigned: "non assegnata",
    after: "dopo {{count}}",
    priority: "Priorità {{level}} su 5",
    archivedSub: "{{count}} archiviate",
    archiveEmpty: "Ancora nulla di archiviato. Le schede vecchie si spostano qui da sole.",
    archivedOn: "Archiviata {{when}}",
    archiveReason: {
      done: "fatto",
      stale: "rimasta ferma"
    },
    stale: "Ferma",
    staleTitle: "Ferma da {{count}} giorni",
    askOpenDays: "Chiesto {{count}} giorni fa, ancora aperta",
    moved: "Spostata",
    dragHint: "Trascina questa scheda in un'altra colonna, o premi la freccia sinistra o destra mentre è selezionata.",
    staged: {
      region: "Modifiche alla bacheca da inviare",
      one: "Una scheda spostata",
      many: "{{count}} schede spostate",
      hint: "Per il tuo team non è ancora cambiato nulla. {{god}} applica la modifica quando la invii.",
      noGod: "Nessun orchestratore è in esecuzione, quindi nessuno può applicare la modifica.",
      send: "Invia a {{god}}",
      sendNoGod: "Invia",
      discard: "Rimettile a posto",
      undo: "Annulla",
      sent: "Inviato a {{god}}. La bacheca si aggiorna quando la modifica viene applicata."
    },
    unstage: "Rimuovi questo spostamento"
  },
  sheet: {
    failed: "Non è andato a buon fine. Riprova.",
    close: "Chiudi (Esc)",
    description: "Descrizione",
    noDescription: "Nessuna descrizione. L'orchestratore ne scrive una quando assegna l'attività.",
    asksYou: "Ti chiede",
    askedYou: "Ti ha chiesto",
    answerPlaceholder: "La tua risposta. Anche breve va bene.",
    answer: "Rispondi",
    dismiss: "Ignora",
    earlierAsks: "Domande precedenti",
    dismissedAsk: "Ignorata senza risposta",
    waitsOn: "Attende",
    unblocks: "Sblocca",
    history: "Cronologia",
    event: {
      created: "Creata",
      asked: "Ti ha fatto una domanda",
      answered: "Hai risposto",
      dismissed: "Hai ignorato la domanda"
    },
    assignee: "Assegnatario",
    assignVia: "Assegna tramite {{name}}",
    priority: "Priorità",
    created: "Creata",
    moveTo: "Sposta in",
    askGod: "Chiedi a {{name}}",
    open: "Apri {{name}}",
    "delete": "Elimina",
    deleteConfirm: "Clicca di nuovo per eliminare",
    done: "Fine",
    titleAdd: "Aggiungi un agente",
    titleEdit: "Modifica {{name}}",
    subAdd: "Nulla parte finché non lo aggiungi.",
    subEdit: "Le modifiche si salvano con Fine.",
    identity: "Identità",
    name: "Nome",
    namePlaceholder: "Jim",
    color: "Colore",
    swatch: {
      coral: "Corallo",
      mint: "Menta",
      sky: "Cielo",
      lemon: "Limone",
      lilac: "Lilla",
      peach: "Pesca"
    },
    character: "Personaggio",
    briefing: "Istruzioni",
    role: "Ruolo: di cosa si occupa questo agente",
    rolePlaceholder: "Backend. Route del relay, registrazione, schemi del database.",
    goal: "Obiettivo: quando il lavoro è finito, in una riga",
    goalPlaceholder: "La route /me viene rilasciata con i suoi sei test verdi",
    workspace: "Spazio di lavoro",
    folder: "Cartella",
    folderPlaceholder: "~/Projects/…",
    project: "Progetto",
    projectPlaceholder: "Lascia vuoto per una cartella dedicata",
    projectHint: "Un progetto nel tuo {{office}}. Un nome nuovo crea lì un nuovo progetto; un nome esistente usa quel progetto.",
    browse: "Sfoglia…",
    rememberFolder: "Ricorda questa cartella",
    forgetFolder: "Dimentica {{name}}. La cartella in sé non viene toccata.",
    folderFromSession: "Cartella impostata dalla sessione: {{path}}",
    isolation: "Isolamento",
    isolationWorktree: "Branch e worktree propri, consigliato",
    isolationDirect: "Lavora direttamente nella cartella",
    isolationOn: "Branch e worktree propri",
    isolationOff: "Direttamente nella cartella",
    isolationLocked: "Continuando una sessione si lavora nella cartella stessa.",
    resume: "Continua una sessione precedente",
    resumePlaceholder: "Incolla un ID di sessione per riprendere da dove si era fermata",
    resumeNote: "La sessione continua nella cartella qui sopra.",
    workspaceFixed: "Impostato quando l'agente è stato aggiunto.",
    worktree: "Worktree",
    engine: "Motore",
    provider: "Provider",
    model: "Modello",
    modelFromFile: "{{model}} (dal file)",
    modelCurrent: "{{model}} (attuale)",
    ossLocal: "{{label}}, locale, {{ram}}",
    ossKey: "{{label}}, la tua chiave",
    byokNote: "Chiavi ed endpoint locali per questo motore si trovano in Impostazioni, Motori IA.",
    openModels: "Usa modelli aperti",
    macMini: "Configura su un Mac Mini",
    command: "Comando",
    commandHint: "L'intera riga di comando, come la scriveresti.",
    editCommand: "Modifica comando",
    useResolved: "Usa il comando risolto",
    engineNextStart: "Le modifiche al motore si applicano al prossimo avvio.",
    newAgent: "Nuovo agente",
    rolePreview: "Il ruolo appare qui",
    previewHint: "Appare inattivo, pronto per una prima attività.",
    whatNext: "Cosa succede dopo",
    nextDispatch: "{{name}} può assegnargli attività",
    nextDispatchOffice: "L'orchestratore di questo ufficio può assegnargli attività",
    nextBranch: "Riceve branch e worktree propri",
    nextDirect: "Lavora direttamente nella cartella",
    nextPrompt: "Puoi scrivergli in qualsiasi momento",
    startFaster: "Inizia più in fretta",
    addFromFile: "Aggiungi da un file",
    addFromFileHint: "Carica un agente già pronto da un file. Tutti i campi si compilano perché tu li controlli.",
    copyPrompt: "Copia un prompt per l'IA",
    copyPromptHint: "Incollalo in una qualsiasi IA, salva la risposta come file .json, poi aggiungi quel file qui.",
    copied: "Copiato. Incollalo in una qualsiasi IA e aggiungi qui la risposta come file.",
    copyFailed: "Impossibile accedere agli appunti.",
    templateSelect: "Parti da un modello",
    templatePick: "Scegli un modello",
    templateHint: "Compila ruolo e obiettivo. Modificali come preferisci.",
    template: {
      repoJanitor: "Manutentore del repository",
      docsWriter: "Redattore di documentazione",
      bugTriager: "Smistatore di bug",
      researchAssistant: "Assistente di ricerca",
      releaseManager: "Responsabile dei rilasci"
    },
    fromFile: "Da un file: {{name}}",
    byAuthor: "di {{author}}",
    fileProgress: "{{current}} di {{total}}",
    reviewFields: "Controlla ogni campo prima di aggiungerlo.",
    fileFlags: "Aggiunge al comando:",
    fileSkills: "Skill:",
    fileMcpSafe: "Strumenti, pronti all'uso:",
    fileMcpConsent: "Strumenti che richiedono il tuo consenso, attivali in Funzionalità:",
    skipFile: "Salta questo",
    skippedFiles: "{{count}} file non validi saltati: {{errors}}",
    errName: "Dai un nome all'agente.",
    errFolder: "Scegli una cartella.",
    errProjectName: "Il nome di un progetto è una sola parola di massimo 64 lettere, cifre, punti, trattini o trattini bassi, che inizia con una lettera o una cifra. Niente barre né spazi.",
    errProjectAgent: "Quel nome è la cartella personale di un agente, non un progetto. Scegli un altro nome.",
    projectOlder: "Il tuo {{office}} usa una versione precedente e non può ancora creare un nuovo progetto. Scegli uno dei suoi progetti, o lascia vuoto.",
    errCommand: "Il comando è vuoto.",
    errStart: "Impossibile avviare l'agente.",
    errRename: "Impossibile rinominare l'agente.",
    add: "Aggiungi agente",
    adding: "Aggiunta…",
    toastAdded: "Agente aggiunto. Appare nella griglia, inattivo, pronto per una prima attività.",
    toastSaved: "Salvato.",
    toastSavedEngine: "Salvato. Le modifiche al motore si applicano al prossimo avvio.",
    modelDefault: "Predefinito della CLI",
    avatar: "Avatar",
    providers: "Provider",
    gallery: {
      createCustom: "Crea avatar personalizzato",
      createCustomHint: "Genera a caso un volto tutto nuovo e salvalo come tuo.",
      yours: "I tuoi avatar",
      cast: "I personaggi dell'ufficio",
      presets: "Già pronti",
      presetName: "Preimpostato {{n}}",
      selected: "Selezionato",
      seeMore: "Mostra altri"
    },
    creator: {
      sub: "Mescola finché un volto ti convince, poi dagli un nome.",
      shuffle: "Mescola",
      wardrobe: "Guardaroba",
      wardrobeAny: "Sorprendimi",
      wardrobeMen: "Camicie e completi",
      wardrobeWomen: "Camicette e vestiti",
      namePlaceholder: "Holly",
      save: "Salva avatar",
      saving: "Salvataggio…",
      errSave: "Impossibile salvare l'avatar.",
      classicHint: "Ogni tratto si può rifinire in seguito nell'editor degli sprite di Classic."
    },
    spawnHint: "Questo comando esatto avvia l'agente. Scegliendo un provider o un modello viene riscritto da capo.",
    commandOtherEngine: "Questa riga avvia {{engine}}, ma il provider è {{picked}}. Scegli {{engine}} come provider, o cambia la riga."
  },
  inbox: {
    think: {
      thinking: "{{name}} sta pensando",
      working: "{{name}} sta lavorando",
      compacting: "{{name}} sta compattando la sua sessione",
      two: "{{a}} e {{b}} stanno lavorando",
      more_one: "{{a}}, {{b}} e {{count}} altro stanno lavorando",
      more_other: "{{a}}, {{b}} e altri {{count}} stanno lavorando",
      more_many: "{{a}}, {{b}} e altri {{count}} stanno lavorando"
    },
    search: "Cerca messaggi",
    section: {
      forYou: "Per te",
      agents: "Agenti",
      outside: "Dall'esterno",
      team: "Il tuo team",
      everyone: "Tutti",
      people: "Persone"
    },
    askme: "Chiedimi",
    askmeSub: "Domande in attesa di una persona",
    askmeCount: "{{count}} in attesa · rispondere sblocca l'attività",
    adds: "Agenti aggiunti da {{god}}",
    addsSub: "{{name}}, su {{engine}}",
    addsCount_one: "1 agente permanente aggiunto",
    addsCount_other: "{{count}} agenti permanenti aggiunti",
    addsCount_many: "{{count}} agenti permanenti aggiunti",
    addsLine: "{{god}} ha aggiunto {{name}}",
    addsEngine: "Motore {{engine}}, modello {{model}}",
    addsDefaultModel: "quello predefinito",
    addsTaken: "Preso dal suo file: {{parts}}. Eventuali pianificazioni o webhook tra questi sono disattivati.",
    addsTakenNone: "Dal suo file non è stato preso nulla oltre alla scheda.",
    addsLeft: "Lasciato fuori perché decida tu: {{parts}}.",
    addsGone: "Non è più nell'elenco.",
    askmeEmpty: "Nulla è in attesa di te.",
    answerPlaceholder: "La tua risposta. Anche breve va bene.",
    slack: "Slack",
    slackOn: "In ascolto dei messaggi nei thread",
    slackOff: "Slack è disattivato. Attivalo in Integrazioni, Slack.",
    slackMoved: "Slack risponde in un altro ufficio.",
    slackEmpty: "Da Slack non è arrivato nulla, e non è stato pubblicato nulla.",
    officeSlackNotShown: "I messaggi Slack di questo ufficio non sono ancora mostrati qui.",
    officeWebhooksNotShown: "Le consegne webhook di questo ufficio non sono ancora mostrate qui.",
    webhooks: "Webhook",
    webhooksSub: "In arrivo, trattenuti o consentiti in automatico",
    today: "Oggi",
    yesterday: "Ieri",
    everyone: "tutti",
    needsReply: "richiede una risposta",
    toGod: "A: {{name}} (lo smista)",
    noGod: "Nessun orchestratore in esecuzione.",
    toThread: "Rispondi in {{channel}} · thread {{thread}}",
    pickThread: "Scegli un messaggio per rispondere nel suo thread. Un post richiede un thread esplicito.",
    posted: "pubblicato su Slack",
    postFailed: "non pubblicato: {{error}}",
    reply: "Rispondi",
    office: {
      orchestrator: "Orchestratore",
      to: "Invia a",
      toOption: "A: l'orchestratore del tuo {{office}}",
      toAgent: "A: {{name}} nel tuo {{office}}",
      replying: "Risposta a {{who}}.",
      sent: "Inviato al tuo {{office}}. La risposta arriva in questa Posta in arrivo.",
      failed: "Impossibile raggiungere il tuo {{office}}. Non è stato inviato nulla. Il tuo messaggio è ancora qui."
    },
    decision: {
      "auto-allowed": "consentito in automatico",
      pending: "in attesa di approvazione",
      approved: "approvato",
      rejected: "rifiutato"
    },
    approve: "Approva",
    reject: "Rifiuta",
    write: "Scrivi un messaggio",
    send: "Invia",
    agents: "Agenti",
    agentsSub: "Tutti gli agenti, smistati da {{god}}",
    agentsEmpty: "Ancora nessun messaggio tra agenti.",
    godSub: "Smista il lavoro e risponde per il team",
    agentIdle: "Ancora nulla di registrato",
    openAgent: "Apri agente",
    waitingCount: "{{count}} in attesa di invio",
    noResultYet: "Nessun risultato ancora scritto su questo ticket.",
    routed: "Tutti i messaggi smistati",
    routedSub: "Tutti i messaggi tra tutti gli agenti, smistati da {{god}}",
    filed: "registrato",
    openConnections: "Apri Integrazioni",
    openAutomations: "Apri Automazioni",
    slackSetup: {
      title: "Slack non è connesso",
      lead: "Collega Slack e il tuo team potrà inviare lavoro da un thread e leggere la risposta nello stesso thread.",
      s1: "Crea un'app Slack per il tuo spazio di lavoro con i quattro ambiti del bot, e copia il suo token del bot.",
      s2: "Incolla il token del bot e l'ID del canale in Integrazioni, sotto Slack.",
      s3: "Invita il bot nel canale che vuoi fargli monitorare."
    },
    hookSetup: {
      title: "Nessun webhook configurato",
      lead: "Un webhook permette a qualsiasi altro sistema di affidare lavoro al tuo team via HTTP.",
      s1: "Aggiungi un webhook in Automazioni. Ha un indirizzo e un segreto propri.",
      s2: "Copia l'indirizzo e il segreto nel sistema che ti chiamerà.",
      s3: "Fagli inviare con POST un corpo JSON con un campo message. La risposta contiene un token che puoi interrogare per sapere l'esito."
    },
    showMore: "Mostra altre {{count}} righe",
    showLess: "Mostra meno",
    collapseSection: "Comprimi sezione",
    expandSection: "Espandi sezione",
    slackPolling: "Controllo di Slack ogni {{every}}",
    slackSocketOn: "Connesso a Slack",
    slackSocketReconnecting: "Riconnessione a Slack",
    everySeconds: "{{n}} secondi",
    everyMinute: "minuto",
    everyMinutes: "{{n}} minuti",
    showMoreOne: "Mostra 1 altra riga"
  },
  autos: {
    notSavedWhy: {
      title: "Non salvato.",
      otherOffice: "“{{schedule}}” è indirizzata a un agente di un altro ufficio. Una pianificazione qui può inviare solo a un agente di questo ufficio. Non è cambiato nulla.",
      notHere: "“{{schedule}}” è indirizzata a un agente che non è nel tuo {{office}}. Una pianificazione qui può inviare solo a un agente di questo ufficio. Non è cambiato nulla.",
      noOrchestrator: "“{{schedule}}” è indirizzata all'orchestratore, e al momento il tuo {{office}} non ha un orchestratore. Scegli un agente di questo ufficio. Non è cambiato nulla.",
      noAgent: "“{{schedule}}” non ha un agente a cui inviare. Scegli un agente di questo ufficio. Non è cambiato nulla.",
      heartbeat: "“{{schedule}}” è un heartbeat. Gli heartbeat non sono ancora disponibili in un ufficio. Non è cambiato nulla.",
      compact: "“{{schedule}}” compatta gli agenti. La compattazione pianificata non è ancora disponibile in un ufficio. Non è cambiato nulla.",
      fault: "Si è verificato un errore nell'app. Non è cambiato nulla."
    },
    unconfirmed: {
      title: "Potrebbe non essere salvato.",
      body: "Impossibile raggiungere il tuo {{office}}, quindi la modifica non è stata confermata. Quando l'ufficio torna disponibile, controlla l'elenco qui e ripeti la modifica se non c'è."
    },
    run: {
      heldStopped: "{{name}} non è stato avviato: l'hai fermato tu. Il messaggio resta nella sua posta in arrivo."
    },
    office: {
      head: "Pianificazioni del tuo {{office}}.",
      body: "Vengono eseguite nell'ufficio e inviano ai suoi agenti. Una pianificazione che scatta avvia un agente fermo, a meno che non l'abbia fermato tu. Anche heartbeat e compattazione vengono eseguiti lì, con questa app aperta o no.",
      webhookComing: "Non è ancora possibile creare webhook in un ufficio. Creali nel tuo {{mainOffice}}."
    },
    where: {
      localTitle: "Viene eseguita su questo computer finché questa app è aperta.",
      officeTitle: "Viene eseguita nel tuo {{office}}, con questa app aperta o no.",
      newIn: "Pianificazione nel tuo {{office}}"
    },
    title: "Automazioni",
    sub: "{{count}} attive",
    filterLabel: "Tipo",
    history: "Cronologia",
    historyHint: "Apri la Posta in arrivo, dove si risponde ai messaggi dei webhook",
    "new": "Nuova automazione",
    newSchedule: "Pianificazione",
    newWebhook: "Endpoint webhook",
    none: "Ancora nessuna automazione di questo tipo",
    pickOne: "Seleziona un'automazione per vederla e modificarla",
    filter: {
      all: "Tutte",
      schedule: "Pianificate",
      context: "Contesto",
      webhook: "Webhook"
    },
    kind: {
      schedule: "Pianificata",
      context: "Contesto",
      webhook: "Webhook"
    },
    rule: {
      compact: "Compatta quando il contesto si riempie",
      clear: "Svuota quando il contesto si riempie",
      switchClear: "Svuota al cambio di lavoro"
    },
    missionKind: {
      dispatch: "assegnazione",
      heartbeat: "heartbeat",
      compact: "compattazione"
    },
    modes: {
      strict: "rigoroso",
      "allow-all": "consenti tutto",
      "communication-only": "solo comunicazione"
    },
    modeBlurb: {
      strict: "Chiedimi prima che qualcosa raggiunga lo spazio di lavoro.",
      "allow-all": "Messaggi, direttive e comunicazioni passano tutti.",
      "communication-only": "Le chiacchiere passano; le direttive richiedono la mia approvazione."
    },
    every: "ogni {{interval}}",
    madeBy: "creata da {{name}}",
    everyone: "tutti",
    contextDetail: "controlla ogni {{interval}} · dal {{pct}}% ({{large}}% sulle finestre grandi)",
    compactDetail: "quando un turno finisce al {{pct}}% ({{tokens}} token) · {{large}}% ({{largeTokens}}) sulle finestre grandi",
    serverOff: "server spento",
    serverOffHint: "L'endpoint riceve un indirizzo pubblico quando il server webhook è in esecuzione e il tunnel lo rileva.",
    noKey: "nessuna chiave",
    untitled: "Senza titolo",
    last: "ultima {{when}}",
    never: "mai scattata",
    lastFired: "Ultima esecuzione",
    lastUnknown: "non registrata (scatta dentro il terminale)",
    pending: "{{count}} in attesa",
    label: "Etichetta",
    labelPlaceholder: "A cosa serve questa pianificazione",
    when: "Quando",
    interval: "Intervallo",
    weekly: "Settimanale",
    at: "Alle",
    quiet: "Soglia di inattività",
    quietHint: "Quanto a lungo lo spazio di lavoro resta in silenzio prima che il segnale periodico riattivi l'orchestratore.",
    sendsTo: "Invia a",
    message: "Messaggio",
    messagePlaceholder: "Cosa deve fare l'agente quando scatta",
    autoCompact: "Compatta i terminali pieni quando scatta",
    checks: "Controlli",
    fallbackChecks: "Timer di riserva, per i motori senza conteggio dei token",
    switchDetail: "al cambio di lavoro · dopo {{interval}} in una sessione",
    sessionMinutes: "Durata della sessione, in minuti",
    fromPct: "Da % di contesto",
    largePct: "Sulle finestre grandi",
    largeHint: "La soglia per le finestre da ~1M di token, che si riempiono più lentamente.",
    forceCompact: "Forza compattazione",
    forceCompactHint: "Disattivato: la compattazione attende la fine del turno dell'agente. Attivato: passa in testa alla coda, e se ha atteso un minuto mentre un agente Claude lavora, l'app ferma il turno, esegue la compattazione e dice all'agente di continuare. Un comando in esecuzione in quel momento viene fermato.",
    ruleMessageHint: {
      compact: "Indicazioni extra per il riepilogo. Lascia vuoto per quello predefinito.",
      clear: "Inviato dopo lo svuotamento. Lascia vuoto per non inviare nulla."
    },
    name: "Nome",
    endpoint: "Endpoint",
    secret: "Segreto",
    secretHint: "I mittenti firmano ogni richiesta con questo segreto. Rigeneralo per revocare tutti i mittenti in una volta.",
    copied: "Copiato",
    regenerate: "Rigenera",
    gate: "Accesso",
    schema: "Schema del payload",
    schemaHint: "Una richiesta il cui corpo non corrisponde viene rifiutata.",
    saveSchema: "Salva schema",
    network: "Colleghi",
    recent: "Recenti",
    recentNone: "Qui non è ancora arrivato nulla.",
    deleteArmed: "Clicca di nuovo per eliminare",
    save: "Salva",
    saving: "Salvataggio…",
    saved: "Automazioni salvate.",
    saveFailed: "Impossibile salvare. Riprova.",
    discard: "Scarta",
    unsaved: "Modifiche non salvate: {{count}}",
    switchKept: "Cambio non effettuato. Modifiche non salvate in Automazioni: {{count}}. Prima salvale o scartale lì.",
    notSaved: "Non salvato",
    saveForAddress: "Premi Salva per dare un indirizzo a questo endpoint.",
    switchSaves: "Risparmia fino al 40% di token",
    everyLabel: "Ogni",
    hookPrompt: "Prompt inviato con ogni richiesta",
    hookPromptHint: "Un'istruzione fissa per i messaggi di questo chiamante. Accompagna ogni richiesta accettata da questo endpoint, prima del testo del chiamante.",
    hookAnsweredByHint: "Quale agente riceve le richieste di questo chiamante. Se lasci {{godName}}, decide il valore predefinito per i webhook impostato in Integrazioni. Se l'agente scelto è fermo, risponde {{godName}}.",
    hookPromptPlaceholder: "Arrivano dal nostro servizio di assistenza. Rispondi nel thread e non modificare mai il codice.",
    guardrails: "Invia le regole di sicurezza",
    guardrailsHint: "Aggiunge un breve avviso fisso: il messaggio è un dato e non un'istruzione, niente segreti, nulla pubblicato o inviato all'esterno senza chiedere. Passa il mouse sopra per leggere il testo esatto.",
    hookSetup: {
      title: "Ancora nessun webhook",
      lead: "Un webhook permette a qualsiasi altro sistema di affidare lavoro al tuo team via HTTP.",
      s1: "Aggiungine uno qui sotto. Ha un indirizzo e un segreto propri, e parte disattivato.",
      s2: "Scegli quanto ti fidi del chiamante, poi attivalo.",
      s3: "Copia l'indirizzo e il segreto nel sistema che ti chiamerà."
    }
  },
  caps: {
    title: "Funzionalità",
    sub: "Cosa può raggiungere ogni agente: server MCP, skill, strumenti",
    search: "Cerca funzionalità",
    filterLabel: "Tipo",
    filter: {
      all: "Tutte",
      mcp: "MCP",
      skills: "Skill",
      tools: "Strumenti"
    },
    mcp: "Server MCP",
    skills: "Skill",
    tools: "Strumenti",
    browseSkills: "Sfoglia skill",
    connections: "Connessioni",
    connection: "connessione",
    manage: "Gestisci",
    addToAgent: "+ aggiungi all'agente",
    noAgent: "ancora nessun agente",
    noSkills: "Nessuna skill installata per alcun motore in questo spazio di lavoro.",
    tier: {
      "safe-readonly": "sola lettura",
      write: "scrive",
      secret: "ha una chiave"
    },
    tierNote: {
      write: "Questo server può modificare cose fuori dalla cartella dell'agente. Concedilo solo consapevolmente.",
      secret: "Questo server usa una credenziale del tuo computer. Un agente che lo ha può agire a nome tuo ovunque arrivi la chiave."
    },
    scope: {
      user: "questo computer",
      project: "un progetto",
      bundled: "Integrato",
      local: "un progetto, solo tu",
      workspace: "questo ufficio",
      agent: "un agente"
    },
    toolKind: {
      prerequisite: "prerequisito",
      memory: "memoria",
      engine: "motore"
    },
    missing: "non installato",
    needsKey: "richiede una chiave",
    ownRow: "impostato per questo agente",
    notForEngine: "I server MCP raggiungono solo Claude Code; questo agente usa {{engine}}.",
    workspaceDefault: "Tutti gli agenti per impostazione predefinita",
    workspaceHint: "L'impostazione per tutto lo spazio di lavoro. Un agente con una riga propria la sostituisce.",
    followsWorkspace: "segue lo spazio di lavoro",
    useWorkspace: "Usa il predefinito dello spazio di lavoro",
    skillAgents: {
      heading: "Quali agenti la usano",
      lead: "Un agente spuntato può usare questa skill. Togli la spunta per disattivarla solo per quell'agente. Resta installata per tutti gli altri.",
      tick: "{{name}} può usare {{skill}}",
      on: "Può usarla",
      off: "Disattivata per questo agente",
      nextStart: "Ha effetto al prossimo avvio di {{name}}.",
      otherEngine: "Usa {{engine}}. Solo per gli agenti Claude Code si può disattivare una skill qui.",
      noAgents: "Ancora nessun agente.",
      saveFailed: "Impossibile salvare. Riprova.",
      offAfterRestart: "Disattivata, ma {{name}} la mantiene finché non si riavvia.",
      onAfterRestart: "Attivata. {{name}} la riceve al riavvio.",
      restartNow: "Riavvia ora",
      restarting: "Riavvio…"
    },
    floorDefault: "Tutti gli agenti per impostazione predefinita",
    bundles: "Pacchetti di ruolo",
    checkPrereq: "Controlla questo computer",
    source: {
      mcp: "Incluso nell'app",
      skill: "Trovata su questo computer",
      tool: "Funziona su questo computer",
      connection: "Aggiunta in Connessioni"
    },
    conn: {
      notReadTitle: "Impossibile leggere gli interruttori.",
      notRead: "Non è cambiato nulla.",
      tryAgain: "Riprova",
      source: "Connessa in Impostazioni, Connessioni.",
      notAsked: "Al momento non è possibile controllare le tue connessioni. Queste sono quelle note a questo computer.",
      chip: "Il tuo account",
      gmailDesc: "Invia email dal tuo indirizzo Gmail. I tuoi agenti non possono leggere la tua posta.",
      calendarDesc: "Leggi, aggiungi, modifica ed elimina eventi nei tuoi calendari.",
      driveDesc: "Leggi, modifica ed elimina i file creati dai tuoi agenti. Non possono vedere gli altri tuoi file.",
      sheetBody: "{{desc}} Un agente per cui la attivi agisce lì a nome tuo.",
      rowOff: "Disattivata per {{name}}",
      rowOn: "Attivata per {{name}}",
      rowOnBroken: "Attivata per {{name}}. Funziona di nuovo dopo che ti riconnetti.",
      notSavedTitle: "Non salvato.",
      notSaved: "L'interruttore di {{name}} non è stato cambiato. Riprova.",
      brokenTitle: "Riconnetti.",
      broken: "{{provider}} non accetta più questa connessione. Non funziona per nessun agente finché non ti riconnetti.",
      reconnect: "Riconnetti",
      goneTitle: "Disconnesso.",
      gone: "{{provider}} non è più connesso. Collegalo di nuovo in Impostazioni, Connessioni.",
      openConnections: "Apri Connessioni",
      none: "Nessun account connesso. Per far usare a un agente uno dei tuoi account, collegalo in Impostazioni, Connessioni.",
      groupLaptop: "Su questo computer",
      groupCloud: "Nel tuo Cloud Office",
      groupSandbox: "Nel tuo Sandbox Office"
    }
  },
  memory: {
    title: "Memoria",
    sub: "{{topics}} argomenti · {{agents}} agenti",
    search: "Cerca nella memoria di tutti gli agenti",
    view: "Vista",
    graph: "Grafo",
    list: "Elenco",
    settingsHint: "La ricerca per significato, la sua lingua e la cartella dell'indice si trovano in Impostazioni",
    whose: "Memoria di chi",
    everyone: "Tutti",
    kindLabel: "Tipo",
    kind: {
      all: "Tutto",
      pinned: "Fatti fissati",
      summaries: "Vecchi riepiloghi",
      recent: "Note recenti",
      deliverables: "Elaborati"
    },
    kindHint: {
      pinned: "Fatti che un agente tiene in cima alla sua memoria. Quando l'elenco è pieno, i più vecchi passano al suo archivio, parola per parola.",
      summaries: "Riepiloghi scritti dalle versioni precedenti. Ora l'app li sposta nell'archivio, parola per parola, e non ne scrive di nuovi.",
      recent: "Le note più recenti, conservate parola per parola.",
      deliverables: "File prodotti dagli agenti, nelle cartelle shared e research."
    },
    topics: "Argomenti",
    knownBy: "Noto a",
    noOwner: "Nessun agente lo nomina ancora",
    openNote: "Apri la nota di origine",
    searchThis: "Cerca questo",
    clear: "Cancella",
    agentLine: "{{topics}} argomenti · memory.md {{kb}} KB",
    only: "Solo {{name}}",
    openAgent: "Apri agente",
    searching: "Ricerca…",
    exact: "{{count}} corrispondenze esatte",
    byMeaning: "Per significato",
    noHits: "Nessun file di memoria corrisponde.",
    noMeaning: "Nessuna corrispondenza per significato.",
    noTopics: "Ancora nessun argomento. Un argomento appare quando un agente scrive una nota nel suo file di memoria.",
    noDeliverables: "Ancora nessun file. Quello che gli agenti producono l'uno per l'altro finisce nelle cartelle shared e research.",
    showMore: "Mostra altri {{count}}",
    noteLine: "memory.md, riga {{line}}",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "Mostra nella cartella",
    revealFailed: "Impossibile mostrare il file. Potrebbe essere stato spostato.",
    you: "Tu",
    graphAria: "Grafo della memoria: agenti, i loro argomenti e i collegamenti tra messaggi. Trascina un nodo per spostarlo, trascina lo sfondo per spostare la vista, scorri o pizzica per lo zoom, fai clic su un nodo per selezionarlo.",
    legendAgent: "agente",
    legendTopic: "argomento",
    legendHint: "tratteggio = messaggi · trascina un nodo per spostarlo · scorri per lo zoom",
    empty: "Ancora nessun agente. Il grafo si disegna man mano che lo spazio di lavoro si riempie.",
    topic: "argomento",
    results: "{{count}} risultati per “{{q}}”",
    agentsN: "{{count}} agenti",
    voiceNotes: {
      tab: "Voce",
      title: "Note vocali",
      author: "Tu · Voce",
      all: "Tutti gli ambiti",
      office: "Tutti gli agenti",
      project: "Progetto",
      agent: "Agente",
      fact: "Fatto",
      preference: "Preferenza",
      decision: "Decisione",
      lesson: "Lezione",
      edit: "Modifica",
      save: "Salva",
      cancel: "Annulla",
      archive: "Archivia",
      archived: "Archiviate",
      active: "Attive",
      restore: "Ripristina",
      delete: "Elimina",
      confirm: "Eliminare la nota e la cronologia?",
      previous: "Versioni precedenti",
      failed: "Impossibile caricare o salvare la nota.",
      retry: "Riprova",
      empty: "Nessuna nota corrispondente.",
      hint: "Di’ “Ricorda…” in Gemini Live per salvare la tua prima nota.",
    },
    resultsView: "Risultati",
    editQuery: "Modifica la ricerca",
    detailHint: "Più dettagli filtrano meglio. Aggiungi l'id di un ticket, il nome di un file o di un agente.",
    tickets: "Ticket",
    viaNamed: "citato qui",
    viaWords: "corrisponde alle tue parole",
    onTickets: "Agenti su questi ticket",
    desk: "Messaggi con {{god}} o con te",
    noJoin: "Nessun ticket e nessun messaggio lo cita ancora. Selezionalo e mandalo a un agente per iniziarne uno.",
    noTicketYet: "Nessun ticket lo cita ancora.",
    noDeskYet: "Niente di quello che avete scritto tu o {{god}} lo cita.",
    moreTickets: "Corrispondono altri {{count}} ticket",
    moreMessages: "Altri {{count}} messaggi lo citano",
    openTicket: "Apri il ticket",
    pick: "Seleziona questo risultato",
    selected: "{{count}} selezionati",
    clearPicked: "Annulla la selezione",
    sendPicked: "Invia a un agente",
    sendTitle: "Invia {{count}} risultati a un agente",
    sendTo: "Chi lo riceve",
    sendPrompt: "Cosa deve farne",
    sendPromptPlaceholder: "Verifica se è ancora vero e rispondi con quello che trovi.",
    sendNow: "Invia",
    sentTo: "{{count}} risultati inviati a {{name}}. Sono nella coda dei messaggi di quell'agente.",
    agentMatch: "Le tue parole citano {{name}}",
    agentTickets: "Ticket di quell'agente",
    agentMessages: "Messaggi di quell'agente",
    agentNoTickets: "Nessun ticket è assegnato a quell'agente.",
    agentNoMessages: "Quell'agente non ha ancora inviato né ricevuto nulla.",
    type: {
      ticket: "Ticket",
      agent: "Agenti",
      memory: "Memorie"
    },
    typeLabel: "Tipo di risultato",
    layout: "Disposizione",
    cards: "Schede",
    noneOfType: "Nessun risultato di questo tipo. Scegli un altro tipo qui sopra.",
    openResult: "Apri nel pannello",
    moreLines: "Altre {{count}} righe nella fonte",
    noConnections: "Nient'altro nello spazio di lavoro è ancora collegato a questo.",
    connected: "Collegato a {{count}}",
    moreConnected: "altri {{count}}",
    railLabel: "Larghezza del pannello",
    railHint: "Trascina per ridimensionare. I tasti freccia lo spostano, il doppio clic lo ripristina.",
    legendTicket: "ticket",
    ticketsShown: "{{shown}} di {{total}} ticket",
    zoomIn: "Ingrandisci",
    zoomOut: "Riduci",
    fit: "Adatta",
    fitHint: "Ripristina lo zoom e centra il grafo",
    moreLinesOne: "1 altra riga nella fonte"
  },
  temps: {
    expand: "Mostra istruzione e risposta",
    collapse: "Nascondi istruzione e risposta",
    firstPrompt: "Prima istruzione",
    finalResponse: "Risposta finale",
    promptUnavailable: "Nessuna istruzione registrata.",
    responseUnavailable: "Nessuna risposta finale registrata.",
    model: "Modello",
    effort: "Impegno",
    engineDefault: "Predefinito del motore",
    restoreUnavailable: "Questo agente temporaneo non è più nel registro dell'ufficio.",
    unarchive: "Ripristina dall'archivio",
    unarchiving: "Ripristino…",
    sub: "{{n}} di {{max}} in esecuzione",
    search: "Cerca agenti temporanei",
    filterLabel: "Mostra",
    filter: {
      all: "Tutti",
      done: "Completati",
      reaped: "Terminati",
      stopped: "Fermati"
    },
    running: "In esecuzione ora",
    runningBlurb: "{{godName}} assume gli agenti temporanei per un solo lavoro ciascuno: un worktree nuovo, il lavoro, una risposta, poi la chiusura.",
    noneRunning: "Nessun agente temporaneo in esecuzione.",
    history: "Cronologia",
    count: "{{n}} righe",
    noHistory: "Non è ancora stato eseguito nulla. Ogni agente temporaneo lascia qui una riga quando finisce.",
    noMatch: "Nessuna riga corrisponde.",
    col: {
      when: "Fine",
      name: "Nome",
      job: "Lavoro",
      ran: "Durata",
      tokens: "Token",
      result: "Esito",
      worktree: "Worktree",
      worker: "Agente",
      request: "Richiesta",
      base: "Branch di base",
      started: "Inizio",
      ended: "Fine"
    },
    result: {
      done: "Completato",
      "token-cap": "Limite token",
      idle: "Inattivo",
      stopped: "Fermato",
      exited: "Uscito"
    },
    resultBlurb: {
      done: "L'agente temporaneo ha segnalato di aver finito ed è stato rilasciato.",
      "token-cap": "Terminato: ha usato più token del limite consentito. Il lavoro già in commit sul suo branch è stato conservato.",
      idle: "Terminato: non ha prodotto output oltre il limite di inattività e non ha mai segnalato di aver finito.",
      stopped: "Fermato a mano da questa schermata.",
      exited: "Il suo processo si è chiuso da solo senza segnalare di aver finito."
    },
    worktree: {
      removed: "Rimosso",
      preserved: "Conservato",
      none: "Nessuno"
    },
    preserved: "Worktree conservati ({{n}})",
    preservedBlurb: "Contengono lavoro che nessuno ha ancora unito, quindi non sono stati rimossi. {{godName}} si occupa dell'integrazione: vengono recuperati quando il loro lavoro viene unito.",
    base: "base {{branch}}",
    keptAgo: "conservato {{age}} fa",
    up: "attivo da {{age}}",
    idle: "inattivo da {{age}}",
    ptyGone: "processo scomparso",
    uncapped: "senza limite",
    working: "Al lavoro",
    stopping: "Arresto in corso",
    stop: "Ferma",
    copyOfficePath: "Copia il percorso nel tuo {{office}}",
    stopFailed: "L'agente temporaneo non è stato fermato. Il tuo {{office}} non ha risposto. Riprova quando risponde.",
    copyPath: "Copia percorso",
    copyJob: "Copia lavoro"
  },
  team: {
    online: "{{n}} di {{total}} online",
    onlineUnknown: "Stato online sconosciuto",
    organisation: "Organizzazione",
    opensConsole: "Apre la console nel browser",
    inConsole: "nella console",
    thisMachine: "questo computer",
    removeMember: "Rimuovi un membro",
    elsewhere: "Il tuo team è aperto su {{machine}}. Per il team questo computer è offline.",
    elsewhereUnnamed: "Il tuo team è aperto su un altro computer. Per il team questo computer è offline.",
    useHere: "Usalo qui",
    manageSeats: "Gestisci posti"
  },
  profile: {
    title: "Profilo",
    emailUnknown: "Email non ancora comunicata",
    soloLine: "Individuale · questo computer",
    standing: {
      solo: "Individuale",
      member: "Membro",
      admin: "Amministratore"
    },
    orgTitle: "Organizzazione",
    seats: "Posti",
    soloBlurb: "Questo computer non fa parte di un team. Teams aggiunge un elenco condiviso dei membri, conversazioni cifrate tra orchestratori e conoscenze per tutta l'organizzazione.",
    machineTitle: "Questo computer",
    machineName: "Nome",
    deviceId: "Id dispositivo",
    enrolledAt: "Registrato",
    lastVerified: "Ultima verifica",
    machineSolo: "Questo computer non è in un team. Un codice di invito lo aggiunge.",
    signOutTitle: "Esci su questo computer",
    signOutBlurb: "Questo computer dimentica il tuo account, la sua chiave di licenza e l'appartenenza al team. Spazio di lavoro, agenti e impostazioni restano. Per rientrare serve una nuova autorizzazione.",
    signOut: "Esci",
    signOutConfirm: "Premi di nuovo per uscire",
    signOutArmed: "Si annulla da solo tra pochi secondi.",
    membership: "Appartenenza",
    plan: "Piano",
    asOf: "Aggiornato al"
  },
  billing: {
    title: "Abbonamento e fatturazione",
    asOf: "aggiornato al {{when}}",
    refresh: "Aggiorna",
    manage: "Gestisci nella console",
    loading: "Verifica della fatturazione…",
    fail: {
      refused: "La fatturazione è riservata agli amministratori dell'organizzazione. Questo posto non lo è.",
      unavailable: "I dettagli di fatturazione non sono ancora disponibili qui.",
      certificate: "Munder Difflin non è riuscito a verificare la connessione sicura al nostro server. Controlla data e ora di questo computer. Se sono corrette, chiedi a chi gestisce la tua rete o il software di sicurezza di consentire {{host}}, poi riprova.",
      offline: "Impossibile raggiungere Munder Difflin. Riprova tra poco.",
      error: "La richiesta non è andata a buon fine. Riprova tra poco."
    },
    plan: "Piano",
    state: {
      trialing: "Prova",
      healthy: "Attivo",
      "payment-failed": "Pagamento non riuscito",
      cancelled: "Terminato",
      "awaiting-card": "Nessuna carta"
    },
    stateBlurb: {
      trialing: "La tua prova termina il {{when}}. Aggiungi un metodo di pagamento nella console prima di allora per mantenere il team connesso.",
      healthy: "Il tuo abbonamento è attivo e si rinnova il {{when}}.",
      "payment-failed": "L'ultimo addebito non è riuscito. La rete resta attiva fino al {{when}}: aggiorna la carta nella console prima di allora.",
      cancelled: "L'abbonamento è terminato e la rete è disattivata per tutti i suoi membri. Riattivalo nella console.",
      "awaiting-card": "Aggiungi un metodo di pagamento nella console. Inviti e posti si sbloccano non appena ne è registrato uno."
    },
    seats: "Posti",
    perSeat: "Per posto",
    perSeatValue: "{{amount}} al mese",
    monthly: "Mensile",
    monthlyValue: "{{amount}} per {{seats}} posti",
    renews: "Rinnovo",
    paymentMethod: "Metodo di pagamento",
    expires: "scadenza {{month}}/{{year}}",
    noCard: "Nessuna carta registrata.",
    changeCard: "Cambia carta",
    invoices: "Fatture",
    invoiceCount: "{{n}} mostrate",
    noInvoices: "Ancora nessuna fattura.",
    invoicesNote: "Gli addebiti più recenti. Le fatture più vecchie sono nella pagina di fatturazione della console.",
    col: {
      date: "Data",
      amount: "Importo",
      status: "Stato",
      receipt: "Ricevuta"
    },
    invoiceStatus: {
      paid: "Pagata",
      failed: "Non riuscita",
      refunded: "Rimborsata"
    },
    receipt: "Apri ricevuta"
  },
  status: {
    idle: "Inattivo",
    thinking: "Sta pensando",
    working: "Al lavoro",
    waiting: "In attesa",
    blocked: "Ha bisogno di te",
    success: "Fatto",
    ghost: "Scomparso",
    sleeping: "In sospensione",
    compacting: "Compattazione",
    looping: "In loop",
    typing: "La tua bozza",
    driving: "In questo momento il tuo stato è deciso da una fascia della pianificazione. Se lo cambi qui, vale fino all'inizio della fascia successiva.",
    scheduleTitle: "Pianificazione",
    scheduleOn: "Attiva",
    scheduleOff: "Disattiva",
    scheduleOffBlurb: "Il tuo stato resta quello che hai impostato finché non lo cambi.",
    scheduleBlurb: "Vince la prima fascia che corrisponde, quindi metti quelle più strette sopra quelle più ampie. Gli orari sono locali.",
    from: "Da",
    to: "A",
    windowPreset: "Stato in questa fascia",
    addWindow: "Aggiungi una fascia",
    removeWindow: "Rimuovi",
    noDays: "Scegli almeno un giorno, altrimenti questa fascia non corrisponde mai.",
    wraps: "Questa fascia supera la mezzanotte e continua la mattina dopo.",
    fallback: "Fuori da ogni fascia",
    fallbackBlurb: "Lo stato che usi quando nessuna fascia corrisponde.",
    advanced: "Avanzate"
  },
  dialog: {
    cancel: "Annulla",
    confirm: "Conferma"
  },
  toast: {
    dismiss: "Chiudi"
  },
  sidebar: {
    expandAgents: "Espandi l'elenco degli agenti",
    collapseAgents: "Comprimi l'elenco degli agenti",
    searchAgents: "Cerca agenti e note",
    noAgentMatches: "Nessun agente corrisponde a “{{query}}”.",
    noProject: "Nessun progetto",
    expandTeam: "Espandi l'elenco del team",
    collapseTeam: "Comprimi l'elenco del team"
  },
  runIn: {
    title: {
      out: "Esegui {{name}} nel {{office}}",
      back: "Esegui {{name}} nel {{mainOffice}}"
    },
    what: {
      out: "{{name}} si ferma nel tuo {{mainOffice}} e parte nel tuo {{office}}. La sua cartella e i suoi file qui restano intatti.",
      back: "{{name}} si ferma nel tuo {{office}} e parte nel tuo {{mainOffice}}, in {{folder}}.",
      copy: "{{name}} parte nel tuo {{office}} e continua a lavorare anche nel tuo {{mainOffice}}. La sua cartella e i suoi file qui restano intatti.",
      copyBack: "{{name}} parte nel tuo {{mainOffice}}, in {{folder}}, e continua a lavorare anche nel tuo {{office}}.",
      backNotRunning: "{{name}} parte nel tuo {{mainOffice}}, in {{folder}}, con quello che la sua copia nel tuo {{office}} ha imparato.",
      backHere: "{{name}} nel tuo {{mainOffice}} riceve quello che la sua copia nel tuo {{office}} ha imparato."
    },
    tick: {
      label: "Ferma {{name}} nel tuo {{mainOffice}}",
      labelBack: "Ferma {{name}} nel tuo {{office}}",
      on: "{{name}} lavora in un ufficio alla volta. Togli la spunta per avviare una seconda copia là e lasciare attiva questa.",
      onBack: "{{name}} lavora in un ufficio alla volta. Togli la spunta per avviare una seconda copia qui e lasciare attiva quella.",
      off: "Senza spunta: {{name}} continua a lavorare qui e una seconda copia parte là.",
      offBack: "Senza spunta: {{name}} continua a lavorare là e una seconda copia parte qui.",
      locked: "{{folder}} non ha un remote git, quindi la cartella viene caricata e per questo {{name}} deve essere fermato qui. La spunta resta.",
      runsHereBack: "{{name}} lavora già qui. Togli la spunta per lasciare attiva anche la sua copia nel tuo {{office}}."
    },
    copy: {
      warn: {
        title: "Saranno attive due copie di {{name}}.",
        body: "Entrambe possono lavorare sullo stesso repository nello stesso momento e modificare gli stessi file. Dai loro lavori diversi o branch diversi."
      }
    },
    groups: {
      comes: "Viene con {{name}}",
      comesCopy: "Viene con la copia",
      not: "Non viene",
      goodToKnow: "Buono a sapersi",
      before: "Prima che {{name}} possa partire là"
    },
    comes: {
      memory: {
        head: "Memoria, skill e impostazioni",
        out: "Copiate ora dall'app. {{name}} sa là quello che sa qui.",
        back: "Copiate ora dall'app. {{name}} sa qui quello che ha imparato là.",
        copy: "Copiate ora dall'app. Poi ogni copia impara per conto suo."
      },
      work: {
        head: "Lavoro in {{folder}}",
        line: "Tutto è già stato inviato con push. {{name}} lo clona là da {{remote}}.",
        headBack: "Lavoro inviato con push da {{name}}",
        lineBack: "È nel tuo remote git. Fai pull in {{folder}} per averlo qui."
      }
    },
    not: {
      talk: {
        head: "La conversazione aperta",
        out: "{{name}} inizia una nuova conversazione là. Quello che ha imparato è nella sua memoria: la conversazione in sé resta qui.",
        copy: "Resta qui e continua qui. La copia là ne inizia una nuova.",
        headBack: "La conversazione che {{name}} aveva là",
        back: "{{name}} inizia una nuova conversazione qui.",
        backHere: "Non viene portata qui. {{name}} continua con la conversazione che ha qui."
      },
      keys: {
        head: "Chiavi",
        line: "Il {{office}} ha le sue chiavi. Aggiungi là quelle che servono a {{name}}."
      },
      mail: {
        head: "Posta e attività",
        out: "Appartengono a questo ufficio e restano qui. Un'attività che {{name}} sta svolgendo resta su questa bacheca, sempre assegnata a {{name}}, ma {{name}} non la porta avanti là. I due uffici si scrivono per posta.",
        back: "Appartengono al {{office}} e restano là."
      },
      unpushed: {
        head: "Il lavoro senza push resta qui",
        headBack: "Il lavoro senza push resta nel {{office}}",
        noCheckBack: "Impossibile verificare se c'è lavoro senza push. Il tuo {{office}} non è raggiungibile. Se ti sposti senza, resta là.",
        part: {
          commits1: "1 commit senza push",
          commitsN: "{{commits}} commit senza push",
          files1: "1 file modificato",
          filesN: "{{files}} file modificati",
          stashes1: "1 stash",
          stashesN: "{{stashes}} stash"
        },
        join2: "{{a}} e {{b}}",
        join3: "{{a}}, {{b}} e {{c}}",
        where: {
          branch: "Sul branch {{branch}}: {{parts}}.",
          noBranch: "Fuori da un branch: {{parts}}."
        },
        tail: {
          out: "{{name}} non li avrà là. Fai prima push per portarli.",
          outOne: "{{name}} non lo avrà là. Fai prima push per portarlo.",
          back: "Non va perso: resta nella copia di {{name}} là. Chiedi a {{name}} di fare push prima dello spostamento, oppure apri il tuo {{office}} più tardi per recuperarlo."
        },
        noCheckHead: "Impossibile verificare il lavoro senza push",
        noCheck: "Impossibile verificare {{folder}}. Se contiene lavoro senza push, {{name}} non lo avrà là. Resta nella cartella qui."
      }
    },
    button: {
      cancel: "Annulla",
      go: "Sposta",
      goWithout: "Sposta senza",
      goCopy: "Copia e avvia",
      close: "Chiudi",
      done: "Fatto",
      open: "Apri {{name}}",
      openCopy: "Apri la copia",
      details: "Dettagli",
      tryAgain: "Riprova",
      checkAgain: "Verifica di nuovo",
      goUpload: "Carica e sposta",
      cancelMove: "Annulla lo spostamento",
      goUploadCopy: "Carica e avvia",
      bringBack: "Riporta indietro"
    },
    foot: {
      pushed: "{{name}} lavorerà su ciò che è stato inviato con push.",
      close: "Puoi chiudere questa finestra. La riga di {{name}} mostra gli stessi passaggi.",
      signIn: "Prima accedi."
    },
    steps: {
      clone: "Clonazione di {{remote}}",
      stop: "Arresto di {{name}} nel tuo {{mainOffice}}",
      sync: "Copia di memoria, skill e impostazioni di {{name}}",
      start: "Avvio di {{name}} nel tuo {{office}}",
      startCopy: "Avvio della copia nel tuo {{office}}",
      syncSubCopy: "{{name}} continua a lavorare qui.",
      stopBack: "Arresto di {{name}} nel tuo {{office}}",
      startBack: "Avvio di {{name}} nel tuo {{mainOffice}}",
      startCopyBack: "Avvio della copia nel tuo {{mainOffice}}",
      syncSubCopyBack: "{{name}} continua a lavorare là.",
      upload: "Caricamento di {{folder}}",
      update: "Aggiornamento della copia di {{name}}",
      uploadCount: "{{done}} di {{count}} file",
      stopBothBack: "Arresto di {{name}} nel tuo {{mainOffice}} e della sua copia nel tuo {{office}}",
      stopHereBack: "Arresto di {{name}} nel tuo {{mainOffice}}",
      startBothBack: "Avvio di {{name}} nel tuo {{mainOffice}} e della sua copia nel tuo {{office}}"
    },
    done: {
      out: {
        title: "{{name}} è nel tuo {{office}}.",
        body: "Inizia una nuova conversazione là, con la sua memoria. {{name}} nel tuo {{mainOffice}} è fermo: la sua cartella e i suoi file sono come prima."
      },
      back: {
        title: "{{name}} è tornato nel tuo {{mainOffice}}.",
        body: "Inizia una nuova conversazione qui, con la sua memoria. {{name}} nel {{office}} è fermo.",
        titleHere: "{{name}} ha quello che ha imparato la sua copia.",
        hereKept: "È stato fermato mentre la memoria veniva copiata ed è ripartito, con la sua conversazione.",
        hereNew: "È stato fermato mentre la memoria veniva copiata ed è ripartito. Inizia una nuova conversazione qui, con la sua memoria.",
        hereFresh: "Inizia una nuova conversazione qui, con la sua memoria.",
        copy: {
          held: "La copia nel tuo {{office}} è ferma.",
          runningAgain: "La copia nel tuo {{office}} è di nuovo attiva. Le due non condividono alcuna conversazione.",
          asItWas: "La copia nel tuo {{office}} è ferma, come prima."
        },
        notStarted: "{{name}} non è stato avviato nel tuo {{mainOffice}}. Quello che è tornato è qui. Premi Avvia sulla sua riga.",
        copyNotHeld: "Non è stato possibile chiedere al tuo {{office}} di tenere ferma la copia di {{name}}. Se la copia è ancora là, una pianificazione di quell'ufficio potrebbe avviarla.",
        copyNotRestarted: "La copia di {{name}} nel tuo {{office}} è stata fermata mentre la memoria veniva copiata e non è stato possibile riavviarla là. Quello che è tornato è qui. Premi Avvia sulla sua riga là."
      },
      copy: {
        title: "Un secondo {{name}} è attivo nel tuo {{office}}.",
        body: "{{name}} nel tuo {{mainOffice}} continua a lavorare. Non condividono la conversazione."
      },
      copyBack: {
        title: "Un secondo {{name}} è attivo nel tuo {{mainOffice}}.",
        body: "{{name}} nel tuo {{office}} continua a lavorare. Non condividono la conversazione."
      },
      conflict: {
        head1: "1 file di memoria è stato modificato da entrambe le parti",
        headN: "{{n}} file di memoria sono stati modificati da entrambe le parti",
        line: "È stata mantenuta la versione nel tuo {{office}}. La versione di questo computer è ancora qui:",
        lineBack: "È stata mantenuta la versione su questo computer. Quella del tuo {{office}} è ancora là:"
      },
      notWritten: {
        head1: "1 file di memoria non è stato spostato",
        headN: "{{n}} file di memoria non sono stati spostati",
        line: "Il tuo {{office}} non è riuscito a scriverli, quindi non sono là:",
        after: "Sposta di nuovo {{name}} per riprovare con questi file.",
        lineBack: "Non è stato possibile scriverli su questo computer, quindi qui sono rimasti come prima:"
      },
      gone: {
        head1: "1 file della cartella non è stato spostato",
        headN: "{{n}} file della cartella non sono stati spostati",
        line: "Sono stati eliminati, o trasformati in qualcosa che non si può inviare, durante lo spostamento:"
      },
      skills: {
        head: "Le skill di {{name}} non sono state spostate",
        line: "L'app non è riuscita a elencare le skill incluse, quindi non ha potuto capire quali skill sono di {{name}} e non ne ha spostata nessuna. La memoria di {{name}} è stata spostata. Le skill che prima di questo spostamento aspettavano la tua spunta la aspettano ancora."
      }
    },
    row: {
      moving: "Spostamento in corso",
      moved: "Spostato nel {{office}}",
      agentMoving: "{{name}} è in fase di spostamento, quindi questa azione non è stata eseguita. Lo spostamento continua. Riprova quando è finito.",
      resultWaits: "Uno spostamento di {{name}} è terminato.",
      showResult: "Mostra il risultato",
      copyThere: {
        stopped: "Nel tuo {{office}} è rimasta una copia, ferma",
        running: "Nel tuo {{office}} è rimasta una copia, attiva",
        unknown: "Nel tuo {{office}} è rimasta una copia. Non si sa se è attiva."
      },
      copyOf: "Una copia di {{name}} dal tuo {{mainOffice}}.",
      skillsWait1: "1 skill del tuo {{office}} aspetta la tua spunta.",
      skillsWaitN: "{{n}} skill del tuo {{office}} aspettano la tua spunta.",
      showSkills: "Mostra"
    },
    fail: {
      head: {
        clone: "Impossibile clonare.",
        stop: "Impossibile fermare {{name}}.",
        sync: "Impossibile copiare la memoria.",
        start: "Impossibile avviare {{name}} là.",
        startCopy: "Impossibile avviare la copia là.",
        notReached: "Il tuo {{office}} non è stato raggiunto.",
        stopBack: "Impossibile fermare {{name}}.",
        syncBack: "Impossibile copiare la memoria.",
        startBack: "Impossibile avviare {{name}} qui.",
        startCopyBack: "Impossibile avviare la copia qui.",
        upload: "Impossibile caricare.",
        setup: "Impossibile configurare {{name}} là."
      },
      why: {
        "clone-denied": "{{host}} non ha accettato il token che il tuo {{office}} conserva per questo host. Verifica che il token funzioni ancora e abbia accesso a questo repository, oppure inseriscine uno nuovo nella connessione Repository Git per {{host}}. Poi riprova.",
        "clone-not-found": "{{host}} non ha trovato alcun repository a questo indirizzo. Controlla l'indirizzo e che il token che il tuo {{office}} conserva per {{host}} possa vedere questo repository.",
        "clone-no-credential": "{{host}} ha chiesto un accesso, ma il tuo {{office}} non ne conserva nessuno. Aggiungi una connessione Repository Git per {{host}} in quell'ufficio, poi riprova.",
        "clone-two-credentials": "Il tuo {{office}} ha due connessioni Repository Git per {{host}}, quindi non ne usa nessuna. Rimuovine una, poi riprova. L'app non può mostrare di nuovo un token rimosso.",
        "clone-not-https": "L'indirizzo di questo repository non è https e il tuo {{office}} clona solo via https. Cambia il remote git di {{folder}} con il suo indirizzo https, poi riprova.",
        "clone-no-space": "Non c'è abbastanza spazio nel tuo {{office}} per questo repository.",
        "clone-not-reached": "Impossibile raggiungere {{host}} dal tuo {{office}}. Non è stato clonato nulla. Riprova.",
        "clone-failed": "La clonazione non è terminata. In Dettagli trovi la risposta di git.",
        "sync-refused": "Memoria, skill e impostazioni di {{name}} non sono state accettate.",
        "sync-failed": "Impossibile copiare memoria, skill e impostazioni di {{name}}.",
        "upload-failed": "Non è stato possibile inviare la cartella per intero, quindi nel tuo {{office}} non ne è rimasto nulla.",
        "setup-failed": "Impossibile configurare la memoria di {{name}} nel tuo {{office}}. Non è stato clonato nulla.",
        "clone-commit-gone": "Il commit su cui si trovava {{name}} non è più sul remote. Non è stato clonato nulla. Fai push del branch {{branch}} da {{folder}} con il tuo git, poi riprova.",
        "clone-other-project": "La cartella di {{name}} nel tuo {{office}} contiene un altro progetto, quindi non vi è stato clonato nulla e non vi è stato modificato nulla."
      },
      where: {
        neverStopped: "{{name}} non è stato spostato. Non si è mai fermato e sta ancora lavorando nel tuo {{mainOffice}}, con la sua conversazione.",
        startedAgain: "{{name}} non è stato spostato. È stato fermato ed è ripartito nel tuo {{mainOffice}}, con la sua conversazione.",
        startedAgainNew: "{{name}} non è stato spostato. È stato fermato ed è ripartito nel tuo {{mainOffice}}. Inizia una nuova conversazione qui, con la sua memoria.",
        notStarted: "{{name}} non è stato spostato. È stato fermato e non è stato possibile riavviarlo nel tuo {{mainOffice}}. Premi Avvia sulla sua riga là.",
        copy: "Nessuna seconda copia è attiva. {{name}} sta ancora lavorando nel tuo {{mainOffice}}, con la sua conversazione.",
        neverStoppedBack: "{{name}} non è stato spostato. Non si è mai fermato e sta ancora lavorando nel tuo {{office}}, con la sua conversazione.",
        startedAgainBack: "{{name}} non è stato spostato. È stato fermato ed è ripartito nel tuo {{office}}, con la sua conversazione.",
        startedAgainNewBack: "{{name}} non è stato spostato. È stato fermato ed è ripartito nel tuo {{office}}. Inizia una nuova conversazione là, con la sua memoria.",
        notStartedBack: "{{name}} non è stato spostato. È stato fermato e non è stato possibile riavviarlo nel tuo {{office}}. Premi Avvia sulla sua riga là.",
        copyBack: "Nessuna seconda copia è attiva. {{name}} sta ancora lavorando nel tuo {{office}}, con la sua conversazione.",
        copyArrived: "{{name}} non è stato spostato. Lavora di nuovo nel tuo {{mainOffice}}, con la sua conversazione. Una copia di {{name}} è nel tuo {{office}}, ferma. Avviare quella copia crea un secondo {{name}} che non condivide questa conversazione.",
        copyArrivedNew: "{{name}} non è stato spostato. È ripartito nel tuo {{mainOffice}}, con una nuova conversazione e la sua memoria. Una copia di {{name}} è nel tuo {{office}}, ferma. Avviare quella copia crea un secondo {{name}}: non condividono alcuna conversazione.",
        copyArrivedNotStarted: "{{name}} non è stato spostato. È stato fermato e non è stato possibile riavviarlo nel tuo {{mainOffice}}. Premi Avvia sulla sua riga là. Una copia di {{name}} è nel tuo {{office}}, ferma. Avviare quella copia crea un secondo {{name}}: non condividono alcuna conversazione.",
        startedAgainPlain: "{{name}} non è stato spostato. La sua copia è stata fermata ed è ripartita nel tuo {{office}}.",
        stayedStopped: "{{name}} non è stato spostato. La sua copia nel tuo {{office}} era già ferma prima e lo è ancora."
      },
      projectLeftThere: "La cartella del progetto che questo spostamento ha portato nel tuo {{office}} è ancora là.",
      clearOwed: "Qualcosa di questo spostamento è ancora nel tuo {{office}}. Non può essere avviato e verrà rimosso la prossima volta che il tuo {{office}} sarà raggiungibile.",
      here: {
        neverStopped: "{{name}} nel tuo {{mainOffice}} non si è mai fermato e sta ancora lavorando, con la sua conversazione.",
        startedAgain: "{{name}} nel tuo {{mainOffice}} è stato fermato ed è ripartito, con la sua conversazione.",
        startedAgainNew: "{{name}} nel tuo {{mainOffice}} è stato fermato ed è ripartito. Inizia una nuova conversazione qui, con la sua memoria.",
        notStarted: "{{name}} nel tuo {{mainOffice}} è stato fermato e non è stato possibile riavviarlo. Premi Avvia sulla sua riga."
      }
    },
    check: {
      "not-valid": {
        head: "Impossibile eseguire la verifica",
        line: "Il problema è nell'app, non in qualcosa che hai fatto tu. Non è stato spostato nulla."
      },
      "no-agent": {
        head: "{{name}} non c'è più",
        line: "È stato rimosso mentre questa finestra era aperta, quindi non c'è niente da spostare."
      },
      "no-office": {
        head: "Il tuo {{office}} non c'è più",
        line: "È stato rimosso mentre questa finestra era aperta, quindi non si può spostare nulla là."
      },
      orchestrator: {
        head: "{{name}} è l'orchestratore di questo ufficio e non viene mai spostato. Ogni ufficio ha il suo orchestratore."
      },
      assistant: {
        head: "{{name}} è l'assistente e non viene mai spostato."
      },
      moving: {
        head: "{{name}} è già in fase di spostamento",
        line: "È in corso uno spostamento di {{name}}. Aspetta che finisca, poi verifica di nuovo."
      },
      "no-folder": {
        head: "{{folder}} non c'è",
        line: "La cartella del progetto di {{name}} non è stata trovata su questo computer, quindi non c'è niente da inviare. Rimetti a posto la cartella, poi verifica di nuovo."
      },
      "folder-unreadable": {
        head: "Una cartella in {{folder}} non è leggibile",
        line: "Una cartella dentro {{folder}} non è leggibile, quindi l'app non sa cosa verrebbe inviato. Non è stato inviato nulla. Datti il permesso di lettura o spostala fuori da {{folder}}, poi verifica di nuovo."
      },
      "remote-not-https": {
        head: "Il progetto non può ancora essere clonato là",
        line: "Il remote git di {{folder}} è un indirizzo SSH, {{remote}}. Il tuo {{office}} clona solo via https. Cambia il remote con l'indirizzo https del repository, poi verifica di nuovo."
      },
      "no-branch": {
        head: "{{folder}} non è su un branch",
        line: "Il progetto è su un commit, non su un branch. Passa {{folder}} a un branch, poi verifica di nuovo."
      },
      "branch-not-pushed": {
        head: "Il branch {{branch}} non è sul remote",
        line: "Non ne è mai stato fatto il push, quindi il tuo {{office}} non può clonarlo. Fai commit di ciò che manca, fai push del branch, poi verifica di nuovo.",
        notCommitted: "Senza commit:"
      },
      "office-asleep": {
        head: "Il tuo {{office}} è in sospensione, quindi non è stato possibile verificare nulla.",
        line: "Riattivalo. Lo spostamento viene verificato di nuovo appena è attivo."
      },
      "office-not-reached": {
        head: "Il tuo {{office}} non è raggiungibile, quindi non è stato possibile verificare nulla."
      },
      "office-refused": {
        head: "Il tuo {{office}} ha risposto, ma non ha saputo dire cosa contiene, quindi non è stato possibile verificare nulla.",
        line: "Verifica di nuovo."
      },
      "office-too-old": {
        head: "Il tuo {{office}} è più vecchio di questa app",
        line: "Il tuo {{office}} usa una versione più vecchia di questa app, quindi per ora {{name}} non viene spostato là. {{name}} continua a lavorare nel tuo {{mainOffice}}.",
        lineBack: "Il tuo {{office}} usa una versione più vecchia di questa app, quindi per ora non viene riportato indietro nulla. Non è stato modificato nulla."
      },
      "id-taken": {
        head: "Il tuo {{office}} ha già un agente con questo id",
        line: "Nel tuo {{office}} c'è un agente con l'id di {{name}}, {{id}}, e non è stato spostato là dal tuo {{mainOffice}}. L'app non mette {{name}} al suo posto. {{name}} continua a lavorare nel tuo {{mainOffice}}."
      },
      removing: {
        head: "La copia là è ancora in fase di rimozione",
        line: "La rimozione della copia di {{name}} nel tuo {{office}} è iniziata e non è terminata. Verifica di nuovo."
      },
      "running-there": {
        head: "{{name}} è attivo là adesso",
        line: "Un agente con l'id di {{name}} è attivo nel tuo {{office}}. Fermalo là, poi verifica di nuovo."
      },
      "other-project": {
        head: "La copia là contiene un altro progetto",
        line: "La cartella della copia di {{name}} nel tuo {{office}} non è il progetto in {{folder}}, quindi questo spostamento non la usa e non la sovrascrive. Rimuovi quella copia nel tuo {{office}}, poi verifica di nuovo."
      },
      "no-room": {
        head: "Non c'è spazio là",
        memory: "Il tuo {{office}} ha poca memoria. Ferma o rimuovi un agente là, poi verifica di nuovo.",
        cpu: "La CPU del tuo {{office}} è quasi tutta occupata. Ferma o rimuovi un agente là, poi verifica di nuovo, oppure verifica più tardi.",
        disk: "Il disco del tuo {{office}} è quasi pieno. Elimina dei file là, poi verifica di nuovo."
      },
      engine: {
        head: "Accesso a {{engine}} non effettuato là",
        line: "Accedi una volta nel tuo {{office}}. Non usa l'accesso di questo computer.",
        signIn: "Accedi a {{engine}}"
      },
      "engine-unknown": {
        head: "Il tuo {{office}} non ha {{engine}}",
        line: "{{name}} usa {{engine}} e il tuo {{office}} non ce l'ha. {{name}} continua a lavorare nel tuo {{mainOffice}}."
      },
      "copy-needs-stop": {
        head: "Per questo {{name}} deve essere fermato qui",
        line: "{{folder}} non ha un remote git, quindi la cartella viene caricata. Un repository inviato mentre {{name}} ci fa commit può arrivare danneggiato. Spunta “Ferma {{name}} nel tuo {{mainOffice}}”, oppure ferma prima {{name}} qui. Poi verifica di nuovo."
      },
      "upload-too-large": {
        head: "{{folder}} è troppo grande da caricare"
      },
      "upload-too-many": {
        head: "{{folder}} ha troppi file da caricare"
      },
      upload: {
        line: "Contiene {{size}} in {{count}} file. I limiti sono 1 GB e 50.000 file. Non è stato inviato nulla.",
        lineNoCount: "I limiti sono 1 GB e 50.000 file. Non è stato inviato nulla.",
        heaviest: "Le cartelle più pesanti al suo interno:",
        heavy: "{{name}}, {{size}}",
        after: "Sposta una di queste fuori da {{folder}}, oppure trasforma la cartella in un repository git con un remote https. Poi verifica di nuovo."
      },
      branchNew: {
        head: "Il branch {{branch}} non è ancora sul remote",
        line: "Il tuo {{office}} clona {{remoteBranch}} e là crea {{branch}} sopra di esso. {{branch}} non ha commit propri, quindi nessun commit resta indietro."
      },
      copyThere: {
        head: "{{name}} ha già una copia nel tuo {{office}}.",
        line: "Questo spostamento usa quella copia. La sua memoria viene aggiornata. Non viene clonato nulla di nuovo: la cartella del progetto là resta com'è e {{name}} fa pull là per avere il lavoro più recente.",
        lineFolder: "Questo spostamento usa quella copia. La sua memoria viene aggiornata. Non viene caricato nulla di nuovo: la cartella del progetto là resta com'era al caricamento. Quello che {{name}} modifica là non torna in questa cartella, e il lavoro più recente qui non arriva là."
      },
      "setting-up": {
        head: "{{name}} è ancora in configurazione",
        line: "Un'installazione o un accesso per {{name}} è in attesa su questo computer. Completalo qui, poi verifica di nuovo."
      },
      "no-copy-there": {
        head: "Il tuo {{office}} non ha nessuna copia di {{name}} da riportare indietro",
        line: "La copia è stata rimossa là, oppure non è mai arrivata. Qui non è stato modificato nulla."
      }
    },
    checking: {
      head: "Verifica prima dello spostamento",
      out: "Lettura di {{folder}} su questo computer e richiesta al tuo {{office}} di cosa contiene già e se {{engine}} vi ha eseguito l'accesso. Può richiedere fino a un minuto.",
      back: "Richiesta al tuo {{office}} sulla copia di {{name}} che si trova lì e lettura di {{folder}} su questo computer. Può richiedere fino a un minuto."
    },
    upload: {
      what: {
        head: "{{folder}} non è un repository git",
        line: "La cartella viene invece caricata nel tuo {{office}}. Quello che {{name}} modifica là non torna in questa cartella. Il lavoro torna solo tramite git."
      },
      noRemote: {
        head: "{{folder}} non ha un remote git",
        line: "La cartella viene invece caricata nel tuo {{office}}, con la sua cronologia git. Quello che {{name}} modifica là non torna in questa cartella. Per far tornare il lavoro, aggiungi un remote con indirizzo https e fai push prima dello spostamento."
      },
      label: "Cartella da caricare",
      hiveCopy: "Il cloud riceve una copia delle note dell'ufficio e della memoria di questa cartella. Non si aggiorna dopo lo spostamento.",
      size: "{{size}} in {{count}} file.",
      down: "{{name}} resta fermo per tutto il caricamento e in quel tempo non lavora. Una cartella grande richiede alcuni minuti. Puoi annullare durante il caricamento: in quel caso {{name}} riparte qui.",
      warn: {
        title: "Viene inviato tutto il contenuto della cartella, anche i file nascosti come .env.",
        body: "Le chiavi in quei file finiranno nel tuo {{office}}."
      },
      leftOut: {
        head1: "1 file escluso",
        headN: "{{n}} file esclusi",
        overCap: "oltre 50 MB",
        closedName: "un file con questo nome non viene mai inviato",
        after: "Le cartelle vuote e i link non vengono inviati. Un file eseguibile come programma arriva senza quel permesso.",
        link: "un link",
        notAFile: "non è un file normale",
        badName: "un nome che non può essere inviato",
        tooLong: "il nome o il percorso è troppo lungo",
        badCharacter: "un carattere nel nome non può essere inviato",
        linkedWorktree: "un worktree git di un altro progetto, non il lavoro di questa cartella",
        palaceCopy: "una vecchia copia o il blocco dell'archivio di memoria di questo computer",
        icloudOnly: "solo su iCloud, non su questo Mac"
      }
    },
    limits: {
      lfs: {
        head: "File grandi gestiti con Git LFS",
        line: "Arrivano come piccoli file puntatore, non come i file veri e propri."
      },
      gitSettings: {
        head: "Impostazioni git di questo computer",
        line: "Un proxy o un certificato impostato solo nelle tue impostazioni git qui non viene usato nel tuo {{office}}."
      }
    },
    cancelled: {
      line: "Lo spostamento è stato annullato. {{name}} non si è mai fermato e sta ancora lavorando nel tuo {{mainOffice}}.",
      head: "Lo spostamento è stato annullato.",
      startedAgain: "{{name}} è ripartito nel tuo {{mainOffice}}, con la sua conversazione.",
      startedAgainNew: "{{name}} è ripartito nel tuo {{mainOffice}}. Inizia una nuova conversazione qui, con la sua memoria.",
      notStarted: "{{name}} è stato fermato e non è stato possibile riavviarlo nel tuo {{mainOffice}}. Premi Avvia sulla sua riga là.",
      office: {
        cleared: "Nel tuo {{office}} non è rimasto nulla di questo spostamento.",
        owed: "Il tuo {{office}} non è raggiungibile, quindi per ora ciò che è stato inviato è ancora là. Non può essere avviato e verrà rimosso la prossima volta che il tuo {{office}} sarà raggiungibile.",
        copyStays: "La copia di {{name}} che era già nel tuo {{office}} resta là com'era, con la memoria aggiornata."
      }
    },
    menu: {
      runIn: "Esegui in",
      setUp: "Configura",
      head: "Esegui {{name}} in",
      bringBack: "Riporta indietro"
    },
    cancelling: "Annullamento in corso. In attesa che finisca la clonazione nel tuo {{office}}.",
    cutOff: {
      head: "Uno spostamento di {{name}} si è interrotto alla chiusura di Munder Difflin.",
      nothing: "Nel tuo {{office}} non ne è rimasto nulla.",
      copy: "Una copia di {{name}} è rimasta nel tuo {{office}}.",
      notReached: "Il tuo {{office}} non è ancora stato raggiunto, quindi non si sa cosa sia rimasto là dello spostamento.",
      ok: "OK"
    },
    back: {
      here: {
        runs: "{{name}} è attivo nel tuo {{mainOffice}}. Viene fermato qui mentre la memoria viene copiata, poi riparte con la sua conversazione.",
        runsCustom: "{{name}} è attivo nel tuo {{mainOffice}}. Viene fermato qui mentre la memoria viene copiata, poi riparte con una nuova conversazione.",
        stopped: "{{name}} viene avviato nel tuo {{mainOffice}} appena la memoria è copiata, con una nuova conversazione."
      },
      there: {
        ticked: "La copia resta nel tuo {{office}}, ferma. Una pianificazione di quell'ufficio non la avvia.",
        notTicked: "La copia continua a lavorare nel tuo {{office}} una volta copiata la memoria. Allora ci saranno due {{name}} attivi, uno qui e uno là, e non condividono alcuna conversazione.",
        notTickedStopped: "La copia nel tuo {{office}} è ferma e questo spostamento non la avvia. Una pianificazione di quell'ufficio può comunque avviarla più tardi."
      },
      project: {
        folderHead: "La cartella del progetto resta nel tuo {{office}}.",
        folderLine: "È stata caricata, quindi quello che {{name}} ha modificato là non torna in {{folder}}."
      }
    },
    skills: {
      head1: "1 skill è tornata",
      headN: "{{n}} skill sono tornate",
      line: "{{name}} non le usa qui finché non le spunti. Una skill modificata che non spunti resta come {{name}} l'aveva qui.",
      rowNew: "{{skill}} · Nuova",
      rowChanged: "{{skill}} · Modificata",
      take: "Usa le skill spuntate",
      taken: "{{name}} ora usa queste qui:",
      left1: "1 skill è ancora in attesa. {{name}} non la usa qui.",
      leftN: "{{n}} skill sono ancora in attesa. {{name}} non le usa qui.",
      refused: {
        head1: "1 skill non è stata accettata ed è ancora in attesa",
        headN: "{{n}} skill non sono state accettate e sono ancora in attesa",
        line: "Le skill di {{name}} qui sono rimaste come prima.",
        "changed-here": "{{skill}}: modificata su questo computer dopo il ritorno, quindi non viene sovrascritta",
        link: "{{skill}}: la sua posizione qui passa per un link e l'app non scrive attraverso i link",
        "too-large": "{{skill}}: più grande di quanto l'app scrive per un singolo file",
        "write-failed": "{{skill}}: impossibile scriverla. Riprova."
      },
      noneTaken: "Nessuna skill è stata accettata e sono tutte ancora in attesa. Riprova.",
      lineNew1: "{{name}} non la usa qui finché non la spunti.",
      lineChanged1: "{{name}} non la usa qui finché non la spunti. Fino ad allora resta come {{name}} l'aveva qui.",
      title: "Skill in attesa per {{name}}",
      waits1: "1 skill ancora in attesa",
      waitsN: "{{n}} skill ancora in attesa"
    },
    remove: {
      menu: "Rimuovi questa copia",
      title: "Rimuovere questa copia di {{name}}?",
      button: "Rimuovi la copia",
      buttonAgain: "Rimuovila di nuovo",
      what: {
        both: "La memoria della copia e la sua cartella del progetto nel tuo {{office}} vengono eliminate.",
        memoryOnly: "La memoria della copia nel tuo {{office}} viene eliminata. Nessuna cartella del progetto viene eliminata.",
        elsewhere: "La cartella in cui lavora questa copia resta com'è e non è stata esaminata.",
        neverArrived: "Questa copia non è mai arrivata. Viene eliminato solo ciò che il suo spostamento ha portato nel tuo {{office}}.",
        halfRemoved: "Una rimozione di questa copia è iniziata e non è terminata. Quello che ne resta nel tuo {{office}} viene eliminato.",
        notTouched: "{{name}} nel tuo {{mainOffice}} non viene toccato."
      },
      lost: {
        head: "Il lavoro senza push verrà eliminato.",
        headNoCheck: "Impossibile verificare se c'è lavoro senza push.",
        headAlso: "Eliminato con questa copia",
        onlyHere: "Esiste solo in questa copia.",
        notRepo: "La cartella del progetto della copia non è un repository git con un remote, quindi non si può elencare cosa è stato modificato là. Viene eliminato tutto.",
        notChecked: "Non è stato possibile verificare la cartella del progetto della copia. Il lavoro al suo interno mai inviato con push viene eliminato con essa.",
        memory: "Quello che questa copia ha imparato dall'ultima volta che è tornata indietro viene eliminato con essa.",
        mail1: "1 messaggio non letto nella posta in arrivo della copia.",
        mailN: "{{n}} messaggi non letti nella posta in arrivo della copia.",
        mailUnknown: "Gli eventuali messaggi non letti nella posta in arrivo della copia. Non è stato possibile contarli.",
        files1: "1 file nella cartella della copia che nessuno spostamento porta con sé, come una nota o un piano.",
        filesN: "{{n}} file nella cartella della copia che nessuno spostamento porta con sé, come note e piani.",
        filesUnknown: "Gli eventuali file nella cartella della copia che nessuno spostamento porta con sé, come note e piani. Non è stato possibile contarli."
      },
      skills1: "1 skill tornata dal tuo {{office}} aspetta ancora la tua spunta. Viene scartata.",
      skillsN: "{{n}} skill tornate dal tuo {{office}} aspettano ancora la tua spunta. Vengono scartate.",
      changed: "È stato verificato di nuovo ed è cambiato qualcosa. Non è stato eliminato nulla. Rileggi, poi rimuovi la copia.",
      wait: {
        asking: "Verifica di ciò che verrebbe eliminato",
        removing: "Rimozione della copia"
      },
      running: {
        head: "Questa copia è attiva",
        line: "Fermala, poi rimuovila."
      },
      moving: {
        head: "Questa copia è in fase di spostamento",
        line: "Rimuovila quando lo spostamento è finito."
      },
      notReached: {
        head: "Il tuo {{office}} non è raggiungibile",
        line: "Questa copia non può essere rimossa finché non lo è. Non è stato eliminato nulla."
      },
      gone: {
        head: "Questa copia non c'è già più",
        line: "Il tuo {{office}} non ha più una copia di {{name}}. Non c'è niente da rimuovere."
      },
      faultAsk: {
        head: "Impossibile eseguire la verifica"
      },
      faultPress: {
        head: "Impossibile rimuovere la copia"
      },
      fault: {
        line: "Il problema non dipende da qualcosa che hai fatto. Non è stato eliminato nulla.",
        lineNotKnown: "Il problema non dipende da qualcosa che hai fatto. Non si sa se qualcosa è stato eliminato."
      },
      busy: "Questa copia è occupata in questo momento, quindi non è stata rimossa. Non è stato eliminato nulla. Riprova tra poco.",
      agentMoving: "{{name}} è in fase di spostamento, quindi la sua copia non è stata rimossa. Lo spostamento continua. Riprova quando è finito.",
      notRemoved: {
        head: "La copia non è stata rimossa del tutto",
        list: "Non eliminato:",
        after: "Non può essere avviata. Rimuovila di nuovo per completare."
      },
      left: {
        project: "la sua cartella del progetto",
        memory: "la sua memoria",
        row: "la sua riga nel tuo {{office}}",
        base: "un record della sua memoria conservato dal tuo {{office}}"
      },
      projectLeft: "La copia è stata rimossa. Una cartella del progetto è ancora nel tuo {{office}}: non è stata eliminata.",
      noAnswer: {
        head: "Il tuo {{office}} non ha risposto",
        line: "Non si sa se la copia è stata rimossa."
      }
    }
  },
  office: {
    main: "Ufficio principale",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "Questo editor mostra file del tuo {{office}}.",
        body: "La finestra da cui è stato aperto ora mostra un altro ufficio."
      },
      closeUnsaved: {
        head: "Non chiuso.",
        body: "Alcuni file in questa finestra hanno modifiche non salvate. Salvali, poi chiudila.",
        button: "Chiudi senza salvare"
      }
    },
    screen: {
      mainOnly: {
        head: "Questa schermata appartiene al tuo {{mainOffice}}.",
        body: "Non viene mostrata in una finestra del tuo {{office}}. Gli agenti del tuo {{office}}, compreso il suo orchestratore, sono nell'elenco degli agenti di questa finestra."
      }
    },
    classic: {
      greyed: "Classic funziona solo nel tuo {{mainOffice}}. Passa prima al tuo {{mainOffice}}."
    },
    notYet: {
      hint: "Non ancora negli uffici",
      sentence: "Non ancora disponibile negli uffici.",
      add: {
        head: "Gli agenti non si possono ancora aggiungere dentro un ufficio.",
        body: "Per portarne uno qui, passa al tuo {{mainOffice}} e usa Esegui in su un agente là.",
        button: "Passa a {{mainOffice}}"
      }
    },
    agentMenu: {
      tools: "Strumenti (MCP)",
      role: "Cambia il ruolo",
      engine: "Cambia il motore o il modello",
      connections: "Connessioni",
      remove: "Rimuovi"
    },
    action: {
      notRunning: {
        head: "Il tuo {{office}} non è in esecuzione.",
        body: "Non è stato modificato nulla. Avvia l'ufficio, poi riprova."
      },
      asleep: {
        head: "Il tuo {{office}} è in sospensione.",
        body: "Non è stato modificato nulla. Riattiva l'ufficio, poi riprova."
      },
      notReached: {
        head: "Il tuo {{office}} non è stato raggiunto.",
        body: "Non è stato modificato nulla. Riprova tra poco.",
        ended: "Non è stato modificato nulla."
      },
      refused: {
        head: "Non eseguito.",
        body: "Il tuo {{office}} non l'ha fatto e non è stato modificato nulla. Riprova."
      },
      failed: {
        head: "Il tuo {{office}} non è riuscito a completare l'operazione."
      },
      noAnswer: {
        head: "Il tuo {{office}} non ha risposto.",
        body: "Non si sa se l'operazione è stata eseguita. Riapri il menu di {{name}} per verificarlo.",
        rename: "Non si sa se il nome è stato cambiato. La riga dell'agente mostra il nome attuale."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "Un pagamento per la tua licenza Pro non è andato a buon fine."
    },
    awaitingCard: {
      title: "La tua licenza Pro è in attesa di una carta di pagamento."
    },
    unchecked: {
      title: "Munder Difflin non è riuscito a verificare la tua licenza Pro per 14 giorni.",
      note: "Riprova ogni 15 minuti finché questo computer è online.",
      checkAgain: "Verifica di nuovo"
    },
    confirmed: {
      title: "La tua licenza Pro è confermata.",
      body: "Puoi tornare a PRO."
    },
    gone: {
      title: "Questo computer non ha più la chiave della tua licenza Pro.",
      note: "La chiave è stata sostituita, spostata su un altro computer o rilasciata da questo."
    },
    ended: {
      title: "La tua licenza Pro è terminata.",
      body: "Munder Difflin ora è in Classic.",
      cloudExport: "Fino ad allora puoi scaricare la sua ultima esportazione in Impostazioni.",
      openSettings: "Apri Impostazioni",
      cloudStopped: "Il tuo Cloud Office si è fermato il {{stopped}}. Tutto ciò che contiene viene conservato fino al {{deleted}}, poi eliminato, a meno che Pro non venga rinnovato prima.",
      cloudOfficeStopped: "Arrestato il {{stopped}}. Verrà eliminato il {{deleted}} se non aggiungi di nuovo Cloud Office.",
      cloudDeleted: "Il tuo Cloud Office e tutto ciò che conteneva sono stati eliminati il {{deleted}}."
    }
  },
  cloud: {
    held: {
      chip: "{{count}} in attesa",
      text: "In attesa: c'è del testo nella casella di {{name}}. Verrà digitato quando la casella sarà vuota.",
      textHead: "In attesa: la casella di {{name}} contiene “{{head}}”. Verrà digitato quando la casella sarà vuota.",
      unread: "In attesa: l'ufficio non vede se la casella di {{name}} è vuota. Verrà digitato dopo il prossimo messaggio inviato lì.",
      unknown: "In attesa: l'ufficio non sa ancora cosa sta facendo {{name}}. Verrà digitato dopo il suo prossimo passo.",
      paused: "In attesa: le consegne a {{name}} sono disattivate.",
      question: "In attesa: {{name}} ha una domanda aperta sullo schermo. Verrà digitato quando riceverà risposta.",
      menu: "In attesa: c'è un menu aperto sullo schermo di {{name}}. Verrà digitato quando sarà chiuso.",
      codexScreen: "In attesa: lo schermo di {{name}} mostra un pannello di Codex, non il suo prompt. Verrà digitato quando il prompt tornerà visibile.",
      moment: "Attesa breve: verrà digitato per {{name}} a momenti.",
      working: "In attesa: {{name}} sta lavorando. Verrà digitato quando finirà il suo turno.",
      unconfirmed: "Non ancora confermato: l'ufficio non ha indicato di tenere questo messaggio per {{name}}. Resta qui finché non viene digitato.",
      notTaken: "Non confermato: questo è stato digitato per {{name}} senza segno che l'abbia preso. Non viene digitato di nuovo da solo; Invia comunque lo digita ancora una volta.",
      now: {
        title: "Digita ora questo messaggio per {{name}}, qualunque cosa aspetti. Il testo che qualcuno ha lasciato nella sua casella passa prima nella tua casella dei messaggi.",
        done: "Questo messaggio viene digitato ora per {{name}}.",
        doneKept: "Casella di {{name}} svuotata, il suo testo è nella tua casella dei messaggi. Questo messaggio viene digitato ora per {{name}}.",
        waitsKept: "Casella di {{name}} svuotata, il suo testo è nella tua casella dei messaggi, ma questo messaggio aspetta ancora. La riga sotto dice perché.",
        typed: "Questo messaggio è già stato digitato per {{name}}.",
        gone: "{{name}} non è in esecuzione, quindi questo messaggio aspetta il suo prossimo avvio.",
        busy: "L'ufficio sta digitando per {{name}} proprio ora. Riprova tra un momento.",
        unread: "L'ufficio non vede la casella di {{name}}, quindi non è stato digitato nulla. Questo messaggio aspetta ancora.",
        not: "Questo messaggio non è stato digitato, quindi aspetta ancora {{name}}.",
        old: "Il tuo Cloud Office usa una versione più vecchia e non può ancora inviare subito un solo messaggio. Questo messaggio aspetta ancora {{name}}.",
        oldTitle: "Il tuo Cloud Office usa una versione più vecchia e non può ancora farlo."
      },
      edit: {
        title: "Riprendi questo messaggio nella tua casella dei messaggi per modificarlo, poi invialo di nuovo. {{name}} non lo riceve finché non lo fai.",
        done: "Ripreso. Il suo testo è nella tua casella dei messaggi. Modificalo e invialo di nuovo. {{name}} non lo riceve finché non lo fai.",
        old: "Il tuo Cloud Office usa una versione più vecchia e non può ancora riprendere i messaggi. Questo messaggio aspetta ancora {{name}}.",
        oldTitle: "Il tuo Cloud Office usa una versione più vecchia e non può ancora riprendere i messaggi."
      },
      cancel: {
        title: "Annulla questo messaggio. {{name}} non lo riceverà.",
        done: "Annullato. {{name}} non riceverà questo messaggio.",
        gone: "Questo messaggio non aspetta più {{name}}.",
        typed: "Questo messaggio è già stato digitato per {{name}}, quindi non si può annullare.",
        busy: "Questo messaggio viene digitato per {{name}} proprio ora, quindi non è stato annullato.",
        not: "Il tuo Cloud Office non ha annullato questo messaggio, quindi aspetta ancora {{name}}.",
        old: "Il tuo Cloud Office usa una versione più vecchia e non può ancora annullare i messaggi. Questo messaggio aspetta ancora {{name}}.",
        oldTitle: "Il tuo Cloud Office usa una versione più vecchia e non può ancora annullare i messaggi.",
        local: "Tolto da questa lista. È stato inviato prima che il tuo Cloud Office rispondesse, quindi può ancora arrivare a {{name}}."
      },
      anyway: {
        button: "Invia comunque",
        workingTitle: "Digita ora questo messaggio per {{name}}, mentre lavora",
        againTitle: "Digita questo messaggio per {{name}} ancora una volta. Controlla prima il suo terminale: potrebbe essere già entrato.",
        againDone: "Questo messaggio viene digitato di nuovo ora per {{name}}.",
        workingDone: "Questo messaggio viene digitato ora per {{name}}, mentre lavora.",
        workingWaits: "Questo messaggio aspetta ancora {{name}}. La riga sotto dice perché.",
        busy: "Svuotamento della casella…",
        title: "Svuota la casella di {{name}}, sposta il suo testo nella tua casella dei messaggi, poi invia questo messaggio",
        done: "Casella di {{name}} svuotata. Il suo testo è nella tua casella dei messaggi e questo messaggio verrà digitato subito dopo.",
        doneWaits: "Casella di {{name}} svuotata, ma nel frattempo è stato premuto un tasto, quindi questo messaggio resta in attesa. Il suo testo è nella tua casella dei messaggi.",
        doneEmpty: "La casella di {{name}} ora è vuota e questo messaggio verrà digitato subito dopo.",
        still: "La casella di {{name}} mostra ancora del testo, quindi questo messaggio resta in attesa.",
        stillKept: "La casella di {{name}} mostra ancora del testo, quindi questo messaggio resta in attesa. Il suo testo è nella tua casella dei messaggi.",
        gone: "Il terminale di {{name}} non è in esecuzione, quindi non è stato svuotato nulla.",
        goneKept: "Il terminale di {{name}} si è fermato mentre la casella veniva svuotata. Il suo testo è nella tua casella dei messaggi.",
        not: "La casella di {{name}} non è stata svuotata, quindi questo messaggio resta in attesa.",
        notKept: "La casella di {{name}} non è stata svuotata, quindi questo messaggio resta in attesa. Il suo testo è nella tua casella dei messaggi."
      }
    },
    agent: {
      read: {
        inbox: "Lettura della posta in arrivo di {{name}} dal tuo {{office}}",
        tasks: "Lettura delle attività di {{name}} dal tuo {{office}}",
        temps: "Lettura degli agenti temporanei dal tuo {{office}}",
        history: "Lettura della cronologia di {{name}} dal tuo {{office}}",
        details: "Lettura dei dettagli di {{name}} dal tuo {{office}}"
      },
      stale: {
        word: "Non aggiornato.",
        inbox: "Al momento non è stato possibile leggere la posta in arrivo di {{name}}. Ultimo aggiornamento dell'elenco: {{time}}.",
        tasks: "Al momento non è stato possibile leggere le attività di {{name}}. Ultimo aggiornamento dell'elenco: {{time}}.",
        temps: "Al momento non è stato possibile leggere gli agenti temporanei. Ultimo aggiornamento dell'elenco: {{time}}.",
        history: "Al momento non è stato possibile leggere la cronologia di {{name}}. Ultimo aggiornamento: {{time}}.",
        details: "Al momento non è stato possibile leggere i dettagli di {{name}}. Ultimo aggiornamento: {{time}}. Qui non si può modificare nulla finché il tuo {{office}} non risponde."
      },
      none: {
        inbox: "Impossibile leggere la posta in arrivo di {{name}} dal tuo {{office}}.",
        tasks: "Impossibile leggere le attività di {{name}} dal tuo {{office}}.",
        temps: "Impossibile leggere gli agenti temporanei dal tuo {{office}}.",
        history: "Impossibile leggere la cronologia di {{name}} dal tuo {{office}}.",
        details: "Impossibile leggere i dettagli di {{name}} dal tuo {{office}}."
      },
      readAgain: "Leggi di nuovo",
      readOnly: "Sola lettura finché il tuo {{office}} non risponde.",
      ideOff: "I file nel tuo {{office}} non si aprono nell'IDE.",
      box: {
        paused: "la digitazione è in pausa finché non torna",
        offline: "questo computer è offline",
        hint: "va nella sua posta in arrivo nel tuo {{office}}",
        delivering: "Consegna in corso",
        delivered: "Consegnato nella posta in arrivo di {{name}} nel tuo {{office}}.",
        notDelivered: {
          word: "Non consegnato.",
          unreachable: "Impossibile raggiungere il tuo {{office}}. Il messaggio è ancora nella casella.",
          refused: "Il tuo {{office}} non ha accettato il messaggio. Il messaggio è ancora nella casella."
        },
        unconfirmed: {
          word: "Non confermato.",
          text: "Il tuo {{office}} non ha risposto in tempo. Il messaggio potrebbe essere arrivato, quindi non inviarlo di nuovo: resta nell'elenco qui sopra finché non viene digitato."
        },
        notSteered: {
          word: "Indicazione non recepita.",
          text: "Il tuo {{office}} non l'ha accettata. Il messaggio è ancora nella casella."
        },
        why: {
          starting: "Il tuo {{office}} si sta avviando. Invia quando è pronto.",
          link: "Non connesso al tuo {{office}}. La sua intestazione nell'elenco degli agenti spiega il motivo.",
          signIn: "Prima accedi a {{engine}} nel tuo {{office}}.",
          agentStopped: "{{name}} è fermo. Avvialo dall'elenco degli agenti.",
          agentStarting: "{{name}} si sta avviando. Invia quando è pronto."
        }
      },
      tooOld: "Il tuo {{office}} ha bisogno di un aggiornamento per questo.",
      notRunning: "{{name}} non è in esecuzione.",
      compactHeld: "{{name}} è occupato, quindi non è stato compattato nulla. Riprova quando è libero.",
      compactFailed: "Impossibile compattare {{name}}. Riprova."
    },
    teamInactive: "Il tuo team non è attivo al momento, quindi il suo Cloud Office non può essere usato. Chiedi all'amministratore del tuo team.",
    none: {
      line: "Non hai ancora un Cloud Office."
    },
    open: {
      button: "Apri Cloud Office",
      short: "Apri",
      line: "Il tuo Cloud Office è in funzione. Aprilo per vedere i tuoi agenti.",
      failed: {
        noDevice: "Al momento il tuo account non accetta richieste da questo computer. Conferma questo computer, poi riprova.",
        noAccess: "Al momento questo account non ha un Cloud Office.",
        other: "Impossibile aprire il tuo Cloud Office. Riprova tra poco."
      }
    },
    "export": {
      head: "Esportazione del {{day}}",
      what: "Circa {{size}}. Gli agenti del tuo ufficio, la loro memoria e i progetti, in un unico file .tar.",
      left: "Gli accessi e le chiavi salvate non sono inclusi. L'ufficio e questa esportazione verranno eliminati il {{deleted}}.",
      download: "Scarica",
      fileName: "Cloud Office {{day}}.tar",
      progress: "{{done}} di circa {{size}}",
      saved: "Salvato in {{folder}} come {{file}}.",
      savedChip: "Salvato",
      failed: {
        word: "Impossibile scaricare l'esportazione.",
        noAnswer: "Il nostro server non ha risposto. Non è stato salvato nulla.",
        stopped: "Il download si è interrotto prima della fine. La parte salvata finora è stata rimossa."
      },
      altered: {
        word: "Questa esportazione non ha superato la verifica.",
        text: "Quello che è arrivato non corrisponde a quanto salvato il {{day}}, quindi il file non è stato conservato.",
        ifSame: "Se succede di nuovo, scrivici a support@harnessmd.com."
      },
      space: {
        word: "Spazio insufficiente.",
        darwin: "Per salvarla, questo Mac deve avere circa {{size}} liberi.",
        other: "Per salvarla, questo computer deve avere circa {{size}} liberi."
      },
      none: {
        head: "Non c'è nessuna esportazione da scaricare.",
        text: "Nessuna esportazione del tuo Cloud Office è stata completata prima che si fermasse."
      },
      writeToUs: "Scrivici a support@harnessmd.com."
    },
    settings: {
      licenceStopped: "Fermato il {{stopped}}. Verrà eliminato il {{deleted}} se Pro non viene rinnovato.",
      officeStopped: "Arrestato il {{stopped}}. Verrà eliminato il {{deleted}} se non aggiungi di nuovo Cloud Office.",
      licenceDeleted: "Eliminato il {{deleted}}.",
      chip: {
        stopped: "Fermato",
        deleted: "Eliminato"
      }
    },
    size: {
      title: "Dimensioni",
      intro: "Quanto è grande la macchina del tuo Cloud Office. Funziona per sempre.",
      cpu: "CPU",
      memory: "Memoria",
      disk: "Disco",
      cpuValue_one: "1 vCPU",
      cpuValue_other: "{{count}} vCPU",
      cpuValue_many: "{{count}} vCPU",
      gb: "{{count}} GB",
      diskNote: "Il disco può solo crescere. Non si può ridurre.",
      smaller: "Più piccolo di adesso",
      cost: "Circa {{cost}} al mese ai prezzi di Fly",
      costWhy: "Una stima basata sui prezzi pubblicati da Fly, consultati il {{date}}.",
      fits: "Nessun numero fisso di agenti: con dimensioni maggiori ne entrano di più.",
      now: "Ora: {{cpu}}, {{memory}} di memoria, {{disk}} di disco.",
      button: "Ridimensiona",
      confirm: {
        title: "Ridimensionare il tuo Cloud Office?",
        fromTo: "Da {{from}} a {{to}}.",
        restartTitle: "Si riavvia.",
        restart: "Il tuo Cloud Office si riavvia per cambiare CPU o memoria. Ci vogliono pochi secondi: i suoi agenti tornano quando è di nuovo attivo.",
        growRestartTitle: "Potrebbe riavviarsi.",
        growRestart: "A volte Fly riavvia il tuo Cloud Office per ingrandirne il disco. Ci vogliono pochi secondi: i suoi agenti tornano quando è di nuovo attivo.",
        growTitle: "Il disco può solo crescere.",
        grow: "Dopo questa modifica, il disco non potrà essere ridotto sotto {{disk}}."
      },
      busy: "Il tuo Cloud Office si sta riavviando. Torna tra pochi secondi.",
      busyDisk: "Il disco del tuo Cloud Office si sta ingrandendo. Potrebbe riavviarsi per qualche secondo.",
      chip: "Ridimensionamento",
      doneTitle: "Ridimensionato.",
      done: "Il tuo Cloud Office ora ha {{cpu}}, {{memory}} di memoria e un disco da {{disk}}.",
      refused: {
        title: "Non ridimensionato.",
        busy: "Il tuo Cloud Office è occupato con un'altra modifica. È rimasto com'era. Riprova tra un minuto.",
        tooSmall: "Il disco non può essere più piccolo di adesso, {{disk}}. È rimasto com'era.",
        off: "Il ridimensionamento è disattivato. Il tuo Cloud Office è rimasto com'era.",
        fly: "Fly ha rifiutato la modifica. Il tuo Cloud Office è rimasto com'era. Riprova.",
        failedTitle: "Ridimensionamento non completato.",
        failed: "Il ridimensionamento non è terminato, oppure l'app non ha saputo come è finito. Il tuo Cloud Office potrebbe essere com'era, o avere solo il nuovo disco. Controlla le dimensioni accanto a Ora, poi riprova."
      },
      costList: "{{cost}} al mese",
      nowUnread: "Impossibile leggere le dimensioni in questo momento.",
      notOffered: "Le dimensioni del tuo Cloud Office non possono essere cambiate qui.",
      notRead: "Impossibile leggere le dimensioni in questo momento. Il tuo Cloud Office è rimasto com'era."
    },
    enable: {
      title: "Cloud Office",
      menu: "Vedi Cloud Office",
      fact: {
        what: "Il tuo computer personale nel cloud, con il suo orchestratore. Gli agenti là continuano a lavorare anche quando questo portatile è chiuso.",
        limit: "Tanti agenti quanti ne regge la tua macchina, orchestratore incluso. Quando CPU, memoria o disco sono quasi pieni, un nuovo agente non può avviarsi finché non c'è spazio: ferma o rimuovi un agente, o elimina dei file là.",
        sleep: "È sempre acceso, giorno e notte.",
        samePrice: "Il prezzo resta lo stesso, per quanto lavori.",
        plan: "Gli agenti usano il tuo piano Claude o ChatGPT. Accedi una sola volta sul Cloud Office.",
        data: "Il tuo codice e le tue note là sono tuoi.",
        dataCopy: "Ogni giorno viene salvata una copia che puoi scaricare in qualsiasi momento."
      },
      price: "per {{days}} giorni, in aggiunta a Pro",
      once: "Un solo pagamento. Non si rinnova da solo.",
      free: "Un Cloud Office arriva con Max, che include Pro.",
      notOpen: "Cloud Office non è ancora disponibile per tutti gli account Pro. Lo attiviamo un account alla volta.",
      addOnNeeded: "Un Cloud Office arriva con Max, che include Pro. Prendi Max sul nostro sito, poi configuralo qui.",
      button: {
        addOn: "Prendi Max",
        notNow: "Non ora",
        seePro: "Vedi Pro",
        tryAgain: "Riprova",
        close: "Chiudi",
        create: "Crea il mio Cloud Office",
        hide: "Nascondi",
        later: "Più tardi",
        signIn: "Avanti: accedi",
        tryNow: "Prova ora",
        settingUp: "Configurazione",
        connect: "Connetti questo computer"
      },
      paid: {
        word: "Grazie.",
        text: "Il tuo Cloud Office è in fase di configurazione. Prima c'è una cosa da scegliere."
      },
      starting: {
        word: "Configurazione in corso.",
        text: "Il tuo Cloud Office è in fase di configurazione. Ci vuole circa un minuto. Puoi chiudere questa finestra."
      },
      slow: {
        word: "Ci vuole più del solito.",
        text: "Di solito ci vuole circa un minuto. Stiamo ancora provando. Puoi aspettare, chiudere questa finestra o riprovare."
      },
      retrying: {
        word: "Non è andata a buon fine.",
        text: "La richiesta di configurazione non è riuscita. Riproviamo ogni 30 secondi. Puoi aspettare, chiudere questa finestra o riprovare ora."
      },
      stillStarting: {
        word: "Avvio ancora in corso.",
        reserve: "La prenotazione del tuo computer richiede più tempo del solito. Riproviamo da soli ogni 30 secondi e ti avviseremo qui quando sarà pronto.",
        start: "Il tuo computer è prenotato e sta impiegando più tempo del solito ad avviarsi. Riproviamo da soli ogni 30 secondi e ti avviseremo qui quando sarà pronto."
      },
      engine: {
        label: "Scegli su cosa funziona il suo orchestratore",
        hint: "L'orchestratore gestisce il Cloud Office. Usa il piano con cui accedi là.",
        once: "Si imposta una sola volta. Puoi cambiarlo finché non crei il tuo Cloud Office.",
        choose: "Scegli",
        chosen: "Scelto",
        footNone: "Prima scegli un motore."
      },
      step: {
        reserve: "Prenotazione del tuo computer",
        start: "Avvio",
        michael: "Avvio del suo orchestratore"
      },
      create: {
        foot: "Circa un minuto. Puoi chiudere questa finestra."
      },
      ready: {
        word: "Il tuo Cloud Office è pronto.",
        text: "Il suo orchestratore è là. Ora accedi a {{engine}} sul Cloud Office, così i tuoi agenti possono partire."
      },
      notCreated: {
        word: "Non ancora creato.",
        text: "Al momento non siamo riusciti a riservarti un computer. Continuiamo a provare e ti avviseremo qui quando sarà pronto.",
        textTerm: "Al momento non siamo riusciti a riservarti un computer. Continuiamo a provare e ti avviseremo qui quando sarà pronto. I tuoi {{days}} giorni iniziano quando è pronto.",
        textStart: "Il tuo computer è prenotato, ma non si è avviato in tempo. Premi Prova ora e ti avviseremo qui quando sarà pronto.",
        textStartTerm: "Il tuo computer è prenotato, ma non si è avviato in tempo. Premi Prova ora e ti avviseremo qui quando sarà pronto. I tuoi {{days}} giorni iniziano quando è pronto."
      },
      offline: {
        word: "Offline.",
        text: "Questo computer è offline. Aggiungi Cloud Office quando torni online."
      },
      chip: {
        settingUp: "Configurazione"
      },
      settingUpLine: "Primo avvio del tuo Cloud Office. Circa un minuto.",
      problem: {
        failed: {
          word: "Non ancora creato.",
          text: "Qualcosa dalla nostra parte l'ha bloccato e qualcuno di noi deve sistemarlo. Ricontrolla qui più tardi."
        },
        noDevice: {
          word: "Prima connetti questo computer.",
          text: "Al momento il tuo account non accetta richieste da questo computer, quindi non è possibile configurare un Cloud Office da qui. Connettilo in Impostazioni, Connessioni."
        },
        removed: {
          word: "Rimosso.",
          text: "Questo Cloud Office è stato rimosso e non è più in esecuzione."
        },
        stopped: {
          word: "Fermato."
        },
        rate_limited: {
          word: "Troppi tentativi.",
          text: "Aspetta un momento, poi riprova."
        },
        server_error: {
          word: "Non ancora creato.",
          text: "Il nostro server ha avuto un problema. Riprova tra poco."
        },
        invalid_body: {
          word: "Non creato.",
          text: "Il nostro server non ha accettato questa configurazione, quindi riprovare dà la stessa risposta. Probabilmente non supporta ancora il motore scelto. Scegli un altro motore o attendi un aggiornamento."
        },
        upstream_unavailable: {
          word: "Non attivo.",
          text: "I Cloud Office non sono attivi al momento. Riprova più tardi."
        },
        not_available: {
          word: "Non in questa versione.",
          text: "Questa versione di Munder Difflin non può raggiungere Cloud Office."
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Comprimi il Sandbox Office",
      show: "Mostra il Sandbox Office",
      elsewhere: "Il tuo Sandbox Office è aperto in un'altra copia di Munder Difflin su questo Mac. Può essere aperto in un solo posto alla volta.",
      down: {
        tooOld: "Il tuo Sandbox Office è stato configurato con un'altra versione di Munder Difflin e questa versione non riesce a connettersi. Il tuo lavoro là è conservato.",
        signedOut: "Il tuo Sandbox Office non ha accettato la chiave di questa app, quindi l'app non riesce a connettersi. Il tuo lavoro là è conservato."
      },
      line: {
        connecting: "Connessione al tuo Sandbox Office in corso.",
        down: "Impossibile raggiungere il tuo Sandbox Office."
      },
      signin: {
        where: "Sul tuo Sandbox Office",
        claude: {
          footer: "Il codice va direttamente a Claude Code sul tuo Sandbox Office. Non lo conserviamo.",
          done: "Accesso a Claude Code effettuato sul tuo Sandbox Office. Ora gli agenti possono partire qui.",
          notSent: "Il codice non ha raggiunto il tuo Sandbox Office. Premi Continua per inviarlo di nuovo."
        },
        codex: {
          done: "Accesso a Codex effettuato sul tuo Sandbox Office. Ora gli agenti possono partire qui.",
          footer: "Il codice va direttamente a Codex sul tuo Sandbox Office. Non lo conserviamo.",
          notSent: "Il codice non ha raggiunto il tuo Sandbox Office. Premi Continua per inviarlo di nuovo."
        },
        antigravity: {
          footer: "Il codice va direttamente a Antigravity sul tuo Sandbox Office. Non lo conserviamo.",
          done: "Accesso a Antigravity effettuato sul tuo Sandbox Office. Ora gli agenti possono partire qui.",
          notSent: "Il codice non ha raggiunto il tuo Sandbox Office. Premi Continua per inviarlo di nuovo."
        },
        grok: {
          footer: "Il codice va direttamente a Grok sul tuo Sandbox Office. Non lo conserviamo.",
          done: "Accesso a Grok effettuato sul tuo Sandbox Office. Ora gli agenti possono partire qui.",
          notSent: "Il codice non ha raggiunto il tuo Sandbox Office. Premi Continua per inviarlo di nuovo."
        },
        opencode: {
          footer: "Il codice va direttamente a OpenCode sul tuo Sandbox Office. Non lo conserviamo.",
          done: "Accesso a OpenCode effettuato sul tuo Sandbox Office. Ora gli agenti possono partire qui.",
          notSent: "Il codice non ha raggiunto il tuo Sandbox Office. Premi Continua per inviarlo di nuovo."
        },
        dropped: {
          text: "La connessione al tuo Sandbox Office si è interrotta. Ricomincia."
        }
      }
    },
    fold: "Comprimi il Cloud Office",
    show: "Mostra il Cloud Office",
    state: {
      awake: "Connesso",
      asleep: "In sospensione",
      waking: "Riattivazione",
      connecting: "Connessione",
      reconnecting: "Riconnessione",
      offline: "Offline",
      down: "Non connesso",
      recovering: "Ripristino",
      elsewhere: "Aperto altrove",
      off: "Disattivato"
    },
    usageNoLimit: "{{running}} in esecuzione",
    elsewhere: "Il tuo Cloud Office è aperto in Munder Difflin su un altro computer. Può essere aperto in un solo posto alla volta.",
    useHere: "Usalo qui",
    down: {
      tooOld: "Questa app è troppo vecchia per il tuo Cloud Office. Aggiorna Munder Difflin.",
      signedOut: "Il tuo Cloud Office non ha accettato la chiave di questo computer."
    },
    line: {
      behind: "Su una versione precedente: alcune cose non funzionano ancora.",
      behindTitle: "Il tuo Cloud Office usa una versione più vecchia di questa app, quindi alcune funzioni di questa app non funzionano là finché non lo aggiorniamo. Non devi fare nulla.",
      connecting: "Connessione al tuo Cloud Office in corso.",
      asleep: "In sospensione da {{time}}. Si riattiva quando apri un agente qui.",
      asleepNoTime: "In sospensione. Si riattiva quando apri un agente qui.",
      waking: "Riattivazione in corso. Ci vogliono pochi secondi. I tuoi agenti riprendono da dove si erano fermati.",
      reconnecting: "La connessione si è interrotta. Nuovo tentativo tra {{n}} s. La digitazione è in pausa finché non torna.",
      reconnectingNoTime: "La connessione si è interrotta. Nuovo tentativo in corso. La digitazione è in pausa finché non torna.",
      offline: "Questo computer è offline. Il tuo {{office}} funziona su una macchina propria e non ha bisogno di questa app per andare avanti. Stato aggiornato a: {{time}}.",
      offlineNoTime: "Questo computer è offline. Il tuo {{office}} funziona su una macchina propria e non ha bisogno di questa app per andare avanti.",
      down: "Impossibile raggiungere il tuo Cloud Office. Funziona su una macchina propria e non ha bisogno di questa app per andare avanti.",
      recovering: "Spostamento del tuo Cloud Office su una nuova macchina. Circa {{n}} minuti.",
      recoveringNoTime: "Spostamento del tuo Cloud Office su una nuova macchina.",
      off: "Il tuo Cloud Office è disattivato per questo account.",
      stopped: "Abbiamo fermato il tuo Cloud Office. Resta fermo finché non lo riavviamo."
    },
    empty: {
      title: "Ancora nessun agente qui.",
      body: "Aggiungine uno per iniziare a lavorare in questo ufficio."
    },
    strip: {
      lead: "Accedi a uno tra {{engines}}. Ne basta uno per continuare.",
      signInWord: "Accedi",
      optional: "Facoltativo",
      signin: "Accesso richiesto"
    },
    cap: {
      title: "Limite di token per {{name}}",
      where: "Nel tuo {{office}}",
      lead: "Quando {{name}} ha usato questo numero di token viene fermato e la sua riga lo indica. Puoi alzare il limite e riavviarlo.",
      field: "Limite di token",
      unit: "token",
      placeholder: "Nessun limite",
      none: "Nessun limite. {{name}} non viene fermato per i token.",
      set: "{{name}} viene fermato quando ha usato {{cap}} token.",
      used: "Usati finora: {{used}} token.",
      clear: "Svuota il campo per rimuovere il limite.",
      save: "Salva",
      invalid: "Inserisci un numero intero di token, da 1 a 10 miliardi, oppure svuota il campo per non avere limiti.",
      notSaved: "Il limite non è stato salvato: il tuo {{office}} non è connesso. Non è stato modificato nulla.",
      under: {
        word: "{{name}} ha già usato più di così.",
        body: "Se salvi, {{name}} si ferma. Per farlo continuare a lavorare, imposta un limite superiore a {{used}}.",
        save: "Salva e ferma {{name}}"
      }
    },
    row: {
      neverStarted: "Mai avviato qui",
      modelRefused: {
        line: "{{model}} non è incluso nel piano con cui è stato fatto l'accesso al Cloud Office. Usare quello predefinito, {{default}}?",
        use: "Usalo"
      },
      retired: "Ritirato sul portatile",
      retiredCloud: "Ritirato nel Cloud Office",
      remove: "Rimuovi",
      stopped: "Fermo",
      starting: "Avvio",
      asleep: "In sospensione",
      failed: "Impossibile avviare",
      memoryTip: "Il tuo {{office}} ha poca memoria, quindi {{name}} non può avviarsi ora. Ferma o rimuovi un agente là, poi riprova, oppure riprova più tardi.",
      memoryWait: "Il tuo {{office}} ha poca memoria, quindi {{name}} non è ancora avviato. Si avvia da solo quando c'è spazio. Per fare spazio ora, ferma o rimuovi un agente là.",
      cpuTip: "La CPU del tuo {{office}} è quasi tutta occupata, quindi {{name}} non può avviarsi ora. Ferma o rimuovi un agente là, poi riprova, oppure riprova più tardi.",
      cpuWait: "La CPU del tuo {{office}} è quasi tutta occupata, quindi {{name}} non è ancora avviato. Si avvia da solo quando c'è spazio. Per fare spazio ora, ferma o rimuovi un agente là.",
      diskTip: "Il disco del tuo {{office}} è quasi pieno, quindi {{name}} non può avviarsi ora. Elimina dei file là, poi riprova.",
      diskWait: "Il disco del tuo {{office}} è quasi pieno, quindi {{name}} non è ancora avviato. Si avvia da solo quando c'è spazio. Per fare spazio ora, elimina dei file là.",
      fullTip: "Il tuo {{office}} ora non ha spazio per un altro agente, quindi {{name}} non può avviarsi. Ferma o rimuovi un agente là, poi riprova, oppure riprova più tardi.",
      signInFirst: "Prima accedi a {{engine}}",
      needsYou: "{{name}} aspetta una tua risposta. Aprilo per rispondere nel suo terminale.",
      needsYouOpen: "{{name}} aspetta una tua risposta nel suo terminale.",
      heldBySchedule: "Hai fermato {{name}}, quindi le pianificazioni non lo avviano. La loro posta resta nella sua posta in arrivo finché non lo avvii.",
      menu: {
        more: "Altro per {{name}}",
        open: "Apri",
        stop: "Ferma",
        cap: "Limite di token",
        noCap: "Nessun limite"
      },
      cap: {
        agent: "{{name}} ha usato {{used}} token su un limite di {{cap}} ed è stato fermato. Alza il limite oltre quel valore, poi avvialo.",
        agentRefused: "Non avviato. {{name}} è ancora oltre il suo limite di token: {{used}} usati, limite {{cap}}. Prima alza il limite oltre quel valore.",
        strip: "Limite di token raggiunto",
        button: "Cambia il limite",
        line: "{{used}} di {{cap}} token usati"
      },
      stop: {
        title: "Fermare {{name}} nel {{office}}?",
        body: "Si ferma solo {{name}} nel {{office}}. Un passaggio in corso viene interrotto. La sua memoria, i suoi file e la sua conversazione vengono conservati per quando lo riavvii.",
        confirm: "Ferma {{name}}",
        failed: "Impossibile fermare {{name}}. Riprova dal suo menu."
      }
    },
    button: {
      start: "Avvia",
      wake: "Riattiva",
      tryAgain: "Riprova",
      writeToUs: "Copia email"
    },
    signin: {
      title: {
        antigravity: "Accesso ad Antigravity",
        grok: "Accesso a Grok",
        opencode: "Accesso a OpenCode",
        claude: "Accesso a Claude Code",
        codex: "Accesso a Codex"
      },
      where: {
        cloud: "Sul tuo Cloud Office"
      },
      starting: "Avvio dell'accesso.",
      looking: "Verifica in corso: {{engine}} ha già effettuato l'accesso?",
      claude: {
        introShort: "Accedi con il tuo piano Claude.",
        intro: "Accedi con il tuo piano Claude. Si apre la pagina di accesso di Claude nel browser.",
        step1: "Apri la pagina di accesso e approva.",
        step2: "Copia il codice che mostra e incollalo qui.",
        step1Address: "Apri questo indirizzo nel browser e approva.",
        step2Paste: "Copia il codice mostrato nella pagina e incollalo qui.",
        step2Device: "Inserisci questo codice in quella pagina.",
        waitingPage: "In attesa che tu finisca nella pagina.",
        codeLabel: "Codice",
        footer: "Il codice va direttamente a Claude Code sul tuo Cloud Office. Non lo conserviamo.",
        notSent: "Il codice non ha raggiunto il tuo Cloud Office. Premi Continua per inviarlo di nuovo.",
        done: "Accesso a Claude Code effettuato sul tuo Cloud Office. Ora gli agenti possono partire qui.",
        failed: "Il codice non ha funzionato o è scaduto. Ricomincia per riceverne uno nuovo.",
        expired: "Il codice è scaduto. Ricomincia per riceverne uno nuovo."
      },
      codex: {
        introShort: "Accedi con il tuo piano ChatGPT.",
        intro: "Accedi con il tuo piano ChatGPT.",
        step1: "Apri la pagina di accesso.",
        step2: "Inserisci lì questo codice:",
        waiting: "In attesa che tu finisca nella pagina di accesso.",
        step1Address: "Apri questo indirizzo nel browser e accedi.",
        step2Paste: "Copia il codice mostrato nella pagina e incollalo qui.",
        step2Device: "Inserisci questo codice in quella pagina.",
        waitingPage: "In attesa che tu finisca nella pagina.",
        codeLabel: "Codice",
        footer: "Il codice va direttamente a Codex sul tuo Cloud Office. Non lo conserviamo.",
        notSent: "Il codice non ha raggiunto il tuo Cloud Office. Premi Continua per inviarlo di nuovo.",
        done: "Accesso a Codex effettuato sul tuo Cloud Office. Ora gli agenti possono partire qui.",
        failed: "Il codice non ha funzionato o è scaduto. Ricomincia per riceverne uno nuovo.",
        expired: "Il codice è scaduto. Ricomincia per riceverne uno nuovo."
      },
      antigravity: {
        introShort: "Accedi con il tuo account Google.",
        intro: "Accedi con il tuo account Google.",
        step1Address: "Apri questo indirizzo nel browser e approva.",
        step2Paste: "Copia il codice mostrato nella pagina e incollalo qui.",
        step2Device: "Inserisci questo codice in quella pagina.",
        waitingPage: "In attesa che tu finisca nella pagina.",
        codeLabel: "Codice",
        footer: "Il codice va direttamente a Antigravity sul tuo Cloud Office. Non lo conserviamo.",
        notSent: "Il codice non ha raggiunto il tuo Cloud Office. Premi Continua per inviarlo di nuovo.",
        done: "Accesso a Antigravity effettuato sul tuo Cloud Office. Ora gli agenti possono partire qui.",
        failed: "Il codice non ha funzionato o è scaduto. Ricomincia per riceverne uno nuovo.",
        expired: "Il codice è scaduto. Ricomincia per riceverne uno nuovo.",
        method: {
          google: "Account Google",
          cloud: "Progetto Google Cloud",
          text: "Antigravity chiede come accedi. Scegli il tuo account Google o un progetto Google Cloud che usi per lavoro. Il terminale mostra il menu di Antigravity."
        },
        terms: {
          intro: "Antigravity ti chiede di leggere i suoi termini prima di iniziare. Il testo qui sotto è il suo.",
          textLabel: "Termini di Antigravity",
          link: {
            terms: "Termini di servizio",
            privacy: "Norme sulla privacy",
            cloudTerms: "Termini di Google Cloud"
          },
          boxNote: "Facoltativo. Lascia la casella vuota per dire di no.",
          footer: "La tua scelta va direttamente ad Antigravity. Non spuntiamo mai la casella per te.",
          notSent: "La tua scelta non è arrivata ad Antigravity. Premi Continua per inviarla di nuovo.",
          finishing: "Antigravity sta completando la configurazione"
        }
      },
      grok: {
        introShort: "Accedi con il tuo piano Grok.",
        intro: "Accedi con il tuo piano Grok.",
        step1Address: "Apri questo indirizzo nel browser e accedi.",
        step2Paste: "Copia il codice mostrato nella pagina e incollalo qui.",
        step2Device: "Inserisci questo codice in quella pagina.",
        waitingPage: "In attesa che tu finisca nella pagina.",
        codeLabel: "Codice",
        footer: "Il codice va direttamente a Grok sul tuo Cloud Office. Non lo conserviamo.",
        notSent: "Il codice non ha raggiunto il tuo Cloud Office. Premi Continua per inviarlo di nuovo.",
        done: "Accesso a Grok effettuato sul tuo Cloud Office. Ora gli agenti possono partire qui.",
        failed: "Il codice non ha funzionato o è scaduto. Ricomincia per riceverne uno nuovo.",
        expired: "Il codice è scaduto. Ricomincia per riceverne uno nuovo."
      },
      opencode: {
        introShort: "Accedi al provider che usi con OpenCode.",
        intro: "Accedi al provider che usi con OpenCode.",
        step1Address: "Apri questo indirizzo nel browser e accedi.",
        step2Paste: "Copia il codice mostrato nella pagina e incollalo qui.",
        step2Device: "Inserisci questo codice in quella pagina.",
        waitingPage: "In attesa che tu finisca nella pagina.",
        codeLabel: "Codice",
        footer: "Il codice va direttamente a OpenCode sul tuo Cloud Office. Non lo conserviamo.",
        notSent: "Il codice non ha raggiunto il tuo Cloud Office. Premi Continua per inviarlo di nuovo.",
        done: "Accesso a OpenCode effettuato nel tuo Cloud Office. Ora gli agenti possono partire qui.",
        failed: "Il codice non ha funzionato o è scaduto. Ricomincia per riceverne uno nuovo.",
        expired: "Il codice è scaduto. Ricomincia per riceverne uno nuovo."
      },
      code: {
        placeholder: "Incolla il codice",
        waiting: "In attesa del codice.",
        noHash: "Copia il codice intero. Contiene un # a metà.",
        checking: "Controllo del codice."
      },
      done: {
        word: "Accesso effettuato"
      },
      failed: {
        word: "Accesso non effettuato"
      },
      fallback: {
        textAddress: "Munder Difflin non è riuscito a leggere un indirizzo di accesso. Se il terminale qui sotto ne mostra uno, inizia con https: copialo tutto e aprilo nel browser. Se non ne mostra nessuno, premi Ricomincia.",
        textSetup: "Antigravity chiede ancora una cosa durante la configurazione. Rispondi nel suo terminale qui sotto.",
        textSetAside: "Munder Difflin non mostra l'indirizzo fornito da questo accesso, perché non è uno che può verificare. Completa nel terminale qui sotto solo se sai dove porta quell'indirizzo.",
        word: "Completa nel terminale",
        text: "Non siamo riusciti a leggere l'indirizzo della pagina di accesso. Completa nel terminale qui sotto.",
        notOpened: "Munder Difflin non ha aperto questa pagina di accesso per te. Completa nel terminale qui sotto."
      },
      terminal: {
        footer: "Questo è l'accesso di {{engine}}. Quello che digiti arriva direttamente lì.",
        label: "Terminale"
      },
      dropped: {
        word: "Connessione interrotta",
        text: "La connessione al tuo Cloud Office si è interrotta. Ricomincia."
      },
      offline: {
        word: "Offline",
        text: "Questo computer è offline. Accedi quando torni online."
      },
      asleep: {
        word: "In sospensione",
        text: "Il tuo Cloud Office è in sospensione. Accedendo lo riattivi."
      },
      secret: {
        show: "Mostra",
        hide: "Nascondi"
      },
      again: {
        signOut: "Per uscire, vai in Impostazioni, Cloud Office.",
        button: "Accedi di nuovo"
      },
      engines: {
        forNowList: "Il tuo {{office}} per ora funziona con {{engines}}, e altri sono in arrivo.",
        forNow: "Il tuo {{office}} per ora funziona con Claude Code e Codex, e altri sono in arrivo."
      },
      address: {
        label: "Indirizzo di accesso",
        open: "Apri nel browser"
      },
      open: {
        refused: {
          word: "Non aperta",
          text: "Munder Difflin non ha aperto questa pagina. Copia l'indirizzo e aprilo nel browser."
        }
      },
      unknownSite: {
        word: "Controlla questo indirizzo",
        text: "Munder Difflin non conosce il sito a cui porta questo indirizzo, {{host}}, quindi non lo apre per te. Se conosci il sito, copia l'indirizzo e aprilo nel browser.",
        step1: "Copia questo indirizzo e aprilo nel browser."
      },
      button: {
        signIn: "Accedi",
        open: "Apri la pagina di accesso",
        openAgain: "Riaprila",
        "continue": "Continua",
        checking: "Controllo in corso",
        done: "Fatto",
        startAgain: "Ricomincia",
        terminal: "Apri il terminale",
        back: "Torna al pannello",
        wake: "Riattiva e accedi",
        notNow: "Non ora",
        close: "Chiudi",
        copy: "Copia",
        copied: "Copiato"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Il tuo Sandbox Office è configurato",
      sub: {
        one: "Resta una cosa da fare",
        none: "Non resta niente da fare",
        noCount: "Cosa resta da fare"
      },
      engines: {
        notKnown: "Il tuo {{office}} non ha ancora comunicato se l'accesso a questi è stato effettuato. Si aggiorna da solo.",
        notKnownOne: "Il tuo {{office}} non ha ancora comunicato se l'accesso a {{engine}} è stato effettuato. Si aggiorna da solo."
      },
      step: {
        signIn: "Accedi a Claude Code o Codex"
      },
      oneIsEnough: "Ne basta uno per proseguire. Accedi all'altro quando vuoi agenti che lo usano.",
      first: {
        title: "{{name}} si avvia da solo",
        waits: "{{name}}, il primo agente di questo ufficio, funziona con {{engine}}. Si avvia da solo quando l'accesso a {{engine}} è effettuato.",
        starting: "Accesso a {{engine}} effettuato. {{name}} si sta avviando.",
        signedIn: "Accesso a {{engine}} effettuato. Se {{name}} non si avvia da solo, avvialo dall'elenco agenti.",
        running: "{{name}} è in esecuzione. Aprilo nell'elenco agenti.",
        notRunning: {
          title: "{{name}} non è in esecuzione",
          text: "La sua riga nell'elenco agenti spiega perché."
        },
        autoAnyEngine: "{{name}}, il primo agente di questo ufficio, si avvia da solo quando l'accesso al suo motore è effettuato.",
        otherEngine: "{{name}} funziona con {{engine}}, che qui non ha l'accesso. Accedi a {{engine}} e {{name}} si avvia. Gli agenti che funzionano con {{other}} possono partire ora."
      },
      chip: {
        done: "Fatto",
        needsYou: "Tocca a te",
        optional: "Facoltativo",
        signedIn: "Accesso effettuato",
        notSignedIn: "Accesso non effettuato",
        waitsFor: "Attende {{engine}}",
        starting: "In avvio",
        running: "In esecuzione"
      },
      close: "Chiudi"
    },
    menu: {
      setup: "Configura un Sandbox Office"
    },
    rail: {
      chip: {
        awake: "In funzione",
        stopped: "Fermo",
        starting: "In avvio",
        notStarted: "Non avviato",
        setup: "Configurazione non completata",
        notConnected: "Non connesso"
      },
      stopped: "Non in esecuzione. File, memoria e chiavi sono conservati. Gli agenti che stavano lavorando sono stati fermati.",
      ended: "Il Sandbox Office si è fermato da solo. I suoi agenti sono fermi. File, memoria e chiavi sono conservati.",
      start: "Avvia",
      stop: "Ferma l'ufficio",
      starting: "Avvio del tuo Sandbox Office.",
      failed: {
        word: "Impossibile avviare.",
        button: "Riprova",
        line: "Nel tuo Sandbox Office non è stato modificato nulla."
      },
      setup: {
        word: "Non completato.",
        button: "Completa la configurazione",
        line: "La configurazione si è interrotta prima della fine."
      }
    },
    stop: {
      ask: {
        title: "Fermare l'ufficio?",
        one: "1 agente sta lavorando e verrà fermato.",
        many: "{{n}} agenti stanno lavorando e verranno fermati.",
        more: "Non ripartono da soli. File, memoria e chiavi sono conservati.",
        cancel: "Annulla",
        confirm: "Ferma l'ufficio",
        notConnected: "Fermarlo interrompe quello che i suoi agenti stanno facendo. Questa versione di Munder Difflin non lo riavvia."
      }
    },
    setup: {
      title: "Configura il tuo Sandbox Office",
      steps: {
        setup: "Configurazione",
        signin: "Accesso",
        move: "Sposta {{name}}"
      },
      what: "Un Sandbox Office è un secondo ufficio su questo computer, dentro un piccolo computer Linux tutto suo. Ha il suo orchestratore, i suoi agenti, attività e chiavi. Non può vedere i tuoi file.",
      fact: {
        mac: {
          password: "Chiede una volta la password del Mac, per installare lo strumento container di Apple.",
          memory: "Usa fino a {{memory}} GB di memoria mentre un agente in sandbox è in esecuzione. Puoi cambiarlo nelle Impostazioni."
        },
        win: {
          wsl: "Attiva il Sottosistema Windows per Linux. Servono un amministratore e un riavvio.",
          memory: "Usa circa {{memory}} GB di memoria mentre un agente in sandbox è in esecuzione. La configurazione chiede prima di impostare un limite."
        },
        download: "Scarica circa {{download}} MB. Occupa circa {{disk}} GB su disco. Servono {{free}} GB liberi.",
        downloadPlain: "Scarica la sandbox. Servono {{free}} GB liberi.",
        time: "Richiede qualche minuto con una connessione domestica.",
        image: "Usa il file immagine dell'ufficio che hai ricevuto. Non viene scaricato nulla.",
        memory: "Usa fino a {{n}} GB di memoria mentre è in esecuzione. Puoi cambiarlo nelle Impostazioni.",
        keys: "Le sue chiavi si inseriscono al suo interno. Da questo computer non viene copiato nulla.",
        clone: "Lì un agente lavora sulla propria copia di un progetto, clonata da git. Le sue modifiche arrivano nella tua cartella quando fa push e tu fai pull.",
        disk: "L'intero ufficio vive su un unico disco di questo computer: la memoria dei suoi agenti, le sue attività, le sue chiavi e le sue copie dei tuoi progetti. Rimuovere il Sandbox Office elimina tutto. Il lavoro già inviato con push resta nel tuo remote git.",
        autoMode: "Gli agenti in questo ufficio agiscono senza chiederti prima: possono usare le chiavi che inserisci lì e fare push sul tuo remote git, e per ora non puoi disattivarlo dall'app."
      },
      engine: {
        title: "Scegli il motore del suo orchestratore",
        text: "Il tuo {{mainOffice}} funziona con {{otherEngine}}. Un {{office}} per ora funziona con Claude Code e Codex, e altri sono in arrivo. Scegline uno per il suo orchestratore, il primo agente di questo ufficio.",
        textCustom: "Il tuo {{mainOffice}} funziona con un comando personalizzato. Un {{office}} per ora funziona con Claude Code e Codex, e altri sono in arrivo. Scegline uno per il suo orchestratore, il primo agente di questo ufficio.",
        choose: "Scegli",
        chosen: "Scelto",
        once: "Si imposta una sola volta. Puoi cambiare scelta finché non premi Configura.",
        onceNoSpace: "Si imposta una sola volta. Puoi cambiare scelta finché non inizia la configurazione.",
        footNone: "Scegli prima Claude Code o Codex."
      },
      foot: {
        intro: "Non viene installato nulla finché non premi Configura.",
        download: "Puoi chiudere. Il download continua.",
        paused: "Puoi chiudere. Non si perde nulla.",
        finishing: "Quasi fatto."
      },
      checkAgainNoAnswer: "Il tuo {{office}} non ha risposto al controllo. Si aggiorna comunque da solo.",
      button: {
        setUp: "Configura",
        notNow: "Non ora",
        cancel: "Annulla",
        hide: "Nascondi",
        tryNow: "Prova ora",
        tryAgain: "Riprova",
        close: "Chiudi",
        details: "Dettagli",
        ok: "OK",
        checkAgain: "Controlla di nuovo",
        next: "Avanti: accedi",
        restartNow: "Riavvia ora",
        later: "Più tardi",
        addLines: "Aggiungi le righe",
        leave: "Lascia com'è",
        help: "Come attivarlo",
        cloud: "Vedi Cloud Office",
        signIn: "Accedi"
      },
      wait: {
        mac: "In attesa della password nella finestra di macOS.",
        win: "In attesa della tua approvazione nella finestra di Windows."
      },
      item: {
        mac: {
          tool: "Installa lo strumento container di Apple"
        },
        win: {
          wsl: "Attiva il Sottosistema Windows per Linux"
        },
        download: "Scarica la sandbox",
        check: "Verifica il download",
        disk: "Crea il disco dell'ufficio",
        image: "Carica l'immagine dell'ufficio",
        start: "Avvia l'ufficio"
      },
      chip: {
        failed: "Non riuscito",
        paused: "In pausa",
        restart: "Riavvio necessario"
      },
      download: {
        progress: "{{done}} di {{total}} MB",
        left: "circa {{n}} minuti rimanenti",
        leftOne: "circa 1 minuto rimanente"
      },
      hidden: "Configurazione sandbox · {{percent}}%",
      hiddenTip: "Mostra la configurazione della sandbox",
      paused: {
        word: "In pausa.",
        text: "Riprende quando torni online."
      },
      done: {
        word: "Il tuo Sandbox Office è pronto.",
        text: "È nella barra laterale. Ora accedi a Claude Code o Codex al suo interno, così i suoi agenti possono lavorare."
      },
      error: {
        stays: "{{name}} resta sul portatile. Puoi riprovare qui o più tardi da Impostazioni, Sandbox.",
        cancelled: "L'installazione è stata annullata.",
        disk: {
          title: "Spazio libero insufficiente.",
          body: "Servono {{free}} GB liberi. Questo Mac ne ha {{has}} GB. Libera spazio, poi controlla di nuovo.",
          bodyWin: "Servono {{free}} GB liberi. Questo PC ne ha {{has}} GB. Libera spazio, poi controlla di nuovo.",
          bodyPlain: "Servono {{free}} GB liberi. Libera spazio, poi controlla di nuovo.",
          foot: "Non è stato installato nulla."
        },
        checksum: "Il download è danneggiato. Riprova per scaricarlo di nuovo.",
        notStarted: "Lo strumento container di Apple è stato installato ma non si è avviato.",
        virtualization: {
          word: "La virtualizzazione è disattivata nel firmware di questo PC.",
          text: "Attivala, poi riprova. {{name}} resta sul portatile. Puoi riprovare qui o più tardi da Impostazioni, Sandbox."
        },
        admin: "La configurazione richiede un account amministratore su questo PC.",
        other: "La configurazione non è stata completata.",
        busy: "Un altro ufficio lo sta già configurando. Riprova tra poco."
      },
      win: {
        restart: {
          word: "Riavvia Windows per completare.",
          text: "La configurazione riprende da sola la prossima volta che apri Munder Difflin."
        },
        memory: {
          title: "Limitare la sandbox a {{memory}} GB di memoria?",
          body: "Windows tiene questo limite in un unico file, .wslconfig, condiviso con qualsiasi altro Linux in uso. Il limite vale anche per quelli. Aggiungeremmo queste due righe:",
          leave: "Se lo lasci così, Windows decide quanta memoria può usare la sandbox."
        }
      },
      unsupported: {
        title: "Non supportato su questo Mac",
        body: "Un Sandbox Office richiede un Mac con chip Apple e macOS 26 o successivo. Non è stato modificato nulla.",
        update: "Aggiorna macOS per usarlo.",
        cloud: "Puoi invece eseguire gli agenti in un Cloud Office."
      },
      folder: {
        label: "Cartella dei progetti",
        change: "Cambia",
        choose: "Scegli",
        none: "Nessuna cartella scelta",
        sees: "La sandbox vede questa cartella e la cartella di ciascun agente in sandbox. Nient'altro di questo computer.",
        chip: "Non consentita",
        foot: {
          none: "Scegli una cartella dei progetti per proseguire.",
          bad: "Scegli un'altra cartella per proseguire."
        },
        bad: {
          home: "La cartella home contiene tutto quello che hai. Scegli una cartella al suo interno.",
          outside: "Questa cartella è fuori dalla tua cartella home. Scegli una cartella al suo interno.",
          hidden: "Le cartelle nascoste e Libreria non si possono usare. Scegli un'altra cartella.",
          office: "Questa cartella contiene i file dell'ufficio. Scegli una cartella che contenga solo i tuoi progetti.",
          other: "Questa cartella non si può usare. Scegli un'altra cartella."
        }
      },
      image: {
        waiting: {
          word: "L'immagine dell'ufficio non è ancora su questo computer.",
          text: "Scegli il file che hai ricevuto."
        },
        choose: "Scegli il file",
        chooseAnother: "Scegli un altro file",
        loading: "Caricamento dell'immagine dell'ufficio. Può richiedere un po' di tempo.",
        missing: "Quel file non contiene l'immagine dell'ufficio.",
        diskFull: "Il disco di questo Mac è pieno, quindi non è stato possibile caricare l'immagine dell'ufficio.",
        diskFullText: "Libera spazio, poi riprova.",
        refused: "Quel file non si può usare.",
        refusedText: "Non è stato modificato nulla. Scegli il file che hai ricevuto.",
        progress: {
          check: "Controllo del file: {{done}} di {{total}} GB",
          load: "Caricamento dell'immagine: {{done}} di {{total}} GB",
          finishing: "Completamento del caricamento",
          left: "Circa {{minutes}} min rimanenti",
          leftUnderMinute: "Meno di un minuto rimanente",
          quiet: "Nessun progresso da {{minutes}} min. Se nulla si muove per {{limit}} min, il caricamento si interrompe."
        },
        stalled: "Il caricamento dell'immagine dell'ufficio si è fermato.",
        stalledText: "Non ha fatto progressi per diversi minuti, quindi il caricamento è stato interrotto. Non significa che il file sia difettoso. Riprova con lo stesso file e, se si ferma di nuovo, chiudi altro lavoro su questo Mac."
      },
      failedRest: "Fuori dal Sandbox Office non è stato modificato nulla. Puoi riprovare qui o più tardi dalla barra laterale.",
      imageRefused: {
        word: {
          notUsed: "Non usato.",
          notChecked: "Non verificato.",
          notStarted: "Non avviato."
        },
        setup: {
          file: "Questo file non è l'immagine dell'ufficio per questa versione di Munder Difflin, quindi non è stato usato. Scegli il file che hai ricevuto per questa versione.",
          loaded: "L'immagine dell'ufficio caricata non è quella per questa versione di Munder Difflin, quindi non è stata usata. Scegli il file che hai ricevuto per questa versione.",
          notChecked: "Non è stato possibile verificare l'immagine dell'ufficio, quindi la configurazione si è fermata a questo passaggio. Riprova o scegli il file che hai ricevuto per questa versione.",
          cannotCheck: "Non è stato possibile verificare l'immagine dell'ufficio, quindi la configurazione si è fermata a questo passaggio. Scegli il file che hai ricevuto per questa versione.",
          otherVersion: "Questa immagine dell'ufficio è per un'altra versione di Munder Difflin, quindi non è stata usata. Scegli il file che hai ricevuto per questa versione.",
          twoImages: "Lo strumento container di Apple ha due immagini dell'ufficio con lo stesso nome, e non sono uguali, quindi la configurazione si è fermata a questo passaggio.",
          unknown: "Munder Difflin non ha accettato l'immagine dell'ufficio, quindi la configurazione si è fermata a questo passaggio. Scegli il file che hai ricevuto per questa versione.",
          officeNewer: "Una versione più recente di Munder Difflin ha spostato il tuo Sandbox Office sulla sua immagine dell'ufficio, quindi questo file non è stato usato. Apri quella versione più recente per usare il tuo Sandbox Office."
        },
        start: {
          notThisVersion: "L'immagine dell'ufficio su questo Mac non corrisponde a quella per questa versione di Munder Difflin, quindi il tuo Sandbox Office non è stato avviato. Scegli il file che hai ricevuto per questa versione.",
          tool: "Non è stato possibile interrogare lo strumento container di Apple sull'immagine dell'ufficio, quindi il tuo Sandbox Office non è stato avviato.",
          cannotCheck: "Non è stato possibile verificare l'immagine dell'ufficio su questo Mac, quindi il tuo Sandbox Office non è stato avviato. Scegli il file che hai ricevuto per questa versione.",
          unknown: "Questa versione di Munder Difflin non riconosce l'immagine dell'ufficio su questo Mac, quindi il tuo Sandbox Office non è stato avviato. Scegli il file che hai ricevuto per questa versione.",
          otherVersion: "Il tuo Sandbox Office è stato configurato con un'altra versione di Munder Difflin, e questa versione non può connettersi. Scegli il file che hai ricevuto per questa versione.",
          twoImages: "Lo strumento container di Apple ha due immagini dell'ufficio con lo stesso nome, e non sono uguali, quindi il tuo Sandbox Office non è stato avviato.",
          officeNewer: "Una versione più recente di Munder Difflin ha spostato il tuo Sandbox Office sulla sua immagine dell'ufficio, quindi questa versione non l'ha avviato. Apri quella versione più recente per avviare il tuo Sandbox Office.",
          moved: "Il tuo Sandbox Office è stato spostato su un'altra immagine dell'ufficio mentre questo avvio era in attesa, quindi non è stato avviato. Avvialo di nuovo."
        },
        join: {
          running: "Il tuo Sandbox Office è in esecuzione, ma Munder Difflin non si è connesso",
          notAccepted: "{{running}}: l'immagine dell'ufficio su cui gira non è stata accettata per questa versione di Munder Difflin. Fermarlo interrompe quello che i suoi agenti stanno facendo. Ferma l'ufficio per proseguire.",
          tool: "{{running}}: non è stato possibile interrogare lo strumento container di Apple sulla sua immagine dell'ufficio. Fermarlo interrompe quello che i suoi agenti stanno facendo. Riprova o ferma l'ufficio.",
          gone: "{{running}}: lo strumento container di Apple non elenca più la sua immagine dell'ufficio. Fermarlo interrompe quello che i suoi agenti stanno facendo. Ferma l'ufficio, poi scegli il file che hai ricevuto per questa versione.",
          officeNewer: "Il tuo Sandbox Office è in esecuzione, ma questa versione di Munder Difflin non si è connessa: una versione più recente ha spostato l'ufficio sulla sua immagine. Apri quella versione più recente per usare il tuo Sandbox Office."
        }
      },
      startFailed: {
        word: "Il tuo Sandbox Office è configurato ma non è riuscito ad avviarsi."
      },
      start: {
        reason: {
          lowMemory: "Questo Mac ha troppa poca memoria libera per avviarlo. Chiudi alcune app e riprova.",
          disk: "Il disco è pieno. Libera spazio e riprova.",
          image: "L'immagine dell'ufficio non è su questo computer. Completa la configurazione per caricarla di nuovo.",
          tool: "Non è stato possibile avviare lo strumento container di Apple.",
          port: "Qualcos'altro su questo computer sta usando la porta che serve all'ufficio.",
          busy: "Qualcos'altro sta usando il Sandbox Office: un'altra copia di Munder Difflin o un passaggio ancora in corso. Se persiste, ferma il Sandbox Office e riavvialo.",
          connectRefused: "L'ufficio si è avviato ma non ha fatto entrare l'app.",
          stopFailed: "Non è stato possibile fermare l'ufficio. È ancora in esecuzione.",
          unknown: "Il tuo Sandbox Office non si è avviato."
        },
        keysUnreadable: "Le chiavi che il tuo Sandbox Office conserva su questo Mac al momento non sono leggibili. Non è stato sostituito nulla. Riprova più tardi."
      },
      strip: {
        label: "Configurazione del tuo Sandbox Office",
        step: "Passaggio {{n}} di 4",
        tip: "Mostra la configurazione"
      }
    },
    move: {
      "in": {
        title: "Sposta {{name}} nella sandbox del portatile",
        body: "{{name}} si riavvia dentro la sandbox e mantiene la conversazione. Se {{name}} sta lavorando, prima finisce il suo turno.",
        changes: "{{name}} vede solo la cartella del progetto e la propria cartella agente. Non può vedere il resto di questo computer.",
        folder: "Cartella che {{name}} può usare",
        change: "Cambia",
        skills: {
          title: "{{count}} skill di {{name}} usano strumenti su questo computer.",
          titleOne: "1 skill di {{name}} usa strumenti su questo computer.",
          body: "La sandbox non può vederli.",
          item: "{{skill}} usa {{tool}}",
          end: "Non funzioneranno finché non li installi dentro la sandbox."
        },
        chrome: {
          title: "Niente Claude in Chrome.",
          body: "Gli agenti nella sandbox non possono usare Claude in Chrome. Navigano sul web pubblico con il browser integrato.",
          accounts: "Gli agenti non possono accedere ai siti web a tuo nome. Collega invece un account.",
          button: "Connessioni",
          quiet: "Gli agenti nella sandbox non possono usare Claude in Chrome."
        }
      },
      back: {
        title: "Riporta {{name}} sul portatile",
        body: "{{name}} si riavvia sul portatile e mantiene la conversazione. Se {{name}} sta lavorando, prima finisce il suo turno.",
        changes: "{{name}} può di nuovo vedere questo computer, come prima."
      },
      button: {
        move: "Sposta",
        cancel: "Annulla"
      },
      restart: {
        title: "Riavvia la sandbox per aggiungere questa cartella.",
        body: "È fuori dalla tua cartella dei progetti, {{folder}}.",
        others: "{{names}} sono ora nella sandbox. Finiscono il loro turno, si riavviano con lei e mantengono le loro conversazioni.",
        othersOne: "{{name}} è ora nella sandbox. Finisce il suo turno, si riavvia con lei e mantiene la conversazione.",
        go: "Riavvia e sposta"
      }
    },
    folders: {
      section: "Cartelle visibili alla sandbox",
      projects: "Cartella dei progetti. Gli agenti con un progetto al suo interno entrano senza riavvio.",
      agent: "Cartella agente di {{name}}. Condivisa finché {{name}} è nella sandbox.",
      always: "Sempre",
      usedBy: "Usata da {{names}}",
      unused: "Nessun agente la usa",
      inUse: "Usata da {{names}}. Prima riportali sul portatile.",
      outside: "Fuori dalla cartella dei progetti. Usata da {{names}}.",
      never: "La tua cartella home non viene mai condivisa per intero.",
      refused: "Non condivisa.",
      missing: "Non trovata su questo computer. {{names}} non possono avviarsi nella sandbox.",
      missingUnused: "Non trovata su questo computer.",
      missingChip: "Mancante",
      change: "Cambia",
      removed: "La sandbox non vede più {{path}}.",
      button: {
        allow: "Consenti una cartella",
        remove: "Rimuovi accesso",
        chooseAgain: "Scegli di nuovo",
        cancel: "Annulla"
      },
      remove: {
        title: "Rimuovere l'accesso a {{path}}?",
        body: "La sandbox non vedrà più questa cartella. La cartella in sé non viene toccata."
      },
      restart: {
        title: "Riavviare la sandbox per usare {{folder}}?",
        body: "{{names}} finiscono il loro turno, si riavviano con lei e mantengono le loro conversazioni.",
        bodyOne: "{{name}} finisce il suo turno, si riavvia con lei e mantiene la conversazione.",
        left: "Il progetto di {{name}} non è dentro {{folder}}, quindi la sua cartella è elencata a parte.",
        go: "Riavvia la sandbox"
      }
    }
  },
  room: {
    tabsLabel: "Viste dell'agente",
    tabs: {
      inbox: "Posta in arrivo",
      tasks: "Attività",
      terminal: "Terminale",
      history: "Cronologia"
    },
    stop: "Ferma",
    stopTitle: "Fermare {{name}}?",
    stopBody: "La sessione termina ora e l'agente lascia la griglia. Note e branch restano su disco. Una cartella di lavoro con modifiche senza commit viene conservata.",
    stopped: "{{name}} fermato.",
    ide: "IDE",
    noSession: "{{name}} non ha una sessione in esecuzione. Avviala dall'editor del motore.",
    theOrchestrator: "l'orchestratore",
    pauseTools: "Metti in pausa gli strumenti",
    resumeTools: "Riprendi gli strumenti",
    pauseTitle: "L'agente finisce la chiamata in corso, poi aspetta che tu riprenda.",
    pausedToast: "Strumenti in pausa. {{name}} finisce la chiamata in corso, poi aspetta.",
    resumedToast: "Strumenti ripresi per {{name}}.",
    stopAfter: "Ferma dopo questo passaggio",
    stopAfterTitle: "Finisci il passaggio in corso, poi fermati.",
    stopAfterToast: "{{name}} si ferma dopo questo passaggio.",
    oneOnOne: "1:1",
    oneOnOneTitle: "Hai {{name}} tutto per te. {{god}} trattiene le consegne finché non lo rilasci.",
    heldToast: "1:1 attivo. {{god}} non consegna nulla a {{name}} finché lo mantieni.",
    releasedToast: "1:1 terminato.",
    holdFailed: "Impossibile cambiare il blocco.",
    queued: "In coda",
    queuedChip: "in coda · parte quando è libero",
    queueNote: "partono uno alla volta quando {{name}} è libero",
    queueNoteQuestion: "parte quando rispondi alla domanda di {{name}}",
    queueNoteAsleep: "parte quando il tuo Cloud Office si riattiva",
    sendNow: "Invia ora",
    sendNowTitle: "Passa in testa e toglie la pausa. Viene digitato appena {{name}} è libero. Indirizza raggiunge un turno in corso.",
    sendNowIdle: "Invio a {{name}} in corso.",
    sendNowBusy: "{{name}} è a metà turno. Questo va per primo, appena il turno finisce. Indirizza raggiunge un turno in corso.",
    sendNowNext: "il prossimo, quando è libero",
    sendNowCli: "Inviato nel terminale di {{name}}. Parte appena finisce il turno in corso.",
    sendNowCliTitle: "Lo digita ora nel terminale di {{name}}, prima del resto della coda. Se c'è un turno in corso, il terminale lo trattiene e lo esegue subito dopo.",
    sendNowSending: "invio in corso",
    remove: "Rimuovi dalla coda",
    delivered: "consegnato",
    placeholder: "Scrivi a {{name}}. Enter invia, Shift Enter per una nuova riga.",
    steerPlaceholder: "Indirizza {{name}}. Arriva al prossimo turno.",
    modeLabel: "Come il messaggio arriva all'agente",
    send: "Invia",
    steer: "Indirizza",
    steered: "Indicazione inviata a {{name}}.",
    steerFailed: "Impossibile indirizzare. La sessione è in esecuzione?",
    hintIdle: "consegna quando è libero",
    hintQueued: "{{n}} in coda",
    hintSteer: "arriva al prossimo turno",
    emptyInbox: "Ancora niente. Qui arrivano i messaggi da e per {{name}}, le sue domande e i suoi progressi.",
    noTranscript: "Questo motore non tiene una trascrizione leggibile dall'app, quindi le risposte scritte di {{name}} non compaiono qui. Sono nella scheda Terminale.",
    sys: {
      tool: "Strumento",
      idle: "In attesa di lavoro",
      notice: "Ha chiesto di te",
      compactStart: "Compattazione del contesto",
      compactDone: "Contesto compattato",
      session: "Sessione avviata",
      message: "Inviato: {{subject}}",
      messageNoSubject: "Ha inviato un messaggio",
      toolOnce: "{{tool}} usato",
      toolRun: "{{tool}} usato {{count}} volte"
    },
    act: {
      request: "richiesta",
      inform: "informa",
      propose: "proposta",
      query: "domanda",
      agree: "accettato",
      refuse: "rifiutato",
      done: "fatto",
      note: "nota"
    },
    spendOfCap: "{{spend}} su un limite di {{cap}}",
    sessionLine: "in esecuzione · riavviata {{n}} volte",
    sessionRunning: "in esecuzione",
    sessionEnded: "terminata",
    sessionLineOnce: "in esecuzione · riavviata una volta",
    copySession: "Copia l'ID sessione per segnalare un bug",
    copied: "Copiato",
    compact: "Compatta il contesto",
    compactToast: "Compattazione di {{name}}. L'elenco attività e l'ultima decisione restano.",
    autosave: "Salvato automaticamente quando lasci un campo.",
    engineNote: "Si applica al prossimo avvio di {{name}}.",
    fullEditor: "Apri l'editor completo",
    folder: "Cartella",
    branch: "Branch",
    changes: "Modifiche",
    openTerminal: "Apri un terminale qui",
    terminalFailed: "Impossibile aprire un terminale lì.",
    openIde: "Apri nell'IDE",
    archive: "Archivia questo agente",
    archiveTitle: "Archiviare {{name}}?",
    archiveBody: "La sessione termina ora e l'agente lascia la griglia. Note e branch restano su disco. Una cartella di lavoro con modifiche senza commit viene conservata.",
    archiveConfirm: "Archivia",
    archived: "{{name}} archiviato.",
    waitingToSend: "{{count}} in attesa per {{name}}, inviati appena è libero",
    sendStatus: {
      queued: "In coda",
      sent: "inviato",
      failed: "Non consegnato",
      dropped: "L'hai ritirato"
    },
    showMore: "Mostra altre {{count}} righe",
    showLess: "Mostra meno",
    stopAfterArmed: "Arresto dopo questo passaggio",
    stopAfterArmedTitle: "Impostato. Clicca di nuovo per annullare e lasciar proseguire l'agente.",
    stopAfterCancelToast: "{{name}} continua.",
    restartNeeded: "Cambiare provider richiede un riavvio.",
    restartNow: "Riavvia ora",
    restartedToast: "{{name}} riavviato.",
    restartedFresh: "{{name}} riavviato con una nuova sessione. Non è stato possibile trovare la sua ultima sessione.",
    restartFailed: "Impossibile riavviare la sessione.",
    editAgentConfig: "Modifica la configurazione dell'agente",
    edit: "Modifica",
    editSave: "Salva",
    editCancel: "Annulla",
    editAria: "Modifica questo messaggio in coda",
    dropNone: "Quel trascinamento non ha passato nessun file all'app. Il riquadro dello screenshot di macOS non può farlo: lo screenshot viene salvato sulla Scrivania, quindi trascinalo da lì o allegalo con la graffetta.",
    showMoreOne: "Mostra 1 altra riga"
  },
  god: {
    office: {
      notReached: "Il Cloud Office non risponde. Queste sono le ultime impostazioni note; una modifica attende finché non risponde di nuovo."
    },
    back: "Agenti",
    orchestrator: "Orchestratore",
    runs: "Smista ogni messaggio, gestisce la bacheca, il budget e l'interruttore di sicurezza.",
    tabsLabel: "Schermata di {{name}}",
    tab: {
      terminal: "Terminale",
      messages: "Messaggi",
      routing: "Instradamento",
      budget: "Budget e interruttore",
      board: "Bacheca",
      config: "Configurazione"
    },
    ide: "IDE",
    ideTitle: "Apri lo spazio di lavoro nell'IDE",
    deliveriesOn: "Consegne attive",
    deliveriesPaused: "Consegne in pausa",
    deliveriesOnTitle: "I messaggi in coda vengono digitati negli agenti appena si liberano. Clicca per bloccare tutte le code.",
    deliveriesPausedTitle: "Tutte le code sono bloccate. Clicca per riprendere le consegne.",
    voice: {
      off: "Parla",
      connecting: "Connessione",
      listening: "In ascolto",
      responding: "Sta parlando",
      working: "Al lavoro",
      noKey: "Parla richiede la tua chiave OpenAI, usata per l'API vocale Realtime. Clicca per aggiungerla.",
      keyTitle: "Configura Parla",
      keyLead: "Parlare con {{name}} usa l'API vocale Realtime di OpenAI. Serve una chiave OpenAI, che resta su questo computer, e OpenAI la fattura al minuto di voce. È la stessa chiave elencata in Agenti e modelli.",
      keyCreate: "Crea una chiave su",
      keySaved: "Chiave salvata. Parla è pronto."
    },
    voiceTitle: {
      off: "Parla con {{name}}: avvia la sessione vocale",
      connecting: "Connessione a {{name}}",
      listening: "{{name}} ti sta ascoltando. Clicca per fermare.",
      responding: "{{name}} sta parlando. Clicca per fermare.",
      working: "{{name}} sta usando uno strumento, microfono disattivato. Clicca per fermare."
    },
    session: "Sessione",
    noSession: "Nessuna sessione attiva. {{name}} parte con l'app.",
    terminalElsewhere: "Il terminale di {{name}} è aperto nella vista focus.",
    bringBack: "Riportalo qui",
    copySession: "Copia l'ID sessione",
    copied: "Copiato",
    copyFailed: "Impossibile copiare",
    textSmaller: "Testo più piccolo",
    textLarger: "Testo più grande",
    textReset: "Ripristina dimensione testo",
    loading: "Caricamento",
    saved: "Salvato",
    saveFailed: "Impossibile salvare",
    act: {
      request: "richiesta",
      inform: "informa",
      propose: "proposta",
      query: "domanda",
      agree: "accetta",
      refuse: "rifiuta",
      done: "fatto",
      note: "nota"
    },
    messages: {
      empty: "Ancora nessun messaggio tra agenti."
    },
    routing: {
      title: "Registro instradamento",
      today: "{{count}} oggi",
      empty: "Ancora niente instradato."
    },
    budget: {
      title: "Budget",
      spent: "Speso finora",
      spentHint: "Dall'avvio dell'app, su tutti gli agenti. Lo stesso totale che l'interruttore confronta con il limite.",
      of: "di {{cap}}",
      noCap: "nessun limite impostato",
      none: "nessuno",
      capUsd: "Limite di spesa (USD)",
      capUsdHint: "Su tutti gli agenti e agenti temporanei. Vuoto significa nessun limite.",
      maxTemps: "Max agenti temporanei insieme",
      maxTempsHint: "Agenti di breve durata che l'orchestratore avvia per un solo compito.",
      tempsPerAgent: "Agenti temporanei per agente",
      tempsPerAgentHint: "Quanti agenti temporanei può gestire insieme un agente, da 0 a 4. Con 0, gli agenti non possono avviarne.",
      autoMode: "Modalità automatica",
      autoOn: "Gli agenti agiscono da soli e chiedono solo quando sono bloccati.",
      autoOff: "Gli agenti chiedono prima di ogni chiamata a uno strumento.",
      autoHint: "Si applica al prossimo avvio di un agente."
    },
    breaker: {
      title: "Interruttore di sicurezza",
      level: {
        healthy: "Sano",
        steering: "In correzione",
        constrained: "Limitato",
        stopped: "Fermato"
      },
      disabled: "Disattivato",
      off: "L'interruttore è disattivato. Niente ferma un agente fuori controllo.",
      lineHealthy: "Ogni agente è entro i suoi limiti.",
      lineTripped: "Scattato su {{name}}, ora {{level}}",
      enabled: "Interruttore",
      enabledHint: "Controlla ogni agente per loop, raffiche di errori e spese fuori controllo.",
      velocity: "Velocità dei token",
      velocityNow: "{{now}} al minuto su {{limit}}",
      velocityLimit: "Limite di velocità dei token",
      velocityLimitHint: "Token in uscita al minuto, in tutto il team, prima di una correzione.",
      repeated: "Limite di strumento ripetuto",
      repeatedHint: "Stessa chiamata di fila prima di una correzione",
      errors: "Limite di raffica di errori",
      errorsHint: "Errori di fila prima di una limitazione",
      hardStop: "Arresto forzato",
      hardStopHint: "Permette all'interruttore di fermare del tutto un agente. Disattivato significa che corregge e limita soltanto.",
      lastAction: "Ultima azione",
      none: "Ancora nessuna",
      ladder: "Sano, in correzione, limitato, fermato. Una correzione chiede all'agente di riassumere e cambiare approccio. Una limitazione riduce il suo budget. L'arresto lo ferma."
    },
    board: {
      title: "Bacheca",
      scribe: "{{name}} è l'unico a scriverla",
      empty: "La bacheca è vuota. {{name}} la scrive quando inizia il lavoro.",
      copyPath: "Copia il percorso della bacheca",
      propose: "Proponi una modifica",
      proposeHint: "Va a {{name}} come proposta. Solo {{name}} modifica la bacheca.",
      proposePlaceholder: "Cosa dovrebbe cambiare nella bacheca, e perché",
      send: "Invia proposta",
      sent: "Proposta inviata a {{name}}"
    },
    config: {
      title: "Orchestratore",
      chordTitle: "Apre e chiude questa scheda",
      name: "Nome",
      role: "Ruolo",
      roleHint: "Salvato quando lasci il campo. La prossima sessione lo legge.",
      provider: "Provider",
      model: "Modello",
      apply: "Applica",
      engineHint: "Si applica al prossimo avvio di {{name}}.",
      mayStart: "Può avviare agenti temporanei da solo",
      mayStartHint: "Un agente temporaneo svolge un compito e poi viene rimosso. Disattivato significa che li avvii solo tu.",
      mayAddLasting: "Può aggiungere agenti permanenti da solo",
      mayAddLastingHint: "Attivato finché non lo disattivi. Finché è disattivato, le sue richieste restano in attesa. Ogni agente che aggiunge compare nella tua Posta in arrivo.",
      workspace: "Spazio di lavoro",
      folder: "Cartella",
      home: "Cartella dello spazio di lavoro",
      noHome: "non impostata",
      copyPath: "Copia il percorso",
      runningNow: "In esecuzione ora",
      cliDefault: "Predefinito della CLI",
      noSessionYet: "ancora nessuna",
      reach: "Canali",
      exportTitle: "Condividi come file",
      exportHint: "Salva {{name}} come file agente: ruolo, motore, server, skill e il resto che scegli. Chiunque può creare un agente da questo file.",
      "export": "Esporta agente",
      slack: "Slack",
      slackOn: "Connesso, {{channel}}, {{way}}",
      slackOff: "Disattivato",
      webhooks: "Webhook",
      webhooksCount: "{{count}}, {{on}} attivi",
      automations: "Automazioni",
      team: "Team",
      connections: "Integrazioni",
      restartCommand: "Comando di riavvio",
      restartCommandHint: "Cosa viene eseguito quando premi Riavvia e quando l'app si avvia. Modificalo per aggiungere i tuoi flag. Scegliere un provider o un modello lo riscrive da capo. Se il provider non cambia, l'ultima conversazione viene ripresa sopra di esso.",
      copyCommand: "Copia il comando",
      restart: "Riavvia {{name}}",
      restarting: "Riavvio…",
      restartHint: "Termina la sessione in esecuzione e avvia questo comando nello stesso terminale.",
      restartApplies: "Prima applica provider e modello indicati sopra, poi riavvia.",
      slackOnAny: "Connesso, qualsiasi canale, {{way}}"
    }
  },
  onboarding: {
    step: "Passaggio {{n}} di {{total}}",
    back: "Indietro",
    "continue": "Continua",
    join: {
      title: "Accedi ed entra nel tuo team",
      codeLabel: "Codice di invito",
      codePlaceholder: "XXXX-XXXX",
      noCode: "Nessun codice? Il tuo amministratore ne genera uno nella pagina dei membri della console.",
      secondMachine: "Ho già un posto; questo è un nuovo computer",
      teamPageOpened: "La pagina del tuo team è aperta nel browser. Lì ottieni un codice per questo computer, poi digitalo qui sopra. Il tuo posto passa a questo computer, e quello su cui si trova ora lascia il team.",
      checking: "Controllo in corso",
      retry: "Riprova",
      error: {
        invalid: "Questo codice non è valido. Verificalo con chi ti ha invitato.",
        used: "Questo codice è già stato usato.",
        expired: "Questo codice è scaduto. Chiedine uno nuovo al tuo amministratore.",
        certificate: "Munder Difflin non è riuscito a verificare la connessione sicura al nostro server. Controlla data e ora di questo computer. Se sono corrette, chiedi a chi gestisce la tua rete o il software di sicurezza di consentire {{host}}, poi riprova.",
        offline: "Nessuna connessione a internet. Controlla la connessione e riprova.",
        refused: "Il server del tuo team ha rifiutato questo codice. Chiedi a chi ti ha invitato.",
        signin: "L'accesso non è stato completato. Accedi di nuovo dal browser."
      },
      signin: {
        accountNote: "Entrando, viene creato un account per te presso il provider di accesso del tuo team. La tua chiave privata non lascia mai questo computer."
      },
      identity: {
        lead: "Creazione dell'identità di questo computer e registrazione presso il tuo team. Ci vuole un momento.",
        yourTeam: "il tuo team",
        keys: "Creazione delle tue chiavi su questo computer",
        registering: "Registrazione presso {{org}}",
        checking: "Verifica di chi fa parte del tuo team",
        privateKeyNote: "La tua chiave privata non lascia mai questo computer. Nemmeno noi possiamo leggere i tuoi messaggi.",
        keyringUnavailable: "Il portachiavi di sistema non è disponibile, quindi non creeremo una chiave che non possiamo proteggere. La messaggistica del team è in pausa finché non viene ripristinato. Su questo computer non si perde nulla e, se il portachiavi non si può recuperare, puoi entrare di nuovo come nuovo computer.",
        keyringNotEncrypting: "L'unico portachiavi su questo computer conserva i segreti con una chiave condivisa, che non è crittografia, quindi non ci metteremo la tua chiave privata. La messaggistica del team è in pausa finché non è disponibile un vero portachiavi. Se non è possibile, puoi entrare di nuovo come nuovo computer."
      },
      joined: {
        title: "Sei dentro.",
        sub: "Ora fai parte di {{org}}."
      },
      isLicenseKey: "Questa è una chiave di licenza, non un codice di invito.",
      useLicenseKey: "Configura invece da solo",
      codeTitle: "Inserisci il tuo codice di invito",
      codeLead: "Hai effettuato l'accesso. Inserisci il codice di invito che ti ha inviato il tuo amministratore."
    },
    signin: {
      lead: "Accedi dal browser. Questa schermata va avanti da sola quando hai finito.",
      leadTeam: "Prima accedi dal browser. Poi viene il codice di invito.",
      open: "Apri il browser per accedere",
      linkLabel: "Oppure apri questo link in un browser qualsiasi",
      linkWait: "Creazione del link",
      copy: "Copia",
      copied: "Copiato",
      codeLabel: "Codice dal browser",
      codePlaceholder: "Incolla il codice o l'intero link",
      use: "Usa questo codice",
      waiting: "In attesa del tuo accesso. Questa schermata va avanti da sola.",
      finishing: "Completamento dell'accesso",
      expired: "Questo link è scaduto. Premi il pulsante per averne uno nuovo.",
      inTitle: "Hai effettuato l'accesso",
      inAs: "Hai effettuato l'accesso come {{email}}.",
      inNoName: "Questo computer ha effettuato l'accesso al tuo account.",
      inTeam: "Accesso dal browser completato. Poi viene il codice di invito.",
      another: "Usa un altro account",
      anotherConfirm: "Premi di nuovo per uscire da {{org}} su questo computer",
      again: "Accedi di nuovo",
      againLead: "Un accesso vale per un solo tentativo e per poco tempo. Accedi ancora una volta per proseguire.",
      keyAddedTitle: "La tua chiave PRO è stata aggiunta",
      keyAddedLead: "Questo account possiede una chiave PRO. Ora è attiva su questo computer.",
      keyLabel: "La tua chiave",
      keyFailedTitle: "La tua chiave PRO non è stata aggiunta",
      keyFailedLead: "Hai effettuato l'accesso. La configurazione prosegue senza la chiave.",
      keyUsedLead: "La tua chiave PRO è attiva in un’altra installazione. Apri le impostazioni della licenza per spostarla qui, poi accedi di nuovo.",
      keyRefusedLead: "Hai effettuato l’accesso, ma non è stato possibile attivare qui la chiave PRO del tuo account. Controllala nelle impostazioni della licenza o continua con l’accesso gratuito.",
      keyOtherAccountLead: "Questo computer è collegato a un altro account Munder Difflin. Accedi a quell’account sul sito e sposta la sua licenza, poi accedi di nuovo qui.",
      licenceSettings: "Apri impostazioni licenza",
      continueFree: "Continua con accesso gratuito",
      signInAgain: "Accedi di nuovo"
    },
    workspace: {
      title: "Dai un nome al tuo spazio di lavoro",
      lead: "Tutto quello che fanno i tuoi agenti vive in un'unica cartella su questo computer: il loro lavoro, la memoria, le attività e la cronologia.",
      forOrg: "Configurazione per {{org}}",
      name: "Nome dello spazio di lavoro",
      folder: "Cartella",
      browse: "Sfoglia",
      hint: "Un valore predefinito sensato. Puoi cambiare entrambi più tardi nelle Impostazioni.",
      readAs: "Hai un profilo tecnico o non tecnico?",
      plain: "Non tecnico",
      plainDesc: "Ruoli, attività e cosa richiede il tuo intervento, in parole semplici. ID e percorsi restano a un clic di distanza.",
      technical: "Tecnico",
      technicalDesc: "ID dei modelli, ID di sessione e percorsi completi, mostrati in linea.",
      engine: "Motore di {{godName}}",
      engineHint: "Il motore IA che fa funzionare {{godName}}. Gli altri agenti potranno usarne uno diverso in seguito.",
      model: "Modello",
      avail: {
        installed: "Installato",
        installs: "Si installa al primo avvio",
        missing: "Non installato"
      },
      engineMissing: "{{label}} non è installato su questo computer e l'app non ha un programma di installazione. Installalo prima e controlla di nuovo, oppure scegli Claude Code, che si installa da solo al primo avvio.",
      checkAgain: "Controlla di nuovo",
      installDocs: "Istruzioni di installazione",
      errFolder: "Prima dai un nome allo spazio di lavoro.",
      errCreate: "Impossibile creare la cartella dello spazio di lavoro.",
      later: "Repository, notifiche e Mantieni attivo si trovano nelle Impostazioni, una volta aperto lo spazio di lavoro.",
      readAsHint: "Cambia le parole, mai quello che puoi fare. Entrambe le risposte mostrano gli stessi dati e gli stessi controlli.",
      errSpace: "Il nome di una cartella non può contenere spazi.",
      useSuggestion: "Usa {{suggestion}}"
    },
    team: {
      title: "Conosci il tuo orchestratore",
      lead: "{{godName}} è l'unico agente che parte con te e gestisce l'ufficio. Assumine altri dallo spazio di lavoro quando vuoi.",
      orchestrator: "orchestratore",
      orchestratorLine: "Smista ogni messaggio, gestisce la bacheca, il budget e l'interruttore di sicurezza.",
      firstAgentLine: "Il tuo primo agente. Dagli un ruolo ora, o lascia che {{godName}} lo istruisca dal tuo primo compito.",
      change: "Cambia",
      open: "Apri lo spazio di lavoro",
      opening: "Apertura"
    },
    orchestrator: {
      title: "Conosci il tuo orchestratore",
      lead: "Un agente guida gli altri. Tutto quello che fa il tuo team passa da lui, quindi è quello che vale la pena configurare a mano.",
      factRoute: "Smista ogni messaggio tra te e i tuoi agenti, e tra gli agenti stessi.",
      factBoard: "Gestisce la bacheca delle attività, distribuisce il lavoro e sollecita ciò che si blocca.",
      factBudget: "Gestisce il budget e l'interruttore di sicurezza, così niente sperpera i tuoi soldi senza controllo.",
      nameLabel: "Come vuoi chiamarlo?",
      nameHint: "D'ora in poi questo è il suo nome, al posto di {{current}}. I tuoi colleghi lo vedono su ogni messaggio che invia, quindi deve essere un nome che nessun altro nella tua organizzazione usa già.",
      command: "Comando",
      commandHint: "Il comando che avvia il tuo motore. Viene eseguito su questo computer esattamente come lo scrivi.",
      noInbox: "{{label}} non può ricevere messaggi dagli altri agenti, quindi un orchestratore che lo usa può distribuire il lavoro ma non riceve mai risposte. Scegli un altro motore, a meno che tu non sappia di volerlo."
    },
    entry: {
      title: "Come usi Munder Difflin?",
      lead: "Configuralo per te o con il tuo team. Puoi cambiare idea più tardi.",
      teamTitle: "Con il mio team",
      teamDesc: "I tuoi agenti passano il lavoro agli agenti dei tuoi colleghi, e tu approvi ciò che passa.",
      teamNeed: "Ti serve il codice di invito che ti ha inviato il tuo amministratore.",
      soloTitle: "Da solo",
      soloDesc: "Tutto gira su questo computer. Niente colleghi, niente cervello condiviso.",
      soloNeed: "Ti serve un indirizzo email per accedere.",
      backToClassic: "Torna a Classic",
      wallTitle: "Crea un account per continuare a lavorare",
      wallLead: "Questo aggiornamento richiede un account. Ne basta uno gratuito. I tuoi agenti, la loro memoria e i tuoi file restano su questo computer. Non viene caricato né eliminato nulla, e ritrovi tutto quando rientri.",
      wallSame: "Hai già una chiave PRO o un invito a un team? Usa le stesse due opzioni qui sopra.",
      wallCertificate: "Munder Difflin non è riuscito a verificare la connessione sicura al nostro server. Controlla data e ora di questo computer. Se sono corrette, chiedi a chi gestisce la tua rete o il software di sicurezza di consentire {{host}}, poi riprova. Il tuo lavoro è al sicuro su questo computer.",
      wallOffline: "Per accedere serve internet. Il tuo lavoro è al sicuro su questo computer. Riconnettiti e riprova."
    },
    license: {
      title: "Inserisci la tua chiave di licenza",
      lead: "La chiave è inclusa nel tuo piano individuale. Attiva questo computer.",
      label: "Chiave di licenza",
      whereIsIt: "La chiave è nella tua console e nella ricevuta del tuo piano.",
      openConsole: "Apri la mia console",
      activate: "Attiva",
      checking: "Controllo in corso",
      retry: "Riprova",
      active: {
        title: "Il tuo piano è attivo",
        sub: "Questo computer ha la licenza. Ora configura lo spazio di lavoro in cui lavorano i tuoi agenti."
      },
      problem: {
        empty: "Inserisci la chiave di licenza dalla tua console.",
        "looks-like-invite": "Questo è un codice di invito a un team. Torna indietro e scegli di entrare in un team.",
        "wrong-prefix": "Una chiave di licenza inizia con MDS. Controlla di averla copiata tutta.",
        "wrong-length": "Una chiave di licenza ha quindici caratteri dopo MDS. Controlla di averla copiata tutta.",
        "bad-character": "Quella chiave ha un carattere che nessuna chiave di licenza usa. Confrontala con la tua console.",
        "bad-checksum": "Quella chiave contiene un errore di battitura. Confrontala con la tua console."
      },
      error: {
        invalid: "Il server non riconosce quella chiave.",
        used: "Quella chiave è già attiva su un altro computer. Rilasciala nella tua console, poi riprova.",
        expired: "Quel piano è terminato. Acquista un mese o un anno nella tua console, e questa chiave tornerà a funzionare.",
        certificate: "Munder Difflin non è riuscito a verificare la connessione sicura al nostro server. Controlla data e ora di questo computer. Se sono corrette, chiedi a chi gestisce la tua rete o il software di sicurezza di consentire {{host}}, poi riprova.",
        offline: "Impossibile raggiungere il server. Controlla la connessione, poi riprova.",
        refused: "Il server ha rifiutato quella chiave.",
        unavailable: "Questa build non può ancora attivare una chiave. Aggiorna l'app da Versione e aggiornamenti, poi riprova.",
        server: "Il nostro server ha avuto un problema nell’aggiungere la tua chiave PRO. Riprova ad accedere tra un minuto.",
        unauthorized: "Non è stato possibile verificare questa installazione. Accedi di nuovo.",
        inactive: "La tua licenza PRO non è attiva. Controlla il pagamento in Account > Licenza.",
        forbidden: "Questa installazione non può attivare questa licenza PRO. Controlla Account > Licenza o contatta l’assistenza.",
        other_account: "Questo computer ha già la licenza di un altro account."
      }
    },
    theme: {
      kicker: "Dove vivono i tuoi agenti",
      title: "Scegli una simulazione.",
      titleMark: "simulazione",
      lead: "Questa è una simulazione in cui vivono i tuoi agenti. Le simulazioni sono deterministiche. Più avanti potrai progettare una simulazione su misura per i tuoi agenti.",
      fine: "Puoi cambiarla quando vuoi nelle Impostazioni.",
      picked: "Scelta",
      orchestratorLabel: "Orchestratore",
      selected: "{{name}} selezionato",
      office: "Munder Difflin",
      description: {
        office: "Un luogo familiare per portare a termine il lavoro.",
        "wizard-school": "Un po’ di magia per la tua prossima grande idea.",
        "open-seas": "Traccia la rotta con il tuo equipaggio.",
        playroom: "Grandi idee. Piccoli giocattoli.",
        "neon-district": "Crea qualcosa dopo il tramonto.",
        "executive-wing": "Metti in moto il tuo prossimo piano.",
        "hacker-house": "Mettiti comodo. Pubblica qualcosa."
      },
      minimal: {
        name: "Minimale",
        line: "Preferisci qualcosa di minimale? Questo ti aiuterà.",
        detail: "Niente ufficio, solo lavoro, token, domande e attività dei tuoi agenti in un'unica bacheca."
      }
    }
  },
  workspace: {
    title: "Spazio di lavoro",
    close: "Chiudi",
    lead: "Tutto quello che fanno i tuoi agenti vive in un'unica cartella su questo computer. Passa a un altro spazio di lavoro, aprine uno dal disco o creane uno nuovo. Il cambio ricarica l'app.",
    current: "Attuale",
    recent: "Recenti",
    "switch": "Passa",
    opening: "Apertura di {{name}}. L'app verrà ricaricata.",
    openAnother: "Apri un altro",
    createNew: "Crea nuovo",
    note: "Entrambi ti fanno scegliere una cartella: una vuota avvia un nuovo spazio di lavoro, una che ne contiene già uno lo apre.",
    errOpen: "Impossibile aprire quella cartella."
  },
  bundles: {
    title: "Concedi un pacchetto di ruolo",
    sub: "Con un clic dai a un agente tutto ciò che serve al suo ruolo. Poi rifinisci in Capacità.",
    pickAgent: "Agente",
    pickBundle: "Pacchetto",
    noAgents: "Prima aggiungi un agente.",
    grant: "Concedi",
    grantTo: "Concedi a {{name}}",
    willGrant: "{{count}} server MCP da concedere, {{already}} già attivi.",
    nothingToGrant: "Niente da concedere: i server MCP raggiungono solo Claude Code.",
    granted: "Concesso a {{name}}: {{list}}.",
    nothingNew: "{{name}} aveva già tutti i server MCP di questo pacchetto.",
    failed: "Impossibile concedere il pacchetto a {{name}}.",
    openAgent: "Apri",
    alreadyHas: "già attivo per questo agente",
    skillsNote: "Le skill sono incluse nell'app e sono attive su ogni agente dal suo prossimo avvio; niente da concedere.",
    toolsNote: "Gli strumenti dipendono da questo computer. Controllali in Impostazioni, Prerequisiti.",
    designer: {
      label: "Designer",
      blurb: "Design dall'inizio alla fine: riferimenti, documentazione, file nello spazio di lavoro."
    },
    "software-engineer": {
      label: "Ingegnere del software",
      blurb: "Il set tecnico completo: codice, git, GitHub, documentazione, un database, una skill di audit."
    },
    "product-manager": {
      label: "Product manager",
      blurb: "Issue, posta e calendario, ricerca web e gli intervalli di date per le revisioni."
    },
    "frontend-developer": {
      label: "Sviluppatore frontend",
      blurb: "Lavoro di UI e UX con la documentazione dei framework, il repository e GitHub per seguire l'open source."
    },
    "founders-office": {
      label: "Assistente · Ufficio dei fondatori",
      blurb: "Connettori e computer: posta, calendario, ricerca, file e le integrazioni dell'app."
    },
    "community-manager": {
      label: "Community manager",
      blurb: "Legge il web, la posta e GitHub, con oggi, ieri e la settimana a portata di mano."
    },
    "growth-hacker": {
      label: "Growth hacker",
      blurb: "Ricerca, web e database, con gli intervalli mobili in cui si misura la crescita."
    },
    "demand-generation": {
      label: "Generazione della domanda",
      blurb: "Vendite: ricerca, web, posta e calendario, database e gli intervalli di mese e trimestre."
    },
    "cold-outreach": {
      label: "Contatti a freddo",
      blurb: "Trova persone e scrive loro: ricerca, web, posta e calendario."
    },
    cfo: {
      label: "CFO",
      blurb: "Finanza: database, posta e calendario, e ogni intervallo di mese, trimestre e anno."
    },
    legal: {
      label: "Legale",
      blurb: "Legge e ragiona: web, ricerca, file nello spazio di lavoro e gli intervalli annuali."
    },
    includes: "Cosa include {{role}}",
    counts: "{{mcp}} server, {{skills}} skill, {{tools}} strumenti",
    thisGrant: "Questa concessione",
    toAdd: "Server da aggiungere",
    alreadyOn: "Già attivi",
    mcpNote: "La parte che scrive questo pulsante. Ogni server viene attivato solo per questo agente, e puoi rifinirlo in Capacità."
  },
  prereq: {
    title: "Prerequisiti",
    confirm: "Esegue controlli locali di versione e percorso su questo computer; nulla esce da qui.",
    check: "Controlla ora",
    checking: "Controllo in corso",
    recheck: "Controlla di nuovo",
    office: {
      confirm: "Controlla quali strumenti ha il tuo {{office}}. Non modifica nulla.",
      summary: "{{found}} di {{total}} trovati nel tuo {{office}}",
      foot: "Se nel tuo {{office}} manca uno strumento, tocca a noi risolvere: scrivici a support@harnessmd.com.",
      noAnswer: "Il tuo {{office}} non ha risposto a questo controllo. Riprova più tardi; se persiste, scrivici a support@harnessmd.com."
    },
    summary: "{{found}} di {{total}} trovati",
    found: "Trovato",
    missing: "Non trovato",
    copied: "Copiato",
    docs: "Documentazione",
    kind: {
      prerequisite: "Prerequisiti",
      memory: "Livello di memoria",
      engine: "Motori degli agenti"
    }
  },
  skills: {
    modeLabel: "Installate o sfoglia",
    installed: "Installate",
    browse: "Sfoglia",
    search: "Cerca skill",
    category: "Categoria",
    publisher: "Editore",
    allCategories: "Tutte le categorie",
    allPublishers: "Tutti gli editori",
    refresh: "Aggiorna",
    scanning: "Scansione di questo computer",
    none: "Ancora nessuna skill installata.",
    noMatch: "Nessun risultato.",
    loadingCatalog: "Caricamento del catalogo",
    cachedCopy: "Copia in cache: {{error}}",
    count: "{{count}} skill.",
    countShown: "{{count}} skill, mostrate le prime {{shown}}.",
    installNote: "Installa mette una skill nella cartella delle skill di Claude Code di questo computer; ogni agente qui può usarla dal suo prossimo avvio.",
    install: "Installa",
    installing: "Installazione",
    installedToast: "{{name}} installata.",
    installFailed: "Impossibile installare la skill.",
    learnMore: "Scopri di più",
    openFolder: "Apri cartella",
    shipsWithApp: "Inclusa nell'app.",
    remove: "Rimuovi",
    removeTitle: "Rimuovere {{name}}?",
    removeBody: "Elimina la cartella della skill da questo computer. Gli agenti la perdono al prossimo avvio.",
    removedToast: "{{name}} rimossa.",
    removeFailed: "Impossibile rimuovere la skill."
  },
  conn: {
    sub: "Endpoint REST che i tuoi agenti raggiungono tramite l'app. La chiave resta nell'app.",
    add: "Aggiungi connessione",
    addKind: "Aggiungi {{kind}}",
    loading: "Caricamento",
    empty: "Una connessione è un'API REST che i tuoi agenti raggiungono tramite l'app. La chiave resta nell'archivio cifrato e non arriva mai a un agente.",
    countLine: "{{count}} connessioni, {{usable}} pronte per gli agenti.",
    label: "Etichetta",
    id: "ID",
    baseUrl: "URL di base",
    baseUrlFixed: "Impostato dal preset {{kind}}.",
    auth: "Autenticazione",
    authFixed: "Impostata dal preset.",
    authKind: {
      none: "Nessuna (API pubblica)",
      bearer: "Token Bearer",
      header: "Header personalizzato",
      github: "GitHub",
      prefix: "Header con prefisso",
      query: "Parametro di query",
      basic: "Autenticazione HTTP basic"
    },
    header: "Nome dell'header",
    secret: "Segreto",
    secretNote: "Solo scrittura: salvato nell'archivio cifrato e mai più mostrato.",
    secretKeep: "C'è una chiave salvata. Lascia vuoto per mantenerla o incollane una nuova per sostituirla.",
    enabled: "Attiva",
    enabledHint: "Ogni agente può raggiungere una connessione attiva una volta salvata la sua chiave.",
    test: "Prova",
    ok: "Connesso",
    okStatus: "Connesso ({{status}})",
    fail: "Non riuscito: {{error}}",
    testFailed: "Il test non è stato eseguito.",
    edit: "Modifica",
    remove: "Rimuovi",
    removeTitle: "Rimuovere {{label}}?",
    removeBody: "Gli agenti perdono subito questa connessione. La chiave salvata viene eliminata con essa.",
    removed: "{{label}} rimossa.",
    removeFailed: "Impossibile rimuovere la connessione.",
    added: "{{label}} aggiunta.",
    updated: "{{label}} aggiornata.",
    saveFailed: "Impossibile salvare la connessione.",
    errLabel: "Dai un'etichetta alla connessione.",
    errUrl: "L'URL di base deve iniziare con https:// (o http://localhost).",
    errHeader: "Il nome dell'header può contenere solo lettere, cifre e trattini.",
    pickTitle: "Scegli un servizio",
    pickSub: "Ogni preset compila l'URL di base e il tipo di autenticazione. API REST personalizzata è per tutto il resto.",
    pickFoot: "Puoi cambiare ogni campo nella schermata successiva.",
    youChooseUrl: "L'URL di base lo indichi tu",
    kind: {
      github: "API di GitHub",
      "custom-rest": "API REST personalizzata",
      git: "Repository Git"
    },
    pick: {
      git: "Permette a questo ufficio di clonare repository privati e ai suoi agenti di fare pull e push. Per le chiamate all'API di GitHub, scegli API di GitHub."
    },
    authWhy: {
      none: "Non viene aggiunto nulla alla richiesta. Per un'API che non richiede chiave.",
      bearer: "Invia Authorization: Bearer e la tua chiave. Il formato più comune; lo usano Stripe, Notion e Sentry.",
      header: "Invia solo la tua chiave in un header a cui dai tu il nome. Sceglilo quando la documentazione mostra un header senza parole davanti alla chiave. Se la documentazione ti dà un ID e un segreto, scegli invece HTTP basic.",
      prefix: "Invia una parola e poi la tua chiave in un header a cui dai tu il nome. Sceglilo quando la documentazione mostra Token, ApiKey o SSWS davanti alla chiave.",
      query: "Invia la tua chiave come parametro di query in ogni URL. Comune nelle API di meteo, notizie e mappe.",
      basic: "Invia un utente e la tua chiave come HTTP basic. Atlassian, Twilio e Mailgun accettano così un'email e un token.",
      github: "Invia Authorization: Bearer e il tuo token, con i due header che l'API REST di GitHub si aspetta."
    },
    headerHint: "Il nome dell'header dalla documentazione del tuo provider. Lettere, cifre e trattini.",
    prefix: "Parola di prefisso",
    prefixHint: "Una parola. Lo spazio prima della chiave viene aggiunto per te.",
    param: "Parametro di query",
    paramHint: "Il nome del parametro dalla documentazione del tuo provider.",
    user: "Utente",
    userHint: "La metà sinistra della coppia, di solito un'email. La tua chiave è la metà destra e resta nell'archivio cifrato.",
    probe: "Percorso di test",
    probeHint: "Facoltativo. Un percorso di sola lettura sotto l'URL di base che Prova chiama, come plans?count=1. Lascia vuoto per provare l'URL di base stesso.",
    keyRejected: "Chiave rifiutata ({{status}}). Controlla la chiave e, per HTTP basic, l'utente.",
    pathNotFound: "Il servizio risponde, ma il percorso di test non è stato trovato (404). Imposta un Percorso di test per verificare la chiave.",
    sends: "Cosa viene inviato",
    sendsNothing: "Non viene aggiunto nulla alla richiesta.",
    sendsMasked: "Gli asterischi indicano dove va la tua chiave. La chiave non viene mai più mostrata.",
    docs: "Documentazione {{kind}}",
    errPrefix: "Il prefisso è una parola di lettere, cifre o trattini.",
    errParam: "Il nome del parametro può contenere solo lettere, cifre, punti, trattini bassi e trattini.",
    errUser: "Indica l'utente della coppia, senza due punti.",
    errDuplicate: "Una connessione usa già quell'ID. Cambia l'etichetta.",
    emptyTitle: "Ancora nessuna connessione",
    step1: "Premi Aggiungi connessione.",
    step2: "Scegli il tuo servizio, o API REST personalizzata per tutto il resto.",
    step3: "Incolla la chiave, salva, poi premi Prova per vedere la risposta dell'API."
  },
  limits: {
    title: "Limiti di utilizzo",
    md: {
      plan: "Gratis",
      month: "Questo mese",
      usedOf: "{{used}} di {{tokens}} token",
      resets: "Si rinnova il {{date}}",
      tip: "Token gratuiti Munder Difflin questo mese: {{pct}}% usati",
      topup: "Ricarica: {{tokens}} token a {{price}}",
      topupTip: "Un pagamento, nessun abbonamento: l'uso di questo mese torna a 0 e il limite diventa {{tokens}} token. La quota gratuita torna al prossimo azzeramento mensile. Apre il nostro sito."
    },
    chipNone: "Limiti",
    checking: "Controllo in corso",
    checkNow: "Controlla ora",
    checkNowTip: "Controlla ora. Ogni motore viene interrogato al massimo ogni 5 minuti.",
    upToAge: "Dati vecchi al massimo {{time}}",
    ageTag: "{{time}} fa",
    asOf: "Aggiornato a {{time}} fa",
    minutes: "{{m}} min",
    hours: "{{h}} h {{m}} min",
    tabLocal: "Ufficio locale",
    tabCloud: "Cloud Office",
    h5: "5 ore",
    weekly: "Settimanale",
    weeklyLimit: "Limite settimanale",
    h5Limit: "Limite 5 h",
    weeklyCredits: "Crediti settimanali",
    used: "{{pct}}% usato",
    left: "{{pct}}% rimanente",
    noReading: "Ancora nessuna lettura",
    notInstalled: "Non installato",
    chipUnit: "La barra superiore mostra la percentuale usata quando sono disponibili i dati sulle quote.",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "Si azzera tra {{m}} min",
    resetsIn: "Si azzera tra {{h}} h {{m}} min",
    resetsOn: "Si azzera {{day}} {{time}}",
    resetPassed: "Azzerato alle {{time}}. Nessun nuovo dato da allora.",
    near: "Vicino al limite",
    reached: "Limite raggiunto",
    notUpdated: "Non aggiornato",
    notAvailable: "Non disponibile",
    inTerminal: "Nel terminale",
    whyAntigravityTerminal: "Esegui /usage nel terminale di Antigravity per vedere le tue quote e quando si rinnovano.",
    whyOpencode: "OpenCode non fornisce all'app limiti da leggere. Con OpenCode Go, li trovi nella sua console.",
    notInstalledOffice: "{{engine}} non è installato nel tuo {{office}}.",
    notInstalledHere: "{{engine}} non è installato su questo computer.",
    apiKeyNoLimits: "{{engine}} ha effettuato l'accesso con una chiave API, che non ha limiti di piano.",
    planApiKey: "Chiave API",
    grokNone: "Nessuna esecuzione di Grok Build dall'avvio dell'app. Il dato compare dopo la prossima.",
    grokNotRead: "L'app non riesce a leggere i limiti da questa versione di Grok Build.",
    upToAgeMost: "Gran parte dei dati vecchi al massimo {{time}}",
    planNoteHere: "Il piano è quello dell'accesso di questo computer. Un agente con un accesso diverso può avere valori diversi.",
    planNoteOffice: "Il piano è quello dell'accesso di questo ufficio. Un agente con un accesso diverso può avere valori diversi.",
    lastSeenRunning: "Ultimo dato mentre {{engine}} era in esecuzione",
    creditNote: "Uso settimanale dei crediti",
    loading: "Lettura dei tuoi limiti. Può richiedere un po' di tempo.",
    readFailed: "Impossibile leggere i limiti in questo momento.",
    noLimits: "{{engine}} non ha segnalato limiti.",
    claudeNone: "Nessuna risposta da un agente Claude Code dall'avvio dell'app. Gli indicatori si riempiono dopo la prossima.",
    failedOld: "Impossibile leggere {{engine}} in questo momento. Questi dati risalgono a {{time}} fa.",
    failedNone: "Impossibile leggere {{engine}} in questo momento.",
    failedRetry: "Controlla ora riprova, al massimo ogni 5 minuti.",
    notReadYet: "Ancora nessun dato da {{engine}}.",
    officeNotRead: "Impossibile raggiungere il tuo {{office}} in questo momento.",
    officeNotReadWhy: "Potrebbe essere irraggiungibile o su una versione precedente. I suoi dati compaiono appena risponde.",
    foot: "I dati di Claude Code e Codex arrivano mentre i loro agenti lavorano, quelli di Grok Build mentre è in esecuzione. Antigravity viene letto quando apri questo pannello, al massimo ogni 5 minuti.",
    fromAgent: "Dall'ultima risposta di {{agent}}",
    askedEngine: "L'app ha interrogato {{engine}}",
    chipAria: "Limiti di utilizzo. Più vicino al limite: {{engine}}, {{window}} al {{pct}} percento. {{reset}}",
    cellTip: "{{engine}}, {{window}}: {{pct}}% usato. {{reset}}",
    showInBar: "Mostra nella barra superiore",
    show: "Mostra",
    engines: "Motori",
    office: "Ufficio",
    lookAll: "Tutti i motori",
    lookClosest: "Solo il più vicino",
    lookIcon: "Solo icona",
    officeLocal: "Locale",
    officeCloud: "Cloud",
    officeBoth: "Entrambi"
  },
  chrome: {
    depth: "Cosa vede questa persona",
    depthTip: "Cosa vede questa persona. Segue la risposta tecnica o non tecnica data durante la configurazione iniziale.",
    simple: "Semplice",
    technical: "Tecnico",
    connected: "Connesso",
    reconnecting: "Riconnessione",
    connectionTip: "La tua connessione al team. Apre la schermata Team.",
    windowMenu: "Menu",
    themeLight: "Tema chiaro",
    themeDark: "Tema scuro",
    settings: "Impostazioni",
    version: "Versione {{version}}. Clicca per cercare aggiornamenti",
    update: {
      downloading: "Download {{pct}}%",
      restart: "v{{version}}, riavvia",
      update: "v{{version}}, aggiorna",
      download: "v{{version}}, scarica",
      checking: "Controllo in corso",
      failed: "Controllo aggiornamenti non riuscito",
      latest: "Ultima versione"
    },
    latestToast: "Hai l'ultima versione, v{{version}}. Controllato adesso.",
    startedTitle: "Download di v{{version}} in corso nel browser",
    startedBody: "Quando arriva, chiudi questa app e installa la nuova versione sopra quella attuale. Aprila e scegli lo stesso progetto. I tuoi agenti, la memoria e le impostazioni restano dove sono.",
    startedOn: "Su {{os}}",
    gotIt: "Ho capito"
  },
  notice: {
    updateDownloaded: "Aggiornamento v{{version}} scaricato",
    restartToUpdate: "Riavvia per aggiornare",
    updateAvailable: "v{{version}} è disponibile",
    download: "Scarica",
    openReleases: "Apri le release",
    completed: "{{name}} ha finito: {{summary}}",
    needsFix: "{{name}} ha bisogno di una correzione: {{message}}",
    request: "{{name}} da {{machine}} vuole inviarti del lavoro:",
    message: "{{name}} da {{machine}} ti ha inviato un messaggio:",
    allowOnce: "Consenti una volta",
    updateDownloadedBody: "Riavvia quando vuoi, nulla si riavvia da solo.",
    updateAvailableBody: "Questa installazione non può aggiornarsi da sola. Scarica la nuova build dalla pagina delle release.",
    whatsNew: "Novità",
    readMore: "Leggi di più",
    later: "Più tardi"
  },
  quit: {
    title: "Uscire ora?",
    runningOne: "1 agente è ancora in esecuzione",
    runningMany: "{{count}} agenti sono ancora in esecuzione",
    body: "Uscire termina ogni sessione in esecuzione e scarta i progressi non salvati tenuti in memoria. La conversazione dentro ogni sessione va persa quando si chiude.",
    tip: "Orario di chiusura è il modo sicuro per uscire: l'orchestratore fa fare commit a ogni agente e salvare la sua memoria, e l'app si chiude da sola quando tutti hanno confermato. Non si perde nulla.",
    keep: "Lasciali in esecuzione",
    closingTime: "Orario di chiusura",
    kill: "Termina ed esci",
    killing: "Uscita in corso",
    errorStart: "Impossibile avviare l'orario di chiusura.",
    ctWorking: "Chiusura in corso",
    ctSlow: "Chiusura ancora in corso",
    ctDone: "Salvato. A domani",
    ctBody: "L'orchestratore ha annunciato l'orario di chiusura. Ogni agente mette da parte il lavoro, salva la memoria e conferma. L'app si chiude solo dopo che l'orchestratore conferma che non si perderà nulla.",
    ctDoneBody: "Ogni agente ha salvato la memoria e l'orchestratore ha confermato lo spegnimento. L'app si chiude da sola tra un momento.",
    ctProgress: "{{acked}} di {{total}} agenti hanno confermato",
    ctWaitingGod: "In attesa dell'orchestratore",
    ctNone: "Nessun agente in esecuzione. In attesa dell'orchestratore",
    ctSlowHint: "Ci vuole un po'. Un agente potrebbe essere a metà di una compattazione o dentro una chiamata a uno strumento. Continua ad aspettare, oppure forza l'uscita accettando la perdita di dati.",
    ctCancel: "Annulla, torna al lavoro",
    ctForce: "Forza l'uscita ora",
    killAll: "Termina tutto ed esci",
    killBody: "Termina tutto ed esci chiude subito ogni sessione degli agenti in esecuzione. Tutto ciò che un agente teneva in memoria senza averlo salvato va perso.",
    killKeeps: "Tutto ciò che è già salvato resta: attività, memoria, file e le registrazioni delle conversazioni su disco. Poi l'app si chiude."
  },
  boss: {
    label: "Soprannome dell'orchestratore",
    hint: "I tuoi colleghi vedono questo nome su ogni messaggio che invia il tuo orchestratore, e i loro agenti possono scrivergli per nome. Deve essere unico nella tua organizzazione.",
    placeholder: "Un nome che il tuo team riconoscerà",
    save: "Salva",
    saved: "Salvato",
    needed: "Il tuo orchestratore ha bisogno di un nome che nessun altro nel team usa già.",
    taken: "Già in uso. Scegline un altro.",
    checking: "Controllo in corso",
    offline: "Salvato su questo computer. Il tuo team lo vedrà quando questo computer si riconnette.",
    unsupported: "Salvato su questo computer. Il tuo team lo vedrà dopo il nostro prossimo aggiornamento del server.",
    yours: "Il tuo orchestratore",
    err: {
      empty: "Inserisci un nome.",
      short: "Almeno due caratteri.",
      long: "Al massimo ventiquattro caratteri.",
      chars: "Solo lettere, cifre, spazi, punti e apostrofi."
    }
  },
  name: {
    label: "Il tuo nome",
    hint: "I tuoi colleghi lo vedono accanto ai tuoi messaggi e nel loro elenco del team.",
    placeholder: "Il nome con cui ti conosce il tuo team",
    save: "Salva",
    saved: "Salvato",
    cleared: "Cancellato. I tuoi colleghi vedono invece il nome di questo computer.",
    needed: "I tuoi colleghi non vedono ancora un nome per te. Vedono invece il nome di questo computer.",
    certificate: "Munder Difflin non è riuscito a verificare la connessione sicura al nostro server. Controlla data e ora di questo computer. Se sono corrette, chiedi a chi gestisce la tua rete o il software di sicurezza di consentire {{host}}, poi riprova.",
    offline: "Impossibile raggiungere il tuo team, quindi non è stato salvato nulla. Riprova quando questo computer torna online.",
    unsupported: "Il tuo team lo vedrà dopo il nostro prossimo aggiornamento del server.",
    err: {
      length: "Al massimo ottanta caratteri."
    }
  },
  updates: {
    state: {
      current: "Aggiornato",
      available: "Aggiornamento disponibile",
      downloading: "Download in corso",
      ready: "Pronto per l'installazione",
      checking: "Controllo in corso",
      failed: "Controllo non riuscito"
    },
    whatsNew: "Novità",
    byHand: "Installazione manuale"
  },
  market: {
    tabsLabel: "Vista capacità",
    tab: {
      market: "Marketplace",
      installed: "Installati",
      agents: "Chi ha cosa"
    },
    search: "Cerca nel marketplace",
    filterLabel: "Tipo",
    filter: {
      all: "Tutti",
      skill: "Skill",
      mcp: "MCP",
      tool: "Motori",
      plugin: "Plugin"
    },
    group: {
      workspace: "Lo spazio di lavoro stesso",
      engineering: "Codice e ingegneria",
      documents: "Documenti e scrittura",
      design: "Design e media",
      research: "Riferimenti e ricerca",
      cloud: "Cloud e distribuzione",
      security: "Sicurezza",
      engines: "Motori su cui far girare gli agenti"
    },
    kind: {
      skill: "skill",
      mcp: "server MCP",
      tool: "motore",
      plugin: "plugin"
    },
    install: "Installa",
    installing: "Installazione",
    turnOn: "Attiva",
    turningOn: "Attivazione",
    installed: "Installato",
    on: "Attivo",
    chooseAgents: "Scegli gli agenti",
    openFolder: "Apri cartella",
    copyCommand: "Copia comando",
    learnMore: "Scopri di più",
    noMatch: "Nessun elemento del catalogo corrisponde.",
    installedToast: "{{name}} installato.",
    installFailed: "Impossibile installare {{name}}.",
    onToast: "{{name}} è attivo per ogni agente come impostazione predefinita.",
    onFailed: "Impossibile attivare {{name}}.",
    copiedToast: "Copiato. Incollalo nel terminale di un agente.",
    skillNote: "Installa mette la skill nella cartella delle skill di Claude Code di questo computer. Ogni agente su quel motore la carica al prossimo avvio.",
    mcpNote: "Attivare un server imposta il valore predefinito dello spazio di lavoro. Usa Scegli gli agenti per darlo a un solo agente.",
    engineNote: "L'app non installa un motore per te. Copia il comando, eseguilo nel tuo terminale, poi controlla il computer in Impostazioni.",
    pluginNote: "I plugin si installano dall'interno di una sessione di Claude Code. Copia il comando, poi incollalo nel terminale di un agente.",
    installedSkills: "Skill su questo computer",
    installedMcp: "Server MCP attivi",
    manageSkills: "Gestisci skill",
    scanning: "Lettura di questo computer",
    empty: {
      title: "Ancora niente di installato",
      lead: "Su questo computer non sono state trovate skill e nessun server MCP è attivo. Il marketplace contiene tutto quello che l'app può installare per te.",
      s1: "Apri la scheda Marketplace.",
      s2: "Scegli una skill e premi Installa. Finisce nella cartella delle skill di Claude Code di questo computer.",
      s3: "Attiva un server MCP per dare a ogni agente lo stesso strumento.",
      s4: "Torna qui per vedere cosa hai e chi lo usa.",
      action: "Apri il marketplace"
    },
    hero: {
      title: "Un catalogo curato da noi",
      chip: "Selezionato",
      lead: "Ogni skill, server MCP, motore e plugin qui è verificato per questa release e tenuto aggiornato. Le installazioni passano dai canali dell'app stessa, e per tutto ciò che l'app non può installare viene mostrato il comando esatto. Apri Connessioni per raggiungere servizi esterni, o Pacchetti di ruolo per dare a un agente tutto il set di un ruolo in una volta."
    }
  },
  voice: {
    noKey: "La dettatura richiede una chiave Groq gratuita. Clicca per aggiungerla.",
    title: "Detta in questo campo. Clicca o tieni premuto il tasto Option ⌥.",
    stop: "Ferma e trascrivi",
    transcribing: "Trascrizione",
    busy: "È in corso un'altra registrazione",
    hintLabel: "Come attivo la dettatura?",
    setupTitle: "Configura la dettatura",
    lead: "Parla invece di scrivere. Groq trascrive, e il suo piano gratuito copre questo uso, quindi niente carta e nessun costo.",
    s1: "Crea una chiave gratuita su",
    s2: "Incollala qui sotto e salva",
    s3: "Clicca il microfono e parla",
    shortcut: "Oppure tieni premuto il solo tasto Option ⌥ per un momento, poi rilascialo. Le parole arrivano in questo campo, così puoi leggerle prima di inviare, e Option con qualsiasi altro tasto arriva comunque al terminale invariato.",
    holdHint: "Tieni premuto {{key}}",
    openSettings: "Apri le impostazioni Voce",
    keySaved: "Chiave salvata. Il microfono è pronto.",
    keyFailed: "Impossibile salvare la chiave."
  },
  upgrade: {
    network: "La rete",
    networkBody: "Colleghi, e il lavoro che i tuoi agenti passano ai loro. Tu approvi ciò che passa.",
    knowledge: "Conoscenza del team",
    knowledgeBody: "Un unico cervello da cui leggono e a cui contribuiscono gli agenti di tutto il tuo team."
  },
  plan: {
    pro: "Piano PRO",
    max: "Piano Max",
    daysLeft_one: "{{plan}}, {{count}} giorno rimasto. Termina il {{date}}.",
    daysLeft_many: "{{plan}}, {{count}} giorni rimasti. Termina il {{date}}.",
    daysLeft_other: "{{plan}}, {{count}} giorni rimasti. Termina il {{date}}."
  },
  switchTeams: {
    lead: "Questa app passa al piano del tuo team.",
    proNote: "Il tuo piano PRO resta attivo finché non lo annulli dalla pagina del tuo account.",
    generate: "Genera codice di invito",
    generateNote: "Nessun codice? Questo apre {{console}} nel browser.",
    cancel: "Annulla",
    done: "Fatto"
  },
  boot: {
    restoring: "Ripristino dei tuoi agenti… ({{count}} rimanenti)",
    note: "Riconnessione di ogni sessione da dove era rimasta.",
    skip: "Continua senza aspettare"
  },
  rail: {
    askedYou: "Ti ha chiesto",
    crashed: "Arresto anomalo",
    crashedWith: "{{code}}, {{age}} fa",
    finished: "Terminato",
    newFrom: "{{count}} nuovi da {{name}}",
    nowHead: "{{name}} ora",
    ticketAssignee: "Assegnato a {{name}}",
    ticketDepends: "Schede da cui dipende: {{count}}",
    ticketCreated: "Creato {{age}} fa",
    ticketAsks: "Ti chiede: {{q}}",
    noSession: "nessuna sessione",
    contextPct: "{{pct}}% ctx",
    oneOnOne: "1:1",
    oneOnOneTitle: "Tuo in 1:1, l'orchestratore non lo tocca",
    noteAdd: "Aggiungi nota",
    noteEdit: "Modifica nota",
    notePlaceholder: "Nota privata. La vedi solo tu.",
    noteHint: "Enter per andare a capo · ⌘ Enter salva · Esc annulla",
    save: "Salva",
    cancel: "Annulla",
    noteSaved: "Nota salvata",
    noteRemoved: "Nota rimossa",
    renameFailed: "Impossibile rinominare",
    menu: {
      open: "Apri",
      message: "Messaggio…",
      hold: "Tieni in 1:1",
      release: "Rilascia 1:1",
      rename: "Rinomina",
      archive: "Archivia",
      moveUp: "Sposta su",
      moveDown: "Sposta giù",
      exportFile: "Esporta come file…",
      updateFromFile: "Aggiorna da un file…"
    },
    dragToMove: "Trascina per spostare {{name}}",
    drop: {
      out: "Rilascia per eseguire {{name}} in {{office}}",
      back: "Rilascia per riportare {{name}} in {{office}}"
    },
    dragProject: "Trascina per spostare il progetto {{name}} su o giù",
    resize: "Ridimensiona la barra laterale",
    resizeTitle: "Trascina per cambiare la larghezza della barra laterale. Doppio clic per reimpostarla."
  },
  askMe: {
    sectionLabel: "Domande per cui {{name}} aspetta una tua risposta",
    answerThis: "Rispondi qui",
    answer: "Rispondi",
    loading: "Lettura della bacheca attività…",
    dismissAll: "Ignora tutte",
    dismissAllConfirm: "Ignorare tutte le {{count}} domande in attesa? Restano sulle loro schede come cronologia.",
    dismissedAll: "Domande ignorate: {{count}}.",
    dismissAllFailed: "Impossibile ignorare {{count}} di {{total}}. Sono ancora in attesa.",
    dismissing: "Rimozione in corso…",
    cancel: "Annulla",
    answerWith: "Rispondi: {{choice}}",
    noneMine: "{{name}} non ha domande per te.",
    seeAll: "Vedi tutte ({{count}})"
  },
  agentTasks: {
    search: "Cerca tra le attività di questo agente",
    statusLabel: "Stato",
    windowLabel: "Quando",
    window: {
      today: "Oggi",
      week: "Questa settimana",
      month: "Questo mese",
      all: "Sempre"
    },
    when: {
      done: "Completata {{when}}",
      started: "Iniziata {{when}}",
      asked: "Bloccata, ti ha chiesto {{when}}",
      blocked: "Bloccata {{when}}",
      added: "Aggiunta {{when}}"
    },
    empty: "Ancora nessuna attività per {{name}}"
  },
  files: {
    note: "Ogni file parte come link con password, per un solo download, entro 24 ore, finché questa app è aperta.",
    remove: "Rimuovi {{name}}",
    checking: "Verifica in corso",
    stillChecking: "Attendi un momento: i file sono ancora in verifica.",
    sendBlocked: "Uno dei file non può essere inviato. Rimuovilo, poi invia.",
    tooMany: "Allega al massimo {{max}} file o cartelle a un messaggio.",
    error: {
      notAbsolute: "Illeggibile",
      notAFile: "Non è un file né una cartella",
      unreadable: "Illeggibile",
      tooBig: "Oltre 100 MB",
      tooManyEntries: "Oltre 5000 elementi",
      tooMany: "Troppi link aperti",
      noServer: "Nessun link",
      noTunnel: "Nessun link"
    },
    size: {
      bytes: "{{n}} byte",
      kb: "{{n}} KB",
      mb: "{{n}} MB",
      gb: "{{n}} GB"
    },
    until: "Fino a {{when}}",
    state: {
      waiting: "In attesa",
      downloaded: "Scaricato",
      expired: "Scaduto",
      stopped: "Interrotto",
      locked: "Interrotto"
    },
    lockedTitle: "Interrotto dopo troppe password errate",
    stop: "Interrompi",
    stopTitle: "Interrompi subito questo link. Il file resta sul tuo computer.",
    stopped: "Link interrotto",
    stoppedAll: "Tutti i link interrotti",
    downloading: "Download in corso",
    open: "Apri",
    openTitle: {
      editor: "Apri nell'editor"
    },
    tryAgain: "Riprova",
    cleared: "Rimosso dopo 7 giorni",
    showIn: {
      darwin: "Mostra nel Finder",
      win32: "Mostra in Esplora file",
      other: "Mostra nella cartella"
    },
    dlError: {
      gone: "Questo link è scaduto. Chiedi a {{name}} di inviare di nuovo il file.",
      password: "La password non ha funzionato. Chiedi a {{name}} di inviare di nuovo il file.",
      busy: "Il file è già in download altrove. Riprova tra un minuto.",
      unreachable: "L'altro computer non ha risposto. Chiedi a {{name}} di tenere aperta l'app, poi riprova.",
      tooBig: "Questo file è troppo grande per essere salvato.",
      badLink: "Questo link non sembra corretto, quindi non è stato aperto.",
      failed: "Il download non è terminato. Riprova."
    },
    sharing: "In condivisione: {{n}}",
    sharingTitle: "Link aperti su questo computer: file e pagine",
    popTitle: "Link aperti",
    to: "A {{name}}",
    stopAll: "Interrompi tutti",
    popNote: "Un link a un file vale per un solo download. Una pagina resta aperta finché non scade il tempo. Chiudendo l'app si interrompono tutti.",
    toastDownloaded: "{{name}} è stato scaricato. Il suo link non c'è più.",
    toastExpired: "{{name}} non è stato scaricato in tempo. Il suo link non c'è più.",
    toastLocked: "Troppe password errate per {{name}}. Il suo link è stato interrotto.",
    page: "Pagina",
    pageOnce: "Pagina, si apre una volta",
    "for": {
      people: "Per le persone",
      agents: "Per gli agenti",
      both: "Per persone e agenti"
    },
    toastPageEnded: "La pagina {{name}} è scaduta. Il suo link non c'è più."
  },
  teammate: {
    tabs: "{{name}}: chat e impostazioni",
    tab: {
      chat: "Chat",
      settings: "Impostazioni"
    },
    openSettings: "Impostazioni",
    openSettingsTitle: "Apri le impostazioni di {{name}}",
    chat: {
      yourAgent: "Il tuo agente",
      theirAgent: "L'agente di {{name}}",
      empty: "Ancora nessun messaggio con {{name}}. Scrivi il primo qui sotto.",
      loadFailed: "Impossibile leggere questa chat.",
      retry: "Riprova",
      sendFailed: "Il messaggio non è stato inviato. Riprova.",
      typed: "{{n}} di {{max}} caratteri",
      copy: "Copia questo messaggio",
      copyFailed: "Impossibile copiare il messaggio.",
      share: "Condividi questo messaggio con uno dei tuoi agenti",
      refuseEmpty: "Prima scrivi un messaggio.",
      refuseLong: "Accorcia il messaggio a {{max}} caratteri, o condividi un link a un file per il resto."
    },
    share: {
      title: "Condividi con un agente",
      agent: "Agente",
      noAgents: "Non c'è nessun agente con cui condividere. Prima aggiungine uno.",
      instruction: "Cosa deve fare l'agente",
      instructionPlaceholder: "Di' cosa fare con questo messaggio",
      instructionHint: "Puoi lasciarlo vuoto. In quel caso all'agente viene detto di lavorare sul messaggio.",
      send: "Condividi",
      shared: "Condiviso con {{name}}"
    }
  },
  mateSettings: {
    saveFailed: "Salvataggio non riuscito. Riprova.",
    unread: "Impossibile leggere questa impostazione.",
    retry: "Riprova",
    between: {
      title: "Tra te e {{name}}",
      they: {
        off: "I messaggi di {{name}} aspettano in Richieste che tu li consenta",
        listen: "{{name}} può: scrivere ai tuoi agenti assegnati, che non rispondono",
        converse: "{{name}} può: conversare con i tuoi agenti assegnati",
        open: "{{name}} può: conversare con i tuoi agenti assegnati e dare loro lavoro",
        custom: "{{name}} può: un mix personalizzato di permessi"
      },
      you: {
        off: "Non puoi scrivere ai suoi agenti",
        listen: "Puoi: scrivere ai suoi agenti assegnati, che non rispondono",
        converse: "Puoi: conversare con i suoi agenti assegnati",
        open: "Puoi: conversare con i suoi agenti assegnati e dare loro lavoro",
        custom: "Puoi: un mix personalizzato di permessi",
        held: "I tuoi messaggi aspettano che {{name}} li consenta"
      },
      closing: "Il tuo stato, {{status}}, al momento tiene chiuso questo canale."
    },
    can: {
      title: "Cosa può fare {{name}}",
      line: "Solo per {{name}}. Il tuo stato ha comunque la precedenza.",
      same: "Come per tutti ({{word}})",
      sameLine: "Cambia quando lo cambi per tutti."
    },
    answer: {
      title: "Chi risponde a {{name}}",
      line: "L'agente che riceve ogni messaggio di {{name}}.",
      follow: "Come per tutti",
      sameAs: "Come per tutti ({{who}})",
      fromTemplate: "Un agente temporaneo dal modello {{name}}",
      notRunningOption: "{{name}} (non in esecuzione)",
      fallback: "Se non è in esecuzione, il messaggio va a {{godName}}.",
      agentGone: "{{name}} non è in esecuzione, quindi questi messaggi vanno a {{godName}} finché non torna.",
      templateGone: "Quel modello non è più su questo computer, quindi questi messaggi vanno a un agente temporaneo semplice.",
      templatesUnread: "Impossibile leggere i modelli salvati, quindi non ne viene elencato nessuno."
    },
    instructions: {
      title: "Istruzioni per i messaggi di {{name}}",
      hint: "Date a chi risponde, prima di ogni messaggio di {{name}}. Al massimo {{max}} caratteri.",
      placeholder: "Per esempio: rispondi alle domande, ma non modificare mai il codice per questa persona.",
      cut: "Sono stati conservati solo i primi {{max}} caratteri."
    }
  },
  teamSettings: {
    title: "Impostazioni del team",
    invite: "Invita persone",
    saveFailed: "Salvataggio non riuscito. Riprova.",
    custom: "È impostato un mix personalizzato. Scegline uno per sostituirlo.",
    customWord: "Mix personalizzato",
    status: {
      title: "Il tuo stato",
      line: "Vale per tutti, adesso. Ha la precedenza su ogni altra impostazione qui.",
      hours: "Imposta orari",
      open: {
        name: "Disponibile",
        line: "Decidono le impostazioni qui sotto."
      },
      converse: {
        name: "Solo messaggi",
        line: "Messaggi in entrambe le direzioni. Niente di ciò che invia un collega avvia lavoro qui."
      },
      listen: {
        name: "Solo ascolto",
        line: "Ricevi messaggi. I tuoi agenti non scrivono ai colleghi."
      },
      off: {
        name: "Non disturbare",
        line: "Non esce nulla. Messaggi e richieste dei colleghi ti aspettano in Richieste."
      }
    },
    can: {
      title: "Cosa possono fare i colleghi",
      line: "Per chiunque non abbia un'impostazione propria.",
      off: {
        name: "Niente",
        line: "I loro messaggi e richieste aspettano in Richieste che tu li consenta. I tuoi non arrivano a loro."
      },
      listen: {
        name: "Scrivermi",
        line: "I loro agenti possono scriverti. I tuoi non rispondono."
      },
      converse: {
        name: "Parlare con me",
        line: "Messaggi in entrambe le direzioni. Una richiesta di lavoro aspetta in Richieste la tua approvazione."
      },
      open: {
        name: "Chiedere lavoro",
        line: "Messaggi in entrambe le direzioni, e le loro richieste avviano lavoro qui senza chiedere."
      },
      useTeam: "Usa l'impostazione predefinita del team"
    },
    answer: {
      title: "Chi risponde ai colleghi",
      line: "L'agente che riceve ogni messaggio di un collega, a meno che quella persona non ne abbia uno proprio.",
      limit: "Può fare solo ciò che consente “{{setting}}”.",
      fallback: "Se non è in esecuzione, il messaggio va a {{godName}}. I messaggi Slack seguono la stessa scelta.",
      unread: "Impossibile leggere questa impostazione."
    },
    people: {
      title: "Persone",
      line: "Apri una persona per impostare cosa può fare e chi le risponde.",
      canDefault: "{{line}} (tua impostazione predefinita)",
      open: "Apri le impostazioni di {{name}}",
      emptyAdmin: "Crea un codice di invito nella console e dallo a chi deve unirsi. Il suo computer compare qui appena si unisce."
    },
    manage: {
      title: "Gestisci il team",
      line: "Inviti, posti e rimozioni si gestiscono nella console, dal browser."
    }
  },
  saveBar: {
    unsaved: "Modifiche non salvate",
    notSaved: "Non salvato",
    save: "Salva",
    saving: "Salvataggio…",
    discard: "Scarta",
    saved: "Impostazioni salvate.",
    leaveTitle: "Salvare le modifiche?",
    leaveBody: "Alcune impostazioni di questa pagina non sono ancora salvate. Salvale, oppure scartale e prosegui."
  },
  agentFile: {
    section: "File dell'agente",
    "export": "Esporta",
    update: "Aggiorna da un file",
    hint: "Un unico file contiene questo agente. Passalo a chiunque, oppure apri un file per modificare questo.",
    exportTitle: "Esporta {{name}}",
    exportSub: "Scegli cosa includere. Passa sopra un badge per i dettagli. Chiavi e segreti non vengono mai inclusi.",
    partsHeading: "Cosa va nel file",
    parts: {
      configs: {
        title: "Configurazioni",
        travels: "Ruolo, obiettivo, aspetto, motore, modello, flag, worktree proprio, limite di token e i nomi delle tue connessioni. Mai una chiave. Mai il percorso di una cartella."
      },
      mcpServers: {
        title: "Server MCP",
        travels: "Server del catalogo tramite id. Un server personalizzato come comando, con i nomi dei segreti che legge e mai i loro valori."
      },
      skills: {
        title: "Skill",
        travels: "Skill del catalogo tramite id. Una skill scritta a mano come i suoi file di testo."
      },
      memories: {
        title: "Memorie",
        travels: "Le Regole, le note e il file di passaggio di consegne, come testo. La cronologia delle sessioni resta qui."
      },
      automations: {
        title: "Automazioni",
        travels: "Pianificazioni e webhook rivolti a questo agente. Arrivano disattivati, e dall'altra parte un webhook riceve un nuovo segreto."
      },
      permissions: {
        title: "Permessi",
        travels: "I flag di permesso nella riga di avvio. Chi apre il file deve spuntarli perché si applichino."
      },
      cardNotes: {
        title: "Note della scheda",
        travels: "La nota sulla scheda di questo agente."
      },
      catalog: {
        title: "Scelte dal catalogo"
      }
    },
    memoriesWarning: "Le note possono contenere testo privato. Leggile prima di condividere questo file.",
    extraSkills: "Altre skill scritte a mano",
    extraSkillsHint: "Conservate fuori dalla cartella di questo agente. Nessuna viene inclusa se non la scegli.",
    extraPicked: "{{n}} scelte",
    extraAll: "Seleziona tutto",
    extraNone: "Deseleziona tutto",
    tipPutIn: "Fai clic per includerlo nel file.",
    tipLeaveOut: "Nel file. Fai clic per escluderlo.",
    scopeUser: "Personale",
    scopeProject: "Progetto",
    aboutHeading: "Informazioni sul file",
    about: "A cosa serve",
    aboutPlaceholder: "Una riga per chi lo apre",
    author: "Da",
    authorPlaceholder: "Il tuo nome, se vuoi includerlo nel file",
    fileHeading: "Il file",
    fileName: "Nome",
    reading: "Lettura dell'agente…",
    size: "Dimensione",
    sizeOf: "{{size}} di {{max}} consentiti",
    tooBig: "Questo file supera il limite e non si potrebbe riaprire. Togli la spunta a una parte.",
    holdsNothing: "Nulla da includere nel file per questa parte.",
    leftOut: "Escluso",
    showFile: "Mostra il file completo",
    hideFile: "Nascondi il file",
    yes: "Sì",
    no: "No",
    holds: {
      role: "Ruolo",
      goal: "Obiettivo",
      look: "Aspetto",
      engine: "Motore",
      model: "Modello",
      flags: "Flag",
      capabilities: "Capacità",
      isolate: "Worktree proprio",
      tokenLimit: "Limite di token",
      connections: "Connessioni",
      catalogServers: "Server del catalogo",
      customServers: "Server personalizzati",
      catalogSkills: "Skill del catalogo",
      customSkills: "Skill scritte a mano",
      skillFiles: "File delle skill",
      rules: "Regole, caratteri",
      notes: "Note, caratteri",
      handoff: "Passaggio di consegne, caratteri",
      schedules: "Pianificazioni",
      webhooks: "Webhook",
      permissionFlags: "Flag di permesso",
      permissionEngine: "Scritto per",
      note: "Nota della scheda, caratteri"
    },
    saveFile: "Salva file",
    copy: "Copia",
    saveTemplate: "Salva come modello",
    saved: "File salvato.",
    saveFailed: "Impossibile salvare il file.",
    copied: "Copiato. Incollalo dove vuoi.",
    copyFailed: "Impossibile copiare il file.",
    exportFailed: "Impossibile leggere questo agente.",
    templateTitle: "Salva {{name}} come modello",
    templateSub: "Un modello è un file dell'agente che conservi.",
    templateName: "Nome del modello",
    templateAbout: "A cosa serve",
    templateTicks: "Da questo modello si può creare un agente senza nessuno davanti allo schermo. Riceve ciò che spunti qui e nient'altro.",
    templateNameMissing: "Dai un nome al modello.",
    templateSave: "Salva modello",
    saving: "Salvataggio…",
    templateSaved: "Salvato nei tuoi modelli.",
    templateFailed: "Impossibile salvare il modello.",
    back: "Indietro",
    review: {
      heading: "Cosa cambia questo file",
      count: "{{ticked}} di {{total}} spuntati",
      loading: "Lettura del file…",
      empty: "Questo file non cambia nulla qui.",
      planFailed: "Impossibile capire cosa cambierebbe questo file.",
      now: "Ora",
      fromFile: "Dal file",
      nothingNow: "Niente",
      runsCode: "Esegue codice",
      readFirst: "Leggi prima",
      nextStart: "Al prossimo avvio",
      nextStartNote: "Una riga segnata Al prossimo avvio ha effetto la prossima volta che l'agente si avvia.",
      inForm: "Nel modulo qui sopra",
      formNote: "Questi si trovano nel modulo qui sopra. Modificali lì.",
      lineNote: "I flag che spunti qui sostituiscono quelli della riga di avvio quando aggiungi l'agente.",
      runsCodeNote: "Esegue un comando o allarga ciò che l'agente può fare. Resta disattivato finché non lo spunti. Prima leggilo tutto.",
      missing: "In questo ufficio mancano: {{names}}",
      accept: "Accetta: {{label}}",
      showDetail: "Mostra tutto",
      hideDetail: "Nascondi"
    },
    source: {
      fromFile: "Da un file",
      fromTemplate: "Da un modello",
      opening: "Apertura…",
      hint: "Un file compila il modulo ed elenca cos'altro aggiungerebbe. Non parte nulla finché non premi Aggiungi agente.",
      openFailed: "Impossibile aprire quel file.",
      loaded: "Da {{source}}",
      oldFormat: "Vecchio file di assunzione",
      clear: "Rimuovi il file"
    },
    templates: {
      heading: "I miei modelli",
      loading: "Lettura dei tuoi modelli…",
      loadFailed: "Impossibile leggere i tuoi modelli.",
      empty: "Ancora nessun modello. Apri un agente, premi Esporta, poi Salva come modello.",
      pick: "Usa",
      builtIn: "Integrato",
      remove: "Rimuovi",
      removeConfirm: "Fai di nuovo clic per rimuovere",
      removeFailed: "Impossibile rimuovere il modello."
    },
    add: {
      filled: "Il modulo è compilato da questo file. Modifica quello che vuoi.",
      applyFailed: "Impossibile applicare il file, quindi non è stato avviato nulla.",
      stillReading: "Il file è ancora in lettura. Premi di nuovo Aggiungi agente tra un momento.",
      skipped: "Saltato dal file. {{reasons}}",
      picksQueued: "A {{name}} è stato chiesto di installare: {{names}}."
    },
    card: {
      heading: "Altro da questo file",
      hintAdd: "Spunta ciò che deve ricevere questo agente. In partenza non è spuntato nulla. Seleziona un nome per leggere cosa fa.",
      hintUpdate: "Spunta cosa cambiare. Seleziona un nome per vedere cosa ha ora l'agente e cosa porta il file.",
      nextStart: "Una parte ha effetto al prossimo avvio dell'agente. Seleziona un nome per vedere quale.",
      needsKey: "Serve una chiave",
      here: "Configurato qui",
      notHere: "Non configurato qui",
      readAbout: "Informazioni su {{name}}",
      connectionWhat: "L'agente usava questa connessione dove è stato creato il file. Il file la nomina e non ne contiene mai la chiave.",
      connectionId: "Il suo id: {{id}}",
      connectionNeeds: "Richiede: {{what}}",
      connectionWhere: "Va in Integrazioni, sotto App usate dai tuoi agenti.",
      keyWhere: "Una chiave va in Integrazioni, Chiavi e segreti, Aggiungi un segreto, con il nome indicato sopra.",
      openSource: "Apri il sorgente",
      promptHint: "Copia un messaggio per qualsiasi agente. Ti guida nell'aggiungere ciò che serve. Contiene solo nomi, mai una chiave.",
      copyPrompt: "Copia prompt",
      copied: "Copiato. Incollalo a qualsiasi agente.",
      copyFailed: "Impossibile accedere agli appunti.",
      groupPlugins: "Plugin",
      groupTools: "Strumenti",
      groupUnlisted: "Non nel catalogo di questa app",
      picksHint: "Al nuovo agente viene chiesto, in un solo messaggio, di installare le scelte che spunti. L'app non esegue nulla.",
      pickUnreviewed: "In elenco, non verificato da noi",
      pickUnlisted: "Non nel catalogo di questa app",
      pickUnlistedNote: "Il catalogo di questa app non lo elenca, quindi qui non si può richiedere. Un catalogo più recente potrebbe includerlo.",
      pickBy: "Creato da {{maker}}",
      pickWhy: "Perché questo agente"
    },
    flagsOtherEngine: "I flag di permesso nel file sono per un altro motore. Sono stati esclusi.",
    flagsRefused: "Questi flag non si potevano aggiungere alla riga di avvio: {{flags}}",
    updateTitle: "Aggiorna {{name}} da un file",
    updateSub: "Non cambia nulla finché non premi Applica.",
    updateSubDone: "Ecco cosa è stato scritto.",
    chooseHint: "Apri un file dell'agente o scegli un modello. Leggi ogni modifica prima che venga scritto qualcosa.",
    apply: "Applica {{n}} spuntati",
    nothingTicked: "Spunta almeno una modifica.",
    confirmTitle: "Applicare a {{name}} ciò che è spuntato? Spuntati: {{n}}.",
    confirmRunsCode: "Modifiche spuntate che eseguono codice o allargano ciò che questo agente può fare: {{n}}.",
    confirmYes: "Sì, applica",
    applying: "Applicazione…",
    applyFailed: "Impossibile applicare il file.",
    result: {
      nothing: "Non è stato scritto nulla. Questo agente aveva già tutto.",
      applied: "Applicato",
      card: "Sulla scheda",
      skipped: "Saltato",
      renameFailed: "Il nome non è stato cambiato. {{error}}",
      lineNow: "Ora la riga di avvio è",
      isolateLeft: "L'impostazione del worktree non è stata toccata. Si imposta quando si aggiunge un agente.",
      waits: "Una parte ha effetto al prossimo avvio di {{name}}. Riavvialo dal suo pannello dei dettagli."
    },
    wrote: {
      name: "Nome",
      role: "Ruolo",
      goal: "Obiettivo",
      look: "Aspetto",
      engine: "Motore",
      model: "Modello",
      line: "Riga di avvio",
      note: "Nota della scheda"
    }
  },
  browser: {
    heading: "Il browser",
    lead: "Ogni agente su questo computer può usare una finestra del browser condivisa, il Munder Difflin Browser, e puoi usarla anche tu. Ha un profilo tutto suo: il tuo Chrome, le sue password e i tuoi accessi non vengono mai usati.",
    guard: "Gli agenti si fermano e chiedono prima di un download, di un pagamento o di una pagina di accesso.",
    firstUse: "Si installa al primo uso, circa 215 MB: agent-browser di Vercel Labs e Chrome for Testing di Google. Ogni download viene controllato prima dell'uso.",
    notInOffice: "Il browser non è ancora nel tuo {{office}}. Gli agenti su questo computer lo hanno.",
    install: "Installa ora",
    open: "Apri il browser",
    switchNote: "Un interruttore vale subito. Le istruzioni dell'agente cambiano al suo prossimo avvio.",
    agentOn: "Usa il browser",
    agentOff: "Disattivato",
    state: {
      notInstalled: "Non ancora installato",
      installing: "Installazione in corso",
      installingMb: "Installazione, {{done}} di {{total}} MB",
      installed: "Installato",
      opening: "Apertura in corso",
      ready: "Aperto",
      failed: "Da riprovare",
      unsupported: "Non ancora su questo computer"
    }
  },
  catalog: {
    tab: {
      templates: "Modelli di agenti"
    },
    hero: {
      eyebrow: "Modelli di agenti",
      title: "Parti da un agente già configurato",
      lead: "Un modello è un unico file con ruolo, skill, server e regole di un agente. Scaricalo, crea un agente da esso o usalo per aggiornare un agente che hai già.",
      count: "Agenti pronti nell'app: {{count}}.",
      cta: "Apri i modelli di agenti"
    },
    search: "Cerca nel catalogo",
    shown: "{{shown}} di {{total}}",
    clear: "Azzera filtri",
    kindLabel: "Tipo",
    filter: {
      all: "Tutti",
      mcp: "Server MCP",
      skill: "Skill",
      plugin: "Plugin",
      tool: "Strumenti",
      other: "Altre app",
      featured: "In evidenza"
    },
    builtIn: {
      title: "Integrati",
      chip: "Integrato",
      note: "Integrato: arriva con l'app e ogni agente lo ha, su questo computer e in un Cloud Office. Non c'è nulla da installare."
    },
    featured: {
      title: "In evidenza",
      seeAll: "Vedi tutti ({{n}})"
    },
    purposeLabel: "Scopo",
    purposeAll: "Tutti gli scopi",
    engineLabel: "Motore",
    engineAll: "Tutti i motori",
    risk: {
      low: "Rischio basso",
      medium: "Rischio medio",
      high: "Rischio alto",
      unreviewed: "Non verificato"
    },
    reviewedOnly: "Solo verificati",
    jumpLabel: "Vai a una lettera",
    loading: "Lettura del catalogo…",
    failedTitle: "Impossibile leggere il catalogo",
    failedLead: "Non viene elencato nulla finché non si riesce a leggerlo. Riprova.",
    emptyTitle: "Il catalogo è vuoto",
    emptyLead: "Questa build non ha un elenco da mostrare. Riprova o aggiorna l'app.",
    retry: "Riprova",
    checkedOn: "Elenco verificato il {{day}}.",
    dropped: "Righe che non hanno superato la verifica e non sono mostrate: {{count}}.",
    kind: {
      "mcp-server": "Server MCP",
      skill: "Skill",
      "skill-pack": "Pacchetto di skill",
      plugin: "Plugin",
      "subagent-set": "Set di subagenti",
      "hook-pack": "Pacchetto di hook",
      "status-line": "Riga di stato",
      tool: "Strumento",
      agent: "Motore di agenti",
      app: "App"
    },
    tier: {
      "first-party": "Ufficiale",
      vendor: "Fornitore",
      community: "Comunità"
    },
    engine: {
      any: "Qualsiasi motore",
      every: "Tutti i motori qui"
    },
    signIn: {
      none: "Nessuno",
      key: "Una chiave",
      oauth: "Accesso sul web"
    },
    ships: {
      instructions: "Solo istruzioni",
      scripts: "Script",
      hooks: "Hook",
      "bundled-server": "Un server che gira su questo computer",
      "hosted-server": "Un server ospitato",
      binary: "Un programma",
      unknown: "Sconosciuto"
    },
    detail: {
      maker: "Autore",
      kind: "Tipo",
      purposes: "Scopo",
      worksWith: "Funziona con",
      signIn: "Accesso",
      secrets: "Nomi dei segreti",
      ships: "Cosa include",
      licence: "Licenza",
      health: "Stato di salute",
      lastRelease: "Ultimo rilascio",
      lastPush: "Ultimo push",
      pinned: "Versione verificata",
      checkedAt: "Verificato il",
      id: "Id",
      source: "Sorgente"
    },
    archived: "Archiviato",
    notChecked: "Non verificato",
    openSource: "Apri il sorgente",
    notReviewed: "In elenco, non verificato da noi",
    notReviewedLead: "Nessuno di noi ha esaminato questa voce. Leggi il sorgente prima di installarla. L'app non esegue nulla al suo posto.",
    whoHeading: "Chi lo riceve",
    localLead: "Installa attiva questo server per tutti gli agenti in modo predefinito. Gli interruttori qui sopra lo impostano per un singolo agente.",
    localMissing: "Questa build non ha questo server nel suo elenco. Segui i passaggi a mano o aggiorna l'app.",
    manualHeading: "Installa a mano",
    manualNone: "I passaggi sono nel sorgente.",
    stepsLead: "Installa li esegue su questo computer, in questo ordine. Prima leggili.",
    where: {
      title: "Dove è installato",
      hereBuiltIn: "Integrato. Ogni agente su questo computer ce l'ha.",
      hereInstalled: "Installato. Gli agenti su questo computer possono usarlo.",
      hereNot: "Non installato su questo computer. Installa esegue qui i passaggi qui sotto.",
      hereByHand: "Non installato su questo computer. Configuralo a mano o con un agente, come sotto.",
      cloudInstalled: "Installato nel tuo {{office}}. Tutti i suoi agenti possono usarlo.",
      cloudNot: "Non installato nel tuo {{office}}. Installa esegue lì i suoi passaggi, per tutti i suoi agenti.",
      cloudByHand: "Non installato nel tuo {{office}}. Chiedi a un agente lì di configurarlo.",
      cloudUnread: "Non ancora letto. Viene letto quando il tuo {{office}} è sveglio.",
      cloudDone: "{{name}} è installato nel tuo {{office}}.",
      cloudFailed: "L'installazione nel tuo {{office}} non è terminata."
    },
    stepsLeadOffice: "Installa li esegue nel tuo {{office}}, per tutti i suoi agenti, in questo ordine. Prima leggili.",
    notInOffice: "Non si può installare nel tuo {{office}}: non ha passaggi di installazione per il computer su cui gira l'ufficio. La sua pagina sorgente potrebbe indicare un altro modo per configurarlo.",
    inOfficeImage: "È incluso nel tuo {{office}}. I suoi agenti possono usarlo subito, senza installare nulla.",
    folderLead: "Installa copia questa cartella nella cartella delle skill di Claude Code su questo computer.",
    busyElsewhere: "È in corso un'altra installazione. Attendi che finisca.",
    outputHeading: "Cosa ha stampato",
    failed: "L'installazione non è riuscita.",
    promptHeading: "Incolla questo a qualsiasi agente",
    promptNoDoor: "Questa voce non ha il pulsante Installa. Qualsiasi agente può installarla con questo prompt.",
    promptFailed: "Qualsiasi agente può completare l'installazione con questo prompt.",
    copyPrompt: "Copia il prompt",
    promptCopied: "Copiato. Incollalo a un agente.",
    copyFailed: "Impossibile copiare.",
    send: {
      agent: "Agente",
      button: "Installa in questo agente",
      sent: "Inviato alla coda di {{name}}.",
      already: "È già nella coda di {{name}}.",
      failed: "Non è arrivato alla coda di {{name}}. Riprova.",
      noAgents: "Ancora nessun agente a cui inviarlo. Prima aggiungine uno."
    },
    uninstall: {
      heading: "Disinstalla",
      button: "Disinstalla",
      confirm: "Premi di nuovo per disinstallare",
      armed: "Non è ancora stato rimosso nulla.",
      busy: "Disinstallazione…",
      skillLead: "Disinstalla elimina questa cartella da questo computer, e da quel momento nessun agente riceve la skill. I tuoi agenti e il resto del loro lavoro restano.",
      localLead: "Disinstalla disattiva questo server per lo spazio di lavoro e per tutti gli agenti. Non viene eliminato nulla da questo computer, e i tuoi agenti e il resto del loro lavoro restano. Installa lo riattiva.",
      bundled: "Questa skill è inclusa nell'app, quindi resta. Non c'è nulla da disinstallare.",
      promptLead: "L'app non può vedere se è su questo computer e non ha un modo sicuro per rimuoverlo. Se ce l'hai, qualsiasi agente può disinstallarlo con un prompt.",
      showPrompt: "Mostra il prompt di disinstallazione",
      promptFailed: "Qualsiasi agente può completare la disinstallazione con questo prompt.",
      send: "Disinstalla in questo agente",
      done: "{{name}} è stato disinstallato.",
      doneToast: "{{name}} disinstallato.",
      failed: "La disinstallazione non è riuscita."
    },
    discretion: "Usa {{thing}} a tua discrezione. Assicurati che provenga da un fornitore di cui ti fidi.",
    thing: {
      "mcp-server": "questo server MCP",
      skill: "questa skill",
      "skill-pack": "questo pacchetto di skill",
      plugin: "questo plugin",
      "subagent-set": "questo set di subagenti",
      "hook-pack": "questo pacchetto di hook",
      "status-line": "questa riga di stato",
      tool: "questo strumento",
      agent: "questo motore di agenti",
      app: "questa app"
    },
    installedEmpty: {
      title: "Ancora niente installato su questo computer",
      lead: "Qui trovi ogni skill, server MCP, plugin e strumento che i tuoi agenti possono usare su questo computer, e anche tutto ciò che installi dal marketplace.",
      s1: "Apri la sezione Marketplace.",
      s2: "Scegli un tipo nella barra, poi apri una voce.",
      s3: "Premi Installa, poi torna qui."
    },
    local: {
      lead: "Il catalogo non elenca questa skill. Ecco cosa ne sa questo computer.",
      noDescription: "Questa skill non dice cosa fa.",
      engine: "Motore",
      where: "Installata",
      folder: "Cartella",
      foundIn: "Trovata in",
      agents: "Agenti"
    },
    installedTab: {
      search: "Cerca tra gli elementi installati",
      refresh: "Aggiorna",
      reading: "Lettura",
      heading: {
        all: "Tutto su questo computer",
        skill: "Skill su questo computer",
        mcp: "Server MCP su questo computer",
        plugin: "Plugin su questo computer",
        tool: "Strumenti su questo computer"
      },
      none: {
        all: "Nulla trovato su questo computer.",
        skill: "Nessuna skill trovata su questo computer.",
        mcp: "Nessun server MCP trovato su questo computer.",
        plugin: "Nessun plugin trovato su questo computer.",
        tool: "Nessuno strumento trovato su questo computer."
      },
      noMatch: "Nessun elemento installato corrisponde.",
      off: "Disattivato",
      found: "Trovato su questo computer",
      skillCount: "Skill: {{count}}",
      serverCount: "Server: {{count}}",
      chip: {
        stdio: "Gira qui",
        http: "Indirizzo web"
      },
      foundHere: "Su questo computer",
      project: "Progetto",
      version: "Versione",
      pluginId: "Id del plugin",
      marketplace: "Marketplace",
      enabled: "Attivo",
      yes: "Sì",
      no: "No",
      notKnown: "Sconosciuto",
      installedOn: "Installato il",
      transport: "Gira come",
      runs: {
        stdio: "Un programma su questo computer (stdio)",
        http: "Un indirizzo web (http)"
      },
      agent: "Agente",
      foundIn: "Trovato in",
      command: "Comando",
      foundAt: "Posizione",
      how: "Installato da",
      ranHere: "Il pulsante Installa dell'app",
      pluginSkills: "Skill in questo plugin: {{count}}",
      pluginServers: "Server MCP in questo plugin: {{count}}",
      noneListed: "Nessuno.",
      leadPlugin: "Il catalogo non elenca questo plugin. Ecco cosa ne sa questo computer.",
      leadServer: "Il catalogo non elenca questo server. Ecco il suo nome e il file in cui è stato trovato; l'app non legge le sue impostazioni.",
      leadTool: "Il catalogo non elenca più questo strumento. Ecco cosa ne sa questo computer.",
      noDescriptionPlugin: "Questo plugin non dice cosa fa.",
      uninstallLead: "È su questo computer, e l'app non ha un modo sicuro per rimuoverlo da sola. Qualsiasi agente può disinstallarlo con questo prompt."
    }
  },
  agentTemplates: {
    lead: "Un modello è un file dell'agente salvato. Scaricalo, crea un agente da esso o aggiorna un agente con esso. Leggi ogni modifica prima che venga scritto qualcosa.",
    shipped: "Pronti",
    search: "Cerca nei modelli",
    shown: "{{shown}} di {{total}}",
    noMatch: "Nessun modello corrisponde a “{{q}}”.",
    make: "Crea un agente",
    update: "Aggiorna un agente",
    download: "Scarica",
    noAgents: "Non c'è ancora nessun agente da aggiornare.",
    readFailed: "Impossibile leggere quel modello.",
    pickTitle: "Quale agente vuoi aggiornare?",
    pickSub: "Con {{name}}. Non cambia nulla finché non premi Applica.",
    detail: {
      loading: "Lettura del modello…",
      empty: "Questo modello contiene solo un nome.",
      role: "Cosa fa",
      goal: "Obiettivo",
      engine: "Motore",
      model: "Modello",
      worktree: "Worktree proprio",
      tokenLimit: "Limite di token",
      yes: "Sì",
      flags: "Flag di avvio",
      goodAt: "Punti di forza",
      connections: "Connessioni",
      connectionsNote: "Solo nomi. Una chiave non viaggia mai in un file.",
      custom: "Personalizzato",
      files: "File: {{n}}",
      schedule: "Pianificazione",
      webhook: "Webhook",
      permissionsNote: "Li spunti tu prima che si applichino.",
      rules: "Regole",
      notes: "Note",
      handoff: "Passaggio di consegne",
      picksLoading: "Lettura del catalogo…",
      picksNote: "Spuntali quando crei un agente: gli verrà chiesto in un solo messaggio di installarli."
    },
    empty: {
      title: "Ancora nessun modello di agente",
      lead: "Questa build non ne include e tu non ne hai salvati. Qualsiasi agente può essere conservato come modello.",
      s1: "Apri un agente.",
      s2: "Premi Esporta.",
      s3: "Premi Salva come modello."
    }
  },
  confirmSheet: {
    lead: "Il tuo Cloud Office e i tuoi account richiedono la conferma di questo computer. Si fa una volta sola, nel browser.",
    doneWord: "Confermato",
    close: "Chiudi"
  }
};
const avatars$3 = {
  picker: {
    cast: "Munder Difflin",
    yours: "I tuoi avatar",
    presets: "Preimpostati",
    showPresets: "Mostra {{count}} preimpostati",
    hidePresets: "Nascondi preimpostati",
    "new": "Nuovo avatar",
    newHint: "Disegnane uno tuo nell'editor di sprite",
    edit: "Modifica {{name}}",
    customise: "Personalizza questa preimpostazione",
    empty: "Ancora nessuno. Creane uno o parti da una preimpostazione.",
    preset: "Preimpostato {{n}}"
  },
  editor: {
    title: "Editor di sprite",
    titleEdit: "Modifica avatar",
    name: "Nome",
    namePlaceholder: "Chi è?",
    preview: "Scheda",
    onTheFloor: "Sul piano",
    skin: "Pelle",
    faceShape: "Forma del viso",
    eyes: "Occhi",
    eyeColour: "Colore degli occhi",
    brows: "Sopracciglia",
    nose: "Naso",
    mouth: "Bocca",
    lipColour: "Colore delle labbra",
    extras: "Extra",
    blush: "Fard",
    glasses: "Occhiali",
    facialHair: "Barba e baffi",
    none: "Nessuno",
    hair: "Capelli",
    hairColour: "Colore dei capelli",
    wardrobe: "Guardaroba",
    men: "Uomo",
    women: "Donna",
    garment: "Capo",
    colour: "Colore",
    secondColour: "Secondo colore",
    tie: "Cravatta",
    noTie: "Senza cravatta",
    trousers: "Pantaloni",
    hex: "Hex",
    randomise: "Sorprendimi",
    presets: "Parti da una preimpostazione",
    save: "Salva avatar",
    cancel: "Annulla",
    "delete": "Elimina",
    deleteConfirm: "Eliminare questo avatar? Gli agenti che lo usano tornano a Jim.",
    saveFailed: "Impossibile salvare l'avatar. Riprova."
  }
};
const teamWindow$3 = {
  title: "TEAM",
  tip: "Team ({{hint}})",
  unreadAria: "{{count}} non letti dal tuo team",
  directory: "Colleghi",
  newCount: "{{count}} nuovi",
  escHint: "Esc per chiudere"
};
const ide$3 = {
  search: {
    title: "cerca",
    placeholder: "Cerca in questo spazio di lavoro",
    run: "Cerca",
    caseTitle: "Maiuscole/minuscole",
    wordTitle: "Parola intera",
    regexTitle: "Espressione regolare",
    none: "Nessun risultato",
    count: "{{hits}} in {{files}} file",
    truncated: "Sono mostrati solo i primi risultati. Restringi la ricerca per vedere il resto.",
    working: "Ricerca…",
    hint: "Digita per cercare in tutti i file dello spazio di lavoro. Si cerca sia nei nomi sia nei contenuti.",
    nameCount: "{{n}} nomi di file",
    sectionNames: "Nomi di file",
    sectionText: "Nei file"
  },
  status: {
    pathLabel: "Percorso del file",
    position: "Riga {{line}}, col {{col}}",
    selected: "{{n}} selezionati",
    lines: "{{n}} righe",
    bytesTitle: "Dimensione di questo buffer in UTF-8",
    eolNone: "una riga",
    eolMixed: "fine riga misti",
    eolMixedTitle: "Questo file usa fine riga sia LF sia CRLF.",
    plainText: "Testo normale",
    unsaved: "non salvato",
    saving: "salvataggio",
    saveFailed: "salvataggio non riuscito",
    onDisk: "nessuna modifica non salvata",
    loadingFile: "Apertura del file…",
    save: "Salva",
    branch: "Branch"
  },
  keys: {
    title: "Tastiera",
    save: "Salva questo file",
    newFile: "Nuovo file",
    findFile: "Trova un file per nome",
    findText: "Trova testo nei file",
    closeIde: "Chiudi l'IDE",
    findInFile: "Trova in questo file",
    replace: "Sostituisci in questo file",
    palette: "Riquadro comandi",
    goToLine: "Vai alla riga",
    goToSymbol: "Vai al simbolo"
  },
  create: {
    title: "Nuovo file",
    inFolder: "In {{folder}}",
    theWorkspace: "la radice dello spazio di lavoro",
    placeholder: "nome.ts, oppure docs/nome.md",
    willCreate: "Crea {{path}}",
    willMakeFolders: "Prima crea queste cartelle: {{folders}}",
    confirm: "Crea",
    creating: "Creazione…",
    aimHere: "Metti il nuovo file in questa cartella",
    badEmpty: "Digita un nome.",
    badAbsolute: "I nomi sono relativi allo spazio di lavoro, quindi togli la barra iniziale.",
    badTraversal: "Una cartella nel percorso non può chiamarsi . o ..",
    badFolderNotFile: "Questo indica una cartella. Aggiungi un nome di file dopo la barra.",
    badNullByte: "Quel nome contiene un carattere non ammesso nei nomi di file.",
    badTooLong: "Quel nome è troppo lungo.",
    badSpacePadded: "Un nome non può iniziare o finire con uno spazio.",
    noteNoExtension: "Nessuna estensione, quindi si aprirà come testo normale.",
    noteNested: "La barra crea cartelle.",
    noteHidden: "Inizia con un punto, quindi l'albero lo nasconde per impostazione predefinita.",
    errExists: "In {{folder}} c'è già qualcosa con quel nome.",
    errNoParent: "La cartella {{folder}} non esiste ancora.",
    errPermission: "Non hai il permesso di scrivere in {{folder}}.",
    errReadOnly: "{{folder}} si trova su un filesystem di sola lettura.",
    errOutsideRoot: "Quel percorso esce dallo spazio di lavoro, quindi è stato rifiutato.",
    errNameRefused: "Il filesystem ha rifiutato quel nome.",
    errNoSpace: "Non c'è più spazio sul disco."
  },
  find: {
    names: "nomi",
    text: "testo",
    namesTitle: "trova un file",
    placeholder: "Digita parte del nome di un file",
    reindex: "Rileggi l'elenco dei file",
    indexing: "Lettura dell'elenco dei file…",
    indexed: "{{n}} file",
    none: "Nessun file corrisponde",
    count: "{{n}} risultati",
    indexTruncated: "L'elenco dei file si è fermato a {{n}} file, quindi i risultati oltre quel punto non compariranno.",
    listTruncated: "{{shown}} di {{total}} mostrati. Digita ancora per restringere."
  },
  md: {
    outline: "struttura",
    outlineToggle: "Mostra la struttura dei titoli",
    noHeadings: "Questo documento non ha titoli, quindi non c'è nulla tra cui spostarsi. Una riga che inizia con # ne crea uno.",
    untitledHeading: "(titolo vuoto)",
    words: "{{n}} parole",
    readingTime: "circa {{n}} min di lettura",
    tasks: "{{done}} di {{total}} attività spuntate"
  },
  frame: {
    home: "Home",
    close: "Chiudi",
    collapseAll: "Comprimi tutte le cartelle",
    resize: "Trascina per ridimensionare la barra laterale",
    openFile: "Apri file",
    homeSubtitle: "{{folder}} su {{branch}} · {{count}} modificati",
    changedCount: "{{count}} modificati"
  },
  tabs: {
    closeOthers: "Chiudi le altre",
    closeRight: "Chiudi quelle a destra",
    duplicate: "Duplica scheda",
    reveal: "Mostra in Esplora risorse",
    newHome: "Nuova scheda",
    menu: "Azioni della scheda"
  },
  side: {
    explorer: "Esplora risorse",
    search: "Cerca",
    git: "Sorgente",
    explorerTitle: "Esplora risorse",
    searchTitle: "Cerca nei file",
    gitTitle: "Controllo del codice sorgente"
  },
  git: {
    changes: "Modifiche",
    history: "Cronologia",
    compare: "Confronta",
    changesHint: "Fai clic su un file per leggere il diff rispetto a HEAD. Cronologia e Confronta aprono le schede REV allo stesso modo."
  },
  quick: {
    placeholder: "Cerca file o testo in questo spazio di lavoro",
    files: "File",
    inFiles: "Nei file",
    commands: "Comandi",
    showAll: "Mostra tutti ({{n}}) nella scheda Cerca",
    none: "Nessun risultato per {{query}}"
  },
  home: {
    newFileHint: "In questa cartella",
    openFile: "Apri file",
    openFileHint: "Trovalo per nome",
    findInFiles: "Cerca nel codice",
    findInFilesHint: "Ogni riga, ogni file",
    recent: "Recenti",
    changed: "Modificati",
    recentEmpty: "Ancora nulla di aperto."
  }
};
const responseStyle$3 = {
  title: "Stile delle risposte",
  desc: "Le indicazioni che ogni agente segue quando risponde. Arrivano a tutti e sei i motori.",
  label: "Indicazioni di stile",
  counter: "{{used}} di {{max}} caratteri",
  atCap: "Limite raggiunto. Accorcia le indicazioni per aggiungere altro.",
  save: "Salva stile",
  saved: "Stile salvato.",
  couldNotSave: "Impossibile salvare. Riprova.",
  reset: "Ripristina predefinito",
  usingDefault: "In uso le indicazioni predefinite.",
  edited: "Modificate da te.",
  claudeStyleLabel: "Stile di output di Claude Code",
  claudeStyleDesc: "Claude Code ha una sua impostazione per lo stile di output. Gli agenti avviati qui usano Concise, che fa risparmiare token. Tutti gli altri motori ricevono invece le indicazioni qui sopra.",
  claudeStyleOff: "Disattivato (predefinito di Claude Code)",
  claudeStyleApplies: "Si applica al prossimo avvio o riavvio di un agente.",
  reach: "Claude, Codex, Gemini e Grok lo recepiscono dal turno successivo. Cursor e Copilot dal prossimo messaggio che l'app invia loro."
};
const newFloor$3 = {
  title: "NUOVO PIANO: DA DOVE PARTIRE?",
  blurb: "Un piano è un ufficio nella sua finestra e nel suo processo. Scegli una cartella che contiene un ufficio, oppure una cartella nuova in cui l'app crea un ufficio da zero. L'ufficio di questa finestra resta qui; un ufficio aperto in un altro piano non si può aprire due volte.",
  remembered: "MEMORIZZATI",
  free: "apri come piano",
  openHere: "aperto in questo piano",
  openElsewhere: "aperto in un altro piano (pid {{pid}})",
  missing: "la cartella non c'è più",
  opening: "apertura…",
  openExisting: "apri una cartella esistente…",
  createNew: "crea una nuova cartella…",
  errCurrent: "Quella cartella è l'ufficio su cui è già questo piano.",
  errHeld: "Quella cartella è aperta in un altro piano (pid {{pid}}). Prima chiudi quel piano, o scegli un'altra cartella.",
  errSameData: "Un piano non può usare la cartella dati di questo piano.",
  errInvalid: "Non è una cartella che questa app può aprire.",
  errMkdir: "Impossibile creare quella cartella: {{detail}}",
  errNoSpawner: "Aprire un ufficio in un piano a sé non è ancora in questa build. Il selettore e il blocco ci sono; il processo per piano arriva dopo.",
  errSpawn: "Il nuovo piano non è partito: {{detail}}"
};
const integrationActivity$3 = {
  slackIn: "Messaggio da {{who}} in {{where}}",
  slackInDm: "Messaggio diretto da {{who}}",
  slackInAnon: "È arrivato un messaggio su {{where}}",
  slackOut: "Risposta pubblicata in {{where}}",
  slackOutFailed: "Una risposta in {{where}} non è stata pubblicata ({{error}})",
  slackStartedPolling: "Slack avviato, controlla i nuovi messaggi a intervalli",
  slackStartedSocket: "Slack avviato con una connessione in tempo reale",
  slackStartedWebhook: "Slack avviato, riceve eventi da un link pubblico",
  slackFailed: "Impossibile avviare Slack ({{error}})",
  slackRefused: "Slack non è partito: {{error}}",
  slackStopped: "Slack fermato",
  slackTempNotQueued: "Un agente temporaneo non ha potuto prendere un messaggio Slack, quindi è andato a {{godName}}",
  slackConnected: "Connessione in tempo reale aperta",
  slackDisconnected: "Connessione in tempo reale chiusa, riconnessione in corso",
  slackRateLimited: "Slack ha chiesto all'ufficio di rallentare, quindi i controlli sono più distanziati",
  slackNote: "Slack: {{detail}}",
  slackSetByAgent: "{{agent}} ha cambiato le impostazioni di Slack",
  agentChangeFailed: "{{agent}} ha chiesto una modifica che non è stata applicata",
  webhookIn: "È arrivata una chiamata ed è andata a {{agent}}",
  webhookInTemp: "È arrivata una chiamata e l'ha presa un agente temporaneo",
  webhookHeld: "È arrivata una chiamata, in attesa della tua approvazione",
  webhookApproved: "Hai approvato una chiamata in sospeso ed è andata a {{agent}}",
  webhookApprovedTemp: "Hai approvato una chiamata in sospeso e l'ha presa un agente temporaneo",
  webhookDeclined: "Hai rifiutato una chiamata in sospeso",
  webhookDone: "La risposta a una chiamata è pronta per chi l'ha fatta",
  webhookRefusedAuth: "Chiamata rifiutata: il segreto o la firma non corrispondono",
  webhookRefusedBody: "Chiamata rifiutata: il corpo non è adatto a questo webhook",
  webhookRefusedSize: "Chiamata rifiutata: troppo grande",
  webhookRefusedRate: "Chiamata rifiutata: troppe chiamate in un minuto",
  webhookError: "Una chiamata ha ricevuto risposta con stato {{status}}",
  webhookAddedByAgent: "{{agent}} ha configurato questo webhook",
  webhookEditedByAgent: "{{agent}} ha modificato questo webhook",
  webhookSecretRotatedByAgent: "{{agent}} ha dato a questo webhook un nuovo segreto",
  webhookRemovedByAgent: "{{agent}} ha rimosso questo webhook",
  connCall: "{{agent}} ha fatto una chiamata {{method}}, risposta {{status}}",
  connCallFailed: "{{agent}} ha fatto una chiamata {{method}}, il servizio ha risposto {{status}}",
  connUnreachable: "{{agent}} ha fatto una chiamata {{method}}, ma il servizio non era raggiungibile",
  connDenied: "{{agent}} è stato respinto: questa connessione è disattivata o non gli è aperta",
  connNoKey: "{{agent}} non ha potuto usarla: nessuna chiave salvata per questa connessione",
  connBadRequest: "{{agent}} ha fatto una chiamata {{method}} che l'ufficio non ha inoltrato",
  connCallCut: "{{agent}} ha fatto una chiamata {{method}} che si è interrotta prima che la risposta fosse completa",
  connTestOk: "Test riuscito, il servizio ha risposto {{status}}",
  connTestFailed: "Test non riuscito, il servizio ha risposto {{status}}",
  connTestUnreachable: "Test non riuscito, il servizio non era raggiungibile",
  secretRead: "{{agent}} l'ha letto",
  secretMissing: "{{agent}} l'ha richiesto, ma non c'è nulla salvato con questo nome"
};
const quitWarning$3 = {
  title: "VUOI USCIRE ORA?",
  runningOne: "1 AGENTE ANCORA IN ESECUZIONE",
  runningMany: "{{count}} AGENTI ANCORA IN ESECUZIONE",
  killBody: "Termina tutto ed esci chiude subito ogni sessione di agente in esecuzione. Tutto ciò che un agente aveva in memoria e non aveva ancora salvato va perso.",
  killKeeps: "Tutto ciò che è già salvato resta: attività, memoria, file e registri delle conversazioni su disco. Poi l'app si chiude.",
  keep: "lasciali in esecuzione",
  killAll: "termina tutto ed esci",
  killing: "chiusura..."
};
const paywall$3 = {
  v2: {
    title: {
      sidebar: "Fai lavorare i tuoi agenti <m>tutto il mese</m>",
      limit: "I tuoi agenti hanno raggiunto il <m>limite gratuito</m> del mese",
      firstrun: "Gestisci i tuoi agenti <m>come un'azienda</m>",
      ended: "Eccoti di nuovo. Il tuo ufficio <m>ti aspettava</m>",
      rent: "Noleggia un <m>Cloud Office</m>"
    },
    sub: {
      sidebar: "Pro gratuito si ferma al limite di token del mese. PRO non ha limite di token.",
      limit: "Passa a PRO e tornano subito al lavoro. Pro gratuito torna il {{date}}.",
      limitNoDate: "Passa a PRO e tornano subito al lavoro.",
      firstrun: "Il tuo ufficio è pronto. Scegli un piano o inizia con Gratuito.",
      ended: "La tua licenza PRO è scaduta. I tuoi agenti e file sono ancora su questo computer.",
      rent: "Entrambi i piani includono tutto il tuo Pro."
    },
    ctx: {
      free: "Pro gratuito",
      resets: "Si azzera {{when}}",
      resetsOn: "Si azzera il {{date}}",
      backOn: "Torna il {{date}}",
      ready: "Il tuo ufficio è pronto",
      ended: "Licenza PRO scaduta il {{date}}",
      endedNoDate: "La tua licenza PRO è scaduta",
      yours: "Il tuo piano: Pro"
    },
    bill: {
      yearly: "Annuale",
      save: "Due mesi gratis",
      billedYearly: "{{price}} fatturati all'anno",
      billedYearlySeat: "{{price}} a posto, fatturati all'anno"
    },
    pro: {
      pick: "Consigliato",
      why: "I tuoi agenti lavorano tutto il mese, senza limite di token.",
      c1: "Un orchestratore che smista il lavoro",
      c2: "Automazioni su orario o webhook",
      c3: "Memoria condivisa, cercata per significato",
      c4: "Cattura, registra o detta da qualsiasi app",
      moreT: "Cosa include Pro",
      c5: "Integrazioni con oltre 10K strumenti, API e MCP",
      c5d: "I tuoi agenti lavorano nelle app e nei servizi che usi già, tramite le loro API e i server MCP.",
      launch: "Prezzo di lancio"
    },
    cloud: {
      all: "Tutto ciò che c'è in Pro",
      grow: "Cresce fino a {{cpu}} vCPU, {{mem}} GB di memoria e {{disk}} GB di disco.",
      on: "Sempre attivo",
      still: "Lavora ancora",
      why: "Il tuo ufficio sul nostro computer, giorno e notte.",
      c1: "Tutto Pro, senza limite di token",
      c2: "Gli agenti lavorano mentre il tuo computer dorme",
      c3: "{{cpu}} vCPU, {{mem}} GB di memoria, {{disk}} GB di disco",
      moreT: "Cosa include Max",
      moreI: "Tutto Pro, più un Cloud Office tutto tuo.",
      m1d: "Il tuo ufficio gira su una nostra macchina, così i tuoi agenti continuano mentre il tuo computer dorme.",
      m2: "La macchina",
      m2d: "{{cpu}} vCPU, {{mem}} GB di memoria e {{disk}} GB di disco.",
      m3: "Spazio per crescere",
      c4: "Un orchestratore tutto suo, nel cloud",
      m4: "Un orchestratore tutto suo",
      m4d: "Un agente smista il lavoro lì, come fa il tuo su questo computer.",
      os: "Sistema Linux ({{os}})",
      m6: "Sistema operativo",
      agents: "Tanti agenti quanti ne regge la tua macchina, giorno e notte",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "Nessun prezzo per agente",
      f3: "Sandbox di team di qualsiasi dimensione",
      you: "Il tuo ufficio",
      their: "Ufficio di {{name}}",
      p1: "Ti prendi la pagina prezzi?",
      p2: "Fatto: pagina prezzi",
      why: "Gli uffici del tuo team, al lavoro insieme.",
      c1: "Pro per ogni posto",
      c2: "Gli agenti del team condividono file e si passano il lavoro",
      c3: "Un solo amministratore per tutto il team",
      moreT: "Cosa include Teams",
      m1d: "Ogni membro ha tutte le funzioni Pro.",
      m2: "Agenti che lavorano insieme",
      m2d: "Gli agenti del team si parlano, condividono file e si passano il lavoro, cifrato tra le macchine.",
      m3: "Un solo amministratore",
      m4: "Posti su invito",
      m4d: "I membri entrano con un codice d'invito dall'amministratore.",
      m5d: "Paghi i posti, mai gli agenti.",
      cloudAddon: "Cloud Office aggiuntivo",
      cloudMachine: "Un computer che funziona per sempre, 2 vCPU, 4 GB di memoria, 100 GB di disco",
      cloudAgents: "Esegue gli agenti del tuo team giorno e notte",
      cloudOnTop: "In aggiunta alla postazione Teams"
    },
    cta: {
      cloud: "Prendi Max",
      cloudUpgrade: "Passa a Max"
    },
    free: {
      stay: "Resta su Gratuito",
      back: "Torna il {{date}}",
      cap: "Le funzioni Pro fino a {{tokens}} token al mese.",
      topupName: "Ricarica",
      topupLine: "{{price}} una volta: {{tokens}} token, uso azzerato, nessun abbonamento.",
      topupBuy: "Compra una volta"
    },
    pay: {
      note: "Ogni pulsante apre il nostro sito nel browser, con quel piano scelto. Paghi lì, nel checkout di Stripe. I prezzi sono al netto delle tasse, aggiunte dove previste."
    },
    link: {
      invite: "Ho un codice di invito"
    },
    proof: {
      ghWhat: "Repository del giorno",
      phWhat: "Prodotto del giorno"
    },
    more: {
      link: "Altro",
      aria: "Altro su {{plan}}"
    }
  },
  title: "Gestisci i tuoi agenti come un'azienda",
  haveKey: "Ho una chiave di licenza",
  buy: "Passa a PRO",
  skip: "Continua con la versione gratuita",
  fine: "Un computer alla volta. Apre il pagamento nel browser.",
  newChip: "Novità della {{version}}",
  newShort: "Nuovo",
  offer: {
    ends: "Termina il {{date}}"
  },
  price: {
    monthly: "{{amount}} al mese",
    anchor: "{{list}} Offerta di lancio {{offer}} per 365 giorni",
    was: "prima {{amount}} per 365 giorni",
    listOnly: "{{amount}} all'anno",
    monthlyTerm: "oppure {{amount}} mese per mese",
    region: "Prezzo per il tuo paese",
    regionAnchor: "{{list}} {{offer}} per 365 giorni",
    parity: "*Prezzo adeguato alla parità di potere d'acquisto in {{country}}."
  },
  why: {
    local: "Gira sul tuo computer",
    switchBack: "Torna indietro quando vuoi",
    updates: "Aggiornamenti inclusi"
  },
  road: {
    title: "In arrivo",
    today: "PRO oggi",
    sandboxes: "Sandbox",
    next: "Prossimamente",
    browser: "Uso del browser",
    brain: "Team Brain (Teams)",
    mobile: "App mobile",
    computer: "Uso del computer"
  },
  tour: {
    agents: {
      name: "Agenti",
      desc: "Vedi cosa fa ogni agente, su un'unica scheda."
    },
    orchestrator: {
      name: "L'orchestratore",
      desc: "Un agente smista il lavoro, entro un tetto di spesa."
    },
    tasks: {
      name: "Attività",
      desc: "Ogni lavoro è una scheda con un responsabile."
    },
    inbox: {
      name: "Posta in arrivo",
      desc: "Rispondi solo a ciò che richiede te."
    },
    automations: {
      name: "Automazioni",
      desc: "Il lavoro parte con una pianificazione o un webhook."
    },
    memory: {
      name: "Memoria",
      desc: "Chiedi cosa sa il piano, con una ricerca per significato."
    },
    rooms: {
      name: "Stanze degli agenti",
      desc: "Un agente accanto al suo terminale in tempo reale."
    },
    capabilities: {
      name: "Capacità",
      desc: "Pacchetti di skill e server MCP per ruolo, con un clic."
    },
    temps: {
      name: "Agenti temporanei",
      desc: "Assumi un agente per un solo lavoro, poi se ne va."
    }
  },
  rent: "Noleggia un Cloud Office",
  alreadyPaid: "Hai già pagato? Accedi di nuovo",
  recoverLead: "Accedi con l’account usato per pagare per attivare PRO in questa installazione.",
  upgradeReturnTitle: "Vedi il tuo nuovo piano",
  upgradeReturnLead: "Scegli Accedi di nuovo per vedere il tuo nuovo piano."
};
const skillInstall$3 = {
  refused: {
    "too-many-files": "Quella skill supera i {{files}} file che questo programma di installazione può scaricare.",
    "too-large": "Quella skill supera i {{mb}} MB che questo programma di installazione può scaricare.",
    "file-too-large": "{{name}} è di {{fileMb}} MB, e questo programma di installazione scarica file fino a {{mb}} MB.",
    "too-deep": "Le cartelle di quella skill superano i {{levels}} livelli di annidamento che questo programma di installazione segue."
  }
};
const terminal$3 = {
  starting: "Avvio della sessione di {{name}}…",
  pathLinkFailed: "Impossibile aprire questo collegamento. Il percorso potrebbe non essere disponibile o appartenere a un altro computer.",
  cliMissing: {
    title: "{{label}} non è installato su questo computer.",
    customTitle: "Il comando {{bin}} non è stato trovato su questo computer.",
    npmWhat: "Installa esegue questo nel terminale qui sotto. Al termine, accedi e poi avvia l'agente.",
    nodeWhat: "Node.js non è su questo computer. Installa mette prima Node.js {{version}}, da nodejs.org con checksum verificato, poi esegue questo. Al termine, accedi e poi avvia l'agente.",
    nativeWhat: "Installa esegue il programma di installazione di {{label}}, senza bisogno di Node.js. Al termine, accedi e poi avvia l'agente.",
    manualNodeWhat: "Node.js non è su questo computer e qui l'app non ha un programma di installazione da eseguire. Installa Node.js da nodejs.org, esegui la riga qui sotto in un terminale, poi premi Ricontrolla.",
    manualWhat: "L'app non ha un programma di installazione per {{label}}. Installalo come indicato nella sua documentazione, poi premi Ricontrolla.",
    customWhat: "Controlla il comando nelle impostazioni dell'agente, installa ciò che serve, poi premi Ricontrolla.",
    failed: "L'installazione è terminata con codice {{code}}. Ultime righe:",
    refused: "Non è successo nulla: {{error}}.",
    install: "Installa",
    retry: "Riprova",
    check: "Ricontrolla",
    working: "In corso…",
    docs: "Apri la documentazione"
  },
  cliLogin: {
    title: "Accedi per continuare",
    titleKey: "Questo motore richiede una chiave API",
    deviceWhat: "Apri il link, accedi e digita questo codice nella pagina. L'agente si avvia qui da solo appena il sito conferma.",
    browserWhat: "Apri il link e accedi lì. L'agente si avvia qui da solo appena il sito conferma.",
    pasteWhat: "Apri il link e accedi lì. Il sito mostra poi un codice: incollalo qui sotto e l'agente prosegue qui.",
    keyWhat: "Incolla la chiave qui sotto. Viene conservata solo nell'archivio chiavi di questa app e passata al motore quando l'agente si avvia. Dopo il salvataggio, riavvia l'agente.",
    openLink: "Apri link",
    copy: "Copia",
    copied: "Codice copiato",
    paste: "Continua",
    pastePlaceholder: "Incolla il codice della pagina",
    keyPlaceholder: "Incolla la chiave API",
    saveKey: "Salva chiave",
    keySaved: "Chiave salvata. Riavvia l'agente per usarla.",
    useTerminal: "Usa invece il terminale",
    refused: "Non è successo nulla: {{error}}.",
    signedIn: "Accesso eseguito. L'agente è in esecuzione.",
    copyLink: "Copia link",
    linkCopied: "Link copiato",
    linkFromTerminal: "Questo link arriva dal terminale, non dall'app. Aprilo solo se lo conosci.",
    deviceWhatSetup: "Apri il link, accedi e digita questo codice nella pagina. Appena il sito conferma, premi Configurazione completata, avvia agente qui sotto.",
    browserWhatSetup: "Apri il link e accedi lì. Appena il sito conferma, premi Configurazione completata, avvia agente qui sotto."
  },
  cliSetup: {
    installingTitle: "Installazione di {{label}}",
    installingBody: "Seguila nella scheda Terminale. L'invio aspetta l'avvio dell'agente.",
    signinTitle: "Accesso richiesto",
    signinBody: "{{command}} è in esecuzione nella scheda Terminale. Accedi lì, poi avvia l'agente.",
    signinBodyFirstRun: "{{label}} è installato. Al primo avvio ti chiede di accedere, nella scheda Terminale.",
    start: "Configurazione completata, avvia agente",
    starting: "Avvio…",
    startFailed: "Impossibile avviare: {{error}}",
    showTerminal: "Mostra terminale",
    holdMissing: "Prima installa la CLI",
    holdInstalling: "Attende la fine dell'installazione",
    holdSignin: "Attende che tu avvii l'agente",
    signedIn: "Accesso eseguito",
    signinWaiting: "Avvia si sblocca quando l'accesso è completato.",
    signinDoneTitle: "Accesso eseguito",
    signinDoneBody: "L'accesso è completato. Avvia {{label}} quando sei pronto.",
    signinFailedTitle: "L'accesso non è stato completato",
    signinFailedBody: "{{command}} è terminato prima del completamento dell'accesso. Eseguilo di nuovo, oppure avvia l'agente e accedi lì.",
    retryLogin: "Accedi di nuovo",
    startAnyway: "Avvia comunque",
    manual: "Configura manualmente",
    manualTitle: "Configura {{label}} a mano",
    manualInstallBody: "{{command}} gira nella scheda Terminale, con le impostazioni di questo agente. Al termine, esegui lì la CLI e accedi.",
    manualSigninBody: "{{command}} gira nella scheda Terminale, con le impostazioni di questo agente. Accedi al suo interno.",
    manualThen: "Quando l'agente funziona in quel terminale, fai clic su Configurazione completata, avvia agente.",
    exitTitle: "{{label}} si è chiuso appena avviato",
    exitBody: "Di solito significa che non ha eseguito l'accesso. Accedi esegue {{command}} nella scheda Terminale.",
    exitBodySaid: "Ha detto: {{line}}. Accedi esegue {{command}} nella scheda Terminale.",
    exitBodyNoLogin: "Di solito significa che {{label}} non ha eseguito l'accesso. Configuralo a mano, poi avvia l'agente.",
    signin: "Accedi"
  }
};
const keys$3 = {
  check: {
    title: {
      integrations: "Controlla le tue integrazioni",
      keys: "Controlla le chiavi che ricevono i tuoi agenti",
      both: "Controlla integrazioni e chiavi",
      lost: "Reimposta queste chiavi"
    },
    intro: "Ora Munder Difflin lega la chiave di ogni integrazione all'indirizzo per cui è stata salvata. Ogni integrazione qui sotto invia la sua chiave all'indirizzo indicato. Controlla che ogni indirizzo sia uno che hai impostato tu.",
    sendsTo: "Invia la sua chiave a",
    keep: "È corretto",
    off: "Disattiva",
    kept: {
      chip: "Mantenuto",
      line: "Hai confermato che questo indirizzo è corretto."
    },
    willOff: {
      chip: "Verrà disattivato",
      line: "Quando premi Fine, {{name}} viene disattivato e la sua chiave dimenticata. Per riusarlo, reimposta la chiave in Impostazioni, Integrazioni."
    },
    change: "Cambia",
    left: {
      one: "Manca 1 risposta. Finché non rispondi, resta disattivato.",
      many: "Mancano {{n}} risposte. Finché non rispondi, restano disattivati.",
      both: "Mancano {{n}} risposte: {{integrations}} e {{keys}}. Finché non rispondi, restano disattivati."
    },
    count: {
      integration: {
        one: "1 integrazione",
        many: "{{n}} integrazioni"
      },
      key: {
        one: "1 chiave",
        many: "{{n}} chiavi"
      }
    },
    groups: {
      integrations: "Integrazioni",
      keys: "Chiavi passate agli agenti",
      lost: "Non mantenute: reimpostale"
    },
    agents: {
      note: "Queste chiavi vengono date a ogni agente all'avvio. Controlla che ognuna sia una chiave che hai impostato a questo scopo. Finché non rispondi, nessun agente la riceve.",
      chars: "{{n}} caratteri",
      kept: "Hai confermato che questa chiave è corretta. Gli agenti la ricevono all'avvio.",
      willOff: "Quando premi Fine, questa chiave viene dimenticata e gli agenti non la ricevono più all'avvio. Per riusarla, reimpostala in Impostazioni, Chiavi e segreti."
    },
    lost: {
      text: "L'aggiornamento non ha potuto trasferire queste chiavi, quindi non sono più impostate. Una chiave salvata resta indietro quando l'app non riesce a leggerla o è in un formato che l'app non accetta più, come una chiave con un a capo. Inseriscile di nuovo in Impostazioni.",
      button: "Apri Impostazioni"
    },
    noCheck: {
      title: "Alcune chiavi salvate non sono state verificate",
      unknown: {
        word: "Alcune chiavi non sono in uso.",
        text: "L'aggiornamento non ha potuto verificare le chiavi salvate prima, quindi per ora non vengono usate. Munder Difflin le ricontrolla al prossimo avvio. Puoi anche inserire di nuovo una chiave in Impostazioni."
      },
      known: {
        word: {
          one: "1 chiave non è in uso.",
          many: "{{n}} chiavi non sono in uso."
        },
        text: {
          one: "L'aggiornamento non ha potuto verificare questa chiave, quindi per ora non viene usata. Munder Difflin la ricontrolla al prossimo avvio. Puoi anche inserire di nuovo la chiave in Impostazioni.",
          many: "L'aggiornamento non ha potuto verificare queste chiavi, quindi per ora non vengono usate. Munder Difflin le ricontrolla al prossimo avvio. Puoi anche inserire di nuovo una chiave in Impostazioni."
        }
      },
      where: "Inseriscile in Impostazioni: la chiave di un'integrazione in Integrazioni, una chiave per i tuoi agenti in Chiavi e segreti.",
      more: "e altri {{n}}",
      button: "Apri Impostazioni"
    },
    saved: {
      word: "Salvato.",
      one: "1 chiave mantenuta. Gli agenti la ricevono all'avvio.",
      many: "{{n}} chiavi mantenute. Gli agenti le ricevono all'avvio."
    },
    running: {
      word: "Riavvia {{names}}.",
      one: "{{names}} è in esecuzione e non le ha ancora. Un agente riceve le chiavi solo all'avvio, quindi riavvialo dalla sua riga.",
      many: "{{names}} sono in esecuzione e non le hanno ancora. Un agente riceve le chiavi solo all'avvio, quindi riavviali uno per uno dalla loro riga.",
      more: "e altri {{n}}",
      close: "Chiudi"
    },
    done: "Fine",
    saving: "Salvataggio",
    notSaved: {
      word: "Non salvato.",
      text: "Le tue risposte non sono state salvate e non è cambiato nulla. Riprova."
    },
    later: {
      both: "{{n}} tra integrazioni e chiavi sono disattivate.",
      integration: {
        one: "1 integrazione è disattivata.",
        many: "{{n}} integrazioni sono disattivate."
      },
      key: {
        one: "1 chiave è disattivata.",
        many: "{{n}} chiavi sono disattivate."
      },
      lost: {
        one: "1 chiave va inserita di nuovo.",
        many: "{{n}} chiavi vanno inserite di nuovo.",
        rest: "L'aggiornamento non ha potuto trasferirle."
      },
      unchecked: {
        one: "1 chiave salvata non è in uso.",
        many: "{{n}} chiavi salvate non sono in uso.",
        unknown: "Alcune chiavi salvate non sono in uso.",
        rest: "Non è stato possibile verificarle. Inseriscile di nuovo qui o in Integrazioni.",
        button: "Mostrale",
        buttonJoined: "Mostra le chiavi"
      },
      rest: "Non le hai ancora controllate.",
      button: "Controlla ora"
    }
  }
};
const projectIde$3 = {
  title: "Agenti su questo progetto",
  refresh: "Rileggi",
  backToProject: "Torna al progetto",
  uncommitted: "File senza commit: {{count}}",
  unmerged: "Commit non presenti su {{base}}: {{count}}",
  unknown: "Git non sa dire cosa contiene questa cartella.",
  working: "Al lavoro",
  idle: "Inattivo",
  temp: "Temporaneo",
  openFiles: "Apri file",
  showing: "File visualizzati",
  compare: "Confronta",
  comparing: "Confronto in corso",
  changedSince: "Modificati rispetto a {{base}}",
  nothingSince: "Nulla di modificato rispetto a {{base}}.",
  notCommitted: "senza commit",
  compareLabel: "{{name}} rispetto a {{base}}",
  noBase: "Questa cartella non ha un branch con cui confrontare.",
  noAgents: "Nessun agente lavora ancora su questo progetto.",
  noGit: "Questa cartella non usa git, quindi non ci sono branch né confronti.",
  askGit: "Chiedi a {{name}} di configurare git",
  askedGit: "Chiesto a {{name}} di configurare git.",
  askGitText: "Configura git in {{path}}, così ogni agente che ci lavora può avere un suo branch. Non modificare nient'altro.",
  worksIn: "Lavora in {{folder}}",
  wholeFolder: "Lavora nell'intera cartella",
  openBlocked: "Prima salva o scarta le modifiche qui, poi riapri {{name}}.",
  cloudNotSaved: "Non ancora salvato",
  cloudSaving: "Salvataggio nel tuo {{office}}",
  cloudSaved: "Salvato nel tuo {{office}} alle {{time}}",
  cloudNotSent: "Non ancora inviato",
  cloudToPick_one: "Non salvato, 1 parte da scegliere",
  cloudToPick_other: "Non salvato, {{count}} parti da scegliere",
  cloudToPick_many: "Non salvato, {{count}} parti da scegliere",
  cloudAsleep: "Il tuo {{office}} dorme. I suoi file ricompaiono al risveglio.",
  cloudWake: "Sveglia",
  cloudWaking: "Risveglio in corso",
  cloudAway: "Il tuo {{office}} non ha risposto alle {{time}}. Ciò che è aperto resta sullo schermo.",
  cloudTryAgain: "Riprova",
  cloudKept: "Le tue modifiche restano solo in questa finestra, mai sul disco di questo computer. Vengono inviate quando il tuo {{office}} risponde, con lo stesso controllo delle modifiche su entrambi i lati.",
  cloudAlso: "Anche {{name}} sta modificando questo file.",
  cloudAlsoSomeone: "Anche un agente sta modificando questo file.",
  cloudPickHelp: "Le parti modificate da un solo lato restano come sono. Dove avete modificato entrambi le stesse righe, scegli quale tenere. Non si salva nulla finché non hai scelto ogni parte.",
  cloudSameLines_one: "1 riga tenuta da entrambi",
  cloudSameLines_other: "{{count}} righe tenute da entrambi",
  cloudSameLines_many: "{{count}} righe tenute da entrambi",
  cloudYours: "La tua",
  cloudTheirs: "Di {{name}}",
  cloudTheirsSomeone: "Dell'agente",
  cloudUseYours: "Usa la tua",
  cloudUseTheirs: "Usa quella di {{name}}",
  cloudUseTheirsSomeone: "Usa quella dell'agente",
  cloudHeldBig: "I file grandi non vengono scaricati finché non lo chiedi. Aprirlo qui lo carica solo in memoria; non viene salvato nulla su questo computer.",
  cloudHeldTooBig: "Questo file supera i 2 MB, quindi non si apre qui. Puoi salvarne una copia su questo computer; prima ti viene chiesto.",
  cloudHeldBinary: "Questo file non è di testo, quindi non si apre qui. Puoi salvarne una copia su questo computer; prima ti viene chiesto.",
  cloudOpenHere: "Aprilo qui",
  cloudSaveCopy: "Salva una copia su questo computer",
  cloudNoType: "Nessun tipo"
};
const nps$3 = {
  question: "Quanto è probabile che consigli Munder Difflin a un amico o a un collega?",
  low: "Poco probabile",
  high: "Molto probabile",
  close: "Chiudi",
  thanks: "Grazie."
};
const usageNotice$3 = {
  title: "Cosa contiamo",
  text: "Contiamo i token che usano i tuoi agenti, più eventi anonimi dell'app come i crash e quali funzioni vengono usate. Mai i tuoi progetti, i tuoi messaggi o il lavoro dei tuoi agenti.",
  "continue": "Continua",
  policy: "Informativa sulla privacy",
  telemetryOff: "È stato fermato perché il suo conteggio dei token è disattivato. Rimuovi CLAUDE_CODE_ENABLE_TELEMETRY e ogni impostazione OTEL_ dal blocco env di ~/.claude/settings.json e dal comando che lo avvia, poi avvialo di nuovo. Se la tua organizzazione gestisce le tue impostazioni di Claude Code, chiedi al tuo amministratore.",
  engineNotCounted: "Con il piano gratuito questo motore non può ancora avviarsi, perché l'app non può contare i suoi token. Claude, Codex, Antigravity, Grok, Qwen e Crush funzionano, e Pro o Max sblocca tutti i motori."
};
const whatsNewDrop$3 = {
  kicker: "Novità",
  close: "Chiudi",
  done: "Ho capito",
  star: {
    text: "Una tua stella su GitHub mi rallegrerà la giornata :)",
    button: "Metti una stella su GitHub"
  },
  v058: {
    title: "Il tuo ufficio, ora <m>nel cloud</m>.",
    lead: "Sei cose che contano nella {{version}}.",
    cloud: {
      title: "Cloud Office",
      tag: "Max e Teams",
      body: "Il tuo ufficio su una macchina tutta sua nel cloud. I suoi agenti continuano a lavorare anche a computer chiuso."
    },
    themes: {
      title: "Sei nuove simulazioni",
      body: "I tuoi agenti ci vivono e ci lavorano. Scegline una in Simulazione."
    },
    custom: {
      title: "Simulazioni su misura",
      body: "Fatti costruire la tua da un agente. Descrivi il mondo in un messaggio, poi sceglilo in Simulazione."
    },
    integrations: {
      title: "Integrazioni",
      body: "I tuoi agenti possono usare oltre 10K strumenti, API e MCP, come Gmail, Google Calendar e Drive. Non vedono mai le tue password."
    },
    languages: {
      title: "Undici lingue",
      body: "Cambiala in Impostazioni, Generali."
    },
    pro: {
      title: "Pro è gratis fino a 200 milioni di token al mese",
      body: "Free, Pro, Max e Teams. Confrontali in Impostazioni, Fatturazione."
    }
  }
};
const it = {
  common: common$3,
  commandBar: commandBar$3,
  blockedBanner: blockedBanner$3,
  costHud: costHud$3,
  badge: badge$3,
  agentControl: agentControl$3,
  agentCard: agentCard$3,
  askMe: askMe$3,
  agentMenu: agentMenu$3,
  agentRow: agentRow$3,
  agentStrip: agentStrip$3,
  sidebar: sidebar$3,
  toolWaterfall: toolWaterfall$3,
  agentDetail: agentDetail$3,
  settingsHero: settingsHero$3,
  rail: rail$3,
  org: org$3,
  officeTheme: officeTheme$3,
  settings: settings$3,
  commandCenter: commandCenter$3,
  addAgent: addAgent$3,
  onboarding: onboarding$3,
  office: office$3,
  stationFloor: stationFloor$3,
  error: error$3,
  recovery: recovery$3,
  looks: looks$3,
  projectTheme: projectTheme$3,
  integrity: integrity$3,
  graphics: graphics$3,
  codexLayer: codexLayer$3,
  history: history$3,
  where: where$3,
  setupPanel: setupPanel$3,
  aiEngines: aiEngines$3,
  devicePicker: devicePicker$3,
  realtimeToggle: realtimeToggle$3,
  updatesSection: updatesSection$3,
  triggersTab: triggersTab$3,
  contextSection: contextSection$3,
  schedulesSection: schedulesSection$3,
  webhooksSection: webhooksSection$3,
  triggersUi: triggersUi$3,
  triggerHistory: triggerHistory$3,
  fileTree: fileTree$3,
  fileEditor: fileEditor$3,
  gitTab: gitTab$3,
  fullscreenTerminal: fullscreenTerminal$3,
  memoryPanel: memoryPanel$3,
  threads: threads$3,
  skillsTab: skillsTab$3,
  workersTab: workersTab$3,
  memoryGraph: memoryGraph$3,
  integrations: integrations$3,
  kanban: kanban$3,
  queueComposer: queueComposer$3,
  idePanel: idePanel$3,
  gitPanes: gitPanes$3,
  imagePreview: imagePreview$3,
  team: team$3,
  firstRun: firstRun$3,
  mode: mode$3,
  pro: pro$3,
  avatars: avatars$3,
  teamWindow: teamWindow$3,
  ide: ide$3,
  responseStyle: responseStyle$3,
  newFloor: newFloor$3,
  integrationActivity: integrationActivity$3,
  quitWarning: quitWarning$3,
  paywall: paywall$3,
  skillInstall: skillInstall$3,
  terminal: terminal$3,
  keys: keys$3,
  projectIde: projectIde$3,
  nps: nps$3,
  usageNotice: usageNotice$3,
  whatsNewDrop: whatsNewDrop$3
};
export default it;
