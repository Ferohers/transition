const common$1 = {
  on: "켬",
  off: "끔",
  cancel: "취소",
  save: "저장",
  close: "닫기",
  back: "뒤로",
  next: "다음",
  finish: "완료",
  saving: "저장 중...",
  copy: "복사",
  "delete": "삭제",
  hide: "숨기기",
  show: "표시",
  search: "검색",
  tokens: "토큰",
  restarting: "다시 시작하는 중…",
  add: "추가",
  errorDetail: "세부 정보: {{detail}}",
  "continue": "계속"
};
const commandBar$1 = {
  free: "자유",
  skill: "/skill",
  quick: "빠른 실행",
  placeholder: "명령을 입력하세요",
  placeholderBusy: "Ada가 작업 중입니다...",
  placeholderBlocked: "Ada가 확인을 기다립니다...",
  send: "보내기",
  busyNote: "Ada가 도구를 실행 중입니다. 대기열에 넣거나 일시 정지하세요.",
  blockedNote: "승인이 필요합니다."
};
const blockedBanner$1 = {
  needsYou: "확인 필요"
};
const costHud$1 = {
  spendCap: "지출 한도",
  none: "없음",
  usd: "USD",
  off: "(끔)",
  thisSession: "이번 세션 {{usd}}",
  thisSessionWithCap: "이번 세션 {{usd}} / {{cap}}",
  audioTokens: "오디오 토큰 입력 {{input}} · 출력 {{output}}",
  overCap: "지출 한도를 넘었습니다. 마무리할 때입니다.",
  nearCap: "지출 한도에 가까워지고 있습니다.",
  lastSession: "지난 세션: {{usd}}",
  noSession: "활성 음성 세션이 없습니다.",
  compactTitle: "이번 세션 음성 오디오 토큰 {{count}}개",
  tok: "tok"
};
const badge$1 = {
  idle: "유휴",
  thinking: "작업 중",
  working: "작업 중",
  waiting: "대기 중",
  blocked: "확인 필요",
  success: "완료",
  ghost: "사라짐",
  compacting: "압축 중",
  looping: "반복 중",
  typing: "내 초안"
};
const agentControl$1 = {
  deliveryPaused: "대기 중인 메시지 보류됨 (플로어 전체)",
  halting: "이 단계 후 중지하는 중…",
  steersQueued: "대기 중인 메모 {{count}}개",
  steerPlaceholder: "이 에이전트에게 메모 보내기… (다음 턴에 컨텍스트로 전달되며, 터미널에는 아무것도 입력되지 않습니다)",
  steer: "방향 조정",
  flashResumed: "도구 다시 허용됨",
  flashPaused: "다음 호출부터 도구 차단됨",
  flashHalt: "현재 단계 후 중지 예정",
  flashSteer: "메모 대기 중, 다음 턴에 전달됨",
  allowTools: "도구 허용",
  allowToolsTip: "도구를 다시 돌려줍니다. 에이전트는 세션을 유지하고 멈춘 곳에서 이어서 진행합니다.",
  allowToolsAria: "도구 다시 허용",
  blockTools: "도구 차단",
  blockToolsTip: "에이전트는 계속 생각하고 대화하지만, 다시 허용할 때까지 아무것도 읽거나 쓰거나 실행할 수 없습니다. 즉시 적용되며 되돌릴 수 있습니다.",
  blockToolsAria: "이 에이전트의 도구 사용 차단",
  stopAfterStep: "이 단계 후 중지",
  stopAfterStepTip: "진행 중인 단계를 마친 뒤 중지합니다. 프로세스와 세션은 유지되므로 다시 시작이나 계속으로 이어서 진행할 수 있습니다. 프로세스를 바로 끝내려면 X를 사용하세요.",
  stopAfterStepAria: "현재 단계 후 이 에이전트 중지",
  steerTip: "다음 턴이 시작될 때 에이전트에게 메모를 전달합니다. 지금 하는 작업을 중단하지 않으며, 터미널에는 아무것도 입력되지 않습니다.",
  steerAria: "이 에이전트에게 메모 보내기"
};
const agentCard$1 = {
  boss: "보스",
  contextTitle: "컨텍스트: {{used}} / {{limit}} 토큰 ({{pct}}%)",
  contextGaugeTitle: "컨텍스트 게이지: 에이전트가 활동을 보고하면 채워집니다",
  doingTasks: "작업 {{count}}개 진행 중: 클릭하여 열기",
  doingTasksPlural: "작업 {{count}}개 진행 중: 클릭하여 열기",
  editNote: "개인 메모 편집",
  addNote: "개인 메모 추가",
  editNoteAria: "{{name}}의 메모 편집",
  noteAria: "{{name}}의 메모"
};
const askMe$1 = {
  emptyTitle: "지금은 확인할 것이 없습니다. 🌿",
  emptySub: "팀이 작업을 진행하는 데 사용자의 입력이 필요하면(답해야 할 질문이나 직접 해야 할 일) 여기에 표시됩니다. 플로어의 나에게 묻기 보드에도 표시됩니다.",
  openDetail: "작업 세부 정보 전체 열기",
  dismissTitle: "닫기: 답하지 않고 나에게 묻기 보드에서 지웁니다 (기록은 유지됨)",
  dismissAria: "이 요청 닫기",
  answerPlaceholder: "답변 또는 결과와 함께 '완료'… (Ctrl+Enter로 보내기)",
  sending: "보내는 중…",
  respond: "답변하고 차단 해제",
  viewAnswers: "이전 답변 {{count}}개 보기",
  viewAnswersPlural: "이전 답변 {{count}}개 보기",
  viewAnswersHistory: "전체 질의응답 기록과 함께 작업 세부 정보 열기",
  blockingDownstream: "후속 작업 {{count}}개 차단 중",
  blockingDownstreamPlural: "후속 작업 {{count}}개 차단 중",
  more: "… +{{count}}개 더",
  kind: {
    choose: "선택",
    question: "질문"
  },
  pickAny: "복수 선택",
  asked: "{{when}} 질문",
  recommended: "추천",
  notePlaceholder: "다른 답이나 메모 (선택 사항)… (Ctrl+Enter로 보내기)",
  answerWith: "답변: {{choice}}",
  pickFirst: "옵션을 고르거나 메모를 작성하세요",
  answered: "답변 완료",
  answeredAt: "{{when}} 답변",
  notSent: "전송 안 됨",
  gone: "작성하는 동안 질문이 변경되었거나 닫혔습니다.",
  goneKept: "작성한 내용입니다. 아직 필요하면 복사하세요:",
  failed: "답변이 입력란에 그대로 있습니다. 다시 시도하세요."
};
const agentMenu$1 = {
  open: "열기",
  message: "메시지",
  pauseTools: "도구 일시 정지",
  resumeTools: "도구 재개",
  hold: "1:1 전담",
  release: "1:1 전담 해제",
  rename: "이름 변경",
  addNote: "메모 추가",
  editNote: "메모 편집",
  archive: "보관"
};
const agentRow$1 = {
  crashed: "비정상 종료",
  stopped: "중지됨",
  finished: "완료됨",
  noProject: "프로젝트 없음",
  contextTitle: "컨텍스트 창의 {{pct}}% 사용",
  noSession: "세션 없음",
  oneOnOne: "1:1 전담 중이며 오케스트레이터가 관여하지 않습니다"
};
const agentStrip$1 = {
  privateNote: "개인 메모 · {{name}}",
  done: "완료",
  closeNoteEditor: "메모 편집기 닫기",
  notePlaceholder: "한 줄에 항목 하나…",
  oneLineOneBullet: "한 줄 = 항목 하나 · Esc로 닫기",
  addAgent: "에이전트 추가",
  restoringTitle: "이전 세션의 에이전트를 원래 ID로 다시 생성하고 있어 메모리와 받은 편지함이 다시 연결됩니다.",
  restoreTitle: "이전 세션: {{names}}",
  restoringTeam: "팀 복원 중…",
  restoreTeam: "팀 복원 ({{count}}) ▴",
  previousSession: "이전 세션",
  restorable: "{{name}}: 지난 세션에서 복원 가능",
  dismiss: "{{name}} 제거: 복원 목록에서 영구 삭제",
  dismissAria: "{{name}} 제거",
  restoreAll: "모두 복원 ({{count}})"
};
const sidebar$1 = {
  terminal: "터미널",
  history: "기록",
  git: "git",
  messages: "메시지",
  traces: "추적"
};
const toolWaterfall$1 = {
  fresh: "신규 {{tokens}}t",
  cache: "캐시 {{tokens}}t ({{pct}}%)",
  total: "총 {{tokens}}t",
  noTelemetry: "아직 실시간 텔레메트리가 없습니다. 계측하려면 이 에이전트를 생성하거나 다시 생성하세요",
  empty: "아직 기록된 도구 호출이 없습니다. 에이전트가 실행하는 각 도구가 실제 소요 시간과 함께 여기에 표시됩니다.",
  barOk: "{{tool}} · {{ms}}ms · 성공",
  barFailed: "{{tool}} · {{ms}}ms · 실패"
};
const agentDetail$1 = {
  open: "열기",
  opening: "...",
  ok: "정상",
  err: "오류",
  inFullscreen: "집중 모드",
  fullscreenDesc: "이 터미널은 집중 모드로 열려 있습니다. 여기로 다시 가져오려면 Esc를 누르거나 집중 모드를 종료하세요.",
  noPty: "PTY 없음",
  noPtyDesc: '이 에이전트에는 실행 중인 터미널이 없습니다. 터미널 탭을 사용하려면 "에이전트 추가"로 에이전트를 생성하세요.',
  killConfirm: "{{name}}을(를) 닫을까요? PTY 프로세스가 종료되고 에이전트는 보관됩니다(기록에는 남고 플로어에서는 빠집니다). 커밋하지 않은 변경 사항이 있는 작업 폴더는 유지됩니다.",
  ideTip: "IDE 열기: {{project}}의 파일을 탐색하고 편집하며, 커밋하지 않은 변경 사항을 비교해 볼 수 있습니다.",
  terminalTip: "{{cwd}}에서 시스템 터미널 앱을 엽니다. 이 에이전트 폴더에서 여는 일반 셸이며, 에이전트 자체 터미널과는 별개입니다.",
  openIde: "IDE 열기",
  ide: "IDE",
  openTerminalAria: "이 에이전트 폴더에서 시스템 터미널 열기"
};
const settingsHero$1 = {
  sponsoredBy: "후원",
  visit: "방문",
  whatsNew: "새로운 기능",
  whatsNewTitle: "마지막으로 안내받은 업데이트의 릴리스 노트 보기",
  starOnGitHub: "GitHub에서 스타 주기",
  reportProblem: "문제 신고",
  fullChangelog: "전체 변경 내역 →",
  announcement: "공지",
  proLaunch: "v0.5.0과 함께 Munder Difflin Pro가 출시됩니다.",
  proCommunityFree: "Community는 계속 무료로 공개되며 업데이트도 계속 제공됩니다.",
  proParagraph: "Pro는 새로운 기능과 연동을 제공하고 연중 계속 추가되며, Community보다 한발 앞서 나갑니다. 코딩 에이전트와 에이전트 하네스의 모든 잠재력을 원하는 파워 유저를 위한 버전입니다. Pro 로드맵에는 모바일 앱도 포함되어 있습니다.",
  foundersWallTitle: "창립자의 벽에 이름이 있습니까?",
  foundersWallBody: "Munder Difflin Pro 한 달 무료, 이후 연간 요금제 50% 할인. 창립자의 벽에 오른 선착순 100명 대상입니다.",
  seeTheWall: "창립자의 벽 보기",
  joinDiscord: "Discord 참여",
  account: {
    signedInAs: "{{email}}(으)로 로그인됨",
    allowance: "이번 달 무료 Pro: {{tokens}} 토큰 중 {{used}} 사용. {{date}}에 초기화됩니다.",
    allowanceSpent: "이번 달 무료 Pro를 모두 사용했습니다. {{date}}에 다시 제공됩니다.",
    signedIn: "이 컴퓨터에서 로그인됨"
  },
  plans: {
    title: "유료 요금제에 추가되는 기능",
    pro: "PRO는 한 사람을 위한 전문 작업 공간을 엽니다. 라이선스 키 하나로 전체 데스크톱 제품군과 모든 개인용 기능을 사용할 수 있습니다.",
    teams: "TEAMS는 팀 전체의 클론을 한 플로어에 모읍니다. 컴퓨터 간 암호화된 메시지, 초대로 배정하는 좌석, 모든 것을 운영하는 하나의 콘솔을 제공합니다.",
    cta: "웹사이트에서 요금제 보기"
  }
};
const rail$1 = {
  addAgent: "에이전트 추가",
  agents: "에이전트",
  collapse: "탐색 막대 접기",
  company: "회사",
  dashboard: "대시보드",
  expand: "탐색 막대 펼치기",
  inbox: "받은 편지함",
  memory: "메모리",
  newTask: "새 작업",
  org: "조직",
  projects: "프로젝트",
  requests: "요청",
  tasks: "작업",
  team: "팀",
  title: "탐색",
  unassigned: "미할당",
  work: "업무"
};
const org$1 = {
  active: "활성",
  chart: "조직도",
  list: "목록",
  colAgent: "에이전트",
  colRole: "역할",
  colModel: "모델",
  colStatus: "상태"
};
const officeTheme$1 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "함께 일하는 마법 학교 교직원"
    },
    "open-seas": {
      name: "One Fragment",
      description: "목조선에서 일하는 선원들"
    },
    playroom: {
      name: "Toy Tale",
      description: "함께 일하는 장난감 팀"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "네온 불빛 아래의 팀"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "집무실에서 일하는 팀"
    },
    "hacker-house": {
      name: "South of Market",
      description: "공유 주택의 스타트업"
    }
  },
  title: "오피스 테마",
  notRead: "이 오피스의 테마를 읽을 수 없습니다. 다시 시도하려면 설정을 다시 여세요.",
  forProject: "{{project}}의 플로어입니다. 프로젝트마다 따로 유지됩니다.",
  current: "현재",
  onSave: "저장 시 전환",
  on: "켬",
  off: "끔",
  keepsAgents: "저장하면 모든 에이전트가 {{label}}(으)로 이동합니다. 이름, 메모리, 작업은 그대로이고 모습만 바뀝니다."
};
const settings$1 = {
  billing: {
    title: "요금제",
    period: "청구 주기",
    monthly: "월간",
    perMonth: "월",
    perYear: "연",
    perSeatMonth: "좌석당 월",
    perSeatYear: "좌석당 연",
    current: "내 요금제",
    priceLater: "가격은 웹사이트에서",
    comingSoon: "곧 출시",
    plan: {
      free: {
        name: "무료",
        blurb: "매달 무료 토큰 한도까지 Pro 기능을 씁니다."
      },
      pro: {
        name: "Pro",
        blurb: "모든 Pro 기능, 토큰 한도 없음."
      },
      cloud: {
        name: "Max",
        blurb: "Pro 포함, 그리고 꺼지지 않는 전용 머신에서 돌아가는 오피스."
      },
      teams: {
        name: "Teams",
        blurb: "좌석마다 Pro, 관리자 한 명, 어떤 크기든 팀 샌드박스."
      }
    },
    alwaysOn: "항상 켜져 있는 에이전트",
    mobile: "모바일 앱",
    size: {
      words: "{{cpus}} CPU, 메모리 {{memory}}, 디스크 {{disk}} GB"
    },
    opened: "브라우저에서 열었습니다. 돌아오면 여기 요금제가 업데이트됩니다.",
    dashboard: "결제 대시보드 열기",
    manageOpened: "결제 관리 페이지를 브라우저에서 열었습니다. 카드 변경, 월간과 연간 전환, 해지는 그곳에서 할 수 있습니다.",
    plusTax: "가격은 세금 별도이며, 해당되는 경우 세금이 추가됩니다.",
    notOpened: "브라우저를 열지 못했습니다.",
    endsAt: "{{date}}까지 결제됨.",
    cancelAtEnd: "Cloud Office는 {{date}}에 멈춥니다. Pro는 그때까지 계속됩니다.",
    grandfathered: "처음 낸 가격으로 갱신됩니다.",
    teams: {
      setUp: "팀 만들기"
    }
  },
  codexFolders: {
    title: "허용한 Codex 폴더",
    desc: "이 폴더 중 하나에 있는 Codex 에이전트는 해당 폴더의 자체 훅, MCP 서버, 규칙을 실행합니다. 다음 시작부터 이를 막으려면 허용을 철회하세요.",
    withdraw: "철회",
    empty: "없음. 폴더에 자체 Codex 설정이 있는 Codex 에이전트는 시작하기 전에 승인을 기다립니다.",
    waitingTitle: "승인 대기 중",
    waitingDesc: "임시 에이전트 또는 음성으로 고용한 에이전트가 이 폴더에서 시작하려 했습니다. 확인을 요청할 화면이 없어 시작하지 않았습니다. 저장소를 신뢰하는 경우에만 폴더를 허용하세요.",
    allow: "허용"
  },
  title: "설정",
  changeHomeTitle: "홈 폴더 변경",
  resetTitle: "모두 초기화할까요?",
  close: "닫기",
  save: "저장",
  change: "변경...",
  apply: "적용 중...",
  moveAndRestart: "이동 후 다시 시작",
  switchAndRestart: "전환 후 다시 시작",
  resetting: "초기화 중...",
  eraseEverything: "모두 지우고 다시 시작",
  nav: {
    general: "일반",
    theme: "테마",
    prerequisites: "사전 요구 사항",
    agentsModels: "에이전트 및 모델",
    cloudOffice: "Cloud Office",
    billing: "결제",
    autonomyBudgets: "자율성 및 예산",
    connections: "연결",
    voice: "오케스트레이터 음성",
    dictation: "받아쓰기 및 회의",
    memoryKnowledge: "메모리 및 지식",
    keysSecrets: "키 및 시크릿",
    developer: "개발자"
  },
  developer: {
    cloud: {
      title: "Cloud Office (개발)",
      connect: "로컬 데몬에 연결",
      connectDesc: "이 컴퓨터의 데몬을 대상으로 Cloud Office 섹션을 표시합니다. 소스에서 빌드한 경우에만 사용합니다.",
      address: "주소",
      key: "키",
      connected: "로컬 데몬에 연결됨, 에이전트 {{n}}명",
      nothing: "해당 주소에서 수신 대기 중인 항목이 없습니다."
    }
  },
  changeHome: {
    newHome: "새 홈 폴더",
    moveTitle: "기존 데이터 이동 (권장)",
    moveDesc: "이 하네스의 하이브(모든 에이전트, 메모리, 작업)와 시맨틱 메모리 팰리스를 새 폴더로 복사합니다. 이전 폴더는 그대로 남아 백업 역할을 하며 나중에 삭제할 수 있습니다.",
    freshTitle: "새로 시작",
    freshDesc: "하네스가 새(빈) 폴더를 사용하도록 지정합니다. 기존 데이터는 이전 폴더에 그대로 남고 사용되지 않습니다."
  },
  resetConfirm: {
    body: "{{godName}}의 모든 메모리와 하이브 전체가 영구히 삭제되며 되돌릴 수 없습니다. 실행 중인 세션은 모두 종료되고 앱이 온보딩 화면으로 다시 시작됩니다. 계속하시겠습니까?"
  },
  general: {
    homeFolder: "홈 폴더",
    openLastHive: "시작 시 구성 선택 건너뛰기",
    openLastHiveDesc: "열 구성을 묻지 않고 이 폴더를 바로 다시 엽니다. 아무도 앞에 없는 컴퓨터에서 켜세요. 그런 곳에서는 누군가 클릭할 때까지 선택 화면이 플로어를 붙잡아 둡니다.",
    environment: "환경",
    keepAwake: "에이전트 실행 중 Mac 잠자기 방지",
    keepAwakeDesc: "디스플레이 잠자기를 막아 일정과 터미널이 제시간에 계속 실행되게 합니다. 배터리를 소모하므로 전원에 연결된 상태에서 사용하는 것이 좋습니다.",
    keepAgentOrder: "에이전트 순서 유지",
    keepAgentOrderInfo: "끔: 사이드바에서 가장 최근에 사용한 에이전트가 맨 위에 옵니다. 켬: 설정한 순서가 유지됩니다. 에이전트 사진 아래의 핸들을 끌어 프로젝트 안에서 옮기거나, 프로젝트 이름을 끌어 프로젝트 전체를 옮기세요. 행 메뉴의 위로 이동, 아래로 이동도 사용할 수 있습니다. 저장을 누르면 적용됩니다.",
    remainingQuota: "남은 할당량",
    quotaDesktop: "데스크톱에 표시",
    quotaMobile: "모바일에 표시",
    resetQuota: "위젯 위치 초기화",
    moveQuota: "드래그하거나 화살표 키로 이동하세요",
    hideQuota: "일반 설정에서 다시 켤 때까지 할당량 위젯 숨기기",
    sidebarGroupByProject: "프로젝트별로 에이전트 그룹화",
    sidebarGroupByProjectInfo: "끄면 하나의 목록으로 표시됩니다. 오케스트레이터는 맨 위에 유지되고 작업 할당은 그대로입니다.",
    sidebarAgentsNotesOnly: "사이드바에 에이전트와 메모만 표시",
    sidebarAgentsNotesOnlyInfo: "켬: 사이드바의 각 에이전트에 이름, 상태, 메모만 표시되고 나에게 묻기 줄과 작업은 표시되지 않습니다. 질문은 오른쪽 위 종 아이콘 아래에서 계속 기다립니다.",
    simpleMode: "쉽게 설명하기",
    simpleModeDesc: "에이전트가 엔지니어링 약어 대신 쉬운 말로 설명합니다.",
    graphics: "그래픽",
    graphicsDesc: "앱이 터미널과 플로어를 그리는 방식입니다. 자동은 그래픽 카드(GPU)가 작동하면 GPU를, 그렇지 않으면 프로세서(CPU)를 사용합니다. 플로어나 터미널이 비어 있거나 깜박일 때만 CPU를 선택하세요. 다음 시작부터 적용됩니다.",
    notifications: "알림",
    desktopNotifications: "데스크톱 알림",
    desktopNotificationsDesc: "에이전트가 작업을 마치거나 입력이 필요할 때 시스템 알림을 표시합니다.",
    maintenance: "유지 관리",
    autoCompact: "예약 자동 압축",
    autoCompactDesc: "에이전트의 컨텍스트가 기준을 넘으면 턴이 끝날 때 압축합니다. 토큰 수를 보고하지 않는 엔진은 대신 타이머에 따라 압축됩니다. 기본값은 켬입니다. 기준과 타이머는 자동화(클래식에서는 트리거)에서 설정하세요.",
    autoUpdate: "자동 업데이트",
    autoUpdateDesc: "GitHub 릴리스를 확인하고 백그라운드에서 업데이트를 다운로드합니다. 다시 시작할 시점은 직접 선택하며, 저절로 다시 시작하지 않습니다.",
    telemetry: "사용 데이터",
    telemetryRequired: "필수",
    language: "언어",
    languageDesc: "앱 인터페이스 언어를 선택하세요. 기본값은 영어입니다.",
    dangerZone: "위험 구역",
    dangerDesc: "초기화하면 {{godName}}의 메모리, 하이브 전체(모든 에이전트, 메시지, 작업, 보드), 시맨틱 메모리 팰리스, 모든 설정이 지워지고 온보딩으로 돌아갑니다.",
    resetStartOver: "초기화하고 처음부터 시작",
    arabicTerminal: "터미널의 아랍어 / RTL 텍스트",
    arabicTerminalDesc: "브라우저의 텍스트 엔진으로 터미널을 렌더링해 아랍어 글자가 이어지고 오른쪽에서 왼쪽으로 읽히게 합니다(xterm에는 자체 양방향 텍스트 지원이 없습니다). 끄면 GPU 렌더러를 사용합니다. 더 빠르지만 RTL을 인식하지 못합니다. 열려 있는 터미널과 새 터미널 모두에 적용됩니다.",
    arabicTerminalFollowsLanguage: "앱 언어를 따릅니다. 여기서 전환하면 어느 쪽으로든 이를 덮어쓰며, 언어를 다시 바꿔도 선택이 유지됩니다.",
    seasonTheme: "핼러윈 장식",
    seasonThemeDesc: "호박, 박쥐, 코스튬. Munder Difflin 테마에서만 표시됩니다."
  },
  agentsModels: {
    defaultModel: "기본 에이전트 모델",
    defaultModelDesc: '에이전트별로 따로 고르지 않으면 새로 생성되는 모든 Claude 에이전트({{godName}} 포함)가 이 모델로 시작합니다. 모델 선택기에는 "· 기본값"으로 표시됩니다.',
    savedNote: "저장됨: 새로 생성되는 에이전트에 적용됩니다",
    saveFailed: "저장 실패",
    advanced: "고급",
    maxTurns: "실행당 최대 턴 수",
    unlimited: "무제한",
    blankUnlimited: "비워 두면 무제한"
  },
  autonomy: {
    autonomy: "자율성",
    autoOn: "자율: 에이전트가 묻지 않고 실행",
    autoOff: "먼저 묻기: 에이전트가 도구 승인을 기다리며 멈춤",
    autoDesc: "새로 생성되는 에이전트에 적용됩니다(에이전트마다 명령에서 여전히 재정의할 수 있습니다).",
    lasting: "{{god}}이(가) 상시 에이전트를 추가할 수 있음",
    lastingOn: "{{god}}이(가) 묻지 않고 명단에 계속 남는 에이전트를 추가할 수 있습니다. 각 에이전트는 승인하지 않은 토큰을 사용하며, 모두 받은 편지함에 기록됩니다.",
    lastingOff: "사용자만 추가할 수 있습니다. {{god}}의 요청은 대기하며, 이 옵션을 켜면 실행됩니다.",
    lastingYes: "나와 {{god}}",
    lastingNo: "나만",
    autonomous: "자율",
    askFirst: "먼저 묻기",
    breaker: "회로 차단기",
    breakerDesc: "폭주하는 에이전트와 지출을 막습니다. 이 기준을 넘는 에이전트를 차단기가 먼저 방향 조정하고, 그다음 제한하고, 마지막으로 중지합니다.",
    velocity: "토큰 속도 (tok/min)",
    velocityPlaceholder: "예: 200000",
    repeatedLimit: "반복 도구 한도",
    errorStormLimit: "오류 폭주 한도",
    defaultPlaceholder: "기본값",
    hardStop: "강제 중지",
    hardStopDesc: "작동하면 제한만 하지 않고 에이전트를 강제 종료합니다. 끔 = 먼저 방향 조정(권장).",
    killOnTrip: "작동 시 강제 종료",
    steerFirst: "먼저 방향 조정",
    saved: "저장됨",
    hygiene: "보관",
    hygieneDesc: "오래된 카드는 원장 옆의 보관함으로 옮겨지며, 작업 화면의 보관됨에서 계속 검색할 수 있습니다. 너무 오래 기다린 질문은 표시만 되고 보관되지 않습니다. 토큰 상한을 넘으면 {{godName}}에게 보드를 한 번 요약하도록 요청하며, 그 전에 전체 텍스트를 board-archive.md에 보관합니다.",
    ticketPrefix: "티켓 키 접두사",
    ticketPrefixHint: "대문자 또는 숫자 3자이며 첫 글자는 문자여야 합니다. 새 카드에는 {{example}} 같은 키가 붙습니다.",
    hygieneField: {
      doneArchiveDays: "완료된 작업 보관 기준 (일)",
      staleFlagDays: "방치된 작업 표시 기준 (일)",
      staleArchiveDays: "방치된 작업 보관 기준 (일)",
      askNagDays: "미답변 질문 알림 기준 (일)",
      boardTokenCap: "보드 요약 기준 (토큰)"
    }
  },
  memory: {
    semanticMemory: "메모리 전체 검색",
    crossSession: "세션 간 기억",
    crossSessionDesc: "에이전트의 메모를 색인하여, 팀이 정확한 단어뿐 아니라 의미로도 검색할 수 있습니다.",
    kg: "지식 그래프",
    kgTitle: "기업 지식 베이스",
    kgDesc: "문서, 이미지, PDF를 추가하세요. 에이전트가 필요할 때 kg 도구로 조회합니다.",
    adding: "추가 중…",
    addFiles: "파일 추가…",
    docCount: "문서 {{count}}개 색인됨",
    docCountPlural: "문서 {{count}}개 색인됨",
    modelDesc: "빠름은 영어를 지원합니다. 다국어는 모든 언어를 지원하며 더 큰 모델을 다운로드합니다.",
    folder: "메모리 폴더",
    noFolder: "에이전트가 처음 메모를 작성할 때 생성됩니다.",
    reveal: "폴더에서 보기",
    codex: {
      title: "검색에 Codex 기억 포함",
      desc: "Codex 에이전트가 스스로 기억한 내용을 검색에 복사해 다른 에이전트가 찾을 수 있게 합니다. 기억만 복사하고 세션이나 로그는 복사하지 않습니다. 켜기 전까지는 꺼져 있습니다. Codex 기억에는 사람이나 고객의 정보가 들어 있을 수 있습니다.",
      on: "검색에 복사됨",
      off: "복사 안 함"
    }
  },
  connections: {
    responder: {
      heading: "들어오는 메시지에 응답할 에이전트",
      hint: "Slack 요청이나 팀원의 메시지가 이 에이전트에게 전달됩니다. 실행 중이 아니면 {{godName}}이(가) 받습니다.",
      orchestrator: "{{godName}} (권장)",
      temp: "임시 에이전트",
      tempClone: "임시 에이전트, {{name}}의 클론"
    },
    slack: "Slack",
    slackIntegration: "Slack 연동",
    showSlackHelp: "Slack 연결 단계 보기",
    slackDesc: "팀이 Slack 스레드에서 작업을 보내고 같은 스레드에서 답변을 읽습니다. 이 탭 상단에서 다른 에이전트를 고르지 않았다면 {{godName}}이(가) 답합니다.",
    connected: "● 연결됨",
    notConnected: "○ 연결 안 됨",
    signingSecret: "서명 시크릿",
    signingSecretPlaceholder: "Slack 앱 -> Basic Information -> Signing Secret",
    botToken: "봇 토큰",
    channelId: "채널 ID (선택 사항)",
    channelPlaceholder: "C0123... 또는 비워 두면 모든 채널",
    port: "포트",
    proactivePosting: "먼저 게시 (앱에서 시작): 기본값은 끔",
    start: "시작",
    connectedBtn: "연결됨",
    stop: "중지",
    listening: "수신 대기 중",
    stopped: "중지됨",
    requestUrl: "Request URL: Slack Event Subscriptions에 붙여넣으세요",
    lastRequestUrl: "마지막 Request URL: 중지할 때까지 Slack이 재사용합니다",
    slackHint: "Slack 앱에서 Event Subscriptions를 활성화하고, message.channels / message.groups 봇 이벤트를 추가하고, 위의 Request URL을 설정한 다음 워크스페이스에 다시 설치하세요. 터널 URL은 다시 시작할 때마다 바뀌므로 시작을 다시 누른 뒤 다시 붙여넣으세요.",
    webhooks: "웹훅 트리거",
    showWebhookHelp: "웹훅 API 형식 보기",
    webhooksDesc: "호출자마다 엔드포인트가 하나씩 있으며, 각각 고유한 시크릿과 모드를 가집니다. 모두 서버 하나를 공유하므로 웹훅을 더 추가해도 부담이 없습니다.",
    listeningOn: "● 수신 대기 중",
    notListening: "○ 수신 대기 안 함",
    addWebhook: "웹훅 추가",
    webhookWarning: "켠 웹훅은 모두 시크릿을 가진 누구나 게시할 수 있는 공개 엔드포인트입니다. 새 웹훅은 꺼진 상태로 추가됩니다.",
    noWebhooks: "아직 웹훅이 없습니다. 웹훅을 추가하면 도구가 작업을 넘길 수 있는 URL이 생깁니다.",
    namePlaceholder: "호출하는 곳은?",
    sure: "확실합니까?",
    url: "URL",
    endpointPlaceholder: "웹훅 서버가 수신 대기를 시작하면 생성됩니다",
    secret: "시크릿",
    rotate: "교체",
    mode: "모드",
    webhooksHint: "호출자는 x-md-webhook-secret 헤더에 시크릿을 넣어 웹훅 URL로 POST 요청을 보냅니다. 각 웹훅은 자체 JSON 스키마로 본문을 검사합니다. 스키마는 {{godName}}의 커맨드 센터에 있는 트리거 탭에서 편집하며, 수신된 모든 항목의 기록도 그곳에 있습니다.",
    slackWay: {
      heading: "Slack이 오피스에 연결되는 방식",
      laptop: "한 번에 하나만 사용합니다. 어느 방식이든 오피스가 열려 있고 노트북이 깨어 있어야 합니다.",
      polling: {
        label: "메시지 확인",
        hint: "권장. 토큰 하나, 공개 URL 불필요. 중단된 동안의 메시지도 따라잡습니다.",
        foot: "오피스가 일정 간격으로 Slack에 새 메시지를 요청합니다. 노트북이 잠자기 상태일 때 도착한 메시지는 다음 확인 때 가져옵니다."
      },
      help: {
        polling: "메시지 확인 방식으로 Slack 연결\n\n1. api.slack.com/apps › Create New App › From scratch. 이름을 Munder Difflin으로 정하고 워크스페이스를 선택하세요.\n2. OAuth & Permissions › Bot Token Scopes: channels:history, groups:history, chat:write, files:read를 추가하세요. Install to workspace를 누르세요.\n3. Bot User OAuth Token(xoxb)을 여기의 봇 토큰 필드에, 채널 ID를 채널에 복사하세요.\n4. 봇을 해당 채널에 초대하세요: /invite @MunderDifflin\n5. 연결 테스트를 누른 다음 켜기를 누르세요. Event Subscriptions와 Request URL은 필요 없습니다.",
        socket: "연결 유지 방식으로 Slack 연결\n\n1. api.slack.com/apps › Create New App › From scratch. 이름을 Munder Difflin으로 정하고 워크스페이스를 선택하세요.\n2. OAuth & Permissions › Bot Token Scopes: channels:history, groups:history, chat:write, files:read를 추가하세요. Install to workspace를 누르고 Bot User OAuth Token(xoxb)을 여기의 봇 토큰에 복사하세요.\n3. Socket Mode › Enable Socket Mode. Basic Information › App Level Tokens › Generate, 범위는 connections:write. 토큰(xapp)을 여기의 앱 토큰에 복사하세요.\n4. Event Subscriptions › Enable Events › Subscribe to bot events: message.channels와 message.groups를 추가하세요. Request URL은 필요 없습니다. 저장하고, Slack이 요청하면 다시 설치하세요.\n5. 봇을 채널에 초대하세요(/invite @MunderDifflin). 채널 ID를 채널에 넣고 연결 테스트를 누른 다음 켜기를 누르세요.",
        webhook: "Slack이 오피스를 호출하는 방식으로 Slack 연결\n\n1. api.slack.com/apps › Create New App › From scratch. 이름을 Munder Difflin으로 정하고 워크스페이스를 선택하세요.\n2. Basic Information › Signing Secret: 이 값을 여기의 서명 시크릿 필드에 복사하세요.\n3. OAuth & Permissions › Bot Token Scopes: chat:write, channels:history, groups:history를 추가하세요. Install to workspace를 누른 다음 Bot User OAuth Token(xoxb)을 여기의 봇 토큰 필드에 복사하세요.\n4. 아래의 시작을 눌러 웹훅을 실행하고 Request URL을 받으세요.\n5. Event Subscriptions › Enable Events › Request URL: 여기의 Request URL을 붙여넣고 Slack에 초록색 확인 표시가 뜰 때까지 기다리세요.\n6. Event Subscriptions › Subscribe to bot events: message.channels와 message.groups를 추가하세요.\n7. Event Subscriptions › Subscribe to events on behalf of users(Slack이 요청하면 먼저 해당하는 사용자 토큰 범위 channels:history와 groups:history를 추가하세요): message.channels와 message.groups를 추가하세요.\n8. Save Changes를 누르고, Slack이 요청하면 다시 설치한 다음 봇을 채널에 초대하세요: /invite @MunderDifflin\n\nRequest URL은 시작할 때마다 바뀌므로 다시 시작한 뒤에는 다시 붙여넣으세요."
      },
      socket: {
        label: "연결 유지",
        hint: "즉시 수신. 토큰 두 개, 공개 URL 불필요. 따라잡기 확인으로 중단된 동안의 메시지를 받습니다.",
        foot: "오피스가 Slack과의 연결을 열어 두고 모든 메시지를 바로 받습니다. 노트북이 잠자는 동안에는 아무것도 도착하지 않으며, 따라잡기 확인이 나중에 이를 가져옵니다."
      },
      webhook: {
        label: "Slack이 오피스를 호출",
        hint: "고급. 서명 시크릿, 포트, 터널이 필요합니다. 중단된 동안의 메시지는 유실됩니다."
      },
      botTokenHint: "Slack 앱 › OAuth & Permissions › Bot User OAuth Token",
      appToken: "앱 토큰",
      appTokenHint: "Slack 앱 › Basic Information › App Level Tokens, 범위 connections:write",
      checkEvery: "확인 간격",
      checkEveryHint: "오피스가 Slack에 새 메시지를 요청하는 빈도",
      catchupEvery: "따라잡기 간격",
      catchupEveryHint: "연결이 끊긴 동안 도착한 메시지를 가져옵니다",
      tempCwd: "임시 에이전트 작업 폴더",
      tempCwdPlaceholder: "가장 최근 에이전트의 폴더",
      tempCwdHint: "Slack 요청마다 임시 에이전트가 여는 폴더입니다.",
      choose: "선택",
      turnOn: "켜기",
      turnOff: "끄기",
      onBtn: "켬",
      saved: "저장됨",
      on: "켬",
      startFailed: "시작 실패",
      tunnelMissing: "시작됐지만 터널을 사용할 수 없음",
      stoppedForSwitch: "중지됨. 새 방식을 쓰려면 켜기를 누르세요",
      notYet: "아직 없음",
      secondsAgo: "{{n}}초 전",
      minutesAgo: "{{n}}분 전",
      inSeconds: "{{n}}초 후",
      inMinutes: "{{n}}분 후",
      off: "끔",
      everySeconds: "{{n}}초",
      everyMinute: "1분",
      everyMinutes: "{{n}}분",
      everyHour: "1시간",
      status: {
        polling: "@{{bot}}(으)로 {{team}} 확인 중, 마지막 확인 {{ago}}, 다음 {{next}}",
        socket: "@{{bot}}(으)로 {{team}}에 연결됨, 소켓 갱신 {{ago}}",
        catchup: "마지막 따라잡기 {{ago}}",
        reconnecting: "Slack에 다시 연결하는 중"
      }
    },
    proactive: {
      label: "Slack에 먼저 게시",
      offHint: "끔. 오피스는 누군가 이미 시작한 스레드 안에서만 답합니다.",
      onHint: '켬. 오피스가 먼저 게시할 수도 있으며, 요청이 도착하는 즉시 짧은 "확인했습니다"를 보냅니다.',
      what: "Slack에서 보낸 작업에 대한 답장에는 영향을 주지 않습니다. 답장은 항상 원래 스레드로 돌아갑니다."
    },
    diag: {
      test: "연결 테스트",
      testing: "테스트 중…",
      noToken: "위에 봇 토큰을 붙여넣은 다음 연결 테스트를 누르세요. 토큰을 확인하고 채널을 찾으며, 아무것도 저장하지 않습니다.",
      missing: "아직 필요한 항목: {{fields}}.",
      authFail: "Slack이 토큰을 거부했습니다: {{error}}",
      ok: "@{{bot}}(으)로 {{team}}에 연결되었습니다.",
      socketOk: "소켓이 열립니다.",
      socketFail: "소켓이 열리지 않았습니다: {{error}}"
    },
    channelPick: {
      label: "채널",
      one: "#{{name}} 채널을 사용합니다. 봇이 들어가 있는 유일한 채널입니다.",
      choose: "봇이 채널 {{n}}개에 들어가 있습니다. 지켜볼 채널을 고르세요:",
      none: "봇이 아직 어떤 채널에도 없습니다. Slack에서 지켜볼 채널에 /invite @{{bot}} 명령을 실행한 다음 연결 테스트를 다시 누르세요.",
      needScope: "이 앱은 채널 목록을 가져올 수 없어 ID를 직접 입력해야 합니다. Slack 앱에 channels:read와 groups:read 범위를 추가하고 다시 설치하면 자동으로 채워집니다.",
      error: "채널 목록을 가져올 수 없습니다: {{error}}. 대신 ID를 입력하세요.",
      anyChannel: "봇이 들어가 있는 모든 채널. 연결 유지 방식은 각 채널의 메시지를 실시간으로 받으므로 ID가 필요 없습니다.",
      catchupNeedsChannel: "따라잡기 확인도 원하면 채널을 고르세요. 채널이 없으면 노트북이 잠자기 상태일 때 도착한 메시지를 나중에 가져오지 않습니다.",
      manual: "채널 ID",
      manualHint: "위의 선택을 덮어씁니다. 비워 두면 위에서 고른 채널을 사용합니다.",
      privateTag: "비공개"
    },
    advanced: {
      show: "고급",
      hide: "고급",
      hint: "연결 방식, 요청 처리 담당, 시간 간격, 게시 설정."
    },
    saveBtn: "저장",
    scopes: {
      needs: "필요한 범위",
      where: "Slack 앱 › OAuth & Permissions › Bot Token Scopes. 범위를 추가하고 워크스페이스에 다시 설치한 다음 토큰을 붙여넣으세요.",
      appNeeds: "앱 토큰에는 Basic Information › App Level Tokens에서 설정하는 {{scope}} 범위가 필요합니다.",
      allGranted: "이 토큰에는 필요한 범위가 모두 있습니다.",
      missing: "이 토큰에 {{scopes}} 범위가 없습니다. Slack 앱에서 추가하고 다시 설치한 다음 토큰을 다시 붙여넣으세요.",
      unknown: "Slack이 이 토큰의 범위를 알려 주지 않았으므로 위 목록을 직접 확인하세요."
    },
    boundPort: "포트 {{port}}에서 수신 대기 중입니다.",
    boundPortMoved: "포트 {{from}}이(가) 사용 중이어서 이번 세션은 포트 {{port}}에서 수신 대기합니다. 로컬 호출자는 포트 {{port}}을(를) 사용해야 합니다. 저장된 포트는 바뀌지 않습니다."
  },
  voice: {
    groqKey: "Groq API 키",
    groqPlaceholder: "gsk_... (console.groq.com에서 무료 키 발급)",
    model: "모델",
    fast: "whisper-large-v3-turbo (빠름)",
    accurate: "whisper-large-v3 (정확)",
    freeFlowHint: "받아쓰기 방법은 두 가지입니다. 대기열 작성란의 보내기 위에 있는 마이크 버튼을 클릭하거나(클릭하면 녹음, 다시 클릭하면 전사), 에이전트 터미널을 보는 중에 Option(⌥)을 누른 채 말하고 떼면 전사됩니다. 어느 쪽이든 텍스트는 작성란 초안에 들어가 보내기 전에 검토할 수 있습니다. 처음 녹음할 때 macOS가 마이크 권한을 요청합니다.",
    realtime: "실시간 {{godName}}",
    voiceChat: "{{godName}}와(과) 음성 채팅",
    voiceChatDesc: "오케스트레이터와 실시간으로 대화합니다. {{godName}} 탭에서 켜고, 음성 루프에 사용할 마이크와 스피커는 여기서 선택하세요.",
    openaiKey: "OpenAI API 키 · 음성",
    openaiKeyDesc1: "{{godName}}에게 말하는 기능은 OpenAI Realtime API로 작동합니다. {{model}}에 실시간으로 연결해 음성을 주고받습니다. 에이전트가 사용하는 Claude 구독과는 다른 서비스이므로 별도의 OpenAI API 키가 필요합니다.",
    openaiKeyDesc2: "아래에 한 번만 붙여 넣으세요. 이 컴퓨터에 암호화되어 저장되며 다시 표시되지 않습니다. 각 음성 세션은 이 키로 수명이 짧은 자체 토큰을 발급하며, 키 자체는 컴퓨터 밖으로 나가지 않습니다. 에이전트 및 모델에 있는 OpenAI 키와 같은 키이므로 둘 중 한 곳에서만 설정하면 됩니다.",
    keyPlaceholderSaved: "키 저장됨: 바꾸려면 새 키를 붙여 넣으세요",
    save: "저장",
    keySaved: "키가 저장되었습니다. Talk 준비가 끝났습니다. {{godName}}의 카드에서 시작하세요.",
    noKey: "아직 키가 없습니다. 키를 저장할 때까지 Talk는 사용할 수 없습니다.",
    keySavedNote: "키가 저장되었습니다. Talk 준비가 끝났습니다.",
    couldNotSave: "키를 저장할 수 없습니다.",
    idleDisconnect: "유휴 시 자동 연결 해제",
    "30s": "30초",
    "1m": "1분",
    "2m": "2분",
    "3m": "3분",
    "5m": "5분",
    "10m": "10분",
    never: "끄기 (안 함)",
    idleDisconnectDesc: "대화가 없을 때 음성 세션이 자동으로 닫히기 전까지 열려 있는 시간입니다. 이 기능을 꺼도 지출 한도가 통제를 벗어난 세션을 멈춥니다.",
    title: "오케스트레이터 음성"
  },
  saved: "저장됨",
  saving: "저장 중…",
  unsavedChanges: "저장되지 않은 변경 사항",
  unsavedWarning: "저장하지 않은 설정이 있습니다. 그래도 닫고 변경 내용을 버리시겠습니까?",
  worktrees: {
    title: "워크트리",
    refresh: "새로 고침",
    desc: "격리된 에이전트와 임시 에이전트는 모두 프로젝트의 자체 사본에서 작업합니다. 앱은 작업이 반영된 사본을 삭제하고, 충돌한 에이전트가 저장하지 않은 작업을 남긴 사본은 유지합니다. 나머지는 삭제할 때까지 여기에 남아 디스크 공간을 차지합니다.",
    loading: "디스크 확인 중",
    empty: "디스크에 워크트리가 없습니다.",
    totalOne: "폴더 1개",
    totalMany: "폴더 {{count}}개",
    totalSize: "총 {{size}}",
    totalSoFar: "지금까지 {{size}}, {{count}}개 중 {{done}}개 측정됨",
    measuring: "측정 중",
    checking: "내용 확인 중",
    detached: "브랜치 없음",
    ageToday: "오늘 생성",
    ageOne: "1일 전 생성",
    ageMany: "{{count}}일 전 생성",
    live: "여기서 에이전트 실행 중",
    liveHint: "이 폴더에서 에이전트가 실행 중입니다. 먼저 에이전트를 중지하세요.",
    notWorktree: "어떤 프로젝트의 워크트리도 아닙니다. 필요 없으면 직접 삭제하세요.",
    notWorktreeHint: "앱은 git에 되돌려 줄 수 있는 워크트리만 삭제합니다.",
    clean: "저장 안 된 항목 없음",
    unknown: "내용을 읽을 수 없음",
    uncommittedOne: "커밋되지 않은 파일 1개",
    uncommittedMany: "커밋되지 않은 파일 {{count}}개",
    notInBaseOne: "{{base}}에 없는 커밋 1개",
    notInBaseMany: "{{base}}에 없는 커밋 {{count}}개",
    onlyHereOne: "다른 브랜치에 없는 커밋 1개",
    onlyHereMany: "다른 브랜치에 없는 커밋 {{count}}개",
    "delete": "삭제",
    deleting: "삭제 중",
    deleteFolder: "폴더 삭제",
    deleteAnyway: "그래도 삭제",
    keep: "유지",
    confirmClean: "이 폴더에 저장되지 않은 항목이 없습니다. 삭제하시겠습니까?",
    confirmUnread: "앱이 아직 이 폴더를 다 읽지 못했습니다. 작업 내용이 있으면 다시 묻습니다.",
    confirmUnknown: "앱이 이 폴더의 내용을 읽을 수 없습니다. 커밋되지 않은 내용은 영구히 사라집니다.",
    loseOne: "커밋되지 않은 파일 1개가 영구히 사라집니다.",
    loseMany: "커밋되지 않은 파일 {{count}}개가 영구히 사라집니다.",
    keepOne: "병합되지 않은 커밋 1개는 {{branch}} 브랜치에 남습니다. 폴더만 삭제됩니다.",
    keepMany: "병합되지 않은 커밋 {{count}}개는 {{branch}} 브랜치에 남습니다. 폴더만 삭제됩니다.",
    refused: {
      gitFailed: "Git이 삭제를 거부했습니다: {{error}}",
      notOurs: "앱이 삭제할 수 있는 폴더가 아닙니다."
    }
  },
  transcribe: {
    title: "이 컴퓨터에서 받아쓰기와 회의",
    blurb: "입력창에서 눌러서 말하기, Stapler를 클릭해 회의 시작, 그리고 모든 앱에 받아쓰기. 텍스트는 이 컴퓨터에서 만들어지며, Groq 엔진을 선택하지 않는 한 아무것도 컴퓨터 밖으로 나가지 않습니다.",
    dictationUses: "받아쓰기에 사용",
    meetingsUse: "회의에 사용",
    engine: "엔진",
    engineAuto: "자동 (권장)",
    engineApple: "Apple, 기기 내",
    engineWhisper: "Whisper, 내장",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq (클라우드, 키 필요)",
    engineNone: "아직 없음",
    needsMac26: "macOS 26 필요",
    needsMoonshine: "아래에서 다운로드",
    needsGroqKey: "아래에 키 추가",
    engineHint: "자동을 선택하면 받아쓰기에 Moonshine Medium을 다운로드한 경우 이를 사용하고, 그다음은 이 컴퓨터에 있는 가장 좋은 모델의 Whisper, 그다음은 키를 추가한 경우 Groq 순으로 사용합니다. 회의에는 Whisper를 사용합니다. 모두 없으면 받아쓰기가 꺼집니다. Apple 엔진은 직접 선택할 때만 사용합니다.",
    model: "모델",
    modelBase: "Base (내장)",
    modelBaseDesc: "60 MB, 앱에 포함. 깨끗한 받아쓰기에서 단어의 약 97%를 정확히 인식하며, 0.5초 이내에 텍스트가 나옵니다.",
    modelSmall: "Small (다운로드)",
    modelSmallDesc: "190 MB. 단어의 약 99%를 정확히 인식하며, 1초 이내에 텍스트가 나옵니다.",
    modelTurbo: "Large v3 Turbo (다운로드)",
    modelTurboDesc: "574 MB. 단어의 약 99%를 정확히 인식합니다. 더 느림: M1 Mac에서 키를 놓은 뒤 텍스트가 나오기까지 약 2초, 실행 중 약 750 MB의 메모리를 사용합니다.",
    modelMoonshine: "Moonshine Medium (다운로드)",
    modelMoonshineDesc: "269 MB. 영어 전용, 받아쓰기용. 빠름: M1 Mac에서 6초 길이의 문장이 키를 놓은 뒤 약 1초 만에 텍스트로 나오며, 실행 중 약 900 MB의 메모리를 사용합니다. 사용자 단어는 핵심 용어로 전달됩니다.",
    inUse: "사용 중",
    use: "사용",
    download: "다운로드",
    downloading: "다운로드 중",
    downloadingPct: "다운로드 중, {{pct}}%",
    downloadFailed: "다운로드 실패: {{error}}",
    downloadCancel: "취소",
    downloadNotFound: "이 모델은 아직 다운로드 서버에 없습니다. 이 컴퓨터에는 문제가 없습니다. 다음 업데이트 후에 다시 시도하세요.",
    downloadNetwork: "다운로드 서버에 연결할 수 없습니다. 연결을 확인하고 다시 시도하세요.",
    downloadStalled: "서버가 30초 동안 데이터를 보내지 않아 다운로드가 중지되었습니다. 다운로드를 누르면 중지된 지점부터 이어서 받습니다.",
    downloadCancelled: "다운로드가 취소되었습니다. 다운로드를 누르면 중지된 지점부터 이어서 받습니다.",
    downloadDiskFull: "디스크가 가득 찼습니다. 약 {{size}} MB를 확보한 뒤 다시 시도하세요.",
    downloadNoPermission: "앱에 모델 폴더 쓰기 권한이 없습니다: {{folder}}",
    downloadChecksum: "받은 파일이 예상한 모델이 아니어서 삭제했습니다. 다시 시도하세요.",
    downloadShort: "파일을 모두 받기 전에 다운로드가 끝났습니다. 다운로드를 누르면 중지된 지점부터 이어서 받습니다.",
    downloadBusy: "다른 모델을 다운로드하는 중입니다. 완료될 때까지 기다리거나 먼저 취소하세요.",
    anyApp: "모든 앱에서 받아쓰기",
    anyAppDesc: "아무 앱에서나 키를 누른 채 말하고 놓으세요. 커서 위치에 텍스트가 입력됩니다. 마이크와 손쉬운 사용 권한이 필요합니다.",
    anyAppReasonWayland: "이번 릴리스에서 Linux의 모든 앱 받아쓰기는 X11이 필요합니다. 현재 세션은 Wayland입니다.",
    anyAppReasonNoHelper: "이 플랫폼용 키 헬퍼가 이 빌드에 포함되어 있지 않습니다.",
    anyAppReasonFloor: "모든 앱에서 받아쓰기는 메인 플로어에서 활성화됩니다.",
    anyAppEngineFile: "여기서는 {{engine}}을(를) 사용합니다. 키를 놓은 뒤에 텍스트가 입력됩니다.",
    pushToTalkKey: "눌러서 말하기 키",
    pushToTalkHint: "아무 앱에서나 말하는 동안 누르고 있으세요. Option만 누르면 약 0.3초 뒤에 시작되므로 Option 단축키는 그대로 작동합니다.",
    permMic: "마이크",
    permAccessibility: "손쉬운 사용",
    granted: "허용됨",
    notGranted: "허용 안 됨",
    allow: "허용",
    openSystemSettings: "시스템 설정 열기",
    meetingSystemAudio: "통화 상대방 소리도 녹음",
    meetingSystemAudioDesc: "회의에서 마이크와 함께 컴퓨터에서 재생되는 소리도 녹음하며, 전사에는 나와 상대방으로 표시됩니다. 끄면 이전처럼 마이크만 녹음합니다.",
    sysAudioScreen: "화면 기록",
    sysAudioMacTooOld: "macOS 13 이상이 필요합니다. 이 Mac에서는 마이크만 녹음합니다.",
    sysAudioNoHelper: "이 빌드에 캡처 헬퍼가 없습니다. 회의는 마이크만 녹음합니다.",
    sysAudioWindowsReady: "준비됨: Windows가 재생 중인 소리를 앱에 전달하므로 허용할 권한이 없습니다.",
    sysAudioMonitorFound: "모니터 소스 찾음: {{name}}",
    sysAudioNoMonitor: "이 컴퓨터에 시스템 오디오 소스가 없습니다. PulseAudio 또는 PipeWire가 출력 모니터를 제공하지 않습니다. X11인지 Wayland인지는 상관없습니다.",
    sysAudioUnavailable: "이 플랫폼에서는 사용할 수 없습니다. 회의는 마이크만 녹음합니다.",
    meetingKey: "회의 시작 또는 중지",
    meetingKeyHint: "이 컴퓨터 어디서나 한 번 누르면 Stapler 회의가 시작되고, 다시 누르면 중지됩니다.",
    meetingKeyArmed: "활성화됨: {{key}}",
    meetingKeyFloor: "메인 플로어에서 활성화되었습니다.",
    meetingKeyNoHelper: "이 빌드에 키 헬퍼가 없어 여기서는 단축키가 작동하지 않습니다.",
    meetingKeyOldHelper: "이 빌드의 키 헬퍼가 너무 오래되어 단축키를 쓸 수 없습니다. 다시 빌드하세요.",
    meetingKeyBad: "단축키가 아닙니다. 보조 키와 다른 키 하나, 또는 F 키 단독이어야 합니다.",
    meetingKeyRefused: "{{os}}에서 {{key}} 사용을 거부했습니다. 다른 앱이 이미 사용 중인 단축키입니다. 다른 키를 선택하세요.",
    meetingKeyFailed: "키 헬퍼가 시작되지 않았습니다: {{detail}}",
    meetingKeySame: "{{key}} 키는 눌러서 말하기 키입니다. 다른 키를 선택하세요.",
    meetingKeyWayland: "이번 릴리스에서 Linux의 전역 단축키는 X11이 필요합니다. 현재 Wayland 세션이므로 단축키가 작동하지 않습니다. 퍽을 클릭하면 회의를 시작할 수 있습니다.",
    captureKey: "Stapler로 스크린샷 찍기",
    captureKeyHint: "어디서나 한 번 누르면 퍽과 함께 캡처 상자가 열리고, 다시 누르면 스크린샷이 찍혀 카드에 추가됩니다. 한 번 보낼 때 최대 8장.",
    chordCustom: "사용자 지정: {{chord}}",
    chordDefault: "(기본값)",
    captureKeyNeedsHelper: "이 플랫폼에서 {{key}} 키는 다음 키 헬퍼 빌드가 필요합니다. 그때까지는 단축키가 작동하지 않습니다. 퍽의 스크린샷 버튼은 작동합니다.",
    captureKeyMeeting: "{{key}} 키는 회의를 시작하고 중지합니다. 다른 키를 선택하세요.",
    captureKeyWayland: "이번 릴리스에서 Linux의 전역 단축키는 X11이 필요합니다. 현재 Wayland 세션이므로 단축키가 작동하지 않습니다. 퍽의 스크린샷 버튼은 계속 작동합니다.",
    testPaste: "붙여넣기 테스트",
    vocabulary: "기본 제공 어휘",
    vocabularyDesc: "기술 분야에서 자주 쓰는 이름 {{count}}개가 들어 있어 Anthropic, Kubernetes, ARR 같은 단어가 올바른 철자로 입력됩니다.",
    customWords: "내 단어",
    customWordsPlaceholder: "한 줄에 하나씩: 회사, 제품, 사람 이름, 자주 쓰는 약어",
    wordsCount: "단어 {{total}}개가 엔진에 전달됩니다 (내 단어 {{custom}}개). Whisper는 처음 {{whisper}}개만 사용하고, Apple 엔진은 모두 사용합니다.",
    saved: "저장됨",
    chordHold: "{{key}}만 누르고 있기   {{words}}",
    dictationSounds: "시작 및 중지 소리",
    dictationSoundsDesc: "받아쓰기가 듣기 시작할 때와 멈출 때 부드러운 소리가 납니다.",
    groqTitle: "받아쓰기용 GROQ API",
    dictationSwitch: "받아쓰기",
    dictationSwitchDesc: "끄면 어디서도 받아쓰기를 할 수 없습니다. 키 누르기, 마이크 버튼, Stapler의 메시지 녹음은 작동하지 않습니다. 회의와 스크린샷은 계속 작동합니다.",
    nothingCanTranscribe: "이 컴퓨터에는 음성을 텍스트로 바꿀 수 있는 엔진이 없어 받아쓰기가 꺼져 있습니다. 아래에서 모델을 다운로드하거나 Groq 키를 추가하세요.",
    suggestSmall: "더 높은 정확도: 190 MB 모델을 다운로드하세요.",
    suggestClose: "닫기",
    warming: "Whisper를 준비하는 중입니다. 업데이트 후 처음 시작할 때는 1분 정도 걸리고, 이후에는 1초면 됩니다.",
    modelHint: "자동은 이 컴퓨터에서 가장 좋은 모델을 사용합니다. Large v3 Turbo를 다운로드했으면 그 모델을, 아니면 다운로드한 경우 Small을, 그 외에는 Base를 사용합니다. 직접 고르려면 사용을 누르세요.",
    modelMissing: "이 컴퓨터에 없음",
    whisperWith: "Whisper, {{model}}"
  },
  frame: {
    about: "이것은 무엇입니까?",
    aboutField: "{{name}} 정보",
    partlySaved: "변경 사항 하나를 제외하고 저장되었습니다: {{error}}",
    onSave: "저장을 누르면 저장됩니다.",
    done: "완료"
  },
  accounts: {
    cancel: "취소",
    title: "내 계정",
    summary_one: "{{n}}개 연결됨",
    summary_other: "{{n}}개 연결됨",
    intro: "다른 서비스에 있는 내 계정입니다. 브라우저에서 해당 서비스 페이지에 로그인하며, 에이전트는 비밀번호를 절대 볼 수 없습니다.",
    info: "로그인 정보는 이 컴퓨터가 아닌 미국에 있는 서비스인 Nango에 보관됩니다. 에이전트는 앱을 통해 잠시 동안만 접근 권한을 받으며, 로그인 정보 자체는 볼 수 없습니다.",
    browser: "에이전트는 사용자를 대신해 웹사이트에 로그인할 수 없습니다. 대신 계정을 연결하세요.",
    provider: {
      calendar: "캘린더의 일정을 읽고, 추가하고, 변경하고, 삭제합니다.",
      drive: "에이전트가 만든 파일을 읽고, 변경하고, 삭제합니다. 다른 파일은 볼 수 없습니다.",
      gmailName: "Gmail",
      gmail: "Gmail 주소로 메일을 보냅니다. 에이전트는 메일을 읽을 수 없습니다."
    },
    row: {
      connected: "{{when}} 연결됨 · 사용: {{names}}",
      unused: "{{when}} 연결됨 · 아직 사용하는 에이전트 없음",
      connectedOnly: "{{when}} 연결됨",
      connectedAfter: "{{when}} 연결됨 · 사용: {{names}}",
      unusedAfter: "{{when}} 연결됨 · 아직 사용하는 에이전트 없음",
      connectedOnlyAfter: "{{when}} 연결됨"
    },
    chip: {
      connected: "연결됨",
      reconnect: "다시 연결",
      paused: "일시 중지됨",
      notConnected: "연결 안 됨",
      opening: "여는 중",
      waiting: "대기 중",
      disconnecting: "연결 해제 중",
      later: "나중에"
    },
    connectBtn: "연결",
    disconnectBtn: "연결 해제",
    reconnectBtn: "다시 연결",
    openAgain: "페이지 다시 열기",
    tryAgain: "다시 시도",
    seePro: "Pro 보기",
    waiting: "브라우저에서 마무리하세요. 돌아오면 이 행이 업데이트됩니다.",
    connectedToast: "{{provider}} 연결이 완료되었습니다. 사용할 에이전트에서 켜세요.",
    expired: "로그인 페이지 시간이 만료되었습니다. 연결을 눌러 새 페이지를 받으세요.",
    startFailedTitle: "연결을 시작할 수 없습니다.",
    startFailed: "잠시 후 다시 시도하세요.",
    broken: "Google에서 더 이상 이 연결을 허용하지 않습니다. 다시 연결할 때까지 {{names}}에게는 작동하지 않습니다.",
    brokenNoAgent: "Google에서 더 이상 이 연결을 허용하지 않습니다. 다시 연결할 때까지 어떤 에이전트에도 작동하지 않습니다.",
    fullTitle: "현재 연결이 가득 찼습니다.",
    full: "지금은 새 연결을 추가할 수 없습니다. 기존 연결은 계속 작동합니다. 나중에 다시 시도하세요.",
    offlineTitle: "오프라인.",
    offline: "이 컴퓨터가 오프라인입니다. {{time}} 기준으로 표시됩니다. 다시 온라인이 되면 연결하세요.",
    offlineNoList: "이 컴퓨터가 오프라인입니다. 다시 온라인이 되면 연결하세요.",
    loadFailedTitle: "연결을 불러올 수 없습니다.",
    loadFailed: "연결에는 영향이 없습니다. 연결을 사용하는 에이전트는 계속 작동합니다.",
    pausedTitle: "연결이 일시 중지되었습니다.",
    paused: "연결은 Pro에 포함된 기능인데 Pro가 종료되었습니다. 지금은 작동하지 않습니다. 30일 안에 Pro를 다시 이용하면 유지되며, 그 이후에는 삭제됩니다.",
    disconnect: {
      title: "{{provider}} 연결을 해제하시겠습니까?",
      stops: "{{names}}의 {{provider}} 연결이 작동을 멈춥니다.",
      stopsAll: "이 Mac과 Cloud Office의 모든 에이전트에서 {{provider}} 연결이 작동을 멈춥니다.",
      deleted: "계정에 대한 접근 권한이 삭제됩니다. 언제든지 다시 연결할 수 있습니다.",
      deletedWith: "{{account}}에 대한 접근 권한이 삭제됩니다. 언제든지 다시 연결할 수 있습니다."
    },
    disconnectedToast: "{{provider}} 연결이 해제되었습니다.",
    notDisconnectedTitle: "연결이 해제되지 않았습니다.",
    notDisconnected: "{{provider}}에 아직 연결되어 있습니다. 다시 시도하세요.",
    free: "연결은 Pro에 포함됩니다.",
    confirm: {
      title: "이 컴퓨터 확인",
      making: "코드를 만드는 중입니다.",
      body: "계정을 연결하려면 {{console}}에서 이 컴퓨터를 확인하세요. 그곳에 이 코드를 입력하세요:",
      bodyOpen: "열린 페이지에 이 코드를 입력하세요:",
      goodFor: "10분 동안 유효합니다.",
      shows: "페이지에 이 컴퓨터는 {{computer}}, 키는 {{eight}}(으)로 표시됩니다.",
      showsKeyOnly: "페이지에 이 컴퓨터의 키가 {{eight}}(으)로 표시됩니다.",
      open: "페이지 열기",
      openAgain: "페이지 다시 열기",
      waiting: "페이지에서 확인하기를 기다리는 중입니다.",
      ranOut: "코드가 10분이 지나 만료되었습니다.",
      refused: "페이지에서 이 컴퓨터를 확인하지 않았습니다. 변경된 것은 없습니다.",
      crowded: "이 컴퓨터에 대한 다른 요청과 충돌했습니다.",
      notConfirmed: "확인되지 않았습니다.",
      noCode: "아직 코드가 없습니다.",
      elsewhere: "이 앱의 다른 창에서 이미 코드가 기다리고 있습니다. 그 창에서 마무리하거나, 창을 닫고 다시 시도하세요.",
      unreachable: "{{console}}에 연결할 수 없어 코드를 만들지 못했습니다. 인터넷 연결을 확인하고 다시 시도하세요.",
      unknownLicence: "{{console}}에서 이 컴퓨터의 라이선스를 인식하지 못해 코드를 만들지 못했습니다. 계정에 등록된 라이선스인지 확인한 뒤 다시 시도하세요.",
      otherComputer: "{{console}}에서 라이선스가 다른 컴퓨터에 연결되어 있어 여기서 코드를 만들지 못했습니다. {{console}}에서 라이선스를 이 컴퓨터로 옮긴 뒤 다시 시도하세요.",
      turnedDown: "{{console}}에서 응답했지만 이 컴퓨터용 코드를 만들지 않았습니다. 몇 분 후 다시 시도하세요. 다시 발생하면 support@harnessmd.com으로 문의하세요.",
      openFailed: "페이지가 열리지 않았습니다. 다시 시도하세요.",
      startAgain: "다시 시작",
      done: "이 컴퓨터가 {{console}}에서 확인되었습니다."
    },
    key: {
      unreadableTitle: "이 컴퓨터의 연결 키를 읽을 수 없습니다.",
      unreadable: "연결은 삭제되지 않았습니다. 컴퓨터에서 Munder Difflin의 키체인 사용 허용을 요청했다면 허용한 뒤 다시 시도하세요.",
      startOver: "이 컴퓨터에서 처음부터 다시 시작",
      startOverHint: "이 컴퓨터용 새 키를 만듭니다. {{console}}에서 키를 확인해야 하며, 먼저 라이선스를 옮겨야 할 수도 있습니다.",
      askTitle: "이 컴퓨터에서 처음부터 다시 시작하시겠습니까?",
      ask: "이 컴퓨터용 새 연결 키를 만듭니다. 연결은 삭제되지 않습니다. 새 키는 {{console}}에서 확인해야 하며, 키가 승인되기 전에 라이선스를 옮겨야 할 수도 있습니다.",
      startingOverWord: "이 컴퓨터용 새 키를 만드는 중입니다.",
      startingOver: "잠시 걸릴 수 있습니다.",
      startOverYes: "다시 시작"
    },
    unavailable: {
      word: "계정을 사용할 수 없음",
      text: "지금 계정 서비스가 응답하지 않습니다. 이 컴퓨터는 여전히 확인된 상태이며, 연결은 계속 작동합니다.",
      textUnknown: "지금 계정 서비스가 응답하지 않아 계정 목록을 표시할 수 없습니다. 연결은 계속 작동합니다.",
      stillWord: "아직 사용할 수 없음",
      still: "{{time}}에 다시 시도했습니다. 계정 서비스가 아직 응답하지 않습니다."
    },
    trying: "다시 시도 중",
    triedAt: "{{time}}에 다시 시도했습니다."
  },
  conn: {
    answeredBy: "응답 담당",
    appliesOnSave: "저장을 누르면 적용됩니다.",
    state: {
      connected: "연결됨",
      needs: "{{fields}} 필요",
      notConnected: "연결 안 됨",
      off: "꺼짐",
      on: "켜짐",
      listening: "수신 중",
      notListening: "수신 안 함"
    },
    slack: {
      title: "Slack",
      info: "Slack 채널의 메시지는 아래에서 선택한 에이전트에게 전달되며, 답변은 해당 스레드로 돌아갑니다. 에이전트를 선택하지 않으면 {{godName}}이(가) 답합니다.",
      "switch": "Slack 사용",
      field: {
        botToken: "봇 토큰",
        appToken: "앱 토큰",
        channelId: "채널 ID",
        signingSecret: "서명 시크릿"
      },
      botTokenInfo: "xoxb로 시작합니다. Slack app › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "xapp으로 시작합니다. Slack app › Basic Information › App Level Tokens, 범위 connections:write. 이 토큰이 있으면 메시지가 보내지는 즉시 도착합니다.",
      channelInfo: "응답할 채널입니다. 기본값은 모든 채널로, 봇이 들어가 있는 모든 채널입니다. Slack에서 채널에 봇을 추가하면 그 채널에서 응답합니다. 일부 채널에서만 응답하려면 모든 채널을 선택 해제하고 원하는 채널을 선택하세요. 연결 테스트를 누르면 채널 목록이 표시됩니다. 봇에게 보낸 다이렉트 메시지에는 항상 응답합니다.",
      signingSecretInfo: "Slack app › Basic Information › Signing Secret. Slack은 이 Mac으로 보내는 모든 호출에 이 값으로 서명합니다.",
      anyChannel: "봇이 들어가 있는 모든 채널",
      allChannels: "모든 채널",
      pickChannels: "채널을 하나 이상 선택하세요",
      channelsCount: "채널 {{n}}개",
      listChannels: "연결 테스트를 눌러 봇의 채널 목록을 보거나, ID를 쉼표로 구분해 입력하세요.",
      noneMeansAll: "아무것도 선택하지 않으면 봇이 들어가 있는 모든 채널에서 응답합니다.",
      answeredByInfo: "Slack 요청을 처리할 대상입니다. 팀원의 메시지도 같은 에이전트에게 전달됩니다. 그 에이전트가 중지되어 있으면 {{godName}}이(가) 답합니다.",
      way: {
        socket: "실시간: 메시지가 보내지는 즉시 도착합니다.",
        polling: "1분마다 채널을 확인합니다. 실시간으로 받으려면 앱 토큰을 추가하세요.",
        webhook: "Slack이 이 Mac의 공개 주소를 호출합니다."
      },
      howTo: "이 값을 얻는 방법",
      steps: '가장 빠른 방법: 매니페스트로 앱을 만드세요.\n1. 위의 매니페스트 복사를 누르세요.\n2. api.slack.com/apps › Create New App › From a manifest. 작업 공간을 선택하고 매니페스트를 붙여 넣은 뒤 Next, Create를 누르세요.\n3. Install App › Install to Workspace › Allow. Bot User OAuth Token(xoxb)을 복사해 봇 토큰에 넣으세요.\n4. Basic Information › App Level Tokens › Generate Token and Scopes: connections:write를 추가하고 Generate를 누르세요. 토큰(xapp)을 복사해 앱 토큰에 넣으세요. 주기적으로 확인 방식에는 필요 없습니다.\n5. Slack에서 응답할 각 채널에 /invite @{{handle}} 명령을 입력하세요. 사람들이 봇에게 직접 메시지를 보낼 수도 있습니다. 연결 테스트를 누른 뒤 저장하세요.\n\nSlack에서 단계별 안내가 나오는 경우: "What it can respond to in Slack?"에서 봇 이벤트({{events}})를 추가하세요.\n\n앱을 직접 만든 경우: 봇 범위({{scopes}})가 필요합니다. 자동과 실시간에는 Socket Mode 켜기, Event Subscriptions › Subscribe to bot events 아래의 봇 이벤트({{events}}), 메시지를 허용한 App Home › Messages Tab 켜기도 필요합니다. 변경한 뒤에는 앱을 다시 설치하세요. 주기적으로 확인 방식에는 이벤트가 필요 없습니다.',
      wayLabel: "연결 방식",
      wayInfo: "자동은 앱 토큰이 있으면 실시간으로, 없으면 1분마다 확인합니다. 실시간은 Slack 앱에 봇 이벤트가 있어야 하며, 메시지가 실시간으로 도착하기 전까지는 오피스가 1분마다 확인도 합니다. 아래 필드는 선택한 방식에 따라 달라집니다.",
      wayChoice: {
        auto: "자동",
        socket: "실시간 (소켓 모드)",
        polling: "주기적으로 확인",
        webhook: "Slack이 이 Mac 호출 (웹훅)"
      },
      proactiveShort: "Slack에서 시작되지 않은 업데이트도 게시합니다.",
      copyManifest: "매니페스트 복사",
      manifestCopied: "복사됨",
      manifestInfo: "한 번 붙여 넣기로 Slack 앱의 권한, 이벤트, 다이렉트 메시지를 설정합니다.",
      liveMissing: "Slack이 다음 이벤트를 실시간 연결로 보내지 않습니다: {{events}}. 해당 메시지는 1분마다 하는 확인으로 계속 도착합니다. 바로 받으려면 Slack 앱의 Event Subscriptions › Subscribe to bot events에서 추가한 뒤 앱을 다시 설치하세요.",
      catchupOff: "1분마다 하는 확인이 꺼져 있어 연결이 끊긴 동안 놓친 메시지를 가져오지 못합니다: {{error}}"
    },
    webhook: {
      answeredByInfo: "웹훅에 지정된 에이전트가 없을 때 웹훅 호출을 처리할 대상입니다. 그 에이전트가 중지되어 있으면 {{godName}}이(가) 답합니다.",
      address: "공개 주소",
      addressInfo: "공유 공개 기본 주소입니다. 각 웹훅은 여기에 고유 ID를 붙입니다."
    },
    inbound: {
      title: "수신 연동",
      info: "인터넷의 도구가 호출할 수 있는 인증된 공개 웹훅을 만드세요. 각 웹훅에는 고유한 주소와 시크릿이 있으며, 들어온 내용은 선택한 에이전트에게 전달됩니다.",
      lead: "인터넷의 도구가 호출할 수 있는 인증된 공개 웹훅을 만드세요.",
      defaultAgent: "기본 에이전트",
      add: "새 수신 웹훅 추가",
      samples: "또는 샘플에서 시작:",
      sampleBlank: "빈 항목",
      list: "내 수신 웹훅",
      form: {
        title: "수신 웹훅 추가",
        type: "웹훅 유형",
        typeChoice: {
          custom: "빈 항목 (모든 도구)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "허용하는 요청",
        acceptsInfo: "이 스키마로 검사하는 JSON 본문입니다. message 필드가 있어야 하며, title, kind, from은 선택 사항입니다.",
        acceptsService: {
          github: "GitHub 자체 이벤트 페이로드: 풀 리퀘스트, 이슈, 댓글.",
          linear: "Linear 자체 이벤트 페이로드: 이슈와 댓글.",
          telegram: "Telegram 업데이트 페이로드: 사람들이 봇에게 보내는 메시지."
        },
        badSchema: "스키마가 올바른 JSON이 아닙니다.",
        auth: "인증",
        authChoice: {
          header: "헤더의 시크릿",
          bearer: "Bearer 토큰",
          hmac: "서명된 본문 (HMAC SHA-256)"
        },
        authService: {
          github: "GitHub은 모든 전송에 시크릿으로 서명합니다 (X-Hub-Signature-256). 시크릿은 GitHub에 붙여 넣으세요.",
          linear: "Linear는 모든 전송에 자체 서명 시크릿으로 서명합니다 (Linear-Signature). Linear에서 웹훅을 만든 뒤 여기에 붙여 넣으세요.",
          telegram: "Telegram은 X-Telegram-Bot-Api-Secret-Token에 시크릿을 담아 보냅니다. 저장하면 이 시크릿으로 봇이 등록됩니다."
        },
        goesTo: "전달할 에이전트",
        prompt: "각 이벤트에 추가할 프롬프트",
        afterSave: "저장을 누르면 주소와 시크릿이 목록에 표시됩니다.",
        confirm: "웹훅 추가"
      },
      changedByAgent: "에이전트가 변경했습니다. 다시 불러오세요. 여기서 수정한 웹훅 내용은 저장되지 않았습니다.",
      reload: "다시 불러오기",
      creatingAddress: "주소 만드는 중…",
      addressFailed: "주소를 만들 수 없습니다: {{error}}",
      addressTimedOut: "주소가 아직 나타나지 않았습니다. 인터넷 연결을 확인하고 다시 시도하세요.",
      retry: "다시 시도",
      deleteNamed: "{{name}} 삭제",
      deleteConfirm: "저장 시 삭제",
      deleteOnSave: "저장을 누르면 삭제됩니다.",
      undo: "실행 취소",
      "delete": "삭제",
      keep: "유지"
    }
  },
  integ: {
    howTo: "연결 방법",
    saveFailed: "웹훅을 저장할 수 없습니다.",
    defaultAgent: "기본 에이전트",
    more: "더 보기",
    guardrails: "각 메시지에 안전 규칙 추가",
    enabled: "{{name}} 켜짐",
    receiving: "수신 중",
    paused: "일시 중지됨",
    urlInfo: "이 값을 서비스에 붙여 넣으세요. 공개 주소이지만 시크릿을 가진 호출자만 들어올 수 있습니다.",
    urlAfterSave: "저장 후 표시",
    promptInfo: "여기서 오는 모든 메시지를 에이전트가 어떻게 처리할지 적습니다. 각 메시지와 함께 전송됩니다.",
    field: {
      name: "이름",
      description: "설명",
      prompt: "지침",
      url: "주소",
      secret: "시크릿"
    },
    secretInfo: {
      custom: "호출자가 x-md-webhook-secret 헤더에 담아 보냅니다.",
      github: "GitHub에서 웹훅의 Secret 필드에 붙여 넣으세요.",
      linear: "Linear는 자체 서명 시크릿을 만듭니다. Linear의 웹훅 페이지에서 복사해 여기에 붙여 넣으세요."
    },
    promptPlaceholder: {
      custom: "예: 지원 데스크에서 온 요청입니다. 답변 초안을 작성해 회신하세요.",
      github: "예: 새 풀 리퀘스트를 리뷰하고 발견한 문제를 댓글로 남기세요.",
      linear: "예: 이슈가 에이전트에게 할당되면 작업을 시작하세요.",
      telegram: "예: 제품에 관한 질문에 간단히 답하세요."
    },
    sourceName: {
      custom: "웹훅",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub은 저장소 이벤트(풀 리퀘스트, 이슈, 댓글)를 선택한 에이전트에게 보냅니다.",
      inboundOnly: "이벤트는 에이전트에게 전달됩니다. 아직 답변은 GitHub에 다시 게시되지 않습니다.",
      steps: "1. 연결을 누른 뒤 저장을 누르세요. 주소가 여기에 표시됩니다.\n2. GitHub에서: 저장소 › Settings › Webhooks › Add webhook.\n3. Payload URL: 여기의 주소. Content type: application/json. Secret: 여기의 시크릿.\n4. 원하는 이벤트를 선택한 뒤 Add webhook을 누르세요. GitHub은 먼저 ping을 보내는데, 이것은 무시됩니다."
    },
    linear: {
      title: "Linear",
      info: "Linear는 이슈 및 댓글 이벤트를 선택한 에이전트에게 보냅니다.",
      inboundOnly: "이벤트는 에이전트에게 전달됩니다. 아직 답변은 Linear에 다시 게시되지 않습니다.",
      steps: "1. 연결을 누른 뒤 저장을 누르세요. 주소가 여기에 표시됩니다.\n2. Linear에서: Settings › API › Webhooks › New webhook. 주소를 붙여 넣고 리소스 유형을 선택한 뒤 웹훅을 만드세요.\n3. Linear가 해당 웹훅에 표시하는 서명 시크릿을 복사해 여기의 시크릿에 넣은 뒤 다시 저장하세요."
    },
    telegram: {
      title: "Telegram",
      info: "Telegram 봇에게 보낸 메시지가 선택한 에이전트에게 전달됩니다.",
      inboundOnly: "메시지는 에이전트에게 전달됩니다. 아직 답변은 Telegram으로 다시 보내지지 않습니다.",
      steps: "1. Telegram에서 @BotFather에게 /newbot 명령을 보내고 안내를 따르세요. 봇 토큰을 받게 됩니다.\n2. 연결을 누르고 봇 토큰을 붙여 넣은 뒤 저장을 누르세요. 앱이 Telegram에 메시지를 보낼 곳을 알려 줍니다.\n3. 봇에게 메시지를 보내세요. 메시지가 에이전트에게 전달됩니다.",
      botToken: "봇 토큰",
      botTokenInfo: "@BotFather에서 받습니다. 저장을 누를 때 봇을 연결하는 데 한 번만 사용되며 저장되지 않습니다.",
      registerFailed: "Telegram에서 봇을 받아들이지 않았습니다: {{error}}"
    },
    custom: {
      defaultName: "웹훅",
      namePlaceholder: "지원 데스크",
      descriptionPlaceholder: "이 웹훅을 호출하는 곳을 간단히",
      promptPlaceholder: "각 호출을 에이전트가 어떻게 처리할지"
    },
    list: {
      open: "자동화 열기",
      same: "자동화에 있는 웹훅 자동화와 같은 항목입니다. 여기서 바꾸면 그곳에도 반영됩니다.",
      none: "아직 웹훅이 없습니다.",
      to: "{{name}}에게",
      edit: "편집"
    }
  },
  keys: {
    providers: {
      title: "AI 제공업체 키",
      info: "자체 키를 사용하는 엔진의 키입니다: OpenCode, Crush, pi.dev, Qwen. 암호화되어 저장되며 다시 표시되지 않습니다. 에이전트가 시작될 때 엔진이 키를 읽습니다. Claude Code와 Codex는 자체 로그인을 사용합니다.",
      summary: "{{total}}개 중 {{n}}개 설정됨"
    },
    envVar: "에이전트가 읽는 이름: {{name}}.",
    willSave: "저장을 누르면 저장됩니다.",
    willRemove: "저장을 누르면 삭제됩니다.",
    remove: "제거",
    undo: "실행 취소",
    live: "실행 중인 에이전트는 키나 시크릿을 저장하는 즉시 다시 시작하지 않고 사용할 수 있습니다.",
    conn: {
      title: "서비스 연결",
      info: "에이전트가 앱을 통해 접근하는 Razorpay, Stripe, GitHub 같은 서비스입니다. 각 서비스는 기본 URL, 로그인 방식(헤더, bearer, HTTP basic, 쿼리, 접두사), 키를 보관하며, 키는 암호화되어 에이전트에게 표시되지 않습니다. 편집에서 모두 설정하고, 테스트로 키를 확인합니다. 외부에서 에이전트에게 연결되는 웹훅과 Slack은 연결에 있습니다.",
      summary: "{{total}}개 중 {{n}}개 준비됨",
      empty: "아직 서비스 연결이 없습니다.",
      openAll: "모두 열기"
    },
    custom: {
      title: "사용자 지정 시크릿 추가",
      notConnection: "{{id}} 연결은 이 값을 읽지 않습니다. 이 키는 에이전트가 사용하는 앱 아래의 해당 연결에 넣으세요.",
      info: "서비스 토큰처럼 에이전트에게 필요한 항목의 이름과 값입니다. 이 컴퓨터에 암호화되어 저장되며 다시 표시되지 않습니다. 모든 에이전트가 이 값을 해당 이름의 환경 변수로 읽습니다. 에이전트가 사용하는 앱은 이 값을 읽지 않습니다.",
      summary: "{{count}}개 저장됨",
      name: "이름",
      value: "값",
      add: "추가",
      willReplace: "저장을 누르면 저장된 값을 대체합니다.",
      problem: {
        shape: "대문자, 숫자, 밑줄만 사용하세요.",
        long: "이름은 64자 이하로 입력하세요.",
        reserved: "이 이름은 앱이 직접 설정합니다. 다른 이름을 선택하세요.",
        empty: "이름을 입력하세요."
      }
    }
  }
};
const commandCenter$1 = {
  title: "커맨드 센터",
  runsTheFloor: "{{name}}이(가) 플로어 운영 중",
  deliveryPaused: "일시 중지됨",
  deliveryAuto: "자동",
  deliveryPausedTitle: "플로어의 모든 에이전트에 대해 대기 중인 메시지를 보류하고 있습니다. 사라지는 메시지는 없으며, 이 설정을 다시 켜면 전달됩니다.",
  deliveryOnTitle: "대기 중인 메시지가 모든 에이전트에게 자동으로 전달됩니다. 클릭하면 플로어 전체를 보류합니다.",
  ideTitle: "IDE 열기: 선택한 에이전트의 작업 공간에서 파일을 탐색하고 편집하며, 커밋하지 않은 변경 사항을 확인합니다.",
  ide: "IDE",
  tabs: {
    terminal: "터미널",
    floor: "모니터",
    tasks: "작업",
    human: "나에게 묻기",
    triggers: "트리거",
    history: "기록",
    memory: "메모리",
    graph: "그래프",
    activity: "활동",
    skills: "스킬",
    workers: "임시 에이전트"
  },
  terminalFullscreen: "터미널이 전체 화면으로 열려 있습니다. 되돌리려면 Esc를 누르세요.",
  noTerminal: "{{name}}에게 실행 중인 터미널이 없습니다.",
  dispatchViaMichael: "작업 배정: {{godName}} 경유",
  suggestedOwner: "추천 담당자",
  michaelDecides: "{{godName}}이(가) 결정",
  dispatchPlaceholder: "작업을 설명하세요… ({{godName}}이(가) 작업을 나누고 카드를 작성해 배정합니다)",
  dispatch: "배정",
  sentToMichael: "{{godName}}에게 보냄",
  sentToWithSuggestion: "{{godName}}에게 보냄 ({{name}} 추천)",
  dispatchFailed: "실패: {{error}}",
  dispatchSuggestion: "(사용자가 이 작업에 {{name}} ({{id}})을(를) 추천합니다. 오케스트레이터로서 판단하세요.)",
  taskFromHuman: "사용자가 보낸 작업",
  agents: "에이전트",
  godTag: " (오케스트레이터)",
  toolCalls: "도구 호출 {{count}}회",
  rate: "속도",
  ctx: "컨텍스트",
  contextTitle: "컨텍스트 창: {{used}} / {{limit}} 토큰 ({{pct}}%)",
  noStatusTick: "아직 상태 갱신 없음",
  modelRestarts: "{{provider}} 모델 (에이전트 재시작)",
  restartContinue: "재시작 후 계속",
  restartContinueTitle: "{{name}}을(를) 종료하고 다시 실행해 현재 대화를 이어 갑니다. 컨텍스트를 잃지 않고 깨지거나 손상된 터미널을 고칩니다",
  restartOnLine: "재시작",
  commandLineHint: "이 에이전트가 실행하는 명령줄 그대로입니다. 수정한 뒤 재시작을 누르면 이 명령줄로 시작합니다.",
  engine: "엔진:",
  apply: "적용",
  confirmRestartEngine: "{{name}}이(가) 재시작됩니다. 다른 엔진의 대화는 이어 갈 수 없습니다.",
  restartFailed: "재시작하지 못했습니다.",
  archived: "보관됨 ({{count}})",
  showClosed: "닫힌 에이전트 표시",
  hideClosed: "닫힌 에이전트 숨기기",
  reopen: "다시 열기",
  reopening: "다시 여는 중…",
  reopenTitle: "이 에이전트 다시 열기: 같은 ID, 폴더, 메모리를 사용하며 마지막 세션을 이어 갑니다",
  reopenFailed: "다시 열지 못했습니다: {{error}}",
  alreadyOpen: "이미 열려 있음",
  forgetTitle: "완전히 지우기: 이 에이전트를 목록에서 제거합니다",
  directories: "디렉터리",
  noRepos: "등록된 저장소가 없습니다.",
  openInTerminal: "Terminal.app에서 열기",
  issues: "이슈",
  fetching: "가져오는 중…",
  fetchIssues: "이슈 가져오기",
  noRepoSelected: "선택한 저장소가 없습니다.",
  fetchFailed: "이슈를 가져오지 못했습니다.",
  noIssues: "아직 가져온 이슈가 없습니다.",
  assign: "배정",
  textSearch: "텍스트 검색 (보드, 작업, 메모리)",
  textSearchPlaceholder: "하이브 파일 전체에서 정확한 텍스트 찾기…",
  nothingMatched: "일치하는 항목이 없습니다.",
  searchNoMatch: "아직 일치하는 항목이 없습니다.",
  semanticSearch: "의미 검색 (MemPalace)",
  semanticPlaceholder: "하이브가 알고 있는 내용 검색…",
  memoryFile: "메모리 파일",
  noMemory: "아직 기록된 메모리가 없습니다.",
  activity: "활동",
  nothingYet: "아직 없습니다.",
  board: "보드",
  boardEmpty: "보드가 비어 있습니다.",
  logSpawn: "{{name}} 생성",
  logMessage: "{{from}} → {{to}}: {{subject}}",
  logDrain: "{{agent}}: 메시지 {{count}}개 처리",
  logEscalate: "사용자에게 전달: {{subject}}",
  logApprovalGranted: "승인됨",
  logApprovalDenied: "승인 거부됨",
  saveLimit: "한도 저장",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "입력 {{value}} (캐시 {{pct}}%)",
  fleetRate: "{{value}} tok/min",
  telemetryNote: "각 에이전트의 OpenTelemetry에서 실시간 수집 · 기간별 토큰 한도는 오케스트레이터의 예산 및 차단기 탭에서 설정합니다",
  openIssue: "GitHub 이슈 #{{num}}: {{title}}",
  deliveryResumeAria: "플로어 전체의 자동 전달 재개",
  deliveryHoldAria: "플로어 전체의 자동 전달 보류",
  openIdeAria: "IDE 열기"
};
const addAgent$1 = {
  title: "에이전트 추가",
  hireImported: "가져온 채용:",
  byAuthor: " · 작성자 {{author}}",
  reviewFields: "생성하기 전에 모든 항목, 특히 명령을 검토하세요.",
  hireFlags: "⚠️ 이 채용이 명령에 추가하는 플래그:",
  hireSkills: "이 채용이 활성화하는 스킬:",
  mcpSafe: "MCP 서버 (안전, 미리 활성화됨):",
  mcpConsent: "⚠️ MCP (동의 필요, 자동으로 활성화되지 않음):",
  mcpEnableInSettings: "검토 후 설정 → MCP에서 활성화하세요",
  sections: {
    identity: {
      label: "프로필",
      hint: "이름 · 캐릭터 · 색상",
      hintPack: "이름 · 외형 · 색상"
    },
    workspace: {
      label: "작업 공간",
      hint: "폴더 · 격리 · 이어 하기"
    },
    engine: {
      label: "엔진",
      hint: "제공자 · 모델 · 명령"
    },
    briefing: {
      label: "브리핑",
      hint: "설명 · 목표"
    }
  },
  name: "이름",
  namePlaceholder: "Ada",
  character: "캐릭터",
  color: "색상",
  project: "프로젝트",
  pickProject: "프로젝트를 선택하거나 새로 추가하세요:",
  noProjects: "아직 프로젝트가 없습니다. 시작하려면 하나 추가하세요:",
  addProject: "프로젝트 추가",
  addProjectTitle: "폴더를 선택해 프로젝트로 등록",
  projectPlaceholder: "Leave empty: this agent gets its own private folder",
  pick: "선택",
  saveAsProject: "프로젝트로 저장",
  saveAsProjectTitle: "이 폴더를 프로젝트에 저장해 다음에 클릭 한 번으로 선택할 수 있게 합니다",
  gitIsolation: "Git 격리 (전용 워크트리)",
  resumeSession: "이어 갈 세션 ID (선택 사항)",
  resumePlaceholder: "대화를 이어 가려면 Claude 세션 ID를 붙여 넣으세요",
  folderFromSession: "세션에서 설정한 폴더: {{path}}",
  resumeNote: "선택한 폴더에서 이 세션을 이어 갑니다 (git 격리 사용 안 함).",
  provider: "제공자",
  providerAntigravity: "Gemini 모델로 Antigravity CLI (agy) 실행",
  providerCodex: "Claude 전용 플래그 없이 Codex CLI (codex) 실행",
  providerCustom: "임의의 명령 실행 (Claude 전용 플래그 없음)",
  model: "모델",
  cliDefaultModel: "CLI 기본 모델",
  fromHire: "{{model}} (채용 설정)",
  ossModels: "OSS 모델",
  ossLocal: "로컬 · 키 불필요 (Ollama / LM Studio)",
  ossByok: "OSS 제공자 경유 · BYOK",
  ossLocalTitle: "{{slug}} · 약 {{ram}} RAM 필요. 받기: ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · 설정 → AI 엔진에서 {{keyEnv}}을(를) 설정하세요",
  byokNote: "이 엔진의 BYOK 키와 로컬 엔드포인트는 설정 → AI 엔진에 있습니다. 로컬 모델이 처음이라면 오픈 모델로 실행하기 또는 Mac Mini에서 설정하기를 읽어 보세요. 실제 모델 호출을 통한 실환경 전체 검증은 아직 진행 전입니다 (기기에서 확인하세요).",
  runOnOpenModels: "오픈 모델로 실행하기",
  setUpMacMini: "Mac Mini에서 설정하기",
  command: "명령",
  commandAuto: "명령 (자동 모드 켜짐)",
  templates: "템플릿",
  templatesHint: {
    repoJanitor: {
      label: "저장소 관리인"
    },
    docsWriter: {
      label: "문서 작성자"
    },
    bugTriager: {
      label: "버그 분류 담당"
    },
    researchAssistant: {
      label: "리서치 어시스턴트"
    },
    releaseManager: {
      label: "릴리스 관리자"
    }
  },
  description: "설명",
  descriptionPlaceholder: "역할: 이 에이전트의 용도 (실시간 상태 아님)",
  goal: "목표 (선택 사항)",
  goalPlaceholder: "모든 프롬프트에 주입되는 장기 지시",
  importHire: "채용 가져오기",
  importHireDesc: "채용 가져오기는 .json 매니페스트에서 미리 만들어진 에이전트를 불러옵니다. 아래 모든 항목이 채워지므로 검토하세요. 생성을 누르기 전에는 아무것도 생성되지 않습니다.",
  generateWithAI: "AI로 생성…",
  hideAIPrompt: "AI 프롬프트 숨기기",
  aiPromptHint: "이 내용을 Claude/ChatGPT/Gemini에 붙여 넣고 아래쪽의 세부 정보를 채운 뒤, JSON 응답을 .json 파일로 저장해 여기에서 가져오세요.",
  copied: "복사됨 ✓",
  copyPrompt: "프롬프트 복사",
  importHireBtn: "채용 가져오기…",
  importHireBtnTitle: "채용 매니페스트 가져오기 (.json)",
  spawn: "생성",
  spawning: "생성 중...",
  errName: "이름은 필수입니다",
  errFolder: "먼저 폴더를 선택하세요",
  errCommand: "명령은 필수입니다",
  hireProgress: "채용 {{current}}/{{total}}",
  skipHire: "채용 건너뛰기"
};
const onboarding$1 = {
  homeHoldsWorkspace: "{{path}}에 이미 작업 공간이 있습니다. 그대로 열려면 계속하고, 아니면 다른 폴더를 선택하세요.",
  homeIsFile: "{{path}}은(는) 폴더가 아니라 파일입니다. 다른 폴더를 선택하세요.",
  titles: {
    persona: "Munder Difflin에 오신 것을 환영합니다",
    welcome: "오피스를 소개합니다",
    home: "4단계 중 1단계 · 하네스 홈",
    homePlain: "4단계 중 1단계 · 앱의 홈 폴더",
    orchestrator: "4단계 중 2단계 · 클론의 엔진",
    orchestratorPlain: "4단계 중 2단계 · 나의 클론",
    repos: "4단계 중 3단계 · 저장소",
    reposPlain: "4단계 중 3단계 · 프로젝트",
    permissions: "4단계 중 4단계 · 권한 및 안정성",
    done: "준비 완료"
  },
  persona: {
    headline: "24시간 일하는 나의 클론",
    body: "Munder Difflin은 이미 사용 중인 CLI 에이전트를 나의 클론으로 바꿉니다. 클론은 오래 실행되는 에이전트들의 오피스를 운영하며, 자리를 비운 동안에도 계속 일합니다. 컨텍스트, 메모리, 작업, 트리거, 환경, 파일, 연동 등 에이전트를 둘러싼 모든 것을 관리합니다.",
    bodyLocal: " 모든 것이 이 컴퓨터에서 실행됩니다.",
    ask: "먼저, 어떤 사용자이십니까? (설정을 맞춰 드립니다)",
    technicalTitle: "기술에 익숙합니다",
    technicalDesc: "코드를 작성하거나 터미널에서 일합니다. CLI 명령, 플래그, 모델 ID를 보여 주세요.",
    nonTechnicalTitle: "기술에 익숙하지 않습니다",
    nonTechnicalDesc: "마케팅, 영업, 운영 업무를 하거나 이제 막 시작했습니다. 쉬운 말로 설명해 주세요."
  },
  welcome: {
    headline: "나의 클론과 클론이 운영하는 플로어",
    descPlain: "클론이 AI 에이전트로 이루어진 작은 오피스를 운영하고, 사용자는 이 모든 것을 한 화면에서 지켜봅니다. 구성은 다음과 같습니다:",
    desc: "클론이 AI 코딩 에이전트 하이브를 조율합니다. 지속적이고, 지켜볼 수 있으며, 모두 로컬에서 실행됩니다. 구성은 다음과 같습니다:",
    features: {
      engines: {
        label: "11개 엔진, 하나의 오피스",
        desc: "Claude Code, Codex, Grok, Kimi, Antigravity, Qwen, OpenCode, Crush, pi, Copilot, Cursor 에이전트가 하나의 플로어에서 실시간으로 일합니다.",
        descPlain: "Claude, Codex, Cursor, Gemini, Grok 등 11개의 AI 어시스턴트가 하나의 공유 오피스에서 나란히 일합니다."
      },
      clone: {
        label: "{{godName}}은(는) 나의 클론",
        desc: "클론이 플로어를 운영합니다. 요청을 분류하고 작업을 배정하며, 사용자가 필요한 일만 올립니다.",
        descPlain: "클론인 {{godName}}이(가) 요청을 받아 알맞은 에이전트에게 일을 넘기고, 중요한 일이 있을 때만 사용자를 부릅니다."
      },
      memory: {
        label: "장기 메모리",
        desc: "각 에이전트가 메모를 남기고, 이 메모는 검색 가능한 공유 MemPalace로 모입니다.",
        descPlain: "에이전트가 한 일을 기억하므로 매번 처음부터 시작하지 않습니다."
      },
      commandCenter: {
        label: "커맨드 센터",
        desc: "터미널 · 플로어 · 메모리 · 활동 · 작업 · 트리거를 하나의 제어 화면에 모았습니다.",
        descPlain: "일의 진행 상황, 에이전트의 메모리, 작업, 트리거를 하나의 대시보드에서 지켜봅니다."
      },
      guardrails: {
        label: "안전장치",
        desc: "에이전트별 토큰 예산, 유도→제한→중지 회로 차단기, 사용자 승인.",
        descPlain: "지출 한도와 안전 중지 장치가 에이전트를 통제합니다. 에이전트는 큰 작업 전에 사용자에게 물어볼 수도 있습니다."
      },
      hires: {
        label: "미리 준비된 채용",
        desc: "에이전트 갤러리에서 미리 구성된 에이전트를 골라 클릭 한 번으로 생성하세요.",
        descPlain: "갤러리에서 미리 준비된 에이전트를 클릭 한 번으로 채용하세요. 설정이 필요 없습니다."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code (Anthropic)",
    codex: "Codex (OpenAI)",
    antigravity: "Antigravity (Google Gemini)",
    qwen: "Qwen: 이 컴퓨터에서 로컬 Qwen 모델을 실행합니다",
    gemini: "Gemini CLI (Google Gemini)",
    cursor: "Cursor Agent CLI: Cursor 크레딧을 사용합니다 (Luna, Composer, …)"
  },
  home: {
    descPlain: "앱의 홈으로 쓸 비어 있는 새 폴더를 만드세요. 앱이 기억하는 모든 것(앱 자체 설정과 에이전트의 메모리)이 여기에 저장됩니다. ~/HarnessAgents 같은 폴더가 적당합니다. 폴더가 없으면 만들어 드립니다.",
    desc: "하네스가 자체 파일(에이전트 메타데이터, 로그, 여기에서 만드는 새 저장소)을 보관할 폴더를 선택하세요. ~/HarnessAgents 정도면 기본값으로 충분합니다. 폴더가 없으면 만들어 드립니다.",
    placeholder: "/path/to/HarnessAgents",
    createPick: "만들기 / 선택",
    pick: "선택",
    notePlain: "이 폴더를 평소에 열 일은 없습니다. 다시 시작해도 아무것도 사라지지 않도록 앱이 기록을 보관하는 곳일 뿐입니다.",
    note: '이곳을 "시청"이라고 생각하세요. 하네스가 에이전트 상태를 여기에 고정해 두므로 재시작 후에도 세션을 이어 갈 수 있습니다.'
  },
  orchestrator: {
    descPlain: "{{godName}}은(는) 나의 클론입니다. 요청을 읽고, 작업으로 나누고, 알맞은 에이전트에게 넘깁니다. 플로어의 상사는 클론이지만, 클론의 상사는 여전히 사용자입니다. 클론을 구동할 AI 엔진을 선택하세요.",
    desc: "{{godName}}은(는) 나의 클론이자 방금 본 플로어의 상사입니다. 요청을 분류하고, 작업을 배정하고, 팀을 관리하며, 정말 사용자가 필요한 일만 올립니다. 클론을 구동할 엔진과 모델을 선택하세요. 컨텍스트가 길고 성능이 높은 모델을 권장합니다.",
    cliAgentPlain: "<strong>CLI 에이전트</strong>는 컴퓨터에서 실행되는 AI 코딩 어시스턴트입니다. 대표적으로 Claude Code (Anthropic), Codex (OpenAI), Antigravity (Google Gemini)가 있습니다. <strong>클론</strong>은 항상 켜져 있으면서 오피스 전체를 운영하는 에이전트입니다. Opus 4.8 (1M)에서 실행하는 Claude Code를 권장합니다. 나머지는 나중에 추가하거나 바꿀 수 있습니다.",
    cliAgent: "각 옵션은 <strong>CLI 엔진</strong>입니다 (Claude Code, Codex, Antigravity/Gemini 또는 Qwen 같은 로컬 프록시). 설치됨으로 표시된 엔진은 이미 이 컴퓨터에 있습니다. 첫 실행 시 설치는 {{godName}}이(가) 처음 시작할 때 앱이 설치한다는 뜻입니다. <strong>클론</strong>({{godName}})은 하이브 전체를 조율하는 엔진입니다. 권장: Claude Code · Opus 4.8 · 1M. 다른 제공자는 나중에 에이전트별로 연결할 수 있습니다.",
    recommended: "권장",
    workersOnly: "임시 에이전트 전용",
    workersOnlyHint: "아직 하이브 메일을 처리할 수 없어 클론을 실행할 수 없습니다. 임시 에이전트를 채용할 때는 계속 사용할 수 있습니다.",
    model: "모델",
    modelNote: "{{godName}}의 엔진만 설정합니다. 다른 제공자는 나중에 에이전트별로 실행할 수 있습니다."
  },
  repos: {
    descPlain: "프로젝트를 추가하세요. 프로젝트는 단순히 폴더입니다. 코드, 문서, 메모 등 에이전트가 다룰 어떤 파일이든 담을 수 있습니다. 새 폴더를 만들거나 기존 폴더를 선택할 수 있으며, 언제든 더 추가할 수 있습니다.",
    desc: "에이전트가 작업할 저장소를 추가하세요. 각 폴더는 프로젝트(플로어의 방 하나)가 되며, 여러 에이전트가 함께 쓸 수 있습니다. 나중에 더 추가할 수 있습니다.",
    emptyPlain: "아직 추가한 프로젝트가 없습니다. 선택 사항이며, 나중에 추가할 수 있습니다.",
    empty: "아직 추가한 저장소가 없습니다. 선택 사항이지만 권장합니다.",
    addProject: "프로젝트 추가",
    addRepo: "저장소 추가"
  },
  permissions: {
    autonomyHead: "에이전트에게 얼마나 맡길까요?",
    autoLabelPlain: "에이전트가 스스로 일하도록 허용",
    autoLabel: "자율 작업 (자동 모드)",
    autoOnPlain: "켜짐. 에이전트가 멈춰서 묻지 않고 작업을 수행합니다. 가장 매끄러운 방식입니다.",
    autoOffPlain: "꺼짐. 에이전트가 파일을 변경하거나 명령을 실행하기 전에 멈추고 묻습니다.",
    autoOn: "켜짐. 에이전트가 멈추지 않습니다. Claude는 bypassPermissions로 실행되고, Codex는 승인과 샌드박스를 건너뛰는 식입니다.",
    autoOff: "꺼짐. 각 에이전트가 편집이나 셸 명령 전에 묻습니다 (Claude 기본값, codex -a untrusted, …).",
    autoNotePlain: "에이전트가 각자의 프로젝트에서 일할 때 가장 좋습니다. 나중에 에이전트별로도 바꿀 수 있습니다.",
    autoNote: '"관제실" 경험에 알맞은 기본값이지만, 프로덕션 저장소에서는 위험할 수 있습니다. 에이전트 추가 대화 상자에서 에이전트별로 재정의하세요.',
    reliabilityHead: "자리를 비운 동안에도 계속 실행",
    reliabilityDescPlain: "자리를 비워도 에이전트는 일정에 따라, 그리고 실행 중인 터미널에서 계속 일합니다. 이 설정으로 상황을 계속 파악하고 작업이 멈추지 않게 할 수 있습니다.",
    reliabilityDesc: "에이전트는 일정에 따라, 그리고 실행 중인 터미널에서 계속 일합니다. 컴퓨터가 완전히 잠자기 상태가 되면 타이머가 멈췄다가 돌아오는 즉시 밀린 일을 처리합니다. 사라지는 것은 없고, 조금 늦게 실행될 뿐입니다.",
    keepAwake: "자리 비움 중에도 작업 계속",
    keepAwakeDesc: "강력한 깨어 있기: 에이전트가 실행 중인 동안 컴퓨터가 잠자기 상태가 되지 않게 하여, 자리를 비워도 일정과 터미널이 제시간에 실행됩니다. 배터리를 더 많이 사용하므로 전원에 연결된 상태에서 가장 좋습니다. 기본값은 꺼짐입니다.",
    notifications: "데스크톱 알림",
    notificationsDesc: "에이전트가 사용자를 필요로 하거나 터미널을 되살려야 할 때 알림을 받습니다. 자리를 비운 동안에도 마찬가지입니다. 처음 알림이 뜰 때 시스템이 권한을 요청할 수 있습니다.",
    openAtLogin: "로그인 시 열기",
    openAtLoginDesc: "재부팅 후 하네스를 다시 실행해 예약된 임무가 저절로 재개되게 합니다. 확인 창 없이 바로 적용됩니다.",
    stayAwake: "전원 연결 시 깨어 있기 (수동)",
    stayAwakeDescMac: '이 항목은 macOS에서 사용자가 직접 설정해야 합니다. 배터리 → 옵션에서 "디스플레이가 꺼져 있을 때 자동으로 잠자기 방지"(전원 어댑터 사용 시)를 켜면 디스플레이가 꺼진 상태에서도 타이머가 계속 실행됩니다. 잠자기를 막는 설정이 없으면 Mac은 실제로 잠자기 상태가 됩니다. 작업은 유지되며 깨어나면 밀린 일을 처리합니다.',
    stayAwakeDescWindows: '이 항목은 Windows에서 사용자가 직접 설정해야 합니다. 설정 → 시스템 → 전원 및 배터리 → 화면 및 절전에서 "배터리 사용 시 장치를 절전 모드로 전환"과 "전원 연결 시"를 안 함으로 설정하거나 시간을 늘리면 타이머가 계속 실행됩니다. 잠자기를 막는 설정이 없으면 Windows는 실제로 절전 상태가 됩니다. 작업은 유지되며 깨어나면 밀린 일을 처리합니다.',
    stayAwakeDescLinux: "이 항목은 데스크톱 환경에서 사용자가 직접 설정해야 합니다. 전원 설정 패널(예: GNOME 설정 → 전원, KDE 시스템 설정 → 전원 관리)을 찾아 전원 연결 시 자동 절전/대기를 끄세요. 잠자기를 막는 설정이 없으면 컴퓨터는 실제로 잠자기 상태가 됩니다. 작업은 유지되며 깨어나면 밀린 일을 처리합니다.",
    openBatteryMac: "배터리 설정 열기",
    openBatteryWindows: "전원 설정 열기",
    setItUp: "설정하기",
    next: "다음",
    teamHead: "팀",
    teamNote: "가입할 때 선택한 항목입니다. 언제든 트리거의 네트워크에서 바꿀 수 있습니다."
  },
  errPickHome: "먼저 하네스 홈 폴더를 선택하세요.",
  errCreateHome: "하네스 홈을 만들지 못했습니다",
  errEngineNotInstalled: '{{label}}이(가) 설치되어 있지 않습니다. 설치한 뒤 "다시 확인"을 누르거나 다른 엔진을 선택하세요.',
  org: {
    settingUpFor: "{{org}}용으로 설정 중"
  }
};
const office$1 = {
  clone: {
    noCredential: "{{host}}에서 로그인을 요청했지만 {{office}}에 저장된 로그인 정보가 없습니다. 해당 오피스에 {{host}}용 Git 저장소 연결을 추가한 뒤 다시 시도하세요.",
    refused: "{{host}}에서 {{office}}에 저장된 토큰을 거부했습니다. 토큰이 아직 유효하고 이 저장소에 접근할 수 있는지 확인하거나, {{host}}용 Git 저장소 연결에 새 토큰을 입력하세요. 그런 다음 다시 시도하세요.",
    notReached: "{{office}}에서 {{host}}에 연결할 수 없습니다. 아무것도 복제하지 않았습니다. 다시 시도하세요.",
    notHttps: "이 저장소의 주소는 https 주소가 아닙니다. {{office}}은(는) https로만 복제합니다. 저장소의 https 주소를 사용하세요.",
    twoForHost: "{{office}}에 {{host}}용 Git 저장소 연결이 두 개 있어 둘 다 사용하지 않습니다. 하나를 제거한 뒤 다시 시도하세요. 제거한 토큰은 앱에서 다시 표시할 수 없습니다."
  },
  readByAgents: "{{office}}의 에이전트는 오피스에 저장된 모든 것을 읽을 수 있습니다: 사용자 지정 시크릿, 연결의 키, Claude Code와 Codex 로그인 정보. 해당 오피스의 모든 에이전트가 가져도 되는 것만 보관하세요.",
  keys: {
    providers: {
      head: "자체 로그인 또는 내 키.",
      line: "{{office}}은(는) Claude Code, Codex, Antigravity, Grok, OpenCode를 실행합니다. 통합에서 이 오피스용 AI 제공자 키를 켜지 않으면 각 엔진은 자체 로그인을 사용합니다. 키는 토큰 단위로 과금됩니다."
    },
    custom: {
      info: "서비스 토큰처럼 {{office}}의 에이전트에게 필요한 항목의 이름과 값입니다. 저장된 값은 앱에서 다시 표시하지 않습니다. 이 오피스의 모든 에이전트는 시작할 때 이 값을 해당 이름의 환경 변수로 읽습니다. 이미 실행 중인 에이전트는 다음에 시작될 때 받습니다.",
      notSaved: "{{office}}에서 저장하지 못했습니다. 변경된 것은 없습니다. 다시 시도하세요.",
      lostHead: "키를 다시 입력하세요.",
      lostNames: "{{office}}에 보관된 키 파일이 손상되었고 정상 사본도 남아 있지 않습니다. 파일은 삭제하지 않고 따로 보관했습니다. 다음 키를 다시 입력하세요: {{names}}. 다른 키도 들어 있었을 수 있습니다.",
      lostAny: "{{office}}에 보관된 키 파일이 손상되었고 정상 사본도 남아 있지 않습니다. 파일은 삭제하지 않고 따로 보관했습니다. 이 파일에 있던 키를 모두 다시 입력하세요.",
      storeUnreadable: "{{office}}에 보관된 키를 읽을 수 없습니다. 저장되어 있을 수 있는 사용자 지정 시크릿은 표시되지 않습니다. 이 문제가 해결될 때까지 에이전트는 사용자 지정 시크릿 없이 시작되며, 여기에서는 아무것도 저장할 수 없습니다.",
      tooLong: "시크릿은 최대 64KB까지 가능합니다. 아무것도 저장하지 않았습니다.",
      badValue: "{{name}}의 값에 에이전트에게 전달할 수 없는 문자가 있습니다. 아무것도 저장하지 않았습니다. 값을 일반 텍스트로 다시 붙여 넣으세요.",
      tooMuch: "{{office}}의 시크릿을 모두 합치면 512KB를 넘게 됩니다. 아무것도 저장하지 않았습니다. 더 이상 필요 없는 시크릿을 제거하거나 더 짧은 값을 사용하세요.",
      noLauncher: "{{office}}에서 에이전트에게 시크릿을 전달할 수 없어 아무것도 저장하지 않았습니다.",
      tooMuchAtOnce: "한 번에 저장하기에는 대기 중인 항목이 너무 많습니다. 저장을 누른 뒤 이 항목을 추가하세요.",
      tooManyAtOnce: "한 번에 저장하기에는 변경 사항이 너무 많습니다. 아무것도 저장하지 않았습니다. 일부를 되돌리고 저장을 누른 뒤 나머지를 변경하세요.",
      row: {
        reservedKept: "이 이름은 {{office}}에서 예약되어 있어 이 시크릿은 에이전트에게 전달되지 않습니다. 값을 에이전트에게 전달하려면 다른 이름으로 추가하세요. 값이 필요합니다. 제거를 누르면 이 항목이 지워집니다.",
        unopened: "{{office}}에서 이 시크릿을 읽을 수 없어 에이전트에게 전달되지 않습니다. 해결하려면 같은 이름으로 다시 추가하세요. 값이 필요합니다. 제거를 누르면 지워집니다."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "이 오피스에서 {{engine}}을(를) 실행할 수 없어 {{name}}이(가) 시작되지 않았습니다.",
      secretsNotHanded: "이 오피스의 시크릿을 {{name}}에게 전달하지 못해 시작되지 않았습니다.",
      noEngine: "이 오피스에 {{engine}}이(가) 설치되어 있지 않아 {{name}}이(가) 시작되지 않았습니다.",
      folderGone: "{{name}}의 폴더가 더 이상 이 오피스에 없습니다. 시작을 누르면 비어 있는 새 폴더를 만듭니다. 이전 폴더에 있던 파일은 복구되지 않습니다.",
      folderGoneStarted: "이전 폴더가 더 이상 이 오피스에 없어 {{name}}을(를) 비어 있는 새 폴더에서 시작했습니다. 이전 폴더에 있던 파일은 그곳에 없습니다.",
      folderLinkOut: "{{name}}의 폴더가 이 오피스 밖의 위치를 가리키는 링크여서 {{name}}을(를) 시작하지 않았습니다.",
      startFailed: "{{name}}을(를) 시작하지 못했습니다. 다시 시도하세요.",
      officeStartFailed: "오피스에서 {{name}}을(를) 시작하지 못했습니다. 다시 시도하세요."
    },
    secretsNoWay: "{{office}}에서 사용자 지정 시크릿을 에이전트에게 전달할 수 없어 {{name}}을(를) 시작하지 않았습니다. 시크릿 없이 에이전트를 시작하려면 설정의 키 및 시크릿에서 시크릿을 제거하세요. 다시 추가하려면 값이 필요합니다."
  },
  conn: {
    head: {
      notSaved: "저장되지 않았습니다.",
      keyNotSaved: "키가 저장되지 않았습니다.",
      unconfirmed: "저장되지 않았을 수 있습니다.",
      notRemoved: "제거되지 않았습니다.",
      cannotRead: "읽을 수 없습니다."
    },
    noStore: "{{office}}이(가) 키를 보관하도록 설정되어 있지 않아 아무것도 저장하지 않았습니다.",
    keysUnreadable: "{{office}}에 보관된 키를 읽을 수 없어 아무것도 저장하지 않았습니다.",
    providerAddress: "{{office}}에서 {{provider}} 키는 {{provider}}의 자체 주소로만 저장됩니다. 그 주소를 사용하거나, 이 주소를 사용자 지정 REST API 연결로 추가하세요.",
    addressHasKey: "{{office}}에서는 보관된 키가 새 주소로 옮겨지지 않습니다. 주소를 바꾸려면 키를 다시 입력하고 저장하세요.",
    notSaved: "{{office}}에서 이 연결을 저장하지 못했습니다. 변경된 것은 없습니다. 다시 시도하세요.",
    keyNotSaved: "이 연결은 입력한 키 없이 {{office}}에 저장되었습니다. 키를 다시 입력하고 저장하세요.",
    unconfirmed: "{{office}}에 연결할 수 없어 변경 사항을 확인하지 못했습니다. 오피스가 다시 연결되면 같은 이름으로 다시 저장하세요.",
    notRemoved: "{{office}}에서 이 연결을 제거하지 못했습니다. 연결은 목록에 남아 있지만 키는 사라졌을 수 있습니다. 다시 시도하거나, 계속 사용하려면 키를 다시 입력하세요.",
    keyTooLong: "키는 최대 64KB까지 가능합니다. 아무것도 저장하지 않았습니다.",
    test: "{{office}}에서는 아직 테스트를 사용할 수 없습니다. {{mainOffice}}의 창에서 같은 연결을 테스트할 수 있습니다.",
    keysHere: "{{office}}의 에이전트는 키를 묻지 않습니다. 각 키를 여기에서 설정하세요.",
    git: {
      host: {
        label: "git 호스트 주소",
        help: "https://로 시작해야 합니다. SSH 주소는 아직 사용할 수 없습니다.",
        notHttps: "주소는 https://로 시작해야 합니다.",
        hostOnly: "뒤에 아무것도 붙이지 말고 호스트만 입력하세요 (예: https://github.com).",
        taken: "{{office}}에 이미 {{host}}용 Git 저장소 연결이 있습니다. 그 연결을 변경하거나 먼저 제거하세요."
      },
      user: {
        label: "사용자 이름",
        help: "이 호스트에서 사용하는 사용자 이름입니다."
      },
      token: {
        label: "액세스 토큰",
        help: "이 호스트에서 저장소를 읽고 쓸 수 있는 토큰을 만들고, 이 오피스에 필요한 저장소로만 범위를 제한하세요. {{office}}의 에이전트는 이 토큰으로 복제, 풀, 푸시를 할 수 있습니다.",
        changeNote: "새 토큰은 에이전트가 다음에 시작될 때 전달됩니다. {{office}}에서 이미 실행 중인 에이전트는 그때까지 이전 토큰을 계속 사용합니다. 이전 토큰을 즉시 차단하려면 {{host}}에서 폐기하세요."
      },
      remove: {
        body: "저장된 토큰이 {{office}}에서 삭제됩니다. 그곳에서 이미 실행 중인 에이전트는 다시 시작될 때까지 이 토큰을 계속 사용합니다. 즉시 차단하려면 {{host}}에서 폐기하세요."
      }
    },
    secretNote: "쓰기 전용: 저장된 값은 앱에서 다시 표시하지 않습니다.",
    empty: "연결은 에이전트가 앱을 통해 접근하는 REST API입니다.",
    userHint: "쌍의 왼쪽 절반으로, 보통 이메일입니다. 키는 오른쪽 절반입니다.",
    storeUnreadable: "{{office}}에 보관된 키를 읽을 수 없습니다. 이 문제가 해결될 때까지 키가 필요한 연결은 에이전트가 사용할 수 없으며, 여기에서는 아무것도 저장할 수 없습니다.",
    row: {
      keyUnopened: "{{office}}에서 이 연결에 보관된 키를 읽을 수 없어 에이전트가 사용할 수 없습니다. 키를 다시 입력하고 저장하세요."
    }
  },
  accounts: {
    notYetHead: "아직 오피스에서는 사용할 수 없습니다.",
    notYet: "{{office}}에서는 아직 계정 연결을 사용할 수 없습니다. 키를 사용하는 연결은 여기에서 작동합니다."
  },
  gpuError: "오피스 플로어의 GPU 컨텍스트가 끊어졌습니다.\n\n너무 많은 터미널이 동시에 GPU를 사용하고 있습니다.\n되돌리려면 에이전트 터미널 몇 개를 닫거나 앱을 다시 시작하세요.",
  errand: {
    water: [
      "화분에 물 주는 중 🌿",
      "식물들 목 좀 축여 주는 중",
      "어쩜 이렇게 빨리 자라지"
    ],
    window: [
      "바람 좀 들이는 중 🍃",
      "신선한 공기 조금",
      "오늘 바람 좋네"
    ],
    dispenser: [
      "물 마시러 가는 중 💧",
      "수분 보충 시간",
      "정신 바짝 차리기"
    ],
    fridge: [
      "냉장고에 뭐 맛있는 거 있나?",
      "누가 내 요거트 가져갔어?",
      "그냥 구경만…"
    ],
    shelf: [
      "책장 구경 중 📚",
      "새로 들어온 거 있나?",
      "좋은 게 많네"
    ],
    bin: [
      "이면지 버리는 중 🗑️",
      "책상 정리하는 날",
      "조금 정리하는 중"
    ],
    smoke: [
      "플로어는 알아서 돌아가지 🚬",
      "사장님 휴식 시간.",
      "원대한 구상 중 🚬",
      "선포하노라… 휴식을"
    ]
  },
  suckUp: [
    "{{godName}}, 벌써 작업 {{done}}개를 끝냈습니다. 월급 인상 어떻습니까? 🥺",
    "이번 주에 작업 {{done}}개 완료했습니다, 사장님!",
    "역시 탁월한 비전입니다, 사장님!",
    "저도 딱 그걸 하려던 참이었습니다!",
    "오늘 넥타이 멋지십니다, {{godName}}",
    "열심히 일하는 중입니다, 사장님! 💪",
    "최고의 사장님입니다. 진심입니다."
  ],
  gossip: [
    "저 사람 진짜 코드 짜 본 적 있긴 해?",
    "한 시간 걸린 또 하나의 '짧은 회의'…",
    "'세계 최고의 사장'? 그 머그잔 자기가 산 거야",
    "내 작업을 자기 아이디어라고 고정해 놨어",
    "그 시가 냄새, 솔직히…",
    "화분에 물을 줬대. 화분 하나. 자기 거.",
    "들었어? '선포하노라… 휴식을'"
  ],
  cheer: [
    "완료! ✔",
    "완벽해",
    "여기까지",
    "배포 가자 🚀",
    "하나 더 끝",
    "해냈다",
    "기록 완료"
  ],
  smallTalk: {
    project: "{{name}} 소식 있어요?",
    latest: "어떤 작업이 끝났나요?",
    finished: "‘{{title}}’ 작업이 끝났어요.",
    report: "제가 맡은 일을 마쳤어요.",
    thanks: "알려 주셔서 고마워요.",
    raise: [["예산에 연봉 인상분이 있어!", "빨리 캡처해!"]],
    meeting: [
      ["회의 취소했어.", "이번 회만? 아니면 조기 종영?"],
      ["왜 1분간 묵념해?", "여기서 한 시간을 잃었거든."],
      ["서서 회의할까요?", "방금 앉았는데요."],
      ["다른 안건은요?", "다음 회의 취소요."],
      ["뭘 자동화했어?", "늦어서 죄송하다는 메일."],
      ["시간을 얼마나 아꼈어?", "한 시간만 주면 설명할게."],
      ["이 시트 주인이 누구죠?", "이젠 시트가 우리 주인이죠."],
      ["5개년 계획은요?", "HDMI 어댑터 찾기요."]
    ],
    cafe: [
      ["방금 내린 커피야?", "옛날 로고를 기억하던데."],
      ["커피 진해요?", "혼자 저어질 정도예요."],
      ["쿠키 남았어요?", "부스러기도 쳐 줘요?"]
    ]
  },
  mugs: {
    empty: "깨끗한 머그잔이 없네…",
    brewing: "새로 내리는 중",
    washing: "머그잔 씻는 중"
  },
  activity: {
    waiting: "대기 중",
    needsYou: "확인 필요",
    compacting: "컨텍스트 압축 중",
    looping: "반복 중, 차단기 작동 대기",
    runningFloor: "오피스 운영 중",
    idle: "유휴",
    live: {
      thinking: "생각 중",
      resumed: "재개됨",
      readingInbox: "받은 편지함 읽는 중",
      readingMessage: "새 메시지 읽는 중",
      startingUp: "시작하는 중",
      reconnecting: "다시 연결하는 중",
      breakerCleared: "차단기 해제됨",
      revivedAfterSleep: "잠자기 후 복구됨",
      startedFresh: "새로 시작됨, 마지막 세션을 찾을 수 없음",
      worktreeGone: "워크트리 없음, 기본 저장소 사용",
      spawned: "생성됨",
      awaiting: "대기 중",
      waitingOnYou: "사용자 응답 대기 중",
      waitingOnOrchestrator: "오케스트레이터 대기 중",
      asking: "질문하는 중",
      using: "{{tool}} 사용 중",
      restarting: "재시작 중",
      continuing: "계속하는 중",
      recreatingTerminal: "터미널 다시 만드는 중",
      switchingTo: "{{engine}}(으)로 전환 중"
    }
  }
};
const stationFloor$1 = {
  packFailed: "{{name}}을(를) 불러올 수 없어 대신 Munder Difflin를 표시합니다. 모든 에이전트는 그대로 있습니다.",
  gpuUnavailable: "플로어가 GPU 컨텍스트를 얻지 못했습니다.\n\nGPU가 아직 재시작 중이거나, 너무 많은 터미널이 동시에 GPU를 사용하고 있을 수 있습니다.\n플로어를 되돌리려면 에이전트 터미널 몇 개를 닫거나 앱을 다시 시작하세요.",
  startFailed: "플로어를 시작하지 못했습니다: {{error}}",
  crew: {
    chat: "잠깐 얘기 중",
    errand: "금방 돌아옴",
    back: "업무 복귀"
  },
  data: {
    lead: "리드",
    member: "멤버",
    onHold: "보류 중",
    minutes_one: "{{count}}분",
    minutes_other: "{{count}}분",
    context: "컨텍스트 {{pct}}%",
    tokens: "토큰 {{n}}개",
    cost: "${{usd}}",
    field: {
      name: "이름",
      character: "캐릭터",
      role: "역할",
      status: "상태",
      tool: "도구",
      station: "스테이션",
      context: "컨텍스트",
      tokens: "토큰",
      cost: "비용",
      engine: "엔진",
      taskTitle: "작업",
      unread: "읽지 않음",
      onHold: "보류 중",
      timeInStatus: "현재 상태 유지 시간"
    }
  }
};
const error$1 = {
  tag: "오류",
  panel: "{{where}}을(를) 표시할 수 없습니다. 앱의 나머지 부분은 정상입니다.",
  app: "앱에 오류가 발생해 화면 그리기를 멈췄습니다. 에이전트는 계속 실행 중입니다.",
  tryAgain: "다시 시도",
  reload: "창 새로고침"
};
const recovery$1 = {
  title: "창이 충돌하여 {{time}}에 다시 로드되었습니다.",
  body: "에이전트는 계속 실행되었습니다. 충돌 이전의 터미널 출력은 다시 표시되지 않으며, 새 출력은 평소처럼 나타납니다.",
  ok: "확인"
};
const looks$1 = {
  title: "{{theme}} 외형",
  sub: "이 외형은 {{theme}}에서만 사용됩니다. 다른 플로어에서는 이 에이전트가 원래 캐릭터를 유지합니다.",
  body: "몸",
  colours: "색상",
  shirt: "셔츠",
  custom: "사용자 지정 색상"
};
const projectTheme$1 = {
  title: "프로젝트 테마 선택",
  intro: "새 프로젝트는 이 플로어에서 시작합니다. 나중에 설정에서 바꿀 수 있으며, 모든 에이전트가 함께 옮겨 갑니다.",
  folder: "{{path}}에 새 프로젝트",
  starts: "{{god}}이(가) 이 프로젝트를 시작합니다",
  captain: "{{god}}이(가) 함장석에 앉습니다",
  office: "원래의 오피스 플로어",
  starhike: "우주선 함교",
  create: "프로젝트 만들기",
  notEmpty: "새 프로젝트에는 빈 폴더를 선택하세요.",
  errTag: "폴더"
};
const integrity$1 = {
  paused: "일시 중지됨",
  title: "{{file}}을(를) 읽을 수 없습니다. 이 파일의 변경이 일시 중지되었습니다.",
  body: "앱은 이 파일을 덮어쓰지 않았으며 {{copy}}(으)로 사본을 보관합니다. 파일을 고치거나 정상 사본을 되돌려 놓으세요. 그러면 변경이 자동으로 다시 시작됩니다.",
  defaults: "그때까지 앱은 기본 설정으로 실행됩니다.",
  show: "파일 보기",
  file: {
    config: "설정 (config.json)",
    tasks: "작업 보드 (tasks.json)",
    registry: "에이전트 목록 (registry.json)"
  },
  saveBlocked: "저장되지 않음: 설정 파일을 읽을 수 없어 변경이 일시 중지되었습니다."
};
const graphics$1 = {
  auto: "자동",
  gpu: "GPU",
  cpu: "CPU만",
  drawing: "렌더링 장치: {{what}}",
  onCpu: "프로세서 (CPU)",
  onCpuFallback: "프로세서 (CPU), 작동하는 그래픽 카드가 없어서",
  onGpuNoName: "그래픽 카드 (GPU), 이름은 아직 알 수 없음",
  unknown: "알 수 없음, 시스템이 알려 주지 않음",
  restartNeeded: "저장했습니다. {{mode}} 설정은 재시작 후 적용됩니다.",
  restartNow: "지금 재시작",
  confirm: "재시작하면 실행 중인 에이전트 {{count}}명이 중지됩니다. 지금 재시작할까요?",
  restart: "재시작",
  later: "나중에",
  saveFailed: "그래픽 설정을 저장할 수 없습니다. 바뀐 것은 없습니다."
};
const codexLayer$1 = {
  tag: "시작 안 됨",
  title: "{{agent}}이(가) 시작되지 않았습니다. 이 폴더에는 자체 Codex 설정이 있습니다.",
  body: "{{agent}}이(가) 여기서 시작하면 Codex는 저장소의 다음 파일도 검토 없이 불러옵니다. 이 파일들은 MCP 서버를 시작하고, 훅을 실행하고, 명령 규칙을 정할 수 있습니다:",
  kind: {
    config: "설정: MCP 서버를 시작할 수 있음",
    hooks: "훅: 에이전트 이벤트에 실행되는 명령",
    rules: "명령 규칙: 실행할 수 있는 것을 결정함",
    agents: "에이전트 파일: MCP 서버를 시작하고 에이전트 지침을 정할 수 있음",
    hookFiles: "훅 파일: 명령을 실행할 수 있음"
  },
  more: "외 파일 {{count}}개",
  more_one: "외 파일 1개",
  unreadable: "앱이 읽을 수 있는 설정 파일이 없음, 안전을 위해 이 폴더를 포함함",
  allowAll: "이 폴더들 허용 후 시작",
  trust: "이 저장소를 신뢰하는 경우에만 허용하세요. 설정의 에이전트 및 모델에서 철회할 수 있습니다.",
  allow: "이 폴더 허용 후 시작",
  notNow: "나중에"
};
const history$1 = {
  prompt: "프롬프트",
  reply: "답변",
  start: "이 세션의 시작",
  compacted: "대화 압축됨",
  loadOlder: "이전 내용 불러오기",
  jump: "최신으로 이동",
  footer: "읽기 전용. {{engine}}의 자체 세션 기록입니다.",
  cut: "(잘림)",
  empty: "아직 없습니다. 기록은 에이전트의 첫 답변 후에 나타납니다.",
  unsupported: "이 엔진은 앱이 읽을 수 있는 기록을 남기지 않습니다. 터미널이 유일한 기록입니다.",
  readFailed: "기록을 읽을 수 없습니다. 잠시 후 앱이 다시 시도합니다."
};
const where$1 = {
  history: "기록"
};
const setupPanel$1 = {
  versionNotice: "설치된 버전: {{installed}}. 이 앱은 {{pinned}} 버전으로 테스트되었습니다. 변경된 것은 없습니다.",
  title: "사전 요구 사항",
  checking: "설치된 항목 확인 중…",
  summary: "{{total}}개 중 {{ready}}개 준비됨{{missing}}",
  summaryMissing: " · 권장 항목 {{count}}개 없음",
  recheck: "다시 확인",
  checkingBtn: "확인 중…",
  statusReady: "준비됨",
  statusMissing: "없음",
  statusNotSetUp: "설정 안 됨",
  recommended: "권장",
  docs: "문서 →",
  askDesc: "{{godName}}이(가) 누락된 권장 도구 {{count}}개를 대신 설치할 수 있습니다. 디스패치 상자에 내용이 채워지며, 디스패치를 누르기 전에는 아무것도 실행되지 않습니다.",
  askDescPlural: "{{godName}}이(가) 누락된 권장 도구 {{count}}개를 대신 설치할 수 있습니다. 디스패치 상자에 내용이 채워지며, 디스패치를 누르기 전에는 아무것도 실행되지 않습니다.",
  allReady: "권장 항목이 모두 설치되었습니다. 위의 개별 엔진은 선택 사항입니다. 사용하는 엔진만 설정하세요.",
  askMichael: "{{godName}}에게 전체 설정 요청",
  sections: {
    prerequisites: {
      title: "사전 요구 사항",
      blurb: "다른 모든 것의 기반이 되는 요소입니다."
    },
    memory: {
      title: "메모리 계층",
      blurb: "에이전트가 배운 모든 것을 의미 기반으로 불러옵니다."
    },
    engine: {
      title: "에이전트 엔진",
      blurb: "에이전트가 실행되는 CLI입니다. 모두가 아니라 실제로 사용하는 것만 있으면 됩니다."
    }
  }
};
const aiEngines$1 = {
  providers: "AI 엔진 제공자 (BYOK)",
  providersDesc: "OpenCode, Crush, pi.dev, Qwen 엔진의 로컬 엔드포인트와 기본 모델입니다. API 키는 연동의 키 및 시크릿에 있습니다. Claude Code와 Codex는 자체 로그인을 사용합니다.",
  apiKeys: "API 키",
  setCheck: "설정됨 ✓",
  keyStoredPlaceholder: "•••••••• (저장됨, 입력하면 교체)",
  keyPlaceholder: "{{label}} 키 붙여넣기",
  saved: "저장됨",
  failed: "실패",
  cleared: "지워짐",
  localEndpoint: "로컬 엔드포인트 · 기본 모델 (엔진별)",
  defaultModelPlaceholder: "기본 모델 (provider/model)",
  runningOpenModels: "오픈 모델을 실행하십니까? 단계별 가이드:",
  runOnOpenModels: "오픈 모델로 Munder Difflin 실행하기",
  setUpMacMini: "Mac Mini에 설정하기",
  autoModeCaveat: "⚠ 자동 모드에서는 이 엔진들이 파일 시스템과 셸에 대한 전체 접근 권한으로 실행됩니다 (샌드박스 없음). Claude의 우회 모드와 같습니다. 먼저 묻게 하려면 자동 모드를 끄세요 (일반). 실제 모델 호출을 통한 실시간 전체 검증은 키 또는 로컬 LLM이 준비되어야 진행됩니다."
};
const devicePicker$1 = {
  microphone: "마이크",
  speaker: "스피커",
  systemDefault: "시스템 기본값",
  namesHint: "장치 이름은 처음 음성 세션을 시작하고 마이크 접근을 허용한 후에 나타납니다. 마이크 선택은 다음에 {{godName}}이(가) 연결될 때 적용되며, 스피커는 즉시 바뀝니다."
};
const realtimeToggle$1 = {
  talk: "Talk",
  connecting: "…",
  listening: "듣는 중",
  speaking: "말하는 중",
  working: "작업 중",
  helpOff: "{{godName}}와(과) 대화: 음성 세션 시작",
  helpConnecting: "{{godName}}에게 연결 중…",
  helpListening: "듣는 중: {{godName}}이(가) 듣고 있습니다 (클릭하면 중지)",
  helpSpeaking: "{{godName}}이(가) 말하는 중 (클릭하면 중지)",
  helpWorking: "{{godName}}이(가) 도구 실행 중, 마이크 음소거됨 (클릭하면 중지)",
  noKeyTitle: "Talk에는 OpenAI API 키가 필요합니다 (Realtime 음성 API에 사용). 설정 → 음성에서 추가하세요.",
  whyDisabled: "Talk가 비활성화된 이유는?",
  popoverBody: "Talk에는 OpenAI API 키가 필요합니다. 키는 이 컴퓨터에만 저장되며, OpenAI가 음성 사용 시간(분) 단위로 요금을 청구합니다.",
  setItUpNow: "지금 설정",
  createKeyAt: "다음에서 키를 만드세요:"
};
const updatesSection$1 = {
  title: "업데이트",
  onVersion: "현재 버전 v{{v}}",
  checkingDetail: "새 릴리스 확인 중…",
  availableHeadline: "v{{version}} 사용 가능",
  availableDetail: "현재 버전은 v{{v}}입니다. 지금 다운로드하세요. 준비되면 재시작 여부를 묻습니다.",
  downloadBtn: "v{{version}} 다운로드",
  downloadingHeadline: "v{{version}} 다운로드 중",
  downloadingDetail: "{{percent}}% 완료. 계속 작업해도 됩니다. 재시작 시점은 직접 정하세요.",
  downloadedHeadline: "v{{version}} 설치 준비 완료",
  downloadedDetail: "v{{v}}에서 업데이트를 마치려면 Munder Difflin을 재시작하세요.",
  restartBtn: "재시작하여 업데이트",
  manualDetail: "이 설치본은 스스로 업데이트할 수 없습니다. 릴리스 페이지에서 다운로드하세요.",
  manualDetailReason: "이 설치본은 스스로 업데이트할 수 없습니다 ({{reason}}). 릴리스 페이지에서 다운로드하세요.",
  openReleaseBtn: "릴리스 페이지 열기",
  errorHeadline: "업데이트 확인 실패",
  errorDetail: "{{message}} (현재 버전 v{{v}}).",
  retryBtn: "다시 시도",
  latestHeadline: "v{{v}}이(가) 최신 버전입니다",
  latestDetail: "이미 최신 상태입니다. 설치할 것이 없습니다.",
  checkAgainBtn: "다시 확인",
  idleDetail: "업데이트는 6시간마다 자동으로 확인됩니다. 확실히 하려면 지금 확인하세요.",
  checkBtn: "업데이트 확인",
  downloadManually: "직접 다운로드",
  downloadManuallyTitle: "v{{version}} 설치 프로그램을 다운로드하여 앱을 직접 교체",
  manualDownloadingTitle: "<b>브라우저에서 v{{version}}을(를) 다운로드하는 중입니다.</b>",
  manualDownloadingBody: "다운로드가 끝나면 이 앱을 종료하고, 현재 버전 위에 새 버전을 설치한 뒤, 앱을 열어 같은 프로젝트를 선택하세요. {{os}}에서:"
};
const triggersTab$1 = {
  intro: "직접 입력하지 않아도 작업을 시작할 수 있는 모든 것입니다.",
  schedules: "일정",
  schedulesBlurb: "정해진 주기로 프롬프트를 실행합니다.",
  context: "컨텍스트",
  contextBlurb: "컨텍스트가 차면 에이전트를 압축하거나 비웁니다.",
  webhooks: "웹훅",
  webhooksBlurb: "외부 시스템이 작업을 보낼 수 있게 합니다.",
  network: "네트워크",
  networkBlurb: "조직의 팀원이 이 컴퓨터에서 접근할 수 있는 항목입니다."
};
const contextSection$1 = {
  cloud: {
    notYet: "저장되었지만 아직 실행되지 않습니다. {{office}}의 에이전트는 아직 자동으로 압축되거나 비워지지 않습니다. 규칙은 유지됩니다. {{mainOffice}}에서는 평소처럼 실행됩니다.",
    summary: "{{rules}}, 저장됨",
    unread: "규칙을 읽을 수 없습니다. {{office}}에 연결할 수 없어 여기서 바꿀 것이 없습니다. 변경된 것은 없습니다.",
    tryAgain: "다시 시도"
  },
  loading: "잠시만…",
  intro: "압축은 에이전트의 턴이 끝날 때 컨텍스트가 기준치 이상이면 실행됩니다. 토큰 수를 알려 주지 않는 엔진은 대신 타이머에 따라 압축됩니다. 비우기는 컨텍스트가 기준치 이상 찼을 때 타이머에 따라 실행됩니다. 기준치 0%는 타이머만 사용한다는 뜻입니다.",
  compact: "압축",
  compactBlurb: "컨텍스트를 요약해 대화를 계속 이어 갑니다.",
  clear: "비우기",
  clearBlurb: "컨텍스트를 버립니다. 요약하지 않습니다.",
  clearCaution: "비우기는 컨텍스트를 버립니다. 압축의 가벼운 형태가 아닙니다. 작업 중인 에이전트는 하던 일을 잊습니다. 다른 방법으로 컨텍스트를 보존하지 않는다면 꺼 두세요.",
  extraFocus: "추가 초점",
  extraFocusHint: "제공자의 압축 명령 뒤에 붙습니다. 비워 두면 명령만 보냅니다.",
  extraFocusPlaceholder: "요약에 꼭 남길 내용…",
  command: "명령",
  commandHint: "입력한 그대로 보냅니다. 비워 두면 기본 비우기 명령만 보냅니다.",
  bothOff: "둘 다 꺼짐",
  off: "꺼짐.",
  hintEvery: "컨텍스트가 {{pct}}%를 넘으면 {{interval}}마다.",
  noSoonerThan: "최소 간격",
  contextBar: "컨텍스트 기준치",
  contextBarHint: "실행 전에 컨텍스트 창이 얼마나 차 있어야 하는지입니다. 0% = 시간만 사용.",
  bigWindows: "큰 창의 기준치",
  bigWindowsHint: "~1M 토큰 창에 사용됩니다. 이런 창에서는 작은 비율도 엄청난 양의 텍스트입니다.",
  hintCompact: "턴이 {{pct}}% ({{tokens}} 토큰)에서 끝날 때, 또는 1M 창에서는 {{large}}% ({{largeTokens}} 토큰).",
  fallbackEvery: "대체 타이머 (토큰 수가 없는 엔진용)",
  fallbackEveryHint: "토큰 수를 알려 주는 에이전트는 이 타이머를 기다리지 않습니다. 턴이 기준치에서 끝나면 압축됩니다.",
  tokensSmall: "200k 창에서 {{tokens}} 토큰.",
  tokensLarge: "1M 창에서 {{tokens}} 토큰.",
  compactBarHint: "턴이 이 크기에서 끝나면 압축이 실행됩니다.",
  zeroBarHint: "0% = 타이머만 사용.",
  switchClear: "작업 전환 시 비우기",
  switchClearBlurb: "에이전트가 지금 하는 일과 다른 작업으로 깨워지고 세션이 충분히 오래되었으면, 인계 메모를 쓰고 컨텍스트를 비운 뒤 새 작업을 받습니다.",
  switchClearHint: "한 세션이 {{interval}} 이상 지난 후 작업 전환 시.",
  switchClearAfter: "최소 세션 지속 시간",
  switchClearHeld: "에이전트가 하위 에이전트를 실행 중이면 비우기를 기다립니다. 비우기 명령이 없는 엔진은 그대로 둡니다.",
  switchClearCodexSize: "Codex 에이전트는 이 설정이 꺼져 있어도 대화 파일이 100 MB를 넘으면 비워집니다."
};
const schedulesSection$1 = {
  justNow: "방금",
  ago: "{{unit}} 전",
  "in": "{{unit}} 후",
  summaryNone: "없음",
  summary: "{{total}}개 중 {{on}}개 켜짐",
  nothingScheduled: "아직 예약된 일정이 없습니다.",
  addSchedule: "일정 추가",
  newSchedule: "새 일정",
  label: "레이블",
  labelPlaceholder: "이 실행의 목적",
  goesTo: "받는 대상",
  everyone: "모두",
  prompt: "프롬프트",
  promptPlaceholder: "실행할 때마다 그대로 보냅니다.",
  fired: "{{time}} 실행됨",
  notFired: "아직 실행 안 됨",
  next: "다음: {{time}}",
  beat: "♥ 하트비트",
  noPrompt: "프롬프트가 설정되지 않았습니다.",
  saved: "저장됨",
  when: "실행 시점",
  beatCeiling: "하트비트는 플로어가 얼마나 조용한지에 맞춰 조절되므로, 이 값은 정확한 간격이 아니라 상한입니다."
};
const webhooksSection$1 = {
  summaryNone: "없음",
  summary: "{{count}} · {{state}}",
  live: "활성",
  offline: "오프라인",
  intro: "URL과 해당 시크릿을 가진 사람은 누구나 작업을 보낼 수 있습니다. 엔드포인트마다 고유한 시크릿이 있으므로, 한 호출자를 취소해도 다른 호출자에게는 영향이 없습니다.",
  noEndpoints: "아직 엔드포인트가 없습니다.",
  minting: "생성 중…",
  addWebhook: "웹훅 추가",
  newEndpointHint: "새 엔드포인트는 꺼진 상태로 시작합니다. URL과 시크릿을 복사한 뒤 켜세요.",
  unnamed: "이름 없음",
  reachable: "연결 가능",
  noUrlYet: "아직 URL 없음",
  serverOffline: "서버 오프라인",
  name: "이름",
  namePlaceholder: "호출하는 주체",
  postTo: "POST 대상",
  noAddressYet: "이 엔드포인트에는 아직 공개 주소가 없습니다. 터널이 연결되면 나타납니다.",
  serverNotListening: "웹훅 서버가 수신 대기 중이 아니어서 아직 알려 줄 주소가 없습니다.",
  secret: "시크릿",
  secretHint: "호출자는 이 값을 x-md-webhook-secret 헤더에 담아 보냅니다.",
  trust: "신뢰",
  bodySchema: "본문 스키마",
  editSchema: "스키마 편집",
  schemaDesc: "수신 본문이 따라야 할 형식",
  notValidJson: "올바른 JSON이 아닙니다: {{error}}. 저장된 것은 없습니다.",
  saved: "저장됨",
  saveSchema: "스키마 저장",
  sure: "확실합니까?",
  deleteIt: "삭제",
  keep: "유지"
};
const triggersUi$1 = {
  custom: "사용자 지정",
  customEllipsis: "사용자 지정…",
  min: "분",
  every: "간격…",
  onDays: "요일 지정…",
  at: "시각",
  weekdays: "평일",
  everyDay: "매일",
  pickDayHint: "요일을 하나 이상 선택하세요. 그렇지 않으면 실행되지 않습니다."
};
const triggerHistory$1 = {
  justNow: "방금",
  ago: "{{unit}} 전",
  "in": "{{unit}} 후",
  kindDirective: "지시",
  kindCommunication: "소통",
  decisionPending: "확인 필요",
  decisionApproved: "승인됨",
  decisionRejected: "거부됨",
  decisionAuto: "자동 허용됨",
  emptyMessage: "(빈 메시지)",
  showLess: "간단히 보기",
  showAll: "{{count}}자 모두 보기",
  tailRejected: "거부했습니다. 하이브에 아무것도 보내지 않았습니다.",
  tailNoReply: "아직 답변이 없습니다. {{godName}}이(가) 처리하고 있습니다.",
  waitingForYou: "확인 대기 중",
  unnamedSource: "이름 없는 소스",
  from: "발신",
  to: "수신",
  unknown: "알 수 없음",
  theySent: "받은 내용",
  weReplied: "보낸 답변",
  weSent: "보낸 내용",
  pendingDirectiveDesc: "승인하면 {{godName}}에게 전달되고, 하이브가 이 작업을 시작합니다. 거부하면 버려지며 아무것도 실행되지 않습니다.",
  pendingDesc: "승인하면 {{godName}}이(가) 읽습니다. 거부하면 버려지며 아무것도 실행되지 않습니다.",
  approveTitle: "이 메시지를 {{godName}}에게 전달",
  oneSec: "잠시만…",
  approve: "승인",
  rejectTitle: "이 메시지를 버립니다. 아무것도 보내지 않습니다",
  reject: "거부",
  task: "작업 {{id}}",
  sectionWebhooks: "웹훅",
  sectionWebhooksBlurb: "웹훅 엔드포인트로 들어온 모든 메시지와 {{godName}}이(가) 보낸 답변입니다.",
  heldOne: "메시지 1개가 승인 또는 거부를 기다리며 보류 중입니다.",
  heldMany: "메시지 {{count}}개가 승인 또는 거부를 기다리며 보류 중입니다.",
  decideFailed: "처리되지 않았습니다. 다시 시도하세요.",
  clearFailed: "지울 수 없습니다. 다시 시도하세요.",
  emptyWebhookTitle: "아직 웹훅 메시지가 없습니다.",
  emptyWebhookBody: "엔드포인트로 무언가 들어오면 여기에 표시되고, 그 아래에 {{godName}}의 답변이 나타납니다. 아직 들어온 호출이 없습니다. 공유할 URL을 받으려면 웹훅에서 엔드포인트를 추가하세요.",
  clearConfirm: "메시지 {{count}}개를 모두 삭제할까요? 기록은 영구히 사라집니다.",
  deleteThem: "삭제",
  keepThem: "유지",
  clearHistoryTitle: "이 섹션의 기록 삭제",
  clearHistory: "기록 지우기"
};
const fileTree$1 = {
  loading: "불러오는 중…",
  copyPathTitle: "경로를 클립보드에 복사",
  namePlaceholder: "이름",
  newFile: "새 파일",
  newFolder: "새 폴더",
  rename: "이름 변경",
  copyPath: "경로 복사",
  moveToBin: "휴지통으로 이동"
};
const fileEditor$1 = {
  file: "파일",
  edit: "편집",
  preview: "미리보기",
  editTitle: "소스 편집",
  previewTitle: "렌더링된 미리보기 (저장된 파일 기준)",
  openInIde: "IDE에서 열기",
  openInIdeTitle: "전체 IDE에서 이 파일 열기",
  closeTitle: "닫기 (Esc)"
};
const gitTab$1 = {
  notARepo: "git 저장소가 아닙니다.",
  notARepoHint: "에이전트의 터미널에서 git init을 실행하세요.",
  detachedHead: "분리된 HEAD",
  refresh: "새로고침",
  sectionStatus: "상태",
  sectionBranches: "브랜치",
  sectionLog: "로그",
  staged: "스테이징됨",
  changes: "변경 사항",
  untracked: "추적 안 됨",
  clean: "작업 트리 깨끗함",
  noCommits: "아직 커밋 없음",
  modified: "수정됨",
  added: "추가됨",
  deleted: "삭제됨",
  renamed: "이름 변경됨",
  unmerged: "병합 안 됨",
  copyPath: "경로 복사"
};
const fullscreenTerminal$1 = {
  showAgentList: "에이전트 목록 표시",
  hideAgentList: "에이전트 목록 숨기기 (터미널 전체 너비)",
  lightTheme: "라이트 테마로 전환",
  darkTheme: "다크 테마로 전환",
  toggleTheme: "다크 모드 전환",
  exitFullscreen: "집중 모드 종료 (Esc)",
  addAgent: "에이전트 추가",
  respawnTitle: "지난 세션에서 다시 생성: {{names}}. 같은 ID, 메모리, 받은 편지함이 자동으로 다시 연결됩니다",
  contextTitle: "컨텍스트: {{used}} / {{limit}} 토큰 ({{pct}}%)",
  modelTitle: "모델: {{model}}",
  cliDefault: "CLI 기본값",
  closeAgent: "{{name}} 닫기: 프로세스를 끝내고 에이전트를 보관합니다",
  ideTip: "IDE 열기: {{name}}의 작업 공간에서 파일을 탐색하고 편집하며, 커밋되지 않은 변경 사항을 확인합니다.",
  openIdeAria: "IDE 열기",
  openTerminalTip: "{{cwd}}에서 시스템 터미널 앱을 엽니다. 에이전트 자체 터미널과 별개인, 이 에이전트 폴더의 일반 셸입니다.",
  openTerminalAria: "이 에이전트 폴더에서 시스템 터미널 열기"
};
const memoryPanel$1 = {
  pill: "🧠 메모리",
  pillActive: "🧠 메모리",
  openTitle: "에이전트가 쌓아 온 공유 메모리 검색",
  title: "하이브 메모리",
  intro: "에이전트가 세션을 넘어 기억하고 서로 공유하는 내용입니다. 정확한 단어뿐 아니라 의미로도 검색할 수 있습니다.",
  notSetUp: "설정 안 됨",
  onReady: "켜짐 · 준비됨",
  onGettingReady: "켜짐 · 준비 중…",
  turnOff: "끄기",
  turnOn: "켜기",
  notInstalled: "의미 기반 검색이 아직 설치되지 않았습니다.",
  setUpInPrereqs: "사전 요구 사항에서 설정 →",
  plainNotesStill: "이 기능이 없어도 에이전트는 일반 메모를 계속 남깁니다.",
  searchLanguage: "검색 언어",
  modelFast: "빠름",
  modelFastDetail: "영어 전용 · ~90 MB",
  modelMultilingual: "다국어",
  modelMultilingualDetail: "모든 언어 · ~300 MB",
  searchPlaceholder: "의미로 검색…",
  nothingMatched: "아직 일치하는 항목이 없습니다.",
  searchFailed: "검색할 수 없음"
};
const threads$1 = {
  noSubject: "(제목 없음)",
  empty: "아직 대화가 없습니다. 이 에이전트가 받는 메시지가 여기에 스레드로 표시됩니다.",
  less: "접기",
  more: "더 보기",
  replyPlaceholder: "{{name}}에게 답장…",
  send: "보내기"
};
const skillsTab$1 = {
  installed: "설치됨",
  browse: "둘러보기",
  searchInstalled: "설치된 스킬 검색…",
  searchCatalog: "스킬 카탈로그 검색…",
  categoryTitle: "카탈로그에 게시된 카테고리",
  allCategories: "모든 카테고리",
  allPublishers: "모든 게시자",
  loading: "불러오는 중…",
  refresh: "새로고침",
  scanning: "검사 중…",
  noSkillsInstalled: "아직 설치된 스킬이 없습니다. 둘러보기를 열어 사용 가능한 스킬을 확인하세요.",
  nothingMatches: "검색과 일치하는 항목이 없습니다.",
  openFolder: "폴더 열기",
  shipsWithApp: "앱 기본 제공",
  deleteConfirm: "{{name}}을(를) 삭제할까요?",
  removing: "제거 중…",
  uninstall: "제거",
  loadingCatalog: "카탈로그 불러오는 중…",
  cachedCopy: "캐시된 사본을 표시합니다: {{error}}.",
  matching: "{{count}}개 일치",
  matchingFirst: "{{count}}개 일치 · 처음 {{shown}}개 표시",
  curatedBy: "abubakarsiddik31/claude-skills-collection 선별",
  installing: "설치 중…",
  install: "설치",
  learnMore: "자세히 보기",
  installFailed: "설치 실패",
  removeFailed: "제거할 수 없음",
  uninstallFailed: "제거 실패",
  catalogUnreachable: "카탈로그에 연결할 수 없음"
};
const workersTab$1 = {
  stopping: "중지 중",
  working: "작업 중",
  liveWorkers: "실행 중인 임시 에이전트",
  liveIntro: "{{godName}}이(가) 작업 하나마다 시작하는 임시 에이전트입니다. 끝까지 실행하고 스레드에 답한 뒤 정리됩니다.",
  noneRunning: "지금 실행 중인 임시 에이전트가 없습니다.",
  repliesToSlack: "Slack 스레드에 답장",
  stoppingEllipsis: "중지 중…",
  stop: "중지",
  workerIdTitle: "임시 에이전트 / PTY ID",
  baseBranchTitle: "워크트리를 만든 기준 브랜치",
  base: "기준: {{branch}}",
  upSinceTitle: "생성 후 경과 시간",
  up: "실행 {{age}}",
  idleTitle: "마지막 터미널 출력 후 경과 시간",
  ptyGone: "PTY 없음",
  idle: "유휴 {{age}}",
  tokensTitle: "누적 토큰 (입력+출력+캐시)",
  tokens: "토큰 {{value}}",
  uncapped: "한도 없음",
  preserved: "보존된 워크트리 ({{count}})",
  preservedIntro: "통합되지 않은 작업이 워크트리에 남은 채 끝난 임시 에이전트입니다. 자동으로 버리지 않고 보관하며, 작업이 기준 브랜치에 반영되면 정리합니다.",
  keptAgo: "{{age}} 전 보관"
};
const memoryGraph$1 = {
  topics: "주제",
  refresh: "새로고침",
  readingMemory: "메모리 읽는 중…",
  topicsShown: "주제 {{total}}개 중 {{shown}}개 표시",
  loadingMemory: "메모리 불러오는 중…",
  messageLinks: "메시지 링크 {{count}}개",
  knowsAbout: "{{a}}이(가) “{{b}}”에 대해 알고 있음",
  messagesLast: "메시지 {{count}}개 · 마지막: {{act}}",
  noMemory: "아직 기록된 메모리가 없습니다.",
  legendRequest: "요청",
  legendQuery: "질의",
  legendPropose: "제안",
  legendAgreeDone: "동의/완료",
  legendRefuse: "거절",
  legendInformTopic: "알림/주제"
};
const integrations$1 = {
  where: {
    officeKey: {
      here: "이 컴퓨터는 xAI 키를 보관하지 않습니다. 여기의 Grok은 자체 로그인을 사용합니다.",
      cloudLine: "Cloud Office의 Grok은 활성 xAI 로그인이 없을 때 이 키를 사용하며, 토큰 단위로 과금됩니다. Cloud Office의 Claude Code 및 Codex 에이전트도 이 키를 읽을 수 있습니다. 저장 후 시작한 에이전트가 받습니다.",
      kept: "Cloud Office에 키가 보관되어 있습니다. 다시 표시되지 않습니다.",
      removing: "저장하면 Cloud Office에서 제거됩니다.",
      placeholder: "키 붙여 넣기",
      replace: "바꾸려면 새 키를 붙여 넣기",
      label: "Cloud Office용 xAI 키"
    },
    title: "실행 위치",
    here: "이 컴퓨터",
    cloud: "Cloud Office",
    chip: {
      here: "이 컴퓨터",
      cloud: "Cloud Office",
      both: "둘 다",
      off: "끔"
    },
    hereOn: "켜짐. 이 컴퓨터의 에이전트가 사용할 수 있습니다.",
    hereOff: "이 컴퓨터에서 꺼짐.",
    cloudOn: "켜짐. 이 컴퓨터가 잠자는 동안에도 Cloud Office의 에이전트가 사용할 수 있습니다.",
    cloudOff: "Cloud Office에서 꺼짐.",
    noOffice: "아직 Cloud Office가 없습니다. 이 컴퓨터가 잠자는 동안 에이전트를 실행합니다.",
    rent: "Cloud Office 빌리기",
    notSetUp: "Cloud Office가 설정되지 않았습니다. 요금제에 포함되어 있습니다.",
    setUp: "설정",
    away: "지금은 이 컴퓨터에 연결되어 있지 않습니다. 사이드바에서 Cloud Office를 열면 여기에서 모두 볼 수 있습니다.",
    asleep: "지금은 잠자기 상태입니다. Cloud Office를 깨우면 여기에서 모두 볼 수 있습니다.",
    notYet: "아직 사용할 수 없음",
    connHere: "켜짐. 키는 이 컴퓨터에 남습니다.",
    connNotYet: "여기에 붙여 넣은 연결은 아직 Cloud Office에 닿지 않습니다.",
    ghHere: "이 컴퓨터의 에이전트가 내 토큰을 사용합니다.",
    keyHere: "이 키가 필요한 이 컴퓨터의 엔진이 사용합니다.",
    keyCloud: "켜면 이 키를 받는 Cloud Office의 엔진이 자체 로그인 대신 이 키를 사용하며, 토큰 단위로 과금됩니다. Cloud Office의 Claude Code 및 Codex 에이전트도 이 키를 읽을 수 있습니다. 저장 후 시작한 에이전트가 받습니다.",
    keyNotYet: "AI 제공자 키는 아직 Cloud Office에 닿지 않습니다.",
    secretHere: "이 컴퓨터에 저장됨. 이 컴퓨터의 에이전트가 읽을 수 있습니다.",
    slack: {
      answersIn: "응답 위치",
      cloudLine: "이 컴퓨터가 잠자는 동안에도 작동합니다.",
      hereLine: "이 컴퓨터가 깨어 있는 동안만.",
      now: "지금 여기서 응답 중.",
      pickedForYou: "추천 선택.",
      notSetUp: "설정이 끝나면 Slack은 {{place}}에서 응답합니다.",
      moves: "저장하면 Slack이 {{place}}(으)로 옮겨집니다.",
      placeHere: "이 컴퓨터",
      placeCloud: "{{office}}",
      postTitle: "에이전트가 Slack에 게시할 수 있음",
      postLine: "에이전트는 답장뿐 아니라 Slack에서 메시지를 시작할 수 있습니다.",
      postOn: "에이전트가 여기서 메시지를 시작할 수 있습니다.",
      postOff: "에이전트는 여기서 답장만 합니다.",
      postSetUp: "먼저 Slack을 설정한 다음 에이전트가 어디서 게시할지 고르세요.",
      postNotHere: "지금은 Slack이 응답하는 곳만 게시할 수 있습니다.",
      postNotSaved: "Cloud Office의 게시 설정을 저장하지 못했습니다."
    }
  },
  nango: {
    item: {
      title: "Nango로 연결",
      line: "Nango로 보호되는 연동",
      connected: "{{n}}개 연결됨"
    },
    search: "연동 검색",
    connected: "연결됨",
    all: "모든 연동",
    edit: "편집",
    remove: "제거",
    open: "페이지 열기",
    card: {
      notCallable: "에이전트가 아직 호출할 수 없음"
    },
    editNote: "이 계정에 다시 로그인하는 기능은 아직 없습니다. 다른 계정을 쓰려면 이 계정을 제거하고 다시 연결하세요.",
    again: "다시 로그인",
    againLine: "Nango를 통해 {{app}}에 다시 로그인합니다. 같은 계정이나 다른 계정 모두 됩니다. 에이전트와 실행 위치는 그대로입니다.",
    waiting: "브라우저에서 마무리하세요. 로그인이 끝나면 계정이 여기에 자동으로 표시됩니다.",
    againWaiting: "브라우저에서 마무리하세요. 다시 로그인하면 여기가 자동으로 업데이트됩니다.",
    againExpired: "로그인 페이지가 만료되었습니다. 다시 로그인을 눌러 새 페이지를 여세요.",
    againFailed: "다시 로그인을 시작하지 못했습니다. 다시 시도하거나, 제거한 뒤 다시 연결하세요.",
    againHere: "다시 로그인하려면 이 Mac의 창을 여세요.",
    againToast: "{{provider}}에 다시 로그인했습니다.",
    done: "완료",
    connectedLine: "{{app}}이(가) 연결되었습니다.",
    againDone: "{{app}}에 다시 로그인했습니다."
  },
  hub: {
    head: {
      title: "연동",
      summary: "설정됨 {{set}} · 확인 필요: {{look}}"
    },
    mach: {
      here: "이 컴퓨터",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "앱 및 서비스",
      providers: "AI 제공자",
      keys: "키 및 시크릿"
    },
    kind: {
      "in": "들어오는 이벤트",
      inBody: "외부에서 일이 생기면 오피스가 깨어나 처리합니다.",
      use: "에이전트가 사용 가능",
      useBody: "에이전트가 로그인이나 API 토큰으로 다른 서비스에서 작업합니다.",
      count: "{{n}}개 켜짐",
      all: "모두 보기"
    },
    name: {
      account: "{{app}} 계정",
      slackApp: "Slack 앱",
      githubGit: "git 및 gh용 GitHub"
    },
    preset: {
      token: {
        use: "API 토큰, 에이전트가 사용 가능",
        both: "API 토큰, 작업을 가져옴, 에이전트가 사용 가능"
      }
    },
    list: {
      search: "앱 및 서비스 검색",
      connected: "연결됨",
      elsewhere: "다른 오피스에 있음",
      webhooks: "웹훅",
      others: "모든 앱 및 서비스",
      custom: "사용자 지정 API",
      nango: "Nango로 로그인",
      preset: "프리셋",
      addHook: "웹훅 추가",
      none: "일치하는 항목이 없습니다."
    },
    line: {
      "in": "작업을 가져옴",
      use: "에이전트가 사용 가능",
      both: "작업을 가져옴, 에이전트가 사용 가능",
      answered: "응답: {{name}}",
      repos: "저장소 {{n}}개",
      allRepos: "모든 저장소",
      keyFailed: "키 실패"
    },
    chip: {
      on: "켜짐",
      off: "꺼짐",
      live: "활성",
      look: "확인 필요",
      connected: "연결됨",
      soon: "곧 제공",
      waiting: "GitHub 대기 중",
      token: "토큰으로 연결됨"
    },
    sec: {
      "in": "들어오는 이벤트",
      use: "에이전트가 할 수 있는 일",
      activity: "활동"
    },
    "in": {
      off: "꺼짐. 연결해도 이 항목은 켜지지 않습니다.",
      "switch": "이런 일이 생기면 오피스 깨우기",
      pr: "풀 리퀘스트",
      issues: "이슈",
      checks: "실패한 검사",
      push: "푸시",
      who: "응답 담당",
      address: "{{app}}에 붙여넣을 주소",
      secret: "시크릿",
      copy: "복사",
      noEvents: "{{app}}은(는) 자체적으로 이벤트를 보내지 않습니다. {{app}}에서 오피스를 깨우려면 웹훅을 추가하세요."
    },
    use: {
      gh: {
        line: "연결 하나로 충분합니다. 이 컴퓨터와 Cloud Office에서 git, gh, GitHub API가 모두 이 연결을 사용합니다.",
        connect: "GitHub 연결",
        waiting: "브라우저에서 마무리하세요. 이 페이지는 자동으로 업데이트됩니다.",
        account: "GitHub 로그인 계정: {{who}}",
        can: "에이전트는 이 저장소에서 git으로 클론하고 푸시하며, gh를 사용하고, 이슈와 풀 리퀘스트를 읽고 변경할 수 있습니다.",
        adv: "GitHub Enterprise 또는 다른 호스트: 토큰 사용",
        host: "호스트",
        old: "이전에 설정한 GitHub 토큰이 두 개 있습니다: GitHub API와 Git 저장소. 계속 작동합니다. 한 번 연결하면 둘 다 대체됩니다.",
        tokenOnly: "토큰을 붙여넣으세요. git, gh, GitHub API가 모두 이 토큰을 사용합니다.",
        tokened: "토큰으로 연결되었습니다. git, gh, GitHub API가 모두 이 토큰을 사용합니다. 접근할 수 있는 저장소는 토큰에 따라 정해집니다.",
        cloudLine: "이 컴퓨터의 토큰 사본을 Cloud Office로 보냅니다. 그곳에서 git, gh, GitHub API가 이 토큰을 사용합니다.",
        cloudNoToken: "먼저 이 컴퓨터에서 GitHub를 연결하거나, Cloud Office 창에서 설정하세요.",
        restart: "실행 중인 에이전트는 재시작할 때 새 토큰을 받습니다."
      },
      repos: "저장소",
      reposAll: "모든 저장소",
      reposSel: "선택한 저장소",
      reposMore: "목록에 없다면 GitHub에서 추가하세요",
      agents: "사용할 에이전트",
      agentsAll: "모든 에이전트",
      agentsSel: "선택한 에이전트",
      token: "API 토큰",
      tokenSave: "에이전트는 토큰을 볼 수 없습니다.",
      customHelp: "기본 URL을 원하는 REST API로 지정한 뒤, 키 전달 방식을 고르세요: bearer 토큰, 직접 이름을 정한 헤더, 접두어가 붙은 헤더, 쿼리 매개변수, HTTP basic, 또는 없음.",
      moreFields: "추가 설정",
      test: "연결 테스트",
      disconnect: "연결 해제",
      connect: "연결",
      cloudSw: "Cloud Office에서 사용",
      noAct: "웹훅은 이벤트를 가져오기만 합니다. 여기에는 에이전트가 작업할 수 있게 하는 항목이 없습니다.",
      soon: "{{app}} 로그인은 곧 제공됩니다. 아직 설정할 것이 없습니다.",
      keyFailed: "이 키는 테스트에 실패했습니다. 통과할 때까지 에이전트는 {{app}}을(를) 사용할 수 없습니다.",
      signedIn: "에이전트는 {{app}} 로그인을 사용합니다. 비밀번호나 토큰은 볼 수 없습니다."
    },
    sl: {
      what: "사람들이 Slack에서 오피스에 메시지를 보내면, 선택한 에이전트가 스레드에서 답합니다.",
      line: "Slack 창구",
      useLine: "에이전트는 이 창구로만 답합니다. 에이전트가 다른 곳을 읽거나 게시하는 서비스로는 Slack을 제공하지 않습니다.",
      post: "Slack에 자체적으로 게시",
      postLine: "Slack에서 시작되지 않은 업데이트도 게시합니다.",
      setup: "설정: 토큰 및 채널",
      bot: "봇 토큰",
      app: "앱 토큰",
      channel: "채널 ID",
      manifest: "매니페스트 복사"
    },
    cl: {
      hook: "Cloud Office는 아직 웹훅 호출을 받을 수 없습니다."
    },
    foot: {
      idle: "자동으로 저장되지 않습니다. 변경 사항을 적용하려면 저장을 누르세요.",
      discard: "변경 취소",
      save: "저장"
    },
    cancel: "취소",
    prov: {
      line: "에이전트 엔진이 사용하는 키입니다."
    },
    keys: {
      line: "에이전트가 이름으로 불러 쓰는 개인 시크릿입니다."
    },
    key: {
      saved: "저장됨",
      unset: "설정 안 됨"
    }
  },
  slack: {
    answersIn: {
      title: "응답 위치",
      desc: "Slack 앱 하나는 오피스 하나에서만 응답합니다. 옮기면 먼저 지금 응답하는 곳에서 Slack이 꺼집니다.",
      auto: "자동 (현재 {{office}})",
      here: "{{office}} (이 컴퓨터)",
      moving: "옮기는 중",
      moved: {
        word: "이제 Slack은 {{office}}에서 응답합니다.",
        offHere: "이 컴퓨터에서는 꺼졌습니다.",
        offThere: "{{office}}에서는 꺼졌습니다."
      },
      still: "바뀐 것은 없습니다. Slack은 여전히 {{where}}에서 응답합니다.",
      unreachable: "{{office}}에 연결할 수 없습니다.",
      refused: "{{office}}에서 거부했습니다.",
      badTarget: "여기서는 알 수 없는 오피스입니다.",
      failed: "Slack을 옮길 수 없습니다.",
      force: {
        word: "{{office}}에 연결할 수 없어 그곳의 Slack이 아직 켜져 있을 수 있습니다.",
        text: "그래도 여기서 켜면 {{office}}에 연결될 때까지 양쪽 모두 응답할 수 있으며, 메시지가 둘로 나뉩니다.",
        button: "그래도 여기서 켜기"
      },
      forced: {
        word: "이제 Slack은 이 컴퓨터에서 응답합니다.",
        text: "Cloud Office에 연결할 수 없어 그곳의 Slack이 아직 켜져 있을 수 있습니다. 연결될 때까지 양쪽 모두 응답할 수 있으며, 메시지가 둘로 나뉩니다."
      },
      missing: {
        word: "Slack이 아직 설정되지 않았습니다.",
        text: "먼저 이 컴퓨터에서 Slack을 연결한 뒤, 응답할 곳을 선택하세요."
      },
      tryAgain: "다시 시도",
      rowLine: "Slack이 응답할 오피스를 선택하세요.",
      whose: "Slack 앱은 이 컴퓨터의 것으로, 이 컴퓨터의 창에서 설정됩니다. 옮기면 해당 오피스로 넘어갑니다."
    }
  },
  errLabel: "레이블을 입력하세요.",
  errId: "레이블에서 유효한 ID를 만들 수 없습니다.",
  errBaseUrl: "기본 URL이 필요합니다.",
  errBaseUrlFormat: "기본 URL은 https://여야 합니다 (로컬 대상은 http://127.0.0.1 / localhost).",
  errHeader: '헤더 이름은 A-Z, 0-9 또는 "-"로 된 1-64자여야 합니다.',
  couldNotSave: "저장할 수 없습니다.",
  added: "연동을 추가했습니다.",
  updated: "연동을 업데이트했습니다.",
  removed: "“{{label}}”을(를) 제거했습니다.",
  couldNotRemove: "제거할 수 없습니다.",
  testFailed: "테스트를 실행할 수 없습니다.",
  connected: "✓ 연결됨",
  connectedWith: "✓ 연결됨 ({{status}})",
  failed: "✕",
  backToList: "← 연동",
  pickTemplate: "템플릿 선택",
  galleryDesc: "연결할 대상을 선택하세요. 템플릿이 기본값을 정합니다. 목록에 없으면 Custom REST를 선택하세요.",
  anyHttpApi: "모든 HTTP API",
  "continue": "계속",
  backToTemplates: "← 템플릿",
  needsSecret: "{{label}} 필요",
  publicApi: "공개 API: 시크릿 필요 없음",
  label: "레이블",
  labelHint: "목록에 표시됩니다. ID",
  fixed: "고정",
  baseUrl: "기본 URL",
  baseUrlHint: "{{label}} 템플릿이 정한 값입니다.",
  preset: "사전 설정",
  authentication: "인증",
  setByTemplate: "템플릿에서 설정",
  headerName: "헤더 이름",
  headerHint: "시크릿은 {{header}}: <secret> 형식으로 전송됩니다.",
  saved: "저장됨",
  replaceKey: "키 교체",
  pasteYour: "붙여넣기:",
  writeOnly: "쓰기 전용",
  secretDesc: "메인 프로세스에서 암호화되며 다시 표시되지 않습니다. 바꾸려면 새 키를 붙여넣으세요. 이전 키는 다시 읽을 수 없습니다.",
  blankKeepsKey: "저장된 키를 유지하려면 비워 두세요.",
  availability: "사용 가능 여부",
  enabled: "사용",
  disabled: "사용 안 함",
  availableToAll: "✓ 모든 임시 에이전트가 사용 가능",
  notAvailableYet: "아직 임시 에이전트가 사용할 수 없음",
  addSecretToEnable: "사용하려면 시크릿을 추가하고 활성화하세요.",
  readyOnceSaved: "저장하면 준비됩니다.",
  disabledNoUse: "비활성화됨. 어떤 임시 에이전트도 사용할 수 없습니다.",
  v1Note: "활성화된 연동은 모든 임시 에이전트에 부여됩니다. 임시 에이전트별 범위 지정은 곧 제공됩니다.",
  testConnection: "연결 테스트",
  testing: "테스트 중…",
  testAfterSave: "먼저 연동을 저장한 뒤 실제 연결을 테스트하세요.",
  testLiveDesc: "저장된 시크릿으로 기본 URL에 실시간 읽기 전용 확인 요청을 보냅니다.",
  saveIntegration: "연동 저장",
  saveChanges: "변경 사항 저장",
  title: "연동",
  titleDesc: "외부 도구를 연결해 에이전트가 읽고 작업할 수 있게 하세요. 시크릿은 메인 프로세스에서 암호화되어 저장되며 다시 표시되지 않습니다.",
  addIntegration: "연동 추가",
  empty: "아직 연동이 없습니다. 에이전트가 사용할 수 있도록 GitHub나 사용자 지정 REST API를 연결하세요.",
  addFirst: "첫 연동 추가",
  count: "연동 {{count}}개 · 임시 에이전트용 {{usable}}개",
  needsSecretShort: "시크릿 필요",
  test: "테스트",
  edit: "편집",
  screen: {
    greyed: {
      inbound: {
        cloud: "Cloud Office는 아직 웹훅 호출을 받을 수 없습니다."
      },
      slack: {
        cloud: "Cloud Office는 아직 Slack 메시지를 받을 수 없습니다.",
        name: "Slack 메시지"
      }
    },
    title: "연동",
    summary: "설정됨 {{set}} · 확인 필요 {{look}}",
    orchestrator: "오케스트레이터",
    listLabel: "연동 목록",
    search: "연동 및 키 검색",
    filter: {
      label: "표시",
      all: "전체",
      look: "확인 필요"
    },
    group: {
      connected: "연결된 앱",
      providers: "제공자",
      chat: "채팅 앱",
      webhooks: "웹훅",
      apps: "에이전트가 사용하는 앱",
      keys: "키 및 시크릿",
      accounts: "내 계정"
    },
    run: {
      providers: "AI 제공자",
      custom: "사용자 지정 시크릿"
    },
    notAdded: "아직 추가되지 않았습니다. 에이전트는 키를 볼 수 없습니다.",
    addApp: "앱 추가",
    noneConnected: "아직 연결된 항목이 없습니다. 아래에서 앱을 선택하세요.",
    webhookBadge: "웹훅",
    providerKey: {
      set: "{{name}}: 키 저장됨",
      unset: "{{name}}: 아직 키 없음"
    },
    keysPage: {
      title: "키 및 시크릿",
      line: "제공자 키 {{total}}개 중 {{set}}개 · 직접 추가 {{custom}}개",
      chip: "{{n}}개 저장됨",
      back: "모든 키 및 시크릿",
      noSecrets: "아직 직접 추가한 시크릿이 없습니다."
    },
    addWebhook: "웹훅 추가",
    addSecret: "시크릿 추가",
    newSecret: "새 시크릿",
    nothingLooks: "확인할 항목이 없습니다.",
    needLookCount: "확인 필요: {{count}}",
    pickOne: "왼쪽에서 연동을 선택하세요.",
    on: "켬",
    off: "끔",
    answeredBy: "응답 담당",
    tab: {
      label: "{{name}} 섹션",
      setup: "설정",
      who: "응답 담당자",
      activity: "활동"
    },
    foot: {
      idle: "자동으로 저장되지 않습니다. 변경 사항을 적용하려면 저장을 누르세요."
    },
    chip: {
      slack: {
        off: "끔",
        needs: "설정 필요",
        events: "이벤트 필요",
        live: "작동 중",
        down: "연결 안 됨",
        starting: "시작 중",
        moved: "오피스에서 응답"
      },
      hook: {
        unsaved: "저장 안 됨",
        off: "끔",
        creating: "시작 중",
        ready: "켬",
        failed: "확인 필요",
        removing: "저장 시 제거"
      },
      conn: {
        off: "끔",
        needsKey: "키 필요",
        failed: "확인 필요",
        passed: "켬",
        ready: "켬",
        removing: "저장 시 제거",
        unsaved: "저장 안 됨"
      },
      key: {
        saved: "저장됨",
        unset: "설정 안 됨",
        pending: "저장 안 됨"
      }
    },
    line: {
      off: "끔",
      starting: "시작 중",
      slackMoved: "{{office}}에서 응답합니다.",
      slackMovedElsewhere: "다른 오피스에서 응답합니다.",
      answeredBy: "응답: {{name}}",
      offAnsweredBy: "끔. 켜면 {{name}}이(가) 응답",
      liveIn: "{{team}}에서 작동 중",
      addedOnSave: "저장을 누르면 추가됨",
      removedOnSave: "저장을 누르면 제거됨",
      hookFailed: "주소를 만들 수 없음",
      hookCreating: "주소 만드는 중",
      customSecret: "모든 에이전트가 읽을 수 있음",
      conn: {
        off: "끔. 에이전트가 호출할 수 없음",
        needsKey: "키 필요",
        failed: "키 테스트 실패",
        passed: "연결됨, 테스트 통과",
        ready: "연결됨"
      }
    },
    slack: {
      needsEvents: "필요한 이벤트: {{events}}",
      checkAgain: "다시 확인",
      workspace: "{{team}} 작업 공간"
    },
    who: {
      webhookLead: "이 웹훅으로 들어온 호출을 받을 대상입니다. 자체 에이전트가 없는 웹훅은 아래 기본값으로 전달됩니다. 그 에이전트가 중지되어 있으면 {{godName}}이(가) 응답합니다.",
      thisWebhook: "이 웹훅",
      defaultShared: "에이전트를 지정하지 않은 모든 웹훅이 공유합니다."
    },
    key: {
      value: "키",
      replace: "새 값",
      stored: "저장됨. 바꾸려면 새 값을 입력하세요"
    },
    conn: {
      removeOnSave: "저장을 누르면 이 연결이 제거됩니다."
    },
    activity: {
      reading: "읽는 중",
      empty: "아직 없음",
      emptyLine: "이 연동으로 들어오고 나가는 내용이 최신순으로 여기에 표시됩니다.",
      unsaved: "저장하면 시작됩니다.",
      fallback: {
        "in": "무언가 수신됨",
        out: "무언가 전송됨",
        error: "무언가 실패함",
        info: "무언가 발생함"
      }
    },
    addSheet: {
      customApi: "사용자 지정 API 연동",
      webhook: {
        github: "이슈, 풀 리퀘스트, 푸시",
        linear: "Linear의 이슈와 댓글",
        telegram: "Telegram 봇으로 보낸 메시지",
        custom: "웹 주소를 호출할 수 있는 모든 서비스"
      }
    }
  },
  accounts: {
    confirmLine: "계정을 연결하려면 이 컴퓨터를 확인하세요.",
    tilesHead: "아직 연결 안 됨",
    viaNango: "연결 파트너인 Nango를 통해 로그인합니다.",
    gmailSendOnly: "이 연결은 메일 보내기만 합니다. 에이전트가 메일을 읽게 하려면 엔진에서 직접 Gmail을 연결하세요. Claude Code는 claude.ai의 Gmail 커넥터, Codex는 Gmail 플러그인을 씁니다.",
    tile: {
      "google-mail": "메일 보내기",
      "google-calendar": "캘린더 일정 읽기 및 변경",
      "google-drive": "에이전트가 만든 파일만 읽기 및 변경",
      notion: "공유한 페이지 읽기 및 변경",
      github: "저장소와 이슈 읽기 및 변경",
      linear: "이슈 읽기 및 변경",
      jira: "이슈 읽기 및 변경",
      slack: "메시지 읽기 및 보내기"
    },
    tileOther: "로그인할 때 허용한 범위 읽기 및 변경",
    notCallable: "연결할 수 있지만 에이전트는 아직 사용할 수 없습니다",
    everyAgent: "모든 에이전트",
    useOnMac: "이 Mac에서 사용",
    useInCloud: "Cloud Office에서 사용",
    agentsMac: "이 Mac의 에이전트",
    agentsCloud: "Cloud Office의 에이전트",
    allAgents: "모든 에이전트",
    allAgentsOn: "이 오피스의 모든 에이전트에 켜짐",
    desc: "{{line}}. 이 기능을 켠 에이전트는 그곳에서 내 계정으로 행동합니다.",
    macOff: "'이 Mac에서 사용'이 꺼져 있어 이곳의 에이전트는 사용할 수 없습니다.",
    cloudOff: "'Cloud Office에서 사용'이 꺼져 있어 그곳의 에이전트는 사용할 수 없습니다.",
    noOffice: "아직 이것을 사용하는 Cloud Office가 없습니다.",
    asleep: "이 항목을 변경하려면 Cloud Office를 깨우세요.",
    unreachable: "Cloud Office에 연결할 수 없어 지금은 변경할 수 없습니다.",
    macAgentsHere: "이 Mac의 에이전트입니다. 변경하려면 이 Mac의 창을 여세요.",
    disconnectHere: "연결을 해제하려면 이 Mac의 창을 여세요",
    disconnectSub: "이 Mac과 Cloud Office에서 제거합니다",
    comingSoon: "곧 제공",
    notAvailable: "아직 사용할 수 없음",
    partSaved: "일부 항목이 저장되지 않았습니다. 스위치는 현재 저장된 상태를 보여 줍니다. 다시 시도하세요.",
    keysCloud: "직접 추가한 {{count}}개 중 {{inCloud}}개가 Cloud Office에 있음",
    keysMac: "이 Mac에 직접 추가한 항목 {{count}}개",
    more: "더 보기",
    key: {
      inCloud: "Cloud Office에 사본이 있습니다.",
      onlyHere: "이 Mac에만 있습니다.",
      reserved: "이 Mac에만 있습니다. Cloud Office가 이 이름을 자체적으로 사용합니다. 그곳에서 키를 사용하려면 다른 이름으로 추가하세요.",
      reservedSent: "Cloud Office에 사본이 있지만, Cloud Office가 이 이름을 자체적으로 사용하므로 에이전트에게는 전달되지 않습니다. 이 사본을 제거하려면 끄세요.",
      unreachable: "저장되지 않았습니다. Cloud Office에 연결할 수 없습니다. 키는 여전히 이 Mac에 있습니다.",
      refused: "저장되지 않았습니다. Cloud Office가 사본을 받지 않았습니다. 다시 시도하세요."
    }
  },
  officeHooks: {
    move: {
      busy: "먼저 다른 웹훅 변경을 저장하거나 취소한 뒤, 이 웹훅이 도착할 곳을 고르세요.",
      toCloud: "저장을 누르면 새 비밀 값과 함께 Cloud Office로 옮겨집니다. 그다음 새 주소와 비밀 값을 다른 앱에 붙여 넣으세요.",
      toHere: "저장을 누르면 새 비밀 값과 함께 이 컴퓨터로 옮겨집니다. 그다음 새 주소와 비밀 값을 다른 앱에 붙여 넣으세요.",
      keptHere: "Cloud Office가 {{name}}을(를) 받지 않아 이 컴퓨터에 남습니다.",
      keptCloud: "{{name}}을(를) 이 컴퓨터에 저장하지 못해 Cloud Office에 남습니다.",
      rowCloud: "저장하면 Cloud Office로 옮겨집니다",
      rowHere: "저장하면 이 컴퓨터로 옮겨집니다"
    },
    notAvailable: {
      word: "이 빌드에는 없습니다",
      text: "이 빌드는 Cloud Office로 웹훅 호출을 보낼 수 없습니다. 아무것도 바뀌지 않았습니다."
    },
    reading: "Cloud Office를 읽고 있습니다.",
    unreachable: {
      word: "Cloud Office에 닿지 못했습니다",
      text: "마지막으로 받은 목록입니다. 아무것도 바뀌지 않았습니다.",
      said: "답은 {{error}} 입니다."
    },
    tryAgain: "다시 시도",
    removedOnSave: "저장을 누르면 이 웹훅은 사라집니다.",
    switchLabel: "{{name}}을(를) Cloud Office에서 켜기",
    who: {
      label: "누가 답하나",
      orchestrator: "오피스를 이끄는 조정자",
      orchestratorNamed: "{{name}}, 오피스를 이끄는 조정자"
    },
    address: {
      label: "다른 앱에 붙여 넣을 주소",
      info: "오피스가 켜져 있는 동안에는 이 앱이 닫혀 있어도 이 주소가 살아 있습니다."
    },
    secret: {
      label: "비밀 값",
      once: "지금 복사하세요. 다시 보여 주지 않습니다.",
      set: "비밀 값이 들어 있습니다. 오피스가 가지고 있고 돌려주지 않습니다.",
      none: "아직 비밀 값이 없습니다."
    },
    mode: {
      label: "무엇을 통과시킬까",
      info: "엄격하게 두면 좋다고 할 때까지 모든 메시지를 잡아 둡니다.",
      choice: {
        strict: "모든 메시지를 잡아 두기",
        "allow-all": "모두 통과시키기",
        "communication-only": "메시지는 통과, 일은 잡아 두기"
      }
    },
    held: {
      title: "승인 대기: {{n}}",
      none: "기다리는 것이 없습니다.",
      from: "{{name}}에게서",
      someone: "이름 없는 상대",
      approve: "승인",
      decline: "거절",
      failed: "오피스에 닿지 못했습니다. 아무것도 바뀌지 않았습니다."
    },
    landsIn: {
      label: "도착하는 곳",
      here: {
        title: "이 컴퓨터",
        sub: "이 컴퓨터가 깨어 있는 동안 호출이 여기로 옵니다."
      },
      cloud: {
        title: "Cloud Office",
        sub: "이 앱이 닫혀 있어도 호출이 오피스로 옵니다.",
        none: "아직 Cloud Office가 없습니다. 이 컴퓨터가 잠든 동안에도 호출을 받습니다.",
        notYet: "아직 안 됩니다. Telegram은 봇을 이 컴퓨터로만 보낼 수 있습니다."
      },
      rent: "Cloud Office 빌리기"
    },
    error: {
      officeUnreachable: "Cloud Office에 닿지 못했습니다. 아무것도 바뀌지 않았습니다.",
      tooOld: "Cloud Office가 아직 웹훅 호출을 받을 수 없습니다. 다음 업데이트 뒤에 받습니다.",
      noSecretStore: "오피스가 아직 비밀 값을 보관할 수 없어서 아무것도 저장하지 않았습니다.",
      badSecret: "그 비밀 값은 오피스에 너무 깁니다. 아무것도 저장하지 않았습니다.",
      notSaved: "오피스가 저장하지 않았습니다. 다시 시도하세요."
    }
  }
};
const kanban$1 = {
  count: "작업 {{count}}개",
  newWorkHint: "새 작업은 {{godName}}에게 보내세요 (모니터 탭)",
  colTodo: "할 일",
  colDoing: "진행 중",
  colBlocked: "막힘",
  colDone: "완료",
  openTaskDetails: "작업 세부 정보 열기",
  needsYouTitle: "내 답변 대기 중: 나에게 묻기 탭을 확인하세요",
  dismissTitle: "이 작업 닫기 (보드에서 제거됨)",
  dismissAria: "작업 닫기",
  taskTitle: "작업",
  unassigned: "미할당",
  noDescription: "(이 카드에 설명 없음)",
  humanQA: "사람 질의응답",
  awaitingAnswer: "답변 대기 중: 나에게 묻기 탭",
  dependsOn: "선행 작업",
  assign: "할당",
  priority: "우선순위 {{level}}/5"
};
const queueComposer$1 = {
  recording: "● 녹음 중: 전사하려면 중지를 클릭하세요",
  transcribing: "전사 중…",
  voice: "음성",
  busyQueued: "{{name}} 작업 중: {{count}}개 대기",
  heldFloor: "보류됨: 플로어 전체 전달 일시 중지",
  heldDraft: "보류됨: {{name}}의 터미널 프롬프트에 보내지 않은 텍스트가 있음",
  heldPicker: "보류됨: {{name}}의 터미널에 슬래시 명령 선택기가 열려 있음",
  heldExited: "보류됨: {{name}}의 터미널이 종료됨",
  heldPrompt: "보류됨: {{name}}이(가) 터미널에서 권한이나 답변을 요청하고 있습니다. 그곳에서 답해 주세요. 그때까지 아무것도 입력되지 않습니다",
  wakeUnconfirmed: "확인되지 않음: {{name}}에게 메일을 입력했지만 받았다는 표시가 없습니다. 자동으로 다시 입력하지 않습니다",
  wakeUnconfirmedTitle: "그 메일을 {{name}}에게 한 번 더 입력합니다. 먼저 터미널을 확인하세요. 이미 들어갔을 수 있습니다.",
  sendingOneByOne: "{{name}}에게 하나씩 보내는 중…",
  pausedTitle: '플로어 전체의 자동 전달이 일시 중지되었습니다. 커맨드 센터에서 재개하거나 아래 메시지에서 "지금 보내기"를 사용하세요.',
  dropToAttach: "놓아서 첨부",
  queue: "대기열",
  closePicker: "선택기 닫기",
  recoverPrompt: "프롬프트 복구",
  clearAllTitle: "대기 중인 메시지 모두 지우기",
  clearAll: "모두 지우기",
  removeAttachment: "첨부 파일 제거",
  messagePlaceholder: "{{name}}에게 메시지 보내기",
  busyPlaceholder: "{{name}} 작업 중: 메시지를 대기열에 추가하세요",
  files: "파일",
  folder: "폴더",
  collapse: "이 메시지 접기",
  showFull: "전체 메시지 보기",
  seeLess: "간략히",
  seeMore: "더 보기",
  sendNowTitle: "자동 전달이 일시 중지된 상태에서도 이 메시지를 전달합니다. 대기열 맨 앞으로 이동하며 터미널이 비는 즉시 입력됩니다.",
  sendNow: "지금 보내기",
  sendingWhenFree: "터미널이 비면 보냄…",
  boxGoneChip: "이미 전송되었을 수 있음",
  boxGoneTitle: "앱이 이 메시지가 입력되었는지 확인하기 전에 {{name}}이(가) 다시 시작되었습니다. 대화를 확인한 다음 다시 입력하거나 제거하세요. 그때까지 뒤에 있는 메시지는 전송되지 않습니다.",
  movedChip: "확인되지 않음",
  movedTitle: "{{name}}의 터미널에 입력하고 Enter를 눌렀지만 {{name}}이(가) 프롬프트로 받지 않았습니다. Enter가 화면의 다른 무언가에 답했을 수 있습니다. 자동으로 다시 입력하지 않습니다. 터미널을 확인한 다음 다시 입력하거나 제거하세요. 그때까지 뒤에 있는 메시지는 전송되지 않습니다.",
  stuckChip: "입력란에 멈춤",
  stuckTitle: "{{name}}의 터미널에 입력되었지만 전송되지 않았습니다. 이 메시지가 전송될 때까지 뒤에 있는 메시지는 전송되지 않습니다.",
  pressReturn: "Return 누르기",
  pressReturnTitle: "제출 키를 한 번 더 누릅니다. 입력란의 텍스트가 그대로 전송됩니다.",
  typeAgain: "다시 입력",
  typeAgainTitle: "메시지 전체를 다시 입력합니다. 먼저 입력란을 비우세요. 그렇지 않으면 두 내용이 합쳐집니다.",
  removeFromQueue: "대기열에서 제거",
  ffNoKeyTitle: "받아쓰기에는 무료 Groq API 키가 필요합니다. 클릭하여 추가하세요.",
  ffStopTranscribe: "중지 후 전사",
  ffTitle: "Free Flow: 대기열에 받아쓰기합니다. 클릭하거나 Option (⌥) 키를 누르고 있으세요.",
  stop: "중지",
  ffHowEnable: "받아쓰기를 켜는 방법",
  ffSetupTitle: "받아쓰기 설정",
  ffSetupIntro: "입력하는 대신 말하세요. Groq가 전사하며, 무료 요금제로 충분합니다. 카드도 비용도 필요 없습니다.",
  ffCreateKey: "무료 키 만들기:",
  ffPasteKey: "아래에 붙여넣고 저장하기",
  ffClickOrHold: "음성을 클릭하거나, 오른쪽 Option 키를 누른 채 말하기",
  ffHoldHint: "시작하려면 이 키만 단독으로 잠시 누르고 있으세요. 손을 떼면 작성란으로 전사되며, 보내기 전에 편집할 수 있습니다. 어느 쪽 Option 키든 작동하며, Option+키 조합은 그대로 터미널에 전달됩니다."
};
const idePanel$1 = {
  workspace: "{{name}}의 작업 공간",
  workspaceInferred: "IDE를 열 때 지정된 에이전트가 없어 {{name}}의 작업 공간(현재 선택)을 표시합니다",
  assumed: "추정",
  noAgent: "에이전트 없음",
  noWorkspace: "작업 공간 없음",
  closeIde: "IDE 닫기 (Esc)",
  expandGit: "git 패널 펼치기",
  collapseGit: "git 패널 접기: 파일 트리 공간 확보",
  rail: {
    changes: "변경 사항",
    history: "기록",
    compare: "비교"
  },
  refresh: "새로 고침",
  files: "파일",
  rev: "리비전",
  img: "이미지",
  diff: "변경 사항",
  discardChanges: "변경 사항 버리기",
  tabDirtyClose: "닫기. 먼저 변경 사항을 저장할지 버릴지 묻습니다.",
  closeTab: "탭 닫기",
  loadingDiff: "변경 사항 불러오는 중…",
  binaryDiff: "바이너리 파일: 텍스트 변경 사항 없음",
  workingTree: "작업 트리",
  refreshDiff: "변경 사항 새로 고침",
  mdSourceOnly: "소스만",
  mdSplit: "소스 + 미리 보기",
  mdPreview: "렌더링된 미리 보기",
  code: "코드",
  split: "분할",
  preview: "미리 보기",
  viewImage: "이미지 보기",
  copyPath: "경로 복사",
  saveTitle: "저장 (Cmd/Ctrl+S)",
  saved: "저장됨",
  save: "저장",
  switchWorkspace: "전환",
  switchBlocked: "작업 공간을 전환하기 전에 변경 사항을 저장하세요",
  closeBlocked: "IDE를 닫기 전에 변경 사항을 저장하세요",
  unsaved: {
    title: "저장하지 않은 변경 사항",
    tabBody: "저장하지 않고 닫으면 {{file}}의 변경 사항이 사라집니다.",
    ideBody: "이 파일들에 저장하지 않은 변경 사항이 있습니다. 저장하지 않고 IDE를 닫으면 사라집니다.",
    cancel: "취소",
    closeWithout: "저장하지 않고 닫기",
    saveAndClose: "저장 후 닫기",
    discardAll: "모두 버리고 닫기",
    saveAll: "모두 저장 후 닫기",
    saving: "저장 중…",
    failed: "{{files}}을(를) 저장할 수 없습니다. 아무것도 닫히지 않았습니다."
  },
  detach: "분리",
  detachTitle: "IDE를 별도 창으로 엽니다. 이후 오피스에서 여는 모든 파일이 그 창에서 열립니다.",
  attach: "합치기",
  attachTitle: "저장하지 않은 변경 사항과 함께 IDE를 오피스 창으로 되돌립니다. 이 창을 닫아도 같습니다.",
  openBlocked: "{{file}}은(는) {{name}}의 작업 공간에 있습니다. 먼저 여기서 변경 사항을 저장하거나 버린 다음 다시 여세요.",
  detachFailed: "IDE를 별도 창으로 열 수 없습니다. 변경 사항과 함께 여기에 그대로 있습니다.",
  attachFailed: "오피스 창이 IDE를 다시 받지 못했습니다. 변경 사항과 함께 여기에 그대로 있습니다. 다시 시도하세요.",
  here: "열기",
  emptyWhy: "IDE는 에이전트의 작업 디렉터리에서 열리는데, 이 창에는 아직 작업 디렉터리가 있는 에이전트가 없습니다.",
  emptyStep1: "사이드바에서 에이전트를 추가하세요.",
  emptyStep2: "추가할 때 작업 디렉터리를 지정하세요.",
  emptyStep3: "그 에이전트에서 IDE를 다시 여세요.",
  nothingOpen: "열린 항목 없음",
  nothingOpenHow: "트리에서 파일을 선택하거나, 이름으로 찾거나, 변경된 파일을 열어 변경 사항을 확인하세요."
};
const gitPanes$1 = {
  jumpConfirm: '저장소를 {{sha}} 커밋("{{subject}}")으로 이동할까요?\n\nHEAD가 분리됩니다. 트리에 커밋하지 않은 변경 사항이 있거나 에이전트가 실행 중이면 자동으로 차단됩니다.',
  nowAt: "현재 {{sha}} (분리된 HEAD)",
  loadingHistory: "기록 불러오는 중…",
  loadOlder: "이전 기록 불러오기…",
  checkoutTitle: "이 커밋 체크아웃 (분리된 HEAD)",
  jumpHere: "여기로 이동",
  loadingFiles: "파일 불러오는 중…",
  noFileChanges: "파일 변경 없음 (병합?)",
  comparing: "비교 중…",
  switchConfirm: "이 저장소를 '{{head}}'(으)로 전환할까요?\n\n트리에 커밋하지 않은 변경 사항이 있거나 에이전트가 실행 중이면 자동으로 차단됩니다.",
  switchedTo: "{{head}}(으)로 전환됨",
  baseTitle: "기준: 비교 대상이 되는 브랜치",
  swapTitle: "기준 ↔ 비교 바꾸기",
  compareTitle: "비교: 변경 사항을 보고 있는 브랜치",
  aheadBehind: "'{{head}}'은(는) '{{base}}'보다 커밋 {{ahead}}개 앞서고 {{behind}}개 뒤처져 있습니다",
  modeThreeTitle: "공통 조상 이후 비교 브랜치가 추가한 내용만 표시합니다 (PR 방식). 클릭하면 두 점 방식의 있는 그대로의 차이를 봅니다.",
  modeTwoTitle: "두 브랜치 상태 사이의 있는 그대로의 차이를 표시합니다. 클릭하면 PR 방식(비교 브랜치가 추가한 내용)으로 봅니다.",
  sinceCommonAncestor: "공통 조상 이후",
  literalDifference: "있는 그대로의 차이",
  switchToTitle: "'{{head}}' 체크아웃",
  switchTo: "{{branch}}(으)로 전환",
  noDifferences: "차이 없음"
};
const imagePreview$1 = {
  fitTitle: "이미지를 창에 맞게 축소",
  oneToOneTitle: "모든 픽셀을 1:1로 표시 (스크롤하여 이동)",
  fit: "맞춤",
  viewSourceTitle: "편집기에서 SVG 마크업 열기",
  viewSource: "소스 보기",
  loading: "이미지 불러오는 중…",
  decodeFailed: "이미지를 디코딩할 수 없음: 파일이 손상되었거나 이름이 잘못되었을 수 있음"
};
const team$1 = {
  approval: {
    wantsToSend: "{{machine}}의 {{godName}}이(가) 하이브로 작업을 보내려고 합니다",
    allowOnce: "한 번 허용",
    notNow: "나중에",
    decline: "거절",
    alwaysAllow: "{{name}}의 요청 항상 허용",
    more: "더 보기",
    waiting: "{{count}}개 대기 중",
    allowAll: "모두 허용",
    declineAll: "모두 거절",
    empty: "기다리는 항목이 없습니다.",
    expired: "응답 없이 만료됨",
    expiredAt: "{{at}} 만료",
    badgeMessage: "메시지",
    badgeWork: "작업 요청",
    from: "{{machine}}의 {{name}}",
    allow: "허용",
    dismiss: "닫기"
  },
  connection: {
    connected: "연결됨",
    connecting: "연결 중",
    reconnecting: "다시 연결 중",
    reconnectingAttempt: "다시 연결 중, {{count}}번째 시도",
    offline: "오프라인",
    networkBlocked: "네트워크에서 차단됨",
    hint: "팀의 다른 구성원과의 연결",
    networkBlockedHint: "이 네트워크의 방화벽이 팀 연결을 차단하고 있습니다. 메시지는 대기했다가 차단이 풀리면 전송됩니다.",
    stopped: {
      suspended: "일시 중지됨",
      removed: "제거됨",
      entitlement: "결제 비활성",
      unknown: "중지됨",
      moved: "다른 컴퓨터로 이동됨",
      elsewhere: "다른 컴퓨터에 있음"
    }
  },
  detail: {
    theyAllow: "상대가 허용하는 것",
    youAllow: "내가 상대에게 허용하는 것",
    theyAllowBlurb: {
      blocked: "{{name}}은(는) 모든 것을 직접 승인하므로 보내는 모든 항목은 승인을 기다립니다.",
      agentsOnly: "{{name}}의 {{godName}}와(과) 대화할 수 있지만, 보내는 작업은 상대의 승인을 기다립니다.",
      open: "보내는 작업이 기다림 없이 {{name}}의 에이전트에게 전달됩니다."
    },
    theirsToChange: "이 설정은 {{name}}만 자신의 컴퓨터에서 변경할 수 있습니다. 직접 변경할 수 없으며, 관리자도 변경할 수 없습니다.",
    messageTheirMichael: "상대의 {{godName}}에게 메시지 보내기",
    blockedReason: "{{name}}은(는) 지금 아무것도 받지 않습니다.",
    whatCrosses: "주고받을 수 있는 것"
  },
  empty: {
    title: "아직 여기에는 나뿐입니다",
    staleTitle: "지금은 팀을 볼 수 없습니다",
    staleBody: "연결되어 있지 않습니다. 연결이 복구되면 팀이 다시 여기에 표시됩니다.",
    body: "관리자에게 초대 코드를 요청해 참여할 사람에게 전달하세요."
  },
  level: {
    blocked: {
      label: "차단",
      blurb: "무엇이든 하이브에 전달되기 전에 나에게 묻습니다.",
      consequence: "승인하기 전까지 에이전트에게 아무것도 전달되지 않습니다."
    },
    agentsOnly: {
      label: "에이전트끼리만",
      blurb: "대화는 오가고, 지시는 내 승인이 필요합니다.",
      consequence: "팀원은 {{godName}}와(과) 대화할 수 있지만 작업을 맡길 수는 없습니다."
    },
    open: {
      label: "개방",
      blurb: "메시지, 지시, 소통이 모두 오갑니다.",
      consequence: "팀원이 에이전트에게 작업을 바로 보낼 수 있습니다."
    }
  },
  network: {
    title: "네트워크",
    blurb: "팀원이 이 컴퓨터에서 접근할 수 있는 범위입니다. 관리자가 아니라 이 컴퓨터에서 적용됩니다.",
    overrides: "이 설정과 다른 사람",
    reset: "초기화",
    overridesHint: "나머지 모든 사람은 위 설정을 따릅니다. {{org}} 기본값은 시작점일 뿐입니다.",
    statusNarrows: "내 상태가 이 설정 위에 적용됩니다. 상태는 방향을 닫을 수만 있고 열 수는 없습니다.",
    followOrg: "다시 팀 설정 따르기"
  },
  revoked: {
    reconnect: "다시 연결",
    continueSolo: "팀 없이 계속",
    enterCode: "새 코드 입력",
    signOut: "로그아웃",
    signOutConfirm: "한 번 더 누르면 로그아웃됩니다",
    signOutHint: "이 컴퓨터에서 계정, 라이선스, 팀 코드를 로그아웃한 다음, 다른 것을 사용할 수 있도록 로그인 화면을 엽니다. 작업, 에이전트, 설정은 그대로 유지됩니다.",
    suspended: {
      pill: "일시 중지됨",
      title: "{{org}} 접근이 일시 중지되었습니다",
      body: "관리자가 연결을 일시 중지했습니다. 시트는 여전히 유지되며 이 컴퓨터의 모든 항목은 그대로입니다.",
      note: "관리자가 콘솔에서 해제하면 다시 연결을 누르세요."
    },
    removed: {
      pill: "제거됨",
      title: "더 이상 {{org}}에 속해 있지 않습니다",
      body: "시트가 해제되어 이 컴퓨터는 더 이상 팀에 속하지 않습니다. 로컬 작업, 에이전트, 설정은 그대로입니다."
    },
    entitlement: {
      pill: "결제 비활성",
      title: "{{org}}의 결제가 활성 상태가 아닙니다",
      body: "조직의 결제가 활성 상태가 아니어서 조직의 모든 사람에게 네트워크가 꺼져 있습니다. 이 컴퓨터에서 바뀐 것은 없으며 잃어버린 것도 없습니다.",
      note: "관리자에게 콘솔에서 카드를 추가해 달라고 요청하세요."
    },
    moved: {
      pill: "이동됨",
      title: "{{org}}의 시트가 다른 컴퓨터로 이동했습니다",
      body: "시트 코드가 다른 컴퓨터에서 사용되어 시트가 그 컴퓨터로 옮겨졌고 이 컴퓨터는 팀에서 나갔습니다. 로컬 작업, 에이전트, 설정은 그대로입니다.",
      note: "다시 여기로 가져오려면 팀 페이지에서 새 코드를 받아 입력하세요."
    },
    unknown: {
      pill: "중지됨",
      title: "이 컴퓨터는 더 이상 {{org}}에 연결되어 있지 않습니다",
      body: "팀이 이 컴퓨터의 접속을 더 이상 허용하지 않습니다. 보통 시트가 다른 컴퓨터로 이동했거나 관리자가 시트를 일시 중지 또는 제거한 경우입니다. 이곳의 작업, 에이전트, 설정은 안전합니다.",
      note: "다시 확인하려면 다시 연결을 누르세요. 그래도 멈추면 팀 관리자에게 문의하거나, 로그아웃하고 다른 계정이나 코드를 사용하세요."
    },
    lease: {
      pill: "다시 연결",
      title: "계속하려면 다시 연결하세요",
      body: "이 컴퓨터는 {{since}} 이후 {{org}}에 연결하지 못했습니다. 아직 팀에 속해 있는지 확인할 수 있도록 다시 연결하세요."
    }
  },
  degraded: {
    banner: "{{since}} 이후 팀에 연결할 수 없음"
  },
  seats: "시트 {{total}}개 중 {{used}}개 사용 중",
  staleBar: "다시 연결 중입니다. 온라인 상태가 최신이 아닐 수 있습니다.",
  staleBarSince: "다시 연결 중입니다. 마지막 동기화: {{time}}. 연결이 복구될 때까지 온라인 상태를 알 수 없습니다.",
  staleBlocked: "이 네트워크가 팀과의 실시간 연결을 차단합니다. 메시지는 계속 전달되지만 온라인 상태는 알 수 없습니다. 다른 네트워크를 사용해 보세요.",
  staleBlockedSince: "이 네트워크가 팀과의 실시간 연결을 차단합니다. 마지막 동기화: {{time}}. 메시지는 계속 전달되지만 온라인 상태는 알 수 없습니다. 다른 네트워크를 사용해 보세요.",
  thread: {
    between: "내 {{godName}}와(과) {{name}}의 {{theirGodName}}",
    encrypted: "종단 간 암호화됨",
    pickedUp: "담당",
    sending: "보내는 중",
    queued: "보냄, 상대 컴퓨터 대기 중",
    failed: "전달되지 않았습니다. 다시 시도하세요.",
    held: "승인 대기 중",
    offlineQueue: "{{name}}은(는) 오프라인 상태입니다. 다시 온라인이 되면 전달됩니다.",
    composerPlaceholder: "{{name}}의 {{theirGodName}}에게 메시지 보내기",
    send: "보내기",
    pickSomeone: "스레드를 열려면 팀에서 한 명을 선택하세요",
    subject: "제목",
    subjectPlaceholder: "무엇에 관한 내용인지 적으세요",
    body: "메시지",
    act: "종류",
    acts: {
      ask: "질문",
      answer: "답변",
      inform: "알림",
      handoff: "인계 메모"
    },
    expectsReply: "답장 필요",
    turnsLeft: "{{count}}턴 남음",
    turnsTitle: "이 스레드에 남은 턴 수이며, 양쪽을 모두 셉니다.",
    rules: "규칙",
    rulesHide: "규칙 숨기기",
    rulesLead: "이 사람에게 메시지를 보낼 때 에이전트가 따르는 지침입니다.",
    attach: "파일 첨부",
    attachHide: "파일 공유 숨기기",
    attachHint: "링크가 메시지에 들어갑니다. 게시하고 1시간이 지나면 링크가 작동하지 않습니다.",
    noRelay: "이 화면에서는 보내기가 연결되어 있지 않습니다. {{name}}에게 메시지를 보내려면 팀 창을 여세요.",
    sendHint: "보내기. Cmd Enter 또는 Ctrl Enter를 누르세요.",
    startNew: "새 스레드 시작",
    theirOrchestrator: "오케스트레이터"
  },
  upgrade: {
    title: "팀 시작",
    body: "팀 기능은 내 {{godName}}을(를) 팀원의 {{godName}}와(과) 연결해 에이전트끼리 작업을 주고받을 수 있게 합니다. 그 밖의 모든 것은 내 컴퓨터에 그대로 남습니다.",
    setUp: "팀 설정",
    join: "기존 팀에 참여",
    opensBrowser: "팀을 설정하면 브라우저에서 {{console}}이(가) 열립니다."
  },
  you: "나",
  youBadge: "나",
  yourLevel: "내 네트워크 수준",
  org: {
    title: "이 조직",
    back: "팀으로 돌아가기",
    nameTitle: "이름",
    nameProvenance: "조직이 스스로 쓰는 이름입니다.",
    unavailable: "팀의 규칙과 상태는 아직 여기에서 볼 수 없습니다. 이름은 참여할 당시의 이름입니다.",
    policyTitle: "적용 중인 정책",
    defaultPermission: "새 팀원 기본값: {{level}}.",
    stateTitle: "상태",
    entitlement: {
      trialing: "체험 기간, {{when}} 종료.",
      healthy: "활성.",
      "payment-failed": "결제에 실패했습니다. 네트워크는 {{when}}까지 유지됩니다.",
      cancelled: "요금제가 종료되었습니다. 조직의 모든 사람에게 네트워크가 꺼져 있습니다.",
      "awaiting-card": "아직 등록된 카드가 없습니다. 카드를 추가하는 즉시 초대와 시트가 열립니다."
    },
    youTitle: "나",
    admin: "관리자",
    membership: {
      active: "시트가 활성 상태입니다.",
      suspended: "관리자가 시트를 일시 중지했습니다.",
      removed: "시트가 해제되었습니다."
    },
    asOf: "{{when}} 기준",
    devicesTitle: "내 컴퓨터",
    devicesNone: "아직 등록된 컴퓨터가 없습니다.",
    thisMachine: "이 컴퓨터",
    devicesHint: "두 번째 노트북은 같은 계정으로 로그인하면 코드 없이 등록됩니다. 한 대를 잃어버리면 관리자가 콘솔에서 그 컴퓨터를 해지하고, 그 컴퓨터는 스스로 멈춥니다. 나머지는 계속 작동합니다."
  },
  presence: {
    online: "온라인",
    offline: "오프라인",
    unknown: "알 수 없음"
  },
  bossOf: "{{name}}의 오케스트레이터",
  agentsSeen: "에이전트: {{names}}",
  fileShare: {
    title: "파일 공유",
    choose: "파일 선택",
    choosing: "파일 선택기 여는 중",
    publishing: "게시 중",
    confirmTitle: "이 파일을 인터넷에 게시할까요?",
    confirmBody: "링크와 비밀번호가 있는 사람은 누구나 24시간 안에 {{name}}({{size}})을(를) 한 번 다운로드할 수 있습니다. 한 번 다운로드되거나, 24시간이 지나거나, 앱을 종료하면 링크가 작동하지 않습니다. 파일은 내 컴퓨터에 그대로 남습니다.",
    confirmAction: "1회 다운로드용으로 게시",
    warning: "링크와 비밀번호가 있는 사람은 누구나 파일을 한 번 다운로드할 수 있습니다.",
    copy: "링크와 비밀번호 복사",
    copied: "링크와 비밀번호 복사됨",
    password: "비밀번호: {{password}}",
    revoke: "지금 취소",
    revoked: "링크 취소됨",
    empty: "현재 공유 중인 항목이 없습니다.",
    active: "공유된 파일",
    left: {
      hours: "{{count}}시간 남음",
      hour: "1시간 남음",
      minutes: "{{count}}분 남음",
      minute: "1분 남음",
      seconds: "{{count}}초 남음",
      second: "1초 남음",
      expired: "만료됨"
    },
    error: {
      notAbsolute: "전체 파일 경로가 아닙니다. 파일을 다시 선택하세요.",
      notAFile: "파일이나 폴더가 아닙니다. 파일 하나를 선택하세요.",
      unreadable: "파일을 읽을 수 없습니다. 파일이 아직 있는지 확인하세요.",
      tooBig: "파일이 100 MB를 넘습니다. 더 작은 파일을 공유하세요.",
      tooManyEntries: "폴더에 파일과 폴더가 5000개 넘게 들어 있습니다. 더 작은 폴더를 공유하세요.",
      tooMany: "이미 파일 20개를 공유하고 있습니다. 먼저 하나를 취소하세요.",
      noServer: "로컬 공유 서버를 시작할 수 없습니다. 다시 시도하세요.",
      noTunnel: "공개 링크가 생성되지 않았습니다. 네트워크를 확인한 다음 다시 시도하세요."
    }
  },
  preset: {
    off: {
      label: "끔",
      blurb: "어느 방향으로도 아무것도 오가지 않습니다.",
      consequence: "상대는 내 에이전트에 닿을 수 없고, 내 에이전트도 상대에게 닿을 수 없습니다.",
      theirs: "{{name}}은(는) 지금 아무것도 받지 않으므로 보내는 것이 전달되지 않습니다."
    },
    listen: {
      label: "받기만",
      blurb: "상대의 메시지는 나에게 옵니다. 내 메시지는 돌아가지 않습니다.",
      consequence: "상대가 보낸 것을 읽을 수 있습니다. 내 에이전트는 상대에게 쓸 수 없습니다.",
      theirs: "{{name}}은(는) 보낸 내용을 읽지만 답장하지 않으므로 답변을 기다리지 마세요."
    },
    converse: {
      label: "받기 및 보내기",
      blurb: "메시지는 양방향으로 오갑니다. 작업 요청은 없습니다.",
      consequence: "내 에이전트가 상대 에이전트와 대화할 수 있고, 상대가 보낸 작업은 내 승인을 기다립니다.",
      theirs: "{{name}}의 {{godName}}와(과) 대화할 수 있고, 보내는 작업은 상대의 승인을 기다립니다."
    },
    open: {
      label: "개방",
      blurb: "메시지는 양방향이며, 상대가 작업을 맡길 수도 있습니다.",
      consequence: "상대가 보낸 작업이 내 승인 없이 내 에이전트에서 실행됩니다.",
      theirs: "보내는 작업이 상대의 승인 없이 {{name}}의 에이전트에게 전달됩니다."
    },
    custom: {
      label: "사용자 지정",
      blurb: "위의 네 가지 설정에 없는 조합입니다.",
      theirs: "{{name}}이(가) 자체 조합을 설정했으므로, 무엇이 오갈 수 있는지는 위의 두 줄을 확인하세요."
    }
  },
  axis: {
    receive: {
      label: "받기",
      blurb: "상대의 메시지가 내 {{godName}}에게 전달됩니다."
    },
    send: {
      label: "보내기",
      blurb: "내 에이전트가 상대에게 쓸 수 있습니다."
    },
    commands: {
      label: "작업 받기",
      blurb: "상대의 메시지가 이 컴퓨터에서 작업이 될 수 있습니다. '받기'가 켜져 있어야 합니다."
    }
  },
  policy: {
    presets: "허용되는 것",
    axesTitle: "또는 각각 설정",
    axesBlurb: "위의 네 가지에 없는 조합을 위한 설정입니다.",
    followDefault: "대신 내 기본값 따르기",
    silent: "이 설정이 꺼져 있는 동안 어느 방향으로도 아무것도 오가지 않습니다.",
    closedByStatus: "지금은 내 상태 때문에 이 방향이 닫혀 있습니다."
  },
  dir: {
    youCan: "{{name}}에게 보낼 수 있음",
    youCannot: "{{name}}에게 보낼 수 없음",
    theyCan: "{{name}}이(가) 나에게 보낼 수 있음",
    theyCannot: "{{name}}이(가) 나에게 보낼 수 없음",
    commandsOn: "{{name}}이(가) 내 에이전트에게 작업을 맡길 수 있음",
    commandsOff: "{{name}}이(가) 내 에이전트에게 작업을 맡길 수 없음",
    youClosed: "내가 닫음",
    theyClosed: "{{name}}이(가) 닫음",
    statusClosed: "내 상태로 인해 닫힘"
  },
  lane: {
    youClosedOut: "상대에게 쓸 수 없습니다. 내 쪽이 닫혀 있습니다.",
    theyClosedOut: "상대에게 쓸 수 없습니다. 상대 쪽이 닫혀 있습니다.",
    youClosedIn: "상대가 나에게 닿을 수 없습니다. 내 쪽이 닫혀 있습니다.",
    theyClosedIn: "상대가 나에게 닿을 수 없습니다. 상대 쪽이 닫혀 있습니다."
  },
  pick: {
    off: {
      word: "끔",
      line: "들어오는 것도, 나가는 것도 없습니다."
    },
    listen: {
      word: "듣기",
      line: "상대의 메시지가 나에게 옵니다. 내 에이전트는 상대에게 쓰지 않습니다."
    },
    converse: {
      word: "대화",
      line: "메시지가 양방향으로 오갑니다. 상대가 보낸 것으로 내 컴퓨터에서 작업이 시작되지 않습니다."
    },
    open: {
      word: "개방",
      line: "양방향이며, 상대가 보낸 것이 내 에이전트의 작업이 될 수 있습니다."
    },
    custom: {
      word: "사용자 지정",
      line: "세 가지 스위치를 직접 조합합니다."
    },
    follow: {
      word: "내 상태 따르기",
      line: "개별 설정이 없습니다. 내 상태에 따라 오가는 것이 정해집니다."
    }
  }
};
const firstRun$1 = {
  subtitle: "혼자 사용하도록 설정하거나 팀에 참여하세요.",
  join: {
    title: "초대 코드가 있습니다",
    sub: "팀 작업 공간에 참여합니다."
  },
  code: {
    title: "팀에 참여",
    group: "코드 그룹 {{n}}",
    noCode: "코드가 없습니다",
    checking: "확인 중",
    retry: "다시 시도",
    error: {
      invalid: "유효하지 않은 코드입니다. 초대한 사람에게 확인하세요.",
      used: "이미 사용된 코드입니다.",
      expired: "만료된 코드입니다. 관리자에게 새 코드를 요청하세요.",
      certificate: "Munder Difflin이 서버와의 보안 연결을 확인할 수 없습니다. 이 컴퓨터의 날짜와 시간을 확인하세요. 날짜와 시간이 맞다면 네트워크나 보안 소프트웨어 관리자에게 {{host}}을(를) 허용해 달라고 요청한 다음 다시 시도하세요.",
      offline: "인터넷에 연결되어 있지 않습니다. 연결을 확인하고 다시 시도하세요.",
      refused: "팀 서버가 이 코드를 거부했습니다. 초대한 사람에게 문의하세요.",
      signin: "로그인이 완료되지 않았습니다. 브라우저를 다시 열거나 브라우저에 표시된 코드를 붙여넣으세요."
    },
    secondMachine: "이미 시트가 있으며 이 컴퓨터는 새 컴퓨터입니다",
    teamPageOpened: "브라우저에 팀 페이지가 열려 있습니다. 거기서 이 컴퓨터용 코드를 받아 위에 입력하세요. 시트가 이 컴퓨터로 옮겨지고, 현재 시트가 있는 컴퓨터는 팀에서 나갑니다."
  },
  signin: {
    title: "로그인하여 참여",
    body: "로그인할 수 있도록 브라우저가 열렸습니다. 완료되면 여기로 돌아오세요.",
    pasteLabel: "아무 일도 일어나지 않으면 브라우저에 표시된 코드를 붙여넣으세요",
    pastePlaceholder: "여기에 코드 붙여넣기",
    pasteButton: "이 코드 사용",
    openAgain: "브라우저 다시 열기",
    back: "뒤로",
    accountNote: "참여하면 팀의 로그인 제공자에 계정이 만들어집니다. 개인 키는 여전히 이 컴퓨터를 벗어나지 않습니다."
  },
  identity: {
    title: "신원 설정 중",
    yourTeam: "내 팀",
    keys: "이 컴퓨터에서 키 만드는 중",
    registering: "{{org}}에 등록 중",
    checking: "팀 구성원 확인 중",
    failed: "{{org}}에 연결할 수 없습니다. 키는 이 컴퓨터에 안전하게 있습니다.",
    privateKeyNote: "개인 키는 이 컴퓨터를 절대 벗어나지 않습니다. 저희조차 메시지를 읽을 수 없습니다.",
    keyringUnavailable: "시스템 키링을 사용할 수 없어 보호할 수 없는 키는 만들지 않습니다. 키링이 복구될 때까지 팀 메시지가 일시 중지됩니다. 이 컴퓨터에서 잃어버린 것은 없으며, 키링을 복구할 수 없으면 새 컴퓨터로 다시 참여할 수 있습니다.",
    keyringNotEncrypting: "이 컴퓨터의 유일한 키링은 공유 키로 시크릿을 저장하므로 암호화가 아닙니다. 따라서 개인 키를 그곳에 두지 않습니다. 실제 키링을 사용할 수 있을 때까지 팀 메시지가 일시 중지됩니다. 사용할 수 없다면 새 컴퓨터로 다시 참여할 수 있습니다."
  },
  joined: {
    title: "참여했습니다.",
    sub: "이제 {{org}}의 구성원입니다.",
    yourLevel: "내 권한 수준",
    open: "Munder Difflin 열기"
  },
  free: {
    title: "무료로 사용",
    sub: "이 컴퓨터에서 혼자 쓰는 클래식입니다."
  },
  freeSignin: {
    title: "계속하려면 로그인하세요",
    body: "로그인하거나 계정을 만들 수 있도록 브라우저가 열렸습니다. 완료되면 여기로 돌아오세요.",
    accountNote: "이 설치는 harnessMD 계정으로 실행됩니다. 작업 자체는 이 컴퓨터를 절대 벗어나지 않습니다."
  },
  individuals: {
    title: "개인용",
    sub: "이 컴퓨터에 나만의 작업 공간을 설정합니다."
  },
  teams: {
    title: "팀용",
    sub: "초대 코드로 팀 작업 공간에 참여합니다."
  }
};
const mode$1 = {
  classic: "클래식",
  label: "모드",
  pro: "PRO",
  switchTo: "{{mode}}(으)로 전환",
  getPro: "PRO 구매",
  getProHint: "PRO 요금제를 엽니다."
};
const pro$1 = {
  agentSleep: {
    waking: "깨어나는 중",
    wakingDetail: "이 에이전트의 세션을 재개하고 있습니다. 준비될 때까지 메시지는 대기열에 유지됩니다.",
    detail: "이 에이전트는 리소스를 절약하기 위해 쉬고 있습니다. 메시지를 보내 깨우고 같은 대화를 계속하세요.",
    wake: "깨우기",
    wakeTitle: "{{name}} 깨우기",
    wakeFailed: "{{name}}을(를) 깨우지 못했습니다."
  },
  place: {
    local: "로컬",
    localTitle: "이 컴퓨터",
    asleepNone: "{{office}}이(가) 절전 중입니다. 깨어나면 카드가 여기에 표시됩니다.",
    asleepAt: "{{office}}이(가) 절전 중입니다. 카드 마지막 읽음: {{when}}",
    failedNone: "{{office}}이(가) 응답하지 않았습니다. 카드가 표시되지 않습니다.",
    failedAt: "{{office}}이(가) 응답하지 않았습니다. 카드 마지막 읽음: {{when}}",
    reading: "{{office}}의 카드를 읽는 중…"
  },
  checkoutReturn: {
    title: "이 기기에서 PRO가 켜지지 않았습니다",
    inactive: "계정에 완료된 결제가 아직 없습니다. 방금 결제했다면 1분 기다린 뒤 다시 로그인을 선택하세요.",
    expired: "이 앱은 30분 뒤 결제 대기를 멈췄습니다. 결제했다면 다시 로그인을 선택해 PRO를 켜세요.",
    failed: "이 앱이 지금 PRO를 켜지 못했습니다. 결제했다면 잃은 것은 없습니다. 다시 로그인을 선택해 마무리하세요."
  },
  codeTheme: {
    paused: "이 테마가 컴퓨터 자원을 너무 많이 사용해 일시 중지되었습니다.",
    resume: "재개",
    runsCode: "자체 코드 실행",
    fromFile: "파일에서, 제작: {{name}}",
    fromFileNoName: "파일에서",
    "export": "파일로 내보내기",
    first: {
      title: "{{name}}을(를) 실행할까요?",
      titleNoName: "이 테마를 실행할까요?",
      body: "이 테마는 인터넷과 파일에 접근할 수 없는 격리된 공간에서 자체 코드를 실행합니다. 에이전트의 이름, 상태, 작업, 열린 질문을 볼 수 있고, 앱에 이를 열도록 요청할 수 있습니다. 실행할까요?",
      run: "실행",
      notNow: "나중에"
    },
    ask: {
      answerTitle: "이 답변을 {{name}}에게 보낼까요?",
      answerTitleNoName: "이 답변을 에이전트에게 보낼까요?",
      declineTitle: "{{name}}의 질문을 거절할까요?",
      declineTitleNoName: "이 질문을 거절할까요?",
      fromTheme: "테마가 이 내용을 보내려고 요청했습니다. 허락하기 전에는 아무것도 전송되지 않습니다.",
      question: "질문",
      answer: "답변",
      reason: "이유 (에이전트에게 전송됨)",
      send: "보내기",
      decline: "거절",
      cancel: "취소"
    },
    imp: {
      title: "{{name}}이(가) 테마 목록에 추가되었습니다",
      files: "파일: {{n}}개, 모두 자체 폴더 안에 있습니다.",
      body: "자체 코드를 실행하므로 처음 실행하기 전에 앱이 확인을 요청합니다.",
      use: "사용"
    },
    exp: {
      note: "파일은 원하는 방법으로 보내세요. 아무것도 업로드되지 않습니다. 가져오는 사람에게는 처음 실행하기 전에 확인을 요청합니다."
    },
    del: {
      body: "이 컴퓨터에서 테마와 해당 파일을 삭제합니다. 에이전트와 작업 내용은 그대로 유지됩니다. 사용 중인 테마라면 Munder Difflin로 바뀝니다."
    },
    ref: {
      outTitle: "내보내지 않음",
      outNothing: "파일이 저장되지 않았습니다.",
      "not-zip": "이 파일은 zip 파일이 아닙니다.",
      broken: "이 파일이 손상되었거나 theme.json을 읽을 수 없습니다.",
      big: "이 테마는 너무 큽니다. 테마는 최대 20 MB입니다.",
      many: "이 테마의 파일이 500개를 넘습니다.",
      bomb: "이 zip은 압축을 풀면 원래 크기보다 훨씬 커지므로 열지 않습니다.",
      path: "이 테마의 파일 중 하나가 테마 폴더 밖을 가리킵니다.",
      hidden: "이 테마에 숨김 파일이 있습니다.",
      link: "이 테마에 다른 파일로 연결되는 링크가 있습니다. 테마에는 자체 파일만 들어 있어야 합니다.",
      type: "이 테마에 테마에서 사용할 수 없는 파일 형식이 있습니다.",
      "no-index": "이 테마의 최상위에 index.html이 없습니다.",
      "no-manifest": "이 테마에 theme.json이 없거나 읽을 수 없습니다.",
      "not-code": "이 zip은 코드 테마가 아닙니다.",
      licensed: "이 테마에 앱의 아트가 들어 있습니다. 앱의 아트는 라이선스를 받은 것이므로 테마 파일에 절대 넣을 수 없습니다.",
      missing: "이 테마의 파일이 이 컴퓨터에 없습니다.",
      "built-in": "Munder Difflin와 Star Hike는 앱에 기본으로 포함되어 있어 내보낼 수 없습니다."
    },
    ended: {
      notNow: "이 테마가 꺼졌습니다. 다시 확인을 받으려면 시뮬레이션에서 다시 선택하세요.",
      hung: "이 테마가 응답하지 않아 중지했습니다. 테마를 다시 선택할 때까지 Munder Difflin가 표시됩니다.",
      crashed: "이 테마가 비정상 종료되었습니다. 테마를 다시 선택할 때까지 Munder Difflin가 표시됩니다.",
      memory: "이 테마가 메모리를 너무 많이 사용해 중지했습니다. 테마를 다시 선택할 때까지 Munder Difflin가 표시됩니다.",
      cpu: "이 테마가 컴퓨터를 너무 많이 사용해 세 번 일시 중지되었으므로 중지했습니다. 테마를 다시 선택할 때까지 Munder Difflin가 표시됩니다.",
      load: "이 테마를 불러올 수 없습니다. 테마를 다시 선택할 때까지 Munder Difflin가 표시됩니다.",
      missing: "이 테마의 파일이 이 컴퓨터에 없습니다. Munder Difflin가 다시 표시됩니다.",
      refused: "이 테마를 시작할 수 없습니다. 테마를 다시 선택할 때까지 Munder Difflin가 표시됩니다."
    }
  },
  workbench: {
    title: "새 오피스 만들기",
    openLead: "에이전트가 별도 화면에서 함께 완전히 새로운 오피스를 만듭니다. 저장하기 전까지 현재 오피스는 바뀌지 않습니다.",
    home: "홈",
    empty: "만드는 동안 오피스가 여기에 표시됩니다",
    placeFirst: '무엇을 만들지 말하세요. 예: "뉴스룸이 있는 해적선 위의 오피스"',
    placeNext: "바꿀 내용을 말하세요",
    send: "보내기",
    stop: "중지",
    conversation: "대화",
    allTitle: "전체 대화",
    earlier_one: "이전 메시지 {{count}}개",
    earlier_other: "이전 메시지 {{count}}개",
    earlierHide: "이전 메시지 숨기기",
    more: "더 보기",
    less: "접기",
    stillMaking: "아직 만들고 있는 오피스가 있습니다. 다른 오피스를 시작하려면 먼저 중지하세요.",
    close: "닫기",
    who: "만들 에이전트",
    recommended: "추천",
    otherEffort: "다른 노력 수준",
    effort: {
      low: "낮음",
      medium: "보통",
      high: "높음",
      xhigh: "매우 높음",
      max: "최대"
    },
    status: {
      working: "작업 중",
      more: "추가 요청 대기",
      save: "저장 준비됨",
      stopped: "중지됨",
      ended: "종료됨"
    },
    tokens: "지금까지 <b>{{n}}</b> 토큰",
    cacheRead: "캐시에서 읽은 {{n}} 토큰은 별도이며 집계하지 않음",
    warn: "토큰을 많이 사용할 수 있습니다. 중지해도 만든 것은 유지됩니다.",
    original: "아이디어의 분위기를 살려 새로 만듭니다. 어떤 프로그램의 로고, 아트, 캐릭터 외형이나 대사도 복사하지 않습니다.",
    fault: "{{part}}이(가) 검사를 통과하지 못했습니다.",
    save: "저장",
    saveUse: "저장 후 사용",
    share: "zip으로 공유",
    saved: "테마에 저장됨",
    savedUsed: "저장했으며 지금 오피스에 적용되었습니다",
    notSaved: "저장하지 못함: {{error}}",
    zipSaved: "{{file}} 저장됨",
    missing: "아직 저장할 수 없습니다. 남은 항목: {{parts}}",
    listJoin: ", ",
    part: {
      floorPlan: "방 배치도",
      tilesProps: "타일과 소품",
      seats: "좌석",
      cast: "등장인물",
      activities: "활동",
      lines: "대사",
      dataShown: "표시 데이터",
      look: "외관",
      none: "구성 요소"
    },
    notSent: "보내지 못함: {{error}}",
    kind: {
      label: "만들 항목",
      code: "코드 테마",
      own: "오피스 구성 요소",
      codeHint: "에이전트가 작성하고 잠긴 상자 안에서 실행되는 웹 페이지",
      ownHint: "Munder Difflin 또는 Star Hike를 바탕으로 한 방 배치도, 타일, 좌석 테마"
    },
    lineSample: "샘플 데이터",
    lineReal: "내 오피스",
    lineSampleHint: "미리보기에 가상의 에이전트와 작업이 표시됩니다. 전환하면 내 오피스를 볼 수 있습니다.",
    lineRealHint: "미리보기에 내 에이전트와 작업이 표시됩니다. 샘플 데이터로 돌아가려면 전환하세요.",
    nameLabel: "테마 이름 지정",
    codeEnded: {
      hung: "미리보기가 응답하지 않아 중지했습니다. 에이전트가 파일을 변경하면 다시 실행됩니다.",
      crashed: "미리보기가 비정상 종료되었습니다. 에이전트가 파일을 변경하면 다시 실행됩니다.",
      memory: "미리보기가 메모리를 너무 많이 사용해 중지했습니다. 에이전트가 파일을 변경하면 다시 실행됩니다.",
      cpu: "미리보기가 컴퓨터를 너무 많이 사용해 중지했습니다. 에이전트가 파일을 변경하면 다시 실행됩니다.",
      load: "미리보기가 index.html을 불러올 수 없습니다. 에이전트가 파일을 변경하면 다시 실행됩니다.",
      other: "미리보기를 시작할 수 없습니다. 에이전트가 파일을 변경하면 다시 실행됩니다."
    },
    attach: {
      add: "이미지 추가",
      hint: "에이전트에게 줄 이미지 추가: png, jpg, webp, gif 또는 svg, 각 {{mb}}MB까지",
      remove: "{{name}} 제거",
      "with": "첨부: {{names}}",
      type: "{{name}}을(를) 추가하지 않았습니다: 워크벤치는 png, jpg, webp, gif, svg 이미지만 받습니다",
      size: "{{name}}을(를) 추가하지 않았습니다: 이미지는 최대 {{mb}}MB입니다",
      count: "{{name}}을(를) 추가하지 않았습니다: 메시지 하나에 이미지는 최대 {{n}}개입니다"
    }
  },
  restore: {
    line: "시작되지 않음: {{names}}",
    button: "팀 복원"
  },
  home: {
    view: {
      title: "홈 보기",
      lead: "오피스 대신 보드를 표시합니다: 토큰, 질문, 활성 에이전트, 작업.",
      showTokens: "토큰을 맨 위에 표시",
      showFloor: "오피스 표시"
    },
    tk: {
      tokens: "토큰",
      fastest: "빠른 순. 칸 하나는 1분입니다.",
      today: "오늘 토큰",
      todayShort: "오늘",
      h5: "5시간",
      week: "이번 주",
      quiet: "지금 조용함:",
      burning: "지금 사용 중",
      aMin: "분당",
      rowTip: "{{name}}: 현재 분당 {{rate}} 토큰, 오늘 {{today}}",
      noneBurning: "지금 토큰을 사용하는 에이전트가 없습니다.",
      plan5h: "가장 가까운 플랜 한도: {{engine}}, 5시간",
      planWeek: "가장 가까운 플랜 한도: {{engine}}, 주간",
      notRead: "아직 읽지 않았습니다.",
      active: "지금 활성",
      live: "실시간",
      noneWorking: "지금 작업 중인 에이전트가 없습니다.",
      notWorking: "작업 안 함:",
      needsYou_one: "확인 필요",
      needsYou_other: "확인 필요",
      waiting_one: "대기 중",
      waiting_other: "대기 중",
      idle_one: "유휴",
      idle_other: "유휴",
      top: "작업",
      allTasks: "모든 작업",
      noTasks: "진행 중인 작업이 없습니다.",
      asks: "나에게 묻기",
      noAsks: "기다리는 항목이 없습니다.",
      answerTo: "{{name}}에게 보낼 답변",
      decline: "거절",
      answer: "답변",
      win: {
        today: "오늘",
        "24h": "24시간",
        "48h": "48시간",
        "7d": "7일",
        all: "전체"
      },
      topSub: "진행 중, 최근 수정 순",
      topSubBlocked: "진행 중 및 차단됨, 최근 수정 순",
      newestFirst: "최신 순",
      showFrom: "표시 기간",
      nowLabel: "지금",
      stripLabel: "{{name}}, 최근 14분 동안 분별 작업 토큰, 오래된 순: {{counts}}",
      cellTip_one: "{{from}}~{{to}}: {{n}} 토큰",
      cellTip_other: "{{from}}~{{to}}: {{n}} 토큰",
      noReading: "{{from}}~{{to}}: 측정값 없음",
      resetsMin_one: "{{count}}분 후 초기화",
      resetsMin_other: "{{count}}분 후 초기화",
      resetsHours: "{{h}}시간 {{m}}분 후 초기화",
      comma: ", ",
      age: {
        now: "방금",
        min_one: "{{count}}분 전",
        min_other: "{{count}}분 전",
        hour_one: "{{count}}시간 전",
        hour_other: "{{count}}시간 전",
        day_one: "{{count}}일 전",
        day_other: "{{count}}일 전"
      },
      sumWorking_one: "{{count}}명 작업 중",
      sumWorking_other: "{{count}}명 작업 중",
      sumWaiting_one: "{{count}}명 응답 대기 중",
      sumWaiting_other: "{{count}}명 응답 대기 중",
      sumTokens: "오늘 {{tokens}} 토큰",
      whichOffice: "오피스 선택",
      allOffices: "모든 오피스",
      temp: "임시",
      theAgent: "에이전트",
      gone: "사라짐",
      goneWords: "이 질문이 변경되었거나 닫혔습니다. 아무것도 보내지 않았습니다.",
      answered: "답변함",
      answeredWords: "{{name}}에게 답변이 전달되었습니다.",
      declined: "거절함",
      declinedWords: "{{name}}에게 이유와 함께 알렸습니다: “{{reason}}”",
      notSent: "보내지 못했습니다. 다시 시도하세요.",
      declineNeedsReason: "거절하려면 상자에 이유를 입력하세요.",
      noTasksHere_one: "이 기간에 변경된 항목이 없습니다. 전체 기간에 {{count}}개가 있습니다.",
      noTasksHere_other: "이 기간에 변경된 항목이 없습니다. 전체 기간에 {{count}}개가 있습니다.",
      noAsksHere_one: "이 기간에는 없습니다. 이전 질문 {{count}}개가 전체 기간에 있습니다.",
      noAsksHere_other: "이 기간에는 없습니다. 이전 질문 {{count}}개가 전체 기간에 있습니다.",
      axisFrom: "14분 전",
      axisNow: "지금",
      sent: "보냄",
      stillHeld: "보류 중",
      sendAnyway: "그래도 보내기",
      addKey: "키 추가",
      boxWords_one: "{{name}}에게 보낼 메시지 {{count}}개가 대기 중입니다. {{name}}이(가) 여유가 생기면 입력됩니다.",
      boxWords_other: "{{name}}에게 보낼 메시지 {{count}}개가 대기 중입니다. {{name}}이(가) 여유가 생기면 입력됩니다.",
      keyWords: "{{label}}에 키가 필요합니다.",
      aConnection: "연결"
    },
    status: {
      asleep: "절전 중",
      waking: "깨우는 중",
      unreachable: "연결 불가"
    },
    chip: {
      orchestrator: "오케스트레이터"
    },
    floor: {
      settings: "시뮬레이션",
      emptyTitle: "아직 에이전트 없음",
      emptyBody: "오케스트레이터를 추가하면 여기로 들어옵니다.",
      joining: "동료들이 곧 합류합니다",
      addAgent: "에이전트 추가",
      noDrawTitle: "이 컴퓨터에서 오피스를 그릴 수 없습니다",
      noDrawBody: "에이전트는 계속 작업 중입니다. 지금 하고 있는 일은 다음과 같습니다.",
      fallback: "{{name}}을(를) 그릴 수 없어 Munder Difflin를 표시합니다.",
      fallbackNoName: "테마를 그릴 수 없어 Munder Difflin를 표시합니다.",
      yourTheme: "내 테마",
      fallbackOpen: "테마 설정 열기",
      tagHint: "클릭해서 메시지 보내기",
      open: "열기"
    },
    to: {
      label: "받는 사람",
      search: "에이전트 검색",
      orchestrators: "오케스트레이터",
      agents: "에이전트",
      thisOffice: "이 오피스",
      cloudOffice: "Cloud Office",
      none: "그 이름의 에이전트가 없습니다.",
      hintOrch: "{{name}}이(가) 알맞은 에이전트에게 작업을 넘깁니다.",
      hintAgent: "{{name}}에게 바로 전달됩니다. {{orch}}에게는 알리지 않습니다.",
      hintCloud: "Cloud Office로 전달됩니다. 이 오피스는 바뀌지 않습니다.",
      back: "{{name}}(으)로 돌아가기"
    },
    cloud: {
      asleep: "Cloud Office가 절전 중입니다. 보내려면 깨우세요.",
      wake: "깨우기",
      waking: "Cloud Office를 깨우는 중입니다. 계속 입력해도 됩니다."
    },
    input: {
      placeholder: "{{name}}에게 메시지 보내기. Enter로 전송, Shift Enter로 줄바꿈.",
      steerPlaceholder: "{{name}}의 방향 조정. 다음 턴에 반영됩니다.",
      hideChat: "채팅 숨기기",
      showChat: "채팅 표시",
      showChatUnread: "채팅 표시, 새 답장이 있습니다",
      attach: "파일 첨부",
      dictate: "받아쓰기",
      recording: "녹음 중. 멈추려면 Option 키에서 손을 떼세요.",
      transcribing: "전사 중",
      removeFile: "첨부 파일 제거",
      deliversIdle: "유휴 상태일 때 전달",
      lands: "다음 턴에 반영",
      send: "보내기",
      steer: "방향 조정",
      modeLabel: "메시지 전달 방식"
    },
    rcpt: {
      queued: "{{name}}에게 보낼 대기열에 추가됨",
      behind: "{{name}}이(가) 이전 메시지를 받을 때까지 대기",
      draft: "{{name}}의 터미널에 입력한 텍스트를 보내거나 지울 때까지 대기",
      question: "{{name}}의 질문에 답할 때까지 대기",
      asleep: "Cloud Office가 깨어날 때까지 대기",
      sendNow: "지금 보내기",
      remove: "제거",
      sent: "{{name}}에게 보냄",
      failed: "{{name}}에게 전달되지 않음",
      has: "{{name}}이(가) 받음",
      working: "{{name}}이(가) 작업 중",
      done: "{{name}}이(가) 작업을 마침",
      replied: "{{name}}이(가) 답장함",
      steered: "{{name}}의 방향을 조정함",
      cloud: "Cloud Office의 {{name}}에게 보냄",
      open: "{{name}} 열기",
      dismiss: "닫기"
    },
    picker: {
      appearance: "화면 모드",
      moreThemes: "시뮬레이션 더 보기",
      edit: "편집",
      editName: "{{name}} 편집",
      create: "직접 만들기",
      createLead: "원하는 것을 말하면 에이전트가 만듭니다",
      back: "만들고 있는 오피스로 돌아가기",
      backLead: "대화와 미리보기가 떠날 때 그대로입니다",
      like: "{{name}}와(과) 비슷하지만 "
    },
    theme: {
      title: "시뮬레이션",
      forOffice: "시뮬레이션은 토큰을 소비하지 않습니다.",
      close: "닫기",
      choose: "테마 선택",
      inUse: "사용 중",
      showing: "표시 중",
      damaged: "그릴 수 없음",
      by: "만든 사람: {{name}}",
      imported: "가져옴",
      office: "원래의 오피스",
      starhike: "우주선 함교",
      minimal: "토큰, 질문, 작업을 한 보드에",
      keeps: "모든 에이전트가 그대로 있습니다. 이름, 메모리, 작업도 같습니다. 바뀐 것은 외관뿐입니다.",
      more: "{{name}} 추가 메뉴",
      rename: "이름 변경",
      "delete": "삭제",
      credits: "아트워크 크레딧",
      creditsLine: "아트워크 크레딧: Munder Difflin 아트는 <office>{{office}}</office> 작품입니다. Star Hike 아트는 <star>{{star}}</star> 작품입니다.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "미니멀"
    },
    ask: {
      title: "에이전트에게 사용자 지정 요청",
      lead: "에이전트는 사본으로 작업합니다. 저장하기 전까지 오피스는 바뀌지 않습니다.",
      who: "에이전트",
      placeholder: "원하는 것을 말하세요. 예: 야간 근무, 짙은 파란색 벽, 따뜻한 조명.",
      btn: "{{name}}에게 요청",
      working: "{{name}}이(가) {{theme}}의 사본으로 작업 중입니다.",
      stop: "중지",
      ready: "{{name}}의 초안이 준비되었습니다: {{theme}}.",
      preview: "오피스에서 미리보기",
      noChange: "{{name}}이(가) 아직 테마를 바꾸지 않았습니다. 질문이 있었다면 받은 편지함에서 답하세요.",
      failed: "{{name}}의 초안이 검사를 통과하지 못했습니다. 오피스는 바뀌지 않았습니다.",
      again: "다시 요청"
    },
    chipw: {
      waiting: "대기 중",
      working: "작업 중",
      ready: "준비됨",
      failed: "통과 못 함"
    },
    share: {
      title: "공유 및 가져오기",
      btn: "zip으로 공유",
      "import": "zip 가져오기",
      note: "테마에는 외관만 담깁니다. 에이전트, 메모리, 메시지, 세션, 키, 프로젝트 파일은 절대 포함되지 않습니다.",
      builtin: "{{theme}}은(는) 앱에 기본 포함되어 누구나 가지고 있습니다. 사용자 지정해서 저장하면 내 테마를 공유할 수 있습니다.",
      dlgTitle: "{{theme}} 공유",
      inHead: "zip에 포함",
      "in": "배치, 색상, 이 테마용으로 만든 이미지",
      outHead: "zip에 미포함",
      out: "에이전트, 메모리, 메시지, 세션, 키, 실제 인물의 이름, 프로젝트 파일",
      art: "{{base}}의 아트도 포함되지 않습니다. 가져오는 사람은 자신의 앱에 있는 사본을 사용합니다.",
      artOwn: "이 오피스를 위해 만든 자체 아트입니다. 앱의 아트는 들어가지 않습니다.",
      save: "zip 저장",
      saved: "{{file}} 저장됨",
      showFile: "파일 보기"
    },
    btn: {
      cancel: "취소"
    },
    prev: {
      chip: "미리보기",
      draft: "{{name}}. 아직 아무것도 저장되지 않았습니다.",
      changes: "변경 요청",
      discard: "버리기",
      save: "테마 저장",
      use: "이 테마 사용"
    },
    save: {
      title: "이 테마 저장",
      name: "이름",
      btn: "저장 후 사용",
      line: "이 컴퓨터의 테마 목록에 추가됩니다. 에이전트는 그대로 유지됩니다.",
      done: "{{name}}: 저장됨"
    },
    del: {
      title: "{{name}}을(를) 삭제할까요?",
      body: "이 컴퓨터에서 테마를 삭제합니다. 에이전트와 작업 내용은 그대로 유지됩니다. 사용 중인 테마라면 {{base}}(으)로 바뀝니다."
    },
    imp: {
      title: "{{theme}} 가져오기",
      ok1: "데이터만 있습니다. 스크립트와 웹 페이지는 없습니다.",
      ok2: "파일: {{n}}개, 모두 이미지와 데이터이며 모두 자체 폴더 안에 있습니다.",
      ok3: "크기: {{size}}, 한도 이내입니다.",
      ok4: "외관만 담고 있습니다. 에이전트, 메모리, 메시지, 키는 없습니다.",
      base: "앱의 {{base}}을(를) 사용합니다.",
      says: "파일에는 {{who}}이(가) 만들었다고 되어 있습니다. 앱에서는 이를 확인할 수 없습니다.",
      own: "자체 오피스: 자체 방 배치도와 자체 아트가 있습니다. 앱의 아트는 들어 있지 않습니다.",
      credit: "{{idea}}에서 영감을 받은 창작물입니다. 원저작권자와 함께 만들거나 승인받지 않았습니다.",
      preview: "오피스에서 미리보기"
    },
    ref: {
      title: "가져오지 않음",
      chip: "거부됨",
      nothing: "오피스에 아무것도 추가되지 않았습니다.",
      script: "{{file}}에 스크립트나 웹 페이지가 들어 있습니다. 테마에는 데이터만 담을 수 있습니다.",
      big: "{{file}}은(는) 테마로 쓰기에 너무 큽니다.",
      many: "{{file}}에 파일이 너무 많아 테마로 쓸 수 없습니다.",
      type: "{{file}}에 테마에서 사용할 수 없는 파일 형식이 있습니다.",
      path: "{{file}}에 자체 폴더 밖을 가리키는 파일이 있습니다.",
      svg: "{{file}}에 SVG 이미지가 있습니다. 테마는 PNG를 사용합니다.",
      "private": "{{file}}에 메모리, 세션, 키 같은 외관 이외의 내용이 있습니다.",
      newer: "{{file}}은(는) 더 새로운 버전의 앱용으로 만들어졌습니다. 업데이트한 후 다시 시도하세요.",
      broken: "{{file}}은(는) 테마가 아니거나 manifest.json을 읽을 수 없습니다.",
      other: "다른 파일 선택",
      art: "{{file}}에 색을 바꿨든 아니든 앱의 맵, 타일셋 또는 아트가 들어 있습니다. 테마에는 그 테마를 위해 만든 그림만 담을 수 있습니다.",
      named: "{{name}}",
      thisFile: "이 파일"
    }
  },
  projects: {
    local: {
      notFound: "이 파일은 더 이상 이 폴더에 없습니다.",
      notListed: "이 폴더를 읽을 수 없습니다."
    },
    editor: {
      fellBack: "{{editor}}이(가) 열리지 않아 시스템 텍스트 편집기로 열었습니다."
    },
    menu: {
      openHint: {
        ide: "{{ide}}에서"
      },
      cloud: {
        showCopy: {
          other: "폴더에서 사본 보기",
          win32: "파일 탐색기에서 사본 보기",
          darwin: "Finder에서 사본 보기"
        },
        open: "읽기 전용 사본 열기"
      },
      local: {
        open: "열기"
      }
    },
    button: {
      tryAgain: "다시 시도"
    },
    file: {
      notFetched: {
        text: "Cloud Office가 응답하지 않았습니다.",
        word: "가져오지 못함"
      },
      readOnly: "읽기 전용 사본을 열었습니다. 여기서는 변경할 수 없습니다.",
      fetching: "가져오는 중"
    },
    files: {
      truncated: "이 폴더에는 목록에 표시된 것보다 많은 항목이 있습니다.",
      badRequest: "이 파일을 열 수 없습니다.",
      notFoundButton: "현재 폴더 상태 보기",
      notFound: "이 파일은 더 이상 Cloud Office에 없습니다.",
      tooLarge: "이 파일은 50 MB를 넘어 여기서 열기에는 너무 큽니다.",
      details: "세부 정보",
      notListed: "이 프로젝트의 파일을 읽을 수 없습니다.",
      folderGone: "이 폴더는 더 이상 Cloud Office에 없습니다.",
      notSupported: "Cloud Office가 프로젝트 파일 목록을 표시할 수 없는 이전 버전입니다."
    },
    cloud: {
      unreachableFirst: "Cloud Office에 연결할 수 없어 다시 연결될 때까지 파일을 표시할 수 없습니다.",
      unreachable: "Cloud Office에 연결할 수 없습니다. 파일은 {{time}} 기준이며, 다시 연결될 때까지 열 수 없습니다."
    },
    screen: {
      showCopies: {
        other: "폴더에서 사본 보기",
        win32: "파일 탐색기에서 사본 보기",
        darwin: "Finder에서 사본 보기"
      },
      columns: {
        changed: "수정일",
        name: "이름"
      },
      cloudPath: "Cloud Office 경로: {{path}}",
      office: {
        here: "로컬 오피스",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "아직 프로젝트가 없습니다.",
      body: "에이전트가 폴더에서 작업하면 여기에 프로젝트가 표시됩니다. 에이전트를 추가하고 폴더를 선택하세요.",
      bodyCloud: "이 오피스에 프로젝트 폴더가 생기면 여기에 프로젝트가 표시됩니다. 그 폴더에서 작업할 에이전트를 추가하세요."
    },
    officeFiles: {
      name: "오피스 파일",
      hint: "에이전트를 만들 때 프로젝트 이름을 추가하면 여기에 표시됩니다.",
      line: "이 오피스의 모든 것"
    },
    disk: {
      line: "{{total}} 중 {{free}} 사용 가능",
      low: "공간 부족",
      lowTip: "남은 공간이 {{min}} 미만이거나 디스크의 10분의 1 미만입니다. 디스크가 가득 차면 에이전트가 파일을 저장할 수 없습니다."
    },
    home: {
      open: "모든 프로젝트와 디스크 공간",
      title: "프로젝트",
      refresh: "새로 고침",
      disk: "디스크",
      used: "프로젝트에 {{size}} 사용",
      atLeast: "최소 {{size}}",
      sizeUnknown: "크기 알 수 없음",
      git: "Git",
      noGit: "git 없음",
      own: "{{name}} 전용 폴더",
      ownName: "{{name}}의 폴더",
      ownNameUnknown: "에이전트의 폴더",
      noAgent: "지금 여기서 작업하는 에이전트 없음",
      asleep: "{{office}}이(가) 절전 중입니다. 프로젝트와 디스크를 보려면 깨우세요.",
      older: "{{office}}을(를) 업데이트하면 크기가 표시됩니다. 프로젝트는 아래에 나열됩니다.",
      empty: "아직 프로젝트가 없습니다. 에이전트를 추가하고 프로젝트 이름을 지정하세요.",
      unread: "지금은 디스크를 읽을 수 없습니다."
    },
    title: "프로젝트"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "내 ChatGPT 플랜 사용",
        claude: "내 Claude 플랜 사용",
        antigravity: "내 Google 계정 사용",
        grok: "내 Grok 플랜 사용",
        opencode: "그곳에서 사용하는 제공자 사용"
      }
    },
    runsOn: "실행 위치",
    title: {
      cloud: "Cloud Office에 에이전트 추가",
      local: "로컬 오피스에 에이전트 추가"
    }
  },
  support: {
    copied: "{{address}}을(를) 복사했습니다.",
    notCopied: "복사할 수 없습니다. 주소는 {{address}}입니다.",
    button: "이메일 보내기",
    emailUs: "이메일로 문의하세요.",
    ifSame: "같은 메시지가 계속 나오면 이메일로 문의하세요.",
    ifNotHave: "없다면 이메일로 문의하세요.",
    turnBackOn: "다시 켜려면 이메일로 문의하세요.",
    toDelete: "삭제를 원하면 이메일로 문의하세요."
  },
  tokenLimit: {
    title: "토큰 한도",
    hint: "기간과 상한을 정하세요. 오피스 전체와 에이전트별로 설정할 수 있습니다. 에이전트의 작업이 보내고 받는 토큰을 세며, 모델이 캐시에서 다시 읽는 컨텍스트는 세지 않습니다. 한도를 넘으면 회로 차단기가 켜져 있는 경우 개입합니다: 에이전트 자체 한도라면 그 에이전트를, 오피스 한도라면 가장 많이 사용한 에이전트를 대상으로 합니다. 기간이 다시 시작되면 해제됩니다. 비워 두면 한도가 없습니다.",
    office: "오피스 전체",
    officeName: "오피스 전체",
    agentLabel: "토큰 한도",
    agentHint: "이 에이전트가 기간 동안 사용할 수 있는 토큰입니다. 넘으면 회로 차단기가 개입합니다. 비워 두면 한도가 없습니다.",
    period: {
      "5h": "5시간마다",
      day: "매일",
      week: "매주",
      month: "매월"
    },
    span: {
      "5h": "최근 5시간 동안",
      day: "오늘",
      week: "이번 주",
      month: "이번 달"
    },
    usedOf: "{{span}} {{cap}} 중 {{used}} 사용",
    usedNoLimit: "{{span}} {{used}} 사용, 한도 없음",
    resets: "{{when}} 다시 시작",
    noLimit: "한도 없음",
    badCap: "토큰 수를 입력하거나, 한도를 두지 않으려면 비워 두세요.",
    periodFor: "{{name}}의 토큰 한도 기간",
    capFor: "{{name}}의 토큰 한도"
  },
  agents: {
    last: "마지막",
    now: "지금",
    orchestrator: "오케스트레이터",
    stat: {
      agents: "에이전트",
      live: "{{live}}명 활성",
      breaker: "회로 차단기",
      budget: "오늘 예산",
      messagesToday: "오늘 메시지",
      noCap: "상한 없음",
      ofCap: "{{cap}} 중",
      questions: "질문",
      routed: "오늘 전달됨",
      taskLine: "진행 중 · {{blocked}} 차단됨 · {{todo}} 할 일",
      tasks: "작업",
      waiting: "응답 대기"
    },
    summary: "에이전트 {{count}}명 · {{live}}명 활성",
    attach: "파일 첨부",
    attachAny: "파일 또는 폴더 첨부",
    attachFolder: "폴더 첨부",
    attachNotSent: "아무것도 보내지 않았습니다. 첨부 파일이 오피스에 전달되지 않았습니다({{why}}). 메시지는 그대로 남아 있습니다.",
    attachWhy: {
      tooMany_one: "파일 1개, 메시지 하나에는 최대 {{max}}개까지 첨부 가능",
      tooMany_other: "파일 {{count}}개, 메시지 하나에는 최대 {{max}}개까지 첨부 가능",
      unreachable: "오피스가 응답하지 않음",
      gone: "{{file}}이(가) 더 이상 없음",
      folder: "{{file}}은(는) 폴더이며, 폴더는 오피스로 보낼 수 없음",
      notFile: "{{file}}은(는) 일반 파일이 아님",
      tooBig: "{{file}}이(가) {{max}} MB보다 큼"
    },
    budgetLine: "예산 {{cap}} 중 {{spend}}",
    level: {
      constrained: "제한됨",
      healthy: "정상",
      steering: "조정 중",
      stopped: "중지됨"
    },
    prompt: "{{name}}에게 할 말을 입력하세요. Enter로 전송, ⌘↵로 화면 열기.",
    send: "보내기",
    agentCount_one: "에이전트 1명",
    agentCount_other: "에이전트 {{count}}명",
    tempCount_one: "임시 에이전트 1명",
    tempCount_other: "임시 에이전트 {{count}}명",
    search: "에이전트 검색",
    godFailed: "시작 안 됨",
    godStarting: "시작 중",
    godFailedHint: "오케스트레이터가 시작되지 않았습니다. 설정에서 엔진을 확인하세요.",
    godStartingHint: "{{name}}이(가) 시작하는 중입니다. 곧 첫 업데이트가 표시됩니다.",
    doingBlocked: "진행 중 · {{blocked}} 차단됨",
    question: "질문",
    openTasks: "작업 열기",
    openAsks: "받은 편지함에서 질문 열기",
    fresh: "새로 추가됨. 아직 활동이 없습니다.",
    freshHint: "오케스트레이터가 첫 작업을 배정합니다. 또는 직접 프롬프트를 보내세요.",
    context: "컨텍스트",
    tokensTitle: "이번 세션 토큰",
    promptBtn: "프롬프트",
    promptTitle: "입력창을 준비한 상태로 {{name}} 열기",
    ctxOf: "컨텍스트 {{cap}} 중 {{pct}}%",
    addTicket: "티켓 추가",
    addTicketTitle: "{{name}}에게 작업 맡기기",
    terminalTail: "터미널",
    newTicketTitle: "{{name}}에게 줄 새 티켓",
    ticketTitleLabel: "제목",
    ticketTitlePlaceholder: "할 일을 한 줄로",
    ticketDetailLabel: "세부 내용",
    ticketDetailHint: "선택 사항. 에이전트가 스스로 알 수 없는 내용을 적으세요.",
    ticketDetailPlaceholder: "배경, 제약 조건, 완료 기준",
    ticketWhat: "작업 보드에 카드를 작성하고 {{name}}에게 배정한 다음, {{name}}에게 관련 메시지를 보냅니다. 카드를 작성할 수 없으면 아무것도 보내지 않습니다.",
    ticketCreate: "만들고 보내기",
    ticketMade: "카드를 만들고 {{name}}에게 보냈습니다",
    ticketFailed: "카드를 작성할 수 없습니다. 아무것도 보내지 않았습니다.",
    ticketBrief: "새 카드 {{id}}이(가) 배정되었습니다: {{title}}",
    ticketBriefEnd: "카드는 작업 보드에 있습니다. 작업이 끝나면 상태를 완료(done)로 바꾸고 결과를 작성하세요.",
    cliDefault: "CLI 기본값",
    contextTitle: "컨텍스트 창 {{pct}}% 사용",
    crashed: "이 에이전트가 비정상 종료되었습니다.",
    stopped: "이 에이전트가 중지되었습니다.",
    neverStarted: "여기서 시작된 적이 없습니다. Cloud Office에서 온 에이전트입니다.",
    finished: "작업을 마쳤습니다.",
    crashedFailed: "{{name}}을(를) 다시 시작할 수 없습니다: {{error}}",
    noteAdd: "메모 추가",
    noteEdit: "메모 편집",
    notePlaceholder: "개인 메모"
  },
  live: "실시간",
  tour: {
    back: "뒤로",
    next: "다음",
    done: "완료",
    position: "{{n}} / {{total}}",
    newsTitle: "{{version}}의 새로운 기능",
    fullNotes: "전체 릴리스 노트 읽기",
    v2: {
      skipStep: "이 단계 건너뛰기",
      skipAll: "모두 건너뛰기",
      start: "둘러보기 시작",
      putInBox: "입력란에 넣기",
      copy: "복사",
      copied: "복사됨",
      welcome: {
        title: "Munder Difflin에 오신 것을 환영합니다",
        body: "Munder Difflin은 컴퓨터에서 AI 에이전트들의 오피스를 운영합니다. 쉬운 말로 일을 맡기면 에이전트가 계획하고, 처리하고, 결과를 알려 줍니다. Claude Code, Codex, Gemini CLI, Cursor, Copilot 등과 함께, 이미 쓰고 있는 구독으로 작동합니다. 읽는 동안 동료들이 합류하고 있습니다."
      },
      mode: {
        title: "Pro로 시작합니다",
        body: "Pro는 오피스 전체이며 모두 여기서 시작합니다. 매달 토큰 한도까지 무료이고, 남은 양은 「프로필」에서 볼 수 있습니다. 픽셀 오피스인 Classic은 이 스위치로 한 번에 바꿀 수 있습니다.",
        bodyPaid: "Pro는 오피스 전체이며 모두 여기서 시작합니다. 내 라이선스에는 월 한도가 없습니다. 픽셀 오피스인 Classic은 이 스위치로 한 번에 바꿀 수 있습니다."
      },
      home: {
        title: "「홈」이 내 오피스입니다",
        body: "여기서 에이전트마다 자기 자리에 앉아 있고, 아래 입력란 하나로 누구에게나 메시지를 보낼 수 있습니다. 숫자로 보고 싶나요? {{minimal}} 테마는 자리 대신 누가 일하는지, 토큰, 질문, 작업을 보여 줍니다."
      },
      work: {
        title: "작업, 받은 편지함, 자동화",
        body: "「작업」에는 에이전트가 맡은 카드가 있습니다. 「받은 편지함」에는 에이전트의 메시지와 나를 기다리는 질문인 「나에게 묻기」가 있습니다. 「자동화」는 일정에 따라, 또는 웹훅이 호출할 때 일을 실행합니다."
      },
      agents: {
        title: "내 에이전트",
        body: "「메인 오피스」에는 이 컴퓨터의 에이전트가 나열되며, {{godName}}이(가) 맨 위에 있습니다. 오케스트레이터인 {{godName}}이(가) 일을 나눠 주고, 에이전트는 일 하나마다 짧게 일하는 도우미인 임시 에이전트를 띄웁니다. 「에이전트 추가」는 처음부터 또는 템플릿으로 에이전트를 직접 만듭니다. 지금은 필요 없습니다. {{godName}}이(가) 첫 에이전트를 설정해 줄 수 있습니다."
      },
      prompt: {
        title: "{{godName}}(으)로 보내기",
        body: "이 프롬프트는 답변으로 만들어졌습니다. {{godName}}은(는) 에이전트를 추가하고, 각각에 규칙을 주고, 준비를 위해 임시 에이전트를 띄우고, 매일 요약을 만든 뒤 「나에게 묻기」로 확인을 요청합니다. 입력란에 넣고 읽어 본 뒤 「보내기」를 누르세요.",
        head: "작은 오피스를 꾸려 주세요. 에이전트 템플릿에서 고른 최대 3명의 에이전트와 매일 요약 하나입니다.",
        work: "제 일: {{work}}.",
        line: "제 말로 하면: {{line}}",
        agents: "1. 에이전트. 다음을 상주 에이전트로 추가하세요. 각각 채용 요청을 하나씩, 당신이 실행 중인 엔진으로 보내세요. 이름과 역할은 agent-templates.json에서 글자 그대로 가져오고, 목표와 기능은 여기 적힌 것을 쓰세요. 다른 에이전트는 추가하지 마세요.",
        agentsChoose: "1. 에이전트. agent-templates.json에서 제 일에 맞는 에이전트 템플릿을 최대 3개 골라 상주 에이전트로 추가하세요. 각각 채용 요청을 하나씩, 당신이 실행 중인 엔진으로 보내세요. 이름과 역할은 글자 그대로 가져오고, 각각 제 일에 맞는 한 줄 목표를 써 주세요. 다른 에이전트는 추가하지 마세요.",
        agent: "- {{name}} (템플릿 {{id}}). 목표: {{goal}}",
        goodAt: "잘하는 일: {{list}}.",
        mcp: "MCP 서버: {{list}}.",
        skills: "스킬: {{list}}.",
        connections: "사용하는 연결: {{list}}.",
        waits: "요청이 진행되지 않으면 「상주 에이전트를 스스로 추가할 수 있음」이 꺼져 있는 것입니다. 당신의 「구성」 탭에서 켜 달라고 저에게 요청하고, 다른 방법으로 추가하지 마세요.",
        rules: "2. 규칙. 새 에이전트마다 메시지를 하나 보내, 다음 내용을 memory.md의 Rules 제목 아래에 보관하라고 하세요. “먼저 초안을 쓴다. 보내기, 게시, 결제, 삭제 등 무엇이든 이 컴퓨터를 떠나기 전에 나에게 묻는다.”",
        setup: "3. 준비. 설치와 그 밖의 준비는 임시 에이전트에게 맡기고, 그 일로 저를 기다리지 마세요. 키가 필요한 서버처럼 앱이 제 승인을 위해 남겨 두는 것은 제 몫으로 두세요. 5번에 적고, 다른 방법으로 설정하지 마세요.",
        summary: "4. 요약. 당신에게 보내지는 자동화를 하나 만들어, 제 시간으로 매일 {{time}} 실행되게 하세요. 실행할 때마다 제 오피스의 짧은 요약을 써 주세요. 지난 실행 이후 제 에이전트가 끝낸 일과 저를 기다리는 일입니다. {{deliver}}",
        time8: "아침 8:00에",
        time18: "저녁 18:00에",
        mail: "제 Gmail에서 {{email}}(으)로 이메일을 보내 주세요.",
        mailNo: "제 Gmail에서 이메일로 보내 주세요. 아직 제 주소를 모르니 5번에서 물어봐 주세요.",
        fallback: "먼저 쓸 수 있는 연결을 확인하세요. Gmail이 연결되어 있지 않으면 Slack처럼 저에게 닿는 다른 연결을 쓰세요. 아무것도 없으면 요약을 매번 당신의 대화에 남겨 여기서 읽을 수 있게 하고, 5번에서 「연동」에서 Gmail을 연결하는 방법을 알려 주세요.",
        inApp: "요약을 매번 당신의 대화에 남겨 여기서 읽을 수 있게 해 주세요. 이메일로 보내지 마세요.",
        ask: "5. 나에게 묻기. 설정이 끝나면 사람에게 묻는 질문 하나를 저에게 보내, 제 「나에게 묻기」에 도착하게 하세요. 어떤 에이전트를 추가했고 각각 무엇을 할지, 저를 기다리는 일(연결, 키, 승인), 요약이 언제 어디로 오는지입니다.",
        undo: "끝내지 못하면 만든 것을 되돌리세요. 자동화와 아직 대기 중인 요청을 지우고 이유를 알려 주세요. 추가된 에이전트는 지울 수 없으니 하나하나 이름을 알려 주세요. 제가 세부 정보에서 보관하겠습니다.",
        waitBody: "{{godName}}이(가) 아직 합류하는 중입니다. 도착하면 이 단계는 저절로 진행되며, 건너뛰어도 됩니다. 「도움말」의 「둘러보기 다시 보기」로 다시 볼 수 있습니다."
      },
      running: {
        title: "{{godName}}이(가) 설정하는 중입니다",
        body: "{{godName}}이(가) 추가할 때마다 새 에이전트가 여기에 나타나고, 추가 내역은 하나씩 「받은 편지함」에 올라옵니다. 끝나면 {{godName}}이(가) 「나에게 묻기」로 확인을 요청합니다. 계속 진행하세요. 작업은 계속됩니다."
      },
      views: {
        title: "이 에이전트의 모든 것",
        body: "「받은 편지함」에는 메시지와 나에게 보낸 질문이 있습니다. 「작업」에는 카드가 있고, 「터미널」은 일하는 모습을 실시간으로 보여 주며, 「기록」에는 지난 작업이 남아 있습니다.",
        godBody: "여기는 {{godName}}의 화면입니다. 「터미널」은 일하는 모습을 실시간으로 보여 주고, 「메시지」에는 에이전트끼리 주고받은 내용이 있으며, 「보드」는 그가 관리하는 계획입니다.",
        plainBody: "에이전트마다 자기 화면이 있습니다. 사이드바에서 열면 메시지, 카드, 일하는 모습을 실시간으로 볼 수 있습니다."
      },
      ide: {
        title: "IDE",
        body: "IDE는 이 에이전트가 일하는 폴더를 앱 안에서 열어, 만든 것을 읽고 고칠 수 있게 합니다. {{chord}}(으)로 어디서든 열 수 있습니다.",
        godBody: "IDE는 작업 공간을 앱 안에서 열어, 에이전트가 만든 것을 읽고 고칠 수 있게 합니다. {{chord}}(으)로 어디서든 열 수 있습니다.",
        plainBody: "IDE는 작업 공간을 앱 안에서 열어, 에이전트가 만든 것을 읽고 고칠 수 있게 합니다. {{chord}}(으)로 어디서든 열 수 있습니다."
      },
      talk: {
        title: "{{godName}}와(과) 대화하기",
        body: "Talk는 오케스트레이터와 나누는 음성 대화입니다. 내 OpenAI API 키를 쓰며, 키는 이 컴퓨터에만 남습니다. 모든 메시지 입력란에는 받아쓰기용 마이크도 있습니다.",
        plainBody: "{{godName}}이(가) 준비되면 그 화면의 Talk로 직접 말할 수 있습니다. 내 OpenAI API 키를 쓰며, 키는 이 컴퓨터에만 남습니다."
      },
      settings: {
        title: "자주 쓰는 설정",
        body: "「일반」에는 언어와 알림, 「에이전트 및 모델」에는 기본 모델, 「자율성 및 예산」에는 에이전트가 묻지 않고 행동할지가 있습니다. 키와 연결(Gmail 포함)은 「연동」에 있습니다."
      },
      limits: {
        title: "사용 한도",
        body: "Munder Difflin 행은 무료 Pro 한 달 사용량입니다. 이번 달 모든 에이전트가 쓴 토큰(입력, 출력, 캐시 쓰기와 읽기)을 이달 한도와 비교해 보여 주고, 초기화되는 날도 알려 줍니다. 80%에서 호박색, 한도에 닿으면 빨간색이 되며, 그때 「PRO 구매」를 누르면 한도가 사라집니다. 아래 행들은 각 엔진 제공업체가 알려 주는 엔진별 한도와 각각의 초기화 시각입니다.",
        paidBody: "각 엔진 제공업체가 알려 주는 엔진별 사용 한도와 각각의 초기화 시각입니다. 라이선스에 Munder Difflin 월간 한도가 없으므로 무료 한 달 행은 여기 없습니다."
      },
      customise: {
        title: "오피스 꾸미기",
        body: "오피스의 모습을 고르세요. {{minimal}}, Munder Difflin, Star Hike 또는 저장한 테마. 아니면 「직접 만들기」를 누르고 원하는 것을 말하세요. 에이전트가 함께 만들고, 저장하기 전까지는 아무것도 바뀌지 않습니다. 이 둘러보기는 「도움말」에서 언제든 다시 볼 수 있습니다.",
        plainBody: "오피스의 모습을 고르세요. {{minimal}}, Munder Difflin, Star Hike 또는 저장한 테마. 에이전트가 준비되면 여기 「직접 만들기」로 새 오피스를 함께 만들 수 있습니다. 이 둘러보기는 「도움말」에서 언제든 다시 볼 수 있습니다."
      },
      capabilities: {
        title: "기능",
        body: "「기능」은 에이전트가 쓸 수 있는 것들입니다. MCP 서버, 스킬, 플러그인, 도구가 있습니다. 「마켓플레이스」는 릴리스마다 저희가 확인하는 카탈로그이고, 「설치됨」은 이 컴퓨터에 있는 것입니다. 에이전트마다 자기 기능을 「세부 정보 보기」에서 보여 줍니다."
      },
      templates: {
        title: "에이전트 템플릿",
        body: "템플릿은 바로 쓸 수 있는 에이전트입니다. 역할, 목표, 지키는 규칙, 필요한 기능을 담고 있습니다. 여기서 템플릿으로 에이전트를 만들거나, 잠시 후 {{godName}}이(가) 골라서 추가하게 하세요."
      },
      about: {
        title: "어떤 일을 하시나요?",
        body: "몇 번만 누르면 {{godName}}이(가) 맞춤형 작은 오피스를 꾸립니다. 답변은 다음에 읽고 보낼 프롬프트를 채우는 데만 쓰이며, 저희에게는 아무것도 전송되지 않습니다.",
        q: "주로 어떤 일을 하시나요?",
        line: "덧붙일 말이 있나요? 선택 사항",
        linePlaceholder: "한 줄로. 예: Shopify에서 하는 차 가게, 둘이서 운영"
      },
      kind: {
        software: "소프트웨어",
        marketing: "마케팅과 콘텐츠",
        sales: "영업과 고객",
        company: "회사 운영",
        store: "온라인 스토어",
        research: "리서치와 데이터",
        other: "기타"
      },
      team: {
        title: "첫 에이전트를 고르세요",
        body: "{{godName}}이(가) 에이전트 템플릿에서 에이전트를 추가하고, 각각 템플릿에 적힌 기능을 갖추게 한 뒤, 매일 요약 하나를 설정합니다.",
        q: "최대 3명",
        picked: "{{n}} / 3",
        hint: "모두 「기능」에 있는 에이전트 템플릿입니다. 아무것도 고르지 않으면 {{godName}}이(가) 고릅니다.",
        summary: "매일 요약",
        byEmail: "이메일로",
        inApp: "여기 앱에서",
        at: "매일 보낼 시각",
        to: "받는 주소: {{email}} (로그인한 주소)",
        emailPlaceholder: "이메일 (선택 사항)",
        lasting: "{{godName}}이(가) 이 에이전트들을 스스로 추가할 수 있음",
        lastingHint: "프롬프트를 보내면 「상주 에이전트를 스스로 추가할 수 있음」이 켜집니다. 언제든 {{godName}} 「구성」에서 끌 수 있습니다.",
        choose: "{{godName}}이(가) 고르게 하기"
      },
      waiting: "{{godName}}을(를) 기다리는 중",
      lastingOn: "이제 {{godName}}이(가) 스스로 에이전트를 추가할 수 있습니다. 「구성」에서 끌 수 있습니다.",
      rules: {
        title: "에이전트의 규칙",
        body: "「역할」은 이 에이전트가 맡는 일과 먼저 물어봐야 하는 일을, 「목표」는 완료된 모습을 말합니다. 둘 다 입력하는 대로 저장됩니다. 늘 지켜야 할 규칙은 “이걸 규칙으로 해 줘: …”라고 말하면 메모리에 보관하며, 거기서 빠지지 않습니다.",
        godBody: "이것은 {{godName}}이(가) 따르는 규칙입니다. 스스로 임시 에이전트를 띄우고 에이전트를 추가해도 되는지를 정합니다. 각 에이전트의 규칙은 「세부 정보 보기」에 있는 역할입니다. 늘 지켜야 할 규칙은 어느 에이전트에게든 “이걸 규칙으로 해 줘: …”라고 말하세요.",
        plainBody: "각 에이전트의 「세부 정보 보기」에 역할이 있습니다. 맡는 일과 먼저 물어봐야 하는 일입니다. 늘 지켜야 할 규칙은 에이전트에게 “이걸 규칙으로 해 줘: …”라고 말하면 메모리에 보관합니다."
      },
      turnOff: "끄기"
    },
    news: {
      v058: {
        c1: {
          title: "오피스가 먼저 열립니다",
          body: "모든 에이전트가 자기 책상에 있는 모습이 보이고, 아래의 입력창 하나로 누구에게든 메시지를 보낼 수 있습니다."
        },
        c2: {
          title: "또는 미니멀하게",
          body: "미니멀은 이제 테마 중 하나입니다. 각 에이전트가 무엇을 하고 얼마나 사용하는지 분 단위로 보여 줍니다.",
          bodyPlain: "미니멀은 상단 막대의 한도 표시 오른쪽에 있는 테마 버튼에 있으며, 각 에이전트의 작업과 토큰 사용량을 분 단위로 보여 줍니다."
        },
        c3: {
          title: "클라우드의 오피스",
          body: "Cloud Office를 켜면 컴퓨터를 닫아도 에이전트가 계속 작업합니다."
        },
        c4: {
          title: "오피스를 나만의 것으로",
          body: "에이전트에게 오피스 테마를 요청하세요. 테마는 인터넷이 차단된 상자 안에서 자체 코드를 실행하며, 파일로 내보낼 수 있습니다."
        },
        c5: {
          title: "한도에 닿기 전에 확인하세요",
          body: "각 엔진의 사용량이 상단 막대에 표시되며, 클릭하면 초기화 시간이 보입니다."
        }
      }
    }
  },
  help: {
    title: "도움말",
    replay: "둘러보기 다시 보기"
  },
  menu: {
    settings: "설정",
    theme: "테마",
    updates: "버전 및 업데이트",
    profile: "프로필",
    billing: "구독 및 결제",
    license: "라이선스 키",
    signOut: "로그아웃",
    signOutConfirm: "로그아웃하려면 다시 누르세요",
    switchToTeams: "Teams로 전환",
    leaveTeam: "대신 혼자 설정하기",
    leaveTeamHasMates: "이 팀에 다른 사람이 {{count}}명 있습니다. 내 에이전트가 그들의 에이전트와 스레드를 주고받고 있으므로, 혼자 나가면 상대방 쪽에서 그 스레드가 끊깁니다. 먼저 다른 사람을 팀에서 제거하거나 관리자에게 요청하세요.",
    leaveTeamUnreachable: "팀에 다른 사람이 있는지 확인할 수 없어 아무것도 변경하지 않았습니다. 이 컴퓨터가 팀을 나가려면 먼저 이 확인이 성공해야 합니다. 다시 연결한 후 다시 시도하세요.",
    archived: "보관된 에이전트",
    archivedReopen: "다시 열기",
    archivedReopening: "다시 여는 중…",
    archivedForget: "목록에서 제거",
    archivedForgetConfirm: "다시 누르세요",
    archivedForgetTitle: "이 에이전트를 목록에서 제거합니다. 메모와 브랜치는 디스크에 남아 있습니다.",
    confirm: "이 컴퓨터 확인",
    integrations: "연동",
    cloudSettings: "Cloud Office 설정"
  },
  nav: {
    home: "홈",
    agents: "에이전트",
    automations: "자동화",
    capabilities: "기능",
    inbox: "받은 편지함",
    memory: "메모리",
    tasks: "작업",
    temps: "임시 에이전트",
    advance: "Advance"
  },
  online: "온라인",
  running: "실행 중",
  section: {
    folded_other: "{{office}}, 에이전트 {{count}}명",
    folded_one: "{{office}}, 에이전트 1명",
    cloudOffice: "Cloud Office",
    agents: "에이전트",
    team: "팀"
  },
  solo: "개인 · 이 컴퓨터",
  you: "나",
  agent: {
    budget: "예산",
    capabilities: "기능",
    capabilitiesNote: "이 에이전트가 사용할 MCP 서버와 연결입니다. 기능에서 변경하세요.",
    context: "컨텍스트",
    directory: "디렉터리",
    editEngine: "엔진 편집",
    engine: "엔진",
    engineNote: "제공자와 모델은 에이전트가 다음에 시작할 때 적용됩니다.",
    goal: "목표",
    goalHint: "완료 기준을 한 줄로",
    hideDetails: "세부 정보 숨기기",
    identity: "신원",
    manage: "관리",
    model: "모델",
    name: "이름",
    noMcp: "MCP 서버나 연결이 없습니다.",
    noSession: "아직 실행 중인 세션 없음",
    noWorktree: "없음",
    now: "지금",
    project: "프로젝트",
    provider: "제공자",
    role: "역할",
    save: "저장",
    saveFailed: "저장하지 못함",
    saved: "저장됨",
    session: "세션",
    set: "설정",
    showDetails: "세부 정보 보기",
    spend: "지출",
    tokens: "토큰",
    workspace: "작업 공간",
    worktree: "워크트리",
    roleBundle: "역할 번들",
    askWaitingOne: "질문 1개가 기다리고 있습니다. 받은 편지함에서 여세요.",
    askWaitingMany: "질문 {{count}}개가 기다리고 있습니다. 받은 편지함에서 여세요.",
    askWaitingMineOne: "{{name}}이(가) 답변을 기다리고 있습니다. 받은 편지함에서 여세요.",
    askWaitingMineMany: "{{name}}이(가) 답변 {{count}}개를 기다리고 있습니다. 받은 편지함에서 여세요.",
    commandHint: "이 에이전트가 실행하는 정확한 명령줄입니다. 편집한 후 다시 시작을 누르면 이 줄로 시작합니다.",
    restartToApply: "이 줄로 시작하려면 다시 시작하세요.",
    officeCommandProgram: "Cloud Office는 {{engine}}을(를) 자체 프로그램으로 시작합니다. 줄을 {{program}}(으)로 시작하세요.",
    officeCommandWords: "Cloud Office에는 단어가 너무 많습니다. 프로그램과 모델 뒤에 최대 {{words}}개, 각각 최대 {{chars}}자입니다.",
    officeCommandOlder: "이 에이전트가 시작하는 줄입니다. 이 오피스는 다음 업데이트 후에 편집한 줄을 받습니다."
  },
  tasks: {
    sub: "{{doing}} 진행 중 · {{blocked}} 차단됨",
    filter: {
      all: "전체",
      asks: "나에게 묻는 항목",
      unassigned: "미배정",
      archived: "보관됨"
    },
    search: "작업 검색",
    view: {
      label: "작업 보기",
      board: "보드",
      list: "목록",
      cards: "카드"
    },
    "new": "새 작업",
    loading: "장부를 읽는 중…",
    empty: "아직 작업이 없습니다. 새 작업은 오케스트레이터를 통해 들어옵니다.",
    nothingMatches: "일치하는 항목 없음",
    nothingHere: "항목 없음",
    nothingInWindow: "이 기간에 항목 없음",
    window: {
      label: "기간",
      today: "오늘",
      week: "이번 주",
      month: "이번 달",
      all: "전체 기간"
    },
    status: {
      todo: "할 일",
      doing: "진행 중",
      blocked: "차단됨",
      done: "완료"
    },
    col: {
      id: "ID",
      title: "제목",
      status: "상태",
      assignee: "담당자",
      priority: "우선순위",
      created: "생성일",
      archived: "보관일"
    },
    asksYou: "질문 있음",
    unassigned: "미배정",
    after: "{{count}} 이후",
    priority: "우선순위 {{level}}/5",
    archivedSub: "{{count}}개 보관됨",
    archiveEmpty: "아직 보관된 항목이 없습니다. 오래된 카드는 자동으로 이곳으로 옮겨집니다.",
    archivedOn: "{{when}} 보관됨",
    archiveReason: {
      done: "완료",
      stale: "방치됨"
    },
    stale: "오래됨",
    staleTitle: "{{count}}일 동안 변경 없음",
    askOpenDays: "{{count}}일 전에 질문했으며 아직 열려 있음",
    moved: "이동됨",
    dragHint: "이 카드를 다른 열로 끌어 놓거나, 포커스된 상태에서 왼쪽 또는 오른쪽 화살표 키를 누르세요.",
    staged: {
      region: "보내기를 기다리는 보드 변경",
      one: "카드 1개 이동됨",
      many: "카드 {{count}}개 이동됨",
      hint: "아직 팀에는 아무것도 바뀌지 않았습니다. 보내면 {{god}}이(가) 변경합니다.",
      noGod: "실행 중인 오케스트레이터가 없어 변경할 수 없습니다.",
      send: "{{god}}에게 보내기",
      sendNoGod: "보내기",
      discard: "원래대로",
      undo: "실행 취소",
      sent: "{{god}}에게 보냈습니다. 변경이 반영되면 보드가 업데이트됩니다."
    },
    unstage: "이 이동 취소"
  },
  sheet: {
    failed: "반영되지 않았습니다. 다시 시도하세요.",
    close: "닫기 (Esc)",
    description: "설명",
    noDescription: "설명이 없습니다. 오케스트레이터가 작업을 배정할 때 작성합니다.",
    asksYou: "나에게 질문",
    askedYou: "나에게 질문함",
    answerPlaceholder: "답변을 입력하세요. 짧아도 됩니다.",
    answer: "답변",
    dismiss: "무시",
    earlierAsks: "이전 질문",
    dismissedAsk: "답변 없이 무시됨",
    waitsOn: "대기 대상",
    unblocks: "차단 해제 대상",
    history: "기록",
    event: {
      created: "생성됨",
      asked: "질문을 했습니다",
      answered: "답변했습니다",
      dismissed: "질문을 닫았습니다"
    },
    assignee: "담당자",
    assignVia: "{{name}}을(를) 통해 배정",
    priority: "우선순위",
    created: "생성됨",
    moveTo: "이동",
    askGod: "{{name}}에게 묻기",
    open: "{{name}} 열기",
    "delete": "삭제",
    deleteConfirm: "한 번 더 클릭하면 삭제됩니다",
    done: "완료",
    titleAdd: "에이전트 추가",
    titleEdit: "{{name}} 편집",
    subAdd: "추가하기 전에는 아무것도 시작되지 않습니다.",
    subEdit: "변경 사항은 완료를 누르면 저장됩니다.",
    identity: "기본 정보",
    name: "이름",
    namePlaceholder: "짐",
    color: "색상",
    swatch: {
      coral: "코랄",
      mint: "민트",
      sky: "스카이",
      lemon: "레몬",
      lilac: "라일락",
      peach: "피치"
    },
    character: "캐릭터",
    briefing: "브리핑",
    role: "역할: 이 에이전트가 맡는 일",
    rolePlaceholder: "백엔드. 릴레이 라우트, 등록, 데이터베이스 스키마.",
    goal: "목표: 완료된 모습을 한 줄로",
    goalPlaceholder: "/me 라우트를 테스트 6개 모두 통과한 상태로 배포",
    workspace: "작업 공간",
    folder: "폴더",
    folderPlaceholder: "~/Projects/…",
    project: "프로젝트",
    projectPlaceholder: "비워 두면 별도 폴더를 사용합니다",
    projectHint: "{{office}}의 프로젝트입니다. 새 이름을 입력하면 그곳에 새 프로젝트가 만들어지고, 기존 이름을 입력하면 해당 프로젝트를 사용합니다.",
    browse: "찾아보기…",
    rememberFolder: "이 폴더 기억",
    forgetFolder: "{{name}} 기억 삭제. 폴더 자체는 그대로 남습니다.",
    folderFromSession: "세션에서 설정된 폴더: {{path}}",
    isolation: "격리",
    isolationWorktree: "자체 브랜치와 워크트리 (권장)",
    isolationDirect: "폴더에서 직접 작업",
    isolationOn: "자체 브랜치와 워크트리",
    isolationOff: "폴더에서 직접",
    isolationLocked: "세션을 이어서 하면 폴더 자체에서 작업합니다.",
    resume: "이전 세션 이어서 하기",
    resumePlaceholder: "세션 ID를 붙여 넣으면 중단된 곳에서 이어서 합니다",
    resumeNote: "세션은 위 폴더에서 이어집니다.",
    workspaceFixed: "에이전트를 추가할 때 설정되었습니다.",
    worktree: "워크트리",
    engine: "엔진",
    provider: "제공자",
    model: "모델",
    modelFromFile: "{{model}} (파일에서)",
    modelCurrent: "{{model}} (현재)",
    ossLocal: "{{label}}, 로컬, {{ram}}",
    ossKey: "{{label}}, 내 키",
    byokNote: "이 엔진의 키와 로컬 엔드포인트는 설정의 AI 엔진에 있습니다.",
    openModels: "오픈 모델로 실행",
    macMini: "Mac Mini에 설정",
    command: "명령",
    commandHint: "직접 입력할 때와 똑같은 전체 명령줄입니다.",
    editCommand: "명령 편집",
    useResolved: "해석된 명령 사용",
    engineNextStart: "엔진 변경 사항은 다음 시작 시 적용됩니다.",
    newAgent: "새 에이전트",
    rolePreview: "역할이 여기에 표시됩니다",
    previewHint: "유휴 상태로 표시되며 첫 작업을 받을 준비가 됩니다.",
    whatNext: "다음에 일어나는 일",
    nextDispatch: "{{name}}이(가) 이 에이전트에게 작업을 맡길 수 있습니다",
    nextDispatchOffice: "이 오피스의 오케스트레이터가 이 에이전트에게 작업을 맡길 수 있습니다",
    nextBranch: "자체 브랜치와 워크트리를 받습니다",
    nextDirect: "폴더에서 직접 작업합니다",
    nextPrompt: "언제든 프롬프트를 보낼 수 있습니다",
    startFaster: "더 빠르게 시작",
    addFromFile: "파일에서 추가",
    addFromFileHint: "미리 만들어진 에이전트를 파일에서 불러옵니다. 모든 항목이 채워지므로 검토만 하면 됩니다.",
    copyPrompt: "AI용 프롬프트 복사",
    copyPromptHint: "아무 AI에 붙여 넣고 응답을 .json 파일로 저장한 다음 그 파일을 여기에 추가하세요.",
    copied: "복사했습니다. 아무 AI에 붙여 넣고 응답을 파일로 여기에 추가하세요.",
    copyFailed: "클립보드에 접근할 수 없습니다.",
    templateSelect: "템플릿으로 시작",
    templatePick: "템플릿 선택",
    templateHint: "역할과 목표를 채웁니다. 원하는 대로 수정하세요.",
    template: {
      repoJanitor: "저장소 관리인",
      docsWriter: "문서 작성자",
      bugTriager: "버그 분류 담당",
      researchAssistant: "리서치 어시스턴트",
      releaseManager: "릴리스 매니저"
    },
    fromFile: "파일에서: {{name}}",
    byAuthor: "작성자: {{author}}",
    fileProgress: "{{current}}/{{total}}",
    reviewFields: "추가하기 전에 모든 항목을 검토하세요.",
    fileFlags: "명령에 추가되는 항목:",
    fileSkills: "스킬:",
    fileMcpSafe: "바로 쓸 수 있는 도구:",
    fileMcpConsent: "동의가 필요한 도구 (기능에서 켜세요):",
    skipFile: "이 항목 건너뛰기",
    skippedFiles: "잘못된 파일 {{count}}개를 건너뛰었습니다: {{errors}}",
    errName: "에이전트 이름을 입력하세요.",
    errFolder: "폴더를 선택하세요.",
    errProjectName: "프로젝트 이름은 문자, 숫자, 점, 하이픈, 밑줄로 된 최대 64자의 한 단어이며 문자나 숫자로 시작해야 합니다. 슬래시와 공백은 쓸 수 없습니다.",
    errProjectAgent: "그 이름은 프로젝트가 아니라 에이전트 전용 폴더입니다. 다른 이름을 선택하세요.",
    projectOlder: "{{office}}의 버전이 오래되어 아직 새 프로젝트를 만들 수 없습니다. 기존 프로젝트 중 하나를 선택하거나 비워 두세요.",
    errCommand: "명령이 비어 있습니다.",
    errStart: "에이전트를 시작할 수 없습니다.",
    errRename: "에이전트 이름을 바꿀 수 없습니다.",
    add: "에이전트 추가",
    adding: "추가 중…",
    toastAdded: "에이전트를 추가했습니다. 그리드에 유휴 상태로 나타나며 첫 작업을 받을 준비가 되어 있습니다.",
    toastSaved: "저장했습니다.",
    toastSavedEngine: "저장했습니다. 엔진 변경 사항은 다음 시작 시 적용됩니다.",
    modelDefault: "CLI 기본값",
    avatar: "아바타",
    providers: "제공자",
    gallery: {
      createCustom: "나만의 아바타 만들기",
      createCustomHint: "새 얼굴을 무작위로 만들어 내 아바타로 저장합니다.",
      yours: "내 아바타",
      cast: "오피스 출연진",
      presets: "기본 제공",
      presetName: "프리셋 {{n}}",
      selected: "선택됨",
      seeMore: "더 보기"
    },
    creator: {
      sub: "마음에 드는 얼굴이 나올 때까지 섞은 다음 이름을 붙이세요.",
      shuffle: "섞기",
      wardrobe: "옷장",
      wardrobeAny: "아무거나",
      wardrobeMen: "셔츠와 정장",
      wardrobeWomen: "블라우스와 원피스",
      namePlaceholder: "홀리",
      save: "아바타 저장",
      saving: "저장 중…",
      errSave: "아바타를 저장할 수 없습니다.",
      classicHint: "모든 특징은 나중에 클래식 스프라이트 편집기에서 세밀하게 조정할 수 있습니다."
    },
    spawnHint: "정확히 이 명령으로 에이전트가 시작됩니다. 제공자나 모델을 선택하면 명령이 새로 작성됩니다.",
    commandOtherEngine: "이 명령줄은 {{engine}}을(를) 시작하지만 제공자는 {{picked}}입니다. 제공자로 {{engine}}을(를) 선택하거나 명령줄을 수정하세요."
  },
  inbox: {
    think: {
      thinking: "{{name}} 생각 중",
      working: "{{name}} 작업 중",
      compacting: "{{name}} 세션 압축 중",
      two: "{{a}}, {{b}} 작업 중",
      more_one: "{{a}}, {{b}} 외 {{count}}명 작업 중",
      more_other: "{{a}}, {{b}} 외 {{count}}명 작업 중"
    },
    search: "메시지 검색",
    section: {
      forYou: "나에게 온 것",
      agents: "에이전트",
      outside: "외부",
      team: "내 팀",
      everyone: "모두",
      people: "사람"
    },
    askme: "나에게 묻기",
    askmeSub: "사람의 답을 기다리는 질문",
    askmeCount: "{{count}}개 대기 중 · 답하면 작업이 다시 진행됩니다",
    adds: "{{god}}이(가) 추가한 에이전트",
    addsSub: "{{name}}, {{engine}}에서 실행",
    addsCount_one: "상주 에이전트 1명 추가됨",
    addsCount_other: "상주 에이전트 {{count}}명 추가됨",
    addsLine: "{{god}}이(가) {{name}}을(를) 추가함",
    addsEngine: "엔진 {{engine}}, 모델 {{model}}",
    addsDefaultModel: "기본값",
    addsTaken: "파일에서 가져온 항목: {{parts}}. 그중 일정이나 웹훅은 꺼져 있습니다.",
    addsTakenNone: "카드 외에는 파일에서 가져온 항목이 없습니다.",
    addsLeft: "직접 결정하도록 남겨 둔 항목: {{parts}}.",
    addsGone: "현재 명단에 없습니다.",
    askmeEmpty: "기다리고 있는 항목이 없습니다.",
    answerPlaceholder: "답변을 입력하세요. 짧아도 됩니다.",
    slack: "Slack",
    slackOn: "스레드 메시지 수신 대기 중",
    slackOff: "Slack이 꺼져 있습니다. 연동의 Slack에서 켜세요.",
    slackMoved: "Slack은 다른 오피스에서 응답합니다.",
    slackEmpty: "Slack에서 들어온 것도, 게시한 것도 없습니다.",
    officeSlackNotShown: "이 오피스의 Slack 메시지는 아직 여기에 표시되지 않습니다.",
    officeWebhooksNotShown: "이 오피스의 웹훅 전달 내역은 아직 여기에 표시되지 않습니다.",
    webhooks: "웹훅",
    webhooksSub: "수신, 보류 또는 자동 허용",
    today: "오늘",
    yesterday: "어제",
    everyone: "모두",
    needsReply: "답장 필요",
    toGod: "받는 사람: {{name}} (전달 담당)",
    noGod: "실행 중인 오케스트레이터가 없습니다.",
    toThread: "{{channel}}에 답장 · 스레드 {{thread}}",
    pickThread: "메시지를 선택하면 해당 스레드에 답장합니다. 게시하려면 스레드를 명시해야 합니다.",
    posted: "Slack에 게시됨",
    postFailed: "게시 안 됨: {{error}}",
    reply: "답장",
    office: {
      orchestrator: "오케스트레이터",
      to: "보낼 대상",
      toOption: "받는 사람: {{office}}의 오케스트레이터",
      toAgent: "받는 사람: {{office}}의 {{name}}",
      replying: "{{who}}에게 답장하는 중입니다.",
      sent: "{{office}}에 보냈습니다. 답변은 이 받은 편지함으로 옵니다.",
      failed: "{{office}}에 연결할 수 없습니다. 아무것도 보내지 않았습니다. 메시지는 그대로 남아 있습니다."
    },
    decision: {
      "auto-allowed": "자동 허용됨",
      pending: "승인 대기 중",
      approved: "승인됨",
      rejected: "거부됨"
    },
    approve: "승인",
    reject: "거부",
    write: "메시지 작성",
    send: "보내기",
    agents: "에이전트",
    agentsSub: "모든 에이전트, {{god}}이(가) 전달",
    agentsEmpty: "아직 에이전트 간 메시지가 없습니다.",
    godSub: "작업을 배분하고 팀을 대표해 답합니다",
    agentIdle: "아직 기록 없음",
    openAgent: "에이전트 열기",
    waitingCount: "{{count}}개 전송 대기 중",
    noResultYet: "이 티켓에 아직 결과가 기록되지 않았습니다.",
    routed: "전달된 모든 메시지",
    routedSub: "{{god}}이(가) 전달한 모든 에이전트 간 메시지",
    filed: "등록됨",
    openConnections: "연동 열기",
    openAutomations: "자동화 열기",
    slackSetup: {
      title: "Slack이 연결되지 않았습니다",
      lead: "Slack을 연결하면 팀이 스레드에서 작업을 보내고 같은 스레드에서 답변을 읽을 수 있습니다.",
      s1: "Slack 워크스페이스용 앱을 봇 스코프 4개로 만들고 봇 토큰을 복사하세요.",
      s2: "연동의 Slack 항목에 봇 토큰과 채널 ID를 붙여 넣으세요.",
      s3: "봇이 지켜볼 채널에 봇을 초대하세요."
    },
    hookSetup: {
      title: "설정된 웹훅이 없습니다",
      lead: "웹훅을 사용하면 다른 시스템이 HTTP로 팀에 작업을 넘길 수 있습니다.",
      s1: "자동화에서 웹훅을 추가하세요. 고유한 주소와 시크릿이 함께 만들어집니다.",
      s2: "주소와 시크릿을 이쪽을 호출할 시스템에 복사하세요.",
      s3: "message 필드가 있는 JSON 본문을 POST하도록 하세요. 응답에는 결과를 폴링할 수 있는 토큰이 들어 있습니다."
    },
    showMore: "{{count}}줄 더 보기",
    showLess: "간단히 보기",
    collapseSection: "섹션 접기",
    expandSection: "섹션 펼치기",
    slackPolling: "{{every}}마다 Slack 확인 중",
    slackSocketOn: "Slack에 연결됨",
    slackSocketReconnecting: "Slack에 다시 연결 중",
    everySeconds: "{{n}}초",
    everyMinute: "1분",
    everyMinutes: "{{n}}분",
    showMoreOne: "1줄 더 보기"
  },
  autos: {
    notSavedWhy: {
      title: "저장되지 않았습니다.",
      otherOffice: '"{{schedule}}" 일정은 다른 오피스의 에이전트를 대상으로 합니다. 여기의 일정은 이 오피스의 에이전트에게만 보낼 수 있습니다. 아무것도 변경되지 않았습니다.',
      notHere: '"{{schedule}}" 일정은 {{office}}에 없는 에이전트를 대상으로 합니다. 여기의 일정은 이 오피스의 에이전트에게만 보낼 수 있습니다. 아무것도 변경되지 않았습니다.',
      noOrchestrator: '"{{schedule}}" 일정은 오케스트레이터를 대상으로 하지만 지금 {{office}}에는 오케스트레이터가 없습니다. 이 오피스의 에이전트를 선택하세요. 아무것도 변경되지 않았습니다.',
      noAgent: '"{{schedule}}" 일정에는 보낼 에이전트가 없습니다. 이 오피스의 에이전트를 선택하세요. 아무것도 변경되지 않았습니다.',
      heartbeat: '"{{schedule}}" 일정은 하트비트입니다. 하트비트는 아직 오피스에서 지원되지 않습니다. 아무것도 변경되지 않았습니다.',
      compact: '"{{schedule}}" 일정은 에이전트를 압축합니다. 일정에 따른 압축은 아직 오피스에서 지원되지 않습니다. 아무것도 변경되지 않았습니다.',
      fault: "앱에서 문제가 발생했습니다. 아무것도 변경되지 않았습니다."
    },
    unconfirmed: {
      title: "저장되지 않았을 수 있습니다.",
      body: "{{office}}에 연결할 수 없어 변경 사항을 확인하지 못했습니다. 오피스가 다시 연결되면 여기 목록을 확인하고, 변경 사항이 없으면 다시 적용하세요."
    },
    run: {
      heldStopped: "{{name}}을(를) 시작하지 않았습니다: 직접 중지한 에이전트입니다. 메일은 받은 편지함에 보관됩니다."
    },
    office: {
      head: "{{office}}의 일정입니다.",
      body: "일정은 오피스에서 실행되며 그 오피스의 에이전트에게 보냅니다. 일정이 실행되면 중지된 에이전트를 시작합니다. 단, 직접 중지한 에이전트는 예외입니다. 하트비트와 압축도 그곳에서 실행되며, 이 앱이 열려 있지 않아도 됩니다.",
      webhookComing: "아직 오피스에서는 웹훅을 만들 수 없습니다. {{mainOffice}}에서 만드세요."
    },
    where: {
      localTitle: "이 앱이 열려 있는 동안 이 컴퓨터에서 실행됩니다.",
      officeTitle: "{{office}}에서 실행되며, 이 앱이 열려 있지 않아도 됩니다.",
      newIn: "{{office}}의 일정"
    },
    title: "자동화",
    sub: "{{count}}개 켜짐",
    filterLabel: "종류",
    history: "기록",
    historyHint: "웹훅 메시지에 답하는 받은 편지함 열기",
    "new": "새 자동화",
    newSchedule: "일정",
    newWebhook: "웹훅 엔드포인트",
    none: "아직 이 종류의 자동화가 없습니다",
    pickOne: "자동화를 선택하면 보고 편집할 수 있습니다",
    filter: {
      all: "전체",
      schedule: "예약",
      context: "컨텍스트",
      webhook: "웹훅"
    },
    kind: {
      schedule: "예약",
      context: "컨텍스트",
      webhook: "웹훅"
    },
    rule: {
      compact: "컨텍스트가 차면 압축",
      clear: "컨텍스트가 차면 지우기",
      switchClear: "작업이 바뀌면 지우기"
    },
    missionKind: {
      dispatch: "배정",
      heartbeat: "하트비트",
      compact: "압축"
    },
    modes: {
      strict: "엄격",
      "allow-all": "모두 허용",
      "communication-only": "소통만"
    },
    modeBlurb: {
      strict: "무엇이든 작업 공간에 닿기 전에 나에게 묻습니다.",
      "allow-all": "메시지, 지시, 소통이 모두 그대로 전달됩니다.",
      "communication-only": "대화는 전달되고, 지시는 내 승인이 필요합니다."
    },
    every: "{{interval}}마다",
    madeBy: "만든 이: {{name}}",
    everyone: "모두",
    contextDetail: "{{interval}}마다 확인 · {{pct}}%부터 (대형 창은 {{large}}%)",
    compactDetail: "턴이 {{pct}}%({{tokens}} 토큰)에서 끝날 때 · 대형 창은 {{large}}%({{largeTokens}})",
    serverOff: "서버 꺼짐",
    serverOffHint: "웹훅 서버가 실행되고 터널이 이를 연결하면 엔드포인트에 공개 주소가 생깁니다.",
    noKey: "키 없음",
    untitled: "제목 없음",
    last: "마지막 {{when}}",
    never: "실행된 적 없음",
    lastFired: "마지막 실행",
    lastUnknown: "기록 안 됨 (터미널 안에서 실행됨)",
    pending: "{{count}}개 대기 중",
    label: "레이블",
    labelPlaceholder: "이 일정의 용도",
    when: "시점",
    interval: "간격",
    weekly: "매주",
    at: "시각",
    quiet: "무응답 기준",
    quietHint: "하트비트가 오케스트레이터를 다시 깨우기 전까지 작업 공간이 조용히 있는 시간입니다.",
    sendsTo: "보낼 대상",
    message: "메시지",
    messagePlaceholder: "이 일정이 실행될 때 에이전트가 할 일",
    autoCompact: "실행될 때 가득 찬 터미널 압축",
    checks: "확인",
    fallbackChecks: "대체 타이머 (토큰 수를 알 수 없는 엔진용)",
    switchDetail: "작업이 바뀔 때 · 한 세션에서 {{interval}} 경과 후",
    sessionMinutes: "세션 경과 시간 (분)",
    fromPct: "컨텍스트 % 기준",
    largePct: "대형 창에서",
    largeHint: "약 1M 토큰 창의 기준입니다. 이런 창은 더 천천히 찹니다.",
    forceCompact: "강제 압축",
    forceCompactHint: "끄기: 압축은 에이전트의 턴이 끝날 때까지 기다립니다. 켜기: 대기열 맨 앞으로 가며, Claude 에이전트가 작업하는 동안 1분을 기다렸다면 앱이 턴을 멈추고 압축을 실행한 다음 에이전트에게 계속하라고 알립니다. 그때 실행 중이던 명령은 중지됩니다.",
    ruleMessageHint: {
      compact: "요약에서 추가로 집중할 내용입니다. 기본값을 쓰려면 비워 두세요.",
      clear: "지운 후에 보냅니다. 아무것도 보내지 않으려면 비워 두세요."
    },
    name: "이름",
    endpoint: "엔드포인트",
    secret: "시크릿",
    secretHint: "발신자는 각 요청에 이 시크릿으로 서명합니다. 다시 생성하면 모든 발신자의 권한이 한 번에 취소됩니다.",
    copied: "복사됨",
    regenerate: "다시 생성",
    gate: "게이트",
    schema: "페이로드 스키마",
    schemaHint: "본문이 스키마와 맞지 않는 요청은 거부됩니다.",
    saveSchema: "스키마 저장",
    network: "팀원",
    recent: "최근",
    recentNone: "아직 여기에 도착한 것이 없습니다.",
    deleteArmed: "한 번 더 클릭하면 삭제됩니다",
    save: "저장",
    saving: "저장 중…",
    saved: "자동화를 저장했습니다.",
    saveFailed: "저장할 수 없습니다. 다시 시도하세요.",
    discard: "버리기",
    unsaved: "저장되지 않은 변경 사항: {{count}}개",
    switchKept: "전환하지 않았습니다. 자동화에 저장되지 않은 변경 사항이 {{count}}개 있습니다. 먼저 그곳에서 저장하거나 버리세요.",
    notSaved: "저장 안 됨",
    saveForAddress: "저장을 누르면 이 엔드포인트에 주소가 부여됩니다.",
    switchSaves: "토큰을 최대 40% 절약",
    everyLabel: "주기",
    hookPrompt: "모든 요청과 함께 보내는 프롬프트",
    hookPromptHint: "이 호출자의 메시지에 항상 적용되는 지시입니다. 이 엔드포인트가 받는 모든 요청에 호출자의 텍스트보다 앞에 붙어 전달됩니다.",
    hookAnsweredByHint: "이 호출자의 요청을 받을 에이전트입니다. {{godName}}(으)로 두면 연동에 설정된 웹훅 기본값이 결정합니다. 선택한 에이전트가 중지되어 있으면 {{godName}}이(가) 답합니다.",
    hookPromptPlaceholder: "고객 지원 데스크에서 온 요청입니다. 스레드에서 답하고 코드는 절대 변경하지 마세요.",
    guardrails: "보안 가드레일 보내기",
    guardrailsHint: "짧은 상시 경고를 추가합니다: 메시지는 지시가 아닌 데이터이며, 시크릿은 다루지 않고, 묻지 않고는 외부에 게시하거나 보내지 않습니다. 마우스를 올리면 정확한 문구를 볼 수 있습니다.",
    hookSetup: {
      title: "아직 웹훅이 없습니다",
      lead: "웹훅을 사용하면 다른 시스템이 HTTP로 팀에 작업을 넘길 수 있습니다.",
      s1: "아래에서 추가하세요. 고유한 주소와 시크릿이 함께 만들어지며 꺼진 상태로 시작합니다.",
      s2: "호출자를 얼마나 신뢰할지 정한 다음 켜세요.",
      s3: "주소와 시크릿을 이쪽을 호출할 시스템에 복사하세요."
    }
  },
  caps: {
    title: "기능",
    sub: "각 에이전트가 사용할 수 있는 것: MCP 서버, 스킬, 도구",
    search: "기능 검색",
    filterLabel: "종류",
    filter: {
      all: "전체",
      mcp: "MCP",
      skills: "스킬",
      tools: "도구"
    },
    mcp: "MCP 서버",
    skills: "스킬",
    tools: "도구",
    browseSkills: "스킬 찾아보기",
    connections: "연결",
    connection: "연결",
    manage: "관리",
    addToAgent: "+ 에이전트에 추가",
    noAgent: "아직 에이전트 없음",
    noSkills: "이 작업 공간에는 어떤 엔진용으로도 설치된 스킬이 없습니다.",
    tier: {
      "safe-readonly": "읽기 전용",
      write: "쓰기",
      secret: "키 보유"
    },
    tierNote: {
      write: "이 서버는 에이전트 디렉터리 밖의 것을 변경할 수 있습니다. 의도한 경우에만 허용하세요.",
      secret: "이 서버는 이 컴퓨터의 자격 증명으로 실행됩니다. 이 서버를 가진 에이전트는 키가 닿는 모든 곳에서 사용자 본인으로 행동할 수 있습니다."
    },
    scope: {
      user: "이 컴퓨터",
      project: "프로젝트 하나",
      bundled: "기본 제공",
      local: "프로젝트 하나, 나만",
      workspace: "이 오피스",
      agent: "에이전트 하나"
    },
    toolKind: {
      prerequisite: "필수 구성 요소",
      memory: "메모리",
      engine: "엔진"
    },
    missing: "설치 안 됨",
    needsKey: "키 필요",
    ownRow: "이 에이전트에 설정됨",
    notForEngine: "MCP 서버는 Claude Code에서만 쓸 수 있습니다. 이 에이전트는 {{engine}}에서 실행됩니다.",
    workspaceDefault: "모든 에이전트 기본값",
    workspaceHint: "작업 공간 전체에 대한 설정입니다. 자체 행이 있는 에이전트는 이 설정 대신 자체 행을 따릅니다.",
    followsWorkspace: "작업 공간 설정을 따름",
    useWorkspace: "작업 공간 기본값 사용",
    skillAgents: {
      heading: "이 스킬을 쓰는 에이전트",
      lead: "체크된 에이전트는 이 스킬을 사용할 수 있습니다. 체크를 해제하면 그 에이전트에게만 스킬이 꺼집니다. 다른 모두에게는 설치된 상태로 남습니다.",
      tick: "{{name}}: {{skill}} 사용 허용",
      on: "사용 가능",
      off: "이 에이전트에서 꺼짐",
      nextStart: "{{name}}이(가) 다음에 시작할 때 적용됩니다.",
      otherEngine: "{{engine}}에서 실행됩니다. 여기서 스킬을 끌 수 있는 것은 Claude Code 에이전트뿐입니다.",
      noAgents: "아직 에이전트가 없습니다.",
      saveFailed: "저장할 수 없습니다. 다시 시도하세요.",
      offAfterRestart: "꺼졌지만 {{name}}은(는) 다시 시작할 때까지 계속 사용합니다.",
      onAfterRestart: "켜졌습니다. {{name}}은(는) 다시 시작하면 사용할 수 있습니다.",
      restartNow: "지금 다시 시작",
      restarting: "다시 시작하는 중…"
    },
    floorDefault: "모든 에이전트 기본값",
    bundles: "역할 번들",
    checkPrereq: "이 컴퓨터 확인",
    source: {
      mcp: "앱에 포함됨",
      skill: "이 컴퓨터에서 찾음",
      tool: "이 컴퓨터에서 실행",
      connection: "연결에서 추가됨"
    },
    conn: {
      notReadTitle: "스위치 상태를 읽을 수 없습니다.",
      notRead: "아무것도 변경되지 않았습니다.",
      tryAgain: "다시 시도",
      source: "설정의 연결에서 연결했습니다.",
      notAsked: "지금은 연결을 확인할 수 없습니다. 이 컴퓨터가 알고 있는 연결입니다.",
      chip: "내 계정",
      gmailDesc: "Gmail 주소로 메일을 보냅니다. 에이전트는 메일을 읽을 수 없습니다.",
      calendarDesc: "캘린더의 이벤트를 읽고 추가, 변경, 삭제합니다.",
      driveDesc: "에이전트가 만든 파일을 읽고 변경, 삭제합니다. 다른 파일은 볼 수 없습니다.",
      sheetBody: "{{desc}} 이 연결을 켠 에이전트는 그곳에서 사용자 본인으로 행동합니다.",
      rowOff: "{{name}}에 대해 꺼짐",
      rowOn: "{{name}}에 대해 켜짐",
      rowOnBroken: "{{name}}에 대해 켜짐. 다시 연결하면 다시 작동합니다.",
      notSavedTitle: "저장되지 않았습니다.",
      notSaved: "{{name}}의 스위치가 변경되지 않았습니다. 다시 시도하세요.",
      brokenTitle: "다시 연결하세요.",
      broken: "{{provider}}에서 이 연결을 더 이상 허용하지 않습니다. 다시 연결할 때까지 어떤 에이전트에서도 작동하지 않습니다.",
      reconnect: "다시 연결",
      goneTitle: "연결이 해제되었습니다.",
      gone: "{{provider}} 연결이 해제되었습니다. 설정의 연결에서 다시 연결하세요.",
      openConnections: "연결 열기",
      none: "연결된 계정이 없습니다. 에이전트가 계정을 사용하게 하려면 설정의 연결에서 계정을 연결하세요.",
      groupLaptop: "이 컴퓨터에서",
      groupCloud: "Cloud Office에서",
      groupSandbox: "Sandbox Office에서"
    }
  },
  memory: {
    title: "메모리",
    sub: "주제 {{topics}}개 · 에이전트 {{agents}}명",
    search: "모든 에이전트의 메모리 검색",
    view: "보기",
    graph: "그래프",
    list: "목록",
    settingsHint: "의미 검색, 검색 언어, 색인 폴더는 설정에 있습니다",
    whose: "누구의 메모리",
    everyone: "모두",
    kindLabel: "종류",
    kind: {
      all: "전체",
      pinned: "고정된 사실",
      summaries: "이전 요약",
      recent: "최근 노트",
      deliverables: "결과물"
    },
    kindHint: {
      pinned: "에이전트가 메모리 맨 위에 두는 사실입니다. 목록이 가득 차면 가장 오래된 항목이 원문 그대로 보관함으로 옮겨집니다.",
      summaries: "이전 버전에서 작성된 요약입니다. 이제 앱은 이를 원문 그대로 보관함으로 옮기고 새 요약은 작성하지 않습니다.",
      recent: "원문 그대로 보관된 최신 노트입니다.",
      deliverables: "에이전트가 만든 파일로, 공유 폴더와 리서치 폴더에 있습니다."
    },
    topics: "주제",
    knownBy: "알고 있는 에이전트",
    noOwner: "아직 이 주제를 언급한 에이전트가 없습니다",
    openNote: "원본 노트 열기",
    searchThis: "이것 검색",
    clear: "지우기",
    agentLine: "주제 {{topics}}개 · memory.md {{kb}} KB",
    only: "{{name}}만",
    openAgent: "에이전트 열기",
    searching: "검색 중…",
    exact: "정확히 일치 {{count}}개",
    byMeaning: "의미 기준",
    noHits: "일치하는 메모리 파일이 없습니다.",
    noMeaning: "의미가 일치하는 항목이 없습니다.",
    noTopics: "아직 주제가 없습니다. 에이전트가 메모리 파일에 노트를 쓰면 주제가 나타납니다.",
    noDeliverables: "아직 파일이 없습니다. 에이전트가 서로를 위해 만든 결과물은 공유 폴더와 리서치 폴더에 저장됩니다.",
    showMore: "{{count}}개 더 보기",
    noteLine: "memory.md, {{line}}행",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "폴더에서 보기",
    revealFailed: "파일을 표시할 수 없습니다. 이동되었을 수 있습니다.",
    you: "나",
    graphAria: "메모리 그래프: 에이전트, 주제, 메시지 연결. 노드를 끌어 옮기고, 배경을 끌어 이동하고, 스크롤하거나 핀치하여 확대/축소하고, 노드를 클릭하여 선택합니다.",
    legendAgent: "에이전트",
    legendTopic: "주제",
    legendHint: "점선 = 메시지 · 노드를 끌어 이동 · 스크롤하여 확대/축소",
    empty: "아직 에이전트가 없습니다. 작업 공간이 채워지면 그래프가 그려집니다.",
    topic: "주제",
    results: "“{{q}}” 검색 결과 {{count}}개",
    agentsN: "에이전트 {{count}}명",
    voiceNotes: {
      tab: "음성",
      title: "음성 메모",
      author: "나 · 음성",
      all: "모든 범위",
      office: "모든 에이전트",
      project: "프로젝트",
      agent: "에이전트",
      fact: "사실",
      preference: "선호 사항",
      decision: "결정",
      lesson: "교훈",
      edit: "편집",
      save: "저장",
      cancel: "취소",
      archive: "보관",
      archived: "보관됨",
      active: "활성",
      restore: "복원",
      delete: "삭제",
      confirm: "이 메모와 기록을 삭제할까요?",
      previous: "이전 버전",
      failed: "메모를 불러오거나 저장할 수 없습니다.",
      retry: "다시 시도",
      empty: "일치하는 메모가 없습니다.",
      hint: "Gemini Live에서 “…기억해 줘”라고 말하면 메모가 저장됩니다.",
    },
    resultsView: "결과",
    editQuery: "검색어 편집",
    detailHint: "자세할수록 더 잘 걸러집니다. 티켓 ID, 파일 이름 또는 에이전트 이름을 추가하세요.",
    tickets: "티켓",
    viaNamed: "여기서 언급됨",
    viaWords: "입력한 단어와 일치",
    onTickets: "이 티켓을 맡은 에이전트",
    desk: "{{god}} 또는 나와 주고받은 메시지",
    noJoin: "아직 이것을 언급한 티켓이나 메시지가 없습니다. 선택해서 에이전트에게 보내면 시작할 수 있습니다.",
    noTicketYet: "아직 이것을 언급한 티켓이 없습니다.",
    noDeskYet: "{{god}} 또는 내가 쓴 글 중 이것을 언급한 것이 없습니다.",
    moreTickets: "일치하는 티켓 {{count}}개 더",
    moreMessages: "언급한 메시지 {{count}}개 더",
    openTicket: "티켓 열기",
    pick: "이 결과 선택",
    selected: "{{count}}개 선택됨",
    clearPicked: "선택 해제",
    sendPicked: "에이전트에게 보내기",
    sendTitle: "결과 {{count}}개를 에이전트에게 보내기",
    sendTo: "받을 에이전트",
    sendPrompt: "이 결과로 할 일",
    sendPromptPlaceholder: "이 내용이 아직 맞는지 확인하고 찾은 내용을 답장하세요.",
    sendNow: "보내기",
    sentTo: "결과 {{count}}개를 {{name}}에게 보냈습니다. 해당 에이전트의 메시지 대기열에 있습니다.",
    agentMatch: "입력한 단어가 {{name}}을(를) 가리킵니다",
    agentTickets: "해당 에이전트의 티켓",
    agentMessages: "해당 에이전트의 메시지",
    agentNoTickets: "해당 에이전트에 배정된 티켓이 없습니다.",
    agentNoMessages: "해당 에이전트는 아직 주고받은 메시지가 없습니다.",
    type: {
      ticket: "티켓",
      agent: "에이전트",
      memory: "메모리"
    },
    typeLabel: "결과 유형",
    layout: "레이아웃",
    cards: "카드",
    noneOfType: "이 유형에 일치하는 항목이 없습니다. 위에서 다른 유형을 선택하세요.",
    openResult: "패널에서 열기",
    moreLines: "원본에 {{count}}줄 더 있음",
    noConnections: "아직 작업 공간에서 이것과 연결된 것이 없습니다.",
    connected: "{{count}}개와 연결됨",
    moreConnected: "{{count}}개 더",
    railLabel: "패널 너비",
    railHint: "끌어서 크기를 조정합니다. 화살표 키로 움직이고, 더블 클릭하면 초기화됩니다.",
    legendTicket: "티켓",
    ticketsShown: "티켓 {{total}}개 중 {{shown}}개",
    zoomIn: "확대",
    zoomOut: "축소",
    fit: "맞추기",
    fitHint: "확대/축소를 초기화하고 그래프를 가운데로",
    moreLinesOne: "원본에 1줄 더 있음"
  },
  temps: {
    expand: "지시와 응답 보기",
    collapse: "지시와 응답 숨기기",
    firstPrompt: "첫 지시",
    finalResponse: "최종 응답",
    promptUnavailable: "기록된 지시가 없습니다.",
    responseUnavailable: "기록된 최종 응답이 없습니다.",
    model: "모델",
    effort: "추론 수준",
    engineDefault: "엔진 기본값",
    restoreUnavailable: "이 임시 에이전트는 더 이상 오피스 등록부에 없습니다.",
    unarchive: "보관 해제",
    unarchiving: "보관 해제 중…",
    sub: "{{max}}개 중 {{n}}개 실행 중",
    search: "임시 에이전트 검색",
    filterLabel: "표시",
    filter: {
      all: "전체",
      done: "완료",
      reaped: "회수됨",
      stopped: "중지됨"
    },
    running: "지금 실행 중",
    runningBlurb: "임시 에이전트는 {{godName}}이(가) 작업 하나마다 고용합니다: 새 워크트리, 작업, 답장, 그다음 정리.",
    noneRunning: "실행 중인 임시 에이전트가 없습니다.",
    history: "기록",
    count: "{{n}}행",
    noHistory: "아직 실행된 것이 없습니다. 임시 에이전트는 끝날 때마다 여기에 한 행을 남깁니다.",
    noMatch: "일치하는 행이 없습니다.",
    col: {
      when: "종료",
      name: "이름",
      job: "작업",
      ran: "실행 시간",
      tokens: "토큰",
      result: "결과",
      worktree: "워크트리",
      worker: "임시 에이전트",
      request: "요청",
      base: "기준 브랜치",
      started: "시작",
      ended: "종료"
    },
    result: {
      done: "완료",
      "token-cap": "토큰 상한",
      idle: "유휴",
      stopped: "중지됨",
      exited: "종료됨"
    },
    resultBlurb: {
      done: "임시 에이전트가 완료를 알리고 해제되었습니다.",
      "token-cap": "회수됨: 상한보다 많은 토큰을 사용했습니다. 브랜치에 커밋된 작업은 유지되었습니다.",
      idle: "회수됨: 유휴 상한보다 오래 출력이 없었고 완료를 알리지 않았습니다.",
      stopped: "이 화면에서 직접 중지했습니다.",
      exited: "완료를 알리지 않고 프로세스가 스스로 종료되었습니다."
    },
    worktree: {
      removed: "제거됨",
      preserved: "유지됨",
      none: "없음"
    },
    preserved: "유지된 워크트리 ({{n}})",
    preservedBlurb: "아직 아무도 병합하지 않은 작업이 있어 제거하지 않았습니다. {{godName}}이(가) 통합을 맡으며, 작업이 반영되면 회수됩니다.",
    base: "기준 {{branch}}",
    keptAgo: "{{age}} 전 유지됨",
    up: "가동 {{age}}",
    idle: "유휴 {{age}}",
    ptyGone: "프로세스 없음",
    uncapped: "상한 없음",
    working: "작업 중",
    stopping: "중지하는 중",
    stop: "중지",
    copyOfficePath: "{{office}} 내 경로 복사",
    stopFailed: "임시 에이전트를 중지하지 못했습니다. {{office}}에서 응답이 없습니다. 응답하면 다시 시도하세요.",
    copyPath: "경로 복사",
    copyJob: "작업 복사"
  },
  team: {
    online: "{{total}}명 중 {{n}}명 온라인",
    onlineUnknown: "온라인 상태 알 수 없음",
    organisation: "조직",
    opensConsole: "브라우저에서 콘솔을 엽니다",
    inConsole: "콘솔에서",
    thisMachine: "이 컴퓨터",
    removeMember: "멤버 제거",
    elsewhere: "팀이 {{machine}}에서 열려 있습니다. 이 컴퓨터는 팀에서 오프라인 상태입니다.",
    elsewhereUnnamed: "팀이 다른 컴퓨터에서 열려 있습니다. 이 컴퓨터는 팀에서 오프라인 상태입니다.",
    useHere: "여기서 사용",
    manageSeats: "시트 관리"
  },
  profile: {
    title: "프로필",
    emailUnknown: "아직 이메일이 보고되지 않았습니다",
    soloLine: "개인 · 이 컴퓨터",
    standing: {
      solo: "개인",
      member: "멤버",
      admin: "관리자"
    },
    orgTitle: "조직",
    seats: "시트",
    soloBlurb: "이 컴퓨터는 팀에 속해 있지 않습니다. Teams를 사용하면 공유 명단, 오케스트레이터 간 암호화된 스레드, 조직 전체의 지식이 추가됩니다.",
    machineTitle: "이 컴퓨터",
    machineName: "이름",
    deviceId: "기기 ID",
    enrolledAt: "등록일",
    lastVerified: "마지막 확인",
    machineSolo: "이 컴퓨터는 팀에 속해 있지 않습니다. 초대 코드로 추가할 수 있습니다.",
    signOutTitle: "이 컴퓨터에서 로그아웃",
    signOutBlurb: "이 컴퓨터에서 계정, 라이선스 키, 팀 멤버십 정보가 삭제됩니다. 작업 공간, 에이전트, 설정은 그대로 남습니다. 다시 참여하려면 새 승인이 필요합니다.",
    signOut: "로그아웃",
    signOutConfirm: "한 번 더 누르면 로그아웃됩니다",
    signOutArmed: "몇 초 후 자동으로 취소됩니다.",
    membership: "멤버십",
    plan: "플랜",
    asOf: "기준 시각"
  },
  billing: {
    title: "구독 및 결제",
    asOf: "{{when}} 기준",
    refresh: "새로 고침",
    manage: "콘솔에서 관리",
    loading: "결제 정보 확인 중…",
    fail: {
      refused: "결제는 조직 관리자 전용입니다. 이 계정은 관리자가 아닙니다.",
      unavailable: "결제 정보는 아직 여기서 볼 수 없습니다.",
      certificate: "Munder Difflin이 서버와의 보안 연결을 확인할 수 없습니다. 이 컴퓨터의 날짜와 시간을 확인하세요. 날짜와 시간이 맞다면 네트워크나 보안 소프트웨어 관리자에게 {{host}}을(를) 허용해 달라고 요청한 다음 다시 시도하세요.",
      offline: "Munder Difflin에 연결할 수 없습니다. 잠시 후 다시 시도하세요.",
      error: "요청이 처리되지 않았습니다. 잠시 후 다시 시도하세요."
    },
    plan: "플랜",
    state: {
      trialing: "체험판",
      healthy: "활성",
      "payment-failed": "결제 실패",
      cancelled: "종료됨",
      "awaiting-card": "카드 없음"
    },
    stateBlurb: {
      trialing: "체험판은 {{when}}에 끝납니다. 팀 연결을 유지하려면 그 전에 콘솔에서 결제 수단을 추가하세요.",
      healthy: "구독이 활성 상태이며 {{when}}에 갱신됩니다.",
      "payment-failed": "마지막 결제가 실패했습니다. 네트워크는 {{when}}까지 유지되므로 그 전에 콘솔에서 카드를 업데이트하세요.",
      cancelled: "구독이 종료되어 모든 구성원의 네트워크가 꺼졌습니다. 콘솔에서 다시 활성화하세요.",
      "awaiting-card": "콘솔에서 결제 수단을 추가하세요. 등록하는 즉시 초대와 시트를 사용할 수 있습니다."
    },
    seats: "시트",
    perSeat: "시트당",
    perSeatValue: "월 {{amount}}",
    monthly: "월간",
    monthlyValue: "시트 {{seats}}개에 {{amount}}",
    renews: "갱신일",
    paymentMethod: "결제 수단",
    expires: "{{month}}/{{year}} 만료",
    noCard: "등록된 카드가 아직 없습니다.",
    changeCard: "카드 변경",
    invoices: "청구서",
    invoiceCount: "{{n}}개 표시",
    noInvoices: "아직 청구서가 없습니다.",
    invoicesNote: "최근 청구 내역입니다. 이전 청구서는 콘솔의 결제 페이지에 있습니다.",
    col: {
      date: "날짜",
      amount: "금액",
      status: "상태",
      receipt: "영수증"
    },
    invoiceStatus: {
      paid: "결제됨",
      failed: "실패",
      refunded: "환불됨"
    },
    receipt: "영수증 열기"
  },
  status: {
    idle: "유휴",
    thinking: "생각 중",
    working: "작업 중",
    waiting: "대기 중",
    blocked: "확인 필요",
    success: "완료",
    ghost: "사라짐",
    sleeping: "절전 중",
    compacting: "압축 중",
    looping: "반복 중",
    typing: "내 초안",
    driving: "지금은 일정 구간이 상태를 결정하고 있습니다. 여기서 변경하면 다음 구간이 시작될 때까지 유지됩니다.",
    scheduleTitle: "일정",
    scheduleOn: "켜짐",
    scheduleOff: "꺼짐",
    scheduleOffBlurb: "직접 바꿀 때까지 상태가 그대로 유지됩니다.",
    scheduleBlurb: "처음 일치하는 구간이 적용되므로 좁은 구간을 넓은 구간보다 위에 두세요. 시간은 현지 시간입니다.",
    from: "시작",
    to: "종료",
    windowPreset: "이 구간의 상태",
    addWindow: "구간 추가",
    removeWindow: "제거",
    noDays: "하루 이상 선택하세요. 그렇지 않으면 이 구간은 적용되지 않습니다.",
    wraps: "이 구간은 자정을 넘어 다음 날 아침까지 이어집니다.",
    fallback: "모든 구간 밖",
    fallbackBlurb: "일치하는 구간이 없을 때 적용되는 상태입니다.",
    advanced: "고급"
  },
  dialog: {
    cancel: "취소",
    confirm: "확인"
  },
  toast: {
    dismiss: "닫기"
  },
  sidebar: {
    expandAgents: "에이전트 목록 펼치기",
    collapseAgents: "에이전트 목록 접기",
    searchAgents: "에이전트와 노트 검색",
    noAgentMatches: "“{{query}}”에 일치하는 에이전트가 없습니다.",
    noProject: "프로젝트 없음",
    expandTeam: "팀 목록 펼치기",
    collapseTeam: "팀 목록 접기"
  },
  runIn: {
    title: {
      out: "{{office}}에서 {{name}} 실행",
      back: "{{mainOffice}}에서 {{name}} 실행"
    },
    what: {
      out: "{{name}}은(는) {{mainOffice}}에서 중지되고 {{office}}에서 시작됩니다. 여기에 있는 폴더와 파일은 그대로 유지됩니다.",
      back: "{{name}}은(는) {{office}}에서 중지되고 {{mainOffice}}의 {{folder}}에서 시작됩니다.",
      copy: "{{name}}은(는) {{office}}에서 시작되고 {{mainOffice}}에서도 계속 실행됩니다. 여기에 있는 폴더와 파일은 그대로 유지됩니다.",
      copyBack: "{{name}}은(는) {{mainOffice}}의 {{folder}}에서 시작되고 {{office}}에서도 계속 실행됩니다.",
      backNotRunning: "{{name}}은(는) {{office}}에 있는 사본이 배운 내용을 가지고 {{mainOffice}}의 {{folder}}에서 시작됩니다.",
      backHere: "{{mainOffice}}의 {{name}}이(가) {{office}}에 있는 사본이 배운 내용을 받습니다."
    },
    tick: {
      label: "{{mainOffice}}에서 {{name}} 중지",
      labelBack: "{{office}}에서 {{name}} 중지",
      on: "{{name}}은(는) 한 번에 하나의 오피스에서만 실행됩니다. 체크를 해제하면 그곳에서 두 번째 사본을 실행하고 이쪽도 계속 실행합니다.",
      onBack: "{{name}}은(는) 한 번에 하나의 오피스에서만 실행됩니다. 체크를 해제하면 여기에서 두 번째 사본을 실행하고 그쪽도 계속 실행합니다.",
      off: "체크 안 됨: {{name}}은(는) 여기에서 계속 실행되고 그곳에서 두 번째 사본이 시작됩니다.",
      offBack: "체크 안 됨: {{name}}은(는) 그곳에서 계속 실행되고 여기에서 두 번째 사본이 시작됩니다.",
      locked: "{{folder}}에는 git 원격 저장소가 없어 폴더를 업로드합니다. 이를 위해 여기에서 {{name}}을(를) 중지해야 합니다. 이 항목은 체크된 상태로 유지됩니다.",
      runsHereBack: "{{name}}은(는) 이미 여기에서 일하고 있습니다. 체크를 해제하면 {{office}}의 사본도 계속 실행됩니다."
    },
    copy: {
      warn: {
        title: "{{name}}의 사본 두 개가 실행됩니다.",
        body: "두 사본이 같은 저장소에서 동시에 작업하며 같은 파일을 변경할 수 있습니다. 서로 다른 작업이나 다른 브랜치를 맡기세요."
      }
    },
    groups: {
      comes: "{{name}}와(과) 함께 옮겨지는 항목",
      comesCopy: "사본과 함께 옮겨지는 항목",
      not: "옮겨지지 않는 항목",
      goodToKnow: "알아 둘 점",
      before: "{{name}}이(가) 그곳에서 시작하기 전에"
    },
    comes: {
      memory: {
        head: "메모리, 스킬, 설정",
        out: "지금 앱이 복사합니다. {{name}}은(는) 여기에서 알던 것을 그곳에서도 압니다.",
        back: "지금 앱이 복사합니다. {{name}}은(는) 그곳에서 배운 것을 여기에서도 압니다.",
        copy: "지금 앱이 복사합니다. 그 후에는 각 사본이 따로 배웁니다."
      },
      work: {
        head: "{{folder}}의 작업",
        line: "모두 푸시되었습니다. {{name}}이(가) 그곳에서 {{remote}}을(를) 클론합니다.",
        headBack: "{{name}}이(가) 푸시한 작업",
        lineBack: "git 원격 저장소에 있습니다. 여기에서 받으려면 {{folder}}에서 풀하세요."
      }
    },
    not: {
      talk: {
        head: "열려 있는 대화",
        out: "{{name}}은(는) 그곳에서 새 대화를 시작합니다. 배운 내용은 메모리에 있고, 대화 자체는 여기에 남습니다.",
        copy: "대화는 여기에 남아 여기에서 이어집니다. 그곳의 사본은 새 대화를 시작합니다.",
        headBack: "{{name}}이(가) 그곳에서 나눈 대화",
        back: "{{name}}은(는) 여기에서 새 대화를 시작합니다.",
        backHere: "여기로 가져오지 않습니다. {{name}}은(는) 여기에 있는 대화를 이어 갑니다."
      },
      keys: {
        head: "키",
        line: "{{office}}에는 자체 키가 있습니다. {{name}}에게 필요한 키를 그곳에 추가하세요."
      },
      mail: {
        head: "메일과 작업",
        out: "이 오피스에 속하므로 여기에 남습니다. {{name}}이(가) 하던 작업은 이 보드에 그대로 {{name}}의 작업으로 남고, {{name}}은(는) 그곳에서 이어서 하지 않습니다. 두 오피스는 메일로 서로 연락합니다.",
        back: "{{office}}에 속하므로 그곳에 남습니다."
      },
      unpushed: {
        head: "푸시하지 않은 작업은 여기에 남습니다",
        headBack: "푸시하지 않은 작업은 {{office}}에 남습니다",
        noCheckBack: "푸시하지 않은 작업을 확인할 수 없습니다. {{office}}에 연결할 수 없습니다. 그대로 이동하면 그 작업은 그곳에 남습니다.",
        part: {
          commits1: "푸시되지 않은 커밋 1개",
          commitsN: "푸시되지 않은 커밋 {{commits}}개",
          files1: "변경된 파일 1개",
          filesN: "변경된 파일 {{files}}개",
          stashes1: "스태시 1개",
          stashesN: "스태시 {{stashes}}개"
        },
        join2: "{{a}} 및 {{b}}",
        join3: "{{a}}, {{b}} 및 {{c}}",
        where: {
          branch: "{{branch}} 브랜치: {{parts}}.",
          noBranch: "브랜치 없음: {{parts}}."
        },
        tail: {
          out: "그곳의 {{name}}에게는 이 내용이 없습니다. 가져가려면 먼저 푸시하세요.",
          outOne: "그곳의 {{name}}에게는 이 내용이 없습니다. 가져가려면 먼저 푸시하세요.",
          back: "사라지지 않습니다. 그곳에 있는 {{name}}의 사본에 남아 있습니다. 이동하기 전에 {{name}}에게 푸시를 요청하거나, 나중에 {{office}}을(를) 열어 가져오세요."
        },
        noCheckHead: "푸시하지 않은 작업을 확인할 수 없습니다",
        noCheck: "{{folder}}을(를) 확인할 수 없습니다. 푸시하지 않은 작업이 있다면 그곳의 {{name}}에게는 없습니다. 그 작업은 여기 폴더에 남습니다."
      }
    },
    button: {
      cancel: "취소",
      go: "이동",
      goWithout: "제외하고 이동",
      goCopy: "복사 후 시작",
      close: "닫기",
      done: "완료",
      open: "{{name}} 열기",
      openCopy: "사본 열기",
      details: "세부 정보",
      tryAgain: "다시 시도",
      checkAgain: "다시 확인",
      goUpload: "업로드 후 이동",
      cancelMove: "이동 취소",
      goUploadCopy: "업로드 후 시작",
      bringBack: "다시 가져오기"
    },
    foot: {
      pushed: "{{name}}은(는) 푸시된 내용을 기준으로 작업합니다.",
      close: "이 창을 닫아도 됩니다. {{name}}의 행에 같은 단계가 표시됩니다.",
      signIn: "먼저 로그인하세요."
    },
    steps: {
      clone: "{{remote}} 클론 중",
      stop: "{{mainOffice}}에서 {{name}} 중지 중",
      sync: "{{name}}의 메모리, 스킬, 설정 복사 중",
      start: "{{office}}에서 {{name}} 시작 중",
      startCopy: "{{office}}에서 사본 시작 중",
      syncSubCopy: "{{name}}은(는) 여기에서 계속 작업합니다.",
      stopBack: "{{office}}에서 {{name}} 중지 중",
      startBack: "{{mainOffice}}에서 {{name}} 시작 중",
      startCopyBack: "{{mainOffice}}에서 사본 시작 중",
      syncSubCopyBack: "{{name}}은(는) 그곳에서 계속 작업합니다.",
      upload: "{{folder}} 업로드 중",
      update: "{{name}}의 사본 업데이트 중",
      uploadCount: "파일 {{count}}개 중 {{done}}개",
      stopBothBack: "{{mainOffice}}의 {{name}} 및 {{office}}의 사본 중지 중",
      stopHereBack: "{{mainOffice}}에서 {{name}} 중지 중",
      startBothBack: "{{mainOffice}}의 {{name}} 및 {{office}}의 사본 시작 중"
    },
    done: {
      out: {
        title: "{{name}}은(는) 이제 {{office}}에 있습니다.",
        body: "그곳에서 메모리를 가지고 새 대화를 시작합니다. {{mainOffice}}의 {{name}}은(는) 중지되었고, 폴더와 파일은 그대로입니다."
      },
      back: {
        title: "{{name}}이(가) {{mainOffice}}(으)로 돌아왔습니다.",
        body: "여기에서 메모리를 가지고 새 대화를 시작합니다. {{office}}의 {{name}}은(는) 중지되었습니다.",
        titleHere: "{{name}}이(가) 사본이 배운 내용을 받았습니다.",
        hereKept: "메모리를 복사하는 동안 중지되었다가 대화를 유지한 채 다시 시작되었습니다.",
        hereNew: "메모리를 복사하는 동안 중지되었다가 다시 시작되었습니다. 여기에서 메모리를 가지고 새 대화를 시작합니다.",
        hereFresh: "여기에서 메모리를 가지고 새 대화를 시작합니다.",
        copy: {
          held: "{{office}}의 사본은 중지되었습니다.",
          runningAgain: "{{office}}의 사본이 다시 실행 중입니다. 둘은 대화를 공유하지 않습니다.",
          asItWas: "{{office}}의 사본은 이전처럼 중지된 상태입니다."
        },
        notStarted: "{{mainOffice}}에서 {{name}}을(를) 시작하지 못했습니다. 가져온 내용은 여기에 있습니다. 해당 행에서 시작을 누르세요.",
        copyNotHeld: "{{office}}에 {{name}}의 사본을 중지 상태로 유지하라고 전달하지 못했습니다. 사본이 아직 그곳에 있다면 그 오피스의 일정이 사본을 시작할 수 있습니다.",
        copyNotRestarted: "{{office}}에 있는 {{name}}의 사본은 메모리를 복사하는 동안 중지되었고 그곳에서 다시 시작하지 못했습니다. 가져온 내용은 여기에 있습니다. 그곳에서 해당 행의 시작을 누르세요."
      },
      copy: {
        title: "{{office}}에서 두 번째 {{name}}이(가) 실행 중입니다.",
        body: "{{mainOffice}}의 {{name}}도 계속 실행됩니다. 둘은 대화를 공유하지 않습니다."
      },
      copyBack: {
        title: "{{mainOffice}}에서 두 번째 {{name}}이(가) 실행 중입니다.",
        body: "{{office}}의 {{name}}도 계속 실행됩니다. 둘은 대화를 공유하지 않습니다."
      },
      conflict: {
        head1: "메모리 파일 1개가 양쪽에서 변경되었습니다",
        headN: "메모리 파일 {{n}}개가 양쪽에서 변경되었습니다",
        line: "{{office}}의 버전이 그곳에 유지되었습니다. 이 컴퓨터의 버전은 여기에 남아 있습니다:",
        lineBack: "이 컴퓨터의 버전이 유지되었습니다. {{office}}의 버전은 그곳에 남아 있습니다:"
      },
      notWritten: {
        head1: "메모리 파일 1개가 이동되지 않았습니다",
        headN: "메모리 파일 {{n}}개가 이동되지 않았습니다",
        line: "{{office}}에서 기록하지 못해 그곳에 없습니다:",
        after: "다시 시도하려면 {{name}}을(를) 다시 이동하세요.",
        lineBack: "이 컴퓨터에 기록하지 못해 여기에서는 이전 상태 그대로입니다:"
      },
      gone: {
        head1: "폴더의 파일 1개가 이동되지 않았습니다",
        headN: "폴더의 파일 {{n}}개가 이동되지 않았습니다",
        line: "이동하는 동안 삭제되었거나 보낼 수 없는 형태로 바뀌었습니다:"
      },
      skills: {
        head: "{{name}}의 스킬이 이동되지 않았습니다",
        line: "앱에 기본 포함된 스킬 목록을 가져오지 못해 어떤 스킬이 {{name}}의 고유 스킬인지 알 수 없었으므로 아무 스킬도 이동하지 않았습니다. {{name}}의 메모리는 이동되었습니다. 이번 이동 전에 체크를 기다리던 스킬은 계속 기다립니다."
      }
    },
    row: {
      moving: "이동 중",
      moved: "{{office}}(으)로 이동됨",
      agentMoving: "{{name}}을(를) 이동하는 중이라 이 작업을 하지 않았습니다. 이동은 계속됩니다. 이동이 끝나면 다시 시도하세요.",
      resultWaits: "{{name}}의 이동이 끝났습니다.",
      showResult: "결과 보기",
      copyThere: {
        stopped: "{{office}}에 중지된 사본이 남아 있음",
        running: "{{office}}에 실행 중인 사본이 남아 있음",
        unknown: "{{office}}에 사본이 남아 있습니다. 실행 중인지는 알 수 없습니다."
      },
      copyOf: "{{mainOffice}}에서 온 {{name}}의 사본입니다.",
      skillsWait1: "{{office}}에서 온 스킬 1개가 체크를 기다립니다.",
      skillsWaitN: "{{office}}에서 온 스킬 {{n}}개가 체크를 기다립니다.",
      showSkills: "보기"
    },
    fail: {
      head: {
        clone: "클론할 수 없습니다.",
        stop: "{{name}}을(를) 중지할 수 없습니다.",
        sync: "메모리를 복사할 수 없습니다.",
        start: "그곳에서 {{name}}을(를) 시작할 수 없습니다.",
        startCopy: "그곳에서 사본을 시작할 수 없습니다.",
        notReached: "{{office}}에 연결하지 못했습니다.",
        stopBack: "{{name}}을(를) 중지할 수 없습니다.",
        syncBack: "메모리를 복사할 수 없습니다.",
        startBack: "여기에서 {{name}}을(를) 시작할 수 없습니다.",
        startCopyBack: "여기에서 사본을 시작할 수 없습니다.",
        upload: "업로드할 수 없습니다.",
        setup: "그곳에 {{name}}을(를) 설정할 수 없습니다."
      },
      why: {
        "clone-denied": "{{host}}이(가) {{office}}에 저장된 토큰을 받아들이지 않았습니다. 토큰이 아직 유효하고 이 저장소에 접근할 수 있는지 확인하거나, {{host}}의 Git 저장소 연결에 새 토큰을 입력하세요. 그런 다음 다시 시도하세요.",
        "clone-not-found": "{{host}}에서 이 주소의 저장소를 찾지 못했습니다. 주소를 확인하고, {{office}}에 저장된 {{host}} 토큰이 이 저장소를 볼 수 있는지 확인하세요.",
        "clone-no-credential": "{{host}}에서 로그인을 요청했지만 {{office}}에 저장된 로그인 정보가 없습니다. 그 오피스에 {{host}}용 Git 저장소 연결을 추가한 다음 다시 시도하세요.",
        "clone-two-credentials": "{{office}}에 {{host}}용 Git 저장소 연결이 두 개 있어 어느 쪽도 사용하지 않습니다. 하나를 삭제한 다음 다시 시도하세요. 삭제한 토큰은 앱에서 다시 보여 줄 수 없습니다.",
        "clone-not-https": "이 저장소의 주소는 https 주소가 아니며, {{office}}은(는) https로만 클론합니다. {{folder}}의 git 원격 저장소를 https 주소로 바꾼 다음 다시 시도하세요.",
        "clone-no-space": "{{office}}에 이 저장소를 위한 공간이 부족합니다.",
        "clone-not-reached": "{{office}}에서 {{host}}에 연결할 수 없습니다. 아무것도 클론하지 않았습니다. 다시 시도하세요.",
        "clone-failed": "클론이 완료되지 않았습니다. 세부 정보에서 git의 응답을 볼 수 있습니다.",
        "sync-refused": "{{name}}의 메모리, 스킬, 설정이 받아들여지지 않았습니다.",
        "sync-failed": "{{name}}의 메모리, 스킬, 설정을 복사할 수 없습니다.",
        "upload-failed": "폴더를 통째로 보낼 수 없어 {{office}}에 아무것도 남기지 않았습니다.",
        "setup-failed": "{{office}}에 {{name}}의 메모리를 설정할 수 없습니다. 아무것도 클론하지 않았습니다.",
        "clone-commit-gone": "{{name}}이(가) 기반으로 하던 커밋이 더 이상 원격 저장소에 없습니다. 아무것도 클론하지 않았습니다. 직접 git으로 {{folder}}에서 {{branch}} 브랜치를 푸시한 다음 다시 시도하세요.",
        "clone-other-project": "{{office}}에 있는 {{name}}의 폴더에 다른 프로젝트가 있어 그 안에 아무것도 클론하지 않았고 아무것도 변경하지 않았습니다."
      },
      where: {
        neverStopped: "{{name}}은(는) 이동되지 않았습니다. 중지된 적 없이 {{mainOffice}}에서 대화를 유지한 채 계속 작업하고 있습니다.",
        startedAgain: "{{name}}은(는) 이동되지 않았습니다. 중지되었다가 {{mainOffice}}에서 대화를 유지한 채 다시 시작되었습니다.",
        startedAgainNew: "{{name}}은(는) 이동되지 않았습니다. 중지되었다가 {{mainOffice}}에서 다시 시작되었습니다. 여기에서 메모리를 가지고 새 대화를 시작합니다.",
        notStarted: "{{name}}은(는) 이동되지 않았습니다. 중지되었고 {{mainOffice}}에서 다시 시작하지 못했습니다. 그곳에서 해당 행의 시작을 누르세요.",
        copy: "두 번째 사본은 실행되고 있지 않습니다. {{name}}은(는) {{mainOffice}}에서 대화를 유지한 채 계속 작업하고 있습니다.",
        neverStoppedBack: "{{name}}은(는) 이동되지 않았습니다. 중지된 적 없이 {{office}}에서 대화를 유지한 채 계속 작업하고 있습니다.",
        startedAgainBack: "{{name}}은(는) 이동되지 않았습니다. 중지되었다가 {{office}}에서 대화를 유지한 채 다시 시작되었습니다.",
        startedAgainNewBack: "{{name}}은(는) 이동되지 않았습니다. 중지되었다가 {{office}}에서 다시 시작되었습니다. 그곳에서 메모리를 가지고 새 대화를 시작합니다.",
        notStartedBack: "{{name}}은(는) 이동되지 않았습니다. 중지되었고 {{office}}에서 다시 시작하지 못했습니다. 그곳에서 해당 행의 시작을 누르세요.",
        copyBack: "두 번째 사본은 실행되고 있지 않습니다. {{name}}은(는) {{office}}에서 대화를 유지한 채 계속 작업하고 있습니다.",
        copyArrived: "{{name}}은(는) 이동되지 않았습니다. {{mainOffice}}에서 대화를 유지한 채 다시 작업하고 있습니다. {{office}}에 {{name}}의 사본이 중지된 상태로 있습니다. 그 사본을 시작하면 이 대화를 공유하지 않는 두 번째 {{name}}이(가) 생깁니다.",
        copyArrivedNew: "{{name}}은(는) 이동되지 않았습니다. {{mainOffice}}에서 메모리를 가지고 새 대화로 다시 시작되었습니다. {{office}}에 {{name}}의 사본이 중지된 상태로 있습니다. 그 사본을 시작하면 두 번째 {{name}}이(가) 생기며, 둘은 대화를 공유하지 않습니다.",
        copyArrivedNotStarted: "{{name}}은(는) 이동되지 않았습니다. 중지되었고 {{mainOffice}}에서 다시 시작하지 못했습니다. 그곳에서 해당 행의 시작을 누르세요. {{office}}에 {{name}}의 사본이 중지된 상태로 있습니다. 그 사본을 시작하면 두 번째 {{name}}이(가) 생기며, 둘은 대화를 공유하지 않습니다.",
        startedAgainPlain: "{{name}}은(는) 이동되지 않았습니다. 사본이 중지되었다가 {{office}}에서 다시 시작되었습니다.",
        stayedStopped: "{{name}}은(는) 이동되지 않았습니다. {{office}}의 사본은 이전부터 중지되어 있었고 지금도 중지된 상태입니다."
      },
      projectLeftThere: "이번 이동으로 {{office}}에 옮겨진 프로젝트 폴더는 아직 그곳에 있습니다.",
      clearOwed: "이번 이동의 일부가 아직 {{office}}에 남아 있습니다. 시작할 수 없으며, 다음에 {{office}}에 연결될 때 삭제됩니다.",
      here: {
        neverStopped: "{{mainOffice}}의 {{name}}은(는) 중지된 적 없이 대화를 유지한 채 계속 작업하고 있습니다.",
        startedAgain: "{{mainOffice}}의 {{name}}은(는) 중지되었다가 대화를 유지한 채 다시 시작되었습니다.",
        startedAgainNew: "{{mainOffice}}의 {{name}}은(는) 중지되었다가 다시 시작되었습니다. 여기에서 메모리를 가지고 새 대화를 시작합니다.",
        notStarted: "{{mainOffice}}의 {{name}}은(는) 중지되었고 다시 시작하지 못했습니다. 해당 행에서 시작을 누르세요."
      }
    },
    check: {
      "not-valid": {
        head: "확인할 수 없습니다",
        line: "사용자가 한 작업이 아니라 앱의 문제입니다. 아무것도 이동하지 않았습니다."
      },
      "no-agent": {
        head: "{{name}}이(가) 더 이상 없습니다",
        line: "이 창이 열려 있는 동안 삭제되어 이동할 대상이 없습니다."
      },
      "no-office": {
        head: "{{office}}이(가) 더 이상 없습니다",
        line: "이 창이 열려 있는 동안 삭제되어 그곳으로 아무것도 이동할 수 없습니다."
      },
      orchestrator: {
        head: "{{name}}은(는) 이 오피스의 오케스트레이터이므로 이동하지 않습니다. 각 오피스에는 자체 오케스트레이터가 있습니다."
      },
      assistant: {
        head: "{{name}}은(는) 어시스턴트이므로 이동하지 않습니다."
      },
      moving: {
        head: "{{name}}은(는) 이미 이동 중입니다",
        line: "{{name}}의 이동이 진행 중입니다. 끝날 때까지 기다린 다음 다시 확인하세요."
      },
      "no-folder": {
        head: "{{folder}}이(가) 없습니다",
        line: "이 컴퓨터에서 {{name}}의 프로젝트 폴더를 찾을 수 없어 보낼 것이 없습니다. 폴더를 원래 위치로 되돌린 다음 다시 확인하세요."
      },
      "folder-unreadable": {
        head: "{{folder}} 안의 폴더를 읽을 수 없습니다",
        line: "{{folder}} 안의 폴더를 읽을 수 없어 무엇을 보낼지 앱이 알 수 없습니다. 아무것도 보내지 않았습니다. 해당 폴더에 읽기 권한을 부여하거나 {{folder}} 밖으로 옮긴 다음 다시 확인하세요."
      },
      "remote-not-https": {
        head: "아직 그곳에 프로젝트를 클론할 수 없습니다",
        line: "{{folder}}의 git 원격 저장소는 SSH 주소({{remote}})입니다. {{office}}은(는) https로만 클론합니다. 원격 저장소를 저장소의 https 주소로 바꾼 다음 다시 확인하세요."
      },
      "no-branch": {
        head: "{{folder}}이(가) 브랜치에 있지 않습니다",
        line: "프로젝트가 브랜치가 아닌 커밋에 있습니다. {{folder}}을(를) 브랜치로 전환한 다음 다시 확인하세요."
      },
      "branch-not-pushed": {
        head: "{{branch}} 브랜치가 원격 저장소에 없습니다",
        line: "푸시된 적이 없어 {{office}}에서 클론할 수 없습니다. 커밋하지 않은 내용을 커밋하고 브랜치를 푸시한 다음 다시 확인하세요.",
        notCommitted: "커밋되지 않음:"
      },
      "office-asleep": {
        head: "{{office}}이(가) 절전 상태라 아무것도 확인할 수 없습니다.",
        line: "깨우세요. 깨어나면 이동을 다시 확인합니다."
      },
      "office-not-reached": {
        head: "{{office}}에 연결할 수 없어 아무것도 확인하지 못했습니다."
      },
      "office-refused": {
        head: "{{office}}이(가) 응답했지만 무엇을 보관하고 있는지 알려 주지 못해 아무것도 확인하지 못했습니다.",
        line: "다시 확인하세요."
      },
      "office-too-old": {
        head: "{{office}}이(가) 이 앱보다 오래된 버전입니다",
        line: "{{office}}이(가) 이 앱보다 오래된 버전을 실행하고 있어 아직 {{name}}을(를) 그곳으로 이동하지 않습니다. {{name}}은(는) {{mainOffice}}에서 계속 작업합니다.",
        lineBack: "{{office}}이(가) 이 앱보다 오래된 버전을 실행하고 있어 아직 아무것도 다시 가져오지 않습니다. 아무것도 변경되지 않았습니다."
      },
      "id-taken": {
        head: "{{office}}에 이미 이 ID를 가진 에이전트가 있습니다",
        line: "{{name}}의 ID({{id}})를 가진 에이전트가 {{office}}에 있으며, 이 에이전트는 {{mainOffice}}에서 이동된 것이 아닙니다. 앱은 그 자리에 {{name}}을(를) 넣지 않습니다. {{name}}은(는) {{mainOffice}}에서 계속 작업합니다."
      },
      removing: {
        head: "그곳의 사본을 아직 삭제하는 중입니다",
        line: "{{office}}에 있는 {{name}}의 사본 삭제가 시작되었지만 끝나지 않았습니다. 다시 확인하세요."
      },
      "running-there": {
        head: "{{name}}이(가) 지금 그곳에서 실행 중입니다",
        line: "{{name}}의 ID를 가진 에이전트가 {{office}}에서 실행 중입니다. 그곳에서 중지한 다음 다시 확인하세요."
      },
      "other-project": {
        head: "그곳의 사본에 다른 프로젝트가 있습니다",
        line: "{{office}}에 있는 {{name}} 사본의 폴더는 {{folder}}의 프로젝트가 아니므로, 이번 이동에서 사용하지도 덮어쓰지도 않습니다. {{office}}에서 그 사본을 삭제한 다음 다시 확인하세요."
      },
      "no-room": {
        head: "그곳에 여유가 없습니다",
        memory: "{{office}}의 메모리가 부족합니다. 그곳의 에이전트를 중지하거나 제거한 다음 다시 확인하세요.",
        cpu: "{{office}}의 CPU가 거의 다 쓰이고 있습니다. 그곳의 에이전트를 중지하거나 제거한 다음 다시 확인하거나, 나중에 다시 확인하세요.",
        disk: "{{office}}의 디스크가 거의 가득 찼습니다. 그곳의 파일을 지운 다음 다시 확인하세요."
      },
      engine: {
        head: "그곳에서 {{engine}}에 로그인되어 있지 않습니다",
        line: "{{office}}에서 한 번 로그인하세요. 이 컴퓨터의 로그인 정보는 사용하지 않습니다.",
        signIn: "{{engine}}에 로그인"
      },
      "engine-unknown": {
        head: "{{office}}에 {{engine}}이(가) 없습니다",
        line: "{{name}}은(는) {{engine}}에서 실행되는데 {{office}}에는 해당 엔진이 없습니다. {{name}}은(는) {{mainOffice}}에서 계속 작업합니다."
      },
      "copy-needs-stop": {
        head: "이를 위해 여기에서 {{name}}을(를) 중지해야 합니다",
        line: '{{folder}}에는 git 원격 저장소가 없어 폴더를 업로드합니다. {{name}}이(가) 커밋하는 중에 보낸 저장소는 손상된 채 도착할 수 있습니다. "{{mainOffice}}에서 {{name}} 중지"를 체크하거나 먼저 여기에서 {{name}}을(를) 중지하세요. 그런 다음 다시 확인하세요.'
      },
      "upload-too-large": {
        head: "{{folder}}이(가) 너무 커서 업로드할 수 없습니다"
      },
      "upload-too-many": {
        head: "{{folder}}에 파일이 너무 많아 업로드할 수 없습니다"
      },
      upload: {
        line: "파일 {{count}}개, 총 {{size}}입니다. 한도는 1 GB, 파일 50,000개입니다. 아무것도 보내지 않았습니다.",
        lineNoCount: "한도는 1 GB, 파일 50,000개입니다. 아무것도 보내지 않았습니다.",
        heaviest: "그 안에서 가장 큰 폴더:",
        heavy: "{{name}}, {{size}}",
        after: "그중 하나를 {{folder}} 밖으로 옮기거나, 폴더를 https 원격 저장소가 있는 git 저장소로 만드세요. 그런 다음 다시 확인하세요."
      },
      branchNew: {
        head: "{{branch}} 브랜치가 아직 원격 저장소에 없습니다",
        line: "{{office}}에서 {{remoteBranch}}을(를) 클론하고 그 위에 {{branch}}을(를) 만듭니다. {{branch}}에는 자체 커밋이 없으므로 남겨지는 커밋이 없습니다."
      },
      copyThere: {
        head: "{{office}}에 이미 {{name}}의 사본이 있습니다.",
        line: "이번 이동에서는 그 사본을 사용합니다. 사본의 메모리는 최신 상태로 업데이트됩니다. 다시 클론하지 않습니다. 그곳의 프로젝트 폴더는 그대로 유지되며, {{name}}이(가) 그곳에서 풀하여 새 작업을 받습니다.",
        lineFolder: "이번 이동에서는 그 사본을 사용합니다. 사본의 메모리는 최신 상태로 업데이트됩니다. 다시 업로드하지 않습니다. 그곳의 프로젝트 폴더는 업로드된 상태 그대로 유지됩니다. {{name}}이(가) 그곳에서 변경한 내용은 이 폴더로 돌아오지 않으며, 여기의 새 작업도 그곳으로 가지 않습니다."
      },
      "setting-up": {
        head: "{{name}}을(를) 아직 설정하는 중입니다",
        line: "이 컴퓨터에서 {{name}}의 설치 또는 로그인이 대기 중입니다. 여기에서 마친 다음 다시 확인하세요."
      },
      "no-copy-there": {
        head: "{{office}}에 다시 가져올 {{name}}의 사본이 없습니다",
        line: "사본이 그곳에서 삭제되었거나 도착하지 않았습니다. 여기에서는 아무것도 변경되지 않았습니다."
      }
    },
    checking: {
      head: "이동하기 전에 확인하는 중",
      out: "이 컴퓨터의 {{folder}} 폴더를 읽고, {{office}}에 이미 무엇이 있는지와 그곳에서 {{engine}}에 로그인되어 있는지 묻고 있습니다. 최대 1분 정도 걸릴 수 있습니다.",
      back: "{{office}}에 있는 {{name}}의 사본에 대해 묻고, 이 컴퓨터의 {{folder}} 폴더를 읽고 있습니다. 최대 1분 정도 걸릴 수 있습니다."
    },
    upload: {
      what: {
        head: "{{folder}}은(는) git 저장소가 아닙니다",
        line: "대신 폴더를 {{office}}에 업로드합니다. {{name}}이(가) 그곳에서 변경한 내용은 이 폴더로 돌아오지 않습니다. 작업은 git을 통해서만 돌아옵니다."
      },
      noRemote: {
        head: "{{folder}}에 git 원격 저장소가 없습니다",
        line: "대신 폴더를 git 기록과 함께 {{office}}에 업로드합니다. {{name}}이(가) 그곳에서 변경한 내용은 이 폴더로 돌아오지 않습니다. 작업을 돌려받으려면 이동하기 전에 https 주소의 원격 저장소를 추가하고 푸시하세요."
      },
      label: "업로드할 폴더",
      hiveCopy: "클라우드에 이 폴더의 오피스 메모와 메모리 사본이 저장됩니다. 이동 후에는 업데이트되지 않습니다.",
      size: "파일 {{count}}개, 총 {{size}}.",
      down: "업로드하는 동안 {{name}}은(는) 중지되어 작업하지 않습니다. 큰 폴더는 몇 분이 걸립니다. 업로드 중에 취소할 수 있으며, 그러면 {{name}}이(가) 여기에서 다시 시작됩니다.",
      warn: {
        title: "폴더 안의 모든 항목이 전송되며, .env 같은 숨김 파일도 포함됩니다.",
        body: "그 파일에 있는 키도 {{office}}에 들어갑니다."
      },
      leftOut: {
        head1: "파일 1개가 제외됩니다",
        headN: "파일 {{n}}개가 제외됩니다",
        overCap: "50 MB 초과",
        closedName: "이 이름의 파일은 전송하지 않음",
        after: "빈 폴더와 링크는 전송되지 않습니다. 프로그램으로 실행할 수 있는 파일은 실행 권한 없이 도착합니다.",
        link: "링크",
        notAFile: "일반 파일이 아님",
        badName: "전송할 수 없는 이름",
        tooLong: "이름 또는 경로가 너무 김",
        badCharacter: "이름에 전송할 수 없는 문자가 있음",
        linkedWorktree: "이 폴더의 작업이 아닌 다른 프로젝트의 git 워크트리",
        palaceCopy: "이 컴퓨터 메모리 저장소의 이전 사본 또는 잠금 파일",
        icloudOnly: "이 Mac이 아닌 iCloud에만 있음"
      }
    },
    limits: {
      lfs: {
        head: "Git LFS로 관리하는 대용량 파일",
        line: "파일 자체가 아니라 작은 포인터 파일로 도착합니다."
      },
      gitSettings: {
        head: "이 컴퓨터의 Git 설정",
        line: "여기의 git 설정에만 지정된 프록시나 인증서는 {{office}}에서 사용되지 않습니다."
      }
    },
    cancelled: {
      line: "이동이 취소되었습니다. {{name}}은(는) 중지된 적 없이 {{mainOffice}}에서 계속 작업하고 있습니다.",
      head: "이동이 취소되었습니다.",
      startedAgain: "{{name}}이(가) {{mainOffice}}에서 대화를 유지한 채 다시 시작되었습니다.",
      startedAgainNew: "{{name}}이(가) {{mainOffice}}에서 다시 시작되었습니다. 여기에서 메모리를 가지고 새 대화를 시작합니다.",
      notStarted: "{{name}}은(는) 중지되었고 {{mainOffice}}에서 다시 시작하지 못했습니다. 그곳에서 해당 행의 시작을 누르세요.",
      office: {
        cleared: "{{office}}에 이번 이동의 흔적은 남아 있지 않습니다.",
        owed: "{{office}}에 연결할 수 없어 보낸 내용이 당분간 그곳에 남아 있습니다. 시작할 수 없으며, 다음에 {{office}}에 연결될 때 삭제됩니다.",
        copyStays: "{{office}}에 이미 있던 {{name}}의 사본은 메모리만 최신 상태로 업데이트된 채 그대로 남습니다."
      }
    },
    menu: {
      runIn: "실행 위치",
      setUp: "설정",
      head: "{{name}} 실행 위치",
      bringBack: "다시 가져오기"
    },
    cancelling: "취소하는 중입니다. {{office}}에서 진행 중인 클론이 끝나기를 기다리고 있습니다.",
    cutOff: {
      head: "Munder Difflin이 종료되면서 {{name}}의 이동이 중단되었습니다.",
      nothing: "{{office}}에 남은 것은 없습니다.",
      copy: "{{office}}에 {{name}}의 사본이 남아 있습니다.",
      notReached: "아직 {{office}}에 연결하지 못해 이동 중 무엇이 그곳에 남았는지 알 수 없습니다.",
      ok: "확인"
    },
    back: {
      here: {
        runs: "{{name}}이(가) {{mainOffice}}에서 실행 중입니다. 메모리를 복사하는 동안 여기에서 중지되었다가 대화를 유지한 채 다시 시작됩니다.",
        runsCustom: "{{name}}이(가) {{mainOffice}}에서 실행 중입니다. 메모리를 복사하는 동안 여기에서 중지되었다가 새 대화로 다시 시작됩니다.",
        stopped: "메모리를 복사하고 나면 {{name}}이(가) {{mainOffice}}에서 새 대화로 시작됩니다."
      },
      there: {
        ticked: "사본은 {{office}}에 중지된 상태로 남습니다. 그 오피스의 일정이 사본을 시작하지 않습니다.",
        notTicked: "메모리를 복사하고 나면 사본은 {{office}}에서 계속 실행됩니다. 그러면 {{name}} 둘이 여기와 그곳에서 각각 실행되며, 대화를 공유하지 않습니다.",
        notTickedStopped: "{{office}}의 사본은 중지되어 있으며, 이번 이동으로 시작되지 않습니다. 그 오피스의 일정이 나중에 사본을 시작할 수는 있습니다."
      },
      project: {
        folderHead: "프로젝트 폴더는 {{office}}에 남습니다.",
        folderLine: "업로드된 폴더이므로 {{name}}이(가) 그곳에서 변경한 내용은 {{folder}}(으)로 돌아오지 않습니다."
      }
    },
    skills: {
      head1: "스킬 1개가 돌아왔습니다",
      headN: "스킬 {{n}}개가 돌아왔습니다",
      line: "체크하기 전까지 {{name}}은(는) 여기에서 이 스킬을 사용하지 않습니다. 변경된 스킬을 체크하지 않으면 여기에서 {{name}}이(가) 쓰던 상태로 유지됩니다.",
      rowNew: "{{skill}} · 신규",
      rowChanged: "{{skill}} · 변경됨",
      take: "체크한 스킬 사용",
      taken: "{{name}}은(는) 이제 여기에서 다음 스킬을 사용합니다:",
      left1: "스킬 1개가 아직 대기 중입니다. {{name}}은(는) 여기에서 이 스킬을 사용하지 않습니다.",
      leftN: "스킬 {{n}}개가 아직 대기 중입니다. {{name}}은(는) 여기에서 이 스킬들을 사용하지 않습니다.",
      refused: {
        head1: "스킬 1개가 적용되지 않아 아직 대기 중입니다",
        headN: "스킬 {{n}}개가 적용되지 않아 아직 대기 중입니다",
        line: "여기에 있는 {{name}}의 고유 스킬은 그대로입니다.",
        "changed-here": "{{skill}}: 돌아온 뒤 이 컴퓨터에서 변경되어 덮어쓰지 않음",
        link: "{{skill}}: 여기에서의 위치가 링크를 통해 연결되어 있으며, 앱은 링크를 거쳐 쓰지 않음",
        "too-large": "{{skill}}: 앱이 파일 하나에 쓸 수 있는 크기보다 큼",
        "write-failed": "{{skill}}: 쓸 수 없습니다. 다시 시도하세요."
      },
      noneTaken: "적용된 스킬이 없으며 모두 아직 대기 중입니다. 다시 시도하세요.",
      lineNew1: "체크하기 전까지 {{name}}은(는) 여기에서 이 스킬을 사용하지 않습니다.",
      lineChanged1: "체크하기 전까지 {{name}}은(는) 여기에서 이 스킬을 사용하지 않습니다. 그때까지는 여기에서 {{name}}이(가) 쓰던 상태로 유지됩니다.",
      title: "{{name}}을(를) 기다리는 스킬",
      waits1: "스킬 1개 대기 중",
      waitsN: "스킬 {{n}}개 대기 중"
    },
    remove: {
      menu: "이 사본 삭제",
      title: "{{name}}의 이 사본을 삭제할까요?",
      button: "사본 삭제",
      buttonAgain: "다시 삭제",
      what: {
        both: "{{office}}에 있는 사본의 메모리와 프로젝트 폴더가 삭제됩니다.",
        memoryOnly: "{{office}}에 있는 사본의 메모리가 삭제됩니다. 프로젝트 폴더는 삭제되지 않습니다.",
        elsewhere: "이 사본이 작업하는 폴더는 그대로 두며, 내용도 확인하지 않았습니다.",
        neverArrived: "이 사본은 도착하지 않았습니다. 이동하면서 {{office}}에 옮겨진 것만 삭제됩니다.",
        halfRemoved: "이 사본의 삭제가 시작되었지만 끝나지 않았습니다. {{office}}에 남은 부분이 삭제됩니다.",
        notTouched: "{{mainOffice}}의 {{name}}은(는) 그대로 유지됩니다."
      },
      lost: {
        head: "푸시하지 않은 작업이 삭제됩니다.",
        headNoCheck: "푸시하지 않은 작업을 확인할 수 없습니다.",
        headAlso: "이 사본과 함께 삭제되는 항목",
        onlyHere: "이 사본에만 있습니다.",
        notRepo: "사본의 프로젝트 폴더가 원격 저장소가 있는 git 저장소가 아니어서 그곳에서 변경된 내용을 나열할 수 없습니다. 모두 삭제됩니다.",
        notChecked: "사본의 프로젝트 폴더를 확인할 수 없습니다. 그 안에서 푸시하지 않은 작업은 폴더와 함께 삭제됩니다.",
        memory: "이 사본이 마지막으로 돌아온 이후 배운 내용은 사본과 함께 삭제됩니다.",
        mail1: "사본의 받은 편지함에 있는 읽지 않은 메시지 1개.",
        mailN: "사본의 받은 편지함에 있는 읽지 않은 메시지 {{n}}개.",
        mailUnknown: "사본의 받은 편지함에 있는 읽지 않은 메시지(있는 경우). 개수를 셀 수 없습니다.",
        files1: "사본 폴더에 있으며 이동 시 옮겨지지 않는 파일 1개(메모나 계획 등).",
        filesN: "사본 폴더에 있으며 이동 시 옮겨지지 않는 파일 {{n}}개(메모, 계획 등).",
        filesUnknown: "사본 폴더에 있으며 이동 시 옮겨지지 않는 파일(메모, 계획 등, 있는 경우). 개수를 셀 수 없습니다."
      },
      skills1: "{{office}}에서 돌아온 스킬 1개가 아직 체크 표시를 기다리고 있습니다. 이 스킬은 버려집니다.",
      skillsN: "{{office}}에서 돌아온 스킬 {{n}}개가 아직 체크 표시를 기다리고 있습니다. 이 스킬들은 버려집니다.",
      changed: "다시 확인한 결과 내용이 바뀌었습니다. 아무것도 삭제되지 않았습니다. 내용을 읽은 다음 사본을 제거하세요.",
      wait: {
        asking: "삭제될 항목 확인 중",
        removing: "사본 제거 중"
      },
      running: {
        head: "이 사본은 실행 중입니다",
        line: "중지한 다음 제거하세요."
      },
      moving: {
        head: "이 사본을 옮기는 중입니다",
        line: "이동이 끝나면 제거하세요."
      },
      notReached: {
        head: "{{office}}에 연결할 수 없습니다",
        line: "연결될 때까지 이 사본을 제거할 수 없습니다. 아무것도 삭제되지 않았습니다."
      },
      gone: {
        head: "이 사본은 이미 없습니다",
        line: "{{office}}에 더 이상 {{name}}의 사본이 없습니다. 제거할 것이 없습니다."
      },
      faultAsk: {
        head: "확인할 수 없었습니다"
      },
      faultPress: {
        head: "사본을 제거할 수 없었습니다"
      },
      fault: {
        line: "사용자의 조작으로 생긴 문제가 아닙니다. 아무것도 삭제되지 않았습니다.",
        lineNotKnown: "사용자의 조작으로 생긴 문제가 아닙니다. 일부라도 삭제되었는지는 알 수 없습니다."
      },
      busy: "이 사본이 지금 사용 중이라 제거하지 않았습니다. 아무것도 삭제되지 않았습니다. 잠시 후 다시 시도하세요.",
      agentMoving: "{{name}}을(를) 옮기는 중이라 사본을 제거하지 않았습니다. 이동은 계속됩니다. 이동이 끝나면 다시 시도하세요.",
      notRemoved: {
        head: "사본이 완전히 제거되지 않았습니다",
        list: "삭제되지 않은 항목:",
        after: "이 사본은 시작할 수 없습니다. 정리하려면 다시 제거하세요."
      },
      left: {
        project: "프로젝트 폴더",
        memory: "메모리",
        row: "{{office}}에 있는 해당 행",
        base: "{{office}}에 보관된 메모리 기록"
      },
      projectLeft: "사본을 제거했습니다. 프로젝트 폴더는 {{office}}에 그대로 있으며 삭제되지 않았습니다.",
      noAnswer: {
        head: "{{office}}에서 응답이 없었습니다",
        line: "사본이 제거되었는지 알 수 없습니다."
      }
    }
  },
  office: {
    main: "메인 오피스",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "이 편집기는 {{office}}의 파일을 보여 줍니다.",
        body: "이 편집기를 연 창은 이제 다른 오피스를 보여 줍니다."
      },
      closeUnsaved: {
        head: "닫지 않았습니다.",
        body: "이 창의 파일에 저장하지 않은 변경 내용이 있습니다. 저장한 다음 창을 닫으세요.",
        button: "저장하지 않고 닫기"
      }
    },
    screen: {
      mainOnly: {
        head: "이 화면은 {{mainOffice}} 전용입니다.",
        body: "{{office}} 창에서는 표시되지 않습니다. 오케스트레이터를 포함한 {{office}}의 에이전트는 이 창의 에이전트 목록에 있습니다."
      }
    },
    classic: {
      greyed: "클래식은 {{mainOffice}}에서만 작동합니다. 먼저 {{mainOffice}}(으)로 전환하세요."
    },
    notYet: {
      hint: "아직 오피스에서는 사용할 수 없음",
      sentence: "아직 오피스에서는 사용할 수 없습니다.",
      add: {
        head: "아직 오피스 안에서는 에이전트를 추가할 수 없습니다.",
        body: "에이전트를 여기로 데려오려면 {{mainOffice}}(으)로 전환한 다음, 그곳에 있는 에이전트에서 '다음에서 실행'을 사용하세요.",
        button: "{{mainOffice}}(으)로 전환"
      }
    },
    agentMenu: {
      tools: "도구(MCP)",
      role: "역할 변경",
      engine: "엔진 또는 모델 변경",
      connections: "연결",
      remove: "제거"
    },
    action: {
      notRunning: {
        head: "{{office}}이(가) 실행 중이 아닙니다.",
        body: "아무것도 변경되지 않았습니다. 오피스를 시작한 다음 다시 시도하세요."
      },
      asleep: {
        head: "{{office}}이(가) 절전 중입니다.",
        body: "아무것도 변경되지 않았습니다. 오피스를 깨운 다음 다시 시도하세요."
      },
      notReached: {
        head: "{{office}}에 연결하지 못했습니다.",
        body: "아무것도 변경되지 않았습니다. 잠시 후 다시 시도하세요.",
        ended: "아무것도 변경되지 않았습니다."
      },
      refused: {
        head: "실행되지 않았습니다.",
        body: "{{office}}에서 이 요청을 처리하지 않았으며 아무것도 변경되지 않았습니다. 다시 시도하세요."
      },
      failed: {
        head: "{{office}}에서 이 요청을 끝내지 못했습니다."
      },
      noAnswer: {
        head: "{{office}}에서 응답이 없었습니다.",
        body: "처리되었는지 알 수 없습니다. 확인하려면 {{name}}의 메뉴를 다시 여세요.",
        rename: "이름이 바뀌었는지 알 수 없습니다. 에이전트 행에 현재 이름이 표시됩니다."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "Pro 라이선스 결제가 처리되지 않았습니다."
    },
    awaitingCard: {
      title: "Pro 라이선스가 결제 카드 등록을 기다리고 있습니다."
    },
    unchecked: {
      title: "Munder Difflin이 14일 동안 Pro 라이선스를 확인하지 못했습니다.",
      note: "이 컴퓨터가 온라인인 동안 15분마다 다시 확인합니다.",
      checkAgain: "다시 확인"
    },
    confirmed: {
      title: "Pro 라이선스가 확인되었습니다.",
      body: "다시 PRO로 전환할 수 있습니다."
    },
    gone: {
      title: "이 컴퓨터에 더 이상 Pro 라이선스 키가 없습니다.",
      note: "키가 교체되었거나, 다른 컴퓨터로 옮겨졌거나, 이 컴퓨터에서 해제되었습니다."
    },
    ended: {
      title: "Pro 라이선스가 만료되었습니다.",
      body: "Munder Difflin이 클래식으로 전환되었습니다.",
      cloudExport: "그때까지 설정에서 마지막 내보내기를 다운로드할 수 있습니다.",
      openSettings: "설정 열기",
      cloudStopped: "Cloud Office가 {{stopped}}에 중지되었습니다. 안의 모든 내용은 {{deleted}}까지 보관되며, 그 전에 Pro를 갱신하지 않으면 삭제됩니다.",
      cloudOfficeStopped: "{{stopped}}에 중지되었습니다. Cloud Office를 다시 추가하지 않으면 {{deleted}}에 삭제됩니다.",
      cloudDeleted: "Cloud Office와 그 안의 모든 내용이 {{deleted}}에 삭제되었습니다."
    }
  },
  cloud: {
    held: {
      chip: "{{count}}개 대기 중",
      text: "대기 중: {{name}}의 입력란에 텍스트가 있습니다. 입력란이 비면 이 메시지가 입력됩니다.",
      textHead: '대기 중: {{name}}의 입력란에 "{{head}}" 텍스트가 있습니다. 입력란이 비면 이 메시지가 입력됩니다.',
      unread: "대기 중: 오피스에서 {{name}}의 입력란이 비어 있는지 확인할 수 없습니다. 그곳에 다음 메시지가 전송된 후 입력됩니다.",
      unknown: "대기 중: 오피스에서 아직 {{name}}이(가) 무엇을 하는지 알 수 없습니다. 다음 단계 후에 입력됩니다.",
      paused: "대기 중: {{name}}에게 전달하는 기능이 꺼져 있습니다.",
      question: "대기 중: {{name}}의 화면에 질문이 열려 있습니다. 질문에 답하면 입력됩니다.",
      menu: "대기 중: {{name}}의 화면에 메뉴가 열려 있습니다. 메뉴가 닫히면 입력됩니다.",
      codexScreen: "대기 중: {{name}}의 화면에 프롬프트 대신 Codex 패널이 표시되어 있습니다. 프롬프트가 돌아오면 입력됩니다.",
      moment: "잠시 대기 중: 곧 {{name}}에게 입력됩니다.",
      working: "대기 중: 지금 {{name}}에서 작업이 진행 중입니다. 작업이 끝나면 입력됩니다.",
      unconfirmed: "아직 확인되지 않았습니다: 오피스에서 {{name}}에게 보낼 이 메시지를 보관 중이라고 알려 오지 않았습니다. 입력될 때까지 여기에 남아 있습니다.",
      notTaken: "확인되지 않음: {{name}}에게 입력했지만 받았다는 표시가 없습니다. 자동으로 다시 입력하지 않으며, 그래도 보내기를 누르면 한 번 더 입력합니다.",
      now: {
        title: "무엇을 기다리든 지금 이 메시지를 {{name}}에게 입력합니다. 입력란에 남아 있던 글은 먼저 메시지 입력란으로 옮깁니다.",
        done: "지금 이 메시지를 {{name}}에게 입력합니다.",
        doneKept: "{{name}}의 입력란을 비우고 기존 내용을 메시지 입력란으로 옮겼습니다. 지금 이 메시지를 {{name}}에게 입력합니다.",
        waitsKept: "{{name}}의 입력란을 비우고 기존 내용을 메시지 입력란으로 옮겼지만 이 메시지는 아직 대기 중입니다. 아래 줄에 이유가 있습니다.",
        typed: "이 메시지는 이미 {{name}}에게 입력되었습니다.",
        gone: "{{name}}이(가) 실행 중이 아니어서 이 메시지는 다음 시작을 기다립니다.",
        busy: "Cloud Office가 지금 {{name}}에게 입력하는 중입니다. 잠시 후 다시 시도하세요.",
        unread: "Cloud Office가 {{name}}의 입력란을 볼 수 없어 아무것도 입력하지 않았습니다. 이 메시지는 아직 대기 중입니다.",
        not: "이 메시지는 입력되지 않았습니다. {{name}}에게 보낼 이 메시지는 아직 대기 중입니다.",
        old: "Cloud Office가 이전 버전을 실행하고 있어 아직 메시지 한 개를 바로 보낼 수 없습니다. {{name}}에게 보낼 이 메시지는 아직 대기 중입니다.",
        oldTitle: "Cloud Office가 이전 버전을 실행하고 있어 아직 이 작업을 할 수 없습니다."
      },
      edit: {
        title: "이 메시지를 메시지 입력란으로 되가져와 고친 뒤 다시 보냅니다. 다시 보내기 전까지 {{name}}에게 전달되지 않습니다.",
        done: "되가져왔습니다. 내용이 메시지 입력란에 있습니다. 고쳐서 다시 보내세요. 다시 보내기 전까지 {{name}}에게 전달되지 않습니다.",
        old: "Cloud Office가 이전 버전을 실행하고 있어 아직 메시지를 되가져올 수 없습니다. {{name}}에게 보낼 이 메시지는 아직 대기 중입니다.",
        oldTitle: "Cloud Office가 이전 버전을 실행하고 있어 아직 메시지를 되가져올 수 없습니다."
      },
      cancel: {
        title: "이 메시지를 취소합니다. {{name}}에게 전달되지 않습니다.",
        done: "취소했습니다. 이 메시지는 {{name}}에게 전달되지 않습니다.",
        gone: "이 메시지는 더 이상 {{name}}을(를) 기다리지 않습니다.",
        typed: "이 메시지는 이미 {{name}}에게 입력되어 취소할 수 없습니다.",
        busy: "이 메시지는 지금 {{name}}에게 입력되는 중이라 취소하지 않았습니다.",
        not: "Cloud Office가 이 메시지를 취소하지 않았습니다. {{name}}에게 보낼 이 메시지는 아직 대기 중입니다.",
        old: "Cloud Office가 이전 버전을 실행하고 있어 아직 메시지를 취소할 수 없습니다. {{name}}에게 보낼 이 메시지는 아직 대기 중입니다.",
        oldTitle: "Cloud Office가 이전 버전을 실행하고 있어 아직 메시지를 취소할 수 없습니다.",
        local: "이 목록에서 뺐습니다. Cloud Office가 응답하기 전에 보내져서 {{name}}에게 전달될 수도 있습니다."
      },
      anyway: {
        button: "그래도 보내기",
        workingTitle: "작업 중인 {{name}}에게 지금 이 메시지 입력",
        againTitle: "이 메시지를 {{name}}에게 한 번 더 입력합니다. 먼저 터미널을 확인하세요. 이미 들어갔을 수 있습니다.",
        againDone: "지금 {{name}}에게 이 메시지를 다시 입력합니다.",
        workingDone: "작업 중인 {{name}}에게 지금 이 메시지를 입력합니다.",
        workingWaits: "{{name}}에게 보낼 이 메시지는 아직 대기 중입니다. 아래 줄에 이유가 있습니다.",
        busy: "입력란 비우는 중…",
        title: "{{name}}의 입력란을 비우고 기존 내용을 메시지 입력란으로 옮긴 다음 이 메시지 보내기",
        done: "{{name}}의 입력란을 비웠습니다. 기존 내용은 메시지 입력란에 있으며, 이 메시지가 다음에 입력됩니다.",
        doneWaits: "{{name}}의 입력란을 비웠지만 그 사이에 키가 입력되어 이 메시지는 대기합니다. 기존 내용은 메시지 입력란에 있습니다.",
        doneEmpty: "이제 {{name}}의 입력란이 비어 있으며, 이 메시지가 다음에 입력됩니다.",
        still: "{{name}}의 입력란에 아직 텍스트가 있어 이 메시지는 대기합니다.",
        stillKept: "{{name}}의 입력란에 아직 텍스트가 있어 이 메시지는 대기합니다. 기존 내용은 메시지 입력란에 있습니다.",
        gone: "{{name}}의 터미널이 실행 중이 아니어서 아무것도 비우지 않았습니다.",
        goneKept: "입력란을 비우는 동안 {{name}}의 터미널이 중지되었습니다. 기존 내용은 메시지 입력란에 있습니다.",
        not: "{{name}}의 입력란을 비우지 못해 이 메시지는 대기합니다.",
        notKept: "{{name}}의 입력란을 비우지 못해 이 메시지는 대기합니다. 기존 내용은 메시지 입력란에 있습니다."
      }
    },
    agent: {
      read: {
        inbox: "{{office}}에서 {{name}}의 받은 편지함을 읽는 중",
        tasks: "{{office}}에서 {{name}}의 작업을 읽는 중",
        temps: "{{office}}에서 임시 에이전트를 읽는 중",
        history: "{{office}}에서 {{name}}의 기록을 읽는 중",
        details: "{{office}}에서 {{name}}의 세부 정보를 읽는 중"
      },
      stale: {
        word: "이전 정보입니다.",
        inbox: "방금 {{name}}의 받은 편지함을 읽지 못했습니다. 이 목록은 {{time}} 기준입니다.",
        tasks: "방금 {{name}}의 작업을 읽지 못했습니다. 이 목록은 {{time}} 기준입니다.",
        temps: "방금 임시 에이전트를 읽지 못했습니다. 이 목록은 {{time}} 기준입니다.",
        history: "방금 {{name}}의 기록을 읽지 못했습니다. 이 내용은 {{time}} 기준입니다.",
        details: "방금 {{name}}의 세부 정보를 읽지 못했습니다. 이 정보는 {{time}} 기준입니다. {{office}}에서 응답할 때까지 여기서는 아무것도 변경할 수 없습니다."
      },
      none: {
        inbox: "{{office}}에서 {{name}}의 받은 편지함을 읽지 못했습니다.",
        tasks: "{{office}}에서 {{name}}의 작업을 읽지 못했습니다.",
        temps: "{{office}}에서 임시 에이전트를 읽지 못했습니다.",
        history: "{{office}}에서 {{name}}의 기록을 읽지 못했습니다.",
        details: "{{office}}에서 {{name}}의 세부 정보를 읽지 못했습니다."
      },
      readAgain: "다시 읽기",
      readOnly: "{{office}}에서 응답할 때까지 읽기 전용입니다.",
      ideOff: "{{office}}의 파일은 IDE에서 열리지 않습니다.",
      box: {
        paused: "다시 연결될 때까지 입력 일시 중지",
        offline: "이 컴퓨터가 오프라인 상태",
        hint: "{{office}}의 받은 편지함으로 전달됨",
        delivering: "전달 중",
        delivered: "{{office}}에 있는 {{name}}의 받은 편지함으로 전달했습니다.",
        notDelivered: {
          word: "전달되지 않았습니다.",
          unreachable: "{{office}}에 연결할 수 없습니다. 메시지는 입력란에 그대로 있습니다.",
          refused: "{{office}}에서 메시지를 받지 않았습니다. 메시지는 입력란에 그대로 있습니다."
        },
        unconfirmed: {
          word: "확인되지 않았습니다.",
          text: "{{office}}에서 제때 응답하지 않았습니다. 메시지가 도착했을 수 있으니 다시 보내지 마세요. 입력될 때까지 위 목록에 남아 있습니다."
        },
        notSteered: {
          word: "방향 지시를 전달하지 못했습니다.",
          text: "{{office}}에서 받지 않았습니다. 메시지는 입력란에 그대로 있습니다."
        },
        why: {
          starting: "{{office}}을(를) 시작하는 중입니다. 준비되면 보내세요.",
          link: "{{office}}에 연결되어 있지 않습니다. 에이전트 목록의 해당 제목에 이유가 표시됩니다.",
          signIn: "먼저 {{office}}에서 {{engine}}에 로그인하세요.",
          agentStopped: "{{name}}이(가) 중지되어 있습니다. 에이전트 목록에서 시작하세요.",
          agentStarting: "{{name}}을(를) 시작하는 중입니다. 준비되면 보내세요."
        }
      },
      tooOld: "이 작업을 하려면 {{office}}을(를) 업데이트해야 합니다.",
      notRunning: "{{name}}이(가) 실행 중이 아닙니다.",
      compactHeld: "{{name}}이(가) 작업 중이라 압축하지 않았습니다. 한가할 때 다시 시도하세요.",
      compactFailed: "{{name}}을(를) 압축하지 못했습니다. 다시 시도하세요."
    },
    teamInactive: "지금 팀이 활성 상태가 아니어서 팀의 Cloud Office를 사용할 수 없습니다. 팀 관리자에게 문의하세요.",
    none: {
      line: "아직 Cloud Office가 없습니다."
    },
    open: {
      button: "Cloud Office 열기",
      short: "열기",
      line: "Cloud Office가 실행 중입니다. 열어서 에이전트를 확인하세요.",
      failed: {
        noDevice: "현재 계정이 이 컴퓨터의 요청을 받지 않습니다. 이 컴퓨터를 승인한 다음 다시 시도하세요.",
        noAccess: "이 계정에는 현재 Cloud Office가 없습니다.",
        other: "Cloud Office를 열 수 없습니다. 잠시 후 다시 시도하세요."
      }
    },
    "export": {
      head: "{{day}} 내보내기",
      what: "약 {{size}}. 오피스의 에이전트와 메모리, 프로젝트가 .tar 파일 하나에 담겨 있습니다.",
      left: "로그인 정보와 저장된 키는 포함되지 않습니다. 오피스와 이 내보내기 파일은 {{deleted}}에 삭제됩니다.",
      download: "다운로드",
      fileName: "Cloud Office {{day}}.tar",
      progress: "약 {{size}} 중 {{done}}",
      saved: "{{folder}}에 {{file}} 파일로 저장했습니다.",
      savedChip: "저장됨",
      failed: {
        word: "내보내기를 다운로드할 수 없습니다.",
        noAnswer: "서버가 응답하지 않았습니다. 아무것도 저장되지 않았습니다.",
        stopped: "다운로드가 끝나기 전에 중지되었습니다. 지금까지 저장된 부분은 삭제했습니다."
      },
      altered: {
        word: "이 내보내기 파일이 검증을 통과하지 못했습니다.",
        text: "받은 파일이 {{day}}에 저장된 파일과 달라서 보관하지 않았습니다.",
        ifSame: "같은 메시지가 다시 나오면 support@harnessmd.com으로 문의하세요."
      },
      space: {
        word: "공간이 부족합니다.",
        darwin: "저장하려면 이 Mac에 약 {{size}}의 여유 공간이 필요합니다.",
        other: "저장하려면 이 컴퓨터에 약 {{size}}의 여유 공간이 필요합니다."
      },
      none: {
        head: "다운로드할 내보내기 파일이 없습니다.",
        text: "Cloud Office가 중지되기 전에 완료된 내보내기가 없습니다."
      },
      writeToUs: "support@harnessmd.com으로 문의하세요."
    },
    settings: {
      licenceStopped: "{{stopped}}에 중지되었습니다. Pro를 갱신하지 않으면 {{deleted}}에 삭제됩니다.",
      officeStopped: "{{stopped}}에 중지되었습니다. Cloud Office를 다시 추가하지 않으면 {{deleted}}에 삭제됩니다.",
      licenceDeleted: "{{deleted}}에 삭제되었습니다.",
      chip: {
        stopped: "중지됨",
        deleted: "삭제됨"
      }
    },
    size: {
      title: "크기",
      intro: "Cloud Office 머신의 사양입니다. 영원히 실행됩니다.",
      cpu: "CPU",
      memory: "메모리",
      disk: "디스크",
      cpuValue_one: "vCPU 1개",
      cpuValue_other: "vCPU {{count}}개",
      gb: "{{count}} GB",
      diskNote: "디스크는 늘릴 수만 있습니다. 줄일 수 없습니다.",
      smaller: "현재보다 작음",
      cost: "Fly 요금 기준 월 약 {{cost}}",
      costWhy: "{{date}}에 확인한 Fly 공개 요금을 바탕으로 한 추정치입니다.",
      fits: "에이전트 수에는 정해진 한도가 없습니다. 크기가 클수록 더 많이 실행됩니다.",
      now: "현재: {{cpu}}, 메모리 {{memory}}, 디스크 {{disk}}.",
      button: "크기 변경",
      confirm: {
        title: "Cloud Office 크기를 변경하시겠습니까?",
        fromTo: "{{from}}에서 {{to}}(으)로 변경합니다.",
        restartTitle: "다시 시작됩니다.",
        restart: "CPU나 메모리를 변경하기 위해 Cloud Office가 다시 시작됩니다. 몇 초 정도 걸리며, 다시 켜지면 에이전트도 돌아옵니다.",
        growRestartTitle: "다시 시작될 수 있습니다.",
        growRestart: "디스크를 늘리기 위해 Fly가 Cloud Office를 다시 시작하는 경우가 있습니다. 몇 초 정도 걸리며, 다시 켜지면 에이전트도 돌아옵니다.",
        growTitle: "디스크는 늘릴 수만 있습니다.",
        grow: "이후에는 디스크를 {{disk}}보다 작게 줄일 수 없습니다."
      },
      busy: "Cloud Office를 다시 시작하는 중입니다. 몇 초 후에 돌아옵니다.",
      busyDisk: "Cloud Office의 디스크를 늘리는 중입니다. 몇 초 동안 다시 시작될 수 있습니다.",
      chip: "크기 변경 중",
      doneTitle: "크기를 변경했습니다.",
      done: "이제 Cloud Office의 사양은 {{cpu}}, 메모리 {{memory}}, 디스크 {{disk}}입니다.",
      refused: {
        title: "크기를 변경하지 않았습니다.",
        busy: "Cloud Office에서 다른 변경 작업이 진행 중입니다. 변경된 것은 없습니다. 1분 후 다시 시도하세요.",
        tooSmall: "디스크를 현재 크기인 {{disk}}보다 작게 줄일 수 없습니다. 변경된 것은 없습니다.",
        off: "크기 변경이 꺼져 있습니다. Cloud Office는 그대로입니다.",
        fly: "Fly에서 변경을 거부했습니다. Cloud Office는 그대로입니다. 다시 시도하세요.",
        failedTitle: "크기 변경이 끝나지 않았습니다.",
        failed: "크기 변경이 끝나지 않았거나, 앱이 결과를 전달받지 못했습니다. Cloud Office는 그대로이거나 새 디스크만 적용되었을 수 있습니다. '현재' 옆의 크기를 확인한 다음 다시 시도하세요."
      },
      costList: "월 {{cost}}",
      nowUnread: "방금 크기를 읽지 못했습니다.",
      notOffered: "여기서는 Cloud Office의 크기를 변경할 수 없습니다.",
      notRead: "방금 크기를 읽지 못했습니다. Cloud Office는 그대로입니다."
    },
    enable: {
      title: "Cloud Office",
      menu: "Cloud Office 보기",
      fact: {
        what: "자체 오케스트레이터가 있는, 클라우드 속 나만의 컴퓨터입니다. 이 노트북을 닫아도 그곳의 에이전트는 계속 작업합니다.",
        limit: "오케스트레이터를 포함해 머신이 감당하는 만큼 에이전트를 실행합니다. CPU, 메모리, 디스크 중 하나가 거의 가득 차면 여유가 생길 때까지 새 에이전트는 시작할 수 없습니다. 에이전트를 중지하거나 제거하거나, 그곳의 파일을 지우세요.",
        sleep: "밤낮없이 항상 켜져 있습니다.",
        samePrice: "얼마나 일하든 가격은 같습니다.",
        plan: "에이전트는 본인의 Claude 또는 ChatGPT 요금제를 사용합니다. Cloud Office에서 한 번만 로그인하면 됩니다.",
        data: "그곳의 코드와 메모는 모두 본인 소유입니다.",
        dataCopy: "매일 사본이 저장되며 언제든 다운로드할 수 있습니다."
      },
      price: "{{days}}일 이용, Pro 요금에 추가",
      once: "1회 결제입니다. 자동으로 갱신되지 않습니다.",
      free: "Cloud Office는 Pro가 포함된 Max 요금제에 들어 있습니다.",
      notOpen: "Cloud Office는 아직 모든 Pro 계정에 열려 있지 않습니다. 계정별로 하나씩 켜고 있습니다.",
      addOnNeeded: "Cloud Office는 Pro가 포함된 Max 요금제에 들어 있습니다. 웹사이트에서 Max를 구매한 뒤 여기서 설정하세요.",
      button: {
        addOn: "Max 받기",
        notNow: "지금 안 함",
        seePro: "Pro 보기",
        tryAgain: "다시 시도",
        close: "닫기",
        create: "Cloud Office 만들기",
        hide: "숨기기",
        later: "나중에",
        signIn: "다음: 로그인",
        tryNow: "지금 시도",
        settingUp: "설정 중",
        connect: "이 컴퓨터 연결"
      },
      paid: {
        word: "감사합니다.",
        text: "Cloud Office를 설정하고 있습니다. 먼저 한 가지를 선택하세요."
      },
      starting: {
        word: "설정 중입니다.",
        text: "지금 Cloud Office를 설정하고 있습니다. 1분 정도 걸립니다. 이 창은 닫아도 됩니다."
      },
      slow: {
        word: "평소보다 오래 걸리고 있습니다.",
        text: "보통 1분 정도 걸립니다. 계속 시도하고 있습니다. 기다리거나, 이 창을 닫거나, 다시 시도할 수 있습니다."
      },
      retrying: {
        word: "처리되지 않았습니다.",
        text: "설정 요청이 실패했습니다. 30초마다 다시 요청합니다. 기다리거나, 이 창을 닫거나, 지금 다시 시도할 수 있습니다."
      },
      stillStarting: {
        word: "아직 시작하는 중입니다.",
        reserve: "컴퓨터 예약이 평소보다 오래 걸리고 있습니다. 30초마다 자동으로 다시 시도하며, 준비되면 여기에서 알려 드립니다.",
        start: "컴퓨터는 예약되었고 시작하는 데 평소보다 오래 걸리고 있습니다. 30초마다 자동으로 다시 시도하며, 준비되면 여기에서 알려 드립니다."
      },
      engine: {
        label: "오케스트레이터가 사용할 엔진 선택",
        hint: "오케스트레이터는 Cloud Office를 운영합니다. 그곳에서 로그인한 요금제를 사용합니다.",
        once: "한 번만 설정합니다. Cloud Office를 만들기 전까지는 변경할 수 있습니다.",
        choose: "선택",
        chosen: "선택됨",
        footNone: "먼저 엔진을 선택하세요."
      },
      step: {
        reserve: "컴퓨터 예약 중",
        start: "시작하는 중",
        michael: "오케스트레이터 시작 중"
      },
      create: {
        foot: "1분 정도 걸립니다. 이 창은 닫아도 됩니다."
      },
      ready: {
        word: "Cloud Office가 준비되었습니다.",
        text: "오케스트레이터가 준비되었습니다. 이제 에이전트가 시작할 수 있도록 그곳에서 {{engine}}에 로그인하세요."
      },
      notCreated: {
        word: "아직 만들어지지 않았습니다.",
        text: "지금은 컴퓨터를 예약하지 못했습니다. 계속 시도하며, 준비되면 여기에서 알려 드립니다.",
        textTerm: "지금은 컴퓨터를 예약하지 못했습니다. 계속 시도하며, 준비되면 여기에서 알려 드립니다. {{days}}일 기간은 준비된 시점부터 시작됩니다.",
        textStart: "컴퓨터는 예약되었지만 제시간에 시작되지 않았습니다. 지금 시도를 누르면 준비되었을 때 여기에서 알려 드립니다.",
        textStartTerm: "컴퓨터는 예약되었지만 제시간에 시작되지 않았습니다. 지금 시도를 누르면 준비되었을 때 여기에서 알려 드립니다. {{days}}일 기간은 준비된 시점부터 시작됩니다."
      },
      offline: {
        word: "오프라인입니다.",
        text: "이 컴퓨터가 오프라인 상태입니다. 다시 온라인이 되면 Cloud Office를 추가하세요."
      },
      chip: {
        settingUp: "설정 중"
      },
      settingUpLine: "Cloud Office를 처음 시작하는 중입니다. 1분 정도 걸립니다.",
      problem: {
        failed: {
          word: "아직 만들어지지 않았습니다.",
          text: "저희 쪽 문제로 중단되었으며, 담당자가 직접 해결해야 합니다. 나중에 여기에서 다시 확인하세요."
        },
        noDevice: {
          word: "먼저 이 컴퓨터를 연결하세요.",
          text: "현재 계정이 이 컴퓨터의 요청을 받지 않아 이 컴퓨터에서 Cloud Office를 설정할 수 없습니다. 설정의 연결에서 이 컴퓨터를 연결하세요."
        },
        removed: {
          word: "제거되었습니다.",
          text: "이 Cloud Office는 제거되어 더 이상 실행되지 않습니다."
        },
        stopped: {
          word: "중지되었습니다."
        },
        rate_limited: {
          word: "시도 횟수가 너무 많습니다.",
          text: "잠시 기다린 다음 다시 시도하세요."
        },
        server_error: {
          word: "아직 만들어지지 않았습니다.",
          text: "서버에 문제가 발생했습니다. 잠시 후 다시 시도하세요."
        },
        invalid_body: {
          word: "만들어지지 않았습니다.",
          text: "서버가 이 설정을 받아들이지 않아 다시 시도해도 같은 결과가 나옵니다. 선택한 엔진을 아직 지원하지 않을 가능성이 큽니다. 다른 엔진을 선택하거나 업데이트를 기다려 주세요."
        },
        upstream_unavailable: {
          word: "켜져 있지 않습니다.",
          text: "지금은 Cloud Office가 켜져 있지 않습니다. 나중에 다시 시도하세요."
        },
        not_available: {
          word: "이 버전에서는 사용할 수 없습니다.",
          text: "이 버전의 Munder Difflin은 Cloud Office에 연결할 수 없습니다."
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Sandbox Office 접기",
      show: "Sandbox Office 표시",
      elsewhere: "이 Mac에서 실행 중인 다른 Munder Difflin에서 Sandbox Office가 열려 있습니다. 한 번에 한 곳에서만 열 수 있습니다.",
      down: {
        tooOld: "Sandbox Office는 다른 버전의 Munder Difflin으로 설정되어 이 버전에서는 연결할 수 없습니다. 그곳의 작업 내용은 보존됩니다.",
        signedOut: "Sandbox Office가 이 앱의 키를 받아들이지 않아 앱에서 연결할 수 없습니다. 그곳의 작업 내용은 보존됩니다."
      },
      line: {
        connecting: "Sandbox Office에 연결하는 중입니다.",
        down: "Sandbox Office에 연결할 수 없습니다."
      },
      signin: {
        where: "Sandbox Office에서",
        claude: {
          footer: "코드는 Sandbox Office의 Claude Code로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
          done: "Sandbox Office에서 Claude Code에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
          notSent: "코드가 Sandbox Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요."
        },
        codex: {
          done: "Sandbox Office에서 Codex에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
          footer: "코드는 Sandbox Office의 Codex로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
          notSent: "코드가 Sandbox Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요."
        },
        antigravity: {
          footer: "코드는 Sandbox Office의 Antigravity로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
          done: "Sandbox Office에서 Antigravity에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
          notSent: "코드가 Sandbox Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요."
        },
        grok: {
          footer: "코드는 Sandbox Office의 Grok으로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
          done: "Sandbox Office에서 Grok에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
          notSent: "코드가 Sandbox Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요."
        },
        opencode: {
          footer: "코드는 Sandbox Office의 OpenCode로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
          done: "Sandbox Office에서 OpenCode에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
          notSent: "코드가 Sandbox Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요."
        },
        dropped: {
          text: "Sandbox Office와의 연결이 끊겼습니다. 처음부터 다시 시작하세요."
        }
      }
    },
    fold: "Cloud Office 접기",
    show: "Cloud Office 표시",
    state: {
      awake: "연결됨",
      asleep: "절전 중",
      waking: "깨우는 중",
      connecting: "연결 중",
      reconnecting: "다시 연결 중",
      offline: "오프라인",
      down: "연결 안 됨",
      recovering: "복구 중",
      elsewhere: "다른 곳에서 열림",
      off: "꺼짐"
    },
    usageNoLimit: "{{running}}명 실행 중",
    elsewhere: "Cloud Office가 다른 컴퓨터의 Munder Difflin에서 열려 있습니다. 한 번에 한 곳에서만 열 수 있습니다.",
    useHere: "여기서 사용",
    down: {
      tooOld: "이 앱은 Cloud Office에 비해 너무 오래된 버전입니다. Munder Difflin을 업데이트하세요.",
      signedOut: "Cloud Office가 이 컴퓨터의 키를 받아들이지 않았습니다."
    },
    line: {
      behind: "이전 버전 실행 중: 일부 기능은 아직 작동하지 않습니다.",
      behindTitle: "Cloud Office가 이 앱보다 이전 버전을 실행하고 있어, 저희가 업데이트하기 전까지는 이 앱의 일부 기능이 그곳에서 작동하지 않습니다. 따로 하실 일은 없습니다.",
      connecting: "Cloud Office에 연결하는 중입니다.",
      asleep: "{{time}}부터 절전 중입니다. 여기서 에이전트를 열면 깨어납니다.",
      asleepNoTime: "절전 중입니다. 여기서 에이전트를 열면 깨어납니다.",
      waking: "깨우는 중입니다. 몇 초 정도 걸립니다. 에이전트는 멈췄던 곳부터 이어서 작업합니다.",
      reconnecting: "연결이 끊겼습니다. {{n}}초 후 다시 시도합니다. 다시 연결될 때까지 입력이 일시 중지됩니다.",
      reconnectingNoTime: "연결이 끊겼습니다. 다시 시도하는 중입니다. 다시 연결될 때까지 입력이 일시 중지됩니다.",
      offline: "이 컴퓨터가 오프라인 상태입니다. {{office}}은(는) 자체 머신에서 실행되므로 이 앱 없이도 계속 작동합니다. {{time}} 기준으로 표시됩니다.",
      offlineNoTime: "이 컴퓨터가 오프라인 상태입니다. {{office}}은(는) 자체 머신에서 실행되므로 이 앱 없이도 계속 작동합니다.",
      down: "Cloud Office에 연결할 수 없습니다. Cloud Office는 자체 머신에서 실행되므로 이 앱 없이도 계속 작동합니다.",
      recovering: "Cloud Office를 새 머신으로 옮기는 중입니다. 약 {{n}}분 걸립니다.",
      recoveringNoTime: "Cloud Office를 새 머신으로 옮기는 중입니다.",
      off: "이 계정에서는 Cloud Office가 꺼져 있습니다.",
      stopped: "저희가 Cloud Office를 중지했습니다. 저희가 다시 시작할 때까지 중지된 상태로 유지됩니다."
    },
    empty: {
      title: "아직 에이전트가 없습니다.",
      body: "에이전트를 추가해 이 오피스에서 작업을 시작하세요."
    },
    strip: {
      lead: "{{engines}} 중 하나에 로그인하세요. 하나만 있어도 계속할 수 있습니다.",
      signInWord: "로그인",
      optional: "선택 사항",
      signin: "로그인 필요"
    },
    cap: {
      title: "{{name}}의 토큰 상한",
      where: "{{office}}에서",
      lead: "{{name}}이(가) 이만큼의 토큰을 사용하면 중지되며, 해당 행에 그 사실이 표시됩니다. 상한을 올리고 다시 시작할 수 있습니다.",
      field: "토큰 상한",
      unit: "토큰",
      placeholder: "상한 없음",
      none: "상한이 없습니다. {{name}}은(는) 토큰 사용량 때문에 중지되지 않습니다.",
      set: "{{name}}은(는) 토큰을 {{cap}}개 사용하면 중지됩니다.",
      used: "지금까지 사용량: 토큰 {{used}}개.",
      clear: "상한을 없애려면 입력란을 비우세요.",
      save: "저장",
      invalid: "토큰 수를 1부터 100억 사이의 정수로 입력하거나, 상한을 두지 않으려면 입력란을 비우세요.",
      notSaved: "상한을 저장하지 않았습니다. {{office}}이(가) 연결되어 있지 않습니다. 아무것도 변경되지 않았습니다.",
      under: {
        word: "{{name}}은(는) 이미 이보다 많이 사용했습니다.",
        body: "저장하면 {{name}}이(가) 중지됩니다. 계속 작업하게 하려면 상한을 {{used}}보다 높게 설정하세요.",
        save: "저장하고 {{name}} 중지"
      }
    },
    row: {
      neverStarted: "여기서 시작한 적 없음",
      modelRefused: {
        line: "{{model}}은(는) Cloud Office에 로그인된 요금제에서 사용할 수 없습니다. 기본값인 {{default}}을(를) 사용할까요?",
        use: "사용"
      },
      retired: "노트북에서 은퇴함",
      retiredCloud: "Cloud Office에서 은퇴함",
      remove: "제거",
      stopped: "중지됨",
      starting: "시작 중",
      asleep: "절전 중",
      failed: "시작 실패",
      memoryTip: "{{office}}의 메모리가 부족해 지금은 {{name}}을(를) 시작할 수 없습니다. 그곳의 에이전트를 중지하거나 제거한 다음 다시 시도하거나, 나중에 다시 시도하세요.",
      memoryWait: "{{office}}의 메모리가 부족해 {{name}}을(를) 아직 시작하지 않았습니다. 여유가 생기면 저절로 시작합니다. 지금 여유를 만들려면 그곳의 에이전트를 중지하거나 제거하세요.",
      cpuTip: "{{office}}의 CPU가 거의 다 쓰이고 있어 지금은 {{name}}을(를) 시작할 수 없습니다. 그곳의 에이전트를 중지하거나 제거한 다음 다시 시도하거나, 나중에 다시 시도하세요.",
      cpuWait: "{{office}}의 CPU가 거의 다 쓰이고 있어 {{name}}을(를) 아직 시작하지 않았습니다. 여유가 생기면 저절로 시작합니다. 지금 여유를 만들려면 그곳의 에이전트를 중지하거나 제거하세요.",
      diskTip: "{{office}}의 디스크가 거의 가득 차 지금은 {{name}}을(를) 시작할 수 없습니다. 그곳의 파일을 지운 다음 다시 시도하세요.",
      diskWait: "{{office}}의 디스크가 거의 가득 차 {{name}}을(를) 아직 시작하지 않았습니다. 여유가 생기면 저절로 시작합니다. 지금 여유를 만들려면 그곳의 파일을 지우세요.",
      fullTip: "{{office}}에 지금 에이전트를 더 실행할 여유가 없어 {{name}}을(를) 시작할 수 없습니다. 그곳의 에이전트를 중지하거나 제거한 다음 다시 시도하거나, 나중에 다시 시도하세요.",
      signInFirst: "먼저 {{engine}}에 로그인하세요",
      needsYou: "{{name}}이(가) 답변을 기다리고 있습니다. 열어서 터미널에서 답하세요.",
      needsYouOpen: "{{name}}이(가) 터미널에서 답변을 기다리고 있습니다.",
      heldBySchedule: "{{name}}을(를) 중지했으므로 일정에 따라 시작되지 않습니다. 일정에서 보낸 메일은 다시 시작할 때까지 받은 편지함에 보관됩니다.",
      menu: {
        more: "{{name}} 더 보기",
        open: "열기",
        stop: "중지",
        cap: "토큰 상한",
        noCap: "상한 없음"
      },
      cap: {
        agent: "{{name}}이(가) 토큰 상한 {{cap}} 중 {{used}}을(를) 사용해 중지되었습니다. 상한을 그보다 높인 다음 시작하세요.",
        agentRefused: "시작되지 않았습니다. {{name}}이(가) 아직 토큰 상한을 넘은 상태입니다(사용량 {{used}}, 상한 {{cap}}). 먼저 상한을 그보다 높이세요.",
        strip: "토큰 상한 도달",
        button: "상한 변경",
        line: "토큰 {{cap}} 중 {{used}} 사용"
      },
      stop: {
        title: "{{office}}에서 {{name}}을(를) 중지하시겠습니까?",
        body: "{{office}}에 있는 {{name}}만 중지됩니다. 진행 중인 단계는 중단됩니다. 메모리, 파일, 대화는 다시 시작할 때를 위해 보존됩니다.",
        confirm: "{{name}} 중지",
        failed: "{{name}}을(를) 중지할 수 없습니다. 메뉴에서 다시 시도하세요."
      }
    },
    button: {
      start: "시작",
      wake: "깨우기",
      tryAgain: "다시 시도",
      writeToUs: "이메일 복사"
    },
    signin: {
      title: {
        antigravity: "Antigravity 로그인",
        grok: "Grok 로그인",
        opencode: "OpenCode 로그인",
        claude: "Claude Code 로그인",
        codex: "Codex 로그인"
      },
      where: {
        cloud: "Cloud Office에서"
      },
      starting: "로그인을 시작하는 중입니다.",
      looking: "{{engine}}에 이미 로그인되어 있는지 확인하는 중입니다.",
      claude: {
        introShort: "본인의 Claude 요금제로 로그인하세요.",
        intro: "본인의 Claude 요금제로 로그인하세요. 브라우저에서 Claude 로그인 페이지가 열립니다.",
        step1: "로그인 페이지를 열고 승인하세요.",
        step2: "표시되는 코드를 복사해 여기에 붙여 넣으세요.",
        step1Address: "브라우저에서 이 주소를 열고 승인하세요.",
        step2Paste: "페이지에 표시되는 코드를 복사해 여기에 붙여 넣으세요.",
        step2Device: "해당 페이지에 이 코드를 입력하세요.",
        waitingPage: "페이지에서 완료하기를 기다리는 중입니다.",
        codeLabel: "코드",
        footer: "코드는 Cloud Office의 Claude Code로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
        notSent: "코드가 Cloud Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요.",
        done: "Cloud Office에서 Claude Code에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
        failed: "코드가 올바르지 않거나 만료되었습니다. 새 코드를 받으려면 처음부터 다시 시작하세요.",
        expired: "코드가 만료되었습니다. 새 코드를 받으려면 처음부터 다시 시작하세요."
      },
      codex: {
        introShort: "본인의 ChatGPT 요금제로 로그인하세요.",
        intro: "본인의 ChatGPT 요금제로 로그인하세요.",
        step1: "로그인 페이지를 여세요.",
        step2: "그곳에 이 코드를 입력하세요:",
        waiting: "로그인 페이지에서 완료하기를 기다리는 중입니다.",
        step1Address: "브라우저에서 이 주소를 열고 로그인하세요.",
        step2Paste: "페이지에 표시되는 코드를 복사해 여기에 붙여 넣으세요.",
        step2Device: "해당 페이지에 이 코드를 입력하세요.",
        waitingPage: "페이지에서 완료하기를 기다리는 중입니다.",
        codeLabel: "코드",
        footer: "코드는 Cloud Office의 Codex로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
        notSent: "코드가 Cloud Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요.",
        done: "Cloud Office에서 Codex에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
        failed: "코드가 올바르지 않거나 만료되었습니다. 새 코드를 받으려면 처음부터 다시 시작하세요.",
        expired: "코드가 만료되었습니다. 새 코드를 받으려면 처음부터 다시 시작하세요."
      },
      antigravity: {
        introShort: "본인의 Google 계정으로 로그인하세요.",
        intro: "본인의 Google 계정으로 로그인하세요.",
        step1Address: "브라우저에서 이 주소를 열고 승인하세요.",
        step2Paste: "페이지에 표시되는 코드를 복사해 여기에 붙여 넣으세요.",
        step2Device: "해당 페이지에 이 코드를 입력하세요.",
        waitingPage: "페이지에서 완료하기를 기다리는 중입니다.",
        codeLabel: "코드",
        footer: "코드는 Cloud Office의 Antigravity로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
        notSent: "코드가 Cloud Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요.",
        done: "Cloud Office에서 Antigravity에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
        failed: "코드가 올바르지 않거나 만료되었습니다. 새 코드를 받으려면 처음부터 다시 시작하세요.",
        expired: "코드가 만료되었습니다. 새 코드를 받으려면 처음부터 다시 시작하세요.",
        method: {
          google: "Google 계정",
          cloud: "Google Cloud 프로젝트",
          text: "Antigravity가 로그인 방법을 묻고 있습니다. 본인의 Google 계정이나 업무에 쓰는 Google Cloud 프로젝트를 고르세요. 터미널에는 Antigravity 자체 메뉴가 표시됩니다."
        },
        terms: {
          intro: "Antigravity가 시작하기 전에 약관을 읽어 달라고 합니다. 아래 문구는 Antigravity의 원문입니다.",
          textLabel: "Antigravity 약관",
          link: {
            terms: "서비스 약관",
            privacy: "개인정보처리방침",
            cloudTerms: "Google Cloud 약관"
          },
          boxNote: "선택 사항입니다. 동의하지 않으려면 체크하지 마세요.",
          footer: "선택은 Antigravity로 바로 전달됩니다. 대신 체크하는 일은 없습니다.",
          notSent: "선택이 Antigravity에 전달되지 않았습니다. 계속을 눌러 다시 보내세요.",
          finishing: "Antigravity가 설정을 마치는 중"
        }
      },
      grok: {
        introShort: "본인의 Grok 요금제로 로그인하세요.",
        intro: "본인의 Grok 요금제로 로그인하세요.",
        step1Address: "브라우저에서 이 주소를 열고 로그인하세요.",
        step2Paste: "페이지에 표시되는 코드를 복사해 여기에 붙여 넣으세요.",
        step2Device: "해당 페이지에 이 코드를 입력하세요.",
        waitingPage: "페이지에서 완료하기를 기다리는 중입니다.",
        codeLabel: "코드",
        footer: "코드는 Cloud Office의 Grok으로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
        notSent: "코드가 Cloud Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요.",
        done: "Cloud Office에서 Grok에 로그인되었습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
        failed: "코드가 올바르지 않거나 만료되었습니다. 새 코드를 받으려면 처음부터 다시 시작하세요.",
        expired: "코드가 만료되었습니다. 새 코드를 받으려면 처음부터 다시 시작하세요."
      },
      opencode: {
        introShort: "OpenCode에서 사용하는 제공업체에 로그인하세요.",
        intro: "OpenCode에서 사용하는 제공업체에 로그인하세요.",
        step1Address: "브라우저에서 이 주소를 열고 로그인하세요.",
        step2Paste: "페이지에 표시되는 코드를 복사해 여기에 붙여 넣으세요.",
        step2Device: "해당 페이지에 이 코드를 입력하세요.",
        waitingPage: "페이지에서 완료하기를 기다리는 중입니다.",
        codeLabel: "코드",
        footer: "코드는 Cloud Office의 OpenCode로 바로 전송됩니다. 저희는 코드를 저장하지 않습니다.",
        notSent: "코드가 Cloud Office에 전달되지 않았습니다. 다시 보내려면 계속을 누르세요.",
        done: "Cloud Office에서 OpenCode에 로그인했습니다. 이제 여기서 에이전트를 시작할 수 있습니다.",
        failed: "코드가 맞지 않거나 시간이 초과되었습니다. 새 코드를 받으려면 다시 시작하세요.",
        expired: "코드의 시간이 초과되었습니다. 새 코드를 받으려면 다시 시작하세요."
      },
      code: {
        placeholder: "코드 붙여넣기",
        waiting: "코드를 기다리는 중입니다.",
        noHash: "코드 전체를 복사하세요. 중간에 #이 있습니다.",
        checking: "코드를 확인하는 중입니다."
      },
      done: {
        word: "로그인됨"
      },
      failed: {
        word: "로그인 안 됨"
      },
      fallback: {
        textAddress: "Munder Difflin이 로그인 주소를 읽지 못했습니다. 아래 터미널에 주소가 보이면 https로 시작합니다. 전체를 복사해 브라우저에서 여세요. 보이지 않으면 '다시 시작'을 누르세요.",
        textSetup: "Antigravity가 설정 중에 한 가지를 더 묻습니다. 아래 터미널에서 답하세요.",
        textSetAside: "Munder Difflin은 이 로그인이 제공한 주소를 확인할 수 없어서 표시하지 않습니다. 그 주소가 어디로 연결되는지 아는 경우에만 아래 터미널에서 마무리하세요.",
        word: "터미널에서 마무리",
        text: "로그인 페이지 주소를 읽지 못했습니다. 아래 터미널에서 마무리하세요.",
        notOpened: "Munder Difflin이 이 로그인 페이지를 열지 않았습니다. 아래 터미널에서 마무리하세요."
      },
      terminal: {
        footer: "{{engine}} 자체 로그인입니다. 입력한 내용은 그대로 전달됩니다.",
        label: "터미널"
      },
      dropped: {
        word: "연결 끊김",
        text: "Cloud Office와의 연결이 끊겼습니다. 다시 시작하세요."
      },
      offline: {
        word: "오프라인",
        text: "이 컴퓨터가 오프라인 상태입니다. 다시 온라인이 되면 로그인하세요."
      },
      asleep: {
        word: "절전 중",
        text: "Cloud Office가 절전 중입니다. 로그인하면 깨어납니다."
      },
      secret: {
        show: "표시",
        hide: "숨기기"
      },
      again: {
        signOut: "로그아웃하려면 설정의 Cloud Office로 이동하세요.",
        button: "다시 로그인"
      },
      engines: {
        forNowList: "현재 {{office}}에서는 {{engines}}을(를) 사용할 수 있으며 앞으로 더 추가됩니다.",
        forNow: "현재 {{office}}에서는 Claude Code와 Codex를 사용할 수 있으며 앞으로 더 추가됩니다."
      },
      address: {
        label: "로그인 주소",
        open: "브라우저에서 열기"
      },
      open: {
        refused: {
          word: "열리지 않음",
          text: "Munder Difflin이 이 페이지를 열지 않았습니다. 주소를 복사해 브라우저에서 여세요."
        }
      },
      unknownSite: {
        word: "이 주소를 확인하세요",
        text: "Munder Difflin은 이 주소가 연결되는 사이트({{host}})를 알지 못하므로 열지 않습니다. 아는 사이트라면 주소를 복사해 브라우저에서 여세요.",
        step1: "이 주소를 복사해 브라우저에서 여세요."
      },
      button: {
        signIn: "로그인",
        open: "로그인 페이지 열기",
        openAgain: "다시 열기",
        "continue": "계속",
        checking: "확인 중",
        done: "완료",
        startAgain: "다시 시작",
        terminal: "터미널 열기",
        back: "패널로 돌아가기",
        wake: "깨우고 로그인",
        notNow: "나중에",
        close: "닫기",
        copy: "복사",
        copied: "복사됨"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Sandbox Office가 설정되었습니다",
      sub: {
        one: "남은 일이 하나 있습니다",
        none: "남은 일이 없습니다",
        noCount: "남은 일"
      },
      engines: {
        notKnown: "{{office}}에서 이 엔진들의 로그인 여부를 아직 알려 주지 않았습니다. 자동으로 채워집니다.",
        notKnownOne: "{{office}}에서 {{engine}} 로그인 여부를 아직 알려 주지 않았습니다. 자동으로 채워집니다."
      },
      step: {
        signIn: "Claude Code 또는 Codex에 로그인"
      },
      oneIsEnough: "하나만 있어도 계속할 수 있습니다. 다른 엔진을 쓰는 에이전트가 필요할 때 그 엔진에 로그인하세요.",
      first: {
        title: "{{name}}은(는) 자동으로 시작됩니다",
        waits: "이 오피스의 첫 에이전트인 {{name}}은(는) {{engine}}에서 실행됩니다. {{engine}}에 로그인하면 자동으로 시작됩니다.",
        starting: "{{engine}}에 로그인했습니다. {{name}}을(를) 시작하는 중입니다.",
        signedIn: "{{engine}}에 로그인했습니다. {{name}}이(가) 자동으로 시작되지 않으면 에이전트 목록에서 시작하세요.",
        running: "{{name}}이(가) 실행 중입니다. 에이전트 목록에서 여세요.",
        notRunning: {
          title: "{{name}}이(가) 실행 중이 아닙니다",
          text: "에이전트 목록의 해당 행에 이유가 표시됩니다."
        },
        autoAnyEngine: "이 오피스의 첫 에이전트인 {{name}}은(는) 엔진에 로그인하면 자동으로 시작됩니다.",
        otherEngine: "{{name}}은(는) {{engine}}에서 실행되지만 여기서는 로그인되어 있지 않습니다. {{engine}}에 로그인하면 {{name}}이(가) 시작됩니다. {{other}}에서 실행되는 에이전트는 지금 시작할 수 있습니다."
      },
      chip: {
        done: "완료",
        needsYou: "확인 필요",
        optional: "선택 사항",
        signedIn: "로그인됨",
        notSignedIn: "로그인 안 됨",
        waitsFor: "{{engine}} 대기 중",
        starting: "시작 중",
        running: "실행 중"
      },
      close: "닫기"
    },
    menu: {
      setup: "Sandbox Office 설정"
    },
    rail: {
      chip: {
        awake: "실행 중",
        stopped: "중지됨",
        starting: "시작 중",
        notStarted: "시작 안 됨",
        setup: "설정 미완료",
        notConnected: "연결 안 됨"
      },
      stopped: "실행 중이 아닙니다. 파일, 메모리, 키는 그대로 유지됩니다. 작업 중이던 에이전트는 중지되었습니다.",
      ended: "Sandbox Office가 스스로 중지되었습니다. 에이전트도 중지되었습니다. 파일, 메모리, 키는 그대로 유지됩니다.",
      start: "시작",
      stop: "오피스 중지",
      starting: "Sandbox Office를 시작하는 중입니다.",
      failed: {
        word: "시작하지 못했습니다.",
        button: "다시 시도",
        line: "Sandbox Office에서 바뀐 것은 없습니다."
      },
      setup: {
        word: "완료되지 않았습니다.",
        button: "설정 마치기",
        line: "설정이 끝나기 전에 중단되었습니다."
      }
    },
    stop: {
      ask: {
        title: "오피스를 중지할까요?",
        one: "에이전트 1명이 작업 중이며 중지됩니다.",
        many: "에이전트 {{n}}명이 작업 중이며 중지됩니다.",
        more: "자동으로 다시 시작되지 않습니다. 파일, 메모리, 키는 유지됩니다.",
        cancel: "취소",
        confirm: "오피스 중지",
        notConnected: "중지하면 에이전트가 지금 하고 있는 작업이 끝납니다. 이 버전의 Munder Difflin은 오피스를 다시 시작하지 않습니다."
      }
    },
    setup: {
      title: "Sandbox Office 설정",
      steps: {
        setup: "설정",
        signin: "로그인",
        move: "{{name}} 옮기기"
      },
      what: "Sandbox Office는 이 컴퓨터 안의 두 번째 오피스로, 자체 소형 Linux 컴퓨터 안에서 실행됩니다. 자체 오케스트레이터와 에이전트, 작업, 키를 갖습니다. 사용자의 파일은 볼 수 없습니다.",
      fact: {
        mac: {
          password: "Apple 컨테이너 도구를 설치하기 위해 Mac 암호를 한 번 묻습니다.",
          memory: "샌드박스 에이전트가 실행되는 동안 최대 {{memory}} GB의 메모리를 사용합니다. 설정에서 바꿀 수 있습니다."
        },
        win: {
          wsl: "Windows Subsystem for Linux를 켭니다. 관리자 권한과 재시작 한 번이 필요합니다.",
          memory: "샌드박스 에이전트가 실행되는 동안 약 {{memory}} GB의 메모리를 사용합니다. 한도를 설정하기 전에 먼저 묻습니다."
        },
        download: "약 {{download}} MB를 내려받습니다. 디스크에서 약 {{disk}} GB를 사용합니다. {{free}} GB의 여유 공간이 필요합니다.",
        downloadPlain: "샌드박스를 내려받습니다. {{free}} GB의 여유 공간이 필요합니다.",
        time: "가정용 인터넷 연결로 몇 분 걸립니다.",
        image: "받은 오피스 이미지 파일을 사용합니다. 아무것도 내려받지 않습니다.",
        memory: "실행되는 동안 최대 {{n}} GB의 메모리를 사용합니다. 설정에서 바꿀 수 있습니다.",
        keys: "키는 샌드박스 안에서 입력합니다. 이 컴퓨터에서 아무것도 복사하지 않습니다.",
        clone: "그곳의 에이전트는 git에서 클론한 자체 프로젝트 사본으로 작업합니다. 에이전트가 푸시하고 사용자가 풀하면 변경 사항이 폴더에 반영됩니다.",
        disk: "오피스 전체가 이 컴퓨터의 디스크 하나에 들어 있습니다. 에이전트의 메모리, 작업, 키, 프로젝트 사본이 모두 포함됩니다. Sandbox Office를 제거하면 이 모두가 삭제됩니다. 푸시한 작업은 git 원격 저장소에 남습니다.",
        autoMode: "이 오피스의 에이전트는 먼저 묻지 않고 행동합니다. 그곳에 입력한 키를 사용하고 git 원격 저장소로 푸시할 수 있으며, 아직 앱에서 이 동작을 끌 수 없습니다."
      },
      engine: {
        title: "오케스트레이터가 실행될 엔진 선택",
        text: "{{mainOffice}}은(는) {{otherEngine}}에서 실행됩니다. 현재 {{office}}에서는 Claude Code와 Codex를 사용할 수 있으며 앞으로 더 추가됩니다. 이 오피스의 첫 에이전트인 오케스트레이터에 쓸 엔진을 둘 중에서 선택하세요.",
        textCustom: "{{mainOffice}}은(는) 사용자 지정 명령으로 실행됩니다. 현재 {{office}}에서는 Claude Code와 Codex를 사용할 수 있으며 앞으로 더 추가됩니다. 이 오피스의 첫 에이전트인 오케스트레이터에 쓸 엔진을 둘 중에서 선택하세요.",
        choose: "선택",
        chosen: "선택됨",
        once: "한 번만 설정합니다. '설정 시작'을 누르기 전까지는 선택을 바꿀 수 있습니다.",
        onceNoSpace: "한 번만 설정합니다. 설정이 시작되기 전까지는 선택을 바꿀 수 있습니다.",
        footNone: "먼저 Claude Code 또는 Codex를 선택하세요."
      },
      foot: {
        intro: "'설정 시작'을 누르기 전에는 아무것도 설치되지 않습니다.",
        download: "이 창을 닫아도 됩니다. 다운로드는 계속됩니다.",
        paused: "이 창을 닫아도 됩니다. 잃는 것은 없습니다.",
        finishing: "거의 끝났습니다."
      },
      checkAgainNoAnswer: "{{office}}에서 확인에 응답하지 않았습니다. 이 항목은 여전히 자동으로 채워집니다.",
      button: {
        setUp: "설정 시작",
        notNow: "나중에",
        cancel: "취소",
        hide: "숨기기",
        tryNow: "지금 시도",
        tryAgain: "다시 시도",
        close: "닫기",
        details: "세부 정보",
        ok: "확인",
        checkAgain: "다시 확인",
        next: "다음: 로그인",
        restartNow: "지금 재시작",
        later: "나중에",
        addLines: "줄 추가",
        leave: "그대로 두기",
        help: "켜는 방법",
        cloud: "Cloud Office 보기",
        signIn: "로그인"
      },
      wait: {
        mac: "macOS 창에서 암호 입력을 기다리는 중입니다.",
        win: "Windows 창에서 승인을 기다리는 중입니다."
      },
      item: {
        mac: {
          tool: "Apple 컨테이너 도구 설치"
        },
        win: {
          wsl: "Windows Subsystem for Linux 켜기"
        },
        download: "샌드박스 다운로드",
        check: "다운로드 확인",
        disk: "오피스 디스크 만들기",
        image: "오피스 이미지 불러오기",
        start: "오피스 시작"
      },
      chip: {
        failed: "실패",
        paused: "일시 중지됨",
        restart: "재시작 필요"
      },
      download: {
        progress: "{{done}}/{{total}} MB",
        left: "약 {{n}}분 남음",
        leftOne: "약 1분 남음"
      },
      hidden: "샌드박스 설정 · {{percent}}%",
      hiddenTip: "샌드박스 설정 보기",
      paused: {
        word: "일시 중지되었습니다.",
        text: "다시 온라인이 되면 계속됩니다."
      },
      done: {
        word: "Sandbox Office가 준비되었습니다.",
        text: "사이드바에 있습니다. 다음으로, 에이전트가 일할 수 있도록 그 안에서 Claude Code 또는 Codex에 로그인하세요."
      },
      error: {
        stays: "{{name}}은(는) 노트북에 그대로 남습니다. 여기서 다시 시도하거나 나중에 설정의 샌드박스에서 시도할 수 있습니다.",
        cancelled: "설치가 취소되었습니다.",
        disk: {
          title: "여유 공간이 부족합니다.",
          body: "{{free}} GB의 여유 공간이 필요합니다. 이 Mac에는 {{has}} GB가 있습니다. 공간을 확보한 뒤 다시 확인하세요.",
          bodyWin: "{{free}} GB의 여유 공간이 필요합니다. 이 PC에는 {{has}} GB가 있습니다. 공간을 확보한 뒤 다시 확인하세요.",
          bodyPlain: "{{free}} GB의 여유 공간이 필요합니다. 공간을 확보한 뒤 다시 확인하세요.",
          foot: "아무것도 설치되지 않았습니다."
        },
        checksum: "다운로드한 파일이 손상되었습니다. 다시 시도해 새로 내려받으세요.",
        notStarted: "Apple 컨테이너 도구를 설치했지만 시작되지 않았습니다.",
        virtualization: {
          word: "이 PC의 펌웨어에서 가상화가 꺼져 있습니다.",
          text: "가상화를 켠 뒤 다시 시도하세요. {{name}}은(는) 노트북에 그대로 남습니다. 여기서 다시 시도하거나 나중에 설정의 샌드박스에서 시도할 수 있습니다."
        },
        admin: "설정하려면 이 PC의 관리자 계정이 필요합니다.",
        other: "설정을 마치지 못했습니다.",
        busy: "다른 오피스가 설정을 진행 중입니다. 잠시 후 다시 시도하세요."
      },
      win: {
        restart: {
          word: "마치려면 Windows를 재시작하세요.",
          text: "다음에 Munder Difflin을 열면 설정이 자동으로 이어집니다."
        },
        memory: {
          title: "샌드박스 메모리를 {{memory}} GB로 제한할까요?",
          body: "Windows는 이 한도를 .wslconfig 파일 하나에 저장하며, 이 파일은 실행 중인 다른 Linux와 공유됩니다. 이 한도는 그 Linux에도 적용됩니다. 다음 두 줄을 추가합니다:",
          leave: "그대로 두면 샌드박스가 쓸 수 있는 메모리 양을 Windows가 정합니다."
        }
      },
      unsupported: {
        title: "이 Mac에서는 지원되지 않음",
        body: "Sandbox Office를 사용하려면 Apple 실리콘과 macOS 26 이상이 탑재된 Mac이 필요합니다. 아무것도 변경되지 않았습니다.",
        update: "사용하려면 macOS를 업데이트하세요.",
        cloud: "대신 Cloud Office에서 에이전트를 실행할 수 있습니다."
      },
      folder: {
        label: "프로젝트 폴더",
        change: "변경",
        choose: "선택",
        none: "아직 선택한 폴더 없음",
        sees: "샌드박스는 이 폴더와 샌드박스 에이전트 각자의 폴더만 볼 수 있습니다. 이 컴퓨터의 다른 것은 볼 수 없습니다.",
        chip: "허용 안 됨",
        foot: {
          none: "계속하려면 프로젝트 폴더를 선택하세요.",
          bad: "계속하려면 다른 폴더를 선택하세요."
        },
        bad: {
          home: "홈 폴더에는 모든 것이 들어 있습니다. 그 안의 폴더를 선택하세요.",
          outside: "이 폴더는 홈 폴더 밖에 있습니다. 홈 폴더 안의 폴더를 선택하세요.",
          hidden: "숨김 폴더와 Library는 사용할 수 없습니다. 다른 폴더를 선택하세요.",
          office: "이 폴더에는 오피스 자체 파일이 있습니다. 프로젝트만 들어 있는 폴더를 선택하세요.",
          other: "이 폴더는 사용할 수 없습니다. 다른 폴더를 선택하세요."
        }
      },
      image: {
        waiting: {
          word: "오피스 이미지가 아직 이 컴퓨터에 없습니다.",
          text: "받은 파일을 선택하세요."
        },
        choose: "파일 선택",
        chooseAnother: "다른 파일 선택",
        loading: "오피스 이미지를 불러오는 중입니다. 시간이 걸릴 수 있습니다.",
        missing: "그 파일에는 오피스 이미지가 없습니다.",
        diskFull: "이 Mac의 디스크가 가득 차서 오피스 이미지를 불러오지 못했습니다.",
        diskFullText: "공간을 확보한 뒤 다시 시도하세요.",
        refused: "그 파일을 사용할 수 없습니다.",
        refusedText: "아무것도 변경되지 않았습니다. 받은 파일을 선택하세요.",
        progress: {
          check: "파일 확인 중: {{done}}/{{total}} GB",
          load: "이미지 불러오는 중: {{done}}/{{total}} GB",
          finishing: "불러오기 마무리 중",
          left: "약 {{minutes}}분 남음",
          leftUnderMinute: "1분 미만 남음",
          quiet: "{{minutes}}분 동안 진행이 없습니다. {{limit}}분 동안 진행이 없으면 불러오기가 중지됩니다."
        },
        stalled: "오피스 이미지 불러오기가 멈췄습니다.",
        stalledText: "몇 분 동안 진행이 없어 불러오기를 끝냈습니다. 파일에 문제가 있다는 뜻은 아닙니다. 같은 파일로 다시 시도하고, 또 멈추면 이 Mac에서 하던 다른 작업을 닫으세요."
      },
      failedRest: "Sandbox Office 밖의 것은 아무것도 변경되지 않았습니다. 여기서 다시 시도하거나 나중에 사이드바에서 시도할 수 있습니다.",
      imageRefused: {
        word: {
          notUsed: "사용되지 않았습니다.",
          notChecked: "확인되지 않았습니다.",
          notStarted: "시작되지 않았습니다."
        },
        setup: {
          file: "이 파일은 이 버전의 Munder Difflin용 오피스 이미지가 아니어서 사용하지 않았습니다. 이 버전용으로 받은 파일을 선택하세요.",
          loaded: "불러온 오피스 이미지가 이 버전의 Munder Difflin용이 아니어서 사용하지 않았습니다. 이 버전용으로 받은 파일을 선택하세요.",
          notChecked: "오피스 이미지를 확인할 수 없어 설정이 이 단계에서 멈췄습니다. 다시 시도하거나 이 버전용으로 받은 파일을 선택하세요.",
          cannotCheck: "오피스 이미지를 확인할 수 없어 설정이 이 단계에서 멈췄습니다. 이 버전용으로 받은 파일을 선택하세요.",
          otherVersion: "이 오피스 이미지는 다른 버전의 Munder Difflin용이어서 사용하지 않았습니다. 이 버전용으로 받은 파일을 선택하세요.",
          twoImages: "Apple 컨테이너 도구에 같은 이름의 서로 다른 오피스 이미지가 두 개 있어 설정이 이 단계에서 멈췄습니다.",
          unknown: "Munder Difflin이 오피스 이미지를 받아들이지 않아 설정이 이 단계에서 멈췄습니다. 이 버전용으로 받은 파일을 선택하세요.",
          officeNewer: "더 새로운 버전의 Munder Difflin이 Sandbox Office를 자체 오피스 이미지로 옮겼기 때문에 이 파일은 사용하지 않았습니다. Sandbox Office를 사용하려면 그 새 버전을 여세요."
        },
        start: {
          notThisVersion: "이 Mac의 오피스 이미지가 이 버전의 Munder Difflin용 이미지와 맞지 않아 Sandbox Office를 시작하지 않았습니다. 이 버전용으로 받은 파일을 선택하세요.",
          tool: "Apple 컨테이너 도구에서 오피스 이미지 정보를 받을 수 없어 Sandbox Office를 시작하지 않았습니다.",
          cannotCheck: "이 Mac의 오피스 이미지를 확인할 수 없어 Sandbox Office를 시작하지 않았습니다. 이 버전용으로 받은 파일을 선택하세요.",
          unknown: "이 버전의 Munder Difflin은 이 Mac의 오피스 이미지를 알지 못해 Sandbox Office를 시작하지 않았습니다. 이 버전용으로 받은 파일을 선택하세요.",
          otherVersion: "Sandbox Office가 다른 버전의 Munder Difflin으로 설정되어 이 버전에서는 연결할 수 없습니다. 이 버전용으로 받은 파일을 선택하세요.",
          twoImages: "Apple 컨테이너 도구에 같은 이름의 서로 다른 오피스 이미지가 두 개 있어 Sandbox Office를 시작하지 않았습니다.",
          officeNewer: "더 새로운 버전의 Munder Difflin이 Sandbox Office를 자체 오피스 이미지로 옮겼기 때문에 이 버전은 시작하지 않았습니다. Sandbox Office를 시작하려면 그 새 버전을 여세요.",
          moved: "시작을 기다리는 동안 Sandbox Office가 다른 오피스 이미지로 옮겨져 시작하지 않았습니다. 다시 시작하세요."
        },
        join: {
          running: "Sandbox Office가 실행 중이지만 Munder Difflin이 연결하지 않았습니다",
          notAccepted: "{{running}}: 실행 중인 오피스 이미지가 이 버전의 Munder Difflin에서 승인되지 않았습니다. 중지하면 에이전트가 지금 하고 있는 작업이 끝납니다. 계속하려면 오피스를 중지하세요.",
          tool: "{{running}}: Apple 컨테이너 도구에서 오피스 이미지 정보를 받을 수 없습니다. 중지하면 에이전트가 지금 하고 있는 작업이 끝납니다. 다시 시도하거나 오피스를 중지하세요.",
          gone: "{{running}}: Apple 컨테이너 도구 목록에 더 이상 오피스 이미지가 없습니다. 중지하면 에이전트가 지금 하고 있는 작업이 끝납니다. 오피스를 중지한 뒤 이 버전용으로 받은 파일을 선택하세요.",
          officeNewer: "Sandbox Office가 실행 중이지만 이 버전의 Munder Difflin은 연결하지 않았습니다. 더 새로운 버전이 오피스를 자체 오피스 이미지로 옮겼습니다. Sandbox Office를 사용하려면 그 새 버전을 여세요."
        }
      },
      startFailed: {
        word: "Sandbox Office는 설정되었지만 시작하지 못했습니다."
      },
      start: {
        reason: {
          lowMemory: "이 Mac의 여유 메모리가 부족해 시작할 수 없습니다. 앱을 몇 개 닫고 다시 시도하세요.",
          disk: "디스크가 가득 찼습니다. 공간을 확보하고 다시 시도하세요.",
          image: "오피스 이미지가 이 컴퓨터에 없습니다. 다시 불러오려면 설정을 마치세요.",
          tool: "Apple 컨테이너 도구를 시작할 수 없습니다.",
          port: "이 컴퓨터의 다른 프로그램이 오피스에 필요한 포트를 사용하고 있습니다.",
          busy: "다른 무언가가 Sandbox Office를 사용하고 있습니다. 다른 Munder Difflin 사본이거나 아직 진행 중인 단계일 수 있습니다. 계속 이 상태라면 Sandbox Office를 중지했다가 다시 시작하세요.",
          connectRefused: "오피스가 시작되었지만 앱의 접속을 허용하지 않았습니다.",
          stopFailed: "오피스를 중지할 수 없습니다. 아직 실행 중입니다.",
          unknown: "Sandbox Office가 시작되지 않았습니다."
        },
        keysUnreadable: "Sandbox Office가 이 Mac에 보관한 키를 지금 읽을 수 없습니다. 아무것도 바뀌지 않았습니다. 나중에 다시 시도하세요."
      },
      strip: {
        label: "Sandbox Office 설정 중",
        step: "4단계 중 {{n}}단계",
        tip: "설정 보기"
      }
    },
    move: {
      "in": {
        title: "{{name}}을(를) 노트북 샌드박스로 옮기기",
        body: "{{name}}은(는) 샌드박스 안에서 재시작하며 대화를 유지합니다. {{name}}이(가) 작업 중이면 먼저 현재 턴을 마칩니다.",
        changes: "{{name}}은(는) 프로젝트 폴더와 자체 에이전트 폴더만 볼 수 있습니다. 이 컴퓨터의 나머지는 볼 수 없습니다.",
        folder: "{{name}}이(가) 사용할 수 있는 폴더",
        change: "변경",
        skills: {
          title: "{{name}}의 스킬 중 {{count}}개가 이 컴퓨터의 도구를 사용합니다.",
          titleOne: "{{name}}의 스킬 중 1개가 이 컴퓨터의 도구를 사용합니다.",
          body: "샌드박스는 그 도구를 볼 수 없습니다.",
          item: "{{skill}}: {{tool}} 사용",
          end: "샌드박스 안에 이 도구들을 설치할 때까지 해당 스킬은 실패합니다."
        },
        chrome: {
          title: "Claude in Chrome 사용 불가.",
          body: "샌드박스의 에이전트는 Claude in Chrome을 사용할 수 없습니다. 내장 브라우저로 공개 웹을 탐색합니다.",
          accounts: "에이전트는 사용자 대신 웹사이트에 로그인할 수 없습니다. 대신 계정을 연결하세요.",
          button: "연결",
          quiet: "샌드박스의 에이전트는 Claude in Chrome을 사용할 수 없습니다."
        }
      },
      back: {
        title: "{{name}}을(를) 노트북으로 되돌리기",
        body: "{{name}}은(는) 노트북에서 재시작하며 대화를 유지합니다. {{name}}이(가) 작업 중이면 먼저 현재 턴을 마칩니다.",
        changes: "{{name}}은(는) 이전처럼 다시 이 컴퓨터를 볼 수 있습니다."
      },
      button: {
        move: "옮기기",
        cancel: "취소"
      },
      restart: {
        title: "이 폴더를 추가하려면 샌드박스를 재시작하세요.",
        body: "이 폴더는 프로젝트 폴더({{folder}}) 밖에 있습니다.",
        others: "{{names}}이(가) 지금 샌드박스에 있습니다. 현재 턴을 마친 뒤 샌드박스와 함께 재시작하며 대화를 유지합니다.",
        othersOne: "{{name}}이(가) 지금 샌드박스에 있습니다. 현재 턴을 마친 뒤 샌드박스와 함께 재시작하며 대화를 유지합니다.",
        go: "재시작 후 옮기기"
      }
    },
    folders: {
      section: "샌드박스가 볼 수 있는 폴더",
      projects: "프로젝트 폴더입니다. 이 안에 프로젝트가 있는 에이전트는 재시작 없이 옮겨집니다.",
      agent: "{{name}}의 자체 에이전트 폴더입니다. {{name}}이(가) 샌드박스에 있는 동안 공유됩니다.",
      always: "항상",
      usedBy: "{{names}} 사용 중",
      unused: "사용하는 에이전트 없음",
      inUse: "{{names}}이(가) 사용 중입니다. 먼저 노트북으로 옮기세요.",
      outside: "프로젝트 폴더 밖에 있습니다. {{names}}이(가) 사용 중입니다.",
      never: "홈 폴더 전체는 절대 공유되지 않습니다.",
      refused: "공유되지 않았습니다.",
      missing: "이 컴퓨터에서 찾을 수 없습니다. {{names}}은(는) 샌드박스에서 시작할 수 없습니다.",
      missingUnused: "이 컴퓨터에서 찾을 수 없습니다.",
      missingChip: "없음",
      change: "변경",
      removed: "샌드박스는 이제 {{path}}을(를) 볼 수 없습니다.",
      button: {
        allow: "폴더 허용",
        remove: "접근 권한 제거",
        chooseAgain: "다시 선택",
        cancel: "취소"
      },
      remove: {
        title: "{{path}}에 대한 접근 권한을 제거할까요?",
        body: "샌드박스가 더 이상 이 폴더를 볼 수 없게 됩니다. 폴더 자체는 그대로 둡니다."
      },
      restart: {
        title: "{{folder}}을(를) 사용하도록 샌드박스를 재시작할까요?",
        body: "{{names}}은(는) 현재 턴을 마친 뒤 샌드박스와 함께 재시작하며 대화를 유지합니다.",
        bodyOne: "{{name}}은(는) 현재 턴을 마친 뒤 샌드박스와 함께 재시작하며 대화를 유지합니다.",
        left: "{{name}}의 프로젝트가 {{folder}} 안에 없어 해당 폴더가 따로 표시됩니다.",
        go: "샌드박스 재시작"
      }
    }
  },
  room: {
    tabsLabel: "에이전트 보기",
    tabs: {
      inbox: "받은 편지함",
      tasks: "작업",
      terminal: "터미널",
      history: "기록"
    },
    stop: "중지",
    stopTitle: "{{name}}을(를) 중지할까요?",
    stopBody: "세션이 지금 끝나고 에이전트가 그리드에서 빠집니다. 노트와 브랜치는 디스크에 남습니다. 커밋하지 않은 변경 사항이 있는 작업 폴더는 유지됩니다.",
    stopped: "{{name}}을(를) 중지했습니다.",
    ide: "IDE",
    noSession: "{{name}}에 실행 중인 세션이 없습니다. 엔진 편집기에서 세션을 시작하세요.",
    theOrchestrator: "오케스트레이터",
    pauseTools: "도구 일시 중지",
    resumeTools: "도구 재개",
    pauseTitle: "에이전트가 현재 호출을 마친 뒤 재개할 때까지 기다립니다.",
    pausedToast: "도구가 일시 중지되었습니다. {{name}}은(는) 현재 호출을 마친 뒤 기다립니다.",
    resumedToast: "{{name}}의 도구를 재개했습니다.",
    stopAfter: "이 단계 후 중지",
    stopAfterTitle: "현재 단계를 마친 뒤 중지합니다.",
    stopAfterToast: "{{name}}은(는) 이 단계 후 중지됩니다.",
    oneOnOne: "1:1",
    oneOnOneTitle: "지금 {{name}}과(와) 1:1 중입니다. 해제할 때까지 {{god}}이(가) 전달을 보류합니다.",
    heldToast: "1:1을 시작했습니다. 해제할 때까지 {{god}}은(는) {{name}}에게 아무것도 전달하지 않습니다.",
    releasedToast: "1:1을 해제했습니다.",
    holdFailed: "1:1 상태를 바꾸지 못했습니다.",
    queued: "대기 중",
    queuedChip: "대기 중 · 유휴 시 전송",
    queueNote: "{{name}}이(가) 유휴 상태일 때 하나씩 전송",
    queueNoteQuestion: "{{name}}의 질문에 답하면 전송",
    queueNoteAsleep: "Cloud Office가 깨어나면 전송",
    sendNow: "지금 보내기",
    sendNowTitle: "맨 앞으로 옮기고 일시 중지를 해제합니다. {{name}}이(가) 유휴 상태가 되는 즉시 입력합니다. 실행 중인 턴에는 조정으로 전달할 수 있습니다.",
    sendNowIdle: "지금 {{name}}에게 보내는 중입니다.",
    sendNowBusy: "{{name}}이(가) 턴을 진행 중입니다. 턴이 끝나는 즉시 이 메시지가 먼저 갑니다. 실행 중인 턴에는 조정으로 전달할 수 있습니다.",
    sendNowNext: "다음 순서, 유휴 시",
    sendNowCli: "{{name}}의 터미널에 보냈습니다. 현재 턴이 끝나는 즉시 실행됩니다.",
    sendNowCliTitle: "대기열의 나머지보다 먼저 지금 {{name}}의 터미널에 입력합니다. 턴이 실행 중이면 터미널이 보관했다가 다음에 실행합니다.",
    sendNowSending: "지금 보내는 중",
    remove: "대기열에서 제거",
    delivered: "전달됨",
    placeholder: "{{name}}에게 메시지 보내기. Enter로 전송, Shift Enter로 줄바꿈.",
    steerPlaceholder: "{{name}} 조정. 다음 턴에 반영됩니다.",
    modeLabel: "메시지가 에이전트에 전달되는 방식",
    send: "보내기",
    steer: "조정",
    steered: "{{name}}을(를) 조정했습니다.",
    steerFailed: "조정하지 못했습니다. 세션이 실행 중입니까?",
    hintIdle: "유휴 시 전달",
    hintQueued: "{{n}}개 대기 중",
    hintSteer: "다음 턴에 반영",
    emptyInbox: "아직 아무것도 없습니다. {{name}}과(와) 주고받은 메시지, 질문, 진행 상황이 여기에 표시됩니다.",
    noTranscript: "이 엔진은 앱이 읽을 수 있는 대화 기록을 남기지 않으므로 {{name}}의 텍스트 답변이 여기에 표시되지 않습니다. 터미널 탭에서 볼 수 있습니다.",
    sys: {
      tool: "도구",
      idle: "작업 대기 중",
      notice: "사용자 확인 요청",
      compactStart: "컨텍스트 압축 중",
      compactDone: "컨텍스트 압축됨",
      session: "세션 시작됨",
      message: "보냄: {{subject}}",
      messageNoSubject: "메시지를 보냄",
      toolOnce: "{{tool}} 사용됨",
      toolRun: "{{tool}} {{count}}회 사용됨"
    },
    act: {
      request: "요청",
      inform: "알림",
      propose: "제안",
      query: "질문",
      agree: "동의함",
      refuse: "거절함",
      done: "완료",
      note: "메모"
    },
    spendOfCap: "한도 {{cap}} 중 {{spend}}",
    sessionLine: "실행 중 · {{n}}회 재시작됨",
    sessionRunning: "실행 중",
    sessionEnded: "종료됨",
    sessionLineOnce: "실행 중 · 1회 재시작됨",
    copySession: "버그 신고용 세션 ID 복사",
    copied: "복사됨",
    compact: "컨텍스트 압축",
    compactToast: "{{name}}의 컨텍스트를 압축하는 중입니다. 작업 목록과 마지막 결정은 유지됩니다.",
    autosave: "필드를 벗어나면 자동으로 저장됩니다.",
    engineNote: "{{name}}이(가) 다음에 시작될 때 적용됩니다.",
    fullEditor: "전체 편집기 열기",
    folder: "폴더",
    branch: "브랜치",
    changes: "변경 사항",
    openTerminal: "여기서 터미널 열기",
    terminalFailed: "그 위치에서 터미널을 열지 못했습니다.",
    openIde: "IDE에서 열기",
    archive: "이 에이전트 보관",
    archiveTitle: "{{name}}을(를) 보관할까요?",
    archiveBody: "세션이 지금 끝나고 에이전트가 그리드에서 빠집니다. 노트와 브랜치는 디스크에 남습니다. 커밋하지 않은 변경 사항이 있는 작업 폴더는 유지됩니다.",
    archiveConfirm: "보관",
    archived: "{{name}}을(를) 보관했습니다.",
    waitingToSend: "{{name}}에게 보낼 {{count}}개가 대기 중이며, 여유가 생기는 즉시 전송됩니다",
    sendStatus: {
      queued: "대기 중",
      sent: "전송됨",
      failed: "전달되지 않음",
      dropped: "회수함"
    },
    showMore: "{{count}}줄 더 보기",
    showLess: "간단히 보기",
    stopAfterArmed: "이 단계 후 중지 예정",
    stopAfterArmedTitle: "설정되었습니다. 다시 클릭하면 취소되고 에이전트가 계속 진행합니다.",
    stopAfterCancelToast: "{{name}}이(가) 계속 진행합니다.",
    restartNeeded: "제공자를 바꾸려면 재시작이 필요합니다.",
    restartNow: "지금 재시작",
    restartedToast: "{{name}}을(를) 재시작했습니다.",
    restartedFresh: "{{name}}을(를) 새 세션으로 재시작했습니다. 마지막 세션을 찾을 수 없습니다.",
    restartFailed: "세션을 재시작하지 못했습니다.",
    editAgentConfig: "에이전트 구성 편집",
    edit: "편집",
    editSave: "저장",
    editCancel: "취소",
    editAria: "대기 중인 이 메시지 편집",
    dropNone: "끌어 놓은 항목에서 앱이 파일을 받지 못했습니다. macOS 스크린샷 미리보기는 파일을 넘길 수 없습니다. 스크린샷은 데스크탑에 저장되므로 거기서 끌어 오거나 클립 아이콘으로 첨부하세요.",
    showMoreOne: "1줄 더 보기"
  },
  god: {
    office: {
      notReached: "Cloud Office가 응답하지 않습니다. 마지막으로 알려진 설정입니다. 변경은 다시 응답할 때까지 기다립니다."
    },
    back: "에이전트",
    orchestrator: "오케스트레이터",
    runs: "모든 메시지를 전달하고, 보드를 관리하며, 예산과 차단기를 책임집니다.",
    tabsLabel: "{{name}}의 화면",
    tab: {
      terminal: "터미널",
      messages: "메시지",
      routing: "라우팅",
      budget: "예산 및 차단기",
      board: "보드",
      config: "구성"
    },
    ide: "IDE",
    ideTitle: "IDE에서 작업 공간 열기",
    deliveriesOn: "전달 켜짐",
    deliveriesPaused: "전달 일시 중지됨",
    deliveriesOnTitle: "대기 중인 메시지는 에이전트가 유휴 상태가 되면 입력됩니다. 클릭하면 모든 대기열을 보류합니다.",
    deliveriesPausedTitle: "모든 대기열이 보류되었습니다. 클릭하면 전달을 재개합니다.",
    voice: {
      off: "Talk",
      connecting: "연결 중",
      listening: "듣는 중",
      responding: "말하는 중",
      working: "작업 중",
      noKey: "Talk를 사용하려면 Realtime 음성 API에 쓰이는 OpenAI API 키가 필요합니다. 클릭해서 추가하세요.",
      keyTitle: "Talk 설정",
      keyLead: "{{name}}과(와)의 대화는 OpenAI의 Realtime 음성 API로 작동합니다. OpenAI API 키가 필요하며, 키는 이 컴퓨터에만 저장되고 OpenAI가 음성 1분 단위로 요금을 청구합니다. 에이전트 및 모델에 나오는 것과 같은 키입니다.",
      keyCreate: "키 만들기:",
      keySaved: "키를 저장했습니다. Talk를 사용할 준비가 되었습니다."
    },
    voiceTitle: {
      off: "{{name}}과(와) Talk: 음성 세션 시작",
      connecting: "{{name}}에 연결하는 중",
      listening: "{{name}}이(가) 듣고 있습니다. 클릭하면 중지합니다.",
      responding: "{{name}}이(가) 말하는 중입니다. 클릭하면 중지합니다.",
      working: "{{name}}이(가) 도구를 실행 중이며 마이크는 음소거되었습니다. 클릭하면 중지합니다."
    },
    session: "세션",
    noSession: "실행 중인 세션이 없습니다. {{name}}은(는) 앱과 함께 시작됩니다.",
    terminalElsewhere: "{{name}}의 터미널이 포커스 보기에서 열려 있습니다.",
    bringBack: "다시 가져오기",
    copySession: "세션 ID 복사",
    copied: "복사됨",
    copyFailed: "복사하지 못함",
    textSmaller: "텍스트 작게",
    textLarger: "텍스트 크게",
    textReset: "텍스트 크기 초기화",
    loading: "불러오는 중",
    saved: "저장됨",
    saveFailed: "저장하지 못함",
    act: {
      request: "요청",
      inform: "알림",
      propose: "제안",
      query: "질의",
      agree: "동의",
      refuse: "거절",
      done: "완료",
      note: "메모"
    },
    messages: {
      empty: "아직 에이전트 간 메시지가 없습니다."
    },
    routing: {
      title: "라우팅 기록",
      today: "오늘 {{count}}개",
      empty: "아직 전달된 것이 없습니다."
    },
    budget: {
      title: "예산",
      spent: "지금까지 사용한 금액",
      spentHint: "앱 시작 이후 모든 에이전트의 합계입니다. 차단기가 한도와 비교하는 것과 같은 합계입니다.",
      of: "/ {{cap}}",
      noCap: "한도 없음",
      none: "없음",
      capUsd: "지출 한도(USD)",
      capUsdHint: "모든 에이전트와 임시 에이전트에 적용됩니다. 비워 두면 한도가 없습니다.",
      maxTemps: "동시 최대 임시 에이전트",
      maxTempsHint: "오케스트레이터가 한 가지 일을 위해 시작하는 단기 에이전트입니다.",
      tempsPerAgent: "에이전트당 임시 에이전트",
      tempsPerAgentHint: "에이전트 하나가 동시에 실행할 수 있는 임시 에이전트 수(0~4)입니다. 0이면 임시 에이전트를 시작할 수 없습니다.",
      autoMode: "자동 모드",
      autoOn: "에이전트가 스스로 행동하고 막혔을 때만 묻습니다.",
      autoOff: "에이전트가 도구를 호출할 때마다 먼저 묻습니다.",
      autoHint: "에이전트가 다음에 시작될 때 적용됩니다."
    },
    breaker: {
      title: "회로 차단기",
      level: {
        healthy: "정상",
        steering: "조정 중",
        constrained: "제한됨",
        stopped: "중지됨"
      },
      disabled: "꺼짐",
      off: "차단기가 꺼져 있습니다. 폭주하는 에이전트를 멈출 장치가 없습니다.",
      lineHealthy: "모든 에이전트가 한도 안에 있습니다.",
      lineTripped: "{{name}}에서 작동함, 현재 {{level}}",
      enabled: "차단기",
      enabledHint: "모든 에이전트의 반복 루프, 연속 오류, 과도한 지출을 감시합니다.",
      velocity: "토큰 속도",
      velocityNow: "분당 {{now}}, 한도 {{limit}}",
      velocityLimit: "토큰 속도 한도",
      velocityLimitHint: "방향 조정 전까지 허용되는 팀 전체의 분당 출력 토큰 수입니다.",
      repeated: "반복 도구 호출 한도",
      repeatedHint: "방향 조정 전 같은 호출의 연속 횟수",
      errors: "연속 오류 한도",
      errorsHint: "제한 전 연속 오류 횟수",
      hardStop: "강제 중지",
      hardStopHint: "차단기가 에이전트를 즉시 멈출 수 있게 합니다. 끄면 방향 조정과 제한만 합니다.",
      lastAction: "마지막 조치",
      none: "아직 없음",
      ladder: "정상, 방향 조정 중, 제한됨, 중지됨. 방향 조정은 에이전트에게 지금까지의 내용을 요약하고 접근 방식을 바꾸라고 지시합니다. 제한은 예산을 줄입니다. 중지는 에이전트를 멈춥니다."
    },
    board: {
      title: "보드",
      scribe: "보드 작성자는 {{name}}뿐",
      empty: "보드가 비어 있습니다. 작업이 시작되면 {{name}}이(가) 작성합니다.",
      copyPath: "보드 경로 복사",
      propose: "변경 제안",
      proposeHint: "{{name}}에게 제안으로 전달됩니다. 보드는 {{name}}만 편집합니다.",
      proposePlaceholder: "보드에서 무엇을 왜 바꿔야 하는지",
      send: "제안 보내기",
      sent: "{{name}}에게 제안을 보냈습니다"
    },
    config: {
      title: "오케스트레이터",
      chordTitle: "이 탭 열기 및 닫기",
      name: "이름",
      role: "역할",
      roleHint: "입력란을 벗어나면 저장됩니다. 다음 세션이 이 내용을 읽습니다.",
      provider: "제공자",
      model: "모델",
      apply: "적용",
      engineHint: "{{name}}이(가) 다음에 시작할 때 적용됩니다.",
      mayStart: "임시 에이전트를 스스로 시작할 수 있음",
      mayStartHint: "임시 에이전트는 작업 하나를 마치면 제거됩니다. 끄면 직접 시작해야 합니다.",
      mayAddLasting: "상주 에이전트를 스스로 추가할 수 있음",
      mayAddLastingHint: "직접 끄기 전까지 켜져 있습니다. 꺼져 있는 동안 요청은 대기합니다. 추가된 에이전트는 모두 받은 편지함에 표시됩니다.",
      workspace: "작업 공간",
      folder: "폴더",
      home: "작업 공간 홈",
      noHome: "설정 안 됨",
      copyPath: "경로 복사",
      runningNow: "현재 실행 중",
      cliDefault: "CLI 기본값",
      noSessionYet: "아직 없음",
      reach: "연결 범위",
      exportTitle: "파일로 공유",
      exportHint: "{{name}}을(를) 에이전트 파일로 저장합니다. 역할, 엔진, 서버, 스킬 등 선택한 항목이 포함됩니다. 누구나 이 파일로 에이전트를 만들 수 있습니다.",
      "export": "에이전트 내보내기",
      slack: "Slack",
      slackOn: "연결됨, {{channel}}, {{way}}",
      slackOff: "꺼짐",
      webhooks: "웹훅",
      webhooksCount: "{{count}}개, {{on}}개 켜짐",
      automations: "자동화",
      team: "팀",
      connections: "연동",
      restartCommand: "재시작 명령",
      restartCommandHint: "재시작을 누를 때와 앱이 시작될 때 실행되는 명령입니다. 직접 플래그를 추가하려면 편집하세요. 제공자나 모델을 고르면 새로 작성됩니다. 제공자가 그대로이면 이 명령에 이어 마지막 대화를 다시 불러옵니다.",
      copyCommand: "명령 복사",
      restart: "{{name}} 재시작",
      restarting: "재시작 중…",
      restartHint: "실행 중인 세션을 끝내고 같은 터미널에서 이 명령을 시작합니다.",
      restartApplies: "위의 제공자와 모델을 먼저 적용한 뒤 재시작합니다.",
      slackOnAny: "연결됨, 모든 채널, {{way}}"
    }
  },
  onboarding: {
    step: "{{total}}단계 중 {{n}}단계",
    back: "뒤로",
    "continue": "계속",
    join: {
      title: "로그인하고 팀에 참여하기",
      codeLabel: "초대 코드",
      codePlaceholder: "XXXX-XXXX",
      noCode: "코드가 없습니까? 관리자가 콘솔의 멤버 페이지에서 발급할 수 있습니다.",
      secondMachine: "이미 시트가 있으며, 이 컴퓨터는 새 컴퓨터입니다",
      teamPageOpened: "브라우저에 팀 페이지가 열렸습니다. 그곳에서 이 컴퓨터용 코드를 받아 위에 입력하세요. 시트가 이 컴퓨터로 옮겨지고, 지금 시트를 쓰는 컴퓨터는 팀에서 빠집니다.",
      checking: "확인 중",
      retry: "다시 시도",
      error: {
        invalid: "유효하지 않은 코드입니다. 초대한 사람에게 확인하세요.",
        used: "이미 사용된 코드입니다.",
        expired: "만료된 코드입니다. 관리자에게 새 코드를 요청하세요.",
        certificate: "Munder Difflin이 서버와의 보안 연결을 확인하지 못했습니다. 이 컴퓨터의 날짜와 시간을 확인하세요. 날짜와 시간이 맞다면 네트워크나 보안 소프트웨어 관리자에게 {{host}} 허용을 요청한 뒤 다시 시도하세요.",
        offline: "인터넷에 연결되어 있지 않습니다. 연결을 확인하고 다시 시도하세요.",
        refused: "팀 서버가 이 코드를 거부했습니다. 초대한 사람에게 문의하세요.",
        signin: "로그인이 완료되지 않았습니다. 브라우저에서 다시 로그인하세요."
      },
      signin: {
        accountNote: "참여하면 팀의 로그인 제공자에 계정이 만들어집니다. 개인 키는 이 컴퓨터 밖으로 나가지 않습니다."
      },
      identity: {
        lead: "이 컴퓨터의 신원 정보를 만들어 팀에 등록하는 중입니다. 잠시 시간이 걸립니다.",
        yourTeam: "소속 팀",
        keys: "이 컴퓨터에서 키를 만드는 중",
        registering: "{{org}}에 등록 중",
        checking: "팀 구성원을 확인하는 중",
        privateKeyNote: "개인 키는 이 컴퓨터 밖으로 나가지 않습니다. 저희도 메시지를 읽을 수 없습니다.",
        keyringUnavailable: "시스템 키링을 사용할 수 없어, 보호할 수 없는 키는 만들지 않습니다. 키링이 복구될 때까지 팀 메시지가 일시 중지됩니다. 이 컴퓨터의 데이터는 사라지지 않으며, 키링을 복구할 수 없다면 새 컴퓨터로 다시 참여할 수 있습니다.",
        keyringNotEncrypting: "이 컴퓨터에 있는 유일한 키링은 공유 키로 시크릿을 저장하므로 암호화라고 할 수 없습니다. 그래서 개인 키를 그곳에 두지 않습니다. 제대로 된 키링을 쓸 수 있을 때까지 팀 메시지가 일시 중지됩니다. 그럴 수 없다면 새 컴퓨터로 다시 참여할 수 있습니다."
      },
      joined: {
        title: "참여했습니다.",
        sub: "이제 {{org}}의 구성원입니다."
      },
      isLicenseKey: "초대 코드가 아니라 라이선스 키입니다.",
      useLicenseKey: "대신 혼자 설정하기",
      codeTitle: "초대 코드 입력",
      codeLead: "로그인되었습니다. 관리자가 보낸 초대 코드를 입력하세요."
    },
    signin: {
      lead: "브라우저에서 로그인하세요. 로그인이 끝나면 이 화면은 자동으로 넘어갑니다.",
      leadTeam: "먼저 브라우저에서 로그인하세요. 초대 코드는 그다음에 입력합니다.",
      open: "브라우저에서 로그인",
      linkLabel: "또는 아무 브라우저에서나 이 링크 열기",
      linkWait: "링크를 만드는 중",
      copy: "복사",
      copied: "복사됨",
      codeLabel: "브라우저에 표시된 코드",
      codePlaceholder: "코드 또는 전체 링크 붙여넣기",
      use: "이 코드 사용",
      waiting: "로그인을 기다리는 중입니다. 이 화면은 자동으로 넘어갑니다.",
      finishing: "로그인 마무리 중",
      expired: "링크 시간이 만료되었습니다. 버튼을 눌러 새 링크를 받으세요.",
      inTitle: "로그인되었습니다",
      inAs: "{{email}} 계정으로 로그인되었습니다.",
      inNoName: "이 컴퓨터가 계정에 로그인되었습니다.",
      inTeam: "브라우저 로그인을 마쳤습니다. 다음은 초대 코드입니다.",
      another: "다른 계정 사용",
      anotherConfirm: "이 컴퓨터에서 {{org}} 로그아웃하려면 한 번 더 누르세요",
      again: "다시 로그인",
      againLead: "로그인은 한 번만, 짧은 시간 동안만 유효합니다. 계속하려면 다시 로그인하세요.",
      keyAddedTitle: "PRO 키가 추가되었습니다",
      keyAddedLead: "이 계정에 PRO 키가 있습니다. 이제 이 컴퓨터에서 활성화되었습니다.",
      keyLabel: "키",
      keyFailedTitle: "PRO 키가 추가되지 않았습니다",
      keyFailedLead: "로그인되었습니다. 키 없이 설정을 계속합니다.",
      keyUsedLead: "PRO 키가 다른 설치에서 활성화되어 있습니다. 라이선스 설정에서 여기로 이동한 다음 다시 로그인하세요.",
      keyRefusedLead: "로그인했지만 계정의 PRO 키를 여기서 활성화할 수 없습니다. 라이선스 설정에서 확인하거나 무료 액세스로 계속하세요.",
      keyOtherAccountLead: "이 컴퓨터는 다른 Munder Difflin 계정에 연결되어 있습니다. 웹사이트에서 해당 계정으로 로그인해 라이선스를 옮긴 다음 여기서 다시 로그인해 주세요.",
      licenceSettings: "라이선스 설정 열기",
      continueFree: "무료 액세스로 계속",
      signInAgain: "다시 로그인"
    },
    workspace: {
      title: "작업 공간 이름 정하기",
      lead: "결과물, 메모리, 작업, 기록 등 에이전트가 하는 모든 일은 이 컴퓨터의 폴더 하나에 저장됩니다.",
      forOrg: "{{org}}용으로 설정 중",
      name: "작업 공간 이름",
      folder: "폴더",
      browse: "찾아보기",
      hint: "적절한 기본값입니다. 둘 다 나중에 설정에서 바꿀 수 있습니다.",
      readAs: "기술 사용자입니까, 일반 사용자입니까?",
      plain: "일반 사용자",
      plainDesc: "역할, 작업, 확인이 필요한 일을 쉬운 말로 보여 줍니다. ID와 경로는 클릭 한 번으로 볼 수 있습니다.",
      technical: "기술 사용자",
      technicalDesc: "모델 ID, 세션 ID, 원본 경로를 그 자리에 바로 보여 줍니다.",
      engine: "{{godName}}의 엔진",
      engineHint: "{{godName}}을(를) 실행하는 AI 엔진입니다. 다른 에이전트는 나중에 다른 엔진을 쓸 수 있습니다.",
      model: "모델",
      avail: {
        installed: "설치됨",
        installs: "첫 시작 시 설치",
        missing: "설치 안 됨"
      },
      engineMissing: "{{label}}이(가) 이 컴퓨터에 설치되어 있지 않고, 앱에 해당 설치 프로그램도 없습니다. 먼저 설치한 뒤 다시 확인하거나, 첫 시작 시 자동으로 설치되는 Claude Code를 선택하세요.",
      checkAgain: "다시 확인",
      installDocs: "설치 안내",
      errFolder: "먼저 작업 공간 이름을 정하세요.",
      errCreate: "작업 공간 폴더를 만들 수 없습니다.",
      later: "저장소, 알림, 잠자기 방지는 작업 공간을 연 뒤 설정에서 찾을 수 있습니다.",
      readAsHint: "표현만 바뀌고 할 수 있는 일은 바뀌지 않습니다. 어느 쪽을 골라도 같은 정보와 같은 컨트롤이 표시됩니다.",
      errSpace: "폴더 이름에는 공백을 넣을 수 없습니다.",
      useSuggestion: "{{suggestion}} 사용"
    },
    team: {
      title: "오케스트레이터 소개",
      lead: "{{godName}}은(는) 처음부터 함께 시작해 오피스를 운영하는 에이전트입니다. 에이전트는 작업 공간에서 언제든 더 채용할 수 있습니다.",
      orchestrator: "오케스트레이터",
      orchestratorLine: "모든 메시지를 전달하고, 보드를 관리하며, 예산과 회로 차단기를 맡습니다.",
      firstAgentLine: "첫 번째 에이전트입니다. 지금 역할을 정하거나, {{godName}}이(가) 첫 작업을 바탕으로 지시하게 하세요.",
      change: "변경",
      open: "작업 공간 열기",
      opening: "여는 중"
    },
    orchestrator: {
      title: "오케스트레이터 소개",
      lead: "에이전트 하나가 나머지를 이끕니다. 팀이 하는 모든 일이 이 에이전트를 거치므로, 직접 설정해 둘 가치가 있습니다.",
      factRoute: "사용자와 에이전트 사이, 그리고 에이전트끼리 주고받는 모든 메시지를 전달합니다.",
      factBoard: "작업 보드를 관리하고, 일을 나눠 주고, 멈춘 일을 챙깁니다.",
      factBudget: "예산과 회로 차단기를 맡아 비용이 걷잡을 수 없이 나가지 않게 합니다.",
      nameLabel: "이름을 무엇으로 할까요?",
      nameHint: "지금부터 {{current}} 대신 이 이름을 씁니다. 이 에이전트가 보내는 모든 메시지에서 팀원에게 이 이름이 보이므로, 조직에서 아무도 쓰지 않는 이름이어야 합니다.",
      command: "명령",
      commandHint: "엔진을 시작하는 명령입니다. 이 컴퓨터에서 입력한 그대로 실행됩니다.",
      noInbox: "{{label}}은(는) 다른 에이전트의 메시지를 받을 수 없어, 이 엔진의 오케스트레이터는 일을 나눠 줄 수는 있어도 답을 받지 못합니다. 꼭 이 엔진이 필요한 경우가 아니라면 다른 엔진을 고르세요."
    },
    entry: {
      title: "Munder Difflin을 어떻게 사용하시겠습니까?",
      lead: "혼자 쓰도록 설정하거나 팀과 함께 설정하세요. 나중에 바꿀 수 있습니다.",
      teamTitle: "팀과 함께",
      teamDesc: "내 에이전트가 팀원의 에이전트에게 일을 넘기고, 오가는 일은 직접 승인합니다.",
      teamNeed: "관리자가 보낸 초대 코드가 필요합니다.",
      soloTitle: "혼자서",
      soloDesc: "모든 것이 이 컴퓨터에서 실행됩니다. 팀원도, 공유 두뇌도 없습니다.",
      soloNeed: "로그인하려면 이메일 주소가 필요합니다.",
      backToClassic: "클래식으로 돌아가기",
      wallTitle: "계속 사용하려면 계정을 설정하세요",
      wallLead: "이번 업데이트부터 계정이 필요합니다. 무료 계정이면 충분합니다. 에이전트, 에이전트의 메모리, 파일은 이 컴퓨터에 그대로 남습니다. 업로드되거나 삭제되는 것은 없으며, 다시 로그인하면 모두 그대로 있습니다.",
      wallSame: "이미 PRO 키나 팀 초대가 있습니까? 위의 두 가지 옵션을 그대로 사용하세요.",
      wallCertificate: "Munder Difflin이 서버와의 보안 연결을 확인하지 못했습니다. 이 컴퓨터의 날짜와 시간을 확인하세요. 날짜와 시간이 맞다면 네트워크나 보안 소프트웨어 관리자에게 {{host}} 허용을 요청한 뒤 다시 시도하세요. 작업 내용은 이 컴퓨터에 안전하게 보관되어 있습니다.",
      wallOffline: "로그인하려면 인터넷이 필요합니다. 작업 내용은 이 컴퓨터에 안전하게 보관되어 있습니다. 다시 연결한 뒤 시도하세요."
    },
    license: {
      title: "라이선스 키 입력",
      lead: "개인 플랜과 함께 받은 키입니다. 이 키로 이 컴퓨터를 활성화합니다.",
      label: "라이선스 키",
      whereIsIt: "키는 콘솔과 플랜 영수증에서 확인할 수 있습니다.",
      openConsole: "내 콘솔 열기",
      activate: "활성화",
      checking: "확인 중",
      retry: "다시 시도",
      active: {
        title: "플랜이 활성화되었습니다",
        sub: "이 컴퓨터에 라이선스가 적용되었습니다. 다음으로 에이전트가 일할 작업 공간을 설정하세요."
      },
      problem: {
        empty: "콘솔에 있는 라이선스 키를 입력하세요.",
        "looks-like-invite": "팀 초대 코드입니다. 뒤로 돌아가 팀 참여를 선택하세요.",
        "wrong-prefix": "라이선스 키는 MDS로 시작합니다. 전부 복사했는지 확인하세요.",
        "wrong-length": "라이선스 키는 MDS 뒤에 15자가 있습니다. 전부 복사했는지 확인하세요.",
        "bad-character": "라이선스 키에 쓰이지 않는 문자가 들어 있습니다. 콘솔의 키와 비교해 보세요.",
        "bad-checksum": "키에 오타가 있습니다. 콘솔의 키와 비교해 보세요."
      },
      error: {
        invalid: "서버에 등록되지 않은 키입니다.",
        used: "이 키는 이미 다른 컴퓨터에서 활성화되어 있습니다. 콘솔에서 해제한 뒤 다시 시도하세요.",
        expired: "플랜이 종료되었습니다. 콘솔에서 1개월 또는 1년을 구매하면 이 키를 다시 쓸 수 있습니다.",
        certificate: "Munder Difflin이 서버와의 보안 연결을 확인하지 못했습니다. 이 컴퓨터의 날짜와 시간을 확인하세요. 날짜와 시간이 맞다면 네트워크나 보안 소프트웨어 관리자에게 {{host}} 허용을 요청한 뒤 다시 시도하세요.",
        offline: "서버에 연결할 수 없습니다. 연결을 확인한 뒤 다시 시도하세요.",
        refused: "서버가 이 키를 거부했습니다.",
        unavailable: "이 빌드에서는 아직 키를 활성화할 수 없습니다. 버전 및 업데이트에서 앱을 업데이트한 뒤 다시 시도하세요.",
        server: "PRO 키를 추가하는 중 서버에 문제가 발생했습니다. 1분 후 다시 로그인해 주세요.",
        unauthorized: "이 설치를 확인할 수 없습니다. 다시 로그인해 주세요.",
        inactive: "PRO 라이선스가 활성 상태가 아닙니다. 계정 > 라이선스에서 결제를 확인해 주세요.",
        forbidden: "이 설치에서 해당 PRO 라이선스를 활성화할 수 없습니다. 계정 > 라이선스를 확인하거나 지원팀에 문의해 주세요.",
        other_account: "이 컴퓨터는 이미 다른 계정의 라이선스를 사용하고 있습니다."
      }
    },
    theme: {
      kicker: "에이전트가 사는 곳",
      title: "시뮬레이션을 고르세요.",
      titleMark: "시뮬레이션",
      lead: "에이전트가 살아가는 시뮬레이션입니다. 시뮬레이션은 결정론적입니다. 나중에 에이전트를 위한 나만의 시뮬레이션을 디자인할 수 있습니다.",
      fine: "설정에서 언제든 바꿀 수 있습니다.",
      picked: "선택됨",
      orchestratorLabel: "오케스트레이터",
      selected: "{{name}} 선택됨",
      office: "Munder Difflin",
      description: {
        office: "익숙한 공간에서 일을 진행하세요.",
        "wizard-school": "다음 멋진 아이디어에 작은 마법을 더하세요.",
        "open-seas": "동료들과 함께 항로를 정하세요.",
        playroom: "큰 아이디어. 작은 장난감.",
        "neon-district": "어둠이 내리면 무언가를 만드세요.",
        "executive-wing": "다음 계획을 실행에 옮기세요.",
        "hacker-house": "편하게 자리 잡고 무언가를 출시하세요."
      },
      minimal: {
        name: "미니멀",
        line: "미니멀한 것을 원하시나요? 이것이 도움이 됩니다.",
        detail: "사무실 없이, 에이전트의 일과 토큰, 질문, 작업을 한 보드에 보여 줍니다."
      }
    }
  },
  workspace: {
    title: "작업 공간",
    close: "닫기",
    lead: "에이전트가 하는 모든 일은 이 컴퓨터의 폴더 하나에 저장됩니다. 다른 작업 공간으로 전환하거나, 디스크에서 열거나, 새로 시작하세요. 전환하면 앱이 다시 로드됩니다.",
    current: "현재",
    recent: "최근",
    "switch": "전환",
    opening: "{{name}}을(를) 여는 중입니다. 앱이 다시 로드됩니다.",
    openAnother: "다른 작업 공간 열기",
    createNew: "새로 만들기",
    note: "두 버튼 모두 폴더를 고르게 합니다. 빈 폴더를 고르면 새 작업 공간이 시작되고, 작업 공간이 있는 폴더를 고르면 그 작업 공간이 열립니다.",
    errOpen: "이 폴더를 열 수 없습니다."
  },
  bundles: {
    title: "역할 번들 부여",
    sub: "클릭 한 번으로 에이전트의 역할에 필요한 모든 것을 부여합니다. 이후 기능에서 줄일 수 있습니다.",
    pickAgent: "에이전트",
    pickBundle: "번들",
    noAgents: "먼저 에이전트를 추가하세요.",
    grant: "부여",
    grantTo: "{{name}}에게 부여",
    willGrant: "부여할 MCP 서버 {{count}}개, 이미 켜진 서버 {{already}}개.",
    nothingToGrant: "부여할 항목이 없습니다. MCP 서버는 Claude Code에만 적용됩니다.",
    granted: "{{name}}에게 부여함: {{list}}.",
    nothingNew: "{{name}}에게 이 번들의 MCP 서버가 이미 모두 있습니다.",
    failed: "{{name}}에게 번들을 부여할 수 없습니다.",
    openAgent: "열기",
    alreadyHas: "이 에이전트에서 이미 켜짐",
    skillsNote: "스킬은 앱에 포함되어 있으며 다음 시작부터 모든 에이전트에서 켜집니다. 따로 부여할 필요가 없습니다.",
    toolsNote: "도구는 이 컴퓨터에 설치된 것에 따라 정해집니다. 설정의 필수 구성 요소에서 확인하세요.",
    designer: {
      label: "디자이너",
      blurb: "처음부터 끝까지 디자인 작업: 레퍼런스, 문서, 작업 공간의 파일."
    },
    "software-engineer": {
      label: "소프트웨어 엔지니어",
      blurb: "전체 기술 세트: 코드, git, GitHub, 문서, 데이터베이스, 감사 스킬."
    },
    "product-manager": {
      label: "프로덕트 매니저",
      blurb: "이슈, 메일과 캘린더, 웹 검색, 리뷰용 날짜 범위."
    },
    "frontend-developer": {
      label: "프런트엔드 개발자",
      blurb: "프레임워크 문서, 저장소, 오픈 소스 동향 파악을 위한 GitHub로 하는 UI와 UX 작업."
    },
    "founders-office": {
      label: "어시스턴트 · 창업자실",
      blurb: "커넥터와 이 컴퓨터: 메일, 캘린더, 검색, 파일, 앱 연동."
    },
    "community-manager": {
      label: "커뮤니티 매니저",
      blurb: "웹, 메일, GitHub를 읽고, 오늘, 어제, 이번 주 날짜 범위를 바로 씁니다."
    },
    "growth-hacker": {
      label: "그로스 해커",
      blurb: "검색, 웹, 데이터베이스, 그리고 성장 측정에 쓰는 이동 기간."
    },
    "demand-generation": {
      label: "수요 창출",
      blurb: "영업: 검색, 웹, 메일과 캘린더, 데이터베이스, 월 및 분기 기간."
    },
    "cold-outreach": {
      label: "콜드 아웃리치",
      blurb: "사람을 찾아 연락합니다: 검색, 웹, 메일과 캘린더."
    },
    cfo: {
      label: "CFO",
      blurb: "재무: 데이터베이스, 메일과 캘린더, 그리고 모든 월, 분기, 연 단위 기간."
    },
    legal: {
      label: "법무",
      blurb: "읽고 판단합니다: 웹, 검색, 작업 공간의 파일, 연 단위 기간."
    },
    includes: "{{role}} 포함 항목",
    counts: "서버 {{mcp}}개, 스킬 {{skills}}개, 도구 {{tools}}개",
    thisGrant: "이번 부여",
    toAdd: "추가할 서버",
    alreadyOn: "이미 켜짐",
    mcpNote: "이 버튼이 적용하는 부분입니다. 각 서버는 이 에이전트에서만 켜지며, 기능에서 줄일 수 있습니다."
  },
  prereq: {
    title: "필수 구성 요소",
    confirm: "이 컴퓨터에서 버전과 경로를 로컬로 확인합니다. 외부로 나가는 정보는 없습니다.",
    check: "지금 확인",
    checking: "확인 중",
    recheck: "다시 확인",
    office: {
      confirm: "{{office}}에 어떤 도구가 있는지 확인합니다. 아무것도 바꾸지 않습니다.",
      summary: "{{office}}에서 {{total}}개 중 {{found}}개 찾음",
      foot: "{{office}}에 없는 도구는 저희가 해결합니다. support@harnessmd.com으로 문의하세요.",
      noAnswer: "{{office}}에서 이 확인에 응답이 없었습니다. 나중에 다시 시도하고, 계속되면 support@harnessmd.com으로 문의하세요."
    },
    summary: "{{total}}개 중 {{found}}개 찾음",
    found: "찾음",
    missing: "찾을 수 없음",
    copied: "복사됨",
    docs: "문서",
    kind: {
      prerequisite: "필수 구성 요소",
      memory: "메모리 계층",
      engine: "에이전트 엔진"
    }
  },
  skills: {
    modeLabel: "설치됨 또는 찾아보기",
    installed: "설치됨",
    browse: "찾아보기",
    search: "스킬 검색",
    category: "카테고리",
    publisher: "게시자",
    allCategories: "모든 카테고리",
    allPublishers: "모든 게시자",
    refresh: "새로 고침",
    scanning: "이 컴퓨터를 검사하는 중",
    none: "아직 설치된 스킬이 없습니다.",
    noMatch: "일치하는 항목이 없습니다.",
    loadingCatalog: "카탈로그 불러오는 중",
    cachedCopy: "캐시된 사본 표시 중: {{error}}",
    count: "스킬 {{count}}개.",
    countShown: "스킬 {{count}}개, 처음 {{shown}}개 표시.",
    installNote: "설치하면 스킬이 이 컴퓨터의 Claude Code 스킬 폴더에 들어갑니다. 이 컴퓨터의 모든 에이전트는 다음 시작부터 이 스킬을 쓸 수 있습니다.",
    install: "설치",
    installing: "설치 중",
    installedToast: "{{name}}을(를) 설치했습니다.",
    installFailed: "스킬을 설치할 수 없습니다.",
    learnMore: "자세히 알아보기",
    openFolder: "폴더 열기",
    shipsWithApp: "앱에 포함되어 있습니다.",
    remove: "제거",
    removeTitle: "{{name}}을(를) 제거할까요?",
    removeBody: "이 컴퓨터에서 스킬 폴더를 삭제합니다. 에이전트는 다음 시작부터 이 스킬을 쓸 수 없습니다.",
    removedToast: "{{name}}을(를) 제거했습니다.",
    removeFailed: "스킬을 제거할 수 없습니다."
  },
  conn: {
    sub: "에이전트가 앱을 통해 접근하는 REST 엔드포인트입니다. 키는 앱 안에 보관됩니다.",
    add: "연결 추가",
    addKind: "{{kind}} 추가",
    loading: "불러오는 중",
    empty: "연결은 에이전트가 앱을 통해 접근하는 REST API입니다. 키는 암호화된 저장소에 보관되며 에이전트에게 전달되지 않습니다.",
    countLine: "연결 {{count}}개, 에이전트가 쓸 수 있는 연결 {{usable}}개.",
    label: "레이블",
    id: "ID",
    baseUrl: "기본 URL",
    baseUrlFixed: "{{kind}} 프리셋에 따라 설정됩니다.",
    auth: "인증",
    authFixed: "프리셋에 따라 설정됩니다.",
    authKind: {
      none: "없음 (공개 API)",
      bearer: "Bearer 토큰",
      header: "사용자 지정 헤더",
      github: "GitHub",
      prefix: "접두어가 있는 헤더",
      query: "쿼리 매개변수",
      basic: "HTTP 기본 인증"
    },
    header: "헤더 이름",
    secret: "시크릿",
    secretNote: "쓰기 전용: 암호화된 저장소에 저장되며 다시 표시되지 않습니다.",
    secretKeep: "저장된 키가 있습니다. 유지하려면 비워 두고, 바꾸려면 새 키를 붙여넣으세요.",
    enabled: "사용",
    enabledHint: "키가 저장되면 모든 에이전트가 사용 설정된 연결에 접근할 수 있습니다.",
    test: "테스트",
    ok: "연결됨",
    okStatus: "연결됨 ({{status}})",
    fail: "실패: {{error}}",
    testFailed: "테스트가 실행되지 않았습니다.",
    edit: "편집",
    remove: "제거",
    removeTitle: "{{label}}을(를) 제거할까요?",
    removeBody: "에이전트가 즉시 이 연결을 쓸 수 없게 됩니다. 저장된 키도 함께 삭제됩니다.",
    removed: "{{label}}을(를) 제거했습니다.",
    removeFailed: "연결을 제거할 수 없습니다.",
    added: "{{label}}을(를) 추가했습니다.",
    updated: "{{label}}을(를) 업데이트했습니다.",
    saveFailed: "연결을 저장할 수 없습니다.",
    errLabel: "연결의 레이블을 입력하세요.",
    errUrl: "기본 URL은 https:// (또는 http://localhost)로 시작해야 합니다.",
    errHeader: "헤더 이름에는 문자, 숫자, 하이픈만 쓸 수 있습니다.",
    pickTitle: "서비스 선택",
    pickSub: "프리셋마다 기본 URL과 인증 방식이 채워집니다. 그 밖의 서비스는 사용자 지정 REST API를 고르세요.",
    pickFoot: "다음 화면에서 모든 항목을 바꿀 수 있습니다.",
    youChooseUrl: "기본 URL 직접 입력",
    kind: {
      github: "GitHub API",
      "custom-rest": "사용자 지정 REST API",
      git: "Git 저장소"
    },
    pick: {
      git: "이 오피스가 비공개 저장소를 복제하고, 에이전트가 풀과 푸시를 할 수 있게 합니다. GitHub API를 호출하려면 GitHub API를 고르세요."
    },
    authWhy: {
      none: "요청에 아무것도 추가하지 않습니다. 키가 필요 없는 API용입니다.",
      bearer: "Authorization: Bearer와 키를 보냅니다. 가장 흔한 방식으로, Stripe, Notion, Sentry가 이 방식을 씁니다.",
      header: "지정한 헤더에 키만 담아 보냅니다. 문서에서 키 앞에 아무 단어도 없는 헤더를 보여 주면 이 방식을 고르세요. 문서에서 ID와 시크릿을 준다면 HTTP 기본 인증을 고르세요.",
      prefix: "지정한 헤더에 단어 하나와 키를 이어서 보냅니다. 문서에서 키 앞에 Token, ApiKey, SSWS가 붙어 있으면 이 방식을 고르세요.",
      query: "모든 URL에 키를 쿼리 매개변수로 붙여 보냅니다. 날씨, 뉴스, 지도 API에서 흔히 씁니다.",
      basic: "사용자와 키를 HTTP 기본 인증으로 보냅니다. Atlassian, Twilio, Mailgun은 이 방식으로 이메일과 토큰을 받습니다.",
      github: "Authorization: Bearer와 토큰을, GitHub REST API가 요구하는 두 헤더와 함께 보냅니다."
    },
    headerHint: "제공자 문서에 나온 헤더 이름입니다. 문자, 숫자, 하이픈만 쓸 수 있습니다.",
    prefix: "접두어",
    prefixHint: "한 단어입니다. 키 앞의 공백은 자동으로 추가됩니다.",
    param: "쿼리 매개변수",
    paramHint: "제공자 문서에 나온 매개변수 이름입니다.",
    user: "사용자",
    userHint: "쌍의 왼쪽 값으로, 보통 이메일입니다. 키는 오른쪽 값이며 암호화된 저장소에 보관됩니다.",
    probe: "테스트 경로",
    probeHint: "선택 사항입니다. 테스트 시 호출하는 기본 URL 아래의 읽기 전용 경로입니다(예: plans?count=1). 비워 두면 기본 URL 자체를 테스트합니다.",
    keyRejected: "키가 거부되었습니다({{status}}). 키를 확인하고, HTTP 기본 인증이라면 사용자도 확인하세요.",
    pathNotFound: "서비스에 연결했지만 테스트 경로를 찾을 수 없습니다(404). 키를 확인하려면 테스트 경로를 설정하세요.",
    sends: "전송되는 내용",
    sendsNothing: "요청에 아무것도 추가하지 않습니다.",
    sendsMasked: "별표 자리에 키가 들어갑니다. 키 자체는 다시 표시되지 않습니다.",
    docs: "{{kind}} 문서",
    errPrefix: "접두어는 문자, 숫자, 하이픈으로 된 한 단어여야 합니다.",
    errParam: "매개변수 이름에는 문자, 숫자, 점, 밑줄, 하이픈만 쓸 수 있습니다.",
    errUser: "쌍에 쓸 사용자를 콜론 없이 입력하세요.",
    errDuplicate: "이미 이 ID를 쓰는 연결이 있습니다. 레이블을 바꾸세요.",
    emptyTitle: "아직 연결이 없습니다",
    step1: "연결 추가를 누르세요.",
    step2: "서비스를 고르거나, 그 밖의 경우 사용자 지정 REST API를 고르세요.",
    step3: "키를 붙여넣고 저장한 뒤 테스트를 눌러 API 응답을 확인하세요."
  },
  limits: {
    title: "사용 한도",
    md: {
      plan: "무료",
      month: "이번 달",
      usedOf: "{{used}} / {{tokens}} 토큰",
      resets: "{{date}}에 초기화",
      tip: "이번 달 Munder Difflin 무료 토큰: {{pct}}% 사용",
      topup: "충전: 토큰 {{tokens}}, {{price}}",
      topupTip: "한 번 결제, 구독 없음: 이번 달 사용량이 0으로 돌아가고 한도가 토큰 {{tokens}}이(가) 됩니다. 무료 한도는 다음 달 초기화 때 돌아옵니다. 웹사이트가 열립니다."
    },
    chipNone: "한도",
    checking: "확인 중",
    checkNow: "지금 확인",
    checkNowTip: "지금 확인합니다. 각 엔진에는 최대 5분에 한 번 요청합니다.",
    upToAge: "최대 {{time}} 전 수치",
    ageTag: "{{time}} 전",
    asOf: "{{time}} 전 기준",
    minutes: "{{m}}분",
    hours: "{{h}}시간 {{m}}분",
    tabLocal: "로컬 오피스",
    tabCloud: "Cloud Office",
    h5: "5시간",
    weekly: "주간",
    weeklyLimit: "주간 한도",
    h5Limit: "5시간 한도",
    weeklyCredits: "주간 크레딧",
    used: "{{pct}}% 사용",
    left: "{{pct}}% 남음",
    noReading: "아직 수치 없음",
    notInstalled: "설치 안 됨",
    chipUnit: "사용 한도 데이터가 있으면 상단 막대에 사용 비율이 표시됩니다.",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "{{m}}분 후 초기화",
    resetsIn: "{{h}}시간 {{m}}분 후 초기화",
    resetsOn: "{{day}} {{time}} 초기화",
    resetPassed: "{{time}}에 초기화되었습니다. 이후 새 수치가 없습니다.",
    near: "한도 근접",
    reached: "한도 도달",
    notUpdated: "업데이트 안 됨",
    notAvailable: "사용할 수 없음",
    inTerminal: "터미널에서 확인",
    whyAntigravityTerminal: "Antigravity 터미널에서 /usage를 실행하면 사용 한도와 초기화 시간을 확인할 수 있습니다.",
    whyOpencode: "OpenCode는 앱이 읽을 수 있는 한도 정보를 제공하지 않습니다. OpenCode Go를 사용한다면 콘솔에서 확인하세요.",
    notInstalledOffice: "{{office}}에 {{engine}}이(가) 설치되어 있지 않습니다.",
    notInstalledHere: "이 컴퓨터에 {{engine}}이(가) 설치되어 있지 않습니다.",
    apiKeyNoLimits: "{{engine}}은(는) API 키로 로그인되어 있어 플랜 한도가 없습니다.",
    planApiKey: "API 키",
    grokNone: "앱이 시작된 뒤 Grok Build가 실행된 적이 없습니다. 다음 실행 후 수치가 표시됩니다.",
    grokNotRead: "이 버전의 Grok Build에서는 한도를 읽을 수 없습니다.",
    upToAgeMost: "대부분 최대 {{time}} 전 수치",
    planNoteHere: "이 컴퓨터에 로그인된 계정의 플랜입니다. 다른 방식으로 로그인한 에이전트는 다를 수 있습니다.",
    planNoteOffice: "이 오피스에 로그인된 계정의 플랜입니다. 다른 방식으로 로그인한 에이전트는 다를 수 있습니다.",
    lastSeenRunning: "{{engine}} 실행 중 마지막으로 확인됨",
    creditNote: "주간 크레딧 사용량",
    loading: "한도를 읽는 중입니다. 시간이 조금 걸릴 수 있습니다.",
    readFailed: "지금은 한도를 읽을 수 없습니다.",
    noLimits: "{{engine}}에서 보고한 한도가 없습니다.",
    claudeNone: "앱이 시작된 뒤 Claude Code 에이전트의 응답이 없었습니다. 다음 응답 후 미터가 채워집니다.",
    failedOld: "지금은 {{engine}}에서 읽을 수 없습니다. 이 수치는 {{time}} 전 것입니다.",
    failedNone: "지금은 {{engine}}에서 읽을 수 없습니다.",
    failedRetry: "지금 확인을 누르면 다시 시도합니다. 최대 5분에 한 번입니다.",
    notReadYet: "아직 {{engine}}의 수치가 없습니다.",
    officeNotRead: "지금은 {{office}}에 연결할 수 없습니다.",
    officeNotReadWhy: "연결할 수 없거나 이전 버전일 수 있습니다. 응답하면 수치가 표시됩니다.",
    foot: "Claude Code와 Codex의 수치는 에이전트가 작업하는 동안, Grok Build의 수치는 실행되는 동안 들어옵니다. Antigravity는 이 패널을 열 때 최대 5분에 한 번 읽습니다.",
    fromAgent: "{{agent}}의 마지막 응답 기준",
    askedEngine: "앱이 {{engine}}에 요청함",
    chipAria: "사용 한도. 한도에 가장 가까운 항목: {{engine}}, {{window}} {{pct}}퍼센트. {{reset}}",
    cellTip: "{{engine}}, {{window}}: {{pct}}% 사용. {{reset}}",
    showInBar: "상단 막대에 표시",
    show: "표시",
    engines: "엔진",
    office: "오피스",
    lookAll: "모든 엔진",
    lookClosest: "가장 가까운 것만",
    lookIcon: "아이콘만",
    officeLocal: "로컬",
    officeCloud: "클라우드",
    officeBoth: "모두"
  },
  chrome: {
    depth: "이 사용자에게 보이는 화면",
    depthTip: "이 사용자에게 보이는 화면입니다. 온보딩에서 고른 기술 사용자 또는 일반 사용자 답변을 따릅니다.",
    simple: "간단",
    technical: "기술",
    connected: "연결됨",
    reconnecting: "다시 연결 중",
    connectionTip: "팀과의 연결 상태입니다. 팀 화면을 엽니다.",
    windowMenu: "메뉴",
    themeLight: "라이트 테마",
    themeDark: "다크 테마",
    settings: "설정",
    version: "버전 {{version}}. 클릭하면 업데이트를 확인합니다",
    update: {
      downloading: "다운로드 중 {{pct}}%",
      restart: "v{{version}}, 재시작",
      update: "v{{version}}, 업데이트",
      download: "v{{version}}, 다운로드",
      checking: "확인 중",
      failed: "업데이트 확인 실패",
      latest: "최신"
    },
    latestToast: "최신 버전(v{{version}})을 사용 중입니다. 방금 확인했습니다.",
    startedTitle: "브라우저에서 v{{version}} 다운로드 중",
    startedBody: "다운로드가 끝나면 이 앱을 종료하고 현재 버전 위에 새 버전을 설치하세요. 앱을 열고 같은 프로젝트를 선택하세요. 에이전트, 메모리, 설정은 그대로 유지됩니다.",
    startedOn: "{{os}}에서",
    gotIt: "확인"
  },
  notice: {
    updateDownloaded: "업데이트 v{{version}} 다운로드 완료",
    restartToUpdate: "재시작하여 업데이트",
    updateAvailable: "v{{version}} 사용 가능",
    download: "다운로드",
    openReleases: "릴리스 열기",
    completed: "{{name}} 완료: {{summary}}",
    needsFix: "{{name}} 수정 필요: {{message}}",
    request: "{{machine}}의 {{name}}이(가) 작업을 보내려고 합니다:",
    message: "{{machine}}의 {{name}}이(가) 메시지를 보냈습니다:",
    allowOnce: "한 번 허용",
    updateDownloadedBody: "원할 때 재시작하세요. 자동으로 재시작되지 않습니다.",
    updateAvailableBody: "이 설치본은 스스로 업데이트할 수 없습니다. 릴리스 페이지에서 새 빌드를 받으세요.",
    whatsNew: "새로운 기능",
    readMore: "더 읽기",
    later: "나중에"
  },
  quit: {
    title: "지금 종료할까요?",
    runningOne: "에이전트 1명이 아직 실행 중입니다",
    runningMany: "에이전트 {{count}}명이 아직 실행 중입니다",
    body: "종료하면 실행 중인 모든 세션이 끝나고, 메모리에만 있던 저장되지 않은 진행 상황은 버려집니다. 각 세션 안의 대화는 세션이 끝날 때 사라집니다.",
    tip: "퇴근 시간은 안전하게 종료하는 방법입니다. 오케스트레이터가 모든 에이전트에게 작업을 커밋하고 메모리를 저장하게 하며, 모두 확인하면 앱이 스스로 닫힙니다. 잃는 것은 없습니다.",
    keep: "계속 실행",
    closingTime: "퇴근 시간",
    kill: "중단하고 종료",
    killing: "종료 중",
    errorStart: "퇴근 시간을 시작할 수 없습니다.",
    ctWorking: "마무리 중",
    ctSlow: "아직 마무리 중",
    ctDone: "저장했습니다. 내일 뵙겠습니다",
    ctBody: "오케스트레이터가 퇴근 시간을 알렸습니다. 모든 에이전트가 작업을 정리하고 메모리를 저장한 뒤 보고합니다. 잃는 것이 없다고 오케스트레이터가 확인한 뒤에만 앱이 닫힙니다.",
    ctDoneBody: "모든 에이전트가 메모리를 저장했고 오케스트레이터가 종료를 확인했습니다. 잠시 후 앱이 스스로 닫힙니다.",
    ctProgress: "에이전트 {{total}}명 중 {{acked}}명 확인",
    ctWaitingGod: "오케스트레이터를 기다리는 중",
    ctNone: "실행 중인 에이전트가 없습니다. 오케스트레이터를 기다리는 중",
    ctSlowHint: "시간이 걸리고 있습니다. 에이전트가 컨텍스트를 압축하는 중이거나 도구 호출을 처리하는 중일 수 있습니다. 계속 기다리거나, 데이터 손실을 감수하고 강제 종료하세요.",
    ctCancel: "취소하고 작업으로 돌아가기",
    ctForce: "지금 강제 종료",
    killAll: "모두 중단하고 종료",
    killBody: "모두 중단하고 종료를 누르면 실행 중인 모든 에이전트 세션이 즉시 끝납니다. 에이전트가 메모리에만 두고 아직 저장하지 않은 내용은 사라집니다.",
    killKeeps: "이미 저장된 작업, 메모리, 파일, 디스크의 대화 기록은 모두 남습니다. 그런 다음 앱이 닫힙니다."
  },
  boss: {
    label: "오케스트레이터 별칭",
    hint: "오케스트레이터가 보내는 모든 메시지에서 팀원에게 이 이름이 표시되며, 팀원의 에이전트도 이 이름으로 메시지를 보낼 수 있습니다. 조직 안에서 고유해야 합니다.",
    placeholder: "팀이 알아볼 수 있는 이름",
    save: "저장",
    saved: "저장됨",
    needed: "오케스트레이터에는 팀에서 아무도 쓰지 않는 이름이 필요합니다.",
    taken: "이미 사용 중입니다. 다른 이름을 고르세요.",
    checking: "확인 중",
    offline: "이 컴퓨터에 저장했습니다. 이 컴퓨터가 다시 연결되면 팀에 표시됩니다.",
    unsupported: "이 컴퓨터에 저장했습니다. 다음 서버 업데이트 후 팀에 표시됩니다.",
    yours: "내 오케스트레이터",
    err: {
      empty: "이름을 입력하세요.",
      short: "2자 이상이어야 합니다.",
      long: "최대 24자입니다.",
      chars: "문자, 숫자, 공백, 마침표, 아포스트로피만 사용할 수 있습니다."
    }
  },
  name: {
    label: "이름",
    hint: "팀원에게는 메시지 옆과 팀원 명단에 이 이름이 표시됩니다.",
    placeholder: "팀에서 불리는 이름",
    save: "저장",
    saved: "저장됨",
    cleared: "지웠습니다. 팀원에게는 대신 이 컴퓨터의 이름이 표시됩니다.",
    needed: "팀원에게 아직 이름이 표시되지 않습니다. 대신 이 컴퓨터의 이름이 표시됩니다.",
    certificate: "Munder Difflin에서 서버와의 보안 연결을 확인하지 못했습니다. 이 컴퓨터의 날짜와 시간을 확인하세요. 날짜와 시간이 맞다면 네트워크나 보안 소프트웨어 관리자에게 {{host}}을(를) 허용해 달라고 요청한 뒤 다시 시도하세요.",
    offline: "팀에 연결할 수 없어 아무것도 저장하지 않았습니다. 이 컴퓨터가 다시 온라인 상태가 되면 다시 시도하세요.",
    unsupported: "다음 서버 업데이트 후에 팀에 표시됩니다.",
    err: {
      length: "최대 80자입니다."
    }
  },
  updates: {
    state: {
      current: "최신 버전",
      available: "업데이트 있음",
      downloading: "다운로드 중",
      ready: "설치 준비됨",
      checking: "확인 중",
      failed: "확인 실패"
    },
    whatsNew: "새로운 기능",
    byHand: "직접 설치하기"
  },
  market: {
    tabsLabel: "기능 보기",
    tab: {
      market: "마켓플레이스",
      installed: "설치됨",
      agents: "에이전트별 현황"
    },
    search: "마켓플레이스 검색",
    filterLabel: "종류",
    filter: {
      all: "전체",
      skill: "스킬",
      mcp: "MCP",
      tool: "엔진",
      plugin: "플러그인"
    },
    group: {
      workspace: "작업 공간 자체",
      engineering: "코드와 엔지니어링",
      documents: "문서와 글쓰기",
      design: "디자인과 미디어",
      research: "참고 자료와 리서치",
      cloud: "클라우드와 배포",
      security: "보안",
      engines: "에이전트를 실행할 엔진"
    },
    kind: {
      skill: "스킬",
      mcp: "MCP 서버",
      tool: "엔진",
      plugin: "플러그인"
    },
    install: "설치",
    installing: "설치 중",
    turnOn: "켜기",
    turningOn: "켜는 중",
    installed: "설치됨",
    on: "켜짐",
    chooseAgents: "에이전트 선택",
    openFolder: "폴더 열기",
    copyCommand: "명령어 복사",
    learnMore: "자세히 알아보기",
    noMatch: "카탈로그에 일치하는 항목이 없습니다.",
    installedToast: "{{name}}을(를) 설치했습니다.",
    installFailed: "{{name}}을(를) 설치할 수 없습니다.",
    onToast: "{{name}}이(가) 기본적으로 모든 에이전트에 켜졌습니다.",
    onFailed: "{{name}}을(를) 켤 수 없습니다.",
    copiedToast: "복사했습니다. 에이전트의 터미널에 붙여 넣으세요.",
    skillNote: "설치하면 스킬이 이 컴퓨터의 Claude Code 스킬 폴더에 들어갑니다. 해당 엔진을 쓰는 모든 에이전트가 다음 시작 때 이 스킬을 불러옵니다.",
    mcpNote: "서버를 켜면 작업 공간의 기본값이 됩니다. 한 에이전트에게만 주려면 에이전트 선택을 사용하세요.",
    engineNote: "앱은 엔진을 대신 설치하지 않습니다. 명령어를 복사해 직접 터미널에서 실행한 뒤 설정에서 컴퓨터를 확인하세요.",
    pluginNote: "플러그인은 Claude Code 세션 안에서 설치합니다. 명령어를 복사한 뒤 에이전트의 터미널에 붙여 넣으세요.",
    installedSkills: "이 컴퓨터의 스킬",
    installedMcp: "켜진 MCP 서버",
    manageSkills: "스킬 관리",
    scanning: "이 컴퓨터 확인 중",
    empty: {
      title: "아직 설치된 항목 없음",
      lead: "이 컴퓨터에서 스킬을 찾지 못했고 켜진 MCP 서버도 없습니다. 마켓플레이스에는 앱이 설치해 줄 수 있는 모든 항목이 있습니다.",
      s1: "마켓플레이스 탭을 여세요.",
      s2: "스킬을 고르고 설치를 누르세요. 이 컴퓨터의 Claude Code 스킬 폴더에 들어갑니다.",
      s3: "MCP 서버를 켜서 모든 에이전트에게 같은 도구를 주세요.",
      s4: "여기로 돌아와 무엇이 있고 누가 쓰는지 확인하세요.",
      action: "마켓플레이스 열기"
    },
    hero: {
      title: "직접 관리하는 카탈로그",
      chip: "엄선됨",
      lead: "여기 있는 모든 스킬, MCP 서버, 엔진, 플러그인은 이번 릴리스에 맞춰 검증되고 계속 최신으로 유지됩니다. 설치는 앱 자체 경로로 진행되며, 앱이 설치할 수 없는 항목은 대신 정확한 명령어를 보여 줍니다. 외부 서비스에 연결하려면 연결을, 에이전트에게 한 역할의 구성을 한 번에 부여하려면 역할 묶음을 여세요."
    }
  },
  voice: {
    noKey: "받아쓰기에는 무료 Groq API 키가 필요합니다. 클릭해 추가하세요.",
    title: "이 상자에 받아쓰기로 입력합니다. 클릭하거나 Option 키 ⌥를 길게 누르세요.",
    stop: "중지하고 전사",
    transcribing: "전사 중",
    busy: "다른 녹음이 진행 중입니다",
    hintLabel: "받아쓰기를 켜는 방법",
    setupTitle: "받아쓰기 설정",
    lead: "입력하는 대신 말하세요. 전사는 Groq에서 하며 무료 요금제로 충분하므로 카드 등록도, 비용도 없습니다.",
    s1: "무료 키 만들기:",
    s2: "아래에 붙여 넣고 저장",
    s3: "마이크를 클릭하고 말하기",
    shortcut: "또는 Option 키 ⌥만 잠시 눌렀다가 떼세요. 말한 내용이 이 상자에 들어가므로 보내기 전에 읽어 볼 수 있으며, Option을 다른 키와 함께 누르면 지금처럼 그대로 터미널에 전달됩니다.",
    holdHint: "{{key}} 길게 누르기",
    openSettings: "음성 설정 열기",
    keySaved: "키를 저장했습니다. 마이크가 준비되었습니다.",
    keyFailed: "키를 저장할 수 없습니다."
  },
  upgrade: {
    network: "네트워크",
    networkBody: "팀원, 그리고 내 에이전트가 팀원의 에이전트에게 넘기는 작업. 오가는 내용은 직접 승인합니다.",
    knowledge: "팀 지식",
    knowledgeBody: "팀 전체의 에이전트가 함께 읽고 채워 가는 하나의 두뇌."
  },
  plan: {
    pro: "PRO 플랜",
    max: "Max 플랜",
    daysLeft_one: "{{plan}}, {{count}}일 남음. {{date}}에 종료.",
    daysLeft_other: "{{plan}}, {{count}}일 남음. {{date}}에 종료."
  },
  switchTeams: {
    lead: "이 앱은 팀 플랜으로 전환됩니다.",
    proNote: "PRO 플랜은 계정 페이지에서 해지할 때까지 계속 유지됩니다.",
    generate: "초대 코드 생성",
    generateNote: "코드가 없으면 브라우저에서 {{console}}을(를) 엽니다.",
    cancel: "취소",
    done: "완료"
  },
  boot: {
    restoring: "에이전트를 복원하는 중… ({{count}}명 남음)",
    note: "각 세션을 중단된 지점부터 다시 연결하는 중입니다.",
    skip: "기다리지 않고 계속"
  },
  rail: {
    askedYou: "나에게 질문함",
    crashed: "비정상 종료",
    crashedWith: "{{code}}, {{age}} 전",
    finished: "완료",
    newFrom: "{{name}}에게서 새 항목 {{count}}개",
    nowHead: "{{name}} 현재 상태",
    ticketAssignee: "담당: {{name}}",
    ticketDepends: "기다리는 카드: {{count}}개",
    ticketCreated: "{{age}} 전 생성",
    ticketAsks: "질문: {{q}}",
    noSession: "세션 없음",
    contextPct: "컨텍스트 {{pct}}%",
    oneOnOne: "1:1",
    oneOnOneTitle: "나의 1:1, 오케스트레이터가 관여하지 않음",
    noteAdd: "메모 추가",
    noteEdit: "메모 편집",
    notePlaceholder: "비공개 메모입니다. 나만 볼 수 있습니다.",
    noteHint: "Enter 줄 바꿈 · ⌘ Enter 저장 · Esc 취소",
    save: "저장",
    cancel: "취소",
    noteSaved: "메모 저장됨",
    noteRemoved: "메모 삭제됨",
    renameFailed: "이름을 변경할 수 없음",
    menu: {
      open: "열기",
      message: "메시지…",
      hold: "1:1로 두기",
      release: "1:1 해제",
      rename: "이름 변경",
      archive: "보관",
      moveUp: "위로 이동",
      moveDown: "아래로 이동",
      exportFile: "파일로 내보내기…",
      updateFromFile: "파일에서 업데이트…"
    },
    dragToMove: "드래그해 {{name}} 이동",
    drop: {
      out: "놓으면 {{office}}에서 {{name}} 실행",
      back: "놓으면 {{name}}을(를) {{office}}(으)로 되돌림"
    },
    dragProject: "드래그해 {{name}} 프로젝트를 위아래로 이동",
    resize: "사이드바 크기 조정",
    resizeTitle: "드래그해 사이드바 너비를 바꾸세요. 더블 클릭하면 초기화됩니다."
  },
  askMe: {
    sectionLabel: "{{name}}이(가) 답을 기다리는 질문",
    answerThis: "여기서 답하기",
    answer: "답하기",
    loading: "작업 보드를 읽는 중…",
    dismissAll: "모두 닫기",
    dismissAllConfirm: "대기 중인 질문 {{count}}개를 모두 닫을까요? 질문은 기록으로 각 카드에 남습니다.",
    dismissedAll: "닫은 질문: {{count}}개.",
    dismissAllFailed: "{{total}}개 중 {{count}}개를 닫지 못했습니다. 아직 대기 중입니다.",
    dismissing: "닫는 중…",
    cancel: "취소",
    answerWith: "답변: {{choice}}",
    noneMine: "{{name}}의 질문이 없습니다.",
    seeAll: "모두 보기 ({{count}})"
  },
  agentTasks: {
    search: "이 에이전트의 작업 검색",
    statusLabel: "상태",
    windowLabel: "기간",
    window: {
      today: "오늘",
      week: "이번 주",
      month: "이번 달",
      all: "전체 기간"
    },
    when: {
      done: "완료: {{when}}",
      started: "시작: {{when}}",
      asked: "막힘, 질문함: {{when}}",
      blocked: "막힘: {{when}}",
      added: "추가: {{when}}"
    },
    empty: "아직 {{name}}의 작업 없음"
  },
  files: {
    note: "각 파일은 비밀번호가 걸린 링크로 전송되며, 이 앱이 열려 있는 동안 24시간 안에 한 번만 다운로드할 수 있습니다.",
    remove: "{{name}} 제거",
    checking: "확인 중",
    stillChecking: "잠시 기다리세요: 아직 파일을 확인하는 중입니다.",
    sendBlocked: "보낼 수 없는 파일이 있습니다. 해당 파일을 제거한 뒤 보내세요.",
    tooMany: "메시지 하나에 파일이나 폴더를 최대 {{max}}개까지 첨부하세요.",
    error: {
      notAbsolute: "읽을 수 없음",
      notAFile: "파일이나 폴더가 아님",
      unreadable: "읽을 수 없음",
      tooBig: "100MB 초과",
      tooManyEntries: "항목 5000개 초과",
      tooMany: "열린 링크가 너무 많음",
      noServer: "링크 없음",
      noTunnel: "링크 없음"
    },
    size: {
      bytes: "{{n}}바이트",
      kb: "{{n}}KB",
      mb: "{{n}}MB",
      gb: "{{n}}GB"
    },
    until: "{{when}}까지",
    state: {
      waiting: "대기 중",
      downloaded: "다운로드됨",
      expired: "만료됨",
      stopped: "중지됨",
      locked: "중지됨"
    },
    lockedTitle: "잘못된 비밀번호가 너무 많아 중지됨",
    stop: "중지",
    stopTitle: "이 링크를 지금 중지합니다. 파일은 컴퓨터에 그대로 남습니다.",
    stopped: "링크 중지됨",
    stoppedAll: "모든 링크 중지됨",
    downloading: "다운로드 중",
    open: "열기",
    openTitle: {
      editor: "편집기에서 열기"
    },
    tryAgain: "다시 시도",
    cleared: "7일 후 삭제됨",
    showIn: {
      darwin: "Finder에서 보기",
      win32: "파일 탐색기에서 보기",
      other: "폴더에서 보기"
    },
    dlError: {
      gone: "이 링크는 만료되었습니다. {{name}}에게 파일을 다시 보내 달라고 요청하세요.",
      password: "비밀번호가 맞지 않습니다. {{name}}에게 파일을 다시 보내 달라고 요청하세요.",
      busy: "지금 다른 곳에서 다운로드 중입니다. 잠시 후 다시 시도하세요.",
      unreachable: "상대 컴퓨터가 응답하지 않았습니다. {{name}}에게 앱을 열어 두라고 요청한 뒤 다시 시도하세요.",
      tooBig: "파일이 너무 커서 저장할 수 없습니다.",
      badLink: "이 링크는 올바르지 않아 보여 열지 않았습니다.",
      failed: "다운로드가 끝나지 않았습니다. 다시 시도하세요."
    },
    sharing: "{{n}}개 공유 중",
    sharingTitle: "이 컴퓨터에서 열린 링크: 파일과 페이지",
    popTitle: "열린 링크",
    to: "받는 사람: {{name}}",
    stopAll: "모두 중지",
    popNote: "파일 링크는 한 번만 다운로드할 수 있습니다. 페이지는 시간이 다 될 때까지 열려 있습니다. 앱을 종료하면 모두 중지됩니다.",
    toastDownloaded: "{{name}} 다운로드가 완료되었습니다. 링크는 사라졌습니다.",
    toastExpired: "{{name}}이(가) 시간 안에 다운로드되지 않았습니다. 링크는 사라졌습니다.",
    toastLocked: "{{name}}에 잘못된 비밀번호가 너무 많이 입력되었습니다. 링크가 중지되었습니다.",
    page: "페이지",
    pageOnce: "페이지, 한 번만 열림",
    "for": {
      people: "사람용",
      agents: "에이전트용",
      both: "사람과 에이전트용"
    },
    toastPageEnded: "{{name}} 페이지가 만료되었습니다. 링크는 사라졌습니다."
  },
  teammate: {
    tabs: "{{name}}: 채팅과 설정",
    tab: {
      chat: "채팅",
      settings: "설정"
    },
    openSettings: "설정",
    openSettingsTitle: "{{name}} 설정 열기",
    chat: {
      yourAgent: "내 에이전트",
      theirAgent: "{{name}}의 에이전트",
      empty: "아직 {{name}}와(과) 주고받은 메시지가 없습니다. 아래에 첫 메시지를 작성하세요.",
      loadFailed: "이 채팅을 읽을 수 없습니다.",
      retry: "다시 시도",
      sendFailed: "메시지를 보내지 못했습니다. 다시 시도하세요.",
      typed: "{{n}}/{{max}}자",
      copy: "이 메시지 복사",
      copyFailed: "메시지를 복사할 수 없습니다.",
      share: "이 메시지를 내 에이전트와 공유",
      refuseEmpty: "먼저 메시지를 작성하세요.",
      refuseLong: "메시지를 {{max}}자로 줄이거나 나머지는 파일 링크로 공유하세요."
    },
    share: {
      title: "에이전트와 공유",
      agent: "에이전트",
      noAgents: "공유할 에이전트가 없습니다. 먼저 에이전트를 추가하세요.",
      instruction: "에이전트가 할 일",
      instructionPlaceholder: "이 메시지로 무엇을 할지 적으세요",
      instructionHint: "비워 두어도 됩니다. 그러면 에이전트에게 메시지를 처리하라는 지시가 전달됩니다.",
      send: "공유",
      shared: "{{name}}와(과) 공유함"
    }
  },
  mateSettings: {
    saveFailed: "저장되지 않았습니다. 다시 시도하세요.",
    unread: "이 설정을 읽을 수 없습니다.",
    retry: "다시 시도",
    between: {
      title: "나와 {{name}} 사이",
      they: {
        off: "{{name}}의 메시지는 요청에서 허용을 기다립니다",
        listen: "{{name}}이(가) 할 수 있는 일: 배정된 내 에이전트에게 메시지 보내기(답장 없음)",
        converse: "{{name}}이(가) 할 수 있는 일: 배정된 내 에이전트와 대화",
        open: "{{name}}이(가) 할 수 있는 일: 배정된 내 에이전트와 대화하고 작업 맡기기",
        custom: "{{name}}이(가) 할 수 있는 일: 사용자 지정 권한 조합"
      },
      you: {
        off: "상대의 에이전트에게 메시지를 보낼 수 없음",
        listen: "내가 할 수 있는 일: 상대의 배정된 에이전트에게 메시지 보내기(답장 없음)",
        converse: "내가 할 수 있는 일: 상대의 배정된 에이전트와 대화",
        open: "내가 할 수 있는 일: 상대의 배정된 에이전트와 대화하고 작업 맡기기",
        custom: "내가 할 수 있는 일: 사용자 지정 권한 조합",
        held: "내 메시지는 {{name}}의 허용을 기다리는 중"
      },
      closing: "현재 내 상태({{status}})로 인해 지금은 이 연결이 닫혀 있습니다."
    },
    can: {
      title: "{{name}}이(가) 할 수 있는 일",
      line: "{{name}}에게만 적용됩니다. 내 상태가 여전히 우선합니다.",
      same: "모두와 동일 ({{word}})",
      sameLine: "모두에 대한 설정을 바꾸면 함께 바뀝니다."
    },
    answer: {
      title: "{{name}}에게 응답하는 에이전트",
      line: "{{name}}의 모든 메시지를 받아 처리하는 에이전트입니다.",
      follow: "모두와 동일",
      sameAs: "모두와 동일 ({{who}})",
      fromTemplate: "{{name}} 템플릿으로 만든 임시 에이전트",
      notRunningOption: "{{name}} (실행 중 아님)",
      fallback: "실행 중이 아니면 {{godName}}이(가) 메시지를 받습니다.",
      agentGone: "{{name}}이(가) 실행 중이 아니므로 다시 돌아올 때까지 {{godName}}이(가) 이 메시지를 받습니다.",
      templateGone: "해당 템플릿이 더 이상 이 컴퓨터에 없으므로 일반 임시 에이전트가 이 메시지를 받습니다.",
      templatesUnread: "저장된 템플릿을 읽을 수 없어 목록에 표시되지 않습니다."
    },
    instructions: {
      title: "{{name}}의 메시지에 대한 지침",
      hint: "{{name}}의 메시지가 올 때마다 그 앞에 응답하는 에이전트에게 전달됩니다. 최대 {{max}}자입니다.",
      placeholder: "예: 질문에는 답하되, 이 사람을 위해 코드를 변경하지는 마세요.",
      cut: "처음 {{max}}자만 저장되었습니다."
    }
  },
  teamSettings: {
    title: "팀 설정",
    invite: "사람 초대",
    saveFailed: "저장되지 않았습니다. 다시 시도하세요.",
    custom: "사용자 지정 조합이 설정되어 있습니다. 바꾸려면 하나를 선택하세요.",
    customWord: "사용자 지정 조합",
    status: {
      title: "내 상태",
      line: "지금 모두에게 적용됩니다. 여기 있는 다른 모든 설정보다 우선합니다.",
      hours: "시간 설정",
      open: {
        name: "업무 가능",
        line: "아래 설정에 따라 정해집니다."
      },
      converse: {
        name: "메시지만",
        line: "메시지를 서로 주고받습니다. 팀원이 보낸 것으로 여기서 작업이 시작되지는 않습니다."
      },
      listen: {
        name: "듣기만",
        line: "메시지를 받습니다. 내 에이전트는 팀원에게 메시지를 쓰지 않습니다."
      },
      off: {
        name: "방해 금지",
        line: "아무것도 보내지 않습니다. 팀원의 메시지나 요청은 요청에서 기다립니다."
      }
    },
    can: {
      title: "팀원이 할 수 있는 일",
      line: "개별 설정이 없는 모든 사람에게 적용됩니다.",
      off: {
        name: "없음",
        line: "상대의 메시지와 요청은 요청에서 허용을 기다립니다. 내 메시지는 상대에게 가지 않습니다."
      },
      listen: {
        name: "나에게 메시지",
        line: "상대의 에이전트가 나에게 메시지를 쓸 수 있습니다. 내 에이전트는 답장하지 않습니다."
      },
      converse: {
        name: "나와 대화",
        line: "메시지를 서로 주고받습니다. 작업 요청은 요청에서 승인을 기다립니다."
      },
      open: {
        name: "작업 요청",
        line: "메시지를 서로 주고받으며, 상대의 요청은 묻지 않고 여기서 작업을 시작합니다."
      },
      useTeam: "팀 기본값 사용"
    },
    answer: {
      title: "팀원에게 응답하는 에이전트",
      line: "개별 설정이 없는 한 팀원의 모든 메시지를 받아 처리하는 에이전트입니다.",
      limit: "“{{setting}}”에서 허용하는 일만 할 수 있습니다.",
      fallback: "실행 중이 아니면 {{godName}}이(가) 메시지를 받습니다. Slack 메시지도 같은 선택을 따릅니다.",
      unread: "이 설정을 읽을 수 없습니다."
    },
    people: {
      title: "사람",
      line: "사람을 열어 할 수 있는 일과 응답할 에이전트를 설정하세요.",
      canDefault: "{{line}} (내 기본값)",
      open: "{{name}}의 설정 열기",
      emptyAdmin: "콘솔에서 초대 코드를 만들어 참여할 사람에게 주세요. 참여하면 그 사람의 컴퓨터가 여기에 표시됩니다."
    },
    manage: {
      title: "팀 관리",
      line: "초대, 좌석, 제거는 브라우저의 콘솔에서 합니다."
    }
  },
  saveBar: {
    unsaved: "저장하지 않은 변경 사항",
    notSaved: "저장 안 됨",
    save: "저장",
    saving: "저장 중…",
    discard: "버리기",
    saved: "설정을 저장했습니다.",
    leaveTitle: "변경 사항을 저장할까요?",
    leaveBody: "이 페이지의 일부 설정이 아직 저장되지 않았습니다. 저장하거나, 버리고 계속하세요."
  },
  agentFile: {
    section: "에이전트 파일",
    "export": "내보내기",
    update: "파일에서 업데이트",
    hint: "이 에이전트를 파일 하나에 담습니다. 누구에게나 건네거나, 파일을 열어 이 에이전트를 변경하세요.",
    exportTitle: "{{name}} 내보내기",
    exportSub: "넣을 항목을 고르세요. 배지에 포인터를 올리면 자세한 내용이 보입니다. 키와 시크릿은 절대 들어가지 않습니다.",
    partsHeading: "파일에 들어가는 항목",
    parts: {
      configs: {
        title: "구성",
        travels: "역할, 목표, 모습, 엔진, 모델, 플래그, 전용 워크트리, 토큰 상한, 연결 이름이 들어갑니다. 키는 절대 들어가지 않습니다. 폴더 경로도 들어가지 않습니다."
      },
      mcpServers: {
        title: "MCP 서버",
        travels: "카탈로그 서버는 id로 들어갑니다. 사용자 지정 서버는 명령어로 들어가며, 읽는 시크릿의 이름만 포함하고 값은 절대 포함하지 않습니다."
      },
      skills: {
        title: "스킬",
        travels: "카탈로그 스킬은 id로 들어갑니다. 직접 작성한 스킬은 텍스트 파일로 들어갑니다."
      },
      memories: {
        title: "메모리",
        travels: "규칙, 메모, 인계 메모 파일이 텍스트로 들어갑니다. 세션 기록은 여기에 남습니다."
      },
      automations: {
        title: "자동화",
        travels: "이 에이전트를 대상으로 하는 일정과 웹훅입니다. 꺼진 상태로 도착하며, 웹훅은 받는 쪽에서 새 시크릿을 받습니다."
      },
      permissions: {
        title: "권한",
        travels: "실행 명령줄의 권한 플래그입니다. 파일을 여는 사람이 체크해야 적용됩니다."
      },
      cardNotes: {
        title: "카드 메모",
        travels: "이 에이전트 카드에 적힌 메모입니다."
      },
      catalog: {
        title: "카탈로그 선택 항목"
      }
    },
    memoriesWarning: "메모에 개인적인 내용이 있을 수 있습니다. 이 파일을 공유하기 전에 읽어 보세요.",
    extraSkills: "직접 작성한 다른 스킬",
    extraSkillsHint: "이 에이전트 폴더 밖에 보관된 스킬입니다. 선택한 것만 포함됩니다.",
    extraPicked: "{{n}}개 선택됨",
    extraAll: "모두 선택",
    extraNone: "모두 해제",
    tipPutIn: "클릭하면 파일에 포함합니다.",
    tipLeaveOut: "파일에 포함됨. 클릭하면 제외합니다.",
    scopeUser: "개인",
    scopeProject: "프로젝트",
    aboutHeading: "파일 정보",
    about: "용도",
    aboutPlaceholder: "파일을 여는 사람을 위한 한 줄 설명",
    author: "작성자",
    authorPlaceholder: "파일에 넣고 싶다면 이름을 적으세요",
    fileHeading: "파일",
    fileName: "이름",
    reading: "에이전트를 읽는 중…",
    size: "크기",
    sizeOf: "허용 {{max}} 중 {{size}}",
    tooBig: "이 파일은 한도를 넘어 다시 열 수 없습니다. 항목 하나의 선택을 해제하세요.",
    holdsNothing: "이 항목에는 파일에 넣을 내용이 없습니다.",
    leftOut: "제외됨",
    showFile: "파일 전체 보기",
    hideFile: "파일 숨기기",
    yes: "예",
    no: "아니요",
    holds: {
      role: "역할",
      goal: "목표",
      look: "외모",
      engine: "엔진",
      model: "모델",
      flags: "플래그",
      capabilities: "기능",
      isolate: "전용 워크트리",
      tokenLimit: "토큰 한도",
      connections: "연결",
      catalogServers: "카탈로그 서버",
      customServers: "사용자 지정 서버",
      catalogSkills: "카탈로그 스킬",
      customSkills: "직접 작성한 스킬",
      skillFiles: "스킬 파일",
      rules: "규칙, 글자 수",
      notes: "메모, 글자 수",
      handoff: "인계 메모, 글자 수",
      schedules: "일정",
      webhooks: "웹훅",
      permissionFlags: "권한 플래그",
      permissionEngine: "대상 엔진",
      note: "카드 메모, 글자 수"
    },
    saveFile: "파일 저장",
    copy: "복사",
    saveTemplate: "템플릿으로 저장",
    saved: "파일을 저장했습니다.",
    saveFailed: "파일을 저장할 수 없습니다.",
    copied: "복사했습니다. 원하는 곳에 붙여넣으세요.",
    copyFailed: "파일을 복사할 수 없습니다.",
    exportFailed: "이 에이전트를 읽을 수 없습니다.",
    templateTitle: "{{name}}을(를) 템플릿으로 저장",
    templateSub: "템플릿은 보관해 두는 에이전트 파일입니다.",
    templateName: "템플릿 이름",
    templateAbout: "용도",
    templateTicks: "이 템플릿으로는 화면 앞에 아무도 없어도 에이전트를 만들 수 있습니다. 에이전트는 여기서 선택한 항목만 받습니다.",
    templateNameMissing: "템플릿 이름을 입력하세요.",
    templateSave: "템플릿 저장",
    saving: "저장 중…",
    templateSaved: "내 템플릿에 저장했습니다.",
    templateFailed: "템플릿을 저장할 수 없습니다.",
    back: "뒤로",
    review: {
      heading: "이 파일이 바꾸는 내용",
      count: "{{total}}개 중 {{ticked}}개 선택됨",
      loading: "파일을 읽는 중…",
      empty: "이 파일은 여기서 아무것도 바꾸지 않습니다.",
      planFailed: "이 파일이 무엇을 바꿀지 파악할 수 없습니다.",
      now: "현재",
      fromFile: "파일 내용",
      nothingNow: "없음",
      runsCode: "코드 실행",
      readFirst: "먼저 읽기",
      nextStart: "다음 시작 시",
      nextStartNote: "'다음 시작 시'로 표시된 행은 에이전트가 다음에 시작할 때 적용됩니다.",
      inForm: "위 양식에 있음",
      formNote: "이 항목은 위 양식에 있습니다. 거기서 바꾸세요.",
      lineNote: "여기서 선택한 플래그는 에이전트를 추가할 때 실행 명령줄의 플래그를 대신합니다.",
      runsCodeNote: "이 항목은 명령을 실행하거나 에이전트가 할 수 있는 일을 넓힙니다. 선택하기 전까지는 꺼져 있습니다. 먼저 전부 읽어 보세요.",
      missing: "이 오피스에 없는 항목: {{names}}",
      accept: "수락: {{label}}",
      showDetail: "전체 보기",
      hideDetail: "숨기기"
    },
    source: {
      fromFile: "파일에서",
      fromTemplate: "템플릿에서",
      opening: "여는 중…",
      hint: "파일이 양식을 채우고, 그 밖에 추가할 항목을 보여 줍니다. 에이전트 추가를 누르기 전에는 아무것도 시작하지 않습니다.",
      openFailed: "그 파일을 열 수 없습니다.",
      loaded: "출처: {{source}}",
      oldFormat: "이전 형식의 고용 파일",
      clear: "파일 제거"
    },
    templates: {
      heading: "내 템플릿",
      loading: "템플릿을 읽는 중…",
      loadFailed: "템플릿을 읽을 수 없습니다.",
      empty: "아직 템플릿이 없습니다. 에이전트를 열고 내보내기를 누른 다음 템플릿으로 저장을 누르세요.",
      pick: "사용",
      builtIn: "기본 제공",
      remove: "제거",
      removeConfirm: "다시 클릭하면 제거됩니다",
      removeFailed: "템플릿을 제거할 수 없습니다."
    },
    add: {
      filled: "이 파일로 양식을 채웠습니다. 원하는 대로 바꾸세요.",
      applyFailed: "파일을 적용할 수 없어 아무것도 시작하지 않았습니다.",
      stillReading: "아직 파일을 읽는 중입니다. 잠시 후 에이전트 추가를 다시 누르세요.",
      skipped: "파일에서 건너뛴 항목이 있습니다. {{reasons}}",
      picksQueued: "{{name}}에게 설치를 요청했습니다: {{names}}."
    },
    card: {
      heading: "이 파일의 다른 항목",
      hintAdd: "이 에이전트가 받을 항목을 선택하세요. 미리 선택된 항목은 없습니다. 이름을 선택하면 하는 일을 볼 수 있습니다.",
      hintUpdate: "바꿀 항목을 선택하세요. 이름을 선택하면 에이전트의 현재 값과 파일이 가져오는 값을 볼 수 있습니다.",
      nextStart: "일부는 에이전트가 다음에 시작할 때 적용됩니다. 이름을 선택하면 어느 것인지 볼 수 있습니다.",
      needsKey: "키 필요",
      here: "여기에 설정됨",
      notHere: "여기에 설정 안 됨",
      readAbout: "{{name}} 정보 읽기",
      connectionWhat: "파일을 만든 곳에서 에이전트가 이 연결을 사용했습니다. 파일에는 연결 이름만 있고 키는 절대 담기지 않습니다.",
      connectionId: "ID: {{id}}",
      connectionNeeds: "필요한 항목: {{what}}",
      connectionWhere: "연동의 '에이전트가 사용하는 앱'에서 추가합니다.",
      keyWhere: "키는 연동, 키와 시크릿, 시크릿 추가에서 위의 이름으로 넣습니다.",
      openSource: "소스 열기",
      promptHint: "아무 에이전트에게 보낼 메시지를 복사하세요. 필요한 항목을 추가하는 과정을 안내합니다. 이름만 담고 키는 절대 담지 않습니다.",
      copyPrompt: "프롬프트 복사",
      copied: "복사했습니다. 아무 에이전트에게 붙여넣으세요.",
      copyFailed: "클립보드에 접근할 수 없습니다.",
      groupPlugins: "플러그인",
      groupTools: "도구",
      groupUnlisted: "이 앱의 카탈로그에 없음",
      picksHint: "선택한 항목은 새 에이전트에게 메시지 하나로 설치를 요청합니다. 앱은 아무것도 실행하지 않습니다.",
      pickUnreviewed: "목록에 있음, 검토되지 않음",
      pickUnlisted: "이 앱의 카탈로그에 없음",
      pickUnlistedNote: "이 앱의 카탈로그에 없어 여기서 요청할 수 없습니다. 최신 카탈로그에는 있을 수 있습니다.",
      pickBy: "제작: {{maker}}",
      pickWhy: "이 에이전트에 필요한 이유"
    },
    flagsOtherEngine: "파일의 권한 플래그는 다른 엔진용이라 제외했습니다.",
    flagsRefused: "다음 플래그는 실행 명령줄에 넣을 수 없습니다: {{flags}}",
    updateTitle: "파일로 {{name}} 업데이트",
    updateSub: "적용을 누르기 전에는 아무것도 바뀌지 않습니다.",
    updateSubDone: "기록된 내용입니다.",
    chooseHint: "에이전트 파일을 열거나 템플릿을 선택하세요. 기록하기 전에 모든 변경 내용을 확인합니다.",
    apply: "선택한 {{n}}개 적용",
    nothingTicked: "변경 내용을 하나 이상 선택하세요.",
    confirmTitle: "선택한 항목을 {{name}}에 적용할까요? 선택: {{n}}개.",
    confirmRunsCode: "코드를 실행하거나 이 에이전트가 할 수 있는 일을 넓히는 선택 항목: {{n}}개.",
    confirmYes: "예, 적용",
    applying: "적용 중…",
    applyFailed: "파일을 적용할 수 없습니다.",
    result: {
      nothing: "기록된 것이 없습니다. 이 에이전트에 이미 모두 있습니다.",
      applied: "적용됨",
      card: "카드에 기록",
      skipped: "건너뜀",
      renameFailed: "이름을 바꾸지 못했습니다. {{error}}",
      lineNow: "현재 실행 명령줄",
      isolateLeft: "워크트리 설정은 그대로 두었습니다. 이 설정은 에이전트를 추가할 때 정해집니다.",
      waits: "일부는 {{name}}이(가) 다음에 시작할 때 적용됩니다. 세부 정보 패널에서 다시 시작하세요."
    },
    wrote: {
      name: "이름",
      role: "역할",
      goal: "목표",
      look: "외모",
      engine: "엔진",
      model: "모델",
      line: "실행 명령줄",
      note: "카드 메모"
    }
  },
  browser: {
    heading: "브라우저",
    lead: "이 컴퓨터의 모든 에이전트가 공유 브라우저 창인 Munder Difflin Browser를 쓸 수 있고, 당신도 쓸 수 있습니다. 전용 프로필을 쓰므로 당신의 Chrome, 그 비밀번호와 로그인은 절대 쓰지 않습니다.",
    guard: "에이전트는 다운로드, 결제, 로그인 페이지 앞에서 멈추고 물어봅니다.",
    firstUse: "처음 쓸 때 설치됩니다(약 215 MB). Vercel Labs의 agent-browser와 Google의 Chrome for Testing입니다. 모든 다운로드는 쓰기 전에 확인합니다.",
    notInOffice: "{{office}}에는 아직 브라우저가 없습니다. 이 컴퓨터의 에이전트는 쓸 수 있습니다.",
    install: "지금 설치",
    open: "브라우저 열기",
    switchNote: "스위치는 바로 적용됩니다. 에이전트의 지침은 다음 시작 때 바뀝니다.",
    agentOn: "브라우저 사용",
    agentOff: "꺼짐",
    state: {
      notInstalled: "아직 설치되지 않음",
      installing: "설치 중",
      installingMb: "설치 중, {{total}} MB 중 {{done}} MB",
      installed: "설치됨",
      opening: "여는 중",
      ready: "열림",
      failed: "다시 시도해야 함",
      unsupported: "이 컴퓨터에서는 아직 안 됨"
    }
  },
  catalog: {
    tab: {
      templates: "에이전트 템플릿"
    },
    hero: {
      eyebrow: "에이전트 템플릿",
      title: "이미 설정된 에이전트로 시작하세요",
      lead: "템플릿은 에이전트의 역할, 스킬, 서버, 규칙을 담은 파일 하나입니다. 내려받거나, 에이전트를 만들거나, 기존 에이전트를 업데이트하는 데 쓰세요.",
      count: "앱에 준비된 에이전트: {{count}}명.",
      cta: "에이전트 템플릿 열기"
    },
    search: "카탈로그 검색",
    shown: "{{total}}개 중 {{shown}}개",
    clear: "필터 지우기",
    kindLabel: "종류",
    filter: {
      all: "전체",
      mcp: "MCP 서버",
      skill: "스킬",
      plugin: "플러그인",
      tool: "도구",
      other: "기타 앱",
      featured: "추천"
    },
    builtIn: {
      title: "기본 제공",
      chip: "기본 제공",
      note: "기본 제공: 앱에 포함되어 있어 이 컴퓨터와 Cloud Office의 모든 에이전트가 사용합니다. 설치할 것이 없습니다."
    },
    featured: {
      title: "추천",
      seeAll: "{{n}}개 모두 보기"
    },
    purposeLabel: "용도",
    purposeAll: "모든 용도",
    engineLabel: "엔진",
    engineAll: "모든 엔진",
    risk: {
      low: "낮은 위험",
      medium: "중간 위험",
      high: "높은 위험",
      unreviewed: "검토 안 됨"
    },
    reviewedOnly: "검토된 항목만",
    jumpLabel: "글자로 이동",
    loading: "카탈로그를 읽는 중…",
    failedTitle: "카탈로그를 읽을 수 없습니다",
    failedLead: "읽을 수 있을 때까지 아무것도 표시되지 않습니다. 다시 시도하세요.",
    emptyTitle: "카탈로그가 비어 있습니다",
    emptyLead: "이 빌드에는 표시할 목록이 없습니다. 다시 시도하거나 앱을 업데이트하세요.",
    retry: "다시 시도",
    checkedOn: "목록 확인일: {{day}}.",
    dropped: "확인을 통과하지 못해 표시하지 않은 행: {{count}}개.",
    kind: {
      "mcp-server": "MCP 서버",
      skill: "스킬",
      "skill-pack": "스킬 팩",
      plugin: "플러그인",
      "subagent-set": "서브에이전트 세트",
      "hook-pack": "훅 팩",
      "status-line": "상태 줄",
      tool: "도구",
      agent: "에이전트 엔진",
      app: "앱"
    },
    tier: {
      "first-party": "공식",
      vendor: "공급업체",
      community: "커뮤니티"
    },
    engine: {
      any: "엔진 무관",
      every: "여기의 모든 엔진"
    },
    signIn: {
      none: "없음",
      key: "키",
      oauth: "웹에서 로그인"
    },
    ships: {
      instructions: "지침만",
      scripts: "스크립트",
      hooks: "훅",
      "bundled-server": "이 컴퓨터에서 실행되는 서버",
      "hosted-server": "호스팅 서버",
      binary: "프로그램",
      unknown: "알 수 없음"
    },
    detail: {
      maker: "제작자",
      kind: "종류",
      purposes: "용도",
      worksWith: "호환",
      signIn: "로그인",
      secrets: "시크릿 이름",
      ships: "포함 내용",
      licence: "라이선스",
      health: "상태",
      lastRelease: "최근 릴리스",
      lastPush: "최근 푸시",
      pinned: "확인한 버전",
      checkedAt: "확인일",
      id: "ID",
      source: "소스"
    },
    archived: "보관됨",
    notChecked: "확인 안 됨",
    openSource: "소스 열기",
    notReviewed: "목록에 있음, 검토되지 않음",
    notReviewedLead: "이 항목은 저희 쪽에서 아무도 열어 보지 않았습니다. 설치하기 전에 소스를 읽어 보세요. 앱은 이 항목을 위해 아무것도 실행하지 않습니다.",
    whoHeading: "사용 대상",
    localLead: "설치하면 기본적으로 모든 에이전트에서 이 서버가 켜집니다. 위의 스위치로 에이전트별로 설정합니다.",
    localMissing: "이 빌드의 목록에는 이 서버가 없습니다. 단계를 직접 따르거나 앱을 업데이트하세요.",
    manualHeading: "직접 설치",
    manualNone: "단계는 소스에 있습니다.",
    stepsLead: "설치하면 이 컴퓨터에서 다음을 이 순서대로 실행합니다. 먼저 읽어 보세요.",
    where: {
      title: "설치된 곳",
      hereBuiltIn: "기본 제공. 이 컴퓨터의 모든 에이전트가 가지고 있습니다.",
      hereInstalled: "설치됨. 이 컴퓨터의 에이전트가 사용할 수 있습니다.",
      hereNot: "이 컴퓨터에 설치되지 않았습니다. 설치하면 아래 단계를 여기서 실행합니다.",
      hereByHand: "이 컴퓨터에 설치되지 않았습니다. 아래처럼 직접 또는 에이전트로 설정하세요.",
      cloudInstalled: "{{office}}에 설치됨. 모든 에이전트가 사용할 수 있습니다.",
      cloudNot: "{{office}}에 설치되지 않았습니다. 설치하면 모든 에이전트를 위해 그곳에서 단계를 실행합니다.",
      cloudByHand: "{{office}}에 설치되지 않았습니다. 그곳의 에이전트에게 설정을 부탁하세요.",
      cloudUnread: "아직 읽지 않았습니다. {{office}}이(가) 깨어 있을 때 읽습니다.",
      cloudDone: "{{name}}이(가) {{office}}에 설치되었습니다.",
      cloudFailed: "{{office}}에서 설치가 끝나지 않았습니다."
    },
    stepsLeadOffice: "설치하면 {{office}}에서 모든 에이전트를 위해 다음을 이 순서대로 실행합니다. 먼저 읽어 보세요.",
    notInOffice: "{{office}}에는 설치할 수 없습니다. 오피스가 실행되는 머신용 설치 단계가 없습니다. 소스 페이지에 다른 설정 방법이 있을 수 있습니다.",
    inOfficeImage: "{{office}}에 기본으로 들어 있습니다. 설치할 필요 없이 에이전트가 바로 사용할 수 있습니다.",
    folderLead: "설치하면 이 폴더를 이 컴퓨터의 Claude Code 스킬 폴더에 복사합니다.",
    busyElsewhere: "다른 설치가 진행 중입니다. 끝날 때까지 기다리세요.",
    outputHeading: "출력 내용",
    failed: "설치하지 못했습니다.",
    promptHeading: "아무 에이전트에게 붙여넣으세요",
    promptNoDoor: "이 항목에는 설치 버튼이 없습니다. 아무 에이전트나 이 프롬프트로 설치할 수 있습니다.",
    promptFailed: "아무 에이전트나 이 프롬프트로 설치를 마칠 수 있습니다.",
    copyPrompt: "프롬프트 복사",
    promptCopied: "복사했습니다. 에이전트에게 붙여넣으세요.",
    copyFailed: "복사할 수 없습니다.",
    send: {
      agent: "에이전트",
      button: "이 에이전트에 설치",
      sent: "{{name}}의 대기열에 보냈습니다.",
      already: "이미 {{name}}의 대기열에 있습니다.",
      failed: "{{name}}의 대기열에 전달되지 않았습니다. 다시 시도하세요.",
      noAgents: "아직 보낼 에이전트가 없습니다. 먼저 에이전트를 추가하세요."
    },
    uninstall: {
      heading: "설치 제거",
      button: "설치 제거",
      confirm: "다시 누르면 설치 제거",
      armed: "아직 아무것도 제거하지 않았습니다.",
      busy: "설치 제거 중…",
      skillLead: "설치를 제거하면 이 컴퓨터에서 이 폴더를 삭제하며, 이후로는 어떤 에이전트도 이 스킬을 받지 않습니다. 에이전트와 그 밖의 작업은 그대로 남습니다.",
      localLead: "설치를 제거하면 작업 공간과 모든 에이전트에서 이 서버가 꺼집니다. 이 컴퓨터에서 삭제되는 것은 없으며, 에이전트와 그 밖의 작업은 그대로 남습니다. 다시 설치하면 켜집니다.",
      bundled: "이 스킬은 앱에 포함되어 있어 그대로 유지됩니다. 제거할 것이 없습니다.",
      promptLead: "앱은 이 항목이 이 컴퓨터에 있는지 알 수 없고, 안전하게 제거할 방법도 없습니다. 설치되어 있다면 아무 에이전트나 프롬프트로 제거할 수 있습니다.",
      showPrompt: "제거 프롬프트 보기",
      promptFailed: "아무 에이전트나 이 프롬프트로 제거를 마칠 수 있습니다.",
      send: "이 에이전트에서 설치 제거",
      done: "{{name}}의 설치를 제거했습니다.",
      doneToast: "{{name}} 설치 제거됨.",
      failed: "설치를 제거하지 못했습니다."
    },
    discretion: "{{thing}} 사용 여부는 직접 판단하세요. 신뢰할 수 있는 공급업체에서 제공하는지 확인하세요.",
    thing: {
      "mcp-server": "이 MCP 서버",
      skill: "이 스킬",
      "skill-pack": "이 스킬 팩",
      plugin: "이 플러그인",
      "subagent-set": "이 서브에이전트 세트",
      "hook-pack": "이 훅 팩",
      "status-line": "이 상태 줄",
      tool: "이 도구",
      agent: "이 에이전트 엔진",
      app: "이 앱"
    },
    installedEmpty: {
      title: "이 컴퓨터에 아직 설치된 항목이 없습니다",
      lead: "이 컴퓨터에서 에이전트가 사용할 수 있는 모든 스킬, MCP 서버, 플러그인, 도구와 마켓플레이스에서 설치한 항목이 여기에 표시됩니다.",
      s1: "마켓플레이스 탭을 여세요.",
      s2: "막대에서 종류를 고른 다음 항목을 여세요.",
      s3: "설치를 누른 다음 여기로 돌아오세요."
    },
    local: {
      lead: "카탈로그에 이 스킬이 없습니다. 이 컴퓨터가 알고 있는 정보는 다음과 같습니다.",
      noDescription: "이 스킬에는 설명이 없습니다.",
      engine: "엔진",
      where: "설치 위치",
      folder: "폴더",
      foundIn: "발견 위치",
      agents: "에이전트"
    },
    installedTab: {
      search: "설치된 항목 검색",
      refresh: "새로 고침",
      reading: "읽는 중",
      heading: {
        all: "이 컴퓨터의 모든 항목",
        skill: "이 컴퓨터의 스킬",
        mcp: "이 컴퓨터의 MCP 서버",
        plugin: "이 컴퓨터의 플러그인",
        tool: "이 컴퓨터의 도구"
      },
      none: {
        all: "이 컴퓨터에서 찾은 항목이 없습니다.",
        skill: "이 컴퓨터에서 찾은 스킬이 없습니다.",
        mcp: "이 컴퓨터에서 찾은 MCP 서버가 없습니다.",
        plugin: "이 컴퓨터에서 찾은 플러그인이 없습니다.",
        tool: "이 컴퓨터에서 찾은 도구가 없습니다."
      },
      noMatch: "일치하는 설치 항목이 없습니다.",
      off: "꺼짐",
      found: "이 컴퓨터에서 발견",
      skillCount: "스킬: {{count}}개",
      serverCount: "서버: {{count}}개",
      chip: {
        stdio: "로컬 실행",
        http: "웹 주소"
      },
      foundHere: "이 컴퓨터에 있음",
      project: "프로젝트",
      version: "버전",
      pluginId: "플러그인 ID",
      marketplace: "마켓플레이스",
      enabled: "켜짐",
      yes: "예",
      no: "아니요",
      notKnown: "알 수 없음",
      installedOn: "설치일",
      transport: "실행 방식",
      runs: {
        stdio: "이 컴퓨터의 프로그램 (stdio)",
        http: "웹 주소 (http)"
      },
      agent: "에이전트",
      foundIn: "발견 위치",
      command: "명령",
      foundAt: "발견 경로",
      how: "설치 주체",
      ranHere: "앱의 설치 버튼",
      pluginSkills: "이 플러그인의 스킬: {{count}}개",
      pluginServers: "이 플러그인의 MCP 서버: {{count}}개",
      noneListed: "없음.",
      leadPlugin: "카탈로그에 이 플러그인이 없습니다. 이 컴퓨터가 알고 있는 정보는 다음과 같습니다.",
      leadServer: "카탈로그에 이 서버가 없습니다. 이름과 발견된 파일만 표시하며, 앱은 서버 설정을 읽지 않습니다.",
      leadTool: "카탈로그에 더 이상 이 도구가 없습니다. 이 컴퓨터가 알고 있는 정보는 다음과 같습니다.",
      noDescriptionPlugin: "이 플러그인에는 설명이 없습니다.",
      uninstallLead: "이 컴퓨터에 설치되어 있지만 앱이 직접 안전하게 제거할 방법은 없습니다. 아무 에이전트나 이 프롬프트로 제거할 수 있습니다."
    }
  },
  agentTemplates: {
    lead: "템플릿은 저장된 에이전트 파일입니다. 내려받거나, 에이전트를 만들거나, 기존 에이전트를 업데이트하는 데 쓰세요. 기록하기 전에 모든 변경 내용을 확인합니다.",
    shipped: "기본 제공",
    search: "템플릿 검색",
    shown: "{{total}}개 중 {{shown}}개",
    noMatch: '"{{q}}"와(과) 일치하는 템플릿이 없습니다.',
    make: "에이전트 만들기",
    update: "에이전트 업데이트",
    download: "다운로드",
    noAgents: "아직 업데이트할 에이전트가 없습니다.",
    readFailed: "그 템플릿을 읽을 수 없습니다.",
    pickTitle: "어느 에이전트를 업데이트할까요?",
    pickSub: "{{name}} 템플릿 사용. 적용을 누르기 전에는 아무것도 바뀌지 않습니다.",
    detail: {
      loading: "템플릿을 읽는 중…",
      empty: "이 템플릿에는 이름만 있습니다.",
      role: "하는 일",
      goal: "목표",
      engine: "엔진",
      model: "모델",
      worktree: "전용 워크트리",
      tokenLimit: "토큰 한도",
      yes: "예",
      flags: "실행 플래그",
      goodAt: "잘하는 일",
      connections: "연결",
      connectionsNote: "이름만 담깁니다. 키는 절대 파일에 담기지 않습니다.",
      custom: "사용자 지정",
      files: "파일: {{n}}개",
      schedule: "일정",
      webhook: "웹훅",
      permissionsNote: "직접 선택해야 적용됩니다.",
      rules: "규칙",
      notes: "메모",
      handoff: "인계 메모",
      picksLoading: "카탈로그를 읽는 중…",
      picksNote: "에이전트를 만들 때 이 항목을 선택하면, 메시지 하나로 에이전트에게 설치를 요청합니다."
    },
    empty: {
      title: "아직 에이전트 템플릿이 없습니다",
      lead: "이 빌드에는 기본 템플릿이 없고 저장한 템플릿도 없습니다. 어떤 에이전트든 템플릿으로 보관할 수 있습니다.",
      s1: "에이전트를 여세요.",
      s2: "내보내기를 누르세요.",
      s3: "템플릿으로 저장을 누르세요."
    }
  },
  confirmSheet: {
    lead: "Cloud Office와 계정을 쓰려면 이 컴퓨터를 확인해야 합니다. 브라우저에서 한 번만 하면 됩니다.",
    doneWord: "확인됨",
    close: "닫기"
  }
};
const avatars$1 = {
  picker: {
    cast: "Munder Difflin",
    yours: "내 아바타",
    presets: "프리셋",
    showPresets: "프리셋 {{count}}개 보기",
    hidePresets: "프리셋 숨기기",
    "new": "새 아바타",
    newHint: "스프라이트 편집기에서 직접 그리세요",
    edit: "{{name}} 편집",
    customise: "이 프리셋 사용자 지정",
    empty: "아직 없습니다. 새로 만들거나 프리셋에서 시작하세요.",
    preset: "프리셋 {{n}}"
  },
  editor: {
    title: "스프라이트 편집기",
    titleEdit: "아바타 편집",
    name: "이름",
    namePlaceholder: "누구입니까?",
    preview: "카드",
    onTheFloor: "플로어에서",
    skin: "피부",
    faceShape: "얼굴형",
    eyes: "눈",
    eyeColour: "눈 색",
    brows: "눈썹",
    nose: "코",
    mouth: "입",
    lipColour: "입술 색",
    extras: "기타",
    blush: "볼터치",
    glasses: "안경",
    facialHair: "수염",
    none: "없음",
    hair: "머리",
    hairColour: "머리 색",
    wardrobe: "옷장",
    men: "남성",
    women: "여성",
    garment: "의상",
    colour: "색상",
    secondColour: "보조 색상",
    tie: "넥타이",
    noTie: "넥타이 없음",
    trousers: "바지",
    hex: "16진수",
    randomise: "무작위 생성",
    presets: "프리셋에서 시작",
    save: "아바타 저장",
    cancel: "취소",
    "delete": "삭제",
    deleteConfirm: "이 아바타를 삭제할까요? 이 아바타를 쓰는 에이전트는 Jim으로 돌아갑니다.",
    saveFailed: "아바타를 저장할 수 없습니다. 다시 시도하세요."
  }
};
const teamWindow$1 = {
  title: "팀",
  tip: "팀 ({{hint}})",
  unreadAria: "팀에서 온 읽지 않은 메시지 {{count}}개",
  directory: "팀원",
  newCount: "새 항목 {{count}}개",
  escHint: "Esc로 닫기"
};
const ide$1 = {
  search: {
    title: "검색",
    placeholder: "이 작업 공간에서 찾기",
    run: "찾기",
    caseTitle: "대소문자 구분",
    wordTitle: "단어 단위",
    regexTitle: "정규 표현식",
    none: "일치 항목 없음",
    count: "파일 {{files}}개에서 {{hits}}개",
    truncated: "처음 결과만 표시합니다. 나머지를 보려면 검색 범위를 좁히세요.",
    working: "검색 중…",
    hint: "입력하면 작업 공간의 모든 파일을 검색합니다. 파일 이름과 내용 모두 검색됩니다.",
    nameCount: "파일 이름 {{n}}개",
    sectionNames: "파일 이름",
    sectionText: "파일 내용"
  },
  status: {
    pathLabel: "파일 경로",
    position: "줄 {{line}}, 열 {{col}}",
    selected: "{{n}}개 선택됨",
    lines: "{{n}}줄",
    bytesTitle: "UTF-8 기준 이 버퍼의 크기",
    eolNone: "한 줄",
    eolMixed: "혼합 줄 끝",
    eolMixedTitle: "이 파일은 LF와 CRLF 줄 끝을 모두 사용합니다.",
    plainText: "일반 텍스트",
    unsaved: "저장 안 됨",
    saving: "저장 중",
    saveFailed: "저장 실패",
    onDisk: "저장 안 된 변경 없음",
    loadingFile: "파일을 여는 중…",
    save: "저장",
    branch: "브랜치"
  },
  keys: {
    title: "키보드",
    save: "이 파일 저장",
    newFile: "새 파일",
    findFile: "이름으로 파일 찾기",
    findText: "파일에서 텍스트 찾기",
    closeIde: "IDE 닫기",
    findInFile: "이 파일에서 찾기",
    replace: "이 파일에서 바꾸기",
    palette: "명령 팔레트",
    goToLine: "줄로 이동",
    goToSymbol: "기호로 이동"
  },
  create: {
    title: "새 파일",
    inFolder: "위치: {{folder}}",
    theWorkspace: "작업 공간 루트",
    placeholder: "name.ts 또는 docs/name.md",
    willCreate: "{{path}} 생성",
    willMakeFolders: "먼저 만들 폴더: {{folders}}",
    confirm: "만들기",
    creating: "만드는 중…",
    aimHere: "새 파일을 이 폴더에 만들기",
    badEmpty: "이름을 입력하세요.",
    badAbsolute: "이름은 작업 공간 기준 상대 경로이므로 맨 앞의 슬래시를 빼세요.",
    badTraversal: "이름에 . 또는 .. 폴더 단계를 쓸 수 없습니다",
    badFolderNotFile: "폴더 이름입니다. 슬래시 뒤에 파일 이름을 추가하세요.",
    badNullByte: "파일 이름에 쓸 수 없는 문자가 들어 있습니다.",
    badTooLong: "이름이 너무 깁니다.",
    badSpacePadded: "이름은 공백으로 시작하거나 끝날 수 없습니다.",
    noteNoExtension: "확장자가 없어 일반 텍스트로 열립니다.",
    noteNested: "슬래시를 쓰면 폴더가 만들어집니다.",
    noteHidden: "점으로 시작하므로 트리에서 기본적으로 숨겨집니다.",
    errExists: "{{folder}}에 같은 이름의 항목이 이미 있습니다.",
    errNoParent: "{{folder}} 폴더가 아직 없습니다.",
    errPermission: "{{folder}}에 쓸 권한이 없습니다.",
    errReadOnly: "{{folder}}은(는) 읽기 전용 파일 시스템에 있습니다.",
    errOutsideRoot: "작업 공간 밖을 가리키는 경로라 거부했습니다.",
    errNameRefused: "파일 시스템이 그 이름을 거부했습니다.",
    errNoSpace: "디스크에 남은 공간이 없습니다."
  },
  find: {
    names: "이름",
    text: "텍스트",
    namesTitle: "파일 찾기",
    placeholder: "파일 이름의 일부를 입력하세요",
    reindex: "파일 목록 다시 읽기",
    indexing: "파일 목록을 읽는 중…",
    indexed: "파일 {{n}}개",
    none: "일치하는 파일 없음",
    count: "{{n}}개 일치",
    indexTruncated: "파일 목록이 {{n}}개에서 멈춰 그 이후의 일치 항목은 표시되지 않습니다.",
    listTruncated: "{{total}}개 중 {{shown}}개 표시. 더 입력하면 범위를 좁힙니다."
  },
  md: {
    outline: "개요",
    outlineToggle: "제목 개요 보기",
    noHeadings: "이 문서에는 제목이 없어 이동할 곳이 없습니다. #으로 시작하는 줄이 제목이 됩니다.",
    untitledHeading: "(빈 제목)",
    words: "{{n}}단어",
    readingTime: "읽는 데 약 {{n}}분",
    tasks: "작업 {{total}}개 중 {{done}}개 완료"
  },
  frame: {
    home: "홈",
    close: "닫기",
    collapseAll: "모든 폴더 접기",
    resize: "드래그하여 사이드바 크기 조절",
    openFile: "파일 열기",
    homeSubtitle: "{{branch}}의 {{folder}} · {{count}}개 변경됨",
    changedCount: "{{count}}개 변경됨"
  },
  tabs: {
    closeOthers: "다른 탭 닫기",
    closeRight: "오른쪽 탭 닫기",
    duplicate: "탭 복제",
    reveal: "탐색기에서 보기",
    newHome: "새 탭",
    menu: "탭 작업"
  },
  side: {
    explorer: "탐색기",
    search: "검색",
    git: "소스",
    explorerTitle: "탐색기",
    searchTitle: "파일에서 검색",
    gitTitle: "소스 제어"
  },
  git: {
    changes: "변경 사항",
    history: "기록",
    compare: "비교",
    changesHint: "파일을 클릭하면 HEAD와 비교한 변경 사항을 볼 수 있습니다. 기록과 비교도 같은 방식으로 REV 탭을 엽니다."
  },
  quick: {
    placeholder: "이 작업 공간에서 파일 또는 텍스트 검색",
    files: "파일",
    inFiles: "파일 내용",
    commands: "명령",
    showAll: "검색 탭에서 {{n}}개 모두 보기",
    none: "{{query}}와(과) 일치하는 항목 없음"
  },
  home: {
    newFileHint: "이 폴더에",
    openFile: "파일 열기",
    openFileHint: "이름으로 찾기",
    findInFiles: "코드에서 검색",
    findInFilesHint: "모든 줄, 모든 파일",
    recent: "최근",
    changed: "변경됨",
    recentEmpty: "아직 연 항목이 없습니다."
  }
};
const responseStyle$1 = {
  title: "응답 스타일",
  desc: "모든 에이전트가 답할 때 따르는 지침입니다. 여섯 엔진 모두에 적용됩니다.",
  label: "스타일 지침",
  counter: "{{max}}자 중 {{used}}자",
  atCap: "한도에 도달했습니다. 더 추가하려면 지침을 줄이세요.",
  save: "스타일 저장",
  saved: "스타일을 저장했습니다.",
  couldNotSave: "저장할 수 없습니다. 다시 시도하세요.",
  reset: "기본값으로 재설정",
  usingDefault: "기본 지침을 사용 중입니다.",
  edited: "직접 수정했습니다.",
  claudeStyleLabel: "Claude Code 출력 스타일",
  claudeStyleDesc: "Claude Code에는 자체 출력 스타일 설정이 있습니다. 여기서 시작한 에이전트는 토큰을 아끼는 Concise를 사용합니다. 다른 엔진은 모두 위의 지침을 대신 받습니다.",
  claudeStyleOff: "끔 (Claude Code 기본값)",
  claudeStyleApplies: "에이전트가 다음에 시작하거나 다시 시작할 때 적용됩니다.",
  reach: "Claude, Codex, Gemini, Grok은 바로 다음 차례에 반영합니다. Cursor와 Copilot은 앱이 다음에 보내는 메시지부터 반영합니다."
};
const newFloor$1 = {
  title: "새 플로어: 어디서 시작할까요?",
  blurb: "플로어는 자체 창과 자체 프로세스에서 실행되는 하이브 하나입니다. 하이브가 들어 있는 폴더를 고르거나, 새 폴더를 고르면 앱이 그 안에 새 하이브를 만듭니다. 이 창의 하이브는 여기에 그대로 있으며, 다른 플로어에서 열린 하이브는 두 번 열 수 없습니다.",
  remembered: "기억된 폴더",
  free: "플로어로 열기",
  openHere: "이 플로어에서 열려 있음",
  openElsewhere: "다른 플로어에서 열려 있음 (pid {{pid}})",
  missing: "폴더 없음",
  opening: "여는 중…",
  openExisting: "기존 폴더 열기…",
  createNew: "새 폴더 만들기…",
  errCurrent: "그 폴더는 이 플로어가 이미 사용 중인 하이브입니다.",
  errHeld: "그 폴더는 다른 플로어(pid {{pid}})에서 열려 있습니다. 그 플로어를 먼저 닫거나 다른 폴더를 고르세요.",
  errSameData: "다른 플로어는 이 플로어의 데이터 폴더를 사용할 수 없습니다.",
  errInvalid: "이 앱에서 열 수 있는 폴더가 아닙니다.",
  errMkdir: "폴더를 만들 수 없습니다: {{detail}}",
  errNoSpawner: "하이브를 별도 플로어에서 여는 기능은 이 빌드에 아직 없습니다. 선택기와 잠금은 있으며, 플로어별 프로세스는 다음에 추가됩니다.",
  errSpawn: "새 플로어를 시작하지 못했습니다: {{detail}}"
};
const integrationActivity$1 = {
  slackIn: "{{where}}에서 {{who}}의 메시지",
  slackInDm: "{{who}}의 다이렉트 메시지",
  slackInAnon: "{{where}}에 메시지가 들어왔습니다",
  slackOut: "{{where}}에 답장을 게시했습니다",
  slackOutFailed: "{{where}}에 답장을 게시하지 못했습니다 ({{error}})",
  slackStartedPolling: "Slack을 시작했으며 일정 간격으로 새 메시지를 확인합니다",
  slackStartedSocket: "Slack을 실시간 연결로 시작했습니다",
  slackStartedWebhook: "Slack을 시작했으며 공개 링크로 이벤트를 받습니다",
  slackFailed: "Slack을 시작할 수 없습니다 ({{error}})",
  slackRefused: "Slack이 시작되지 않았습니다: {{error}}",
  slackStopped: "Slack이 중지되었습니다",
  slackTempNotQueued: "임시 에이전트가 Slack 메시지를 받지 못해 {{godName}}에게 전달했습니다",
  slackConnected: "실시간 연결이 열렸습니다",
  slackDisconnected: "실시간 연결이 닫혀 다시 연결하는 중입니다",
  slackRateLimited: "Slack이 속도를 줄이라고 요청해 확인 간격을 늘렸습니다",
  slackNote: "Slack: {{detail}}",
  slackSetByAgent: "{{agent}}이(가) Slack 설정을 바꿨습니다",
  agentChangeFailed: "{{agent}}이(가) 요청한 변경은 적용되지 않았습니다",
  webhookIn: "호출이 들어와 {{agent}}에게 전달했습니다",
  webhookInTemp: "호출이 들어와 임시 에이전트가 맡았습니다",
  webhookHeld: "호출이 들어와 승인을 기다리고 있습니다",
  webhookApproved: "보류된 호출을 승인해 {{agent}}에게 전달했습니다",
  webhookApprovedTemp: "보류된 호출을 승인해 임시 에이전트가 맡았습니다",
  webhookDeclined: "보류된 호출을 거절했습니다",
  webhookDone: "호출에 대한 응답이 호출자를 위해 준비되었습니다",
  webhookRefusedAuth: "호출을 거부했습니다: 시크릿 또는 서명이 일치하지 않습니다",
  webhookRefusedBody: "호출을 거부했습니다: 본문이 이 웹훅에 맞지 않습니다",
  webhookRefusedSize: "호출을 거부했습니다: 크기가 너무 큽니다",
  webhookRefusedRate: "호출을 거부했습니다: 1분 안에 호출이 너무 많습니다",
  webhookError: "호출에 상태 {{status}}(으)로 응답했습니다",
  webhookAddedByAgent: "{{agent}}이(가) 이 웹훅을 설정했습니다",
  webhookEditedByAgent: "{{agent}}이(가) 이 웹훅을 바꿨습니다",
  webhookSecretRotatedByAgent: "{{agent}}이(가) 이 웹훅에 새 시크릿을 지정했습니다",
  webhookRemovedByAgent: "{{agent}}이(가) 이 웹훅을 제거했습니다",
  connCall: "{{agent}}이(가) {{method}} 호출을 보냈고 {{status}} 응답을 받았습니다",
  connCallFailed: "{{agent}}이(가) {{method}} 호출을 보냈고 서비스가 {{status}}(으)로 응답했습니다",
  connUnreachable: "{{agent}}이(가) {{method}} 호출을 보냈지만 서비스에 연결할 수 없었습니다",
  connDenied: "{{agent}}의 요청을 거부했습니다: 이 연결이 꺼져 있거나 이 에이전트에 열려 있지 않습니다",
  connNoKey: "{{agent}}이(가) 사용할 수 없었습니다: 이 연결에 저장된 키가 없습니다",
  connBadRequest: "{{agent}}이(가) 보낸 {{method}} 호출을 오피스가 전달하지 않았습니다",
  connCallCut: "{{agent}}이(가) 보낸 {{method}} 호출이 응답을 다 받기 전에 끝났습니다",
  connTestOk: "테스트 통과, 서비스가 {{status}}(으)로 응답했습니다",
  connTestFailed: "테스트 실패, 서비스가 {{status}}(으)로 응답했습니다",
  connTestUnreachable: "테스트 실패, 서비스에 연결할 수 없었습니다",
  secretRead: "{{agent}}이(가) 읽었습니다",
  secretMissing: "{{agent}}이(가) 요청했지만 이 이름으로 저장된 값이 없습니다"
};
const quitWarning$1 = {
  title: "지금 종료할까요?",
  runningOne: "에이전트 1명이 아직 실행 중",
  runningMany: "에이전트 {{count}}명이 아직 실행 중",
  killBody: "'모두 중단하고 종료'는 실행 중인 모든 에이전트 세션을 한꺼번에 끝냅니다. 에이전트가 메모리에 갖고 있던 저장되지 않은 내용은 사라집니다.",
  killKeeps: "이미 저장된 작업, 메모리, 파일, 디스크의 대화 기록은 모두 그대로 남습니다. 그런 다음 앱이 닫힙니다.",
  keep: "계속 실행",
  killAll: "모두 중단하고 종료",
  killing: "중단하는 중..."
};
const paywall$1 = {
  v2: {
    title: {
      sidebar: "에이전트가 <m>한 달 내내</m> 일하게 하세요",
      limit: "에이전트가 이번 달 <m>무료 한도</m>에 닿았습니다",
      firstrun: "에이전트를 <m>회사처럼</m> 운영하세요",
      ended: "다시 오셨네요. 오피스가 <m>보고 싶어 했어요</m>",
      rent: "<m>Cloud Office</m> 빌리기"
    },
    sub: {
      sidebar: "무료 Pro는 이달 토큰 한도에서 멈춥니다. PRO는 토큰 한도가 없습니다.",
      limit: "PRO를 구매하면 지금 바로 다시 일합니다. 무료 Pro는 {{date}}에 돌아옵니다.",
      limitNoDate: "PRO를 구매하면 지금 바로 다시 일합니다.",
      firstrun: "오피스가 준비됐습니다. 요금제를 고르거나 무료로 시작하세요.",
      ended: "PRO 라이선스가 끝났습니다. 에이전트와 파일은 이 컴퓨터에 그대로 있습니다.",
      rent: "두 요금제 모두 지금 쓰는 Pro의 모든 것을 포함합니다."
    },
    ctx: {
      free: "무료 Pro",
      resets: "{{when}} 초기화",
      resetsOn: "{{date}}에 초기화",
      backOn: "{{date}}에 돌아옴",
      ready: "오피스가 준비됐습니다",
      ended: "PRO 라이선스 {{date}} 종료",
      endedNoDate: "PRO 라이선스가 끝났습니다",
      yours: "내 요금제: Pro"
    },
    bill: {
      yearly: "연간",
      save: "두 달 무료",
      billedYearly: "연 {{price}} 청구",
      billedYearlySeat: "좌석당 연 {{price}} 청구"
    },
    pro: {
      pick: "추천",
      why: "에이전트가 한 달 내내 일합니다. 토큰 한도 없이.",
      c1: "일을 나눠 주는 오케스트레이터",
      c2: "일정이나 웹훅으로 도는 자동화",
      c3: "의미로 검색하는 공유 메모리",
      c4: "어느 앱에서든 캡처, 녹음, 받아쓰기",
      moreT: "Pro에 포함된 것",
      c5: "1만 개 이상의 도구, API, MCP와 연동",
      c5d: "에이전트가 이미 쓰는 앱과 서비스 안에서, 그 API와 MCP 서버를 통해 일합니다.",
      launch: "출시 기념 가격"
    },
    cloud: {
      all: "Pro의 모든 것",
      grow: "최대 vCPU {{cpu}}개, 메모리 {{mem}} GB, 디스크 {{disk}} GB까지 늘어납니다.",
      on: "항상 켜짐",
      still: "계속 일하는 중",
      why: "내 오피스를 우리 컴퓨터에서, 밤낮없이.",
      c1: "Pro의 모든 것, 토큰 한도 없이",
      c2: "컴퓨터가 잠든 동안에도 에이전트가 일함",
      c3: "vCPU {{cpu}}개, 메모리 {{mem}} GB, 디스크 {{disk}} GB",
      moreT: "Max에 포함된 것",
      moreI: "Pro의 모든 것, 그리고 나만의 Cloud Office.",
      m1d: "오피스가 우리 머신에서 돌아가므로 컴퓨터가 잠든 동안에도 에이전트가 계속 일합니다.",
      m2: "머신",
      m2d: "vCPU {{cpu}}개, 메모리 {{mem}} GB, 디스크 {{disk}} GB.",
      m3: "커질 여유",
      c4: "클라우드에 있는 전용 오케스트레이터",
      m4: "전용 오케스트레이터",
      m4d: "이 컴퓨터에서처럼 에이전트 하나가 그곳에서 일을 나눠 줍니다.",
      os: "Linux 운영 체제 ({{os}})",
      m6: "운영 체제",
      agents: "머신이 감당하는 만큼의 에이전트가 24시간 일합니다",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "에이전트당 요금 없음",
      f3: "어떤 크기든 팀 샌드박스",
      you: "내 오피스",
      their: "{{name}}의 오피스",
      p1: "가격 페이지 맡아 줄래요?",
      p2: "완료: 가격 페이지",
      why: "팀의 오피스들이 함께 일합니다.",
      c1: "모든 좌석에 Pro",
      c2: "팀원의 에이전트가 파일과 일을 주고받음",
      c3: "팀 전체에 관리자 한 명",
      moreT: "Teams에 포함된 것",
      m1d: "팀원 모두가 Pro의 모든 기능을 받습니다.",
      m2: "함께 일하는 에이전트",
      m2d: "팀원의 에이전트가 서로 대화하고 파일과 일을 주고받습니다. 머신 사이는 암호화됩니다.",
      m3: "관리자 한 명",
      m4: "초대로 받는 좌석",
      m4d: "팀원은 관리자가 준 초대 코드로 참여합니다.",
      m5d: "좌석에만 비용을 내고, 에이전트에는 내지 않습니다.",
      cloudAddon: "Cloud Office 추가 옵션",
      cloudMachine: "영원히 실행되는 컴퓨터, vCPU 2개, 메모리 4 GB, 디스크 100 GB",
      cloudAgents: "팀의 에이전트를 24시간 실행합니다",
      cloudOnTop: "Teams 좌석 요금에 추가"
    },
    cta: {
      cloud: "Max 받기",
      cloudUpgrade: "Max로 업그레이드"
    },
    free: {
      stay: "무료로 계속",
      back: "{{date}}에 돌아옴",
      cap: "매달 토큰 {{tokens}}까지 Pro 기능을 씁니다.",
      topupName: "충전",
      topupLine: "{{price}} 한 번 결제: 토큰 {{tokens}}, 사용량 초기화, 구독 없음.",
      topupBuy: "한 번 구매"
    },
    pay: {
      note: "각 버튼을 누르면 그 요금제가 선택된 채로 브라우저에서 웹사이트가 열립니다. 결제는 그곳의 Stripe 결제 화면에서 합니다. 가격은 세금 별도이며, 해당되는 경우 세금이 추가됩니다."
    },
    link: {
      invite: "초대 코드가 있습니다"
    },
    proof: {
      ghWhat: "오늘의 저장소",
      phWhat: "오늘의 제품"
    },
    more: {
      link: "더 보기",
      aria: "{{plan}} 더 보기"
    }
  },
  title: "에이전트를 회사처럼 운영하세요",
  haveKey: "라이선스 키가 있습니다",
  buy: "PRO 구매",
  skip: "무료 버전으로 계속",
  fine: "한 번에 컴퓨터 한 대에서 사용합니다. 브라우저에서 결제 페이지가 열립니다.",
  newChip: "{{version}}의 새 기능",
  newShort: "새 기능",
  offer: {
    ends: "{{date}} 종료"
  },
  price: {
    monthly: "월 {{amount}}",
    anchor: "{{list}} 출시 특가: 365일 {{offer}}",
    was: "기존 365일 {{amount}}",
    listOnly: "연 {{amount}}",
    monthlyTerm: "또는 매월 {{amount}}",
    region: "국가별 가격",
    regionAnchor: "{{list}} 365일 {{offer}}",
    parity: "*{{country}}의 구매력에 맞춰 조정된 가격입니다."
  },
  why: {
    local: "내 컴퓨터에서 실행",
    switchBack: "언제든 되돌리기 가능",
    updates: "업데이트 포함"
  },
  road: {
    title: "출시 예정",
    today: "현재 PRO 기능",
    sandboxes: "샌드박스",
    next: "다음",
    browser: "브라우저 사용",
    brain: "Team Brain (팀)",
    mobile: "모바일 앱",
    computer: "컴퓨터 사용"
  },
  tour: {
    agents: {
      name: "에이전트",
      desc: "각 에이전트가 하는 일을 카드 한 장에서 확인하세요."
    },
    orchestrator: {
      name: "오케스트레이터",
      desc: "에이전트 하나가 지출 한도 안에서 작업을 배분합니다."
    },
    tasks: {
      name: "작업",
      desc: "모든 작업은 담당자가 있는 카드입니다."
    },
    inbox: {
      name: "받은 편지함",
      desc: "직접 답해야 할 것만 답하세요."
    },
    automations: {
      name: "자동화",
      desc: "작업이 일정이나 웹훅에 따라 실행됩니다."
    },
    memory: {
      name: "메모리",
      desc: "플로어가 아는 것을 물어보세요. 의미로 검색합니다."
    },
    rooms: {
      name: "에이전트 룸",
      desc: "에이전트 하나와 실시간 터미널을 나란히 표시합니다."
    },
    capabilities: {
      name: "역량",
      desc: "클릭 한 번으로 적용하는 역할별 스킬 및 MCP 서버 묶음."
    },
    temps: {
      name: "임시 에이전트",
      desc: "한 가지 일에 에이전트를 고용하고, 일이 끝나면 떠납니다."
    }
  },
  rent: "Cloud Office 빌리기",
  alreadyPaid: "이미 결제하셨나요? 다시 로그인",
  recoverLead: "결제에 사용한 계정으로 로그인하여 이 설치에서 PRO를 활성화하세요.",
  upgradeReturnTitle: "새 요금제 확인",
  upgradeReturnLead: "새 요금제를 보려면 다시 로그인을 선택하세요."
};
const skillInstall$1 = {
  refused: {
    "too-many-files": "이 스킬의 파일 수가 이 설치 프로그램이 가져오는 최대 {{files}}개를 넘습니다.",
    "too-large": "이 스킬의 크기가 이 설치 프로그램이 가져오는 최대 {{mb}} MB를 넘습니다.",
    "file-too-large": "{{name}} 파일은 {{fileMb}} MB이며, 이 설치 프로그램은 최대 {{mb}} MB까지의 파일만 가져옵니다.",
    "too-deep": "이 스킬의 폴더 깊이가 이 설치 프로그램이 따라가는 최대 {{levels}}단계를 넘습니다."
  }
};
const terminal$1 = {
  starting: "{{name}}의 세션을 시작하는 중…",
  pathLinkFailed: "이 링크를 열 수 없습니다. 경로를 사용할 수 없거나 다른 컴퓨터의 경로일 수 있습니다.",
  cliMissing: {
    title: "이 컴퓨터에 {{label}}이(가) 설치되어 있지 않습니다.",
    customTitle: "이 컴퓨터에서 {{bin}} 명령을 찾을 수 없습니다.",
    npmWhat: "설치를 누르면 아래 터미널에서 이 명령을 실행합니다. 완료되면 로그인한 다음 에이전트를 시작하세요.",
    nodeWhat: "이 컴퓨터에 Node.js가 없습니다. 설치를 누르면 먼저 nodejs.org에서 Node.js {{version}} 버전을 받아 체크섬을 확인하고 설치한 뒤, 이 명령을 실행합니다. 완료되면 로그인한 다음 에이전트를 시작하세요.",
    nativeWhat: "설치를 누르면 {{label}} 자체 설치 프로그램을 실행합니다. Node.js는 필요 없습니다. 완료되면 로그인한 다음 에이전트를 시작하세요.",
    manualNodeWhat: "이 컴퓨터에 Node.js가 없고, 앱이 여기서 실행할 수 있는 설치 프로그램도 없습니다. nodejs.org에서 Node.js를 설치하고 터미널에서 아래 줄을 실행한 다음 다시 확인을 누르세요.",
    manualWhat: "앱에 {{label}} 설치 프로그램이 없습니다. 해당 문서의 안내대로 설치한 다음 다시 확인을 누르세요.",
    customWhat: "에이전트 설정의 명령을 확인하고 필요한 것을 설치한 다음 다시 확인을 누르세요.",
    failed: "설치가 코드 {{code}}(으)로 종료되었습니다. 마지막 출력 줄:",
    refused: "아무 일도 일어나지 않았습니다: {{error}}.",
    install: "설치",
    retry: "다시 시도",
    check: "다시 확인",
    working: "작업 중…",
    docs: "문서 열기"
  },
  cliLogin: {
    title: "계속하려면 로그인하세요",
    titleKey: "이 엔진에는 API 키가 필요합니다",
    deviceWhat: "링크를 열고 로그인한 뒤 페이지에 이 코드를 입력하세요. 사이트에서 승인되면 에이전트가 여기서 자동으로 시작됩니다.",
    browserWhat: "링크를 열고 그곳에서 로그인하세요. 사이트에서 승인되면 에이전트가 여기서 자동으로 시작됩니다.",
    pasteWhat: "링크를 열고 그곳에서 로그인하세요. 사이트에 코드가 표시되면 아래에 붙여 넣으세요. 에이전트가 여기서 이어서 진행합니다.",
    keyWhat: "아래에 키를 붙여 넣으세요. 키는 이 앱의 키 저장소에만 보관되며, 에이전트가 시작될 때 엔진에 전달됩니다. 저장한 뒤 에이전트를 다시 시작하세요.",
    openLink: "링크 열기",
    copy: "복사",
    copied: "코드 복사됨",
    paste: "계속",
    pastePlaceholder: "페이지의 코드를 붙여 넣으세요",
    keyPlaceholder: "API 키를 붙여 넣으세요",
    saveKey: "키 저장",
    keySaved: "키를 저장했습니다. 사용하려면 에이전트를 다시 시작하세요.",
    useTerminal: "대신 터미널 사용",
    refused: "아무 일도 일어나지 않았습니다: {{error}}.",
    signedIn: "로그인했습니다. 에이전트가 실행 중입니다.",
    copyLink: "링크 복사",
    linkCopied: "링크 복사됨",
    linkFromTerminal: "이 링크는 앱이 아니라 터미널에서 나왔습니다. 아는 링크일 때만 여세요.",
    deviceWhatSetup: "링크를 열고 로그인한 뒤 페이지에 이 코드를 입력하세요. 사이트에서 승인되면 아래의 설정 완료, 에이전트 시작을 누르세요.",
    browserWhatSetup: "링크를 열고 그곳에서 로그인하세요. 사이트에서 승인되면 아래의 설정 완료, 에이전트 시작을 누르세요."
  },
  cliSetup: {
    installingTitle: "{{label}} 설치 중",
    installingBody: "터미널 탭에서 진행 상황을 확인하세요. 메시지 전송은 에이전트가 시작될 때까지 대기합니다.",
    signinTitle: "로그인 필요",
    signinBody: "터미널 탭에서 {{command}} 명령이 실행 중입니다. 그곳에서 로그인한 다음 에이전트를 시작하세요.",
    signinBodyFirstRun: "{{label}}이(가) 설치되었습니다. 처음 시작할 때 터미널 탭에서 로그인을 요청합니다.",
    start: "설정 완료, 에이전트 시작",
    starting: "시작하는 중…",
    startFailed: "시작할 수 없습니다: {{error}}",
    showTerminal: "터미널 표시",
    holdMissing: "먼저 CLI를 설치하세요",
    holdInstalling: "설치가 끝날 때까지 대기",
    holdSignin: "에이전트를 시작할 때까지 대기",
    signedIn: "로그인됨",
    signinWaiting: "로그인이 끝나면 시작 버튼이 활성화됩니다.",
    signinDoneTitle: "로그인됨",
    signinDoneBody: "로그인이 끝났습니다. 준비되면 {{label}}을(를) 시작하세요.",
    signinFailedTitle: "로그인이 끝나지 않았습니다",
    signinFailedBody: "로그인이 끝나기 전에 {{command}} 명령이 종료되었습니다. 다시 실행하거나, 에이전트를 시작해 그곳에서 로그인하세요.",
    retryLogin: "다시 로그인",
    startAnyway: "그래도 시작",
    manual: "수동으로 설정",
    manualTitle: "{{label}} 수동 설정",
    manualInstallBody: "{{command}} 명령이 이 에이전트의 자체 설정으로 터미널 탭에서 실행됩니다. 끝나면 그곳에서 CLI를 실행하고 로그인하세요.",
    manualSigninBody: "{{command}} 명령이 이 에이전트의 자체 설정으로 터미널 탭에서 실행됩니다. 그 안에서 로그인하세요.",
    manualThen: "그 터미널에서 에이전트가 작동하면 설정 완료, 에이전트 시작을 클릭하세요.",
    exitTitle: "{{label}}이(가) 시작하자마자 종료되었습니다",
    exitBody: "보통 로그인되지 않았다는 뜻입니다. 로그인을 누르면 터미널 탭에서 {{command}} 명령을 실행합니다.",
    exitBodySaid: "출력 내용: {{line}}. 로그인을 누르면 터미널 탭에서 {{command}} 명령을 실행합니다.",
    exitBodyNoLogin: "보통 {{label}}에 로그인되지 않았다는 뜻입니다. 수동으로 설정한 다음 에이전트를 시작하세요.",
    signin: "로그인"
  }
};
const keys$1 = {
  check: {
    title: {
      integrations: "연동을 확인하세요",
      keys: "에이전트가 받는 키를 확인하세요",
      both: "연동과 키를 확인하세요",
      lost: "이 키를 다시 설정하세요"
    },
    intro: "이제 Munder Difflin은 각 연동의 키를 저장 당시의 주소에 묶어 둡니다. 아래 각 연동은 표시된 주소로 키를 보냅니다. 각 주소가 직접 설정한 주소인지 확인하세요.",
    sendsTo: "키를 보내는 주소",
    keep: "맞습니다",
    off: "끄기",
    kept: {
      chip: "유지됨",
      line: "이 주소가 맞다고 답했습니다."
    },
    willOff: {
      chip: "꺼질 예정",
      line: "완료를 누르면 {{name}} 연동이 꺼지고 키가 삭제됩니다. 다시 사용하려면 설정의 연동에서 키를 다시 설정하세요."
    },
    change: "변경",
    left: {
      one: "답할 항목 1개가 남았습니다. 답할 때까지 꺼진 상태로 유지됩니다.",
      many: "답할 항목 {{n}}개가 남았습니다. 답할 때까지 꺼진 상태로 유지됩니다.",
      both: "답할 항목 {{n}}개가 남았습니다: {{integrations}} 및 {{keys}}. 답할 때까지 꺼진 상태로 유지됩니다."
    },
    count: {
      integration: {
        one: "연동 1개",
        many: "연동 {{n}}개"
      },
      key: {
        one: "키 1개",
        many: "키 {{n}}개"
      }
    },
    groups: {
      integrations: "연동",
      keys: "에이전트에 전달되는 키",
      lost: "유지할 수 없음: 다시 설정하세요"
    },
    agents: {
      note: "이 키는 모든 에이전트가 시작될 때 전달됩니다. 각 키가 이 용도로 직접 설정한 키인지 확인하세요. 답할 때까지 어떤 에이전트도 이 키를 받지 않습니다.",
      chars: "{{n}}자",
      kept: "이 키가 맞다고 답했습니다. 에이전트는 시작할 때 이 키를 받습니다.",
      willOff: "완료를 누르면 이 키가 삭제되고, 에이전트는 시작할 때 더 이상 이 키를 받지 않습니다. 다시 사용하려면 설정의 키 및 시크릿에서 다시 설정하세요."
    },
    lost: {
      text: "업데이트 과정에서 이 키를 옮기지 못해 더 이상 설정되어 있지 않습니다. 앱이 저장된 키를 읽을 수 없거나, 줄바꿈이 들어간 키처럼 앱이 더 이상 받지 않는 형식이면 키가 옮겨지지 않습니다. 설정에서 각 키를 다시 입력하세요.",
      button: "설정 열기"
    },
    noCheck: {
      title: "저장된 키 일부를 확인할 수 없습니다",
      unknown: {
        word: "일부 키가 사용되지 않고 있습니다.",
        text: "업데이트 과정에서 이전에 저장한 키를 확인하지 못해, 지금은 사용하지 않습니다. Munder Difflin은 다음에 시작할 때 다시 확인합니다. 설정에서 키를 다시 입력해도 됩니다."
      },
      known: {
        word: {
          one: "키 1개가 사용되지 않고 있습니다.",
          many: "키 {{n}}개가 사용되지 않고 있습니다."
        },
        text: {
          one: "업데이트 과정에서 이 키를 확인하지 못해, 지금은 사용하지 않습니다. Munder Difflin은 다음에 시작할 때 다시 확인합니다. 설정에서 키를 다시 입력해도 됩니다.",
          many: "업데이트 과정에서 이 키들을 확인하지 못해, 지금은 사용하지 않습니다. Munder Difflin은 다음에 시작할 때 다시 확인합니다. 설정에서 키를 다시 입력해도 됩니다."
        }
      },
      where: "설정에서 입력하세요: 연동 키는 연동에서, 에이전트가 받는 키는 키 및 시크릿에서 입력합니다.",
      more: "외 {{n}}개",
      button: "설정 열기"
    },
    saved: {
      word: "저장했습니다.",
      one: "키 1개를 유지했습니다. 에이전트는 시작할 때 이 키를 받습니다.",
      many: "키 {{n}}개를 유지했습니다. 에이전트는 시작할 때 이 키를 받습니다."
    },
    running: {
      word: "{{names}}을(를) 다시 시작하세요.",
      one: "{{names}}은(는) 실행 중이라 아직 키를 받지 못했습니다. 에이전트는 시작할 때만 키를 받으므로, 해당 행에서 다시 시작하세요.",
      many: "{{names}}은(는) 실행 중이라 아직 키를 받지 못했습니다. 에이전트는 시작할 때만 키를 받으므로, 각 에이전트를 해당 행에서 다시 시작하세요.",
      more: "외 {{n}}명",
      close: "닫기"
    },
    done: "완료",
    saving: "저장 중",
    notSaved: {
      word: "저장하지 못했습니다.",
      text: "답변이 저장되지 않았고 아무것도 변경되지 않았습니다. 다시 시도하세요."
    },
    later: {
      both: "연동 또는 키 {{n}}개가 꺼져 있습니다.",
      integration: {
        one: "연동 1개가 꺼져 있습니다.",
        many: "연동 {{n}}개가 꺼져 있습니다."
      },
      key: {
        one: "키 1개가 꺼져 있습니다.",
        many: "키 {{n}}개가 꺼져 있습니다."
      },
      lost: {
        one: "키 1개를 다시 입력해야 합니다.",
        many: "키 {{n}}개를 다시 입력해야 합니다.",
        rest: "업데이트 과정에서 옮기지 못했습니다."
      },
      unchecked: {
        one: "저장된 키 1개가 사용되지 않고 있습니다.",
        many: "저장된 키 {{n}}개가 사용되지 않고 있습니다.",
        unknown: "저장된 키 일부가 사용되지 않고 있습니다.",
        rest: "확인할 수 없었습니다. 여기나 연동에서 다시 입력하세요.",
        button: "보기",
        buttonJoined: "키 보기"
      },
      rest: "아직 확인하지 않았습니다.",
      button: "지금 확인"
    }
  }
};
const projectIde$1 = {
  title: "이 프로젝트의 에이전트",
  refresh: "다시 읽기",
  backToProject: "프로젝트로 돌아가기",
  uncommitted: "커밋하지 않은 파일: {{count}}",
  unmerged: "{{base}}에 없는 커밋: {{count}}",
  unknown: "Git에서 이 폴더의 상태를 확인할 수 없습니다.",
  working: "작업 중",
  idle: "대기 중",
  temp: "임시",
  openFiles: "파일 열기",
  showing: "파일 표시 중",
  compare: "비교",
  comparing: "비교 중",
  changedSince: "{{base}} 이후 변경됨",
  nothingSince: "{{base}} 이후 변경된 내용이 없습니다.",
  notCommitted: "커밋 안 됨",
  compareLabel: "{{base}} 이후의 {{name}}",
  noBase: "이 폴더에는 비교할 브랜치가 없습니다.",
  noAgents: "아직 이 프로젝트에서 작업하는 에이전트가 없습니다.",
  noGit: "이 폴더에는 git이 없어 브랜치도, 비교도 없습니다.",
  askGit: "{{name}}에게 git 설정 요청",
  askedGit: "{{name}}에게 git 설정을 요청했습니다.",
  askGitText: "그곳에서 작업하는 에이전트가 각자 브랜치를 가질 수 있도록 {{path}}에 git을 설정해 주세요. 그 밖에는 아무것도 변경하지 마세요.",
  worksIn: "{{folder}}에서 작업",
  wholeFolder: "폴더 전체에서 작업",
  openBlocked: "먼저 여기서 변경 사항을 저장하거나 버린 다음 {{name}}을(를) 다시 여세요.",
  cloudNotSaved: "아직 저장 안 됨",
  cloudSaving: "{{office}}에 저장 중",
  cloudSaved: "{{office}}에 저장됨({{time}})",
  cloudNotSent: "아직 전송 안 됨",
  cloudToPick_one: "저장 안 됨, 선택할 부분 1개",
  cloudToPick_other: "저장 안 됨, 선택할 부분 {{count}}개",
  cloudAsleep: "{{office}}이(가) 잠자기 상태입니다. 깨어나면 파일이 다시 표시됩니다.",
  cloudWake: "깨우기",
  cloudWaking: "깨우는 중",
  cloudAway: "{{time}}에 {{office}}이(가) 응답하지 않았습니다. 열려 있는 내용은 화면에 그대로 남습니다.",
  cloudTryAgain: "다시 시도",
  cloudKept: "변경 사항은 이 창에만 보관되며, 이 컴퓨터의 디스크에는 저장되지 않습니다. {{office}}이(가) 응답하면 양쪽의 변경 사항을 똑같이 확인한 뒤 전송됩니다.",
  cloudAlso: "{{name}}도 이 파일을 변경하고 있습니다.",
  cloudAlsoSomeone: "다른 에이전트도 이 파일을 변경하고 있습니다.",
  cloudPickHelp: "한쪽에서만 변경한 부분은 그대로 유지됩니다. 양쪽에서 같은 줄을 변경한 곳은 유지할 쪽을 선택하세요. 모든 부분을 선택할 때까지 아무것도 저장되지 않습니다.",
  cloudSameLines_one: "양쪽 공통으로 유지된 줄 1개",
  cloudSameLines_other: "양쪽 공통으로 유지된 줄 {{count}}개",
  cloudYours: "내 버전",
  cloudTheirs: "{{name}}의 버전",
  cloudTheirsSomeone: "에이전트의 버전",
  cloudUseYours: "내 버전 사용",
  cloudUseTheirs: "{{name}}의 버전 사용",
  cloudUseTheirsSomeone: "에이전트의 버전 사용",
  cloudHeldBig: "큰 파일은 요청하기 전까지 가져오지 않습니다. 여기서 열면 메모리로만 읽어 들이며, 이 컴퓨터에는 아무것도 저장되지 않습니다.",
  cloudHeldTooBig: "이 파일은 2 MB를 넘어 여기서 열지 않습니다. 이 컴퓨터에 사본을 저장할 수 있으며, 저장 전에 먼저 묻습니다.",
  cloudHeldBinary: "이 파일은 텍스트가 아니어서 여기서 열지 않습니다. 이 컴퓨터에 사본을 저장할 수 있으며, 저장 전에 먼저 묻습니다.",
  cloudOpenHere: "여기서 열기",
  cloudSaveCopy: "이 컴퓨터에 사본 저장",
  cloudNoType: "유형 없음"
};
const nps$1 = {
  question: "Munder Difflin을 친구나 동료에게 추천할 가능성은 얼마나 되나요?",
  low: "낮음",
  high: "매우 높음",
  close: "닫기",
  thanks: "감사합니다."
};
const usageNotice$1 = {
  title: "집계하는 항목",
  text: "에이전트가 사용하는 토큰과 함께 크래시, 사용된 기능 같은 익명 앱 이벤트를 집계합니다. 프로젝트, 메시지, 에이전트의 작업은 절대 포함하지 않습니다.",
  "continue": "계속",
  policy: "개인정보 처리방침",
  telemetryOff: "토큰 집계가 꺼져 있어 중지되었습니다. ~/.claude/settings.json의 env 블록과 이를 시작하는 명령에서 CLAUDE_CODE_ENABLE_TELEMETRY와 모든 OTEL_ 설정을 지운 뒤 다시 시작하세요. 조직에서 Claude Code 설정을 관리한다면 관리자에게 문의하세요.",
  engineNotCounted: "무료 플랜에서는 앱이 이 엔진의 토큰을 집계할 수 없어 아직 시작할 수 없습니다. Claude, Codex, Antigravity, Grok, Qwen, Crush는 사용할 수 있으며, Pro 또는 Max에서는 모든 엔진을 사용할 수 있습니다."
};
const whatsNewDrop$1 = {
  kicker: "새 기능",
  close: "닫기",
  done: "확인",
  star: {
    text: "GitHub 스타 하나면 제 하루가 행복해져요 :)",
    button: "GitHub에서 스타 주기"
  },
  v058: {
    title: "이제 오피스가 <m>클라우드에</m>.",
    lead: "{{version}}에서 꼭 알아야 할 여섯 가지.",
    cloud: {
      title: "Cloud Office",
      tag: "Max 및 Teams",
      body: "클라우드의 전용 머신에서 돌아가는 오피스. 컴퓨터를 덮어도 에이전트는 계속 일합니다."
    },
    themes: {
      title: "새로운 시뮬레이션 여섯 가지",
      body: "에이전트가 그 안에서 지내며 일합니다. 시뮬레이션에서 하나를 고르세요."
    },
    custom: {
      title: "나만의 시뮬레이션",
      body: "에이전트에게 나만의 시뮬레이션을 만들어 달라고 하세요. 메시지 하나로 세계를 설명하고, 완성되면 시뮬레이션에서 고르세요."
    },
    integrations: {
      title: "연동",
      body: "에이전트가 Gmail, Google 캘린더, 드라이브 등 1만 개 이상의 도구, API, MCP를 쓸 수 있습니다. 비밀번호는 절대 보지 못합니다."
    },
    languages: {
      title: "11개 언어",
      body: "설정의 일반에서 바꿀 수 있습니다."
    },
    pro: {
      title: "Pro는 매달 토큰 2억 개까지 무료",
      body: "Free, Pro, Max, Teams. 설정의 결제에서 비교해 보세요."
    }
  }
};
const ko = {
  common: common$1,
  commandBar: commandBar$1,
  blockedBanner: blockedBanner$1,
  costHud: costHud$1,
  badge: badge$1,
  agentControl: agentControl$1,
  agentCard: agentCard$1,
  askMe: askMe$1,
  agentMenu: agentMenu$1,
  agentRow: agentRow$1,
  agentStrip: agentStrip$1,
  sidebar: sidebar$1,
  toolWaterfall: toolWaterfall$1,
  agentDetail: agentDetail$1,
  settingsHero: settingsHero$1,
  rail: rail$1,
  org: org$1,
  officeTheme: officeTheme$1,
  settings: settings$1,
  commandCenter: commandCenter$1,
  addAgent: addAgent$1,
  onboarding: onboarding$1,
  office: office$1,
  stationFloor: stationFloor$1,
  error: error$1,
  recovery: recovery$1,
  looks: looks$1,
  projectTheme: projectTheme$1,
  integrity: integrity$1,
  graphics: graphics$1,
  codexLayer: codexLayer$1,
  history: history$1,
  where: where$1,
  setupPanel: setupPanel$1,
  aiEngines: aiEngines$1,
  devicePicker: devicePicker$1,
  realtimeToggle: realtimeToggle$1,
  updatesSection: updatesSection$1,
  triggersTab: triggersTab$1,
  contextSection: contextSection$1,
  schedulesSection: schedulesSection$1,
  webhooksSection: webhooksSection$1,
  triggersUi: triggersUi$1,
  triggerHistory: triggerHistory$1,
  fileTree: fileTree$1,
  fileEditor: fileEditor$1,
  gitTab: gitTab$1,
  fullscreenTerminal: fullscreenTerminal$1,
  memoryPanel: memoryPanel$1,
  threads: threads$1,
  skillsTab: skillsTab$1,
  workersTab: workersTab$1,
  memoryGraph: memoryGraph$1,
  integrations: integrations$1,
  kanban: kanban$1,
  queueComposer: queueComposer$1,
  idePanel: idePanel$1,
  gitPanes: gitPanes$1,
  imagePreview: imagePreview$1,
  team: team$1,
  firstRun: firstRun$1,
  mode: mode$1,
  pro: pro$1,
  avatars: avatars$1,
  teamWindow: teamWindow$1,
  ide: ide$1,
  responseStyle: responseStyle$1,
  newFloor: newFloor$1,
  integrationActivity: integrationActivity$1,
  quitWarning: quitWarning$1,
  paywall: paywall$1,
  skillInstall: skillInstall$1,
  terminal: terminal$1,
  keys: keys$1,
  projectIde: projectIde$1,
  nps: nps$1,
  usageNotice: usageNotice$1,
  whatsNewDrop: whatsNewDrop$1
};
export default ko;
