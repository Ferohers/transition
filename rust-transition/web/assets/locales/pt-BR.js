const common$6 = {
  on: "ligado",
  off: "desligado",
  cancel: "cancelar",
  save: "salvar",
  close: "fechar",
  back: "voltar",
  next: "avançar",
  finish: "concluir",
  saving: "salvando...",
  copy: "copiar",
  "delete": "excluir",
  hide: "ocultar",
  show: "mostrar",
  search: "pesquisar",
  tokens: "tokens",
  restarting: "reiniciando…",
  add: "adicionar",
  errorDetail: "Detalhe: {{detail}}",
  "continue": "continuar"
};
const commandBar$6 = {
  free: "livre",
  skill: "/skill",
  quick: "rápido",
  placeholder: "Digite um comando",
  placeholderBusy: "Ada está trabalhando...",
  placeholderBlocked: "Ada precisa de você...",
  send: "enviar",
  busyNote: "Ada está usando uma ferramenta. Coloque na fila ou pause.",
  blockedNote: "Aprovação necessária."
};
const blockedBanner$6 = {
  needsYou: "precisa de você"
};
const costHud$6 = {
  spendCap: "Limite de gastos",
  none: "nenhum",
  usd: "USD",
  off: "(desligado)",
  thisSession: "{{usd}} nesta sessão",
  thisSessionWithCap: "{{usd}} nesta sessão / {{cap}}",
  audioTokens: "tokens de áudio: {{input}} de entrada · {{output}} de saída",
  overCap: "Limite de gastos ultrapassado: hora de encerrar.",
  nearCap: "Chegando perto do limite de gastos.",
  lastSession: "Última sessão: {{usd}}",
  noSession: "Nenhuma sessão de voz ativa.",
  compactTitle: "{{count}} tokens de áudio de voz nesta sessão",
  tok: "tok"
};
const badge$6 = {
  idle: "em repouso",
  thinking: "trabalhando",
  working: "trabalhando",
  waiting: "aguardando",
  blocked: "precisa de você",
  success: "terminou",
  ghost: "saiu",
  compacting: "compactando",
  looping: "em loop",
  typing: "seu rascunho"
};
const agentControl$6 = {
  deliveryPaused: "mensagens na fila retidas (andar inteiro)",
  halting: "parando após esta etapa…",
  steersQueued: "{{count}} notas aguardando",
  steerPlaceholder: "envie uma nota a este agente… (chega como contexto no próximo turno; nada é digitado no terminal dele)",
  steer: "orientar",
  flashResumed: "ferramentas liberadas de novo",
  flashPaused: "ferramentas bloqueadas a partir da próxima chamada",
  flashHalt: "vai parar após a etapa atual",
  flashSteer: "nota na fila, chega no próximo turno",
  allowTools: "liberar ferramentas",
  allowToolsTip: "Devolve as ferramentas. O agente mantém a sessão e continua de onde parou.",
  allowToolsAria: "Liberar as ferramentas de novo",
  blockTools: "bloquear ferramentas",
  blockToolsTip: "O agente continua pensando e falando com você, mas não pode ler, escrever nem executar nada até você liberar de novo. É imediato e reversível.",
  blockToolsAria: "Impedir que este agente use ferramentas",
  stopAfterStep: "parar após esta etapa",
  stopAfterStepTip: "Deixa o agente terminar a etapa atual e depois para. O processo e a sessão continuam ativos, então Reiniciar e Continuar podem retomá-lo. Para encerrar o processo na hora, use o X.",
  stopAfterStepAria: "Parar este agente após a etapa atual",
  steerTip: "Entrega uma nota ao agente na próxima troca de turno. Não interrompe o que ele está fazendo agora, e nada é digitado no terminal dele.",
  steerAria: "Enviar uma nota a este agente"
};
const agentCard$6 = {
  boss: "CHEFE",
  contextTitle: "Contexto: {{used}} / {{limit}} tokens ({{pct}}%)",
  contextGaugeTitle: "Medidor de contexto: começa a encher quando o agente informa atividade",
  doingTasks: "trabalhando em {{count}} tarefa (clique para abrir)",
  doingTasksPlural: "trabalhando em {{count}} tarefas (clique para abrir)",
  editNote: "Editar nota privada",
  addNote: "Adicionar nota privada",
  editNoteAria: "Editar a nota de {{name}}",
  noteAria: "Nota de {{name}}"
};
const askMe$6 = {
  emptyTitle: "Nada precisa de você agora. 🌿",
  emptySub: "Quando a equipe bloqueia uma tarefa esperando sua resposta, seja uma pergunta ou uma pendência que só você pode resolver, ela aparece aqui e no quadro PERGUNTE-ME do andar.",
  openDetail: "abrir os detalhes completos da tarefa",
  dismissTitle: "dispensar: tirar do quadro PERGUNTE-ME sem responder (o histórico fica salvo)",
  dismissAria: "dispensar esta pergunta",
  answerPlaceholder: "Sua resposta, ou 'feito' com o resultado… (Ctrl+Enter para enviar)",
  sending: "enviando…",
  respond: "responder e desbloquear",
  viewAnswers: "VER {{count}} RESPOSTA ANTERIOR",
  viewAnswersPlural: "VER {{count}} RESPOSTAS ANTERIORES",
  viewAnswersHistory: "abrir os detalhes da tarefa com todo o histórico de perguntas e respostas",
  blockingDownstream: "BLOQUEIA {{count}} TAREFA DEPENDENTE",
  blockingDownstreamPlural: "BLOQUEIA {{count}} TAREFAS DEPENDENTES",
  more: "… +{{count}} mais",
  kind: {
    choose: "ESCOLHA",
    question: "PERGUNTA"
  },
  pickAny: "ESCOLHA UMA OU MAIS",
  asked: "perguntou {{when}}",
  recommended: "RECOMENDADA",
  notePlaceholder: "Outra coisa, ou uma nota (opcional)… (Ctrl+Enter para enviar)",
  answerWith: "responder: {{choice}}",
  pickFirst: "escolha uma opção ou escreva uma nota",
  answered: "RESPONDIDA",
  answeredAt: "respondida {{when}}",
  notSent: "não enviada",
  gone: "A pergunta mudou ou foi fechada enquanto você escrevia.",
  goneKept: "O que você escreveu, para copiar se ainda precisar:",
  failed: "Sua resposta continua na caixa. Tente de novo."
};
const agentMenu$6 = {
  open: "Abrir",
  message: "Enviar mensagem",
  pauseTools: "Pausar ferramentas",
  resumeTools: "Retomar ferramentas",
  hold: "Reservar 1:1",
  release: "Liberar 1:1",
  rename: "Renomear",
  addNote: "Adicionar nota",
  editNote: "Editar nota",
  archive: "Arquivar"
};
const agentRow$6 = {
  crashed: "TRAVOU",
  stopped: "PAROU",
  finished: "TERMINOU",
  noProject: "SEM PROJETO",
  contextTitle: "Contexto: {{pct}}% da janela",
  noSession: "sem sessão",
  oneOnOne: "Seu em 1:1, o orquestrador não mexe nele"
};
const agentStrip$6 = {
  privateNote: "NOTA PRIVADA · {{name}}",
  done: "Pronto",
  closeNoteEditor: "Fechar o editor de notas",
  notePlaceholder: "uma linha por tópico…",
  oneLineOneBullet: "uma linha = um tópico · esc para fechar",
  addAgent: "adicionar agente",
  restoringTitle: "Os agentes da sua sessão anterior estão sendo reiniciados com os ids originais, para que a memória e as caixas de entrada se reconectem.",
  restoreTitle: "Sessão anterior: {{names}}",
  restoringTeam: "restaurando sua equipe…",
  restoreTeam: "restaurar equipe ({{count}}) ▴",
  previousSession: "sessão anterior",
  restorable: "{{name}}: dá para restaurar da última sessão",
  dismiss: "Dispensar {{name}}: sai de vez da lista de restauração",
  dismissAria: "Dispensar {{name}}",
  restoreAll: "restaurar todos ({{count}})"
};
const sidebar$6 = {
  terminal: "terminal",
  history: "histórico",
  git: "git",
  messages: "mensagens",
  traces: "rastros"
};
const toolWaterfall$6 = {
  fresh: "novos {{tokens}}t",
  cache: "em cache {{tokens}}t ({{pct}}%)",
  total: "{{tokens}}t no total",
  noTelemetry: "ainda sem telemetria ao vivo: inicie ou reinicie este agente para instrumentá-lo",
  empty: "Nenhuma chamada de ferramenta capturada ainda. Cada ferramenta que o agente executa aparece aqui com a duração real.",
  barOk: "{{tool}} · {{ms}}ms · sucesso",
  barFailed: "{{tool}} · {{ms}}ms · falhou"
};
const agentDetail$6 = {
  open: "abrir",
  opening: "...",
  ok: "ok",
  err: "erro",
  inFullscreen: "No modo foco",
  fullscreenDesc: "Este terminal está aberto no modo foco. Pressione Esc ou saia do modo foco para trazê-lo de volta para cá.",
  noPty: "Sem PTY",
  noPtyDesc: 'Este agente não tem um terminal ativo. Crie um agente em "adicionar agente" para usar a aba de terminal.',
  killConfirm: "Fechar {{name}}? O processo PTY será encerrado e o agente vai para o arquivo (fica no histórico, fora do andar). Uma pasta de trabalho com alterações sem commit é mantida.",
  ideTip: "Abrir o IDE: navegue e edite arquivos em {{project}} e veja as alterações sem commit como um diff.",
  terminalTip: "Abre o app de terminal do sistema em {{cwd}}: um shell normal na pasta deste agente, separado do terminal do próprio agente.",
  openIde: "Abrir o IDE",
  ide: "IDE",
  openTerminalAria: "Abrir um terminal do sistema na pasta deste agente"
};
const settingsHero$6 = {
  sponsoredBy: "Patrocinado por",
  visit: "visitar",
  whatsNew: "novidades",
  whatsNewTitle: "Mostrar as notas da versão da última atualização anunciada a você",
  starOnGitHub: "dar estrela no GitHub",
  reportProblem: "relatar um problema",
  fullChangelog: "registro completo de mudanças →",
  announcement: "Anúncio",
  proLaunch: "A v0.5.0 chega com o Munder Difflin Pro.",
  proCommunityFree: "A versão Community continua gratuita, aberta e recebendo atualizações.",
  proParagraph: "O Pro chega com novos recursos e integrações, com mais novidades ao longo do ano, e fica sempre à frente do Community. É para usuários avançados que querem todo o potencial dos agentes de programação e dos ambientes que os executam. O roadmap do Pro também inclui um app para celular.",
  foundersWallTitle: "Está no mural dos fundadores?",
  foundersWallBody: "Um mês de Munder Difflin Pro grátis e depois 50% de desconto no plano anual. Para as primeiras 100 pessoas do mural.",
  seeTheWall: "ver o mural",
  joinDiscord: "entrar no Discord",
  account: {
    signedInAs: "Você entrou como {{email}}",
    allowance: "Pro grátis este mês: {{used}} de {{tokens}} tokens usados. Renova em {{date}}.",
    allowanceSpent: "O Pro grátis deste mês acabou. Ele volta em {{date}}.",
    signedIn: "Você entrou nesta máquina"
  },
  plans: {
    title: "O que os planos pagos acrescentam",
    pro: "PRO libera o espaço de trabalho profissional para uma pessoa: o pacote completo para desktop e todos os recursos individuais, com uma única chave de licença.",
    teams: "TEAMS coloca os clones de toda a equipe em um só andar: mensagens criptografadas entre máquinas, vagas por convite e um console para comandar tudo.",
    cta: "Ver os planos no site"
  }
};
const rail$6 = {
  addAgent: "Adicionar um agente",
  agents: "Agentes",
  collapse: "Recolher a barra lateral",
  company: "Empresa",
  dashboard: "Painel",
  expand: "Expandir a barra lateral",
  inbox: "Caixa de entrada",
  memory: "Memória",
  newTask: "Nova tarefa",
  org: "Organização",
  projects: "Projetos",
  requests: "Solicitações",
  tasks: "Tarefas",
  team: "Equipe",
  title: "Navegação",
  unassigned: "Sem responsável",
  work: "Trabalho"
};
const org$6 = {
  active: "Ativos",
  chart: "Organograma",
  list: "Lista",
  colAgent: "Agente",
  colRole: "Função",
  colModel: "Modelo",
  colStatus: "Status"
};
const officeTheme$6 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "Uma equipe de professores mágicos trabalhando"
    },
    "open-seas": {
      name: "One Fragment",
      description: "Uma tripulação em um navio de madeira"
    },
    playroom: {
      name: "Toy Tale",
      description: "Uma equipe de brinquedos trabalhando"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "Uma equipe sob luzes de neon"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "Uma equipe no escritório executivo"
    },
    "hacker-house": {
      name: "South of Market",
      description: "Uma startup em uma casa compartilhada"
    }
  },
  title: "Tema do escritório",
  notRead: "Não foi possível ler o tema deste escritório. Abra as Configurações de novo para tentar outra vez.",
  forProject: "O andar de {{project}}. Cada projeto tem o seu.",
  current: "atual",
  onSave: "muda ao salvar",
  on: "Ligado",
  off: "Desligado",
  keepsAgents: "Ao salvar, todos os agentes passam para {{label}}. Nomes, memória e trabalho continuam; só muda a aparência."
};
const settings$6 = {
  billing: {
    title: "Planos",
    period: "Período de cobrança",
    monthly: "Mensal",
    perMonth: "por mês",
    perYear: "por ano",
    perSeatMonth: "por vaga por mês",
    perSeatYear: "por vaga por ano",
    current: "Seu plano",
    priceLater: "Preço no nosso site",
    comingSoon: "Em breve",
    plan: {
      free: {
        name: "Grátis",
        blurb: "Recursos Pro até a cota mensal gratuita de tokens."
      },
      pro: {
        name: "Pro",
        blurb: "Todos os recursos Pro, sem limite de tokens."
      },
      cloud: {
        name: "Max",
        blurb: "Pro incluído, e seu escritório em uma máquina própria que nunca dorme."
      },
      teams: {
        name: "Teams",
        blurb: "Pro para cada vaga, um administrador e sandboxes de equipe de qualquer tamanho."
      }
    },
    alwaysOn: "Um agente sempre ligado",
    mobile: "App para celular",
    size: {
      words: "{{cpus}} CPU, {{memory}} de memória, {{disk}} GB de disco"
    },
    opened: "Aberto no seu navegador. Quando você voltar, seu plano aqui é atualizado.",
    dashboard: "Abrir o painel de cobrança",
    manageOpened: "A cobrança está aberta no seu navegador. Lá você troca o cartão, muda entre mensal e anual ou cancela.",
    plusTax: "Os preços não incluem impostos, que são somados onde se aplicam.",
    notOpened: "Não foi possível abrir o navegador.",
    endsAt: "Pago até {{date}}.",
    cancelAtEnd: "Seu Cloud Office para em {{date}}. O Pro continua até lá.",
    grandfathered: "Você renova pelo preço que pagou da primeira vez.",
    teams: {
      setUp: "Criar uma equipe"
    }
  },
  codexFolders: {
    title: "Pastas do Codex que você permitiu",
    desc: "Um agente do Codex em uma destas pastas executa os hooks, servidores MCP e regras da própria pasta. Revogue para impedir isso a partir do próximo início dele.",
    withdraw: "revogar",
    empty: "Nenhuma. Um agente do Codex cuja pasta tem configurações próprias do Codex espera sua autorização antes de iniciar.",
    waitingTitle: "Aguardando sua autorização",
    waitingDesc: "Um agente temporário, ou um agente contratado por voz, tentou iniciar nestas pastas. Ele não tem uma tela para perguntar a você, então não iniciou. Só permita uma pasta se você confiar no repositório dela.",
    allow: "permitir"
  },
  title: "CONFIGURAÇÕES",
  changeHomeTitle: "ALTERAR PASTA PRINCIPAL",
  resetTitle: "REDEFINIR TUDO?",
  close: "Fechar",
  save: "Salvar",
  change: "alterar...",
  apply: "aplicando...",
  moveAndRestart: "mover e reiniciar",
  switchAndRestart: "trocar e reiniciar",
  resetting: "redefinindo...",
  eraseEverything: "apagar tudo e reiniciar",
  nav: {
    general: "Geral",
    theme: "Tema",
    prerequisites: "Pré-requisitos",
    agentsModels: "Agentes e modelos",
    cloudOffice: "Cloud Office",
    billing: "Cobrança",
    autonomyBudgets: "Autonomia e orçamentos",
    connections: "Conexões",
    voice: "Voz do orquestrador",
    dictation: "Ditado e reuniões",
    memoryKnowledge: "Memória e conhecimento",
    keysSecrets: "Chaves e segredos",
    developer: "Desenvolvedor"
  },
  developer: {
    cloud: {
      title: "Cloud Office (desenvolvimento)",
      connect: "Conectar a um daemon local",
      connectDesc: "Mostra a seção Cloud Office usando um daemon neste computador. Só para builds a partir do código-fonte.",
      address: "Endereço",
      key: "Chave",
      connected: "Conectado ao daemon local, {{n}} agentes",
      nothing: "Nada está escutando nesse endereço."
    }
  },
  changeHome: {
    newHome: "Nova pasta principal",
    moveTitle: "Mover os dados existentes (recomendado)",
    moveDesc: "Copia a colmeia desta instalação (cada agente, memória e tarefa) e o palácio de memória semântica para a nova pasta. A pasta antiga fica intacta como backup, e você pode excluí-la depois.",
    freshTitle: "Começar do zero",
    freshDesc: "Aponta a instalação para a nova pasta (vazia). Seus dados atuais ficam na pasta antiga, sem uso."
  },
  resetConfirm: {
    body: "Isso apaga para sempre todas as memórias de {{godName}} e toda a colmeia, e não pode ser desfeito. As sessões em andamento serão encerradas e o app vai reabrir na configuração inicial. Quer continuar?"
  },
  general: {
    homeFolder: "Pasta principal",
    openLastHive: "Pular o seletor de configuração ao abrir",
    openLastHiveDesc: "Reabre esta pasta direto, sem perguntar qual configuração abrir. Ative em uma máquina sem ninguém por perto, onde o seletor travaria tudo até alguém clicar.",
    environment: "Ambiente",
    keepAwake: "Manter o Mac acordado enquanto os agentes trabalham",
    keepAwakeDesc: "Impede que a tela entre em repouso para que agendamentos e terminais disparem na hora. Gasta bateria: melhor na tomada.",
    keepAgentOrder: "Manter minha ordem de agentes",
    keepAgentOrderInfo: "Desligado: a barra lateral coloca no topo os agentes usados mais recentemente. Ligado: a ordem fica como você definiu. Arraste a alça abaixo da imagem de um agente para movê-lo dentro do projeto, ou arraste o nome de um projeto para mover o projeto inteiro. Mover para cima e Mover para baixo no menu da linha também funcionam. Vale quando você clicar em Salvar.",
    remainingQuota: "Cota restante",
    quotaDesktop: "Mostrar no computador",
    quotaMobile: "Mostrar no celular",
    resetQuota: "Redefinir posição do widget",
    moveQuota: "Arraste ou use as setas para mover",
    hideQuota: "Ocultar o widget de cota até que seja reativado em Geral",
    sidebarGroupByProject: "Agrupar agentes por projeto",
    sidebarGroupByProjectInfo: "Desative para ver uma lista única. O orquestrador continua no topo e as atribuições permanecem iguais.",
    sidebarAgentsNotesOnly: "A barra lateral mostra só agentes e notas",
    sidebarAgentsNotesOnlyInfo: "Ligado: cada agente na barra lateral mostra nome, status e nota, sem a linha Pergunte-me e sem tarefas. As perguntas continuam esperando no sino, no canto superior direito.",
    simpleMode: "Explicar as coisas de forma simples",
    simpleModeDesc: "Os agentes explicam tudo em linguagem simples, sem jargão de engenharia.",
    graphics: "Gráficos",
    graphicsDesc: "Como o app desenha os terminais e o andar. Auto usa a placa de vídeo (GPU) quando funciona e o processador (CPU) quando não. Escolha CPU só se o andar ou os terminais ficarem em branco ou piscando. Vale a partir da próxima inicialização.",
    notifications: "Notificações",
    desktopNotifications: "Notificações na área de trabalho",
    desktopNotificationsDesc: "Avisos nativos quando um agente termina ou precisa de você.",
    maintenance: "Manutenção",
    autoCompact: "Compactação automática agendada",
    autoCompactDesc: "Compacta um agente quando o contexto passa do limite, ao fim do turno. Um motor que não informa a contagem de tokens é compactado por temporizador. Ligado por padrão. Defina o limite e o temporizador em Automações (Gatilhos no Classic).",
    autoUpdate: "Atualização automática",
    autoUpdateDesc: "Verifica as versões no GitHub e baixa as atualizações em segundo plano; você escolhe quando reiniciar. Nunca reinicia por conta própria.",
    telemetry: "Dados de uso",
    telemetryRequired: "Obrigatório",
    language: "Idioma",
    languageDesc: "Escolha o idioma da interface do app. O inglês é o padrão.",
    dangerZone: "ZONA DE PERIGO",
    dangerDesc: "Redefinir apaga as memórias de {{godName}}, toda a colmeia (cada agente, mensagem, tarefa e o quadro), o palácio de memória semântica e todas as configurações, e depois leva você de volta à configuração inicial.",
    resetStartOver: "redefinir e começar de novo",
    arabicTerminal: "Texto em árabe / RTL nos terminais",
    arabicTerminalDesc: "Renderiza os terminais com o motor de texto do navegador para que o árabe se conecte e seja lido da direita para a esquerda (o xterm não tem bidi próprio). Desligado usa o renderizador por GPU: mais rápido, mas não lida com RTL. Vale para terminais abertos e novos.",
    arabicTerminalFollowsLanguage: "Segue o idioma do app. Altere aqui para mudar isso em qualquer sentido: a escolha se mantém mesmo que você troque de idioma de novo.",
    seasonTheme: "Decorações de Halloween",
    seasonThemeDesc: "Abóboras, morcegos e fantasias. Só com o tema Munder Difflin."
  },
  agentsModels: {
    defaultModel: "Modelo padrão dos agentes",
    defaultModelDesc: 'Todos os novos agentes do Claude (inclusive {{godName}}) começam neste modelo, a menos que você escolha outro para um agente específico. Aparece marcado como "· padrão" nos seletores de modelo.',
    savedNote: "salvo: vale para os agentes novos",
    saveFailed: "falha ao salvar",
    advanced: "Avançado",
    maxTurns: "Máximo de turnos por execução",
    unlimited: "sem limite",
    blankUnlimited: "vazio = sem limite"
  },
  autonomy: {
    autonomy: "Autonomia",
    autoOn: "Autônomo: os agentes agem sem perguntar",
    autoOff: "Perguntar antes: os agentes esperam sua aprovação para usar ferramentas",
    autoDesc: "Vale para os agentes novos (o comando de cada agente ainda pode substituir isso).",
    lasting: "{{god}} pode adicionar agentes permanentes",
    lastingOn: "{{god}} pode adicionar um agente que fica na equipe sem perguntar a você. Cada um gasta tokens que você não aprovou, e cada um aparece na sua caixa de entrada.",
    lastingOff: "Só você. Um pedido de {{god}} fica esperando e é executado se você ativar isto.",
    lastingYes: "eu e {{god}}",
    lastingNo: "só eu",
    autonomous: "autônomo",
    askFirst: "perguntar antes",
    breaker: "Disjuntor",
    breakerDesc: "Protege contra agentes e gastos descontrolados. O disjuntor primeiro redireciona, depois restringe e por fim para o agente que ultrapassar estes limites.",
    velocity: "velocidade de tokens (tok/min)",
    velocityPlaceholder: "ex.: 200000",
    repeatedLimit: "limite de ferramenta repetida",
    errorStormLimit: "limite de rajada de erros",
    defaultPlaceholder: "padrão",
    hardStop: "Parada forçada",
    hardStopDesc: "Ao disparar, MATA o agente em vez de só restringi-lo. Desligado = redirecionar antes (recomendado).",
    killOnTrip: "matar ao disparar",
    steerFirst: "redirecionar antes",
    saved: "salvo",
    hygiene: "Arquivamento",
    hygieneDesc: "Cartões antigos vão para um arquivo ao lado do registro e continuam pesquisáveis em Arquivados, na tela Tarefas. Uma pergunta que esperou demais é sinalizada, nunca arquivada. Ao passar do limite de tokens, {{godName}} recebe um pedido, uma única vez, para condensar o quadro; antes disso, o texto completo é guardado em board-archive.md.",
    ticketPrefix: "Prefixo da chave do ticket",
    ticketPrefixHint: "Três letras maiúsculas ou dígitos, começando por uma letra. Novos cartões recebem chaves como {{example}}.",
    hygieneField: {
      doneArchiveDays: "arquivar tarefas concluídas após (dias)",
      staleFlagDays: "sinalizar tarefas paradas após (dias)",
      staleArchiveDays: "arquivar tarefas paradas após (dias)",
      askNagDays: "lembrar de uma pergunta aberta após (dias)",
      boardTokenCap: "condensar o quadro acima de (tokens)"
    }
  },
  memory: {
    semanticMemory: "Pesquisar em toda a memória",
    crossSession: "Lembrança entre sessões",
    crossSessionDesc: "As notas dos agentes são indexadas para que a equipe possa pesquisar pelo sentido, não só pelas palavras exatas.",
    kg: "Grafo de conhecimento",
    kgTitle: "Base de conhecimento corporativa",
    kgDesc: "Adicione seus documentos, imagens e PDFs; os agentes consultam quando precisam com a ferramenta kg.",
    adding: "adicionando…",
    addFiles: "adicionar arquivos…",
    docCount: "{{count}} documento indexado",
    docCountPlural: "{{count}} documentos indexados",
    modelDesc: "Rápido cobre o inglês. Multilíngue cobre todos os idiomas e baixa um modelo maior.",
    folder: "Pasta de memória",
    noFolder: "Criada na primeira vez que um agente escreve uma nota.",
    reveal: "Mostrar na pasta",
    codex: {
      title: "Memórias do Codex na busca",
      desc: "Copia para a busca o que um agente do Codex lembra por conta própria, para que outros agentes encontrem. Só as memórias, nunca as sessões ou os registros. Desligado até você ligar: uma memória do Codex pode conter dados de uma pessoa ou de um cliente.",
      on: "Copiado para a busca",
      off: "Não copiado"
    }
  },
  connections: {
    responder: {
      heading: "Quem responde às mensagens recebidas",
      hint: "Um pedido do Slack ou a mensagem de um colega de equipe chega a este agente. Se ele não estiver rodando, {{godName}} assume.",
      orchestrator: "{{godName}} (opção recomendada)",
      temp: "Um agente temporário",
      tempClone: "Um agente temporário, clone de {{name}}"
    },
    slack: "Slack",
    slackIntegration: "Integração com o Slack",
    showSlackHelp: "Mostrar os passos para conectar o Slack",
    slackDesc: "Sua equipe envia trabalho de uma conversa no Slack e lê a resposta na mesma conversa. Quem responde é {{godName}}, a menos que você tenha escolhido outro agente no topo desta aba.",
    connected: "● Conectado",
    notConnected: "○ Não conectado",
    signingSecret: "Segredo de assinatura",
    signingSecretPlaceholder: "App do Slack -> Basic Information -> Signing Secret",
    botToken: "Token do bot",
    channelId: "ID do canal (opcional)",
    channelPlaceholder: "C0123... ou vazio para qualquer um",
    port: "Porta",
    proactivePosting: "Publicação proativa (iniciada pelo app), desligada por padrão",
    start: "iniciar",
    connectedBtn: "conectado",
    stop: "parar",
    listening: "escutando",
    stopped: "parado",
    requestUrl: "Request URL: cole em Event Subscriptions no Slack",
    lastRequestUrl: "Última Request URL: o Slack reutiliza até você clicar em Parar",
    slackHint: "No seu app do Slack: ative Event Subscriptions, adicione o evento de bot message.channels / message.groups, defina a Request URL acima e reinstale no seu espaço de trabalho. A URL do túnel muda a cada reinício, então cole de novo depois de clicar em Iniciar outra vez.",
    webhooks: "Gatilhos por webhook",
    showWebhookHelp: "Mostrar o formato da API de webhooks",
    webhooksDesc: "Um endpoint por chamador, cada um com seu próprio segredo e modo. Todos compartilham um servidor, então mais um webhook não custa nada.",
    listeningOn: "● Escutando",
    notListening: "○ Não está escutando",
    addWebhook: "adicionar webhook",
    webhookWarning: "Cada webhook que você ativa é um endpoint PÚBLICO para o qual qualquer pessoa com o segredo pode enviar dados. Os novos chegam desligados.",
    noWebhooks: "Ainda não há webhooks. Adicione um para dar a uma ferramenta uma URL para onde ela possa mandar trabalho.",
    namePlaceholder: "o que chama isto?",
    sure: "confirma?",
    url: "URL",
    endpointPlaceholder: "começa quando o servidor de webhooks estiver escutando",
    secret: "Segredo",
    rotate: "rotacionar",
    mode: "Modo",
    webhooksHint: "Os chamadores fazem POST na URL de um webhook com o segredo no cabeçalho x-md-webhook-secret. Cada webhook valida os corpos com o próprio esquema JSON. Edite isso na aba Gatilhos da Central de comando de {{godName}}, onde também fica o histórico de tudo o que chegou.",
    slackWay: {
      heading: "Como o Slack chega ao escritório",
      laptop: "Uma de cada vez. Todas exigem o escritório aberto e o notebook acordado.",
      polling: {
        label: "Verificar mensagens",
        hint: "Recomendado. Um token, sem URL pública. Recupera o que perdeu depois de uma queda.",
        foot: "O escritório pede ao Slack as mensagens novas em intervalos regulares. Uma mensagem que chega enquanto o notebook está em repouso é recebida na próxima verificação."
      },
      help: {
        polling: "Conectar o Slack: verificar mensagens\n\n1. api.slack.com/apps › Create New App › From scratch. Dê o nome Munder Difflin e escolha seu espaço de trabalho.\n2. OAuth & Permissions › Bot Token Scopes: adicione channels:history, groups:history, chat:write e files:read. Clique em Install to workspace.\n3. Copie o Bot User OAuth Token (xoxb) para o campo Token do bot aqui, e o ID do canal para Canal.\n4. Convide o bot para esse canal: /invite @MunderDifflin\n5. Clique em Testar conexão e depois em Ativar. Sem Event Subscriptions, sem Request URL.",
        socket: "Conectar o Slack: manter conectado\n\n1. api.slack.com/apps › Create New App › From scratch. Dê o nome Munder Difflin e escolha seu espaço de trabalho.\n2. OAuth & Permissions › Bot Token Scopes: adicione channels:history, groups:history, chat:write e files:read. Clique em Install to workspace e copie o Bot User OAuth Token (xoxb) para Token do bot aqui.\n3. Socket Mode › Enable Socket Mode. Basic Information › App Level Tokens › Generate, com o escopo connections:write. Copie o token (xapp) para Token do app aqui.\n4. Event Subscriptions › Enable Events › Subscribe to bot events: adicione message.channels e message.groups. Não precisa de Request URL. Salve e reinstale se o Slack pedir.\n5. Convide o bot para o canal: /invite @MunderDifflin, coloque o ID do canal em Canal, clique em Testar conexão e depois em Ativar.",
        webhook: "Conectar o Slack: deixar o Slack chamar o escritório\n\n1. api.slack.com/apps › Create New App › From scratch. Dê o nome Munder Difflin e escolha seu espaço de trabalho.\n2. Basic Information › Signing Secret: copie para o campo Segredo de assinatura aqui.\n3. OAuth & Permissions › Bot Token Scopes: adicione chat:write, channels:history e groups:history. Clique em Install to workspace e depois copie o Bot User OAuth Token (xoxb) para o campo Token do bot aqui.\n4. Clique em iniciar abaixo para ligar o webhook e obter sua Request URL.\n5. Event Subscriptions › Enable Events › Request URL: cole a Request URL daqui e espere o check verde do Slack.\n6. Event Subscriptions › Subscribe to bot events: adicione message.channels e message.groups.\n7. Event Subscriptions › Subscribe to events on behalf of users (se o Slack pedir, adicione antes os escopos de token de usuário correspondentes, channels:history e groups:history): adicione message.channels e message.groups.\n8. Clique em Save Changes, reinstale se o Slack pedir e depois convide o bot para o seu canal: /invite @MunderDifflin\n\nA Request URL muda a cada início, então cole de novo depois de reiniciar."
      },
      socket: {
        label: "Manter conectado",
        hint: "Instantâneo. Dois tokens, sem URL pública. Uma verificação de recuperação cobre as quedas.",
        foot: "O escritório mantém uma conexão aberta com o Slack e recebe cada mensagem na hora. Enquanto o notebook dorme, nada chega; a verificação de recuperação pega isso depois."
      },
      webhook: {
        label: "Deixar o Slack chamar o escritório",
        hint: "Avançado. Precisa de um segredo de assinatura, uma porta e um túnel. O que chegar durante uma queda se perde."
      },
      botTokenHint: "App do Slack › OAuth & Permissions › Bot User OAuth Token",
      appToken: "Token do app",
      appTokenHint: "App do Slack › Basic Information › App Level Tokens, escopo connections:write",
      checkEvery: "Verificar a cada",
      checkEveryHint: "Com que frequência o escritório pede novas mensagens ao Slack",
      catchupEvery: "Recuperar a cada",
      catchupEveryHint: "Pega o que chegou enquanto a conexão estava fora",
      tempCwd: "Os agentes temporários trabalham em",
      tempCwdPlaceholder: "a pasta do agente mais recente",
      tempCwdHint: "A pasta que um agente temporário abre para cada pedido do Slack.",
      choose: "Escolher",
      turnOn: "Ativar",
      turnOff: "Desativar",
      onBtn: "Ativado",
      saved: "salvo",
      on: "ativado",
      startFailed: "falha ao iniciar",
      tunnelMissing: "iniciou, mas o túnel não está disponível",
      stoppedForSwitch: "parado; clique em Ativar para usar o novo modo",
      notYet: "ainda não",
      secondsAgo: "há {{n}} s",
      minutesAgo: "há {{n}} min",
      inSeconds: "em {{n}} s",
      inMinutes: "em {{n}} min",
      off: "Desativado",
      everySeconds: "{{n}} segundos",
      everyMinute: "1 minuto",
      everyMinutes: "{{n}} minutos",
      everyHour: "1 hora",
      status: {
        polling: "Verificando {{team}} como @{{bot}}, última verificação {{ago}}, próxima {{next}}",
        socket: "Conectado a {{team}} como @{{bot}}, socket renovado {{ago}}",
        catchup: "última recuperação {{ago}}",
        reconnecting: "Reconectando ao Slack"
      }
    },
    proactive: {
      label: "Publicar no Slack por conta própria",
      offHint: "Desativado. O escritório só responde dentro de uma conversa que alguém já começou.",
      onHint: 'Ativado. O escritório também pode publicar primeiro, e manda um rápido "recebido" assim que chega um pedido.',
      what: "Isso não afeta as respostas a trabalhos enviados pelo Slack. Elas sempre voltam para a própria conversa."
    },
    diag: {
      test: "Testar conexão",
      testing: "Testando…",
      noToken: "Cole o token do bot acima e clique em Testar conexão. Isso verifica o token e encontra seus canais; nada é salvo.",
      missing: "Ainda falta: {{fields}}.",
      authFail: "O Slack recusou o token: {{error}}",
      ok: "Conectado a {{team}} como @{{bot}}.",
      socketOk: "O socket abre.",
      socketFail: "O socket não abriu: {{error}}"
    },
    channelPick: {
      label: "Canal",
      one: "Usando #{{name}}. É o único canal em que o bot está.",
      choose: "O bot está em {{n}} canais. Escolha qual ele deve acompanhar:",
      none: "O bot ainda não está em nenhum canal. No Slack, rode /invite @{{bot}} no canal que você quer que ele acompanhe e clique em Testar conexão de novo.",
      needScope: "Este app não consegue listar canais, então o ID precisa ser digitado. Adicione os escopos channels:read e groups:read no seu app do Slack e reinstale, e isto se preenche sozinho.",
      error: "Não foi possível listar os canais: {{error}}. Digite o ID.",
      anyChannel: "Todos os canais em que o bot está. Manter conectado recebe cada canal na hora, então não precisa de ID.",
      catchupNeedsChannel: "Escolha um canal se também quiser a verificação de recuperação. Sem ele, as mensagens que chegarem enquanto o notebook estiver em repouso não são recebidas depois.",
      manual: "ID do canal",
      manualHint: "Substitui a escolha acima. Vazio significa usar a escolha.",
      privateTag: "privado"
    },
    advanced: {
      show: "Avançado",
      hide: "Avançado",
      hint: "A forma de entrada, quem cuida de cada pedido, os tempos e as publicações."
    },
    saveBtn: "Salvar",
    scopes: {
      needs: "Precisa destes escopos",
      where: "App do Slack › OAuth & Permissions › Bot Token Scopes. Adicione os escopos, reinstale no seu espaço de trabalho e cole o token.",
      appNeeds: "O token do app precisa de {{scope}}, em Basic Information › App Level Tokens.",
      allGranted: "Este token tem todos os escopos necessários.",
      missing: "Faltam {{scopes}} neste token. Adicione no seu app do Slack, reinstale e cole o token de novo.",
      unknown: "O Slack não informou quais escopos este token tem, então confira a lista acima manualmente."
    },
    boundPort: "Escutando na porta {{port}}.",
    boundPortMoved: "A porta {{from}} estava em uso, então esta sessão escuta na {{port}}. Um chamador local precisa usar a {{port}}. A porta salva não muda."
  },
  voice: {
    groqKey: "Chave de API do Groq",
    groqPlaceholder: "gsk_... (pegue uma chave grátis em console.groq.com)",
    model: "Modelo",
    fast: "whisper-large-v3-turbo (rápido)",
    accurate: "whisper-large-v3 (preciso)",
    freeFlowHint: "Há duas formas de ditar: clique no botão do microfone acima de Enviar no editor da fila (clique para gravar, clique de novo para transcrever) ou, enquanto vê o terminal de qualquer agente, segure Option (⌥) para falar e solte para transcrever. Nos dois casos, o texto vai para o rascunho do editor para você revisar antes de enviar. O macOS vai pedir permissão para usar o microfone na primeira vez que você gravar.",
    realtime: "{{godName}} em tempo real",
    voiceChat: "Chat de voz com {{godName}}",
    voiceChatDesc: "Fale com o orquestrador em tempo real. Ative na aba de {{godName}}; aqui você escolhe o microfone e o alto-falante que a conversa por voz usa.",
    openaiKey: "Chave de API da OpenAI · voz",
    openaiKeyDesc1: "Falar com {{godName}} usa a Realtime API da OpenAI: voz de entrada e voz de saída, por uma conexão ao vivo com {{model}}. É um serviço diferente da assinatura do Claude que seus agentes usam, então precisa de uma chave de API própria da OpenAI.",
    openaiKeyDesc2: "Cole uma vez abaixo. Ela é criptografada nesta máquina e nunca mais aparece. Cada sessão de voz gera o próprio token de curta duração a partir dela, e a chave em si nunca sai do seu computador. É a mesma chave da OpenAI listada em Agentes e modelos; basta configurar em um dos dois lugares.",
    keyPlaceholderSaved: "chave salva: cole uma nova para substituir",
    save: "Salvar",
    keySaved: "Chave salva: o Falar está pronto. Inicie pelo cartão de {{godName}}.",
    noKey: "Ainda sem chave: o Falar fica desativado até você salvar uma.",
    keySavedNote: "Chave salva: o Falar está pronto.",
    couldNotSave: "Não foi possível salvar a chave.",
    idleDisconnect: "Desconexão automática por inatividade",
    "30s": "30 segundos",
    "1m": "1 minuto",
    "2m": "2 minutos",
    "3m": "3 minutos",
    "5m": "5 minutos",
    "10m": "10 minutos",
    never: "Desativado (nunca)",
    idleDisconnectDesc: "Quanto tempo a sessão de voz fica aberta sem ninguém falar antes de fechar sozinha. O limite de gastos ainda interrompe uma sessão descontrolada mesmo com isto desativado.",
    title: "Voz do orquestrador"
  },
  saved: "Salvo",
  saving: "Salvando…",
  unsavedChanges: "alterações não salvas",
  unsavedWarning: "Você tem configurações não salvas. Fechar mesmo assim e perdê-las?",
  worktrees: {
    title: "Worktrees",
    refresh: "Atualizar",
    desc: "Cada agente isolado e cada agente temporário trabalha na própria cópia do projeto. O app remove uma cópia quando o trabalho dela já foi integrado, e mantém a que um agente que travou deixou com trabalho não salvo. As demais ficam aqui ocupando disco até você excluí-las.",
    loading: "Procurando no disco",
    empty: "Não há worktrees no disco.",
    totalOne: "1 pasta",
    totalMany: "{{count}} pastas",
    totalSize: "{{size}} no total",
    totalSoFar: "{{size}} até agora, {{done}} de {{count}} medidas",
    measuring: "medindo",
    checking: "Verificando o conteúdo",
    detached: "sem branch",
    ageToday: "criada hoje",
    ageOne: "criada há 1 dia",
    ageMany: "criada há {{count}} dias",
    live: "Há um agente rodando aqui",
    liveHint: "Há um agente rodando nesta pasta. Pare o agente primeiro.",
    notWorktree: "Não é um worktree de nenhum projeto. Remova manualmente se não precisar.",
    notWorktreeHint: "O app só exclui worktrees que consegue devolver ao git.",
    clean: "Tudo salvo",
    unknown: "Não foi possível ler o conteúdo",
    uncommittedOne: "1 arquivo sem commit",
    uncommittedMany: "{{count}} arquivos sem commit",
    notInBaseOne: "1 commit fora de {{base}}",
    notInBaseMany: "{{count}} commits fora de {{base}}",
    onlyHereOne: "1 commit em nenhuma outra branch",
    onlyHereMany: "{{count}} commits em nenhuma outra branch",
    "delete": "Excluir",
    deleting: "Excluindo",
    deleteFolder: "Excluir pasta",
    deleteAnyway: "Excluir mesmo assim",
    keep: "Manter",
    confirmClean: "Tudo nesta pasta está salvo. Excluir?",
    confirmUnread: "O app ainda não terminou de ler esta pasta. Se ela tiver trabalho, a pergunta vai aparecer de novo.",
    confirmUnknown: "O app não conseguiu ler o conteúdo desta pasta. Tudo o que estiver sem commit será perdido para sempre.",
    loseOne: "1 arquivo sem commit será perdido para sempre.",
    loseMany: "{{count}} arquivos sem commit serão perdidos para sempre.",
    keepOne: "1 commit não mesclado fica na branch {{branch}}. Só a pasta é excluída.",
    keepMany: "{{count}} commits não mesclados ficam na branch {{branch}}. Só a pasta é excluída.",
    refused: {
      gitFailed: "O Git não conseguiu removê-lo: {{error}}",
      notOurs: "O app não pode excluir esta pasta."
    }
  },
  transcribe: {
    title: "Ditado e reuniões, nesta máquina",
    blurb: "Apertar para falar no campo de mensagem, um clique no Stapler para uma reunião e ditado em qualquer app. As palavras são geradas aqui; nada sai da máquina, a menos que você escolha o Groq.",
    dictationUses: "O ditado usa",
    meetingsUse: "As reuniões usam",
    engine: "Motor",
    engineAuto: "Automático (recomendado)",
    engineApple: "Apple, no dispositivo",
    engineWhisper: "Whisper, incluído",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq (na nuvem, precisa da sua chave)",
    engineNone: "Nada ainda",
    needsMac26: "requer macOS 26",
    needsMoonshine: "baixe abaixo",
    needsGroqKey: "adicione uma chave abaixo",
    engineHint: "Automático usa o Moonshine Medium para ditado depois que ele é baixado; senão, o Whisper com o melhor modelo desta máquina; senão, o Groq, se você adicionou uma chave. As reuniões usam o Whisper. Sem nenhum deles, o ditado fica desligado. O motor da Apple só é usado quando você o escolhe.",
    model: "Modelo",
    modelBase: "Base (incluído)",
    modelBaseDesc: "60 MB, vem com o app. Acerta cerca de 97% das palavras em um ditado limpo, com o texto em meio segundo.",
    modelSmall: "Small (baixar)",
    modelSmallDesc: "190 MB. Acerta cerca de 99% das palavras, em menos de um segundo.",
    modelTurbo: "Large v3 Turbo (baixar)",
    modelTurboDesc: "574 MB. Acerta cerca de 99% das palavras. Mais lento: uns 2 segundos entre soltar a tecla e ver o texto em um Mac M1, e uns 750 MB de memória enquanto roda.",
    modelMoonshine: "Moonshine Medium (baixar)",
    modelMoonshineDesc: "269 MB. Só inglês, para ditado. Rápido: cerca de 1 segundo entre soltar a tecla e ver o texto de uma frase de 6 segundos em um Mac M1, e uns 900 MB de memória enquanto roda. Suas palavras personalizadas chegam a ele como termos-chave.",
    inUse: "Em uso",
    use: "Usar",
    download: "Baixar",
    downloading: "Baixando",
    downloadingPct: "Baixando, {{pct}}%",
    downloadFailed: "O download falhou: {{error}}",
    downloadCancel: "Cancelar",
    downloadNotFound: "Este modelo ainda não está no nosso servidor de downloads. Não há nada de errado neste computador. Tente de novo depois da próxima atualização.",
    downloadNetwork: "Não foi possível acessar o servidor de downloads. Verifique a conexão e tente de novo.",
    downloadStalled: "O servidor parou de enviar dados por 30 segundos, então o download foi interrompido. Clique em Baixar para continuar de onde parou.",
    downloadCancelled: "Download cancelado. Clique em Baixar para continuar de onde parou.",
    downloadDiskFull: "O disco está cheio. Libere uns {{size}} MB e tente de novo.",
    downloadNoPermission: "O app não tem permissão para gravar na pasta de modelos: {{folder}}",
    downloadChecksum: "O arquivo recebido não era o modelo esperado, então foi excluído. Tente de novo.",
    downloadShort: "O download terminou antes de o arquivo chegar inteiro. Clique em Baixar para continuar de onde parou.",
    downloadBusy: "Outro modelo está sendo baixado. Espere terminar ou cancele primeiro.",
    anyApp: "Ditar em qualquer app",
    anyAppDesc: "Segure a tecla em qualquer app, fale e solte: o texto é digitado onde está o cursor. Requer Microfone e Acessibilidade.",
    anyAppReasonWayland: "Nesta versão, ditar em qualquer app requer X11 no Linux. Esta é uma sessão Wayland.",
    anyAppReasonNoHelper: "O auxiliar de teclas desta plataforma não está nesta build.",
    anyAppReasonFloor: "Ditar em qualquer app é ativado pelo andar principal.",
    anyAppEngineFile: "Aqui usa {{engine}}: as palavras chegam depois que você solta a tecla.",
    pushToTalkKey: "Tecla para falar",
    pushToTalkHint: "Segure em qualquer app enquanto fala. Option sozinha começa depois de um terço de segundo, então os atalhos com Option continuam funcionando.",
    permMic: "Microfone",
    permAccessibility: "Acessibilidade",
    granted: "concedido",
    notGranted: "não concedido",
    allow: "Permitir",
    openSystemSettings: "Abrir Ajustes do Sistema",
    meetingSystemAudio: "Gravar também o outro lado das chamadas",
    meetingSystemAudioDesc: "Uma reunião grava o que a máquina reproduz junto com o seu microfone, e a transcrição separa Você e Eles. Desligado: só o seu microfone, como antes.",
    sysAudioScreen: "Gravação de tela",
    sysAudioMacTooOld: "Requer macOS 13 ou posterior; este Mac grava só o seu microfone.",
    sysAudioNoHelper: "O auxiliar de captura não está nesta build; as reuniões gravam só o seu microfone.",
    sysAudioWindowsReady: "Pronto: o Windows entrega ao app o que reproduz, sem nada para conceder.",
    sysAudioMonitorFound: "Monitor encontrado: {{name}}",
    sysAudioNoMonitor: "Não há fonte de áudio do sistema nesta máquina: o PulseAudio ou o PipeWire não oferece um monitor da saída. Tanto faz X11 ou Wayland.",
    sysAudioUnavailable: "Indisponível nesta plataforma; as reuniões gravam só o seu microfone.",
    meetingKey: "Iniciar ou encerrar uma reunião",
    meetingKeyHint: "Pressione uma vez em qualquer lugar desta máquina para iniciar uma reunião do Stapler e outra vez para encerrar.",
    meetingKeyArmed: "Ativado: {{key}}",
    meetingKeyFloor: "Ativado pelo andar principal.",
    meetingKeyNoHelper: "O auxiliar de teclas não está nesta build; o atalho não faz nada aqui.",
    meetingKeyOldHelper: "O auxiliar de teclas desta build é antigo demais para o atalho; recompile-o.",
    meetingKeyBad: "Não é um atalho válido: use um modificador mais uma tecla, ou uma tecla F sozinha.",
    meetingKeyRefused: "{{os}} recusou {{key}}: outro app já usa esse atalho. Escolha outro.",
    meetingKeyFailed: "O auxiliar de teclas não iniciou: {{detail}}",
    meetingKeySame: "{{key}} é a tecla para falar. Escolha outra.",
    meetingKeyWayland: "Nesta versão, os atalhos globais requerem X11 no Linux. Esta é uma sessão Wayland, então o atalho não faz nada; um clique no controle flutuante ainda inicia uma reunião.",
    captureKey: "Fazer capturas de tela no Stapler",
    captureKeyHint: "Pressione uma vez em qualquer lugar para abrir a área de captura com o controle flutuante; pressione de novo para capturar a imagem, que vai para o cartão. Até 8 por envio.",
    chordCustom: "Personalizado: {{chord}}",
    chordDefault: "(padrão)",
    captureKeyNeedsHelper: "{{key}} precisa da próxima build do auxiliar de teclas nesta plataforma; até lá, o atalho não faz nada. O botão Captura de tela do controle flutuante funciona.",
    captureKeyMeeting: "{{key}} inicia e encerra reuniões. Escolha outro.",
    captureKeyWayland: "Nesta versão, os atalhos globais requerem X11 no Linux. Esta é uma sessão Wayland, então o atalho não faz nada; o botão Captura de tela do controle flutuante continua funcionando.",
    testPaste: "Testar colagem",
    vocabulary: "Vocabulário integrado",
    vocabularyDesc: "{{count}} nomes comuns no mundo da tecnologia, para que Anthropic, Kubernetes e ARR saiam escritos certo.",
    customWords: "Suas palavras",
    customWordsPlaceholder: "Uma por linha: sua empresa, seu produto, nomes de pessoas, as siglas que você usa",
    wordsCount: "{{total}} palavras chegam ao motor ({{custom}} suas). O Whisper fica com as primeiras {{whisper}}; o motor da Apple usa todas.",
    saved: "Salvo",
    chordHold: "Segure só {{key}}   {{words}}",
    dictationSounds: "Sons de início e fim",
    dictationSoundsDesc: "Um som suave quando o ditado começa a ouvir e quando para.",
    groqTitle: "API do GROQ para ditado",
    dictationSwitch: "Ditado",
    dictationSwitchDesc: "Desligado: sem ditado em lugar nenhum. Segurar a tecla, os botões de microfone e o Gravar mensagem do Stapler não fazem nada. As reuniões e as capturas de tela continuam funcionando.",
    nothingCanTranscribe: "Nada aqui consegue transformar fala em texto, então o ditado está desligado. Baixe um modelo abaixo ou adicione uma chave do Groq.",
    suggestSmall: "Mais precisão: baixe o modelo de 190 MB.",
    suggestClose: "Fechar",
    warming: "O Whisper está se preparando. A primeira inicialização depois de uma atualização leva cerca de um minuto; as próximas, um segundo.",
    modelHint: "Automático usa o melhor modelo desta máquina: Large v3 Turbo, se já estiver baixado; senão, Small, se você o baixou; senão, Base. Clique em Usar para escolher por conta própria.",
    modelMissing: "Não está nesta máquina",
    whisperWith: "Whisper, {{model}}"
  },
  frame: {
    about: "O que é isto?",
    aboutField: "Sobre {{name}}",
    partlySaved: "Salvo, exceto uma alteração: {{error}}",
    onSave: "É salvo quando você clica em Salvar.",
    done: "Concluído"
  },
  accounts: {
    cancel: "Cancelar",
    title: "Suas contas",
    summary_one: "{{n}} conectada",
    summary_other: "{{n}} conectadas",
    summary_many: "{{n}} conectadas",
    intro: "Suas próprias contas em outros serviços. Você entra na página do serviço, no seu navegador; os agentes nunca veem sua senha.",
    info: "Os logins ficam com o Nango, um serviço nos Estados Unidos, e nunca neste computador. Um agente recebe acesso de curta duração pelo app e nunca vê o login em si.",
    browser: "Os agentes não podem entrar em sites como você. Conecte uma conta em vez disso.",
    provider: {
      calendar: "Ler, adicionar, alterar e excluir eventos das suas agendas.",
      drive: "Ler, alterar e excluir os arquivos que seus agentes criam. Eles não conseguem ver seus outros arquivos.",
      gmailName: "Gmail",
      gmail: "Enviar e-mails do seu endereço do Gmail. Seus agentes não podem ler seus e-mails."
    },
    row: {
      connected: "Conectado em {{when}} · usado por {{names}}",
      unused: "Conectado em {{when}} · nenhum agente usa ainda",
      connectedOnly: "Conectado em {{when}}",
      connectedAfter: "conectado em {{when}} · usado por {{names}}",
      unusedAfter: "conectado em {{when}} · nenhum agente usa ainda",
      connectedOnlyAfter: "conectado em {{when}}"
    },
    chip: {
      connected: "Conectado",
      reconnect: "Reconectar",
      paused: "Pausado",
      notConnected: "Não conectado",
      opening: "Abrindo",
      waiting: "Aguardando",
      disconnecting: "Desconectando",
      later: "Mais tarde"
    },
    connectBtn: "Conectar",
    disconnectBtn: "Desconectar",
    reconnectBtn: "Reconectar",
    openAgain: "Abrir a página de novo",
    tryAgain: "Tentar de novo",
    seePro: "Ver o Pro",
    waiting: "Termine no navegador. Esta linha é atualizada quando você voltar.",
    connectedToast: "{{provider}} está conectado. Ative para os agentes que devem usá-lo.",
    expired: "A página de login expirou. Conecte para obter uma nova.",
    startFailedTitle: "Não foi possível iniciar a conexão.",
    startFailed: "Tente de novo em um minuto.",
    broken: "O Google não aceita mais esta conexão. Ela não funciona para {{names}} até você reconectar.",
    brokenNoAgent: "O Google não aceita mais esta conexão. Ela não funciona para nenhum agente até você reconectar.",
    fullTitle: "Por enquanto, não há espaço para novas conexões.",
    full: "No momento, não conseguimos adicionar novas conexões. As que você já tem continuam funcionando. Tente de novo mais tarde.",
    offlineTitle: "Offline.",
    offline: "Este computador está offline. Dados das {{time}}. Conecte quando estiver online de novo.",
    offlineNoList: "Este computador está offline. Conecte quando estiver online de novo.",
    loadFailedTitle: "Não foi possível carregar suas conexões.",
    loadFailed: "Suas conexões não foram afetadas. Os agentes que as usam continuam funcionando.",
    pausedTitle: "As conexões estão pausadas.",
    paused: "Elas vêm com o Pro, e o seu Pro terminou. Agora não funcionam. Volte para o Pro em até 30 dias para mantê-las; depois disso, elas são excluídas.",
    disconnect: {
      title: "Desconectar {{provider}}?",
      stops: "{{provider}} deixará de funcionar para {{names}}.",
      stopsAll: "{{provider}} deixará de funcionar para todos os agentes deste Mac e do seu Cloud Office.",
      deleted: "Nosso acesso à sua conta é excluído. Você pode conectar de novo quando quiser.",
      deletedWith: "Nosso acesso a {{account}} é excluído. Você pode conectar de novo quando quiser."
    },
    disconnectedToast: "{{provider}} foi desconectado.",
    notDisconnectedTitle: "Não foi desconectado.",
    notDisconnected: "{{provider}} continua conectado. Tente de novo.",
    free: "As conexões vêm com o Pro.",
    confirm: {
      title: "Confirmar este computador",
      making: "Gerando um código.",
      body: "Para conectar suas contas, confirme este computador em {{console}}. Digite este código lá:",
      bodyOpen: "Digite este código na página que abriu:",
      goodFor: "Válido por 10 minutos.",
      shows: "A página vai mostrar este computador como {{computer}}, chave {{eight}}.",
      showsKeyOnly: "A página vai mostrar a chave deste computador como {{eight}}.",
      open: "Abrir a página",
      openAgain: "Abrir a página de novo",
      waiting: "Aguardando sua confirmação na página.",
      ranOut: "Esse código expirou depois de 10 minutos.",
      refused: "A página não confirmou este computador. Nada foi alterado.",
      crowded: "Outra solicitação para este computador interferiu.",
      notConfirmed: "Não confirmado.",
      noCode: "Ainda não há código.",
      elsewhere: "Já existe um código aguardando em outra janela deste app. Termine lá ou feche essa janela e tente de novo.",
      unreachable: "Não foi possível acessar {{console}}, então nenhum código foi gerado. Verifique sua internet e tente de novo.",
      unknownLicence: "{{console}} não reconhece a licença deste computador, então nenhum código foi gerado. Confira se é a licença da sua conta e tente de novo.",
      otherComputer: "Em {{console}}, sua licença está em outro computador, então nenhum código foi gerado aqui. Transfira sua licença para este computador em {{console}} e tente de novo.",
      turnedDown: "{{console}} respondeu, mas não gerou um código para este computador. Tente de novo em alguns minutos. Se acontecer de novo, escreva para support@harnessmd.com.",
      openFailed: "A página não abriu. Tente de novo.",
      startAgain: "Começar de novo",
      done: "Este computador está confirmado em {{console}}."
    },
    key: {
      unreadableTitle: "Não é possível ler a chave de conexões deste computador.",
      unreadable: "Suas conexões não foram excluídas. Se o computador pediu para permitir que o Munder Difflin use o chaveiro, permita e tente de novo.",
      startOver: "Recomeçar neste computador",
      startOverHint: "Gera uma nova chave para este computador. Você a confirma em {{console}} e talvez precise transferir sua licença para lá primeiro.",
      askTitle: "Recomeçar neste computador?",
      ask: "Isso gera uma nova chave de conexões para este computador. Suas conexões não são excluídas. Você confirma a nova chave em {{console}} e talvez precise transferir sua licença para lá antes que ela seja aceita.",
      startingOverWord: "Gerando uma nova chave para este computador.",
      startingOver: "Isso pode levar um momento.",
      startOverYes: "Recomeçar"
    },
    unavailable: {
      word: "Contas indisponíveis",
      text: "O serviço de contas não está respondendo agora. Este computador segue confirmado e suas conexões continuam funcionando.",
      textUnknown: "O serviço de contas não está respondendo agora, então não é possível listar suas contas. Suas conexões continuam funcionando.",
      stillWord: "Ainda indisponível",
      still: "Nova tentativa às {{time}}. O serviço de contas ainda não está respondendo."
    },
    trying: "Tentando de novo",
    triedAt: "Nova tentativa às {{time}}."
  },
  conn: {
    answeredBy: "Quem responde",
    appliesOnSave: "É aplicado quando você clica em Salvar.",
    state: {
      connected: "Conectado",
      needs: "Requer {{fields}}",
      notConnected: "Não conectado",
      off: "Desligado",
      on: "Ligado",
      listening: "Escutando",
      notListening: "Sem escutar"
    },
    slack: {
      title: "Slack",
      info: "As mensagens do seu canal do Slack chegam ao agente que você escolher abaixo, e a resposta volta para a conversa. Se nenhum agente for escolhido, {{godName}} responde.",
      "switch": "Usar o Slack",
      field: {
        botToken: "Token do bot",
        appToken: "Token do app",
        channelId: "ID do canal",
        signingSecret: "Segredo de assinatura"
      },
      botTokenInfo: "Começa com xoxb. App do Slack › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "Começa com xapp. App do Slack › Basic Information › App Level Tokens, escopo connections:write. Com ele, as mensagens chegam assim que são enviadas.",
      channelInfo: "Os canais em que responder. Todos os canais é o padrão: todo canal em que o bot está, então adicione o bot a um canal no Slack e ele responde lá. Para responder só em alguns, desmarque Todos os canais e marque os que quiser; Testar conexão lista os canais. Uma mensagem direta ao bot sempre é respondida.",
      signingSecretInfo: "App do Slack › Basic Information › Signing Secret. O Slack assina com ele cada chamada para este Mac.",
      anyChannel: "Todos os canais em que o bot está",
      allChannels: "Todos os canais",
      pickChannels: "Escolha um ou mais canais",
      channelsCount: "{{n}} canais",
      listChannels: "Clique em Testar conexão para listar os canais do bot ou digite os ids separados por vírgula.",
      noneMeansAll: "Sem nenhum marcado, ele responde em todos os canais em que o bot está.",
      answeredByInfo: "Quem atende os pedidos do Slack. As mensagens dos colegas de equipe vão para o mesmo agente. Se esse agente estiver parado, {{godName}} responde.",
      way: {
        socket: "Ao vivo: as mensagens chegam assim que são enviadas.",
        polling: "Verifica o canal a cada minuto. Adicione um token do app para deixar ao vivo.",
        webhook: "O Slack chama um endereço público neste Mac."
      },
      howTo: "Como obter",
      steps: 'Mais rápido: crie o app a partir do manifesto.\n1. Clique em Copiar manifesto acima.\n2. api.slack.com/apps › Create New App › From a manifest. Escolha seu espaço de trabalho, cole o manifesto e clique em Next e Create.\n3. Install App › Install to Workspace › Allow. Copie o Bot User OAuth Token (xoxb) em Token do bot.\n4. Basic Information › App Level Tokens › Generate Token and Scopes: adicione connections:write e clique em Generate. Copie o token (xapp) em Token do app. Verificar de vez em quando não precisa dele.\n5. No Slack, digite /invite @{{handle}} em cada canal em que ele deve responder. As pessoas também podem mandar mensagem direta para ele. Clique em Testar conexão e depois em Salvar.\n\nO Slack mostra um passo a passo em vez disso? Em "What it can respond to in Slack?" adicione os eventos de bot {{events}}.\n\nCriou o app manualmente? Ele precisa dos escopos de bot {{scopes}}. Automático e Ao vivo também precisam do Socket Mode ligado, dos eventos de bot {{events}} em Event Subscriptions › Subscribe to bot events e de App Home › Messages Tab ligado com mensagens permitidas. Reinstale o app depois de qualquer alteração. Verificar de vez em quando não precisa de eventos.',
      wayLabel: "Tipo de conexão",
      wayInfo: "Automático fica ao vivo quando há um token do app e verifica a cada minuto quando não há. Ao vivo precisa dos eventos de bot no seu app do Slack; até chegar uma mensagem ao vivo, o escritório também verifica a cada minuto. Os campos abaixo mudam conforme o tipo.",
      wayChoice: {
        auto: "Automático",
        socket: "Ao vivo (socket mode)",
        polling: "Verificar de vez em quando",
        webhook: "O Slack chama este Mac (webhook)"
      },
      proactiveShort: "Publicar atualizações que não começaram no Slack.",
      copyManifest: "Copiar manifesto",
      manifestCopied: "Copiado",
      manifestInfo: "Configura as permissões, os eventos e as mensagens diretas do app do Slack de uma vez só.",
      liveMissing: "O Slack não está enviando estes eventos para a conexão ao vivo: {{events}}. Essas mensagens ainda chegam pela verificação a cada minuto. Para recebê-las na hora, adicione os eventos no seu app do Slack em Event Subscriptions › Subscribe to bot events e reinstale o app.",
      catchupOff: "A verificação a cada minuto está desligada, então uma mensagem perdida enquanto a conexão estava fora do ar não é recuperada: {{error}}"
    },
    webhook: {
      answeredByInfo: "Quem atende uma chamada de webhook quando o webhook não indica um agente próprio. Se esse agente estiver parado, {{godName}} responde.",
      address: "Endereço público",
      addressInfo: "O endereço público base compartilhado. Cada webhook acrescenta o próprio id a ele."
    },
    inbound: {
      title: "Integrações de entrada",
      info: "Tenha um webhook público e autenticado que ferramentas da internet podem chamar. Cada webhook tem endereço e segredo próprios, e o que chega vai para o agente que você escolher.",
      lead: "Tenha um webhook público e autenticado que ferramentas da internet podem chamar.",
      defaultAgent: "Agente padrão",
      add: "Adicionar webhook de entrada",
      samples: "Ou comece com um exemplo:",
      sampleBlank: "Em branco",
      list: "Seus webhooks de entrada",
      form: {
        title: "Adicionar webhook de entrada",
        type: "Tipo de webhook",
        typeChoice: {
          custom: "Em branco (qualquer ferramenta)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "Requisição aceita",
        acceptsInfo: "Um corpo JSON validado com este esquema. Ele precisa ter um campo message; title, kind e from são opcionais.",
        acceptsService: {
          github: "O payload de eventos do próprio GitHub: pull requests, issues e comentários.",
          linear: "O payload de eventos do próprio Linear: issues e comentários.",
          telegram: "O payload de atualizações do Telegram: as mensagens que as pessoas enviam ao seu bot."
        },
        badSchema: "O esquema não é um JSON válido.",
        auth: "Autenticação",
        authChoice: {
          header: "Segredo em um cabeçalho",
          bearer: "Token bearer",
          hmac: "Corpo assinado (HMAC SHA-256)"
        },
        authService: {
          github: "O GitHub assina cada entrega com o segredo (X-Hub-Signature-256). Você cola o segredo no GitHub.",
          linear: "O Linear assina cada entrega com o próprio segredo de assinatura (Linear-Signature). Cole aqui depois de criar o webhook no Linear.",
          telegram: "O Telegram envia o segredo em X-Telegram-Bot-Api-Secret-Token. Ao salvar, seu bot é registrado com ele."
        },
        goesTo: "Para qual agente vai",
        prompt: "Prompt adicionado a cada evento",
        afterSave: "O endereço e o segredo aparecem na lista depois que você clica em Salvar.",
        confirm: "Adicionar webhook"
      },
      changedByAgent: "Um agente fez alterações; recarregue. Suas edições de webhook aqui não foram salvas.",
      reload: "Recarregar",
      creatingAddress: "Criando endereço…",
      addressFailed: "Não foi possível criar o endereço: {{error}}",
      addressTimedOut: "O endereço ainda não apareceu. Verifique sua conexão com a internet e tente de novo.",
      retry: "Tentar de novo",
      deleteNamed: "Excluir {{name}}",
      deleteConfirm: "Excluir ao salvar",
      deleteOnSave: "É excluído quando você clica em Salvar.",
      undo: "Desfazer",
      "delete": "Excluir",
      keep: "Manter"
    }
  },
  integ: {
    howTo: "Como conectar",
    saveFailed: "Não foi possível salvar os webhooks.",
    defaultAgent: "o agente padrão",
    more: "Mais",
    guardrails: "Adicionar regras de segurança a cada mensagem",
    enabled: "{{name}} ligado",
    receiving: "Recebendo",
    paused: "Pausado",
    urlInfo: "Cole este endereço no serviço. Ele é público, e só entra quem chamar com o segredo.",
    urlAfterSave: "Aparece depois de salvar",
    promptInfo: "O que o agente deve fazer com cada mensagem que chega por aqui. É enviado junto com cada uma.",
    field: {
      name: "Nome",
      description: "Descrição",
      prompt: "Instruções",
      url: "Endereço",
      secret: "Segredo"
    },
    secretInfo: {
      custom: "Quem chama envia no cabeçalho x-md-webhook-secret.",
      github: "Cole no campo Secret do webhook no GitHub.",
      linear: "O Linear gera o próprio segredo de assinatura. Copie da página do webhook no Linear e cole aqui."
    },
    promptPlaceholder: {
      custom: "Por exemplo: estas mensagens vêm do nosso suporte. Responda com um rascunho de resposta.",
      github: "Por exemplo: revise os pull requests novos e comente os problemas que encontrar.",
      linear: "Por exemplo: quando uma issue for atribuída ao agente, comece a trabalhar nela.",
      telegram: "Por exemplo: responda a perguntas sobre nosso produto, de forma breve."
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "O GitHub envia eventos do repositório (pull requests, issues, comentários) para o agente que você escolher.",
      inboundOnly: "Os eventos vão para o agente. As respostas ainda não são publicadas no GitHub.",
      steps: "1. Clique em Conectar e depois em Salvar. O endereço aparece aqui.\n2. No GitHub: seu repositório › Settings › Webhooks › Add webhook.\n3. Payload URL: o endereço daqui. Content type: application/json. Secret: o segredo daqui.\n4. Escolha os eventos que quiser e clique em Add webhook. O GitHub envia um ping primeiro; ele é ignorado."
    },
    linear: {
      title: "Linear",
      info: "O Linear envia eventos de issues e comentários para o agente que você escolher.",
      inboundOnly: "Os eventos vão para o agente. As respostas ainda não são publicadas no Linear.",
      steps: "1. Clique em Conectar e depois em Salvar. O endereço aparece aqui.\n2. No Linear: Settings › API › Webhooks › New webhook. Cole o endereço, escolha os tipos de recurso e crie.\n3. Copie o segredo de assinatura que o Linear mostra para esse webhook no campo Segredo daqui e clique em Salvar de novo."
    },
    telegram: {
      title: "Telegram",
      info: "As mensagens para o seu bot do Telegram chegam ao agente que você escolher.",
      inboundOnly: "As mensagens vão para o agente. As respostas ainda não são enviadas ao Telegram.",
      steps: "1. No Telegram, mande uma mensagem para @BotFather: /newbot e siga os passos. Ele fornece um token de bot.\n2. Clique em Conectar, cole o token do bot e clique em Salvar. O app informa ao Telegram para onde enviar as mensagens.\n3. Mande uma mensagem para o seu bot. A mensagem chega ao agente.",
      botToken: "Token do bot",
      botTokenInfo: "Do @BotFather. É usado uma vez, quando você clica em Salvar para conectar o bot, e não fica armazenado.",
      registerFailed: "O Telegram não aceitou o bot: {{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "Central de suporte",
      descriptionPlaceholder: "O que chama este webhook, em poucas palavras",
      promptPlaceholder: "O que o agente deve fazer com cada chamada"
    },
    list: {
      open: "Abrir Automações",
      same: "São os mesmos das automações de webhook em Automações. Uma alteração aqui também aparece lá.",
      none: "Ainda não há webhooks.",
      to: "para {{name}}",
      edit: "Editar"
    }
  },
  keys: {
    providers: {
      title: "Chaves de provedores de IA",
      info: "Chaves para os motores que usam chave própria: OpenCode, Crush, pi.dev e Qwen. Ficam criptografadas e nunca são mostradas de novo; o motor lê a chave quando o agente inicia. O Claude Code e o Codex usam o próprio login.",
      summary: "{{n}} de {{total}} configuradas"
    },
    envVar: "Os agentes leem como {{name}}.",
    willSave: "É salvo quando você clica em Salvar.",
    willRemove: "É removido quando você clica em Salvar.",
    remove: "Remover",
    undo: "Desfazer",
    live: "Os agentes em execução podem usar uma chave ou um segredo assim que você salva, sem reiniciar.",
    conn: {
      title: "Conexões de serviços",
      info: "Os serviços que seus agentes acessam pelo app, como Razorpay, Stripe ou GitHub. Cada um guarda a URL base, a forma de autenticação (cabeçalho, bearer, HTTP basic, query ou prefixo) e a chave, criptografada e nunca mostrada a um agente. Editar define tudo isso e Testar verifica a chave. Webhooks e Slack, que chegam aos seus agentes de fora, ficam em Conexões.",
      summary: "{{n}} de {{total}} prontas",
      empty: "Ainda não há conexões de serviços.",
      openAll: "Abrir todas"
    },
    custom: {
      title: "Adicionar segredo personalizado",
      notConnection: "A conexão {{id}} não lê isto. Coloque a chave nessa conexão, em Apps que seus agentes usam.",
      info: "Um nome e um valor para qualquer coisa de que um agente precise, como um token de serviço. Fica criptografado nesta máquina e nunca é mostrado de novo. Todo agente lê como uma variável de ambiente com esse nome. Os apps que seus agentes usam não leem esses valores.",
      summary: "{{count}} salvos",
      name: "Nome",
      value: "Valor",
      add: "Adicionar",
      willReplace: "Substitui o valor salvo quando você clica em Salvar.",
      problem: {
        shape: "Use só letras maiúsculas, dígitos e sublinhados.",
        long: "O nome deve ter no máximo 64 caracteres.",
        reserved: "O app define este por conta própria. Escolha outro nome.",
        empty: "Dê um nome."
      }
    }
  }
};
const commandCenter$6 = {
  title: "CENTRAL DE COMANDO",
  runsTheFloor: "{{name}} comanda o andar",
  deliveryPaused: "pausado",
  deliveryAuto: "auto",
  deliveryPausedTitle: "As mensagens na fila estão retidas para TODOS os agentes do andar. Nada se perde; tudo é entregue quando você religar isto.",
  deliveryOnTitle: "As mensagens na fila são entregues a todos os agentes automaticamente. Clique para reter o andar inteiro.",
  ideTitle: "Abrir o IDE: navegue e edite arquivos no espaço de trabalho do agente selecionado e veja as alterações sem commit como diff.",
  ide: "IDE",
  tabs: {
    terminal: "terminal",
    floor: "monitor",
    tasks: "tarefas",
    human: "pergunte-me",
    triggers: "gatilhos",
    history: "histórico",
    memory: "memória",
    graph: "grafo",
    activity: "atividade",
    skills: "habilidades",
    workers: "temporários"
  },
  terminalFullscreen: "O terminal está aberto em tela cheia. Pressione Esc para voltar.",
  noTerminal: "{{name}} não tem um terminal ativo.",
  dispatchViaMichael: "ENVIAR VIA {{godName}}",
  suggestedOwner: "RESPONSÁVEL SUGERIDO",
  michaelDecides: "{{godName}} decide",
  dispatchPlaceholder: "Descreva a tarefa… ({{godName}} divide, escreve o cartão e atribui)",
  dispatch: "enviar",
  sentToMichael: "enviado para {{godName}}",
  sentToWithSuggestion: "enviado para {{godName}} (sugerindo {{name}})",
  dispatchFailed: "falhou: {{error}}",
  dispatchSuggestion: "(O humano sugere {{name}} ({{id}}) para isto; a decisão é sua, como orquestrador.)",
  taskFromHuman: "Tarefa do humano",
  agents: "AGENTES",
  godTag: " (orquestrador)",
  toolCalls: "{{count}} chamadas de ferramentas",
  rate: "ritmo",
  ctx: "ctx",
  contextTitle: "Janela de contexto: {{used}} de {{limit}} tokens ({{pct}}%)",
  noStatusTick: "ainda sem atualização de status",
  modelRestarts: "Modelo do {{provider}} (reinicia o agente)",
  restartContinue: "reiniciar e continuar",
  restartContinueTitle: "Encerra e inicia de novo {{name}}, retomando a conversa atual. Corrige um terminal corrompido ou ilegível sem perder o contexto",
  restartOnLine: "reiniciar",
  commandLineHint: "A linha exata que este agente executa. Edite e clique em reiniciar para iniciar com ela.",
  engine: "motor:",
  apply: "aplicar",
  confirmRestartEngine: "Isso reinicia {{name}}; uma conversa em outro motor não pode ser retomada.",
  restartFailed: "Falha ao reiniciar.",
  archived: "ARQUIVADOS ({{count}})",
  showClosed: "mostrar agentes fechados",
  hideClosed: "ocultar agentes fechados",
  reopen: "reabrir",
  reopening: "reabrindo…",
  reopenTitle: "reabrir este agente: mesmo id, pasta e memória, e a última sessão é retomada",
  reopenFailed: "Não foi possível reabrir: {{error}}",
  alreadyOpen: "já está aberto",
  forgetTitle: "esquecer de vez: remove este agente da lista",
  directories: "DIRETÓRIOS",
  noRepos: "Nenhum repo registrado.",
  openInTerminal: "Abrir no Terminal.app",
  issues: "ISSUES",
  fetching: "buscando…",
  fetchIssues: "Buscar issues",
  noRepoSelected: "Nenhum repo selecionado.",
  fetchFailed: "Não foi possível buscar as issues.",
  noIssues: "Nenhuma issue buscada ainda.",
  assign: "Atribuir",
  textSearch: "BUSCA DE TEXTO (quadro, tarefas, memória)",
  textSearchPlaceholder: "Busque texto exato nos arquivos da colmeia…",
  nothingMatched: "Nenhum resultado.",
  searchNoMatch: "Nenhum resultado ainda.",
  semanticSearch: "BUSCA SEMÂNTICA (MemPalace)",
  semanticPlaceholder: "O que a colmeia sabe sobre…",
  memoryFile: "ARQUIVO DE MEMÓRIA",
  noMemory: "Nenhuma memória registrada ainda.",
  activity: "ATIVIDADE",
  nothingYet: "Nada ainda.",
  board: "QUADRO",
  boardEmpty: "O quadro está vazio.",
  logSpawn: "novo agente: {{name}}",
  logMessage: "de {{from}} para {{to}}: {{subject}}",
  logDrain: "{{agent}} processou {{count}} mensagem(ns)",
  logEscalate: "escalado para o humano: {{subject}}",
  logApprovalGranted: "aprovação concedida",
  logApprovalDenied: "aprovação negada",
  saveLimit: "Salvar limite",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "entradas {{value}} (cache {{pct}}%)",
  fleetRate: "{{value}} tokens/min",
  telemetryNote: "ao vivo pelo OpenTelemetry de cada agente · os limites de tokens por período são definidos na aba Orçamento e disjuntor do orquestrador",
  openIssue: "Issue do GitHub #{{num}}: {{title}}",
  deliveryResumeAria: "Retomar a entrega automática para o andar inteiro",
  deliveryHoldAria: "Reter a entrega automática para o andar inteiro",
  openIdeAria: "Abrir o IDE"
};
const addAgent$6 = {
  title: "ADICIONAR AGENTE",
  hireImported: "contratação importada:",
  byAuthor: " · por {{author}}",
  reviewFields: "revise cada campo, principalmente o comando, antes de criar o agente.",
  hireFlags: "⚠️ flags que esta contratação adiciona ao comando:",
  hireSkills: "habilidades que esta contratação ativa:",
  mcpSafe: "Servidores MCP (seguros, já ativados):",
  mcpConsent: "⚠️ MCP (precisa do seu consentimento; NÃO é ativado automaticamente):",
  mcpEnableInSettings: "(ative em Configurações → MCP depois de revisar)",
  sections: {
    identity: {
      label: "Identidade",
      hint: "nome · personagem · cor",
      hintPack: "nome · visual · cor"
    },
    workspace: {
      label: "Espaço de trabalho",
      hint: "pasta · isolamento · retomar"
    },
    engine: {
      label: "Motor",
      hint: "provedor · modelo · comando"
    },
    briefing: {
      label: "Briefing",
      hint: "descrição · objetivo"
    }
  },
  name: "Nome",
  namePlaceholder: "Ada",
  character: "Personagem",
  color: "Cor",
  project: "Projeto",
  pickProject: "Escolha um projeto ou adicione um novo:",
  noProjects: "Ainda não há projetos. Adicione um para começar:",
  addProject: "adicionar projeto",
  addProjectTitle: "Escolha uma pasta e registre como projeto",
  projectPlaceholder: "/caminho/para/seu/projeto",
  pick: "escolher",
  saveAsProject: "salvar como projeto",
  saveAsProjectTitle: "Salve esta pasta nos seus projetos para escolher com um clique na próxima vez",
  gitIsolation: "Isolamento com Git (worktree próprio)",
  resumeSession: "ID da sessão para retomar (opcional)",
  resumePlaceholder: "cole o id de uma sessão do Claude para continuar a conversa",
  folderFromSession: "pasta definida pela sessão: {{path}}",
  resumeNote: "Esta sessão será retomada na pasta escolhida (isolamento com Git desativado).",
  provider: "Provedor",
  providerAntigravity: "Inicia a CLI do Antigravity (agy) com um modelo Gemini",
  providerCodex: "Inicia a CLI do Codex (codex) sem as flags exclusivas do Claude",
  providerCustom: "Executa qualquer comando, sem flags exclusivas do Claude",
  model: "Modelo",
  cliDefaultModel: "Modelo padrão da CLI",
  fromHire: "{{model}} (da contratação)",
  ossModels: "Modelos OSS",
  ossLocal: "Local · sem chave (Ollama / LM Studio)",
  ossByok: "Via provedor OSS · BYOK",
  ossLocalTitle: "{{slug}} · precisa de ~{{ram}} de RAM. Baixe com: ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · defina {{keyEnv}} em Configurações → Motores de IA",
  byokNote: "As chaves BYOK e os endpoints locais deste motor ficam em Configurações → Motores de IA. Primeira vez com modelos locais? Leia rodar com modelos abertos ou configurar em um Mac Mini. O teste completo ao vivo ainda depende de chamadas reais ao modelo (verifique no dispositivo).",
  runOnOpenModels: "rodar com modelos abertos",
  setUpMacMini: "configurar em um Mac Mini",
  command: "Comando",
  commandAuto: "Comando (modo automático ligado)",
  templates: "Templates",
  templatesHint: {
    repoJanitor: {
      label: "Zelador do repo"
    },
    docsWriter: {
      label: "Redator de docs"
    },
    bugTriager: {
      label: "Triagem de bugs"
    },
    researchAssistant: {
      label: "Assistente de pesquisa"
    },
    releaseManager: {
      label: "Gerente de releases"
    }
  },
  description: "Descrição",
  descriptionPlaceholder: "função: para que serve este agente, não o status atual",
  goal: "Objetivo (opcional)",
  goalPlaceholder: "diretriz contínua incluída em todo prompt",
  importHire: "Importar contratação",
  importHireDesc: "Importar contratação carrega um agente pronto de um manifesto .json e preenche todos os campos abaixo para você revisar. Nada é criado até você clicar em criar.",
  generateWithAI: "gerar um com IA…",
  hideAIPrompt: "ocultar prompt de IA",
  aiPromptHint: "Copie isto no Claude/ChatGPT/Gemini, preencha os detalhes no final, depois salve a resposta JSON como um arquivo .json e importe aqui.",
  copied: "copiado ✓",
  copyPrompt: "copiar prompt",
  importHireBtn: "importar contratação…",
  importHireBtnTitle: "Importar um manifesto de contratação (.json)",
  spawn: "criar",
  spawning: "criando...",
  errName: "O nome é obrigatório",
  errFolder: "Escolha uma pasta primeiro",
  errCommand: "O comando é obrigatório",
  hireProgress: "contratação {{current}} de {{total}}",
  skipHire: "pular contratação"
};
const onboarding$6 = {
  homeHoldsWorkspace: "{{path}} já tem um espaço de trabalho. Continue para abri-lo como está ou escolha outra pasta.",
  homeIsFile: "{{path}} é um arquivo, não uma pasta. Escolha outra pasta.",
  titles: {
    persona: "BOAS-VINDAS AO MUNDER DIFFLIN",
    welcome: "CONHEÇA SEU ESCRITÓRIO",
    home: "PASSO 1 DE 4 · PASTA BASE DO HARNESS",
    homePlain: "PASSO 1 DE 4 · UMA CASA PARA O APP",
    orchestrator: "PASSO 2 DE 4 · O MOTOR DO SEU CLONE",
    orchestratorPlain: "PASSO 2 DE 4 · SEU CLONE",
    repos: "PASSO 3 DE 4 · SEUS REPOSITÓRIOS",
    reposPlain: "PASSO 3 DE 4 · SEUS PROJETOS",
    permissions: "PASSO 4 DE 4 · PERMISSÕES E CONFIABILIDADE",
    done: "TUDO PRONTO"
  },
  persona: {
    headline: "UM CLONE SEU, TRABALHANDO 24/7",
    body: "O Munder Difflin transforma o agente CLI que você já usa em um clone seu, que comanda um escritório de agentes de longa duração e continua trabalhando enquanto você está fora. Ele cuida de tudo ao redor deles: contexto, memória, tarefas, gatilhos, ambiente, arquivos e integrações.",
    bodyLocal: " Tudo roda nesta máquina.",
    ask: "PRIMEIRO: QUEM É VOCÊ? (vamos adaptar a configuração)",
    technicalTitle: "TENHO PERFIL TÉCNICO",
    technicalDesc: "Escrevo código ou trabalho no terminal. Mostre comandos de CLI, flags e ids de modelo.",
    nonTechnicalTitle: "NÃO TENHO PERFIL TÉCNICO",
    nonTechnicalDesc: "Trabalho com marketing, vendas ou operações, ou estou começando agora. Explique tudo em linguagem simples."
  },
  welcome: {
    headline: "SEU CLONE E O ANDAR QUE ELE COMANDA",
    descPlain: "Seu clone comanda um pequeno escritório de agentes de IA, e você acompanha tudo em uma só tela. Veja o que tem dentro:",
    desc: "Seu clone coordena uma colmeia de agentes de programação com IA: persistentes, observáveis e todos locais. Veja o que tem dentro:",
    features: {
      engines: {
        label: "ONZE MOTORES, UM ESCRITÓRIO",
        desc: "Claude Code, Codex, Grok, Kimi, Antigravity, Qwen, OpenCode, Crush, pi, Copilot e Cursor: agentes ao vivo em um só andar.",
        descPlain: "Onze assistentes de IA (Claude, Codex, Cursor, Gemini, Grok e outros) trabalhando lado a lado em um escritório compartilhado."
      },
      clone: {
        label: "{{godName}} É SEU CLONE",
        desc: "Seu clone comanda o andar: faz a triagem dos pedidos, distribui tarefas e só repassa a você o que realmente precisa de você.",
        descPlain: "Seu clone, {{godName}}, recebe seus pedidos, passa o trabalho ao agente certo e só interrompe você quando importa."
      },
      memory: {
        label: "MEMÓRIA DE LONGO PRAZO",
        desc: "Cada agente faz anotações, que vão para um MemPalace compartilhado e pesquisável.",
        descPlain: "Os agentes lembram o que já fizeram, então não começam do zero toda vez."
      },
      commandCenter: {
        label: "CENTRAL DE COMANDO",
        desc: "Terminal · Andar · Memória · Atividade · Tarefas · Gatilhos em um só painel de controle.",
        descPlain: "Um só painel para acompanhar o trabalho, a memória dos agentes, as tarefas e os gatilhos."
      },
      guardrails: {
        label: "PROTEÇÕES",
        desc: "Orçamentos de tokens por agente, um disjuntor orientar→restringir→parar e aprovações humanas.",
        descPlain: "Limites de gasto e paradas de segurança mantêm os agentes sob controle, e eles podem perguntar a você antes de ações importantes."
      },
      hires: {
        label: "AGENTES PRONTOS PARA CONTRATAR",
        desc: "Pegue um agente pré-configurado na Galeria de agentes e coloque-o para rodar com um clique.",
        descPlain: "Contrate um agente pronto da galeria com um clique, sem precisar configurar nada."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code (Anthropic)",
    codex: "Codex (OpenAI)",
    antigravity: "Antigravity (Google Gemini)",
    qwen: "Qwen: roda um modelo Qwen local na sua máquina",
    gemini: "Gemini CLI (Google Gemini)",
    cursor: "Cursor Agent CLI: usa seus créditos do Cursor (Luna, Composer, …)"
  },
  home: {
    descPlain: "Crie uma pasta nova e vazia para ser a casa do app. Tudo o que o app lembra (as próprias configurações e a memória dos seus agentes) fica guardado aqui. Algo como ~/HarnessAgents funciona bem. Se ela não existir, nós a criamos para você.",
    desc: "Escolha uma pasta onde o harness vai guardar os próprios arquivos: metadados dos agentes, logs e qualquer repositório novo que você criar daqui. Algo como ~/HarnessAgents é um bom padrão. Se ela não existir, nós a criamos.",
    placeholder: "/caminho/para/HarnessAgents",
    createPick: "criar / escolher",
    pick: "escolher",
    notePlain: "Você não vai precisar abrir esta pasta no dia a dia. É só onde o app guarda as anotações dele para nada se perder quando você reiniciar.",
    note: 'Pense nela como a "prefeitura". O harness guarda ali o estado dos agentes para que as sessões possam ser retomadas depois de reiniciar.'
  },
  orchestrator: {
    descPlain: "{{godName}} é seu clone: lê seus pedidos, divide em tarefas e entrega ao agente certo. Manda no andar, mas a palavra final é sua. Escolha o motor de IA do seu clone.",
    desc: "{{godName}} é seu clone, quem manda no andar que você acabou de conhecer. Faz a triagem dos seus pedidos, distribui tarefas e gerencia a equipe, e só repassa a você o que realmente precisa de você. Escolha o motor e o modelo do seu clone; prefira um modelo mais capaz e com contexto maior.",
    cliAgentPlain: "Um <strong>agente CLI</strong> é um assistente de programação com IA que roda no seu computador; os mais conhecidos são Claude Code (Anthropic), Codex (OpenAI) e Antigravity (Google Gemini). <strong>Seu clone</strong> é o que fica sempre ligado e comanda todo o seu escritório. Recomendamos o Claude Code com Opus 4.8 (1M). Você pode adicionar ou trocar os outros depois.",
    cliAgent: "Cada opção é um <strong>motor CLI</strong> (Claude Code, Codex, Antigravity/Gemini ou um proxy local como o Qwen). Motores marcados como INSTALADO já estão nesta máquina; INSTALA NA PRIMEIRA EXECUÇÃO significa que o app faz a configuração quando {{godName}} inicia pela primeira vez. <strong>Seu clone</strong> ({{godName}}) é o motor que orquestra toda a colmeia. Recomendado: Claude Code · Opus 4.8 · 1M. Depois você pode conectar outros provedores para cada agente.",
    recommended: "RECOMENDADO",
    workersOnly: "SÓ TEMPORÁRIOS",
    workersOnlyHint: "Ainda não consegue processar o correio da colmeia, então não pode ser o motor do seu clone. Continua disponível ao contratar temporários.",
    model: "Modelo",
    modelNote: "Isto só define o motor de {{godName}}. Depois você pode usar outros provedores em cada agente."
  },
  repos: {
    descPlain: "Adicione seus projetos. Um projeto é simplesmente uma pasta: pode ter código, documentos, notas ou qualquer arquivo com que você queira que seus agentes trabalhem. Você pode criar uma pasta nova ou escolher uma existente, e adicionar mais quando quiser.",
    desc: "Adicione os repositórios em que você quer que seus agentes trabalhem. Cada pasta vira um projeto (uma sala no andar), e vários agentes podem compartilhar o mesmo. Você pode adicionar mais depois.",
    emptyPlain: "Nenhum projeto adicionado ainda. É opcional: você pode adicionar um depois.",
    empty: "Nenhum repositório adicionado ainda. É opcional, mas recomendado.",
    addProject: "adicionar um projeto",
    addRepo: "adicionar um repositório"
  },
  permissions: {
    autonomyHead: "QUANTO OS AGENTES PODEM FAZER SOZINHOS?",
    autoLabelPlain: "DEIXAR OS AGENTES TRABALHAREM SOZINHOS",
    autoLabel: "TRABALHAR DE FORMA AUTÔNOMA (MODO AUTOMÁTICO)",
    autoOnPlain: "Ativado. Os agentes executam as tarefas sem parar para perguntar: a experiência mais fluida.",
    autoOffPlain: "Desativado. Os agentes param e perguntam a você antes de alterar arquivos ou executar comandos.",
    autoOn: "Ativado. Os agentes nunca param: o Claude roda com bypassPermissions, o Codex ignora aprovações + sandbox etc.",
    autoOff: "Desativado. Cada agente pergunta antes de edições / comandos de shell (Claude no modo default, codex -a untrusted, …).",
    autoNotePlain: "Ideal quando os agentes trabalham em projetos próprios. Você pode mudar isso depois, inclusive para cada agente.",
    autoNote: 'O padrão certo para a experiência de "sala de controle"; um tiro no pé em repositórios de produção. Altere por agente na caixa de diálogo Adicionar agente.',
    reliabilityHead: "MANTENHA TUDO FUNCIONANDO ENQUANTO VOCÊ ESTÁ FORA",
    reliabilityDescPlain: "Seus agentes continuam trabalhando conforme o agendamento e em terminais ativos, mesmo quando você se afasta. Estas configurações deixam você por dentro e mantêm tudo funcionando.",
    reliabilityDesc: "Seus agentes continuam trabalhando conforme o agendamento e em terminais ativos. Se o computador entrar em suspensão total, esses timers pausam e se atualizam assim que você voltar: nada se perde, só pode rodar com atraso.",
    keepAwake: "CONTINUAR TRABALHANDO NA SUA AUSÊNCIA",
    keepAwakeDesc: "Modo ativo reforçado: impede o computador de entrar em suspensão enquanto houver um agente ativo, para que agendamentos e terminais rodem na hora mesmo quando você se afasta. Gasta mais bateria, então é melhor usar na tomada. Desativado por padrão.",
    notifications: "NOTIFICAÇÕES NA ÁREA DE TRABALHO",
    notificationsDesc: "Receba um aviso quando um agente precisar de você ou um terminal precisar ser reativado, mesmo quando você estiver fora. O sistema pode pedir permissão na primeira vez que um aviso aparecer.",
    openAtLogin: "ABRIR AO INICIAR SESSÃO",
    openAtLoginDesc: "Abre o harness de novo depois de reiniciar para que as missões agendadas sejam retomadas sozinhas. Sem confirmação: vale na hora.",
    stayAwake: "NÃO SUSPENDER NA TOMADA (MANUAL)",
    stayAwakeDescMac: 'No macOS, só você pode ativar esta opção. Em Bateria → Opções, ative "Impedir repouso automático quando a tela estiver desligada" (no adaptador de energia) para os timers continuarem disparando com a tela apagada. Sem uma configuração que impeça a suspensão, o Mac ainda entra em repouso de verdade: o trabalho não se perde e é retomado quando ele acorda.',
    stayAwakeDescWindows: 'No Windows, só você pode mudar esta opção. Em Configurações → Sistema → Energia e bateria → Tela, apagar e suspender, defina "Na energia da bateria, colocar meu dispositivo em suspensão" e "Quando conectado" como Nunca (ou aumente os tempos) para os timers continuarem disparando. Sem uma configuração que impeça a suspensão, o Windows ainda entra em suspensão de verdade: o trabalho não se perde e é retomado quando ele volta.',
    stayAwakeDescLinux: "No seu ambiente de desktop, só você pode mudar esta opção. Procure um painel de configurações de energia (por exemplo, Configurações do GNOME → Energia, ou Configurações do sistema do KDE → Gerenciamento de energia) e desative o repouso ou a suspensão automática enquanto estiver na tomada. Sem uma configuração que impeça a suspensão, sua máquina ainda entra em repouso de verdade: o trabalho não se perde e é retomado quando ela acorda.",
    openBatteryMac: "abrir configurações de Bateria",
    openBatteryWindows: "abrir configurações de energia",
    setItUp: "configurar",
    next: "próximo",
    teamHead: "EQUIPE",
    teamNote: "Você escolheu isso ao entrar. Altere quando quiser em Gatilhos, na seção Rede."
  },
  errPickHome: "Primeiro escolha uma pasta base para o harness.",
  errCreateHome: "não foi possível criar a pasta base do harness",
  errEngineNotInstalled: '{{label}} não está instalado. Instale e clique em "verificar de novo", ou escolha outro motor.',
  org: {
    settingUpFor: "Configurando para {{org}}"
  }
};
const office$6 = {
  clone: {
    noCredential: "{{host}} pediu um login, e seu {{office}} não tem nenhum guardado para ele. Adicione uma conexão de repositórios Git para {{host}} nesse escritório e tente de novo.",
    refused: "{{host}} não aceitou o token que seu {{office}} guarda para ele. Verifique se o token ainda funciona e tem acesso a este repositório, ou informe um novo na conexão de repositórios Git para {{host}}. Depois tente de novo.",
    notReached: "Não foi possível acessar {{host}} a partir do seu {{office}}. Nada foi clonado. Tente de novo.",
    notHttps: "O endereço deste repositório não é um endereço https. Seu {{office}} só clona por https. Use o endereço https do repositório.",
    twoForHost: "Seu {{office}} tem duas conexões de repositórios Git para {{host}}, então nenhuma é usada. Remova uma delas e tente de novo. O app não consegue mostrar de novo um token removido."
  },
  readByAgents: "Os agentes do seu {{office}} podem ler tudo o que o escritório guarda: seus segredos personalizados, as chaves das conexões e os logins no Claude Code e no Codex. Guarde lá só o que qualquer agente desse escritório pode ter.",
  keys: {
    providers: {
      head: "O próprio login, ou sua chave.",
      line: "Seu {{office}} roda Claude Code, Codex, Antigravity, Grok e OpenCode. Cada um usa o próprio login, a menos que você ligue uma chave de provedor de IA para este escritório em Integrações. Uma chave é cobrada por token."
    },
    custom: {
      info: "Um nome e um valor para qualquer coisa de que um agente do seu {{office}} precise, como o token de um serviço. O app não mostra de novo um valor salvo. Cada agente deste escritório lê o valor como uma variável de ambiente com esse nome ao iniciar. Um agente que já está rodando recebe o valor na próxima vez que for iniciado.",
      notSaved: "Seu {{office}} não conseguiu salvar isto. Nada foi alterado. Tente de novo.",
      lostHead: "Informe suas chaves de novo.",
      lostNames: "O arquivo de chaves que seu {{office}} guardava foi danificado e não sobrou nenhuma cópia válida. Ele foi separado, não excluído. Informe estas de novo: {{names}}. Talvez houvesse outras.",
      lostAny: "O arquivo de chaves que seu {{office}} guardava foi danificado e não sobrou nenhuma cópia válida. Ele foi separado, não excluído. Informe de novo qualquer chave que ele tinha.",
      storeUnreadable: "Não é possível ler as chaves que seu {{office}} guarda. Os segredos personalizados que ele possa ter não são exibidos. Os agentes são iniciados sem segredos personalizados até isso ser resolvido, e nada pode ser salvo aqui.",
      tooLong: "Um segredo pode ter no máximo 64 KB. Nada foi salvo.",
      badValue: "O valor de {{name}} contém um caractere que não pode ser passado a um agente. Nada foi salvo. Cole o valor de novo como texto simples.",
      tooMuch: "Juntos, os segredos do seu {{office}} passariam de 512 KB. Nada foi salvo. Remova um que você não usa mais ou use um valor mais curto.",
      noLauncher: "Seu {{office}} não consegue passar segredos aos agentes, então nada foi salvo.",
      tooMuchAtOnce: "Há coisa demais esperando para um único Salvar. Clique em Salvar e depois adicione este.",
      tooManyAtOnce: "Alterações demais para um único Salvar. Nada foi salvo. Desfaça algumas, clique em Salvar e depois faça o resto.",
      row: {
        reservedKept: "Este nome é reservado no seu {{office}}, então este segredo não é passado aos agentes. Para passar o valor aos agentes, adicione-o com outro nome. Você vai precisar do valor. Remover apaga este.",
        unopened: "Seu {{office}} não consegue ler este segredo, então ele não é passado aos agentes. Para resolver, adicione-o de novo com o mesmo nome. Você vai precisar do valor. Remover apaga o segredo."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "Não foi possível executar {{engine}} neste escritório, então {{name}} não iniciou.",
      secretsNotHanded: "Não foi possível passar os segredos deste escritório para {{name}}, então o agente não iniciou.",
      noEngine: "{{engine}} não está instalado neste escritório, então {{name}} não iniciou.",
      folderGone: "A pasta de {{name}} não está mais neste escritório. Iniciar cria uma pasta nova e vazia. Os arquivos que estavam na antiga não voltam.",
      folderGoneStarted: "{{name}} iniciou em uma pasta nova e vazia, porque a pasta antiga não estava mais neste escritório. Os arquivos que estavam na antiga não estão lá.",
      folderLinkOut: "A pasta de {{name}} é um link para um local fora deste escritório, então o app não iniciou {{name}}.",
      startFailed: "Não foi possível iniciar {{name}}. Tente de novo.",
      officeStartFailed: "O escritório não conseguiu iniciar {{name}}. Tente de novo."
    },
    secretsNoWay: "Seu {{office}} não consegue passar os segredos personalizados a um agente, então o app não iniciou {{name}}. Para iniciar agentes sem eles, remova os segredos em Configurações, Chaves e segredos. Você vai precisar dos valores para adicioná-los de novo."
  },
  conn: {
    head: {
      notSaved: "Não foi possível salvar.",
      keyNotSaved: "A chave não foi salva.",
      unconfirmed: "Salvamento não confirmado.",
      notRemoved: "Não foi possível remover.",
      cannotRead: "Não é possível ler."
    },
    noStore: "Seu {{office}} não tem onde guardar chaves, então nada foi salvo.",
    keysUnreadable: "Não é possível ler as chaves que seu {{office}} guarda, então nada foi salvo.",
    providerAddress: "No seu {{office}}, uma chave de {{provider}} só é salva com o endereço próprio de {{provider}}. Use esse endereço ou adicione este como uma conexão de API REST personalizada.",
    addressHasKey: "No seu {{office}}, uma chave guardada não é levada para um endereço novo. Para mudar o endereço, informe a chave de novo e salve.",
    notSaved: "Seu {{office}} não conseguiu salvar esta conexão. Nada foi alterado. Tente de novo.",
    keyNotSaved: "Esta conexão foi salva no seu {{office}} sem a chave que você informou. Informe a chave de novo e salve.",
    unconfirmed: "Não foi possível acessar seu {{office}}, então a alteração não pôde ser confirmada. Quando o escritório voltar, salve de novo com o mesmo nome.",
    notRemoved: "Seu {{office}} não conseguiu remover esta conexão. Ela continua na lista, e a chave pode ter sumido. Tente de novo ou informe a chave outra vez para continuar usando a conexão.",
    keyTooLong: "Uma chave pode ter no máximo 64 KB. Nada foi salvo.",
    test: "O teste ainda não está disponível no seu {{office}}. Você pode testar a mesma conexão em uma janela do seu {{mainOffice}}.",
    keysHere: "Os agentes do seu {{office}} não pedem chave a você. Defina cada chave aqui.",
    git: {
      host: {
        label: "Endereço do host git",
        help: "Precisa começar com https://. Endereços SSH ainda não funcionam.",
        notHttps: "O endereço precisa começar com https://.",
        hostOnly: "Informe só o host, por exemplo https://github.com, sem nada depois.",
        taken: "Seu {{office}} já tem uma conexão de repositórios Git para {{host}}. Altere essa ou remova-a antes."
      },
      user: {
        label: "Nome de usuário",
        help: "Seu nome de usuário neste host."
      },
      token: {
        label: "Token de acesso",
        help: "Crie neste host um token que possa ler e gravar repositórios e limite-o aos repositórios de que este escritório precisa. Os agentes do seu {{office}} podem fazer clone, pull e push com ele.",
        changeNote: "Um token novo chega ao agente na próxima vez que ele for iniciado. Os agentes do seu {{office}} que já estão rodando mantêm o antigo até lá. Para cortar o token antigo na hora, revogue-o em {{host}}."
      },
      remove: {
        body: "O token salvo é excluído do seu {{office}}. Os agentes de lá que já estão rodando continuam usando o token até serem iniciados de novo. Para cortá-lo na hora, revogue-o em {{host}}."
      }
    },
    secretNote: "Somente gravação: o app não mostra de novo um valor salvo.",
    empty: "Uma conexão é uma API REST que seus agentes acessam pelo app.",
    userHint: "A metade esquerda do par, geralmente um e-mail. Sua chave é a metade direita.",
    storeUnreadable: "Não é possível ler as chaves que seu {{office}} guarda. Uma conexão que precisa de chave não funciona para os agentes até isso ser resolvido, e nada pode ser salvo aqui.",
    row: {
      keyUnopened: "Seu {{office}} não consegue ler a chave guardada para esta conexão, então os agentes não podem usá-la. Informe a chave de novo e salve."
    }
  },
  accounts: {
    notYetHead: "Ainda não disponível em escritórios.",
    notYet: "As conexões com suas contas ainda não estão disponíveis no seu {{office}}. Uma conexão que usa chave funciona aqui."
  },
  gpuError: "O andar do escritório perdeu o contexto de GPU.\n\nHá terminais demais usando a GPU ao mesmo tempo.\nFeche alguns terminais de agentes ou reinicie o app para recuperá-lo.",
  errand: {
    water: [
      "regando as plantas 🌿",
      "dando água para as plantas",
      "crescem tão rápido"
    ],
    window: [
      "deixando o ar entrar 🍃",
      "um pouco de ar fresco",
      "que brisa boa hoje"
    ],
    dispenser: [
      "pegando água 💧",
      "pausa para hidratação",
      "mente afiada"
    ],
    fridge: [
      "tem algo bom na geladeira?",
      "quem pegou meu iogurte?",
      "só olhando…"
    ],
    shelf: [
      "dando uma olhada na estante 📚",
      "alguma novidade aqui?",
      "quanta coisa boa"
    ],
    bin: [
      "jogando fora o papel de rascunho 🗑️",
      "dia de arrumar a mesa",
      "dando uma arrumadinha"
    ],
    smoke: [
      "o andar funciona sozinho 🚬",
      "pausa do chefe.",
      "pensando grande 🚬",
      "EU DECLARO… uma pausa"
    ]
  },
  suckUp: [
    "já entreguei {{done}} tarefas, {{godName}}. aumento? 🥺",
    "{{done}} tarefas feitas esta semana, chefe!",
    "visão incrível como sempre, chefe!",
    "eu ia fazer EXATAMENTE isso agora mesmo!",
    "adorei a gravata de hoje, {{godName}}",
    "trabalhando duro, chefe! 💪",
    "melhor chefe do mundo. sério."
  ],
  gossip: [
    "ele já escreveu código de verdade alguma vez?",
    "mais uma 'conversa rápida' que durou uma hora…",
    "'melhor chefe do mundo'? ele mesmo comprou essa caneca",
    "ele vendeu a MINHA tarefa como ideia dele",
    "esse cheiro de charuto, sinceramente…",
    "ele regou a planta. UMA planta. a dele.",
    "você ouviu? 'EU DECLARO… uma pausa'"
  ],
  cheer: [
    "feito! ✔",
    "mandei bem",
    "missão cumprida",
    "pra produção 🚀",
    "menos uma",
    "arrasei",
    "anotado"
  ],
  smallTalk: {
    project: "Novidades de {{name}}?",
    latest: "O que já ficou pronto?",
    finished: "Concluímos “{{title}}”.",
    report: "Terminei a minha parte.",
    thanks: "Valeu pelo aviso.",
    raise: [["Meu aumento entrou no orçamento!", "Rápido, tira um print!"]],
    meeting: [
      ["Cancelei a reunião.", "Um episódio ou a série toda?"],
      ["Um minuto de silêncio?", "Perdemos uma hora aqui."],
      ["Reunião em pé?", "A gente acabou de sentar."],
      ["Mais algum assunto?", "Cancelar a próxima?"],
      ["O que foi automatizado?", "O pedido de desculpas pelo atraso."],
      ["Quanto tempo economizamos?", "Tem uma hora pra eu explicar?"],
      ["De quem é a planilha?", "Agora a gente é dela."],
      ["Plano para cinco anos?", "Achar o adaptador HDMI."]
    ],
    cafe: [
      ["O café é fresco?", "Ele lembra do logo antigo."],
      ["Tá forte?", "Ele se mexe sozinho."],
      ["Sobrou biscoito?", "Farelo conta?"]
    ]
  },
  mugs: {
    empty: "acabaram as canecas limpas…",
    brewing: "passando um café fresquinho",
    washing: "lavando a caneca"
  },
  activity: {
    waiting: "esperando",
    needsYou: "precisa de você",
    compacting: "compactando o contexto",
    looping: "em loop, disjuntor armado",
    runningFloor: "comandando o escritório",
    idle: "sem atividade",
    live: {
      thinking: "pensando",
      resumed: "trabalho retomado",
      readingInbox: "lendo a caixa de entrada",
      readingMessage: "lendo uma mensagem nova",
      startingUp: "iniciando",
      reconnecting: "reconectando",
      breakerCleared: "disjuntor rearmado",
      revivedAfterSleep: "voltou após a suspensão",
      startedFresh: "começou do zero, última sessão não encontrada",
      worktreeGone: "worktree sumiu, usando o repositório base",
      spawned: "acabou de chegar",
      awaiting: "aguardando",
      waitingOnYou: "esperando você",
      waitingOnOrchestrator: "esperando o orquestrador",
      asking: "fazendo uma pergunta",
      using: "usando {{tool}}",
      restarting: "reiniciando",
      continuing: "continuando",
      recreatingTerminal: "recriando o terminal",
      switchingTo: "mudando para {{engine}}"
    }
  }
};
const stationFloor$6 = {
  packFailed: "Não foi possível carregar {{name}}, então Munder Difflin aparece no lugar. Todos os agentes continuam aqui.",
  gpuUnavailable: "O andar não conseguiu um contexto de GPU.\n\nA GPU pode estar reiniciando ainda, ou há terminais demais usando a GPU ao mesmo tempo.\nFeche alguns terminais de agentes ou reinicie o app para trazer o andar de volta.",
  startFailed: "O andar não conseguiu iniciar: {{error}}",
  crew: {
    chat: "papo rápido",
    errand: "volto em um minuto",
    back: "de volta ao trabalho"
  },
  data: {
    lead: "líder",
    member: "membro",
    onHold: "em espera",
    minutes_one: "{{count}} min",
    minutes_other: "{{count}} min",
    minutes_many: "{{count}} min",
    context: "contexto {{pct}}%",
    tokens: "{{n}} tokens",
    cost: "${{usd}}",
    field: {
      name: "Nome",
      character: "Personagem",
      role: "Função",
      status: "Status",
      tool: "Ferramenta",
      station: "Estação",
      context: "Contexto",
      tokens: "Tokens",
      cost: "Custo",
      engine: "Motor",
      taskTitle: "Tarefa",
      unread: "Não lidas",
      onHold: "Em espera",
      timeInStatus: "Neste status"
    }
  }
};
const error$6 = {
  tag: "erro",
  panel: "Não foi possível mostrar {{where}}. O resto do app está funcionando.",
  app: "O app encontrou um erro e parou de desenhar a tela. Seus agentes continuam rodando.",
  tryAgain: "Tentar de novo",
  reload: "Recarregar a janela"
};
const recovery$6 = {
  title: "A janela travou e foi recarregada às {{time}}.",
  body: "Seus agentes continuaram rodando. A saída do terminal de antes da falha não é mostrada de novo; a nova saída aparece normalmente.",
  ok: "OK"
};
const looks$6 = {
  title: "Visual em {{theme}}",
  sub: "Só {{theme}} usa este visual. Em outros andares, este agente mantém o personagem.",
  body: "Corpo",
  colours: "Cores",
  shirt: "Camisa",
  custom: "Cor personalizada"
};
const projectTheme$6 = {
  title: "ESCOLHA UM TEMA PARA O PROJETO",
  intro: "O novo projeto começa neste andar. Você pode mudar depois em Configurações, e todos os agentes vão junto.",
  folder: "Novo projeto em {{path}}",
  starts: "{{god}} inicia este projeto",
  captain: "{{god}} assume a cadeira do capitão",
  office: "O andar de escritório original",
  starhike: "A ponte da nave estelar",
  create: "criar projeto",
  notEmpty: "Escolha uma pasta vazia para um projeto novo.",
  errTag: "pasta"
};
const integrity$6 = {
  paused: "em pausa",
  title: "Não foi possível ler {{file}}. As alterações nesse arquivo estão pausadas.",
  body: "O app não sobrescreveu o arquivo e guarda uma cópia como {{copy}}. Corrija o arquivo ou coloque de volta uma cópia boa; as alterações voltam sozinhas.",
  defaults: "Até lá, o app usa as configurações padrão.",
  show: "mostrar o arquivo",
  file: {
    config: "Suas configurações (config.json)",
    tasks: "O quadro de tarefas (tasks.json)",
    registry: "A lista de agentes (registry.json)"
  },
  saveBlocked: "Nada foi salvo: não foi possível ler seu arquivo de configurações, então as alterações estão pausadas."
};
const graphics$6 = {
  auto: "Automático",
  gpu: "GPU",
  cpu: "Só CPU",
  drawing: "Renderizando com: {{what}}",
  onCpu: "o processador (CPU)",
  onCpuFallback: "o processador (CPU), porque nenhuma placa de vídeo funcionou",
  onGpuNoName: "a placa de vídeo (GPU); o nome dela ainda não é conhecido",
  unknown: "desconhecido; o sistema não informou",
  restartNeeded: "Salvo. {{mode}} entra em vigor depois de reiniciar.",
  restartNow: "reiniciar agora",
  confirm: "Reiniciar interrompe {{count}} agentes em execução. Reiniciar agora?",
  restart: "reiniciar",
  later: "depois",
  saveFailed: "Não foi possível salvar a configuração de Gráficos. Nada mudou."
};
const codexLayer$6 = {
  tag: "não iniciou",
  title: "{{agent}} não iniciou. Esta pasta tem configurações próprias do Codex.",
  body: "Se {{agent}} iniciar aqui, o Codex também carrega estes arquivos do repositório, sem revisão. Eles podem iniciar servidores MCP, executar hooks e definir regras de comandos:",
  kind: {
    config: "configurações, que podem iniciar servidores MCP",
    hooks: "hooks, comandos que rodam nos eventos do agente",
    rules: "regras de comandos, que decidem o que ele pode executar",
    agents: "arquivos de agente, que podem iniciar servidores MCP e definir as instruções de um agente",
    hookFiles: "arquivos de hooks, que podem executar comandos"
  },
  more: "e mais {{count}} arquivos",
  more_one: "e mais 1 arquivo",
  unreadable: "nenhum arquivo de configuração que o app consiga ler aqui; por segurança, a pasta conta mesmo assim",
  allowAll: "permitir estas pastas e iniciar",
  trust: "Só permita se você confia neste repositório. Você pode retirar a permissão em Configurações, Agentes e modelos.",
  allow: "permitir esta pasta e iniciar",
  notNow: "agora não"
};
const history$6 = {
  prompt: "PROMPT",
  reply: "RESPOSTA",
  start: "Início desta sessão",
  compacted: "Conversa compactada",
  loadOlder: "Carregar anteriores",
  jump: "Ir para o mais recente",
  footer: "Somente leitura, a partir do registro desta sessão feito pelo próprio {{engine}}.",
  cut: "(cortado)",
  empty: "Nada ainda. O histórico aparece depois da primeira resposta do agente.",
  unsupported: "Este motor não guarda nenhum registro que o app consiga ler. O terminal é o único histórico.",
  readFailed: "Não foi possível ler o histórico. O app tenta de novo em instantes."
};
const where$6 = {
  history: "Histórico"
};
const setupPanel$6 = {
  versionNotice: "Versão instalada: {{installed}}. Este app é testado com {{pinned}}. Nada foi alterado.",
  title: "PRÉ-REQUISITOS",
  checking: "Verificando o que está instalado…",
  summary: "{{ready}} de {{total}} prontos{{missing}}",
  summaryMissing: " · recomendados faltando: {{count}}",
  recheck: "verificar de novo",
  checkingBtn: "verificando…",
  statusReady: "PRONTO",
  statusMissing: "FALTANDO",
  statusNotSetUp: "NÃO CONFIGURADO",
  recommended: "recomendado",
  docs: "docs →",
  askDesc: "{{godName}} pode instalar para você a ferramenta recomendada que falta ({{count}}). Isso preenche a caixa de envio: nada roda até você clicar em enviar.",
  askDescPlural: "{{godName}} pode instalar para você as {{count}} ferramentas recomendadas que faltam. Isso preenche a caixa de envio: nada roda até você clicar em enviar.",
  allReady: "Tudo o que é recomendado está instalado. Os motores acima são opcionais: configure só os que você usa.",
  askMichael: "pedir para {{godName}} configurar tudo",
  sections: {
    prerequisites: {
      title: "Pré-requisitos",
      blurb: "A base para todo o resto."
    },
    memory: {
      title: "Camada de memória",
      blurb: "Recuperação por significado de tudo o que seus agentes aprendem."
    },
    engine: {
      title: "Motores dos agentes",
      blurb: "As CLIs em que seus agentes rodam. Você só precisa das que realmente usa, não de todas."
    }
  }
};
const aiEngines$6 = {
  providers: "PROVEDORES DE MOTORES DE IA (BYOK)",
  providersDesc: "Endpoints locais e modelos padrão dos motores OpenCode, Crush, pi.dev e Qwen. As chaves de API ficam em Integrações, em Chaves e segredos. O Claude Code e o Codex usam o próprio login.",
  apiKeys: "CHAVES DE API",
  setCheck: "definida ✓",
  keyStoredPlaceholder: "•••••••• (salva: digite para substituir)",
  keyPlaceholder: "cole a chave de {{label}}",
  saved: "salvo",
  failed: "falhou",
  cleared: "removido",
  localEndpoint: "ENDPOINT LOCAL · MODELO PADRÃO (POR MOTOR)",
  defaultModelPlaceholder: "modelo padrão (provedor/modelo)",
  runningOpenModels: "Usa modelos abertos? Guias passo a passo:",
  runOnOpenModels: "rodar o Munder Difflin com modelos abertos",
  setUpMacMini: "configurar em um Mac Mini",
  autoModeCaveat: "⚠ No modo automático, estes motores rodam com acesso total ao sistema de arquivos + shell (sem sandbox), como o modo bypass do Claude. Desative o modo automático (Geral) para que eles perguntem antes. A verificação completa ao vivo com chamadas reais aos modelos depende das suas chaves / de um LLM local."
};
const devicePicker$6 = {
  microphone: "Microfone",
  speaker: "Alto-falante",
  systemDefault: "Padrão do sistema",
  namesHint: "Os nomes dos dispositivos aparecem depois que você inicia a primeira sessão de voz e permite o acesso ao microfone. A escolha do microfone vale na próxima vez que {{godName}} se conectar; o alto-falante muda na hora."
};
const realtimeToggle$6 = {
  talk: "falar",
  connecting: "…",
  listening: "ouvindo",
  speaking: "falando",
  working: "trabalhando",
  helpOff: "Fale com {{godName}}: inicie a sessão de voz",
  helpConnecting: "Conectando com {{godName}}…",
  helpListening: "Ouvindo: {{godName}} está ouvindo você (clique para parar)",
  helpSpeaking: "{{godName}} está falando (clique para parar)",
  helpWorking: "{{godName}} está usando uma ferramenta; microfone mudo (clique para parar)",
  noKeyTitle: "Falar precisa da sua chave de API da OpenAI (usada na API de voz Realtime). Adicione em Configurações → Voz.",
  whyDisabled: "Por que Falar está desativado?",
  popoverBody: "Falar precisa de uma chave de API da OpenAI. Ela fica neste computador, e a OpenAI cobra por minuto de voz.",
  setItUpNow: "configurar agora",
  createKeyAt: "Crie uma chave em"
};
const updatesSection$6 = {
  title: "Atualizações",
  onVersion: "Você está na v{{v}}",
  checkingDetail: "Procurando uma versão mais recente…",
  availableHeadline: "A v{{version}} está disponível",
  availableDetail: "Você está na v{{v}}. Baixe agora; vamos pedir para reiniciar quando estiver pronta.",
  downloadBtn: "Baixar v{{version}}",
  downloadingHeadline: "Baixando v{{version}}",
  downloadingDetail: "{{percent}}% concluído. Pode continuar trabalhando; você decide quando reiniciar.",
  downloadedHeadline: "A v{{version}} está pronta para instalar",
  downloadedDetail: "Reinicie o Munder Difflin para concluir a atualização da v{{v}}.",
  restartBtn: "Reiniciar para atualizar",
  manualDetail: "Esta instalação não consegue se atualizar sozinha: baixe a nova versão na página de lançamento.",
  manualDetailReason: "Esta instalação não consegue se atualizar sozinha ({{reason}}): baixe a nova versão na página de lançamento.",
  openReleaseBtn: "Abrir página de lançamento",
  errorHeadline: "Falha ao verificar atualizações",
  errorDetail: "{{message}} (você está na v{{v}}).",
  retryBtn: "Tentar de novo",
  latestHeadline: "A v{{v}} é a versão mais recente",
  latestDetail: "Tudo em dia: não há nada para instalar.",
  checkAgainBtn: "Verificar de novo",
  idleDetail: "As atualizações são verificadas automaticamente a cada 6 horas. Verifique agora se quiser ter certeza.",
  checkBtn: "Verificar atualizações",
  downloadManually: "baixar manualmente",
  downloadManuallyTitle: "Baixe o instalador da v{{version}} e substitua o app por conta própria",
  manualDownloadingTitle: "<b>A v{{version}} está sendo baixada no seu navegador.</b>",
  manualDownloadingBody: "Quando terminar, feche este app, instale a nova versão por cima da atual, abra e escolha o mesmo projeto. No {{os}}:"
};
const triggersTab$6 = {
  intro: "Tudo o que pode iniciar trabalho sem você digitar.",
  schedules: "AGENDAMENTOS",
  schedulesBlurb: "Rode um prompt em intervalos regulares.",
  context: "CONTEXTO",
  contextBlurb: "Compacte ou limpe um agente conforme o contexto enche.",
  webhooks: "WEBHOOKS",
  webhooksBlurb: "Deixe um sistema externo enviar trabalho.",
  network: "Rede",
  networkBlurb: "O que os colegas de equipe da sua organização podem acessar nesta máquina."
};
const contextSection$6 = {
  cloud: {
    notYet: "Salvo, mas ainda não está em execução. Os agentes do seu {{office}} ainda não são compactados nem limpos automaticamente. Suas regras ficam guardadas. No seu {{mainOffice}} elas funcionam como sempre.",
    summary: "{{rules}}, salvo",
    unread: "Não foi possível ler as regras. Não foi possível acessar seu {{office}}, então não há nada para mudar aqui. Nada foi alterado.",
    tryAgain: "Tentar de novo"
  },
  loading: "Só um instante…",
  intro: "Compactar roda quando o turno de um agente termina com o contexto no limite ou acima dele. Um motor que não informa a contagem de tokens é compactado pelo timer. Limpar roda no próprio timer, quando o contexto está pelo menos tão cheio quanto o limite. Um limite de 0% significa só o timer.",
  compact: "Compactar",
  compactBlurb: "Resume o contexto para a conversa continuar.",
  clear: "Limpar",
  clearBlurb: "Descarta o contexto. Nada é resumido.",
  clearCaution: "Limpar joga o contexto fora: não é uma versão menor da compactação. Um agente no meio de uma tarefa esquece o que estava fazendo. Deixe desativado, a menos que você guarde o contexto de outra forma.",
  extraFocus: "FOCO EXTRA",
  extraFocusHint: "É adicionado ao comando de compactação do provedor. Vazio envia só o comando.",
  extraFocusPlaceholder: "O que o resumo precisa manter…",
  command: "COMANDO",
  commandHint: "Enviado literalmente. Vazio envia só o comando de limpar.",
  bothOff: "ambos desativados",
  off: "Desativado.",
  hintEvery: "A cada {{interval}}, quando o contexto passar de {{pct}}%.",
  noSoonerThan: "INTERVALO MÍNIMO",
  contextBar: "LIMITE DE CONTEXTO",
  contextBarHint: "Quão cheia a janela precisa estar para isto poder rodar. 0% = só o tempo.",
  bigWindows: "LIMITE EM JANELAS GRANDES",
  bigWindowsHint: "Usado em janelas de ~1M de tokens, onde uma fatia menor ainda é uma quantidade enorme de texto.",
  hintCompact: "Quando um turno termina em {{pct}}% ({{tokens}} tokens), ou {{large}}% ({{largeTokens}} tokens) em uma janela de 1M.",
  fallbackEvery: "TIMER RESERVA, PARA MOTORES SEM CONTAGEM DE TOKENS",
  fallbackEveryHint: "Um agente que informa a contagem de tokens não espera por isso. Ele é compactado quando o turno termina no limite.",
  tokensSmall: "{{tokens}} tokens em uma janela de 200k.",
  tokensLarge: "{{tokens}} tokens em uma janela de 1M.",
  compactBarHint: "A compactação roda quando um turno termina nesse tamanho.",
  zeroBarHint: "0% = só o timer.",
  switchClear: "Limpar ao trocar de trabalho",
  switchClearBlurb: "Quando um agente é acordado para um trabalho diferente do atual e a sessão já é antiga o bastante, ele escreve as notas de passagem, o contexto é limpo e então ele recebe o trabalho novo.",
  switchClearHint: "Ao trocar de trabalho, depois de {{interval}} na mesma sessão.",
  switchClearAfter: "SÓ DEPOIS DE UMA SESSÃO DE",
  switchClearHeld: "A limpeza espera enquanto o agente tiver um subagente rodando. Um motor sem comando de limpar fica de fora.",
  switchClearCodexSize: "Os agentes do Codex também são limpos quando o arquivo de conversa passa de 100 MB, mesmo com isto desativado."
};
const schedulesSection$6 = {
  justNow: "agora mesmo",
  ago: "há {{unit}}",
  "in": "em {{unit}}",
  summaryNone: "nenhum",
  summary: "{{on}} de {{total}} ativos",
  nothingScheduled: "Nada agendado ainda.",
  addSchedule: "adicionar um agendamento",
  newSchedule: "NOVO AGENDAMENTO",
  label: "RÓTULO",
  labelPlaceholder: "Para que serve esta execução",
  goesTo: "ENVIAR PARA",
  everyone: "todos",
  prompt: "PROMPT",
  promptPlaceholder: "Enviado palavra por palavra em cada execução.",
  fired: "disparou {{time}}",
  notFired: "ainda não disparou",
  next: "próximo {{time}}",
  beat: "♥ batida",
  noPrompt: "Nenhum prompt definido.",
  saved: "salvo",
  when: "QUANDO",
  beatCeiling: "A batida se adapta a quão calmo está o andar, então isto é o teto, não o intervalo exato."
};
const webhooksSection$6 = {
  summaryNone: "nenhum",
  summary: "{{count}} · {{state}}",
  live: "online",
  offline: "offline",
  intro: "Qualquer pessoa com uma URL e o segredo dela pode enviar trabalho. Cada endpoint tem seu próprio segredo, então revogar o acesso de um não afeta os outros.",
  noEndpoints: "Ainda não há endpoints.",
  minting: "gerando…",
  addWebhook: "adicionar webhook",
  newEndpointHint: "Um endpoint novo começa desativado. Copie a URL e o segredo dele e depois ative.",
  unnamed: "sem nome",
  reachable: "acessível",
  noUrlYet: "ainda sem URL",
  serverOffline: "servidor offline",
  name: "NOME",
  namePlaceholder: "Quem chama",
  postTo: "POST PARA",
  noAddressYet: "Este endpoint ainda não tem endereço público. Ele aparece assim que o túnel o reconhecer.",
  serverNotListening: "O servidor de webhooks não está escutando, então ainda não há endereço para compartilhar.",
  secret: "SEGREDO",
  secretHint: "Quem chama deve incluí-lo no cabeçalho x-md-webhook-secret.",
  trust: "CONFIANÇA",
  bodySchema: "ESQUEMA DO CORPO",
  editSchema: "editar esquema",
  schemaDesc: "como deve ser um corpo recebido",
  notValidJson: "JSON inválido: {{error}}. Nada foi salvo.",
  saved: "salvo",
  saveSchema: "salvar esquema",
  sure: "Confirma?",
  deleteIt: "excluir",
  keep: "manter"
};
const triggersUi$6 = {
  custom: "personalizado",
  customEllipsis: "personalizado…",
  min: "min",
  every: "a cada…",
  onDays: "nos dias…",
  at: "às",
  weekdays: "dias úteis",
  everyDay: "todos os dias",
  pickDayHint: "Escolha pelo menos um dia, ou isso nunca será executado."
};
const triggerHistory$6 = {
  justNow: "agora mesmo",
  ago: "há {{unit}}",
  "in": "em {{unit}}",
  kindDirective: "diretiva",
  kindCommunication: "comunicação",
  decisionPending: "precisa de você",
  decisionApproved: "aprovada",
  decisionRejected: "rejeitada",
  decisionAuto: "permitida automaticamente",
  emptyMessage: "(mensagem vazia)",
  showLess: "ver menos",
  showAll: "ver todos os {{count}} caracteres",
  tailRejected: "Você recusou. Nada foi enviado para a colmeia.",
  tailNoReply: "Ainda sem resposta. {{godName}} está cuidando disso.",
  waitingForYou: "AGUARDANDO VOCÊ",
  unnamedSource: "origem sem nome",
  from: "de",
  to: "para",
  unknown: "desconhecido",
  theySent: "ENVIARAM",
  weReplied: "RESPONDEMOS",
  weSent: "ENVIAMOS",
  pendingDirectiveDesc: "Se você aprovar, isso vai para {{godName}}, que vai colocar a colmeia para trabalhar nisso. Se rejeitar, é descartado e nada é executado.",
  pendingDesc: "Se você aprovar, {{godName}} lê. Se rejeitar, é descartado e nada é executado.",
  approveTitle: "Encaminhar esta mensagem para {{godName}}",
  oneSec: "só um instante…",
  approve: "aprovar",
  rejectTitle: "Descartar esta mensagem. Nada é enviado",
  reject: "rejeitar",
  task: "TAREFA {{id}}",
  sectionWebhooks: "Webhooks",
  sectionWebhooksBlurb: "Tudo o que chegou aos seus endpoints de webhook, ao lado do que {{godName}} respondeu.",
  heldOne: "Uma mensagem está retida, esperando seu sim ou não.",
  heldMany: "{{count}} mensagens estão retidas, esperando seu sim ou não.",
  decideFailed: "Não deu certo. Tente de novo.",
  clearFailed: "Não foi possível limpar. Tente de novo.",
  emptyWebhookTitle: "Ainda não há mensagens de webhook.",
  emptyWebhookBody: "Quando algo chegar a um dos seus endpoints, aparece aqui com a resposta de {{godName}} logo abaixo. Nada chegou até agora. Adicione um endpoint em Webhooks para ter uma URL que você pode compartilhar.",
  clearConfirm: "Excluir todas as {{count}} mensagens? O registro será apagado para sempre.",
  deleteThem: "excluir",
  keepThem: "manter",
  clearHistoryTitle: "Excluir o histórico desta seção",
  clearHistory: "limpar histórico"
};
const fileTree$6 = {
  loading: "carregando…",
  copyPathTitle: "Copiar o caminho para a área de transferência",
  namePlaceholder: "nome",
  newFile: "Novo arquivo",
  newFolder: "Nova pasta",
  rename: "Renomear",
  copyPath: "Copiar caminho",
  moveToBin: "Mover para a lixeira"
};
const fileEditor$6 = {
  file: "ARQUIVO",
  edit: "editar",
  preview: "prévia",
  editTitle: "Editar o código-fonte",
  previewTitle: "Prévia renderizada (do arquivo salvo)",
  openInIde: "abrir no IDE",
  openInIdeTitle: "Abrir este arquivo no IDE completo",
  closeTitle: "Fechar (Esc)"
};
const gitTab$6 = {
  notARepo: "Não é um repositório git.",
  notARepoHint: "Execute git init no terminal do agente.",
  detachedHead: "HEAD DESTACADO",
  refresh: "atualizar",
  sectionStatus: "status",
  sectionBranches: "branches",
  sectionLog: "histórico",
  staged: "preparados",
  changes: "alterações",
  untracked: "não rastreados",
  clean: "árvore de trabalho limpa",
  noCommits: "ainda não há commits",
  modified: "modificado",
  added: "adicionado",
  deleted: "excluído",
  renamed: "renomeado",
  unmerged: "não mesclado",
  copyPath: "Copiar caminho"
};
const fullscreenTerminal$6 = {
  showAgentList: "Mostrar a lista de agentes",
  hideAgentList: "Ocultar a lista de agentes (terminal em largura total)",
  lightTheme: "Mudar para o tema claro",
  darkTheme: "Mudar para o tema escuro",
  toggleTheme: "Ativar ou desativar o modo escuro",
  exitFullscreen: "Sair do modo foco (Esc)",
  addAgent: "Adicionar agente",
  respawnTitle: "Reabrir da última sessão: {{names}}. Os mesmos IDs, a memória e as caixas de entrada são reconectados automaticamente",
  contextTitle: "Contexto: {{used}} / {{limit}} tokens ({{pct}}%)",
  modelTitle: "Modelo: {{model}}",
  cliDefault: "Padrão da CLI",
  closeAgent: "Fechar {{name}}: encerra o processo e arquiva o agente",
  ideTip: "Abrir o IDE: navegue e edite arquivos no espaço de trabalho de {{name}} e veja as alterações sem commit como diff.",
  openIdeAria: "Abrir o IDE",
  openTerminalTip: "Abrir o app de terminal do sistema em {{cwd}}: um shell comum na pasta deste agente, separado do terminal do próprio agente.",
  openTerminalAria: "Abrir um terminal do sistema na pasta deste agente"
};
const memoryPanel$6 = {
  pill: "🧠 memória",
  pillActive: "🧠 memória",
  openTitle: "Pesquisar na memória compartilhada que seus agentes vão construindo",
  title: "MEMÓRIA DA COLMEIA",
  intro: "O que seus agentes lembram entre sessões, compartilhado entre eles. Pesquise pelo significado, não só por palavras exatas.",
  notSetUp: "Sem configuração",
  onReady: "Ligado · pronto",
  onGettingReady: "Ligado · preparando…",
  turnOff: "Desativar",
  turnOn: "Ativar",
  notInstalled: "A busca por significado ainda não está instalada.",
  setUpInPrereqs: "configure em Pré-requisitos →",
  plainNotesStill: "Sem ela, os agentes continuam guardando notas simples.",
  searchLanguage: "Idioma da busca",
  modelFast: "Rápido",
  modelFastDetail: "Apenas inglês · ~90 MB",
  modelMultilingual: "Multilíngue",
  modelMultilingualDetail: "todos os idiomas · ~300 MB",
  searchPlaceholder: "Pesquisar por significado…",
  nothingMatched: "Nenhum resultado ainda.",
  searchFailed: "Não foi possível pesquisar"
};
const threads$6 = {
  noSubject: "(sem assunto)",
  empty: "Nenhuma conversa ainda. As mensagens que este agente receber vão aparecer aqui, agrupadas em conversas.",
  less: "menos",
  more: "mais",
  replyPlaceholder: "Responder a {{name}}…",
  send: "Enviar"
};
const skillsTab$6 = {
  installed: "Instaladas",
  browse: "explorar",
  searchInstalled: "Pesquisar habilidades instaladas…",
  searchCatalog: "Pesquisar no catálogo de habilidades…",
  categoryTitle: "Categorias como publicadas pelo catálogo",
  allCategories: "todas as categorias",
  allPublishers: "todos os publicadores",
  loading: "carregando…",
  refresh: "atualizar",
  scanning: "Verificando…",
  noSkillsInstalled: "Ainda não há habilidades instaladas. Abra Explorar para ver o que está disponível.",
  nothingMatches: "Nada corresponde a essa pesquisa.",
  openFolder: "abrir pasta",
  shipsWithApp: "incluída no app",
  deleteConfirm: "excluir {{name}}?",
  removing: "removendo…",
  uninstall: "desinstalar",
  loadingCatalog: "Carregando o catálogo…",
  cachedCopy: "Mostrando uma cópia em cache ({{error}}).",
  matching: "{{count}} resultados",
  matchingFirst: "{{count}} resultados · mostrando os primeiros {{shown}}",
  curatedBy: "selecionadas por abubakarsiddik31/claude-skills-collection",
  installing: "instalando…",
  install: "instalar",
  learnMore: "saiba mais",
  installFailed: "falha na instalação",
  removeFailed: "não foi possível remover",
  uninstallFailed: "falha ao desinstalar",
  catalogUnreachable: "não foi possível acessar o catálogo"
};
const workersTab$6 = {
  stopping: "parando",
  working: "trabalhando",
  liveWorkers: "Temporários ativos",
  liveIntro: "Agentes temporários que {{godName}} inicia, um para cada trabalho. Trabalham até terminar, respondem na conversa e depois são encerrados.",
  noneRunning: "Nenhum temporário em execução agora.",
  repliesToSlack: "responde em uma conversa do Slack",
  stoppingEllipsis: "parando…",
  stop: "parar",
  workerIdTitle: "ID do temporário / PTY",
  baseBranchTitle: "branch base a partir do qual o worktree foi criado",
  base: "base: {{branch}}",
  upSinceTitle: "tempo desde o início",
  up: "ativo há {{age}}",
  idleTitle: "tempo desde a última saída do terminal",
  ptyGone: "pty encerrado",
  idle: "ocioso há {{age}}",
  tokensTitle: "tokens acumulados (entrada+saída+cache)",
  tokens: "tokens {{value}}",
  uncapped: "sem limite",
  preserved: "Worktrees preservados ({{count}})",
  preservedIntro: "Temporários finalizados cujo worktree tinha trabalho não integrado. Ficam guardados, nunca são descartados automaticamente e são liberados quando o trabalho chega ao branch base.",
  keptAgo: "guardado há {{age}}"
};
const memoryGraph$6 = {
  topics: "tópicos",
  refresh: "atualizar",
  readingMemory: "lendo a memória…",
  topicsShown: "mostrando {{shown}} de {{total}} tópicos",
  loadingMemory: "carregando a memória…",
  messageLinks: "{{count}} vínculos de mensagens",
  knowsAbout: "{{a}} sabe sobre “{{b}}”",
  messagesLast: "{{count}} mensagens · última: {{act}}",
  noMemory: "Ainda não há memória registrada.",
  legendRequest: "pedido",
  legendQuery: "consulta",
  legendPropose: "proposta",
  legendAgreeDone: "acordo/feito",
  legendRefuse: "recusa",
  legendInformTopic: "aviso/tópico"
};
const integrations$6 = {
  where: {
    officeKey: {
      here: "Este computador não guarda chave da xAI. O Grok aqui usa o próprio login.",
      cloudLine: "O Grok no seu Cloud Office usa esta chave quando não há login da xAI ativo, cobrada por token. Os agentes Claude Code e Codex do seu Cloud Office também podem lê-la. Agentes iniciados depois de salvar a recebem.",
      kept: "Há uma chave guardada no seu Cloud Office. Ela não é mostrada de novo.",
      removing: "Removida do seu Cloud Office ao salvar.",
      placeholder: "Cole a chave",
      replace: "Cole uma nova chave para substituí-la",
      label: "Chave da xAI para o seu Cloud Office"
    },
    title: "Onde roda",
    here: "Este computador",
    cloud: "Cloud Office",
    chip: {
      here: "Este computador",
      cloud: "Cloud Office",
      both: "Ambos",
      off: "Desligado"
    },
    hereOn: "Ligado. Os agentes deste computador podem usar.",
    hereOff: "Desligado neste computador.",
    cloudOn: "Ligado. Os agentes do seu Cloud Office podem usar, também enquanto este computador dorme.",
    cloudOff: "Desligado no seu Cloud Office.",
    noOffice: "Você ainda não tem um Cloud Office. Ele roda seus agentes enquanto este computador dorme.",
    rent: "Alugar um Cloud Office",
    notSetUp: "Cloud Office não configurado. Seu plano inclui um.",
    setUp: "Configurar",
    away: "Não está conectado a este computador agora. Abra seu Cloud Office pela barra lateral para ver tudo aqui.",
    asleep: "Dormindo agora. Acorde seu Cloud Office para ver tudo aqui.",
    notYet: "Ainda não disponível",
    connHere: "Ligado. A chave fica neste computador.",
    connNotYet: "Uma conexão colada aqui ainda não chega a um Cloud Office.",
    ghHere: "Os agentes deste computador usam seu token.",
    keyHere: "Os motores deste computador que precisam desta chave a usam.",
    keyCloud: "Ligado, os motores do seu Cloud Office que aceitam esta chave a usam, cobrada por token, em vez do próprio login. Os agentes Claude Code e Codex do seu Cloud Office também podem lê-la. Agentes iniciados depois de salvar a recebem.",
    keyNotYet: "Chaves de provedores de IA ainda não chegam a um Cloud Office.",
    secretHere: "Salvo neste computador. Os agentes dele podem ler.",
    slack: {
      answersIn: "Responde em",
      cloudLine: "Funciona enquanto este computador dorme.",
      hereLine: "Só enquanto este computador está acordado.",
      now: "Respondendo aqui agora.",
      pickedForYou: "Escolhido para você.",
      notSetUp: "O Slack vai responder em {{place}} quando estiver configurado.",
      moves: "O Slack passa para {{place}} ao salvar.",
      placeHere: "este computador",
      placeCloud: "seu {{office}}",
      postTitle: "Agentes podem postar no Slack",
      postLine: "Agentes podem começar uma mensagem no Slack, não só responder.",
      postOn: "Agentes podem começar mensagens daqui.",
      postOff: "Agentes só respondem daqui.",
      postSetUp: "Configure o Slack primeiro, depois escolha de onde os agentes postam.",
      postNotHere: "Hoje só o lugar onde o Slack responde pode postar.",
      postNotSaved: "Não foi possível salvar a postagem no seu Cloud Office."
    }
  },
  nango: {
    item: {
      title: "Conectar com Nango",
      line: "Integrações protegidas pelo Nango",
      connected: "{{n}} conectadas"
    },
    search: "Buscar integrações",
    connected: "Conectadas",
    all: "Todas as integrações",
    edit: "Editar",
    remove: "Remover",
    open: "Abrir a página",
    card: {
      notCallable: "Os agentes ainda não podem chamá-la"
    },
    editNote: "Ainda não é possível entrar de novo nesta conta. Para usar outra conta, remova esta e conecte novamente.",
    again: "Entrar de novo",
    againLine: "Entre de novo no {{app}} pelo Nango, com a mesma conta ou outra. Os agentes dele e onde ele roda ficam como estão.",
    waiting: "Termine no seu navegador. A conta aparece aqui sozinha assim que você entrar.",
    againWaiting: "Termine no seu navegador. Isto se atualiza sozinho assim que você entrar de novo.",
    againExpired: "A página de login expirou. Toque em Entrar de novo para abrir outra.",
    againFailed: "Não foi possível entrar de novo. Tente outra vez, ou remova e conecte novamente.",
    againHere: "Abra a janela deste Mac para entrar de novo.",
    againToast: "{{provider}} entrou de novo.",
    done: "Pronto",
    connectedLine: "{{app}} está conectado.",
    againDone: "{{app}} entrou de novo."
  },
  hub: {
    head: {
      title: "Integrações",
      summary: "{{set}} configuradas · requerem atenção: {{look}}"
    },
    mach: {
      here: "Este computador",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "Apps e serviços",
      providers: "Provedores de IA",
      keys: "Chaves e segredos"
    },
    kind: {
      "in": "Eventos recebidos",
      inBody: "Algo acontece lá fora e seu escritório acorda para cuidar disso.",
      use: "Disponível para agentes",
      useBody: "Seus agentes agem em outros serviços, com login ou um token de API.",
      count: "{{n}} ativas",
      all: "Ver tudo"
    },
    name: {
      account: "Conta do {{app}}",
      slackApp: "App do Slack",
      githubGit: "GitHub para git e gh"
    },
    preset: {
      token: {
        use: "Token de API, disponível para agentes",
        both: "Token de API, traz trabalho, disponível para agentes"
      }
    },
    list: {
      search: "Pesquisar apps e serviços",
      connected: "Conectados",
      elsewhere: "Em outro escritório",
      webhooks: "Webhooks",
      others: "Todos os apps e serviços",
      custom: "APIs personalizadas",
      nango: "Entrar pelo Nango",
      preset: "Predefinições",
      addHook: "Adicionar um webhook",
      none: "Nenhum resultado."
    },
    line: {
      "in": "Traz trabalho",
      use: "Disponível para agentes",
      both: "Traz trabalho, disponível para agentes",
      answered: "{{name}} responde",
      repos: "{{n}} repositórios",
      allRepos: "todos os repositórios",
      keyFailed: "a chave falhou"
    },
    chip: {
      on: "Ativado",
      off: "Desativado",
      live: "Online",
      look: "Requer atenção",
      connected: "Conectado",
      soon: "Em breve",
      waiting: "Aguardando o GitHub",
      token: "Conectado com um token"
    },
    sec: {
      "in": "Eventos recebidos",
      use: "O que os agentes podem fazer",
      activity: "Atividade"
    },
    "in": {
      off: "Desativado. Conectar não ativa estes eventos.",
      "switch": "Acordar meu escritório quando isso acontecer",
      pr: "Pull requests",
      issues: "Issues",
      checks: "Verificações com falha",
      push: "Pushes",
      who: "Quem responde",
      address: "Endereço para colar em {{app}}",
      secret: "Segredo",
      copy: "Copiar",
      noEvents: "{{app}} não traz eventos sozinho. Para acordar seu escritório a partir de {{app}}, adicione um webhook."
    },
    use: {
      gh: {
        line: "Uma única conexão. git, gh e a API do GitHub usam essa conexão, neste computador e no seu Cloud Office.",
        connect: "Conectar o GitHub",
        waiting: "Conclua no seu navegador. Esta página se atualiza sozinha.",
        account: "Conectado ao GitHub como {{who}}",
        can: "Eles podem clonar e fazer push com git, usar gh e ler e alterar issues e pull requests nestes repositórios.",
        adv: "GitHub Enterprise ou outro host: use um token",
        host: "Host",
        old: "Você tem dois tokens antigos do GitHub: API do GitHub e Repositórios Git. Eles continuam funcionando. Conecte uma vez para substituir os dois.",
        tokenOnly: "Cole um token. git, gh e a API do GitHub usam esse token.",
        tokened: "Conectado com um token. git, gh e a API do GitHub usam esse token. O token define quais repositórios eles podem acessar.",
        cloudLine: "Isso envia uma cópia do token deste computador para o seu Cloud Office. git, gh e a API do GitHub usam o token lá.",
        cloudNoToken: "Conecte o GitHub neste computador primeiro, ou configure em uma janela do seu Cloud Office.",
        restart: "Um agente em execução recebe o novo token quando reinicia."
      },
      repos: "Repositórios",
      reposAll: "Todos os repositórios",
      reposSel: "Repositórios selecionados",
      reposMore: "Não está na lista? Adicione no GitHub",
      agents: "Quais agentes",
      agentsAll: "Todos os agentes",
      agentsSel: "Agentes selecionados",
      token: "Token de API",
      tokenSave: "Os agentes nunca veem o token.",
      customHelp: "Aponte a URL base para qualquer API REST e depois escolha como ela espera a chave: um bearer token, um cabeçalho com o nome que você quiser, um cabeçalho com uma palavra de prefixo, um parâmetro de consulta, HTTP basic ou nenhum.",
      moreFields: "Mais configurações",
      test: "Testar conexão",
      disconnect: "Desconectar",
      connect: "Conectar",
      cloudSw: "Usar no Cloud Office",
      noAct: "Um webhook só traz eventos. Nada aqui permite que os agentes ajam.",
      soon: "O login em {{app}} chega em breve. Ainda não há nada para configurar.",
      keyFailed: "Esta chave falhou no teste. Os agentes não podem usar {{app}} até que ela passe.",
      signedIn: "Os agentes usam o seu login em {{app}}. Eles nunca veem a senha nem o token."
    },
    sl: {
      what: "As pessoas escrevem para o seu escritório no Slack e o agente que você escolher responde na conversa.",
      line: "Linha do Slack",
      useLine: "Os agentes respondem só por esta linha. O Slack não é oferecido aos agentes como serviço para ler ou postar em outros lugares.",
      post: "Postar no Slack por conta própria",
      postLine: "Posta atualizações que não começaram no Slack.",
      setup: "Configuração: tokens e canal",
      bot: "Token do bot",
      app: "Token do app",
      channel: "ID do canal",
      manifest: "Copiar manifesto"
    },
    cl: {
      hook: "Um Cloud Office ainda não pode receber chamadas de webhook."
    },
    foot: {
      idle: "Nada é salvo automaticamente. Clique em Salvar para aplicar as alterações.",
      discard: "Descartar",
      save: "Salvar"
    },
    cancel: "Cancelar",
    prov: {
      line: "As chaves que fazem os motores dos seus agentes funcionar."
    },
    keys: {
      line: "Segredos seus que os agentes usam pelo nome."
    },
    key: {
      saved: "Salva",
      unset: "Não definida"
    }
  },
  slack: {
    answersIn: {
      title: "Responde em",
      desc: "Um app do Slack responde em um único escritório. Ao movê-lo, o Slack é desligado primeiro onde responde agora.",
      auto: "Automático ({{office}} agora)",
      here: "{{office}} (este computador)",
      moving: "Movendo",
      moved: {
        word: "O Slack agora responde no seu {{office}}.",
        offHere: "Está desligado neste computador.",
        offThere: "Está desligado no seu {{office}}."
      },
      still: "Nada mudou. O Slack continua respondendo no seu {{where}}.",
      unreachable: "Não foi possível acessar seu {{office}}.",
      refused: "Seu {{office}} recusou.",
      badTarget: "Esse escritório não é conhecido aqui.",
      failed: "Não foi possível mover o Slack.",
      force: {
        word: "Não é possível acessar seu {{office}}, então o Slack dele pode continuar ligado.",
        text: "Se você ligar aqui mesmo assim, os dois podem responder até que seu {{office}} seja acessado, e as mensagens ficam divididas entre eles.",
        button: "Ligar aqui mesmo assim"
      },
      forced: {
        word: "O Slack agora responde neste computador.",
        text: "Não foi possível acessar o Cloud Office, então o Slack dele pode continuar ligado. Até que ele seja acessado, os dois podem responder e as mensagens ficam divididas entre eles."
      },
      missing: {
        word: "O Slack ainda não está configurado.",
        text: "Conecte o Slack neste computador primeiro e depois escolha onde ele responde."
      },
      tryAgain: "Tentar de novo",
      rowLine: "Escolha o escritório em que o Slack responde.",
      whose: "O app do Slack é deste computador e é configurado na janela deste computador. A mudança leva o app para o escritório."
    }
  },
  errLabel: "Defina um rótulo.",
  errId: "Não foi possível gerar um ID válido a partir do rótulo.",
  errBaseUrl: "A URL base é obrigatória.",
  errBaseUrlFormat: "A URL base deve ser https:// (ou http://127.0.0.1 / localhost para um destino local).",
  errHeader: 'O nome do cabeçalho deve ter de 1 a 64 caracteres: A-Z, 0-9 ou "-".',
  couldNotSave: "Não foi possível salvar.",
  added: "Integração adicionada.",
  updated: "Integração atualizada.",
  removed: "Integração “{{label}}” removida.",
  couldNotRemove: "Não foi possível remover.",
  testFailed: "Não foi possível executar o teste.",
  connected: "✓ Conectado",
  connectedWith: "✓ Conectado ({{status}})",
  failed: "✕",
  backToList: "← Integrações",
  pickTemplate: "Escolha um modelo",
  galleryDesc: "Escolha o que você vai conectar. O modelo define os padrões. Escolha REST personalizado para qualquer coisa que não esteja na lista.",
  anyHttpApi: "Qualquer API HTTP",
  "continue": "continuar",
  backToTemplates: "← Modelos",
  needsSecret: "Requer {{label}}",
  publicApi: "API pública: não precisa de segredo",
  label: "Rótulo",
  labelHint: "Aparece na sua lista. ID",
  fixed: "fixo",
  baseUrl: "URL base",
  baseUrlHint: "Definida pelo modelo {{label}}.",
  preset: "predefinido",
  authentication: "Autenticação",
  setByTemplate: "definido pelo modelo",
  headerName: "Nome do cabeçalho",
  headerHint: "O segredo é enviado como {{header}}: <secret>.",
  saved: "salvo",
  replaceKey: "Substituir chave",
  pasteYour: "Cole aqui:",
  writeOnly: "Somente gravação",
  secretDesc: "Criptografado no processo principal e nunca mais exibido. Para trocar, cole uma nova chave. A anterior não pode ser recuperada.",
  blankKeepsKey: "Deixe em branco para manter a chave salva.",
  availability: "Disponibilidade",
  enabled: "ativada",
  disabled: "desativada",
  availableToAll: "✓ Disponível para todos os temporários",
  notAvailableYet: "Ainda não disponível para temporários",
  addSecretToEnable: "Adicione um segredo e ative para disponibilizar.",
  readyOnceSaved: "Pronta assim que for salva.",
  disabledNoUse: "Desativada. Nenhum temporário pode usá-la.",
  v1Note: "Toda integração ativada fica disponível para todos os temporários. Em breve será possível limitar por temporário.",
  testConnection: "Testar conexão",
  testing: "testando…",
  testAfterSave: "Salve a integração primeiro e depois teste a conexão real.",
  testLiveDesc: "Faz um teste real, somente leitura, na URL base com o segredo salvo.",
  saveIntegration: "Salvar integração",
  saveChanges: "Salvar alterações",
  title: "Integrações",
  titleDesc: "Conecte ferramentas externas para que seus agentes possam ler e agir nelas. Os segredos ficam criptografados no processo principal e nunca mais são exibidos.",
  addIntegration: "adicionar integração",
  empty: "Ainda não há integrações. Conecte o GitHub ou uma API REST personalizada para que seus agentes possam usá-la.",
  addFirst: "adicionar sua primeira integração",
  count: "{{count}} integrações · {{usable}} disponíveis para temporários",
  needsSecretShort: "Falta o segredo",
  test: "testar",
  edit: "editar",
  screen: {
    greyed: {
      inbound: {
        cloud: "Um Cloud Office ainda não pode receber chamadas de webhook."
      },
      slack: {
        cloud: "Um Cloud Office ainda não pode receber mensagens do Slack.",
        name: "Mensagens do Slack"
      }
    },
    title: "Integrações",
    summary: "{{set}} configuradas · {{look}} requerem atenção",
    orchestrator: "o orquestrador",
    listLabel: "Lista de integrações",
    search: "Pesquisar integrações e chaves",
    filter: {
      label: "Mostrar",
      all: "Todas",
      look: "Requerem atenção"
    },
    group: {
      connected: "Apps conectados",
      providers: "Provedores",
      chat: "Apps de chat",
      webhooks: "Webhooks",
      apps: "Apps que seus agentes usam",
      keys: "Chaves e segredos",
      accounts: "Suas contas"
    },
    run: {
      providers: "Provedores de IA",
      custom: "Segredos personalizados"
    },
    notAdded: "Ainda não adicionada. Os agentes nunca veem a chave.",
    addApp: "Adicionar um app",
    noneConnected: "Nada conectado ainda. Escolha um app abaixo.",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}}: chave salva",
      unset: "{{name}}: ainda sem chave"
    },
    keysPage: {
      title: "Chaves e segredos",
      line: "{{set}} de {{total}} chaves de provedor · {{custom}} suas",
      chip: "{{n}} salvas",
      back: "Todas as chaves e segredos",
      noSecrets: "Você ainda não tem segredos próprios."
    },
    addWebhook: "Adicionar um webhook",
    addSecret: "Adicionar um segredo",
    newSecret: "Novo segredo",
    nothingLooks: "Nada requer atenção.",
    needLookCount: "Requerem atenção: {{count}}",
    pickOne: "Escolha uma integração à esquerda.",
    on: "Ativado",
    off: "Desativado",
    answeredBy: "Respondido por",
    tab: {
      label: "Seções de {{name}}",
      setup: "Configuração",
      who: "Quem responde",
      activity: "Atividade"
    },
    foot: {
      idle: "Nada é salvo automaticamente. Clique em Salvar para aplicar as alterações."
    },
    chip: {
      slack: {
        off: "Desativado",
        needs: "Requer configuração",
        events: "Faltam eventos",
        live: "Online",
        down: "Desconectado",
        starting: "Iniciando",
        moved: "No escritório"
      },
      hook: {
        unsaved: "Não salvo",
        off: "Desativado",
        creating: "Iniciando",
        ready: "Ativado",
        failed: "Requer atenção",
        removing: "Removido ao salvar"
      },
      conn: {
        off: "Desativado",
        needsKey: "Falta a chave",
        failed: "Requer atenção",
        passed: "Ativado",
        ready: "Ativado",
        removing: "Removido ao salvar",
        unsaved: "Não salvo"
      },
      key: {
        saved: "Salva",
        unset: "Não definida",
        pending: "Não salva"
      }
    },
    line: {
      off: "Desativado",
      starting: "Iniciando",
      slackMoved: "Responde no seu {{office}}.",
      slackMovedElsewhere: "Responde em outro escritório.",
      answeredBy: "Respondido por {{name}}",
      offAnsweredBy: "Desativado. Quando ativado, quem responde é {{name}}",
      liveIn: "online em {{team}}",
      addedOnSave: "Adicionado quando você clicar em Salvar",
      removedOnSave: "Removido quando você clicar em Salvar",
      hookFailed: "Não foi possível criar o endereço",
      hookCreating: "Criando o endereço",
      customSecret: "Todos os agentes podem ler",
      conn: {
        off: "Desativado. Os agentes não podem chamá-la",
        needsKey: "Falta a chave",
        failed: "A chave falhou no teste",
        passed: "Conectado, teste aprovado",
        ready: "Conectado"
      }
    },
    slack: {
      needsEvents: "Faltam eventos: {{events}}",
      checkAgain: "Verificar de novo",
      workspace: "Espaço de trabalho {{team}}"
    },
    who: {
      webhookLead: "Quem atende uma chamada para este webhook. Um webhook sem agente próprio vai para o padrão abaixo. Se esse agente estiver parado, {{godName}} responde.",
      thisWebhook: "Este webhook",
      defaultShared: "Compartilhado por todos os webhooks que não indicam um agente."
    },
    key: {
      value: "Chave",
      replace: "Novo valor",
      stored: "Salva. Digite uma nova para substituir"
    },
    conn: {
      removeOnSave: "Esta conexão será removida quando você clicar em Salvar."
    },
    activity: {
      reading: "Lendo",
      empty: "Nada ainda",
      emptyLine: "O que entra e sai por esta integração aparece aqui, do mais recente ao mais antigo.",
      unsaved: "Começa assim que isto for salvo.",
      fallback: {
        "in": "Algo chegou",
        out: "Algo saiu",
        error: "Algo falhou",
        info: "Algo aconteceu"
      }
    },
    addSheet: {
      customApi: "Integração de API personalizada",
      webhook: {
        github: "Issues, pull requests e pushes",
        linear: "Issues e comentários do Linear",
        telegram: "Mensagens para o seu bot do Telegram",
        custom: "Qualquer serviço que possa chamar um endereço web"
      }
    }
  },
  accounts: {
    confirmLine: "Para conectar suas contas, confirme este computador.",
    tilesHead: "Ainda não conectados",
    viaNango: "Você vai entrar pelo Nango, nosso parceiro de conexão.",
    gmailSendOnly: "Esta conexão só envia e-mails. Para os agentes lerem seus e-mails, conecte o Gmail no próprio motor: o conector do Gmail no claude.ai para o Claude Code, ou o plugin do Gmail no Codex.",
    tile: {
      "google-mail": "Enviar e-mail",
      "google-calendar": "Ler e alterar eventos da agenda",
      "google-drive": "Ler e alterar só os arquivos que seus agentes criam",
      notion: "Ler e alterar as páginas que você compartilha",
      github: "Ler e alterar repositórios e issues",
      linear: "Ler e alterar issues",
      jira: "Ler e alterar issues",
      slack: "Ler e enviar mensagens"
    },
    tileOther: "Ler e alterar o que você permitir ao entrar",
    notCallable: "Você pode conectá-lo, mas os agentes ainda não podem usá-lo",
    everyAgent: "todos os agentes",
    useOnMac: "Usar neste Mac",
    useInCloud: "Usar no Cloud Office",
    agentsMac: "Agentes neste Mac",
    agentsCloud: "Agentes no seu Cloud Office",
    allAgents: "Todos os agentes",
    allAgentsOn: "Ativado para todos os agentes deste escritório",
    desc: "{{line}}. Um agente para o qual você ativar isso age em seu nome lá.",
    macOff: "Usar neste Mac está desativado, então nenhum agente daqui pode usar.",
    cloudOff: "Usar no Cloud Office está desativado, então nenhum agente de lá pode usar.",
    noOffice: "Nenhum Cloud Office usa isto ainda.",
    asleep: "Acorde seu Cloud Office para alterar isto.",
    unreachable: "Não foi possível acessar seu Cloud Office, então isto não pode ser alterado agora.",
    macAgentsHere: "Estes são os agentes deste Mac. Abra a janela deste Mac para alterá-los.",
    disconnectHere: "Abra a janela deste Mac para desconectar",
    disconnectSub: "Remove deste Mac e do seu Cloud Office",
    comingSoon: "Em breve",
    notAvailable: "Ainda não disponível",
    partSaved: "Algumas alterações não foram salvas. Os botões mostram o que está salvo agora. Tente de novo.",
    keysCloud: "{{inCloud}} de {{count}} próprias no seu Cloud Office",
    keysMac: "{{count}} próprias neste Mac",
    more: "Mais",
    key: {
      inCloud: "Há uma cópia no seu Cloud Office.",
      onlyHere: "Só neste Mac.",
      reserved: "Só neste Mac. Seu Cloud Office reserva este nome para uso próprio. Para usar a chave lá, adicione com outro nome.",
      reservedSent: "Há uma cópia no seu Cloud Office, mas ele reserva este nome para uso próprio, então os agentes não a recebem. Desative para remover essa cópia.",
      unreachable: "Não salvo. Não foi possível acessar seu Cloud Office. A chave continua neste Mac.",
      refused: "Não salvo. Seu Cloud Office não aceitou a cópia. Tente de novo."
    }
  },
  officeHooks: {
    move: {
      busy: "Salve ou descarte primeiro suas outras mudanças de webhooks e depois escolha onde este chega.",
      toCloud: "Muda para seu Cloud Office com um novo segredo quando você aperta Salvar. Depois cole o novo endereço e o segredo no outro aplicativo.",
      toHere: "Muda para este computador com um novo segredo quando você aperta Salvar. Depois cole o novo endereço e o segredo no outro aplicativo.",
      keptHere: "Seu Cloud Office não aceitou {{name}}, então ele fica neste computador.",
      keptCloud: "Não foi possível salvar {{name}} neste computador, então ele fica no seu Cloud Office.",
      rowCloud: "Muda para o Cloud Office ao salvar",
      rowHere: "Muda para este computador ao salvar"
    },
    notAvailable: {
      word: "Não está nesta versão",
      text: "Esta versão não consegue enviar chamadas de webhook para um Cloud Office. Nada foi mudado."
    },
    reading: "Lendo seu Cloud Office.",
    unreachable: {
      word: "Não foi possível alcançar seu Cloud Office",
      text: "Esta é a lista que ele deu por último. Nada foi mudado.",
      said: "Ele disse: {{error}}"
    },
    tryAgain: "Tentar de novo",
    removedOnSave: "Este webhook sai quando você aperta Salvar.",
    switchLabel: "{{name}} ligado no seu Cloud Office",
    who: {
      label: "Quem responde",
      orchestrator: "O orquestrador do escritório",
      orchestratorNamed: "{{name}}, que conduz seu escritório"
    },
    address: {
      label: "Endereço para colar no outro aplicativo",
      info: "Seu escritório serve este endereço enquanto roda, mesmo com este aplicativo fechado."
    },
    secret: {
      label: "Segredo",
      once: "Copie agora, ele não é mostrado de novo.",
      set: "Um segredo está posto. Seu escritório guarda e nunca devolve.",
      none: "Ainda sem segredo."
    },
    mode: {
      label: "O que passa",
      info: "O modo estrito segura cada mensagem até você dizer sim.",
      choice: {
        strict: "Segurar cada mensagem para mim",
        "allow-all": "Deixar tudo passar",
        "communication-only": "Deixar mensagens passar, segurar o trabalho"
      }
    },
    held: {
      title: "Esperando seu OK: {{n}}",
      none: "Nada esperando.",
      from: "De {{name}}",
      someone: "alguém sem nome",
      approve: "Aprovar",
      decline: "Recusar",
      failed: "Não foi possível alcançar seu escritório. Nada mudou."
    },
    landsIn: {
      label: "Chega em",
      here: {
        title: "Este computador",
        sub: "As chamadas chegam aqui enquanto este computador está acordado."
      },
      cloud: {
        title: "Cloud Office",
        sub: "As chamadas chegam no seu escritório, mesmo com este aplicativo fechado.",
        none: "Você ainda não tem um Cloud Office. Ele recebe chamadas enquanto este computador dorme.",
        notYet: "Ainda não dá. O Telegram só consegue apontar seu bot para este computador."
      },
      rent: "Alugar um Cloud Office"
    },
    error: {
      officeUnreachable: "Não foi possível alcançar seu Cloud Office. Nada foi mudado.",
      tooOld: "Seu Cloud Office ainda não consegue receber chamadas de webhook. Ele passa a receber depois da próxima atualização.",
      noSecretStore: "Seu escritório ainda não consegue guardar um segredo, então nada foi salvo.",
      badSecret: "Esse segredo é longo demais para seu escritório. Nada foi salvo.",
      notSaved: "Seu escritório não salvou isso. Tente de novo."
    }
  }
};
const kanban$6 = {
  count: "{{count}} tarefas",
  newWorkHint: "trabalho novo? envie para {{godName}} (aba monitor)",
  colTodo: "A FAZER",
  colDoing: "FAZENDO",
  colBlocked: "BLOQUEADO",
  colDone: "FEITO",
  openTaskDetails: "abrir detalhes da tarefa",
  needsYouTitle: "aguardando a SUA resposta: veja a aba PERGUNTE-ME",
  dismissTitle: "dispensar esta tarefa (remove do quadro)",
  dismissAria: "dispensar tarefa",
  taskTitle: "TAREFA",
  unassigned: "sem responsável",
  noDescription: "(este cartão não tem descrição)",
  humanQA: "PERGUNTAS PARA VOCÊ",
  awaitingAnswer: "AGUARDANDO SUA RESPOSTA: ABA PERGUNTE-ME",
  dependsOn: "DEPENDE DE",
  assign: "atribuir",
  priority: "Prioridade {{level}}/5"
};
const queueComposer$6 = {
  recording: "● gravando: clique em parar para transcrever",
  transcribing: "transcrevendo…",
  voice: "voz",
  busyQueued: "{{name}} está trabalhando · {{count}} na fila",
  heldFloor: "retido: entrega pausada no andar inteiro",
  heldDraft: "retido: o terminal de {{name}} tem texto não enviado no prompt",
  heldPicker: "retido: há um seletor de comandos de barra aberto no terminal de {{name}}",
  heldExited: "retido: o terminal de {{name}} foi encerrado",
  heldPrompt: "retido: {{name}} está pedindo uma permissão ou uma resposta no terminal. Responda lá; nada é digitado nele",
  wakeUnconfirmed: "sem confirmação: mensagens foram digitadas para {{name}} sem sinal de que foram recebidas. Não são digitadas de novo sozinhas",
  wakeUnconfirmedTitle: "Digitar essas mensagens para {{name}} mais uma vez. Confira o terminal antes: elas podem já ter entrado.",
  sendingOneByOne: "enviando para {{name}} uma por uma…",
  pausedTitle: 'A entrega automática está pausada para o andar inteiro. Retome na Central de comando ou use "enviar agora" em uma mensagem abaixo.',
  dropToAttach: "SOLTE PARA ANEXAR",
  queue: "FILA",
  closePicker: "fechar seletor",
  recoverPrompt: "recuperar prompt",
  clearAllTitle: "Limpar todas as mensagens da fila",
  clearAll: "limpar tudo",
  removeAttachment: "Remover anexo",
  messagePlaceholder: "Mensagem para {{name}}",
  busyPlaceholder: "{{name}} está trabalhando: coloque uma mensagem na fila",
  files: "arquivos",
  folder: "pasta",
  collapse: "Recolher esta mensagem",
  showFull: "Mostrar a mensagem completa",
  seeLess: "ver menos",
  seeMore: "ver mais",
  sendNowTitle: "Entregar esta mensagem mesmo com a entrega automática pausada. Ela vai para o início da fila e é digitada assim que o terminal ficar livre.",
  sendNow: "enviar agora",
  sendingWhenFree: "envia quando liberar…",
  boxGoneChip: "Talvez já tenha sido enviada",
  boxGoneTitle: "{{name}} reiniciou antes que o app pudesse saber se isto entrou. Confira a conversa e depois digite de novo ou remova. Nada que está atrás dela sai até lá.",
  movedChip: "Sem confirmação",
  movedTitle: "Digitado no terminal de {{name}} e Enter pressionado, mas {{name}} não recebeu como prompt: o Enter pode ter respondido a algo na tela. Não é digitado de novo sozinho. Confira o terminal e depois digite de novo ou remova. Nada que está atrás dela sai até lá.",
  stuckChip: "Presa no campo de texto",
  stuckTitle: "Digitada no terminal de {{name}}, mas não enviada. Nada que está atrás sai até que esta seja enviada.",
  pressReturn: "Pressionar Return",
  pressReturnTitle: "Pressione a tecla de envio mais uma vez. O texto no campo é enviado como está.",
  typeAgain: "Digitar de novo",
  typeAgainTitle: "Digite a mensagem inteira de novo. Limpe o campo de texto antes, ou as duas se juntam.",
  removeFromQueue: "Remover da fila",
  ffNoKeyTitle: "O ditado precisa de uma chave de API gratuita do Groq. Clique para adicionar.",
  ffStopTranscribe: "Parar e transcrever",
  ffTitle: "Free Flow: dite na fila. Clique ou segure Option (⌥).",
  stop: "parar",
  ffHowEnable: "Como ativo o ditado?",
  ffSetupTitle: "Configurar o ditado",
  ffSetupIntro: "Fale em vez de digitar. O Groq transcreve, e o plano gratuito deles cobre isso: sem cartão, sem custo.",
  ffCreateKey: "Crie uma chave gratuita em",
  ffPasteKey: "Cole abaixo e salve",
  ffClickOrHold: "Clique em voz ou segure a tecla Option direita para falar",
  ffHoldHint: "Segure SÓ ela por um instante para começar; solte para transcrever no campo de mensagem, onde você pode editar antes de enviar. Qualquer uma das teclas Option funciona, e combinações Option+tecla continuam chegando intactas ao terminal."
};
const idePanel$6 = {
  workspace: "Espaço de trabalho de {{name}}",
  workspaceInferred: "Nenhum agente foi indicado quando o IDE abriu. Mostrando o espaço de trabalho de {{name}} (a seleção atual)",
  assumed: "inferido",
  noAgent: "sem agente",
  noWorkspace: "sem espaço de trabalho",
  closeIde: "Fechar IDE (Esc)",
  expandGit: "Expandir o painel do git",
  collapseGit: "Recolher o painel do git (mais espaço para a árvore de arquivos)",
  rail: {
    changes: "alterações",
    history: "histórico",
    compare: "comparar"
  },
  refresh: "Atualizar",
  files: "arquivos",
  rev: "REV",
  img: "IMG",
  diff: "DIFF",
  discardChanges: "Descartar alterações",
  tabDirtyClose: "Fechar. Antes, você precisará salvar ou descartar as alterações.",
  closeTab: "Fechar aba",
  loadingDiff: "carregando diff…",
  binaryDiff: "arquivo binário: sem diff de texto",
  workingTree: "árvore de trabalho",
  refreshDiff: "Atualizar diff",
  mdSourceOnly: "Só o código-fonte",
  mdSplit: "Código + prévia",
  mdPreview: "Prévia renderizada",
  code: "código",
  split: "dividido",
  preview: "prévia",
  viewImage: "ver imagem",
  copyPath: "copiar caminho",
  saveTitle: "Salvar (Cmd/Ctrl+S)",
  saved: "salvo",
  save: "salvar",
  switchWorkspace: "trocar",
  switchBlocked: "Salve suas alterações antes de trocar de espaço de trabalho",
  closeBlocked: "Salve suas alterações antes de fechar o IDE",
  unsaved: {
    title: "Alterações não salvas",
    tabBody: "Se você fechar {{file}} sem salvar, as alterações serão perdidas.",
    ideBody: "Estes arquivos têm alterações não salvas. Elas serão perdidas se você fechar o IDE sem salvar.",
    cancel: "Cancelar",
    closeWithout: "Fechar sem salvar",
    saveAndClose: "Salvar e fechar",
    discardAll: "Descartar tudo e fechar",
    saveAll: "Salvar tudo e fechar",
    saving: "Salvando…",
    failed: "Não foi possível salvar {{files}}. Nada foi fechado."
  },
  detach: "Desacoplar",
  detachTitle: "Abrir o IDE em uma janela própria. Todo arquivo que você abrir a partir do escritório vai para lá.",
  attach: "Acoplar",
  attachTitle: "Devolver o IDE para a janela do escritório, com suas alterações não salvas. Fechar esta janela faz o mesmo.",
  openBlocked: "{{file}} está no espaço de trabalho de {{name}}. Salve ou descarte suas alterações aqui primeiro e depois abra de novo.",
  detachFailed: "Não foi possível abrir o IDE em uma janela própria. Ele fica aqui, com suas alterações.",
  attachFailed: "A janela do escritório não recebeu o IDE de volta. Ele fica aqui, com suas alterações. Tente de novo.",
  here: "aberto",
  emptyWhy: "O IDE abre no diretório de trabalho de um agente, e nenhum agente desta janela tem um ainda.",
  emptyStep1: "Adicione um agente pela barra lateral.",
  emptyStep2: "Defina um diretório de trabalho ao adicioná-lo.",
  emptyStep3: "Abra o IDE de novo a partir desse agente.",
  nothingOpen: "nada aberto",
  nothingOpenHow: "Escolha um arquivo na árvore, encontre um pelo nome ou abra um arquivo alterado para ver o diff."
};
const gitPanes$6 = {
  jumpConfirm: 'Levar o repositório para {{sha}} ("{{subject}}")?\n\nIsso deixa o HEAD destacado. É bloqueado automaticamente se a árvore tiver alterações ou se um agente estiver no meio de uma execução.',
  nowAt: "agora em {{sha}} (HEAD destacado)",
  loadingHistory: "carregando histórico…",
  loadOlder: "carregar anteriores…",
  checkoutTitle: "Fazer checkout deste commit (HEAD destacado)",
  jumpHere: "ir para cá",
  loadingFiles: "carregando arquivos…",
  noFileChanges: "sem alterações de arquivo (merge?)",
  comparing: "comparando…",
  switchConfirm: "Trocar este repositório para '{{head}}'?\n\nÉ bloqueado automaticamente se a árvore tiver alterações ou se um agente estiver no meio de uma execução.",
  switchedTo: "trocado para {{head}}",
  baseTitle: "Base: o branch com o qual você está comparando",
  swapTitle: "Inverter base ↔ comparação",
  compareTitle: "Comparação: o branch cujas alterações você está vendo",
  aheadBehind: "'{{head}}' está {{ahead}} à frente e {{behind}} atrás de '{{base}}'",
  modeThreeTitle: "Mostrando o que o branch de comparação ADICIONA desde o ancestral comum (estilo PR). Clique para ver a diferença literal de dois pontos.",
  modeTwoTitle: "Mostrando a diferença literal entre os estados dos dois branches. Clique para ver no estilo PR (o que o branch de comparação adiciona).",
  sinceCommonAncestor: "desde o ancestral comum",
  literalDifference: "diferença literal",
  switchToTitle: "Fazer checkout de '{{head}}'",
  switchTo: "trocar para {{branch}}",
  noDifferences: "sem diferenças"
};
const imagePreview$6 = {
  fitTitle: "Reduzir a imagem para caber no painel",
  oneToOneTitle: "Mostrar cada pixel em 1:1 (role para mover)",
  fit: "ajustar",
  viewSourceTitle: "Abrir o código SVG no editor",
  viewSource: "ver código",
  loading: "carregando imagem…",
  decodeFailed: "não foi possível decodificar esta imagem: o arquivo pode estar corrompido ou com o nome errado"
};
const team$6 = {
  approval: {
    wantsToSend: "{{godName}}, em {{machine}}, quer enviar trabalho para a sua colmeia",
    allowOnce: "Permitir uma vez",
    notNow: "Agora não",
    decline: "Recusar",
    alwaysAllow: "Sempre permitir de {{name}}",
    more: "Mais",
    waiting: "{{count}} aguardando",
    allowAll: "Permitir tudo",
    declineAll: "Recusar tudo",
    empty: "Nada está esperando por você.",
    expired: "Expirou sem resposta",
    expiredAt: "expirou {{at}}",
    badgeMessage: "Mensagem",
    badgeWork: "Pedido de trabalho",
    from: "{{name}} em {{machine}}",
    allow: "Permitir",
    dismiss: "Dispensar"
  },
  connection: {
    connected: "Conectado",
    connecting: "Conectando",
    reconnecting: "Reconectando",
    reconnectingAttempt: "Reconectando, tentativa {{count}}",
    offline: "Offline",
    networkBlocked: "Bloqueado pela sua rede",
    hint: "Sua conexão com o resto da equipe",
    networkBlockedHint: "Um firewall nesta rede está bloqueando a conexão com sua equipe. As mensagens vão esperar e serão enviadas quando o bloqueio acabar.",
    stopped: {
      suspended: "Pausado",
      removed: "Removido",
      entitlement: "Cobrança inativa",
      unknown: "Interrompido",
      moved: "Movido para outra máquina",
      elsewhere: "Em outra máquina"
    }
  },
  detail: {
    theyAllow: "O que a outra pessoa permite",
    youAllow: "O que você permite",
    theyAllowBlurb: {
      blocked: "{{name}} aprova tudo manualmente, então tudo o que você enviar fica esperando.",
      agentsOnly: "Você pode conversar com {{godName}} de {{name}}, mas o trabalho que você enviar espera aprovação.",
      open: "O trabalho que você enviar chega aos agentes de {{name}} sem esperar."
    },
    theirsToChange: "Só {{name}} pode mudar isso, na própria máquina. Nem você nem um admin podem.",
    messageTheirMichael: "Enviar uma mensagem para {{godName}} dessa pessoa",
    blockedReason: "{{name}} não está aceitando nada agora.",
    whatCrosses: "O que pode passar"
  },
  empty: {
    title: "Por enquanto, só você está aqui",
    staleTitle: "Não é possível ver sua equipe agora",
    staleBody: "Você está sem conexão. Sua equipe volta a aparecer aqui quando a conexão voltar.",
    body: "Peça ao seu admin um código de convite e passe para quem deve entrar."
  },
  level: {
    blocked: {
      label: "Bloqueado",
      blurb: "Pergunte-me antes que algo chegue à colmeia.",
      consequence: "Nada chega aos seus agentes até você aprovar."
    },
    agentsOnly: {
      label: "Só agentes",
      blurb: "A conversa flui, as diretivas precisam da minha aprovação.",
      consequence: "Seus colegas de equipe podem conversar com {{godName}}, mas não podem passar trabalho."
    },
    open: {
      label: "Aberto",
      blurb: "Mensagens, diretivas e toda a comunicação fluem.",
      consequence: "Seus colegas de equipe podem enviar trabalho direto para seus agentes."
    }
  },
  network: {
    title: "Rede",
    blurb: "O que seus colegas de equipe podem acessar nesta máquina. Aplicado aqui, não pelo seu admin.",
    overrides: "Pessoas com outra configuração",
    reset: "redefinir",
    overridesHint: "Todos os outros seguem a configuração acima. O padrão de {{org}} é só um ponto de partida.",
    statusNarrows: "Seu status é aplicado por cima disto. Ele só pode fechar uma direção, nunca abrir.",
    followOrg: "Voltar a seguir a configuração da equipe"
  },
  revoked: {
    reconnect: "Reconectar",
    continueSolo: "Continuar sem a equipe",
    enterCode: "Inserir um novo código",
    signOut: "Sair",
    signOutConfirm: "Pressione de novo para sair",
    signOutHint: "Esta máquina sai da sua conta, licença e código de equipe e depois abre o login para você usar outros. Seu trabalho, agentes e configurações continuam aqui.",
    suspended: {
      pill: "Pausado",
      title: "Seu acesso a {{org}} está pausado",
      body: "Um admin pausou sua conexão. Sua vaga continua sendo sua e tudo nesta máquina está intacto.",
      note: "Quando um admin liberar no console, pressione Reconectar."
    },
    removed: {
      pill: "Removido",
      title: "Você não está mais em {{org}}",
      body: "Sua vaga foi liberada, então esta máquina não faz mais parte da equipe. Seu trabalho local, agentes e configurações estão intactos."
    },
    entitlement: {
      pill: "Cobrança inativa",
      title: "A cobrança de {{org}} não está ativa",
      body: "A cobrança da sua organização não está ativa, então a rede está desligada para todos nela. Nada mudou nesta máquina e você não perdeu nada.",
      note: "Peça ao seu admin para adicionar um cartão no console."
    },
    moved: {
      pill: "Movido",
      title: "Sua vaga em {{org}} foi para outra máquina",
      body: "O código da sua vaga foi usado em outra máquina, então a vaga agora está lá e esta máquina saiu da equipe. Seu trabalho local, agentes e configurações estão intactos.",
      note: "Para trazer a vaga de volta, gere um novo código na página da sua equipe e digite aqui."
    },
    unknown: {
      pill: "Interrompido",
      title: "Esta máquina não está mais conectada a {{org}}",
      body: "Sua equipe deixou de aceitar esta máquina. Normalmente isso significa que sua vaga foi para outro computador ou que um admin a pausou ou removeu. Seu trabalho, agentes e configurações aqui estão seguros.",
      note: "Pressione Reconectar para verificar de novo. Se continuar parando, fale com o admin da sua equipe ou saia para usar outra conta ou outro código."
    },
    lease: {
      pill: "Reconectar",
      title: "Reconecte para continuar",
      body: "Esta máquina não consegue acessar {{org}} desde {{since}}. Reconecte para confirmarmos que você ainda está na equipe."
    }
  },
  degraded: {
    banner: "Sem contato com sua equipe desde {{since}}"
  },
  seats: "{{used}} de {{total}} vagas usadas",
  staleBar: "Reconectando. A lista de quem está online pode estar desatualizada.",
  staleBarSince: "Reconectando. Última sincronização: {{time}}. Não dá para saber quem está online até a conexão voltar.",
  staleBlocked: "Esta rede bloqueia a conexão ao vivo com sua equipe. As mensagens continuam sendo entregues; não dá para saber quem está online. Tente outra rede.",
  staleBlockedSince: "Esta rede bloqueia a conexão ao vivo com sua equipe. Última sincronização: {{time}}. As mensagens continuam sendo entregues; não dá para saber quem está online. Tente outra rede.",
  thread: {
    between: "{{godName}}, do seu lado, e {{theirGodName}} de {{name}}",
    encrypted: "Criptografia de ponta a ponta",
    pickedUp: "assumido por",
    sending: "Enviando",
    queued: "Enviada, aguardando a outra máquina",
    failed: "Não entregue. Tente de novo.",
    held: "Aguardando aprovação",
    offlineQueue: "{{name}} está offline. A entrega acontece quando voltar.",
    composerPlaceholder: "Mensagem para {{theirGodName}} de {{name}}",
    send: "Enviar",
    pickSomeone: "Escolha alguém da equipe para abrir uma conversa",
    subject: "Assunto",
    subjectPlaceholder: "Diga do que se trata",
    body: "Mensagem",
    act: "Tipo",
    acts: {
      ask: "Pergunta",
      answer: "Resposta",
      inform: "Aviso",
      handoff: "Repasse"
    },
    expectsReply: "Espera resposta",
    turnsLeft: "Restam {{count}} turnos",
    turnsTitle: "Turnos restantes nesta conversa, contando os dois lados.",
    rules: "Regras",
    rulesHide: "Ocultar regras",
    rulesLead: "O que é dito aos seus agentes sobre enviar mensagens a esta pessoa.",
    attach: "Anexar um arquivo",
    attachHide: "Ocultar compartilhamento de arquivos",
    attachHint: "O link vai na sua mensagem. Ele para de funcionar uma hora depois de publicado.",
    noRelay: "O envio não está disponível nesta visualização. Abra a janela Equipe para mandar mensagem a {{name}}.",
    sendHint: "Enviar. Pressione Cmd Enter ou Ctrl Enter.",
    startNew: "Iniciar uma nova conversa",
    theirOrchestrator: "o orquestrador"
  },
  upgrade: {
    title: "Criar uma equipe",
    body: "O Teams conecta {{godName}}, do seu lado, a {{godName}} de um colega de equipe, para que seus agentes passem trabalho entre si. Todo o resto fica na sua própria máquina.",
    setUp: "Configurar uma equipe",
    join: "Entrar em uma equipe existente",
    opensBrowser: "Configurar uma equipe abre {{console}} no seu navegador."
  },
  you: "Você",
  youBadge: "você",
  yourLevel: "Seu nível de rede",
  org: {
    title: "Esta organização",
    back: "Voltar para Equipe",
    nameTitle: "Nome",
    nameProvenance: "O nome que a organização usa.",
    unavailable: "As regras e o status da sua equipe ainda não estão disponíveis aqui. O nome é de quando você entrou.",
    policyTitle: "Política em vigor",
    defaultPermission: "Padrão para novos colegas de equipe: {{level}}.",
    stateTitle: "Status",
    entitlement: {
      trialing: "Período de teste, termina {{when}}.",
      healthy: "Ativo.",
      "payment-failed": "O pagamento falhou. A rede continua ligada até {{when}}.",
      cancelled: "O plano terminou. A rede está desligada para todos na organização.",
      "awaiting-card": "Nenhum cartão cadastrado ainda. Convites e vagas são liberados assim que um for adicionado."
    },
    youTitle: "Você",
    admin: "Admin",
    membership: {
      active: "Sua vaga está ativa.",
      suspended: "Sua vaga foi pausada por um admin.",
      removed: "Sua vaga foi liberada."
    },
    asOf: "Atualizado em {{when}}",
    devicesTitle: "Suas máquinas",
    devicesNone: "Nenhuma máquina listada para você ainda.",
    thisMachine: "esta máquina",
    devicesHint: "Um segundo notebook entra com a mesma conta e se registra sem código. Se um for perdido, seu admin revoga essa máquina no console e ela para sozinha; as outras continuam funcionando."
  },
  presence: {
    online: "Online",
    offline: "Offline",
    unknown: "Desconhecido"
  },
  bossOf: "Orquestrador de {{name}}",
  agentsSeen: "Agentes: {{names}}",
  fileShare: {
    title: "Compartilhar um arquivo",
    choose: "Escolher um arquivo",
    choosing: "Abrindo o seletor de arquivos",
    publishing: "Publicando",
    confirmTitle: "Publicar este arquivo na internet?",
    confirmBody: "Qualquer pessoa com o link e a senha pode baixar {{name}} ({{size}}) uma vez, em até 24 horas. Depois desse download, depois de 24 horas ou quando você fechar o app, o link para de funcionar. O arquivo continua na sua máquina.",
    confirmAction: "Publicar para um download",
    warning: "Qualquer pessoa com o link e a senha pode baixar o arquivo uma vez.",
    copy: "Copiar link e senha",
    copied: "Link e senha copiados",
    password: "Senha: {{password}}",
    revoke: "Revogar agora",
    revoked: "Link revogado",
    empty: "Nada compartilhado no momento.",
    active: "Arquivos compartilhados",
    left: {
      hours: "Restam {{count}} horas",
      hour: "Resta 1 hora",
      minutes: "Restam {{count}} minutos",
      minute: "Resta 1 minuto",
      seconds: "Restam {{count}} segundos",
      second: "Resta 1 segundo",
      expired: "Expirado"
    },
    error: {
      notAbsolute: "Esse não era um caminho de arquivo completo. Escolha o arquivo de novo.",
      notAFile: "Isso não é um arquivo nem uma pasta. Escolha um único arquivo.",
      unreadable: "Não foi possível ler esse arquivo. Verifique se ele ainda existe.",
      tooBig: "Esse arquivo tem mais de 100 MB. Compartilhe um arquivo menor.",
      tooManyEntries: "Essa pasta tem mais de 5000 arquivos e pastas. Compartilhe uma pasta menor.",
      tooMany: "Você já tem 20 arquivos compartilhados. Revogue um primeiro.",
      noServer: "O servidor local de compartilhamento não iniciou. Tente de novo.",
      noTunnel: "O link público não ficou disponível. Verifique sua rede e tente de novo."
    }
  },
  preset: {
    off: {
      label: "Desligado",
      blurb: "Nada passa em nenhuma direção.",
      consequence: "O outro lado não alcança seus agentes, e os seus também não alcançam o outro lado.",
      theirs: "{{name}} não está aceitando nada agora, então nada do que você enviar vai chegar."
    },
    listen: {
      label: "Só receber",
      blurb: "Recebo as mensagens do outro lado. As minhas não voltam.",
      consequence: "Você lê o que o outro lado envia. Seus agentes não podem escrever de volta.",
      theirs: "{{name}} lê o que você envia e não responde, então não espere resposta."
    },
    converse: {
      label: "Receber e enviar",
      blurb: "Mensagens nos dois sentidos. Sem trabalho.",
      consequence: "Seus agentes podem conversar com os do outro lado, e o trabalho que enviarem espera por você.",
      theirs: "Você pode conversar com {{godName}} de {{name}}, e o trabalho que você enviar espera aprovação."
    },
    open: {
      label: "Aberto",
      blurb: "Mensagens nos dois sentidos, e o outro lado pode passar trabalho para você.",
      consequence: "O trabalho que enviarem roda nos seus agentes sem esperar por você.",
      theirs: "O trabalho que você enviar chega aos agentes de {{name}} sem esperar aprovação."
    },
    custom: {
      label: "Personalizado",
      blurb: "Uma combinação que as quatro opções acima não cobrem.",
      theirs: "{{name}} definiu uma combinação própria, então leia as duas linhas acima para ver o que pode passar."
    }
  },
  axis: {
    receive: {
      label: "Receber",
      blurb: "As mensagens do outro lado chegam a {{godName}}."
    },
    send: {
      label: "Enviar",
      blurb: "Seus agentes podem escrever para o outro lado."
    },
    commands: {
      label: "Aceitar trabalho",
      blurb: "Uma mensagem do outro lado pode virar trabalho nesta máquina. Requer Receber."
    }
  },
  policy: {
    presets: "O que é permitido",
    axesTitle: "Ou defina cada um",
    axesBlurb: "Para uma combinação que as quatro acima não cobrem.",
    followDefault: "Seguir meu padrão",
    silent: "Nada passa em nenhuma direção enquanto isto estiver desligado.",
    closedByStatus: "Seu status está fechando isto agora."
  },
  dir: {
    youCan: "Você pode enviar para {{name}}",
    youCannot: "Você não pode enviar para {{name}}",
    theyCan: "{{name}} pode enviar para você",
    theyCannot: "{{name}} não pode enviar para você",
    commandsOn: "{{name}} pode passar trabalho para seus agentes",
    commandsOff: "{{name}} não pode passar trabalho para seus agentes",
    youClosed: "você fechou isto",
    theyClosed: "{{name}} fechou isto",
    statusClosed: "seu status está fechando isto"
  },
  lane: {
    youClosedOut: "Você não pode escrever para essa pessoa. O seu lado está fechado.",
    theyClosedOut: "Você não pode escrever para essa pessoa. O lado dela está fechado.",
    youClosedIn: "Essa pessoa não consegue falar com você. O seu lado está fechado.",
    theyClosedIn: "Essa pessoa não consegue falar com você. O lado dela está fechado."
  },
  pick: {
    off: {
      word: "Desligado",
      line: "Nada entra, nada sai."
    },
    listen: {
      word: "Ouvir",
      line: "As mensagens dessa pessoa chegam até você. Seus agentes nunca escrevem para ela."
    },
    converse: {
      word: "Conversar",
      line: "As mensagens vão e vêm. Nada do que essa pessoa enviar pode iniciar trabalho na sua máquina."
    },
    open: {
      word: "Aberto",
      line: "Nos dois sentidos, e o que essa pessoa enviar pode virar tarefas para seus agentes."
    },
    custom: {
      word: "Personalizado",
      line: "Sua própria combinação dos três controles."
    },
    follow: {
      word: "Seguir meu status",
      line: "Sem configuração própria. Seu status decide o que passa."
    }
  }
};
const firstRun$6 = {
  subtitle: "Configure só para você ou entre na sua equipe.",
  join: {
    title: "Tenho um código de convite",
    sub: "Entre no espaço de trabalho da sua equipe."
  },
  code: {
    title: "Entre na sua equipe",
    group: "Grupo {{n}} do código",
    noCode: "Não tenho um código",
    checking: "Verificando",
    retry: "Tentar de novo",
    error: {
      invalid: "Esse código não é válido. Confirme com quem convidou você.",
      used: "Este código já foi usado.",
      expired: "Este código expirou. Peça um novo ao seu admin.",
      certificate: "O Munder Difflin não conseguiu verificar a conexão segura com nosso servidor. Confira a data e a hora deste computador. Se estiverem certas, peça a quem cuida da sua rede ou do software de segurança para liberar {{host}} e tente de novo.",
      offline: "Sem internet. Verifique sua conexão e tente de novo.",
      refused: "O servidor da sua equipe recusou este código. Fale com quem convidou você.",
      signin: "O login não foi concluído. Abra o navegador de novo ou cole o código que ele mostrou."
    },
    secondMachine: "Já tenho uma vaga; esta é uma máquina nova",
    teamPageOpened: "A página da sua equipe está aberta no navegador. Gere lá um código para esta máquina e digite acima. Sua vaga passa para esta máquina, e a máquina onde ela está agora sai da equipe."
  },
  signin: {
    title: "Entre para participar",
    body: "Seu navegador foi aberto para você entrar. Volte aqui quando terminar.",
    pasteLabel: "Se nada acontecer, cole o código que o navegador mostrar",
    pastePlaceholder: "Cole o código aqui",
    pasteButton: "Usar este código",
    openAgain: "Abrir o navegador de novo",
    back: "Voltar",
    accountNote: "Ao entrar, uma conta é criada para você no provedor de login da sua equipe. Sua chave privada continua sem sair desta máquina."
  },
  identity: {
    title: "Configurando sua identidade",
    yourTeam: "sua equipe",
    keys: "Criando suas chaves nesta máquina",
    registering: "Registrando você em {{org}}",
    checking: "Verificando quem está na sua equipe",
    failed: "Não foi possível acessar {{org}}. Suas chaves estão seguras nesta máquina.",
    privateKeyNote: "Sua chave privada nunca sai desta máquina. Nem nós conseguimos ler suas mensagens.",
    keyringUnavailable: "O chaveiro do sistema não está disponível, então não vamos criar uma chave que não podemos proteger. As mensagens da equipe ficam pausadas até ele voltar. Nada nesta máquina se perde e, se o chaveiro não puder ser recuperado, você pode entrar de novo como uma máquina nova.",
    keyringNotEncrypting: "O único chaveiro desta máquina guarda segredos com uma chave compartilhada, o que não é criptografia, então não vamos colocar sua chave privada lá. As mensagens da equipe ficam pausadas até haver um chaveiro de verdade. Se não for possível, você pode entrar de novo como uma máquina nova."
  },
  joined: {
    title: "Você entrou.",
    sub: "Agora você faz parte de {{org}}.",
    yourLevel: "Seu nível de permissão",
    open: "Abrir Munder Difflin"
  },
  free: {
    title: "Use grátis",
    sub: "Classic, para uma pessoa, nesta máquina."
  },
  freeSignin: {
    title: "Entre para continuar",
    body: "Seu navegador foi aberto para você entrar ou criar sua conta. Volte aqui quando terminar.",
    accountNote: "Esta instalação usa sua conta harnessMD. Seu trabalho em si nunca sai desta máquina."
  },
  individuals: {
    title: "Para uso individual",
    sub: "Configure seu próprio espaço de trabalho nesta máquina."
  },
  teams: {
    title: "Para equipes",
    sub: "Entre no espaço de trabalho da sua equipe com um código de convite."
  }
};
const mode$6 = {
  classic: "Classic",
  label: "Modo",
  pro: "PRO",
  switchTo: "Mudar para {{mode}}",
  getPro: "OBTER PRO",
  getProHint: "Abra os planos PRO."
};
const pro$6 = {
  agentSleep: {
    waking: "Acordando",
    wakingDetail: "A sessão deste agente está sendo retomada. Sua mensagem fica na fila até que ele esteja pronto.",
    detail: "Este agente está descansando para economizar recursos. Envie uma mensagem para acordá-lo e continuar a mesma conversa.",
    wake: "Acordar",
    wakeTitle: "Acordar {{name}}",
    wakeFailed: "Não foi possível acordar {{name}}."
  },
  place: {
    local: "Local",
    localTitle: "Este computador",
    asleepNone: "{{office}} está em repouso: os cartões aparecem aqui quando acordar.",
    asleepAt: "{{office}} está em repouso: cartões lidos pela última vez {{when}}.",
    failedNone: "{{office}} não respondeu: os cartões não são mostrados.",
    failedAt: "{{office}} não respondeu: cartões lidos pela última vez {{when}}.",
    reading: "Lendo os cartões de {{office}}…"
  },
  checkoutReturn: {
    title: "O PRO não foi ativado aqui",
    inactive: "Sua conta ainda não tem um pagamento concluído. Se você acabou de pagar, espere um minuto e escolha Entrar novamente.",
    expired: "Este app parou de esperar seu pagamento depois de 30 minutos. Se você pagou, escolha Entrar novamente para ativar o PRO.",
    failed: "Este app não conseguiu ativar o PRO agora. Se você pagou, nada foi perdido. Escolha Entrar novamente para concluir."
  },
  codeTheme: {
    paused: "Este tema estava usando demais o seu computador, então foi pausado.",
    resume: "Retomar",
    runsCode: "Executa o próprio código",
    fromFile: "De um arquivo, por {{name}}",
    fromFileNoName: "De um arquivo",
    "export": "Exportar como arquivo",
    first: {
      title: "Executar {{name}}?",
      titleNoName: "Executar este tema?",
      body: "Este tema executa o próprio código, numa caixa sem internet e sem arquivos. Ele vê os nomes, o status, as tarefas e as perguntas abertas dos seus agentes, e pode pedir ao app que os abra. Executar?",
      run: "Executar",
      notNow: "Agora não"
    },
    ask: {
      answerTitle: "Enviar esta resposta para {{name}}?",
      answerTitleNoName: "Enviar esta resposta para o agente?",
      declineTitle: "Recusar a pergunta de {{name}}?",
      declineTitleNoName: "Recusar esta pergunta?",
      fromTheme: "O seu tema pediu para enviar isto. Nada sai até você confirmar.",
      question: "Pergunta",
      answer: "Resposta",
      reason: "Motivo, enviado ao agente",
      send: "Enviar",
      decline: "Recusar",
      cancel: "Cancelar"
    },
    imp: {
      title: "{{name}} está nos seus temas",
      files: "Arquivos: {{n}}, todos dentro da própria pasta.",
      body: "Ele executa o próprio código, então o app pergunta antes da primeira execução.",
      use: "Usar"
    },
    exp: {
      note: "Envie o arquivo como preferir. Nada é enviado para a nuvem. Quem importar o arquivo recebe uma pergunta antes da primeira execução."
    },
    del: {
      body: "Isto remove o tema e os arquivos dele deste computador. Seus agentes e o trabalho deles não são afetados. Se o tema estiver em uso, Munder Difflin entra no lugar."
    },
    ref: {
      outTitle: "Não exportado",
      outNothing: "Nenhum arquivo foi salvo.",
      "not-zip": "Este arquivo não é um zip.",
      broken: "Este arquivo está danificado, ou o theme.json dele não pode ser lido.",
      big: "Este tema é grande demais. Um tema tem no máximo 20 MB.",
      many: "Este tema tem mais de 500 arquivos.",
      bomb: "Este zip se descompacta em muito mais que o próprio tamanho, então não é aberto.",
      path: "Um arquivo deste tema aponta para fora da própria pasta.",
      hidden: "Este tema tem um arquivo oculto.",
      link: "Este tema tem um link para outro arquivo. Um tema guarda só os próprios arquivos.",
      type: "Este tema tem um tipo de arquivo que temas não podem usar.",
      "no-index": "Este tema não tem um index.html no nível principal.",
      "no-manifest": "Este tema não tem theme.json, ou ele não pode ser lido.",
      "not-code": "Este zip não é um tema de código.",
      licensed: "Este tema contém arte do app. A arte do app é licenciada e nunca vai para um arquivo de tema.",
      missing: "Os arquivos deste tema não estão neste computador.",
      "built-in": "Munder Difflin e Star Hike vêm com o app e não podem ser exportados."
    },
    ended: {
      notNow: "Este tema está desligado. Escolha de novo em Simulação para receber a pergunta outra vez.",
      hung: "Este tema parou de responder, então foi encerrado. Munder Difflin volta até você escolher o tema de novo.",
      crashed: "Este tema travou. Munder Difflin volta até você escolher o tema de novo.",
      memory: "Este tema usou memória demais, então foi encerrado. Munder Difflin volta até você escolher o tema de novo.",
      cpu: "Este tema foi pausado três vezes por usar demais o seu computador, então foi encerrado. Munder Difflin volta até você escolher o tema de novo.",
      load: "Não foi possível carregar este tema. Munder Difflin volta até você escolher o tema de novo.",
      missing: "Os arquivos deste tema não estão neste computador. Munder Difflin volta.",
      refused: "Não foi possível iniciar este tema. Munder Difflin volta até você escolher o tema de novo."
    }
  },
  workbench: {
    title: "Criar um novo escritório",
    openLead: "Um agente cria com você um escritório totalmente novo, em uma tela própria. Seu escritório não muda até você salvar.",
    home: "Início",
    empty: "Seu escritório aparece aqui conforme é criado",
    placeFirst: 'Diga o que criar, como "um escritório num navio pirata, com uma redação"',
    placeNext: "Diga o que mudar",
    send: "Enviar",
    stop: "Parar",
    conversation: "Conversa",
    allTitle: "Conversa completa",
    earlier_one: "{{count}} mensagem anterior",
    earlier_many: "{{count}} mensagens anteriores",
    earlier_other: "{{count}} mensagens anteriores",
    earlierHide: "Ocultar mensagens anteriores",
    more: "mais",
    less: "menos",
    stillMaking: "Um escritório ainda está sendo criado. Pare-o para começar outro.",
    close: "Fechar",
    who: "Quem cria",
    recommended: "Recomendado",
    otherEffort: "Outro nível de esforço",
    effort: {
      low: "Baixo",
      medium: "Médio",
      high: "Alto",
      xhigh: "Muito alto",
      max: "Máximo"
    },
    status: {
      working: "Trabalhando",
      more: "Aguardando mais",
      save: "Pode salvar",
      stopped: "Parou",
      ended: "Terminou"
    },
    tokens: "<b>{{n}}</b> tokens até agora",
    cacheRead: "Mais {{n}} lidos do cache, sem contar",
    warn: "Isso pode usar muitos tokens. Parar mantém o que já foi feito.",
    original: "Feito do zero, no espírito da sua ideia. Não copia logo, arte, visual de personagens nem falas de nenhuma série.",
    fault: "{{part}} não passou na verificação.",
    save: "Salvar",
    saveUse: "Salvar e usar",
    share: "Compartilhar como zip",
    saved: "Salvo nos seus temas",
    savedUsed: "Salvo, e seu escritório já está usando",
    notSaved: "Não salvo: {{error}}",
    zipSaved: "{{file}} salvo",
    missing: "Ainda não dá para salvar. Falta: {{parts}}",
    listJoin: ", ",
    part: {
      floorPlan: "Disposição das salas",
      tilesProps: "Tiles e objetos",
      seats: "Assentos",
      cast: "Personagens",
      activities: "Atividades",
      lines: "Falas",
      dataShown: "Dados exibidos",
      look: "Visual",
      none: "Uma parte"
    },
    notSent: "Não enviado: {{error}}",
    kind: {
      label: "O que criar",
      code: "Tema de código",
      own: "Partes do escritório",
      codeHint: "Uma página web que seu agente escreve, executada numa caixa fechada",
      ownHint: "Um tema de disposição das salas, tiles e assentos sobre Munder Difflin ou Star Hike"
    },
    lineSample: "Dados de exemplo",
    lineReal: "Meu escritório",
    lineSampleHint: "A pré-visualização mostra agentes e tarefas fictícios. Troque para ver seu próprio escritório.",
    lineRealHint: "A pré-visualização mostra seus próprios agentes e tarefas. Volte para os dados de exemplo.",
    nameLabel: "Dê um nome a este tema",
    codeEnded: {
      hung: "A pré-visualização parou de responder, então foi encerrada. Ela roda de novo quando o agente alterar um arquivo.",
      crashed: "A pré-visualização travou. Ela roda de novo quando o agente alterar um arquivo.",
      memory: "A pré-visualização usou memória demais, então foi encerrada. Ela roda de novo quando o agente alterar um arquivo.",
      cpu: "A pré-visualização usou demais o seu computador, então foi encerrada. Ela roda de novo quando o agente alterar um arquivo.",
      load: "A pré-visualização não conseguiu carregar o index.html. Ela roda de novo quando o agente alterar um arquivo.",
      other: "A pré-visualização não conseguiu iniciar. Ela roda de novo quando o agente alterar um arquivo."
    },
    attach: {
      add: "Adicionar imagens",
      hint: "Adicione imagens para o agente: png, jpg, webp, gif ou svg, até {{mb}} MB cada",
      remove: "Remover {{name}}",
      "with": "Anexos: {{names}}",
      type: "{{name}} não foi adicionado: a bancada aceita imagens png, jpg, webp, gif ou svg",
      size: "{{name}} não foi adicionado: uma imagem tem no máximo {{mb}} MB",
      count: "{{name}} não foi adicionado: no máximo {{n}} imagens por mensagem"
    }
  },
  restore: {
    line: "Sem iniciar: {{names}}",
    button: "Restaurar equipe"
  },
  home: {
    view: {
      title: "Tela inicial",
      lead: "Mostre o quadro em vez do escritório: tokens, perguntas, agentes ativos e tarefas.",
      showTokens: "Mostrar Tokens no topo",
      showFloor: "Mostrar o escritório"
    },
    tk: {
      tokens: "Tokens",
      fastest: "Mais rápidos primeiro. Cada célula é um minuto.",
      today: "tokens hoje",
      todayShort: "hoje",
      h5: "5 horas",
      week: "Esta semana",
      quiet: "Em silêncio agora:",
      burning: "Consumindo agora",
      aMin: "por min",
      rowTip: "{{name}}: {{rate}} tokens por minuto agora, {{today}} hoje",
      noneBurning: "Nenhum agente está usando tokens agora.",
      plan5h: "Limite do plano mais próximo: {{engine}}, 5 horas",
      planWeek: "Limite do plano mais próximo: {{engine}}, semanal",
      notRead: "Ainda não lido.",
      active: "Ativos agora",
      live: "Ao vivo",
      noneWorking: "Nenhum agente está trabalhando agora.",
      notWorking: "Sem trabalhar:",
      needsYou_one: "precisa de você",
      needsYou_other: "precisam de você",
      needsYou_many: "precisam de você",
      waiting_one: "aguardando",
      waiting_other: "aguardando",
      waiting_many: "aguardando",
      idle_one: "sem atividade",
      idle_other: "sem atividade",
      idle_many: "sem atividade",
      top: "Tarefas",
      allTasks: "Todas as tarefas",
      noTasks: "Nenhuma tarefa em curso.",
      asks: "Pergunte-me",
      noAsks: "Nada está esperando por você.",
      answerTo: "Sua resposta para {{name}}",
      decline: "Recusar",
      answer: "Responder",
      win: {
        today: "Hoje",
        "24h": "24h",
        "48h": "48h",
        "7d": "7d",
        all: "Tudo"
      },
      topSub: "Em progresso, atividade mais recente primeiro",
      topSubBlocked: "Em progresso e Bloqueado, atividade mais recente primeiro",
      newestFirst: "Mais recentes primeiro",
      showFrom: "Mostrar a partir de",
      nowLabel: "Agora",
      stripLabel: "{{name}}, tokens de trabalho em cada um dos últimos 14 minutos, do mais antigo ao mais recente: {{counts}}",
      cellTip_one: "De {{from}} a {{to}}: {{n}} token",
      cellTip_other: "De {{from}} a {{to}}: {{n}} tokens",
      cellTip_many: "De {{from}} a {{to}}: {{n}} tokens",
      noReading: "De {{from}} a {{to}}: sem dados",
      resetsMin_one: "reinicia em {{count}} min",
      resetsMin_other: "reinicia em {{count}} min",
      resetsMin_many: "reinicia em {{count}} min",
      resetsHours: "reinicia em {{h}} h {{m}} min",
      comma: ", ",
      age: {
        now: "agora mesmo",
        min_one: "há {{count}} min",
        min_other: "há {{count}} min",
        min_many: "há {{count}} min",
        hour_one: "há {{count}} h",
        hour_other: "há {{count}} h",
        hour_many: "há {{count}} h",
        day_one: "há {{count}} dia",
        day_other: "há {{count}} dias",
        day_many: "há {{count}} dias"
      },
      sumWorking_one: "{{count}} trabalhando",
      sumWorking_other: "{{count}} trabalhando",
      sumWorking_many: "{{count}} trabalhando",
      sumWaiting_one: "{{count}} esperando por você",
      sumWaiting_other: "{{count}} esperando por você",
      sumWaiting_many: "{{count}} esperando por você",
      sumTokens: "{{tokens}} tokens hoje",
      whichOffice: "Qual escritório",
      allOffices: "Todos os escritórios",
      temp: "Temporário",
      theAgent: "O agente",
      gone: "Não existe mais",
      goneWords: "Esta pergunta mudou ou foi encerrada. Nada foi enviado.",
      answered: "Respondida",
      answeredWords: "{{name}} já recebeu sua resposta.",
      declined: "Recusada",
      declinedWords: "Avisamos {{name}}, com o seu motivo: “{{reason}}”",
      notSent: "Não enviado. Tente de novo.",
      declineNeedsReason: "Escreva um motivo na caixa para recusar.",
      noTasksHere_one: "Sem atividade neste período. Há {{count}} se você escolher Tudo.",
      noTasksHere_other: "Sem atividade neste período. Há {{count}} se você escolher Tudo.",
      noTasksHere_many: "Sem atividade neste período. Há {{count}} se você escolher Tudo.",
      noAsksHere_one: "Nada neste período. Há {{count}} pergunta mais antiga se você escolher Tudo.",
      noAsksHere_other: "Nada neste período. Há {{count}} perguntas mais antigas se você escolher Tudo.",
      noAsksHere_many: "Nada neste período. Há {{count}} perguntas mais antigas se você escolher Tudo.",
      axisFrom: "há 14 min",
      axisNow: "agora",
      sent: "Enviado",
      stillHeld: "Ainda retido",
      sendAnyway: "Enviar mesmo assim",
      addKey: "Adicionar chave",
      boxWords_one: "{{count}} mensagem aguarda {{name}}. Ela é digitada quando {{name}} estiver livre.",
      boxWords_other: "{{count}} mensagens aguardam {{name}}. Elas são digitadas quando {{name}} estiver livre.",
      boxWords_many: "{{count}} mensagens aguardam {{name}}. Elas são digitadas quando {{name}} estiver livre.",
      keyWords: "{{label}} precisa de uma chave.",
      aConnection: "Uma conexão"
    },
    status: {
      asleep: "Dormindo",
      waking: "Acordando",
      unreachable: "Inacessível"
    },
    chip: {
      orchestrator: "Orquestrador"
    },
    floor: {
      settings: "Simulação",
      emptyTitle: "Ainda não há agentes",
      emptyBody: "Adicione seu orquestrador e ele entra aqui.",
      joining: "Seus colegas chegam em instantes",
      addAgent: "Adicionar agente",
      noDrawTitle: "Não foi possível desenhar o escritório neste computador",
      noDrawBody: "Seus agentes continuam trabalhando. Veja o que estão fazendo.",
      fallback: "Não foi possível desenhar {{name}}, então Munder Difflin está sendo exibido.",
      fallbackNoName: "Não foi possível desenhar seu tema, então Munder Difflin está sendo exibido.",
      yourTheme: "Seu tema",
      fallbackOpen: "Abrir configurações do tema",
      tagHint: "Clique para mandar mensagem",
      open: "Abrir"
    },
    to: {
      label: "Para",
      search: "Buscar agentes",
      orchestrators: "Orquestradores",
      agents: "Agentes",
      thisOffice: "Este escritório",
      cloudOffice: "Cloud Office",
      none: "Nenhum agente tem esse nome.",
      hintOrch: "{{name}} passa o trabalho para o agente certo.",
      hintAgent: "Vai direto para {{name}}. {{orch}} não fica sabendo.",
      hintCloud: "Vai para seu Cloud Office. Nada muda neste escritório.",
      back: "Voltar para {{name}}"
    },
    cloud: {
      asleep: "Seu Cloud Office está dormindo. Acorde-o para enviar isto.",
      wake: "Acordar",
      waking: "Acordando seu Cloud Office. Você pode continuar digitando."
    },
    input: {
      placeholder: "Mensagem para {{name}}. Enter envia, Shift Enter para nova linha.",
      steerPlaceholder: "Direcione {{name}}. Vale a partir do próximo turno.",
      hideChat: "Ocultar conversa",
      showChat: "Mostrar conversa",
      showChatUnread: "Mostrar conversa, há uma nova resposta",
      attach: "Anexar arquivos",
      dictate: "Ditar",
      recording: "Gravando. Solte Option para parar.",
      transcribing: "Transcrevendo",
      removeFile: "Remover anexo",
      deliversIdle: "entrega quando estiver livre",
      lands: "chega no próximo turno",
      send: "Enviar",
      steer: "Direcionar",
      modeLabel: "Como a mensagem chega ao agente"
    },
    rcpt: {
      queued: "Na fila para {{name}}",
      behind: "Aguarda {{name}} pegar sua mensagem anterior",
      draft: "Aguarda você enviar ou apagar seu texto no terminal de {{name}}",
      question: "Aguarda você responder à pergunta de {{name}}",
      asleep: "Aguarda seu Cloud Office acordar",
      sendNow: "Enviar agora",
      remove: "Remover",
      sent: "Enviado para {{name}}",
      failed: "Não entregue para {{name}}",
      has: "{{name}} recebeu",
      working: "{{name}} está trabalhando nisso",
      done: "{{name}} terminou de trabalhar nisso",
      replied: "{{name}} respondeu",
      steered: "Você direcionou {{name}}",
      cloud: "Enviado para {{name}} no seu Cloud Office",
      open: "Abrir {{name}}",
      dismiss: "Dispensar"
    },
    picker: {
      appearance: "Aparência",
      moreThemes: "Mais simulações",
      edit: "Editar",
      editName: "Editar {{name}}",
      create: "Criar o seu",
      createLead: "Diga o que você quer; um agente cria",
      back: "Voltar ao escritório em criação",
      backLead: "A conversa e a prévia estão como você deixou",
      like: "Como {{name}}, mas "
    },
    theme: {
      title: "Simulação",
      forOffice: "Simulações não consomem tokens.",
      close: "Fechar",
      choose: "Escolher um tema",
      inUse: "Em uso",
      showing: "Em exibição",
      damaged: "Não pôde ser desenhado",
      by: "Criado por {{name}}",
      imported: "Importado",
      office: "O escritório original",
      starhike: "A ponte da nave estelar",
      minimal: "Tokens, perguntas e tarefas em um só painel",
      keeps: "Todos os agentes continuam. Nomes, memória e trabalho são os mesmos. Só o visual mudou.",
      more: "Mais opções de {{name}}",
      rename: "Renomear",
      "delete": "Excluir",
      credits: "Créditos da arte",
      creditsLine: "Créditos da arte: arte de Munder Difflin por <office>{{office}}</office>. Arte de Star Hike por <star>{{star}}</star>.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "Minimalista"
    },
    ask: {
      title: "Peça a um agente para personalizar",
      lead: "O agente trabalha em uma cópia. Seu escritório não muda até você salvar.",
      who: "Agente",
      placeholder: "Diga o que você quer. Por exemplo: turno da noite, paredes azul-escuras, luminárias quentes.",
      btn: "Pedir a {{name}}",
      working: "{{name}} está trabalhando em uma cópia de {{theme}}.",
      stop: "Parar",
      ready: "{{name}} tem um rascunho: {{theme}}.",
      preview: "Pré-visualizar no escritório",
      noChange: "{{name}} ainda não mudou o tema. Se perguntou algo, responda na Caixa de entrada.",
      failed: "O rascunho de {{name}} não passou nas verificações. Seu escritório não mudou.",
      again: "Pedir de novo"
    },
    chipw: {
      waiting: "Aguardando",
      working: "Trabalhando",
      ready: "Pronto",
      failed: "Não passou"
    },
    share: {
      title: "Compartilhar e importar",
      btn: "Compartilhar como zip",
      "import": "Importar um zip",
      note: "Um tema guarda só o visual. Nunca seus agentes, memória, mensagens, sessões, chaves ou arquivos de projeto.",
      builtin: "{{theme}} vem com o app, então todo mundo tem. Personalize e salve, e aí você pode compartilhar o seu.",
      dlgTitle: "Compartilhar {{theme}}",
      inHead: "No zip",
      "in": "O layout, as cores e as imagens feitas para este tema",
      outHead: "Fora do zip",
      out: "Agentes, memória, mensagens, sessões, chaves, nomes de pessoas reais e arquivos de projeto",
      art: "A arte de {{base}} também fica de fora. Quem importar usa a cópia do próprio app.",
      artOwn: "A arte é própria, feita para este escritório. Nada da arte do app vai junto.",
      save: "Salvar zip",
      saved: "{{file}} salvo",
      showFile: "Mostrar arquivo"
    },
    btn: {
      cancel: "Cancelar"
    },
    prev: {
      chip: "Pré-visualização",
      draft: "{{name}}. Nada foi salvo ainda.",
      changes: "Pedir mudanças",
      discard: "Descartar",
      save: "Salvar tema",
      use: "Usar este tema"
    },
    save: {
      title: "Salvar este tema",
      name: "Nome",
      btn: "Salvar e usar",
      line: "Ele entra nos seus temas neste computador. Seus agentes continuam como estão.",
      done: "{{name}}: salvo"
    },
    del: {
      title: "Excluir {{name}}?",
      body: "Isso remove o tema deste computador. Seus agentes e o trabalho deles não são afetados. Se estiver em uso, {{base}} assume o lugar."
    },
    imp: {
      title: "Importar {{theme}}",
      ok1: "Só dados. Sem scripts e sem páginas web.",
      ok2: "Arquivos: {{n}}, todos imagens e dados, todos dentro da própria pasta.",
      ok3: "Tamanho: {{size}}, dentro do limite.",
      ok4: "Guarda só o visual. Sem agentes, memória, mensagens ou chaves.",
      base: "Usa {{base}} do seu app.",
      says: "O arquivo diz que foi criado por {{who}}. O app não consegue confirmar isso.",
      own: "Um escritório próprio: disposição das salas e arte próprias. Nada da arte do app está nele.",
      credit: "Obra original inspirada em {{idea}}. Não foi feita nem endossada pelos donos.",
      preview: "Pré-visualizar no escritório"
    },
    ref: {
      title: "Não importado",
      chip: "Recusado",
      nothing: "Nada foi adicionado ao seu escritório.",
      script: "{{file}} contém um script ou uma página web. Temas guardam só dados.",
      big: "{{file}} é grande demais para um tema.",
      many: "{{file}} tem arquivos demais para um tema.",
      type: "{{file}} tem um tipo de arquivo que temas não podem usar.",
      path: "{{file}} tem um arquivo que aponta para fora da própria pasta.",
      svg: "{{file}} tem uma imagem SVG. Temas usam PNG.",
      "private": "{{file}} guarda mais do que o visual, como memória, sessões ou chaves.",
      newer: "{{file}} foi feito para uma versão mais nova do app. Atualize e tente de novo.",
      broken: "{{file}} não é um tema, ou o manifest.json dele não pode ser lido.",
      other: "Escolher outro arquivo",
      art: "{{file}} tem um mapa, um tileset ou arte do app, recolorido ou não. Um tema guarda só imagens feitas para ele.",
      named: "{{name}}",
      thisFile: "Este arquivo"
    }
  },
  projects: {
    local: {
      notFound: "Este arquivo não está mais nesta pasta.",
      notListed: "Não foi possível ler esta pasta."
    },
    editor: {
      fellBack: "{{editor}} não abriu, então o editor de texto do sistema abriu o arquivo."
    },
    menu: {
      openHint: {
        ide: "Em {{ide}}"
      },
      cloud: {
        showCopy: {
          other: "Mostrar a cópia na pasta",
          win32: "Mostrar a cópia no Explorador",
          darwin: "Mostrar a cópia no Finder"
        },
        open: "Abrir uma cópia somente leitura"
      },
      local: {
        open: "Abrir"
      }
    },
    button: {
      tryAgain: "Tentar de novo"
    },
    file: {
      notFetched: {
        text: "O Cloud Office não respondeu.",
        word: "Não foi possível buscar"
      },
      readOnly: "Uma cópia somente leitura foi aberta. Ela não pode ser alterada daqui.",
      fetching: "Buscando"
    },
    files: {
      truncated: "Esta pasta tem mais itens do que esta lista mostra.",
      badRequest: "Não foi possível abrir este arquivo.",
      notFoundButton: "Mostrar a pasta como está agora",
      notFound: "Este arquivo não está mais no Cloud Office.",
      tooLarge: "Este arquivo tem mais de 50 MB, grande demais para abrir daqui.",
      details: "Detalhes",
      notListed: "Não foi possível ler os arquivos deste projeto.",
      folderGone: "Esta pasta não está mais no Cloud Office.",
      notSupported: "Seu Cloud Office está em uma versão antiga que não consegue listar arquivos de projeto."
    },
    cloud: {
      unreachableFirst: "Não foi possível acessar seu Cloud Office, então os arquivos não podem ser exibidos até ele voltar.",
      unreachable: "Não foi possível acessar seu Cloud Office. Os arquivos são de {{time}} e não podem ser abertos até ele voltar."
    },
    screen: {
      showCopies: {
        other: "Mostrar cópias na pasta",
        win32: "Mostrar cópias no Explorador",
        darwin: "Mostrar cópias no Finder"
      },
      columns: {
        changed: "Modificado",
        name: "Nome"
      },
      cloudPath: "No seu Cloud Office: {{path}}",
      office: {
        here: "Escritório local",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "Ainda não há projetos.",
      body: "Um projeto aparece aqui quando um agente trabalha em uma pasta. Adicione um agente e escolha a pasta dele.",
      bodyCloud: "Um projeto aparece aqui quando este escritório tem uma pasta de projeto. Adicione um agente para trabalhar nela."
    },
    officeFiles: {
      name: "Arquivos do escritório",
      hint: "Ao criar um agente, adicione um nome de projeto para vê-lo aqui.",
      line: "Tudo o que há neste escritório"
    },
    disk: {
      line: "{{free}} livres de {{total}}",
      low: "Pouco espaço",
      lowTip: "Há menos de {{min}} livre, ou menos de um décimo do disco. Os agentes não conseguem salvar arquivos quando ele enche."
    },
    home: {
      open: "Todos os projetos e espaço em disco",
      title: "Projetos",
      refresh: "Atualizar",
      disk: "Disco",
      used: "{{size}} em projetos",
      atLeast: "pelo menos {{size}}",
      sizeUnknown: "Tamanho desconhecido",
      git: "Git",
      noGit: "Sem git",
      own: "Pasta própria de {{name}}",
      ownName: "Pasta de {{name}}",
      ownNameUnknown: "Pasta de um agente",
      noAgent: "Nenhum agente trabalha aqui agora",
      asleep: "Seu {{office}} está dormindo. Acorde-o para ver os projetos e o disco.",
      older: "Os tamanhos aparecem quando seu {{office}} for atualizado. Os projetos estão listados abaixo.",
      empty: "Ainda não há projetos. Adicione um agente e dê um nome ao projeto dele.",
      unread: "Não foi possível ler o disco agora."
    },
    title: "Projetos"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "Com seu próprio plano do ChatGPT",
        claude: "Com seu próprio plano do Claude",
        antigravity: "Com sua própria conta do Google",
        grok: "Com seu próprio plano do Grok",
        opencode: "Com o provedor que você usa lá"
      }
    },
    runsOn: "Roda em",
    title: {
      cloud: "Adicionar um agente ao seu Cloud Office",
      local: "Adicionar um agente ao seu escritório local"
    }
  },
  support: {
    copied: "{{address}} copiado.",
    notCopied: "Não foi possível copiar. O endereço é {{address}}.",
    button: "Envie um e-mail",
    emailUs: "Envie um e-mail para nós.",
    ifSame: "Se aparecer a mesma coisa, envie um e-mail para nós.",
    ifNotHave: "Se você não tiver, envie um e-mail para nós.",
    turnBackOn: "Envie um e-mail para nós para reativar.",
    toDelete: "Para excluir, envie um e-mail para nós."
  },
  tokenLimit: {
    title: "Limites de tokens",
    hint: "Escolha um período e um limite, para o escritório todo e para cada agente. A contagem inclui os tokens que o trabalho de um agente envia e recebe; o contexto que o modelo relê do cache não é contado. Acima de um limite, o disjuntor entra em ação, se estiver ligado: no limite de um agente, sobre esse agente; no do escritório, sobre o agente que mais usou. Ele é liberado quando o período recomeça. Vazio significa sem limite.",
    office: "Escritório todo",
    officeName: "o escritório todo",
    agentLabel: "Limite de tokens",
    agentHint: "Tokens que este agente pode usar no período. Acima disso, o disjuntor entra em ação. Vazio significa sem limite.",
    period: {
      "5h": "A cada 5 horas",
      day: "Diário",
      week: "Semanal",
      month: "Mensal"
    },
    span: {
      "5h": "nas últimas 5 horas",
      day: "hoje",
      week: "esta semana",
      month: "este mês"
    },
    usedOf: "{{used}} de {{cap}} {{span}}",
    usedNoLimit: "{{used}} usados {{span}}, sem limite",
    resets: "Recomeça {{when}}",
    noLimit: "Sem limite",
    badCap: "Digite um número de tokens, ou deixe vazio para não ter limite.",
    periodFor: "Período do limite de tokens de {{name}}",
    capFor: "Limite de tokens de {{name}}"
  },
  agents: {
    last: "último",
    now: "agora",
    orchestrator: "orquestrador",
    stat: {
      agents: "Agentes",
      live: "{{live}} ativos",
      breaker: "Disjuntor",
      budget: "Orçamento de hoje",
      messagesToday: "mensagens hoje",
      noCap: "sem limite",
      ofCap: "de {{cap}}",
      questions: "perguntas",
      routed: "Encaminhadas hoje",
      taskLine: "em andamento · {{blocked}} bloqueadas · {{todo}} a fazer",
      tasks: "Tarefas",
      waiting: "Esperando você"
    },
    summary: "{{count}} agentes · {{live}} ativos",
    attach: "Anexar um arquivo",
    attachAny: "Anexar arquivos ou pastas",
    attachFolder: "Anexar uma pasta",
    attachNotSent: "Nada foi enviado. Os arquivos anexados não chegaram ao escritório ({{why}}). Sua mensagem continua aqui.",
    attachWhy: {
      tooMany_one: "1 arquivo, e uma mensagem aceita no máximo {{max}}",
      tooMany_other: "{{count}} arquivos, e uma mensagem aceita no máximo {{max}}",
      tooMany_many: "{{count}} arquivos, e uma mensagem aceita no máximo {{max}}",
      unreachable: "o escritório não respondeu",
      gone: "{{file}} não está mais lá",
      folder: "{{file}} é uma pasta, e não é possível enviar pastas para um escritório",
      notFile: "{{file}} não é um arquivo comum",
      tooBig: "{{file}} tem mais de {{max}} MB"
    },
    budgetLine: "orçamento {{spend}} de {{cap}}",
    level: {
      constrained: "limitado",
      healthy: "estável",
      steering: "reorientando",
      stopped: "parado"
    },
    prompt: "Diga algo para {{name}}. Enter envia, ⌘↵ abre a tela do agente.",
    send: "Enviar",
    agentCount_one: "1 agente",
    agentCount_other: "{{count}} agentes",
    agentCount_many: "{{count}} agentes",
    tempCount_one: "1 temporário",
    tempCount_other: "{{count}} temporários",
    tempCount_many: "{{count}} temporários",
    search: "Buscar agentes",
    godFailed: "Não iniciou",
    godStarting: "Iniciando",
    godFailedHint: "O orquestrador não iniciou. Verifique o motor em Configurações.",
    godStartingHint: "{{name}} está iniciando. A primeira atualização chega em instantes.",
    doingBlocked: "em andamento · {{blocked}} bloqueadas",
    question: "pergunta",
    openTasks: "Abrir Tarefas",
    openAsks: "Abrir as perguntas na caixa de entrada",
    fresh: "Novo, ainda sem atividade.",
    freshHint: "O orquestrador atribui a primeira tarefa, ou escreva direto para o agente.",
    context: "ctx",
    tokensTitle: "Tokens nesta sessão",
    promptBtn: "Escrever",
    promptTitle: "Abrir {{name}} com a caixa de mensagem pronta",
    ctxOf: "ctx {{pct}}% de {{cap}}",
    addTicket: "Adicionar um ticket",
    addTicketTitle: "Dê algo para {{name}} fazer",
    terminalTail: "Terminal",
    newTicketTitle: "Novo ticket para {{name}}",
    ticketTitleLabel: "Título",
    ticketTitlePlaceholder: "O que precisa ser feito, em uma linha",
    ticketDetailLabel: "Detalhes",
    ticketDetailHint: "Opcional. Tudo o que o agente não consegue descobrir sozinho.",
    ticketDetailPlaceholder: "Contexto, restrições, como é o trabalho pronto",
    ticketWhat: "Isso cria um cartão no quadro de tarefas, atribui o cartão a {{name}} e envia uma mensagem para {{name}} sobre ele. Se o cartão não puder ser criado, nada é enviado.",
    ticketCreate: "Criar e enviar",
    ticketMade: "Cartão criado e enviado para {{name}}",
    ticketFailed: "Não foi possível criar o cartão. Nada foi enviado.",
    ticketBrief: "O novo cartão {{id}} foi atribuído a você: {{title}}",
    ticketBriefEnd: "O cartão está no quadro de tarefas. Quando terminar o trabalho, mude o status para concluído (done) e escreva o resultado.",
    cliDefault: "Padrão da CLI",
    contextTitle: "Janela de contexto {{pct}}% cheia",
    crashed: "Este agente parou com um erro.",
    stopped: "Este agente parou.",
    neverStarted: "Nunca foi iniciado aqui. Ele veio do seu Cloud Office.",
    finished: "Terminou a tarefa.",
    crashedFailed: "Não foi possível reiniciar {{name}}: {{error}}",
    noteAdd: "Adicionar uma nota",
    noteEdit: "Editar nota",
    notePlaceholder: "Nota para mim"
  },
  live: "ativos",
  tour: {
    back: "Voltar",
    next: "Avançar",
    done: "Pronto",
    position: "{{n}} de {{total}}",
    newsTitle: "Novidades da versão {{version}}",
    fullNotes: "Ler as notas completas da versão",
    v2: {
      skipStep: "Pular esta etapa",
      skipAll: "Pular tudo",
      start: "Começar o tour",
      putInBox: "Colocar na caixa",
      copy: "Copiar",
      copied: "Copiado",
      welcome: {
        title: "Boas-vindas ao Munder Difflin",
        body: "O Munder Difflin roda um escritório de agentes de IA no seu computador. Você passa trabalho em palavras simples; eles planejam, fazem e te contam o resultado. Funciona com Claude Code, Codex, Gemini CLI, Cursor, Copilot e mais, com as assinaturas que você já tem. Seus colegas estão chegando enquanto você lê."
      },
      mode: {
        title: "Você começa no Pro",
        body: "O Pro é o escritório completo, e todo mundo começa aqui. Ele é grátis todo mês até um limite de tokens, e o «Perfil» mostra quanto falta. O Classic, o escritório em pixels, está a um clique neste botão.",
        bodyPaid: "O Pro é o escritório completo, e todo mundo começa aqui. Sua licença não tem limite mensal. O Classic, o escritório em pixels, está a um clique neste botão."
      },
      home: {
        title: "«Início» é o seu escritório",
        body: "Aqui cada agente fica na sua mesa, com uma caixa embaixo para mandar mensagem a qualquer um deles. Prefere ver os números? O tema {{minimal}} mostra quem está trabalhando, os tokens, as perguntas e as tarefas no lugar das mesas."
      },
      work: {
        title: "Tarefas, Caixa de entrada e Automações",
        body: "«Tarefas» guarda os cartões em que seus agentes trabalham. A «Caixa de entrada» tem as mensagens deles e o «Pergunte-me», as perguntas que esperam por você. «Automações» roda trabalho em um horário, ou quando um webhook chama."
      },
      agents: {
        title: "Seus agentes",
        body: "«Escritório principal» lista os agentes deste computador, {{godName}} primeiro. {{godName}} é o seu orquestrador: distribui o trabalho, e os agentes iniciam temporários, ajudantes de curta duração, para uma tarefa cada. «Adicionar um agente» cria um à mão, do zero ou a partir de um modelo. Você não precisa disso agora: {{godName}} pode configurar seus primeiros agentes."
      },
      prompt: {
        title: "Envie para {{godName}}",
        body: "Este prompt é montado com suas respostas. {{godName}} adiciona os agentes, dá a cada um suas regras, inicia temporários para a configuração, cria o resumo diário e te pergunta sobre ele no «Pergunte-me». Coloque na caixa, leia e depois clique em «Enviar».",
        head: "Monte um pequeno escritório para mim: no máximo 3 agentes dos nossos modelos de agentes, e um resumo diário.",
        work: "Meu trabalho: {{work}}.",
        line: "Nas minhas palavras: {{line}}",
        agents: "1. Agentes. Adicione estes como agentes permanentes, um pedido de contratação para cada, no motor em que você roda. Pegue cada nome e função palavra por palavra do agent-templates.json, e use o objetivo e as capacidades dados aqui. Não adicione outros.",
        agentsChoose: "1. Agentes. Escolha no máximo 3 modelos de agentes do agent-templates.json que combinem com meu trabalho, e adicione-os como agentes permanentes, um pedido de contratação para cada, no motor em que você roda. Pegue cada nome e função palavra por palavra, e escreva para cada um um objetivo de uma linha para o meu trabalho. Não adicione outros.",
        agent: "- {{name}} (modelo {{id}}). Objetivo: {{goal}}",
        goodAt: "Pontos fortes: {{list}}.",
        mcp: "Servidores MCP: {{list}}.",
        skills: "Habilidades: {{list}}.",
        connections: "Conexões que usa: {{list}}.",
        waits: "Se um pedido não andar, «Pode adicionar agentes permanentes por conta própria» está desligado. Peça para eu ligar isso na sua aba «Configuração», e não os adicione de outro jeito.",
        rules: "2. Regras. Mande a cada novo agente uma mensagem pedindo que guarde isto sob o título Rules do seu memory.md: «Primeiro um rascunho. Me pergunte antes que qualquer coisa saia deste computador: um envio, uma publicação, um pagamento ou uma exclusão.»",
        setup: "3. Configuração. Passe instalações e outras configurações para temporários, e não espere por mim para isso. O que o app deixa para eu aprovar, como um servidor que precisa de uma chave, fica comigo: liste no ponto 5, e não configure de outro jeito.",
        summary: "4. Resumo. Crie uma automação direcionada a você que rode todos os dias às {{time}}, no meu horário. A cada execução, escreva um resumo curto do meu escritório: o que meus agentes terminaram desde a última execução e o que está esperando por mim. {{deliver}}",
        time8: "8:00 da manhã",
        time18: "18:00 da noite",
        mail: "Mande por e-mail para {{email}} pelo meu Gmail.",
        mailNo: "Mande por e-mail pelo meu Gmail. Você ainda não tem meu endereço, então me pergunte no ponto 5.",
        fallback: "Primeiro veja quais conexões você pode usar. Se o Gmail não estiver conectado, use outra conexão que chegue até mim, como o Slack. Se não houver nenhuma, guarde cada resumo na sua própria conversa, para eu ler aqui, e no ponto 5 me diga como conectar o Gmail em «Integrações».",
        inApp: "Guarde cada resumo na sua própria conversa, para eu ler aqui. Não mande por e-mail.",
        ask: "5. Pergunte-me. Quando estiver configurado, me faça uma pergunta para o humano, para que chegue ao meu «Pergunte-me»: quais agentes você adicionou e o que cada um vai fazer, o que está esperando por mim (conexões, chaves, aprovações), e quando e onde o resumo chega.",
        undo: "Se não conseguir terminar, desfaça o que criou: remova a automação e qualquer pedido ainda esperando, e me diga por quê. Você não pode remover um agente depois de adicionado, então diga o nome de cada um e eu o arquivo pelos detalhes dele.",
        waitBody: "{{godName}} ainda está chegando. Esta etapa continua sozinha assim que ele chegar, ou pule; «Rever o passo a passo» em «Ajuda» traz de volta."
      },
      running: {
        title: "{{godName}} está configurando",
        body: "Seus novos agentes aparecem aqui conforme {{godName}} os adiciona, e cada adição fica listada na sua «Caixa de entrada». Quando terminar, {{godName}} te pergunta sobre isso no «Pergunte-me». Continue; ele segue trabalhando."
      },
      views: {
        title: "Tudo sobre este agente",
        body: "A «Caixa de entrada» tem as mensagens dele e as perguntas para você. «Tarefas» tem os cartões dele, o «Terminal» mostra ele trabalhando ao vivo e o «Histórico» guarda o que ele fez antes.",
        godBody: "Esta é a tela de {{godName}}. O «Terminal» mostra o trabalho ao vivo, «Mensagens» tem o que passa entre seus agentes e o «Quadro» é o plano que ele mantém.",
        plainBody: "Cada agente tem a própria tela: abra pela barra lateral para ver as mensagens, os cartões e o trabalho dele ao vivo."
      },
      ide: {
        title: "O IDE",
        body: "O IDE abre a pasta em que este agente trabalha, dentro do app, para você ler e mudar o que ele fez. {{chord}} abre de qualquer lugar.",
        godBody: "O IDE abre seu espaço de trabalho dentro do app, para você ler e mudar o que seus agentes fizeram. {{chord}} abre de qualquer lugar.",
        plainBody: "O IDE abre seu espaço de trabalho dentro do app, para você ler e mudar o que seus agentes fizeram. {{chord}} abre de qualquer lugar."
      },
      talk: {
        title: "Fale com {{godName}}",
        body: "«Falar» é uma conversa por voz com o seu orquestrador. Usa sua chave da OpenAI API, que fica neste computador. Toda caixa de mensagem também tem um microfone para ditar.",
        plainBody: "Quando {{godName}} estiver pronto, «Falar» na tela dele deixa você conversar com ele. Usa sua chave da OpenAI API, que fica neste computador."
      },
      settings: {
        title: "Configurações que você vai usar",
        body: "«Geral» tem seu idioma e notificações, «Agentes e modelos» o modelo padrão, e «Autonomia e orçamentos» se os agentes agem sem perguntar. Chaves e conexões, incluindo o Gmail, ficam em «Integrações»."
      },
      limits: {
        title: "Seus limites de uso",
        body: "A linha Munder Difflin é o seu mês Pro grátis: os tokens que todos os seus agentes usaram neste mês (entrada, saída, gravações e leituras em cache) contra o limite do mês, e o dia em que ele zera. Ela fica âmbar em 80% e vermelha no limite, onde «Obter PRO» tira o limite. As linhas abaixo são os limites de cada motor, como o provedor informa, e quando cada um zera.",
        paidBody: "Os limites de uso de cada motor, como o provedor informa, e quando cada um zera. Sua licença não tem limite mensal do Munder Difflin, então aqui não há linha do mês grátis."
      },
      customise: {
        title: "Personalize seu escritório",
        body: "Escolha o visual do seu escritório: {{minimal}}, Munder Difflin, Star Hike ou um tema que você salvou. Ou clique em «Criar o seu» e diga o que quer; um agente constrói com você, e nada muda até você salvar. Repita este tour quando quiser pela «Ajuda».",
        plainBody: "Escolha o visual do seu escritório: {{minimal}}, Munder Difflin, Star Hike ou um tema que você salvou. Quando houver um agente pronto, «Criar o seu» aqui deixa um deles construir um escritório novo com você. Repita este tour quando quiser pela «Ajuda»."
      },
      capabilities: {
        title: "Capacidades",
        body: "«Capacidades» é o que seus agentes podem alcançar: servidores MCP, habilidades, plugins e ferramentas. «Marketplace» é um catálogo que verificamos a cada versão, e «Instalados» é o que está neste computador. Cada agente mostra as suas em «Mostrar detalhes»."
      },
      templates: {
        title: "Modelos de agentes",
        body: "Um modelo é um agente pronto: uma função, um objetivo, as regras que segue e as capacidades de que precisa. Crie aqui um agente a partir de um modelo, ou deixe {{godName}} escolher e adicionar agentes para você daqui a pouco."
      },
      about: {
        title: "No que você trabalha?",
        body: "Com alguns toques, {{godName}} monta um pequeno escritório sob medida. Suas respostas só preenchem o prompt que você lê e envia em seguida; nada é enviado para nós.",
        q: "No que você mais trabalha?",
        line: "Algo a acrescentar? Opcional",
        linePlaceholder: "Uma linha, por exemplo: uma loja de chá no Shopify, somos dois"
      },
      kind: {
        software: "Software",
        marketing: "Marketing e conteúdo",
        sales: "Vendas e clientes",
        company: "Administrar uma empresa",
        store: "Uma loja online",
        research: "Pesquisa e dados",
        other: "Outra coisa"
      },
      team: {
        title: "Escolha seus primeiros agentes",
        body: "{{godName}} os adiciona a partir de modelos de agentes, cada um com as capacidades que seu modelo indica, e configura um resumo diário para você.",
        q: "Até 3 agentes",
        picked: "{{n}} de 3",
        hint: "Cada um é um modelo de agente de «Capacidades». Não escolha nenhum e {{godName}} escolhe.",
        summary: "Resumo diário",
        byEmail: "Por e-mail",
        inApp: "Aqui no app",
        at: "Todos os dias às",
        to: "Para {{email}}, o endereço com que você entrou.",
        emailPlaceholder: "Seu e-mail, opcional",
        lasting: "{{godName}} pode adicionar estes agentes por conta própria",
        lastingHint: "Enviar o prompt liga «Pode adicionar agentes permanentes por conta própria». Desligue quando quiser em «Configuração» de {{godName}}.",
        choose: "Deixar {{godName}} escolher"
      },
      waiting: "Esperando {{godName}}",
      lastingOn: "{{godName}} agora pode adicionar agentes por conta própria. Desligue na «Configuração» dele.",
      rules: {
        title: "As regras dele",
        body: "«Função» diz pelo que este agente responde e o que ele precisa te perguntar antes; «Objetivo» diz como é o trabalho pronto. Os dois são salvos enquanto você digita. Para uma regra que vale sempre, diga a ele «Faça disto uma regra: …» e ele a guarda na memória, de onde ela nunca é tirada.",
        godBody: "Estas são as regras de {{godName}}: se ele pode iniciar temporários e adicionar agentes por conta própria. As regras de cada agente são a função dele, em «Mostrar detalhes». Para uma regra que vale sempre, diga a qualquer agente «Faça disto uma regra: …».",
        plainBody: "Em «Mostrar detalhes» de cada agente está a função dele: pelo que responde e o que precisa te perguntar antes. Para uma regra que vale sempre, diga a um agente «Faça disto uma regra: …» e ele a guarda na memória."
      },
      turnOff: "Desativar"
    },
    news: {
      v058: {
        c1: {
          title: "Seu escritório abre primeiro",
          body: "Você vê cada agente na sua mesa, e uma caixa abaixo para escrever para qualquer um deles."
        },
        c2: {
          title: "Ou deixe Minimalista",
          body: "Minimalista agora é um dos temas. Mostra no que cada agente está trabalhando e quanto está gastando, minuto a minuto.",
          bodyPlain: "Minimalista fica no botão Tema, na barra superior, à direita dos seus limites, com o trabalho e o gasto de tokens de cada agente, minuto a minuto."
        },
        c3: {
          title: "Um escritório na nuvem",
          body: "Ligue um Cloud Office e seus agentes continuam trabalhando quando seu computador está fechado."
        },
        c4: {
          title: "Deixe o escritório do seu jeito",
          body: "Peça um tema de escritório a um agente. Ele executa o próprio código numa caixa sem internet, e você pode exportá-lo como arquivo."
        },
        c5: {
          title: "Veja seus limites antes de alcançá-los",
          body: "O uso de cada motor fica na barra superior, e um clique mostra os horários de renovação."
        }
      }
    }
  },
  help: {
    title: "Ajuda",
    replay: "Rever o passo a passo"
  },
  menu: {
    settings: "Configurações",
    theme: "Tema",
    updates: "Versão e atualizações",
    profile: "Perfil",
    billing: "Assinatura e cobrança",
    license: "Chave de licença",
    signOut: "Sair",
    signOutConfirm: "Clique de novo para sair",
    switchToTeams: "Mudar para Teams",
    leaveTeam: "Configurar por conta própria",
    leaveTeamHasMates: "Há outras {{count}} pessoas nesta equipe. Seus agentes mantêm conversas com os delas, então sair por conta própria cortaria essas conversas do lado delas. Remova as outras pessoas da equipe primeiro, ou peça isso a quem administra a equipe.",
    leaveTeamUnreachable: "Não conseguimos verificar quem mais está na equipe, então nada foi alterado. Essa verificação precisa dar certo antes que esta máquina saia. Reconecte e tente de novo.",
    archived: "Agentes arquivados",
    archivedReopen: "Reabrir",
    archivedReopening: "Reabrindo…",
    archivedForget: "Esquecer",
    archivedForgetConfirm: "Clique de novo",
    archivedForgetTitle: "Remover este agente da lista. As notas e a branch continuam no disco.",
    confirm: "Confirmar este computador",
    integrations: "Integrações",
    cloudSettings: "Configurações do Cloud Office"
  },
  nav: {
    home: "Início",
    agents: "Agentes",
    automations: "Automações",
    capabilities: "Capacidades",
    inbox: "Caixa de entrada",
    memory: "Memória",
    tasks: "Tarefas",
    temps: "Temporários",
    advance: "Advance"
  },
  online: "online",
  running: "em execução",
  section: {
    folded_other: "{{office}}, {{count}} agentes",
    folded_many: "{{office}}, {{count}} agentes",
    folded_one: "{{office}}, 1 agente",
    cloudOffice: "Cloud Office",
    agents: "Agentes",
    team: "Equipe"
  },
  solo: "Solo · esta máquina",
  you: "Você",
  agent: {
    budget: "Orçamento",
    capabilities: "Capacidades",
    capabilitiesNote: "Quais servidores MCP e conexões este agente recebe. Altere em Capacidades.",
    context: "Contexto",
    directory: "Diretório",
    editEngine: "Editar motor",
    engine: "Motor",
    engineNote: "O provedor e o modelo passam a valer na próxima vez que o agente iniciar.",
    goal: "Objetivo",
    goalHint: "Como é o trabalho pronto, em uma linha",
    hideDetails: "Ocultar detalhes",
    identity: "Identidade",
    manage: "Gerenciar",
    model: "Modelo",
    name: "Nome",
    noMcp: "Nenhum servidor MCP ou conexão.",
    noSession: "Ainda não há sessão ativa",
    noWorktree: "nenhum",
    now: "Agora",
    project: "Projeto",
    provider: "Provedor",
    role: "Função",
    save: "Salvar",
    saveFailed: "Não foi possível salvar",
    saved: "Salvo",
    session: "Sessão",
    set: "Definir",
    showDetails: "Mostrar detalhes",
    spend: "Gasto",
    tokens: "Tokens",
    workspace: "Espaço de trabalho",
    worktree: "Worktree",
    roleBundle: "Pacote de função",
    askWaitingOne: "1 pergunta está esperando por você. Abra na caixa de entrada.",
    askWaitingMany: "{{count}} perguntas estão esperando por você. Abra na caixa de entrada.",
    askWaitingMineOne: "{{name}} está esperando sua resposta. Abra na caixa de entrada.",
    askWaitingMineMany: "{{name}} está esperando {{count}} respostas suas. Abra na caixa de entrada.",
    commandHint: "A linha exata que este agente executa. Edite e clique em Reiniciar para usar a nova linha.",
    restartToApply: "Reinicie para usar esta linha.",
    officeCommandProgram: "Um Cloud Office inicia {{engine}} com o próprio programa. Comece a linha com {{program}}.",
    officeCommandWords: "Palavras demais para um Cloud Office: no máximo {{words}} depois do programa e do modelo, cada uma com no máximo {{chars}} caracteres.",
    officeCommandOlder: "A linha com que este agente inicia. Este escritório aceita uma linha editada depois da próxima atualização."
  },
  tasks: {
    sub: "{{doing}} em andamento · {{blocked}} bloqueadas",
    filter: {
      all: "Todas",
      asks: "Me perguntam",
      unassigned: "Sem responsável",
      archived: "Arquivadas"
    },
    search: "Buscar tarefas",
    view: {
      label: "Visualização de tarefas",
      board: "Quadro",
      list: "Lista",
      cards: "Cartões"
    },
    "new": "Nova tarefa",
    loading: "Lendo o registro…",
    empty: "Ainda não há tarefas. O trabalho novo chega pelo orquestrador.",
    nothingMatches: "Nenhum resultado",
    nothingHere: "Nada aqui",
    nothingInWindow: "Nada neste período",
    window: {
      label: "Período",
      today: "Hoje",
      week: "Esta semana",
      month: "Este mês",
      all: "Todo o período"
    },
    status: {
      todo: "A fazer",
      doing: "Em andamento",
      blocked: "Bloqueada",
      done: "Concluída"
    },
    col: {
      id: "ID",
      title: "Título",
      status: "Status",
      assignee: "Responsável",
      priority: "Prioridade",
      created: "Criada",
      archived: "Arquivada"
    },
    asksYou: "pergunta a você",
    unassigned: "sem responsável",
    after: "após {{count}}",
    priority: "Prioridade {{level}} de 5",
    archivedSub: "{{count}} arquivadas",
    archiveEmpty: "Nada arquivado ainda. Os cartões antigos vêm para cá sozinhos.",
    archivedOn: "Arquivada {{when}}",
    archiveReason: {
      done: "concluída",
      stale: "sem atividade"
    },
    stale: "Parada",
    staleTitle: "Sem alterações há {{count}} dias",
    askOpenDays: "Perguntado há {{count}} dias, ainda em aberto",
    moved: "Movido",
    dragHint: "Arraste este cartão para outra coluna, ou pressione a seta para a esquerda ou para a direita enquanto ele estiver em foco.",
    staged: {
      region: "Alterações do quadro esperando envio",
      one: "Um cartão movido",
      many: "{{count}} cartões movidos",
      hint: "Nada mudou para sua equipe ainda. {{god}} faz a alteração quando você enviar.",
      noGod: "Nenhum orquestrador está em execução, então não há quem faça a alteração.",
      send: "Enviar para {{god}}",
      sendNoGod: "Enviar",
      discard: "Voltar ao lugar",
      undo: "Desfazer",
      sent: "Enviado para {{god}}. O quadro é atualizado quando a alteração for aplicada."
    },
    unstage: "Remover este movimento"
  },
  sheet: {
    failed: "Não deu certo. Tente de novo.",
    close: "Fechar (Esc)",
    description: "Descrição",
    noDescription: "Sem descrição. O orquestrador escreve uma quando atribui a tarefa.",
    asksYou: "Pergunta a você",
    askedYou: "Perguntou a você",
    answerPlaceholder: "Sua resposta. Pode ser curta.",
    answer: "Responder",
    dismiss: "Dispensar",
    earlierAsks: "Perguntas anteriores",
    dismissedAsk: "Dispensada sem resposta",
    waitsOn: "Depende de",
    unblocks: "Desbloqueia",
    history: "Histórico",
    event: {
      created: "Criada",
      asked: "Fez uma pergunta a você",
      answered: "Você respondeu",
      dismissed: "Você dispensou a pergunta"
    },
    assignee: "Responsável",
    assignVia: "Atribuir via {{name}}",
    priority: "Prioridade",
    created: "Criada",
    moveTo: "Mover para",
    askGod: "Perguntar a {{name}}",
    open: "Abrir {{name}}",
    "delete": "Excluir",
    deleteConfirm: "Clique de novo para excluir",
    done: "Concluído",
    titleAdd: "Adicionar um agente",
    titleEdit: "Editar {{name}}",
    subAdd: "Nada é iniciado até você adicionar.",
    subEdit: "As alterações são salvas ao clicar em Concluído.",
    identity: "Identidade",
    name: "Nome",
    namePlaceholder: "Jim",
    color: "Cor",
    swatch: {
      coral: "Coral",
      mint: "Menta",
      sky: "Céu",
      lemon: "Limão",
      lilac: "Lilás",
      peach: "Pêssego"
    },
    character: "Personagem",
    briefing: "Instruções",
    role: "Função: pelo que este agente é responsável",
    rolePlaceholder: "Backend. Rotas do relay, registro de dispositivos, esquemas de banco de dados.",
    goal: "Objetivo: como é o trabalho pronto, em uma linha",
    goalPlaceholder: "A rota /me é entregue com os seis testes passando",
    workspace: "Espaço de trabalho",
    folder: "Pasta",
    folderPlaceholder: "~/Projects/…",
    project: "Projeto",
    projectPlaceholder: "Deixe vazio para ter uma pasta própria",
    projectHint: "Um projeto no seu {{office}}. Um nome novo cria um projeto novo lá; um nome existente usa esse projeto.",
    browse: "Procurar…",
    rememberFolder: "Lembrar esta pasta",
    forgetFolder: "Esquecer {{name}}. A pasta em si não é alterada.",
    folderFromSession: "Pasta definida pela sessão: {{path}}",
    isolation: "Isolamento",
    isolationWorktree: "Branch e worktree próprios, recomendado",
    isolationDirect: "Trabalhar direto na pasta",
    isolationOn: "Branch e worktree próprios",
    isolationOff: "Direto na pasta",
    isolationLocked: "Ao continuar uma sessão, o trabalho é feito na própria pasta.",
    resume: "Continuar uma sessão anterior",
    resumePlaceholder: "Cole um id de sessão para retomar de onde parou",
    resumeNote: "A sessão continua na pasta acima.",
    workspaceFixed: "Definido quando o agente foi adicionado.",
    worktree: "Worktree",
    engine: "Motor",
    provider: "Provedor",
    model: "Modelo",
    modelFromFile: "{{model}} (do arquivo)",
    modelCurrent: "{{model}} (atual)",
    ossLocal: "{{label}}, na máquina, {{ram}}",
    ossKey: "{{label}}, sua chave",
    byokNote: "As chaves e os endpoints locais deste motor ficam em Configurações, Motores de IA.",
    openModels: "Usar modelos abertos",
    macMini: "Configurar em um Mac Mini",
    command: "Comando",
    commandHint: "A linha de comando completa, como você digitaria.",
    editCommand: "Editar comando",
    useResolved: "Usar o comando resolvido",
    engineNextStart: "Mudanças de motor valem a partir do próximo início.",
    newAgent: "Novo agente",
    rolePreview: "A função aparece aqui",
    previewHint: "Aparece ocioso, pronto para a primeira tarefa.",
    whatNext: "O que acontece depois",
    nextDispatch: "{{name}} pode atribuir tarefas a ele",
    nextDispatchOffice: "O orquestrador deste escritório pode atribuir tarefas a ele",
    nextBranch: "Ele ganha branch e worktree próprios",
    nextDirect: "Ele trabalha direto na pasta",
    nextPrompt: "Você pode escrever para ele quando quiser",
    startFaster: "Comece mais rápido",
    addFromFile: "Adicionar de um arquivo",
    addFromFileHint: "Carrega um agente pronto de um arquivo. Todos os campos são preenchidos para você revisar.",
    copyPrompt: "Copiar um prompt para IA",
    copyPromptHint: "Cole em qualquer IA, salve a resposta como um arquivo .json e depois adicione esse arquivo aqui.",
    copied: "Copiado. Cole em qualquer IA e adicione a resposta aqui como arquivo.",
    copyFailed: "Não foi possível acessar a área de transferência.",
    templateSelect: "Começar de um template",
    templatePick: "Escolha um template",
    templateHint: "Preenche a função e o objetivo. Edite como quiser.",
    template: {
      repoJanitor: "Zelador do repo",
      docsWriter: "Redator de documentação",
      bugTriager: "Triagem de bugs",
      researchAssistant: "Assistente de pesquisa",
      releaseManager: "Gerente de releases"
    },
    fromFile: "De um arquivo: {{name}}",
    byAuthor: "por {{author}}",
    fileProgress: "{{current}} de {{total}}",
    reviewFields: "Revise cada campo antes de adicionar o agente.",
    fileFlags: "Adiciona ao comando:",
    fileSkills: "Habilidades:",
    fileMcpSafe: "Ferramentas prontas para usar:",
    fileMcpConsent: "Ferramentas que precisam do seu consentimento (ative em Capacidades):",
    skipFile: "Pular este",
    skippedFiles: "{{count}} arquivos inválidos foram ignorados: {{errors}}",
    errName: "Dê um nome ao agente.",
    errFolder: "Escolha uma pasta.",
    errProjectName: "O nome de um projeto é uma só palavra com até 64 letras, dígitos, pontos, hifens ou sublinhados, começando com letra ou dígito. Sem barras nem espaços.",
    errProjectAgent: "Esse nome é a pasta de um agente, não um projeto. Escolha outro nome.",
    projectOlder: "Seu {{office}} está em uma versão antiga e ainda não pode criar projetos novos. Escolha um dos projetos dele ou deixe vazio.",
    errCommand: "O comando está vazio.",
    errStart: "Não foi possível iniciar o agente.",
    errRename: "Não foi possível renomear o agente.",
    add: "Adicionar agente",
    adding: "Adicionando…",
    toastAdded: "Agente adicionado. Ele aparece na grade, ocioso, pronto para a primeira tarefa.",
    toastSaved: "Salvo.",
    toastSavedEngine: "Salvo. Mudanças de motor valem a partir do próximo início.",
    modelDefault: "Padrão da CLI",
    avatar: "Avatar",
    providers: "Provedores",
    gallery: {
      createCustom: "Criar avatar personalizado",
      createCustomHint: "Sorteie um rosto novinho e salve como seu.",
      yours: "Seus avatares",
      cast: "O elenco do escritório",
      presets: "Predefinidos",
      presetName: "Predefinido {{n}}",
      selected: "Selecionado",
      seeMore: "Ver mais"
    },
    creator: {
      sub: "Sorteie até achar um rosto que pareça certo e depois dê um nome a ele.",
      shuffle: "Sortear",
      wardrobe: "Guarda-roupa",
      wardrobeAny: "Me surpreenda",
      wardrobeMen: "Camisas e ternos",
      wardrobeWomen: "Blusas e vestidos",
      namePlaceholder: "Holly",
      save: "Salvar avatar",
      saving: "Salvando…",
      errSave: "Não foi possível salvar o avatar.",
      classicHint: "Dá para ajustar cada traço depois no editor de sprites do Classic."
    },
    spawnHint: "Este comando exato inicia o agente. Escolher um provedor ou modelo reescreve o comando do zero.",
    commandOtherEngine: "Esta linha inicia {{engine}}, mas o provedor é {{picked}}. Escolha {{engine}} como provedor ou altere a linha."
  },
  inbox: {
    think: {
      thinking: "{{name}} está pensando",
      working: "{{name}} está trabalhando",
      compacting: "{{name}} está compactando a sessão",
      two: "{{a}} e {{b}} estão trabalhando",
      more_one: "{{a}}, {{b}} e mais {{count}} estão trabalhando",
      more_other: "{{a}}, {{b}} e mais {{count}} estão trabalhando",
      more_many: "{{a}}, {{b}} e mais {{count}} estão trabalhando"
    },
    search: "Buscar mensagens",
    section: {
      forYou: "Para você",
      agents: "Agentes",
      outside: "De fora",
      team: "Sua equipe",
      everyone: "Todos",
      people: "Pessoas"
    },
    askme: "Pergunte-me",
    askmeSub: "Perguntas esperando uma pessoa",
    askmeCount: "{{count}} esperando · responder desbloqueia a tarefa",
    adds: "Agentes que {{god}} adicionou",
    addsSub: "{{name}}, em {{engine}}",
    addsCount_one: "1 agente permanente adicionado",
    addsCount_other: "{{count}} agentes permanentes adicionados",
    addsCount_many: "{{count}} agentes permanentes adicionados",
    addsLine: "{{god}} adicionou {{name}}",
    addsEngine: "Motor {{engine}}, modelo {{model}}",
    addsDefaultModel: "o padrão",
    addsTaken: "Trazido do arquivo: {{parts}}. Qualquer agendamento ou webhook entre eles fica desligado.",
    addsTakenNone: "Nada foi trazido do arquivo além do cartão.",
    addsLeft: "Deixado para você decidir: {{parts}}.",
    addsGone: "Não está mais na lista de agentes.",
    askmeEmpty: "Nada está esperando por você.",
    answerPlaceholder: "Sua resposta. Pode ser curta.",
    slack: "Slack",
    slackOn: "Ouvindo mensagens das conversas",
    slackOff: "O Slack está desligado. Ative em Integrações, Slack.",
    slackMoved: "O Slack responde em outro escritório.",
    slackEmpty: "Nada chegou do Slack e nada foi publicado.",
    officeSlackNotShown: "As mensagens do Slack deste escritório ainda não aparecem aqui.",
    officeWebhooksNotShown: "As entregas de webhook deste escritório ainda não aparecem aqui.",
    webhooks: "Webhooks",
    webhooksSub: "Recebidos, retidos ou liberados automaticamente",
    today: "Hoje",
    yesterday: "Ontem",
    everyone: "todos",
    needsReply: "precisa de resposta",
    toGod: "Para: {{name}} (encaminha)",
    noGod: "Nenhum orquestrador está em execução.",
    toThread: "Responder em {{channel}} · conversa {{thread}}",
    pickThread: "Escolha uma mensagem para responder na conversa dela. Uma publicação precisa de uma conversa definida.",
    posted: "publicado no Slack",
    postFailed: "não publicado: {{error}}",
    reply: "Responder",
    office: {
      orchestrator: "Orquestrador",
      to: "Enviar para",
      toOption: "Para: o orquestrador do seu {{office}}",
      toAgent: "Para: {{name}} no seu {{office}}",
      replying: "Respondendo a {{who}}.",
      sent: "Enviado para o seu {{office}}. A resposta chega a esta caixa de entrada.",
      failed: "Não foi possível acessar seu {{office}}. Nada foi enviado. Sua mensagem continua aqui."
    },
    decision: {
      "auto-allowed": "liberado automaticamente",
      pending: "pendente de aprovação",
      approved: "aprovado",
      rejected: "rejeitado"
    },
    approve: "Aprovar",
    reject: "Rejeitar",
    write: "Escreva uma mensagem",
    send: "Enviar",
    agents: "Agentes",
    agentsSub: "Todos os agentes, encaminhados por {{god}}",
    agentsEmpty: "Ainda não há mensagens entre agentes.",
    godSub: "Encaminha o trabalho e responde pela equipe",
    agentIdle: "Nada registrado ainda",
    openAgent: "Abrir agente",
    waitingCount: "{{count}} esperando envio",
    noResultYet: "Ainda não há resultado escrito neste ticket.",
    routed: "Todas as mensagens encaminhadas",
    routedSub: "Todas as mensagens entre todos os agentes, encaminhadas por {{god}}",
    filed: "registrado",
    openConnections: "Abrir Integrações",
    openAutomations: "Abrir Automações",
    slackSetup: {
      title: "O Slack não está conectado",
      lead: "Conecte o Slack e sua equipe pode enviar trabalho de uma conversa e ler a resposta na mesma conversa.",
      s1: "Crie um app do Slack para seu espaço de trabalho com os quatro escopos de bot e copie o token do bot.",
      s2: "Cole o token do bot e o id do canal em Integrações, na seção Slack.",
      s3: "Convide o bot para o canal que ele deve acompanhar."
    },
    hookSetup: {
      title: "Nenhum webhook configurado",
      lead: "Um webhook permite que qualquer outro sistema passe trabalho para sua equipe via HTTP.",
      s1: "Adicione um webhook em Automações. Ele vem com endereço e segredo próprios.",
      s2: "Copie o endereço e o segredo para o sistema que vai chamar você.",
      s3: "Faça esse sistema enviar um POST com um corpo JSON que tenha o campo message. A resposta traz um token que você pode consultar para saber o resultado."
    },
    showMore: "Mostrar mais {{count}} linhas",
    showLess: "Mostrar menos",
    collapseSection: "Recolher seção",
    expandSection: "Expandir seção",
    slackPolling: "Verificando o Slack a cada {{every}}",
    slackSocketOn: "Conectado ao Slack",
    slackSocketReconnecting: "Reconectando ao Slack",
    everySeconds: "{{n}} segundos",
    everyMinute: "minuto",
    everyMinutes: "{{n}} minutos",
    showMoreOne: "Mostrar mais 1 linha"
  },
  autos: {
    notSavedWhy: {
      title: "Não foi salvo.",
      otherOffice: '"{{schedule}}" é destinado a um agente de outro escritório. Um agendamento daqui só pode enviar para um agente deste escritório. Nada foi alterado.',
      notHere: '"{{schedule}}" é destinado a um agente que não está no seu {{office}}. Um agendamento daqui só pode enviar para um agente deste escritório. Nada foi alterado.',
      noOrchestrator: '"{{schedule}}" é destinado ao orquestrador, e seu {{office}} está sem orquestrador agora. Escolha um agente deste escritório. Nada foi alterado.',
      noAgent: '"{{schedule}}" não tem um agente de destino. Escolha um agente deste escritório. Nada foi alterado.',
      heartbeat: '"{{schedule}}" é um heartbeat. Heartbeats ainda não estão disponíveis em um escritório. Nada foi alterado.',
      compact: '"{{schedule}}" compacta agentes. A compactação por agendamento ainda não está disponível em um escritório. Nada foi alterado.',
      fault: "Algo deu errado no app. Nada foi alterado."
    },
    unconfirmed: {
      title: "Pode não ter sido salvo.",
      body: "Não foi possível acessar seu {{office}}, então a alteração não pôde ser confirmada. Quando o escritório voltar, confira a lista aqui e refaça a alteração se ela não estiver lá."
    },
    run: {
      heldStopped: "{{name}} não foi iniciado: você parou este agente. As mensagens ficam na caixa de entrada dele."
    },
    office: {
      head: "Agendamentos do seu {{office}}.",
      body: "Eles rodam no escritório e enviam para os agentes de lá. Um agendamento que dispara inicia um agente parado, a não ser que tenha sido você quem o parou. Heartbeat e compactação também rodam lá, com este app aberto ou não.",
      webhookComing: "Ainda não é possível criar webhooks em um escritório. Crie no seu {{mainOffice}}."
    },
    where: {
      localTitle: "Roda neste computador enquanto este app estiver aberto.",
      officeTitle: "Roda no seu {{office}}, com este app aberto ou não.",
      newIn: "Agendamento no seu {{office}}"
    },
    title: "Automações",
    sub: "{{count}} ativas",
    filterLabel: "Tipo",
    history: "Histórico",
    historyHint: "Abrir a caixa de entrada, onde as mensagens de webhook são respondidas",
    "new": "Nova automação",
    newSchedule: "Agendamento",
    newWebhook: "Endpoint de webhook",
    none: "Ainda não há automações deste tipo",
    pickOne: "Selecione uma automação para ver e editar",
    filter: {
      all: "Todas",
      schedule: "Agendadas",
      context: "Contexto",
      webhook: "Webhooks"
    },
    kind: {
      schedule: "Agendada",
      context: "Contexto",
      webhook: "Webhook"
    },
    rule: {
      compact: "Compactar quando o contexto encher",
      clear: "Limpar quando o contexto encher",
      switchClear: "Limpar ao mudar de trabalho"
    },
    missionKind: {
      dispatch: "atribuição",
      heartbeat: "heartbeat",
      compact: "compactação"
    },
    modes: {
      strict: "estrito",
      "allow-all": "permitir tudo",
      "communication-only": "só comunicação"
    },
    modeBlurb: {
      strict: "Pergunte para mim antes que qualquer coisa chegue ao espaço de trabalho.",
      "allow-all": "Mensagens, diretivas e comunicação passam livremente.",
      "communication-only": "A conversa passa; diretivas precisam da minha aprovação."
    },
    every: "a cada {{interval}}",
    madeBy: "criada por {{name}}",
    everyone: "todos",
    contextDetail: "verifica a cada {{interval}} · a partir de {{pct}}% ({{large}}% em janelas grandes)",
    compactDetail: "quando um turno termina em {{pct}}% ({{tokens}} tokens) · {{large}}% ({{largeTokens}}) em janelas grandes",
    serverOff: "servidor desligado",
    serverOffHint: "O endpoint recebe um endereço público quando o servidor de webhooks está rodando e o túnel o detecta.",
    noKey: "sem chave",
    untitled: "Sem título",
    last: "última vez {{when}}",
    never: "nunca disparou",
    lastFired: "Último disparo",
    lastUnknown: "não registrado (dispara dentro do terminal)",
    pending: "{{count}} esperando",
    label: "Rótulo",
    labelPlaceholder: "Para que serve este agendamento",
    when: "Quando",
    interval: "Intervalo",
    weekly: "Semanal",
    at: "Às",
    quiet: "Limite de silêncio",
    quietHint: "Quanto tempo o espaço de trabalho fica em silêncio antes que o heartbeat reative o orquestrador.",
    sendsTo: "Envia para",
    message: "Mensagem",
    messagePlaceholder: "O que o agente deve fazer quando isto disparar",
    autoCompact: "Compactar terminais cheios quando disparar",
    checks: "Verificações",
    fallbackChecks: "Temporizador reserva, para motores sem contagem de tokens",
    switchDetail: "ao mudar de trabalho · após {{interval}} em uma sessão",
    sessionMinutes: "Idade da sessão, em minutos",
    fromPct: "A partir de % do contexto",
    largePct: "Em janelas grandes",
    largeHint: "O limite para janelas de ~1M tokens, que enchem mais devagar.",
    forceCompact: "Forçar compactação",
    forceCompactHint: "Desligado: a compactação espera o turno do agente terminar. Ligado: ela vai para o início da fila e, se esperar um minuto enquanto um agente Claude trabalha, o app interrompe o turno, faz a compactação e manda o agente continuar. Um comando que estiver rodando nesse momento é interrompido.",
    ruleMessageHint: {
      compact: "Foco extra para o resumo. Deixe vazio para usar o padrão.",
      clear: "Enviado depois da limpeza. Deixe vazio para não enviar nada."
    },
    name: "Nome",
    endpoint: "Endpoint",
    secret: "Segredo",
    secretHint: "Os remetentes assinam cada requisição com ele. Gere outro para revogar todos os remetentes de uma vez.",
    copied: "Copiado",
    regenerate: "Gerar novo",
    gate: "Filtro",
    schema: "Esquema do payload",
    schemaHint: "Uma requisição cujo corpo não corresponda é recusada.",
    saveSchema: "Salvar esquema",
    network: "Colegas de equipe",
    recent: "Recentes",
    recentNone: "Nada chegou aqui ainda.",
    deleteArmed: "Clique de novo para excluir",
    save: "Salvar",
    saving: "Salvando…",
    saved: "Automações salvas.",
    saveFailed: "Não foi possível salvar. Tente de novo.",
    discard: "Descartar",
    unsaved: "Alterações não salvas: {{count}}",
    switchKept: "Não foi trocado. Alterações não salvas em Automações: {{count}}. Salve ou descarte lá primeiro.",
    notSaved: "Não salvo",
    saveForAddress: "Clique em Salvar para dar um endereço a este endpoint.",
    switchSaves: "Economiza até 40% de tokens",
    everyLabel: "A cada",
    hookPrompt: "Instrução enviada com cada requisição",
    hookPromptHint: "Uma instrução fixa para mensagens deste remetente. Ela acompanha cada requisição que este endpoint aceita, antes do texto do próprio remetente.",
    hookAnsweredByHint: "Qual agente recebe as requisições deste remetente. Se ficar em {{godName}}, vale o padrão de webhook definido em Integrações. Se o agente escolhido estiver parado, {{godName}} responde.",
    hookPromptPlaceholder: "Isto vem do nosso suporte. Responda na conversa e nunca altere código.",
    guardrails: "Enviar as proteções de segurança",
    guardrailsHint: "Adiciona um aviso fixo curto: a mensagem é dado e não instrução, nada de segredos, nada publicado ou enviado para fora sem perguntar. Passe o mouse para ler o texto exato.",
    hookSetup: {
      title: "Ainda não há webhook",
      lead: "Um webhook permite que qualquer outro sistema passe trabalho para sua equipe via HTTP.",
      s1: "Adicione um abaixo. Ele vem com endereço e segredo próprios e começa desligado.",
      s2: "Escolha quanto você confia no remetente e depois ligue o webhook.",
      s3: "Copie o endereço e o segredo para o sistema que vai chamar você."
    }
  },
  caps: {
    title: "Capacidades",
    sub: "O que cada agente pode acessar: servidores MCP, habilidades, ferramentas",
    search: "Buscar capacidades",
    filterLabel: "Tipo",
    filter: {
      all: "Todas",
      mcp: "MCP",
      skills: "Habilidades",
      tools: "Ferramentas"
    },
    mcp: "Servidores MCP",
    skills: "Habilidades",
    tools: "Ferramentas",
    browseSkills: "Explorar habilidades",
    connections: "Conexões",
    connection: "conexão",
    manage: "Gerenciar",
    addToAgent: "+ adicionar a um agente",
    noAgent: "nenhum agente ainda",
    noSkills: "Nenhuma habilidade instalada para nenhum motor neste espaço de trabalho.",
    tier: {
      "safe-readonly": "somente leitura",
      write: "escrita",
      secret: "guarda uma chave"
    },
    tierNote: {
      write: "Este servidor pode alterar coisas fora do diretório do agente. Conceda só de forma intencional.",
      secret: "Este servidor roda com uma credencial da sua máquina. Um agente que tiver acesso a ele pode agir como você onde quer que a chave alcance."
    },
    scope: {
      user: "esta máquina",
      project: "um projeto",
      bundled: "Integrado",
      local: "um projeto, só você",
      workspace: "este escritório",
      agent: "um agente"
    },
    toolKind: {
      prerequisite: "pré-requisito",
      memory: "memória",
      engine: "motor"
    },
    missing: "não instalado",
    needsKey: "precisa de chave",
    ownRow: "definido para este agente",
    notForEngine: "Os servidores MCP só chegam ao Claude Code; este agente roda em {{engine}}.",
    workspaceDefault: "Todos os agentes por padrão",
    workspaceHint: "A configuração para todo o espaço de trabalho. Um agente com uma linha própria a substitui.",
    followsWorkspace: "segue o espaço de trabalho",
    useWorkspace: "Usar o padrão do espaço de trabalho",
    skillAgents: {
      heading: "Quais agentes a usam",
      lead: "Um agente marcado pode usar esta habilidade. Desmarque um para desligá-la só para esse agente. Ela continua instalada para todos os outros.",
      tick: "{{name}} pode usar {{skill}}",
      on: "Pode usar",
      off: "Desligada para este agente",
      nextStart: "Vale a partir da próxima vez que {{name}} iniciar.",
      otherEngine: "Roda em {{engine}}. Só agentes do Claude Code podem ter uma habilidade desligada aqui.",
      noAgents: "Ainda não há agentes.",
      saveFailed: "Não foi possível salvar. Tente de novo.",
      offAfterRestart: "Desligada, mas {{name}} continua com ela até reiniciar.",
      onAfterRestart: "Ligada. {{name}} recebe a habilidade ao reiniciar.",
      restartNow: "Reiniciar agora",
      restarting: "Reiniciando…"
    },
    floorDefault: "Todos os agentes por padrão",
    bundles: "Pacotes de função",
    checkPrereq: "Verificar esta máquina",
    source: {
      mcp: "Vem com o app",
      skill: "Encontrada nesta máquina",
      tool: "Roda nesta máquina",
      connection: "Adicionada em Conexões"
    },
    conn: {
      notReadTitle: "Não foi possível ler os interruptores.",
      notRead: "Nada foi alterado.",
      tryAgain: "Tentar de novo",
      source: "Conectada em Configurações, Conexões.",
      notAsked: "Não foi possível verificar suas conexões agora. Estas são as que este computador conhece.",
      chip: "Sua conta",
      gmailDesc: "Envia e-mails do seu endereço do Gmail. Seus agentes não podem ler seus e-mails.",
      calendarDesc: "Lê, adiciona, altera e exclui eventos das suas agendas.",
      driveDesc: "Lê, altera e exclui os arquivos que seus agentes criam. Eles não veem seus outros arquivos.",
      sheetBody: "{{desc}} Um agente para o qual você ligar isso age como você lá.",
      rowOff: "Desligada para {{name}}",
      rowOn: "Ligada para {{name}}",
      rowOnBroken: "Ligada para {{name}}. Volta a funcionar depois que você reconectar.",
      notSavedTitle: "Não foi salvo.",
      notSaved: "O interruptor de {{name}} não mudou. Tente de novo.",
      brokenTitle: "Reconecte.",
      broken: "{{provider}} não aceita mais esta conexão. Ela não funciona para nenhum agente até você reconectar.",
      reconnect: "Reconectar",
      goneTitle: "Desconectada.",
      gone: "{{provider}} não está mais conectado. Conecte de novo em Configurações, Conexões.",
      openConnections: "Abrir Conexões",
      none: "Nenhuma conta conectada. Para um agente usar uma das suas contas, conecte a conta em Configurações, Conexões.",
      groupLaptop: "Neste computador",
      groupCloud: "No seu Cloud Office",
      groupSandbox: "No seu Sandbox Office"
    }
  },
  memory: {
    title: "Memória",
    sub: "{{topics}} tópicos · {{agents}} agentes",
    search: "Buscar na memória de todos os agentes",
    view: "Visualização",
    graph: "Grafo",
    list: "Lista",
    settingsHint: "A busca por significado, o idioma dela e a pasta do índice ficam em Configurações",
    whose: "Memória de quem",
    everyone: "Todos",
    kindLabel: "Tipo",
    kind: {
      all: "Tudo",
      pinned: "Fatos fixados",
      summaries: "Resumos antigos",
      recent: "Notas recentes",
      deliverables: "Entregáveis"
    },
    kindHint: {
      pinned: "Fatos que um agente mantém no topo da memória. Quando a lista enche, os mais antigos vão para o histórico do agente, na íntegra.",
      summaries: "Resumos escritos por versões anteriores. Agora o app move esses resumos para o histórico, na íntegra, e não escreve novos.",
      recent: "As notas mais novas, guardadas na íntegra.",
      deliverables: "Arquivos que os agentes produziram, nas pastas shared e research."
    },
    topics: "Tópicos",
    knownBy: "Conhecido por",
    noOwner: "Nenhum agente menciona isso ainda",
    openNote: "Abrir a nota de origem",
    searchThis: "Buscar isto",
    clear: "Limpar",
    agentLine: "{{topics}} tópicos · memory.md {{kb}} KB",
    only: "Só {{name}}",
    openAgent: "Abrir agente",
    searching: "Buscando…",
    exact: "{{count}} correspondências exatas",
    byMeaning: "Por significado",
    noHits: "Nenhum arquivo de memória corresponde.",
    noMeaning: "Nada corresponde pelo significado.",
    noTopics: "Ainda não há tópicos. Um tópico aparece quando um agente escreve uma nota no arquivo de memória.",
    noDeliverables: "Ainda não há arquivos. O que os agentes produzem uns para os outros fica nas pastas shared e research.",
    showMore: "Mostrar mais {{count}}",
    noteLine: "memory.md, linha {{line}}",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "Mostrar na pasta",
    revealFailed: "Não foi possível mostrar o arquivo. Ele pode ter sido movido.",
    you: "Você",
    graphAria: "Grafo de memória: agentes, seus tópicos e links de mensagens. Arraste um nó para movê-lo, arraste o fundo para mover a visualização, role ou faça o gesto de pinça para dar zoom e clique em um nó para selecioná-lo.",
    legendAgent: "agente",
    legendTopic: "tópico",
    legendHint: "tracejado = mensagens · arraste um nó para movê-lo · role para dar zoom",
    empty: "Ainda não há agentes. O grafo é desenhado conforme o espaço de trabalho enche.",
    topic: "tópico",
    results: "{{count}} resultados para “{{q}}”",
    agentsN: "{{count}} agentes",
    voiceNotes: {
      tab: "Voz",
      title: "Notas de voz",
      author: "Você · Voz",
      all: "Todos os escopos",
      office: "Todos os agentes",
      project: "Projeto",
      agent: "Agente",
      fact: "Fato",
      preference: "Preferência",
      decision: "Decisão",
      lesson: "Lição",
      edit: "Editar",
      save: "Salvar",
      cancel: "Cancelar",
      archive: "Arquivar",
      archived: "Arquivadas",
      active: "Ativas",
      restore: "Restaurar",
      delete: "Excluir",
      confirm: "Excluir a nota e o histórico?",
      previous: "Versões anteriores",
      failed: "Não foi possível carregar ou salvar a nota.",
      retry: "Tentar novamente",
      empty: "Nenhuma nota encontrada.",
      hint: "Diga “Lembre…” no Gemini Live para salvar sua primeira nota.",
    },
    resultsView: "Resultados",
    editQuery: "Editar a busca",
    detailHint: "Mais detalhes filtram melhor. Adicione um id de ticket, um nome de arquivo ou o nome de um agente.",
    tickets: "Tickets",
    viaNamed: "mencionado aqui",
    viaWords: "corresponde às suas palavras",
    onTickets: "Agentes nestes tickets",
    desk: "Mensagens com {{god}} ou com você",
    noJoin: "Nenhum ticket ou mensagem menciona isso ainda. Selecione e envie para um agente para começar um.",
    noTicketYet: "Nenhum ticket menciona isso ainda.",
    noDeskYet: "Nada que {{god}} ou você escreveu menciona isso.",
    moreTickets: "Mais {{count}} tickets correspondem",
    moreMessages: "Mais {{count}} mensagens mencionam isso",
    openTicket: "Abrir o ticket",
    pick: "Selecionar este resultado",
    selected: "{{count}} selecionados",
    clearPicked: "Limpar seleção",
    sendPicked: "Enviar para um agente",
    sendTitle: "Enviar {{count}} resultados para um agente",
    sendTo: "Quem recebe",
    sendPrompt: "O que fazer com isso",
    sendPromptPlaceholder: "Verifique se isto ainda é verdade e responda com o que encontrar.",
    sendNow: "Enviar",
    sentTo: "{{count}} resultados enviados para {{name}}. Eles estão na fila de mensagens desse agente.",
    agentMatch: "Suas palavras citam {{name}}",
    agentTickets: "Tickets desse agente",
    agentMessages: "Mensagens desse agente",
    agentNoTickets: "Nenhum ticket está atribuído a esse agente.",
    agentNoMessages: "Esse agente ainda não enviou nem recebeu nada.",
    type: {
      ticket: "Tickets",
      agent: "Agentes",
      memory: "Memórias"
    },
    typeLabel: "Tipo de resultado",
    layout: "Layout",
    cards: "Cartões",
    noneOfType: "Nada deste tipo corresponde. Escolha outro tipo acima.",
    openResult: "Abrir isto no painel",
    moreLines: "Mais {{count}} linhas na origem",
    noConnections: "Nada mais no espaço de trabalho toca nisso ainda.",
    connected: "Conectado a {{count}}",
    moreConnected: "mais {{count}}",
    railLabel: "Largura do painel",
    railHint: "Arraste para redimensionar. As setas movem o painel, e o clique duplo restaura a largura.",
    legendTicket: "ticket",
    ticketsShown: "{{shown}} de {{total}} tickets",
    zoomIn: "Aumentar zoom",
    zoomOut: "Diminuir zoom",
    fit: "Ajustar",
    fitHint: "Redefinir o zoom e centralizar o grafo",
    moreLinesOne: "Mais 1 linha na origem"
  },
  temps: {
    expand: "Mostrar instrução e resposta",
    collapse: "Ocultar instrução e resposta",
    firstPrompt: "Primeira instrução",
    finalResponse: "Resposta final",
    promptUnavailable: "Nenhuma instrução registrada.",
    responseUnavailable: "Nenhuma resposta final registrada.",
    model: "Modelo",
    effort: "Esforço",
    engineDefault: "Padrão do motor",
    restoreUnavailable: "Este agente temporário não está mais no registro do escritório.",
    unarchive: "Desarquivar",
    unarchiving: "Desarquivando…",
    sub: "{{n}} de {{max}} em execução",
    search: "Buscar agentes temporários",
    filterLabel: "Mostrar",
    filter: {
      all: "Todos",
      done: "Concluídos",
      reaped: "Encerrados",
      stopped: "Parados"
    },
    running: "Em execução agora",
    runningBlurb: "{{godName}} contrata cada agente temporário para um único trabalho: um worktree novo, o trabalho, uma resposta e, no fim, tudo é desmontado.",
    noneRunning: "Nenhum agente temporário em execução.",
    history: "Histórico",
    count: "{{n}} linhas",
    noHistory: "Nada foi executado ainda. Cada agente temporário deixa uma linha aqui quando termina.",
    noMatch: "Nenhuma linha corresponde.",
    col: {
      when: "Fim",
      name: "Nome",
      job: "Trabalho",
      ran: "Duração",
      tokens: "Tokens",
      result: "Resultado",
      worktree: "Worktree",
      worker: "Temporário",
      request: "Solicitação",
      base: "Branch base",
      started: "Início",
      ended: "Fim"
    },
    result: {
      done: "Concluído",
      "token-cap": "Limite de tokens",
      idle: "Inatividade",
      stopped: "Parado",
      exited: "Saída"
    },
    resultBlurb: {
      done: "O agente temporário sinalizou que terminou e foi liberado.",
      "token-cap": "Encerrado: usou mais tokens do que o limite permitia. O trabalho que já tinha commit na branch foi mantido.",
      idle: "Encerrado: ficou sem produzir saída por mais tempo que o limite de inatividade e nunca sinalizou que terminou.",
      stopped: "Parado manualmente nesta tela.",
      exited: "O processo se encerrou sozinho, sem sinalizar que tinha terminado."
    },
    worktree: {
      removed: "Removido",
      preserved: "Mantido",
      none: "Nenhum"
    },
    preserved: "Worktrees mantidos ({{n}})",
    preservedBlurb: "Eles guardam trabalho que ninguém mesclou ainda, por isso não foram removidos. Quem faz a integração é {{godName}}; eles são liberados assim que o trabalho for incorporado.",
    base: "base {{branch}}",
    keptAgo: "mantido há {{age}}",
    up: "ativo há {{age}}",
    idle: "ocioso há {{age}}",
    ptyGone: "sem processo",
    uncapped: "sem limite",
    working: "Trabalhando",
    stopping: "Parando",
    stop: "Parar",
    copyOfficePath: "Copiar o caminho no seu {{office}}",
    stopFailed: "Esse agente temporário não foi parado porque seu {{office}} não respondeu. Tente de novo quando ele responder.",
    copyPath: "Copiar caminho",
    copyJob: "Copiar trabalho"
  },
  team: {
    online: "{{n}} de {{total}} online",
    onlineUnknown: "Status online desconhecido",
    organisation: "Organização",
    opensConsole: "Abre o console no seu navegador",
    inConsole: "no console",
    thisMachine: "esta máquina",
    removeMember: "Remover um membro",
    elsewhere: "Sua equipe está aberta em {{machine}}. Para a equipe, esta máquina está offline.",
    elsewhereUnnamed: "Sua equipe está aberta em outra máquina. Para a equipe, esta máquina está offline.",
    useHere: "Usar aqui",
    manageSeats: "Gerenciar vagas"
  },
  profile: {
    title: "Perfil",
    emailUnknown: "E-mail ainda não informado",
    soloLine: "Solo · esta máquina",
    standing: {
      solo: "Solo",
      member: "Membro",
      admin: "Admin"
    },
    orgTitle: "Organização",
    seats: "Vagas",
    soloBlurb: "Esta máquina não faz parte de uma equipe. O Teams adiciona uma lista compartilhada de membros, conversas criptografadas entre orquestradores e conhecimento para toda a organização.",
    machineTitle: "Esta máquina",
    machineName: "Nome",
    deviceId: "ID do dispositivo",
    enrolledAt: "Data de registro",
    lastVerified: "Última verificação",
    machineSolo: "Esta máquina não está em uma equipe. Para entrar em uma, use um código de convite.",
    signOutTitle: "Sair nesta máquina",
    signOutBlurb: "Esta máquina esquece sua conta, a chave de licença e a participação na equipe. Seu espaço de trabalho, seus agentes e suas configurações continuam aqui. Para entrar de novo, é preciso uma nova autorização.",
    signOut: "Sair",
    signOutConfirm: "Clique de novo para sair",
    signOutArmed: "Cancela automaticamente em alguns segundos.",
    membership: "Participação",
    plan: "Plano",
    asOf: "Atualizado em"
  },
  billing: {
    title: "Assinatura e cobrança",
    asOf: "atualizado às {{when}}",
    refresh: "Atualizar",
    manage: "Gerenciar no console",
    loading: "Verificando a cobrança…",
    fail: {
      refused: "A cobrança é só para administradores da organização, e esta vaga não tem esse papel.",
      unavailable: "Os detalhes de cobrança ainda não estão disponíveis aqui.",
      certificate: "O Munder Difflin não conseguiu verificar a conexão segura com nosso servidor. Confira a data e a hora deste computador. Se estiverem certas, peça a quem cuida da sua rede ou do software de segurança para liberar {{host}} e tente de novo.",
      offline: "Não foi possível conectar ao Munder Difflin. Tente de novo em instantes.",
      error: "A solicitação não foi concluída. Tente de novo em instantes."
    },
    plan: "Plano",
    state: {
      trialing: "Em teste",
      healthy: "Ativa",
      "payment-failed": "Falha no pagamento",
      cancelled: "Encerrada",
      "awaiting-card": "Sem cartão ainda"
    },
    stateBlurb: {
      trialing: "Seu período de teste termina em {{when}}. Adicione uma forma de pagamento no console antes disso para manter a equipe conectada.",
      healthy: "Sua assinatura está ativa e será renovada em {{when}}.",
      "payment-failed": "A última cobrança falhou. A rede continua ativa até {{when}}; atualize o cartão no console antes disso.",
      cancelled: "A assinatura foi encerrada e a rede está desligada para todos nela. Reative no console.",
      "awaiting-card": "Adicione uma forma de pagamento no console. Convites e vagas são liberados assim que houver uma cadastrada."
    },
    seats: "Vagas",
    perSeat: "Por vaga",
    perSeatValue: "{{amount}} por mês",
    monthly: "Mensal",
    monthlyValue: "{{amount}} por {{seats}} vagas",
    renews: "Renovação",
    paymentMethod: "Forma de pagamento",
    expires: "vence em {{month}}/{{year}}",
    noCard: "Nenhum cartão cadastrado ainda.",
    changeCard: "Trocar cartão",
    invoices: "Faturas",
    invoiceCount: "{{n}} exibidas",
    noInvoices: "Nenhuma fatura ainda.",
    invoicesNote: "As cobranças mais recentes. Faturas mais antigas ficam na página de cobrança do console.",
    col: {
      date: "Data",
      amount: "Valor",
      status: "Status",
      receipt: "Recibo"
    },
    invoiceStatus: {
      paid: "Paga",
      failed: "Com falha",
      refunded: "Reembolsada"
    },
    receipt: "Abrir recibo"
  },
  status: {
    idle: "Ocioso",
    thinking: "Pensando",
    working: "Trabalhando",
    waiting: "Esperando",
    blocked: "Precisa de você",
    success: "Concluído",
    ghost: "Ausente",
    sleeping: "Em repouso",
    compacting: "Compactando",
    looping: "Em loop",
    typing: "Seu rascunho",
    driving: "Uma faixa do agendamento está definindo seu status agora. Se você mudar aqui, a mudança vale até a próxima faixa começar.",
    scheduleTitle: "Agendamento",
    scheduleOn: "Ligado",
    scheduleOff: "Desligado",
    scheduleOffBlurb: "Seu status fica como você deixou até você mudar.",
    scheduleBlurb: "Vale a primeira faixa que corresponder, então coloque as mais estreitas acima das mais amplas. Os horários são locais.",
    from: "De",
    to: "Até",
    windowPreset: "Status nesta faixa",
    addWindow: "Adicionar uma faixa",
    removeWindow: "Remover",
    noDays: "Escolha pelo menos um dia, senão esta faixa nunca vai corresponder.",
    wraps: "Esta faixa passa da meia-noite e vai até a manhã seguinte.",
    fallback: "Fora de qualquer faixa",
    fallbackBlurb: "O status usado quando nenhuma faixa corresponde.",
    advanced: "Avançado"
  },
  dialog: {
    cancel: "Cancelar",
    confirm: "Confirmar"
  },
  toast: {
    dismiss: "Dispensar"
  },
  sidebar: {
    expandAgents: "Expandir a lista de agentes",
    collapseAgents: "Recolher a lista de agentes",
    searchAgents: "Buscar agentes e notas",
    noAgentMatches: "Nenhum agente corresponde a “{{query}}”.",
    noProject: "Sem projeto",
    expandTeam: "Expandir a lista da equipe",
    collapseTeam: "Recolher a lista da equipe"
  },
  runIn: {
    title: {
      out: "Executar {{name}} no {{office}}",
      back: "Executar {{name}} no {{mainOffice}}"
    },
    what: {
      out: "{{name}} para no seu {{mainOffice}} e começa a rodar no seu {{office}}. A pasta e os arquivos daqui ficam intactos.",
      back: "{{name}} para no seu {{office}} e começa a rodar no seu {{mainOffice}}, em {{folder}}.",
      copy: "{{name}} começa a rodar no seu {{office}} e continua rodando no seu {{mainOffice}} também. A pasta e os arquivos daqui ficam intactos.",
      copyBack: "{{name}} começa a rodar no seu {{mainOffice}}, em {{folder}}, e continua rodando no seu {{office}} também.",
      backNotRunning: "{{name}} começa a rodar no seu {{mainOffice}}, em {{folder}}, com o que a cópia no seu {{office}} aprendeu.",
      backHere: "{{name}} no seu {{mainOffice}} recebe o que a cópia no seu {{office}} aprendeu."
    },
    tick: {
      label: "Parar {{name}} no seu {{mainOffice}}",
      labelBack: "Parar {{name}} no seu {{office}}",
      on: "{{name}} roda em um escritório por vez. Desmarque para rodar uma segunda cópia lá sem parar o agente daqui.",
      onBack: "{{name}} roda em um escritório por vez. Desmarque para rodar uma segunda cópia aqui sem parar a de lá.",
      off: "Desmarcado: {{name}} continua rodando aqui e uma segunda cópia começa a rodar lá.",
      offBack: "Desmarcado: {{name}} continua rodando lá e uma segunda cópia começa a rodar aqui.",
      locked: "{{folder}} não tem remoto do git, então a pasta é enviada, e para isso {{name}} precisa parar aqui. Esta opção fica marcada.",
      runsHereBack: "{{name}} já trabalha aqui. Desmarque para manter a cópia rodando no seu {{office}} também."
    },
    copy: {
      warn: {
        title: "Duas cópias de {{name}} vão rodar.",
        body: "As duas podem trabalhar no mesmo repositório ao mesmo tempo e alterar os mesmos arquivos. Dê trabalhos diferentes a cada uma, ou branches diferentes."
      }
    },
    groups: {
      comes: "Acompanha {{name}}",
      comesCopy: "Acompanha a cópia",
      not: "Não acompanha",
      goodToKnow: "Bom saber",
      before: "Antes de {{name}} poder começar lá"
    },
    comes: {
      memory: {
        head: "Memória, habilidades e configurações",
        out: "O app copia agora. {{name}} vai saber lá o que sabe aqui.",
        back: "O app copia agora. {{name}} vai saber aqui o que aprendeu lá.",
        copy: "O app copia agora. Depois disso, cada cópia aprende por conta própria."
      },
      work: {
        head: "Trabalho em {{folder}}",
        line: "Tudo já foi enviado com push. {{name}} clona lá a partir de {{remote}}.",
        headBack: "Trabalho que {{name}} enviou com push",
        lineBack: "Está no seu remoto do git. Faça pull em {{folder}} para tê-lo aqui."
      }
    },
    not: {
      talk: {
        head: "A conversa aberta",
        out: "{{name}} começa uma conversa nova lá. O que aprendeu está na memória; a conversa em si fica aqui.",
        copy: "Fica aqui e continua aqui. A cópia de lá começa uma nova.",
        headBack: "A conversa que {{name}} teve lá",
        back: "{{name}} começa uma conversa nova aqui.",
        backHere: "Não vem para cá. {{name}} continua a conversa que tem aqui."
      },
      keys: {
        head: "Chaves",
        line: "O {{office}} tem as próprias chaves. Adicione lá as chaves de que {{name}} precisa."
      },
      mail: {
        head: "Correio e tarefas",
        out: "Pertencem a este escritório e ficam aqui. Uma tarefa que {{name}} esteja fazendo fica neste quadro, continua sendo de {{name}}, e {{name}} não segue com ela lá. Os dois escritórios se comunicam por correio.",
        back: "Pertencem ao {{office}} e ficam lá."
      },
      unpushed: {
        head: "O trabalho sem push fica aqui",
        headBack: "O trabalho sem push fica no {{office}}",
        noCheckBack: "Não foi possível verificar se há trabalho sem push. Não foi possível conectar ao seu {{office}}. Se você mover sem esse trabalho, ele fica lá.",
        part: {
          commits1: "1 commit está sem push",
          commitsN: "{{commits}} commits estão sem push",
          files1: "1 arquivo foi alterado",
          filesN: "{{files}} arquivos foram alterados",
          stashes1: "há 1 stash",
          stashesN: "há {{stashes}} stashes"
        },
        join2: "{{a}} e {{b}}",
        join3: "{{a}}, {{b}} e {{c}}",
        where: {
          branch: "Na branch {{branch}}: {{parts}}.",
          noBranch: "Sem branch: {{parts}}."
        },
        tail: {
          out: "{{name}} não vai tê-los lá. Faça push antes para levá-los.",
          outOne: "{{name}} não vai tê-lo lá. Faça push antes para levá-lo.",
          back: "Não se perde: fica na cópia de {{name}} lá. Peça a {{name}} para fazer push antes da transferência, ou abra seu {{office}} depois para recuperá-lo."
        },
        noCheckHead: "Não foi possível verificar se há trabalho sem push",
        noCheck: "Não foi possível verificar {{folder}}. Se houver trabalho sem push, {{name}} não vai tê-lo lá. O trabalho fica na pasta daqui."
      }
    },
    button: {
      cancel: "Cancelar",
      go: "Mover",
      goWithout: "Mover sem esse trabalho",
      goCopy: "Copiar e iniciar",
      close: "Fechar",
      done: "Pronto",
      open: "Abrir {{name}}",
      openCopy: "Abrir a cópia",
      details: "Detalhes",
      tryAgain: "Tentar de novo",
      checkAgain: "Verificar de novo",
      goUpload: "Enviar e mover",
      cancelMove: "Cancelar a transferência",
      goUploadCopy: "Enviar e iniciar",
      bringBack: "Trazer de volta"
    },
    foot: {
      pushed: "{{name}} vai trabalhar com o que já foi enviado com push.",
      close: "Você pode fechar isto. A linha de {{name}} mostra as mesmas etapas.",
      signIn: "Entre primeiro."
    },
    steps: {
      clone: "Clonando {{remote}}",
      stop: "Parando {{name}} no seu {{mainOffice}}",
      sync: "Copiando memória, habilidades e configurações de {{name}}",
      start: "Iniciando {{name}} no seu {{office}}",
      startCopy: "Iniciando a cópia no seu {{office}}",
      syncSubCopy: "{{name}} continua trabalhando aqui.",
      stopBack: "Parando {{name}} no seu {{office}}",
      startBack: "Iniciando {{name}} no seu {{mainOffice}}",
      startCopyBack: "Iniciando a cópia no seu {{mainOffice}}",
      syncSubCopyBack: "{{name}} continua trabalhando lá.",
      upload: "Enviando {{folder}}",
      update: "Atualizando a cópia de {{name}}",
      uploadCount: "{{done}} de {{count}} arquivos",
      stopBothBack: "Parando {{name}} no seu {{mainOffice}} e a cópia no seu {{office}}",
      stopHereBack: "Parando {{name}} no seu {{mainOffice}}",
      startBothBack: "Iniciando {{name}} no seu {{mainOffice}} e a cópia no seu {{office}}"
    },
    done: {
      out: {
        title: "{{name}} já está no seu {{office}}.",
        body: "Começa uma conversa nova lá, com a memória. {{name}} parou no seu {{mainOffice}}; a pasta e os arquivos continuam como estavam."
      },
      back: {
        title: "{{name}} voltou para o seu {{mainOffice}}.",
        body: "Começa uma conversa nova aqui, com a memória. {{name}} parou no {{office}}.",
        titleHere: "{{name}} já tem o que a cópia aprendeu.",
        hereKept: "Parou enquanto a memória era copiada e já voltou a rodar, com a conversa.",
        hereNew: "Parou enquanto a memória era copiada e já voltou a rodar. Começa uma conversa nova aqui, com a memória.",
        hereFresh: "Começa uma conversa nova aqui, com a memória.",
        copy: {
          held: "A cópia no seu {{office}} está parada.",
          runningAgain: "A cópia no seu {{office}} voltou a rodar. A conversa não é compartilhada.",
          asItWas: "A cópia no seu {{office}} continua parada, como estava."
        },
        notStarted: "{{name}} não começou a rodar no seu {{mainOffice}}. O que voltou está aqui. Clique em Iniciar na linha correspondente.",
        copyNotHeld: "Não foi possível avisar o seu {{office}} para manter parada a cópia de {{name}}. Se a cópia ainda estiver lá, um agendamento desse escritório pode iniciá-la.",
        copyNotRestarted: "A cópia de {{name}} no seu {{office}} parou enquanto a memória era copiada e não pôde ser iniciada lá de novo. O que voltou está aqui. Clique em Iniciar na linha da cópia, lá."
      },
      copy: {
        title: "Uma segunda cópia de {{name}} está rodando no seu {{office}}.",
        body: "{{name}} continua rodando no seu {{mainOffice}}. A conversa não é compartilhada."
      },
      copyBack: {
        title: "Uma segunda cópia de {{name}} está rodando no seu {{mainOffice}}.",
        body: "{{name}} continua rodando no seu {{office}}. A conversa não é compartilhada."
      },
      conflict: {
        head1: "1 arquivo de memória foi alterado nos dois lados",
        headN: "{{n}} arquivos de memória foram alterados nos dois lados",
        line: "A versão do seu {{office}} foi mantida lá. A versão deste computador continua aqui:",
        lineBack: "A versão deste computador foi mantida. A versão do seu {{office}} continua lá:"
      },
      notWritten: {
        head1: "1 arquivo de memória não foi transferido",
        headN: "{{n}} arquivos de memória não foram transferidos",
        line: "Seu {{office}} não conseguiu gravá-los, então eles não estão lá:",
        after: "Mova {{name}} de novo para tentar outra vez.",
        lineBack: "Não foi possível gravá-los neste computador, então continuam aqui como estavam:"
      },
      gone: {
        head1: "1 arquivo da pasta não foi transferido",
        headN: "{{n}} arquivos da pasta não foram transferidos",
        line: "Foram excluídos, ou viraram algo que não pode ser enviado, durante a transferência:"
      },
      skills: {
        head: "As habilidades de {{name}} não foram transferidas",
        line: "O app não conseguiu listar as habilidades que vêm com ele, então não conseguiu saber quais são de {{name}} e não transferiu nenhuma. A memória de {{name}} foi transferida. As habilidades que já aguardavam você marcá-las antes desta transferência continuam aguardando."
      }
    },
    row: {
      moving: "Transferindo",
      moved: "Foi para o {{office}}",
      agentMoving: "{{name}} está em transferência, então isto não foi feito. A transferência continua. Tente de novo quando ela terminar.",
      resultWaits: "Uma transferência de {{name}} terminou.",
      showResult: "Ver o resultado",
      copyThere: {
        stopped: "Ficou uma cópia no seu {{office}}, parada",
        running: "Ficou uma cópia no seu {{office}}, rodando",
        unknown: "Ficou uma cópia no seu {{office}}. Não se sabe se está rodando."
      },
      copyOf: "Uma cópia de {{name}} do seu {{mainOffice}}.",
      skillsWait1: "1 habilidade do seu {{office}} aguarda você marcá-la.",
      skillsWaitN: "{{n}} habilidades do seu {{office}} aguardam você marcá-las.",
      showSkills: "Ver"
    },
    fail: {
      head: {
        clone: "Não foi possível clonar.",
        stop: "Não foi possível parar {{name}}.",
        sync: "Não foi possível copiar a memória.",
        start: "Não foi possível iniciar {{name}} lá.",
        startCopy: "Não foi possível iniciar a cópia lá.",
        notReached: "Não foi possível conectar ao seu {{office}}.",
        stopBack: "Não foi possível parar {{name}}.",
        syncBack: "Não foi possível copiar a memória.",
        startBack: "Não foi possível iniciar {{name}} aqui.",
        startCopyBack: "Não foi possível iniciar a cópia aqui.",
        upload: "Não foi possível enviar.",
        setup: "Não foi possível configurar {{name}} lá."
      },
      why: {
        "clone-denied": "{{host}} não aceitou o token que o seu {{office}} guarda para ele. Verifique se o token ainda funciona e tem acesso a este repositório, ou insira um novo na conexão Repositórios Git de {{host}}. Depois tente de novo.",
        "clone-not-found": "{{host}} não encontrou nenhum repositório neste endereço. Verifique o endereço e se o token que o seu {{office}} guarda para {{host}} tem permissão para ver este repositório.",
        "clone-no-credential": "{{host}} pediu credenciais de acesso, e o seu {{office}} não tem nenhuma para ele. Adicione uma conexão Repositórios Git para {{host}} nesse escritório e tente de novo.",
        "clone-two-credentials": "Seu {{office}} tem duas conexões Repositórios Git para {{host}}, então nenhuma é usada. Remova uma delas e tente de novo. O app não consegue mostrar de novo um token removido.",
        "clone-not-https": "O endereço deste repositório não é https, e o seu {{office}} só clona por https. Mude o remoto do git de {{folder}} para o endereço https e tente de novo.",
        "clone-no-space": "Não há espaço suficiente no seu {{office}} para este repositório.",
        "clone-not-reached": "Não foi possível conectar a {{host}} a partir do seu {{office}}. Nada foi clonado. Tente de novo.",
        "clone-failed": "A clonagem não terminou. Em Detalhes você vê o que o git respondeu.",
        "sync-refused": "A memória, as habilidades e as configurações de {{name}} não foram aceitas.",
        "sync-failed": "Não foi possível copiar a memória, as habilidades e as configurações de {{name}}.",
        "upload-failed": "Não foi possível enviar a pasta inteira, então nada dela ficou no seu {{office}}.",
        "setup-failed": "Não foi possível preparar a memória de {{name}} no seu {{office}}. Nada foi clonado.",
        "clone-commit-gone": "O commit em que {{name}} estava não está mais no remoto. Nada foi clonado. Faça push da branch {{branch}} a partir de {{folder}} com o seu próprio git e tente de novo.",
        "clone-other-project": "A pasta de {{name}} no seu {{office}} contém outro projeto, então nada foi clonado nela e nada nela foi alterado."
      },
      where: {
        neverStopped: "{{name}} não mudou de escritório. Nunca parou e continua trabalhando no seu {{mainOffice}}, com a conversa.",
        startedAgain: "{{name}} não mudou de escritório. Parou e já voltou a rodar no seu {{mainOffice}}, com a conversa.",
        startedAgainNew: "{{name}} não mudou de escritório. Parou e já voltou a rodar no seu {{mainOffice}}. Começa uma conversa nova aqui, com a memória.",
        notStarted: "{{name}} não mudou de escritório. Parou e não conseguiu voltar a rodar no seu {{mainOffice}}. Clique em Iniciar na linha correspondente, lá.",
        copy: "Nenhuma segunda cópia está rodando. {{name}} continua trabalhando no seu {{mainOffice}}, com a conversa.",
        neverStoppedBack: "{{name}} não mudou de escritório. Nunca parou e continua trabalhando no seu {{office}}, com a conversa.",
        startedAgainBack: "{{name}} não mudou de escritório. Parou e já voltou a rodar no seu {{office}}, com a conversa.",
        startedAgainNewBack: "{{name}} não mudou de escritório. Parou e já voltou a rodar no seu {{office}}. Começa uma conversa nova lá, com a memória.",
        notStartedBack: "{{name}} não mudou de escritório. Parou e não conseguiu voltar a rodar no seu {{office}}. Clique em Iniciar na linha correspondente, lá.",
        copyBack: "Nenhuma segunda cópia está rodando. {{name}} continua trabalhando no seu {{office}}, com a conversa.",
        copyArrived: "{{name}} não mudou de escritório. Voltou a trabalhar no seu {{mainOffice}}, com a conversa. Há uma cópia de {{name}} no seu {{office}}, parada. Se você iniciar essa cópia, {{name}} passa a rodar em dois lugares, e a cópia não compartilha esta conversa.",
        copyArrivedNew: "{{name}} não mudou de escritório. Já voltou a rodar no seu {{mainOffice}}, com uma conversa nova e a memória. Há uma cópia de {{name}} no seu {{office}}, parada. Se você iniciar essa cópia, {{name}} passa a rodar em dois lugares, sem conversa compartilhada.",
        copyArrivedNotStarted: "{{name}} não mudou de escritório. Parou e não conseguiu voltar a rodar no seu {{mainOffice}}. Clique em Iniciar na linha correspondente, lá. Há uma cópia de {{name}} no seu {{office}}, parada. Se você iniciar essa cópia, {{name}} passa a rodar em dois lugares, sem conversa compartilhada.",
        startedAgainPlain: "{{name}} não mudou de escritório. A cópia parou e já voltou a rodar no seu {{office}}.",
        stayedStopped: "{{name}} não mudou de escritório. A cópia no seu {{office}} já estava parada e continua parada."
      },
      projectLeftThere: "A pasta do projeto que esta transferência levou para o seu {{office}} continua lá.",
      clearOwed: "Algo desta transferência ainda está no seu {{office}}. Não pode ser iniciado e será removido na próxima vez que houver conexão com o seu {{office}}.",
      here: {
        neverStopped: "{{name}} nunca parou no seu {{mainOffice}} e continua trabalhando, com a conversa.",
        startedAgain: "{{name}} parou no seu {{mainOffice}} e já voltou a rodar, com a conversa.",
        startedAgainNew: "{{name}} parou no seu {{mainOffice}} e já voltou a rodar. Começa uma conversa nova aqui, com a memória.",
        notStarted: "{{name}} parou no seu {{mainOffice}} e não conseguiu voltar a rodar. Clique em Iniciar na linha correspondente."
      }
    },
    check: {
      "not-valid": {
        head: "Não foi possível verificar isto",
        line: "A falha é do app, não de algo que você fez. Nada foi transferido."
      },
      "no-agent": {
        head: "{{name}} não existe mais",
        line: "A remoção aconteceu com este painel aberto, então não há nada para transferir."
      },
      "no-office": {
        head: "Seu {{office}} não existe mais",
        line: "Foi removido enquanto este painel estava aberto, então nada pode ser transferido para lá."
      },
      orchestrator: {
        head: "{{name}} orquestra este escritório e fica sempre nele. Cada escritório tem o próprio orquestrador."
      },
      assistant: {
        head: "{{name}} tem o papel de assistente e fica sempre onde está."
      },
      moving: {
        head: "{{name}} já está em transferência",
        line: "Uma transferência de {{name}} está em andamento. Espere terminar e verifique de novo."
      },
      "no-folder": {
        head: "Não foi possível encontrar {{folder}}",
        line: "A pasta do projeto de {{name}} não foi encontrada neste computador, então não há nada para enviar. Coloque a pasta de volta e verifique de novo."
      },
      "folder-unreadable": {
        head: "Não é possível ler uma pasta em {{folder}}",
        line: "Não é possível ler uma pasta dentro de {{folder}}, então o app não sabe o que seria enviado. Nada foi enviado. Dê permissão de leitura nela à sua conta, ou tire-a de {{folder}}, e verifique de novo."
      },
      "remote-not-https": {
        head: "Ainda não é possível clonar o projeto lá",
        line: "O remoto do git de {{folder}} é um endereço SSH, {{remote}}. Seu {{office}} só clona por https. Mude o remoto para o endereço https do repositório e verifique de novo."
      },
      "no-branch": {
        head: "{{folder}} não está em nenhuma branch",
        line: "O projeto está em um commit, não em uma branch. Mude {{folder}} para uma branch e verifique de novo."
      },
      "branch-not-pushed": {
        head: "A branch {{branch}} não está no remoto",
        line: "Ela nunca recebeu push, então o seu {{office}} não pode cloná-la. Faça commit do que falta, faça push da branch e verifique de novo.",
        notCommitted: "Sem commit:"
      },
      "office-asleep": {
        head: "Seu {{office}} está dormindo, então nada pôde ser verificado.",
        line: "Acorde o escritório. A transferência é verificada de novo assim que ele acordar."
      },
      "office-not-reached": {
        head: "Não foi possível conectar ao seu {{office}}, então nada pôde ser verificado."
      },
      "office-refused": {
        head: "Seu {{office}} respondeu, mas não conseguiu dizer o que contém, então nada pôde ser verificado.",
        line: "Verifique de novo."
      },
      "office-too-old": {
        head: "Seu {{office}} é mais antigo que este app",
        line: "Seu {{office}} usa uma versão mais antiga que este app, então {{name}} ainda não muda para lá. {{name}} continua trabalhando no seu {{mainOffice}}.",
        lineBack: "Seu {{office}} usa uma versão mais antiga que este app, então nada é trazido de volta por enquanto. Nada foi alterado."
      },
      "id-taken": {
        head: "Seu {{office}} já tem um agente com este ID",
        line: "Há um agente com o ID de {{name}}, {{id}}, no seu {{office}}, e ele não foi transferido para lá a partir do seu {{mainOffice}}. O app não coloca {{name}} no lugar dele. {{name}} continua trabalhando no seu {{mainOffice}}."
      },
      removing: {
        head: "A cópia de lá ainda está sendo removida",
        line: "A remoção da cópia de {{name}} no seu {{office}} começou e ainda não terminou. Verifique de novo."
      },
      "running-there": {
        head: "{{name}} está rodando lá agora",
        line: "Um agente com o ID de {{name}} está rodando no seu {{office}}. Pare-o lá e verifique de novo."
      },
      "other-project": {
        head: "A cópia de lá contém outro projeto",
        line: "A pasta da cópia de {{name}} no seu {{office}} não é o projeto em {{folder}}, então esta transferência não a usa nem a sobrescreve. Remova essa cópia no seu {{office}} e verifique de novo."
      },
      "no-room": {
        head: "Não há espaço lá",
        memory: "Seu {{office}} está com pouca memória. Pare ou remova um agente lá e verifique de novo.",
        cpu: "A CPU do seu {{office}} está quase toda em uso. Pare ou remova um agente lá e verifique de novo, ou verifique mais tarde.",
        disk: "O disco do seu {{office}} está quase cheio. Apague arquivos lá e verifique de novo."
      },
      engine: {
        head: "{{engine}} está sem login lá",
        line: "Entre uma vez no seu {{office}}. Ele não usa o login deste computador.",
        signIn: "Entrar no {{engine}}"
      },
      "engine-unknown": {
        head: "Seu {{office}} não tem {{engine}}",
        line: "{{name}} roda com {{engine}}, e o seu {{office}} não tem esse motor. {{name}} continua trabalhando no seu {{mainOffice}}."
      },
      "copy-needs-stop": {
        head: "Para isso, {{name}} precisa parar aqui",
        line: '{{folder}} não tem remoto do git, então a pasta é enviada. Um repositório enviado enquanto {{name}} faz commits nele pode chegar corrompido. Marque "Parar {{name}} no seu {{mainOffice}}", ou pare {{name}} aqui antes. Depois verifique de novo.'
      },
      "upload-too-large": {
        head: "{{folder}} é grande demais para enviar"
      },
      "upload-too-many": {
        head: "{{folder}} tem arquivos demais para enviar"
      },
      upload: {
        line: "Tem {{size}} em {{count}} arquivos. Os limites são 1 GB e 50.000 arquivos. Nada foi enviado.",
        lineNoCount: "Os limites são 1 GB e 50.000 arquivos. Nada foi enviado.",
        heaviest: "As pastas mais pesadas dentro dela:",
        heavy: "{{name}}, {{size}}",
        after: "Tire uma delas de {{folder}}, ou transforme a pasta em um repositório git com remoto https. Depois verifique de novo."
      },
      branchNew: {
        head: "A branch {{branch}} ainda não está no remoto",
        line: "Seu {{office}} clona {{remoteBranch}} e cria {{branch}} em cima dela lá. {{branch}} não tem commits próprios, então nenhum commit fica para trás."
      },
      copyThere: {
        head: "{{name}} já tem uma cópia no seu {{office}}.",
        line: "Esta transferência usa essa cópia. A memória dela é atualizada. Nada é clonado de novo: a pasta do projeto lá fica como está, e {{name}} faz pull lá para pegar o trabalho mais recente.",
        lineFolder: "Esta transferência usa essa cópia. A memória dela é atualizada. Nada é enviado de novo: a pasta do projeto lá fica como foi enviada. O que {{name}} alterar lá não volta para esta pasta, e o trabalho novo daqui não vai para lá."
      },
      "setting-up": {
        head: "{{name}} ainda está em configuração",
        line: "Uma instalação ou um login de {{name}} está pendente neste computador. Conclua aqui e verifique de novo."
      },
      "no-copy-there": {
        head: "Seu {{office}} não tem cópia de {{name}} para trazer de volta",
        line: "A cópia foi removida lá, ou nunca chegou. Nada foi alterado aqui."
      }
    },
    checking: {
      head: "Verificando antes de mover",
      out: "Lendo {{folder}} neste computador e perguntando ao seu {{office}} o que ele já contém e se o {{engine}} está conectado lá. Isso pode levar até um minuto.",
      back: "Perguntando ao seu {{office}} sobre a cópia de {{name}} que está lá e lendo {{folder}} neste computador. Isso pode levar até um minuto."
    },
    upload: {
      what: {
        head: "{{folder}} não é um repositório git",
        line: "Em vez disso, a pasta é enviada para o seu {{office}}. O que {{name}} alterar lá não volta para esta pasta. O trabalho só volta pelo git."
      },
      noRemote: {
        head: "{{folder}} não tem remoto do git",
        line: "Em vez disso, a pasta é enviada para o seu {{office}}, com o histórico do git. O que {{name}} alterar lá não volta para esta pasta. Para o trabalho voltar, adicione um remoto com endereço https e faça push antes da transferência."
      },
      label: "Pasta a enviar",
      hiveCopy: "A nuvem recebe uma cópia das notas do escritório e da memória desta pasta. Ela não é atualizada depois da transferência.",
      size: "{{size}} em {{count}} arquivos.",
      down: "{{name}} para durante todo o envio e não trabalha nesse tempo. Uma pasta grande leva minutos. Você pode cancelar durante o envio: nesse caso, {{name}} volta a rodar aqui.",
      warn: {
        title: "Tudo o que está na pasta é enviado, inclusive arquivos ocultos como .env.",
        body: "As chaves nesses arquivos vão estar no seu {{office}}."
      },
      leftOut: {
        head1: "1 arquivo fica de fora",
        headN: "{{n}} arquivos ficam de fora",
        overCap: "mais de 50 MB",
        closedName: "um arquivo com este nome nunca é enviado",
        after: "Pastas vazias e links não são enviados. Um arquivo que pode ser executado como programa chega sem essa permissão.",
        link: "um link",
        notAFile: "não é um arquivo comum",
        badName: "um nome que não pode ser enviado",
        tooLong: "o nome ou o caminho é longo demais",
        badCharacter: "um caractere do nome não pode ser enviado",
        linkedWorktree: "um worktree do git de outro projeto, não o trabalho desta pasta",
        palaceCopy: "uma cópia antiga ou o arquivo de bloqueio do armazenamento de memória deste computador",
        icloudOnly: "só no iCloud, não neste Mac"
      }
    },
    limits: {
      lfs: {
        head: "Arquivos grandes guardados com Git LFS",
        line: "Chegam como pequenos arquivos de ponteiro, não os arquivos em si."
      },
      gitSettings: {
        head: "Configurações do Git neste computador",
        line: "Um proxy ou certificado definido só nas configurações do git daqui não é usado no seu {{office}}."
      }
    },
    cancelled: {
      line: "A transferência foi cancelada. {{name}} nunca parou e continua trabalhando no seu {{mainOffice}}.",
      head: "A transferência foi cancelada.",
      startedAgain: "{{name}} já voltou a rodar no seu {{mainOffice}}, com a conversa.",
      startedAgainNew: "{{name}} já voltou a rodar no seu {{mainOffice}}. Começa uma conversa nova aqui, com a memória.",
      notStarted: "{{name}} parou e não conseguiu voltar a rodar no seu {{mainOffice}}. Clique em Iniciar na linha correspondente, lá.",
      office: {
        cleared: "Não ficou nada desta transferência no seu {{office}}.",
        owed: "Não foi possível conectar ao seu {{office}}, então o que foi enviado continua lá por enquanto. Não pode ser iniciado e será removido na próxima vez que houver conexão com o seu {{office}}.",
        copyStays: "A cópia de {{name}} que já estava no seu {{office}} fica lá como estava, com a memória atualizada."
      }
    },
    menu: {
      runIn: "Executar em",
      setUp: "Configurar",
      head: "Executar {{name}} em",
      bringBack: "Trazer de volta"
    },
    cancelling: "Cancelando. Aguardando a clonagem no seu {{office}} terminar.",
    cutOff: {
      head: "Uma transferência de {{name}} foi interrompida quando o Munder Difflin fechou.",
      nothing: "Não ficou nada dela no seu {{office}}.",
      copy: "Ficou uma cópia de {{name}} no seu {{office}}.",
      notReached: "Ainda não houve conexão com o seu {{office}}, então não se sabe o que restou da transferência lá.",
      ok: "OK"
    },
    back: {
      here: {
        runs: "{{name}} está rodando no seu {{mainOffice}}. Para aqui enquanto a memória é copiada e depois volta a rodar, com a conversa.",
        runsCustom: "{{name}} está rodando no seu {{mainOffice}}. Para aqui enquanto a memória é copiada e depois volta a rodar, com uma conversa nova.",
        stopped: "{{name}} começa a rodar no seu {{mainOffice}} assim que a memória for copiada, com uma conversa nova."
      },
      there: {
        ticked: "A cópia fica no seu {{office}}, parada. Nenhum agendamento desse escritório vai iniciá-la.",
        notTicked: "A cópia continua rodando no seu {{office}} assim que a memória for copiada. Então {{name}} roda em dois lugares, aqui e lá, sem conversa compartilhada.",
        notTickedStopped: "A cópia no seu {{office}} está parada, e esta transferência não vai iniciá-la. Um agendamento desse escritório ainda pode iniciá-la depois."
      },
      project: {
        folderHead: "A pasta do projeto fica no seu {{office}}.",
        folderLine: "Ela foi enviada, então o que {{name}} alterou lá não volta para {{folder}}."
      }
    },
    skills: {
      head1: "1 habilidade voltou",
      headN: "{{n}} habilidades voltaram",
      line: "{{name}} não as usa aqui até você marcá-las. Uma habilidade alterada que você não marcar fica como {{name}} a tinha aqui.",
      rowNew: "{{skill}} · Nova",
      rowChanged: "{{skill}} · Alterada",
      take: "Usar as habilidades marcadas",
      taken: "{{name}} agora usa estas aqui:",
      left1: "1 habilidade ainda aguarda. {{name}} não a usa aqui.",
      leftN: "{{n}} habilidades ainda aguardam. {{name}} não as usa aqui.",
      refused: {
        head1: "1 habilidade não foi aplicada e ainda aguarda",
        headN: "{{n}} habilidades não foram aplicadas e ainda aguardam",
        line: "As habilidades de {{name}} aqui continuam como estavam.",
        "changed-here": "{{skill}}: foi alterada neste computador depois que voltou, então não é sobrescrita",
        link: "{{skill}}: o local dela aqui é acessado por um link, e o app não grava através de links",
        "too-large": "{{skill}}: maior do que o app grava em um arquivo",
        "write-failed": "{{skill}}: não foi possível gravar. Tente de novo."
      },
      noneTaken: "Nenhuma habilidade foi aplicada, e todas ainda aguardam. Tente de novo.",
      lineNew1: "{{name}} não a usa aqui até você marcá-la.",
      lineChanged1: "{{name}} não a usa aqui até você marcá-la. Até lá, fica como {{name}} a tinha aqui.",
      title: "Habilidades pendentes para {{name}}",
      waits1: "1 habilidade ainda aguarda",
      waitsN: "{{n}} habilidades ainda aguardam"
    },
    remove: {
      menu: "Remover esta cópia",
      title: "Remover esta cópia de {{name}}?",
      button: "Remover a cópia",
      buttonAgain: "Remover de novo",
      what: {
        both: "A memória da cópia e a pasta do projeto dela no seu {{office}} são excluídas.",
        memoryOnly: "A memória da cópia no seu {{office}} é excluída. Nenhuma pasta de projeto é excluída.",
        elsewhere: "A pasta em que esta cópia trabalha fica como está e não foi examinada.",
        neverArrived: "Esta cópia nunca chegou. Só é excluído o que a transferência dela levou para o seu {{office}}.",
        halfRemoved: "A remoção desta cópia começou e não terminou. O que restou dela no seu {{office}} é excluído.",
        notTouched: "Nada muda para {{name}} no seu {{mainOffice}}."
      },
      lost: {
        head: "O trabalho sem push será excluído.",
        headNoCheck: "Não foi possível verificar se há trabalho sem push.",
        headAlso: "Excluído junto com esta cópia",
        onlyHere: "Só existe nesta cópia.",
        notRepo: "A pasta do projeto da cópia não é um repositório git com remoto, então não é possível listar o que foi alterado nela lá. Tudo é excluído.",
        notChecked: "Não foi possível verificar a pasta do projeto da cópia. O trabalho nela que nunca recebeu push é excluído junto.",
        memory: "O que esta cópia aprendeu desde a última vez que voltou é excluído junto com ela.",
        mail1: "1 mensagem não lida na caixa de entrada da cópia.",
        mailN: "{{n}} mensagens não lidas na caixa de entrada da cópia.",
        mailUnknown: "Mensagens não lidas na caixa de entrada da cópia, se houver. Não foi possível contá-las.",
        files1: "1 arquivo na pasta da cópia que nenhuma transferência leva, como uma nota ou um plano.",
        filesN: "{{n}} arquivos na pasta da cópia que nenhuma transferência leva, como notas e planos.",
        filesUnknown: "Arquivos na pasta da cópia que nenhuma transferência leva, como notas e planos, se houver. Não foi possível contá-los."
      },
      skills1: "1 habilidade que voltou do seu {{office}} ainda aguarda você marcá-la. Ela será descartada.",
      skillsN: "{{n}} habilidades que voltaram do seu {{office}} ainda aguardam você marcá-las. Elas serão descartadas.",
      changed: "Isto foi verificado de novo e mudou. Nada foi excluído. Leia e depois remova a cópia.",
      wait: {
        asking: "Verificando o que seria excluído",
        removing: "Removendo a cópia"
      },
      running: {
        head: "Esta cópia está rodando",
        line: "Pare-a e depois remova-a."
      },
      moving: {
        head: "Esta cópia está em transferência",
        line: "Remova-a quando a transferência terminar."
      },
      notReached: {
        head: "Não foi possível conectar ao seu {{office}}",
        line: "Esta cópia só pode ser removida quando houver conexão. Nada foi excluído."
      },
      gone: {
        head: "Esta cópia já não existe",
        line: "Seu {{office}} não tem mais cópia de {{name}}. Não há nada para remover."
      },
      faultAsk: {
        head: "Não foi possível verificar isto"
      },
      faultPress: {
        head: "Não foi possível remover a cópia"
      },
      fault: {
        line: "A falha não foi causada por nada que você fez. Nada foi excluído.",
        lineNotKnown: "A falha não foi causada por nada que você fez. Não se sabe se algo dela foi excluído."
      },
      busy: "Esta cópia está ocupada agora, então não foi removida. Nada foi excluído. Tente de novo daqui a pouco.",
      agentMoving: "{{name}} está em transferência, então a cópia não foi removida. A transferência continua. Tente de novo quando ela terminar.",
      notRemoved: {
        head: "A cópia não foi removida por completo",
        list: "Não excluído:",
        after: "Ela não pode ser iniciada. Remova de novo para concluir."
      },
      left: {
        project: "a pasta do projeto",
        memory: "a memória",
        row: "a linha dela no seu {{office}}",
        base: "um registro da memória dela que o seu {{office}} guardava"
      },
      projectLeft: "A cópia foi removida. Ainda há uma pasta de projeto no seu {{office}}; ela não foi excluída.",
      noAnswer: {
        head: "Seu {{office}} não respondeu",
        line: "Não se sabe se a cópia foi removida."
      }
    }
  },
  office: {
    main: "Escritório principal",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "Este editor mostra arquivos do seu {{office}}.",
        body: "A janela de onde ele foi aberto agora mostra outro escritório."
      },
      closeUnsaved: {
        head: "Nada foi fechado.",
        body: "Há arquivos nesta janela com alterações não salvas. Salve-os e depois feche a janela.",
        button: "Fechar sem salvar"
      }
    },
    screen: {
      mainOnly: {
        head: "Esta tela é do seu {{mainOffice}}.",
        body: "Ela não aparece em uma janela do seu {{office}}. Os agentes do seu {{office}}, incluindo o orquestrador, estão na lista de agentes desta janela."
      }
    },
    classic: {
      greyed: "O Classic só funciona no seu {{mainOffice}}. Mude para o seu {{mainOffice}} primeiro."
    },
    notYet: {
      hint: "Ainda não disponível em escritórios",
      sentence: "Ainda não está disponível em um escritório.",
      add: {
        head: "Ainda não é possível adicionar agentes dentro de um escritório.",
        body: "Para trazer um para cá, mude para o seu {{mainOffice}} e, em um agente de lá, use Executar em.",
        button: "Mudar para {{mainOffice}}"
      }
    },
    agentMenu: {
      tools: "Ferramentas (MCP)",
      role: "Mudar a função",
      engine: "Mudar o motor ou o modelo",
      connections: "Conexões",
      remove: "Remover"
    },
    action: {
      notRunning: {
        head: "Seu {{office}} não está rodando.",
        body: "Nada foi alterado. Inicie o escritório e tente de novo."
      },
      asleep: {
        head: "Seu {{office}} está dormindo.",
        body: "Nada foi alterado. Acorde o escritório e tente de novo."
      },
      notReached: {
        head: "Não foi possível conectar ao seu {{office}}.",
        body: "Nada foi alterado. Tente de novo daqui a pouco.",
        ended: "Nada foi alterado."
      },
      refused: {
        head: "Não foi feito.",
        body: "Seu {{office}} não fez isso, e nada foi alterado. Tente de novo."
      },
      failed: {
        head: "Seu {{office}} não conseguiu concluir isso."
      },
      noAnswer: {
        head: "Seu {{office}} não respondeu.",
        body: "Não se sabe se isso foi feito. Abra o menu de {{name}} de novo para conferir.",
        rename: "Não se sabe se o nome foi alterado. A linha do agente mostra o nome atual."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "Um pagamento da sua licença Pro não foi aprovado."
    },
    awaitingCard: {
      title: "Sua licença Pro está aguardando um cartão de pagamento."
    },
    unchecked: {
      title: "O Munder Difflin não consegue verificar sua licença Pro há 14 dias.",
      note: "Ele tenta de novo a cada 15 minutos enquanto este computador está online.",
      checkAgain: "Verificar de novo"
    },
    confirmed: {
      title: "Sua licença Pro está confirmada.",
      body: "Você pode voltar para o PRO."
    },
    gone: {
      title: "Este computador não tem mais sua chave de licença Pro.",
      note: "A chave foi substituída, foi transferida para outro computador ou foi liberada deste."
    },
    ended: {
      title: "Sua licença Pro terminou.",
      body: "O Munder Difflin agora está no Classic.",
      cloudExport: "Até lá, você pode baixar a última exportação em Configurações.",
      openSettings: "Abrir Configurações",
      cloudStopped: "Seu Cloud Office parou em {{stopped}}. Tudo o que há nele fica guardado até {{deleted}} e depois é excluído, a menos que o Pro seja renovado antes disso.",
      cloudOfficeStopped: "Parado em {{stopped}}. Será excluído em {{deleted}} se você não adicionar o Cloud Office novamente.",
      cloudDeleted: "Seu Cloud Office e tudo o que havia nele foram excluídos em {{deleted}}."
    }
  },
  cloud: {
    held: {
      chip: "{{count}} aguardando",
      text: "Aguardando: há texto na caixa de {{name}}. Esta mensagem será digitada quando a caixa estiver vazia.",
      textHead: 'Aguardando: a caixa de {{name}} contém "{{head}}". Esta mensagem será digitada quando a caixa estiver vazia.',
      unread: "Aguardando: o escritório não consegue ver se a caixa de {{name}} está vazia. Esta mensagem será digitada depois da próxima mensagem enviada para lá.",
      unknown: "Aguardando: o escritório ainda não sabe o que {{name}} está fazendo. Esta mensagem será digitada depois do próximo passo.",
      paused: "Aguardando: as entregas para {{name}} estão desativadas.",
      question: "Aguardando: {{name}} tem uma pergunta aberta na tela. Esta mensagem será digitada quando ela for respondida.",
      menu: "Aguardando: há um menu aberto na tela de {{name}}. Esta mensagem será digitada quando ele for fechado.",
      codexScreen: "Aguardando: a tela de {{name}} mostra um painel do Codex, não o prompt. Esta mensagem será digitada quando o prompt voltar.",
      moment: "Só um instante: esta mensagem será digitada para {{name}} em breve.",
      working: "Aguardando: {{name}} está trabalhando. Esta mensagem será digitada quando o turno terminar.",
      unconfirmed: "Ainda sem confirmação: o escritório não informou que guarda esta mensagem para {{name}}. Ela fica aqui até ser digitada.",
      notTaken: "Sem confirmação: isto foi digitado para {{name}} sem sinal de que foi recebido. Não é digitado de novo sozinho; Enviar mesmo assim digita mais uma vez.",
      now: {
        title: "Digitar esta mensagem para {{name}} agora, seja o que for que ela aguarda. O que alguém deixou na caixa vai antes para a sua caixa de mensagem.",
        done: "Esta mensagem é digitada para {{name}} agora.",
        doneKept: "A caixa de {{name}} foi limpa e o texto foi para a sua caixa de mensagem. Esta mensagem é digitada para {{name}} agora.",
        waitsKept: "A caixa de {{name}} foi limpa e o texto foi para a sua caixa de mensagem, mas esta mensagem ainda aguarda. A linha abaixo dela diz por quê.",
        typed: "Esta mensagem já foi digitada para {{name}}.",
        gone: "{{name}} não está em execução, então esta mensagem aguarda o próximo início.",
        busy: "O escritório está digitando para {{name}} agora. Tente de novo em um instante.",
        unread: "O escritório não consegue ver a caixa de {{name}}, então nada foi digitado. Esta mensagem ainda aguarda.",
        not: "Esta mensagem não foi digitada, então ainda aguarda {{name}}.",
        old: "Seu Cloud Office roda uma versão mais antiga e ainda não pode enviar uma única mensagem na hora. Esta mensagem ainda aguarda {{name}}.",
        oldTitle: "Seu Cloud Office roda uma versão mais antiga e ainda não pode fazer isso."
      },
      edit: {
        title: "Trazer esta mensagem de volta para a sua caixa de mensagem para mudá-la e enviá-la de novo. {{name}} só a recebe depois disso.",
        done: "Trazida de volta. O texto está na sua caixa de mensagem. Mude e envie de novo. {{name}} só a recebe depois disso.",
        old: "Seu Cloud Office roda uma versão mais antiga e ainda não pode trazer mensagens de volta. Esta mensagem ainda aguarda {{name}}.",
        oldTitle: "Seu Cloud Office roda uma versão mais antiga e ainda não pode trazer mensagens de volta."
      },
      cancel: {
        title: "Cancelar esta mensagem. {{name}} não vai recebê-la.",
        done: "Cancelada. {{name}} não vai receber esta mensagem.",
        gone: "Esta mensagem não aguarda mais {{name}}.",
        typed: "Esta mensagem já foi digitada para {{name}}, então não pode ser cancelada.",
        busy: "Esta mensagem está sendo digitada para {{name}} agora, então não foi cancelada.",
        not: "Seu Cloud Office não cancelou esta mensagem, então ela ainda aguarda {{name}}.",
        old: "Seu Cloud Office roda uma versão mais antiga e ainda não pode cancelar mensagens. Esta mensagem ainda aguarda {{name}}.",
        oldTitle: "Seu Cloud Office roda uma versão mais antiga e ainda não pode cancelar mensagens.",
        local: "Removida desta lista. Foi enviada antes de o seu Cloud Office responder, então ainda pode chegar a {{name}}."
      },
      anyway: {
        button: "Enviar mesmo assim",
        workingTitle: "Digitar esta mensagem para {{name}} agora, enquanto trabalha",
        againTitle: "Digitar esta mensagem para {{name}} mais uma vez. Confira o terminal antes: ela pode já ter entrado.",
        againDone: "Esta mensagem é digitada de novo para {{name}} agora.",
        workingDone: "Esta mensagem é digitada para {{name}} agora, enquanto trabalha.",
        workingWaits: "Esta mensagem ainda aguarda {{name}}. A linha abaixo dela diz por quê.",
        busy: "Limpando a caixa…",
        title: "Limpar a caixa de {{name}}, passar o texto para a sua caixa de mensagem e então enviar esta mensagem",
        done: "A caixa de {{name}} foi limpa. O texto foi para a sua caixa de mensagem, e esta mensagem será digitada em seguida.",
        doneWaits: "A caixa de {{name}} foi limpa, mas desde então uma tecla foi digitada lá, então esta mensagem aguarda. O texto foi para a sua caixa de mensagem.",
        doneEmpty: "A caixa de {{name}} está vazia agora, e esta mensagem será digitada em seguida.",
        still: "A caixa de {{name}} ainda mostra texto, então esta mensagem aguarda.",
        stillKept: "A caixa de {{name}} ainda mostra texto, então esta mensagem aguarda. O texto foi para a sua caixa de mensagem.",
        gone: "O terminal de {{name}} não está em execução, então nada foi limpo.",
        goneKept: "O terminal de {{name}} parou enquanto a caixa era limpa. O texto foi para a sua caixa de mensagem.",
        not: "A caixa de {{name}} não foi limpa, então esta mensagem aguarda.",
        notKept: "A caixa de {{name}} não foi limpa, então esta mensagem aguarda. O texto foi para a sua caixa de mensagem."
      }
    },
    agent: {
      read: {
        inbox: "Lendo a caixa de entrada de {{name}} do seu {{office}}",
        tasks: "Lendo as tarefas de {{name}} do seu {{office}}",
        temps: "Lendo os agentes temporários do seu {{office}}",
        history: "Lendo o histórico de {{name}} do seu {{office}}",
        details: "Lendo os detalhes de {{name}} do seu {{office}}"
      },
      stale: {
        word: "Dados anteriores.",
        inbox: "Não foi possível ler a caixa de entrada de {{name}} agora. Última leitura desta lista: {{time}}.",
        tasks: "Não foi possível ler as tarefas de {{name}} agora. Última leitura desta lista: {{time}}.",
        temps: "Não foi possível ler os agentes temporários agora. Última leitura desta lista: {{time}}.",
        history: "Não foi possível ler o histórico de {{name}} agora. Última leitura: {{time}}.",
        details: "Não foi possível ler os detalhes de {{name}} agora. Última leitura: {{time}}. Nada aqui pode ser alterado até o seu {{office}} responder."
      },
      none: {
        inbox: "Não foi possível ler a caixa de entrada de {{name}} do seu {{office}}.",
        tasks: "Não foi possível ler as tarefas de {{name}} do seu {{office}}.",
        temps: "Não foi possível ler os agentes temporários do seu {{office}}.",
        history: "Não foi possível ler o histórico de {{name}} do seu {{office}}.",
        details: "Não foi possível ler os detalhes de {{name}} do seu {{office}}."
      },
      readAgain: "Ler de novo",
      readOnly: "Somente leitura até o seu {{office}} responder.",
      ideOff: "Os arquivos do seu {{office}} não abrem na IDE.",
      box: {
        paused: "a digitação fica pausada até a conexão voltar",
        offline: "este computador está offline",
        hint: "vai para a caixa de entrada no seu {{office}}",
        delivering: "Entregando",
        delivered: "Entregue na caixa de entrada de {{name}} no seu {{office}}.",
        notDelivered: {
          word: "Não entregue.",
          unreachable: "Não foi possível acessar o seu {{office}}. Sua mensagem continua na caixa.",
          refused: "O seu {{office}} não aceitou a mensagem. Sua mensagem continua na caixa."
        },
        unconfirmed: {
          word: "Sem confirmação.",
          text: "O seu {{office}} não respondeu a tempo. A mensagem pode ter chegado, então não a envie de novo: ela fica na lista acima até ser digitada."
        },
        notSteered: {
          word: "Sem redirecionar.",
          text: "O seu {{office}} não aceitou. Sua mensagem continua na caixa."
        },
        why: {
          starting: "O seu {{office}} está iniciando. Envie quando ele estiver funcionando.",
          link: "Sem conexão com o seu {{office}}. O título dele na lista de agentes diz o motivo.",
          signIn: "Primeiro entre no {{engine}} no seu {{office}}.",
          agentStopped: "{{name}} não está em execução. Inicie pela lista de agentes.",
          agentStarting: "{{name}} está iniciando. Envie quando estiver funcionando."
        }
      },
      tooOld: "Seu {{office}} precisa de uma atualização para isso.",
      notRunning: "{{name}} não está em execução.",
      compactHeld: "{{name}} está ocupado, então nada foi compactado. Tente de novo quando estiver livre.",
      compactFailed: "Não foi possível compactar {{name}}. Tente de novo."
    },
    teamInactive: "Sua equipe não está ativa agora, então o Cloud Office dela não pode ser usado. Fale com o administrador da sua equipe.",
    none: {
      line: "Você ainda não tem um Cloud Office."
    },
    open: {
      button: "Abrir Cloud Office",
      short: "Abrir",
      line: "Seu Cloud Office está em execução. Abra para ver seus agentes.",
      failed: {
        noDevice: "Sua conta não está aceitando solicitações deste computador no momento. Confirme este computador e tente de novo.",
        noAccess: "Esta conta não tem um Cloud Office no momento.",
        other: "Não foi possível abrir seu Cloud Office. Tente de novo em instantes."
      }
    },
    "export": {
      head: "Exportação de {{day}}",
      what: "Cerca de {{size}}. Os agentes do seu escritório, a memória deles e os projetos, em um único arquivo .tar.",
      left: "Os logins e as chaves salvas não estão incluídos. O escritório e esta exportação serão excluídos em {{deleted}}.",
      download: "Baixar",
      fileName: "Exportação do Cloud Office {{day}}.tar",
      progress: "{{done}} de cerca de {{size}}",
      saved: "Salvo em {{folder}} como {{file}}.",
      savedChip: "Salvo",
      failed: {
        word: "Não foi possível baixar a exportação.",
        noAnswer: "Nosso servidor não respondeu. Nada foi salvo.",
        stopped: "O download parou antes do fim. A parte salva até então foi removida."
      },
      altered: {
        word: "Esta exportação não passou na verificação.",
        text: "O que chegou não é o que foi salvo em {{day}}, então o arquivo não foi mantido.",
        ifSame: "Se acontecer de novo, escreva para support@harnessmd.com."
      },
      space: {
        word: "Espaço insuficiente.",
        darwin: "Este Mac precisa de cerca de {{size}} livres para salvá-la.",
        other: "Este computador precisa de cerca de {{size}} livres para salvá-la."
      },
      none: {
        head: "Não há exportação para baixar.",
        text: "Nenhuma exportação do seu Cloud Office terminou antes de ele parar."
      },
      writeToUs: "Escreva para nós em support@harnessmd.com."
    },
    settings: {
      licenceStopped: "Parado em {{stopped}}. Será excluído em {{deleted}} se o Pro não for renovado.",
      officeStopped: "Parado em {{stopped}}. Será excluído em {{deleted}} se você não adicionar o Cloud Office novamente.",
      licenceDeleted: "Excluído em {{deleted}}.",
      chip: {
        stopped: "Parado",
        deleted: "Excluído"
      }
    },
    size: {
      title: "Tamanho",
      intro: "O tamanho da máquina do seu Cloud Office. Ela roda para sempre.",
      cpu: "CPU",
      memory: "Memória",
      disk: "Disco",
      cpuValue_one: "1 vCPU",
      cpuValue_other: "{{count}} vCPU",
      cpuValue_many: "{{count}} vCPU",
      gb: "{{count}} GB",
      diskNote: "O disco só pode crescer. Não dá para diminuí-lo.",
      smaller: "Menor que o atual",
      cost: "Cerca de {{cost}} por mês pelos preços da Fly",
      costWhy: "Uma estimativa com base nos preços publicados pela Fly, consultados em {{date}}.",
      fits: "Não há um número fixo de agentes: num tamanho maior cabem mais.",
      now: "Agora: {{cpu}}, {{memory}} de memória, {{disk}} de disco.",
      button: "Redimensionar",
      confirm: {
        title: "Redimensionar seu Cloud Office?",
        fromTo: "De {{from}} para {{to}}.",
        restartTitle: "Ele vai reiniciar.",
        restart: "Seu Cloud Office reinicia para mudar a CPU ou a memória. Isso leva alguns segundos; os agentes voltam quando ele estiver funcionando.",
        growRestartTitle: "Ele pode reiniciar.",
        growRestart: "Às vezes a Fly reinicia seu Cloud Office para aumentar o disco. Isso leva alguns segundos; os agentes voltam quando ele estiver funcionando.",
        growTitle: "O disco só cresce.",
        grow: "Depois disso, o disco não poderá ficar menor que {{disk}}."
      },
      busy: "Seu Cloud Office está reiniciando. Ele volta em alguns segundos.",
      busyDisk: "O disco do seu Cloud Office está crescendo. Ele pode reiniciar por alguns segundos.",
      chip: "Redimensionando",
      doneTitle: "Redimensionado.",
      done: "Seu Cloud Office agora tem {{cpu}}, {{memory}} de memória e um disco de {{disk}}.",
      refused: {
        title: "Não redimensionado.",
        busy: "Seu Cloud Office está ocupado com outra mudança. Ele continua como estava. Tente de novo em um minuto.",
        tooSmall: "O disco não pode ficar menor do que é agora, {{disk}}. Tudo continua como estava.",
        off: "O redimensionamento está desativado. Seu Cloud Office continua como estava.",
        fly: "A Fly recusou a mudança. Seu Cloud Office continua como estava. Tente de novo.",
        failedTitle: "Redimensionamento não concluído.",
        failed: "O redimensionamento não terminou, ou o app não conseguiu saber como ele acabou. Seu Cloud Office pode estar como estava, ou ter só o disco novo. Confira os tamanhos ao lado de Agora e tente de novo."
      },
      costList: "{{cost}} por mês",
      nowUnread: "Não foi possível ler o tamanho agora.",
      notOffered: "O tamanho do seu Cloud Office não pode ser alterado aqui.",
      notRead: "Não foi possível ler os tamanhos agora. Seu Cloud Office continua como estava."
    },
    enable: {
      title: "Cloud Office",
      menu: "Ver Cloud Office",
      fact: {
        what: "Seu próprio computador na nuvem, com o próprio orquestrador. Os agentes de lá continuam trabalhando com este notebook fechado.",
        limit: "Quantos agentes couberem na sua máquina, incluindo o orquestrador. Quando a CPU, a memória ou o disco estão quase cheios, um agente novo não pode iniciar até haver espaço: pare ou remova um agente, ou apague arquivos lá.",
        sleep: "Ele fica sempre ligado, dia e noite.",
        samePrice: "O preço é o mesmo, não importa quanto ele trabalhe.",
        plan: "Os agentes usam seu próprio plano do Claude ou do ChatGPT. Você entra uma vez só no Cloud Office.",
        data: "Seu código e suas notas lá são seus.",
        dataCopy: "Uma cópia é salva todos os dias, e você pode baixá-la quando quiser."
      },
      price: "por {{days}} dias, além do Pro",
      once: "Pagamento único. Não renova sozinho.",
      free: "Um Cloud Office vem com o Max, que inclui o Pro.",
      notOpen: "O Cloud Office ainda não está disponível para todas as contas Pro. Estamos liberando uma conta de cada vez.",
      addOnNeeded: "Um Cloud Office vem com o Max, que inclui o Pro. Assine o Max no nosso site e depois configure aqui.",
      button: {
        addOn: "Assinar Max",
        notNow: "Agora não",
        seePro: "Ver o Pro",
        tryAgain: "Tentar de novo",
        close: "Fechar",
        create: "Criar meu Cloud Office",
        hide: "Ocultar",
        later: "Mais tarde",
        signIn: "Próximo: entrar",
        tryNow: "Tentar agora",
        settingUp: "Configurando",
        connect: "Conectar este computador"
      },
      paid: {
        word: "Obrigado.",
        text: "Seu Cloud Office está sendo preparado. Falta escolher uma coisa antes."
      },
      starting: {
        word: "Configurando.",
        text: "Seu Cloud Office está sendo preparado agora. Leva cerca de um minuto. Você pode fechar isto."
      },
      slow: {
        word: "Está demorando mais que o normal.",
        text: "Normalmente leva cerca de um minuto. Ainda estamos tentando. Você pode esperar, fechar isto ou tentar de novo."
      },
      retrying: {
        word: "Não deu certo.",
        text: "A solicitação de configuração falhou. Tentamos de novo a cada 30 segundos. Você pode esperar, fechar isto ou tentar de novo agora."
      },
      stillStarting: {
        word: "Ainda iniciando.",
        reserve: "Reservar seu computador está demorando mais que o normal. Tentamos de novo sozinhos a cada 30 segundos e avisaremos aqui quando estiver pronto.",
        start: "Seu computador já está reservado e está demorando mais que o normal para iniciar. Tentamos de novo sozinhos a cada 30 segundos e avisaremos aqui quando estiver pronto."
      },
      engine: {
        label: "Escolha em que o orquestrador vai rodar",
        hint: "O orquestrador comanda o Cloud Office. Ele usa o plano com que você entrar lá.",
        once: "Isso é definido uma vez só. Você pode mudar até criar seu Cloud Office.",
        choose: "Escolher",
        chosen: "Escolhido",
        footNone: "Escolha um motor primeiro."
      },
      step: {
        reserve: "Reservando seu computador",
        start: "Iniciando a máquina",
        michael: "Iniciando o orquestrador"
      },
      create: {
        foot: "Cerca de um minuto. Você pode fechar isto."
      },
      ready: {
        word: "Seu Cloud Office está pronto.",
        text: "O orquestrador já está lá. Agora entre no {{engine}} nele para que seus agentes possam começar."
      },
      notCreated: {
        word: "Ainda não foi criado.",
        text: "Não conseguimos reservar um computador para você agora. Continuamos tentando e avisaremos aqui quando estiver pronto.",
        textTerm: "Não conseguimos reservar um computador para você agora. Continuamos tentando e avisaremos aqui quando estiver pronto. Seus {{days}} dias começam a contar a partir daí.",
        textStart: "Seu computador está reservado, mas não iniciou a tempo. Toque em Tentar agora e avisaremos aqui quando estiver pronto.",
        textStartTerm: "Seu computador está reservado, mas não iniciou a tempo. Toque em Tentar agora e avisaremos aqui quando estiver pronto. Seus {{days}} dias começam a contar a partir daí."
      },
      offline: {
        word: "Offline.",
        text: "Este computador está offline. Adicione o Cloud Office quando estiver online de novo."
      },
      chip: {
        settingUp: "Configurando"
      },
      settingUpLine: "Iniciando seu Cloud Office pela primeira vez. Cerca de um minuto.",
      problem: {
        failed: {
          word: "Ainda não foi criado.",
          text: "Algo do nosso lado impediu, e alguém da nossa equipe precisa resolver. Volte aqui mais tarde."
        },
        noDevice: {
          word: "Conecte este computador primeiro.",
          text: "Sua conta não está aceitando solicitações deste computador no momento, então não é possível configurar um Cloud Office a partir dele. Conecte-o em Configurações, Conexões."
        },
        removed: {
          word: "Removido.",
          text: "Este Cloud Office foi removido e não está mais em execução."
        },
        stopped: {
          word: "Parado."
        },
        rate_limited: {
          word: "Tentativas demais.",
          text: "Aguarde um momento e tente de novo."
        },
        server_error: {
          word: "Ainda não foi criado.",
          text: "Nosso servidor teve um problema. Tente de novo em instantes."
        },
        invalid_body: {
          word: "Não foi criado.",
          text: "Nosso servidor não aceitou esta configuração, então tentar de novo dá a mesma resposta. É provável que ele ainda não rode o motor escolhido. Escolha outro motor ou aguarde uma atualização."
        },
        upstream_unavailable: {
          word: "Desativado.",
          text: "Os Cloud Offices não estão ativados no momento. Tente de novo mais tarde."
        },
        not_available: {
          word: "Não está nesta versão.",
          text: "Esta versão do Munder Difflin não consegue acessar o Cloud Office."
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Recolher o Sandbox Office",
      show: "Mostrar o Sandbox Office",
      elsewhere: "Seu Sandbox Office está aberto em outra cópia do Munder Difflin neste Mac. Ele só pode ficar aberto em um lugar por vez.",
      down: {
        tooOld: "Seu Sandbox Office foi configurado com outra versão do Munder Difflin, e esta versão não consegue se conectar a ele. Seu trabalho lá está preservado.",
        signedOut: "Seu Sandbox Office não aceitou a chave deste app, então o app não consegue se conectar a ele. Seu trabalho lá está preservado."
      },
      line: {
        connecting: "Conectando ao seu Sandbox Office.",
        down: "Não foi possível acessar seu Sandbox Office."
      },
      signin: {
        where: "No seu Sandbox Office",
        claude: {
          footer: "O código vai direto para o Claude Code no seu Sandbox Office. Nós não o armazenamos.",
          done: "O Claude Code está conectado no seu Sandbox Office. Os agentes já podem começar aqui.",
          notSent: "O código não chegou ao seu Sandbox Office. Clique em Continuar para enviá-lo de novo."
        },
        codex: {
          done: "O Codex está conectado no seu Sandbox Office. Os agentes já podem começar aqui.",
          footer: "O código vai direto para o Codex no seu Sandbox Office. Nós não o armazenamos.",
          notSent: "O código não chegou ao seu Sandbox Office. Clique em Continuar para enviá-lo de novo."
        },
        antigravity: {
          footer: "O código vai direto para o Antigravity no seu Sandbox Office. Nós não o armazenamos.",
          done: "O Antigravity está conectado no seu Sandbox Office. Os agentes já podem começar aqui.",
          notSent: "O código não chegou ao seu Sandbox Office. Clique em Continuar para enviá-lo de novo."
        },
        grok: {
          footer: "O código vai direto para o Grok no seu Sandbox Office. Nós não o armazenamos.",
          done: "O Grok está conectado no seu Sandbox Office. Os agentes já podem começar aqui.",
          notSent: "O código não chegou ao seu Sandbox Office. Clique em Continuar para enviá-lo de novo."
        },
        opencode: {
          footer: "O código vai direto para o OpenCode no seu Sandbox Office. Nós não o armazenamos.",
          done: "O OpenCode está conectado no seu Sandbox Office. Os agentes já podem começar aqui.",
          notSent: "O código não chegou ao seu Sandbox Office. Clique em Continuar para enviá-lo de novo."
        },
        dropped: {
          text: "A conexão com seu Sandbox Office caiu. Comece de novo."
        }
      }
    },
    fold: "Recolher o Cloud Office",
    show: "Mostrar o Cloud Office",
    state: {
      awake: "Conectado",
      asleep: "Dormindo",
      waking: "Acordando",
      connecting: "Conectando",
      reconnecting: "Reconectando",
      offline: "Offline",
      down: "Desconectado",
      recovering: "Recuperando",
      elsewhere: "Aberto em outro lugar",
      off: "Desativado"
    },
    usageNoLimit: "{{running}} rodando",
    elsewhere: "Seu Cloud Office está aberto no Munder Difflin em outro computador. Ele só pode ficar aberto em um lugar por vez.",
    useHere: "Usar aqui",
    down: {
      tooOld: "Este app está desatualizado para o seu Cloud Office. Atualize o Munder Difflin.",
      signedOut: "Seu Cloud Office não aceitou a chave deste computador."
    },
    line: {
      behind: "Em uma versão anterior: algumas coisas ainda não funcionam.",
      behindTitle: "Seu Cloud Office roda uma versão mais antiga que este app, então alguns recursos deste app não funcionam lá até atualizarmos. Você não precisa fazer nada.",
      connecting: "Conectando ao seu Cloud Office.",
      asleep: "Dormindo desde {{time}}. Ele acorda quando você abre um agente aqui.",
      asleepNoTime: "Dormindo. Ele acorda quando você abre um agente aqui.",
      waking: "Acordando. Isso leva alguns segundos. Seus agentes continuam de onde pararam.",
      reconnecting: "A conexão caiu. Tentando de novo em {{n}} s. A digitação fica pausada até ela voltar.",
      reconnectingNoTime: "A conexão caiu. Tentando de novo. A digitação fica pausada até ela voltar.",
      offline: "Este computador está offline. Seu {{office}} roda na própria máquina e não precisa deste app para continuar. Última atualização: {{time}}.",
      offlineNoTime: "Este computador está offline. Seu {{office}} roda na própria máquina e não precisa deste app para continuar.",
      down: "Não foi possível acessar seu Cloud Office. Ele roda na própria máquina e não precisa deste app para continuar.",
      recovering: "Movendo seu Cloud Office para uma nova máquina. Cerca de {{n}} minutos.",
      recoveringNoTime: "Movendo seu Cloud Office para uma nova máquina.",
      off: "Seu Cloud Office está desativado nesta conta.",
      stopped: "Paramos seu Cloud Office. Ele fica parado até que o iniciemos de novo."
    },
    empty: {
      title: "Ainda não há agentes aqui.",
      body: "Adicione um para começar a trabalhar neste escritório."
    },
    strip: {
      lead: "Entre em um destes: {{engines}}. Um já basta para continuar.",
      signInWord: "Entrar",
      optional: "Opcional",
      signin: "É preciso entrar"
    },
    cap: {
      title: "Limite de tokens de {{name}}",
      where: "No seu {{office}}",
      lead: "Quando {{name}} usar essa quantidade de tokens, a execução para, e a linha mostra isso. Você pode aumentar o limite e iniciar de novo.",
      field: "Limite de tokens",
      unit: "tokens",
      placeholder: "Sem limite",
      none: "Sem limite. {{name}} não para por causa de tokens.",
      set: "{{name}} para quando usar {{cap}} tokens.",
      used: "Usados até agora: {{used}} tokens.",
      clear: "Limpe o campo para remover o limite.",
      save: "Salvar",
      invalid: "Digite um número inteiro de tokens, de 1 a 10 bilhões, ou limpe o campo para ficar sem limite.",
      notSaved: "O limite não foi salvo: seu {{office}} não está conectado. Nada foi alterado.",
      under: {
        word: "{{name}} já usou mais do que isso.",
        body: "Salvar faz {{name}} parar. Para continuar trabalhando, defina um limite acima de {{used}}.",
        save: "Salvar e parar {{name}}"
      }
    },
    row: {
      neverStarted: "Nunca rodou aqui",
      modelRefused: {
        line: "{{model}} não está no plano conectado ao Cloud Office. Usar o padrão, {{default}}?",
        use: "Usar"
      },
      retired: "Aposentado no notebook",
      retiredCloud: "Aposentado no Cloud Office",
      remove: "Remover",
      stopped: "Parado",
      starting: "Iniciando",
      asleep: "Dormindo",
      failed: "Falha ao iniciar",
      memoryTip: "Seu {{office}} está com pouca memória, então {{name}} não pode iniciar agora. Pare ou remova um agente lá e tente de novo, ou tente mais tarde.",
      memoryWait: "Seu {{office}} está com pouca memória, então {{name}} ainda não começou. Ele começa sozinho quando houver espaço. Para abrir espaço agora, pare ou remova um agente lá.",
      cpuTip: "A CPU do seu {{office}} está quase toda em uso, então {{name}} não pode iniciar agora. Pare ou remova um agente lá e tente de novo, ou tente mais tarde.",
      cpuWait: "A CPU do seu {{office}} está quase toda em uso, então {{name}} ainda não começou. Ele começa sozinho quando houver espaço. Para abrir espaço agora, pare ou remova um agente lá.",
      diskTip: "O disco do seu {{office}} está quase cheio, então {{name}} não pode iniciar agora. Apague arquivos lá e tente de novo.",
      diskWait: "O disco do seu {{office}} está quase cheio, então {{name}} ainda não começou. Ele começa sozinho quando houver espaço. Para abrir espaço agora, apague arquivos lá.",
      fullTip: "Seu {{office}} não tem espaço para outro agente agora, então {{name}} não pode iniciar. Pare ou remova um agente lá e tente de novo, ou tente mais tarde.",
      signInFirst: "Entre no {{engine}} primeiro",
      needsYou: "{{name}} está esperando sua resposta. Abra para responder no terminal.",
      needsYouOpen: "{{name}} está esperando sua resposta no terminal.",
      heldBySchedule: "Você parou {{name}}, então os agendamentos não iniciam esse agente. As mensagens deles ficam na caixa de entrada até você iniciar o agente de novo.",
      menu: {
        more: "Mais opções de {{name}}",
        open: "Abrir",
        stop: "Parar",
        cap: "Limite de tokens",
        noCap: "Sem limite"
      },
      cap: {
        agent: "{{name}} usou {{used}} do limite de {{cap}} tokens e parou. Aumente o limite acima disso e inicie de novo.",
        agentRefused: "Não iniciou. {{name}} ainda está acima do limite de tokens: {{used}} usados, limite {{cap}}. Aumente o limite acima disso primeiro.",
        strip: "Limite de tokens atingido",
        button: "Mudar o limite",
        line: "{{used}} de {{cap}} tokens usados"
      },
      stop: {
        title: "Parar {{name}} no {{office}}?",
        body: "Só para {{name}} no {{office}}. Uma etapa em andamento é interrompida. A memória, os arquivos e a conversa ficam guardados para quando você iniciar de novo.",
        confirm: "Parar {{name}}",
        failed: "Não foi possível parar {{name}}. Tente de novo pelo menu."
      }
    },
    button: {
      start: "Iniciar",
      wake: "Acordar",
      tryAgain: "Tentar de novo",
      writeToUs: "Copiar e-mail"
    },
    signin: {
      title: {
        antigravity: "Entrar no Antigravity",
        grok: "Entrar no Grok",
        opencode: "Entrar no OpenCode",
        claude: "Entrar no Claude Code",
        codex: "Entrar no Codex"
      },
      where: {
        cloud: "No seu Cloud Office"
      },
      starting: "Iniciando o login.",
      looking: "Verificando se o {{engine}} já está conectado.",
      claude: {
        introShort: "Entre com seu próprio plano do Claude.",
        intro: "Entre com seu próprio plano do Claude. Isso abre a página de login do Claude no navegador.",
        step1: "Abra a página de login e aprove.",
        step2: "Copie o código exibido e cole aqui.",
        step1Address: "Abra este endereço no navegador e aprove.",
        step2Paste: "Copie o código que a página mostra e cole aqui.",
        step2Device: "Digite este código nessa página.",
        waitingPage: "Esperando você terminar na página.",
        codeLabel: "Código",
        footer: "O código vai direto para o Claude Code no seu Cloud Office. Nós não o armazenamos.",
        notSent: "O código não chegou ao seu Cloud Office. Clique em Continuar para enviá-lo de novo.",
        done: "O Claude Code está conectado no seu Cloud Office. Os agentes já podem começar aqui.",
        failed: "Esse código não funcionou ou expirou. Comece de novo para receber outro.",
        expired: "O código expirou. Comece de novo para receber outro."
      },
      codex: {
        introShort: "Entre com seu próprio plano do ChatGPT.",
        intro: "Entre com seu próprio plano do ChatGPT.",
        step1: "Abra a página de login.",
        step2: "Digite este código lá:",
        waiting: "Esperando você terminar na página de login.",
        step1Address: "Abra este endereço no navegador e entre.",
        step2Paste: "Copie o código que a página mostra e cole aqui.",
        step2Device: "Digite este código nessa página.",
        waitingPage: "Esperando você terminar na página.",
        codeLabel: "Código",
        footer: "O código vai direto para o Codex no seu Cloud Office. Nós não o armazenamos.",
        notSent: "O código não chegou ao seu Cloud Office. Clique em Continuar para enviá-lo de novo.",
        done: "O Codex está conectado no seu Cloud Office. Os agentes já podem começar aqui.",
        failed: "Esse código não funcionou ou expirou. Comece de novo para receber outro.",
        expired: "O código expirou. Comece de novo para receber outro."
      },
      antigravity: {
        introShort: "Entre com sua própria conta do Google.",
        intro: "Entre com sua própria conta do Google.",
        step1Address: "Abra este endereço no navegador e aprove.",
        step2Paste: "Copie o código que a página mostra e cole aqui.",
        step2Device: "Digite este código nessa página.",
        waitingPage: "Esperando você terminar na página.",
        codeLabel: "Código",
        footer: "O código vai direto para o Antigravity no seu Cloud Office. Nós não o armazenamos.",
        notSent: "O código não chegou ao seu Cloud Office. Clique em Continuar para enviá-lo de novo.",
        done: "O Antigravity está conectado no seu Cloud Office. Os agentes já podem começar aqui.",
        failed: "Esse código não funcionou ou expirou. Comece de novo para receber outro.",
        expired: "O código expirou. Comece de novo para receber outro.",
        method: {
          google: "Conta do Google",
          cloud: "Projeto do Google Cloud",
          text: "O Antigravity pergunta como você quer entrar. Escolha sua conta do Google ou um projeto do Google Cloud usado no seu trabalho. O terminal mostra o menu do próprio Antigravity."
        },
        terms: {
          intro: "O Antigravity pede que você leia os termos dele antes de começar. O texto abaixo é dele.",
          textLabel: "Termos do Antigravity",
          link: {
            terms: "Termos de Serviço",
            privacy: "Política de Privacidade",
            cloudTerms: "Termos do Google Cloud"
          },
          boxNote: "Opcional. Deixe desmarcada para dizer não.",
          footer: "Sua escolha vai direto para o Antigravity. Nunca marcamos a caixa por você.",
          notSent: "Sua escolha não chegou ao Antigravity. Pressione Continuar para enviá-la de novo.",
          finishing: "O Antigravity está concluindo a configuração"
        }
      },
      grok: {
        introShort: "Entre com seu próprio plano do Grok.",
        intro: "Entre com seu próprio plano do Grok.",
        step1Address: "Abra este endereço no navegador e entre.",
        step2Paste: "Copie o código que a página mostra e cole aqui.",
        step2Device: "Digite este código nessa página.",
        waitingPage: "Esperando você terminar na página.",
        codeLabel: "Código",
        footer: "O código vai direto para o Grok no seu Cloud Office. Nós não o armazenamos.",
        notSent: "O código não chegou ao seu Cloud Office. Clique em Continuar para enviá-lo de novo.",
        done: "O Grok está conectado no seu Cloud Office. Os agentes já podem começar aqui.",
        failed: "Esse código não funcionou ou expirou. Comece de novo para receber outro.",
        expired: "O código expirou. Comece de novo para receber outro."
      },
      opencode: {
        introShort: "Entre no provedor que você usa com o OpenCode.",
        intro: "Entre no provedor que você usa com o OpenCode.",
        step1Address: "Abra este endereço no navegador e entre.",
        step2Paste: "Copie o código que a página mostra e cole aqui.",
        step2Device: "Digite este código nessa página.",
        waitingPage: "Esperando você terminar na página.",
        codeLabel: "Código",
        footer: "O código vai direto para o OpenCode no seu Cloud Office. Nós não o armazenamos.",
        notSent: "O código não chegou ao seu Cloud Office. Clique em Continuar para enviá-lo de novo.",
        done: "O OpenCode está conectado no seu Cloud Office. Os agentes já podem começar aqui.",
        failed: "Esse código não funcionou ou expirou. Comece de novo para receber outro.",
        expired: "O código expirou. Comece de novo para receber outro."
      },
      code: {
        placeholder: "Cole o código",
        waiting: "Aguardando o código.",
        noHash: "Copie o código inteiro. Ele tem um # no meio.",
        checking: "Verificando o código."
      },
      done: {
        word: "Conectado"
      },
      failed: {
        word: "Não conectado"
      },
      fallback: {
        textAddress: "O Munder Difflin não conseguiu ler um endereço de login. Se o terminal abaixo mostrar um, ele começa com https: copie tudo e abra no navegador. Se não mostrar nenhum, clique em Começar de novo.",
        textSetup: "O Antigravity pede mais uma coisa durante a configuração. Responda no terminal abaixo.",
        textSetAside: "O Munder Difflin não mostra o endereço que este login forneceu, porque não é um endereço que ele consiga verificar. Termine no terminal abaixo só se você souber para onde esse endereço leva.",
        word: "Termine no terminal",
        text: "Não conseguimos ler o endereço da página de login. Termine no terminal abaixo.",
        notOpened: "O Munder Difflin não abriu esta página de login para você. Termine no terminal abaixo."
      },
      terminal: {
        footer: "Este é o login do próprio {{engine}}. O que você digitar vai direto para ele.",
        label: "Terminal"
      },
      dropped: {
        word: "Conexão perdida",
        text: "A conexão com seu Cloud Office caiu. Comece de novo."
      },
      offline: {
        word: "Offline",
        text: "Este computador está offline. Entre quando estiver online de novo."
      },
      asleep: {
        word: "Dormindo",
        text: "Seu Cloud Office está dormindo. Ao entrar, ele acorda."
      },
      secret: {
        show: "Mostrar",
        hide: "Ocultar"
      },
      again: {
        signOut: "Para sair, vá em Configurações, Cloud Office.",
        button: "Entrar de novo"
      },
      engines: {
        forNowList: "Por enquanto seu {{office}} funciona com {{engines}}, e outros estão a caminho.",
        forNow: "Por enquanto seu {{office}} funciona com Claude Code e Codex, e outros estão a caminho."
      },
      address: {
        label: "Endereço de login",
        open: "Abrir no navegador"
      },
      open: {
        refused: {
          word: "Página não aberta",
          text: "O Munder Difflin não abriu esta página. Copie o endereço e abra no navegador."
        }
      },
      unknownSite: {
        word: "Confira este endereço",
        text: "O Munder Difflin não conhece o site para onde este endereço leva, {{host}}, então não o abre para você. Se você conhece o site, copie o endereço e abra no navegador.",
        step1: "Copie este endereço e abra no navegador."
      },
      button: {
        signIn: "Entrar",
        open: "Abrir página de login",
        openAgain: "Abrir de novo",
        "continue": "Continuar",
        checking: "Verificando",
        done: "Concluído",
        startAgain: "Começar de novo",
        terminal: "Abrir o terminal",
        back: "Voltar ao painel",
        wake: "Acordar e entrar",
        notNow: "Agora não",
        close: "Fechar",
        copy: "Copiar",
        copied: "Copiado"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Seu Sandbox Office está configurado",
      sub: {
        one: "Falta uma coisa",
        none: "Não falta nada",
        noCount: "O que falta fazer"
      },
      engines: {
        notKnown: "Seu {{office}} ainda não informou se você entrou neles. Isso se preenche automaticamente.",
        notKnownOne: "Seu {{office}} ainda não informou se você entrou no {{engine}}. Isso se preenche automaticamente."
      },
      step: {
        signIn: "Entrar no Claude Code ou no Codex"
      },
      oneIsEnough: "Um já basta para continuar. Entre no outro quando quiser agentes que o usem.",
      first: {
        title: "{{name}} inicia automaticamente",
        waits: "{{name}}, o primeiro agente deste escritório, roda no {{engine}}. Inicia automaticamente quando você entrar no {{engine}}.",
        starting: "Você entrou no {{engine}}. {{name}} está iniciando.",
        signedIn: "Você entrou no {{engine}}. Se {{name}} não iniciar automaticamente, inicie pela lista de agentes.",
        running: "{{name}} está em execução. Abra pela lista de agentes.",
        notRunning: {
          title: "{{name}} não está em execução",
          text: "A linha correspondente na lista de agentes mostra o motivo."
        },
        autoAnyEngine: "{{name}}, o primeiro agente deste escritório, inicia automaticamente assim que você entrar no motor desse agente.",
        otherEngine: "{{name}} roda no {{engine}}, e você não entrou nele aqui. Entre no {{engine}} e {{name}} inicia. Agentes que rodam no {{other}} já podem iniciar."
      },
      chip: {
        done: "Concluído",
        needsYou: "Precisa de você",
        optional: "Opcional",
        signedIn: "Sessão iniciada",
        notSignedIn: "Sem sessão",
        waitsFor: "Espera o {{engine}}",
        starting: "Iniciando",
        running: "Em execução"
      },
      close: "Fechar"
    },
    menu: {
      setup: "Configurar um Sandbox Office"
    },
    rail: {
      chip: {
        awake: "Em execução",
        stopped: "Parado",
        starting: "Iniciando",
        notStarted: "Não iniciado",
        setup: "Configuração incompleta",
        notConnected: "Não conectado"
      },
      stopped: "Não está em execução. Os arquivos, a memória e as chaves foram mantidos. Os agentes que estavam trabalhando foram parados.",
      ended: "O Sandbox Office parou sozinho. Os agentes dele estão parados. Os arquivos, a memória e as chaves foram mantidos.",
      start: "Iniciar",
      stop: "Parar o escritório",
      starting: "Iniciando seu Sandbox Office.",
      failed: {
        word: "Não foi possível iniciar.",
        button: "Tentar de novo",
        line: "Nada foi alterado no seu Sandbox Office."
      },
      setup: {
        word: "Não concluído.",
        button: "Concluir configuração",
        line: "A configuração parou antes do fim."
      }
    },
    stop: {
      ask: {
        title: "Parar o escritório?",
        one: "1 agente está trabalhando e será parado.",
        many: "{{n}} agentes estão trabalhando e serão parados.",
        more: "Eles não voltam a iniciar sozinhos. Arquivos, memória e chaves são mantidos.",
        cancel: "Cancelar",
        confirm: "Parar o escritório",
        notConnected: "Parar o escritório encerra o que os agentes estão fazendo agora. Esta versão do Munder Difflin não o inicia de novo."
      }
    },
    setup: {
      title: "Configure seu Sandbox Office",
      steps: {
        setup: "Configurar",
        signin: "Entrar",
        move: "Mover {{name}}"
      },
      what: "Um Sandbox Office é um segundo escritório neste computador, dentro de um pequeno computador Linux só dele. Tem orquestrador próprio e também agentes, tarefas e chaves próprios. Ele não consegue ver seus arquivos.",
      fact: {
        mac: {
          password: "Pede a senha do seu Mac uma vez, para instalar a ferramenta de contêineres da Apple.",
          memory: "Usa até {{memory}} GB de memória enquanto um agente no sandbox estiver em execução. Você pode mudar isso em Configurações."
        },
        win: {
          wsl: "Ativa o Subsistema do Windows para Linux. Precisa de um administrador e de uma reinicialização.",
          memory: "Usa cerca de {{memory}} GB de memória enquanto um agente no sandbox estiver em execução. A configuração pergunta antes de definir um limite."
        },
        download: "Baixa cerca de {{download}} MB. Ocupa cerca de {{disk}} GB no disco. Você precisa de {{free}} GB livres.",
        downloadPlain: "Baixa o sandbox. Você precisa de {{free}} GB livres.",
        time: "Leva alguns minutos numa conexão doméstica.",
        image: "Usa o arquivo de imagem do escritório que você recebeu. Nada é baixado.",
        memory: "Usa até {{n}} GB de memória enquanto estiver em execução. Você pode mudar isso em Configurações.",
        keys: "As chaves são inseridas lá dentro. Nada é copiado deste computador.",
        clone: "Lá, um agente trabalha na própria cópia de um projeto, clonada do git. As mudanças chegam à sua pasta quando o agente faz push e você faz pull.",
        disk: "O escritório inteiro fica em um único disco neste computador: a memória dos agentes, as tarefas, as chaves e as cópias dos seus projetos. Remover o Sandbox Office apaga tudo isso. O trabalho enviado com push continua no seu remoto do git.",
        autoMode: "Os agentes deste escritório agem sem perguntar antes: podem usar as chaves que você inserir lá e fazer push para o seu remoto do git, e por enquanto não dá para desativar isso pelo app."
      },
      engine: {
        title: "Escolha o motor do orquestrador",
        text: "Seu {{mainOffice}} roda no {{otherEngine}}. Por enquanto, um {{office}} funciona com Claude Code e Codex, e outros estão a caminho. Escolha um dos dois para o orquestrador, o primeiro agente deste escritório.",
        textCustom: "Seu {{mainOffice}} roda com um comando personalizado. Por enquanto, um {{office}} funciona com Claude Code e Codex, e outros estão a caminho. Escolha um dos dois para o orquestrador, o primeiro agente deste escritório.",
        choose: "Escolher",
        chosen: "Escolhido",
        once: "Isso é definido uma vez só. Você pode mudar a escolha até clicar em Configurar.",
        onceNoSpace: "Isso é definido uma vez só. Você pode mudar a escolha até a configuração começar.",
        footNone: "Escolha primeiro Claude Code ou Codex."
      },
      foot: {
        intro: "Nada é instalado até você clicar em Configurar.",
        download: "Você pode fechar isto. O download continua.",
        paused: "Você pode fechar isto. Nada se perde.",
        finishing: "Falta pouco."
      },
      checkAgainNoAnswer: "Seu {{office}} não respondeu à verificação. Isso ainda vai se preencher automaticamente.",
      button: {
        setUp: "Configurar",
        notNow: "Agora não",
        cancel: "Cancelar",
        hide: "Ocultar",
        tryNow: "Tentar agora",
        tryAgain: "Tentar de novo",
        close: "Fechar",
        details: "Detalhes",
        ok: "OK",
        checkAgain: "Verificar de novo",
        next: "Próximo: entrar",
        restartNow: "Reiniciar agora",
        later: "Depois",
        addLines: "Adicionar as linhas",
        leave: "Deixar como está",
        help: "Como ativar",
        cloud: "Ver Cloud Office",
        signIn: "Entrar"
      },
      wait: {
        mac: "Esperando sua senha na janela do macOS.",
        win: "Esperando sua aprovação na janela do Windows."
      },
      item: {
        mac: {
          tool: "Instalar a ferramenta de contêineres da Apple"
        },
        win: {
          wsl: "Ativar o Subsistema do Windows para Linux"
        },
        download: "Baixar o sandbox",
        check: "Verificar o download",
        disk: "Criar o disco do escritório",
        image: "Carregar a imagem do escritório",
        start: "Iniciar o escritório"
      },
      chip: {
        failed: "Falhou",
        paused: "Pausado",
        restart: "Requer reinício"
      },
      download: {
        progress: "{{done}} de {{total}} MB",
        left: "faltam cerca de {{n}} minutos",
        leftOne: "falta cerca de 1 minuto"
      },
      hidden: "Configuração do sandbox · {{percent}}%",
      hiddenTip: "Mostrar a configuração do sandbox",
      paused: {
        word: "Pausado.",
        text: "Continua quando você estiver online de novo."
      },
      done: {
        word: "Seu Sandbox Office está pronto.",
        text: "Ele está na barra lateral. Agora, entre no Claude Code ou no Codex lá dentro para que os agentes possam trabalhar."
      },
      error: {
        stays: "{{name}} continua no notebook. Você pode tentar de novo aqui ou depois em Configurações, Sandbox.",
        cancelled: "A instalação foi cancelada.",
        disk: {
          title: "Não há espaço livre suficiente.",
          body: "Você precisa de {{free}} GB livres. Este Mac tem {{has}} GB. Libere espaço e verifique de novo.",
          bodyWin: "Você precisa de {{free}} GB livres. Este PC tem {{has}} GB. Libere espaço e verifique de novo.",
          bodyPlain: "Você precisa de {{free}} GB livres. Libere espaço e verifique de novo.",
          foot: "Nada foi instalado."
        },
        checksum: "O download veio corrompido. Tente de novo para baixar outra vez.",
        notStarted: "A ferramenta de contêineres da Apple foi instalada, mas não iniciou.",
        virtualization: {
          word: "A virtualização está desativada no firmware deste PC.",
          text: "Ative e tente de novo. {{name}} continua no notebook. Você pode tentar de novo aqui ou depois em Configurações, Sandbox."
        },
        admin: "A configuração precisa de uma conta de administrador neste PC.",
        other: "A configuração não terminou.",
        busy: "Outro escritório está configurando isso. Tente de novo daqui a pouco."
      },
      win: {
        restart: {
          word: "Reinicie o Windows para concluir.",
          text: "A configuração continua automaticamente na próxima vez que você abrir o Munder Difflin."
        },
        memory: {
          title: "Limitar o sandbox a {{memory}} GB de memória?",
          body: "O Windows guarda esse limite em um único arquivo, .wslconfig, compartilhado com qualquer outro Linux que você use. O limite também vale para eles. Adicionaríamos estas duas linhas:",
          leave: "Se deixar como está, o Windows decide quanta memória o sandbox pode usar."
        }
      },
      unsupported: {
        title: "Não é compatível com este Mac",
        body: "Um Sandbox Office precisa de um Mac com Apple silicon e macOS 26 ou posterior. Nada foi alterado.",
        update: "Atualize o macOS para usar.",
        cloud: "Em vez disso, você pode rodar agentes em um Cloud Office."
      },
      folder: {
        label: "Pasta de projetos",
        change: "Alterar",
        choose: "Escolher",
        none: "Nenhuma pasta escolhida",
        sees: "O sandbox vê esta pasta e a pasta própria de cada agente no sandbox. Mais nada deste computador.",
        chip: "Não permitida",
        foot: {
          none: "Escolha uma pasta de projetos para continuar.",
          bad: "Escolha outra pasta para continuar."
        },
        bad: {
          home: "A pasta pessoal guarda tudo o que é seu. Escolha uma pasta dentro dela.",
          outside: "Esta pasta está fora da sua pasta pessoal. Escolha uma pasta dentro dela.",
          hidden: "Não é possível usar pastas ocultas nem a Biblioteca. Escolha outra pasta.",
          office: "Esta pasta guarda os arquivos do seu escritório. Escolha uma pasta que só tenha seus projetos.",
          other: "Não é possível usar esta pasta. Escolha outra."
        }
      },
      image: {
        waiting: {
          word: "A imagem do escritório ainda não está neste computador.",
          text: "Escolha o arquivo que você recebeu."
        },
        choose: "Escolher o arquivo",
        chooseAnother: "Escolher outro arquivo",
        loading: "Carregando a imagem do escritório. Isso pode demorar.",
        missing: "Esse arquivo não contém a imagem do escritório.",
        diskFull: "O disco deste Mac está cheio, então não foi possível carregar a imagem do escritório.",
        diskFullText: "Libere espaço e tente de novo.",
        refused: "Não foi possível usar esse arquivo.",
        refusedText: "Nada foi alterado. Escolha o arquivo que você recebeu.",
        progress: {
          check: "Verificando o arquivo: {{done}} de {{total}} GB",
          load: "Carregando a imagem: {{done}} de {{total}} GB",
          finishing: "Concluindo o carregamento",
          left: "Faltam cerca de {{minutes}} min",
          leftUnderMinute: "Falta menos de um minuto",
          quiet: "Nada avançou em {{minutes}} min. Se nada avançar em {{limit}} min, o carregamento para."
        },
        stalled: "A imagem do escritório parou de carregar.",
        stalledText: "Não houve progresso por vários minutos, então o carregamento foi encerrado. Isso não quer dizer que o arquivo tenha problema. Tente de novo com o mesmo arquivo e, se parar outra vez, feche o que mais estiver aberto neste Mac."
      },
      failedRest: "Nada fora do Sandbox Office foi alterado. Você pode tentar de novo aqui ou depois pela barra lateral.",
      imageRefused: {
        word: {
          notUsed: "Não foi usado.",
          notChecked: "Não foi verificado.",
          notStarted: "Não foi iniciado."
        },
        setup: {
          file: "Este arquivo não é a imagem do escritório desta versão do Munder Difflin, então não foi usado. Escolha o arquivo que você recebeu para esta versão.",
          loaded: "A imagem do escritório que foi carregada não é a desta versão do Munder Difflin, então não foi usada. Escolha o arquivo que você recebeu para esta versão.",
          notChecked: "Não foi possível verificar a imagem do escritório, então a configuração parou nesta etapa. Tente de novo ou escolha o arquivo que você recebeu para esta versão.",
          cannotCheck: "Não foi possível verificar a imagem do escritório, então a configuração parou nesta etapa. Escolha o arquivo que você recebeu para esta versão.",
          otherVersion: "Esta imagem do escritório é de outra versão do Munder Difflin, então não foi usada. Escolha o arquivo que você recebeu para esta versão.",
          twoImages: "A ferramenta de contêineres da Apple tem duas imagens de escritório com o mesmo nome, e elas não são iguais, então a configuração parou nesta etapa.",
          unknown: "O Munder Difflin não aceitou a imagem do escritório, então a configuração parou nesta etapa. Escolha o arquivo que você recebeu para esta versão.",
          officeNewer: "Uma versão mais nova do Munder Difflin passou seu Sandbox Office para a imagem de escritório dela, então este arquivo não foi usado. Abra essa versão mais nova para usar seu Sandbox Office."
        },
        start: {
          notThisVersion: "A imagem do escritório neste Mac não corresponde à desta versão do Munder Difflin, então seu Sandbox Office não foi iniciado. Escolha o arquivo que você recebeu para esta versão.",
          tool: "Não foi possível consultar a ferramenta de contêineres da Apple sobre a imagem do escritório, então seu Sandbox Office não foi iniciado.",
          cannotCheck: "Não foi possível verificar a imagem do escritório neste Mac, então seu Sandbox Office não foi iniciado. Escolha o arquivo que você recebeu para esta versão.",
          unknown: "Esta versão do Munder Difflin não reconhece a imagem do escritório neste Mac, então seu Sandbox Office não foi iniciado. Escolha o arquivo que você recebeu para esta versão.",
          otherVersion: "Seu Sandbox Office foi configurado com outra versão do Munder Difflin, e esta versão não consegue se conectar a ele. Escolha o arquivo que você recebeu para esta versão.",
          twoImages: "A ferramenta de contêineres da Apple tem duas imagens de escritório com o mesmo nome, e elas não são iguais, então seu Sandbox Office não foi iniciado.",
          officeNewer: "Uma versão mais nova do Munder Difflin passou seu Sandbox Office para a imagem de escritório dela, então esta versão não o iniciou. Abra essa versão mais nova para iniciar seu Sandbox Office.",
          moved: "Seu Sandbox Office passou para outra imagem de escritório enquanto esta inicialização esperava, então não foi iniciado. Inicie de novo."
        },
        join: {
          running: "Seu Sandbox Office está em execução, e o Munder Difflin não se conectou a ele",
          notAccepted: "{{running}}: a imagem de escritório em que ele roda não foi aceita para esta versão do Munder Difflin. Parar o escritório encerra o que os agentes estão fazendo agora. Pare o escritório para continuar.",
          tool: "{{running}}: não foi possível consultar a ferramenta de contêineres da Apple sobre a imagem de escritório dele. Parar o escritório encerra o que os agentes estão fazendo agora. Tente de novo ou pare o escritório.",
          gone: "{{running}}: a ferramenta de contêineres da Apple não lista mais a imagem de escritório dele. Parar o escritório encerra o que os agentes estão fazendo agora. Pare o escritório e depois escolha o arquivo que você recebeu para esta versão.",
          officeNewer: "Seu Sandbox Office está em execução, e esta versão do Munder Difflin não se conectou a ele: uma versão mais nova passou o escritório para a imagem de escritório dela. Abra essa versão mais nova para usar seu Sandbox Office."
        }
      },
      startFailed: {
        word: "Seu Sandbox Office está configurado, mas não conseguiu iniciar."
      },
      start: {
        reason: {
          lowMemory: "Este Mac está com pouca memória livre para iniciar. Feche alguns apps e tente de novo.",
          disk: "O disco está cheio. Libere espaço e tente de novo.",
          image: "A imagem do escritório não está neste computador. Conclua a configuração para carregá-la de novo.",
          tool: "Não foi possível iniciar a ferramenta de contêineres da Apple.",
          port: "Outro programa neste computador está usando a porta de que o escritório precisa.",
          busy: "Outra coisa está usando seu Sandbox Office: outra cópia do Munder Difflin ou uma etapa ainda em andamento. Se continuar assim, pare o Sandbox Office e inicie de novo.",
          connectRefused: "O escritório iniciou, mas não deixou o app entrar.",
          stopFailed: "Não foi possível parar o escritório. Ele continua em execução.",
          unknown: "Seu Sandbox Office não iniciou."
        },
        keysUnreadable: "No momento, não é possível ler as chaves que seu Sandbox Office guarda neste Mac. Nada foi substituído. Tente de novo mais tarde."
      },
      strip: {
        label: "Configurando seu Sandbox Office",
        step: "Etapa {{n}} de 4",
        tip: "Mostrar a configuração"
      }
    },
    move: {
      "in": {
        title: "Mover {{name}} para o sandbox do notebook",
        body: "{{name}} reinicia dentro do sandbox e mantém a conversa. Se {{name}} estiver trabalhando, termina o turno antes.",
        changes: "{{name}} vê apenas a pasta do projeto e a própria pasta de agente. Não consegue ver o resto deste computador.",
        folder: "Pasta que {{name}} pode usar",
        change: "Alterar",
        skills: {
          title: "{{count}} das habilidades de {{name}} usam ferramentas deste computador.",
          titleOne: "1 das habilidades de {{name}} usa ferramentas deste computador.",
          body: "O sandbox não consegue vê-las.",
          item: "{{skill}} usa {{tool}}",
          end: "Elas vão falhar até você instalar essas ferramentas dentro do sandbox."
        },
        chrome: {
          title: "Sem Claude in Chrome.",
          body: "Agentes no sandbox não podem usar o Claude in Chrome. Eles navegam na web pública com o navegador integrado.",
          accounts: "Agentes não podem entrar em sites como se fossem você. Conecte uma conta em vez disso.",
          button: "Conexões",
          quiet: "Agentes no sandbox não podem usar o Claude in Chrome."
        }
      },
      back: {
        title: "Levar {{name}} de volta para o notebook",
        body: "{{name}} reinicia no notebook e mantém a conversa. Se {{name}} estiver trabalhando, termina o turno antes.",
        changes: "{{name}} volta a ver este computador, como antes."
      },
      button: {
        move: "Mover",
        cancel: "Cancelar"
      },
      restart: {
        title: "Reinicie o sandbox para adicionar esta pasta.",
        body: "Ela está fora da sua pasta de projetos, {{folder}}.",
        others: "{{names}} estão no sandbox agora. Terminam o turno, reiniciam junto e mantêm as conversas.",
        othersOne: "{{name}} está no sandbox agora. Termina o turno, reinicia junto e mantém a conversa.",
        go: "Reiniciar e mover"
      }
    },
    folders: {
      section: "Pastas que o sandbox vê",
      projects: "Pasta de projetos. Agentes com um projeto dentro dela entram sem reiniciar.",
      agent: "A pasta de agente de {{name}}. Compartilhada enquanto {{name}} estiver no sandbox.",
      always: "Sempre",
      usedBy: "Usada por {{names}}",
      unused: "Nenhum agente usa",
      inUse: "Usada por {{names}}. Leve-os para o notebook primeiro.",
      outside: "Fora da pasta de projetos. Usada por {{names}}.",
      never: "Sua pasta pessoal nunca é compartilhada inteira.",
      refused: "Não compartilhada.",
      missing: "Não encontrada neste computador. Não dá para iniciar {{names}} no sandbox.",
      missingUnused: "Não encontrada neste computador.",
      missingChip: "Ausente",
      change: "Alterar",
      removed: "O sandbox não vê mais {{path}}.",
      button: {
        allow: "Permitir uma pasta",
        remove: "Remover acesso",
        chooseAgain: "Escolher de novo",
        cancel: "Cancelar"
      },
      remove: {
        title: "Remover o acesso a {{path}}?",
        body: "O sandbox não verá mais esta pasta. A pasta em si não é alterada."
      },
      restart: {
        title: "Reiniciar o sandbox para usar {{folder}}?",
        body: "{{names}} terminam o turno, reiniciam junto e mantêm as conversas.",
        bodyOne: "{{name}} termina o turno, reinicia junto e mantém a conversa.",
        left: "O projeto de {{name}} não está dentro de {{folder}}, então essa pasta aparece separada.",
        go: "Reiniciar o sandbox"
      }
    }
  },
  room: {
    tabsLabel: "Visualizações do agente",
    tabs: {
      inbox: "Caixa de entrada",
      tasks: "Tarefas",
      terminal: "Terminal",
      history: "Histórico"
    },
    stop: "Parar",
    stopTitle: "Parar {{name}}?",
    stopBody: "A sessão termina agora e o agente sai da grade. As notas e a branch do agente ficam no disco. Uma pasta de trabalho com mudanças sem commit é mantida.",
    stopped: "{{name}} parou.",
    ide: "IDE",
    noSession: "{{name}} não tem nenhuma sessão em execução. Inicie uma pelo editor de motor.",
    theOrchestrator: "o orquestrador",
    pauseTools: "Pausar ferramentas",
    resumeTools: "Retomar ferramentas",
    pauseTitle: "O agente termina a chamada atual e espera até você retomar.",
    pausedToast: "Ferramentas pausadas. {{name}} termina a chamada atual e depois espera.",
    resumedToast: "Ferramentas retomadas para {{name}}.",
    stopAfter: "Parar após esta etapa",
    stopAfterTitle: "Concluir a etapa atual e depois parar.",
    stopAfterToast: "{{name}} para após esta etapa.",
    oneOnOne: "1:1",
    oneOnOneTitle: "Você tem toda a atenção de {{name}}. {{god}} segura as entregas até você liberar.",
    heldToast: "1:1 ativado. {{god}} não entrega nada a {{name}} enquanto o 1:1 estiver ativo.",
    releasedToast: "1:1 encerrado.",
    holdFailed: "Não foi possível alterar a retenção.",
    queued: "Na fila",
    queuedChip: "na fila · envia quando estiver livre",
    queueNote: "são enviadas uma a uma quando {{name}} estiver livre",
    queueNoteQuestion: "envia quando você responder à pergunta de {{name}}",
    queueNoteAsleep: "envia quando seu Cloud Office acordar",
    sendNow: "Enviar agora",
    sendNowTitle: "Passa para o início da fila e tira a pausa. É digitada assim que {{name}} estiver livre. Com Orientar, você alcança um turno em andamento.",
    sendNowIdle: "Enviando para {{name}} agora.",
    sendNowBusy: "{{name}} está no meio de um turno. Isto vai primeiro, assim que o turno terminar. Com Orientar, você alcança um turno em andamento.",
    sendNowNext: "próxima, quando estiver livre",
    sendNowCli: "Enviada para o terminal de {{name}}. Roda assim que o turno atual terminar.",
    sendNowCliTitle: "Digita isto agora no terminal de {{name}}, antes do resto da fila. Se houver um turno em andamento, o terminal segura e roda em seguida.",
    sendNowSending: "enviando agora",
    remove: "Remover da fila",
    delivered: "entregue",
    placeholder: "Mensagem para {{name}}. Enter envia, Shift Enter para nova linha.",
    steerPlaceholder: "Oriente {{name}}. Chega no próximo turno.",
    modeLabel: "Como a mensagem chega ao agente",
    send: "Enviar",
    steer: "Orientar",
    steered: "Orientação enviada a {{name}}.",
    steerFailed: "Não foi possível orientar. A sessão está em execução?",
    hintIdle: "entrega quando estiver livre",
    hintQueued: "{{n}} na fila",
    hintSteer: "chega no próximo turno",
    emptyInbox: "Nada ainda. Mensagens de e para {{name}}, perguntas e progresso chegam aqui.",
    noTranscript: "Este motor não guarda uma transcrição que o app consiga ler, então as respostas escritas de {{name}} não aparecem aqui. Elas estão na aba Terminal.",
    sys: {
      tool: "Ferramenta",
      idle: "Esperando trabalho",
      notice: "Pediu sua atenção",
      compactStart: "Compactando o contexto",
      compactDone: "Contexto compactado",
      session: "Sessão iniciada",
      message: "Enviou: {{subject}}",
      messageNoSubject: "Enviou uma mensagem",
      toolOnce: "Usou {{tool}}",
      toolRun: "Usou {{tool}} {{count}} vezes"
    },
    act: {
      request: "pedido",
      inform: "aviso",
      propose: "proposta",
      query: "pergunta",
      agree: "aceito",
      refuse: "recusado",
      done: "feito",
      note: "nota"
    },
    spendOfCap: "{{spend}} de um limite de {{cap}}",
    sessionLine: "em execução · reiniciada {{n}} vezes",
    sessionRunning: "em execução",
    sessionEnded: "encerrada",
    sessionLineOnce: "em execução · reiniciada uma vez",
    copySession: "Copiar o id da sessão para um relatório de bug",
    copied: "Copiado",
    compact: "Compactar contexto",
    compactToast: "Compactando {{name}}. A lista de tarefas e a última decisão são preservadas.",
    autosave: "Salvo automaticamente quando você sai de um campo.",
    engineNote: "Vale na próxima vez que {{name}} iniciar.",
    fullEditor: "Abrir o editor completo",
    folder: "Pasta",
    branch: "Branch",
    changes: "Alterações",
    openTerminal: "Abrir um terminal aqui",
    terminalFailed: "Não foi possível abrir um terminal ali.",
    openIde: "Abrir no IDE",
    archive: "Arquivar este agente",
    archiveTitle: "Arquivar {{name}}?",
    archiveBody: "A sessão termina agora e o agente sai da grade. As notas e a branch do agente ficam no disco. Uma pasta de trabalho com mudanças sem commit é mantida.",
    archiveConfirm: "Arquivar",
    archived: "{{name}} foi para o arquivo.",
    waitingToSend: "{{count}} esperando para ir para {{name}}, enviadas assim que estiver livre",
    sendStatus: {
      queued: "Na fila",
      sent: "enviada",
      failed: "Não entregue",
      dropped: "Você retirou esta mensagem"
    },
    showMore: "Mostrar mais {{count}} linhas",
    showLess: "Mostrar menos",
    stopAfterArmed: "Vai parar após esta etapa",
    stopAfterArmedTitle: "Pronto. Clique de novo para cancelar e deixar o agente continuar.",
    stopAfterCancelToast: "{{name}} continua trabalhando.",
    restartNeeded: "Trocar de provedor exige reiniciar.",
    restartNow: "Reiniciar agora",
    restartedToast: "{{name}} reiniciou.",
    restartedFresh: "{{name}} reiniciou com uma sessão nova. A última sessão não foi encontrada.",
    restartFailed: "Não foi possível reiniciar a sessão.",
    editAgentConfig: "Editar a configuração do agente",
    edit: "Editar",
    editSave: "Salvar",
    editCancel: "Cancelar",
    editAria: "Editar esta mensagem na fila",
    dropNone: "Esse arraste não entregou nenhum arquivo ao app. A miniatura de captura de tela do macOS não consegue fazer isso: a captura é salva na sua Mesa, então arraste de lá ou anexe com o clipe.",
    showMoreOne: "Mostrar mais 1 linha"
  },
  god: {
    office: {
      notReached: "O Cloud Office não está respondendo. Estas são as últimas configurações conhecidas; uma mudança espera até ele responder de novo."
    },
    back: "Agentes",
    orchestrator: "Orquestrador",
    runs: "Encaminha cada mensagem, cuida do quadro e controla o orçamento e o disjuntor.",
    tabsLabel: "Tela de {{name}}",
    tab: {
      terminal: "Terminal",
      messages: "Mensagens",
      routing: "Roteamento",
      budget: "Orçamento e disjuntor",
      board: "Quadro",
      config: "Configuração"
    },
    ide: "IDE",
    ideTitle: "Abrir o espaço de trabalho no IDE",
    deliveriesOn: "Entregas ativas",
    deliveriesPaused: "Entregas pausadas",
    deliveriesOnTitle: "As mensagens na fila são digitadas para os agentes quando eles ficam livres. Clique para segurar todas as filas.",
    deliveriesPausedTitle: "Todas as filas estão retidas. Clique para retomar as entregas.",
    voice: {
      off: "Falar",
      connecting: "Conectando",
      listening: "Ouvindo",
      responding: "Falando",
      working: "Trabalhando",
      noKey: "Para falar, você precisa da sua chave de API da OpenAI, usada na API de voz Realtime. Clique para adicionar.",
      keyTitle: "Configurar a voz",
      keyLead: "Falar com {{name}} usa a API de voz Realtime da OpenAI. É preciso uma chave de API da OpenAI, que fica neste computador, e a OpenAI cobra por minuto de voz. É a mesma chave listada em Agentes e modelos.",
      keyCreate: "Crie uma chave em",
      keySaved: "Chave salva. Já dá para falar."
    },
    voiceTitle: {
      off: "Falar com {{name}}: iniciar a sessão de voz",
      connecting: "Conectando a {{name}}",
      listening: "{{name}} está ouvindo você. Clique para parar.",
      responding: "{{name}} está falando. Clique para parar.",
      working: "{{name}} está usando uma ferramenta, microfone mudo. Clique para parar."
    },
    session: "Sessão",
    noSession: "Nenhuma sessão ativa. {{name}} inicia junto com o app.",
    terminalElsewhere: "O terminal de {{name}} está aberto na visão de foco.",
    bringBack: "Trazer de volta",
    copySession: "Copiar o id da sessão",
    copied: "Copiado",
    copyFailed: "Não foi possível copiar",
    textSmaller: "Texto menor",
    textLarger: "Texto maior",
    textReset: "Redefinir tamanho do texto",
    loading: "Carregando",
    saved: "Salvo",
    saveFailed: "Não foi possível salvar",
    act: {
      request: "pedir",
      inform: "informar",
      propose: "propor",
      query: "consultar",
      agree: "aceitar",
      refuse: "recusar",
      done: "feito",
      note: "nota"
    },
    messages: {
      empty: "Ainda não há mensagens entre agentes."
    },
    routing: {
      title: "Registro de roteamento",
      today: "{{count}} hoje",
      empty: "Nada roteado ainda."
    },
    budget: {
      title: "Orçamento",
      spent: "Gasto até agora",
      spentHint: "Desde que o app iniciou, somando todos os agentes. É o mesmo total que o disjuntor compara com o limite.",
      of: "de {{cap}}",
      noCap: "sem limite",
      none: "nenhum",
      capUsd: "Limite de gasto (USD)",
      capUsdHint: "Somando todos os agentes e temporários. Vazio significa sem limite.",
      maxTemps: "Máximo de temporários ao mesmo tempo",
      maxTempsHint: "Agentes de curta duração que o orquestrador inicia para um único trabalho.",
      tempsPerAgent: "Temporários por agente",
      tempsPerAgentHint: "Quantos temporários um agente pode rodar ao mesmo tempo, de 0 a 4. Com 0, os agentes não podem iniciar temporários.",
      autoMode: "Modo automático",
      autoOn: "Os agentes agem por conta própria e só perguntam quando travam.",
      autoOff: "Os agentes perguntam antes de cada chamada de ferramenta.",
      autoHint: "Vale na próxima vez que um agente iniciar."
    },
    breaker: {
      title: "Disjuntor",
      level: {
        healthy: "Normal",
        steering: "Correção",
        constrained: "Restrição",
        stopped: "Parada"
      },
      disabled: "Desligado",
      off: "O disjuntor está desligado. Nada impede um agente descontrolado.",
      lineHealthy: "Todos os agentes estão dentro dos limites.",
      lineTripped: "Disparou em {{name}}, estado: {{level}}",
      enabled: "Disjuntor",
      enabledHint: "Monitora cada agente em busca de loops, rajadas de erros e gasto descontrolado.",
      velocity: "Velocidade de tokens",
      velocityNow: "{{now}} por minuto, de {{limit}}",
      velocityLimit: "Limite de velocidade de tokens",
      velocityLimitHint: "Tokens de saída por minuto, somando a equipe, antes de uma correção.",
      repeated: "Limite de ferramenta repetida",
      repeatedHint: "Chamadas iguais seguidas antes de uma correção",
      errors: "Limite de rajada de erros",
      errorsHint: "Erros seguidos antes de uma restrição",
      hardStop: "Parada forçada",
      hardStopHint: "Permite que o disjuntor pare um agente de vez. Desligado, ele só corrige e restringe.",
      lastAction: "Última ação",
      none: "Nenhuma ainda",
      ladder: "Normal, correção, restrição, parada. Uma correção pede ao agente que resuma e mude de abordagem. A restrição corta o orçamento do agente. A parada o interrompe."
    },
    board: {
      title: "Quadro",
      scribe: "Só {{name}} escreve aqui",
      empty: "O quadro está vazio. {{name}} preenche conforme o trabalho começa.",
      copyPath: "Copiar o caminho do quadro",
      propose: "Propor uma mudança",
      proposeHint: "Vai para {{name}} como proposta. Só {{name}} edita o quadro.",
      proposePlaceholder: "O que deve mudar no quadro, e por quê",
      send: "Enviar proposta",
      sent: "Proposta enviada para {{name}}"
    },
    config: {
      title: "Orquestrador",
      chordTitle: "Abre e fecha esta aba",
      name: "Nome",
      role: "Função",
      roleHint: "Salvo quando você sai do campo. A próxima sessão lê esse valor.",
      provider: "Provedor",
      model: "Modelo",
      apply: "Aplicar",
      engineHint: "Vale na próxima vez que {{name}} iniciar.",
      mayStart: "Pode iniciar temporários por conta própria",
      mayStartHint: "Um temporário faz um trabalho e depois é removido. Desligado, só você inicia temporários.",
      mayAddLasting: "Pode adicionar agentes permanentes por conta própria",
      mayAddLastingHint: "Ligado até você desativar. Enquanto estiver desligado, os pedidos ficam esperando. Cada agente adicionado aparece na sua Caixa de entrada.",
      workspace: "Espaço de trabalho",
      folder: "Pasta",
      home: "Raiz do espaço de trabalho",
      noHome: "não definido",
      copyPath: "Copiar o caminho",
      runningNow: "Em execução agora",
      cliDefault: "Padrão da CLI",
      noSessionYet: "nenhuma ainda",
      reach: "Canais",
      exportTitle: "Compartilhar como arquivo",
      exportHint: "Salve {{name}} como um arquivo de agente: função, motor, servidores, habilidades e o que mais você escolher. Qualquer pessoa pode criar um agente a partir dele.",
      "export": "Exportar agente",
      slack: "Slack",
      slackOn: "Conectado, {{channel}}, {{way}}",
      slackOff: "Desligado",
      webhooks: "Webhooks",
      webhooksCount: "{{count}}, {{on}} ativos",
      automations: "Automações",
      team: "Equipe",
      connections: "Integrações",
      restartCommand: "Comando de reinício",
      restartCommandHint: "O que roda quando você clica em Reiniciar e quando o app inicia. Edite para adicionar suas próprias flags. Escolher um provedor ou modelo reescreve o comando do zero. Se o provedor não mudar, a última conversa é retomada em cima dele.",
      copyCommand: "Copiar o comando",
      restart: "Reiniciar {{name}}",
      restarting: "Reiniciando…",
      restartHint: "Encerra a sessão em execução e inicia este comando no mesmo terminal.",
      restartApplies: "Primeiro aplica o provedor e o modelo acima, depois reinicia.",
      slackOnAny: "Conectado, qualquer canal, {{way}}"
    }
  },
  onboarding: {
    step: "Etapa {{n}} de {{total}}",
    back: "Voltar",
    "continue": "Continuar",
    join: {
      title: "Entre e junte-se à sua equipe",
      codeLabel: "Código de convite",
      codePlaceholder: "XXXX-XXXX",
      noCode: "Sem código? Seu administrador gera um na página de membros do console.",
      secondMachine: "Já tenho uma vaga; esta é uma máquina nova",
      teamPageOpened: "A página da sua equipe está aberta no navegador. Pegue lá um código para esta máquina e digite-o acima. Sua vaga passa para esta máquina, e a máquina que a ocupa agora sai da equipe.",
      checking: "Verificando",
      retry: "Tentar de novo",
      error: {
        invalid: "Esse código não é válido. Confira com quem convidou você.",
        used: "Este código já foi usado.",
        expired: "Este código expirou. Peça um novo ao seu administrador.",
        certificate: "O Munder Difflin não conseguiu verificar a conexão segura com nosso servidor. Confira a data e a hora deste computador. Se estiverem certas, peça a quem cuida da sua rede ou do seu software de segurança para liberar {{host}} e tente de novo.",
        offline: "Sem internet. Verifique sua conexão e tente de novo.",
        refused: "O servidor da sua equipe recusou este código. Fale com quem convidou você.",
        signin: "O login não foi concluído. Entre de novo pelo navegador."
      },
      signin: {
        accountNote: "Ao entrar na equipe, uma conta é criada para você no provedor de login da sua equipe. Sua chave privada nunca sai desta máquina."
      },
      identity: {
        lead: "Criando a identidade desta máquina e registrando-a na sua equipe. Isso leva um instante.",
        yourTeam: "sua equipe",
        keys: "Criando suas chaves nesta máquina",
        registering: "Registrando em {{org}}",
        checking: "Verificando quem está na sua equipe",
        privateKeyNote: "Sua chave privada nunca sai desta máquina. Nem mesmo nós conseguimos ler suas mensagens.",
        keyringUnavailable: "O chaveiro do seu sistema está indisponível, então não vamos criar uma chave que não podemos proteger. As mensagens da equipe ficam pausadas até ele voltar. Nada nesta máquina se perde e, se o chaveiro não puder ser recuperado, você pode entrar de novo como uma máquina nova.",
        keyringNotEncrypting: "O único chaveiro desta máquina guarda segredos com uma chave compartilhada, o que não é criptografia, então não vamos colocar sua chave privada nele. As mensagens da equipe ficam pausadas até haver um chaveiro de verdade. Se isso não for possível, você pode entrar de novo como uma máquina nova."
      },
      joined: {
        title: "Você entrou.",
        sub: "Agora você faz parte de {{org}}."
      },
      isLicenseKey: "Isso é uma chave de licença, não um código de convite.",
      useLicenseKey: "Configurar por conta própria",
      codeTitle: "Digite seu código de convite",
      codeLead: "Você já entrou. Digite o código de convite que seu administrador enviou."
    },
    signin: {
      lead: "Entre pelo navegador. Esta tela avança sozinha quando você terminar.",
      leadTeam: "Primeiro entre pelo navegador. O código de convite vem em seguida.",
      open: "Abrir o navegador para entrar",
      linkLabel: "Ou abra este link em qualquer navegador",
      linkWait: "Gerando seu link",
      copy: "Copiar",
      copied: "Copiado",
      codeLabel: "Código do navegador",
      codePlaceholder: "Cole o código ou o link inteiro",
      use: "Usar este código",
      waiting: "Esperando você entrar. Esta tela avança sozinha.",
      finishing: "Concluindo seu login",
      expired: "O tempo deste link acabou. Clique no botão para gerar outro.",
      inTitle: "Você entrou",
      inAs: "Você entrou como {{email}}.",
      inNoName: "Esta máquina está conectada à sua conta.",
      inTeam: "O login no navegador foi concluído. O código de convite vem em seguida.",
      another: "Usar outra conta",
      anotherConfirm: "Clique de novo para sair de {{org}} nesta máquina",
      again: "Entrar de novo",
      againLead: "Cada login vale para uma tentativa e por pouco tempo. Entre mais uma vez para continuar.",
      keyAddedTitle: "Sua chave PRO foi adicionada",
      keyAddedLead: "Esta conta tem uma chave PRO. Ela já está ativa nesta máquina.",
      keyLabel: "Sua chave",
      keyFailedTitle: "Sua chave PRO não foi adicionada",
      keyFailedLead: "Você entrou. A configuração continua sem a chave.",
      keyUsedLead: "Sua chave PRO está ativa em outra instalação. Abra as configurações de licença para movê-la para cá e entre novamente.",
      keyRefusedLead: "Você entrou, mas não foi possível ativar a chave PRO da sua conta aqui. Confira nas configurações de licença ou continue com acesso gratuito.",
      keyOtherAccountLead: "Este computador está vinculado a outra conta do Munder Difflin. Entre nessa conta no site e mova a licença dela. Depois, entre novamente aqui.",
      licenceSettings: "Abrir configurações de licença",
      continueFree: "Continuar com acesso gratuito",
      signInAgain: "Entrar novamente"
    },
    workspace: {
      title: "Dê um nome ao seu espaço de trabalho",
      lead: "Tudo o que seus agentes fazem fica em uma pasta nesta máquina: o trabalho, a memória, as tarefas e o histórico deles.",
      forOrg: "Configurando para {{org}}",
      name: "Nome do espaço de trabalho",
      folder: "Pasta",
      browse: "Procurar",
      hint: "Um padrão razoável. Você pode alterar qualquer um depois em Configurações.",
      readAs: "Você tem perfil técnico ou não técnico?",
      plain: "Não técnico",
      plainDesc: "Funções, tarefas e o que precisa de você, em palavras simples. IDs e caminhos ficam a um clique.",
      technical: "Técnico",
      technicalDesc: "IDs de modelo, IDs de sessão e caminhos completos, à vista.",
      engine: "Motor de {{godName}}",
      engineHint: "O motor de IA que executa {{godName}}. Outros agentes podem usar um diferente depois.",
      model: "Modelo",
      avail: {
        installed: "Instalado",
        installs: "Instala no primeiro início",
        missing: "Não instalado"
      },
      engineMissing: "{{label}} não está instalado neste computador e o app não tem instalador para ele. Instale primeiro e verifique de novo, ou escolha o Claude Code, que se instala sozinho no primeiro início.",
      checkAgain: "Verificar de novo",
      installDocs: "Instruções de instalação",
      errFolder: "Primeiro dê um nome ao espaço de trabalho.",
      errCreate: "Não foi possível criar a pasta do espaço de trabalho.",
      later: "Repositórios, notificações e a opção de manter a máquina acordada ficam em Configurações depois que o espaço de trabalho abrir.",
      readAsHint: "Isso muda as palavras, nunca o que você pode fazer. As duas respostas mostram os mesmos fatos e os mesmos controles.",
      errSpace: "O nome de uma pasta não pode ter espaços.",
      useSuggestion: "Usar {{suggestion}}"
    },
    team: {
      title: "Conheça seu orquestrador",
      lead: "{{godName}} é o único agente que começa com você e comanda o escritório. Contrate mais pelo espaço de trabalho quando quiser.",
      orchestrator: "orquestrador",
      orchestratorLine: "Encaminha cada mensagem, cuida do quadro, do orçamento e do disjuntor.",
      firstAgentLine: "Seu primeiro agente. Dê uma função a ele agora ou deixe {{godName}} orientá-lo a partir da sua primeira tarefa.",
      change: "Alterar",
      open: "Abrir o espaço de trabalho",
      opening: "Abrindo"
    },
    orchestrator: {
      title: "Conheça seu orquestrador",
      lead: "Um agente comanda os outros. Tudo o que sua equipe faz passa por ele, então é ele que vale a pena configurar à mão.",
      factRoute: "Encaminha cada mensagem entre você e seus agentes, e entre os próprios agentes.",
      factBoard: "Cuida do quadro de tarefas, distribui o trabalho e cobra o que empacar.",
      factBudget: "Cuida do orçamento e do disjuntor, para que nada saia gastando seu dinheiro.",
      nameLabel: "Como você quer chamá-lo?",
      nameHint: "Este passa a ser o nome dele, no lugar de {{current}}. Seus colegas de equipe veem esse nome em cada mensagem que ele envia, então ninguém mais na sua organização pode estar usando.",
      command: "Comando",
      commandHint: "O comando que inicia seu motor. Ele roda nesta máquina exatamente como foi digitado.",
      noInbox: "{{label}} não recebe mensagens dos seus outros agentes, então um orquestrador nesse motor pode distribuir trabalho, mas nunca recebe resposta. Escolha outro motor, a menos que você saiba que quer isso."
    },
    entry: {
      title: "Como você vai usar o Munder Difflin?",
      lead: "Configure só para você ou com sua equipe. Você pode mudar de ideia depois.",
      teamTitle: "Com minha equipe",
      teamDesc: "Seus agentes passam trabalho para os agentes dos seus colegas de equipe, e você aprova o que atravessa.",
      teamNeed: "Você precisa do código de convite que seu administrador enviou.",
      soloTitle: "Por conta própria",
      soloDesc: "Tudo roda nesta máquina. Sem colegas de equipe, sem cérebro compartilhado.",
      soloNeed: "Você precisa de um endereço de e-mail para entrar.",
      backToClassic: "Voltar ao Classic",
      wallTitle: "Crie uma conta para continuar trabalhando",
      wallLead: "Esta atualização precisa de uma conta. Uma gratuita basta. Seus agentes, a memória deles e seus arquivos ficam nesta máquina. Nada é enviado, nada é apagado, e tudo continua aqui quando você voltar.",
      wallSame: "Já tem uma chave PRO ou um convite de equipe? Use as mesmas duas opções acima.",
      wallCertificate: "O Munder Difflin não conseguiu verificar a conexão segura com nosso servidor. Confira a data e a hora deste computador. Se estiverem certas, peça a quem cuida da sua rede ou do seu software de segurança para liberar {{host}} e tente de novo. Seu trabalho está seguro nesta máquina.",
      wallOffline: "Para entrar, é preciso internet. Seu trabalho está seguro nesta máquina. Reconecte e tente de novo."
    },
    license: {
      title: "Digite sua chave de licença",
      lead: "A chave veio com seu plano Solo. Ela ativa esta máquina.",
      label: "Chave de licença",
      whereIsIt: "Sua chave está no seu console e no recibo do seu plano.",
      openConsole: "Abrir meu console",
      activate: "Ativar",
      checking: "Verificando",
      retry: "Tentar de novo",
      active: {
        title: "Seu plano está ativo",
        sub: "Esta máquina está licenciada. Agora, configure o espaço de trabalho onde seus agentes trabalham."
      },
      problem: {
        empty: "Digite a chave de licença que está no seu console.",
        "looks-like-invite": "Isso é um código de convite de equipe. Volte e escolha entrar em uma equipe.",
        "wrong-prefix": "Uma chave de licença começa com MDS. Confira se você copiou tudo.",
        "wrong-length": "Uma chave de licença tem quinze caracteres depois de MDS. Confira se você copiou tudo.",
        "bad-character": "Essa chave tem um caractere que nenhuma chave de licença usa. Compare com o seu console.",
        "bad-checksum": "Essa chave tem um erro de digitação. Compare com o seu console."
      },
      error: {
        invalid: "O servidor não reconhece essa chave.",
        used: "Essa chave já está ativa em outra máquina. Libere-a no seu console e tente de novo.",
        expired: "Esse plano terminou. Compre um mês ou um ano no seu console e esta chave volta a funcionar.",
        certificate: "O Munder Difflin não conseguiu verificar a conexão segura com nosso servidor. Confira a data e a hora deste computador. Se estiverem certas, peça a quem cuida da sua rede ou do seu software de segurança para liberar {{host}} e tente de novo.",
        offline: "Não foi possível acessar o servidor. Verifique sua conexão e tente de novo.",
        refused: "O servidor recusou essa chave.",
        unavailable: "Esta versão ainda não consegue ativar chaves. Atualize o app em Versão e atualizações e tente de novo.",
        server: "Nosso servidor teve um problema ao adicionar sua chave PRO. Tente entrar novamente em um minuto.",
        unauthorized: "Não foi possível verificar esta instalação. Entre novamente.",
        inactive: "Sua licença PRO não está ativa. Confira o pagamento em Conta > Licença.",
        forbidden: "Esta instalação não pode ativar essa licença PRO. Confira Conta > Licença ou contate o suporte.",
        other_account: "Este computador já tem a licença de outra conta."
      }
    },
    theme: {
      kicker: "Onde seus agentes vivem",
      title: "Escolha uma simulação.",
      titleMark: "simulação",
      lead: "Esta é uma simulação em que seus agentes vivem. Simulações são determinísticas. Depois você pode criar uma simulação personalizada para seus agentes.",
      fine: "Você pode mudar quando quiser nas Configurações.",
      picked: "Escolhida",
      orchestratorLabel: "Orquestrador",
      selected: "{{name}} selecionado",
      office: "Munder Difflin",
      description: {
        office: "Um lugar familiar para fazer as coisas acontecerem.",
        "wizard-school": "Um pouco de magia para sua próxima grande ideia.",
        "open-seas": "Trace o rumo com sua tripulação.",
        playroom: "Grandes ideias. Pequenos brinquedos.",
        "neon-district": "Crie algo depois de escurecer.",
        "executive-wing": "Coloque seu próximo plano em ação.",
        "hacker-house": "Sinta-se em casa. Lance alguma coisa."
      },
      minimal: {
        name: "Minimalista",
        line: "Prefere algo minimalista? Isto vai ajudar.",
        detail: "Sem escritório, só o trabalho, os tokens, as perguntas e as tarefas dos seus agentes em um só painel."
      }
    }
  },
  workspace: {
    title: "Espaço de trabalho",
    close: "Fechar",
    lead: "Tudo o que seus agentes fazem fica em uma pasta nesta máquina. Mude para outro espaço de trabalho, abra um do disco ou comece um novo. Ao trocar, o app recarrega.",
    current: "Atual",
    recent: "Recentes",
    "switch": "Trocar",
    opening: "Abrindo {{name}}. O app vai recarregar.",
    openAnother: "Abrir outro",
    createNew: "Criar novo",
    note: "Os dois levam você a escolher uma pasta: uma vazia começa um novo espaço de trabalho, e uma que já tem um espaço de trabalho abre esse.",
    errOpen: "Não foi possível abrir essa pasta."
  },
  bundles: {
    title: "Conceder um pacote de função",
    sub: "Um clique dá a um agente tudo o que a função dele precisa. Ajuste depois em Capacidades.",
    pickAgent: "Agente",
    pickBundle: "Pacote",
    noAgents: "Primeiro adicione um agente.",
    grant: "Conceder",
    grantTo: "Conceder a {{name}}",
    willGrant: "{{count}} servidores MCP a conceder, {{already}} já ativos.",
    nothingToGrant: "Nada a conceder: servidores MCP só chegam ao Claude Code.",
    granted: "Concedido a {{name}}: {{list}}.",
    nothingNew: "{{name}} já tinha todos os servidores MCP deste pacote.",
    failed: "Não foi possível conceder o pacote a {{name}}.",
    openAgent: "Abrir",
    alreadyHas: "já ativo para este agente",
    skillsNote: "As habilidades vêm com o app e ficam em todos os agentes a partir do próximo início; não há nada a conceder.",
    toolsNote: "As ferramentas dependem desta máquina. Confira em Configurações, Pré-requisitos.",
    designer: {
      label: "Design",
      blurb: "Trabalho de design de ponta a ponta: referências, documentação e arquivos do espaço de trabalho."
    },
    "software-engineer": {
      label: "Engenharia de software",
      blurb: "O conjunto técnico completo: código, git, GitHub, documentação, um banco de dados e uma habilidade de auditoria."
    },
    "product-manager": {
      label: "Gestão de produto",
      blurb: "Issues, e-mail e agenda, pesquisa na web e os intervalos de datas para revisões."
    },
    "frontend-developer": {
      label: "Desenvolvimento frontend",
      blurb: "Trabalho de UI e UX com documentação de frameworks, o repositório e o GitHub para acompanhar o código aberto."
    },
    "founders-office": {
      label: "Assistente · Escritório dos fundadores",
      blurb: "Conectores e a máquina: e-mail, agenda, pesquisa, arquivos e as integrações do app."
    },
    "community-manager": {
      label: "Gestão de comunidade",
      blurb: "Lê a web, o e-mail e o GitHub, com hoje, ontem e a semana à mão."
    },
    "growth-hacker": {
      label: "Growth hacking",
      blurb: "Pesquisa, a web e o banco de dados, com os períodos móveis em que o crescimento é medido."
    },
    "demand-generation": {
      label: "Geração de demanda",
      blurb: "Vendas: pesquisa, a web, e-mail e agenda, o banco de dados e os intervalos de mês e trimestre."
    },
    "cold-outreach": {
      label: "Prospecção a frio",
      blurb: "Encontra pessoas e escreve para elas: pesquisa, a web, e-mail e agenda."
    },
    cfo: {
      label: "CFO",
      blurb: "Finanças: o banco de dados, e-mail e agenda, e todos os intervalos de mês, trimestre e ano."
    },
    legal: {
      label: "Jurídico",
      blurb: "Lê e analisa: a web, pesquisa, arquivos do espaço de trabalho e os intervalos anuais."
    },
    includes: "O que {{role}} inclui",
    counts: "{{mcp}} servidores, {{skills}} habilidades, {{tools}} ferramentas",
    thisGrant: "Esta concessão",
    toAdd: "Servidores a adicionar",
    alreadyOn: "Já ativos",
    mcpNote: "A parte que este botão grava. Cada servidor é ativado só para este agente, e você pode ajustar isso em Capacidades."
  },
  prereq: {
    title: "Pré-requisitos",
    confirm: "Faz verificações locais de versão e caminho nesta máquina; nada sai dela.",
    check: "Verificar agora",
    checking: "Verificando",
    recheck: "Verificar de novo",
    office: {
      confirm: "Verifica quais ferramentas seu {{office}} tem. Não altera nada.",
      summary: "{{found}} de {{total}} encontrados no seu {{office}}",
      foot: "Se faltar uma ferramenta no seu {{office}}, a correção é por nossa conta: escreva para support@harnessmd.com.",
      noAnswer: "Seu {{office}} não respondeu a esta verificação. Tente de novo mais tarde; se continuar assim, escreva para support@harnessmd.com."
    },
    summary: "{{found}} de {{total}} encontrados",
    found: "Encontrado",
    missing: "Não encontrado",
    copied: "Copiado",
    docs: "Docs",
    kind: {
      prerequisite: "Pré-requisitos",
      memory: "Camada de memória",
      engine: "Motores de agentes"
    }
  },
  skills: {
    modeLabel: "Instaladas ou explorar",
    installed: "Instaladas",
    browse: "Explorar",
    search: "Buscar habilidades",
    category: "Categoria",
    publisher: "Editor",
    allCategories: "Todas as categorias",
    allPublishers: "Todos os editores",
    refresh: "Atualizar",
    scanning: "Analisando esta máquina",
    none: "Nenhuma habilidade instalada ainda.",
    noMatch: "Nenhum resultado.",
    loadingCatalog: "Carregando o catálogo",
    cachedCopy: "Mostrando uma cópia em cache: {{error}}",
    count: "{{count}} habilidades.",
    countShown: "{{count}} habilidades, mostrando as primeiras {{shown}}.",
    installNote: "Instalar coloca a habilidade na pasta de habilidades do Claude Code desta máquina; todos os agentes dela podem usar a habilidade a partir do próximo início.",
    install: "Instalar",
    installing: "Instalando",
    installedToast: "Habilidade {{name}} instalada.",
    installFailed: "Não foi possível instalar a habilidade.",
    learnMore: "Saiba mais",
    openFolder: "Abrir pasta",
    shipsWithApp: "Vem com o app.",
    remove: "Remover",
    removeTitle: "Remover {{name}}?",
    removeBody: "Apaga a pasta da habilidade desta máquina. Os agentes a perdem no próximo início.",
    removedToast: "Habilidade {{name}} removida.",
    removeFailed: "Não foi possível remover a habilidade."
  },
  conn: {
    sub: "Endpoints REST que seus agentes acessam pelo app. A chave fica no app.",
    add: "Adicionar conexão",
    addKind: "Adicionar {{kind}}",
    loading: "Carregando",
    empty: "Uma conexão é uma API REST que seus agentes acessam pelo app. A chave fica no armazenamento criptografado e nunca chega a nenhum agente.",
    countLine: "{{count}} conexões, {{usable}} prontas para os agentes.",
    label: "Rótulo",
    id: "ID",
    baseUrl: "URL base",
    baseUrlFixed: "Definida pela predefinição de {{kind}}.",
    auth: "Autenticação",
    authFixed: "Definida pela predefinição.",
    authKind: {
      none: "Nenhuma (API pública)",
      bearer: "Token Bearer",
      header: "Cabeçalho personalizado",
      github: "GitHub",
      prefix: "Cabeçalho com prefixo",
      query: "Parâmetro de consulta",
      basic: "HTTP básica"
    },
    header: "Nome do cabeçalho",
    secret: "Segredo",
    secretNote: "Somente gravação: fica salvo no armazenamento criptografado e nunca mais é exibido.",
    secretKeep: "Já há uma chave salva. Deixe em branco para mantê-la ou cole uma nova para substituí-la.",
    enabled: "Ativada",
    enabledHint: "Todos os agentes podem acessar uma conexão ativada assim que a chave dela for salva.",
    test: "Testar",
    ok: "Conectado",
    okStatus: "Conectado ({{status}})",
    fail: "Falhou: {{error}}",
    testFailed: "O teste não foi executado.",
    edit: "Editar",
    remove: "Remover",
    removeTitle: "Remover {{label}}?",
    removeBody: "Os agentes perdem esta conexão na hora. A chave salva é apagada junto.",
    removed: "Conexão {{label}} removida.",
    removeFailed: "Não foi possível remover a conexão.",
    added: "Conexão {{label}} adicionada.",
    updated: "Conexão {{label}} atualizada.",
    saveFailed: "Não foi possível salvar a conexão.",
    errLabel: "Dê um rótulo à conexão.",
    errUrl: "A URL base deve começar com https:// (ou http://localhost).",
    errHeader: "O nome do cabeçalho só pode ter letras, dígitos e hífens.",
    pickTitle: "Escolha um serviço",
    pickSub: "Cada predefinição preenche a URL base e o formato de autenticação. API REST personalizada serve para todo o resto.",
    pickFoot: "Você pode alterar todos os campos na próxima tela.",
    youChooseUrl: "Você informa a URL base",
    kind: {
      github: "API do GitHub",
      "custom-rest": "API REST personalizada",
      git: "Repositórios Git"
    },
    pick: {
      git: "Permite que este escritório clone repositórios privados e que os agentes dele façam pull e push. Para chamadas à API do GitHub, escolha API do GitHub."
    },
    authWhy: {
      none: "Nada é adicionado à requisição. Para uma API que não precisa de chave.",
      bearer: "Envia Authorization: Bearer e sua chave. É o formato mais comum; Stripe, Notion e Sentry usam.",
      header: "Envia só a sua chave em um cabeçalho com o nome que você definir. Escolha esta opção quando a documentação mostrar um cabeçalho sem nenhuma palavra antes da chave. Se a documentação der um ID e um segredo, escolha HTTP básica.",
      prefix: "Envia uma palavra e depois sua chave em um cabeçalho com o nome que você definir. Escolha esta opção quando a documentação mostrar Token, ApiKey ou SSWS antes da chave.",
      query: "Envia sua chave como parâmetro de consulta em cada URL. Comum em APIs de clima, notícias e mapas.",
      basic: "Envia um usuário e sua chave como HTTP básica. Atlassian, Twilio e Mailgun recebem um e-mail e um token assim.",
      github: "Envia Authorization: Bearer e seu token, com os dois cabeçalhos que a API REST do GitHub espera."
    },
    headerHint: "O nome do cabeçalho na documentação do seu provedor. Letras, dígitos e hífens.",
    prefix: "Palavra de prefixo",
    prefixHint: "Uma só palavra. O espaço antes da sua chave é adicionado automaticamente.",
    param: "Parâmetro de consulta",
    paramHint: "O nome do parâmetro na documentação do seu provedor.",
    user: "Usuário",
    userHint: "A metade esquerda do par, geralmente um e-mail. Sua chave é a metade direita e fica no armazenamento criptografado.",
    probe: "Caminho de teste",
    probeHint: "Opcional. Um caminho somente leitura dentro da URL base que o Testar chama, como plans?count=1. Deixe em branco para testar a própria URL base.",
    keyRejected: "Chave recusada ({{status}}). Confira a chave e, se usar HTTP básica, o usuário.",
    pathNotFound: "O serviço respondeu, mas o caminho de teste não foi encontrado (404). Defina um caminho de teste para verificar a chave.",
    sends: "O que é enviado",
    sendsNothing: "Nada é adicionado à requisição.",
    sendsMasked: "Os asteriscos ficam no lugar da sua chave. A chave em si nunca mais é exibida.",
    docs: "Documentação de {{kind}}",
    errPrefix: "O prefixo é uma só palavra com letras, dígitos ou hífens.",
    errParam: "O nome do parâmetro só pode ter letras, dígitos, pontos, sublinhados e hífens.",
    errUser: "Informe o usuário do par, sem dois-pontos.",
    errDuplicate: "Já existe uma conexão com esse ID. Altere o rótulo.",
    emptyTitle: "Nenhuma conexão ainda",
    step1: "Clique em Adicionar conexão.",
    step2: "Escolha seu serviço, ou API REST personalizada para qualquer outro.",
    step3: "Cole a chave, salve e clique em Testar para ver a resposta da API."
  },
  limits: {
    title: "Limites de uso",
    md: {
      plan: "Grátis",
      month: "Este mês",
      usedOf: "{{used}} de {{tokens}} tokens",
      resets: "Renova em {{date}}",
      tip: "Tokens grátis do Munder Difflin este mês: {{pct}}% usados",
      topup: "Recarga: {{tokens}} tokens por {{price}}",
      topupTip: "Um pagamento, sem assinatura: o uso deste mês volta a 0 e o limite passa a {{tokens}} tokens. A cota gratuita volta na próxima virada do mês. Abre o nosso site."
    },
    chipNone: "Limites",
    checking: "Verificando",
    checkNow: "Verificar agora",
    checkNowTip: "Verificar agora. Cada motor é consultado no máximo a cada 5 minutos.",
    upToAge: "Dados de até {{time}} atrás",
    ageTag: "há {{time}}",
    asOf: "Dados de {{time}} atrás",
    minutes: "{{m}} min",
    hours: "{{h}} h {{m}} min",
    tabLocal: "Escritório local",
    tabCloud: "Cloud Office",
    h5: "5 horas",
    weekly: "Semanal",
    weeklyLimit: "Limite semanal",
    h5Limit: "Limite de 5 h",
    weeklyCredits: "Créditos semanais",
    used: "{{pct}}% usado",
    left: "{{pct}}% restante",
    noReading: "Sem leitura ainda",
    notInstalled: "Não instalado",
    chipUnit: "A barra superior mostra a porcentagem usada quando há dados de cota.",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "Renova em {{m}} min",
    resetsIn: "Renova em {{h}} h {{m}} min",
    resetsOn: "Renova: {{day}} {{time}}",
    resetPassed: "Renovado às {{time}}. Nenhum dado novo desde então.",
    near: "Perto do limite",
    reached: "Limite atingido",
    notUpdated: "Não atualizado",
    notAvailable: "Indisponível",
    inTerminal: "No terminal",
    whyAntigravityTerminal: "Execute /usage no terminal do Antigravity para ver suas cotas e quando elas serão renovadas.",
    whyOpencode: "O OpenCode não fornece limites para o app ler. No OpenCode Go, veja os limites no console dele.",
    notInstalledOffice: "{{engine}} não está instalado no seu {{office}}.",
    notInstalledHere: "{{engine}} não está instalado neste computador.",
    apiKeyNoLimits: "{{engine}} entrou com uma chave de API, que não tem limites de plano.",
    planApiKey: "Chave de API",
    grokNone: "Nenhuma execução do Grok Build desde que o app abriu. Os dados aparecem depois da próxima.",
    grokNotRead: "O app não consegue ler os limites desta versão do Grok Build.",
    upToAgeMost: "A maioria dos dados é de até {{time}} atrás",
    planNoteHere: "O plano é o do login deste computador. Um agente que entrou de outro jeito pode ter outro.",
    planNoteOffice: "O plano é o do login deste escritório. Um agente que entrou de outro jeito pode ter outro.",
    lastSeenRunning: "Último dado enquanto {{engine}} rodava",
    creditNote: "Uso semanal de créditos",
    loading: "Lendo seus limites. Isso pode levar um tempinho.",
    readFailed: "Não foi possível ler os limites agora.",
    noLimits: "{{engine}} não informou nenhum limite.",
    claudeNone: "Nenhuma resposta de um agente do Claude Code desde que o app abriu. Os medidores se preenchem depois da próxima.",
    failedOld: "Não foi possível ler {{engine}} agora. Estes dados são de {{time}} atrás.",
    failedNone: "Não foi possível ler {{engine}} agora.",
    failedRetry: "Verificar agora tenta de novo, no máximo a cada 5 minutos.",
    notReadYet: "Nenhum dado de {{engine}} ainda.",
    officeNotRead: "Não foi possível acessar seu {{office}} agora.",
    officeNotReadWhy: "Ele pode estar fora de alcance ou em uma versão mais antiga. Os dados aparecem quando ele responder.",
    foot: "Os dados do Claude Code e do Codex chegam enquanto os agentes deles trabalham, e os do Grok Build enquanto ele roda. O Antigravity é lido quando você abre este painel, no máximo a cada 5 minutos.",
    fromAgent: "Da última resposta de {{agent}}",
    askedEngine: "O app consultou {{engine}}",
    chipAria: "Limites de uso. Mais perto do limite: {{engine}}, {{window}} em {{pct}} por cento. {{reset}}",
    cellTip: "{{engine}}, {{window}}: {{pct}}% usado. {{reset}}",
    showInBar: "Mostrar na barra superior",
    show: "Mostrar",
    engines: "Motores",
    office: "Escritório",
    lookAll: "Todos os motores",
    lookClosest: "Só o mais próximo",
    lookIcon: "Só o ícone",
    officeLocal: "Local",
    officeCloud: "Cloud",
    officeBoth: "Ambos"
  },
  chrome: {
    depth: "O que esta pessoa vê",
    depthTip: "O que esta pessoa vê. Segue a resposta técnica ou não técnica da configuração inicial.",
    simple: "Simples",
    technical: "Técnico",
    connected: "Conectado",
    reconnecting: "Reconectando",
    connectionTip: "Sua conexão com a equipe. Abre a tela Equipe.",
    windowMenu: "Menu",
    themeLight: "Tema claro",
    themeDark: "Tema escuro",
    settings: "Configurações",
    version: "Versão {{version}}. Clique para procurar atualizações",
    update: {
      downloading: "Baixando {{pct}}%",
      restart: "v{{version}}, reiniciar",
      update: "v{{version}}, atualizar",
      download: "v{{version}}, baixar",
      checking: "Verificando",
      failed: "Falha ao procurar atualizações",
      latest: "Atualizado"
    },
    latestToast: "Você está na versão mais recente, v{{version}}. Verificado agora há pouco.",
    startedTitle: "A v{{version}} está sendo baixada no seu navegador",
    startedBody: "Quando terminar, feche este app e instale a nova versão por cima da atual. Abra o app e escolha o mesmo projeto. Seus agentes, a memória e as configurações continuam onde estão.",
    startedOn: "No {{os}}",
    gotIt: "Entendi"
  },
  notice: {
    updateDownloaded: "Atualização v{{version}} baixada",
    restartToUpdate: "Reiniciar para atualizar",
    updateAvailable: "A v{{version}} está disponível",
    download: "Baixar",
    openReleases: "Abrir versões",
    completed: "{{name}} terminou: {{summary}}",
    needsFix: "{{name}} precisa de uma correção: {{message}}",
    request: "{{name}}, de {{machine}}, quer enviar trabalho para você:",
    message: "{{name}}, de {{machine}}, enviou uma mensagem para você:",
    allowOnce: "Permitir uma vez",
    updateDownloadedBody: "Reinicie quando quiser; nada reinicia sozinho.",
    updateAvailableBody: "Esta instalação não consegue se atualizar sozinha. Baixe a nova versão na página de versões.",
    whatsNew: "Novidades",
    readMore: "Ler mais",
    later: "Depois"
  },
  quit: {
    title: "Sair agora?",
    runningOne: "1 agente ainda está em execução",
    runningMany: "{{count}} agentes ainda estão em execução",
    body: "Sair encerra todas as sessões em execução e descarta o progresso não salvo que estava na memória delas. A conversa dentro de cada sessão se perde quando ela fecha.",
    tip: "O fim do expediente é o jeito seguro de sair: o orquestrador faz cada agente fazer commit do trabalho e salvar a memória, e o app fecha sozinho quando todos confirmam. Nada se perde.",
    keep: "Manter em execução",
    closingTime: "Fim do expediente",
    kill: "Encerrar e sair",
    killing: "Saindo",
    errorStart: "Não foi possível iniciar o fim do expediente.",
    ctWorking: "Finalizando",
    ctSlow: "Ainda finalizando",
    ctDone: "Tudo salvo. Até amanhã",
    ctBody: "O orquestrador anunciou o fim do expediente. Cada agente guarda o trabalho, salva a memória e dá retorno. O app só fecha depois que o orquestrador confirma que nada vai se perder.",
    ctDoneBody: "Todos os agentes salvaram a memória e o orquestrador confirmou o encerramento. O app fecha sozinho em instantes.",
    ctProgress: "{{acked}} de {{total}} agentes confirmaram",
    ctWaitingGod: "Esperando o orquestrador",
    ctNone: "Nenhum agente em execução. Esperando o orquestrador",
    ctSlowHint: "Isso está demorando. Um agente pode estar no meio de uma compactação ou de uma chamada de ferramenta. Continue esperando ou force a saída e aceite a perda de dados.",
    ctCancel: "Cancelar e voltar ao trabalho",
    ctForce: "Forçar saída agora",
    killAll: "Encerrar tudo e sair",
    killBody: "Encerrar tudo e sair finaliza na hora todas as sessões de agentes em execução. Tudo o que um agente tinha na memória e ainda não tinha salvado se perde.",
    killKeeps: "Tudo o que já foi salvo continua: tarefas, memória, arquivos e os registros das conversas no disco. Depois, o app fecha."
  },
  boss: {
    label: "Apelido do orquestrador",
    hint: "Seus colegas de equipe veem este nome em cada mensagem que seu orquestrador envia, e os agentes deles podem escrever para ele pelo nome. O nome precisa ser único na sua organização.",
    placeholder: "Um nome que sua equipe reconheça",
    save: "Salvar",
    saved: "Salvo",
    needed: "Seu orquestrador precisa de um nome que ninguém mais na equipe esteja usando.",
    taken: "Já está em uso. Escolha outro.",
    checking: "Verificando",
    offline: "Salvo nesta máquina. Sua equipe vai ver quando esta máquina se reconectar.",
    unsupported: "Salvo nesta máquina. Sua equipe vai ver depois da nossa próxima atualização do servidor.",
    yours: "Seu orquestrador",
    err: {
      empty: "Digite um nome.",
      short: "Pelo menos dois caracteres.",
      long: "No máximo vinte e quatro caracteres.",
      chars: "Somente letras, dígitos, espaços, pontos e apóstrofos."
    }
  },
  name: {
    label: "Seu nome",
    hint: "Seus colegas de equipe veem isto ao lado das suas mensagens e na lista de membros deles.",
    placeholder: "O nome pelo qual sua equipe conhece você",
    save: "Salvar",
    saved: "Salvo",
    cleared: "Apagado. Seus colegas de equipe veem o nome desta máquina no lugar.",
    needed: "Seus colegas de equipe ainda não veem um nome seu. Eles veem o nome desta máquina no lugar.",
    certificate: "O Munder Difflin não conseguiu verificar a conexão segura com nosso servidor. Confira a data e a hora deste computador. Se estiverem certas, peça a quem cuida da sua rede ou do seu software de segurança para liberar {{host}} e tente de novo.",
    offline: "Não foi possível falar com sua equipe, então nada foi salvo. Tente de novo quando esta máquina estiver online.",
    unsupported: "Sua equipe vai ver depois da nossa próxima atualização do servidor.",
    err: {
      length: "No máximo oitenta caracteres."
    }
  },
  updates: {
    state: {
      current: "Atualizado",
      available: "Atualização disponível",
      downloading: "Baixando",
      ready: "Pronta para instalar",
      checking: "Verificando",
      failed: "Falha na verificação"
    },
    whatsNew: "Novidades",
    byHand: "Instalar manualmente"
  },
  market: {
    tabsLabel: "Visualização de capacidades",
    tab: {
      market: "Marketplace",
      installed: "Instalados",
      agents: "Quem tem o quê"
    },
    search: "Pesquisar no marketplace",
    filterLabel: "Tipo",
    filter: {
      all: "Todos",
      skill: "Habilidades",
      mcp: "MCP",
      tool: "Motores",
      plugin: "Plugins"
    },
    group: {
      workspace: "O próprio espaço de trabalho",
      engineering: "Código e engenharia",
      documents: "Documentos e escrita",
      design: "Design e mídia",
      research: "Referência e pesquisa",
      cloud: "Nuvem e implantação",
      security: "Segurança",
      engines: "Motores para rodar agentes"
    },
    kind: {
      skill: "habilidade",
      mcp: "servidor MCP",
      tool: "motor",
      plugin: "plugin"
    },
    install: "Instalar",
    installing: "Instalando",
    turnOn: "Ativar",
    turningOn: "Ativando",
    installed: "Instalado",
    on: "Ativo",
    chooseAgents: "Escolher agentes",
    openFolder: "Abrir pasta",
    copyCommand: "Copiar comando",
    learnMore: "Saiba mais",
    noMatch: "Nada no catálogo corresponde a isso.",
    installedToast: "Instalação concluída: {{name}}.",
    installFailed: "Não foi possível instalar {{name}}.",
    onToast: "Agora todos os agentes têm {{name}} por padrão.",
    onFailed: "Não foi possível ativar {{name}}.",
    copiedToast: "Copiado. Cole no terminal de um agente.",
    skillNote: "Instalar coloca a habilidade na pasta de habilidades do Claude Code desta máquina. Todos os agentes nesse motor a carregam no próximo início.",
    mcpNote: "Ativar um servidor define o padrão do espaço de trabalho. Use Escolher agentes para dá-lo a um só agente.",
    engineNote: "O app não instala motores por você. Copie o comando, rode no seu próprio terminal e depois verifique a máquina em Configurações.",
    pluginNote: "Plugins são instalados de dentro de uma sessão do Claude Code. Copie o comando e cole no terminal de um agente.",
    installedSkills: "Habilidades nesta máquina",
    installedMcp: "Servidores MCP ativos",
    manageSkills: "Gerenciar habilidades",
    scanning: "Lendo esta máquina",
    empty: {
      title: "Nada instalado ainda",
      lead: "Nenhuma habilidade foi encontrada nesta máquina e nenhum servidor MCP está ativo. O marketplace reúne tudo o que o app pode instalar para você.",
      s1: "Abra a aba Marketplace.",
      s2: "Escolha uma habilidade e clique em Instalar. Ela vai para a pasta de habilidades do Claude Code desta máquina.",
      s3: "Ative um servidor MCP para dar a mesma ferramenta a todos os agentes.",
      s4: "Volte aqui para ver o que você tem e quem está usando.",
      action: "Abrir o marketplace"
    },
    hero: {
      title: "Um catálogo mantido por nós",
      chip: "Selecionado",
      lead: "Cada habilidade, servidor MCP, motor e plugin daqui é verificado nesta versão e mantido em dia. As instalações passam pelos canais do próprio app, e o que o app não consegue instalar mostra o comando exato. Abra Conexões para acessar serviços externos, ou Pacotes de função para dar a um agente todo o conjunto de uma função de uma vez."
    }
  },
  voice: {
    noKey: "O ditado precisa de uma chave de API gratuita do Groq. Clique para adicionar.",
    title: "Dite nesta caixa. Clique ou segure a tecla Option ⌥.",
    stop: "Parar e transcrever",
    transcribing: "Transcrevendo",
    busy: "Outra gravação está em curso",
    hintLabel: "Como ativo o ditado?",
    setupTitle: "Configurar o ditado",
    lead: "Fale em vez de digitar. O Groq transcreve, e o plano gratuito deles cobre isso, então não precisa de cartão e não custa nada.",
    s1: "Crie uma chave gratuita em",
    s2: "Cole abaixo e salve",
    s3: "Clique no microfone e fale",
    shortcut: "Ou segure só a tecla Option ⌥ por um instante e solte. O texto aparece nesta caixa para você ler antes de enviar, e Option com qualquer outra tecla continua chegando ao terminal sem alteração.",
    holdHint: "Segure {{key}}",
    openSettings: "Abrir configurações de voz",
    keySaved: "Chave salva. O microfone está pronto.",
    keyFailed: "Não foi possível salvar a chave."
  },
  upgrade: {
    network: "A rede",
    networkBody: "Colegas de equipe e o trabalho que seus agentes passam para os deles. Você aprova o que atravessa.",
    knowledge: "Conhecimento da equipe",
    knowledgeBody: "Um só cérebro que os agentes de toda a sua equipe consultam e alimentam."
  },
  plan: {
    pro: "Plano PRO",
    max: "Plano Max",
    daysLeft_one: "{{plan}}, {{count}} dia restante. Termina em {{date}}.",
    daysLeft_many: "{{plan}}, {{count}} dias restantes. Termina em {{date}}.",
    daysLeft_other: "{{plan}}, {{count}} dias restantes. Termina em {{date}}."
  },
  switchTeams: {
    lead: "Este app passa para o plano da sua equipe.",
    proNote: "Seu plano PRO continua ativo até você cancelá-lo na página da sua conta.",
    generate: "Gerar código de convite",
    generateNote: "Sem código? Isso abre {{console}} no seu navegador.",
    cancel: "Cancelar",
    done: "Concluído"
  },
  boot: {
    restoring: "Restaurando seus agentes… (faltam {{count}})",
    note: "Reconectando cada sessão de onde parou.",
    skip: "Continuar sem esperar"
  },
  rail: {
    askedYou: "Perguntou a você",
    crashed: "Falhou",
    crashedWith: "{{code}}, há {{age}}",
    finished: "Terminou",
    newFrom: "{{count}} novas de {{name}}",
    nowHead: "{{name}} agora",
    ticketAssignee: "Atribuído a {{name}}",
    ticketDepends: "Cartões dos quais depende: {{count}}",
    ticketCreated: "Criado há {{age}}",
    ticketAsks: "Pergunta a você: {{q}}",
    noSession: "sem sessão",
    contextPct: "{{pct}}% ctx",
    oneOnOne: "1:1",
    oneOnOneTitle: "Seu em 1:1, o orquestrador não mexe nele",
    noteAdd: "Adicionar nota",
    noteEdit: "Editar nota",
    notePlaceholder: "Nota privada. Só você vê.",
    noteHint: "Enter para nova linha · ⌘ Enter salva · Esc cancela",
    save: "Salvar",
    cancel: "Cancelar",
    noteSaved: "Nota salva",
    noteRemoved: "Nota removida",
    renameFailed: "Não foi possível renomear",
    menu: {
      open: "Abrir",
      message: "Enviar mensagem…",
      hold: "Manter em 1:1",
      release: "Liberar do 1:1",
      rename: "Renomear",
      archive: "Arquivar",
      moveUp: "Mover para cima",
      moveDown: "Mover para baixo",
      exportFile: "Exportar como arquivo…",
      updateFromFile: "Atualizar a partir de um arquivo…"
    },
    dragToMove: "Arraste para mover {{name}}",
    drop: {
      out: "Solte para executar {{name}} em {{office}}",
      back: "Solte para trazer {{name}} de volta ao {{office}}"
    },
    dragProject: "Arraste para mover o projeto {{name}} para cima ou para baixo",
    resize: "Redimensionar a barra lateral",
    resizeTitle: "Arraste para mudar a largura da barra lateral. Clique duas vezes para redefinir."
  },
  askMe: {
    sectionLabel: "Perguntas em que {{name}} espera sua resposta",
    answerThis: "Responder aqui",
    answer: "Responder",
    loading: "Lendo o quadro de tarefas…",
    dismissAll: "Dispensar todas",
    dismissAllConfirm: "Dispensar as {{count}} perguntas pendentes? Elas ficam nos cartões como histórico.",
    dismissedAll: "Perguntas dispensadas: {{count}}.",
    dismissAllFailed: "Não foi possível dispensar {{count}} de {{total}}. Elas continuam esperando.",
    dismissing: "Dispensando…",
    cancel: "Cancelar",
    answerWith: "Responder: {{choice}}",
    noneMine: "{{name}} não tem perguntas para você.",
    seeAll: "Ver todas ({{count}})"
  },
  agentTasks: {
    search: "Buscar nas tarefas deste agente",
    statusLabel: "Status",
    windowLabel: "Quando",
    window: {
      today: "Hoje",
      week: "Esta semana",
      month: "Este mês",
      all: "Todo o período"
    },
    when: {
      done: "Concluída {{when}}",
      started: "Iniciada {{when}}",
      asked: "Bloqueada, perguntou a você {{when}}",
      blocked: "Bloqueada {{when}}",
      added: "Adicionada {{when}}"
    },
    empty: "Nenhuma tarefa para {{name}} ainda"
  },
  files: {
    note: "Cada arquivo vai como um link com senha, para um único download, em até 24 horas, enquanto este app estiver aberto.",
    remove: "Remover {{name}}",
    checking: "Verificando",
    stillChecking: "Aguarde um momento: os arquivos ainda estão sendo verificados.",
    sendBlocked: "Um dos arquivos não pode ser enviado. Remova-o e depois envie.",
    tooMany: "Anexe no máximo {{max}} arquivos ou pastas por mensagem.",
    error: {
      notAbsolute: "Não é possível ler",
      notAFile: "Não é arquivo nem pasta",
      unreadable: "Não é possível ler",
      tooBig: "Mais de 100 MB",
      tooManyEntries: "Mais de 5000 itens",
      tooMany: "Links abertos demais",
      noServer: "Sem link",
      noTunnel: "Sem link"
    },
    size: {
      bytes: "{{n}} bytes",
      kb: "{{n}} KB",
      mb: "{{n}} MB",
      gb: "{{n}} GB"
    },
    until: "Até {{when}}",
    state: {
      waiting: "Esperando",
      downloaded: "Baixado",
      expired: "Expirado",
      stopped: "Interrompido",
      locked: "Interrompido"
    },
    lockedTitle: "Interrompido após muitas senhas erradas",
    stop: "Parar",
    stopTitle: "Parar este link agora. O arquivo continua na sua máquina.",
    stopped: "Link interrompido",
    stoppedAll: "Todos os links interrompidos",
    downloading: "Baixando",
    open: "Abrir",
    openTitle: {
      editor: "Abrir no editor"
    },
    tryAgain: "Tentar novamente",
    cleared: "Removido após 7 dias",
    showIn: {
      darwin: "Mostrar no Finder",
      win32: "Mostrar no Explorador",
      other: "Mostrar na pasta"
    },
    dlError: {
      gone: "Este link não está mais ativo. Peça para {{name}} enviar o arquivo de novo.",
      password: "A senha não funcionou. Peça para {{name}} enviar o arquivo de novo.",
      busy: "O download está acontecendo em outro lugar agora. Tente de novo em um minuto.",
      unreachable: "O outro computador não respondeu. Peça para {{name}} manter o app aberto e tente de novo.",
      tooBig: "Este arquivo é grande demais para salvar.",
      badLink: "Este link não parece certo, então não foi aberto.",
      failed: "O download não terminou. Tente de novo."
    },
    sharing: "Compartilhando {{n}}",
    sharingTitle: "Links abertos nesta máquina: arquivos e páginas",
    popTitle: "Links abertos",
    to: "Para {{name}}",
    stopAll: "Parar todos",
    popNote: "Um link de arquivo vale para um download. Uma página fica aberta até o tempo acabar. Sair do app interrompe todos.",
    toastDownloaded: "Download de {{name}} concluído. O link não existe mais.",
    toastExpired: "{{name}} não foi baixado a tempo. O link não existe mais.",
    toastLocked: "Senhas erradas demais para {{name}}. O link foi interrompido.",
    page: "Página",
    pageOnce: "Página, abre uma vez",
    "for": {
      people: "Para pessoas",
      agents: "Para agentes",
      both: "Para pessoas e agentes"
    },
    toastPageEnded: "A página {{name}} expirou. O link não existe mais."
  },
  teammate: {
    tabs: "{{name}}: chat e configurações",
    tab: {
      chat: "Chat",
      settings: "Configurações"
    },
    openSettings: "Configurações",
    openSettingsTitle: "Abrir as configurações de {{name}}",
    chat: {
      yourAgent: "Seu agente",
      theirAgent: "Agente de {{name}}",
      empty: "Nenhuma mensagem com {{name}} ainda. Escreva a primeira abaixo.",
      loadFailed: "Não foi possível ler este chat.",
      retry: "Tentar novamente",
      sendFailed: "A mensagem não foi enviada. Tente de novo.",
      typed: "{{n}} de {{max}} caracteres",
      copy: "Copiar esta mensagem",
      copyFailed: "Não foi possível copiar a mensagem.",
      share: "Compartilhar esta mensagem com um dos seus agentes",
      refuseEmpty: "Escreva uma mensagem primeiro.",
      refuseLong: "Reduza a mensagem para {{max}} caracteres ou compartilhe um link de arquivo com o resto."
    },
    share: {
      title: "Compartilhar com um agente",
      agent: "Agente",
      noAgents: "Não há nenhum agente para compartilhar. Adicione um primeiro.",
      instruction: "O que o agente deve fazer",
      instructionPlaceholder: "Diga o que fazer com esta mensagem",
      instructionHint: "Você pode deixar em branco. Nesse caso, o agente recebe a instrução de trabalhar na mensagem.",
      send: "Compartilhar",
      shared: "Compartilhado com {{name}}"
    }
  },
  mateSettings: {
    saveFailed: "Não foi salvo. Tente de novo.",
    unread: "Não foi possível ler esta configuração.",
    retry: "Tentar novamente",
    between: {
      title: "Entre você e {{name}}",
      they: {
        off: "As mensagens de {{name}} esperam em Solicitações até você permitir",
        listen: "{{name}} pode: mandar mensagens aos seus agentes designados, que não respondem",
        converse: "{{name}} pode: conversar com seus agentes designados",
        open: "{{name}} pode: conversar com seus agentes designados e passar trabalho a eles",
        custom: "{{name}} pode: uma combinação personalizada de permissões"
      },
      you: {
        off: "Você não pode mandar mensagens aos agentes dessa pessoa",
        listen: "Você pode: mandar mensagens aos agentes designados dessa pessoa, que não respondem",
        converse: "Você pode: conversar com os agentes designados dessa pessoa",
        open: "Você pode: conversar com os agentes designados dessa pessoa e passar trabalho a eles",
        custom: "Você pode: uma combinação personalizada de permissões",
        held: "Suas mensagens esperam {{name}} permitir"
      },
      closing: "Seu status, {{status}}, está fechando isso agora."
    },
    can: {
      title: "O que {{name}} pode fazer",
      line: "Só para {{name}}. Seu status continua tendo prioridade.",
      same: "Igual para todos ({{word}})",
      sameLine: "Muda quando você muda para todos."
    },
    answer: {
      title: "Quem responde a {{name}}",
      line: "O agente que recebe cada mensagem de {{name}}.",
      follow: "Igual para todos",
      sameAs: "Igual para todos ({{who}})",
      fromTemplate: "Um agente temporário do modelo {{name}}",
      notRunningOption: "{{name}} (não está em execução)",
      fallback: "Se não estiver em execução, {{godName}} recebe a mensagem.",
      agentGone: "{{name}} não está em execução, então {{godName}} recebe essas mensagens até que volte.",
      templateGone: "Esse modelo não está mais nesta máquina, então um agente temporário comum recebe essas mensagens.",
      templatesUnread: "Não foi possível ler os modelos salvos, então nenhum aparece."
    },
    instructions: {
      title: "Instruções para as mensagens de {{name}}",
      hint: "Entregues a quem responder, antes de cada mensagem de {{name}}. No máximo {{max}} caracteres.",
      placeholder: "Por exemplo: responda perguntas, mas nunca altere código para esta pessoa.",
      cut: "Só os primeiros {{max}} caracteres foram mantidos."
    }
  },
  teamSettings: {
    title: "Configurações da equipe",
    invite: "Convidar pessoas",
    saveFailed: "Não foi salvo. Tente de novo.",
    custom: "Há uma combinação personalizada. Escolha uma opção para substituí-la.",
    customWord: "Combinação personalizada",
    status: {
      title: "Seu status",
      line: "Vale para todos agora. Tem prioridade sobre todas as outras configurações daqui.",
      hours: "Definir horário",
      open: {
        name: "Disponível",
        line: "Suas configurações abaixo decidem."
      },
      converse: {
        name: "Só mensagens",
        line: "Mensagens nos dois sentidos. Nada que um colega de equipe envie inicia trabalho aqui."
      },
      listen: {
        name: "Só ouvir",
        line: "Você recebe mensagens. Seus agentes não escrevem para colegas de equipe."
      },
      off: {
        name: "Não perturbe",
        line: "Nada sai. A mensagem ou o pedido de um colega de equipe espera por você em Solicitações."
      }
    },
    can: {
      title: "O que colegas de equipe podem fazer",
      line: "Para todos que não têm uma configuração própria.",
      off: {
        name: "Nada",
        line: "As mensagens e os pedidos deles esperam em Solicitações até você permitir. Os seus não chegam a eles."
      },
      listen: {
        name: "Mandar mensagem",
        line: "Os agentes deles podem escrever para você. Os seus não respondem."
      },
      converse: {
        name: "Conversar comigo",
        line: "Mensagens nos dois sentidos. Um pedido de trabalho espera em Solicitações até você aprovar."
      },
      open: {
        name: "Pedir trabalho",
        line: "Mensagens nos dois sentidos, e os pedidos deles iniciam trabalho aqui sem perguntar."
      },
      useTeam: "Usar o padrão da equipe"
    },
    answer: {
      title: "Quem responde aos colegas de equipe",
      line: "O agente que recebe cada mensagem de um colega de equipe, a menos que essa pessoa tenha um próprio.",
      limit: "Ele só pode fazer o que “{{setting}}” permite.",
      fallback: "Se não estiver em execução, {{godName}} recebe a mensagem. As mensagens do Slack seguem a mesma escolha.",
      unread: "Não foi possível ler esta configuração."
    },
    people: {
      title: "Pessoas",
      line: "Abra uma pessoa para definir o que ela pode fazer e quem responde a ela.",
      canDefault: "{{line}} (seu padrão)",
      open: "Abrir as configurações de {{name}}",
      emptyAdmin: "Crie um código de convite no console e entregue para quem deve entrar. A máquina da pessoa aparece aqui quando ela entrar."
    },
    manage: {
      title: "Gerenciar a equipe",
      line: "Convites, vagas e remoções são feitos no console, no seu navegador."
    }
  },
  saveBar: {
    unsaved: "Alterações não salvas",
    notSaved: "Não salvo",
    save: "Salvar",
    saving: "Salvando…",
    discard: "Descartar",
    saved: "Configurações salvas.",
    leaveTitle: "Salvar as alterações?",
    leaveBody: "Algumas configurações desta página ainda não foram salvas. Salve, ou descarte e continue."
  },
  agentFile: {
    section: "Arquivo do agente",
    "export": "Exportar",
    update: "Atualizar a partir de um arquivo",
    hint: "Um único arquivo guarda este agente. Entregue a quem quiser, ou abra um arquivo para alterar este.",
    exportTitle: "Exportar {{name}}",
    exportSub: "Escolha o que entra. Passe o cursor sobre um selo para ver detalhes. Chaves e segredos nunca entram.",
    partsHeading: "O que entra no arquivo",
    parts: {
      configs: {
        title: "Configurações",
        travels: "Função, objetivo, aparência, motor, modelo, flags, worktree próprio, limite de tokens e os nomes das suas conexões. Nunca uma chave. Nunca o caminho de uma pasta."
      },
      mcpServers: {
        title: "Servidores MCP",
        travels: "Servidores do catálogo pelo id. Um servidor personalizado vai como o comando dele, com os nomes dos segredos que ele lê e nunca os valores."
      },
      skills: {
        title: "Habilidades",
        travels: "Habilidades do catálogo pelo id. Uma habilidade escrita à mão vai como os arquivos de texto dela."
      },
      memories: {
        title: "Memórias",
        travels: "As Regras, as notas e o arquivo de repasse, como texto. O histórico de sessões fica aqui."
      },
      automations: {
        title: "Automações",
        travels: "Agendamentos e webhooks direcionados a este agente. Eles chegam desativados, e um webhook recebe um segredo novo do outro lado."
      },
      permissions: {
        title: "Permissões",
        travels: "As flags de permissão da linha de inicialização. Quem abrir o arquivo precisa marcá-las para que valham."
      },
      cardNotes: {
        title: "Notas do cartão",
        travels: "A nota do cartão deste agente."
      },
      catalog: {
        title: "Escolhas do catálogo"
      }
    },
    memoriesWarning: "As notas podem ter texto privado. Leia antes de compartilhar este arquivo.",
    extraSkills: "Mais habilidades escritas à mão",
    extraSkillsHint: "Ficam fora da pasta deste agente. Nenhuma entra a menos que você escolha.",
    extraPicked: "{{n}} escolhidas",
    extraAll: "Selecionar tudo",
    extraNone: "Desmarcar tudo",
    tipPutIn: "Clique para incluir no arquivo.",
    tipLeaveOut: "No arquivo. Clique para deixar de fora.",
    scopeUser: "Sua",
    scopeProject: "Projeto",
    aboutHeading: "Sobre o arquivo",
    about: "Para que serve",
    aboutPlaceholder: "Uma linha para quem abrir",
    author: "De",
    authorPlaceholder: "Seu nome, se quiser que ele apareça no arquivo",
    fileHeading: "O arquivo",
    fileName: "Nome",
    reading: "Lendo o agente…",
    size: "Tamanho",
    sizeOf: "{{size}} de {{max}} permitidos",
    tooBig: "Este arquivo passa do limite e não poderia ser aberto de novo. Desmarque uma parte.",
    holdsNothing: "Não há nada desta parte para incluir no arquivo.",
    leftOut: "Não incluído",
    showFile: "Mostrar o arquivo inteiro",
    hideFile: "Ocultar o arquivo",
    yes: "Sim",
    no: "Não",
    holds: {
      role: "Função",
      goal: "Objetivo",
      look: "Aparência",
      engine: "Motor",
      model: "Modelo",
      flags: "Flags",
      capabilities: "Capacidades",
      isolate: "Worktree próprio",
      tokenLimit: "Limite de tokens",
      connections: "Conexões",
      catalogServers: "Servidores do catálogo",
      customServers: "Servidores personalizados",
      catalogSkills: "Habilidades do catálogo",
      customSkills: "Habilidades escritas à mão",
      skillFiles: "Arquivos de habilidades",
      rules: "Regras, caracteres",
      notes: "Notas, caracteres",
      handoff: "Repasse, caracteres",
      schedules: "Agendamentos",
      webhooks: "Webhooks",
      permissionFlags: "Flags de permissão",
      permissionEngine: "Escrito para",
      note: "Nota do cartão, caracteres"
    },
    saveFile: "Salvar arquivo",
    copy: "Copiar",
    saveTemplate: "Salvar como modelo",
    saved: "Arquivo salvo.",
    saveFailed: "Não foi possível salvar o arquivo.",
    copied: "Copiado. Cole onde quiser.",
    copyFailed: "Não foi possível copiar o arquivo.",
    exportFailed: "Não foi possível ler este agente.",
    templateTitle: "Salvar {{name}} como modelo",
    templateSub: "Um modelo é um arquivo de agente que você guarda.",
    templateName: "Nome do modelo",
    templateAbout: "Para que serve",
    templateTicks: "Um agente pode ser criado a partir deste modelo sem ninguém na frente da tela. Ele recebe o que você marcar aqui e nada mais.",
    templateNameMissing: "Dê um nome ao modelo.",
    templateSave: "Salvar modelo",
    saving: "Salvando…",
    templateSaved: "Salvo nos seus modelos.",
    templateFailed: "Não foi possível salvar o modelo.",
    back: "Voltar",
    review: {
      heading: "O que este arquivo muda",
      count: "{{ticked}} de {{total}} marcados",
      loading: "Lendo o arquivo…",
      empty: "Este arquivo não muda nada aqui.",
      planFailed: "Não foi possível descobrir o que este arquivo mudaria.",
      now: "Agora",
      fromFile: "Do arquivo",
      nothingNow: "Nada",
      runsCode: "Executa código",
      readFirst: "Leia antes",
      nextStart: "Próximo início",
      nextStartNote: "Uma linha marcada com Próximo início vale na próxima vez que o agente iniciar.",
      inForm: "No formulário acima",
      formNote: "O formulário acima tem esses valores. Altere lá.",
      lineNote: "As flags que você marcar aqui substituem as da linha de inicialização quando você adicionar o agente.",
      runsCodeNote: "Isto executa um comando ou amplia o que o agente pode fazer. Fica desativado até você marcar. Leia tudo antes.",
      missing: "Este escritório não tem: {{names}}",
      accept: "Aceitar: {{label}}",
      showDetail: "Mostrar tudo",
      hideDetail: "Ocultar"
    },
    source: {
      fromFile: "De um arquivo",
      fromTemplate: "De um modelo",
      opening: "Abrindo…",
      hint: "Um arquivo preenche o formulário e lista o que mais ele adicionaria. Nada começa até você clicar em Adicionar agente.",
      openFailed: "Não foi possível abrir esse arquivo.",
      loaded: "De {{source}}",
      oldFormat: "Arquivo de contratação antigo",
      clear: "Remover o arquivo"
    },
    templates: {
      heading: "Meus modelos",
      loading: "Lendo seus modelos…",
      loadFailed: "Não foi possível ler seus modelos.",
      empty: "Nenhum modelo ainda. Abra um agente, clique em Exportar e depois em Salvar como modelo.",
      pick: "Usar",
      builtIn: "Integrado",
      remove: "Remover",
      removeConfirm: "Clique de novo para remover",
      removeFailed: "Não foi possível remover o modelo."
    },
    add: {
      filled: "O formulário foi preenchido com este arquivo. Altere o que quiser.",
      applyFailed: "Não foi possível aplicar o arquivo, então nada foi iniciado.",
      stillReading: "O arquivo ainda está sendo lido. Clique em Adicionar agente de novo em instantes.",
      skipped: "Itens do arquivo ignorados. {{reasons}}",
      picksQueued: "{{name}} recebeu o pedido de instalar: {{names}}."
    },
    card: {
      heading: "Mais deste arquivo",
      hintAdd: "Marque o que este agente deve receber. Nada vem marcado. Selecione um nome para ler o que ele faz.",
      hintUpdate: "Marque o que mudar. Selecione um nome para ver o que o agente tem agora e o que o arquivo traz.",
      nextStart: "Parte disso vale na próxima vez que o agente iniciar. Selecione um nome para ver o quê.",
      needsKey: "Precisa de uma chave",
      here: "Configurado aqui",
      notHere: "Não configurado aqui",
      readAbout: "Ler sobre {{name}}",
      connectionWhat: "O agente usava esta conexão onde o arquivo foi criado. O arquivo cita o nome dela e nunca leva a chave.",
      connectionId: "O id: {{id}}",
      connectionNeeds: "Precisa de: {{what}}",
      connectionWhere: "Fica em Integrações, em Apps que seus agentes usam.",
      keyWhere: "Uma chave vai em Integrações, Chaves e segredos, Adicionar um segredo, com o nome acima.",
      openSource: "Abrir a fonte",
      promptHint: "Copie uma mensagem para qualquer agente. Ela guia você para adicionar o que isso precisa. Só tem nomes, nunca uma chave.",
      copyPrompt: "Copiar prompt",
      copied: "Copiado. Cole em qualquer agente.",
      copyFailed: "Não foi possível acessar a área de transferência.",
      groupPlugins: "Plugins",
      groupTools: "Ferramentas",
      groupUnlisted: "Fora do catálogo deste app",
      picksHint: "O novo agente recebe, em uma única mensagem, o pedido de instalar o que você marcar. O app não executa nada.",
      pickUnreviewed: "Listado, sem nossa revisão",
      pickUnlisted: "Fora do catálogo deste app",
      pickUnlistedNote: "O catálogo deste app não lista isso, então não dá para pedir aqui. Um catálogo mais novo pode listar.",
      pickBy: "Feito por {{maker}}",
      pickWhy: "Por que este agente"
    },
    flagsOtherEngine: "As flags de permissão do arquivo são para outro motor. Elas ficaram de fora.",
    flagsRefused: "Estas flags não puderam entrar na linha de inicialização: {{flags}}",
    updateTitle: "Atualizar {{name}} a partir de um arquivo",
    updateSub: "Nada muda até você clicar em Aplicar.",
    updateSubDone: "Veja o que foi gravado.",
    chooseHint: "Abra um arquivo de agente ou escolha um modelo. Você revisa cada mudança antes de qualquer gravação.",
    apply: "Aplicar {{n}} marcados",
    nothingTicked: "Marque pelo menos uma mudança.",
    confirmTitle: "Aplicar o que está marcado em {{name}}? Marcados: {{n}}.",
    confirmRunsCode: "Mudanças marcadas que executam código ou ampliam o que este agente pode fazer: {{n}}.",
    confirmYes: "Sim, aplicar",
    applying: "Aplicando…",
    applyFailed: "Não foi possível aplicar o arquivo.",
    result: {
      nothing: "Nada foi gravado. Este agente já tinha tudo isso.",
      applied: "Aplicado",
      card: "No cartão",
      skipped: "Ignorado",
      renameFailed: "O nome não foi alterado. {{error}}",
      lineNow: "A linha de inicialização agora é",
      isolateLeft: "A configuração de worktree não foi alterada. Ela é definida quando um agente é adicionado.",
      waits: "Parte disso vale na próxima vez que {{name}} iniciar. Reinicie o agente pelo painel de detalhes."
    },
    wrote: {
      name: "Nome",
      role: "Função",
      goal: "Objetivo",
      look: "Aparência",
      engine: "Motor",
      model: "Modelo",
      line: "Linha de inicialização",
      note: "Nota do cartão"
    }
  },
  browser: {
    heading: "O navegador",
    lead: "Cada agente nesta máquina pode usar uma janela de navegador compartilhada, o Munder Difflin Browser, e você também. Ele tem um perfil próprio: seu próprio Chrome, as senhas dele e os seus logins nunca são usados.",
    guard: "Os agentes param e perguntam antes de um download, um pagamento ou uma página de login.",
    firstUse: "Ele é instalado no primeiro uso, cerca de 215 MB: agent-browser da Vercel Labs e Chrome for Testing do Google. Cada download é verificado antes de ser usado.",
    notInOffice: "O navegador ainda não está no seu {{office}}. Os agentes nesta máquina têm ele.",
    install: "Instalar agora",
    open: "Abrir o navegador",
    switchNote: "Uma chave vale na hora. As instruções do agente mudam no próximo início dele.",
    agentOn: "Usa o navegador",
    agentOff: "Desligado",
    state: {
      notInstalled: "Ainda não instalado",
      installing: "Instalando",
      installingMb: "Instalando, {{done}} de {{total}} MB",
      installed: "Instalado",
      opening: "Abrindo",
      ready: "Aberto",
      failed: "Precisa tentar de novo",
      unsupported: "Ainda não nesta máquina"
    }
  },
  catalog: {
    tab: {
      templates: "Modelos de agentes"
    },
    hero: {
      eyebrow: "Modelos de agentes",
      title: "Comece com um agente já configurado",
      lead: "Um modelo é um único arquivo com a função, as habilidades, os servidores e as regras de um agente. Baixe, crie um agente a partir dele ou use para atualizar um agente que você já tem.",
      count: "Agentes prontos para usar no app: {{count}}.",
      cta: "Abrir modelos de agentes"
    },
    search: "Buscar no catálogo",
    shown: "{{shown}} de {{total}}",
    clear: "Limpar filtros",
    kindLabel: "Tipo",
    filter: {
      all: "Tudo",
      mcp: "Servidores MCP",
      skill: "Habilidades",
      plugin: "Plugins",
      tool: "Ferramentas",
      other: "Outros apps",
      featured: "Destaques"
    },
    builtIn: {
      title: "Integrados",
      chip: "Integrado",
      note: "Integrado: vem com o app e todo agente o tem, neste computador e em um Cloud Office. Não há nada para instalar."
    },
    featured: {
      title: "Destaques",
      seeAll: "Ver todos ({{n}})"
    },
    purposeLabel: "Finalidade",
    purposeAll: "Todas as finalidades",
    engineLabel: "Motor",
    engineAll: "Todos os motores",
    risk: {
      low: "Risco baixo",
      medium: "Risco médio",
      high: "Risco alto",
      unreviewed: "Não revisado"
    },
    reviewedOnly: "Só revisados",
    jumpLabel: "Ir para uma letra",
    loading: "Lendo o catálogo…",
    failedTitle: "Não foi possível ler o catálogo",
    failedLead: "Nada aparece até que ele possa ser lido. Tente de novo.",
    emptyTitle: "O catálogo está vazio",
    emptyLead: "Esta versão não tem nenhuma lista para mostrar. Tente de novo ou atualize o app.",
    retry: "Tentar de novo",
    checkedOn: "Lista verificada em {{day}}.",
    dropped: "Linhas que não passaram na verificação e não aparecem: {{count}}.",
    kind: {
      "mcp-server": "Servidor MCP",
      skill: "Habilidade",
      "skill-pack": "Pacote de habilidades",
      plugin: "Plugin",
      "subagent-set": "Conjunto de subagentes",
      "hook-pack": "Pacote de hooks",
      "status-line": "Linha de status",
      tool: "Ferramenta",
      agent: "Motor de agente",
      app: "App"
    },
    tier: {
      "first-party": "Oficial",
      vendor: "Fornecedor",
      community: "Comunidade"
    },
    engine: {
      any: "Qualquer motor",
      every: "Todos os motores daqui"
    },
    signIn: {
      none: "Nenhum",
      key: "Uma chave",
      oauth: "Entrar pela web"
    },
    ships: {
      instructions: "Só instruções",
      scripts: "Scripts",
      hooks: "Hooks",
      "bundled-server": "Um servidor que roda nesta máquina",
      "hosted-server": "Um servidor hospedado",
      binary: "Um programa",
      unknown: "Desconhecido"
    },
    detail: {
      maker: "Criador",
      kind: "Tipo",
      purposes: "Finalidade",
      worksWith: "Funciona com",
      signIn: "Acesso",
      secrets: "Nomes de segredos",
      ships: "O que inclui",
      licence: "Licença",
      health: "Saúde",
      lastRelease: "Última versão",
      lastPush: "Último push",
      pinned: "Versão verificada",
      checkedAt: "Verificado em",
      id: "ID",
      source: "Origem"
    },
    archived: "Arquivado",
    notChecked: "Não verificado",
    openSource: "Ver a origem",
    notReviewed: "Na lista, mas não revisado por nós",
    notReviewedLead: "Ninguém aqui abriu esta entrada. Leia o código-fonte antes de instalar. O app não executa nada para instalá-la.",
    whoHeading: "Quem recebe",
    localLead: "Instalar ativa este servidor para todos os agentes por padrão. Os botões acima ajustam isso para um agente só.",
    localMissing: "Esta versão não tem este servidor na própria lista. Siga os passos manualmente ou atualize o app.",
    manualHeading: "Instalar manualmente",
    manualNone: "Os passos estão na origem.",
    stepsLead: "Instalar executa estes comandos nesta máquina, nesta ordem. Leia antes.",
    where: {
      title: "Onde está instalado",
      hereBuiltIn: "Integrado. Todos os agentes deste computador têm.",
      hereInstalled: "Instalado. Os agentes deste computador podem usar.",
      hereNot: "Não instalado neste computador. Instalar executa aqui os passos abaixo.",
      hereByHand: "Não instalado neste computador. Configure à mão ou com um agente, como abaixo.",
      cloudInstalled: "Instalado no seu {{office}}. Todos os agentes dele podem usar.",
      cloudNot: "Não instalado no seu {{office}}. Instalar executa os passos lá, para todos os agentes dele.",
      cloudByHand: "Não instalado no seu {{office}}. Peça a um agente de lá para configurar.",
      cloudUnread: "Ainda não lido. É lido quando o seu {{office}} está acordado.",
      cloudDone: "{{name}} está instalado no seu {{office}}.",
      cloudFailed: "A instalação no seu {{office}} não terminou."
    },
    stepsLeadOffice: "Instalar executa estes comandos no seu {{office}}, para todos os agentes dele, nesta ordem. Leia antes.",
    notInOffice: "Isto não pode ser instalado no seu {{office}}: não há passos de instalação para a máquina onde o escritório roda. A página de origem pode mostrar outra forma de configurar.",
    inOfficeImage: "Isto já vem no seu {{office}}. Os agentes dele podem usar agora, sem instalar nada.",
    folderLead: "Instalar copia esta pasta para a pasta de habilidades do Claude Code nesta máquina.",
    busyElsewhere: "Outra instalação está em curso. Espere terminar.",
    outputHeading: "O que foi exibido",
    failed: "A instalação não funcionou.",
    promptHeading: "Cole isto em qualquer agente",
    promptNoDoor: "Esta entrada não tem botão Instalar. Qualquer agente pode instalar com este prompt.",
    promptFailed: "Qualquer agente pode concluir a instalação com este prompt.",
    copyPrompt: "Copiar o prompt",
    promptCopied: "Copiado. Cole em um agente.",
    copyFailed: "Não foi possível copiar.",
    send: {
      agent: "Agente",
      button: "Instalar neste agente",
      sent: "Enviado para a fila de {{name}}.",
      already: "Já está na fila de {{name}}.",
      failed: "Não chegou à fila de {{name}}. Tente de novo.",
      noAgents: "Ainda não há agente para receber. Adicione um primeiro."
    },
    uninstall: {
      heading: "Desinstalar",
      button: "Desinstalar",
      confirm: "Clique de novo para desinstalar",
      armed: "Nada foi removido ainda.",
      busy: "Desinstalando…",
      skillLead: "Desinstalar apaga esta pasta desta máquina, e a partir daí nenhum agente recebe a habilidade. Seus agentes e o resto do trabalho deles continuam.",
      localLead: "Desinstalar desativa este servidor no espaço de trabalho e para todos os agentes. Nada é apagado desta máquina, e seus agentes e o resto do trabalho deles continuam. Instalar ativa de novo.",
      bundled: "Esta habilidade vem com o app, então ela fica. Não há nada para desinstalar.",
      promptLead: "O app não consegue ver se isto está nesta máquina e não tem como remover com segurança. Se você tiver, qualquer agente pode desinstalar com um prompt.",
      showPrompt: "Mostrar o prompt de desinstalação",
      promptFailed: "Qualquer agente pode concluir a desinstalação com este prompt.",
      send: "Desinstalar neste agente",
      done: "Desinstalação de {{name}} concluída.",
      doneToast: "Desinstalado: {{name}}.",
      failed: "A desinstalação não funcionou."
    },
    discretion: "Use {{thing}} a seu critério. Confirme que vem de um fornecedor confiável.",
    thing: {
      "mcp-server": "este servidor MCP",
      skill: "esta habilidade",
      "skill-pack": "este pacote de habilidades",
      plugin: "este plugin",
      "subagent-set": "este conjunto de subagentes",
      "hook-pack": "este pacote de hooks",
      "status-line": "esta linha de status",
      tool: "esta ferramenta",
      agent: "este motor de agente",
      app: "este app"
    },
    installedEmpty: {
      title: "Ainda não há nada instalado nesta máquina",
      lead: "Aqui aparecem todas as habilidades, servidores MCP, plugins e ferramentas que seus agentes podem usar nesta máquina, e também tudo o que você instalar pelo marketplace.",
      s1: "Abra a aba Marketplace.",
      s2: "Escolha um tipo na barra e abra uma entrada.",
      s3: "Clique em Instalar e depois volte aqui."
    },
    local: {
      lead: "O catálogo não lista esta habilidade. Isto é o que esta máquina sabe sobre ela.",
      noDescription: "Esta habilidade não diz o que faz.",
      engine: "Motor",
      where: "Instalada",
      folder: "Pasta",
      foundIn: "Encontrada em",
      agents: "Agentes"
    },
    installedTab: {
      search: "Buscar no que está instalado",
      refresh: "Atualizar",
      reading: "Lendo",
      heading: {
        all: "Tudo nesta máquina",
        skill: "Habilidades nesta máquina",
        mcp: "Servidores MCP nesta máquina",
        plugin: "Plugins nesta máquina",
        tool: "Ferramentas nesta máquina"
      },
      none: {
        all: "Nada encontrado nesta máquina.",
        skill: "Nenhuma habilidade encontrada nesta máquina.",
        mcp: "Nenhum servidor MCP encontrado nesta máquina.",
        plugin: "Nenhum plugin encontrado nesta máquina.",
        tool: "Nenhuma ferramenta encontrada nesta máquina."
      },
      noMatch: "Nada instalado corresponde a isso.",
      off: "Desativado",
      found: "Encontrado nesta máquina",
      skillCount: "Habilidades: {{count}}",
      serverCount: "Servidores: {{count}}",
      chip: {
        stdio: "Roda aqui",
        http: "Endereço web"
      },
      foundHere: "Nesta máquina",
      project: "Projeto",
      version: "Versão",
      pluginId: "ID do plugin",
      marketplace: "Marketplace",
      enabled: "Ativado",
      yes: "Sim",
      no: "Não",
      notKnown: "Desconhecido",
      installedOn: "Instalado em",
      transport: "Roda como",
      runs: {
        stdio: "Um programa nesta máquina (stdio)",
        http: "Um endereço web (http)"
      },
      agent: "Agente",
      foundIn: "Encontrado em",
      command: "Comando",
      foundAt: "Local",
      how: "Instalado por",
      ranHere: "O botão Instalar do app",
      pluginSkills: "Habilidades neste plugin: {{count}}",
      pluginServers: "Servidores MCP neste plugin: {{count}}",
      noneListed: "Nenhum.",
      leadPlugin: "O catálogo não lista este plugin. Isto é o que esta máquina sabe sobre ele.",
      leadServer: "O catálogo não lista este servidor. Aqui estão o nome dele e o arquivo onde foi encontrado; o app não lê as configurações dele.",
      leadTool: "O catálogo não lista mais esta ferramenta. Isto é o que esta máquina sabe sobre ela.",
      noDescriptionPlugin: "Este plugin não diz o que faz.",
      uninstallLead: "Está nesta máquina, e o app não tem como remover sozinho com segurança. Qualquer agente pode desinstalar com este prompt."
    }
  },
  agentTemplates: {
    lead: "Um modelo é um arquivo de agente salvo. Baixe, crie um agente a partir dele ou atualize um agente com ele. Você revisa cada mudança antes de qualquer coisa ser gravada.",
    shipped: "Prontos para usar",
    search: "Buscar modelos",
    shown: "{{shown}} de {{total}}",
    noMatch: 'Nenhum modelo corresponde a "{{q}}".',
    make: "Criar um agente",
    update: "Atualizar um agente",
    download: "Baixar",
    noAgents: "Ainda não há agente para atualizar.",
    readFailed: "Não foi possível ler esse modelo.",
    pickTitle: "Qual agente atualizar?",
    pickSub: "Com {{name}}. Nada muda até você clicar em Aplicar.",
    detail: {
      loading: "Lendo o modelo…",
      empty: "Este modelo só tem um nome.",
      role: "O que faz",
      goal: "Objetivo",
      engine: "Motor",
      model: "Modelo",
      worktree: "Worktree próprio",
      tokenLimit: "Limite de tokens",
      yes: "Sim",
      flags: "Flags de inicialização",
      goodAt: "Pontos fortes",
      connections: "Conexões",
      connectionsNote: "Só nomes. Uma chave nunca vai dentro de um arquivo.",
      custom: "Personalizado",
      files: "Arquivos: {{n}}",
      schedule: "Agendamento",
      webhook: "Webhook",
      permissionsNote: "Você marca estes antes de serem aplicados.",
      rules: "Regras",
      notes: "Notas",
      handoff: "Repasse",
      picksLoading: "Lendo o catálogo…",
      picksNote: "Marque estes ao criar um agente, e ele recebe um único pedido para instalar todos."
    },
    empty: {
      title: "Ainda não há modelos de agentes",
      lead: "Esta versão não traz nenhum e você não salvou nenhum. Qualquer agente pode ser salvo como modelo.",
      s1: "Abra um agente.",
      s2: "Clique em Exportar.",
      s3: "Clique em Salvar como modelo."
    }
  },
  confirmSheet: {
    lead: "Seu Cloud Office e suas contas precisam que este computador seja confirmado. Você faz isso uma vez só, no navegador.",
    doneWord: "Confirmado",
    close: "Fechar"
  }
};
const avatars$6 = {
  picker: {
    cast: "Munder Difflin",
    yours: "Seus avatares",
    presets: "Predefinições",
    showPresets: "Mostrar {{count}} predefinições",
    hidePresets: "Ocultar predefinições",
    "new": "Novo avatar",
    newHint: "Desenhe o seu no editor de sprites",
    edit: "Editar {{name}}",
    customise: "Personalizar esta predefinição",
    empty: "Nenhum ainda. Crie um ou comece de uma predefinição.",
    preset: "Predefinição {{n}}"
  },
  editor: {
    title: "Editor de sprites",
    titleEdit: "Editar avatar",
    name: "Nome",
    namePlaceholder: "Quem é?",
    preview: "Cartão",
    onTheFloor: "No andar",
    skin: "Pele",
    faceShape: "Formato do rosto",
    eyes: "Olhos",
    eyeColour: "Cor dos olhos",
    brows: "Sobrancelhas",
    nose: "Nariz",
    mouth: "Boca",
    lipColour: "Cor dos lábios",
    extras: "Extras",
    blush: "Blush",
    glasses: "Óculos",
    facialHair: "Barba e bigode",
    none: "Nenhum",
    hair: "Cabelo",
    hairColour: "Cor do cabelo",
    wardrobe: "Guarda-roupa",
    men: "Homens",
    women: "Mulheres",
    garment: "Peça",
    colour: "Cor",
    secondColour: "Segunda cor",
    tie: "Gravata",
    noTie: "Sem gravata",
    trousers: "Calças",
    hex: "Hex",
    randomise: "Me surpreenda",
    presets: "Começar de uma predefinição",
    save: "Salvar avatar",
    cancel: "Cancelar",
    "delete": "Excluir",
    deleteConfirm: "Excluir este avatar? Os agentes que o usam voltam para o Jim.",
    saveFailed: "Não foi possível salvar o avatar. Tente de novo."
  }
};
const teamWindow$6 = {
  title: "EQUIPE",
  tip: "Equipe ({{hint}})",
  unreadAria: "{{count}} não lidas da sua equipe",
  directory: "Colegas de equipe",
  newCount: "{{count}} novas",
  escHint: "Esc fecha"
};
const ide$6 = {
  search: {
    title: "busca",
    placeholder: "Buscar neste espaço de trabalho",
    run: "Buscar",
    caseTitle: "Diferenciar maiúsculas e minúsculas",
    wordTitle: "Palavra inteira",
    regexTitle: "Expressão regular",
    none: "Nenhum resultado",
    count: "{{hits}} em {{files}} arquivos",
    truncated: "Mostrando só os primeiros resultados. Refine a busca para ver o resto.",
    working: "Buscando…",
    hint: "Digite para buscar em todos os arquivos do espaço de trabalho. A busca olha os nomes e o conteúdo.",
    nameCount: "{{n}} nomes de arquivo",
    sectionNames: "Nomes de arquivo",
    sectionText: "Nos arquivos"
  },
  status: {
    pathLabel: "Caminho do arquivo",
    position: "Lin. {{line}}, col. {{col}}",
    selected: "{{n}} selecionados",
    lines: "{{n}} linhas",
    bytesTitle: "Tamanho deste buffer em UTF-8",
    eolNone: "uma linha",
    eolMixed: "finais mistos",
    eolMixedTitle: "Este arquivo usa finais de linha LF e CRLF.",
    plainText: "Texto simples",
    unsaved: "não salvo",
    saving: "salvando",
    saveFailed: "falha ao salvar",
    onDisk: "sem alterações pendentes",
    loadingFile: "Abrindo o arquivo…",
    save: "Salvar",
    branch: "Branch"
  },
  keys: {
    title: "Teclado",
    save: "Salvar este arquivo",
    newFile: "Novo arquivo",
    findFile: "Encontrar um arquivo pelo nome",
    findText: "Buscar texto nos arquivos",
    closeIde: "Fechar o IDE",
    findInFile: "Buscar neste arquivo",
    replace: "Substituir neste arquivo",
    palette: "Paleta de comandos",
    goToLine: "Ir para a linha",
    goToSymbol: "Ir para o símbolo"
  },
  create: {
    title: "Novo arquivo",
    inFolder: "Na pasta {{folder}}",
    theWorkspace: "raiz do espaço de trabalho",
    placeholder: "nome.ts ou docs/nome.md",
    willCreate: "Cria {{path}}",
    willMakeFolders: "Primeiro cria estas pastas: {{folders}}",
    confirm: "Criar",
    creating: "Criando…",
    aimHere: "Colocar o novo arquivo nesta pasta",
    badEmpty: "Digite um nome.",
    badAbsolute: "Os nomes são relativos ao espaço de trabalho, então tire a barra inicial.",
    badTraversal: "Uma pasta no nome não pode ser . nem ..",
    badFolderNotFile: "Isso é uma pasta. Adicione um nome de arquivo depois da barra.",
    badNullByte: "Esse nome tem um caractere que não é permitido em nomes de arquivo.",
    badTooLong: "Esse nome é longo demais.",
    badSpacePadded: "Um nome não pode começar nem terminar com espaço.",
    noteNoExtension: "Sem extensão, então vai abrir como texto simples.",
    noteNested: "A barra cria pastas.",
    noteHidden: "Começa com ponto, então a árvore oculta o arquivo por padrão.",
    errExists: "Já existe algo com esse nome na pasta {{folder}}.",
    errNoParent: "A pasta {{folder}} ainda não existe.",
    errPermission: "Você não tem permissão para gravar na pasta {{folder}}.",
    errReadOnly: "A pasta {{folder}} está em um sistema de arquivos somente leitura.",
    errOutsideRoot: "Esse caminho sai do espaço de trabalho, então foi recusado.",
    errNameRefused: "O sistema de arquivos recusou esse nome.",
    errNoSpace: "Não há mais espaço no disco."
  },
  find: {
    names: "nomes",
    text: "texto",
    namesTitle: "encontrar um arquivo",
    placeholder: "Digite parte do nome de um arquivo",
    reindex: "Ler a lista de arquivos de novo",
    indexing: "Lendo a lista de arquivos…",
    indexed: "{{n}} arquivos",
    none: "Nenhum arquivo corresponde",
    count: "{{n}} resultados",
    indexTruncated: "A lista de arquivos parou em {{n}} arquivos, então resultados além desse limite não aparecem.",
    listTruncated: "Mostrando {{shown}} de {{total}}. Digite mais para refinar."
  },
  md: {
    outline: "estrutura",
    outlineToggle: "Mostrar a estrutura de títulos",
    noHeadings: "Este documento não tem títulos, então não há para onde pular. Uma linha que começa com # cria um.",
    untitledHeading: "(título vazio)",
    words: "{{n}} palavras",
    readingTime: "cerca de {{n}} min de leitura",
    tasks: "{{done}} de {{total}} tarefas marcadas"
  },
  frame: {
    home: "Início",
    close: "Fechar",
    collapseAll: "Recolher todas as pastas",
    resize: "Arraste para redimensionar a barra lateral",
    openFile: "Abrir arquivo",
    homeSubtitle: "{{folder}} em {{branch}} · {{count}} alterados",
    changedCount: "{{count}} alterados"
  },
  tabs: {
    closeOthers: "Fechar as outras",
    closeRight: "Fechar as da direita",
    duplicate: "Duplicar aba",
    reveal: "Revelar no Explorador",
    newHome: "Nova aba",
    menu: "Ações da aba"
  },
  side: {
    explorer: "Explorador",
    search: "Busca",
    git: "Código",
    explorerTitle: "Explorador",
    searchTitle: "Buscar nos arquivos",
    gitTitle: "Controle de código-fonte"
  },
  git: {
    changes: "Alterações",
    history: "Histórico",
    compare: "Comparar",
    changesHint: "Clique em um arquivo para ver o diff dele com o HEAD. Histórico e Comparar abrem abas REV do mesmo jeito."
  },
  quick: {
    placeholder: "Buscar arquivos ou texto neste espaço de trabalho",
    files: "Arquivos",
    inFiles: "Nos arquivos",
    commands: "Comandos",
    showAll: "Ver todos os {{n}} na aba Busca",
    none: "Nada corresponde a {{query}}"
  },
  home: {
    newFileHint: "Nesta pasta",
    openFile: "Abrir arquivo",
    openFileHint: "Encontre pelo nome",
    findInFiles: "Buscar no código",
    findInFilesHint: "Cada linha, cada arquivo",
    recent: "Recentes",
    changed: "Alterados",
    recentEmpty: "Nada aberto ainda."
  }
};
const responseStyle$6 = {
  title: "Estilo de resposta",
  desc: "As orientações que todo agente segue ao responder. Valem para os seis motores.",
  label: "Orientações de estilo",
  counter: "{{used}} de {{max}} caracteres",
  atCap: "Limite atingido. Encurte as orientações para adicionar mais.",
  save: "Salvar estilo",
  saved: "Estilo salvo.",
  couldNotSave: "Não foi possível salvar. Tente de novo.",
  reset: "Restaurar o padrão",
  usingDefault: "Usando as orientações padrão.",
  edited: "Com suas alterações.",
  claudeStyleLabel: "Estilo de saída do Claude Code",
  claudeStyleDesc: "O Claude Code tem uma configuração própria de estilo de saída. Os agentes iniciados aqui usam o Concise, que economiza tokens. Os outros motores recebem as orientações acima.",
  claudeStyleOff: "Desativado (padrão do Claude Code)",
  claudeStyleApplies: "Vale na próxima vez que um agente iniciar ou reiniciar.",
  reach: "Claude, Codex, Gemini e Grok aplicam isso já no próximo turno. Cursor e Copilot, na próxima mensagem que o app enviar a eles."
};
const newFloor$6 = {
  title: "NOVO ANDAR: POR ONDE COMEÇAR?",
  blurb: "Um andar é uma colmeia em sua própria janela e seu próprio processo. Escolha uma pasta que tenha uma colmeia, ou uma pasta nova e o app cria uma colmeia nova dentro dela. A colmeia desta janela fica aqui; uma colmeia aberta em outro andar não pode ser aberta duas vezes.",
  remembered: "LEMBRADAS",
  free: "abrir como andar",
  openHere: "aberta neste andar",
  openElsewhere: "aberta em outro andar (pid {{pid}})",
  missing: "a pasta não existe mais",
  opening: "abrindo…",
  openExisting: "abrir uma pasta existente…",
  createNew: "criar uma pasta nova…",
  errCurrent: "Essa pasta é a colmeia em que este andar já está.",
  errHeld: "Essa pasta está aberta em outro andar (pid {{pid}}). Feche esse andar primeiro ou escolha outra pasta.",
  errSameData: "Um andar não pode usar a pasta de dados deste andar.",
  errInvalid: "Essa não é uma pasta que este app consiga abrir.",
  errMkdir: "Não foi possível criar essa pasta: {{detail}}",
  errNoSpawner: "Abrir uma colmeia em um andar próprio ainda não está nesta versão. O seletor e a trava já estão; o processo por andar vem na próxima.",
  errSpawn: "O novo andar não iniciou: {{detail}}"
};
const integrationActivity$6 = {
  slackIn: "Mensagem de {{who}} em {{where}}",
  slackInDm: "Mensagem direta de {{who}}",
  slackInAnon: "Chegou uma mensagem em {{where}}",
  slackOut: "Resposta publicada em {{where}}",
  slackOutFailed: "Uma resposta em {{where}} não foi publicada ({{error}})",
  slackStartedPolling: "O Slack iniciou e verifica novas mensagens em intervalos",
  slackStartedSocket: "O Slack iniciou com uma conexão ao vivo",
  slackStartedWebhook: "O Slack iniciou e recebe eventos em um link público",
  slackFailed: "O Slack não conseguiu iniciar ({{error}})",
  slackRefused: "O Slack não iniciou: {{error}}",
  slackStopped: "O Slack parou",
  slackTempNotQueued: "Um agente temporário não conseguiu pegar uma mensagem do Slack, então {{godName}} recebeu",
  slackConnected: "Conexão ao vivo aberta",
  slackDisconnected: "Conexão ao vivo fechada, reconectando",
  slackRateLimited: "O Slack pediu ao escritório para desacelerar, então as verificações ficam mais espaçadas",
  slackNote: "Slack: {{detail}}",
  slackSetByAgent: "{{agent}} alterou as configurações do Slack",
  agentChangeFailed: "{{agent}} pediu uma alteração que não foi feita",
  webhookIn: "Chegou uma chamada e ela foi para {{agent}}",
  webhookInTemp: "Chegou uma chamada e um agente temporário assumiu",
  webhookHeld: "Chegou uma chamada que espera sua aprovação",
  webhookApproved: "Você aprovou uma chamada retida e ela foi para {{agent}}",
  webhookApprovedTemp: "Você aprovou uma chamada retida e um agente temporário assumiu",
  webhookDeclined: "Você recusou uma chamada retida",
  webhookDone: "A resposta a uma chamada está pronta para quem chamou",
  webhookRefusedAuth: "Uma chamada foi recusada: o segredo ou a assinatura não batia",
  webhookRefusedBody: "Uma chamada foi recusada: o corpo não servia para este webhook",
  webhookRefusedSize: "Uma chamada foi recusada: era grande demais",
  webhookRefusedRate: "Uma chamada foi recusada: chamadas demais em um minuto",
  webhookError: "Uma chamada foi respondida com status {{status}}",
  webhookAddedByAgent: "{{agent}} configurou este webhook",
  webhookEditedByAgent: "{{agent}} alterou este webhook",
  webhookSecretRotatedByAgent: "{{agent}} deu um novo segredo a este webhook",
  webhookRemovedByAgent: "{{agent}} removeu este webhook",
  connCall: "{{agent}} fez uma chamada {{method}}, resposta {{status}}",
  connCallFailed: "{{agent}} fez uma chamada {{method}}, o serviço respondeu {{status}}",
  connUnreachable: "{{agent}} fez uma chamada {{method}}, mas não foi possível alcançar o serviço",
  connDenied: "Acesso negado a {{agent}}: esta conexão está desativada ou não está liberada para esse agente",
  connNoKey: "{{agent}} não conseguiu usar: não há chave salva para esta conexão",
  connBadRequest: "{{agent}} fez uma chamada {{method}} que o escritório não quis repassar",
  connCallCut: "{{agent}} fez uma chamada {{method}} que terminou antes de a resposta chegar completa",
  connTestOk: "Teste aprovado, o serviço respondeu {{status}}",
  connTestFailed: "Teste falhou, o serviço respondeu {{status}}",
  connTestUnreachable: "Teste falhou, não foi possível alcançar o serviço",
  secretRead: "{{agent}} leu o segredo",
  secretMissing: "{{agent}} pediu o segredo, mas não há nada salvo com este nome"
};
const quitWarning$6 = {
  title: "SAIR AGORA?",
  runningOne: "1 AGENTE AINDA RODANDO",
  runningMany: "{{count}} AGENTES AINDA RODANDO",
  killBody: "Encerrar tudo e sair fecha de uma vez todas as sessões de agentes em execução. Tudo o que um agente tinha na memória e ainda não tinha salvado se perde.",
  killKeeps: "Tudo o que já foi salvo fica: tarefas, memória, arquivos e os registros de conversa no disco. Depois o app fecha.",
  keep: "deixar rodando",
  killAll: "encerrar tudo e sair",
  killing: "encerrando..."
};
const paywall$6 = {
  v2: {
    title: {
      sidebar: "Deixe seus agentes trabalharem <m>o mês todo</m>",
      limit: "Seus agentes chegaram ao <m>limite grátis</m> do mês",
      firstrun: "Gerencie seus agentes <m>como uma empresa</m>",
      ended: "Oi de novo. Seu escritório <m>sentiu sua falta</m>",
      rent: "Alugue um <m>Cloud Office</m>"
    },
    sub: {
      sidebar: "O Pro grátis para no limite de tokens do mês. PRO não tem limite de tokens.",
      limit: "Obtenha PRO e eles voltam ao trabalho agora. O Pro grátis volta em {{date}}.",
      limitNoDate: "Obtenha PRO e eles voltam ao trabalho agora.",
      firstrun: "Seu escritório está pronto. Escolha um plano ou comece no Grátis.",
      ended: "Sua licença PRO terminou. Seus agentes e arquivos continuam neste computador.",
      rent: "Os dois planos incluem tudo do seu Pro."
    },
    ctx: {
      free: "Pro grátis",
      resets: "Renova {{when}}",
      resetsOn: "Renova em {{date}}",
      backOn: "Volta em {{date}}",
      ready: "Seu escritório está pronto",
      ended: "Licença PRO terminou em {{date}}",
      endedNoDate: "Sua licença PRO terminou",
      yours: "Seu plano: Pro"
    },
    bill: {
      yearly: "Anual",
      save: "Dois meses grátis",
      billedYearly: "{{price}} cobrados por ano",
      billedYearlySeat: "{{price}} por vaga, cobrados por ano"
    },
    pro: {
      pick: "Recomendado",
      why: "Seus agentes trabalham o mês todo, sem limite de tokens.",
      c1: "Um orquestrador que distribui o trabalho",
      c2: "Automações por agenda ou webhook",
      c3: "Memória compartilhada, buscada pelo sentido",
      c4: "Capture, grave ou dite de qualquer app",
      moreT: "O que o Pro inclui",
      c5: "Integrações com mais de 10 mil ferramentas, APIs e MCPs",
      c5d: "Seus agentes trabalham nos apps e serviços que você já usa, pelas APIs e servidores MCP deles.",
      launch: "Preço de lançamento"
    },
    cloud: {
      all: "Tudo do Pro",
      grow: "Cresce até {{cpu}} vCPU, {{mem}} GB de memória e {{disk}} GB de disco.",
      on: "Sempre ligado",
      still: "Ainda trabalhando",
      why: "Seu escritório no nosso computador, dia e noite.",
      c1: "Tudo do Pro, sem limite de tokens",
      c2: "Os agentes trabalham enquanto seu computador dorme",
      c3: "{{cpu}} vCPU, {{mem}} GB de memória, {{disk}} GB de disco",
      moreT: "O que o Max inclui",
      moreI: "Tudo do Pro, mais um Cloud Office só seu.",
      m1d: "Seu escritório roda em uma máquina nossa, então seus agentes continuam trabalhando enquanto seu computador dorme.",
      m2: "A máquina",
      m2d: "{{cpu}} vCPU, {{mem}} GB de memória e {{disk}} GB de disco.",
      m3: "Espaço para crescer",
      c4: "Um orquestrador próprio, na nuvem",
      m4: "Um orquestrador próprio",
      m4d: "Um agente distribui o trabalho lá, como o seu faz neste computador.",
      os: "Sistema Linux ({{os}})",
      m6: "Sistema operacional",
      agents: "Quantos agentes couberem na sua máquina, o tempo todo",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "Sem preço por agente",
      f3: "Sandboxes de equipe de qualquer tamanho",
      you: "Seu escritório",
      their: "Escritório de {{name}}",
      p1: "Pega a página de preços?",
      p2: "Feito: página de preços",
      why: "Os escritórios da sua equipe, trabalhando juntos.",
      c1: "Pro para cada assento",
      c2: "Os agentes da equipe compartilham arquivos e passam trabalho",
      c3: "Um admin para a equipe toda",
      moreT: "O que o Teams inclui",
      m1d: "Cada colega recebe todos os recursos do Pro.",
      m2: "Agentes que trabalham juntos",
      m2d: "Os agentes da equipe conversam entre si, compartilham arquivos e passam trabalho, com criptografia entre as máquinas.",
      m3: "Um admin",
      m4: "Assentos por convite",
      m4d: "Os colegas entram com um código de convite do admin.",
      m5d: "Você paga por assentos, nunca por agentes.",
      cloudAddon: "Cloud Office adicional",
      cloudMachine: "Um computador que roda para sempre, 2 vCPU, 4 GB de memória, 100 GB de disco",
      cloudAgents: "Executa os agentes da sua equipe o tempo todo",
      cloudOnTop: "Além do assento do Teams"
    },
    cta: {
      cloud: "Assinar Max",
      cloudUpgrade: "Fazer upgrade para o Max"
    },
    free: {
      stay: "Ficar no Grátis",
      back: "Volta em {{date}}",
      cap: "Recursos Pro até {{tokens}} tokens por mês.",
      topupName: "Recarga",
      topupLine: "{{price}} uma vez: {{tokens}} tokens, uso zerado, sem assinatura.",
      topupBuy: "Comprar uma vez"
    },
    pay: {
      note: "Cada botão abre nosso site no seu navegador, com aquele plano escolhido. Você paga lá, no checkout da Stripe. Os preços não incluem impostos, que são somados onde se aplicam."
    },
    link: {
      invite: "Tenho um código de convite"
    },
    proof: {
      ghWhat: "Repositório do dia",
      phWhat: "Produto do dia"
    },
    more: {
      link: "Mais",
      aria: "Mais sobre {{plan}}"
    }
  },
  title: "Gerencie seus agentes como uma empresa",
  haveKey: "Tenho uma chave de licença",
  buy: "Obter PRO",
  skip: "Continuar com a versão gratuita",
  fine: "Uma máquina por vez. Abre a página de pagamento no navegador.",
  newChip: "Novo na {{version}}",
  newShort: "Novo",
  offer: {
    ends: "Termina em {{date}}"
  },
  price: {
    monthly: "{{amount}} por mês",
    anchor: "{{list}} Oferta de lançamento {{offer}} por 365 dias",
    was: "antes {{amount}} por 365 dias",
    listOnly: "{{amount}} por ano",
    monthlyTerm: "ou {{amount}} mês a mês",
    region: "Preço do seu país",
    regionAnchor: "{{list}} {{offer}} por 365 dias",
    parity: "*Preço ajustado pela paridade de poder de compra em {{country}}."
  },
  why: {
    local: "Roda na sua máquina",
    switchBack: "Volte quando quiser",
    updates: "Atualizações incluídas"
  },
  road: {
    title: "O que vem por aí",
    today: "PRO hoje",
    sandboxes: "Sandboxes",
    next: "Depois",
    browser: "Uso do navegador",
    brain: "Cérebro da equipe (Teams)",
    mobile: "App para celular",
    computer: "Uso do computador"
  },
  tour: {
    agents: {
      name: "Agentes",
      desc: "Veja o que cada agente está fazendo, em um só cartão."
    },
    orchestrator: {
      name: "O orquestrador",
      desc: "Um agente distribui o trabalho, com um teto de gastos."
    },
    tasks: {
      name: "Tarefas",
      desc: "Cada trabalho é um cartão com um responsável."
    },
    inbox: {
      name: "Caixa de entrada",
      desc: "Responda só o que precisa de você."
    },
    automations: {
      name: "Automações",
      desc: "O trabalho roda por agendamento ou webhook."
    },
    memory: {
      name: "Memória",
      desc: "Pergunte o que o andar sabe, com busca por significado."
    },
    rooms: {
      name: "Salas de agentes",
      desc: "Um agente ao lado do seu terminal ao vivo."
    },
    capabilities: {
      name: "Capacidades",
      desc: "Pacotes por função de habilidades e servidores MCP, em um clique."
    },
    temps: {
      name: "Temporários",
      desc: "Contrate um agente para um trabalho, depois ele vai embora."
    }
  },
  rent: "Alugue um Cloud Office",
  alreadyPaid: "Já pagou? Entre novamente",
  recoverLead: "Entre com a conta usada no pagamento para ativar o PRO nesta instalação.",
  upgradeReturnTitle: "Veja seu novo plano",
  upgradeReturnLead: "Escolha Entrar novamente para ver seu novo plano."
};
const skillInstall$6 = {
  refused: {
    "too-many-files": "Essa habilidade tem mais que os {{files}} arquivos que este instalador baixa.",
    "too-large": "Essa habilidade passa dos {{mb}} MB que este instalador baixa.",
    "file-too-large": "{{name}} tem {{fileMb}} MB, e este instalador baixa arquivos de até {{mb}} MB.",
    "too-deep": "As pastas dessa habilidade passam dos {{levels}} níveis que este instalador segue."
  }
};
const terminal$6 = {
  starting: "Iniciando a sessão de {{name}}…",
  pathLinkFailed: "Não foi possível abrir este link. O caminho pode estar indisponível ou pertencer a outro computador.",
  cliMissing: {
    title: "Falta instalar {{label}} neste computador.",
    customTitle: "O comando {{bin}} não foi encontrado neste computador.",
    npmWhat: "Instalar executa isto no terminal abaixo. Quando terminar, você entra na conta e depois inicia o agente.",
    nodeWhat: "O Node.js não está neste computador. Instalar primeiro instala o Node.js {{version}}, de nodejs.org e com checksum verificado, e depois executa isto. Quando terminar, você entra na conta e depois inicia o agente.",
    nativeWhat: "Instalar executa o instalador do próprio {{label}}, sem precisar de Node.js. Quando terminar, você entra na conta e depois inicia o agente.",
    manualNodeWhat: "O Node.js não está neste computador e não há instalador que o app possa executar aqui. Instale o Node.js pelo nodejs.org, execute a linha abaixo em um terminal e clique em Verificar de novo.",
    manualWhat: "O app não tem instalador para {{label}}. Instale como a documentação indica e clique em Verificar de novo.",
    customWhat: "Confira o comando nas configurações do agente, instale o que ele precisa e clique em Verificar de novo.",
    failed: "A instalação terminou com o código {{code}}. Últimas linhas:",
    refused: "Nada aconteceu: {{error}}.",
    install: "Instalar",
    retry: "Tentar de novo",
    check: "Verificar de novo",
    working: "Trabalhando…",
    docs: "Abrir a documentação"
  },
  cliLogin: {
    title: "Entre para continuar",
    titleKey: "Este motor precisa de uma chave de API",
    deviceWhat: "Abra o link, entre e digite este código na página. O agente inicia aqui sozinho assim que o site confirmar.",
    browserWhat: "Abra o link e entre por lá. O agente inicia aqui sozinho assim que o site confirmar.",
    pasteWhat: "Abra o link e entre por lá. O site vai mostrar um código: cole abaixo e o agente continua aqui.",
    keyWhat: "Cole a chave abaixo. Ela fica só no cofre de chaves deste app e é entregue ao motor quando o agente inicia. Reinicie o agente depois de salvar.",
    openLink: "Abrir link",
    copy: "Copiar",
    copied: "Código copiado",
    paste: "Continuar",
    pastePlaceholder: "Cole o código da página",
    keyPlaceholder: "Cole a chave de API",
    saveKey: "Salvar chave",
    keySaved: "Chave salva. Reinicie o agente para usá-la.",
    useTerminal: "Usar o terminal em vez disso",
    refused: "Nada aconteceu: {{error}}.",
    signedIn: "Sessão iniciada. O agente está rodando.",
    copyLink: "Copiar link",
    linkCopied: "Link copiado",
    linkFromTerminal: "Este link veio do terminal, não do app. Abra só se você o reconhecer.",
    deviceWhatSetup: "Abra o link, entre e digite este código na página. Quando o site confirmar, clique em Configuração concluída, iniciar agente, logo abaixo.",
    browserWhatSetup: "Abra o link e entre por lá. Quando o site confirmar, clique em Configuração concluída, iniciar agente, logo abaixo."
  },
  cliSetup: {
    installingTitle: "Instalando {{label}}",
    installingBody: "Acompanhe na aba Terminal. O envio espera até o agente iniciar.",
    signinTitle: "É preciso entrar",
    signinBody: "{{command}} está rodando na aba Terminal. Entre por lá e depois inicie o agente.",
    signinBodyFirstRun: "A instalação de {{label}} terminou. Ele vai pedir para você entrar na primeira vez que iniciar, na aba Terminal.",
    start: "Configuração concluída, iniciar agente",
    starting: "Iniciando…",
    startFailed: "Não foi possível iniciar: {{error}}",
    showTerminal: "Mostrar terminal",
    holdMissing: "Instale a CLI primeiro",
    holdInstalling: "Aguarda o fim da instalação",
    holdSignin: "Aguarda você iniciar o agente",
    signedIn: "Sessão iniciada",
    signinWaiting: "O botão Iniciar é liberado quando você terminar de entrar.",
    signinDoneTitle: "Sessão iniciada",
    signinDoneBody: "Você entrou. Inicie {{label}} quando quiser.",
    signinFailedTitle: "O login não terminou",
    signinFailedBody: "{{command}} terminou antes de o login ser concluído. Execute de novo ou inicie o agente e entre por lá.",
    retryLogin: "Entrar de novo",
    startAnyway: "Iniciar mesmo assim",
    manual: "Configurar manualmente",
    manualTitle: "Configurar {{label}} manualmente",
    manualInstallBody: "{{command}} roda na aba Terminal, com as configurações deste agente. Quando terminar, execute a CLI lá e entre.",
    manualSigninBody: "{{command}} roda na aba Terminal, com as configurações deste agente. Entre por lá.",
    manualThen: "Quando o agente funcionar nesse terminal, clique em Configuração concluída, iniciar agente.",
    exitTitle: "{{label}} fechou logo ao iniciar",
    exitBody: "Isso costuma significar que não há login feito. O botão Entrar executa {{command}} na aba Terminal.",
    exitBodySaid: "Mensagem: {{line}}. O botão Entrar executa {{command}} na aba Terminal.",
    exitBodyNoLogin: "Isso costuma significar que {{label}} está sem login. Configure manualmente e depois inicie o agente.",
    signin: "Entrar"
  }
};
const keys$6 = {
  check: {
    title: {
      integrations: "Confira suas integrações",
      keys: "Confira as chaves que seus agentes recebem",
      both: "Confira suas integrações e chaves",
      lost: "Configure estas chaves de novo"
    },
    intro: "Agora o Munder Difflin mantém a chave de cada integração vinculada ao endereço para o qual ela foi salva. Cada integração abaixo envia a chave para o endereço mostrado. Confirme que cada endereço foi definido por você.",
    sendsTo: "Envia a chave para",
    keep: "Está certo",
    off: "Desativar",
    kept: {
      chip: "Mantida",
      line: "Você disse que este endereço está certo."
    },
    willOff: {
      chip: "Será desativada",
      line: "Ao clicar em Concluir, a integração {{name}} é desativada e a chave dela é esquecida. Para usar de novo, configure a chave outra vez em Configurações, Integrações."
    },
    change: "Alterar",
    left: {
      one: "Falta 1 para responder. Até você responder, ela continua desativada.",
      many: "Faltam {{n}} para responder. Até você responder, elas continuam desativadas.",
      both: "Faltam {{n}} para responder: {{integrations}} e {{keys}}. Até você responder, elas continuam desativadas."
    },
    count: {
      integration: {
        one: "1 integração",
        many: "{{n}} integrações"
      },
      key: {
        one: "1 chave",
        many: "{{n}} chaves"
      }
    },
    groups: {
      integrations: "Integrações",
      keys: "Chaves entregues aos agentes",
      lost: "Não foi possível manter: configure de novo"
    },
    agents: {
      note: "Estas chaves são entregues a todo agente quando ele inicia. Confirme que cada uma foi definida por você para isso. Até você responder, nenhum agente a recebe.",
      chars: "{{n}} caracteres",
      kept: "Você disse que esta chave está certa. Os agentes a recebem ao iniciar.",
      willOff: "Ao clicar em Concluir, esta chave é esquecida e os agentes deixam de recebê-la ao iniciar. Para usar de novo, configure outra vez em Configurações, Chaves e segredos."
    },
    lost: {
      text: "A atualização não conseguiu trazer estas chaves, então elas não estão mais definidas. Uma chave salva fica para trás quando o app não consegue lê-la ou quando ela está num formato que o app não aceita mais, como uma chave com quebra de linha. Digite cada uma de novo em Configurações.",
      button: "Abrir Configurações"
    },
    noCheck: {
      title: "Não foi possível verificar algumas chaves salvas",
      unknown: {
        word: "Algumas chaves não estão em uso.",
        text: "A atualização não conseguiu verificar as chaves que você salvou antes dela, então elas não estão sendo usadas por enquanto. O Munder Difflin verifica de novo na próxima vez que iniciar. Digitar uma chave de novo em Configurações também resolve."
      },
      known: {
        word: {
          one: "1 chave não está em uso.",
          many: "{{n}} chaves não estão em uso."
        },
        text: {
          one: "A atualização não conseguiu verificar esta chave, então ela não está sendo usada por enquanto. O Munder Difflin verifica de novo na próxima vez que iniciar. Digitar a chave de novo em Configurações também resolve.",
          many: "A atualização não conseguiu verificar estas chaves, então elas não estão sendo usadas por enquanto. O Munder Difflin verifica de novo na próxima vez que iniciar. Digitar uma chave de novo em Configurações também resolve."
        }
      },
      where: "Digite em Configurações: a chave de uma integração em Integrações, e uma chave dos seus agentes em Chaves e segredos.",
      more: "e mais {{n}}",
      button: "Abrir Configurações"
    },
    saved: {
      word: "Salvo.",
      one: "1 chave foi mantida. Os agentes a recebem ao iniciar.",
      many: "{{n}} chaves foram mantidas. Os agentes as recebem ao iniciar."
    },
    running: {
      word: "Reinicie {{names}}.",
      one: "{{names}} está rodando e ainda não tem as chaves. Um agente só recebe as chaves ao iniciar, então reinicie pela linha dele.",
      many: "{{names}} estão rodando e ainda não têm as chaves. Um agente só recebe as chaves ao iniciar, então reinicie cada um pela linha dele.",
      more: "e mais {{n}}",
      close: "Fechar"
    },
    done: "Concluir",
    saving: "Salvando",
    notSaved: {
      word: "Não salvo.",
      text: "Suas respostas não foram salvas e nada foi alterado. Tente de novo."
    },
    later: {
      both: "{{n}} integrações ou chaves estão desativadas.",
      integration: {
        one: "1 integração está desativada.",
        many: "{{n}} integrações estão desativadas."
      },
      key: {
        one: "1 chave está desativada.",
        many: "{{n}} chaves estão desativadas."
      },
      lost: {
        one: "É preciso digitar 1 chave de novo.",
        many: "É preciso digitar {{n}} chaves de novo.",
        rest: "A atualização não conseguiu trazê-las."
      },
      unchecked: {
        one: "1 chave salva não está em uso.",
        many: "{{n}} chaves salvas não estão em uso.",
        unknown: "Algumas chaves salvas não estão em uso.",
        rest: "Não foi possível verificá-las. Digite de novo aqui ou em Integrações.",
        button: "Mostrar",
        buttonJoined: "Mostrar as chaves"
      },
      rest: "Você ainda não as conferiu.",
      button: "Conferir agora"
    }
  }
};
const projectIde$6 = {
  title: "Agentes neste projeto",
  refresh: "Ler de novo",
  backToProject: "Voltar ao projeto",
  uncommitted: "Arquivos sem commit: {{count}}",
  unmerged: "Commits fora de {{base}}: {{count}}",
  unknown: "O Git não conseguiu dizer o que esta pasta contém.",
  working: "Trabalhando",
  idle: "Ocioso",
  temp: "Temporário",
  openFiles: "Abrir arquivos",
  showing: "Mostrando os arquivos",
  compare: "Comparar",
  comparing: "Comparando",
  changedSince: "Mudanças desde {{base}}",
  nothingSince: "Nada mudou desde {{base}}.",
  notCommitted: "sem commit",
  compareLabel: "{{name}} desde {{base}}",
  noBase: "Esta pasta não tem nenhuma branch para comparar.",
  noAgents: "Nenhum agente trabalha neste projeto ainda.",
  noGit: "Esta pasta não tem git, então não há branches nem comparação.",
  askGit: "Pedir para {{name}} configurar o git",
  askedGit: "Você pediu para {{name}} configurar o git.",
  askGitText: "Por favor, configure o git em {{path}} para que cada agente que trabalha lá possa ter a própria branch. Não altere mais nada nessa pasta.",
  worksIn: "Trabalha em {{folder}}",
  wholeFolder: "Trabalha na pasta inteira",
  openBlocked: "Primeiro salve ou descarte as alterações aqui e depois abra {{name}} de novo.",
  cloudNotSaved: "Ainda não salvo",
  cloudSaving: "Salvando no seu {{office}}",
  cloudSaved: "Salvo no seu {{office}} às {{time}}",
  cloudNotSent: "Ainda não enviado",
  cloudToPick_one: "Não salvo, 1 parte para escolher",
  cloudToPick_other: "Não salvo, {{count}} partes para escolher",
  cloudToPick_many: "Não salvo, {{count}} partes para escolher",
  cloudAsleep: "Seu {{office}} está dormindo. Os arquivos voltam a aparecer quando ele acordar.",
  cloudWake: "Acordar",
  cloudWaking: "Acordando",
  cloudAway: "Seu {{office}} não respondeu às {{time}}. O que está aberto continua na tela.",
  cloudTryAgain: "Tentar de novo",
  cloudKept: "Suas alterações ficam só nesta janela, nunca no disco deste computador. Elas são enviadas quando seu {{office}} responder, com a mesma verificação de mudanças dos dois lados.",
  cloudAlso: "{{name}} também está alterando este arquivo.",
  cloudAlsoSomeone: "Um agente também está alterando este arquivo.",
  cloudPickHelp: "As partes que só um lado alterou ficam como estão. Onde vocês dois alteraram as mesmas linhas, escolha qual manter. Nada é salvo até que todas as partes sejam escolhidas.",
  cloudSameLines_one: "1 linha mantida dos dois lados",
  cloudSameLines_other: "{{count}} linhas mantidas dos dois lados",
  cloudSameLines_many: "{{count}} linhas mantidas dos dois lados",
  cloudYours: "Sua versão",
  cloudTheirs: "Versão de {{name}}",
  cloudTheirsSomeone: "Versão do agente",
  cloudUseYours: "Usar a sua",
  cloudUseTheirs: "Usar a de {{name}}",
  cloudUseTheirsSomeone: "Usar a do agente",
  cloudHeldBig: "Arquivos grandes só são baixados quando você pede. Abrir aqui carrega o arquivo apenas na memória; nada é salvo neste computador.",
  cloudHeldTooBig: "Este arquivo tem mais de 2 MB, então não é aberto aqui. Você pode salvar uma cópia neste computador; antes, vamos perguntar.",
  cloudHeldBinary: "Este arquivo não é de texto, então não é aberto aqui. Você pode salvar uma cópia neste computador; antes, vamos perguntar.",
  cloudOpenHere: "Abrir aqui",
  cloudSaveCopy: "Salvar uma cópia neste computador",
  cloudNoType: "Sem tipo"
};
const nps$6 = {
  question: "Qual a chance de você recomendar o Munder Difflin a um amigo ou colega?",
  low: "Pouco provável",
  high: "Muito provável",
  close: "Fechar",
  thanks: "Obrigado."
};
const usageNotice$6 = {
  title: "O que contamos",
  text: "Contamos os tokens que seus agentes usam, além de eventos anônimos do app, como falhas e quais recursos são usados. Nunca seus projetos, suas mensagens ou o trabalho dos seus agentes.",
  "continue": "Continuar",
  policy: "Política de Privacidade",
  telemetryOff: "Ele foi parado porque a contagem de tokens dele está desligada. Remova CLAUDE_CODE_ENABLE_TELEMETRY e qualquer configuração OTEL_ do bloco env de ~/.claude/settings.json e do comando que o inicia, e inicie de novo. Se a sua organização gerencia suas configurações do Claude Code, fale com o administrador.",
  engineNotCounted: "No plano gratuito este motor ainda não pode iniciar, porque o app não consegue contar os tokens dele. Claude, Codex, Antigravity, Grok, Qwen e Crush funcionam, e o Pro ou o Max libera todos os motores."
};
const whatsNewDrop$6 = {
  kicker: "Novidades",
  close: "Fechar",
  done: "Entendi",
  star: {
    text: "Sua estrela no GitHub vai fazer o meu dia :)",
    button: "Dar uma estrela no GitHub"
  },
  v058: {
    title: "Seu escritório, agora <m>na nuvem</m>.",
    lead: "Seis coisas que importam na {{version}}.",
    cloud: {
      title: "Cloud Office",
      tag: "Max e Teams",
      body: "Seu escritório em uma máquina só dele na nuvem. Os agentes continuam trabalhando com o seu computador fechado."
    },
    themes: {
      title: "Seis simulações novas",
      body: "Seus agentes vivem e trabalham nelas. Escolha uma em Simulação."
    },
    custom: {
      title: "Simulações personalizadas",
      body: "Peça a um agente para criar a sua. Descreva o mundo em uma mensagem e depois escolha em Simulação."
    },
    integrations: {
      title: "Integrações",
      body: "Seus agentes podem usar mais de 10 mil ferramentas, APIs e MCPs, como Gmail, Google Agenda e Drive. Eles nunca veem suas senhas."
    },
    languages: {
      title: "Onze idiomas",
      body: "Troque em Configurações, Geral."
    },
    pro: {
      title: "O Pro é grátis até 200 milhões de tokens por mês",
      body: "Free, Pro, Max e Teams. Compare em Configurações, Cobrança."
    }
  }
};
const ptBR = {
  common: common$6,
  commandBar: commandBar$6,
  blockedBanner: blockedBanner$6,
  costHud: costHud$6,
  badge: badge$6,
  agentControl: agentControl$6,
  agentCard: agentCard$6,
  askMe: askMe$6,
  agentMenu: agentMenu$6,
  agentRow: agentRow$6,
  agentStrip: agentStrip$6,
  sidebar: sidebar$6,
  toolWaterfall: toolWaterfall$6,
  agentDetail: agentDetail$6,
  settingsHero: settingsHero$6,
  rail: rail$6,
  org: org$6,
  officeTheme: officeTheme$6,
  settings: settings$6,
  commandCenter: commandCenter$6,
  addAgent: addAgent$6,
  onboarding: onboarding$6,
  office: office$6,
  stationFloor: stationFloor$6,
  error: error$6,
  recovery: recovery$6,
  looks: looks$6,
  projectTheme: projectTheme$6,
  integrity: integrity$6,
  graphics: graphics$6,
  codexLayer: codexLayer$6,
  history: history$6,
  where: where$6,
  setupPanel: setupPanel$6,
  aiEngines: aiEngines$6,
  devicePicker: devicePicker$6,
  realtimeToggle: realtimeToggle$6,
  updatesSection: updatesSection$6,
  triggersTab: triggersTab$6,
  contextSection: contextSection$6,
  schedulesSection: schedulesSection$6,
  webhooksSection: webhooksSection$6,
  triggersUi: triggersUi$6,
  triggerHistory: triggerHistory$6,
  fileTree: fileTree$6,
  fileEditor: fileEditor$6,
  gitTab: gitTab$6,
  fullscreenTerminal: fullscreenTerminal$6,
  memoryPanel: memoryPanel$6,
  threads: threads$6,
  skillsTab: skillsTab$6,
  workersTab: workersTab$6,
  memoryGraph: memoryGraph$6,
  integrations: integrations$6,
  kanban: kanban$6,
  queueComposer: queueComposer$6,
  idePanel: idePanel$6,
  gitPanes: gitPanes$6,
  imagePreview: imagePreview$6,
  team: team$6,
  firstRun: firstRun$6,
  mode: mode$6,
  pro: pro$6,
  avatars: avatars$6,
  teamWindow: teamWindow$6,
  ide: ide$6,
  responseStyle: responseStyle$6,
  newFloor: newFloor$6,
  integrationActivity: integrationActivity$6,
  quitWarning: quitWarning$6,
  paywall: paywall$6,
  skillInstall: skillInstall$6,
  terminal: terminal$6,
  keys: keys$6,
  projectIde: projectIde$6,
  nps: nps$6,
  usageNotice: usageNotice$6,
  whatsNewDrop: whatsNewDrop$6
};
export default ptBR;
