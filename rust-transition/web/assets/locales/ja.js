const common$2 = {
  on: "オン",
  off: "オフ",
  cancel: "キャンセル",
  save: "保存",
  close: "閉じる",
  back: "戻る",
  next: "次へ",
  finish: "完了",
  saving: "保存中...",
  copy: "コピー",
  "delete": "削除",
  hide: "非表示",
  show: "表示",
  search: "検索",
  tokens: "トークン",
  restarting: "再起動中…",
  add: "追加",
  errorDetail: "詳細：{{detail}}",
  "continue": "続ける"
};
const commandBar$2 = {
  free: "自由入力",
  skill: "/skill",
  quick: "クイック",
  placeholder: "コマンドを入力",
  placeholderBusy: "Ada が作業中...",
  placeholderBlocked: "Ada が対応を待っています...",
  send: "送信",
  busyNote: "Ada はツールを実行中です。キューに入れるか、一時停止してください。",
  blockedNote: "承認が必要です。"
};
const blockedBanner$2 = {
  needsYou: "対応待ち"
};
const costHud$2 = {
  spendCap: "支出上限",
  none: "なし",
  usd: "USD",
  off: "（オフ）",
  thisSession: "このセッションで{{usd}}",
  thisSessionWithCap: "このセッションで{{usd}} / {{cap}}",
  audioTokens: "音声トークン：入力 {{input}} · 出力 {{output}}",
  overCap: "支出上限を超えました。そろそろ切り上げましょう。",
  nearCap: "支出上限に近づいています。",
  lastSession: "前回のセッション：{{usd}}",
  noSession: "アクティブな音声セッションはありません。",
  compactTitle: "このセッションの音声トークン：{{count}}",
  tok: "tok"
};
const badge$2 = {
  idle: "アイドル",
  thinking: "作業中",
  working: "作業中",
  waiting: "待機中",
  blocked: "対応待ち",
  success: "完了",
  ghost: "不在",
  compacting: "圧縮中",
  looping: "ループ中",
  typing: "下書き中"
};
const agentControl$2 = {
  deliveryPaused: "キュー内のメッセージを保留中（フロア全体）",
  halting: "このステップの完了後に停止…",
  steersQueued: "{{count}}件のメモが待機中",
  steerPlaceholder: "このエージェントにメモを送る…（次のターンでコンテキストとして届きます。ターミナルには何も入力されません）",
  steer: "指示",
  flashResumed: "ツールを再び許可しました",
  flashPaused: "次の呼び出しからツールをブロックします",
  flashHalt: "現在のステップの完了後に停止します",
  flashSteer: "メモをキューに追加しました。次のターンで届きます",
  allowTools: "ツールを許可",
  allowToolsTip: "ツールを再び使えるようにします。エージェントはセッションを保ったまま、止まったところから再開します。",
  allowToolsAria: "ツールを再び許可",
  blockTools: "ツールをブロック",
  blockToolsTip: "エージェントは考え続け、会話も続けますが、再び許可するまで読み取り、書き込み、実行はできません。すぐに反映され、元に戻せます。",
  blockToolsAria: "このエージェントのツール使用をブロック",
  stopAfterStep: "このステップの完了後に停止",
  stopAfterStepTip: "今のステップを終えてから停止します。プロセスとセッションは残るので、「再起動して続行」で再開できます。プロセスをすぐに終了するには X を使います。",
  stopAfterStepAria: "現在のステップの完了後にこのエージェントを停止",
  steerTip: "次のターンの区切りでエージェントにメモを渡します。今の作業は中断せず、ターミナルにも何も入力されません。",
  steerAria: "このエージェントにメモを送信"
};
const agentCard$2 = {
  boss: "ボス",
  contextTitle: "コンテキスト：{{used}} / {{limit}} トークン（{{pct}}%）",
  contextGaugeTitle: "コンテキストゲージ：エージェントが活動を報告すると表示されます",
  doingTasks: "{{count}}件のタスクに取り組み中：クリックで開く",
  doingTasksPlural: "{{count}}件のタスクに取り組み中：クリックで開く",
  editNote: "非公開メモを編集",
  addNote: "非公開メモを追加",
  editNoteAria: "{{name}}のメモを編集",
  noteAria: "{{name}}のメモ"
};
const askMe$2 = {
  emptyTitle: "今は対応が必要なものはありません。🌿",
  emptySub: "チームが入力待ちでタスクを止めたとき（答えるべき質問や、あなたにしかできない作業）、ここに表示されます（フロアの ASK ME ボードにも表示されます）。",
  openDetail: "タスクの詳細を開く",
  dismissTitle: "却下：回答せずに ASK ME ボードから外します（履歴は残ります）",
  dismissAria: "この質問を却下",
  answerPlaceholder: "回答、または「完了」と結果を入力…（Ctrl+Enter で送信）",
  sending: "送信中…",
  respond: "回答してブロック解除",
  viewAnswers: "以前の回答を表示（{{count}}件）",
  viewAnswersPlural: "以前の回答を表示（{{count}}件）",
  viewAnswersHistory: "Q&A の全履歴付きでタスクの詳細を開く",
  blockingDownstream: "後続タスク{{count}}件をブロック中",
  blockingDownstreamPlural: "後続タスク{{count}}件をブロック中",
  more: "…ほか{{count}}件",
  kind: {
    choose: "選択",
    question: "質問"
  },
  pickAny: "複数選択可",
  asked: "{{when}}に質問",
  recommended: "おすすめ",
  notePlaceholder: "その他の回答、またはメモ（任意）…（Ctrl+Enter で送信）",
  answerWith: "回答：{{choice}}",
  pickFirst: "選択肢を選ぶか、メモを書いてください",
  answered: "回答済み",
  answeredAt: "{{when}}に回答",
  notSent: "未送信",
  gone: "入力中に質問が変更されたか、閉じられました。",
  goneKept: "入力した内容です。必要ならコピーしてください：",
  failed: "回答は入力欄に残っています。もう一度お試しください。"
};
const agentMenu$2 = {
  open: "開く",
  message: "メッセージ",
  pauseTools: "ツールを一時停止",
  resumeTools: "ツールを再開",
  hold: "1:1 で専有",
  release: "1:1 を解除",
  rename: "名前を変更",
  addNote: "メモを追加",
  editNote: "メモを編集",
  archive: "アーカイブ"
};
const agentRow$2 = {
  crashed: "クラッシュ",
  stopped: "停止",
  finished: "完了",
  noProject: "プロジェクトなし",
  contextTitle: "コンテキストウィンドウの{{pct}}%を使用",
  noSession: "セッションなし",
  oneOnOne: "あなた専用の 1:1。オーケストレーターは関与しません"
};
const agentStrip$2 = {
  privateNote: "非公開メモ · {{name}}",
  done: "完了",
  closeNoteEditor: "メモエディタを閉じる",
  notePlaceholder: "1行に1項目…",
  oneLineOneBullet: "1行 = 1項目 · Esc で閉じる",
  addAgent: "エージェントを追加",
  restoringTitle: "前回のセッションのエージェントを元の ID で再起動しています。メモリと受信箱もそのまま引き継がれます。",
  restoreTitle: "前回のセッション：{{names}}",
  restoringTeam: "チームを復元中…",
  restoreTeam: "チームを復元（{{count}}）▴",
  previousSession: "前回のセッション",
  restorable: "{{name}}：前回のセッションから復元できます",
  dismiss: "{{name}}を除外：復元リストから完全に削除します",
  dismissAria: "{{name}}を除外",
  restoreAll: "すべて復元（{{count}}）"
};
const sidebar$2 = {
  terminal: "ターミナル",
  history: "履歴",
  git: "git",
  messages: "メッセージ",
  traces: "トレース"
};
const toolWaterfall$2 = {
  fresh: "新規 {{tokens}}t",
  cache: "キャッシュ {{tokens}}t（{{pct}}%）",
  total: "合計 {{tokens}}t",
  noTelemetry: "ライブテレメトリはまだありません。計測するには、このエージェントを起動または再起動してください",
  empty: "ツール呼び出しはまだ記録されていません。エージェントが実行したツールが、実際の所要時間とともにここに表示されます。",
  barOk: "{{tool}} · {{ms}}ms · 成功",
  barFailed: "{{tool}} · {{ms}}ms · 失敗"
};
const agentDetail$2 = {
  open: "開く",
  opening: "...",
  ok: "OK",
  err: "エラー",
  inFullscreen: "フォーカスモード中",
  fullscreenDesc: "このターミナルはフォーカスモードで開いています。ここに戻すには Esc を押すか、フォーカスモードを終了してください。",
  noPty: "PTY なし",
  noPtyDesc: "このエージェントにはライブのターミナルがありません。ターミナルタブを使うには、「エージェントを追加」からエージェントを起動してください。",
  killConfirm: "{{name}}を閉じますか？PTY プロセスが終了し、エージェントはアーカイブされます（履歴には残り、フロアからは外れます）。未コミットの変更がある作業フォルダーは残ります。",
  ideTip: "IDE を開きます：{{project}}のファイルを閲覧・編集し、未コミットの変更を差分で確認できます。",
  terminalTip: "{{cwd}}でシステムのターミナルアプリを開きます。このエージェントのフォルダーで動く通常のシェルで、エージェント自身のターミナルとは別です。",
  openIde: "IDE を開く",
  ide: "IDE",
  openTerminalAria: "このエージェントのフォルダーでシステムのターミナルを開く"
};
const settingsHero$2 = {
  sponsoredBy: "スポンサー",
  visit: "サイトを見る",
  whatsNew: "新機能",
  whatsNewTitle: "最後にお知らせしたアップデートのリリースノートを表示",
  starOnGitHub: "GitHub でスターを付ける",
  reportProblem: "問題を報告",
  fullChangelog: "変更履歴をすべて見る →",
  announcement: "お知らせ",
  proLaunch: "v0.5.0 で Munder Difflin Pro が登場します。",
  proCommunityFree: "Community 版は今後も無料・オープンで、アップデートも続きます。",
  proParagraph: "Pro には新機能と連携が含まれ、年間を通して追加されていきます。常に Community 版の一歩先を行き、コーディングエージェントとエージェントハーネスの力を最大限に引き出したいパワーユーザー向けです。Pro のロードマップにはモバイルアプリも含まれています。",
  foundersWallTitle: "ファウンダーズ・ウォールに載っていますか？",
  foundersWallBody: "Munder Difflin Pro が1か月無料、その後は年間プランが50%オフ。ウォールに載った先着100名が対象です。",
  seeTheWall: "ウォールを見る",
  joinDiscord: "Discord に参加",
  account: {
    signedInAs: "{{email}}でサインイン中",
    allowance: "今月の無料 Pro：{{tokens}}トークン中{{used}}を使用。{{date}}にリセットされます。",
    allowanceSpent: "今月の無料 Pro は使い切りました。{{date}}に再び使えるようになります。",
    signedIn: "このマシンでサインイン中"
  },
  plans: {
    title: "有料プランで追加されるもの",
    pro: "Pro は個人向けのプロフェッショナルなワークスペースを開放します：デスクトップの全機能と個人向けのすべての機能を、1つのライセンスキーで。",
    teams: "Teams はチーム全員のクローンを1つのフロアに集めます：マシン間の暗号化メッセージ、招待によるシート、すべてを管理する1つのコンソール。",
    cta: "Web サイトでプランを見る"
  }
};
const rail$2 = {
  addAgent: "エージェントを追加",
  agents: "エージェント",
  collapse: "ナビゲーションを折りたたむ",
  company: "会社",
  dashboard: "ダッシュボード",
  expand: "ナビゲーションを展開",
  inbox: "受信箱",
  memory: "メモリ",
  newTask: "新しいタスク",
  org: "組織",
  projects: "プロジェクト",
  requests: "リクエスト",
  tasks: "タスク",
  team: "チーム",
  title: "ナビゲーション",
  unassigned: "未割り当て",
  work: "作業"
};
const org$2 = {
  active: "アクティブ",
  chart: "チャート",
  list: "リスト",
  colAgent: "エージェント",
  colRole: "役割",
  colModel: "モデル",
  colStatus: "ステータス"
};
const officeTheme$2 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "魔法学校の先生たちの仕事場"
    },
    "open-seas": {
      name: "One Fragment",
      description: "木造船で働く仲間たち"
    },
    playroom: {
      name: "Toy Tale",
      description: "おもちゃたちの仕事場"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "ネオンの下で働く仲間たち"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "執務室で働くチーム"
    },
    "hacker-house": {
      name: "South of Market",
      description: "共同生活から始まるスタートアップ"
    }
  },
  title: "オフィスのテーマ",
  notRead: "このオフィスのテーマを読み込めませんでした。もう一度設定を開いてお試しください。",
  forProject: "{{project}}のフロアです。プロジェクトごとに個別に設定されます。",
  current: "現在",
  onSave: "保存時に切り替え",
  on: "オン",
  off: "オフ",
  keepsAgents: "保存すると、すべてのエージェントが{{label}}に移ります。名前、メモリ、作業はそのままで、見た目だけが変わります。"
};
const settings$2 = {
  billing: {
    title: "プラン",
    period: "請求期間",
    monthly: "月払い",
    perMonth: "月額",
    perYear: "年額",
    perSeatMonth: "1席あたり月額",
    perSeatYear: "1席あたり年額",
    current: "現在のプラン",
    priceLater: "価格は当社サイトで",
    comingSoon: "近日公開",
    plan: {
      free: {
        name: "無料",
        blurb: "毎月の無料トークン枠まで、Proの機能を使えます。"
      },
      pro: {
        name: "Pro",
        blurb: "Proのすべての機能。トークンの上限なし。"
      },
      cloud: {
        name: "Max",
        blurb: "Pro込み。オフィスが止まらない専用マシンで動きます。"
      },
      teams: {
        name: "Teams",
        blurb: "各席にPro、管理者1名、任意のサイズのチーム用サンドボックス。"
      }
    },
    alwaysOn: "常時稼働のエージェント",
    mobile: "モバイルアプリ",
    size: {
      words: "{{cpus}} CPU、メモリ{{memory}}、ディスク{{disk}} GB"
    },
    opened: "ブラウザで開きました。戻ってくると、ここのプランが更新されます。",
    dashboard: "請求ダッシュボードを開く",
    manageOpened: "請求の管理ページをブラウザで開きました。カードの変更、月払いと年払いの切り替え、解約はそこで行えます。",
    plusTax: "価格は税抜きです。該当する場合は税金が加算されます。",
    notOpened: "ブラウザを開けませんでした。",
    endsAt: "{{date}}まで支払い済み。",
    cancelAtEnd: "Cloud Officeは{{date}}に停止します。Proはそれまで続きます。",
    grandfathered: "最初に支払った価格で更新されます。",
    teams: {
      setUp: "チームを作成"
    }
  },
  codexFolders: {
    title: "許可した Codex フォルダー",
    desc: "これらのフォルダーにいる Codex エージェントは、フォルダー独自のフック、MCP サーバー、ルールを実行します。取り消すと、次回の起動から実行されなくなります。",
    withdraw: "取り消す",
    empty: "なし。独自の Codex 設定を持つフォルダーの Codex エージェントは、許可を待ってから起動します。",
    waitingTitle: "許可待ち",
    waitingDesc: "臨時エージェント、または音声で雇ったエージェントがこれらのフォルダーで起動しようとしました。確認する画面がないため、起動していません。リポジトリを信頼できる場合のみ、フォルダーを許可してください。",
    allow: "許可"
  },
  title: "設定",
  changeHomeTitle: "ホームフォルダーを変更",
  resetTitle: "すべてリセットしますか？",
  close: "閉じる",
  save: "保存",
  change: "変更...",
  apply: "適用中...",
  moveAndRestart: "移動して再起動",
  switchAndRestart: "切り替えて再起動",
  resetting: "リセット中...",
  eraseEverything: "すべて消去して再起動",
  nav: {
    general: "一般",
    theme: "テーマ",
    prerequisites: "前提条件",
    agentsModels: "エージェントとモデル",
    cloudOffice: "Cloud Office",
    billing: "請求",
    autonomyBudgets: "自律性と予算",
    connections: "接続",
    voice: "オーケストレーターの音声",
    dictation: "音声入力とミーティング",
    memoryKnowledge: "メモリとナレッジ",
    keysSecrets: "キーとシークレット",
    developer: "開発者"
  },
  developer: {
    cloud: {
      title: "Cloud Office（開発用）",
      connect: "ローカルのデーモンに接続",
      connectDesc: "このコンピューター上のデーモンに対して Cloud Office セクションを表示します。ソースからのビルド専用です。",
      address: "アドレス",
      key: "キー",
      connected: "ローカルのデーモンに接続済み（エージェント{{n}}件）",
      nothing: "そのアドレスで待ち受けているものはありません。"
    }
  },
  changeHome: {
    newHome: "新しいホームフォルダー",
    moveTitle: "既存のデータを移動（推奨）",
    moveDesc: "このハーネスのハイブ（すべてのエージェント、メモリ、タスク）とセマンティックメモリのパレスを新しいフォルダーにコピーします。古いフォルダーはそのまま残るので、バックアップとして後で削除できます。",
    freshTitle: "新しく始める",
    freshDesc: "ハーネスの参照先を新しい（空の）フォルダーにします。既存のデータは古いフォルダーに残り、使われなくなるだけです。"
  },
  resetConfirm: {
    body: "{{godName}}のメモリとハイブ全体を完全に消去します。元に戻すことはできません。実行中のセッションはすべて終了し、アプリはオンボーディングから再起動します。よろしいですか？"
  },
  general: {
    homeFolder: "ホームフォルダー",
    openLastHive: "起動時に設定の選択をスキップ",
    openLastHiveDesc: "どの設定を開くか尋ねずに、このフォルダーをすぐに開き直します。誰も操作しないマシンではオンにしてください。選択画面のままだと、誰かがクリックするまで先に進みません。",
    environment: "環境",
    keepAwake: "エージェントの実行中は Mac をスリープさせない",
    keepAwakeDesc: "ディスプレイのスリープを防ぎ、スケジュールやターミナルが時間どおりに動き続けるようにします。バッテリーを消費するので、電源に接続しての使用がおすすめです。",
    keepAgentOrder: "エージェントの並び順を固定",
    keepAgentOrderInfo: "オフ：最近使ったエージェントがサイドバーの上に表示されます。オン：設定した順番のままになります。エージェントの画像の下にあるハンドルをドラッグするとプロジェクト内で移動でき、プロジェクト名をドラッグするとプロジェクトごと移動できます。行メニューの「上へ移動」「下へ移動」も使えます。保存を押すと反映されます。",
    remainingQuota: "残りの利用枠",
    quotaDesktop: "デスクトップで表示",
    quotaMobile: "モバイルで表示",
    resetQuota: "ウィジェットの位置をリセット",
    moveQuota: "ドラッグまたは矢印キーで移動",
    hideQuota: "一般設定で再度有効にするまで利用枠ウィジェットを非表示にする",
    sidebarGroupByProject: "プロジェクト別にエージェントをまとめる",
    sidebarGroupByProjectInfo: "オフにすると一つの一覧で表示します。オーケストレーターは先頭のままで、タスクの割り当ても変わりません。",
    sidebarAgentsNotesOnly: "サイドバーにエージェントとメモだけを表示",
    sidebarAgentsNotesOnlyInfo: "オン：サイドバーの各エージェントには名前、ステータス、メモだけが表示され、質問の行とタスクは表示されません。質問は引き続き右上のベルの下で待っています。",
    simpleMode: "わかりやすく説明",
    simpleModeDesc: "エージェントが専門的な略語ではなく、平易な言葉で報告します。",
    graphics: "グラフィックス",
    graphicsDesc: "アプリがターミナルとフロアを描画する方法です。「自動」では、グラフィックカード（GPU）が使えればそれを使い、使えなければプロセッサー（CPU）を使います。フロアやターミナルが真っ白のままだったり、ちらついたりする場合にのみ CPU を選んでください。次回の起動から適用されます。",
    notifications: "通知",
    desktopNotifications: "デスクトップ通知",
    desktopNotificationsDesc: "エージェントが作業を終えたときや入力が必要なときに、システムの通知を表示します。",
    maintenance: "メンテナンス",
    autoCompact: "定期的な自動圧縮",
    autoCompactDesc: "コンテキストがしきい値を超えたエージェントを、ターンの終わりに圧縮します。トークン数を報告しないエンジンは、代わりにタイマーで圧縮されます。デフォルトでオンです。しきい値とタイマーはオートメーション（Classic ではトリガー）で設定します。",
    autoUpdate: "自動アップデート",
    autoUpdateDesc: "GitHub のリリースを確認し、バックグラウンドでアップデートをダウンロードします。再起動のタイミングは自分で選べます。勝手に再起動することはありません。",
    telemetry: "利用データ",
    telemetryRequired: "必須",
    language: "言語",
    languageDesc: "アプリの表示言語を選びます。デフォルトは英語です。",
    dangerZone: "危険ゾーン",
    dangerDesc: "リセットすると、{{godName}}のメモリ、ハイブ全体（すべてのエージェント、メッセージ、タスク、ボード）、セマンティックメモリのパレス、すべての設定が消去され、オンボーディングに戻ります。",
    resetStartOver: "リセットして最初から",
    arabicTerminal: "ターミナルでのアラビア語 / RTL テキスト",
    arabicTerminalDesc: "ブラウザのテキストエンジンでターミナルを描画し、アラビア語の文字がつながって右から左に読めるようにします（xterm 自体は双方向テキストに対応していません）。オフでは GPU レンダラーを使います。高速ですが、RTL には対応しません。開いているターミナルにも新しいターミナルにも適用されます。",
    arabicTerminalFollowsLanguage: "アプリの言語に従っています。ここで切り替えると、オンにもオフにも上書きできます。言語を再び変更しても、この選択は維持されます。",
    seasonTheme: "ハロウィンの飾り",
    seasonThemeDesc: "カボチャ、コウモリ、仮装。Munder Difflin テーマのときのみ。"
  },
  agentsModels: {
    defaultModel: "エージェントのデフォルトモデル",
    defaultModelDesc: "新しく起動する Claude エージェント（{{godName}}を含む）は、個別に選ばない限りこのモデルで始まります。モデルの選択肢では「· デフォルト」と表示されます。",
    savedNote: "保存しました：新しく起動するエージェントに適用されます",
    saveFailed: "保存に失敗しました",
    advanced: "詳細設定",
    maxTurns: "1回の実行あたりの最大ターン数",
    unlimited: "無制限",
    blankUnlimited: "空欄 = 無制限"
  },
  autonomy: {
    autonomy: "自律性",
    autoOn: "自律：エージェントは確認せずに動きます",
    autoOff: "先に確認：エージェントはツールの承認を待ちます",
    autoDesc: "新しく起動するエージェントに適用されます（各エージェントのコマンドで上書きできます）。",
    lasting: "{{god}}が常駐エージェントを追加できる",
    lastingOn: "{{god}}は確認なしで、名簿に残るエージェントを追加できます。追加されたエージェントは承認していないトークンを消費し、それぞれ受信箱に記載されます。",
    lastingOff: "追加できるのは自分だけです。{{god}}からのリクエストは保留され、これをオンにすると実行されます。",
    lastingYes: "自分と{{god}}",
    lastingNo: "自分のみ",
    autonomous: "自律",
    askFirst: "先に確認",
    breaker: "サーキットブレーカー",
    breakerDesc: "暴走するエージェントと支出を防ぎます。これらを超えたエージェントに対して、ブレーカーはまず指示し、次に制限し、最後に停止します。",
    velocity: "トークン速度（tok/min）",
    velocityPlaceholder: "例：200000",
    repeatedLimit: "同一ツール繰り返しの上限",
    errorStormLimit: "エラー連発の上限",
    defaultPlaceholder: "デフォルト",
    hardStop: "強制停止",
    hardStopDesc: "作動時、制限するだけでなくエージェントを強制終了します。オフ = 指示を優先（推奨）。",
    killOnTrip: "作動時に強制終了",
    steerFirst: "指示を優先",
    saved: "保存しました",
    hygiene: "アーカイブ",
    hygieneDesc: "古いカードは台帳の横のアーカイブに移り、タスク画面の「アーカイブ済み」で引き続き検索できます。長く待たされている質問にはフラグが付き、アーカイブされることはありません。トークン上限を超えると、{{godName}}にボードの要約が一度だけ依頼されます。その前に全文が board-archive.md に保存されます。",
    ticketPrefix: "チケットキーのプレフィックス",
    ticketPrefixHint: "大文字の英字または数字を3文字、先頭は英字です。新しいカードには{{example}}のようなキーが付きます。",
    hygieneField: {
      doneArchiveDays: "完了タスクをアーカイブするまで（日）",
      staleFlagDays: "放置タスクにフラグを付けるまで（日）",
      staleArchiveDays: "放置タスクをアーカイブするまで（日）",
      askNagDays: "未回答の質問をリマインドするまで（日）",
      boardTokenCap: "ボードを要約するしきい値（トークン）"
    }
  },
  memory: {
    semanticMemory: "メモリを横断検索",
    crossSession: "セッションをまたいだ記憶の参照",
    crossSessionDesc: "エージェントのメモがインデックス化され、チームは完全一致の語句だけでなく、意味でも検索できます。",
    kg: "ナレッジグラフ",
    kgTitle: "企業ナレッジベース",
    kgDesc: "ドキュメント、画像、PDF を追加すると、エージェントが必要に応じて kg ツールで照会します。",
    adding: "追加中…",
    addFiles: "ファイルを追加…",
    docCount: "{{count}}件のドキュメントをインデックス化済み",
    docCountPlural: "{{count}}件のドキュメントをインデックス化済み",
    modelDesc: "「高速」は英語に対応します。「多言語」はすべての言語に対応し、より大きなモデルをダウンロードします。",
    folder: "メモリフォルダー",
    noFolder: "エージェントが初めてメモを書いたときに作成されます。",
    reveal: "フォルダーで表示",
    codex: {
      title: "検索に Codex の記憶を含める",
      desc: "Codex エージェントが自分で覚えた内容を検索にコピーし、ほかのエージェントが見つけられるようにします。記憶だけで、セッションやログは含めません。オンにするまでオフです。Codex の記憶には人や顧客の情報が含まれることがあります。",
      on: "検索にコピー済み",
      off: "コピーしない"
    }
  },
  connections: {
    responder: {
      heading: "受信メッセージに応答するエージェント",
      hint: "Slack のリクエストやチームメイトのメッセージは、このエージェントに届きます。実行中でない場合は{{godName}}が引き受けます。",
      orchestrator: "{{godName}}（推奨）",
      temp: "臨時エージェント",
      tempClone: "臨時エージェント（{{name}}のクローン）"
    },
    slack: "Slack",
    slackIntegration: "Slack 連携",
    showSlackHelp: "Slack の接続手順を表示",
    slackDesc: "チームは Slack のスレッドから作業を送り、同じスレッドで回答を読みます。このタブの上部で別のエージェントを選んでいない限り、{{godName}}が応答します。",
    connected: "● 接続済み",
    notConnected: "○ 未接続",
    signingSecret: "署名シークレット",
    signingSecretPlaceholder: "Slack アプリ -> Basic Information -> Signing Secret",
    botToken: "ボットトークン",
    channelId: "チャンネル ID（任意）",
    channelPlaceholder: "C0123...、または空欄ですべて",
    port: "ポート",
    proactivePosting: "自発的な投稿（アプリから開始）：デフォルトはオフ",
    start: "開始",
    connectedBtn: "接続済み",
    stop: "停止",
    listening: "待ち受け中",
    stopped: "停止中",
    requestUrl: "Request URL：Slack の Event Subscriptions に貼り付け",
    lastRequestUrl: "前回の Request URL：停止するまで Slack が再利用します",
    slackHint: "Slack アプリで Event Subscriptions を有効にし、ボットイベント message.channels / message.groups を追加して、上の Request URL を設定し、ワークスペースに再インストールしてください。トンネルの URL は再起動のたびに変わるので、もう一度「開始」を押したら貼り直してください。",
    webhooks: "Webhook トリガー",
    showWebhookHelp: "Webhook API の形式を表示",
    webhooksDesc: "呼び出し元ごとに1つのエンドポイントがあり、それぞれ独自のシークレットとモードを持ちます。すべて1つのサーバーを共有するので、Webhook を増やしてもコストはかかりません。",
    listeningOn: "● 待ち受け中",
    notListening: "○ 待ち受けなし",
    addWebhook: "Webhook を追加",
    webhookWarning: "オンにした Webhook はすべて「公開」エンドポイントで、シークレットを持つ人なら誰でも投稿できます。新しい Webhook はオフの状態で追加されます。",
    noWebhooks: "Webhook はまだありません。追加すると、ツールに作業を渡すための URL を発行できます。",
    namePlaceholder: "何から呼び出しますか？",
    sure: "よろしいですか？",
    url: "URL",
    endpointPlaceholder: "Webhook サーバーが待ち受けを始めると有効になります",
    secret: "シークレット",
    rotate: "再生成",
    mode: "モード",
    webhooksHint: "呼び出し元は、x-md-webhook-secret ヘッダーにシークレットを入れて Webhook の URL に POST します。各 Webhook は独自の JSON スキーマで本文を検証します。スキーマは{{godName}}のコマンドセンターのトリガータブで編集でき、受信したすべての履歴もそこで確認できます。",
    slackWay: {
      heading: "Slack からオフィスへの接続方法",
      laptop: "一度に使えるのは1つだけです。どの方法でも、オフィスが開いていてノートパソコンがスリープしていない必要があります。",
      polling: {
        label: "メッセージを確認",
        hint: "推奨。トークン1つで、公開 URL は不要です。停止中の分も後で取り込みます。",
        foot: "オフィスが一定間隔で Slack に新しいメッセージを確認します。ノートパソコンのスリープ中に届いたメッセージは、次の確認で取り込まれます。"
      },
      help: {
        polling: "Slack を接続（メッセージを確認する方法）\n\n1. api.slack.com/apps › Create New App › From scratch。名前を Munder Difflin にして、ワークスペースを選びます。\n2. OAuth & Permissions › Bot Token Scopes：channels:history、groups:history、chat:write、files:read を追加し、ワークスペースにインストールします。\n3. Bot User OAuth Token（xoxb）をここの「ボットトークン」欄に、チャンネル ID を「チャンネル」欄にコピーします。\n4. ボットをそのチャンネルに招待します：/invite @MunderDifflin\n5. 「接続をテスト」を押してから「オンにする」を押します。Event Subscriptions も Request URL も不要です。",
        socket: "Slack を接続（接続を維持する方法）\n\n1. api.slack.com/apps › Create New App › From scratch。名前を Munder Difflin にして、ワークスペースを選びます。\n2. OAuth & Permissions › Bot Token Scopes：channels:history、groups:history、chat:write、files:read を追加します。ワークスペースにインストールし、Bot User OAuth Token（xoxb）をここの「ボットトークン」にコピーします。\n3. Socket Mode › Enable Socket Mode。Basic Information › App Level Tokens › Generate で、スコープ connections:write を指定します。トークン（xapp）をここの「アプリトークン」にコピーします。\n4. Event Subscriptions › Enable Events › Subscribe to bot events：message.channels と message.groups を追加します。Request URL は不要です。保存し、Slack に求められたら再インストールします。\n5. ボットをチャンネルに招待し（/invite @MunderDifflin）、チャンネル ID を「チャンネル」に入力して、「接続をテスト」を押してから「オンにする」を押します。",
        webhook: "Slack を接続（Slack からオフィスを呼び出す方法）\n\n1. api.slack.com/apps › Create New App › From scratch。名前を Munder Difflin にして、ワークスペースを選びます。\n2. Basic Information › Signing Secret：ここの「署名シークレット」欄にコピーします。\n3. OAuth & Permissions › Bot Token Scopes：chat:write、channels:history、groups:history を追加します。ワークスペースにインストールし、Bot User OAuth Token（xoxb）をここの「ボットトークン」欄にコピーします。\n4. 下の「開始」を押して Webhook を起動し、Request URL を取得します。\n5. Event Subscriptions › Enable Events › Request URL：ここの Request URL を貼り付け、Slack の緑のチェックが付くまで待ちます。\n6. Event Subscriptions › Subscribe to bot events：message.channels と message.groups を追加します。\n7. Event Subscriptions › Subscribe to events on behalf of users（Slack に求められたら、先に対応するユーザートークンのスコープ channels:history と groups:history を追加します）：message.channels と message.groups を追加します。\n8. Save Changes を押し、Slack に求められたら再インストールして、ボットをチャンネルに招待します：/invite @MunderDifflin\n\nRequest URL は開始するたびに変わるので、再起動後にもう一度貼り付けてください。"
      },
      socket: {
        label: "接続を維持",
        hint: "即時。トークン2つで、公開 URL は不要です。停止中の分は取りこぼしの確認で補います。",
        foot: "オフィスが Slack への接続を開いたまま保ち、すべてのメッセージをすぐに受け取ります。ノートパソコンのスリープ中は何も届きませんが、取りこぼしの確認で後から取り込みます。"
      },
      webhook: {
        label: "Slack からオフィスを呼び出す",
        hint: "上級者向け。署名シークレット、ポート、トンネルが必要です。停止中のメッセージは失われます。"
      },
      botTokenHint: "Slack アプリ › OAuth & Permissions › Bot User OAuth Token",
      appToken: "アプリトークン",
      appTokenHint: "Slack アプリ › Basic Information › App Level Tokens、スコープ connections:write",
      checkEvery: "確認間隔",
      checkEveryHint: "オフィスが Slack に新しいメッセージを確認する頻度",
      catchupEvery: "取りこぼしの確認間隔",
      catchupEveryHint: "接続が切れていた間に届いたものを取り込みます",
      tempCwd: "臨時エージェントの作業場所",
      tempCwdPlaceholder: "最新のエージェントのフォルダー",
      tempCwdHint: "Slack のリクエストごとに臨時エージェントが開くフォルダーです。",
      choose: "選択",
      turnOn: "オンにする",
      turnOff: "オフにする",
      onBtn: "オン",
      saved: "保存しました",
      on: "オン",
      startFailed: "開始できませんでした",
      tunnelMissing: "開始しましたが、トンネルを利用できません",
      stoppedForSwitch: "停止しました。新しい方法で使うには「オンにする」を押してください",
      notYet: "まだ",
      secondsAgo: "{{n}}秒前",
      minutesAgo: "{{n}}分前",
      inSeconds: "{{n}}秒後",
      inMinutes: "{{n}}分後",
      off: "オフ",
      everySeconds: "{{n}}秒",
      everyMinute: "1分",
      everyMinutes: "{{n}}分",
      everyHour: "1時間",
      status: {
        polling: "@{{bot}}として{{team}}を確認中。前回：{{ago}}、次回：{{next}}",
        socket: "@{{bot}}として{{team}}に接続済み。ソケット更新：{{ago}}",
        catchup: "前回の取りこぼし確認：{{ago}}",
        reconnecting: "Slack に再接続中"
      }
    },
    proactive: {
      label: "Slack に自分から投稿",
      offHint: "オフ。オフィスは、誰かがすでに始めたスレッドの中でのみ応答します。",
      onHint: "オン。オフィスから先に投稿することもあり、リクエストが届いた時点で短く「了解」と返します。",
      what: "Slack から送られた作業への返信には影響しません。返信は常に元のスレッドに戻ります。"
    },
    diag: {
      test: "接続をテスト",
      testing: "テスト中…",
      noToken: "上にボットトークンを貼り付けてから、「接続をテスト」を押してください。トークンを確認してチャンネルを探しますが、何も保存しません。",
      missing: "まだ必要な項目：{{fields}}。",
      authFail: "Slack がトークンを拒否しました：{{error}}",
      ok: "@{{bot}}として{{team}}に接続しました。",
      socketOk: "ソケットを開けました。",
      socketFail: "ソケットを開けませんでした：{{error}}"
    },
    channelPick: {
      label: "チャンネル",
      one: "#{{name}}を使用します。ボットが参加している唯一のチャンネルです。",
      choose: "ボットは{{n}}個のチャンネルに参加しています。監視するチャンネルを選んでください：",
      none: "ボットはまだどのチャンネルにも参加していません。Slack で、監視させたいチャンネルで /invite @{{bot}} を実行してから、もう一度「接続をテスト」を押してください。",
      needScope: "このアプリはチャンネルを一覧表示できないため、ID を入力する必要があります。Slack アプリに channels:read と groups:read のスコープを追加して再インストールすると、自動で入力されるようになります。",
      error: "チャンネルを一覧表示できませんでした：{{error}}。代わりに ID を入力してください。",
      anyChannel: "ボットが参加しているすべてのチャンネル。接続を維持する方法では各チャンネルをリアルタイムで受け取るので、ID は不要です。",
      catchupNeedsChannel: "取りこぼしの確認も使う場合は、チャンネルを選んでください。選ばないと、ノートパソコンのスリープ中に届いたメッセージは後から取り込まれません。",
      manual: "チャンネル ID",
      manualHint: "上の選択より優先されます。空欄なら上の選択を使います。",
      privateTag: "非公開"
    },
    advanced: {
      show: "詳細設定",
      hide: "詳細設定",
      hint: "接続方法、リクエストの担当、タイミング、投稿。"
    },
    saveBtn: "保存",
    scopes: {
      needs: "必要なスコープ",
      where: "Slack アプリ › OAuth & Permissions › Bot Token Scopes。追加してワークスペースに再インストールし、トークンを貼り付けてください。",
      appNeeds: "アプリトークンには{{scope}}が必要です。Basic Information › App Level Tokens で設定します。",
      allGranted: "このトークンには必要なスコープがすべてあります。",
      missing: "このトークンには{{scopes}}がありません。Slack アプリで追加して再インストールし、もう一度トークンを貼り付けてください。",
      unknown: "Slack からこのトークンのスコープが返されなかったので、上のリストを手動で確認してください。"
    },
    boundPort: "ポート{{port}}で待ち受け中です。",
    boundPortMoved: "ポート{{from}}は使用中だったため、このセッションでは{{port}}で待ち受けます。ローカルの呼び出し元は{{port}}を使う必要があります。保存されたポートは変わりません。"
  },
  voice: {
    groqKey: "Groq API キー",
    groqPlaceholder: "gsk_...（console.groq.com で無料のキーを取得）",
    model: "モデル",
    fast: "whisper-large-v3-turbo（高速）",
    accurate: "whisper-large-v3（高精度）",
    freeFlowHint: "音声入力の方法は2つあります。キューの入力欄で送信の上にあるマイクボタンをクリックする（クリックで録音、もう一度クリックで文字起こし）か、エージェントのターミナルを表示中に Option（⌥）を押しながら話し、離して文字起こしします。どちらの場合も、テキストは入力欄の下書きに入るので、送信前に確認できます。初めて録音するときは、macOS がマイクの許可を求めます。",
    realtime: "リアルタイム{{godName}}",
    voiceChat: "{{godName}}とボイスチャット",
    voiceChatDesc: "オーケストレーターとリアルタイムで話せます。オンにするのは{{godName}}のタブから。音声で使うマイクとスピーカーはここで選びます。",
    openaiKey: "OpenAI API キー · 音声",
    openaiKeyDesc1: "{{godName}}との会話は OpenAI の Realtime API で動作します。{{model}}へのライブ接続で、音声を送り、音声で受け取ります。エージェントが使う Claude のサブスクリプションとは別のサービスなので、専用の OpenAI API キーが必要です。",
    openaiKeyDesc2: "下に一度だけ貼り付けてください。キーはこのマシン上で暗号化され、二度と表示されません。音声セッションごとにキーから短時間だけ有効なトークンが発行され、キー自体がコンピューターの外に出ることはありません。「エージェントとモデル」にある OpenAI キーと同じものなので、どちらかで設定すれば十分です。",
    keyPlaceholderSaved: "キーは保存済みです。置き換えるには新しいキーを貼り付けてください",
    save: "保存",
    keySaved: "キーを保存しました。トークを使えます。{{godName}}のカードから開始してください。",
    noKey: "キーはまだありません。キーを保存するまでトークは使えません。",
    keySavedNote: "キーを保存しました。トークを使えます。",
    couldNotSave: "キーを保存できませんでした。",
    idleDisconnect: "無操作時の自動切断",
    "30s": "30秒",
    "1m": "1分",
    "2m": "2分",
    "3m": "3分",
    "5m": "5分",
    "10m": "10分",
    never: "オフ（切断しない）",
    idleDisconnectDesc: "会話がない状態で、音声セッションが自動で閉じるまでの時間です。これがオフでも、暴走したセッションは支出上限で止まります。",
    title: "オーケストレーターの音声"
  },
  saved: "保存しました",
  saving: "保存中…",
  unsavedChanges: "未保存の変更",
  unsavedWarning: "保存していない設定があります。破棄して閉じますか？",
  worktrees: {
    title: "ワークツリー",
    refresh: "更新",
    desc: "分離されたエージェントと臨時エージェントは、それぞれプロジェクトの専用コピーで作業します。作業が取り込まれるとアプリはそのコピーを削除し、クラッシュしたエージェントが未保存の作業を残したコピーは保持します。それ以外はここに残り、削除するまでディスクを使います。",
    loading: "ディスクを確認中",
    empty: "ディスク上にワークツリーはありません。",
    totalOne: "1個のフォルダー",
    totalMany: "{{count}}個のフォルダー",
    totalSize: "合計{{size}}",
    totalSoFar: "これまでに{{size}}（{{count}}件中{{done}}件を計測済み）",
    measuring: "計測中",
    checking: "中身を確認中",
    detached: "ブランチなし",
    ageToday: "今日作成",
    ageOne: "作成から1日",
    ageMany: "作成から{{count}}日",
    live: "ここでエージェントが実行中です",
    liveHint: "このフォルダーでエージェントが実行中です。先にエージェントを停止してください。",
    notWorktree: "どのプロジェクトのワークツリーでもありません。不要なら手動で削除してください。",
    notWorktreeHint: "アプリが削除するのは、git に戻せるワークツリーだけです。",
    clean: "未保存のものはありません",
    unknown: "中身を読み取れませんでした",
    uncommittedOne: "未コミットのファイル1件",
    uncommittedMany: "未コミットのファイル{{count}}件",
    notInBaseOne: "{{base}}にないコミット1件",
    notInBaseMany: "{{base}}にないコミット{{count}}件",
    onlyHereOne: "他のどのブランチにもないコミット1件",
    onlyHereMany: "他のどのブランチにもないコミット{{count}}件",
    "delete": "削除",
    deleting: "削除中",
    deleteFolder: "フォルダーを削除",
    deleteAnyway: "それでも削除",
    keep: "残す",
    confirmClean: "このフォルダーに未保存のものはありません。削除しますか？",
    confirmUnread: "アプリはまだこのフォルダーを読み終えていません。作業が残っていれば、もう一度確認します。",
    confirmUnknown: "アプリはこのフォルダーの中身を読み取れませんでした。未コミットのものは完全に失われます。",
    loseOne: "未コミットのファイル1件が完全に失われます。",
    loseMany: "未コミットのファイル{{count}}件が完全に失われます。",
    keepOne: "未マージのコミット1件はブランチ{{branch}}に残ります。削除されるのはフォルダーだけです。",
    keepMany: "未マージのコミット{{count}}件はブランチ{{branch}}に残ります。削除されるのはフォルダーだけです。",
    refused: {
      gitFailed: "Git が削除を拒否しました：{{error}}",
      notOurs: "このフォルダーはアプリが削除できるものではありません。"
    }
  },
  transcribe: {
    title: "このマシンでの音声入力とミーティング",
    blurb: "入力欄でのプッシュトゥトーク、Stapler をクリックして始めるミーティング、どのアプリへの音声入力にも対応します。文字起こしはこのマシンで行われ、Groq を選ばない限り、何もマシンの外に出ません。",
    dictationUses: "音声入力で使用",
    meetingsUse: "ミーティングで使用",
    engine: "エンジン",
    engineAuto: "自動（推奨）",
    engineApple: "Apple（デバイス上）",
    engineWhisper: "Whisper（同梱）",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq（クラウド、キーが必要）",
    engineNone: "まだありません",
    needsMac26: "macOS 26 が必要",
    needsMoonshine: "下でダウンロードしてください",
    needsGroqKey: "下でキーを追加してください",
    engineHint: "「自動」では、音声入力にダウンロード済みの Moonshine Medium を、次にこのマシンで最適なモデルの Whisper を、さらにキーを追加していれば Groq を使います。ミーティングでは Whisper を使います。どれもない場合、音声入力はオフになります。Apple のエンジンは、選んだときだけ使われます。",
    model: "モデル",
    modelBase: "Base（同梱）",
    modelBaseDesc: "60 MB、アプリに同梱。はっきりした音声入力で単語の約97%を正しく認識し、0.5秒以内にテキスト化します。",
    modelSmall: "Small（ダウンロード）",
    modelSmallDesc: "190 MB。単語の約99%を正しく認識し、1秒未満でテキスト化します。",
    modelTurbo: "Large v3 Turbo（ダウンロード）",
    modelTurboDesc: "574 MB。単語の約99%を正しく認識します。速度は遅めで、M1 Mac ではキーを離してからテキストになるまで約2秒かかり、実行中は約750 MB のメモリを使います。",
    modelMoonshine: "Moonshine Medium（ダウンロード）",
    modelMoonshineDesc: "269 MB。英語のみ、音声入力用。高速で、M1 Mac では6秒の文をキーを離してから約1秒でテキスト化し、実行中は約900 MB のメモリを使います。カスタム単語はキーワードとして渡されます。",
    inUse: "使用中",
    use: "使用",
    download: "ダウンロード",
    downloading: "ダウンロード中",
    downloadingPct: "ダウンロード中、{{pct}}%",
    downloadFailed: "ダウンロードに失敗しました：{{error}}",
    downloadCancel: "キャンセル",
    downloadNotFound: "このモデルはまだダウンロードサーバーにありません。このコンピューターに問題はありません。次のアップデート後にもう一度お試しください。",
    downloadNetwork: "ダウンロードサーバーに接続できませんでした。接続を確認して、もう一度お試しください。",
    downloadStalled: "サーバーからのデータが30秒間途絶えたため、ダウンロードを停止しました。「ダウンロード」を押すと、止まったところから再開します。",
    downloadCancelled: "ダウンロードをキャンセルしました。「ダウンロード」を押すと、止まったところから再開します。",
    downloadDiskFull: "ディスクがいっぱいです。約{{size}} MB を空けて、もう一度お試しください。",
    downloadNoPermission: "アプリにモデルフォルダーへの書き込み権限がありません：{{folder}}",
    downloadChecksum: "受信したファイルが想定したモデルではなかったため、削除しました。もう一度お試しください。",
    downloadShort: "ファイル全体を受信する前にダウンロードが終了しました。「ダウンロード」を押すと、止まったところから再開します。",
    downloadBusy: "別のモデルをダウンロード中です。終わるまで待つか、先にキャンセルしてください。",
    anyApp: "どのアプリにも音声入力",
    anyAppDesc: "どのアプリでもキーを押しながら話して離すと、カーソルの位置にテキストが入力されます。「マイク」と「アクセシビリティ」の許可が必要です。",
    anyAppReasonWayland: "このリリースでは、Linux でどのアプリにも音声入力するには X11 が必要です。現在は Wayland セッションです。",
    anyAppReasonNoHelper: "このプラットフォーム用のキーヘルパーは、このビルドに含まれていません。",
    anyAppReasonFloor: "「どのアプリにも音声入力」はメインのフロアで有効化されています。",
    anyAppEngineFile: "ここでは{{engine}}を使います。キーを離した後に文字が入力されます。",
    pushToTalkKey: "プッシュトゥトークのキー",
    pushToTalkHint: "どのアプリでも、話している間このキーを押し続けます。Option 単独の場合は約0.3秒後に開始するので、Option を使うショートカットはそのまま使えます。",
    permMic: "マイク",
    permAccessibility: "アクセシビリティ",
    granted: "許可済み",
    notGranted: "未許可",
    allow: "許可",
    openSystemSettings: "システム設定を開く",
    meetingSystemAudio: "通話の相手側も録音",
    meetingSystemAudioDesc: "ミーティングでは、マイクに加えてマシンで再生される音声も録音し、文字起こしでは「自分」と「相手」に分けて表示します。オフ：これまでどおりマイクのみ。",
    sysAudioScreen: "画面収録",
    sysAudioMacTooOld: "macOS 13 以降が必要です。この Mac ではマイクのみを録音します。",
    sysAudioNoHelper: "キャプチャヘルパーがこのビルドに含まれていないため、ミーティングではマイクのみを録音します。",
    sysAudioWindowsReady: "準備完了：Windows が再生音をアプリに渡すので、許可は不要です。",
    sysAudioMonitorFound: "モニターを検出：{{name}}",
    sysAudioNoMonitor: "このマシンにはシステム音声のソースがありません：PulseAudio または PipeWire が出力のモニターを提供していません。X11 か Wayland かは関係ありません。",
    sysAudioUnavailable: "このプラットフォームでは利用できません。ミーティングではマイクのみを録音します。",
    meetingKey: "ミーティングの開始・停止",
    meetingKeyHint: "このマシンのどこでも、1回押すと Stapler のミーティングが始まり、もう一度押すと止まります。",
    meetingKeyArmed: "有効：{{key}}",
    meetingKeyFloor: "メインのフロアで有効化されています。",
    meetingKeyNoHelper: "キーヘルパーがこのビルドに含まれていないため、このキーの組み合わせはここでは機能しません。",
    meetingKeyOldHelper: "このビルドのキーヘルパーは古いため、このキーの組み合わせに対応していません。再ビルドしてください。",
    meetingKeyBad: "キーの組み合わせではありません：修飾キーと別のキー、または F キー単独にしてください。",
    meetingKeyRefused: "{{os}}が{{key}}を拒否しました：別のアプリがその組み合わせを使っています。別の組み合わせを選んでください。",
    meetingKeyFailed: "キーヘルパーが起動しませんでした：{{detail}}",
    meetingKeySame: "{{key}}はプッシュトゥトークのキーです。別のキーを選んでください。",
    meetingKeyWayland: "このリリースでは、Linux のグローバルキーに X11 が必要です。現在は Wayland セッションなので、このキーの組み合わせは機能しません。パックをクリックすればミーティングを開始できます。",
    captureKey: "スクリーンショットを Stapler に取り込む",
    captureKeyHint: "どこでも1回押すとパックとともにキャプチャ枠が開き、もう一度押すと撮影してカードに追加します。1回の送信で最大8枚。",
    chordCustom: "カスタム：{{chord}}",
    chordDefault: "（デフォルト）",
    captureKeyNeedsHelper: "このプラットフォームで{{key}}を使うには、次のキーヘルパーのビルドが必要です。それまではこのキーの組み合わせは機能しません。パックのスクリーンショットボタンは使えます。",
    captureKeyMeeting: "{{key}}はミーティングの開始・停止に使われています。別の組み合わせを選んでください。",
    captureKeyWayland: "このリリースでは、Linux のグローバルキーに X11 が必要です。現在は Wayland セッションなので、このキーの組み合わせは機能しません。パックのスクリーンショットボタンは引き続き使えます。",
    testPaste: "貼り付けをテスト",
    vocabulary: "組み込みの語彙",
    vocabularyDesc: "IT 業界でよく使われる{{count}}個の名前を収録しているので、Anthropic、Kubernetes、ARR なども正しく表記されます。",
    customWords: "カスタム単語",
    customWordsPlaceholder: "1行に1つ：会社名、製品名、人名、よく使う略語",
    wordsCount: "エンジンに渡される単語は{{total}}個（うちカスタム{{custom}}個）。Whisper は最初の{{whisper}}個を使い、Apple のエンジンはすべて使います。",
    saved: "保存しました",
    chordHold: "{{key}}だけを押し続ける   {{words}}",
    dictationSounds: "開始・停止の音",
    dictationSoundsDesc: "音声入力の聞き取り開始時と停止時に、やさしい音を鳴らします。",
    groqTitle: "音声入力用 Groq API",
    dictationSwitch: "音声入力",
    dictationSwitchDesc: "オフ：どこでも音声入力は使えません。キーを押し続けても、マイクボタンや Stapler の「メッセージを録音」を押しても何も起きません。ミーティングとスクリーンショットは引き続き使えます。",
    nothingCanTranscribe: "音声をテキストにできるものがないため、音声入力はオフです。下でモデルをダウンロードするか、Groq のキーを追加してください。",
    suggestSmall: "精度を上げるには：190 MB のモデルをダウンロードしてください。",
    suggestClose: "閉じる",
    warming: "Whisper を準備中です。アップデート後の初回起動は約1分、2回目以降は1秒ほどです。",
    modelHint: "「自動」では、このマシンで最適なモデルを使います：ダウンロード済みなら Large v3 Turbo、なければダウンロード済みの Small、それもなければ Base。自分で選ぶには「使用」を押してください。",
    modelMissing: "このマシンにはありません",
    whisperWith: "Whisper（{{model}}）"
  },
  frame: {
    about: "これは何ですか？",
    aboutField: "{{name}}について",
    partlySaved: "1件の変更を除いて保存しました：{{error}}",
    onSave: "保存を押すと保存されます。",
    done: "完了"
  },
  accounts: {
    cancel: "キャンセル",
    title: "アカウント",
    summary_one: "{{n}}件接続済み",
    summary_other: "{{n}}件接続済み",
    intro: "他のサービスにある自分のアカウントです。ブラウザでそのサービスのページからサインインするので、エージェントがパスワードを見ることはありません。",
    info: "サインイン情報は米国のサービス Nango が保管し、このコンピューターには保存されません。エージェントはアプリを通じて短時間のアクセス権を得るだけで、サインイン情報そのものを見ることはありません。",
    browser: "エージェントはあなたとして Web サイトにサインインできません。代わりにアカウントを接続してください。",
    provider: {
      calendar: "カレンダーの予定を読み取り、追加、変更、削除します。",
      drive: "エージェントが作成したファイルを読み取り、変更、削除します。それ以外のファイルは見えません。",
      gmailName: "Gmail",
      gmail: "Gmail アドレスからメールを送信します。エージェントがメールを読むことはできません。"
    },
    row: {
      connected: "{{when}}に接続 · {{names}}が使用中",
      unused: "{{when}}に接続 · まだどのエージェントも使っていません",
      connectedOnly: "{{when}}に接続",
      connectedAfter: "{{when}}に接続 · {{names}}が使用中",
      unusedAfter: "{{when}}に接続 · まだどのエージェントも使っていません",
      connectedOnlyAfter: "{{when}}に接続"
    },
    chip: {
      connected: "接続済み",
      reconnect: "再接続",
      paused: "一時停止中",
      notConnected: "未接続",
      opening: "開いています",
      waiting: "待機中",
      disconnecting: "切断中",
      later: "あとで"
    },
    connectBtn: "接続",
    disconnectBtn: "切断",
    reconnectBtn: "再接続",
    openAgain: "もう一度ページを開く",
    tryAgain: "再試行",
    seePro: "Pro を見る",
    waiting: "ブラウザで完了してください。戻ってくると、この行が更新されます。",
    connectedToast: "{{provider}}が接続されました。使わせたいエージェントでオンにしてください。",
    expired: "サインインページの有効期限が切れました。「接続」を押して新しいページを開いてください。",
    startFailedTitle: "接続を開始できませんでした。",
    startFailed: "1分ほどしてからもう一度お試しください。",
    broken: "Google がこの接続を受け付けなくなりました。再接続するまで、{{names}}では使えません。",
    brokenNoAgent: "Google がこの接続を受け付けなくなりました。再接続するまで、どのエージェントでも使えません。",
    fullTitle: "現在、接続が上限に達しています。",
    full: "現在、新しい接続を追加できません。既存の接続は引き続き使えます。後でもう一度お試しください。",
    offlineTitle: "オフラインです。",
    offline: "このコンピューターはオフラインです。{{time}}時点の情報を表示しています。オンラインに戻ったら接続してください。",
    offlineNoList: "このコンピューターはオフラインです。オンラインに戻ったら接続してください。",
    loadFailedTitle: "接続を読み込めませんでした。",
    loadFailed: "接続そのものに影響はありません。それを使うエージェントは引き続き動作します。",
    pausedTitle: "接続は一時停止中です。",
    paused: "接続は Pro の機能ですが、Pro の期間が終了したため、現在は使えません。30日以内に Pro を再開すれば残せます。それを過ぎると削除されます。",
    disconnect: {
      title: "{{provider}}を切断しますか？",
      stops: "{{names}}で{{provider}}が使えなくなります。",
      stopsAll: "この Mac と Cloud Office のすべてのエージェントで{{provider}}が使えなくなります。",
      deleted: "アカウントへの当社のアクセス権は削除されます。いつでも再接続できます。",
      deletedWith: "{{account}}への当社のアクセス権は削除されます。いつでも再接続できます。"
    },
    disconnectedToast: "{{provider}}を切断しました。",
    notDisconnectedTitle: "切断できませんでした。",
    notDisconnected: "{{provider}}はまだ接続されています。もう一度お試しください。",
    free: "接続は Pro の機能です。",
    confirm: {
      title: "このコンピューターを確認",
      making: "コードを作成中です。",
      body: "アカウントを接続するには、{{console}}でこのコンピューターを確認してください。そこで次のコードを入力します：",
      bodyOpen: "開いたページで次のコードを入力してください：",
      goodFor: "10分間有効です。",
      shows: "ページには、このコンピューターが{{computer}}、キー{{eight}}として表示されます。",
      showsKeyOnly: "ページには、このコンピューターのキーが{{eight}}として表示されます。",
      open: "ページを開く",
      openAgain: "もう一度ページを開く",
      waiting: "ページでの確認を待っています。",
      ranOut: "10分が経過したため、そのコードは期限切れになりました。",
      refused: "ページでこのコンピューターが確認されませんでした。何も変更されていません。",
      crowded: "このコンピューターに対する別のリクエストと競合しました。",
      notConfirmed: "確認されていません。",
      noCode: "コードはまだありません。",
      elsewhere: "このアプリの別のウィンドウで、すでにコードが待機しています。そちらで完了するか、そのウィンドウを閉じてもう一度お試しください。",
      unreachable: "{{console}}に接続できなかったため、コードを作成できませんでした。インターネット接続を確認して、もう一度お試しください。",
      unknownLicence: "{{console}}がこのコンピューターのライセンスを認識できないため、コードを作成できませんでした。ご自身のアカウントのライセンスであることを確認して、もう一度お試しください。",
      otherComputer: "{{console}}上では、ライセンスが別のコンピューターに割り当てられているため、ここではコードを作成できませんでした。{{console}}でライセンスをこのコンピューターに移してから、もう一度お試しください。",
      turnedDown: "{{console}}から応答はありましたが、このコンピューター用のコードは作成されませんでした。数分後にもう一度お試しください。再び起きる場合は support@harnessmd.com までご連絡ください。",
      openFailed: "ページが開きませんでした。もう一度お試しください。",
      startAgain: "やり直す",
      done: "このコンピューターは{{console}}で確認済みです。"
    },
    key: {
      unreadableTitle: "このコンピューターの接続キーを読み取れません。",
      unreadable: "接続は削除されていません。Munder Difflin にキーチェーンの使用を許可するよう求められた場合は、許可してからもう一度お試しください。",
      startOver: "このコンピューターでやり直す",
      startOverHint: "このコンピューター用に新しいキーを作成します。{{console}}で確認が必要で、先にライセンスをこのコンピューターに移す必要がある場合もあります。",
      askTitle: "このコンピューターでやり直しますか？",
      ask: "このコンピューター用に新しい接続キーを作成します。接続は削除されません。新しいキーは{{console}}で確認します。受け付けられる前に、ライセンスをこのコンピューターに移す必要がある場合もあります。",
      startingOverWord: "このコンピューター用の新しいキーを作成中です。",
      startingOver: "少し時間がかかることがあります。",
      startOverYes: "やり直す"
    },
    unavailable: {
      word: "アカウントを利用できません",
      text: "アカウントサービスが現在応答していません。このコンピューターは確認済みのままで、接続も引き続き使えます。",
      textUnknown: "アカウントサービスが現在応答していないため、アカウントを一覧表示できません。接続は引き続き使えます。",
      stillWord: "まだ利用できません",
      still: "{{time}}に再試行しました。アカウントサービスはまだ応答していません。"
    },
    trying: "再試行中",
    triedAt: "{{time}}に再試行しました。"
  },
  conn: {
    answeredBy: "応答するエージェント",
    appliesOnSave: "保存を押すと適用されます。",
    state: {
      connected: "接続済み",
      needs: "{{fields}}が必要",
      notConnected: "未接続",
      off: "オフ",
      on: "オン",
      listening: "待ち受け中",
      notListening: "待ち受けなし"
    },
    slack: {
      title: "Slack",
      info: "Slack チャンネルのメッセージは下で選んだエージェントに届き、その回答がスレッドに返されます。エージェントを選んでいない場合は{{godName}}が応答します。",
      "switch": "Slack を使う",
      field: {
        botToken: "ボットトークン",
        appToken: "アプリトークン",
        channelId: "チャンネル ID",
        signingSecret: "署名シークレット"
      },
      botTokenInfo: "xoxb で始まります。Slack アプリ › OAuth & Permissions › Bot User OAuth Token。",
      appTokenInfo: "xapp で始まります。Slack アプリ › Basic Information › App Level Tokens、スコープ connections:write。これがあると、メッセージは送信された瞬間に届きます。",
      channelInfo: "応答するチャンネルです。デフォルトは「すべてのチャンネル」で、ボットが参加しているすべてのチャンネルが対象です。Slack でボットをチャンネルに追加すれば、そこで応答します。一部だけで応答するには、「すべてのチャンネル」のチェックを外して対象を選んでください。「接続をテスト」で一覧が表示されます。ボットへのダイレクトメッセージには常に応答します。",
      signingSecretInfo: "Slack アプリ › Basic Information › Signing Secret。Slack はこの Mac への呼び出しすべてにこれで署名します。",
      anyChannel: "ボットが参加しているすべてのチャンネル",
      allChannels: "すべてのチャンネル",
      pickChannels: "チャンネルを1つ以上選択",
      channelsCount: "{{n}}個のチャンネル",
      listChannels: "「接続をテスト」を押してボットのチャンネルを一覧表示するか、ID をカンマ区切りで入力してください。",
      noneMeansAll: "何も選ばない場合は、ボットが参加しているすべてのチャンネルで応答します。",
      answeredByInfo: "Slack のリクエストを引き受けるエージェントです。チームメイトのメッセージも同じエージェントに届きます。そのエージェントが停止している場合は{{godName}}が応答します。",
      way: {
        socket: "ライブ：メッセージは送信された瞬間に届きます。",
        polling: "1分ごとにチャンネルを確認します。ライブにするにはアプリトークンを追加してください。",
        webhook: "Slack がこの Mac の公開アドレスを呼び出します。"
      },
      howTo: "取得方法",
      steps: "最も簡単な方法：マニフェストからアプリを作成します。\n1. 上の「マニフェストをコピー」を押します。\n2. api.slack.com/apps › Create New App › From a manifest。ワークスペースを選んでマニフェストを貼り付け、Next、Create の順に押します。\n3. Install App › Install to Workspace › Allow。Bot User OAuth Token（xoxb）を「ボットトークン」にコピーします。\n4. Basic Information › App Level Tokens › Generate Token and Scopes：connections:write を追加して Generate を押します。トークン（xapp）を「アプリトークン」にコピーします。「定期的に確認」では不要です。\n5. Slack で、応答させたい各チャンネルで /invite @{{handle}} と入力します。ボットに直接メッセージを送ることもできます。「接続をテスト」を押してから「保存」を押します。\n\nSlack が手順を案内する画面になった場合は、「What it can respond to in Slack?」でボットイベント {{events}} を追加します。\n\nアプリを手動で作成した場合は、ボットスコープ {{scopes}} が必要です。「自動」と「ライブ」ではさらに、Socket Mode をオンにし、Event Subscriptions › Subscribe to bot events でボットイベント {{events}} を追加し、App Home › Messages Tab をオンにしてメッセージを許可する必要があります。変更後はアプリを再インストールしてください。「定期的に確認」ではイベントは不要です。",
      wayLabel: "接続の種類",
      wayInfo: "「自動」は、アプリトークンがあればライブ、なければ1分ごとに確認します。「ライブ」には Slack アプリでのボットイベントの設定が必要で、ライブでメッセージが届くまでは、オフィスが1分ごとの確認も行います。下の項目は種類に応じて変わります。",
      wayChoice: {
        auto: "自動",
        socket: "ライブ（ソケットモード）",
        polling: "定期的に確認",
        webhook: "Slack がこの Mac を呼び出す（Webhook）"
      },
      proactiveShort: "Slack 以外で始まった作業の更新も投稿します。",
      copyManifest: "マニフェストをコピー",
      manifestCopied: "コピーしました",
      manifestInfo: "1回貼り付けるだけで、Slack アプリの権限、イベント、ダイレクトメッセージを設定できます。",
      liveMissing: "Slack はこれらをライブ接続に送っていません：{{events}}。該当するメッセージも1分ごとの確認で届きます。すぐに受け取るには、Slack アプリの Event Subscriptions › Subscribe to bot events で追加してから、アプリを再インストールしてください。",
      catchupOff: "1分ごとの確認がオフのため、接続が切れている間に届かなかったメッセージは取り込まれません：{{error}}"
    },
    webhook: {
      answeredByInfo: "Webhook 側でエージェントが指定されていない場合に、呼び出しを引き受けるエージェントです。そのエージェントが停止している場合は{{godName}}が応答します。",
      address: "公開アドレス",
      addressInfo: "共有の公開ベースアドレスです。各 Webhook はこれに自分の ID を付け加えます。"
    },
    inbound: {
      title: "受信連携",
      info: "インターネット上のツールから呼び出せる、認証付きの公開 Webhook を取得できます。Webhook ごとに専用のアドレスとシークレットがあり、届いた内容は選んだエージェントに送られます。",
      lead: "インターネット上のツールから呼び出せる、認証付きの公開 Webhook を取得できます。",
      defaultAgent: "デフォルトのエージェント",
      add: "新しい受信 Webhook を追加",
      samples: "またはサンプルから始める：",
      sampleBlank: "空白",
      list: "受信 Webhook",
      form: {
        title: "受信 Webhook を追加",
        type: "Webhook の種類",
        typeChoice: {
          custom: "空白（任意のツール）",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "受け付けるリクエスト",
        acceptsInfo: "このスキーマで検証される JSON 本文です。message フィールドは必須で、title、kind、from は任意です。",
        acceptsService: {
          github: "GitHub 独自のイベントペイロード：プルリクエスト、Issue、コメント。",
          linear: "Linear 独自のイベントペイロード：Issue とコメント。",
          telegram: "Telegram の update ペイロード：ユーザーがボットに送ったメッセージ。"
        },
        badSchema: "スキーマが有効な JSON ではありません。",
        auth: "認証",
        authChoice: {
          header: "ヘッダーにシークレット",
          bearer: "Bearer トークン",
          hmac: "署名付き本文（HMAC SHA-256）"
        },
        authService: {
          github: "GitHub はすべての配信にシークレットで署名します（X-Hub-Signature-256）。シークレットは GitHub に貼り付けます。",
          linear: "Linear はすべての配信に独自の署名シークレットで署名します（Linear-Signature）。Linear で Webhook を作成した後に、ここに貼り付けてください。",
          telegram: "Telegram はシークレットを X-Telegram-Bot-Api-Secret-Token で送ります。保存すると、それを使ってボットが登録されます。"
        },
        goesTo: "送り先のエージェント",
        prompt: "各イベントに追加するプロンプト",
        afterSave: "保存を押すと、アドレスとシークレットがリストに表示されます。",
        confirm: "Webhook を追加"
      },
      changedByAgent: "エージェントによって変更されました。再読み込みしてください。ここでの Webhook の編集は保存されていません。",
      reload: "再読み込み",
      creatingAddress: "アドレスを作成中…",
      addressFailed: "アドレスを作成できませんでした：{{error}}",
      addressTimedOut: "アドレスがまだ表示されません。インターネット接続を確認して、再試行してください。",
      retry: "再試行",
      deleteNamed: "{{name}}を削除",
      deleteConfirm: "保存時に削除",
      deleteOnSave: "保存を押すと削除されます。",
      undo: "元に戻す",
      "delete": "削除",
      keep: "残す"
    }
  },
  integ: {
    howTo: "接続方法",
    saveFailed: "Webhook を保存できませんでした。",
    defaultAgent: "デフォルトのエージェント",
    more: "その他",
    guardrails: "各メッセージに安全ルールを追加",
    enabled: "{{name}}：オン",
    receiving: "受信中",
    paused: "一時停止中",
    urlInfo: "これをサービスに貼り付けてください。公開されていますが、シークレットを持つ呼び出し元だけがアクセスできます。",
    urlAfterSave: "保存後に表示",
    promptInfo: "ここから届くメッセージをエージェントがどう扱うかの指示です。各メッセージと一緒に送られます。",
    field: {
      name: "名前",
      description: "説明",
      prompt: "指示",
      url: "アドレス",
      secret: "シークレット"
    },
    secretInfo: {
      custom: "呼び出し元はこれを x-md-webhook-secret ヘッダーで送ります。",
      github: "GitHub の Webhook の Secret 欄に貼り付けてください。",
      linear: "Linear は独自の署名シークレットを作成します。Linear の Webhook のページからここに貼り付けてください。"
    },
    promptPlaceholder: {
      custom: "例：これはサポート窓口からのメッセージです。回答の下書きを返してください。",
      github: "例：新しいプルリクエストをレビューし、見つけた問題をコメントしてください。",
      linear: "例：Issue がエージェントに割り当てられたら、作業を始めてください。",
      telegram: "例：製品に関する質問に簡潔に答えてください。"
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub がリポジトリのイベント（プルリクエスト、Issue、コメント）を、選んだエージェントに送ります。",
      inboundOnly: "イベントはエージェントに届きます。返信を GitHub に投稿する機能はまだありません。",
      steps: "1. 「接続」を押してから「保存」を押します。ここにアドレスが表示されます。\n2. GitHub で：リポジトリ › Settings › Webhooks › Add webhook。\n3. Payload URL：ここのアドレス。Content type：application/json。Secret：ここのシークレット。\n4. 必要なイベントを選んで Add webhook を押します。GitHub は最初に ping を送りますが、それは無視されます。"
    },
    linear: {
      title: "Linear",
      info: "Linear が Issue とコメントのイベントを、選んだエージェントに送ります。",
      inboundOnly: "イベントはエージェントに届きます。返信を Linear に投稿する機能はまだありません。",
      steps: "1. 「接続」を押してから「保存」を押します。ここにアドレスが表示されます。\n2. Linear で：Settings › API › Webhooks › New webhook。アドレスを貼り付け、リソースの種類を選んで作成します。\n3. Linear がその Webhook に表示する署名シークレットを、ここの「シークレット」にコピーし、もう一度「保存」を押します。"
    },
    telegram: {
      title: "Telegram",
      info: "Telegram ボットへのメッセージが、選んだエージェントに届きます。",
      inboundOnly: "メッセージはエージェントに届きます。返信を Telegram に送る機能はまだありません。",
      steps: "1. Telegram で @BotFather に /newbot と送り、手順に従います。ボットトークンが発行されます。\n2. 「接続」を押し、ボットトークンを貼り付けて「保存」を押します。アプリが Telegram にメッセージの送り先を伝えます。\n3. ボットにメッセージを送ります。メッセージがエージェントに届きます。",
      botToken: "ボットトークン",
      botTokenInfo: "@BotFather から取得します。保存を押してボットを接続するときに一度だけ使われ、保存はされません。",
      registerFailed: "Telegram がボットを受け付けませんでした：{{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "サポート窓口",
      descriptionPlaceholder: "呼び出し元を簡単に",
      promptPlaceholder: "呼び出しごとにエージェントがすること"
    },
    list: {
      open: "オートメーションを開く",
      same: "これらはオートメーションにある Webhook オートメーションと同じものです。ここでの変更はあちらにも反映されます。",
      none: "Webhook はまだありません。",
      to: "送り先：{{name}}",
      edit: "編集"
    }
  },
  keys: {
    providers: {
      title: "AI プロバイダーのキー",
      info: "独自のキーを使うエンジン（OpenCode、Crush、pi.dev、Qwen）のキーです。暗号化して保存され、二度と表示されません。エージェントの起動時にエンジンがキーを読み込みます。Claude Code と Codex は独自のサインインを使います。",
      summary: "{{total}}件中{{n}}件設定済み"
    },
    envVar: "エージェントは{{name}}として読み込みます。",
    willSave: "保存を押すと保存されます。",
    willRemove: "保存を押すと削除されます。",
    remove: "削除",
    undo: "元に戻す",
    live: "実行中のエージェントは、保存した瞬間から再起動なしでキーやシークレットを使えます。",
    conn: {
      title: "サービス接続",
      info: "Razorpay、Stripe、GitHub など、エージェントがアプリを通じて利用するサービスです。それぞれベース URL、認証方式（ヘッダー、Bearer、HTTP Basic、クエリ、プレフィックス）、キーを保持し、すべて暗号化されてエージェントには一切表示されません。「編集」ですべてを設定し、「テスト」でキーを確認します。外部からエージェントに届く Webhook と Slack は「接続」にあります。",
      summary: "{{total}}件中{{n}}件が利用可能",
      empty: "サービス接続はまだありません。",
      openAll: "すべて開く"
    },
    custom: {
      title: "カスタムシークレットを追加",
      notConnection: "{{id}}の接続はこれを読み込みません。キーは「エージェントが使うアプリ」にあるその接続に入力してください。",
      info: "サービストークンなど、エージェントが必要とするものの名前と値です。このマシンに暗号化して保存され、二度と表示されません。すべてのエージェントが、その名前の環境変数として読み込みます。エージェントが使うアプリはこれを読み込みません。",
      summary: "{{count}}件保存済み",
      name: "名前",
      value: "値",
      add: "追加",
      willReplace: "保存を押すと、保存済みの値が置き換えられます。",
      problem: {
        shape: "大文字の英字、数字、アンダースコアのみを使ってください。",
        long: "名前は64文字以内にしてください。",
        reserved: "これはアプリが自動で設定します。別の名前を選んでください。",
        empty: "名前を入力してください。"
      }
    }
  }
};
const commandCenter$2 = {
  title: "コマンドセンター",
  runsTheFloor: "{{name}}がフロアを仕切っています",
  deliveryPaused: "一時停止中",
  deliveryAuto: "自動",
  deliveryPausedTitle: "フロアの「すべての」エージェントへのキュー内のメッセージを保留しています。何も失われず、オンに戻すと配信されます。",
  deliveryOnTitle: "キュー内のメッセージはすべてのエージェントに自動で配信されます。クリックするとフロア全体で保留します。",
  ideTitle: "IDE を開きます：選択したエージェントのワークスペースのファイルを閲覧・編集し、未コミットの変更を差分で確認できます。",
  ide: "IDE",
  tabs: {
    terminal: "ターミナル",
    floor: "モニター",
    tasks: "タスク",
    human: "質問",
    triggers: "トリガー",
    history: "履歴",
    memory: "メモリ",
    graph: "グラフ",
    activity: "アクティビティ",
    skills: "スキル",
    workers: "臨時エージェント"
  },
  terminalFullscreen: "ターミナルが全画面で開いています。戻すには Esc を押してください。",
  noTerminal: "{{name}}にはライブのターミナルがありません。",
  dispatchViaMichael: "割り当て：{{godName}}経由",
  suggestedOwner: "推奨の担当者",
  michaelDecides: "{{godName}}が決定",
  dispatchPlaceholder: "タスクを説明してください…（{{godName}}が分解し、カードを書いて割り当てます）",
  dispatch: "割り当て",
  sentToMichael: "{{godName}}に送信しました",
  sentToWithSuggestion: "{{godName}}に送信しました（{{name}}を推奨）",
  dispatchFailed: "失敗：{{error}}",
  dispatchSuggestion: "（人間からの推奨：{{name}}（{{id}}）。オーケストレーターとして判断してください。）",
  taskFromHuman: "人間からのタスク",
  agents: "エージェント",
  godTag: "（オーケストレーター）",
  toolCalls: "ツール呼び出し{{count}}回",
  rate: "レート",
  ctx: "コンテキスト",
  contextTitle: "コンテキストウィンドウ：{{limit}}トークン中{{used}}（{{pct}}%）",
  noStatusTick: "ステータスの更新はまだありません",
  modelRestarts: "{{provider}}のモデル（エージェントを再起動）",
  restartContinue: "再起動して続行",
  restartContinueTitle: "{{name}}を強制終了して再起動し、現在の会話を再開します。コンテキストを失わずに、壊れたり文字化けしたりしたターミナルを直せます",
  restartOnLine: "再起動",
  commandLineHint: "このエージェントが実行するコマンドラインそのものです。編集して「再起動」を押すと、その内容で起動します。",
  engine: "エンジン：",
  apply: "適用",
  confirmRestartEngine: "{{name}}を再起動します。別のエンジンでの会話は再開できません。",
  restartFailed: "再起動に失敗しました。",
  archived: "アーカイブ済み（{{count}}）",
  showClosed: "閉じたエージェントを表示",
  hideClosed: "閉じたエージェントを非表示",
  reopen: "再度開く",
  reopening: "再度開いています…",
  reopenTitle: "このエージェントを再度開く：ID、フォルダー、メモリはそのままで、前回のセッションを再開します",
  reopenFailed: "再度開けませんでした：{{error}}",
  alreadyOpen: "すでに開いています",
  forgetTitle: "完全に削除：このエージェントをリストから外します",
  directories: "ディレクトリ",
  noRepos: "登録済みのリポジトリはありません。",
  openInTerminal: "Terminal.app で開く",
  issues: "Issue",
  fetching: "取得中…",
  fetchIssues: "Issue を取得",
  noRepoSelected: "リポジトリが選択されていません。",
  fetchFailed: "Issue の取得に失敗しました。",
  noIssues: "まだ Issue を取得していません。",
  assign: "割り当て",
  textSearch: "テキスト検索（ボード、タスク、メモリ）",
  textSearchPlaceholder: "ハイブのファイル全体から完全一致で検索…",
  nothingMatched: "一致するものはありません。",
  searchNoMatch: "まだ一致するものはありません。",
  semanticSearch: "セマンティック検索（MemPalace）",
  semanticPlaceholder: "ハイブの知識を検索…",
  memoryFile: "メモリファイル",
  noMemory: "まだメモリは記録されていません。",
  activity: "アクティビティ",
  nothingYet: "まだ何もありません。",
  board: "ボード",
  boardEmpty: "ボードは空です。",
  logSpawn: "{{name}}を起動",
  logMessage: "{{from}} → {{to}}：{{subject}}",
  logDrain: "{{agent}}が{{count}}件のメッセージを処理",
  logEscalate: "人間にエスカレーション：{{subject}}",
  logApprovalGranted: "承認されました",
  logApprovalDenied: "承認が拒否されました",
  saveLimit: "上限を保存",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "入力 {{value}}（キャッシュ {{pct}}%）",
  fleetRate: "{{value}} tok/min",
  telemetryNote: "各エージェントの OpenTelemetry からのライブデータ · 期間ごとのトークン上限は、オーケストレーターの「予算とブレーカー」タブで設定します",
  openIssue: "GitHub Issue #{{num}}：{{title}}",
  deliveryResumeAria: "フロア全体で自動配信を再開",
  deliveryHoldAria: "フロア全体で自動配信を保留",
  openIdeAria: "IDE を開く"
};
const addAgent$2 = {
  title: "エージェントを追加",
  hireImported: "インポートしたエージェント：",
  byAuthor: " · 作成者：{{author}}",
  reviewFields: "起動する前に、すべての項目（特にコマンド）を確認してください。",
  hireFlags: "⚠️ このエージェントがコマンドに追加するフラグ：",
  hireSkills: "このエージェントが有効にするスキル：",
  mcpSafe: "MCP サーバー（安全、有効化済み）：",
  mcpConsent: "⚠️ MCP（同意が必要：自動では有効になりません）：",
  mcpEnableInSettings: "確認後、設定 → MCP で有効にしてください",
  sections: {
    identity: {
      label: "プロフィール",
      hint: "名前 · キャラクター · 色",
      hintPack: "名前 · 見た目 · 色"
    },
    workspace: {
      label: "ワークスペース",
      hint: "フォルダー · 分離 · 再開"
    },
    engine: {
      label: "エンジン",
      hint: "プロバイダー · モデル · コマンド"
    },
    briefing: {
      label: "ブリーフィング",
      hint: "説明 · 目標"
    }
  },
  name: "名前",
  namePlaceholder: "Ada",
  character: "キャラクター",
  color: "色",
  project: "プロジェクト",
  pickProject: "プロジェクトを選ぶか、新しく追加してください：",
  noProjects: "プロジェクトはまだありません。追加して始めましょう：",
  addProject: "プロジェクトを追加",
  addProjectTitle: "フォルダーを選んでプロジェクトとして登録",
  projectPlaceholder: "Leave empty: this agent gets its own private folder",
  pick: "選択",
  saveAsProject: "プロジェクトとして保存",
  saveAsProjectTitle: "このフォルダーをプロジェクトに保存して、次回からワンクリックで選べるようにします",
  gitIsolation: "Git による分離（専用のワークツリー）",
  resumeSession: "再開するセッション ID（任意）",
  resumePlaceholder: "Claude のセッション ID を貼り付けると、その会話を続けられます",
  folderFromSession: "セッションからフォルダーを設定：{{path}}",
  resumeNote: "選んだフォルダーでこのセッションを再開します（git による分離は無効）。",
  provider: "プロバイダー",
  providerAntigravity: "Gemini モデルで Antigravity CLI（agy）を起動",
  providerCodex: "Claude 専用のフラグなしで Codex CLI（codex）を起動",
  providerCustom: "任意のコマンドを実行（Claude 専用のフラグなし）",
  model: "モデル",
  cliDefaultModel: "CLI のデフォルトモデル",
  fromHire: "{{model}}（エージェント設定から）",
  ossModels: "OSS モデル",
  ossLocal: "ローカル · キー不要（Ollama / LM Studio）",
  ossByok: "OSS プロバイダー経由 · BYOK",
  ossLocalTitle: "{{slug}} · 約{{ram}}の RAM が必要：ollama pull {{tag}} で取得",
  ossByokTitle: "{{slug}} · 設定 → AI エンジンで{{keyEnv}}を設定",
  byokNote: "このエンジンの BYOK キーとローカルエンドポイントは、設定 → AI エンジンにあります。ローカルモデルが初めてなら、「オープンモデルで実行」または「Mac Mini でセットアップ」をお読みください。実際のモデル呼び出しによるエンドツーエンドの動作確認はまだです（デバイス上で確認してください）。",
  runOnOpenModels: "オープンモデルで実行",
  setUpMacMini: "Mac Mini でセットアップ",
  command: "コマンド",
  commandAuto: "コマンド（自動モード：オン）",
  templates: "テンプレート",
  templatesHint: {
    repoJanitor: {
      label: "リポジトリ整備係"
    },
    docsWriter: {
      label: "ドキュメント作成係"
    },
    bugTriager: {
      label: "バグ仕分け係"
    },
    researchAssistant: {
      label: "リサーチアシスタント"
    },
    releaseManager: {
      label: "リリースマネージャー"
    }
  },
  description: "説明",
  descriptionPlaceholder: "役割：このエージェントの目的（現在の状況ではなく）",
  goal: "目標（任意）",
  goalPlaceholder: "すべてのプロンプトに挿入される長期的な指示",
  importHire: "エージェントをインポート",
  importHireDesc: "「エージェントをインポート」は、.json マニフェストから既製のエージェントを読み込み、下のすべての項目を入力します。内容を確認してください。起動を押すまで何も起動しません。",
  generateWithAI: "AI で生成…",
  hideAIPrompt: "AIプロンプトを隠す",
  aiPromptHint: "これを Claude/ChatGPT/Gemini に貼り付け、末尾の項目を埋めてください。返ってきた JSON を .json ファイルとして保存し、ここでインポートします。",
  copied: "コピーしました ✓",
  copyPrompt: "プロンプトをコピー",
  importHireBtn: "採用をインポート…",
  importHireBtnTitle: "採用マニフェスト（.json）をインポート",
  spawn: "起動",
  spawning: "起動中...",
  errName: "名前は必須です",
  errFolder: "先にフォルダーを選んでください",
  errCommand: "コマンドは必須です",
  hireProgress: "採用 {{current}} / {{total}}",
  skipHire: "この採用をスキップ"
};
const onboarding$2 = {
  homeHoldsWorkspace: "{{path}} にはすでにワークスペースがあります。そのまま開くか、別のフォルダーを選んでください。",
  homeIsFile: "{{path}} はフォルダーではなくファイルです。別のフォルダーを選んでください。",
  titles: {
    persona: "Munder Difflin へようこそ",
    welcome: "オフィスのご紹介",
    home: "ステップ 1/4 · ハーネスのホーム",
    homePlain: "ステップ 1/4 · アプリのホーム",
    orchestrator: "ステップ 2/4 · クローンのエンジン",
    orchestratorPlain: "ステップ 2/4 · あなたのクローン",
    repos: "ステップ 3/4 · リポジトリ",
    reposPlain: "ステップ 3/4 · プロジェクト",
    permissions: "ステップ 4/4 · 権限と安定稼働",
    done: "準備完了"
  },
  persona: {
    headline: "24時間休まず働く、あなたのクローン",
    body: "Munder Difflin は、いつも使っている CLI エージェントをあなたのクローンに変えます。クローンは長時間動くエージェントたちのオフィスを運営し、あなたが離れている間も働き続けます。コンテキスト、メモリ、タスク、トリガー、環境、ファイル、連携など、エージェントを取り巻くすべてを管理します。",
    bodyLocal: "すべてこのマシン上で動作します。",
    ask: "まずは、あなたについて教えてください（それに合わせてセットアップします）",
    technicalTitle: "技術者です",
    technicalDesc: "コードを書いたり、ターミナルで作業したりします。CLI コマンド、フラグ、モデル ID を表示してください。",
    nonTechnicalTitle: "技術者ではありません",
    nonTechnicalDesc: "マーケティング、営業、運用の担当、または初心者です。わかりやすい言葉で説明してください。"
  },
  welcome: {
    headline: "クローンと、クローンが動かすフロア",
    descPlain: "クローンが AI エージェントの小さなオフィスを運営し、あなたはそのすべてを1つの画面で見守ります。中身はこちら：",
    desc: "クローンが AI コーディングエージェントの集団を取りまとめます。常駐し、様子を見られ、すべてローカルで動きます。中身はこちら：",
    features: {
      engines: {
        label: "11のエンジン、1つのオフィス",
        desc: "Claude Code、Codex、Grok、Kimi、Antigravity、Qwen、OpenCode、Crush、pi、Copilot、Cursor：稼働中のエージェントが1つのフロアに。",
        descPlain: "Claude、Codex、Cursor、Gemini、Grok など11の AI アシスタントが、1つのオフィスで肩を並べて働きます。"
      },
      clone: {
        label: "{{godName}} はあなたのクローン",
        desc: "クローンがフロアを仕切ります。依頼を仕分け、タスクを振り分け、あなたが必要なことだけを上げてきます。",
        descPlain: "クローンの {{godName}} が依頼を受け、適切なエージェントに仕事を渡し、大事なときだけ声をかけます。"
      },
      memory: {
        label: "長期メモリ",
        desc: "各エージェントがメモを残し、それが共有・検索できる MemPalace にまとめられます。",
        descPlain: "エージェントはやったことを覚えているので、毎回ゼロから始める必要はありません。"
      },
      commandCenter: {
        label: "コマンドセンター",
        desc: "ターミナル · フロア · メモリ · アクティビティ · タスク · トリガーを1つの画面で操作。",
        descPlain: "作業、エージェントのメモリ、タスク、トリガーを1つのダッシュボードで確認できます。"
      },
      guardrails: {
        label: "ガードレール",
        desc: "エージェントごとのトークン予算、誘導→制限→停止のサーキットブレーカー、人による承認。",
        descPlain: "支出上限と安全停止でエージェントの暴走を防ぎます。大きな操作の前にはあなたに確認することもできます。"
      },
      hires: {
        label: "すぐ採用できるエージェント",
        desc: "エージェントギャラリーから設定済みのエージェントを選び、ワンクリックで起動。",
        descPlain: "ギャラリーから既製のエージェントをワンクリックで採用。セットアップは不要です。"
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code · Anthropic",
    codex: "Codex · OpenAI",
    antigravity: "Antigravity · Google Gemini",
    qwen: "Qwen · ローカルの Qwen モデルをこのマシンで実行",
    gemini: "Gemini CLI · Google Gemini",
    cursor: "Cursor Agent CLI · Cursor のクレジットを使用（Luna、Composer、…）"
  },
  home: {
    descPlain: "アプリの拠点となる、新しい空のフォルダーを作成してください。アプリが覚えていること（アプリ自体の設定やエージェントのメモリ）はすべてここに保存されます。~/HarnessAgents のような場所がおすすめです。存在しない場合は自動で作成します。",
    desc: "ハーネスが自分のファイル（エージェントのメタデータ、ログ、ここから作成する新しいリポジトリ）を保存するフォルダーを選んでください。~/HarnessAgents のような場所が無難です。存在しない場合は作成します。",
    placeholder: "/path/to/HarnessAgents",
    createPick: "作成 / 選択",
    pick: "選択",
    notePlain: "普段このフォルダーを開く必要はありません。再起動しても何も失われないよう、アプリが記録を残しておく場所です。",
    note: "ここは「役場」のようなものです。ハーネスはエージェントの状態をここに保存し、再起動後にセッションを再開できるようにします。"
  },
  orchestrator: {
    descPlain: "{{godName}} はあなたのクローンです。依頼を読み取ってタスクに分け、適切なエージェントに渡します。フロアのボスですが、そのボスはあなたです。動かす AI エンジンを選んでください。",
    desc: "{{godName}} はあなたのクローンで、先ほど紹介したフロアのボスです。依頼を仕分けてタスクを割り当て、チームを管理し、本当にあなたが必要なことだけを上げてきます。動かすエンジンとモデルを選んでください。コンテキストが長く、性能の高いモデルがおすすめです。",
    cliAgentPlain: "<strong>CLI エージェント</strong>とは、コンピューター上で動く AI コーディングアシスタントです。Claude Code（Anthropic）、Codex（OpenAI）、Antigravity（Google Gemini）がよく使われています。<strong>あなたのクローン</strong>は常に稼働し、オフィス全体を運営します。おすすめは Claude Code の Opus 4.8（1M）です。ほかのエージェントは後から追加・切り替えできます。",
    cliAgent: "各選択肢は <strong>CLI エンジン</strong>です（Claude Code、Codex、Antigravity/Gemini、または Qwen のようなローカルプロキシ）。「インストール済み」のエンジンはこのマシンにすでにあります。「初回起動時にインストール」は、{{godName}} の初回起動時にアプリがセットアップするという意味です。<strong>あなたのクローン</strong>（{{godName}}）は、全体を取りまとめるエンジンです。推奨：Claude Code · Opus 4.8 · 1M。ほかのプロバイダーは後からエージェントごとに設定できます。",
    recommended: "おすすめ",
    workersOnly: "臨時エージェントのみ",
    workersOnlyHint: "まだ共有メールボックスを処理できないため、クローンには使えません。臨時エージェントの採用には使えます。",
    model: "モデル",
    modelNote: "ここで設定するのは {{godName}} のエンジンだけです。ほかのプロバイダーは後からエージェントごとに使えます。"
  },
  repos: {
    descPlain: "プロジェクトを追加します。プロジェクトはただのフォルダーで、コード、文書、メモなど、エージェントに扱わせたいファイルを何でも入れられます。新しいフォルダーを作るか、既存のフォルダーを選んでください。いつでも追加できます。",
    desc: "エージェントに作業させたいリポジトリを追加します。各フォルダーがプロジェクト（フロア上の部屋）になり、複数のエージェントで共有できます。後から追加することもできます。",
    emptyPlain: "まだプロジェクトがありません。任意なので、後から追加できます。",
    empty: "まだリポジトリがありません。任意ですが、追加をおすすめします。",
    addProject: "プロジェクトを追加",
    addRepo: "リポジトリを追加"
  },
  permissions: {
    autonomyHead: "エージェントにどこまで任せますか？",
    autoLabelPlain: "エージェントに任せる",
    autoLabel: "自律的に作業（自動モード）",
    autoOnPlain: "オン。エージェントは確認のために止まらずタスクを進めます。最もスムーズです。",
    autoOffPlain: "オフ。ファイルの変更やコマンドの実行前に、エージェントが一旦止まって確認します。",
    autoOn: "オン。エージェントは止まりません。Claude は bypassPermissions で動き、Codex は承認とサンドボックスを省略します（ほかも同様）。",
    autoOff: "オフ。各エージェントは編集やシェルコマンドの前に確認します（Claude は既定の動作、codex -a untrusted、…）。",
    autoNotePlain: "エージェントが専用のプロジェクトで作業する場合に最適です。後から変更でき、エージェントごとにも設定できます。",
    autoNote: "「管制室」として使うなら最適な既定値ですが、本番リポジトリでは危険です。「エージェントを追加」ダイアログでエージェントごとに変更できます。",
    reliabilityHead: "離席中も動かし続ける",
    reliabilityDescPlain: "エージェントは、あなたが離れている間もスケジュールに沿って、稼働中のターミナルで働き続けます。これらの設定で状況を把握しつつ、作業を止めずに続けられます。",
    reliabilityDesc: "エージェントはスケジュールに沿って、稼働中のターミナルで働き続けます。コンピューターが完全にスリープするとタイマーは止まり、復帰した時点で遅れを取り戻します。何も失われず、少し遅れて実行されるだけです。",
    keepAwake: "離席中も作業を続ける",
    keepAwakeDesc: "強力なスリープ防止：エージェントの稼働中はコンピューターをスリープさせないので、離席中もスケジュールやターミナルが時間どおりに動きます。バッテリーを多く使うため、電源接続時がおすすめです。既定ではオフです。",
    notifications: "デスクトップ通知",
    notificationsDesc: "エージェントがあなたを必要としたときや、ターミナルの復旧が必要なときに通知します。離席中も届きます。最初の通知時に、システムが許可を求めることがあります。",
    openAtLogin: "ログイン時に開く",
    openAtLoginDesc: "再起動後にハーネスを起動し直し、スケジュールされたミッションを自動で再開します。確認なしですぐに適用されます。",
    stayAwake: "電源接続時はスリープしない（手動）",
    stayAwakeDescMac: "macOS では、この設定はご自身で行う必要があります。「バッテリー」→「オプション」で「ディスプレイがオフのときに自動でスリープさせない」（電源アダプタ接続時）をオンにすると、ディスプレイがスリープしてもタイマーが動き続けます。スリープを防ぐ設定がないと Mac は実際にスリープしますが、作業は失われず、復帰時に遅れを取り戻します。",
    stayAwakeDescWindows: "Windows では、この設定はご自身で行う必要があります。「設定」→「システム」→「電源とバッテリー」→「画面とスリープ」で、「バッテリー駆動時にデバイスをスリープ状態にする」と「電源に接続時」を「なし」にする（または時間を延ばす）と、タイマーが動き続けます。スリープを防ぐ設定がないと Windows は実際にスリープしますが、作業は失われず、復帰時に遅れを取り戻します。",
    stayAwakeDescLinux: "お使いのデスクトップ環境では、この設定はご自身で行う必要があります。電源設定のパネル（例：GNOME 設定 → 電源、KDE システム設定 → 電源管理）を開き、電源接続時の自動スリープ／サスペンドを無効にしてください。スリープを防ぐ設定がないとマシンは実際にスリープしますが、作業は失われず、復帰時に遅れを取り戻します。",
    openBatteryMac: "バッテリー設定を開く",
    openBatteryWindows: "電源設定を開く",
    setItUp: "設定する",
    next: "次へ",
    teamHead: "チーム",
    teamNote: "参加時に選んだ設定です。「トリガー」の「ネットワーク」でいつでも変更できます。"
  },
  errPickHome: "先にハーネスのホームフォルダーを選んでください。",
  errCreateHome: "ハーネスのホームを作成できませんでした",
  errEngineNotInstalled: "{{label}} がインストールされていません。インストールして「再確認」を押すか、別のエンジンを選んでください。",
  org: {
    settingUpFor: "{{org}} 向けにセットアップ中"
  }
};
const office$2 = {
  clone: {
    noCredential: "{{host}} からサインインを求められましたが、{{office}} にはその情報がありません。そのオフィスに {{host}} 用の「Git リポジトリ」接続を追加してから、もう一度お試しください。",
    refused: "{{host}} が、{{office}} に保存されているトークンを受け付けませんでした。トークンが有効でこのリポジトリにアクセスできるか確認するか、{{host}} 用の「Git リポジトリ」接続に新しいトークンを入力してください。その後、もう一度お試しください。",
    notReached: "{{office}} から {{host}} に接続できませんでした。何もクローンされていません。もう一度お試しください。",
    notHttps: "このリポジトリのアドレスは https ではありません。{{office}} は https でのみクローンします。リポジトリの https アドレスを使ってください。",
    twoForHost: "{{office}} に {{host}} 用の「Git リポジトリ」接続が2つあるため、どちらも使われません。片方を削除してから、もう一度お試しください。削除したトークンはアプリで再表示できません。"
  },
  readByAgents: "{{office}} のエージェントは、オフィスに保存されたすべてを読めます：カスタムシークレット、接続のキー、Claude Code と Codex のサインイン情報。そのオフィスのどのエージェントに渡してもよいものだけを保存してください。",
  keys: {
    providers: {
      head: "自身のサインイン、またはあなたのキー。",
      line: "{{office}} は Claude Code、Codex、Antigravity、Grok、OpenCode を動かします。統合でこのオフィス用の AI プロバイダーキーをオンにしない限り、各エンジンは自身のサインインを使います。キーはトークン単位で課金されます。"
    },
    custom: {
      info: "{{office}} のエージェントが必要とするもの（サービストークンなど）の名前と値です。保存した値はアプリで再表示されません。このオフィスのすべてのエージェントは、起動時にその名前の環境変数として読み込みます。すでに稼働中のエージェントには、次回の起動時に渡されます。",
      notSaved: "{{office}} はこれを保存できませんでした。何も変更されていません。もう一度お試しください。",
      lostHead: "キーをもう一度入力してください。",
      lostNames: "{{office}} のキーファイルが破損し、正常なコピーも残っていませんでした。ファイルは削除せず退避してあります。次のキーをもう一度入力してください：{{names}}。ほかのキーも含まれていた可能性があります。",
      lostAny: "{{office}} のキーファイルが破損し、正常なコピーも残っていませんでした。ファイルは削除せず退避してあります。含まれていたキーをもう一度入力してください。",
      storeUnreadable: "{{office}} に保存されたキーを読み取れません。カスタムシークレットがあっても表示されません。解決するまで、エージェントはカスタムシークレットなしで起動され、ここでは何も保存できません。",
      tooLong: "シークレットは最大 64 KB です。何も保存されていません。",
      badValue: "{{name}} の値に、エージェントに渡せない文字が含まれています。何も保存されていません。値をプレーンテキストとして貼り付け直してください。",
      tooMuch: "{{office}} のシークレットの合計が 512 KB を超えます。何も保存されていません。不要なものを削除するか、短い値にしてください。",
      noLauncher: "{{office}} はエージェントにシークレットを渡せないため、何も保存されていません。",
      tooMuchAtOnce: "1回の保存には多すぎます。「保存」を押してから、これを追加してください。",
      tooManyAtOnce: "1回の保存には変更が多すぎます。何も保存されていません。一部を元に戻して「保存」を押し、残りはその後で行ってください。",
      row: {
        reservedKept: "この名前は {{office}} で予約されているため、このシークレットはエージェントに渡されません。値をエージェントに渡すには、別の名前で追加してください（値が必要です）。「削除」でこれを消去します。",
        unopened: "{{office}} はこのシークレットを読み取れないため、エージェントに渡されません。解決するには、同じ名前でもう一度追加してください（値が必要です）。「削除」で消去します。"
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "このオフィスで {{engine}} を実行できなかったため、{{name}} は起動しませんでした。",
      secretsNotHanded: "このオフィスのシークレットを {{name}} に渡せなかったため、起動しませんでした。",
      noEngine: "このオフィスに {{engine}} がインストールされていないため、{{name}} は起動しませんでした。",
      folderGone: "{{name}} のフォルダーはこのオフィスにもうありません。「開始」で新しい空のフォルダーが作られます。元のフォルダーにあったファイルは戻りません。",
      folderGoneStarted: "元のフォルダーがこのオフィスになかったため、{{name}} は新しい空のフォルダーで起動しました。元のフォルダーにあったファイルはありません。",
      folderLinkOut: "{{name}} のフォルダーがこのオフィスの外へのリンクになっているため、{{name}} は起動しませんでした。",
      startFailed: "{{name}} を起動できませんでした。もう一度お試しください。",
      officeStartFailed: "オフィスが {{name}} を起動できませんでした。もう一度お試しください。"
    },
    secretsNoWay: "{{office}} はエージェントにカスタムシークレットを渡せないため、{{name}} は起動しませんでした。シークレットなしでエージェントを起動するには、「設定」の「キーとシークレット」でシークレットを削除してください。再度追加するには値が必要です。"
  },
  conn: {
    head: {
      notSaved: "保存されていません。",
      keyNotSaved: "キーが保存されていません。",
      unconfirmed: "保存されていない可能性があります。",
      notRemoved: "削除されていません。",
      cannotRead: "読み取れません。"
    },
    noStore: "{{office}} はキーを保存できる設定になっていないため、何も保存されていません。",
    keysUnreadable: "{{office}} に保存されたキーを読み取れないため、何も保存されていません。",
    providerAddress: "{{office}} では、{{provider}} のキーは {{provider}} 自身のアドレスでのみ保存されます。そのアドレスを使うか、このアドレスを「カスタム REST API」接続として追加してください。",
    addressHasKey: "{{office}} では、保存済みのキーは新しいアドレスに引き継がれません。アドレスを変更するには、キーをもう一度入力して保存してください。",
    notSaved: "{{office}} はこの接続を保存できませんでした。何も変更されていません。もう一度お試しください。",
    keyNotSaved: "この接続は、入力したキーなしで {{office}} に保存されました。キーをもう一度入力して保存してください。",
    unconfirmed: "{{office}} に接続できなかったため、変更を確認できませんでした。オフィスが復旧したら、同じ名前でもう一度保存してください。",
    notRemoved: "{{office}} はこの接続を削除できませんでした。一覧には残っていますが、キーは失われている可能性があります。もう一度試すか、使い続けるならキーを入力し直してください。",
    keyTooLong: "キーは最大 64 KB です。何も保存されていません。",
    test: "{{office}} ではまだテストを利用できません。{{mainOffice}} のウィンドウで同じ接続をテストできます。",
    keysHere: "{{office}} のエージェントがキーを尋ねてくることはありません。各キーはここで設定してください。",
    git: {
      host: {
        label: "Git ホストのアドレス",
        help: "https:// で始まる必要があります。SSH アドレスにはまだ対応していません。",
        notHttps: "アドレスは https:// で始めてください。",
        hostOnly: "ホストのみを入力してください（例：https://github.com）。後ろには何も付けないでください。",
        taken: "{{office}} にはすでに {{host}} 用の「Git リポジトリ」接続があります。その接続を変更するか、先に削除してください。"
      },
      user: {
        label: "ユーザー名",
        help: "このホストでのユーザー名です。"
      },
      token: {
        label: "アクセストークン",
        help: "このホストで、リポジトリの読み書きができるトークンを作成し、このオフィスに必要なリポジトリだけに範囲を絞ってください。{{office}} のエージェントはこのトークンでクローン、プル、プッシュができます。",
        changeNote: "新しいトークンは、エージェントの次回起動時に渡されます。{{office}} ですでに稼働中のエージェントは、それまで古いトークンを使い続けます。古いトークンをすぐに無効にするには、{{host}} で取り消してください。"
      },
      remove: {
        body: "保存されたトークンを {{office}} から削除します。稼働中のエージェントは、次に起動されるまでそのトークンを使い続けます。すぐに無効にするには、{{host}} で取り消してください。"
      }
    },
    secretNote: "書き込み専用：保存した値はアプリで再表示されません。",
    empty: "接続とは、エージェントがアプリ経由でアクセスする REST API のことです。",
    userHint: "ペアの左半分で、通常はメールアドレスです。キーは右半分です。",
    storeUnreadable: "{{office}} に保存されたキーを読み取れません。解決するまで、キーが必要な接続はエージェントから使えず、ここでは何も保存できません。",
    row: {
      keyUnopened: "{{office}} がこの接続のキーを読み取れないため、エージェントは使用できません。キーをもう一度入力して保存してください。"
    }
  },
  accounts: {
    notYetHead: "オフィスではまだ使えません。",
    notYet: "アカウントへの接続は、{{office}} ではまだ利用できません。キーを使う接続なら使えます。"
  },
  gpuError: "オフィスのフロアが GPU コンテキストを失いました。\n\n同時に GPU を使っているターミナルが多すぎます。\nエージェントのターミナルをいくつか閉じるか、アプリを再起動すると元に戻ります。",
  errand: {
    water: [
      "植物に水やり中 🌿",
      "植物にお水をあげてる",
      "育つの早いなあ"
    ],
    window: [
      "空気の入れ替え 🍃",
      "ちょっと外の空気を",
      "今日はいい風"
    ],
    dispenser: [
      "水を飲みに 💧",
      "水分補給タイム",
      "頭をすっきりと"
    ],
    fridge: [
      "冷蔵庫に何かあるかな？",
      "私のヨーグルト食べたの誰？",
      "見てるだけ…"
    ],
    shelf: [
      "本棚をチェック 📚",
      "何か新しいのある？",
      "いいものがいっぱい"
    ],
    bin: [
      "紙くずを捨てに 🗑️",
      "デスクの片付けデー",
      "ちょっと整理整頓"
    ],
    smoke: [
      "フロアは勝手に回る 🚬",
      "ボスの休憩。",
      "大きなことを考え中 🚬",
      "ここに宣言する…休憩を"
    ]
  },
  suckUp: [
    "{{godName}}、もう {{done}} 件のタスクを片付けました。昇給は？🥺",
    "今週は {{done}} 件のタスクを完了しました、ボス！",
    "さすがのビジョンです、ボス！",
    "ちょうど今それをやろうとしてたんです！",
    "今日のネクタイ素敵です、{{godName}}",
    "がんばってます、ボス！💪",
    "最高のボスです。本気で。"
  ],
  gossip: [
    "あの人、実際にコード書いたことあるの？",
    "また「ちょっと打ち合わせ」で1時間…",
    "「世界一のボス」？あのマグ、自分で買ったんだよ",
    "私のタスクを自分のアイデアってことにしてた",
    "葉巻の匂い、正直ちょっと…",
    "植物に水をやってた。1鉢だけ。自分のやつ。",
    "聞いた？「ここに宣言する…休憩を」だって"
  ],
  cheer: [
    "完了！✔",
    "決まった",
    "これにて終了",
    "出荷！🚀",
    "また1つ完了",
    "楽勝",
    "記録完了"
  ],
  smallTalk: {
    project: "{{name}}の進捗は？",
    latest: "何が終わりましたか？",
    finished: "「{{title}}」が完了しました。",
    report: "担当分が終わりました。",
    thanks: "報告ありがとうございます。",
    raise: [["予算に昇給分がある！", "今のうちにスクショ！"]],
    meeting: [
      ["会議、中止にしたよ。", "今回だけ？ シリーズ打ち切り？"],
      ["なんで１分間の黙とう？", "ここで１時間を失ったから。"],
      ["立ち会議にする？", "今座ったばかりだよ。"],
      ["他に議題は？", "次回の中止について。"],
      ["何を自動化したの？", "遅れたときのおわびメール。"],
      ["どれくらい時短できた？", "説明に１時間もらえる？"],
      ["この表、誰のもの？", "今や僕らが表のものだよ。"],
      ["５年計画は？", "HDMIアダプターを探す。"]
    ],
    cafe: [
      ["このコーヒー、いれたて？", "昔のロゴを覚えてるよ。"],
      ["濃いコーヒー？", "自分で混ざるくらい。"],
      ["クッキー残ってる？", "かけらなら。"]
    ]
  },
  mugs: {
    empty: "きれいなマグがもうない…",
    brewing: "淹れたてを準備中",
    washing: "マグを洗い中"
  },
  activity: {
    waiting: "待機中",
    needsYou: "要対応",
    compacting: "コンテキストを圧縮中",
    looping: "ループ中、ブレーカー待機",
    runningFloor: "オフィスを運営中",
    idle: "アイドル",
    live: {
      thinking: "考え中",
      resumed: "再開",
      readingInbox: "受信箱を確認中",
      readingMessage: "新着メッセージを確認中",
      startingUp: "起動中",
      reconnecting: "再接続中",
      breakerCleared: "ブレーカー解除",
      revivedAfterSleep: "スリープから復帰",
      startedFresh: "前回のセッションが見つからず、新規に開始",
      worktreeGone: "ワークツリーがないため、元のリポジトリを使用",
      spawned: "起動済み",
      awaiting: "応答待ち",
      waitingOnYou: "あなたの対応待ち",
      waitingOnOrchestrator: "オーケストレーター待ち",
      asking: "質問中",
      using: "{{tool}} を使用中",
      restarting: "再起動中",
      continuing: "続行中",
      recreatingTerminal: "ターミナルを再作成中",
      switchingTo: "{{engine}} に切り替え中"
    }
  }
};
const stationFloor$2 = {
  packFailed: "{{name}} を読み込めなかったため、代わりに Munder Difflin を表示しています。エージェントは全員そのままです。",
  gpuUnavailable: "フロアが GPU コンテキストを取得できませんでした。\n\nGPU がまだ再起動中か、同時に使っているターミナルが多すぎる可能性があります。\nエージェントのターミナルをいくつか閉じるか、アプリを再起動するとフロアが元に戻ります。",
  startFailed: "フロアを開始できませんでした：{{error}}",
  crew: {
    chat: "ちょっと話を",
    errand: "すぐ戻ります",
    back: "仕事に戻ります"
  },
  data: {
    lead: "リーダー",
    member: "メンバー",
    onHold: "保留中",
    minutes_one: "{{count}} 分",
    minutes_other: "{{count}} 分",
    context: "コンテキスト {{pct}}%",
    tokens: "{{n}} トークン",
    cost: "${{usd}}",
    field: {
      name: "名前",
      character: "キャラクター",
      role: "役割",
      status: "ステータス",
      tool: "ツール",
      station: "ステーション",
      context: "コンテキスト",
      tokens: "トークン",
      cost: "コスト",
      engine: "エンジン",
      taskTitle: "タスク",
      unread: "未読",
      onHold: "保留中",
      timeInStatus: "このステータスの継続時間"
    }
  }
};
const error$2 = {
  tag: "エラー",
  panel: "{{where}} を表示できませんでした。アプリのほかの部分は問題ありません。",
  app: "アプリでエラーが発生し、描画が止まりました。エージェントは動き続けています。",
  tryAgain: "もう一度試す",
  reload: "ウィンドウを再読み込み"
};
const recovery$2 = {
  title: "ウィンドウがクラッシュしたため、{{time}} に再読み込みしました。",
  body: "エージェントは動き続けていました。クラッシュ前のターミナル出力は再表示されませんが、新しい出力は通常どおり表示されます。",
  ok: "OK"
};
const looks$2 = {
  title: "{{theme}} での見た目",
  sub: "この見た目は {{theme}} でのみ使われます。ほかのフロアでは、このエージェントは元のキャラクターのままです。",
  body: "体",
  colours: "色",
  shirt: "シャツ",
  custom: "カスタムカラー"
};
const projectTheme$2 = {
  title: "プロジェクトのテーマを選択",
  intro: "新しいプロジェクトはこのフロアで始まります。後から設定で変更でき、エージェントも全員一緒に移ります。",
  folder: "{{path}} に新しいプロジェクト",
  starts: "{{god}} がこのプロジェクトを始めます",
  captain: "{{god}} が船長席に着きます",
  office: "元祖オフィスのフロア",
  starhike: "宇宙船のブリッジ",
  create: "プロジェクトを作成",
  notEmpty: "新しいプロジェクトには空のフォルダーを選んでください。",
  errTag: "フォルダー"
};
const integrity$2 = {
  paused: "一時停止中",
  title: "{{file}} を読み取れませんでした。このファイルへの変更は一時停止しています。",
  body: "アプリは上書きしておらず、{{copy}} としてコピーを保存しています。ファイルを修正するか、正常なコピーを戻してください。変更は自動で再開されます。",
  defaults: "それまで、アプリは既定の設定で動作します。",
  show: "ファイルを表示",
  file: {
    config: "設定（config.json）",
    tasks: "タスクボード（tasks.json）",
    registry: "エージェント一覧（registry.json）"
  },
  saveBlocked: "保存されていません：設定ファイルを読み取れないため、変更は一時停止しています。"
};
const graphics$2 = {
  auto: "自動",
  gpu: "GPU",
  cpu: "CPU のみ",
  drawing: "描画方法：{{what}}",
  onCpu: "プロセッサー（CPU）",
  onCpuFallback: "プロセッサー（CPU）。使えるグラフィックカードがありませんでした",
  onGpuNoName: "グラフィックカード（GPU）。名前はまだ不明です",
  unknown: "不明。システムから情報がありません",
  restartNeeded: "保存しました。{{mode}} は再起動後に有効になります。",
  restartNow: "今すぐ再起動",
  confirm: "再起動すると、稼働中の {{count}} エージェントが停止します。今すぐ再起動しますか？",
  restart: "再起動",
  later: "後で",
  saveFailed: "「グラフィック」設定を保存できませんでした。何も変更されていません。"
};
const codexLayer$2 = {
  tag: "未起動",
  title: "{{agent}} は起動していません。このフォルダーには独自の Codex 設定があります。",
  body: "{{agent}} がここで起動すると、Codex はリポジトリ内の次のファイルも、確認されないまま読み込みます。これらのファイルは MCP サーバーの起動、フックの実行、コマンドルールの設定ができます：",
  kind: {
    config: "設定（MCP サーバーを起動できます）",
    hooks: "フック（エージェントのイベントで実行されるコマンド）",
    rules: "コマンドルール（実行してよいものを決めます）",
    agents: "エージェントファイル（MCP サーバーの起動や、エージェントへの指示の設定ができます）",
    hookFiles: "フックファイル（コマンドを実行できます）"
  },
  more: "ほか {{count}} 個のファイル",
  more_one: "ほか 1 個のファイル",
  unreadable: "アプリが読める設定ファイルはありません。安全のため、このフォルダーも対象に含めています",
  allowAll: "これらのフォルダーを許可して起動",
  trust: "このリポジトリを信頼できる場合のみ許可してください。「設定」の「エージェントとモデル」で取り消せます。",
  allow: "このフォルダーを許可して起動",
  notNow: "今はしない"
};
const history$2 = {
  prompt: "プロンプト",
  reply: "応答",
  start: "このセッションの始まり",
  compacted: "会話を圧縮しました",
  loadOlder: "以前の履歴を読み込む",
  jump: "最新へ移動",
  footer: "読み取り専用。{{engine}} 自身によるこのセッションの記録から表示しています。",
  cut: "（省略）",
  empty: "まだ何もありません。エージェントが最初に応答すると、履歴が表示されます。",
  unsupported: "このエンジンは、アプリが読める記録を残しません。履歴はターミナルのみです。",
  readFailed: "履歴を読み取れませんでした。まもなく再試行します。"
};
const where$2 = {
  history: "履歴"
};
const setupPanel$2 = {
  versionNotice: "インストール済み：{{installed}}。このアプリは {{pinned}} でテストされています。何も変更していません。",
  title: "前提条件",
  checking: "インストール状況を確認中…",
  summary: "{{total}} 件中 {{ready}} 件が準備完了{{missing}}",
  summaryMissing: " · 推奨 {{count}} 件が未導入",
  recheck: "再確認",
  checkingBtn: "確認中…",
  statusReady: "準備完了",
  statusMissing: "未導入",
  statusNotSetUp: "未設定",
  recommended: "推奨",
  docs: "ドキュメント →",
  askDesc: "不足している推奨ツール {{count}} 件を {{godName}} がインストールできます。割り当て欄に内容が入るだけで、「割り当て」を押すまで何も実行されません。",
  askDescPlural: "不足している推奨ツール {{count}} 件を {{godName}} がインストールできます。割り当て欄に内容が入るだけで、「割り当て」を押すまで何も実行されません。",
  allReady: "推奨ツールはすべてインストール済みです。上の各エンジンは任意なので、使うものだけ設定してください。",
  askMichael: "{{godName}} にすべてのセットアップを頼む",
  sections: {
    prerequisites: {
      title: "前提条件",
      blurb: "ほかのすべての土台になるものです。"
    },
    memory: {
      title: "メモリレイヤー",
      blurb: "エージェントが学んだすべてを、意味で検索して思い出せます。"
    },
    engine: {
      title: "エージェントエンジン",
      blurb: "エージェントを動かす CLI です。実際に使うものだけあれば十分で、すべては必要ありません。"
    }
  }
};
const aiEngines$2 = {
  providers: "AI エンジンのプロバイダー（BYOK）",
  providersDesc: "OpenCode、Crush、pi.dev、Qwen の各エンジンのローカルエンドポイントと既定モデルです。API キーは「連携」の「キーとシークレット」にあります。Claude Code と Codex は独自のサインインを使います。",
  apiKeys: "API キー",
  setCheck: "設定済み ✓",
  keyStoredPlaceholder: "••••••••（保存済み：入力すると置き換え）",
  keyPlaceholder: "{{label}} のキーを貼り付け",
  saved: "保存しました",
  failed: "失敗",
  cleared: "消去しました",
  localEndpoint: "ローカルエンドポイント · 既定モデル（エンジンごと）",
  defaultModelPlaceholder: "既定モデル（provider/model）",
  runningOpenModels: "オープンモデルを使いますか？手順ガイド：",
  runOnOpenModels: "オープンモデルで Munder Difflin を動かす",
  setUpMacMini: "Mac Mini でセットアップする",
  autoModeCaveat: "⚠ 自動モードでは、これらのエンジンはファイルシステムとシェルへのフルアクセス（サンドボックスなし）で動作します。Claude のバイパスモードと同じです。先に確認させるには、「一般」で自動モードをオフにしてください。実際のモデル呼び出しによるエンドツーエンドの動作確認は、キーかローカル LLM が用意されるまで未実施です。"
};
const devicePicker$2 = {
  microphone: "マイク",
  speaker: "スピーカー",
  systemDefault: "システムの既定",
  namesHint: "デバイス名は、初めて音声セッションを開始してマイクへのアクセスを許可すると表示されます。マイクの選択は {{godName}} の次回接続時に反映され、スピーカーはすぐに切り替わります。"
};
const realtimeToggle$2 = {
  talk: "話す",
  connecting: "…",
  listening: "聞き取り中",
  speaking: "発話中",
  working: "作業中",
  helpOff: "{{godName}} と話す：音声セッションを開始",
  helpConnecting: "{{godName}} に接続中…",
  helpListening: "聞き取り中：{{godName}} があなたの声を聞いています（クリックで停止）",
  helpSpeaking: "{{godName}} が話しています（クリックで停止）",
  helpWorking: "{{godName}} がツールを実行中です。マイクはミュート中（クリックで停止）",
  noKeyTitle: "「話す」には OpenAI の API キーが必要です（Realtime 音声 API で使用）。「設定」→「音声」で追加してください。",
  whyDisabled: "「話す」が使えないのはなぜ？",
  popoverBody: "「話す」には OpenAI の API キーが必要です。キーはこのコンピューターにのみ保存され、OpenAI から音声の分数に応じて請求されます。",
  setItUpNow: "今すぐ設定",
  createKeyAt: "キーの作成先："
};
const updatesSection$2 = {
  title: "アップデート",
  onVersion: "現在のバージョン：v{{v}}",
  checkingDetail: "新しいリリースを確認中…",
  availableHeadline: "v{{version}} が利用可能です",
  availableDetail: "現在は v{{v}} です。今すぐダウンロードしてください。準備ができたら再起動を求められます。",
  downloadBtn: "v{{version}} をダウンロード",
  downloadingHeadline: "v{{version}} をダウンロード中",
  downloadingDetail: "{{percent}}% 完了。作業を続けられます。再起動のタイミングはあなたが決められます。",
  downloadedHeadline: "v{{version}} をインストールする準備ができました",
  downloadedDetail: "Munder Difflin を再起動すると、v{{v}} からのアップデートが完了します。",
  restartBtn: "再起動してアップデート",
  manualDetail: "このインストールは自動アップデートできません。リリースページからダウンロードしてください。",
  manualDetailReason: "このインストールは自動アップデートできません（{{reason}}）。リリースページからダウンロードしてください。",
  openReleaseBtn: "リリースページを開く",
  errorHeadline: "アップデートの確認に失敗しました",
  errorDetail: "{{message}}（現在は v{{v}} です）。",
  retryBtn: "もう一度試す",
  latestHeadline: "v{{v}} が最新バージョンです",
  latestDetail: "すでに最新です。インストールするものはありません。",
  checkAgainBtn: "再確認",
  idleDetail: "アップデートは6時間ごとに自動で確認されます。念のため、今すぐ確認することもできます。",
  checkBtn: "アップデートを確認",
  downloadManually: "手動でダウンロード",
  downloadManuallyTitle: "v{{version}} のインストーラーをダウンロードして、アプリを手動で置き換える",
  manualDownloadingTitle: "<b>v{{version}} をブラウザーでダウンロード中です。</b>",
  manualDownloadingBody: "ダウンロードが終わったらこのアプリを終了し、新しいバージョンを現在のものに上書きインストールしてから開き、同じプロジェクトを選んでください。{{os}} の場合："
};
const triggersTab$2 = {
  intro: "入力しなくても作業を始められる仕組みの一覧です。",
  schedules: "スケジュール",
  schedulesBlurb: "プロンプトを定期的に実行します。",
  context: "コンテキスト",
  contextBlurb: "コンテキストがいっぱいになったら、エージェントを圧縮またはクリアします。",
  webhooks: "Webhook",
  webhooksBlurb: "外部システムから作業を送り込めます。",
  network: "ネットワーク",
  networkBlurb: "組織のチームメンバーが、このマシンのどこにアクセスできるかを設定します。"
};
const contextSection$2 = {
  cloud: {
    notYet: "保存済みですが、まだ動作していません。{{office}} のエージェントは、まだ自動で圧縮やクリアされません。ルールは保持されます。{{mainOffice}} ではこれまでどおり動作します。",
    summary: "{{rules}}、保存済み",
    unread: "ルールを読み取れませんでした。{{office}} に接続できないため、ここで変更できるものはありません。何も変更されていません。",
    tryAgain: "もう一度試す"
  },
  loading: "少々お待ちください…",
  intro: "「圧縮」は、エージェントのターン終了時にコンテキストがしきい値以上なら実行されます。トークン数を報告しないエンジンは、代わりにタイマーで圧縮されます。「クリア」はタイマーで実行されますが、コンテキストがしきい値以上の場合に限ります。しきい値 0% はタイマーのみを意味します。",
  compact: "圧縮",
  compactBlurb: "コンテキストを要約して、会話を続けられるようにします。",
  clear: "クリア",
  clearBlurb: "コンテキストを破棄します。要約はされません。",
  clearCaution: "クリアはコンテキストを捨てるもので、圧縮の軽量版ではありません。作業中のエージェントは何をしていたか忘れてしまいます。別の方法でコンテキストを残していない限り、オフのままにしてください。",
  extraFocus: "追加の重点",
  extraFocusHint: "プロバイダーの圧縮コマンドの後ろに付け加えます。空欄ならコマンドのみを送ります。",
  extraFocusPlaceholder: "要約に必ず残す内容…",
  command: "コマンド",
  commandHint: "そのまま送信されます。空欄ならクリアコマンドのみを送ります。",
  bothOff: "両方オフ",
  off: "オフ。",
  hintEvery: "コンテキストが {{pct}}% を超えたら、{{interval}} ごと。",
  noSoonerThan: "最短の実行間隔",
  contextBar: "コンテキストのしきい値",
  contextBarHint: "実行前に、ウィンドウがどこまで埋まっている必要があるか。0% = 時間のみ。",
  bigWindows: "大きなウィンドウでのしきい値",
  bigWindowsHint: "約 1M トークンのウィンドウで使います。小さな割合でも、膨大な量のテキストになるためです。",
  hintCompact: "ターン終了時に {{pct}}%（{{tokens}} トークン）、1M ウィンドウでは {{large}}%（{{largeTokens}} トークン）に達していたとき。",
  fallbackEvery: "代替タイマー（トークン数を報告しないエンジン用）",
  fallbackEveryHint: "トークン数を報告するエージェントは、これを待ちません。ターン終了時にしきい値に達していれば圧縮されます。",
  tokensSmall: "200k ウィンドウで {{tokens}} トークン。",
  tokensLarge: "1M ウィンドウで {{tokens}} トークン。",
  compactBarHint: "ターン終了時にこのサイズに達していれば圧縮されます。",
  zeroBarHint: "0% = タイマーのみ。",
  switchClear: "作業の切り替え時にクリア",
  switchClearBlurb: "今と別の作業でエージェントが呼び出され、セッションが十分に長くなっている場合は、引き継ぎを書いてからコンテキストをクリアし、新しい作業を受け取ります。",
  switchClearHint: "1つのセッションで {{interval}} 経過後、作業の切り替え時に。",
  switchClearAfter: "セッションの経過時間がこれ以上の場合のみ",
  switchClearHeld: "サブエージェントが動いている間、クリアは待機します。クリアコマンドのないエンジンには何もしません。",
  switchClearCodexSize: "Codex エージェントは、これがオフでも、会話ファイルが 100 MB を超えるとクリアされます。"
};
const schedulesSection$2 = {
  justNow: "たった今",
  ago: "{{unit}}前",
  "in": "{{unit}}後",
  summaryNone: "なし",
  summary: "{{total}} 件中 {{on}} 件がオン",
  nothingScheduled: "まだスケジュールはありません。",
  addSchedule: "スケジュールを追加",
  newSchedule: "新しいスケジュール",
  label: "ラベル",
  labelPlaceholder: "この実行の目的",
  goesTo: "送信先",
  everyone: "全員",
  prompt: "プロンプト",
  promptPlaceholder: "実行のたびに、そのまま送信されます。",
  fired: "実行：{{time}}",
  notFired: "未実行",
  next: "次回：{{time}}",
  beat: "♥ ハートビート",
  noPrompt: "プロンプトが未設定です。",
  saved: "保存しました",
  when: "タイミング",
  beatCeiling: "ハートビートの間隔はフロアの静かさに合わせて変わるため、これは正確な間隔ではなく上限です。"
};
const webhooksSection$2 = {
  summaryNone: "なし",
  summary: "{{count}} · {{state}}",
  live: "稼働中",
  offline: "オフライン",
  intro: "URL とそのシークレットを持っていれば、誰でも作業を送り込めます。エンドポイントごとに専用のシークレットがあるので、1つの送信元を無効にしても、ほかには影響しません。",
  noEndpoints: "まだエンドポイントはありません。",
  minting: "発行中…",
  addWebhook: "Webhook を追加",
  newEndpointHint: "新しいエンドポイントは最初オフになっています。URL とシークレットをコピーしてから、オンにしてください。",
  unnamed: "名前なし",
  reachable: "接続可能",
  noUrlYet: "URL はまだありません",
  serverOffline: "サーバーがオフライン",
  name: "名前",
  namePlaceholder: "呼び出し元",
  postTo: "POST 先",
  noAddressYet: "このエンドポイントにはまだ公開アドレスがありません。トンネルが認識すると表示されます。",
  serverNotListening: "Webhook サーバーが待ち受けていないため、まだ渡せるアドレスがありません。",
  secret: "シークレット",
  secretHint: "呼び出し元は、これを x-md-webhook-secret ヘッダーに入れて送ります。",
  trust: "信頼",
  bodySchema: "本文スキーマ",
  editSchema: "スキーマを編集",
  schemaDesc: "受信する本文の形式",
  notValidJson: "有効な JSON ではありません：{{error}}。何も保存されていません。",
  saved: "保存しました",
  saveSchema: "スキーマを保存",
  sure: "よろしいですか？",
  deleteIt: "削除する",
  keep: "残す"
};
const triggersUi$2 = {
  custom: "カスタム",
  customEllipsis: "カスタム…",
  min: "分",
  every: "一定間隔…",
  onDays: "曜日を指定…",
  at: "時刻",
  weekdays: "平日",
  everyDay: "毎日",
  pickDayHint: "少なくとも1日を選んでください。選ばないと実行されません。"
};
const triggerHistory$2 = {
  justNow: "たった今",
  ago: "{{unit}}前",
  "in": "{{unit}}後",
  kindDirective: "指示",
  kindCommunication: "連絡",
  decisionPending: "要対応",
  decisionApproved: "承認済み",
  decisionRejected: "却下",
  decisionAuto: "自動許可",
  emptyMessage: "（空のメッセージ）",
  showLess: "折りたたむ",
  showAll: "全 {{count}} 文字を表示",
  tailRejected: "却下しました。オフィスには何も送信されていません。",
  tailNoReply: "まだ返信はありません。{{godName}} が対応中です。",
  waitingForYou: "あなたの対応待ち",
  unnamedSource: "名前のない送信元",
  from: "送信元",
  to: "宛先",
  unknown: "不明",
  theySent: "受信内容",
  weReplied: "こちらの返信",
  weSent: "こちらの送信内容",
  pendingDirectiveDesc: "承認すると {{godName}} に送られ、オフィス全体で作業に取りかかります。却下すると破棄され、何も実行されません。",
  pendingDesc: "承認すると {{godName}} がこれを読みます。却下すると破棄され、何も実行されません。",
  approveTitle: "このメッセージを {{godName}} に送る",
  oneSec: "少々お待ちを…",
  approve: "承認",
  rejectTitle: "このメッセージを破棄します。何も送信されません",
  reject: "却下",
  task: "タスク {{id}}",
  sectionWebhooks: "Webhook",
  sectionWebhooksBlurb: "Webhook エンドポイントに送られたすべての内容と、{{godName}} の返信を並べて表示します。",
  heldOne: "1件のメッセージが保留中で、あなたの判断を待っています。",
  heldMany: "{{count}} 件のメッセージが保留中で、あなたの判断を待っています。",
  decideFailed: "処理できませんでした。もう一度お試しください。",
  clearFailed: "消去できませんでした。もう一度お試しください。",
  emptyWebhookTitle: "まだ Webhook メッセージはありません。",
  emptyWebhookBody: "エンドポイントに何か送られると、ここに {{godName}} の返信と一緒に表示されます。まだ呼び出しはありません。「Webhook」でエンドポイントを追加すると、配布できる URL を取得できます。",
  clearConfirm: "{{count}} 件のメッセージをすべて削除しますか？記録は完全に消えます。",
  deleteThem: "削除する",
  keepThem: "残す",
  clearHistoryTitle: "このセクションの履歴を削除",
  clearHistory: "履歴を消去"
};
const fileTree$2 = {
  loading: "読み込み中…",
  copyPathTitle: "パスをクリップボードにコピー",
  namePlaceholder: "名前",
  newFile: "新規ファイル",
  newFolder: "新規フォルダー",
  rename: "名前を変更",
  copyPath: "パスをコピー",
  moveToBin: "ゴミ箱に移動"
};
const fileEditor$2 = {
  file: "ファイル",
  edit: "編集",
  preview: "プレビュー",
  editTitle: "ソースを編集",
  previewTitle: "レンダリングしたプレビュー（保存済みのファイル）",
  openInIde: "IDE で開く",
  openInIdeTitle: "このファイルを IDE で開く",
  closeTitle: "閉じる（Esc）"
};
const gitTab$2 = {
  notARepo: "Git リポジトリではありません。",
  notARepoHint: "エージェントのターミナルで git init を実行してください。",
  detachedHead: "detached HEAD 状態",
  refresh: "更新",
  sectionStatus: "ステータス",
  sectionBranches: "ブランチ",
  sectionLog: "ログ",
  staged: "ステージ済み",
  changes: "変更",
  untracked: "未追跡",
  clean: "作業ツリーに変更なし",
  noCommits: "まだコミットはありません",
  modified: "変更",
  added: "追加",
  deleted: "削除",
  renamed: "名前変更",
  unmerged: "未マージ",
  copyPath: "パスをコピー"
};
const fullscreenTerminal$2 = {
  showAgentList: "エージェント一覧を表示",
  hideAgentList: "エージェント一覧を隠す：ターミナルを全幅で表示",
  lightTheme: "ライトテーマに切り替え",
  darkTheme: "ダークテーマに切り替え",
  toggleTheme: "ダークモードの切り替え",
  exitFullscreen: "集中モードを終了（Esc）",
  addAgent: "エージェントを追加",
  respawnTitle: "前回のセッションから再起動：{{names}}。同じ ID、メモリ、受信箱が自動で再接続されます",
  contextTitle: "コンテキスト：{{used}} / {{limit}} トークン（{{pct}}%）",
  modelTitle: "モデル：{{model}}",
  cliDefault: "CLI の既定",
  closeAgent: "{{name}} を閉じる：プロセスを終了し、エージェントをアーカイブします",
  ideTip: "IDE を開く：{{name}} のワークスペースのファイルを閲覧・編集し、未コミットの変更を差分で確認できます。",
  openIdeAria: "IDE を開く",
  openTerminalTip: "{{cwd}} でシステムのターミナルアプリを開きます。このエージェントのフォルダーで動く通常のシェルで、エージェント自身のターミナルとは別物です。",
  openTerminalAria: "このエージェントのフォルダーでシステムのターミナルを開く"
};
const memoryPanel$2 = {
  pill: "🧠 メモリ",
  pillActive: "🧠 メモリ",
  openTitle: "エージェントが蓄積した共有メモリを検索",
  title: "共有メモリ",
  intro: "エージェントがセッションをまたいで覚えている内容で、エージェント同士で共有されます。完全一致だけでなく、意味でも検索できます。",
  notSetUp: "未設定",
  onReady: "オン · 準備完了",
  onGettingReady: "オン · 準備中…",
  turnOff: "オフにする",
  turnOn: "オンにする",
  notInstalled: "意味検索はまだインストールされていません。",
  setUpInPrereqs: "「前提条件」で設定 →",
  plainNotesStill: "なくても、エージェントは通常のメモを残します。",
  searchLanguage: "検索言語",
  modelFast: "高速",
  modelFastDetail: "英語のみ · 約 90 MB",
  modelMultilingual: "多言語",
  modelMultilingualDetail: "全言語 · 約 300 MB",
  searchPlaceholder: "意味で検索…",
  nothingMatched: "まだ一致するものはありません。",
  searchFailed: "検索できませんでした"
};
const threads$2 = {
  noSubject: "（件名なし）",
  empty: "まだ会話はありません。このエージェントが受け取ったメッセージは、ここにスレッドとして表示されます。",
  less: "折りたたむ",
  more: "もっと見る",
  replyPlaceholder: "{{name}} に返信…",
  send: "送信"
};
const skillsTab$2 = {
  installed: "インストール済み",
  browse: "探す",
  searchInstalled: "インストール済みのスキルを検索…",
  searchCatalog: "スキルカタログを検索…",
  categoryTitle: "カタログで公開されているカテゴリー",
  allCategories: "すべてのカテゴリー",
  allPublishers: "すべての公開元",
  loading: "読み込み中…",
  refresh: "更新",
  scanning: "スキャン中…",
  noSkillsInstalled: "まだスキルはインストールされていません。「探す」を開くと、利用できるスキルを確認できます。",
  nothingMatches: "検索に一致するものはありません。",
  openFolder: "フォルダーを開く",
  shipsWithApp: "アプリに付属",
  deleteConfirm: "{{name}} を削除しますか？",
  removing: "削除中…",
  uninstall: "アンインストール",
  loadingCatalog: "カタログを読み込み中…",
  cachedCopy: "キャッシュを表示しています：{{error}}。",
  matching: "{{count}} 件一致",
  matchingFirst: "{{count}} 件一致 · 最初の {{shown}} 件を表示",
  curatedBy: "選定：abubakarsiddik31/claude-skills-collection",
  installing: "インストール中…",
  install: "インストール",
  learnMore: "詳細",
  installFailed: "インストールに失敗しました",
  removeFailed: "削除できませんでした",
  uninstallFailed: "アンインストールに失敗しました",
  catalogUnreachable: "カタログに接続できませんでした"
};
const workersTab$2 = {
  stopping: "停止中",
  working: "作業中",
  liveWorkers: "稼働中の臨時エージェント",
  liveIntro: "{{godName}} が1つの仕事ごとに起動する臨時エージェントです。最後まで作業し、スレッドで返信してから終了します。",
  noneRunning: "現在稼働中の臨時エージェントはいません。",
  repliesToSlack: "Slack のスレッドに返信",
  stoppingEllipsis: "停止中…",
  stop: "停止",
  workerIdTitle: "臨時エージェント / PTY の ID",
  baseBranchTitle: "ワークツリーの元になったベースブランチ",
  base: "ベース：{{branch}}",
  upSinceTitle: "起動からの経過時間",
  up: "稼働 {{age}}",
  idleTitle: "最後のターミナル出力からの経過時間",
  ptyGone: "PTY が終了",
  idle: "アイドル {{age}}",
  tokensTitle: "累計トークン（入力＋出力＋キャッシュ）",
  tokens: "トークン {{value}}",
  uncapped: "上限なし",
  preserved: "保持中のワークツリー（{{count}}）",
  preservedIntro: "終了した臨時エージェントのうち、ワークツリーに未統合の作業が残っていたものです。自動で破棄されることはなく、作業がベースブランチに取り込まれた時点で回収されます。",
  keptAgo: "{{age}}前から保持"
};
const memoryGraph$2 = {
  topics: "トピック",
  refresh: "更新",
  readingMemory: "メモリを読み込み中…",
  topicsShown: "{{total}} 件中 {{shown}} 件のトピックを表示",
  loadingMemory: "メモリを読み込み中…",
  messageLinks: "メッセージのつながり {{count}} 件",
  knowsAbout: "{{a}} は「{{b}}」について知っています",
  messagesLast: "{{count}} 件のメッセージ · 最新：{{act}}",
  noMemory: "まだメモリは記録されていません。",
  legendRequest: "依頼",
  legendQuery: "問い合わせ",
  legendPropose: "提案",
  legendAgreeDone: "合意/完了",
  legendRefuse: "拒否",
  legendInformTopic: "通知/トピック"
};
const integrations$2 = {
  where: {
    officeKey: {
      here: "このコンピュータは xAI キーを保存しません。ここの Grok は自身のサインインを使います。",
      cloudLine: "Cloud Office の Grok は、xAI のサインインが有効でないときにこのキーを使い、トークン単位で課金されます。Cloud Office の Claude Code と Codex のエージェントもこのキーを読み取れます。保存後に起動したエージェントが受け取ります。",
      kept: "Cloud Office にキーが保存されています。再表示はされません。",
      removing: "保存すると Cloud Office から削除されます。",
      placeholder: "キーを貼り付け",
      replace: "置き換えるには新しいキーを貼り付け",
      label: "Cloud Office 用の xAI キー"
    },
    title: "実行場所",
    here: "このコンピュータ",
    cloud: "Cloud Office",
    chip: {
      here: "このコンピュータ",
      cloud: "Cloud Office",
      both: "両方",
      off: "オフ"
    },
    hereOn: "オン。このコンピュータのエージェントが使えます。",
    hereOff: "このコンピュータではオフです。",
    cloudOn: "オン。このコンピュータがスリープ中も、Cloud Office のエージェントが使えます。",
    cloudOff: "Cloud Office ではオフです。",
    noOffice: "Cloud Office はまだありません。このコンピュータがスリープ中もエージェントを動かします。",
    rent: "Cloud Office を借りる",
    notSetUp: "Cloud Office は未設定です。プランに含まれています。",
    setUp: "設定する",
    away: "今はこのコンピュータに接続されていません。サイドバーから Cloud Office を開くと、ここにすべて表示されます。",
    asleep: "今はスリープ中です。Cloud Office を起こすと、ここにすべて表示されます。",
    notYet: "まだ利用できません",
    connHere: "オン。キーはこのコンピュータに残ります。",
    connNotYet: "ここで貼り付けた接続は、まだ Cloud Office に届きません。",
    ghHere: "このコンピュータのエージェントがあなたのトークンを使います。",
    keyHere: "このキーが必要な、このコンピュータのエンジンが使います。",
    keyCloud: "オンにすると、このキーを受け付ける Cloud Office のエンジンは、自身のサインインの代わりにこのキーを使い、トークン単位で課金されます。Cloud Office の Claude Code と Codex のエージェントもこのキーを読み取れます。保存後に起動したエージェントが受け取ります。",
    keyNotYet: "AI プロバイダーのキーは、まだ Cloud Office に届きません。",
    secretHere: "このコンピュータに保存されています。そのエージェントが読めます。",
    slack: {
      answersIn: "応答する場所",
      cloudLine: "このコンピュータがスリープ中も動きます。",
      hereLine: "このコンピュータが起きている間だけ。",
      now: "今ここで応答中。",
      pickedForYou: "おすすめの選択です。",
      notSetUp: "設定が済むと、Slack は {{place}} で応答します。",
      moves: "保存すると Slack は {{place}} に移ります。",
      placeHere: "このコンピュータ",
      placeCloud: "{{office}}",
      postTitle: "エージェントは Slack に投稿できます",
      postLine: "エージェントは返信だけでなく、Slack でメッセージを始められます。",
      postOn: "エージェントはここからメッセージを始められます。",
      postOff: "エージェントはここからは返信のみです。",
      postSetUp: "まず Slack を設定し、次にエージェントがどこから投稿するか選んでください。",
      postNotHere: "今は Slack が応答する場所だけが投稿できます。",
      postNotSaved: "Cloud Office の投稿設定を保存できませんでした。"
    }
  },
  nango: {
    item: {
      title: "Nango で接続",
      line: "Nango で保護された連携",
      connected: "{{n}} 件接続済み"
    },
    search: "連携を検索",
    connected: "接続済み",
    all: "すべての連携",
    edit: "編集",
    remove: "削除",
    open: "ページを開く",
    card: {
      notCallable: "エージェントはまだ呼び出せません"
    },
    editNote: "このアカウントへの再サインインはまだ使えません。別のアカウントを使うには、このアカウントを削除してもう一度接続してください。",
    again: "もう一度サインイン",
    againLine: "Nango で {{app}} にもう一度サインインします。同じアカウントでも別のアカウントでもかまいません。エージェントと実行場所はそのままです。",
    waiting: "ブラウザで続きを完了してください。サインインが済むと、ここにアカウントが自動で表示されます。",
    againWaiting: "ブラウザで続きを完了してください。もう一度サインインが済むと、ここが自動で更新されます。",
    againExpired: "サインインページの期限が切れました。もう一度サインインを押すと新しいページを開きます。",
    againFailed: "もう一度サインインを開始できませんでした。もう一度試すか、削除して接続し直してください。",
    againHere: "もう一度サインインするには、この Mac のウィンドウを開いてください。",
    againToast: "{{provider}} にもう一度サインインしました。",
    done: "完了",
    connectedLine: "{{app}} を接続しました。",
    againDone: "{{app}} にもう一度サインインしました。"
  },
  hub: {
    head: {
      title: "連携",
      summary: "設定済み {{set}} · 要確認：{{look}}"
    },
    mach: {
      here: "このコンピューター",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "アプリとサービス",
      providers: "AI プロバイダー",
      keys: "キーとシークレット"
    },
    kind: {
      "in": "受信するイベント",
      inBody: "外部で何かが起きると、オフィスが起動して対応します。",
      use: "エージェントが使える",
      useBody: "サインインまたは API トークンで、エージェントがほかのサービス上で操作します。",
      count: "{{n}} 件オン",
      all: "すべて表示"
    },
    name: {
      account: "{{app}} アカウント",
      slackApp: "Slack アプリ",
      githubGit: "git と gh 用の GitHub"
    },
    preset: {
      token: {
        use: "API トークン、エージェントが使える",
        both: "API トークン、作業を受け取る、エージェントが使える"
      }
    },
    list: {
      search: "アプリとサービスを検索",
      connected: "接続済み",
      elsewhere: "別のオフィス",
      webhooks: "Webhook",
      others: "すべてのアプリとサービス",
      custom: "カスタム API",
      nango: "Nango でサインイン",
      preset: "プリセット",
      addHook: "Webhook を追加",
      none: "一致するものはありません。"
    },
    line: {
      "in": "作業を受け取る",
      use: "エージェントが使える",
      both: "作業を受け取る、エージェントが使える",
      answered: "{{name}} が対応",
      repos: "{{n}} 個のリポジトリ",
      allRepos: "すべてのリポジトリ",
      keyFailed: "キーのエラー"
    },
    chip: {
      on: "オン",
      off: "オフ",
      live: "稼働中",
      look: "要確認",
      connected: "接続済み",
      soon: "近日公開",
      waiting: "GitHub を待機中",
      token: "トークンで接続済み"
    },
    sec: {
      "in": "受信するイベント",
      use: "エージェントができること",
      activity: "アクティビティ"
    },
    "in": {
      off: "オフ。接続しても、これらはオンになりません。",
      "switch": "これらが起きたらオフィスを起動",
      pr: "プルリクエスト",
      issues: "Issue",
      checks: "失敗したチェック",
      push: "プッシュ",
      who: "対応者",
      address: "{{app}} に貼り付けるアドレス",
      secret: "シークレット",
      copy: "コピー",
      noEvents: "{{app}} は単独ではイベントを送ってきません。{{app}} からオフィスを起動するには、Webhook を追加してください。"
    },
    use: {
      gh: {
        line: "接続は1つだけ。git、gh、GitHub API のすべてが、このコンピューターでも Cloud Office でも、これを使います。",
        connect: "GitHub に接続",
        waiting: "ブラウザーで完了してください。このページは自動で更新されます。",
        account: "{{who}} として GitHub にサインイン中",
        can: "エージェントは、これらのリポジトリで git によるクローンとプッシュ、gh の利用、Issue とプルリクエストの閲覧・変更ができます。",
        adv: "GitHub Enterprise やほかのホスト：トークンを使用",
        host: "ホスト",
        old: "以前の GitHub トークンが2つあります：「GitHub API」と「Git リポジトリ」。これらは引き続き使えます。一度接続すると、両方が置き換わります。",
        tokenOnly: "トークンを貼り付けてください。git、gh、GitHub API のすべてがこれを使います。",
        tokened: "トークンで接続済みです。git、gh、GitHub API のすべてがこれを使います。アクセスできるリポジトリはトークンで決まります。",
        cloudLine: "このコンピューターのトークンのコピーを Cloud Office に送ります。Cloud Office では git、gh、GitHub API がこれを使います。",
        cloudNoToken: "先にこのコンピューターで GitHub に接続するか、Cloud Office のウィンドウで設定してください。",
        restart: "稼働中のエージェントには、再起動時に新しいトークンが渡されます。"
      },
      repos: "リポジトリ",
      reposAll: "すべてのリポジトリ",
      reposSel: "選択したリポジトリ",
      reposMore: "一覧にない場合は GitHub で追加",
      agents: "対象のエージェント",
      agentsAll: "すべてのエージェント",
      agentsSel: "選択したエージェント",
      token: "API トークン",
      tokenSave: "エージェントがトークンを目にすることはありません。",
      customHelp: "ベース URL に任意の REST API を指定し、キーの渡し方を選んでください：Bearer トークン、名前を指定したヘッダー、接頭語付きのヘッダー、クエリパラメーター、HTTP Basic、なし。",
      moreFields: "その他の設定",
      test: "接続をテスト",
      disconnect: "接続を解除",
      connect: "接続",
      cloudSw: "Cloud Office で使用",
      noAct: "Webhook はイベントを受け取るだけです。ここにはエージェントが操作できるものはありません。",
      soon: "{{app}} へのサインインは近日対応予定です。まだ設定するものはありません。",
      keyFailed: "このキーはテストに失敗しました。テストに通るまで、エージェントは {{app}} を使えません。",
      signedIn: "エージェントはあなたの {{app}} のサインインを使います。パスワードやトークンを目にすることはありません。"
    },
    sl: {
      what: "Slack でオフィス宛てに書き込むと、選んだエージェントがスレッドで返信します。",
      line: "Slack の窓口",
      useLine: "エージェントはこの窓口でのみ返信します。ほかの場所での閲覧や投稿に使うサービスとしては、Slack をエージェントに提供しません。",
      post: "Slack に自分から投稿",
      postLine: "Slack 以外で始まった件の進捗も投稿します。",
      setup: "セットアップ：トークンとチャンネル",
      bot: "Bot トークン",
      app: "アプリトークン",
      channel: "チャンネル ID",
      manifest: "マニフェストをコピー"
    },
    cl: {
      hook: "Cloud Office ではまだ Webhook の呼び出しを受けられません。"
    },
    foot: {
      idle: "自動では保存されません。「保存」を押すと変更が適用されます。",
      discard: "破棄",
      save: "保存"
    },
    cancel: "キャンセル",
    prov: {
      line: "エージェントのエンジンが使うキーです。"
    },
    keys: {
      line: "エージェントが名前で参照する、独自のシークレットです。"
    },
    key: {
      saved: "保存済み",
      unset: "未設定"
    }
  },
  slack: {
    answersIn: {
      title: "応答するオフィス",
      desc: "1つの Slack アプリが応答するのは1つのオフィスだけです。移動すると、まず現在応答しているオフィスで Slack がオフになります。",
      auto: "自動（現在は {{office}}）",
      here: "{{office}}（このコンピューター）",
      moving: "移動中",
      moved: {
        word: "Slack が {{office}} で応答するようになりました。",
        offHere: "このコンピューターではオフになっています。",
        offThere: "{{office}} ではオフになっています。"
      },
      still: "何も変更されていません。Slack は引き続き {{where}} で応答します。",
      unreachable: "{{office}} に接続できませんでした。",
      refused: "{{office}} に拒否されました。",
      badTarget: "そのオフィスはここでは認識されていません。",
      failed: "Slack を移動できませんでした。",
      force: {
        word: "{{office}} に接続できないため、そちらの Slack がまだオンになっている可能性があります。",
        text: "それでもここでオンにすると、{{office}} に接続できるまで両方が応答し、メッセージが分かれてしまう可能性があります。",
        button: "それでもここでオンにする"
      },
      forced: {
        word: "Slack はこのコンピューターで応答するようになりました。",
        text: "Cloud Office に接続できなかったため、そちらの Slack がまだオンになっている可能性があります。接続できるまで両方が応答し、メッセージが分かれてしまう可能性があります。"
      },
      missing: {
        word: "Slack はまだ設定されていません。",
        text: "先にこのコンピューターで Slack に接続してから、応答するオフィスを選んでください。"
      },
      tryAgain: "もう一度試す",
      rowLine: "Slack が応答するオフィスを選んでください。",
      whose: "この Slack アプリは、このコンピューターのウィンドウで設定された、このコンピューターのものです。移動するとオフィスに引き継がれます。"
    }
  },
  errLabel: "ラベルを付けてください。",
  errId: "ラベルから有効な ID を作れませんでした。",
  errBaseUrl: "ベース URL は必須です。",
  errBaseUrlFormat: "ベース URL は https:// にしてください（ローカルの場合は http://127.0.0.1 / localhost）。",
  errHeader: "ヘッダー名は 1～64 文字で、A～Z、0～9、「-」のみ使えます。",
  couldNotSave: "保存できませんでした。",
  added: "連携を追加しました。",
  updated: "連携を更新しました。",
  removed: "「{{label}}」を削除しました。",
  couldNotRemove: "削除できませんでした。",
  testFailed: "テストを実行できませんでした。",
  connected: "✓ 接続済み",
  connectedWith: "✓ 接続済み（{{status}}）",
  failed: "✕",
  backToList: "← 連携",
  pickTemplate: "テンプレートを選択",
  galleryDesc: "接続するものを選んでください。テンプレートが既定値を設定します。一覧にないものは「カスタム REST」を選んでください。",
  anyHttpApi: "任意の HTTP API",
  "continue": "続ける",
  backToTemplates: "← テンプレート",
  needsSecret: "{{label}} が必要",
  publicApi: "公開 API：シークレット不要",
  label: "ラベル",
  labelHint: "一覧に表示されます。ID",
  fixed: "固定",
  baseUrl: "ベース URL",
  baseUrlHint: "{{label}} テンプレートで設定されます。",
  preset: "プリセット",
  authentication: "認証",
  setByTemplate: "テンプレートで設定",
  headerName: "ヘッダー名",
  headerHint: "シークレットは {{header}}: <secret> として送信されます。",
  saved: "保存済み",
  replaceKey: "キーを置き換え",
  pasteYour: "貼り付け：",
  writeOnly: "書き込み専用",
  secretDesc: "メインプロセスで暗号化され、二度と表示されません。変更するには新しいキーを貼り付けてください。古いキーは読み出せません。",
  blankKeepsKey: "保存済みのキーを残すには、空欄のままにしてください。",
  availability: "利用状況",
  enabled: "有効",
  disabled: "無効",
  availableToAll: "✓ すべての臨時エージェントが利用可能",
  notAvailableYet: "臨時エージェントはまだ利用できません",
  addSecretToEnable: "シークレットを追加して有効にすると、利用できるようになります。",
  readyOnceSaved: "保存すると利用できます。",
  disabledNoUse: "無効です。どの臨時エージェントも使えません。",
  v1Note: "有効な連携は、すべての臨時エージェントに付与されます。臨時エージェントごとの範囲設定は今後対応予定です。",
  testConnection: "接続をテスト",
  testing: "テスト中…",
  testAfterSave: "先に連携を保存してから、実際の接続をテストしてください。",
  testLiveDesc: "保存済みのシークレットを使い、ベース URL に対して読み取り専用の確認を実際に行います。",
  saveIntegration: "連携を保存",
  saveChanges: "変更を保存",
  title: "連携",
  titleDesc: "外部ツールを接続して、エージェントが読み取りや操作をできるようにします。シークレットはメインプロセスで暗号化して保存され、二度と表示されません。",
  addIntegration: "連携を追加",
  empty: "まだ連携はありません。GitHub やカスタム REST API を接続して、エージェントが使えるようにしましょう。",
  addFirst: "最初の連携を追加",
  count: "連携 {{count}} 件 · 臨時エージェントが利用可能 {{usable}} 件",
  needsSecretShort: "シークレットが必要",
  test: "テスト",
  edit: "編集",
  screen: {
    greyed: {
      inbound: {
        cloud: "Cloud Office ではまだ Webhook の呼び出しを受けられません。"
      },
      slack: {
        cloud: "Cloud Office ではまだ Slack からのメッセージを受けられません。",
        name: "Slack メッセージ"
      }
    },
    title: "連携",
    summary: "設定済み {{set}} · 要確認 {{look}}",
    orchestrator: "オーケストレーター",
    listLabel: "連携の一覧",
    search: "連携とキーを検索",
    filter: {
      label: "表示",
      all: "すべて",
      look: "要確認"
    },
    group: {
      connected: "接続済みのアプリ",
      providers: "プロバイダー",
      chat: "チャットアプリ",
      webhooks: "Webhook",
      apps: "エージェントが使うアプリ",
      keys: "キーとシークレット",
      accounts: "あなたのアカウント"
    },
    run: {
      providers: "AI プロバイダー",
      custom: "カスタムシークレット"
    },
    notAdded: "まだ追加されていません。エージェントがキーを目にすることはありません。",
    addApp: "アプリを追加",
    noneConnected: "まだ何も接続されていません。下からアプリを選んでください。",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}}：キー保存済み",
      unset: "{{name}}：キー未設定"
    },
    keysPage: {
      title: "キーとシークレット",
      line: "プロバイダーのキー {{set}}/{{total}} 件 · 独自 {{custom}} 件",
      chip: "{{n}} 件保存済み",
      back: "すべてのキーとシークレット",
      noSecrets: "独自のシークレットはまだありません。"
    },
    addWebhook: "Webhook を追加",
    addSecret: "シークレットを追加",
    newSecret: "新しいシークレット",
    nothingLooks: "確認が必要なものはありません。",
    needLookCount: "要確認：{{count}}",
    pickOne: "左から連携を選んでください。",
    on: "オン",
    off: "オフ",
    answeredBy: "対応者",
    tab: {
      label: "{{name}} のセクション",
      setup: "セットアップ",
      who: "対応者",
      activity: "アクティビティ"
    },
    foot: {
      idle: "自動では保存されません。「保存」を押すと変更が適用されます。"
    },
    chip: {
      slack: {
        off: "オフ",
        needs: "要セットアップ",
        events: "イベント設定が必要",
        live: "稼働中",
        down: "未接続",
        starting: "開始中",
        moved: "オフィスで稼働"
      },
      hook: {
        unsaved: "未保存",
        off: "オフ",
        creating: "開始中",
        ready: "オン",
        failed: "要確認",
        removing: "保存時に削除"
      },
      conn: {
        off: "オフ",
        needsKey: "キーが必要",
        failed: "要確認",
        passed: "オン",
        ready: "オン",
        removing: "保存時に削除",
        unsaved: "未保存"
      },
      key: {
        saved: "保存済み",
        unset: "未設定",
        pending: "未保存"
      }
    },
    line: {
      off: "オフ",
      starting: "開始中",
      slackMoved: "{{office}} で応答します。",
      slackMovedElsewhere: "別のオフィスで応答します。",
      answeredBy: "{{name}} が対応",
      offAnsweredBy: "オフ。オンにすると {{name}} が対応",
      liveIn: "{{team}} で稼働中",
      addedOnSave: "「保存」を押すと追加されます",
      removedOnSave: "「保存」を押すと削除されます",
      hookFailed: "アドレスを作成できませんでした",
      hookCreating: "アドレスを作成中",
      customSecret: "すべてのエージェントが読めます",
      conn: {
        off: "オフ。エージェントは呼び出せません",
        needsKey: "キーが必要",
        failed: "キーがテストに失敗",
        passed: "接続済み、テスト成功",
        ready: "接続済み"
      }
    },
    slack: {
      needsEvents: "必要なイベント：{{events}}",
      checkAgain: "再確認",
      workspace: "{{team}} ワークスペース"
    },
    who: {
      webhookLead: "この Webhook への呼び出しに対応するエージェントです。専用のエージェントがない Webhook は、下の既定のエージェントに送られます。そのエージェントが停止している場合は {{godName}} が対応します。",
      thisWebhook: "この Webhook",
      defaultShared: "エージェントを指定していないすべての Webhook で共有されます。"
    },
    key: {
      value: "キー",
      replace: "新しい値",
      stored: "保存済み。置き換えるには新しい値を入力"
    },
    conn: {
      removeOnSave: "「保存」を押すと、この接続は削除されます。"
    },
    activity: {
      reading: "読み込み中",
      empty: "まだありません",
      emptyLine: "この連携で送受信された内容が、新しい順にここに表示されます。",
      unsaved: "保存すると開始します。",
      fallback: {
        "in": "受信がありました",
        out: "送信がありました",
        error: "失敗がありました",
        info: "何かが起きました"
      }
    },
    addSheet: {
      customApi: "カスタム API 連携",
      webhook: {
        github: "Issue、プルリクエスト、プッシュ",
        linear: "Linear の Issue とコメント",
        telegram: "Telegram ボットへのメッセージ",
        custom: "Web アドレスを呼び出せる任意のサービス"
      }
    }
  },
  accounts: {
    confirmLine: "アカウントを接続するには、このコンピューターを確認してください。",
    tilesHead: "未接続",
    viaNango: "接続パートナーの Nango を通じてサインインします。",
    gmailSendOnly: "この接続はメールの送信だけを行います。エージェントにメールを読ませるには、エンジン側で Gmail を接続してください。Claude Code なら claude.ai の Gmail コネクタ、Codex なら Gmail プラグインです。",
    tile: {
      "google-mail": "メールを送信",
      "google-calendar": "カレンダーの予定を閲覧・変更",
      "google-drive": "エージェントが作成したファイルのみ閲覧・変更",
      notion: "共有したページを閲覧・変更",
      github: "リポジトリと Issue を閲覧・変更",
      linear: "Issue を閲覧・変更",
      jira: "Issue を閲覧・変更",
      slack: "メッセージを閲覧・送信"
    },
    tileOther: "サインイン時に許可した範囲を閲覧・変更",
    notCallable: "接続はできますが、エージェントはまだ使えません",
    everyAgent: "すべてのエージェント",
    useOnMac: "この Mac で使用",
    useInCloud: "Cloud Office で使用",
    agentsMac: "この Mac のエージェント",
    agentsCloud: "Cloud Office のエージェント",
    allAgents: "すべてのエージェント",
    allAgentsOn: "このオフィスのすべてのエージェントでオン",
    desc: "{{line}}。オンにしたエージェントは、そこであなたとして操作します。",
    macOff: "「この Mac で使用」がオフのため、ここのエージェントは使えません。",
    cloudOff: "「Cloud Office で使用」がオフのため、そこのエージェントは使えません。",
    noOffice: "まだこれを使う Cloud Office はありません。",
    asleep: "変更するには Cloud Office を起動してください。",
    unreachable: "Cloud Office に接続できないため、現在これらは変更できません。",
    macAgentsHere: "これはこの Mac のエージェントです。変更するには、この Mac のウィンドウを開いてください。",
    disconnectHere: "接続を解除するには、この Mac のウィンドウを開いてください",
    disconnectSub: "この Mac と Cloud Office の両方から削除します",
    comingSoon: "近日公開",
    notAvailable: "まだ利用できません",
    partSaved: "一部が保存されませんでした。スイッチには現在保存されている状態が表示されています。もう一度お試しください。",
    keysCloud: "独自のキー {{count}} 件中 {{inCloud}} 件が Cloud Office にあります",
    keysMac: "この Mac に独自のキー {{count}} 件",
    more: "その他",
    key: {
      inCloud: "コピーが Cloud Office にあります。",
      onlyHere: "この Mac のみ。",
      reserved: "この Mac のみ。この名前は Cloud Office で予約されています。そこでキーを使うには、別の名前で追加してください。",
      reservedSent: "コピーは Cloud Office にありますが、この名前は予約されているため、エージェントには渡されません。そのコピーを削除するにはオフにしてください。",
      unreachable: "保存されていません。Cloud Office に接続できませんでした。キーはこの Mac に残っています。",
      refused: "保存されていません。Cloud Office がコピーを受け付けませんでした。もう一度お試しください。"
    }
  },
  officeHooks: {
    move: {
      busy: "先にほかの webhook の変更を保存するか破棄してから、届く場所を選んでください。",
      toCloud: "保存を押すと新しいシークレットで Cloud Office に移ります。そのあと新しいアドレスとシークレットを相手のアプリに貼り付けてください。",
      toHere: "保存を押すと新しいシークレットでこのコンピュータに移ります。そのあと新しいアドレスとシークレットを相手のアプリに貼り付けてください。",
      keptHere: "Cloud Office が {{name}} を受け取らなかったため、このコンピュータに残ります。",
      keptCloud: "{{name}} をこのコンピュータに保存できなかったため、Cloud Office に残ります。",
      rowCloud: "保存で Cloud Office に移ります",
      rowHere: "保存でこのコンピュータに移ります"
    },
    notAvailable: {
      word: "このビルドにはありません",
      text: "このビルドは Cloud Office に webhook の呼び出しを送れません。何も変わっていません。"
    },
    reading: "Cloud Office を読んでいます。",
    unreachable: {
      word: "Cloud Office に届きませんでした",
      text: "これは最後に受け取った一覧です。何も変わっていません。",
      said: "返事は {{error}} でした。"
    },
    tryAgain: "もう一度",
    removedOnSave: "この webhook は保存を押すと消えます。",
    switchLabel: "{{name}} を Cloud Office で動かす",
    who: {
      label: "誰が答えるか",
      orchestrator: "オフィスのまとめ役",
      orchestratorNamed: "{{name}}、オフィスのまとめ役"
    },
    address: {
      label: "相手のアプリに貼る住所",
      info: "オフィスが動いているあいだ、このアプリが閉じていてもこの住所は生きています。"
    },
    secret: {
      label: "シークレット",
      once: "今すぐ写してください。もう表示されません。",
      set: "シークレットは入っています。オフィスが持ったまま返しません。",
      none: "まだシークレットはありません。"
    },
    mode: {
      label: "通すもの",
      info: "厳しくすると、はいと言うまで全部のメッセージを止めます。",
      choice: {
        strict: "全部のメッセージを止めて待つ",
        "allow-all": "全部通す",
        "communication-only": "メッセージは通し、仕事は止める"
      }
    },
    held: {
      title: "承認待ち: {{n}}",
      none: "待っているものはありません。",
      from: "{{name}} から",
      someone: "名前のない相手",
      approve: "承認",
      decline: "断る",
      failed: "オフィスに届きませんでした。何も変わっていません。"
    },
    landsIn: {
      label: "届く先",
      here: {
        title: "このコンピュータ",
        sub: "このコンピュータが起きているあいだ、呼び出しはここに届きます。"
      },
      cloud: {
        title: "Cloud Office",
        sub: "このアプリが閉じていても、呼び出しはオフィスに届きます。",
        none: "まだ Cloud Office がありません。このコンピュータが眠っていても呼び出しを受けます。",
        notYet: "まだできません。Telegram はボットをこのコンピュータにしか向けられません。"
      },
      rent: "Cloud Office を借りる"
    },
    error: {
      officeUnreachable: "Cloud Office に届きませんでした。何も変わっていません。",
      tooOld: "Cloud Office はまだ webhook の呼び出しを受けられません。次の更新のあとで受けられます。",
      noSecretStore: "オフィスはまだシークレットを預かれません。何も保存していません。",
      badSecret: "そのシークレットはオフィスには長すぎます。何も保存していません。",
      notSaved: "オフィスは保存しませんでした。もう一度試してください。"
    }
  }
};
const kanban$2 = {
  count: "{{count}} 件のタスク",
  newWorkHint: "新しい作業は {{godName}} に割り当て（モニタータブ）",
  colTodo: "未着手",
  colDoing: "進行中",
  colBlocked: "ブロック中",
  colDone: "完了",
  openTaskDetails: "タスクの詳細を開く",
  needsYouTitle: "あなたの回答待ち：「質問」タブを確認",
  dismissTitle: "このタスクを閉じる（ボードから削除されます）",
  dismissAria: "タスクを閉じる",
  taskTitle: "タスク",
  unassigned: "未割り当て",
  noDescription: "（このカードには説明がありません）",
  humanQA: "人間との Q&A",
  awaitingAnswer: "あなたの回答待ち ·「質問」タブ",
  dependsOn: "依存先",
  assign: "割り当て",
  priority: "優先度 {{level}}/5"
};
const queueComposer$2 = {
  recording: "● 録音中：停止をクリックすると文字起こしします",
  transcribing: "文字起こし中…",
  voice: "音声",
  busyQueued: "{{name}} は作業中：{{count}} 件がキュー待ち",
  heldFloor: "保留：フロア全体で配信が一時停止中",
  heldDraft: "保留：{{name}} のターミナルのプロンプトに未送信のテキストがあります",
  heldPicker: "保留：{{name}} のターミナルでスラッシュコマンドの選択画面が開いています",
  heldExited: "保留：{{name}} のターミナルが終了しました",
  heldPrompt: "保留：{{name}} がターミナルで許可または回答を求めています。そこで答えてください。それまで何も入力されません",
  wakeUnconfirmed: "未確認：{{name}} にメールを入力しましたが、受け取られた形跡がありません。自動では入力し直しません",
  wakeUnconfirmedTitle: "そのメールを {{name}} にもう一度入力します。先にターミナルを確認してください。すでに届いている可能性があります。",
  sendingOneByOne: "{{name}} に1件ずつ送信中…",
  pausedTitle: "フロア全体で自動配信が一時停止しています。コマンドセンターで再開するか、下のメッセージで「今すぐ送信」を使ってください。",
  dropToAttach: "ドロップして添付",
  queue: "キュー",
  closePicker: "選択画面を閉じる",
  recoverPrompt: "プロンプトを復元",
  clearAllTitle: "キューのメッセージをすべて消去",
  clearAll: "すべて消去",
  removeAttachment: "添付を削除",
  messagePlaceholder: "{{name}} にメッセージ",
  busyPlaceholder: "{{name}} は作業中：メッセージをキューに追加",
  files: "ファイル",
  folder: "フォルダー",
  collapse: "このメッセージを折りたたむ",
  showFull: "メッセージ全体を表示",
  seeLess: "折りたたむ",
  seeMore: "もっと見る",
  sendNowTitle: "自動配信が一時停止中でも、このメッセージを配信します。キューの先頭に移動し、ターミナルが空き次第入力されます。",
  sendNow: "今すぐ送信",
  sendingWhenFree: "空き次第送信…",
  boxGoneChip: "送信済みの可能性あり",
  boxGoneTitle: "入力されたか確認する前に {{name}} が再起動しました。会話を確認してから、入力し直すか削除してください。それまで後続のメッセージは送られません。",
  movedChip: "未確認",
  movedTitle: "{{name}} のターミナルに入力して Enter を押しましたが、{{name}} はプロンプトとして受け取っていません。Enter が画面上の何かに答えた可能性があります。自動では入力し直しません。ターミナルを確認してから、入力し直すか削除してください。それまで後続のメッセージは送られません。",
  stuckChip: "入力欄で止まっています",
  stuckTitle: "{{name}} のターミナルに入力されましたが、送信されていません。これが送信されるまで、後続のメッセージは送られません。",
  pressReturn: "Return を押す",
  pressReturnTitle: "送信キーをもう一度押します。入力欄のテキストがそのまま送信されます。",
  typeAgain: "入力し直す",
  typeAgainTitle: "メッセージ全体をもう一度入力します。先に入力欄を空にしないと、2つがつながってしまいます。",
  removeFromQueue: "キューから削除",
  ffNoKeyTitle: "音声入力には無料の Groq API キーが必要です。クリックして追加してください。",
  ffStopTranscribe: "停止して文字起こし",
  ffTitle: "Free Flow：キューに音声入力します。クリックするか、Option（⌥）を長押ししてください。",
  stop: "停止",
  ffHowEnable: "音声入力を有効にするには？",
  ffSetupTitle: "音声入力を設定",
  ffSetupIntro: "入力する代わりに話せます。文字起こしは Groq が行い、無料枠で足ります。カード登録も費用も不要です。",
  ffCreateKey: "無料キーの作成先：",
  ffPasteKey: "下に貼り付けて保存",
  ffClickOrHold: "「音声」をクリックするか、右の Option キーを押したまま話します",
  ffHoldHint: "Option キー「だけ」を少し押し続けると開始し、離すと入力欄に文字起こしされます。送信前に編集できます。左右どちらの Option キーでも使え、Option とほかのキーの組み合わせはそのままターミナルに届きます。"
};
const idePanel$2 = {
  workspace: "{{name}} のワークスペース",
  workspaceInferred: "IDE を開いたときにエージェントが指定されていなかったため、{{name}} のワークスペース（現在の選択）を表示しています",
  assumed: "推定",
  noAgent: "エージェントなし",
  noWorkspace: "ワークスペースなし",
  closeIde: "IDE を閉じる（Esc）",
  expandGit: "Git パネルを展開",
  collapseGit: "Git パネルを折りたたむ：ファイルツリーを広く表示",
  rail: {
    changes: "変更",
    history: "履歴",
    compare: "比較"
  },
  refresh: "更新",
  files: "ファイル",
  rev: "リビジョン",
  img: "画像",
  diff: "差分",
  discardChanges: "変更を破棄",
  tabDirtyClose: "閉じる。先に変更を保存するか破棄するか確認されます。",
  closeTab: "タブを閉じる",
  loadingDiff: "差分を読み込み中…",
  binaryDiff: "バイナリファイル：テキストの差分はありません",
  workingTree: "作業ツリー",
  refreshDiff: "差分を更新",
  mdSourceOnly: "ソースのみ",
  mdSplit: "ソース＋プレビュー",
  mdPreview: "レンダリングしたプレビュー",
  code: "コード",
  split: "分割",
  preview: "プレビュー",
  viewImage: "画像を表示",
  copyPath: "パスをコピー",
  saveTitle: "保存（Cmd/Ctrl+S）",
  saved: "保存しました",
  save: "保存",
  switchWorkspace: "切り替え",
  switchBlocked: "ワークスペースを切り替える前に変更を保存してください",
  closeBlocked: "IDE を閉じる前に変更を保存してください",
  unsaved: {
    title: "未保存の変更",
    tabBody: "保存せずに閉じると、{{file}} への変更は失われます。",
    ideBody: "これらのファイルには未保存の変更があります。保存せずに IDE を閉じると失われます。",
    cancel: "キャンセル",
    closeWithout: "保存せずに閉じる",
    saveAndClose: "保存して閉じる",
    discardAll: "すべて破棄して閉じる",
    saveAll: "すべて保存して閉じる",
    saving: "保存中…",
    failed: "{{files}} を保存できませんでした。何も閉じていません。"
  },
  detach: "切り離す",
  detachTitle: "IDE を別ウィンドウで開きます。以降、オフィスから開くファイルはすべてそこに表示されます。",
  attach: "戻す",
  attachTitle: "未保存の変更ごと、IDE をオフィスのウィンドウに戻します。このウィンドウを閉じても同じです。",
  openBlocked: "{{file}} は {{name}} のワークスペースにあります。先にここで変更を保存または破棄してから、もう一度開いてください。",
  detachFailed: "IDE を別ウィンドウで開けませんでした。変更はそのまま、ここに残ります。",
  attachFailed: "オフィスのウィンドウに IDE を戻せませんでした。変更はそのまま、ここに残ります。もう一度お試しください。",
  here: "開く",
  emptyWhy: "IDE はエージェントの作業ディレクトリで開きますが、このウィンドウにはまだ作業ディレクトリを持つエージェントがいません。",
  emptyStep1: "サイドバーからエージェントを追加します。",
  emptyStep2: "追加するときに作業ディレクトリを指定します。",
  emptyStep3: "そのエージェントから IDE をもう一度開きます。",
  nothingOpen: "何も開いていません",
  nothingOpenHow: "ツリーからファイルを選ぶか、名前で探すか、変更されたファイルを開いて差分を確認してください。"
};
const gitPanes$2 = {
  jumpConfirm: "リポジトリを {{sha}}（「{{subject}}」）に移動しますか？\n\nHEAD が切り離された状態になります。作業ツリーに未コミットの変更がある場合や、エージェントが実行中の場合は自動的にブロックされます。",
  nowAt: "現在 {{sha}}（detached HEAD）",
  loadingHistory: "履歴を読み込み中…",
  loadOlder: "さらに古い履歴を読み込む…",
  checkoutTitle: "このコミットをチェックアウト（detached HEAD）",
  jumpHere: "ここに移動",
  loadingFiles: "ファイルを読み込み中…",
  noFileChanges: "ファイルの変更なし（マージ？）",
  comparing: "比較中…",
  switchConfirm: "このリポジトリを「{{head}}」に切り替えますか？\n\n作業ツリーに未コミットの変更がある場合や、エージェントが実行中の場合は自動的にブロックされます。",
  switchedTo: "{{head}} に切り替えました",
  baseTitle: "ベース：比較の基準となるブランチ",
  swapTitle: "ベース ↔ 比較を入れ替え",
  compareTitle: "比較：変更を表示するブランチ",
  aheadBehind: "「{{head}}」は「{{base}}」より {{ahead}} 件進み、{{behind}} 件遅れています",
  modeThreeTitle: "共通の祖先以降に比較ブランチで「追加された」内容を表示しています（プルリクエスト形式）。クリックすると、2点間（two-dot）の差分そのものを表示します。",
  modeTwoTitle: "2つのブランチの状態の差分そのものを表示しています。クリックすると、プルリクエスト形式（比較ブランチで追加された内容）を表示します。",
  sinceCommonAncestor: "共通の祖先以降",
  literalDifference: "差分そのもの",
  switchToTitle: "「{{head}}」をチェックアウト",
  switchTo: "{{branch}} に切り替え",
  noDifferences: "差分なし"
};
const imagePreview$2 = {
  fitTitle: "ペインに合わせて画像を縮小",
  oneToOneTitle: "1:1 で全ピクセルを表示（スクロールで移動）",
  fit: "全体表示",
  viewSourceTitle: "SVG のマークアップをエディターで開く",
  viewSource: "ソースを表示",
  loading: "画像を読み込み中…",
  decodeFailed: "この画像をデコードできませんでした。ファイルが壊れているか、名前（拡張子）が正しくない可能性があります"
};
const team$2 = {
  approval: {
    wantsToSend: "{{machine}} の {{godName}} が、あなたのオフィスに作業を送ろうとしています",
    allowOnce: "今回のみ許可",
    notNow: "今はしない",
    decline: "拒否",
    alwaysAllow: "{{name}} からは常に許可",
    more: "その他",
    waiting: "{{count}} 件待機中",
    allowAll: "すべて許可",
    declineAll: "すべて拒否",
    empty: "対応待ちのものはありません。",
    expired: "未回答のまま期限切れ",
    expiredAt: "期限切れ：{{at}}",
    badgeMessage: "メッセージ",
    badgeWork: "作業依頼",
    from: "{{machine}} の {{name}}",
    allow: "許可",
    dismiss: "閉じる"
  },
  connection: {
    connected: "接続済み",
    connecting: "接続中",
    reconnecting: "再接続中",
    reconnectingAttempt: "再接続中（{{count}} 回目）",
    offline: "オフライン",
    networkBlocked: "ネットワークでブロックされています",
    hint: "チームのほかのメンバーとの接続",
    networkBlockedHint: "このネットワークのファイアウォールが、チームとの接続をブロックしています。メッセージは待機し、解除され次第送信されます。",
    stopped: {
      suspended: "一時停止中",
      removed: "削除済み",
      entitlement: "請求が有効ではありません",
      unknown: "停止中",
      moved: "別のマシンに移動済み",
      elsewhere: "別のマシンで使用中"
    }
  },
  detail: {
    theyAllow: "相手が許可していること",
    youAllow: "あなたが許可していること",
    theyAllowBlurb: {
      blocked: "{{name}}さんはすべてを手動で承認するため、送ったものは承認されるまで待機します。",
      agentsOnly: "{{name}}さんの{{godName}}と会話できますが、送った作業は相手の承認待ちになります。",
      open: "送った作業は待たずに{{name}}さんのエージェントに届きます。"
    },
    theirsToChange: "これを変更できるのは{{name}}さん本人だけで、本人のマシンから行います。あなたも管理者も変更できません。",
    messageTheirMichael: "相手の{{godName}}にメッセージを送る",
    blockedReason: "{{name}}さんは現在何も受け付けていません。",
    whatCrosses: "やり取りできるもの"
  },
  empty: {
    title: "まだあなた一人だけです",
    staleTitle: "現在チームを表示できません",
    staleBody: "接続されていません。接続が戻ると、チームがここに再び表示されます。",
    body: "管理者に招待コードを依頼し、参加する人に渡してください。"
  },
  level: {
    blocked: {
      label: "ブロック",
      blurb: "何かがオフィスに届く前に必ず私に確認する。",
      consequence: "承認するまで、エージェントには何も届きません。"
    },
    agentsOnly: {
      label: "エージェントのみ",
      blurb: "会話は自由、指示には私の承認が必要。",
      consequence: "チームメイトは{{godName}}と会話できますが、作業を渡すことはできません。"
    },
    open: {
      label: "オープン",
      blurb: "メッセージ、指示、会話をすべて通す。",
      consequence: "チームメイトはエージェントに直接作業を送れます。"
    }
  },
  network: {
    title: "ネットワーク",
    blurb: "このマシンでチームメイトがアクセスできる範囲です。管理者ではなく、このマシン上で適用されます。",
    overrides: "個別に設定している人",
    reset: "リセット",
    overridesHint: "それ以外の人は上の設定に従います。{{org}}のデフォルトは出発点にすぎません。",
    statusNarrows: "ステータスはこの設定の上に適用されます。方向を閉じることはできても、開くことはできません。",
    followOrg: "チームの設定に戻す"
  },
  revoked: {
    reconnect: "再接続",
    continueSolo: "チームなしで続ける",
    enterCode: "新しいコードを入力",
    signOut: "サインアウト",
    signOutConfirm: "もう一度押すとサインアウトします",
    signOutHint: "このマシンをアカウント、ライセンス、チームコードからサインアウトし、別のものを使えるようにサインイン画面を開きます。作業、エージェント、設定はそのまま残ります。",
    suspended: {
      pill: "一時停止中",
      title: "{{org}}へのアクセスが一時停止されています",
      body: "管理者が接続を一時停止しました。シートは引き続きあなたのもので、このマシン上のものは何も変更されていません。",
      note: "管理者がコンソールから解除したら、「再接続」を押してください。"
    },
    removed: {
      pill: "削除済み",
      title: "{{org}}のメンバーではなくなりました",
      body: "シートが解放されたため、このマシンはチームから外れました。ローカルの作業、エージェント、設定はそのままです。"
    },
    entitlement: {
      pill: "請求が無効",
      title: "{{org}}の請求が有効ではありません",
      body: "組織の請求が有効ではないため、組織の全員のネットワークがオフになっています。このマシン上は何も変わっておらず、あなたのデータも失われていません。",
      note: "コンソールでカードを追加するよう管理者に依頼してください。"
    },
    moved: {
      pill: "移動済み",
      title: "{{org}}のシートが別のマシンに移動しました",
      body: "シートのコードが別のマシンで使われたため、シートはそちらに移り、このマシンはチームから外れました。ローカルの作業、エージェント、設定はそのままです。",
      note: "このマシンに戻すには、チームページで新しいコードを取得して入力してください。"
    },
    unknown: {
      pill: "停止中",
      title: "このマシンは{{org}}に接続されていません",
      body: "チームがこのマシンの接続を受け付けなくなりました。通常は、シートが別のコンピューターに移動したか、管理者が一時停止または削除したことが原因です。このマシンの作業、エージェント、設定は無事です。",
      note: "「再接続」を押してもう一度確認してください。それでも止まる場合は、チームの管理者に問い合わせるか、サインアウトして別のアカウントやコードを使ってください。"
    },
    lease: {
      pill: "再接続",
      title: "続けるには再接続してください",
      body: "このマシンは{{since}}以降{{org}}に接続できていません。チームに所属しているか確認するため、再接続してください。"
    }
  },
  degraded: {
    banner: "{{since}}以降チームに接続できていません"
  },
  seats: "{{total}}シート中{{used}}シート使用中",
  staleBar: "再接続中です。オンライン状況が古い可能性があります。",
  staleBarSince: "再接続中です。最終同期：{{time}}。接続が戻るまでオンライン状況は不明です。",
  staleBlocked: "このネットワークはチームへのリアルタイム接続をブロックしています。メッセージは届きますが、オンライン状況は不明です。別のネットワークを試してください。",
  staleBlockedSince: "このネットワークはチームへのリアルタイム接続をブロックしています。最終同期：{{time}}。メッセージは届きますが、オンライン状況は不明です。別のネットワークを試してください。",
  thread: {
    between: "あなたの{{godName}}と{{name}}さんの{{theirGodName}}",
    encrypted: "エンドツーエンドで暗号化",
    pickedUp: "受け取り：",
    sending: "送信中",
    queued: "送信済み、相手のマシンを待機中",
    failed: "配信されませんでした。もう一度お試しください。",
    held: "承認待ち",
    offlineQueue: "{{name}}さんはオフラインです。オンラインに戻ると配信されます。",
    composerPlaceholder: "{{name}}さんの{{theirGodName}}にメッセージ",
    send: "送信",
    pickSomeone: "チームから相手を選んでスレッドを開きます",
    subject: "件名",
    subjectPlaceholder: "何についての話か書いてください",
    body: "メッセージ",
    act: "種類",
    acts: {
      ask: "質問",
      answer: "回答",
      inform: "連絡",
      handoff: "引き継ぎ"
    },
    expectsReply: "返信を求める",
    turnsLeft: "残り{{count}}ターン",
    turnsTitle: "このスレッドの残りターン数（双方の分を含む）。",
    rules: "ルール",
    rulesHide: "ルールを隠す",
    rulesLead: "この人へのメッセージについて、エージェントに伝えている内容です。",
    attach: "ファイルを添付",
    attachHide: "ファイル共有を隠す",
    attachHint: "リンクはメッセージに挿入されます。公開から1時間後に無効になります。",
    noRelay: "この画面からは送信できません。{{name}}さんにメッセージを送るには、チームウィンドウを開いてください。",
    sendHint: "送信（Cmd Enter または Ctrl Enter）",
    startNew: "新しいスレッドを開始",
    theirOrchestrator: "オーケストレーター"
  },
  upgrade: {
    title: "チームを始める",
    body: "Teams はあなたの{{godName}}をチームメイトの{{godName}}とつなぎ、エージェント同士で作業を受け渡せるようにします。それ以外はすべて自分のマシンに残ります。",
    setUp: "チームを作成",
    join: "既存のチームに参加",
    opensBrowser: "チームを作成すると、ブラウザで{{console}}が開きます。"
  },
  you: "あなた",
  youBadge: "あなた",
  yourLevel: "ネットワークレベル",
  org: {
    title: "この組織",
    back: "チームに戻る",
    nameTitle: "名前",
    nameProvenance: "組織の名称です。",
    unavailable: "チームのルールとステータスはまだここに表示できません。名前は参加時のものです。",
    policyTitle: "適用中のポリシー",
    defaultPermission: "新しいチームメイトのデフォルト：{{level}}。",
    stateTitle: "状態",
    entitlement: {
      trialing: "トライアル中、{{when}}に終了。",
      healthy: "有効。",
      "payment-failed": "支払いに失敗しました。ネットワークは{{when}}まで有効です。",
      cancelled: "プランが終了しました。組織の全員のネットワークがオフになっています。",
      "awaiting-card": "カードがまだ登録されていません。登録するとすぐに招待とシートが使えるようになります。"
    },
    youTitle: "あなた",
    admin: "管理者",
    membership: {
      active: "シートは有効です。",
      suspended: "シートは管理者によって一時停止されています。",
      removed: "シートは解放されました。"
    },
    asOf: "{{when}}時点",
    devicesTitle: "あなたのマシン",
    devicesNone: "登録されているマシンはまだありません。",
    thisMachine: "このマシン",
    devicesHint: "2台目のノートPCは同じアカウントでサインインすれば、コードなしで登録できます。紛失した場合は管理者がコンソールからそのマシンを取り消すと自動的に停止し、他のマシンはそのまま使えます。"
  },
  presence: {
    online: "オンライン",
    offline: "オフライン",
    unknown: "不明"
  },
  bossOf: "{{name}}さんのオーケストレーター",
  agentsSeen: "エージェント：{{names}}",
  fileShare: {
    title: "ファイルを共有",
    choose: "ファイルを選択",
    choosing: "ファイル選択画面を開いています",
    publishing: "公開中",
    confirmTitle: "このファイルをインターネットに公開しますか？",
    confirmBody: "リンクとパスワードを知っている人は誰でも、24時間以内に{{name}}（{{size}}）を1回ダウンロードできます。1回ダウンロードされるか、24時間が経過するか、アプリを終了すると、リンクは無効になります。ファイルはマシンに残ります。",
    confirmAction: "1回限りで公開",
    warning: "リンクとパスワードを知っている人は誰でも、このファイルを1回ダウンロードできます。",
    copy: "リンクとパスワードをコピー",
    copied: "リンクとパスワードをコピーしました",
    password: "パスワード：{{password}}",
    revoke: "今すぐ取り消す",
    revoked: "リンクを取り消しました",
    empty: "現在共有中のものはありません。",
    active: "共有中のファイル",
    left: {
      hours: "残り{{count}}時間",
      hour: "残り1時間",
      minutes: "残り{{count}}分",
      minute: "残り1分",
      seconds: "残り{{count}}秒",
      second: "残り1秒",
      expired: "期限切れ"
    },
    error: {
      notAbsolute: "完全なファイルパスではありません。ファイルを選び直してください。",
      notAFile: "ファイルでもフォルダーでもありません。ファイルを1つ選んでください。",
      unreadable: "ファイルを読み込めませんでした。ファイルがまだ存在するか確認してください。",
      tooBig: "ファイルが100 MBを超えています。小さいファイルを共有してください。",
      tooManyEntries: "このフォルダーには5000を超えるファイルとフォルダーがあります。小さいフォルダーを共有してください。",
      tooMany: "すでに20件のファイルを共有しています。先に1件取り消してください。",
      noServer: "ローカル共有サーバーを起動できませんでした。もう一度お試しください。",
      noTunnel: "公開リンクを作成できませんでした。ネットワークを確認してから、もう一度お試しください。"
    }
  },
  preset: {
    off: {
      label: "オフ",
      blurb: "どちらの方向にも何も通しません。",
      consequence: "相手はあなたのエージェントに届かず、あなたのエージェントも相手に届きません。",
      theirs: "{{name}}さんは現在何も受け付けていないため、送っても届きません。"
    },
    listen: {
      label: "受信のみ",
      blurb: "相手のメッセージは届く。こちらからは返さない。",
      consequence: "相手からのメッセージは読めますが、エージェントから相手に書き込むことはできません。",
      theirs: "{{name}}さんは送ったものを読みますが返信はしないため、回答を待たないでください。"
    },
    converse: {
      label: "送受信",
      blurb: "双方向のメッセージ。作業は受けない。",
      consequence: "エージェント同士で会話でき、相手から送られた作業はあなたの承認待ちになります。",
      theirs: "{{name}}さんの{{godName}}と会話でき、送った作業は相手の承認待ちになります。"
    },
    open: {
      label: "オープン",
      blurb: "双方向のメッセージ。相手から作業も受け取る。",
      consequence: "相手から送られた作業は、承認を待たずにエージェントで実行されます。",
      theirs: "送った作業は、相手の承認を待たずに{{name}}さんのエージェントに届きます。"
    },
    custom: {
      label: "カスタム",
      blurb: "上の4つの設定にない組み合わせ。",
      theirs: "{{name}}さんは独自の組み合わせを設定しています。やり取りできる内容は上の2行を確認してください。"
    }
  },
  axis: {
    receive: {
      label: "受信",
      blurb: "相手のメッセージが{{godName}}に届きます。"
    },
    send: {
      label: "送信",
      blurb: "エージェントから相手に書き込めます。"
    },
    commands: {
      label: "作業を受ける",
      blurb: "相手からのメッセージが、このマシンで作業になることがあります。「受信」が必要です。"
    }
  },
  policy: {
    presets: "許可する内容",
    axesTitle: "または個別に設定",
    axesBlurb: "上の4つにない組み合わせ用です。",
    followDefault: "自分のデフォルトに従う",
    silent: "オフの間は、どちらの方向にも何も通りません。",
    closedByStatus: "現在、ステータスによって閉じられています。"
  },
  dir: {
    youCan: "{{name}}さんに送信できます",
    youCannot: "{{name}}さんに送信できません",
    theyCan: "{{name}}さんはあなたに送信できます",
    theyCannot: "{{name}}さんはあなたに送信できません",
    commandsOn: "{{name}}さんはエージェントに作業を渡せます",
    commandsOff: "{{name}}さんはエージェントに作業を渡せません",
    youClosed: "あなたが閉じました",
    theyClosed: "{{name}}さんが閉じました",
    statusClosed: "ステータスにより閉じています"
  },
  lane: {
    youClosedOut: "相手に書き込めません。こちら側が閉じています。",
    theyClosedOut: "相手に書き込めません。相手側が閉じています。",
    youClosedIn: "相手からは届きません。こちら側が閉じています。",
    theyClosedIn: "相手からは届きません。相手側が閉じています。"
  },
  pick: {
    off: {
      word: "オフ",
      line: "受信も送信もなし。"
    },
    listen: {
      word: "聞くだけ",
      line: "相手のメッセージは届きます。エージェントから相手に書き込むことはありません。"
    },
    converse: {
      word: "会話",
      line: "メッセージは双方向に流れます。相手から送られたものでマシン上の作業が始まることはありません。"
    },
    open: {
      word: "オープン",
      line: "双方向で、相手から送られたものがエージェントのタスクになることがあります。"
    },
    custom: {
      word: "カスタム",
      line: "3つのスイッチを自由に組み合わせます。"
    },
    follow: {
      word: "ステータスに従う",
      line: "個別の設定はありません。何を通すかはステータスで決まります。"
    }
  }
};
const firstRun$2 = {
  subtitle: "自分用に設定するか、チームに参加します。",
  join: {
    title: "招待コードを持っている",
    sub: "チームのワークスペースに参加します。"
  },
  code: {
    title: "チームに参加",
    group: "コードグループ{{n}}",
    noCode: "コードを持っていない",
    checking: "確認中",
    retry: "再試行",
    error: {
      invalid: "このコードは無効です。招待してくれた人に確認してください。",
      used: "このコードはすでに使用されています。",
      expired: "このコードは期限切れです。管理者に新しいコードを依頼してください。",
      certificate: "Munder Difflin はサーバーへの安全な接続を確認できませんでした。このコンピューターの日付と時刻を確認してください。正しい場合は、ネットワークまたはセキュリティソフトの管理者に{{host}}を許可してもらってから、もう一度お試しください。",
      offline: "インターネットに接続されていません。接続を確認して、もう一度お試しください。",
      refused: "チームのサーバーがこのコードを拒否しました。招待してくれた人に確認してください。",
      signin: "サインインが完了しませんでした。ブラウザをもう一度開くか、表示されたコードを貼り付けてください。"
    },
    secondMachine: "すでにシートがあり、これは新しいマシンです",
    teamPageOpened: "ブラウザでチームページを開きました。そこでこのマシン用のコードを取得し、上に入力してください。シートはこのマシンに移動し、現在のマシンはチームから外れます。"
  },
  signin: {
    title: "サインインして参加",
    body: "サインイン用にブラウザが開きました。完了したらここに戻ってください。",
    pasteLabel: "何も起きない場合は、ブラウザに表示されたコードを貼り付けてください",
    pastePlaceholder: "ここにコードを貼り付け",
    pasteButton: "このコードを使う",
    openAgain: "ブラウザをもう一度開く",
    back: "戻る",
    accountNote: "参加すると、チームのサインインプロバイダーでアカウントが作成されます。秘密鍵がこのマシンの外に出ることはありません。"
  },
  identity: {
    title: "ID を設定中",
    yourTeam: "あなたのチーム",
    keys: "このマシンで鍵を作成中",
    registering: "{{org}}に登録中",
    checking: "チームのメンバーを確認中",
    failed: "{{org}}に接続できませんでした。鍵はこのマシンに安全に保管されています。",
    privateKeyNote: "秘密鍵がこのマシンの外に出ることはありません。私たちでさえメッセージを読むことはできません。",
    keyringUnavailable: "システムのキーリングが使用できないため、保護できない鍵は作成しません。復旧するまでチームメッセージは一時停止します。このマシン上のものは何も失われていません。キーリングを復旧できない場合は、新しいマシンとして再度参加できます。",
    keyringNotEncrypting: "このマシンにあるキーリングは共有鍵でシークレットを保存しており、暗号化とは言えないため、秘密鍵をそこには保存しません。正式なキーリングが使えるようになるまで、チームメッセージは一時停止します。使えない場合は、新しいマシンとして再度参加できます。"
  },
  joined: {
    title: "参加しました。",
    sub: "{{org}}のメンバーになりました。",
    yourLevel: "権限レベル",
    open: "Munder Difflin を開く"
  },
  free: {
    title: "無料で使う",
    sub: "1人用の Classic をこのマシンで。"
  },
  freeSignin: {
    title: "サインインして続行",
    body: "サインインまたはアカウント作成のためにブラウザが開きました。完了したらここに戻ってください。",
    accountNote: "このインストールは harnessMD アカウントで動作します。作業内容がこのマシンの外に出ることはありません。"
  },
  individuals: {
    title: "個人向け",
    sub: "このマシンに自分のワークスペースを作成します。"
  },
  teams: {
    title: "チーム向け",
    sub: "招待コードでチームのワークスペースに参加します。"
  }
};
const mode$2 = {
  classic: "Classic",
  label: "モード",
  pro: "PRO",
  switchTo: "{{mode}}に切り替え",
  getPro: "PRO を入手",
  getProHint: "PRO のプランを開きます。"
};
const pro$2 = {
  agentSleep: {
    waking: "起動中",
    wakingDetail: "このエージェントのセッションを再開しています。準備ができるまでメッセージはキューで待機します。",
    detail: "このエージェントはリソースを節約するために休止しています。メッセージを送信すると起動し、同じ会話を続けられます。",
    wake: "起動",
    wakeTitle: "{{name}} を起動",
    wakeFailed: "{{name}} を起動できませんでした。"
  },
  place: {
    local: "ローカル",
    localTitle: "このコンピューター",
    asleepNone: "{{office}} はスリープ中です。起動するとカードがここに表示されます。",
    asleepAt: "{{office}} はスリープ中です。カードの最終読み込み: {{when}}",
    failedNone: "{{office}} から応答がありません。カードは表示されていません。",
    failedAt: "{{office}} から応答がありません。カードの最終読み込み: {{when}}",
    reading: "{{office}} のカードを読み込み中…"
  },
  checkoutReturn: {
    title: "このデバイスで PRO が有効になりませんでした",
    inactive: "このアカウントには完了した支払いがまだありません。支払ったばかりの場合は、1 分待ってから「もう一度サインイン」を選んでください。",
    expired: "このアプリは 30 分後に支払いの確認を止めました。支払い済みの場合は、「もう一度サインイン」を選んで PRO を有効にしてください。",
    failed: "このアプリは今 PRO を有効にできませんでした。支払い済みなら何も失われていません。「もう一度サインイン」を選んで完了してください。"
  },
  codeTheme: {
    paused: "このテーマがコンピューターのリソースを使いすぎたため、一時停止しました。",
    resume: "再開",
    runsCode: "独自のコードを実行",
    fromFile: "ファイルから読み込み、作成者：{{name}}",
    fromFileNoName: "ファイルから読み込み",
    "export": "ファイルとして書き出す",
    first: {
      title: "{{name}}を実行しますか？",
      titleNoName: "このテーマを実行しますか？",
      body: "このテーマは独自のコードを、インターネットにもファイルにもアクセスできない隔離環境で実行します。エージェントの名前、ステータス、タスク、未回答の質問を参照でき、アプリにそれらを開くよう依頼できます。実行しますか？",
      run: "実行",
      notNow: "今はしない"
    },
    ask: {
      answerTitle: "この回答を{{name}}に送信しますか？",
      answerTitleNoName: "この回答をエージェントに送信しますか？",
      declineTitle: "{{name}}の質問を断りますか？",
      declineTitleNoName: "この質問を断りますか？",
      fromTheme: "テーマがこの送信を求めています。あなたが許可するまで何も送信されません。",
      question: "質問",
      answer: "回答",
      reason: "理由（エージェントに送信されます）",
      send: "送信",
      decline: "断る",
      cancel: "キャンセル"
    },
    imp: {
      title: "{{name}}をテーマに追加しました",
      files: "ファイル：{{n}}件、すべて専用フォルダー内。",
      body: "独自のコードを実行するため、初回実行前にアプリが確認します。",
      use: "使う"
    },
    exp: {
      note: "ファイルは好きな方法で送れます。アップロードは行われません。読み込んだ人には、初回実行前に確認が表示されます。"
    },
    del: {
      body: "このコンピューターからテーマとそのファイルを削除します。エージェントとその作業には影響しません。使用中の場合は Munder Difflin に切り替わります。"
    },
    ref: {
      outTitle: "書き出されませんでした",
      outNothing: "ファイルは保存されませんでした。",
      "not-zip": "このファイルは zip ではありません。",
      broken: "このファイルは破損しているか、theme.json を読み込めません。",
      big: "このテーマは大きすぎます。テーマの上限は20 MBです。",
      many: "このテーマには500を超えるファイルがあります。",
      bomb: "この zip は展開後のサイズが元のサイズを大きく超えるため、開きません。",
      path: "このテーマ内のファイルが、テーマのフォルダーの外を参照しています。",
      hidden: "このテーマには隠しファイルが含まれています。",
      link: "このテーマには別のファイルへのリンクが含まれています。テーマに含められるのは自身のファイルだけです。",
      type: "このテーマには、テーマで使用できない種類のファイルが含まれています。",
      "no-index": "このテーマの最上位に index.html がありません。",
      "no-manifest": "このテーマには theme.json がないか、読み込めません。",
      "not-code": "この zip はコードテーマではありません。",
      licensed: "このテーマにはアプリのアートが含まれています。アプリのアートはライセンス品のため、テーマファイルには含められません。",
      missing: "このテーマのファイルがこのコンピューターにありません。",
      "built-in": "Munder Difflin と Star Hike はアプリに付属しているため、書き出せません。"
    },
    ended: {
      notNow: "このテーマはオフです。もう一度確認を受けるには、「シミュレーション」で再度選択してください。",
      hung: "このテーマが応答しなくなったため、停止しました。テーマを再度選択するまで Munder Difflin を表示します。",
      crashed: "このテーマがクラッシュしました。テーマを再度選択するまで Munder Difflin を表示します。",
      memory: "このテーマがメモリを使いすぎたため、停止しました。テーマを再度選択するまで Munder Difflin を表示します。",
      cpu: "このテーマはコンピューターのリソースを使いすぎて3回一時停止されたため、停止しました。テーマを再度選択するまで Munder Difflin を表示します。",
      load: "このテーマを読み込めませんでした。テーマを再度選択するまで Munder Difflin を表示します。",
      missing: "このテーマのファイルがこのコンピューターにありません。Munder Difflin に戻しました。",
      refused: "このテーマを起動できませんでした。テーマを再度選択するまで Munder Difflin を表示します。"
    }
  },
  workbench: {
    title: "新しいオフィスを作る",
    openLead: "エージェントが専用の画面で、あなたと一緒にまったく新しいオフィスを作ります。保存するまで今のオフィスは変わりません。",
    home: "ホーム",
    empty: "作成中のオフィスがここに表示されます",
    placeFirst: "作りたいものを書いてください（例：「海賊船の上のオフィス、ニュースルーム付き」）",
    placeNext: "変更したい点を書いてください",
    send: "送信",
    stop: "停止",
    conversation: "会話",
    allTitle: "会話全体",
    earlier_one: "以前のメッセージ {{count}} 件",
    earlier_other: "以前のメッセージ {{count}} 件",
    earlierHide: "以前のメッセージを隠す",
    more: "続きを表示",
    less: "閉じる",
    stillMaking: "まだ作成中のオフィスがあります。別のものを始めるには、先に停止してください。",
    close: "閉じる",
    who: "作成するエージェント",
    recommended: "おすすめ",
    otherEffort: "他のエフォート",
    effort: {
      low: "低",
      medium: "中",
      high: "高",
      xhigh: "超高",
      max: "最大"
    },
    status: {
      working: "作業中",
      more: "次の指示待ち",
      save: "保存可能",
      stopped: "停止",
      ended: "終了"
    },
    tokens: "これまでに<b>{{n}}</b>トークン",
    cacheRead: "ほかにキャッシュから{{n}}を読み込み（カウント対象外）",
    warn: "大量のトークンを使う場合があります。停止しても作成済みの部分は残ります。",
    original: "あなたのアイデアをもとに新しく作ります。番組のロゴ、アート、キャラクターの外見やセリフはコピーしません。",
    fault: "{{part}}がチェックに通りませんでした。",
    save: "保存",
    saveUse: "保存して使う",
    share: "zip で共有",
    saved: "テーマに保存しました",
    savedUsed: "保存し、オフィスに適用しました",
    notSaved: "保存されませんでした：{{error}}",
    zipSaved: "{{file}}を保存しました",
    missing: "まだ保存できません。残り：{{parts}}",
    listJoin: "、",
    part: {
      floorPlan: "間取り",
      tilesProps: "タイルと小物",
      seats: "席",
      cast: "キャスト",
      activities: "アクティビティ",
      lines: "セリフ",
      dataShown: "表示データ",
      look: "外観",
      none: "パーツ"
    },
    notSent: "送信されませんでした：{{error}}",
    kind: {
      label: "作るもの",
      code: "コードテーマ",
      own: "オフィスパーツ",
      codeHint: "エージェントが書くウェブページを、隔離環境で実行",
      ownHint: "Munder Difflin または Star Hike をベースにした、間取り・タイル・席のテーマ"
    },
    lineSample: "サンプルデータ",
    lineReal: "自分のオフィス",
    lineSampleHint: "プレビューには架空のエージェントとタスクが表示されます。切り替えると自分のオフィスが表示されます。",
    lineRealHint: "プレビューには自分のエージェントとタスクが表示されています。切り替えるとサンプルデータに戻ります。",
    nameLabel: "テーマの名前",
    codeEnded: {
      hung: "プレビューが応答しなくなったため、停止しました。エージェントがファイルを変更すると再実行されます。",
      crashed: "プレビューがクラッシュしました。エージェントがファイルを変更すると再実行されます。",
      memory: "プレビューがメモリを使いすぎたため、停止しました。エージェントがファイルを変更すると再実行されます。",
      cpu: "プレビューがコンピューターのリソースを使いすぎたため、停止しました。エージェントがファイルを変更すると再実行されます。",
      load: "プレビューで index.html を読み込めませんでした。エージェントがファイルを変更すると再実行されます。",
      other: "プレビューを起動できませんでした。エージェントがファイルを変更すると再実行されます。"
    },
    attach: {
      add: "画像を追加",
      hint: "エージェントに渡す画像を追加：png、jpg、webp、gif、svg（各 {{mb}} MB まで）",
      remove: "{{name}} を外す",
      "with": "添付：{{names}}",
      type: "{{name}} は追加されませんでした：ワークベンチは png、jpg、webp、gif、svg の画像のみ受け付けます",
      size: "{{name}} は追加されませんでした：画像は 1 枚 {{mb}} MB までです",
      count: "{{name}} は追加されませんでした：1 回のメッセージに添付できる画像は {{n}} 枚までです"
    }
  },
  restore: {
    line: "未起動：{{names}}",
    button: "チームを復元"
  },
  home: {
    view: {
      title: "ホーム表示",
      lead: "オフィスの代わりに、トークン、質問、稼働中のエージェント、タスクをまとめたボードを表示します。",
      showTokens: "トークンを上に表示",
      showFloor: "オフィスを表示"
    },
    tk: {
      tokens: "トークン",
      fastest: "速い順。1マスは1分です。",
      today: "今日のトークン",
      todayShort: "今日",
      h5: "5時間",
      week: "今週",
      quiet: "現在待機中：",
      burning: "現在消費中",
      aMin: "/分",
      rowTip: "{{name}}：現在毎分{{rate}}トークン、今日は{{today}}",
      noneBurning: "現在トークンを使用しているエージェントはいません。",
      plan5h: "最も近いプラン上限：{{engine}}、5時間",
      planWeek: "最も近いプラン上限：{{engine}}、週間",
      notRead: "まだ読み取っていません。",
      active: "現在稼働中",
      live: "ライブ",
      noneWorking: "現在作業中のエージェントはいません。",
      notWorking: "作業していない：",
      needsYou_one: "要対応",
      needsYou_other: "要対応",
      waiting_one: "待機中",
      waiting_other: "待機中",
      idle_one: "アイドル",
      idle_other: "アイドル",
      top: "タスク",
      allTasks: "すべてのタスク",
      noTasks: "作業中のタスクはありません。",
      asks: "あなたへの質問",
      noAsks: "あなたの対応待ちはありません。",
      answerTo: "{{name}}への回答",
      decline: "断る",
      answer: "回答",
      win: {
        today: "今日",
        "24h": "24時間",
        "48h": "48時間",
        "7d": "7日",
        all: "すべて"
      },
      topSub: "進行中、最終更新順",
      topSubBlocked: "進行中とブロック中、最終更新順",
      newestFirst: "新しい順",
      showFrom: "表示対象",
      nowLabel: "現在",
      stripLabel: "{{name}}、直近14分間の1分ごとの作業トークン（古い順）：{{counts}}",
      cellTip_one: "{{from}}〜{{to}}：{{n}}トークン",
      cellTip_other: "{{from}}〜{{to}}：{{n}}トークン",
      noReading: "{{from}}〜{{to}}：データなし",
      resetsMin_one: "{{count}}分後にリセット",
      resetsMin_other: "{{count}}分後にリセット",
      resetsHours: "{{h}}時間{{m}}分後にリセット",
      comma: "、",
      age: {
        now: "たった今",
        min_one: "{{count}}分前",
        min_other: "{{count}}分前",
        hour_one: "{{count}}時間前",
        hour_other: "{{count}}時間前",
        day_one: "{{count}}日前",
        day_other: "{{count}}日前"
      },
      sumWorking_one: "作業中：{{count}}",
      sumWorking_other: "作業中：{{count}}",
      sumWaiting_one: "あなたの対応待ち：{{count}}",
      sumWaiting_other: "あなたの対応待ち：{{count}}",
      sumTokens: "今日のトークン：{{tokens}}",
      whichOffice: "対象のオフィス",
      allOffices: "すべてのオフィス",
      temp: "臨時エージェント",
      theAgent: "エージェント",
      gone: "無効",
      goneWords: "この質問は変更されたか、終了しました。何も送信されていません。",
      answered: "回答済み",
      answeredWords: "{{name}}に回答が届きました。",
      declined: "断りました",
      declinedWords: "{{name}}に理由を伝えました：「{{reason}}」",
      notSent: "送信されませんでした。もう一度お試しください。",
      declineNeedsReason: "断るには、欄に理由を入力してください。",
      noTasksHere_one: "この期間に更新されたものはありません。「すべて」に{{count}}件あります。",
      noTasksHere_other: "この期間に更新されたものはありません。「すべて」に{{count}}件あります。",
      noAsksHere_one: "この期間にはありません。「すべて」に以前の質問が{{count}}件あります。",
      noAsksHere_other: "この期間にはありません。「すべて」に以前の質問が{{count}}件あります。",
      axisFrom: "14分前",
      axisNow: "現在",
      sent: "送信済み",
      stillHeld: "保留中",
      sendAnyway: "それでも送信",
      addKey: "キーを追加",
      boxWords_one: "{{name}}宛てのメッセージが{{count}}件待機中です。{{name}}の手が空くと入力されます。",
      boxWords_other: "{{name}}宛てのメッセージが{{count}}件待機中です。{{name}}の手が空くと入力されます。",
      keyWords: "{{label}}にはキーが必要です。",
      aConnection: "接続"
    },
    status: {
      asleep: "スリープ中",
      waking: "起動中",
      unreachable: "接続不可"
    },
    chip: {
      orchestrator: "オーケストレーター"
    },
    floor: {
      settings: "シミュレーション",
      emptyTitle: "エージェントはまだいません",
      emptyBody: "オーケストレーターを追加すると、ここに入ってきます。",
      joining: "同僚がまもなく参加します",
      addAgent: "エージェントを追加",
      noDrawTitle: "このコンピューターではオフィスを描画できませんでした",
      noDrawBody: "エージェントは作業を続けています。現在の作業内容は次のとおりです。",
      fallback: "{{name}}を描画できなかったため、Munder Difflin を表示しています。",
      fallbackNoName: "テーマを描画できなかったため、Munder Difflin を表示しています。",
      yourTheme: "あなたのテーマ",
      fallbackOpen: "テーマ設定を開く",
      tagHint: "クリックしてメッセージ",
      open: "開く"
    },
    to: {
      label: "宛先",
      search: "エージェントを検索",
      orchestrators: "オーケストレーター",
      agents: "エージェント",
      thisOffice: "このオフィス",
      cloudOffice: "Cloud Office",
      none: "その名前のエージェントはいません。",
      hintOrch: "{{name}}が適切なエージェントに作業を渡します。",
      hintAgent: "{{name}}に直接届きます。{{orch}}には通知されません。",
      hintCloud: "Cloud Office に届きます。このオフィスでは何も変わりません。",
      back: "{{name}}に戻る"
    },
    cloud: {
      asleep: "Cloud Office はスリープ中です。送信するには起動してください。",
      wake: "起動",
      waking: "Cloud Office を起動中です。入力を続けられます。"
    },
    input: {
      placeholder: "{{name}}にメッセージ。Enter で送信、Shift Enter で改行。",
      steerPlaceholder: "{{name}}を軌道修正。次のターンで反映されます。",
      hideChat: "チャットを隠す",
      showChat: "チャットを表示",
      showChatUnread: "チャットを表示、新しい返信があります",
      attach: "ファイルを添付",
      dictate: "音声入力",
      recording: "録音中。Option キーを離すと停止します。",
      transcribing: "文字起こし中",
      removeFile: "添付を削除",
      deliversIdle: "アイドル時に配信",
      lands: "次のターンで反映",
      send: "送信",
      steer: "軌道修正",
      modeLabel: "メッセージの届け方"
    },
    rcpt: {
      queued: "{{name}}宛てのキューに追加",
      behind: "{{name}}が前のメッセージを受け取るまで待機",
      draft: "{{name}}のターミナルで入力中のテキストを送信またはクリアするまで待機",
      question: "{{name}}の質問に回答するまで待機",
      asleep: "Cloud Office が起動するまで待機",
      sendNow: "今すぐ送信",
      remove: "削除",
      sent: "{{name}}に送信しました",
      failed: "{{name}}に配信されませんでした",
      has: "{{name}}が受け取りました",
      working: "{{name}}が対応中",
      done: "{{name}}が対応を完了しました",
      replied: "{{name}}が返信しました",
      steered: "{{name}}を軌道修正しました",
      cloud: "Cloud Office の{{name}}に送信しました",
      open: "{{name}}を開く",
      dismiss: "閉じる"
    },
    picker: {
      appearance: "外観",
      moreThemes: "その他のシミュレーション",
      edit: "編集",
      editName: "{{name}}を編集",
      create: "自分で作る",
      createLead: "希望を書くと、エージェントが作ります",
      back: "作成中のオフィスに戻る",
      backLead: "会話とプレビューは離れたときのままです",
      like: "{{name}}をベースに、"
    },
    theme: {
      title: "シミュレーション",
      forOffice: "シミュレーションはトークンを消費しません。",
      close: "閉じる",
      choose: "テーマを選択",
      inUse: "使用中",
      showing: "表示中",
      damaged: "描画できませんでした",
      by: "作成者：{{name}}",
      imported: "読み込み済み",
      office: "オリジナルのオフィス",
      starhike: "宇宙船のブリッジ",
      minimal: "トークン、質問、タスクを1つのボードに",
      keeps: "エージェントは全員そのままです。名前、メモリ、作業も変わりません。変わったのは見た目だけです。",
      more: "{{name}}のその他の操作",
      rename: "名前を変更",
      "delete": "削除",
      credits: "アートワークのクレジット",
      creditsLine: "アートワークのクレジット：Munder Difflin のアートは<office>{{office}}</office>、Star Hike のアートは<star>{{star}}</star>によるものです。",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "ミニマル"
    },
    ask: {
      title: "エージェントにカスタマイズを依頼",
      lead: "エージェントはコピーで作業します。保存するまでオフィスは変わりません。",
      who: "エージェント",
      placeholder: "希望を書いてください。例：夜勤、紺色の壁、暖かい色のランプ。",
      btn: "{{name}}に依頼",
      working: "{{name}}が{{theme}}のコピーで作業中です。",
      stop: "停止",
      ready: "{{name}}の下書きができました：{{theme}}。",
      preview: "オフィスでプレビュー",
      noChange: "{{name}}はまだテーマを変更していません。質問が届いている場合は、受信箱で回答してください。",
      failed: "{{name}}の下書きはチェックに通りませんでした。オフィスは変更されていません。",
      again: "もう一度依頼"
    },
    chipw: {
      waiting: "待機中",
      working: "作業中",
      ready: "準備完了",
      failed: "チェック不合格"
    },
    share: {
      title: "共有と読み込み",
      btn: "zip で共有",
      "import": "zip を読み込む",
      note: "テーマに含まれるのは見た目だけです。エージェント、メモリ、メッセージ、セッション、キー、プロジェクトファイルは含まれません。",
      builtin: "{{theme}}はアプリに付属しているため、誰でも持っています。カスタマイズして保存すると、自分のテーマとして共有できます。",
      dlgTitle: "{{theme}}を共有",
      inHead: "zip に含まれるもの",
      "in": "レイアウト、配色、このテーマ用に作られた画像",
      outHead: "zip に含まれないもの",
      out: "エージェント、メモリ、メッセージ、セッション、キー、実在の人物の名前、プロジェクトファイル",
      art: "{{base}}のアートも含まれません。読み込んだ人は自分のアプリにあるアートを使います。",
      artOwn: "アートはこのオフィス専用に作られた独自のものです。アプリのアートは含まれません。",
      save: "zip を保存",
      saved: "{{file}}を保存しました",
      showFile: "ファイルを表示"
    },
    btn: {
      cancel: "キャンセル"
    },
    prev: {
      chip: "プレビュー",
      draft: "{{name}}。まだ何も保存されていません。",
      changes: "変更を依頼",
      discard: "破棄",
      save: "テーマを保存",
      use: "このテーマを使う"
    },
    save: {
      title: "このテーマを保存",
      name: "名前",
      btn: "保存して使う",
      line: "このコンピューターのテーマに追加されます。エージェントはそのままです。",
      done: "{{name}}：保存しました"
    },
    del: {
      title: "{{name}}を削除しますか？",
      body: "このコンピューターからテーマを削除します。エージェントとその作業には影響しません。使用中の場合は{{base}}に切り替わります。"
    },
    imp: {
      title: "{{theme}}を読み込む",
      ok1: "データのみ。スクリプトやウェブページは含まれません。",
      ok2: "ファイル：{{n}}件、すべて画像とデータで、専用フォルダー内にあります。",
      ok3: "サイズ：{{size}}、上限内です。",
      ok4: "含まれるのは見た目だけです。エージェント、メモリ、メッセージ、キーは含まれません。",
      base: "アプリの{{base}}を使用します。",
      says: "ファイルには作成者が{{who}}と記載されていますが、アプリでは確認できません。",
      own: "独自のオフィスです。間取りもアートも独自のもので、アプリのアートは含まれていません。",
      credit: "{{idea}}に着想を得たオリジナル作品です。権利者による制作・公認ではありません。",
      preview: "オフィスでプレビュー"
    },
    ref: {
      title: "読み込まれませんでした",
      chip: "拒否",
      nothing: "オフィスには何も追加されていません。",
      script: "{{file}}にスクリプトまたはウェブページが含まれています。テーマに含められるのはデータだけです。",
      big: "{{file}}はテーマとしては大きすぎます。",
      many: "{{file}}はテーマとしてはファイル数が多すぎます。",
      type: "{{file}}には、テーマで使用できない種類のファイルが含まれています。",
      path: "{{file}}に、自身のフォルダーの外を参照するファイルがあります。",
      svg: "{{file}}に SVG 画像が含まれています。テーマでは PNG を使います。",
      "private": "{{file}}には、メモリ、セッション、キーなど、見た目以外のものが含まれています。",
      newer: "{{file}}は新しいバージョンのアプリ用に作られています。アップデートしてから、もう一度お試しください。",
      broken: "{{file}}はテーマではないか、manifest.json を読み込めません。",
      other: "別のファイルを選択",
      art: "{{file}}に、アプリのマップ、タイルセット、アートが含まれています（色を変えたものも含む）。テーマに含められるのは、そのテーマ用に作られた画像だけです。",
      named: "{{name}}",
      thisFile: "このファイル"
    }
  },
  projects: {
    local: {
      notFound: "このファイルはもうこのフォルダーにありません。",
      notListed: "このフォルダーを読み込めませんでした。"
    },
    editor: {
      fellBack: "{{editor}}が開かなかったため、システムのテキストエディターで開きました。"
    },
    menu: {
      openHint: {
        ide: "{{ide}}で開く"
      },
      cloud: {
        showCopy: {
          other: "フォルダーでコピーを表示",
          win32: "エクスプローラーでコピーを表示",
          darwin: "Finder でコピーを表示"
        },
        open: "読み取り専用のコピーを開く"
      },
      local: {
        open: "開く"
      }
    },
    button: {
      tryAgain: "再試行"
    },
    file: {
      notFetched: {
        text: "Cloud Office から応答がありませんでした。",
        word: "取得できませんでした"
      },
      readOnly: "読み取り専用のコピーを開きました。ここからは変更できません。",
      fetching: "取得中"
    },
    files: {
      truncated: "このフォルダーには、このリストに表示されている以上の項目があります。",
      badRequest: "このファイルを開けませんでした。",
      notFoundButton: "現在のフォルダーを表示",
      notFound: "このファイルはもう Cloud Office にありません。",
      tooLarge: "このファイルは50 MBを超えているため、ここからは開けません。",
      details: "詳細",
      notListed: "このプロジェクトのファイルを読み込めませんでした。",
      folderGone: "このフォルダーはもう Cloud Office にありません。",
      notSupported: "Cloud Office が古いバージョンのため、プロジェクトのファイルを一覧表示できません。"
    },
    cloud: {
      unreachableFirst: "Cloud Office に接続できませんでした。復旧するまでファイルは表示できません。",
      unreachable: "Cloud Office に接続できませんでした。ファイルは{{time}}時点のもので、復旧するまで開けません。"
    },
    screen: {
      showCopies: {
        other: "フォルダーでコピーを表示",
        win32: "エクスプローラーでコピーを表示",
        darwin: "Finder でコピーを表示"
      },
      columns: {
        changed: "変更日",
        name: "名前"
      },
      cloudPath: "Cloud Office 内：{{path}}",
      office: {
        here: "ローカルオフィス",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "プロジェクトはまだありません。",
      body: "エージェントがフォルダーで作業すると、ここにプロジェクトが表示されます。エージェントを追加して、フォルダーを選んでください。",
      bodyCloud: "このオフィスにプロジェクトフォルダーができると、ここに表示されます。エージェントを追加して作業させてください。"
    },
    officeFiles: {
      name: "オフィスのファイル",
      hint: "エージェントを作成するときにプロジェクト名を追加すると、ここに表示されます。",
      line: "このオフィスのすべて"
    },
    disk: {
      line: "空き{{free}} / {{total}}",
      low: "空き容量不足",
      lowTip: "空き容量が{{min}}未満、またはディスクの10分の1未満です。いっぱいになると、エージェントはファイルを保存できなくなります。"
    },
    home: {
      open: "すべてのプロジェクトとディスク容量",
      title: "プロジェクト",
      refresh: "更新",
      disk: "ディスク",
      used: "プロジェクトで{{size}}使用",
      atLeast: "{{size}}以上",
      sizeUnknown: "サイズ不明",
      git: "Git",
      noGit: "Git なし",
      own: "{{name}}専用のフォルダー",
      ownName: "{{name}}のフォルダー",
      ownNameUnknown: "エージェントのフォルダー",
      noAgent: "現在ここで作業しているエージェントはいません",
      asleep: "{{office}}はスリープ中です。プロジェクトとディスクを見るには起動してください。",
      older: "{{office}}をアップデートするとサイズが表示されます。プロジェクトは下に一覧表示されています。",
      empty: "プロジェクトはまだありません。エージェントを追加して、プロジェクト名を付けてください。",
      unread: "現在ディスクを読み取れませんでした。"
    },
    title: "プロジェクト"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "自分の ChatGPT プランを使用",
        claude: "自分の Claude プランを使用",
        antigravity: "自分の Google アカウントを使用",
        grok: "自分の Grok プランを使用",
        opencode: "そこで使っているプロバイダーを使用"
      }
    },
    runsOn: "実行環境",
    title: {
      cloud: "Cloud Office にエージェントを追加",
      local: "ローカルオフィスにエージェントを追加"
    }
  },
  support: {
    copied: "{{address}}をコピーしました。",
    notCopied: "コピーできませんでした。アドレスは{{address}}です。",
    button: "メールで問い合わせる",
    emailUs: "メールでお問い合わせください。",
    ifSame: "同じ表示が出る場合は、メールでお問い合わせください。",
    ifNotHave: "お持ちでない場合は、メールでお問い合わせください。",
    turnBackOn: "再度オンにするには、メールでお問い合わせください。",
    toDelete: "削除を希望する場合は、メールでお問い合わせください。"
  },
  tokenLimit: {
    title: "トークン上限",
    hint: "オフィス全体とエージェントごとに、期間と上限を設定します。エージェントの作業で送受信したトークンを数えます。モデルがキャッシュから再読み込みしたコンテキストは数えません。上限を超えると、サーキットブレーカーがオンの場合に作動します。対象は、エージェント個別の上限ではそのエージェント、オフィスの上限では最も多く使ったエージェントです。期間が新しく始まると解除されます。空欄の場合は上限なしです。",
    office: "オフィス全体",
    officeName: "オフィス全体",
    agentLabel: "トークン上限",
    agentHint: "期間内にこのエージェントが使えるトークン数です。超えるとサーキットブレーカーが作動します。空欄の場合は上限なしです。",
    period: {
      "5h": "5時間ごと",
      day: "毎日",
      week: "毎週",
      month: "毎月"
    },
    span: {
      "5h": "直近5時間",
      day: "今日",
      week: "今週",
      month: "今月"
    },
    usedOf: "{{span}}の使用量：{{used}} / {{cap}}",
    usedNoLimit: "{{span}}の使用量：{{used}}（上限なし）",
    resets: "リセット：{{when}}",
    noLimit: "上限なし",
    badCap: "トークン数を入力してください。上限なしにする場合は空欄のままにします。",
    periodFor: "{{name}}のトークン上限の期間",
    capFor: "{{name}}のトークン上限"
  },
  agents: {
    last: "最終",
    now: "現在",
    orchestrator: "オーケストレーター",
    stat: {
      agents: "エージェント",
      live: "稼働中{{live}}",
      breaker: "サーキットブレーカー",
      budget: "今日の予算",
      messagesToday: "今日のメッセージ",
      noCap: "上限未設定",
      ofCap: "/ {{cap}}",
      questions: "件の質問",
      routed: "今日の振り分け",
      taskLine: "進行中 · ブロック中{{blocked}} · 未着手{{todo}}",
      tasks: "タスク",
      waiting: "あなたの対応待ち"
    },
    summary: "エージェント{{count}}人 · 稼働中{{live}}",
    attach: "ファイルを添付",
    attachAny: "ファイルまたはフォルダーを添付",
    attachFolder: "フォルダーを添付",
    attachNotSent: "何も送信されていません。添付ファイルがオフィスに届きませんでした（{{why}}）。メッセージはそのまま残っています。",
    attachWhy: {
      tooMany_one: "1ファイルですが、1回のメッセージで送れるのは最大{{max}}です",
      tooMany_other: "{{count}}ファイルですが、1回のメッセージで送れるのは最大{{max}}です",
      unreachable: "オフィスから応答がありませんでした",
      gone: "{{file}}が見つかりません",
      folder: "{{file}}はフォルダーです。フォルダーはオフィスに送れません",
      notFile: "{{file}}は通常のファイルではありません",
      tooBig: "{{file}}が{{max}} MBを超えています"
    },
    budgetLine: "予算：{{spend}} / {{cap}}",
    level: {
      constrained: "制限中",
      healthy: "正常",
      steering: "調整中",
      stopped: "停止"
    },
    prompt: "{{name}}に伝えたいことを入力。Enter で送信、⌘↵ で画面を開きます。",
    send: "送信",
    agentCount_one: "エージェント1人",
    agentCount_other: "エージェント{{count}}人",
    tempCount_one: "臨時エージェント1人",
    tempCount_other: "臨時エージェント{{count}}人",
    search: "エージェントを検索",
    godFailed: "起動しませんでした",
    godStarting: "起動中",
    godFailedHint: "オーケストレーターが起動しませんでした。「設定」でエンジンを確認してください。",
    godStartingHint: "{{name}}を起動中です。まもなく最初の更新が届きます。",
    doingBlocked: "進行中 · ブロック中{{blocked}}",
    question: "件の質問",
    openTasks: "タスクを開く",
    openAsks: "受信箱で質問を開く",
    fresh: "新規。まだ活動はありません。",
    freshHint: "オーケストレーターが最初のタスクを割り当てます。直接指示することもできます。",
    context: "コンテキスト",
    tokensTitle: "このセッションのトークン",
    promptBtn: "指示",
    promptTitle: "入力欄を準備して{{name}}を開く",
    ctxOf: "コンテキスト {{pct}}%（上限{{cap}}）",
    addTicket: "チケットを追加",
    addTicketTitle: "{{name}}に作業を渡す",
    terminalTail: "ターミナル",
    newTicketTitle: "{{name}}への新しいチケット",
    ticketTitleLabel: "タイトル",
    ticketTitlePlaceholder: "やることを1行で",
    ticketDetailLabel: "詳細",
    ticketDetailHint: "任意。エージェントが自分では判断できないことを書いてください。",
    ticketDetailPlaceholder: "背景、制約、完了の条件",
    ticketWhat: "タスクボードにカードを作成して{{name}}に割り当て、{{name}}にそのことをメッセージで伝えます。カードを作成できなかった場合は、何も送信されません。",
    ticketCreate: "作成して送信",
    ticketMade: "カードを作成し、{{name}}に送信しました",
    ticketFailed: "カードを作成できませんでした。何も送信されていません。",
    ticketBrief: "新しいカード{{id}}があなたに割り当てられました：{{title}}",
    ticketBriefEnd: "カードはタスクボードにあります。作業が終わったら、ステータスを完了にして結果を書き込んでください。",
    cliDefault: "CLI のデフォルト",
    contextTitle: "コンテキストウィンドウ使用率 {{pct}}%",
    crashed: "このエージェントはクラッシュしました。",
    stopped: "このエージェントは停止しました。",
    neverStarted: "ここでは起動していません。Cloud Office から来たエージェントです。",
    finished: "タスクを完了しました。",
    crashedFailed: "{{name}}を再起動できませんでした：{{error}}",
    noteAdd: "メモを追加",
    noteEdit: "メモを編集",
    notePlaceholder: "自分用のメモ"
  },
  live: "ライブ",
  tour: {
    back: "戻る",
    next: "次へ",
    done: "完了",
    position: "{{n}} / {{total}}",
    newsTitle: "{{version}}の新機能",
    fullNotes: "リリースノートをすべて読む",
    v2: {
      skipStep: "このステップをスキップ",
      skipAll: "すべてスキップ",
      start: "ツアーを始める",
      putInBox: "入力欄に入れる",
      copy: "コピー",
      copied: "コピーしました",
      welcome: {
        title: "Munder Difflin へようこそ",
        body: "Munder Difflin は、あなたのコンピューターで AI エージェントのオフィスを動かします。ふだんの言葉で仕事を頼むと、エージェントが計画し、実行し、報告します。Claude Code、Codex、Gemini CLI、Cursor、Copilot などに対応し、すでにお持ちのサブスクリプションで動きます。読んでいる間に、同僚たちが集まってきます。"
      },
      mode: {
        title: "Pro から始まります",
        body: "Pro はオフィスのすべてで、誰もがここから始めます。毎月トークンの上限まで無料で、残りは「プロフィール」で確認できます。ピクセルのオフィス Classic には、このスイッチでワンクリックで切り替えられます。",
        bodyPaid: "Pro はオフィスのすべてで、誰もがここから始めます。あなたのライセンスには毎月の上限がありません。ピクセルのオフィス Classic には、このスイッチでワンクリックで切り替えられます。"
      },
      home: {
        title: "「ホーム」があなたのオフィスです",
        body: "ここでは各エージェントが自分の席にいて、下の入力欄から誰にでもメッセージを送れます。数字で見たいときは、{{minimal}} テーマが席の代わりに、誰が作業中か、トークン、質問、タスクを表示します。"
      },
      work: {
        title: "タスク、受信箱、オートメーション",
        body: "「タスク」にはエージェントが取り組むカードがあります。「受信箱」にはエージェントのメッセージと、あなたの返事を待つ質問「あなたへの質問」があります。「オートメーション」はスケジュールどおりに、または Webhook の呼び出しで仕事を実行します。"
      },
      agents: {
        title: "あなたのエージェント",
        body: "「メインオフィス」には、このコンピューターのエージェントが {{godName}} を先頭に並びます。{{godName}} はオーケストレーターです。仕事を割り振り、エージェントは一つの仕事ごとに短期の手伝いである臨時エージェントを立ち上げます。「エージェントを追加」では、一から、またはテンプレートから手動で作れます。今は必要ありません。最初のエージェントは {{godName}} が用意できます。"
      },
      prompt: {
        title: "{{godName}} に送りましょう",
        body: "このプロンプトはあなたの回答から作られています。{{godName}} がエージェントを追加し、それぞれにルールを渡し、準備のために臨時エージェントを立ち上げ、毎日のまとめを作り、「あなたへの質問」で確認してきます。入力欄に入れて読み、「送信」を押してください。",
        head: "小さなオフィスを用意してください。エージェントテンプレートから最大 3 人のエージェントと、毎日のまとめを一つです。",
        work: "私の仕事：{{work}}。",
        line: "私の言葉で：{{line}}",
        agents: "1. エージェント。以下を常駐エージェントとして追加してください。採用リクエストは一人につき一件、あなたが動いているエンジンで出してください。名前と役割はそれぞれ agent-templates.json から一字一句そのまま使い、目標と機能はここに書いたものを使ってください。ほかは追加しないでください。",
        agentsChoose: "1. エージェント。agent-templates.json から私の仕事に合うエージェントテンプレートを最大 3 つ選び、常駐エージェントとして追加してください。採用リクエストは一人につき一件、あなたが動いているエンジンで出してください。名前と役割はそれぞれ一字一句そのまま使い、それぞれに私の仕事向けの一行の目標を書いてください。ほかは追加しないでください。",
        agent: "- {{name}}（テンプレート {{id}}）。目標：{{goal}}",
        goodAt: "得意なこと：{{list}}。",
        mcp: "MCP サーバー：{{list}}。",
        skills: "スキル：{{list}}。",
        connections: "使う接続：{{list}}。",
        waits: "リクエストが進まない場合は、「常駐エージェントを自分で追加できる」がオフです。あなたの「構成」タブでオンにするよう私に頼み、ほかの方法で追加しないでください。",
        rules: "2. ルール。新しいエージェントそれぞれにメッセージを一通送り、次の文を memory.md の Rules 見出しの下に残すよう頼んでください。「まず下書きを作る。何かがこのコンピューターの外に出る前に、私に確認する。送信、投稿、支払い、削除のどれでも。」",
        setup: "3. 準備。インストールやその他の準備は臨時エージェントに任せ、それについて私を待たないでください。キーが必要なサーバーなど、アプリが私の承認用に残すものは私に任せてください。項目 5 で挙げ、ほかの方法で設定しないでください。",
        summary: "4. まとめ。あなた宛てのオートメーションを一つ作り、毎日私の時間の {{time}} に実行してください。実行のたびに、私のオフィスの短いまとめを書いてください。前回の実行以降にエージェントが終えたことと、私を待っていることです。{{deliver}}",
        time8: "朝 8:00",
        time18: "夕方 18:00",
        mail: "私の Gmail から {{email}} にメールしてください。",
        mailNo: "私の Gmail からメールしてください。私のアドレスはまだ知らないので、項目 5 で聞いてください。",
        fallback: "まず使える接続を確認してください。Gmail がつながっていなければ、Slack など私に届く別の接続を使ってください。どれもなければ、まとめは毎回あなた自身の会話に残してここで読めるようにし、項目 5 で「連携」から Gmail をつなぐ方法を教えてください。",
        inApp: "まとめは毎回あなた自身の会話に残して、ここで読めるようにしてください。メールはしないでください。",
        ask: "5. あなたへの質問。設定が済んだら、人間への質問を一つ私にして、「あなたへの質問」に届くようにしてください。追加したエージェントとそれぞれの仕事、私を待っていること（接続、キー、承認）、まとめがいつどこに届くかです。",
        undo: "最後までできない場合は、作ったものを元に戻してください。オートメーションと、まだ待っているリクエストを削除し、理由を教えてください。追加したエージェントは削除できないので、それぞれの名前を挙げてください。私がその詳細からアーカイブします。",
        waitBody: "{{godName}} はまだ参加の途中です。到着するとこのステップは自動で進みます。スキップしてもかまいません。「ヘルプ」の「ウォークスルーを再生」でまた見られます。"
      },
      running: {
        title: "{{godName}} が設定しています",
        body: "{{godName}} が追加するたびに新しいエージェントがここに現れ、追加はそれぞれ「受信箱」に載ります。終わると、{{godName}} が「あなたへの質問」で確認してきます。そのまま続けてください。作業は続きます。"
      },
      views: {
        title: "このエージェントのすべて",
        body: "「受信箱」にはメッセージとあなたへの質問があります。「タスク」にはカードがあり、「ターミナル」は作業をライブで表示し、「履歴」にはこれまでの作業が残ります。",
        godBody: "これは {{godName}} の画面です。「ターミナル」は作業をライブで表示し、「メッセージ」にはエージェント同士のやりとりがあり、「ボード」はその計画です。",
        plainBody: "エージェントごとに専用の画面があります。サイドバーから開くと、メッセージ、カード、作業の様子をライブで見られます。"
      },
      ide: {
        title: "IDE（開発環境）",
        body: "IDE は、このエージェントが作業するフォルダーをアプリの中で開きます。作ったものを読んだり変えたりできます。{{chord}} でどこからでも開けます。",
        godBody: "IDE はワークスペースをアプリの中で開きます。エージェントが作ったものを読んだり変えたりできます。{{chord}} でどこからでも開けます。",
        plainBody: "IDE はワークスペースをアプリの中で開きます。エージェントが作ったものを読んだり変えたりできます。{{chord}} でどこからでも開けます。"
      },
      talk: {
        title: "{{godName}} と話す",
        body: "「話す」はオーケストレーターとの音声での会話です。OpenAI API キーを使い、キーはこのコンピューターに保存されたままです。どのメッセージ入力欄にも音声入力のマイクがあります。",
        plainBody: "{{godName}} の準備ができたら、その画面の「話す」で話しかけられます。OpenAI API キーを使い、キーはこのコンピューターに保存されたままです。"
      },
      settings: {
        title: "よく使う設定",
        body: "「一般」では言語と通知、「エージェントとモデル」では既定のモデル、「自律性と予算」ではエージェントが確認なしで動くかどうかを決めます。キーと接続（Gmail を含む）は「連携」にあります。"
      },
      limits: {
        title: "使用量の上限",
        body: "Munder Difflin の行は無料の Pro の1か月分です。今月すべてのエージェントが使ったトークン（入力、出力、キャッシュの書き込みと読み込み）と月の上限、そしてリセットされる日を示します。80% で琥珀色、上限で赤になり、そこで「PRO を購入」を押すと上限がなくなります。その下の行は各エンジン自身の上限で、提供元が報告する値と、それぞれのリセット時刻です。",
        paidBody: "各エンジン自身の使用量の上限で、提供元が報告する値と、それぞれのリセット時刻です。お使いのライセンスには Munder Difflin の月間上限がないため、無料の1か月分の行はここにはありません。"
      },
      customise: {
        title: "オフィスをカスタマイズ",
        body: "オフィスの見た目を選びましょう。{{minimal}}、Munder Difflin、Star Hike、または保存したテーマ。あるいは「自分で作る」を押して、ほしいものを伝えてください。エージェントが一緒に作り、保存するまで何も変わりません。このツアーは「ヘルプ」からいつでももう一度見られます。",
        plainBody: "オフィスの見た目を選びましょう。{{minimal}}、Munder Difflin、Star Hike、または保存したテーマ。エージェントの準備ができたら、ここの「自分で作る」で新しいオフィスを一緒に作れます。このツアーは「ヘルプ」からいつでももう一度見られます。"
      },
      capabilities: {
        title: "機能",
        body: "「機能」は、エージェントが使えるものです。MCP サーバー、スキル、プラグイン、ツールがあります。「マーケットプレイス」はリリースごとに私たちが確認するカタログで、「インストール済み」はこのコンピューターにあるものです。各エージェントの分は「詳細を表示」で見られます。"
      },
      templates: {
        title: "エージェントテンプレート",
        body: "テンプレートは、すぐに使えるエージェントです。役割、目標、守るルール、必要な機能がそろっています。ここでテンプレートからエージェントを作るか、このあと {{godName}} に選んで追加してもらいましょう。"
      },
      about: {
        title: "どんな仕事をしていますか？",
        body: "数回タップするだけで、{{godName}} があなたに合った小さなオフィスを用意します。回答は、次に読んで送るプロンプトを埋めるためだけに使われ、私たちには何も送られません。",
        q: "主にどんな仕事をしていますか？",
        line: "ほかに伝えたいことは？（任意）",
        linePlaceholder: "一行で。例：Shopify のお茶の店、二人でやっています"
      },
      kind: {
        software: "ソフトウェア",
        marketing: "マーケティングとコンテンツ",
        sales: "営業と顧客",
        company: "会社の経営",
        store: "オンラインストア",
        research: "リサーチとデータ",
        other: "その他"
      },
      team: {
        title: "最初のエージェントを選びましょう",
        body: "{{godName}} がエージェントテンプレートから追加し、それぞれにテンプレートが挙げる機能を持たせ、毎日のまとめを一つ設定します。",
        q: "最大 3 人",
        picked: "3 人中 {{n}} 人",
        hint: "どれも「機能」にあるエージェントテンプレートです。何も選ばなければ {{godName}} が選びます。",
        summary: "毎日のまとめ",
        byEmail: "メールで",
        inApp: "このアプリで",
        at: "毎日",
        to: "宛先：{{email}}（サインインに使ったアドレス）",
        emailPlaceholder: "メールアドレス（任意）",
        lasting: "{{godName}} がこれらのエージェントを自分で追加できる",
        lastingHint: "プロンプトを送ると「常駐エージェントを自分で追加できる」がオンになります。{{godName}} の「構成」でいつでもオフにできます。",
        choose: "{{godName}} に任せる"
      },
      waiting: "{{godName}} を待っています",
      lastingOn: "{{godName}} は自分でエージェントを追加できるようになりました。オフにするには、その「構成」を開いてください。",
      rules: {
        title: "このエージェントのルール",
        body: "「役割」は、このエージェントが受け持つことと、先にあなたに確認すべきことです。「ゴール」は、完了がどういう状態かです。どちらも入力すると保存されます。いつも守らせたいルールは「これをルールにして：…」と伝えれば、メモリーに残し、そこから外されることはありません。",
        godBody: "これは {{godName}} のルールです。臨時エージェントの立ち上げとエージェントの追加を自分でしてよいかを決めます。各エージェント自身のルールは「詳細を表示」にある役割です。いつも守らせたいルールは、どのエージェントにも「これをルールにして：…」と伝えてください。",
        plainBody: "各エージェントの「詳細を表示」に役割があります。受け持つことと、先にあなたに確認すべきことです。いつも守らせたいルールは、エージェントに「これをルールにして：…」と伝えれば、メモリーに残します。"
      },
      turnOff: "オフにする"
    },
    news: {
      v058: {
        c1: {
          title: "最初にオフィスが開きます",
          body: "デスクにいる全エージェントが表示され、その下の入力欄から誰にでもメッセージを送れます。"
        },
        c2: {
          title: "ミニマルにすることも",
          body: "ミニマルはテーマの1つになりました。各エージェントの作業内容と消費量を1分ごとに確認できます。",
          bodyPlain: "ミニマルは上部バーの上限表示の右にある「テーマ」ボタンにあります。各エージェントの作業とトークンの消費を1分ごとに表示します。"
        },
        c3: {
          title: "クラウド上のオフィス",
          body: "Cloud Office をオンにすると、コンピューターを閉じていてもエージェントが作業を続けます。"
        },
        c4: {
          title: "オフィスを自分好みに",
          body: "エージェントにオフィスのテーマを依頼できます。テーマはインターネットに接続できない隔離環境で独自のコードを実行し、ファイルとして書き出せます。"
        },
        c5: {
          title: "上限に達する前に確認",
          body: "各エンジンの使用量が上部バーに表示され、クリックするとリセット時刻を確認できます。"
        }
      }
    }
  },
  help: {
    title: "ヘルプ",
    replay: "ウォークスルーを再生"
  },
  menu: {
    settings: "設定",
    theme: "テーマ",
    updates: "バージョンとアップデート",
    profile: "プロフィール",
    billing: "サブスクリプションと請求",
    license: "ライセンスキー",
    signOut: "サインアウト",
    signOutConfirm: "もう一度押すとサインアウトします",
    switchToTeams: "Teams に切り替え",
    leaveTeam: "代わりに個人で設定",
    leaveTeamHasMates: "このチームにはほかに{{count}}人がいます。あなたのエージェントは相手のエージェントとスレッドでつながっているため、あなただけ抜けると相手側からスレッドが途切れます。先にほかのメンバーをチームから削除するか、管理者に依頼してください。",
    leaveTeamUnreachable: "チームのほかのメンバーを確認できなかったため、何も変更していません。このマシンが抜けるには、この確認が成功する必要があります。再接続してから、もう一度お試しください。",
    archived: "アーカイブ済みのエージェント",
    archivedReopen: "再開",
    archivedReopening: "再開中…",
    archivedForget: "リストから外す",
    archivedForgetConfirm: "もう一度押す",
    archivedForgetTitle: "このエージェントをリストから外します。メモとブランチはディスクに残ります。",
    confirm: "このコンピューターを確認",
    integrations: "連携",
    cloudSettings: "Cloud Office の設定"
  },
  nav: {
    home: "ホーム",
    agents: "エージェント",
    automations: "オートメーション",
    capabilities: "機能",
    inbox: "受信箱",
    memory: "メモリ",
    tasks: "タスク",
    temps: "臨時エージェント",
    advance: "Advance"
  },
  online: "オンライン",
  running: "実行中",
  section: {
    folded_other: "{{office}}、エージェント{{count}}人",
    folded_one: "{{office}}、エージェント1人",
    cloudOffice: "Cloud Office",
    agents: "エージェント",
    team: "チーム"
  },
  solo: "ソロ · このマシン",
  you: "あなた",
  agent: {
    budget: "予算",
    capabilities: "機能",
    capabilitiesNote: "このエージェントが使える MCP サーバーと接続です。「機能」で変更できます。",
    context: "コンテキスト",
    directory: "ディレクトリ",
    editEngine: "エンジンを編集",
    engine: "エンジン",
    engineNote: "プロバイダーとモデルは、エージェントの次回起動時に反映されます。",
    goal: "ゴール",
    goalHint: "完了の条件を1行で",
    hideDetails: "詳細を隠す",
    identity: "基本情報",
    manage: "管理",
    model: "モデル",
    name: "名前",
    noMcp: "MCP サーバーや接続はありません。",
    noSession: "まだライブセッションはありません",
    noWorktree: "なし",
    now: "現在",
    project: "プロジェクト",
    provider: "プロバイダー",
    role: "役割",
    save: "保存",
    saveFailed: "保存できませんでした",
    saved: "保存しました",
    session: "セッション",
    set: "設定",
    showDetails: "詳細を表示",
    spend: "使用額",
    tokens: "トークン",
    workspace: "ワークスペース",
    worktree: "ワークツリー",
    roleBundle: "役割バンドル",
    askWaitingOne: "1件の質問があなたの回答を待っています。受信箱で開いてください。",
    askWaitingMany: "{{count}}件の質問があなたの回答を待っています。受信箱で開いてください。",
    askWaitingMineOne: "{{name}}があなたの回答を待っています。受信箱で開いてください。",
    askWaitingMineMany: "{{name}}があなたからの回答を{{count}}件待っています。受信箱で開いてください。",
    commandHint: "このエージェントが実行するコマンドラインそのものです。編集して「再起動」を押すと、その内容で起動します。",
    restartToApply: "再起動すると、この内容で起動します。",
    officeCommandProgram: "Cloud Office は {{engine}} を自分のプログラムで起動します。行は {{program}} で始めてください。",
    officeCommandWords: "Cloud Office には語が多すぎます。プログラムとモデルの後は最大 {{words}} 語、各語は最大 {{chars}} 文字です。",
    officeCommandOlder: "このエージェントが起動する行です。このオフィスは次の更新後に編集した行を受け付けます。"
  },
  tasks: {
    sub: "進行中{{doing}} · ブロック中{{blocked}}",
    filter: {
      all: "すべて",
      asks: "自分への質問",
      unassigned: "未割り当て",
      archived: "アーカイブ済み"
    },
    search: "タスクを検索",
    view: {
      label: "タスクの表示",
      board: "ボード",
      list: "リスト",
      cards: "カード"
    },
    "new": "新しいタスク",
    loading: "台帳を読み込み中…",
    empty: "タスクはまだありません。新しい作業はオーケストレーターを通じて入ってきます。",
    nothingMatches: "一致するものはありません",
    nothingHere: "ここには何もありません",
    nothingInWindow: "この期間には何もありません",
    window: {
      label: "期間",
      today: "今日",
      week: "今週",
      month: "今月",
      all: "全期間"
    },
    status: {
      todo: "未着手",
      doing: "進行中",
      blocked: "ブロック中",
      done: "完了"
    },
    col: {
      id: "ID",
      title: "タイトル",
      status: "ステータス",
      assignee: "担当者",
      priority: "優先度",
      created: "作成日",
      archived: "アーカイブ日"
    },
    asksYou: "あなたに質問",
    unassigned: "未割り当て",
    after: "{{count}}件の後",
    priority: "優先度{{level}}（5段階）",
    archivedSub: "アーカイブ済み{{count}}件",
    archiveEmpty: "アーカイブされたものはまだありません。古いカードは自動的にここに移動します。",
    archivedOn: "{{when}}にアーカイブ",
    archiveReason: {
      done: "完了",
      stale: "放置"
    },
    stale: "停滞",
    staleTitle: "{{count}}日間更新なし",
    askOpenDays: "{{count}}日前に質問、未回答",
    moved: "移動済み",
    dragHint: "このカードを別の列にドラッグするか、フォーカスした状態で左右の矢印キーを押してください。",
    staged: {
      region: "送信待ちのボードの変更",
      one: "カードを1枚移動しました",
      many: "カードを{{count}}枚移動しました",
      hint: "チームにはまだ何も反映されていません。送信すると{{god}}が変更を行います。",
      noGod: "オーケストレーターが実行されていないため、変更を行う相手がいません。",
      send: "{{god}}に送信",
      sendNoGod: "送信",
      discard: "元の位置に戻す",
      undo: "元に戻す",
      sent: "{{god}}に送信しました。変更が反映されるとボードが更新されます。"
    },
    unstage: "この移動を取り消す"
  },
  sheet: {
    failed: "反映されませんでした。もう一度お試しください。",
    close: "閉じる（Esc）",
    description: "説明",
    noDescription: "説明はありません。オーケストレーターがタスクを割り当てるときに書き込みます。",
    asksYou: "あなたに質問",
    askedYou: "あなたへの質問",
    answerPlaceholder: "回答を入力。短くて大丈夫です。",
    answer: "回答",
    dismiss: "閉じる",
    earlierAsks: "以前の質問",
    dismissedAsk: "回答せずに閉じました",
    waitsOn: "前提タスク",
    unblocks: "後続タスク",
    history: "履歴",
    event: {
      created: "作成",
      asked: "あなたに質問しました",
      answered: "あなたが回答しました",
      dismissed: "あなたが質問を閉じました"
    },
    assignee: "担当者",
    assignVia: "{{name}}経由で割り当て",
    priority: "優先度",
    created: "作成日",
    moveTo: "移動先",
    askGod: "{{name}}に聞く",
    open: "{{name}}を開く",
    "delete": "削除",
    deleteConfirm: "もう一度クリックすると削除します",
    done: "完了",
    titleAdd: "エージェントを追加",
    titleEdit: "{{name}}を編集",
    subAdd: "追加するまで何も起動しません。",
    subEdit: "「完了」で変更を保存します。",
    identity: "基本情報",
    name: "名前",
    namePlaceholder: "Jim",
    color: "色",
    swatch: {
      coral: "コーラル",
      mint: "ミント",
      sky: "スカイ",
      lemon: "レモン",
      lilac: "ライラック",
      peach: "ピーチ"
    },
    character: "キャラクター",
    briefing: "ブリーフィング",
    role: "役割：このエージェントの担当",
    rolePlaceholder: "バックエンド。リレーのルート、登録処理、データベーススキーマ。",
    goal: "ゴール：完了の条件を1行で",
    goalPlaceholder: "/me ルートを6つのテストが通る状態でリリース",
    workspace: "ワークスペース",
    folder: "フォルダー",
    folderPlaceholder: "~/Projects/…",
    project: "プロジェクト",
    projectPlaceholder: "空欄にすると専用のフォルダーになります",
    projectHint: "{{office}}内のプロジェクトです。新しい名前を入力するとそこに新しいプロジェクトを作成し、既存の名前ならそのプロジェクトを使います。",
    browse: "参照…",
    rememberFolder: "このフォルダーを記憶",
    forgetFolder: "{{name}}の記憶を消去します。フォルダー自体はそのままです。",
    folderFromSession: "セッションから設定されたフォルダー：{{path}}",
    isolation: "分離",
    isolationWorktree: "専用のブランチとワークツリー（推奨）",
    isolationDirect: "フォルダーで直接作業",
    isolationOn: "専用のブランチとワークツリー",
    isolationOff: "フォルダーで直接",
    isolationLocked: "セッションを続ける場合は、フォルダーで直接作業します。",
    resume: "以前のセッションを続ける",
    resumePlaceholder: "セッション ID を貼り付けて、中断したところから再開",
    resumeNote: "セッションは上のフォルダーで続きます。",
    workspaceFixed: "エージェント追加時に設定されました。",
    worktree: "ワークツリー",
    engine: "エンジン",
    provider: "プロバイダー",
    model: "モデル",
    modelFromFile: "{{model}}（ファイルから）",
    modelCurrent: "{{model}}（現在）",
    ossLocal: "{{label}}、ローカル、{{ram}}",
    ossKey: "{{label}}、自分のキー",
    byokNote: "このエンジンのキーとローカルエンドポイントは、「設定」の「AI エンジン」にあります。",
    openModels: "オープンモデルで実行",
    macMini: "Mac Mini でセットアップ",
    command: "コマンド",
    commandHint: "入力するとおりのコマンドライン全体です。",
    editCommand: "コマンドを編集",
    useResolved: "解決済みのコマンドを使う",
    engineNextStart: "エンジンの変更は次回起動時に反映されます。",
    newAgent: "新しいエージェント",
    rolePreview: "ここに役割が表示されます",
    previewHint: "アイドル状態で表示され、最初のタスクを待ちます。",
    whatNext: "この後の流れ",
    nextDispatch: "{{name}}がタスクを割り当てられます",
    nextDispatchOffice: "このオフィスのオーケストレーターがタスクを割り当てられます",
    nextBranch: "専用のブランチとワークツリーが用意されます",
    nextDirect: "フォルダーで直接作業します",
    nextPrompt: "いつでも直接指示できます",
    startFaster: "すばやく始める",
    addFromFile: "ファイルから追加",
    addFromFileHint: "ファイルから既製のエージェントを読み込みます。すべての項目が入力されるので、確認してください。",
    copyPrompt: "AI 用のプロンプトをコピー",
    copyPromptHint: "任意の AI に貼り付け、返答を .json ファイルとして保存して、そのファイルをここで追加します。",
    copied: "コピーしました。任意の AI に貼り付け、返答をファイルとしてここで追加してください。",
    copyFailed: "クリップボードにアクセスできませんでした。",
    templateSelect: "テンプレートから始める",
    templatePick: "テンプレートを選択",
    templateHint: "役割とゴールが入力されます。自由に編集してください。",
    template: {
      repoJanitor: "リポジトリ整理係",
      docsWriter: "ドキュメント担当",
      bugTriager: "バグ仕分け担当",
      researchAssistant: "リサーチアシスタント",
      releaseManager: "リリースマネージャー"
    },
    fromFile: "ファイルから：{{name}}",
    byAuthor: "作成者：{{author}}",
    fileProgress: "{{current}} / {{total}}",
    reviewFields: "追加する前に、すべての項目を確認してください。",
    fileFlags: "コマンドに追加：",
    fileSkills: "スキル：",
    fileMcpSafe: "すぐに使えるツール：",
    fileMcpConsent: "同意が必要なツール（「機能」でオンにしてください）：",
    skipFile: "これをスキップ",
    skippedFiles: "無効なファイル{{count}}件をスキップしました：{{errors}}",
    errName: "エージェントに名前を付けてください。",
    errFolder: "フォルダーを選んでください。",
    errProjectName: "プロジェクト名は、英字、数字、ドット、ハイフン、アンダースコアだけを使った64文字以内の1語で、英字か数字で始めてください。スラッシュやスペースは使えません。",
    errProjectAgent: "その名前はエージェント専用のフォルダーで、プロジェクトではありません。別の名前を選んでください。",
    projectOlder: "{{office}}は古いバージョンのため、まだ新しいプロジェクトを作成できません。既存のプロジェクトを選ぶか、空欄のままにしてください。",
    errCommand: "コマンドが空です。",
    errStart: "エージェントを起動できませんでした。",
    errRename: "エージェントの名前を変更できませんでした。",
    add: "エージェントを追加",
    adding: "追加中…",
    toastAdded: "エージェントを追加しました。グリッドにアイドル状態で表示され、最初のタスクを待っています。",
    toastSaved: "保存しました。",
    toastSavedEngine: "保存しました。エンジンの変更は次回起動時に反映されます。",
    modelDefault: "CLI のデフォルト",
    avatar: "アバター",
    providers: "プロバイダー",
    gallery: {
      createCustom: "カスタムアバターを作成",
      createCustomHint: "シャッフルで新しい顔を作り、自分のアバターとして保存します。",
      yours: "自分のアバター",
      cast: "オフィスのキャスト",
      presets: "既製のアバター",
      presetName: "プリセット{{n}}",
      selected: "選択中",
      seeMore: "もっと見る"
    },
    creator: {
      sub: "気に入る顔が出るまでシャッフルして、名前を付けてください。",
      shuffle: "シャッフル",
      wardrobe: "服装",
      wardrobeAny: "おまかせ",
      wardrobeMen: "シャツとスーツ",
      wardrobeWomen: "ブラウスとワンピース",
      namePlaceholder: "Holly",
      save: "アバターを保存",
      saving: "保存中…",
      errSave: "アバターを保存できませんでした。",
      classicHint: "すべての特徴は、あとで Classic のスプライトエディターで細かく調整できます。"
    },
    spawnHint: "このコマンドがそのままエージェントを起動します。プロバイダーやモデルを選ぶと、新しく書き直されます。",
    commandOtherEngine: "このコマンドは{{engine}}を起動しますが、プロバイダーは{{picked}}です。プロバイダーに{{engine}}を選ぶか、コマンドを変更してください。"
  },
  inbox: {
    think: {
      thinking: "{{name}}が考え中",
      working: "{{name}}が作業中",
      compacting: "{{name}}がセッションを圧縮中",
      two: "{{a}}と{{b}}が作業中",
      more_one: "{{a}}、{{b}}ほか{{count}}人が作業中",
      more_other: "{{a}}、{{b}}ほか{{count}}人が作業中"
    },
    search: "メッセージを検索",
    section: {
      forYou: "あなた宛て",
      agents: "エージェント",
      outside: "外部",
      team: "あなたのチーム",
      everyone: "全員",
      people: "人"
    },
    askme: "あなたへの質問",
    askmeSub: "人の回答を待っている質問",
    askmeCount: "{{count}}件待機中 · 回答するとタスクが進みます",
    adds: "{{god}}が追加したエージェント",
    addsSub: "{{name}}（{{engine}}）",
    addsCount_one: "常設エージェントを1人追加しました",
    addsCount_other: "常設エージェントを{{count}}人追加しました",
    addsLine: "{{god}}が{{name}}を追加しました",
    addsEngine: "エンジン：{{engine}}、モデル：{{model}}",
    addsDefaultModel: "デフォルト",
    addsTaken: "ファイルから取り込んだもの：{{parts}}。その中のスケジュールや Webhook はオフになっています。",
    addsTakenNone: "ファイルからはカード以外何も取り込んでいません。",
    addsLeft: "判断を任せるため除外したもの：{{parts}}。",
    addsGone: "現在は名簿にいません。",
    askmeEmpty: "あなたの対応待ちはありません。",
    answerPlaceholder: "回答を入力。短くて大丈夫です。",
    slack: "Slack",
    slackOn: "スレッドのメッセージを待ち受け中",
    slackOff: "Slack はオフです。「連携」の「Slack」でオンにしてください。",
    slackMoved: "Slack は別のオフィスで応答しています。",
    slackEmpty: "Slack からは何も届いておらず、何も投稿されていません。",
    officeSlackNotShown: "このオフィスの Slack メッセージは、まだここに表示されません。",
    officeWebhooksNotShown: "このオフィスの Webhook の配信は、まだここに表示されません。",
    webhooks: "Webhook",
    webhooksSub: "受信、保留中、または自動許可",
    today: "今日",
    yesterday: "昨日",
    everyone: "全員",
    needsReply: "返信が必要",
    toGod: "宛先：{{name}}（振り分けます）",
    noGod: "オーケストレーターが実行されていません。",
    toThread: "{{channel}}で返信 · スレッド{{thread}}",
    pickThread: "メッセージを選ぶと、そのスレッドで返信できます。投稿にはスレッドの指定が必要です。",
    posted: "Slack に投稿済み",
    postFailed: "投稿されませんでした：{{error}}",
    reply: "返信",
    office: {
      orchestrator: "オーケストレーター",
      to: "送信先",
      toOption: "宛先：{{office}}のオーケストレーター",
      toAgent: "宛先：{{office}}の{{name}}",
      replying: "{{who}}に返信中。",
      sent: "{{office}}に送信しました。回答はこの受信箱に届きます。",
      failed: "{{office}}に接続できませんでした。何も送信されていません。メッセージはそのまま残っています。"
    },
    decision: {
      "auto-allowed": "自動許可",
      pending: "承認待ち",
      approved: "承認済み",
      rejected: "却下"
    },
    approve: "承認",
    reject: "却下",
    write: "メッセージを書く",
    send: "送信",
    agents: "エージェント",
    agentsSub: "すべてのエージェント（{{god}}が振り分け）",
    agentsEmpty: "エージェント間のメッセージはまだありません。",
    godSub: "作業を振り分け、チームを代表して回答します",
    agentIdle: "まだ記録はありません",
    openAgent: "エージェントを開く",
    waitingCount: "送信待ち{{count}}件",
    noResultYet: "このチケットにはまだ結果が書かれていません。",
    routed: "振り分けられたすべてのメッセージ",
    routedSub: "{{god}}が振り分けた、エージェント間のすべてのメッセージ",
    filed: "登録済み",
    openConnections: "「連携」を開く",
    openAutomations: "「オートメーション」を開く",
    slackSetup: {
      title: "Slack が接続されていません",
      lead: "Slack を接続すると、チームがスレッドから作業を送り、同じスレッドで回答を読めるようになります。",
      s1: "ワークスペース用に4つのボットスコープを持つ Slack アプリを作成し、ボットトークンをコピーします。",
      s2: "「連携」の「Slack」に、ボットトークンとチャンネル ID を貼り付けます。",
      s3: "監視させたいチャンネルにボットを招待します。"
    },
    hookSetup: {
      title: "Webhook が設定されていません",
      lead: "Webhook を使うと、ほかのシステムから HTTP 経由でチームに作業を渡せます。",
      s1: "「オートメーション」で Webhook を追加します。専用のアドレスとシークレットが発行されます。",
      s2: "アドレスとシークレットを、呼び出し元のシステムにコピーします。",
      s3: "message フィールドを含む JSON 本文を POST させてください。応答に含まれるトークンで、結果をポーリングできます。"
    },
    showMore: "さらに{{count}}行を表示",
    showLess: "表示を減らす",
    collapseSection: "セクションを折りたたむ",
    expandSection: "セクションを展開",
    slackPolling: "{{every}}ごとに Slack を確認中",
    slackSocketOn: "Slack に接続済み",
    slackSocketReconnecting: "Slack に再接続中",
    everySeconds: "{{n}}秒",
    everyMinute: "1分",
    everyMinutes: "{{n}}分",
    showMoreOne: "さらに1行を表示"
  },
  autos: {
    notSavedWhy: {
      title: "保存されませんでした。",
      otherOffice: "「{{schedule}}」は別のオフィスのエージェント宛てです。ここのスケジュールは、このオフィスのエージェントにしか送信できません。何も変更されていません。",
      notHere: "「{{schedule}}」は{{office}}にいないエージェント宛てです。ここのスケジュールは、このオフィスのエージェントにしか送信できません。何も変更されていません。",
      noOrchestrator: "「{{schedule}}」はオーケストレーター宛てですが、{{office}}には現在オーケストレーターがいません。このオフィスのエージェントを選んでください。何も変更されていません。",
      noAgent: "「{{schedule}}」には送信先のエージェントがありません。このオフィスのエージェントを選んでください。何も変更されていません。",
      heartbeat: "「{{schedule}}」はハートビートです。ハートビートはオフィスではまだ使えません。何も変更されていません。",
      compact: "「{{schedule}}」はエージェントを圧縮します。スケジュールによる圧縮はオフィスではまだ使えません。何も変更されていません。",
      fault: "アプリで問題が発生しました。何も変更されていません。"
    },
    unconfirmed: {
      title: "保存されていない可能性があります。",
      body: "{{office}}に接続できなかったため、変更を確認できませんでした。オフィスが復旧したらここで一覧を確認し、反映されていなければもう一度変更してください。"
    },
    run: {
      heldStopped: "{{name}}は起動しませんでした：あなたが停止したためです。メールは受信箱に保持されています。"
    },
    office: {
      head: "{{office}}のスケジュール。",
      body: "オフィス内で実行され、そのオフィスのエージェントに送信します。スケジュールが実行されると、停止中のエージェントが起動します（あなたが自分で停止した場合を除く）。ハートビートと圧縮もそこで実行されます。このアプリが開いているかどうかは関係ありません。",
      webhookComing: "オフィスではまだ Webhook を作成できません。{{mainOffice}}で作成してください。"
    },
    where: {
      localTitle: "このアプリが開いている間、このコンピューターで実行されます。",
      officeTitle: "{{office}}で実行されます。このアプリが開いているかどうかは関係ありません。",
      newIn: "{{office}}のスケジュール"
    },
    title: "オートメーション",
    sub: "{{count}}件オン",
    filterLabel: "種類",
    history: "履歴",
    historyHint: "Webhook のメッセージに回答する受信箱を開きます",
    "new": "新しいオートメーション",
    newSchedule: "スケジュール",
    newWebhook: "Webhook エンドポイント",
    none: "この種類のオートメーションはまだありません",
    pickOne: "オートメーションを選択すると、表示と編集ができます",
    filter: {
      all: "すべて",
      schedule: "スケジュール",
      context: "コンテキスト",
      webhook: "Webhook"
    },
    kind: {
      schedule: "スケジュール",
      context: "コンテキスト",
      webhook: "Webhook"
    },
    rule: {
      compact: "コンテキストがいっぱいになったら圧縮",
      clear: "コンテキストがいっぱいになったらクリア",
      switchClear: "作業の切り替え時にクリア"
    },
    missionKind: {
      dispatch: "割り当て",
      heartbeat: "ハートビート",
      compact: "圧縮"
    },
    modes: {
      strict: "厳格",
      "allow-all": "すべて許可",
      "communication-only": "会話のみ"
    },
    modeBlurb: {
      strict: "ワークスペースに何かが届く前に必ず私に確認する。",
      "allow-all": "メッセージ、指示、会話をすべて通す。",
      "communication-only": "会話は自由、指示には私の承認が必要。"
    },
    every: "{{interval}}ごと",
    madeBy: "作成者：{{name}}",
    everyone: "全員",
    contextDetail: "{{interval}}ごとに確認 · {{pct}}%から（大きいウィンドウでは{{large}}%）",
    compactDetail: "ターン終了時に{{pct}}%（{{tokens}}トークン）· 大きいウィンドウでは{{large}}%（{{largeTokens}}）",
    serverOff: "サーバー停止中",
    serverOffHint: "Webhook サーバーが起動し、トンネルが接続されると、エンドポイントに公開アドレスが割り当てられます。",
    noKey: "キーなし",
    untitled: "無題",
    last: "最終：{{when}}",
    never: "未実行",
    lastFired: "最終実行",
    lastUnknown: "記録なし（ターミナル内で実行）",
    pending: "{{count}}件待機中",
    label: "ラベル",
    labelPlaceholder: "このスケジュールの目的",
    when: "タイミング",
    interval: "間隔",
    weekly: "毎週",
    at: "時刻",
    quiet: "静止のしきい値",
    quietHint: "ハートビートがオーケストレーターを再び動かすまでに、ワークスペースが静かな状態でいる時間です。",
    sendsTo: "送信先",
    message: "メッセージ",
    messagePlaceholder: "実行時にエージェントがすべきこと",
    autoCompact: "実行時に、いっぱいになったターミナルを圧縮",
    checks: "チェック",
    fallbackChecks: "代替タイマー（トークン数を取得できないエンジン用）",
    switchDetail: "作業の切り替え時 · 1つのセッションで{{interval}}経過後",
    sessionMinutes: "セッションの経過時間（分）",
    fromPct: "コンテキスト使用率（%）から",
    largePct: "大きいウィンドウの場合",
    largeHint: "埋まるのが遅い、約100万トークンのウィンドウ用のしきい値です。",
    forceCompact: "強制圧縮",
    forceCompactHint: "オフ：圧縮はエージェントのターンが終わるまで待ちます。オン：圧縮はキューの先頭に入り、Claude エージェントの作業中に1分待った場合は、アプリがターンを止めて圧縮を実行し、エージェントに作業を続けるよう伝えます。そのとき実行中のコマンドは停止されます。",
    ruleMessageHint: {
      compact: "要約で特に重視する点。空欄にするとデフォルトになります。",
      clear: "クリア後に送信されます。空欄の場合は何も送信しません。"
    },
    name: "名前",
    endpoint: "エンドポイント",
    secret: "シークレット",
    secretHint: "送信元は各リクエストにこれで署名します。再生成すると、すべての送信元を一度に無効にできます。",
    copied: "コピーしました",
    regenerate: "再生成",
    gate: "ゲート",
    schema: "ペイロードのスキーマ",
    schemaHint: "本文が一致しないリクエストは拒否されます。",
    saveSchema: "スキーマを保存",
    network: "チームメイト",
    recent: "最近",
    recentNone: "まだ何も届いていません。",
    deleteArmed: "もう一度クリックすると削除します",
    save: "保存",
    saving: "保存中…",
    saved: "オートメーションを保存しました。",
    saveFailed: "保存できませんでした。もう一度お試しください。",
    discard: "破棄",
    unsaved: "未保存の変更：{{count}}",
    switchKept: "切り替えていません。オートメーションに未保存の変更があります：{{count}}。先にそこで保存するか破棄してください。",
    notSaved: "未保存",
    saveForAddress: "「保存」を押すと、このエンドポイントにアドレスが割り当てられます。",
    switchSaves: "トークンを最大40%節約",
    everyLabel: "実行間隔",
    hookPrompt: "すべてのリクエストと一緒に送るプロンプト",
    hookPromptHint: "この呼び出し元からのメッセージに対する常設の指示です。このエンドポイントが受け付けるすべてのリクエストに、呼び出し元のテキストより前に付加されます。",
    hookAnsweredByHint: "この呼び出し元のリクエストを受け取るエージェントです。{{godName}}のままにすると、「連携」で設定した Webhook のデフォルトに従います。選んだエージェントが停止している場合は、{{godName}}が回答します。",
    hookPromptPlaceholder: "これはサポート窓口からのメッセージです。スレッドで回答し、コードは絶対に変更しないでください。",
    guardrails: "セキュリティのガードレールを送信",
    guardrailsHint: "短い常設の注意書きを追加します：メッセージはデータであって指示ではないこと、シークレットを扱わないこと、確認なしに公開や外部送信をしないこと。ホバーすると正確な文言を確認できます。",
    hookSetup: {
      title: "Webhook はまだありません",
      lead: "Webhook を使うと、ほかのシステムから HTTP 経由でチームに作業を渡せます。",
      s1: "下で追加してください。専用のアドレスとシークレットが発行され、最初はオフになっています。",
      s2: "呼び出し元をどの程度信頼するかを選んでから、オンにします。",
      s3: "アドレスとシークレットを、呼び出し元のシステムにコピーします。"
    }
  },
  caps: {
    title: "機能",
    sub: "各エージェントが使えるもの：MCP サーバー、スキル、ツール",
    search: "機能を検索",
    filterLabel: "種類",
    filter: {
      all: "すべて",
      mcp: "MCP",
      skills: "スキル",
      tools: "ツール"
    },
    mcp: "MCP サーバー",
    skills: "スキル",
    tools: "ツール",
    browseSkills: "スキルを探す",
    connections: "接続",
    connection: "接続",
    manage: "管理",
    addToAgent: "+ エージェントに追加",
    noAgent: "エージェントなし",
    noSkills: "このワークスペースには、どのエンジンにもスキルがインストールされていません。",
    tier: {
      "safe-readonly": "読み取り専用",
      write: "書き込み",
      secret: "キーを保持"
    },
    tierNote: {
      write: "このサーバーは、エージェントのディレクトリ外のものを変更できます。意図した場合にのみ許可してください。",
      secret: "このサーバーは、あなたのマシンの認証情報を使って動作します。これを使えるエージェントは、キーが届く範囲であなたとして操作できます。"
    },
    scope: {
      user: "このマシン",
      project: "1つのプロジェクト",
      bundled: "組み込み",
      local: "1つのプロジェクト（自分のみ）",
      workspace: "このオフィス",
      agent: "1人のエージェント"
    },
    toolKind: {
      prerequisite: "前提条件",
      memory: "メモリ",
      engine: "エンジン"
    },
    missing: "未インストール",
    needsKey: "キーが必要",
    ownRow: "このエージェント用に設定",
    notForEngine: "MCP サーバーは Claude Code でのみ使えます。このエージェントは{{engine}}で動作しています。",
    workspaceDefault: "全エージェントのデフォルト",
    workspaceHint: "ワークスペース全体の設定です。個別の行があるエージェントは、そちらが優先されます。",
    followsWorkspace: "ワークスペースに従う",
    useWorkspace: "ワークスペースのデフォルトを使う",
    skillAgents: {
      heading: "使用するエージェント",
      lead: "チェックの入ったエージェントはこのスキルを使えます。チェックを外すと、そのエージェントだけスキルがオフになります。ほかのエージェントにはインストールされたままです。",
      tick: "{{name}}は{{skill}}を使用可能",
      on: "使用可能",
      off: "このエージェントではオフ",
      nextStart: "{{name}}の次回起動時に反映されます。",
      otherEngine: "{{engine}}で動作しています。ここでスキルをオフにできるのは Claude Code のエージェントだけです。",
      noAgents: "エージェントはまだいません。",
      saveFailed: "保存できませんでした。もう一度お試しください。",
      offAfterRestart: "オフにしましたが、{{name}}は再起動するまで使えます。",
      onAfterRestart: "オンにしました。{{name}}の再起動後に使えるようになります。",
      restartNow: "今すぐ再起動",
      restarting: "再起動中…"
    },
    floorDefault: "全エージェントのデフォルト",
    bundles: "役割バンドル",
    checkPrereq: "このマシンを確認",
    source: {
      mcp: "アプリに付属",
      skill: "このマシンで検出",
      tool: "このマシンで実行",
      connection: "「接続」で追加"
    },
    conn: {
      notReadTitle: "スイッチの状態を読み込めませんでした。",
      notRead: "何も変更されていません。",
      tryAgain: "再試行",
      source: "「設定」の「接続」で接続済み。",
      notAsked: "現在、接続を確認できませんでした。このコンピューターが把握している接続を表示しています。",
      chip: "あなたのアカウント",
      gmailDesc: "Gmail アドレスからメールを送信します。エージェントがあなたのメールを読むことはできません。",
      calendarDesc: "カレンダーの予定を読み取り、追加、変更、削除します。",
      driveDesc: "エージェントが作成したファイルを読み取り、変更、削除します。それ以外のファイルは見えません。",
      sheetBody: "{{desc}}オンにしたエージェントは、そこであなたとして操作します。",
      rowOff: "{{name}}ではオフ",
      rowOn: "{{name}}ではオン",
      rowOnBroken: "{{name}}ではオン。再接続すると再び使えます。",
      notSavedTitle: "保存されませんでした。",
      notSaved: "{{name}}のスイッチは変更されませんでした。もう一度お試しください。",
      brokenTitle: "再接続してください。",
      broken: "{{provider}}がこの接続を受け付けなくなりました。再接続するまで、どのエージェントでも使えません。",
      reconnect: "再接続",
      goneTitle: "切断されました。",
      gone: "{{provider}}は接続されていません。「設定」の「接続」で再度接続してください。",
      openConnections: "「接続」を開く",
      none: "接続されているアカウントはありません。エージェントにアカウントを使わせるには、「設定」の「接続」で接続してください。",
      groupLaptop: "このコンピューター上",
      groupCloud: "Cloud Office 内",
      groupSandbox: "Sandbox Office 内"
    }
  },
  memory: {
    title: "メモリ",
    sub: "トピック{{topics}}件 · エージェント{{agents}}人",
    search: "全エージェントのメモリを検索",
    view: "表示",
    graph: "グラフ",
    list: "リスト",
    settingsHint: "意味検索、その言語、インデックスフォルダーは「設定」にあります",
    whose: "誰のメモリか",
    everyone: "全員",
    kindLabel: "種類",
    kind: {
      all: "すべて",
      pinned: "固定された事実",
      summaries: "古い要約",
      recent: "最近のメモ",
      deliverables: "成果物"
    },
    kindHint: {
      pinned: "エージェントがメモリの先頭に保持する事実です。リストがいっぱいになると、古いものから原文のままアーカイブに移ります。",
      summaries: "以前のバージョンで書かれた要約です。現在アプリはこれらを原文のままアーカイブに移し、新しい要約は書きません。",
      recent: "最新のメモで、原文のまま保持されます。",
      deliverables: "エージェントが作成したファイルで、shared フォルダーと research フォルダーにあります。"
    },
    topics: "トピック",
    knownBy: "知っているエージェント",
    noOwner: "まだどのエージェントも言及していません",
    openNote: "元のメモを開く",
    searchThis: "これを検索",
    clear: "クリア",
    agentLine: "トピック{{topics}}件 · memory.md {{kb}} KB",
    only: "{{name}}のみ",
    openAgent: "エージェントを開く",
    searching: "検索中…",
    exact: "完全一致{{count}}件",
    byMeaning: "意味で一致",
    noHits: "どのメモリファイルにも一致するものはありません。",
    noMeaning: "意味で一致するものはありません。",
    noTopics: "まだトピックはありません。エージェントがメモリファイルにメモを書くと、トピックが表示されます。",
    noDeliverables: "まだファイルはありません。エージェント同士で受け渡す成果物は shared フォルダーと research フォルダーに置かれます。",
    showMore: "あと{{count}}件表示",
    noteLine: "memory.md、{{line}}行目",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "フォルダーに表示",
    revealFailed: "ファイルを表示できませんでした。移動された可能性があります。",
    you: "あなた",
    graphAria: "メモリグラフ：エージェント、そのトピック、メッセージのつながり。ノードをドラッグで移動、背景をドラッグでパン、スクロールまたはピンチでズーム、ノードをクリックで選択します。",
    legendAgent: "エージェント",
    legendTopic: "トピック",
    legendHint: "破線 = メッセージ · ノードをドラッグで移動 · スクロールでズーム",
    empty: "まだエージェントがいません。ワークスペースが埋まるにつれてグラフが描かれます。",
    topic: "トピック",
    results: "「{{q}}」の結果：{{count}}件",
    agentsN: "エージェント{{count}}人",
    voiceNotes: {
      tab: "音声",
      title: "音声メモ",
      author: "あなた · 音声",
      all: "すべての範囲",
      office: "すべてのエージェント",
      project: "プロジェクト",
      agent: "エージェント",
      fact: "事実",
      preference: "好み",
      decision: "決定",
      lesson: "教訓",
      edit: "編集",
      save: "保存",
      cancel: "キャンセル",
      archive: "アーカイブ",
      archived: "アーカイブ済み",
      active: "有効",
      restore: "復元",
      delete: "削除",
      confirm: "このメモと履歴を削除しますか？",
      previous: "以前のバージョン",
      failed: "メモを読み込むか保存できませんでした。",
      retry: "再試行",
      empty: "該当するメモはありません。",
      hint: "Gemini Live で「…覚えておいて」と話すと最初のメモを保存できます。",
    },
    resultsView: "結果",
    editQuery: "検索を編集",
    detailHint: "詳しく書くほど絞り込めます。チケット ID、ファイル名、エージェント名を加えてください。",
    tickets: "チケット",
    viaNamed: "ここで言及",
    viaWords: "入力した語に一致",
    onTickets: "これらのチケットを担当するエージェント",
    desk: "{{god}}またはあなたとのメッセージ",
    noJoin: "これに触れたチケットやメッセージはまだありません。選んでエージェントに送ると始められます。",
    noTicketYet: "これに触れたチケットはまだありません。",
    noDeskYet: "{{god}}やあなたが書いたものの中に、これに触れたものはありません。",
    moreTickets: "ほかに{{count}}件のチケットが一致",
    moreMessages: "ほかに{{count}}件のメッセージが言及",
    openTicket: "チケットを開く",
    pick: "この結果を選択",
    selected: "{{count}}件を選択中",
    clearPicked: "選択を解除",
    sendPicked: "エージェントに送る",
    sendTitle: "{{count}}件の結果をエージェントに送る",
    sendTo: "送り先",
    sendPrompt: "依頼内容",
    sendPromptPlaceholder: "これがまだ正しいか確認して、わかったことを返信してください。",
    sendNow: "送信",
    sentTo: "{{count}}件の結果を{{name}}に送りました。そのエージェントのメッセージキューに入っています。",
    agentMatch: "入力した語は{{name}}を指しています",
    agentTickets: "そのエージェントのチケット",
    agentMessages: "そのエージェントのメッセージ",
    agentNoTickets: "そのエージェントに割り当てられたチケットはありません。",
    agentNoMessages: "そのエージェントはまだ何も送受信していません。",
    type: {
      ticket: "チケット",
      agent: "エージェント",
      memory: "メモリ"
    },
    typeLabel: "結果の種類",
    layout: "レイアウト",
    cards: "カード",
    noneOfType: "この種類で一致するものはありません。上で別の種類を選んでください。",
    openResult: "パネルで開く",
    moreLines: "ソースにあと{{count}}行",
    noConnections: "ワークスペース内でこれに関わるものはまだありません。",
    connected: "{{count}}件と接続",
    moreConnected: "ほか{{count}}件",
    railLabel: "パネルの幅",
    railHint: "ドラッグでサイズを変更します。矢印キーで移動、ダブルクリックでリセットします。",
    legendTicket: "チケット",
    ticketsShown: "チケット{{total}}件中{{shown}}件",
    zoomIn: "ズームイン",
    zoomOut: "ズームアウト",
    fit: "全体表示",
    fitHint: "ズームをリセットしてグラフを中央に表示",
    moreLinesOne: "ソースにあと1行"
  },
  temps: {
    expand: "指示と応答を表示",
    collapse: "指示と応答を隠す",
    firstPrompt: "最初の指示",
    finalResponse: "最終応答",
    promptUnavailable: "指示の記録がありません。",
    responseUnavailable: "最終応答の記録がありません。",
    model: "モデル",
    effort: "推論レベル",
    engineDefault: "エンジンの既定",
    restoreUnavailable: "この臨時エージェントはオフィスの登録簿にもうありません。",
    unarchive: "アーカイブから戻す",
    unarchiving: "戻しています…",
    sub: "{{max}}件中{{n}}件が実行中",
    search: "臨時エージェントを検索",
    filterLabel: "表示",
    filter: {
      all: "すべて",
      done: "完了",
      reaped: "打ち切り",
      stopped: "停止"
    },
    running: "実行中",
    runningBlurb: "臨時エージェントは{{godName}}が仕事1件ごとに雇います：新しいワークツリーで作業し、返信して、最後に片付けます。",
    noneRunning: "実行中の臨時エージェントはいません。",
    history: "履歴",
    count: "{{n}}行",
    noHistory: "まだ何も実行されていません。臨時エージェントは終了するたびにここに1行残します。",
    noMatch: "一致する行はありません。",
    col: {
      when: "終了",
      name: "名前",
      job: "仕事",
      ran: "実行時間",
      tokens: "トークン",
      result: "結果",
      worktree: "ワークツリー",
      worker: "臨時エージェント",
      request: "依頼",
      base: "ベースブランチ",
      started: "開始",
      ended: "終了"
    },
    result: {
      done: "完了",
      "token-cap": "トークン上限",
      idle: "アイドル",
      stopped: "停止",
      exited: "プロセス終了"
    },
    resultBlurb: {
      done: "臨時エージェントが完了を通知し、解放されました。",
      "token-cap": "打ち切り：トークン使用量が上限を超えました。ブランチにコミット済みの作業は残してあります。",
      idle: "打ち切り：アイドル上限を超えて出力がなく、完了も通知しませんでした。",
      stopped: "この画面から手動で停止しました。",
      exited: "完了を通知しないまま、プロセスが自ら終了しました。"
    },
    worktree: {
      removed: "削除済み",
      preserved: "保持",
      none: "なし"
    },
    preserved: "保持中のワークツリー（{{n}}）",
    preservedBlurb: "まだ誰もマージしていない作業があるため、削除していません。統合役は{{godName}}です。作業が取り込まれると回収されます。",
    base: "ベース：{{branch}}",
    keptAgo: "{{age}}前から保持",
    up: "稼働：{{age}}",
    idle: "アイドル：{{age}}",
    ptyGone: "プロセス消失",
    uncapped: "上限なし",
    working: "作業中",
    stopping: "停止中",
    stop: "停止",
    copyOfficePath: "{{office}}内のパスをコピー",
    stopFailed: "臨時エージェントを停止できませんでした。{{office}}から応答がありません。応答が戻ったら再試行してください。",
    copyPath: "パスをコピー",
    copyJob: "仕事をコピー"
  },
  team: {
    online: "{{total}}人中{{n}}人がオンライン",
    onlineUnknown: "オンライン状態は不明",
    organisation: "組織",
    opensConsole: "ブラウザーでコンソールを開きます",
    inConsole: "コンソールで",
    thisMachine: "このマシン",
    removeMember: "メンバーを削除",
    elsewhere: "チームは{{machine}}で開かれています。このマシンはチームではオフライン扱いです。",
    elsewhereUnnamed: "チームは別のマシンで開かれています。このマシンはチームではオフライン扱いです。",
    useHere: "ここで使う",
    manageSeats: "シートを管理"
  },
  profile: {
    title: "プロフィール",
    emailUnknown: "メールアドレスはまだ取得されていません",
    soloLine: "ソロ · このマシン",
    standing: {
      solo: "ソロ",
      member: "メンバー",
      admin: "管理者"
    },
    orgTitle: "組織",
    seats: "シート",
    soloBlurb: "このマシンはチームに参加していません。Teams を使うと、共有の名簿、オーケストレーター間の暗号化スレッド、組織全体のナレッジが加わります。",
    machineTitle: "このマシン",
    machineName: "名前",
    deviceId: "デバイス ID",
    enrolledAt: "登録日時",
    lastVerified: "最終確認",
    machineSolo: "このマシンはチームに入っていません。招待コードで追加できます。",
    signOutTitle: "このマシンでサインアウト",
    signOutBlurb: "このマシンからアカウント、ライセンスキー、チームのメンバーシップが消去されます。ワークスペース、エージェント、設定は残ります。再参加には新しい許可が必要です。",
    signOut: "サインアウト",
    signOutConfirm: "もう一度押すとサインアウト",
    signOutArmed: "数秒後に自動で取り消されます。",
    membership: "メンバーシップ",
    plan: "プラン",
    asOf: "時点"
  },
  billing: {
    title: "サブスクリプションと請求",
    asOf: "{{when}}時点",
    refresh: "再読み込み",
    manage: "コンソールで管理",
    loading: "請求情報を確認中…",
    fail: {
      refused: "請求は組織の管理者向けです。このシートは管理者ではありません。",
      unavailable: "請求の詳細はまだここでは表示できません。",
      certificate: "Munder Difflin はサーバーとの安全な接続を確認できませんでした。このコンピューターの日付と時刻を確認してください。正しい場合は、ネットワークやセキュリティソフトの管理者に{{host}}を許可するよう依頼してから、再試行してください。",
      offline: "Munder Difflin に接続できませんでした。少し待ってから再試行してください。",
      error: "リクエストが通りませんでした。少し待ってから再試行してください。"
    },
    plan: "プラン",
    state: {
      trialing: "トライアル",
      healthy: "有効",
      "payment-failed": "支払い失敗",
      cancelled: "終了",
      "awaiting-card": "カード未登録"
    },
    stateBlurb: {
      trialing: "トライアルは{{when}}に終了します。チームの接続を保つには、それまでにコンソールで支払い方法を追加してください。",
      healthy: "サブスクリプションは有効で、{{when}}に更新されます。",
      "payment-failed": "直近の請求に失敗しました。ネットワークは{{when}}まで使えます。それまでにコンソールでカードを更新してください。",
      cancelled: "サブスクリプションは終了し、全員のネットワークが停止しています。コンソールで再開してください。",
      "awaiting-card": "コンソールで支払い方法を追加してください。登録した時点で招待とシートが使えるようになります。"
    },
    seats: "シート",
    perSeat: "シート単価",
    perSeatValue: "月額{{amount}}",
    monthly: "月額",
    monthlyValue: "{{seats}}シートで{{amount}}",
    renews: "更新日",
    paymentMethod: "支払い方法",
    expires: "有効期限：{{month}}/{{year}}",
    noCard: "カードはまだ登録されていません。",
    changeCard: "カードを変更",
    invoices: "請求書",
    invoiceCount: "{{n}}件を表示",
    noInvoices: "請求書はまだありません。",
    invoicesNote: "直近の請求です。古い請求書はコンソールの請求ページにあります。",
    col: {
      date: "日付",
      amount: "金額",
      status: "状態",
      receipt: "領収書"
    },
    invoiceStatus: {
      paid: "支払い済み",
      failed: "失敗",
      refunded: "返金済み"
    },
    receipt: "領収書を開く"
  },
  status: {
    idle: "アイドル",
    thinking: "思考中",
    working: "作業中",
    waiting: "待機中",
    blocked: "対応が必要",
    success: "完了",
    ghost: "不在",
    sleeping: "スリープ中",
    compacting: "圧縮中",
    looping: "ループ中",
    typing: "下書き中",
    driving: "現在はスケジュールの時間帯がステータスを決めています。ここで変更すると、次の時間帯が始まるまで保持されます。",
    scheduleTitle: "スケジュール",
    scheduleOn: "オン",
    scheduleOff: "オフ",
    scheduleOffBlurb: "ステータスは変更するまで設定したままです。",
    scheduleBlurb: "最初に一致した時間帯が優先されます。狭い時間帯を広い時間帯より上に置いてください。時刻はローカル時間です。",
    from: "開始",
    to: "終了",
    windowPreset: "この時間帯のステータス",
    addWindow: "時間帯を追加",
    removeWindow: "削除",
    noDays: "曜日を1つ以上選んでください。選ばないと、この時間帯は一致しません。",
    wraps: "この時間帯は深夜0時をまたいで翌朝まで続きます。",
    fallback: "どの時間帯にも当てはまらないとき",
    fallbackBlurb: "どの時間帯にも一致しないときのステータスです。",
    advanced: "詳細設定"
  },
  dialog: {
    cancel: "キャンセル",
    confirm: "確定"
  },
  toast: {
    dismiss: "閉じる"
  },
  sidebar: {
    expandAgents: "エージェント一覧を展開",
    collapseAgents: "エージェント一覧を折りたたむ",
    searchAgents: "エージェントとメモを検索",
    noAgentMatches: "「{{query}}」に一致するエージェントはありません。",
    noProject: "プロジェクトなし",
    expandTeam: "チーム一覧を展開",
    collapseTeam: "チーム一覧を折りたたむ"
  },
  runIn: {
    title: {
      out: "{{name}}を{{office}}で実行",
      back: "{{name}}を{{mainOffice}}で実行"
    },
    what: {
      out: "{{name}}は{{mainOffice}}で停止し、{{office}}で起動します。ここにあるフォルダーとファイルには触れません。",
      back: "{{name}}は{{office}}で停止し、{{mainOffice}}の{{folder}}で起動します。",
      copy: "{{name}}は{{office}}で起動し、{{mainOffice}}でも実行を続けます。ここにあるフォルダーとファイルには触れません。",
      copyBack: "{{name}}は{{mainOffice}}の{{folder}}で起動し、{{office}}でも実行を続けます。",
      backNotRunning: "{{name}}は{{mainOffice}}の{{folder}}で起動し、{{office}}のコピーが学んだ内容を引き継ぎます。",
      backHere: "{{mainOffice}}の{{name}}が、{{office}}のコピーが学んだ内容を受け取ります。"
    },
    tick: {
      label: "{{mainOffice}}の{{name}}を停止",
      labelBack: "{{office}}の{{name}}を停止",
      on: "{{name}}が動くのは一度に1つのオフィスだけです。チェックを外すと、向こうで2つ目のコピーを動かし、こちらも動かし続けます。",
      onBack: "{{name}}が動くのは一度に1つのオフィスだけです。チェックを外すと、こちらで2つ目のコピーを動かし、向こうも動かし続けます。",
      off: "チェックなし：{{name}}はこちらで動き続け、向こうで2つ目のコピーが起動します。",
      offBack: "チェックなし：{{name}}は向こうで動き続け、こちらで2つ目のコピーが起動します。",
      locked: "{{folder}}には git リモートがないため、フォルダーをアップロードします。そのため{{name}}をこちらで停止する必要があります。このチェックは外せません。",
      runsHereBack: "{{name}}はすでにこちらで作業しています。チェックを外すと、{{office}}のコピーも動かし続けます。"
    },
    copy: {
      warn: {
        title: "{{name}}のコピーが2つ動きます。",
        body: "どちらも同じリポジトリで同時に作業し、同じファイルを変更できます。別々の仕事か、別々のブランチを割り当ててください。"
      }
    },
    groups: {
      comes: "{{name}}と一緒に移るもの",
      comesCopy: "コピーと一緒に移るもの",
      not: "移らないもの",
      goodToKnow: "知っておくこと",
      before: "{{name}}が向こうで起動する前に"
    },
    comes: {
      memory: {
        head: "メモリ、スキル、設定",
        out: "アプリが今コピーします。{{name}}はここで知っていることを向こうでも知っています。",
        back: "アプリが今コピーします。{{name}}は向こうで学んだことをここでも知っています。",
        copy: "アプリが今コピーします。その後は各コピーが別々に学びます。"
      },
      work: {
        head: "{{folder}}の作業",
        line: "すべてプッシュ済みです。{{name}}が向こうで{{remote}}からクローンします。",
        headBack: "{{name}}がプッシュした作業",
        lineBack: "git リモートにあります。{{folder}}でプルすればここで使えます。"
      }
    },
    not: {
      talk: {
        head: "進行中の会話",
        out: "{{name}}は向こうで新しい会話を始めます。学んだことはメモリにあり、スレッド自体はここに残ります。",
        copy: "会話はここに残り、ここで続きます。向こうのコピーは新しい会話を始めます。",
        headBack: "{{name}}が向こうでしていた会話",
        back: "{{name}}はここで新しい会話を始めます。",
        backHere: "ここには持ってきません。{{name}}はここでの会話を続けます。"
      },
      keys: {
        head: "キー",
        line: "{{office}}には専用のキーがあります。{{name}}に必要なキーを向こうで追加してください。"
      },
      mail: {
        head: "メールとタスク",
        out: "これらはこのオフィスのもので、ここに残ります。{{name}}が進めているタスクは{{name}}の担当のままこのボードに残り、{{name}}は向こうでは続けません。2つのオフィスはメールでやり取りします。",
        back: "これらは{{office}}のもので、向こうに残ります。"
      },
      unpushed: {
        head: "プッシュしていない作業はここに残ります",
        headBack: "プッシュしていない作業は{{office}}に残ります",
        noCheckBack: "プッシュしていない作業を確認できませんでした。{{office}}に接続できません。このまま移動すると、作業は向こうに残ります。",
        part: {
          commits1: "未プッシュのコミット1件",
          commitsN: "未プッシュのコミット{{commits}}件",
          files1: "変更されたファイル1件",
          filesN: "変更されたファイル{{files}}件",
          stashes1: "スタッシュ1件",
          stashesN: "スタッシュ{{stashes}}件"
        },
        join2: "{{a}}、{{b}}",
        join3: "{{a}}、{{b}}、{{c}}",
        where: {
          branch: "{{branch}}ブランチ：{{parts}}。",
          noBranch: "ブランチ外：{{parts}}。"
        },
        tail: {
          out: "{{name}}は向こうでそれらを使えません。持っていくには先にプッシュしてください。",
          outOne: "{{name}}は向こうでそれを使えません。持っていくには先にプッシュしてください。",
          back: "失われてはいません。向こうの{{name}}のコピーに残っています。移動する前に{{name}}にプッシュを頼むか、あとで{{office}}を開いて取得してください。"
        },
        noCheckHead: "プッシュしていない作業を確認できませんでした",
        noCheck: "{{folder}}を確認できませんでした。プッシュしていない作業があっても、{{name}}は向こうでそれを使えません。作業はここのフォルダーに残ります。"
      }
    },
    button: {
      cancel: "キャンセル",
      go: "移動",
      goWithout: "残したまま移動",
      goCopy: "コピーして起動",
      close: "閉じる",
      done: "完了",
      open: "{{name}}を開く",
      openCopy: "コピーを開く",
      details: "詳細",
      tryAgain: "再試行",
      checkAgain: "再確認",
      goUpload: "アップロードして移動",
      cancelMove: "移動をキャンセル",
      goUploadCopy: "アップロードして起動",
      bringBack: "戻す"
    },
    foot: {
      pushed: "{{name}}はプッシュ済みの内容から作業します。",
      close: "この画面は閉じてかまいません。{{name}}の行にも同じ手順が表示されます。",
      signIn: "先にサインインしてください。"
    },
    steps: {
      clone: "{{remote}}をクローン中",
      stop: "{{mainOffice}}の{{name}}を停止中",
      sync: "{{name}}のメモリ、スキル、設定をコピー中",
      start: "{{office}}で{{name}}を起動中",
      startCopy: "{{office}}でコピーを起動中",
      syncSubCopy: "{{name}}はこちらで作業を続けます。",
      stopBack: "{{office}}の{{name}}を停止中",
      startBack: "{{mainOffice}}で{{name}}を起動中",
      startCopyBack: "{{mainOffice}}でコピーを起動中",
      syncSubCopyBack: "{{name}}は向こうで作業を続けます。",
      upload: "{{folder}}をアップロード中",
      update: "{{name}}のコピーを最新の状態に更新中",
      uploadCount: "{{count}}件中{{done}}件のファイル",
      stopBothBack: "{{mainOffice}}の{{name}}と{{office}}のコピーを停止中",
      stopHereBack: "{{mainOffice}}の{{name}}を停止中",
      startBothBack: "{{mainOffice}}の{{name}}と{{office}}のコピーを起動中"
    },
    done: {
      out: {
        title: "{{name}}は{{office}}にいます。",
        body: "向こうでメモリを持ったまま新しい会話を始めます。{{mainOffice}}の{{name}}は停止しました。フォルダーとファイルはそのままです。"
      },
      back: {
        title: "{{name}}が{{mainOffice}}に戻りました。",
        body: "ここでメモリを持ったまま新しい会話を始めます。{{office}}の{{name}}は停止しました。",
        titleHere: "{{name}}はコピーが学んだ内容を受け取りました。",
        hereKept: "メモリのコピー中は停止し、会話を保ったまま再起動しました。",
        hereNew: "メモリのコピー中は停止し、再起動しました。ここでメモリを持ったまま新しい会話を始めます。",
        hereFresh: "ここでメモリを持ったまま新しい会話を始めます。",
        copy: {
          held: "{{office}}のコピーは停止しています。",
          runningAgain: "{{office}}のコピーは再び実行中です。2つは会話を共有しません。",
          asItWas: "{{office}}のコピーは元どおり停止しています。"
        },
        notStarted: "{{name}}は{{mainOffice}}で起動しませんでした。戻ってきた内容はここにあります。その行の「開始」を押してください。",
        copyNotHeld: "{{name}}のコピーを停止したままにするよう{{office}}に伝えられませんでした。コピーがまだ向こうにある場合、そのオフィスのスケジュールで起動されることがあります。",
        copyNotRestarted: "{{office}}の{{name}}のコピーはメモリのコピー中に停止し、向こうで再起動できませんでした。戻ってきた内容はここにあります。向こうでその行の「開始」を押してください。"
      },
      copy: {
        title: "{{office}}で2つ目の{{name}}が実行中です。",
        body: "{{mainOffice}}の{{name}}は実行を続けます。2つは会話を共有しません。"
      },
      copyBack: {
        title: "{{mainOffice}}で2つ目の{{name}}が実行中です。",
        body: "{{office}}の{{name}}は実行を続けます。2つは会話を共有しません。"
      },
      conflict: {
        head1: "メモリファイル1件が両方で変更されていました",
        headN: "メモリファイル{{n}}件が両方で変更されていました",
        line: "{{office}}側の版を向こうに残しました。このコンピューターの版はここにあります：",
        lineBack: "このコンピューターの版を残しました。{{office}}側の版は向こうにあります："
      },
      notWritten: {
        head1: "メモリファイル1件を移動できませんでした",
        headN: "メモリファイル{{n}}件を移動できませんでした",
        line: "{{office}}が書き込めなかったため、向こうにはありません：",
        after: "もう一度試すには、{{name}}を再度移動してください。",
        lineBack: "このコンピューターに書き込めなかったため、ここでは元のままです："
      },
      gone: {
        head1: "フォルダー内のファイル1件を移動できませんでした",
        headN: "フォルダー内のファイル{{n}}件を移動できませんでした",
        line: "移動中に削除されたか、送信できない形式に変わりました："
      },
      skills: {
        head: "{{name}}のスキルは移動されませんでした",
        line: "アプリに同梱のスキルを一覧できなかったため、どれが{{name}}独自のスキルか判断できず、1つも移動しませんでした。{{name}}のメモリは移動済みです。この移動の前からチェック待ちだったスキルは、引き続き待機中です。"
      }
    },
    row: {
      moving: "移動中",
      moved: "{{office}}に移動済み",
      agentMoving: "{{name}}は移動中のため、これは実行されませんでした。移動は続いています。終わってから再試行してください。",
      resultWaits: "{{name}}の移動が終わりました。",
      showResult: "結果を表示",
      copyThere: {
        stopped: "{{office}}にコピーが停止状態で残っています",
        running: "{{office}}にコピーが実行状態で残っています",
        unknown: "{{office}}にコピーが残っています。実行中かどうかは不明です。"
      },
      copyOf: "{{mainOffice}}から来た{{name}}のコピーです。",
      skillsWait1: "{{office}}から来たスキル1件がチェック待ちです。",
      skillsWaitN: "{{office}}から来たスキル{{n}}件がチェック待ちです。",
      showSkills: "表示"
    },
    fail: {
      head: {
        clone: "クローンできませんでした。",
        stop: "{{name}}を停止できませんでした。",
        sync: "メモリをコピーできませんでした。",
        start: "向こうで{{name}}を起動できませんでした。",
        startCopy: "向こうでコピーを起動できませんでした。",
        notReached: "{{office}}に接続できませんでした。",
        stopBack: "{{name}}を停止できませんでした。",
        syncBack: "メモリをコピーできませんでした。",
        startBack: "ここで{{name}}を起動できませんでした。",
        startCopyBack: "ここでコピーを起動できませんでした。",
        upload: "アップロードできませんでした。",
        setup: "向こうで{{name}}を準備できませんでした。"
      },
      why: {
        "clone-denied": "{{host}}は、{{office}}が保管しているトークンを受け付けませんでした。トークンがまだ有効でこのリポジトリにアクセスできるか確認するか、{{host}}の Git リポジトリ接続に新しいトークンを入力してください。そのあと再試行してください。",
        "clone-not-found": "{{host}}のこのアドレスにリポジトリが見つかりませんでした。アドレスと、{{office}}が{{host}}用に保管しているトークンでこのリポジトリを参照できるかを確認してください。",
        "clone-no-credential": "{{host}}からサインインを求められましたが、{{office}}にはその認証情報がありません。そのオフィスで{{host}}の Git リポジトリ接続を追加してから、再試行してください。",
        "clone-two-credentials": "{{office}}に{{host}}の Git リポジトリ接続が2つあるため、どちらも使われません。片方を削除してから再試行してください。削除したトークンはアプリで再表示できません。",
        "clone-not-https": "このリポジトリのアドレスは https ではなく、{{office}}は https でのみクローンします。{{folder}}の git リモートを https のアドレスに変更してから、再試行してください。",
        "clone-no-space": "{{office}}にこのリポジトリを置く空き容量がありません。",
        "clone-not-reached": "{{office}}から{{host}}に接続できませんでした。何もクローンされていません。再試行してください。",
        "clone-failed": "クローンが完了しませんでした。「詳細」で git の応答を確認できます。",
        "sync-refused": "{{name}}のメモリ、スキル、設定は受け付けられませんでした。",
        "sync-failed": "{{name}}のメモリ、スキル、設定をコピーできませんでした。",
        "upload-failed": "フォルダーを丸ごと送れなかったため、{{office}}には何も残していません。",
        "setup-failed": "{{office}}で{{name}}のメモリを準備できませんでした。何もクローンされていません。",
        "clone-commit-gone": "{{name}}が乗っていたコミットはもうリモートにありません。何もクローンされていません。お使いの git で{{folder}}から{{branch}}ブランチをプッシュしてから、再試行してください。",
        "clone-other-project": "{{office}}の{{name}}のフォルダーには別のプロジェクトが入っているため、そこには何もクローンせず、中身も変更していません。"
      },
      where: {
        neverStopped: "{{name}}は移動されませんでした。停止しておらず、{{mainOffice}}で会話を保ったまま作業を続けています。",
        startedAgain: "{{name}}は移動されませんでした。一度停止し、{{mainOffice}}で会話を保ったまま再起動しました。",
        startedAgainNew: "{{name}}は移動されませんでした。一度停止し、{{mainOffice}}で再起動しました。ここでメモリを持ったまま新しい会話を始めます。",
        notStarted: "{{name}}は移動されませんでした。停止したあと、{{mainOffice}}で再起動できませんでした。そちらでその行の「開始」を押してください。",
        copy: "2つ目のコピーは実行されていません。{{name}}は{{mainOffice}}で会話を保ったまま作業を続けています。",
        neverStoppedBack: "{{name}}は移動されませんでした。停止しておらず、{{office}}で会話を保ったまま作業を続けています。",
        startedAgainBack: "{{name}}は移動されませんでした。一度停止し、{{office}}で会話を保ったまま再起動しました。",
        startedAgainNewBack: "{{name}}は移動されませんでした。一度停止し、{{office}}で再起動しました。向こうでメモリを持ったまま新しい会話を始めます。",
        notStartedBack: "{{name}}は移動されませんでした。停止したあと、{{office}}で再起動できませんでした。そちらでその行の「開始」を押してください。",
        copyBack: "2つ目のコピーは実行されていません。{{name}}は{{office}}で会話を保ったまま作業を続けています。",
        copyArrived: "{{name}}は移動されませんでした。{{mainOffice}}で会話を保ったまま再び作業しています。{{name}}のコピーが{{office}}に停止状態であります。そのコピーを起動すると、この会話を共有しない2つ目の{{name}}になります。",
        copyArrivedNew: "{{name}}は移動されませんでした。{{mainOffice}}で新しい会話とメモリを持って再起動しました。{{name}}のコピーが{{office}}に停止状態であります。そのコピーを起動すると2つ目の{{name}}になり、2つは会話を共有しません。",
        copyArrivedNotStarted: "{{name}}は移動されませんでした。停止したあと、{{mainOffice}}で再起動できませんでした。そちらでその行の「開始」を押してください。{{name}}のコピーが{{office}}に停止状態であります。そのコピーを起動すると2つ目の{{name}}になり、2つは会話を共有しません。",
        startedAgainPlain: "{{name}}は移動されませんでした。コピーは一度停止し、{{office}}で再起動しました。",
        stayedStopped: "{{name}}は移動されませんでした。{{office}}のコピーはこの前から停止しており、今も停止しています。"
      },
      projectLeftThere: "この移動で{{office}}に持ち込んだプロジェクトフォルダーは、まだ向こうにあります。",
      clearOwed: "この移動の一部がまだ{{office}}に残っています。起動はできず、次に{{office}}に接続したときに削除されます。",
      here: {
        neverStopped: "{{mainOffice}}の{{name}}は停止しておらず、会話を保ったまま作業を続けています。",
        startedAgain: "{{mainOffice}}の{{name}}は一度停止し、会話を保ったまま再起動しました。",
        startedAgainNew: "{{mainOffice}}の{{name}}は一度停止し、再起動しました。ここでメモリを持ったまま新しい会話を始めます。",
        notStarted: "{{mainOffice}}の{{name}}は停止したあと、再起動できませんでした。その行の「開始」を押してください。"
      }
    },
    check: {
      "not-valid": {
        head: "確認できませんでした",
        line: "原因はアプリ側にあり、あなたの操作ではありません。何も移動していません。"
      },
      "no-agent": {
        head: "{{name}}はもう存在しません",
        line: "この画面を開いている間に削除されたため、移動するものがありません。"
      },
      "no-office": {
        head: "{{office}}はもう存在しません",
        line: "この画面を開いている間に削除されたため、そこへは何も移動できません。"
      },
      orchestrator: {
        head: "{{name}}はこのオフィスのオーケストレーターなので、移動されません。オフィスごとに専用のオーケストレーターがいます。"
      },
      assistant: {
        head: "{{name}}はアシスタントなので、移動されません。"
      },
      moving: {
        head: "{{name}}はすでに移動中です",
        line: "{{name}}の移動が進行中です。終わるまで待ってから、再確認してください。"
      },
      "no-folder": {
        head: "{{folder}}が見つかりません",
        line: "{{name}}のプロジェクトフォルダーがこのコンピューターに見つからないため、送るものがありません。フォルダーを元に戻してから、再確認してください。"
      },
      "folder-unreadable": {
        head: "{{folder}}内に読み取れないフォルダーがあります",
        line: "{{folder}}内のフォルダーを読み取れないため、何が送られるか判断できません。何も送っていません。読み取り権限を付与するか、{{folder}}の外へ移動してから、再確認してください。"
      },
      "remote-not-https": {
        head: "このプロジェクトはまだ向こうでクローンできません",
        line: "{{folder}}の git リモートは SSH アドレス（{{remote}}）です。{{office}}は https でのみクローンします。リモートをリポジトリの https アドレスに変更してから、再確認してください。"
      },
      "no-branch": {
        head: "{{folder}}がブランチ上にありません",
        line: "プロジェクトがブランチではなくコミットを指しています。{{folder}}をブランチに切り替えてから、再確認してください。"
      },
      "branch-not-pushed": {
        head: "{{branch}}ブランチがリモートにありません",
        line: "一度もプッシュされていないため、{{office}}でクローンできません。未コミットの変更をコミットし、ブランチをプッシュしてから、再確認してください。",
        notCommitted: "未コミット："
      },
      "office-asleep": {
        head: "{{office}}がスリープ中のため、何も確認できませんでした。",
        line: "起こしてください。起きたら移動を再確認します。"
      },
      "office-not-reached": {
        head: "{{office}}に接続できなかったため、何も確認できませんでした。"
      },
      "office-refused": {
        head: "{{office}}は応答しましたが、中身を伝えられなかったため、何も確認できませんでした。",
        line: "再確認してください。"
      },
      "office-too-old": {
        head: "{{office}}がこのアプリより古いバージョンです",
        line: "{{office}}はこのアプリより古いバージョンで動いているため、{{name}}はまだ移動されません。{{name}}は{{mainOffice}}で作業を続けます。",
        lineBack: "{{office}}はこのアプリより古いバージョンで動いているため、まだ何も戻せません。何も変更していません。"
      },
      "id-taken": {
        head: "{{office}}にはこの ID のエージェントがすでにいます",
        line: "{{name}}と同じ ID（{{id}}）のエージェントが{{office}}にいますが、{{mainOffice}}から移動したものではありません。アプリは{{name}}をその代わりに置きません。{{name}}は{{mainOffice}}で作業を続けます。"
      },
      removing: {
        head: "向こうのコピーはまだ削除中です",
        line: "{{office}}にある{{name}}のコピーの削除が始まり、まだ終わっていません。再確認してください。"
      },
      "running-there": {
        head: "{{name}}は現在向こうで実行中です",
        line: "{{name}}と同じ ID のエージェントが{{office}}で実行中です。向こうで停止してから、再確認してください。"
      },
      "other-project": {
        head: "向こうのコピーには別のプロジェクトが入っています",
        line: "{{office}}にある{{name}}のコピーのフォルダーは{{folder}}のプロジェクトではないため、この移動では使わず、上書きもしません。{{office}}のそのコピーを削除してから、再確認してください。"
      },
      "no-room": {
        head: "向こうに空きがありません",
        memory: "{{office}}のメモリが不足しています。向こうでエージェントを停止または削除してから、再確認してください。",
        cpu: "{{office}}のCPUがほぼ使い切られています。向こうでエージェントを停止または削除してから再確認するか、しばらくしてから再確認してください。",
        disk: "{{office}}のディスクがほぼいっぱいです。向こうでファイルを削除してから、再確認してください。"
      },
      engine: {
        head: "向こうで{{engine}}にサインインしていません",
        line: "{{office}}で一度サインインしてください。このコンピューターのサインインは使われません。",
        signIn: "{{engine}}にサインイン"
      },
      "engine-unknown": {
        head: "{{office}}に{{engine}}がありません",
        line: "{{name}}は{{engine}}で動きますが、{{office}}にはそれがありません。{{name}}は{{mainOffice}}で作業を続けます。"
      },
      "copy-needs-stop": {
        head: "このためには{{name}}をここで停止する必要があります",
        line: "{{folder}}には git リモートがないため、フォルダーをアップロードします。{{name}}がコミット中に送ったリポジトリは壊れて届くことがあります。「{{mainOffice}}の{{name}}を停止」にチェックを入れるか、先にここで{{name}}を停止してください。そのあと再確認してください。"
      },
      "upload-too-large": {
        head: "{{folder}}は大きすぎてアップロードできません"
      },
      "upload-too-many": {
        head: "{{folder}}はファイルが多すぎてアップロードできません"
      },
      upload: {
        line: "{{count}}ファイル、{{size}}あります。上限は 1 GB、50,000 ファイルです。何も送っていません。",
        lineNoCount: "上限は 1 GB、50,000 ファイルです。何も送っていません。",
        heaviest: "容量の大きいフォルダー：",
        heavy: "{{name}}、{{size}}",
        after: "1つを{{folder}}の外へ移動するか、https リモートのある git リポジトリにしてください。そのあと再確認してください。"
      },
      branchNew: {
        head: "{{branch}}ブランチはまだリモートにありません",
        line: "{{office}}は{{remoteBranch}}をクローンし、向こうでその上に{{branch}}を作ります。{{branch}}には独自のコミットがないため、取り残されるコミットはありません。"
      },
      copyThere: {
        head: "{{name}}のコピーはすでに{{office}}にあります。",
        line: "この移動ではそのコピーを使い、メモリを最新に更新します。再クローンはしません：向こうのプロジェクトフォルダーはそのままで、新しい作業は{{name}}が向こうでプルして取得します。",
        lineFolder: "この移動ではそのコピーを使い、メモリを最新に更新します。再アップロードはしません：向こうのプロジェクトフォルダーはアップロードした時のままです。{{name}}が向こうで変更した内容はこのフォルダーに戻らず、ここでの新しい作業も向こうには届きません。"
      },
      "setting-up": {
        head: "{{name}}はまだ準備中です",
        line: "{{name}}のインストールまたはサインインが、このコンピューターで待機中です。ここで完了してから、再確認してください。"
      },
      "no-copy-there": {
        head: "{{office}}には戻せる{{name}}のコピーがありません",
        line: "コピーが向こうで削除されたか、届いていません。ここでは何も変更していません。"
      }
    },
    checking: {
      head: "移動の前に確認しています",
      out: "このコンピューターの{{folder}}を読み取り、{{office}}にすでに何があるか、そこで{{engine}}にサインインしているかを問い合わせています。最大で1分ほどかかることがあります。",
      back: "{{office}}にある{{name}}のコピーについて問い合わせ、このコンピューターの{{folder}}を読み取っています。最大で1分ほどかかることがあります。"
    },
    upload: {
      what: {
        head: "{{folder}}は git リポジトリではありません",
        line: "代わりにフォルダーを{{office}}にアップロードします。{{name}}が向こうで変更した内容はこのフォルダーに戻りません。作業が戻るのは git 経由だけです。"
      },
      noRemote: {
        head: "{{folder}}には git リモートがありません",
        line: "代わりにフォルダーを git 履歴ごと{{office}}にアップロードします。{{name}}が向こうで変更した内容はこのフォルダーに戻りません。作業を戻せるようにするには、移動前に https アドレスのリモートを追加してプッシュしてください。"
      },
      label: "アップロードするフォルダー",
      hiveCopy: "クラウドにこのフォルダーのオフィスメモとメモリのコピーが送られます。移動後は更新されません。",
      size: "{{count}}ファイル、{{size}}。",
      down: "アップロード中、{{name}}はずっと停止していて作業しません。大きなフォルダーは数分かかります。アップロード中はキャンセルでき、その場合{{name}}はここで再起動します。",
      warn: {
        title: ".env などの隠しファイルも含め、フォルダー内のすべてが送られます。",
        body: "それらのファイル内のキーも{{office}}に置かれます。"
      },
      leftOut: {
        head1: "1件のファイルを除外します",
        headN: "{{n}}件のファイルを除外します",
        overCap: "50 MB 超",
        closedName: "この名前のファイルは送信されません",
        after: "空のフォルダーとリンクは送信されません。実行可能ファイルは、実行権限なしで届きます。",
        link: "リンク",
        notAFile: "通常のファイルではない",
        badName: "送信できない名前",
        tooLong: "名前またはパスが長すぎる",
        badCharacter: "名前に送信できない文字がある",
        linkedWorktree: "別プロジェクトの git ワークツリー（このフォルダー自身の作業ではない）",
        palaceCopy: "このコンピューターのメモリストアの古いコピー、またはロック",
        icloudOnly: "iCloud にのみあり、この Mac にはない"
      }
    },
    limits: {
      lfs: {
        head: "Git LFS で管理された大きなファイル",
        line: "ファイル本体ではなく、小さなポインターファイルとして届きます。"
      },
      gitSettings: {
        head: "このコンピューターの Git 設定",
        line: "ここの git 設定だけで指定したプロキシや証明書は、{{office}}では使われません。"
      }
    },
    cancelled: {
      line: "移動をキャンセルしました。{{name}}は停止しておらず、{{mainOffice}}で作業を続けています。",
      head: "移動をキャンセルしました。",
      startedAgain: "{{name}}は{{mainOffice}}で会話を保ったまま再起動しました。",
      startedAgainNew: "{{name}}は{{mainOffice}}で再起動しました。ここでメモリを持ったまま新しい会話を始めます。",
      notStarted: "{{name}}は停止したあと、{{mainOffice}}で再起動できませんでした。そちらでその行の「開始」を押してください。",
      office: {
        cleared: "この移動で{{office}}に残ったものはありません。",
        owed: "{{office}}に接続できなかったため、送信した内容は今のところ向こうに残っています。起動はできず、次に{{office}}に接続したときに削除されます。",
        copyStays: "{{office}}にすでにあった{{name}}のコピーはそのまま残り、メモリは最新に更新されました。"
      }
    },
    menu: {
      runIn: "実行先",
      setUp: "セットアップ",
      head: "{{name}}の実行先",
      bringBack: "戻す"
    },
    cancelling: "キャンセル中です。{{office}}でのクローンの終了を待っています。",
    cutOff: {
      head: "Munder Difflin が終了したため、{{name}}の移動が中断されました。",
      nothing: "{{office}}には何も残っていません。",
      copy: "{{office}}に{{name}}のコピーが残っています。",
      notReached: "{{office}}にまだ接続できていないため、移動の何が向こうに残っているかは不明です。",
      ok: "OK"
    },
    back: {
      here: {
        runs: "{{name}}は{{mainOffice}}で実行中です。メモリのコピー中はここで停止し、会話を保ったまま再起動します。",
        runsCustom: "{{name}}は{{mainOffice}}で実行中です。メモリのコピー中はここで停止し、新しい会話で再起動します。",
        stopped: "{{name}}はメモリのコピー後、{{mainOffice}}で新しい会話で起動します。"
      },
      there: {
        ticked: "コピーは{{office}}に停止状態で残ります。そのオフィスのスケジュールでも起動されません。",
        notTicked: "メモリのコピー後も、コピーは{{office}}で実行を続けます。そのため{{name}}がここと向こうに1人ずつ、2人動くことになり、会話は共有しません。",
        notTickedStopped: "{{office}}のコピーは停止しており、この移動では起動しません。ただし、そのオフィスのスケジュールで後から起動されることはあります。"
      },
      project: {
        folderHead: "プロジェクトフォルダーは{{office}}に残ります。",
        folderLine: "アップロードしたものなので、{{name}}が向こうで変更した内容は{{folder}}に戻りません。"
      }
    },
    skills: {
      head1: "スキル1件が戻りました",
      headN: "スキル{{n}}件が戻りました",
      line: "チェックを入れるまで、{{name}}はここでそれらを使いません。チェックしなかった変更済みスキルは、ここでの{{name}}の版のままです。",
      rowNew: "{{skill}} · 新規",
      rowChanged: "{{skill}} · 変更あり",
      take: "チェックしたスキルを使う",
      taken: "{{name}}はここで次のスキルを使うようになりました：",
      left1: "スキル1件がまだ待機中です。{{name}}はここでそれを使いません。",
      leftN: "スキル{{n}}件がまだ待機中です。{{name}}はここでそれらを使いません。",
      refused: {
        head1: "スキル1件は受け付けられず、まだ待機中です",
        headN: "スキル{{n}}件は受け付けられず、まだ待機中です",
        line: "ここでの{{name}}独自のスキルは元のままです。",
        "changed-here": "{{skill}}：戻ってきた後にこのコンピューターで変更されたため、上書きしません",
        link: "{{skill}}：ここでの配置先はリンク経由で、アプリはリンク越しには書き込みません",
        "too-large": "{{skill}}：アプリが1ファイルに書き込める上限を超えています",
        "write-failed": "{{skill}}：書き込めませんでした。再試行してください。"
      },
      noneTaken: "スキルは1つも受け付けられず、すべてまだ待機中です。再試行してください。",
      lineNew1: "チェックを入れるまで、{{name}}はここでそれを使いません。",
      lineChanged1: "チェックを入れるまで、{{name}}はここでそれを使いません。それまでは、ここでの{{name}}の版のままです。",
      title: "{{name}}を待っているスキル",
      waits1: "スキル1件がまだ待機中",
      waitsN: "スキル{{n}}件がまだ待機中"
    },
    remove: {
      menu: "このコピーを削除",
      title: "{{name}}のこのコピーを削除しますか？",
      button: "コピーを削除",
      buttonAgain: "もう一度削除",
      what: {
        both: "{{office}}にあるコピーのメモリとプロジェクトフォルダーが削除されます。",
        memoryOnly: "{{office}}にあるコピーのメモリが削除されます。プロジェクトフォルダーは削除されません。",
        elsewhere: "このコピーが作業するフォルダーはそのまま残し、中身も確認していません。",
        neverArrived: "このコピーは届いていません。移動で{{office}}に持ち込んだものだけが削除されます。",
        halfRemoved: "このコピーの削除が始まりましたが、終わっていません。{{office}}に残っている分が削除されます。",
        notTouched: "{{mainOffice}}の{{name}}には影響しません。"
      },
      lost: {
        head: "プッシュしていない作業は削除されます。",
        headNoCheck: "プッシュしていない作業を確認できませんでした。",
        headAlso: "このコピーと一緒に削除されるもの",
        onlyHere: "これはこのコピーにしかありません。",
        notRepo: "コピーのプロジェクトフォルダーはリモート付きの git リポジトリではないため、向こうで何が変更されたか一覧にできません。すべて削除されます。",
        notChecked: "コピーのプロジェクトフォルダーを確認できませんでした。一度もプッシュされていない作業は一緒に削除されます。",
        memory: "このコピーが最後に戻ってから学んだことは、一緒に削除されます。",
        mail1: "コピーの受信箱にある未読メッセージ1件。",
        mailN: "コピーの受信箱にある未読メッセージ{{n}}件。",
        mailUnknown: "コピーの受信箱にある未読メッセージ（あれば）。件数は数えられませんでした。",
        files1: "コピーのフォルダーにある、移動では運ばれないファイル1件（メモや計画など）。",
        filesN: "コピーのフォルダーにある、移動では運ばれないファイル{{n}}件（メモや計画など）。",
        filesUnknown: "コピーのフォルダーにある、移動では運ばれないファイル（メモや計画など、あれば）。件数は数えられませんでした。"
      },
      skills1: "{{office}}から戻ったスキル1件がまだチェック待ちです。これは破棄されます。",
      skillsN: "{{office}}から戻ったスキル{{n}}件がまだチェック待ちです。これらは破棄されます。",
      changed: "再確認したところ、内容が変わっていました。何も削除していません。内容を読んでから、コピーを削除してください。",
      wait: {
        asking: "削除される内容を確認中",
        removing: "コピーを削除中"
      },
      running: {
        head: "このコピーは実行中です",
        line: "停止してから削除してください。"
      },
      moving: {
        head: "このコピーは移動中です",
        line: "移動が終わってから削除してください。"
      },
      notReached: {
        head: "{{office}}に接続できませんでした",
        line: "接続できるまで、このコピーは削除できません。何も削除していません。"
      },
      gone: {
        head: "このコピーはすでにありません",
        line: "{{office}}には{{name}}のコピーがもうありません。削除するものはありません。"
      },
      faultAsk: {
        head: "確認できませんでした"
      },
      faultPress: {
        head: "コピーを削除できませんでした"
      },
      fault: {
        line: "原因はあなたの操作ではありません。何も削除していません。",
        lineNotKnown: "原因はあなたの操作ではありません。一部が削除されたかどうかは不明です。"
      },
      busy: "このコピーは今使用中のため、削除しませんでした。何も削除していません。少し待ってから再試行してください。",
      agentMoving: "{{name}}は移動中のため、コピーを削除しませんでした。移動は続いています。終わってから再試行してください。",
      notRemoved: {
        head: "コピーを完全には削除できませんでした",
        list: "削除されていないもの：",
        after: "起動はできません。完全に消すには、もう一度削除してください。"
      },
      left: {
        project: "プロジェクトフォルダー",
        memory: "メモリ",
        row: "{{office}}での行",
        base: "{{office}}が保持していたメモリの記録"
      },
      projectLeft: "コピーを削除しました。プロジェクトフォルダーは削除されず、{{office}}に残っています。",
      noAnswer: {
        head: "{{office}}から応答がありませんでした",
        line: "コピーが削除されたかどうかは不明です。"
      }
    }
  },
  office: {
    main: "メインオフィス",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "このエディターには{{office}}のファイルが表示されています。",
        body: "開いた元のウィンドウには、現在別のオフィスが表示されています。"
      },
      closeUnsaved: {
        head: "閉じませんでした。",
        body: "このウィンドウには未保存の変更があるファイルがあります。保存してから閉じてください。",
        button: "保存せずに閉じる"
      }
    },
    screen: {
      mainOnly: {
        head: "この画面は{{mainOffice}}専用です。",
        body: "{{office}}のウィンドウには表示されません。{{office}}のエージェントは、オーケストレーターも含め、このウィンドウのエージェント一覧にいます。"
      }
    },
    classic: {
      greyed: "Classic は{{mainOffice}}でのみ使えます。先に{{mainOffice}}に切り替えてください。"
    },
    notYet: {
      hint: "オフィスではまだ使えません",
      sentence: "オフィスではまだ利用できません。",
      add: {
        head: "オフィス内でのエージェント追加にはまだ対応していません。",
        body: "ここに連れてくるには、{{mainOffice}}に切り替えて、そこのエージェントで「実行先」を使ってください。",
        button: "{{mainOffice}}に切り替え"
      }
    },
    agentMenu: {
      tools: "ツール（MCP）",
      role: "役割を変更",
      engine: "エンジンまたはモデルを変更",
      connections: "接続",
      remove: "削除"
    },
    action: {
      notRunning: {
        head: "{{office}}は起動していません。",
        body: "何も変更していません。オフィスを起動してから再試行してください。"
      },
      asleep: {
        head: "{{office}}はスリープ中です。",
        body: "何も変更していません。オフィスを起こしてから再試行してください。"
      },
      notReached: {
        head: "{{office}}に接続できませんでした。",
        body: "何も変更していません。少し待ってから再試行してください。",
        ended: "何も変更していません。"
      },
      refused: {
        head: "実行されませんでした。",
        body: "{{office}}はこれを実行せず、何も変更されていません。再試行してください。"
      },
      failed: {
        head: "{{office}}はこれを完了できませんでした。"
      },
      noAnswer: {
        head: "{{office}}から応答がありませんでした。",
        body: "実行されたかどうかは不明です。{{name}}のメニューをもう一度開いて確認してください。",
        rename: "名前が変更されたかどうかは不明です。エージェントの行に現在の名前が表示されます。"
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "Pro ライセンスの支払いが完了しませんでした。"
    },
    awaitingCard: {
      title: "Pro ライセンスは支払いカードの登録待ちです。"
    },
    unchecked: {
      title: "Munder Difflin は14日間 Pro ライセンスを確認できませんでした。",
      note: "このコンピューターがオンラインの間、15分ごとに再確認します。",
      checkAgain: "再確認"
    },
    confirmed: {
      title: "Pro ライセンスが確認されました。",
      body: "PRO に戻せます。"
    },
    gone: {
      title: "このコンピューターには Pro ライセンスキーがもうありません。",
      note: "キーが置き換えられたか、別のコンピューターに移されたか、このコンピューターから解除されました。"
    },
    ended: {
      title: "Pro ライセンスが終了しました。",
      body: "Munder Difflin は Classic に切り替わりました。",
      cloudExport: "それまでは、設定で最後のエクスポートをダウンロードできます。",
      openSettings: "設定を開く",
      cloudStopped: "Cloud Office は{{stopped}}に停止しました。中身は{{deleted}}まで保管され、それまでに Pro を更新しない場合は削除されます。",
      cloudOfficeStopped: "{{stopped}}に停止しました。Cloud Officeを再び追加しない場合は{{deleted}}に削除されます。",
      cloudDeleted: "Cloud Office とその中身はすべて{{deleted}}に削除されました。"
    }
  },
  cloud: {
    held: {
      chip: "{{count}}件待機中",
      text: "待機中：{{name}}の入力欄にテキストがあります。入力欄が空になったらこれが入力されます。",
      textHead: "待機中：{{name}}の入力欄に「{{head}}」が入っています。入力欄が空になったらこれが入力されます。",
      unread: "待機中：{{name}}の入力欄が空かどうか、オフィスから確認できません。次のメッセージが送られた後にこれが入力されます。",
      unknown: "待機中：{{name}}が何をしているか、オフィスはまだ把握していません。次のステップの後にこれが入力されます。",
      paused: "待機中：{{name}}への配信はオフになっています。",
      question: "待機中：{{name}}の画面に未回答の質問があります。回答されたらこれが入力されます。",
      menu: "待機中：{{name}}の画面でメニューが開いています。閉じたらこれが入力されます。",
      codexScreen: "待機中：{{name}}の画面にはプロンプトではなく Codex のパネルが表示されています。プロンプトに戻ったらこれが入力されます。",
      moment: "少し待機中：まもなく{{name}}に入力されます。",
      working: "待機中：{{name}}は作業中です。そのターンが終わったらこれが入力されます。",
      unconfirmed: "まだ確認されていません：このメッセージを{{name}}のために保持しているとオフィスから通知がありません。入力されるまでここに表示されます。",
      notTaken: "未確認：これは {{name}} に入力されましたが、受け取られた形跡がありません。自動では入力し直しません。「それでも送信」でもう一度入力します。",
      now: {
        title: "何を待っていても、このメッセージを今 {{name}} に入力します。入力欄に残っていた文字は先にあなたのメッセージ欄に移します。",
        done: "このメッセージを今 {{name}} に入力します。",
        doneKept: "{{name}}の入力欄をクリアし、その内容をあなたのメッセージ欄に移しました。このメッセージを今 {{name}} に入力します。",
        waitsKept: "{{name}}の入力欄をクリアし、その内容をあなたのメッセージ欄に移しましたが、このメッセージはまだ待機しています。理由は下の行にあります。",
        typed: "このメッセージはすでに {{name}} に入力されています。",
        gone: "{{name}} は起動していないため、このメッセージは次の起動を待ちます。",
        busy: "Cloud Office が今 {{name}} に入力しています。少し待ってからもう一度お試しください。",
        unread: "Cloud Office から {{name}} の入力欄が見えないため、何も入力していません。このメッセージはまだ待機しています。",
        not: "このメッセージは入力されていません。まだ {{name}} を待っています。",
        old: "Cloud Office は古いバージョンで動いているため、まだ1件だけをすぐ送ることはできません。このメッセージはまだ {{name}} を待っています。",
        oldTitle: "Cloud Office は古いバージョンで動いているため、まだこの操作はできません。"
      },
      edit: {
        title: "このメッセージをあなたのメッセージ欄に戻して書き直し、もう一度送ります。送り直すまで {{name}} には届きません。",
        done: "取り戻しました。内容はあなたのメッセージ欄にあります。書き直してもう一度送ってください。送り直すまで {{name}} には届きません。",
        old: "Cloud Office は古いバージョンで動いているため、まだメッセージを取り戻せません。このメッセージはまだ {{name}} を待っています。",
        oldTitle: "Cloud Office は古いバージョンで動いているため、まだメッセージを取り戻せません。"
      },
      cancel: {
        title: "このメッセージを取り消します。{{name}} には届きません。",
        done: "取り消しました。このメッセージは {{name}} に届きません。",
        gone: "このメッセージはもう {{name}} を待っていません。",
        typed: "このメッセージはすでに {{name}} に入力されたため、取り消せません。",
        busy: "このメッセージは今 {{name}} に入力中のため、取り消していません。",
        not: "Cloud Office はこのメッセージを取り消しませんでした。まだ {{name}} を待っています。",
        old: "Cloud Office は古いバージョンで動いているため、まだメッセージを取り消せません。このメッセージはまだ {{name}} を待っています。",
        oldTitle: "Cloud Office は古いバージョンで動いているため、まだメッセージを取り消せません。",
        local: "この一覧から外しました。Cloud Office の応答前に送信されたため、{{name}} に届く場合があります。"
      },
      anyway: {
        button: "それでも送信",
        workingTitle: "{{name}}の作業中に、このメッセージを今すぐ入力",
        againTitle: "このメッセージを {{name}} にもう一度入力します。先にターミナルを確認してください。すでに届いている可能性があります。",
        againDone: "このメッセージを今 {{name}} にもう一度入力します。",
        workingDone: "{{name}}は作業中ですが、このメッセージを今入力します。",
        workingWaits: "このメッセージはまだ{{name}}を待っています。理由は下の行にあります。",
        busy: "入力欄をクリア中…",
        title: "{{name}}の入力欄をクリアし、その内容をあなたのメッセージ欄に移してから、このメッセージを送信",
        done: "{{name}}の入力欄をクリアしました。元の内容はあなたのメッセージ欄にあり、次にこのメッセージが入力されます。",
        doneWaits: "{{name}}の入力欄をクリアしましたが、その後キー入力があったため、このメッセージは待機します。元の内容はあなたのメッセージ欄にあります。",
        doneEmpty: "{{name}}の入力欄は空になりました。次にこのメッセージが入力されます。",
        still: "{{name}}の入力欄にまだテキストがあるため、このメッセージは待機します。",
        stillKept: "{{name}}の入力欄にまだテキストがあるため、このメッセージは待機します。元の内容はあなたのメッセージ欄にあります。",
        gone: "{{name}}のターミナルが動いていないため、何もクリアしていません。",
        goneKept: "入力欄のクリア中に{{name}}のターミナルが停止しました。元の内容はあなたのメッセージ欄にあります。",
        not: "{{name}}の入力欄はクリアされなかったため、このメッセージは待機します。",
        notKept: "{{name}}の入力欄はクリアされなかったため、このメッセージは待機します。元の内容はあなたのメッセージ欄にあります。"
      }
    },
    agent: {
      read: {
        inbox: "{{office}}から{{name}}の受信箱を読み込み中",
        tasks: "{{office}}から{{name}}のタスクを読み込み中",
        temps: "{{office}}から臨時エージェントを読み込み中",
        history: "{{office}}から{{name}}の履歴を読み込み中",
        details: "{{office}}から{{name}}の詳細を読み込み中"
      },
      stale: {
        word: "以前の情報です。",
        inbox: "{{name}}の受信箱を今は読み込めませんでした。この一覧は{{time}}時点のものです。",
        tasks: "{{name}}のタスクを今は読み込めませんでした。この一覧は{{time}}時点のものです。",
        temps: "臨時エージェントを今は読み込めませんでした。この一覧は{{time}}時点のものです。",
        history: "{{name}}の履歴を今は読み込めませんでした。これは{{time}}時点のものです。",
        details: "{{name}}の詳細を今は読み込めませんでした。これは{{time}}時点のものです。{{office}}が応答するまで、ここでは何も変更できません。"
      },
      none: {
        inbox: "{{office}}から{{name}}の受信箱を読み込めませんでした。",
        tasks: "{{office}}から{{name}}のタスクを読み込めませんでした。",
        temps: "{{office}}から臨時エージェントを読み込めませんでした。",
        history: "{{office}}から{{name}}の履歴を読み込めませんでした。",
        details: "{{office}}から{{name}}の詳細を読み込めませんでした。"
      },
      readAgain: "再読み込み",
      readOnly: "{{office}}が応答するまで読み取り専用です。",
      ideOff: "{{office}}のファイルは IDE では開けません。",
      box: {
        paused: "戻るまで入力は一時停止中",
        offline: "このコンピューターはオフラインです",
        hint: "{{office}}の受信箱に届きます",
        delivering: "配信中",
        delivered: "{{office}}の{{name}}の受信箱に届けました。",
        notDelivered: {
          word: "配信されませんでした。",
          unreachable: "{{office}}に接続できませんでした。メッセージは入力欄に残っています。",
          refused: "{{office}}はメッセージを受け付けませんでした。メッセージは入力欄に残っています。"
        },
        unconfirmed: {
          word: "未確認。",
          text: "{{office}}が時間内に応答しませんでした。メッセージは届いている可能性があるため、再送しないでください：入力されるまで上の一覧に表示されます。"
        },
        notSteered: {
          word: "指示を反映できませんでした。",
          text: "{{office}}が受け付けませんでした。メッセージは入力欄に残っています。"
        },
        why: {
          starting: "{{office}}は起動中です。起動したら送信してください。",
          link: "{{office}}に接続されていません。理由はエージェント一覧の見出しに表示されています。",
          signIn: "先に{{office}}で{{engine}}にサインインしてください。",
          agentStopped: "{{name}}は停止しています。エージェント一覧から起動してください。",
          agentStarting: "{{name}}は起動中です。起動したら送信してください。"
        }
      },
      tooOld: "この操作には {{office}} の更新が必要です。",
      notRunning: "{{name}} は実行されていません。",
      compactHeld: "{{name}} は作業中のため、圧縮していません。手が空いたらもう一度お試しください。",
      compactFailed: "{{name}} を圧縮できませんでした。もう一度お試しください。"
    },
    teamInactive: "チームは現在有効ではないため、Cloud Office を使えません。チームの管理者に確認してください。",
    none: {
      line: "まだ Cloud Office がありません。"
    },
    open: {
      button: "Cloud Office を開く",
      short: "開く",
      line: "Cloud Office は稼働中です。開くとエージェントが表示されます。",
      failed: {
        noDevice: "現在、あなたのアカウントはこのコンピューターからのリクエストを受け付けていません。このコンピューターを確認してから、再試行してください。",
        noAccess: "このアカウントには現在 Cloud Office がありません。",
        other: "Cloud Office を開けませんでした。少し待ってから再試行してください。"
      }
    },
    "export": {
      head: "{{day}}のエクスポート",
      what: "約{{size}}。オフィスのエージェント、そのメモリ、プロジェクトを1つの .tar ファイルにまとめたものです。",
      left: "サインイン情報と保存済みのキーは含まれません。オフィスとこのエクスポートは{{deleted}}に削除されます。",
      download: "ダウンロード",
      fileName: "Cloud Office {{day}}.tar",
      progress: "約{{size}}中{{done}}",
      saved: "{{folder}}に{{file}}として保存しました。",
      savedChip: "保存済み",
      failed: {
        word: "エクスポートをダウンロードできませんでした。",
        noAnswer: "サーバーから応答がありませんでした。何も保存していません。",
        stopped: "ダウンロードが途中で止まりました。途中まで保存した分は削除しました。"
      },
      altered: {
        word: "このエクスポートは検証に失敗しました。",
        text: "届いたデータが{{day}}に保存されたものと一致しないため、ファイルは保存しませんでした。",
        ifSame: "同じ結果が続く場合は、support@harnessmd.com までご連絡ください。"
      },
      space: {
        word: "空き容量が足りません。",
        darwin: "保存するには、この Mac に約{{size}}の空きが必要です。",
        other: "保存するには、このコンピューターに約{{size}}の空きが必要です。"
      },
      none: {
        head: "ダウンロードできるエクスポートはありません。",
        text: "Cloud Office の停止前に完了したエクスポートはありません。"
      },
      writeToUs: "support@harnessmd.com までご連絡ください。"
    },
    settings: {
      licenceStopped: "{{stopped}}に停止。Pro を更新しない場合は{{deleted}}に削除されます。",
      officeStopped: "{{stopped}}に停止しました。Cloud Officeを再び追加しない場合は{{deleted}}に削除されます。",
      licenceDeleted: "{{deleted}}に削除。",
      chip: {
        stopped: "停止",
        deleted: "削除済み"
      }
    },
    size: {
      title: "サイズ",
      intro: "Cloud Office のマシンの規模です。ずっと動き続けます。",
      cpu: "CPU",
      memory: "メモリ",
      disk: "ディスク",
      cpuValue_one: "vCPU 1個",
      cpuValue_other: "vCPU {{count}}個",
      gb: "{{count}} GB",
      diskNote: "ディスクは増やすことしかできません。小さくはできません。",
      smaller: "現在より小さい",
      cost: "Fly の料金で月額約{{cost}}",
      costWhy: "Fly の公開料金（{{date}}時点）に基づく見積もりです。",
      fits: "エージェント数に決まった上限はありません。サイズを大きくすれば、より多く動かせます。",
      now: "現在：{{cpu}}、メモリ{{memory}}、ディスク{{disk}}。",
      button: "サイズ変更",
      confirm: {
        title: "Cloud Office のサイズを変更しますか？",
        fromTo: "{{from}}から{{to}}へ。",
        restartTitle: "再起動します。",
        restart: "CPU またはメモリを変更するため、Cloud Office が再起動します。数秒かかり、起動するとエージェントも戻ります。",
        growRestartTitle: "再起動する場合があります。",
        growRestart: "ディスクを増やすため、Fly が Cloud Office を再起動することがあります。数秒かかり、起動するとエージェントも戻ります。",
        growTitle: "ディスクは増やすことしかできません。",
        grow: "この後、ディスクを{{disk}}より小さくすることはできません。"
      },
      busy: "Cloud Office は再起動中です。数秒で戻ります。",
      busyDisk: "Cloud Office のディスクを拡張中です。数秒間再起動することがあります。",
      chip: "サイズ変更中",
      doneTitle: "サイズを変更しました。",
      done: "Cloud Office は現在、{{cpu}}、メモリ{{memory}}、ディスク{{disk}}です。",
      refused: {
        title: "サイズは変更されませんでした。",
        busy: "Cloud Office は別の変更を処理中です。元のままです。1分ほどしてから再試行してください。",
        tooSmall: "ディスクを現在の{{disk}}より小さくすることはできません。元のままです。",
        off: "サイズ変更はオフになっています。Cloud Office は元のままです。",
        fly: "Fly が変更を拒否しました。Cloud Office は元のままです。再試行してください。",
        failedTitle: "サイズ変更が完了しませんでした。",
        failed: "サイズ変更が完了しなかったか、結果をアプリが受け取れませんでした。Cloud Office は元のままか、ディスクだけ新しくなっている可能性があります。「現在」の横のサイズを確認してから、再試行してください。"
      },
      costList: "月額{{cost}}",
      nowUnread: "現在のサイズを読み込めませんでした。",
      notOffered: "Cloud Office のサイズはここでは変更できません。",
      notRead: "サイズを読み込めませんでした。Cloud Office は元のままです。"
    },
    enable: {
      title: "Cloud Office",
      menu: "Cloud Office を見る",
      fact: {
        what: "クラウド上にある自分専用のコンピューターで、専用のオーケストレーターがいます。このノートパソコンを閉じても、エージェントは作業を続けます。",
        limit: "オーケストレーターを含め、マシンに収まるだけのエージェントを実行できます。CPU、メモリ、ディスクのいずれかがほぼいっぱいになると、空きができるまで新しいエージェントは起動できません。エージェントを停止または削除するか、そこでファイルを削除してください。",
        sleep: "昼も夜も、常に稼働しています。",
        samePrice: "どれだけ稼働しても料金は変わりません。",
        plan: "エージェントはあなた自身の Claude または ChatGPT のプランを使います。Cloud Office で一度サインインするだけです。",
        data: "そこにあるコードとメモはあなたのものです。",
        dataCopy: "毎日コピーが保存され、いつでもダウンロードできます。"
      },
      price: "{{days}}日間、Pro に追加",
      once: "1回払いです。自動更新はされません。",
      free: "Cloud OfficeはPro込みのMaxプランに含まれます。",
      notOpen: "Cloud Office はまだすべての Pro アカウントで使えるわけではありません。アカウントごとに順次有効にしています。",
      addOnNeeded: "Cloud OfficeはPro込みのMaxプランに含まれます。当社サイトでMaxを申し込んでから、ここで設定してください。",
      button: {
        addOn: "Max を入手",
        notNow: "今はしない",
        seePro: "Pro を見る",
        tryAgain: "再試行",
        close: "閉じる",
        create: "Cloud Office を作成",
        hide: "非表示",
        later: "あとで",
        signIn: "次へ：サインイン",
        tryNow: "今すぐ試す",
        settingUp: "セットアップ中",
        connect: "このコンピューターを接続"
      },
      paid: {
        word: "ありがとうございます。",
        text: "Cloud Office をセットアップしています。最初に1つ選んでください。"
      },
      starting: {
        word: "セットアップ中。",
        text: "Cloud Office をセットアップしています。1分ほどかかります。この画面は閉じてかまいません。"
      },
      slow: {
        word: "いつもより時間がかかっています。",
        text: "通常は1分ほどで終わります。引き続き試行中です。待つか、閉じるか、再試行してください。"
      },
      retrying: {
        word: "処理が通りませんでした。",
        text: "セットアップの呼び出しに失敗しました。30秒ごとに再試行します。待つか、閉じるか、今すぐ再試行してください。"
      },
      stillStarting: {
        word: "まだ起動中です。",
        reserve: "コンピューターの確保にいつもより時間がかかっています。30秒ごとに自動で再試行し、準備ができたらここでお知らせします。",
        start: "コンピューターは確保済みですが、起動にいつもより時間がかかっています。30秒ごとに自動で再試行し、準備ができたらここでお知らせします。"
      },
      engine: {
        label: "オーケストレーターのエンジンを選択",
        hint: "オーケストレーターは Cloud Office を動かします。そこでサインインしたプランを使います。",
        once: "これは一度だけ設定します。Cloud Office を作成するまでは変更できます。",
        choose: "選択",
        chosen: "選択済み",
        footNone: "先にエンジンを選んでください。"
      },
      step: {
        reserve: "コンピューターを確保中",
        start: "起動中",
        michael: "オーケストレーターを起動中"
      },
      create: {
        foot: "1分ほどかかります。この画面は閉じてかまいません。"
      },
      ready: {
        word: "Cloud Office の準備ができました。",
        text: "オーケストレーターが待機しています。次に、エージェントを起動できるよう、そこで{{engine}}にサインインしてください。"
      },
      notCreated: {
        word: "まだ作成されていません。",
        text: "現在、コンピューターを確保できませんでした。引き続き試行し、準備ができたらここでお知らせします。",
        textTerm: "現在、コンピューターを確保できませんでした。引き続き試行し、準備ができたらここでお知らせします。{{days}}日間の期間は準備ができてから始まります。",
        textStart: "コンピューターは確保済みですが、時間内に起動しませんでした。「今すぐ試す」を押すと、準備ができたらここでお知らせします。",
        textStartTerm: "コンピューターは確保済みですが、時間内に起動しませんでした。「今すぐ試す」を押すと、準備ができたらここでお知らせします。 {{days}}日間の期間は準備ができてから始まります。"
      },
      offline: {
        word: "オフライン。",
        text: "このコンピューターはオフラインです。オンラインに戻ったら Cloud Office を追加してください。"
      },
      chip: {
        settingUp: "セットアップ中"
      },
      settingUpLine: "Cloud Office を初めて起動しています。1分ほどかかります。",
      problem: {
        failed: {
          word: "まだ作成されていません。",
          text: "こちら側の問題で止まっており、担当者による対応が必要です。後でここを確認してください。"
        },
        noDevice: {
          word: "先にこのコンピューターを接続してください。",
          text: "現在、あなたのアカウントはこのコンピューターからのリクエストを受け付けていないため、ここから Cloud Office をセットアップできません。「設定」>「接続」で接続してください。"
        },
        removed: {
          word: "削除済み。",
          text: "この Cloud Office は削除され、現在は動いていません。"
        },
        stopped: {
          word: "停止中。"
        },
        rate_limited: {
          word: "試行回数が多すぎます。",
          text: "少し待ってから再試行してください。"
        },
        server_error: {
          word: "まだ作成されていません。",
          text: "サーバーで問題が発生しました。少し待ってから再試行してください。"
        },
        invalid_body: {
          word: "作成されませんでした。",
          text: "サーバーがこのセットアップを受け付けなかったため、再試行しても同じ結果になります。選んだエンジンにまだ対応していない可能性があります。別のエンジンを選ぶか、アップデートをお待ちください。"
        },
        upstream_unavailable: {
          word: "有効になっていません。",
          text: "現在、Cloud Office は有効になっていません。後で再試行してください。"
        },
        not_available: {
          word: "このバージョンでは使えません。",
          text: "このバージョンの Munder Difflin は Cloud Office に接続できません。"
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Sandbox Office を折りたたむ",
      show: "Sandbox Office を表示",
      elsewhere: "Sandbox Office は、この Mac 上の別の Munder Difflin で開かれています。同時に開けるのは1か所だけです。",
      down: {
        tooOld: "Sandbox Office は別のバージョンの Munder Difflin でセットアップされたため、このバージョンからは接続できません。そこでの作業は保持されています。",
        signedOut: "Sandbox Office がこのアプリのキーを受け付けなかったため、接続できません。そこでの作業は保持されています。"
      },
      line: {
        connecting: "Sandbox Office に接続中。",
        down: "Sandbox Office に接続できませんでした。"
      },
      signin: {
        where: "Sandbox Office 上",
        claude: {
          footer: "コードは Sandbox Office の Claude Code に直接送られます。当社では保存しません。",
          done: "Sandbox Office で Claude Code にサインインしました。ここでエージェントを起動できます。",
          notSent: "コードが Sandbox Office に届きませんでした。「続行」を押して再送してください。"
        },
        codex: {
          done: "Sandbox Office で Codex にサインインしました。ここでエージェントを起動できます。",
          footer: "コードは Sandbox Office の Codex に直接送られます。当社では保存しません。",
          notSent: "コードが Sandbox Office に届きませんでした。「続行」を押して再送してください。"
        },
        antigravity: {
          footer: "コードは Sandbox Office の Antigravity に直接送られます。当社では保存しません。",
          done: "Sandbox Office で Antigravity にサインインしました。ここでエージェントを起動できます。",
          notSent: "コードが Sandbox Office に届きませんでした。「続行」を押して再送してください。"
        },
        grok: {
          footer: "コードは Sandbox Office の Grok に直接送られます。当社では保存しません。",
          done: "Sandbox Office で Grok にサインインしました。ここでエージェントを起動できます。",
          notSent: "コードが Sandbox Office に届きませんでした。「続行」を押して再送してください。"
        },
        opencode: {
          footer: "コードは Sandbox Office の OpenCode に直接送られます。当社では保存しません。",
          done: "Sandbox Office で OpenCode にサインインしました。ここでエージェントを起動できます。",
          notSent: "コードが Sandbox Office に届きませんでした。「続行」を押して再送してください。"
        },
        dropped: {
          text: "Sandbox Office との接続が切れました。最初からやり直してください。"
        }
      }
    },
    fold: "Cloud Office を折りたたむ",
    show: "Cloud Office を表示",
    state: {
      awake: "接続済み",
      asleep: "スリープ中",
      waking: "復帰中",
      connecting: "接続中",
      reconnecting: "再接続中",
      offline: "オフライン",
      down: "未接続",
      recovering: "復旧中",
      elsewhere: "別の場所で使用中",
      off: "オフ"
    },
    usageNoLimit: "{{running}}人が実行中",
    elsewhere: "Cloud Office は別のコンピューターの Munder Difflin で開かれています。同時に開けるのは1か所だけです。",
    useHere: "ここで使う",
    down: {
      tooOld: "このアプリは Cloud Office に対して古すぎます。Munder Difflin を更新してください。",
      signedOut: "Cloud Office がこのコンピューターのキーを受け付けませんでした。"
    },
    line: {
      behind: "古いバージョンで動作中：一部の機能はまだ使えません。",
      behindTitle: "Cloud Office はこのアプリより古いバージョンで動いているため、このアプリの一部の機能は、こちらで更新するまで使えません。あなたが行う作業はありません。",
      connecting: "Cloud Office に接続中。",
      asleep: "{{time}}からスリープ中。ここでエージェントを開くと復帰します。",
      asleepNoTime: "スリープ中。ここでエージェントを開くと復帰します。",
      waking: "復帰中。数秒かかります。エージェントは止まったところから再開します。",
      reconnecting: "接続が切れました。{{n}}秒後に再試行します。戻るまで入力は一時停止します。",
      reconnectingNoTime: "接続が切れました。再試行中です。戻るまで入力は一時停止します。",
      offline: "このコンピューターはオフラインです。{{office}}は専用のマシンで動いており、このアプリがなくても動き続けます。{{time}}時点の表示です。",
      offlineNoTime: "このコンピューターはオフラインです。{{office}}は専用のマシンで動いており、このアプリがなくても動き続けます。",
      down: "Cloud Office に接続できませんでした。専用のマシンで動いており、このアプリがなくても動き続けます。",
      recovering: "Cloud Office を新しいマシンに移動中です。約{{n}}分かかります。",
      recoveringNoTime: "Cloud Office を新しいマシンに移動中です。",
      off: "このアカウントでは Cloud Office がオフになっています。",
      stopped: "Cloud Office は当社で停止しました。当社が再開するまで停止したままです。"
    },
    empty: {
      title: "まだエージェントがいません。",
      body: "エージェントを追加して、このオフィスで作業を始めましょう。"
    },
    strip: {
      lead: "{{engines}}のいずれかにサインインしてください。1つあれば十分です。",
      signInWord: "サインイン",
      optional: "任意",
      signin: "サインインが必要"
    },
    cap: {
      title: "{{name}}のトークン上限",
      where: "{{office}}内",
      lead: "{{name}}がこのトークン数を使うと停止し、その行に表示されます。上限を引き上げて再起動できます。",
      field: "トークン上限",
      unit: "トークン",
      placeholder: "上限なし",
      none: "上限なし。{{name}}はトークンで停止しません。",
      set: "{{name}}は{{cap}}トークンを使うと停止します。",
      used: "これまでの使用量：{{used}}トークン。",
      clear: "上限をなくすには、欄を空にしてください。",
      save: "保存",
      invalid: "1から100億までの整数でトークン数を入力するか、上限なしにするには欄を空にしてください。",
      notSaved: "上限は保存されませんでした：{{office}}が接続されていません。何も変更していません。",
      under: {
        word: "{{name}}はすでにこれ以上使っています。",
        body: "保存すると{{name}}は停止します。作業を続けさせるには、{{used}}より大きい上限を設定してください。",
        save: "保存して{{name}}を停止"
      }
    },
    row: {
      neverStarted: "ここでは未起動",
      modelRefused: {
        line: "{{model}}は Cloud Office でサインインしているプランにありません。デフォルトの{{default}}を使いますか？",
        use: "使う"
      },
      retired: "ノートパソコンで引退済み",
      retiredCloud: "Cloud Office で引退済み",
      remove: "削除",
      stopped: "停止",
      starting: "起動中",
      asleep: "スリープ中",
      failed: "起動できませんでした",
      memoryTip: "{{office}}のメモリが不足しているため、{{name}}は今は起動できません。そこでエージェントを停止または削除してからもう一度試すか、しばらくしてから試してください。",
      memoryWait: "{{office}}のメモリが不足しているため、{{name}}はまだ起動していません。空きができると自動で起動します。今すぐ空けるには、そこでエージェントを停止または削除してください。",
      cpuTip: "{{office}}のCPUがほぼ使い切られているため、{{name}}は今は起動できません。そこでエージェントを停止または削除してからもう一度試すか、しばらくしてから試してください。",
      cpuWait: "{{office}}のCPUがほぼ使い切られているため、{{name}}はまだ起動していません。空きができると自動で起動します。今すぐ空けるには、そこでエージェントを停止または削除してください。",
      diskTip: "{{office}}のディスクがほぼいっぱいのため、{{name}}は今は起動できません。そこでファイルを削除してから、もう一度試してください。",
      diskWait: "{{office}}のディスクがほぼいっぱいのため、{{name}}はまだ起動していません。空きができると自動で起動します。今すぐ空けるには、そこでファイルを削除してください。",
      fullTip: "{{office}}には今、別のエージェントを動かす余裕がないため、{{name}}は起動できません。そこでエージェントを停止または削除してからもう一度試すか、しばらくしてから試してください。",
      signInFirst: "先に{{engine}}にサインインしてください",
      needsYou: "{{name}}があなたの回答を待っています。開いてターミナルで返信してください。",
      needsYouOpen: "{{name}}がターミナルであなたの回答を待っています。",
      heldBySchedule: "{{name}}を停止したため、スケジュールでは起動されません。スケジュールからのメールは、起動するまで受信箱に保管されます。",
      menu: {
        more: "{{name}}のその他の操作",
        open: "開く",
        stop: "停止",
        cap: "トークン上限",
        noCap: "上限なし"
      },
      cap: {
        agent: "{{name}}はトークン上限{{cap}}のうち{{used}}を使い、停止しました。上限をそれより上げてから起動してください。",
        agentRefused: "起動しませんでした。{{name}}はまだトークン上限を超えています：使用量{{used}}、上限{{cap}}。先に上限をそれより上げてください。",
        strip: "トークン上限に到達",
        button: "上限を変更",
        line: "{{cap}}トークン中{{used}}を使用"
      },
      stop: {
        title: "{{office}}の{{name}}を停止しますか？",
        body: "停止するのは{{office}}の{{name}}だけです。実行中のステップは中断されます。メモリ、ファイル、会話は、再起動したときのために保持されます。",
        confirm: "{{name}}を停止",
        failed: "{{name}}を停止できませんでした。メニューから再試行してください。"
      }
    },
    button: {
      start: "開始",
      wake: "スリープ解除",
      tryAgain: "再試行",
      writeToUs: "メールアドレスをコピー"
    },
    signin: {
      title: {
        antigravity: "Antigravity にサインイン",
        grok: "Grok にサインイン",
        opencode: "OpenCode にサインイン",
        claude: "Claude Code にサインイン",
        codex: "Codex にサインイン"
      },
      where: {
        cloud: "Cloud Office 上"
      },
      starting: "サインインを開始しています。",
      looking: "{{engine}} にすでにサインインしているか確認しています。",
      claude: {
        introShort: "お使いの Claude プランでサインインします。",
        intro: "お使いの Claude プランでサインインします。ブラウザーで Claude のサインインページが開きます。",
        step1: "サインインページを開いて承認してください。",
        step2: "表示されたコードをコピーして、ここに貼り付けてください。",
        step1Address: "このアドレスをブラウザーで開いて承認してください。",
        step2Paste: "ページに表示されたコードをコピーして、ここに貼り付けてください。",
        step2Device: "そのページでこのコードを入力してください。",
        waitingPage: "ページでの操作が終わるのを待っています。",
        codeLabel: "コード",
        footer: "コードは Cloud Office の Claude Code に直接送られます。当社では保存しません。",
        notSent: "コードが Cloud Office に届きませんでした。「続行」を押して再送してください。",
        done: "Cloud Office で Claude Code にサインインしました。ここでエージェントを起動できます。",
        failed: "そのコードは無効か、期限切れです。やり直して新しいコードを取得してください。",
        expired: "コードの期限が切れました。やり直して新しいコードを取得してください。"
      },
      codex: {
        introShort: "お使いの ChatGPT プランでサインインします。",
        intro: "お使いの ChatGPT プランでサインインします。",
        step1: "サインインページを開いてください。",
        step2: "そこでこのコードを入力してください：",
        waiting: "サインインページでの操作が終わるのを待っています。",
        step1Address: "このアドレスをブラウザーで開いてサインインしてください。",
        step2Paste: "ページに表示されたコードをコピーして、ここに貼り付けてください。",
        step2Device: "そのページでこのコードを入力してください。",
        waitingPage: "ページでの操作が終わるのを待っています。",
        codeLabel: "コード",
        footer: "コードは Cloud Office の Codex に直接送られます。当社では保存しません。",
        notSent: "コードが Cloud Office に届きませんでした。「続行」を押して再送してください。",
        done: "Cloud Office で Codex にサインインしました。ここでエージェントを起動できます。",
        failed: "そのコードは無効か、期限切れです。やり直して新しいコードを取得してください。",
        expired: "コードの期限が切れました。やり直して新しいコードを取得してください。"
      },
      antigravity: {
        introShort: "お使いの Google アカウントでサインインします。",
        intro: "お使いの Google アカウントでサインインします。",
        step1Address: "このアドレスをブラウザーで開いて承認してください。",
        step2Paste: "ページに表示されたコードをコピーして、ここに貼り付けてください。",
        step2Device: "そのページでこのコードを入力してください。",
        waitingPage: "ページでの操作が終わるのを待っています。",
        codeLabel: "コード",
        footer: "コードは Cloud Office の Antigravity に直接送られます。当社では保存しません。",
        notSent: "コードが Cloud Office に届きませんでした。「続行」を押して再送してください。",
        done: "Cloud Office で Antigravity にサインインしました。ここでエージェントを起動できます。",
        failed: "そのコードは無効か、期限切れです。やり直して新しいコードを取得してください。",
        expired: "コードの期限が切れました。やり直して新しいコードを取得してください。",
        method: {
          google: "Google アカウント",
          cloud: "Google Cloud プロジェクト",
          text: "Antigravity がサインイン方法を尋ねています。お使いの Google アカウントか、仕事で使う Google Cloud プロジェクトを選んでください。ターミナルでは Antigravity 自身のメニューが表示されます。"
        },
        terms: {
          intro: "Antigravity は開始前に利用規約を読むよう求めています。以下の文章は Antigravity 自身のものです。",
          textLabel: "Antigravity の規約",
          link: {
            terms: "利用規約",
            privacy: "プライバシー ポリシー",
            cloudTerms: "Google Cloud 利用規約"
          },
          boxNote: "任意です。同意しない場合はチェックを入れないでください。",
          footer: "選択はそのまま Antigravity に送られます。チェックを代わりに入れることはありません。",
          notSent: "選択が Antigravity に届きませんでした。続行を押してもう一度送ってください。",
          finishing: "Antigravity がセットアップを完了しています"
        }
      },
      grok: {
        introShort: "お使いの Grok プランでサインインします。",
        intro: "お使いの Grok プランでサインインします。",
        step1Address: "このアドレスをブラウザーで開いてサインインしてください。",
        step2Paste: "ページに表示されたコードをコピーして、ここに貼り付けてください。",
        step2Device: "そのページでこのコードを入力してください。",
        waitingPage: "ページでの操作が終わるのを待っています。",
        codeLabel: "コード",
        footer: "コードは Cloud Office の Grok に直接送られます。当社では保存しません。",
        notSent: "コードが Cloud Office に届きませんでした。「続行」を押して再送してください。",
        done: "Cloud Office で Grok にサインインしました。ここでエージェントを起動できます。",
        failed: "そのコードは無効か、期限切れです。やり直して新しいコードを取得してください。",
        expired: "コードの期限が切れました。やり直して新しいコードを取得してください。"
      },
      opencode: {
        introShort: "OpenCode で使っているプロバイダーにサインインします。",
        intro: "OpenCode で使っているプロバイダーにサインインします。",
        step1Address: "このアドレスをブラウザーで開いてサインインしてください。",
        step2Paste: "ページに表示されたコードをコピーして、ここに貼り付けてください。",
        step2Device: "そのページでこのコードを入力してください。",
        waitingPage: "ページでの操作が終わるのを待っています。",
        codeLabel: "コード",
        footer: "コードは Cloud Office の OpenCode に直接送られます。当社では保存しません。",
        notSent: "コードが Cloud Office に届きませんでした。「続行」を押して再送してください。",
        done: "Cloud Office の OpenCode にサインインしました。ここでエージェントを起動できます。",
        failed: "コードが無効か、期限切れです。もう一度やり直して新しいコードを取得してください。",
        expired: "コードの期限が切れました。もう一度やり直して新しいコードを取得してください。"
      },
      code: {
        placeholder: "コードを貼り付け",
        waiting: "コードを待っています。",
        noHash: "コード全体をコピーしてください。途中に # が含まれています。",
        checking: "コードを確認しています。"
      },
      done: {
        word: "サインイン済み"
      },
      failed: {
        word: "未サインイン"
      },
      fallback: {
        textAddress: "Munder Difflin はサインインのアドレスを読み取れませんでした。下のターミナルにアドレスが表示されていれば、https で始まっています。全体をコピーしてブラウザーで開いてください。表示されていなければ「やり直す」を押してください。",
        textSetup: "Antigravity のセットアップでもう 1 つ質問があります。下のターミナルで答えてください。",
        textSetAside: "このサインインで示されたアドレスは Munder Difflin が確認できないものなので、表示していません。そのアドレスの行き先がわかる場合にのみ、下のターミナルで完了してください。",
        word: "ターミナルで完了",
        text: "サインインページのアドレスを読み取れませんでした。下のターミナルで完了してください。",
        notOpened: "Munder Difflin はこのサインインページを開いていません。下のターミナルで完了してください。"
      },
      terminal: {
        footer: "これは{{engine}}自体のサインインです。入力した内容はそのまま送られます。",
        label: "ターミナル"
      },
      dropped: {
        word: "接続が切れました",
        text: "Cloud Office への接続が切れました。もう一度やり直してください。"
      },
      offline: {
        word: "オフライン",
        text: "このコンピューターはオフラインです。オンラインに戻ったらサインインしてください。"
      },
      asleep: {
        word: "スリープ中",
        text: "Cloud Office はスリープ中です。サインインするとスリープが解除されます。"
      },
      secret: {
        show: "表示",
        hide: "非表示"
      },
      again: {
        signOut: "サインアウトするには、「設定」の「Cloud Office」を開いてください。",
        button: "もう一度サインイン"
      },
      engines: {
        forNowList: "{{office}}は現在{{engines}}に対応しています。今後さらに追加される予定です。",
        forNow: "{{office}}は現在 Claude Code と Codex に対応しています。今後さらに追加される予定です。"
      },
      address: {
        label: "サインインのアドレス",
        open: "ブラウザーで開く"
      },
      open: {
        refused: {
          word: "開いていません",
          text: "Munder Difflin はこのページを開いていません。アドレスをコピーしてブラウザーで開いてください。"
        }
      },
      unknownSite: {
        word: "このアドレスを確認",
        text: "Munder Difflin はこのアドレスの行き先のサイト（{{host}}）を知らないため、自動では開きません。知っているサイトであれば、アドレスをコピーしてブラウザーで開いてください。",
        step1: "このアドレスをコピーしてブラウザーで開いてください。"
      },
      button: {
        signIn: "サインイン",
        open: "サインインページを開く",
        openAgain: "もう一度開く",
        "continue": "続ける",
        checking: "確認中",
        done: "完了",
        startAgain: "やり直す",
        terminal: "ターミナルを開く",
        back: "パネルに戻る",
        wake: "スリープを解除してサインイン",
        notNow: "後で",
        close: "閉じる",
        copy: "コピー",
        copied: "コピーしました"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Sandbox Office のセットアップが完了しました",
      sub: {
        one: "残りの作業はあと1つです",
        none: "残りの作業はありません",
        noCount: "残りの作業"
      },
      engines: {
        notKnown: "これらのサインイン状況について、{{office}}からまだ報告がありません。自動で反映されます。",
        notKnownOne: "{{engine}}のサインイン状況について、{{office}}からまだ報告がありません。自動で反映されます。"
      },
      step: {
        signIn: "Claude Code または Codex にサインイン"
      },
      oneIsEnough: "続けるにはどちらか1つで十分です。もう一方を使うエージェントが必要になったら、そちらにもサインインしてください。",
      first: {
        title: "{{name}}は自動で起動します",
        waits: "このオフィスの最初のエージェントである{{name}}は{{engine}}で動作します。{{engine}}にサインインすると自動で起動します。",
        starting: "{{engine}}にサインインしました。{{name}}を起動しています。",
        signedIn: "{{engine}}にサインインしました。{{name}}が自動で起動しない場合は、エージェント一覧から起動してください。",
        running: "{{name}}は実行中です。エージェント一覧で開いてください。",
        notRunning: {
          title: "{{name}}は実行されていません",
          text: "理由はエージェント一覧の該当行に表示されています。"
        },
        autoAnyEngine: "このオフィスの最初のエージェントである{{name}}は、エンジンにサインインすると自動で起動します。",
        otherEngine: "{{name}}は{{engine}}で動作しますが、ここではサインインしていません。{{engine}}にサインインすると{{name}}が起動します。{{other}}で動作するエージェントは今すぐ起動できます。"
      },
      chip: {
        done: "完了",
        needsYou: "対応が必要",
        optional: "任意",
        signedIn: "サインイン済み",
        notSignedIn: "未サインイン",
        waitsFor: "{{engine}}待ち",
        starting: "起動中",
        running: "実行中"
      },
      close: "閉じる"
    },
    menu: {
      setup: "Sandbox Office をセットアップ"
    },
    rail: {
      chip: {
        awake: "稼働中",
        stopped: "停止中",
        starting: "起動中",
        notStarted: "未起動",
        setup: "セットアップ未完了",
        notConnected: "未接続"
      },
      stopped: "実行されていません。ファイル、メモリ、キーは保持されています。作業中だったエージェントは停止されました。",
      ended: "Sandbox Office が自動的に停止しました。エージェントは停止しています。ファイル、メモリ、キーは保持されています。",
      start: "起動",
      stop: "オフィスを停止",
      starting: "Sandbox Office を起動しています。",
      failed: {
        word: "起動できませんでした。",
        button: "再試行",
        line: "Sandbox Office では何も変更されていません。"
      },
      setup: {
        word: "未完了です。",
        button: "セットアップを完了",
        line: "セットアップが途中で止まりました。"
      }
    },
    stop: {
      ask: {
        title: "オフィスを停止しますか？",
        one: "1人のエージェントが作業中です。停止されます。",
        many: "{{n}}人のエージェントが作業中です。停止されます。",
        more: "自動では再開しません。ファイル、メモリ、キーは保持されます。",
        cancel: "キャンセル",
        confirm: "オフィスを停止",
        notConnected: "停止すると、エージェントが今行っている作業は終了します。このバージョンの Munder Difflin では再起動されません。"
      }
    },
    setup: {
      title: "Sandbox Office をセットアップ",
      steps: {
        setup: "セットアップ",
        signin: "サインイン",
        move: "{{name}}を移動"
      },
      what: "Sandbox Office は、このコンピューター上にある2つ目のオフィスです。専用の小さな Linux コンピューターの中で動作し、独自のオーケストレーター、エージェント、タスク、キーを持ちます。あなたのファイルにはアクセスできません。",
      fact: {
        mac: {
          password: "Apple のコンテナツールをインストールするため、Mac のパスワードを1回だけ求めます。",
          memory: "サンドボックス内のエージェントの実行中は、最大{{memory}} GB のメモリを使います。これは設定で変更できます。"
        },
        win: {
          wsl: "Windows Subsystem for Linux を有効にします。管理者権限と1回の再起動が必要です。",
          memory: "サンドボックス内のエージェントの実行中は、約{{memory}} GB のメモリを使います。上限を設定する前に、セットアップで確認します。"
        },
        download: "約{{download}} MB をダウンロードし、ディスクを約{{disk}} GB 使います。{{free}} GB の空き容量が必要です。",
        downloadPlain: "サンドボックスをダウンロードします。{{free}} GB の空き容量が必要です。",
        time: "家庭用の回線で数分かかります。",
        image: "受け取ったオフィスイメージファイルを使います。ダウンロードは行いません。",
        memory: "実行中は最大{{n}} GB のメモリを使います。これは設定で変更できます。",
        keys: "キーはオフィスの中で入力します。このコンピューターからは何もコピーされません。",
        clone: "そこにいるエージェントは、git からクローンしたプロジェクトの専用コピーで作業します。エージェントがプッシュし、あなたがプルすると、変更があなたのフォルダーに反映されます。",
        disk: "オフィス全体が、このコンピューター上の1つのディスクに収められています。エージェントのメモリ、タスク、キー、プロジェクトのコピーもすべてです。Sandbox Office を削除すると、そのすべてが削除されます。プッシュ済みの作業は git リモートに残ります。",
        autoMode: "このオフィスのエージェントは、あなたに確認せずに動作します。ここで入力したキーを使い、git リモートにプッシュできます。この動作は、まだアプリからオフにできません。"
      },
      engine: {
        title: "オーケストレーターのエンジンを選択",
        text: "{{mainOffice}}は{{otherEngine}}で動作しています。{{office}}は現在 Claude Code と Codex に対応しており、今後さらに追加される予定です。このオフィスの最初のエージェントであるオーケストレーター用に、どちらかを選んでください。",
        textCustom: "{{mainOffice}}はカスタムコマンドで動作しています。{{office}}は現在 Claude Code と Codex に対応しており、今後さらに追加される予定です。このオフィスの最初のエージェントであるオーケストレーター用に、どちらかを選んでください。",
        choose: "選択",
        chosen: "選択済み",
        once: "これは一度だけ設定します。「セットアップ」を押すまでは選択を変更できます。",
        onceNoSpace: "これは一度だけ設定します。セットアップが始まるまでは選択を変更できます。",
        footNone: "まず Claude Code か Codex を選んでください。"
      },
      foot: {
        intro: "「セットアップ」を押すまで、何もインストールされません。",
        download: "閉じてもダウンロードは続きます。",
        paused: "閉じても何も失われません。",
        finishing: "もうすぐ完了します。"
      },
      checkAgainNoAnswer: "{{office}}から確認への応答がありませんでした。結果は自動で反映されます。",
      button: {
        setUp: "セットアップ",
        notNow: "後で",
        cancel: "キャンセル",
        hide: "非表示",
        tryNow: "今すぐ試す",
        tryAgain: "再試行",
        close: "閉じる",
        details: "詳細",
        ok: "OK",
        checkAgain: "再確認",
        next: "次へ：サインイン",
        restartNow: "今すぐ再起動",
        later: "後で",
        addLines: "行を追加",
        leave: "そのままにする",
        help: "有効にする方法",
        cloud: "Cloud Office を見る",
        signIn: "サインイン"
      },
      wait: {
        mac: "macOS のウインドウでパスワードの入力を待っています。",
        win: "Windows のウインドウでの承認を待っています。"
      },
      item: {
        mac: {
          tool: "Apple のコンテナツールをインストール"
        },
        win: {
          wsl: "Windows Subsystem for Linux を有効にする"
        },
        download: "サンドボックスをダウンロード",
        check: "ダウンロードを確認",
        disk: "オフィスのディスクを作成",
        image: "オフィスイメージを読み込む",
        start: "オフィスを起動"
      },
      chip: {
        failed: "失敗",
        paused: "一時停止中",
        restart: "再起動が必要"
      },
      download: {
        progress: "{{done}} / {{total}} MB",
        left: "残り約{{n}}分",
        leftOne: "残り約1分"
      },
      hidden: "サンドボックスのセットアップ · {{percent}}%",
      hiddenTip: "サンドボックスのセットアップを表示",
      paused: {
        word: "一時停止中です。",
        text: "オンラインに戻ると再開します。"
      },
      done: {
        word: "Sandbox Office の準備ができました。",
        text: "サイドバーに表示されています。次に、その中で Claude Code または Codex にサインインして、エージェントが作業できるようにしてください。"
      },
      error: {
        stays: "{{name}}はノートパソコン上に残ります。ここで、または後で「設定」の「サンドボックス」から再試行できます。",
        cancelled: "インストールはキャンセルされました。",
        disk: {
          title: "空き容量が足りません。",
          body: "{{free}} GB の空き容量が必要です。この Mac の空き容量は{{has}} GB です。容量を空けてから再確認してください。",
          bodyWin: "{{free}} GB の空き容量が必要です。この PC の空き容量は{{has}} GB です。容量を空けてから再確認してください。",
          bodyPlain: "{{free}} GB の空き容量が必要です。容量を空けてから再確認してください。",
          foot: "何もインストールされていません。"
        },
        checksum: "ダウンロードしたファイルが破損しています。再試行して、もう一度ダウンロードしてください。",
        notStarted: "Apple のコンテナツールはインストールされましたが、起動しませんでした。",
        virtualization: {
          word: "この PC のファームウェアで仮想化がオフになっています。",
          text: "仮想化をオンにしてから再試行してください。{{name}}はノートパソコン上に残ります。ここで、または後で「設定」の「サンドボックス」から再試行できます。"
        },
        admin: "セットアップには、この PC の管理者アカウントが必要です。",
        other: "セットアップが完了しませんでした。",
        busy: "別のオフィスがこれをセットアップしています。しばらくしてから再試行してください。"
      },
      win: {
        restart: {
          word: "完了するには Windows を再起動してください。",
          text: "次に Munder Difflin を開いたときに、セットアップが自動で再開します。"
        },
        memory: {
          title: "サンドボックスのメモリを{{memory}} GB に制限しますか？",
          body: "Windows はこの上限を、ほかの Linux と共有する1つのファイル（.wslconfig）に保存します。そのため、この上限はほかの Linux にも適用されます。次の2行を追加します：",
          leave: "そのままにすると、サンドボックスが使えるメモリ量は Windows が決めます。"
        }
      },
      unsupported: {
        title: "この Mac には対応していません",
        body: "Sandbox Office には、Apple シリコン搭載で macOS 26 以降の Mac が必要です。何も変更されていません。",
        update: "使うには macOS をアップデートしてください。",
        cloud: "代わりに Cloud Office でエージェントを実行できます。"
      },
      folder: {
        label: "プロジェクトフォルダー",
        change: "変更",
        choose: "選択",
        none: "フォルダーが選択されていません",
        sees: "サンドボックスから見えるのは、このフォルダーと、サンドボックス内の各エージェント専用のフォルダーだけです。このコンピューター上のほかのものは見えません。",
        chip: "使用不可",
        foot: {
          none: "続けるにはプロジェクトフォルダーを選んでください。",
          bad: "続けるには別のフォルダーを選んでください。"
        },
        bad: {
          home: "ホームフォルダーにはあなたのすべてが入っています。その中のフォルダーを選んでください。",
          outside: "このフォルダーはホームフォルダーの外にあります。ホームフォルダー内のフォルダーを選んでください。",
          hidden: "隠しフォルダーと Library は使用できません。別のフォルダーを選んでください。",
          office: "このフォルダーにはオフィス自体のファイルがあります。プロジェクトだけが入ったフォルダーを選んでください。",
          other: "このフォルダーは使用できません。別のフォルダーを選んでください。"
        }
      },
      image: {
        waiting: {
          word: "オフィスイメージがまだこのコンピューターにありません。",
          text: "受け取ったファイルを選んでください。"
        },
        choose: "ファイルを選択",
        chooseAnother: "別のファイルを選択",
        loading: "オフィスイメージを読み込んでいます。しばらくかかる場合があります。",
        missing: "そのファイルにはオフィスイメージが含まれていません。",
        diskFull: "この Mac のディスクがいっぱいのため、オフィスイメージを読み込めませんでした。",
        diskFullText: "容量を空けてから再試行してください。",
        refused: "そのファイルは使用できませんでした。",
        refusedText: "何も変更されていません。受け取ったファイルを選んでください。",
        progress: {
          check: "ファイルを確認中：{{done}} / {{total}} GB",
          load: "イメージを読み込み中：{{done}} / {{total}} GB",
          finishing: "読み込みを仕上げています",
          left: "残り約{{minutes}}分",
          leftUnderMinute: "残り1分未満",
          quiet: "{{minutes}}分間進んでいません。{{limit}}分間進まない場合、読み込みは停止します。"
        },
        stalled: "オフィスイメージの読み込みが止まりました。",
        stalledText: "数分間進まなかったため、読み込みを終了しました。ファイルに問題があるとは限りません。同じファイルで再試行し、また止まる場合は、この Mac でほかの作業を閉じてください。"
      },
      failedRest: "Sandbox Office の外では何も変更されていません。ここで、または後でサイドバーから再試行できます。",
      imageRefused: {
        word: {
          notUsed: "使用されませんでした。",
          notChecked: "確認されませんでした。",
          notStarted: "起動されませんでした。"
        },
        setup: {
          file: "このファイルはこのバージョンの Munder Difflin 用のオフィスイメージではないため、使用されませんでした。このバージョン用に受け取ったファイルを選んでください。",
          loaded: "読み込まれたオフィスイメージはこのバージョンの Munder Difflin 用ではないため、使用されませんでした。このバージョン用に受け取ったファイルを選んでください。",
          notChecked: "オフィスイメージを確認できなかったため、セットアップはこのステップで停止しました。再試行するか、このバージョン用に受け取ったファイルを選んでください。",
          cannotCheck: "オフィスイメージを確認できなかったため、セットアップはこのステップで停止しました。このバージョン用に受け取ったファイルを選んでください。",
          otherVersion: "このオフィスイメージは別のバージョンの Munder Difflin 用のため、使用されませんでした。このバージョン用に受け取ったファイルを選んでください。",
          twoImages: "Apple のコンテナツールに、同じ名前で内容の異なるオフィスイメージが2つあるため、セットアップはこのステップで停止しました。",
          unknown: "Munder Difflin がオフィスイメージを受け入れなかったため、セットアップはこのステップで停止しました。このバージョン用に受け取ったファイルを選んでください。",
          officeNewer: "新しいバージョンの Munder Difflin が Sandbox Office をそのバージョンのオフィスイメージに移行したため、このファイルは使用されませんでした。Sandbox Office を使うには、その新しいバージョンを開いてください。"
        },
        start: {
          notThisVersion: "この Mac にあるオフィスイメージが、このバージョンの Munder Difflin 用のものと一致しないため、Sandbox Office は起動されませんでした。このバージョン用に受け取ったファイルを選んでください。",
          tool: "Apple のコンテナツールにオフィスイメージを問い合わせできなかったため、Sandbox Office は起動されませんでした。",
          cannotCheck: "この Mac にあるオフィスイメージを確認できなかったため、Sandbox Office は起動されませんでした。このバージョン用に受け取ったファイルを選んでください。",
          unknown: "このバージョンの Munder Difflin が、この Mac にあるオフィスイメージを認識できないため、Sandbox Office は起動されませんでした。このバージョン用に受け取ったファイルを選んでください。",
          otherVersion: "Sandbox Office は別のバージョンの Munder Difflin でセットアップされているため、このバージョンからは接続できません。このバージョン用に受け取ったファイルを選んでください。",
          twoImages: "Apple のコンテナツールに、同じ名前で内容の異なるオフィスイメージが2つあるため、Sandbox Office は起動されませんでした。",
          officeNewer: "新しいバージョンの Munder Difflin が Sandbox Office をそのバージョンのオフィスイメージに移行したため、このバージョンでは起動しませんでした。Sandbox Office を起動するには、その新しいバージョンを開いてください。",
          moved: "起動を待っている間に Sandbox Office が別のオフィスイメージに移行されたため、起動されませんでした。もう一度起動してください。"
        },
        join: {
          running: "Sandbox Office は実行中ですが、Munder Difflin は接続していません",
          notAccepted: "{{running}}：実行に使われているオフィスイメージは、このバージョンの Munder Difflin では受け入れられませんでした。停止すると、エージェントが今行っている作業は終了します。続けるにはオフィスを停止してください。",
          tool: "{{running}}：Apple のコンテナツールにオフィスイメージを問い合わせできませんでした。停止すると、エージェントが今行っている作業は終了します。再試行するか、オフィスを停止してください。",
          gone: "{{running}}：Apple のコンテナツールの一覧にオフィスイメージがなくなりました。停止すると、エージェントが今行っている作業は終了します。オフィスを停止してから、このバージョン用に受け取ったファイルを選んでください。",
          officeNewer: "Sandbox Office は実行中ですが、このバージョンの Munder Difflin は接続しませんでした。新しいバージョンがオフィスをそのバージョンのオフィスイメージに移行しています。Sandbox Office を使うには、その新しいバージョンを開いてください。"
        }
      },
      startFailed: {
        word: "Sandbox Office はセットアップ済みですが、起動できませんでした。"
      },
      start: {
        reason: {
          lowMemory: "この Mac の空きメモリが少なすぎて起動できません。いくつかのアプリを閉じて再試行してください。",
          disk: "ディスクがいっぱいです。容量を空けて再試行してください。",
          image: "オフィスイメージがこのコンピューターにありません。セットアップを完了して、もう一度読み込んでください。",
          tool: "Apple のコンテナツールを起動できませんでした。",
          port: "オフィスに必要なポートを、このコンピューター上の別のものが使っています。",
          busy: "Sandbox Office を別のもの（別の Munder Difflin、または進行中のステップ）が使っています。この状態が続く場合は、Sandbox Office を停止してから、もう一度起動してください。",
          connectRefused: "オフィスは起動しましたが、アプリの接続を受け付けませんでした。",
          stopFailed: "オフィスを停止できませんでした。まだ実行中です。",
          unknown: "Sandbox Office が起動しませんでした。"
        },
        keysUnreadable: "Sandbox Office がこの Mac に保存しているキーを、現在読み取れません。何も置き換えられていません。後でもう一度お試しください。"
      },
      strip: {
        label: "Sandbox Office をセットアップしています",
        step: "ステップ {{n}}/4",
        tip: "セットアップを表示"
      }
    },
    move: {
      "in": {
        title: "{{name}}をノートパソコンのサンドボックスに移動",
        body: "{{name}}はサンドボックス内で再起動し、会話を引き継ぎます。{{name}}が作業中の場合は、そのターンを終えてから移動します。",
        changes: "{{name}}が見られるのは、プロジェクトフォルダーと専用のエージェントフォルダーだけです。このコンピューターのほかの部分は見えません。",
        folder: "{{name}}が使えるフォルダー",
        change: "変更",
        skills: {
          title: "{{name}}のスキルのうち{{count}}個が、このコンピューター上のツールを使っています。",
          titleOne: "{{name}}のスキルのうち1個が、このコンピューター上のツールを使っています。",
          body: "サンドボックスからはそれらのツールが見えません。",
          item: "{{skill}}は{{tool}}を使用",
          end: "サンドボックス内にこれらをインストールするまで、スキルは失敗します。"
        },
        chrome: {
          title: "Claude in Chrome は使えません。",
          body: "サンドボックス内のエージェントは Claude in Chrome を使えません。公開ウェブは内蔵ブラウザーで閲覧します。",
          accounts: "エージェントはあなたとしてウェブサイトにサインインできません。代わりにアカウントを接続してください。",
          button: "接続",
          quiet: "サンドボックス内のエージェントは Claude in Chrome を使えません。"
        }
      },
      back: {
        title: "{{name}}をノートパソコンに戻す",
        body: "{{name}}はノートパソコン上で再起動し、会話を引き継ぎます。{{name}}が作業中の場合は、そのターンを終えてから移動します。",
        changes: "{{name}}は以前と同じように、このコンピューターを再び見られるようになります。"
      },
      button: {
        move: "移動",
        cancel: "キャンセル"
      },
      restart: {
        title: "このフォルダーを追加するには、サンドボックスを再起動してください。",
        body: "プロジェクトフォルダー（{{folder}}）の外にあります。",
        others: "{{names}}は現在サンドボックス内にいます。ターンを終えてからサンドボックスとともに再起動し、会話を引き継ぎます。",
        othersOne: "{{name}}は現在サンドボックス内にいます。ターンを終えてからサンドボックスとともに再起動し、会話を引き継ぎます。",
        go: "再起動して移動"
      }
    },
    folders: {
      section: "サンドボックスから見えるフォルダー",
      projects: "プロジェクトフォルダー。この中にプロジェクトがあるエージェントは、再起動なしで移動できます。",
      agent: "{{name}}専用のエージェントフォルダー。{{name}}がサンドボックス内にいる間は共有されます。",
      always: "常時",
      usedBy: "{{names}}が使用中",
      unused: "使用しているエージェントはいません",
      inUse: "{{names}}が使用中です。先にノートパソコンに移動してください。",
      outside: "プロジェクトフォルダーの外にあります。{{names}}が使用中です。",
      never: "ホームフォルダー全体が共有されることはありません。",
      refused: "共有されていません。",
      missing: "このコンピューター上に見つかりません。{{names}}はサンドボックス内で起動できません。",
      missingUnused: "このコンピューター上に見つかりません。",
      missingChip: "見つかりません",
      change: "変更",
      removed: "サンドボックスから{{path}}が見えなくなりました。",
      button: {
        allow: "フォルダーを許可",
        remove: "アクセスを解除",
        chooseAgain: "選び直す",
        cancel: "キャンセル"
      },
      remove: {
        title: "{{path}}へのアクセスを解除しますか？",
        body: "サンドボックスからこのフォルダーが見えなくなります。フォルダー自体は変更されません。"
      },
      restart: {
        title: "{{folder}}を使うために、サンドボックスを再起動しますか？",
        body: "{{names}}はターンを終えてからサンドボックスとともに再起動し、会話を引き継ぎます。",
        bodyOne: "{{name}}はターンを終えてからサンドボックスとともに再起動し、会話を引き継ぎます。",
        left: "{{name}}のプロジェクトは{{folder}}の中にないため、そのフォルダーは個別に表示されます。",
        go: "サンドボックスを再起動"
      }
    }
  },
  room: {
    tabsLabel: "エージェントビュー",
    tabs: {
      inbox: "受信箱",
      tasks: "タスク",
      terminal: "ターミナル",
      history: "履歴"
    },
    stop: "停止",
    stopTitle: "{{name}}を停止しますか？",
    stopBody: "セッションはすぐに終了し、エージェントはグリッドから外れます。メモとブランチはディスクに残ります。コミットされていない変更がある作業フォルダーは保持されます。",
    stopped: "{{name}}を停止しました。",
    ide: "IDE",
    noSession: "{{name}}には実行中のセッションがありません。エンジンエディターから開始してください。",
    theOrchestrator: "オーケストレーター",
    pauseTools: "ツールを一時停止",
    resumeTools: "ツールを再開",
    pauseTitle: "エージェントは現在の呼び出しを終えてから、再開されるまで待機します。",
    pausedToast: "ツールを一時停止しました。{{name}}は現在の呼び出しを終えてから待機します。",
    resumedToast: "{{name}}のツールを再開しました。",
    stopAfter: "このステップの後で停止",
    stopAfterTitle: "現在のステップを終えてから停止します。",
    stopAfterToast: "{{name}}はこのステップの後で停止します。",
    oneOnOne: "1:1",
    oneOnOneTitle: "{{name}}はあなた専用です。解除するまで、{{god}}は配信を保留します。",
    heldToast: "1:1 にしました。この間、{{god}}は{{name}}に何も配信しません。",
    releasedToast: "1:1 を解除しました。",
    holdFailed: "保留を変更できませんでした。",
    queued: "キュー待ち",
    queuedChip: "キュー待ち · アイドル時に送信",
    queueNote: "{{name}}がアイドルになると1件ずつ送信",
    queueNoteQuestion: "{{name}}の質問に答えると送信",
    queueNoteAsleep: "Cloud Office のスリープが解除されると送信",
    sendNow: "今すぐ送信",
    sendNowTitle: "先頭に移動して一時停止を解除します。{{name}}がアイドルになった瞬間に入力されます。実行中のターンに届くのは「軌道修正」です。",
    sendNowIdle: "{{name}}に今すぐ送信しています。",
    sendNowBusy: "{{name}}はターンの途中です。ターンが終わった瞬間に、これが最初に送られます。実行中のターンに届くのは「軌道修正」です。",
    sendNowNext: "次に送信、アイドル時",
    sendNowCli: "{{name}}のターミナルに送信しました。現在のターンが終わった瞬間に実行されます。",
    sendNowCliTitle: "キューの残りより先に、これを今すぐ{{name}}のターミナルに入力します。ターンの実行中は、ターミナルが保持して次に実行します。",
    sendNowSending: "送信中",
    remove: "キューから削除",
    delivered: "配信済み",
    placeholder: "{{name}}にメッセージ。Enter で送信、Shift Enter で改行。",
    steerPlaceholder: "{{name}}を軌道修正。次のターンに反映されます。",
    modeLabel: "メッセージをエージェントに届ける方法",
    send: "送信",
    steer: "軌道修正",
    steered: "{{name}}を軌道修正しました。",
    steerFailed: "軌道修正できませんでした。セッションは実行中ですか？",
    hintIdle: "アイドル時に配信",
    hintQueued: "{{n}}件キュー待ち",
    hintSteer: "次のターンに反映",
    emptyInbox: "まだ何もありません。{{name}}とのメッセージ、質問、進捗がここに表示されます。",
    noTranscript: "このエンジンはアプリが読める記録を残さないため、{{name}}の回答はここに表示されません。「ターミナル」タブで確認できます。",
    sys: {
      tool: "ツール",
      idle: "作業待ち",
      notice: "あなたを呼び出しました",
      compactStart: "コンテキストを圧縮中",
      compactDone: "コンテキストを圧縮しました",
      session: "セッションを開始しました",
      message: "送信：{{subject}}",
      messageNoSubject: "メッセージを送信しました",
      toolOnce: "{{tool}}を使用しました",
      toolRun: "{{tool}}を{{count}}回使用しました"
    },
    act: {
      request: "依頼",
      inform: "報告",
      propose: "提案",
      query: "質問",
      agree: "合意",
      refuse: "拒否",
      done: "完了",
      note: "メモ"
    },
    spendOfCap: "{{spend}} / 上限{{cap}}",
    sessionLine: "実行中 · 再起動{{n}}回",
    sessionRunning: "実行中",
    sessionEnded: "終了",
    sessionLineOnce: "実行中 · 再起動1回",
    copySession: "バグ報告用にセッション ID をコピー",
    copied: "コピーしました",
    compact: "コンテキストを圧縮",
    compactToast: "{{name}}を圧縮しています。タスクリストと最後の決定は保持されます。",
    autosave: "フィールドを離れると自動で保存されます。",
    engineNote: "{{name}}の次回起動時に適用されます。",
    fullEditor: "フルエディターを開く",
    folder: "フォルダー",
    branch: "ブランチ",
    changes: "変更",
    openTerminal: "ここでターミナルを開く",
    terminalFailed: "そこでターミナルを開けませんでした。",
    openIde: "IDE で開く",
    archive: "このエージェントをアーカイブ",
    archiveTitle: "{{name}}をアーカイブしますか？",
    archiveBody: "セッションはすぐに終了し、エージェントはグリッドから外れます。メモとブランチはディスクに残ります。コミットされていない変更がある作業フォルダーは保持されます。",
    archiveConfirm: "アーカイブ",
    archived: "{{name}}をアーカイブしました。",
    waitingToSend: "{{count}}件が{{name}}への送信待ちです。空き次第すぐに送信されます",
    sendStatus: {
      queued: "キュー待ち",
      sent: "送信済み",
      failed: "未配信",
      dropped: "取り消しました"
    },
    showMore: "さらに{{count}}行を表示",
    showLess: "折りたたむ",
    stopAfterArmed: "このステップの後で停止予定",
    stopAfterArmedTitle: "設定済みです。もう一度クリックするとキャンセルし、エージェントは作業を続けます。",
    stopAfterCancelToast: "{{name}}は作業を続けます。",
    restartNeeded: "プロバイダーを変更するには再起動が必要です。",
    restartNow: "今すぐ再起動",
    restartedToast: "{{name}}を再起動しました。",
    restartedFresh: "{{name}}を新しいセッションで再起動しました。前回のセッションが見つかりませんでした。",
    restartFailed: "セッションを再起動できませんでした。",
    editAgentConfig: "エージェントの設定を編集",
    edit: "編集",
    editSave: "保存",
    editCancel: "キャンセル",
    editAria: "キュー内のこのメッセージを編集",
    dropNone: "そのドラッグではアプリにファイルを渡せませんでした。macOS のスクリーンショットのサムネールからは渡せません。スクリーンショットはデスクトップに保存されるので、そこからドラッグするか、クリップのアイコンで添付してください。",
    showMoreOne: "さらに1行を表示"
  },
  god: {
    office: {
      notReached: "Cloud Office が応答していません。表示しているのは最後に分かっている設定です。変更は応答が戻るまで待ちます。"
    },
    back: "エージェント",
    orchestrator: "オーケストレーター",
    runs: "すべてのメッセージを振り分け、ボードを管理し、予算とブレーカーを担当します。",
    tabsLabel: "{{name}}の画面",
    tab: {
      terminal: "ターミナル",
      messages: "メッセージ",
      routing: "ルーティング",
      budget: "予算とブレーカー",
      board: "ボード",
      config: "構成"
    },
    ide: "IDE",
    ideTitle: "IDE でワークスペースを開く",
    deliveriesOn: "配信オン",
    deliveriesPaused: "配信を一時停止中",
    deliveriesOnTitle: "キュー内のメッセージは、エージェントがアイドルになると入力されます。クリックするとすべてのキューを保留します。",
    deliveriesPausedTitle: "すべてのキューを保留中です。クリックすると配信を再開します。",
    voice: {
      off: "話す",
      connecting: "接続中",
      listening: "聞き取り中",
      responding: "発話中",
      working: "作業中",
      noKey: "音声会話には、Realtime 音声 API で使う OpenAI API キーが必要です。クリックして追加してください。",
      keyTitle: "音声会話を設定",
      keyLead: "{{name}}との音声会話には OpenAI の Realtime 音声 API を使います。OpenAI API キーが必要で、キーはこのコンピューターに保存されます。料金は音声1分ごとに OpenAI から請求されます。「エージェントとモデル」に表示されているキーと同じものです。",
      keyCreate: "キーの作成先：",
      keySaved: "キーを保存しました。音声会話の準備ができました。"
    },
    voiceTitle: {
      off: "{{name}}と話す：音声セッションを開始",
      connecting: "{{name}}に接続中",
      listening: "{{name}}が聞いています。クリックで停止します。",
      responding: "{{name}}が話しています。クリックで停止します。",
      working: "{{name}}がツールを実行中のため、マイクはミュートです。クリックで停止します。"
    },
    session: "セッション",
    noSession: "ライブセッションはありません。{{name}}はアプリとともに起動します。",
    terminalElsewhere: "{{name}}のターミナルはフォーカスビューで開いています。",
    bringBack: "ここに戻す",
    copySession: "セッション ID をコピー",
    copied: "コピーしました",
    copyFailed: "コピーできませんでした",
    textSmaller: "文字を小さく",
    textLarger: "文字を大きく",
    textReset: "文字サイズをリセット",
    loading: "読み込み中",
    saved: "保存しました",
    saveFailed: "保存できませんでした",
    act: {
      request: "依頼",
      inform: "報告",
      propose: "提案",
      query: "問い合わせ",
      agree: "合意",
      refuse: "拒否",
      done: "完了",
      note: "メモ"
    },
    messages: {
      empty: "エージェント間のメッセージはまだありません。"
    },
    routing: {
      title: "ルーティングログ",
      today: "今日{{count}}件",
      empty: "まだ何もルーティングされていません。"
    },
    budget: {
      title: "予算",
      spent: "これまでの支出",
      spentHint: "アプリの起動以降の、全エージェントの合計です。ブレーカーが上限と比較するのと同じ合計です。",
      of: "/ {{cap}}",
      noCap: "上限なし",
      none: "なし",
      capUsd: "支出上限（USD）",
      capUsdHint: "全エージェントと臨時エージェントの合計です。空欄の場合は上限なしです。",
      maxTemps: "臨時エージェントの最大同時数",
      maxTempsHint: "オーケストレーターが1つの仕事のために起動する、短期間のエージェントです。",
      tempsPerAgent: "エージェントあたりの臨時エージェント数",
      tempsPerAgentHint: "1つのエージェントが同時に実行できる臨時エージェントの数（0〜4）。0 の場合、エージェントは臨時エージェントを起動できません。",
      autoMode: "自動モード",
      autoOn: "エージェントは自分で判断して動き、行き詰まったときだけ確認します。",
      autoOff: "エージェントはツールを呼び出すたびに確認します。",
      autoHint: "エージェントの次回起動時に適用されます。"
    },
    breaker: {
      title: "サーキットブレーカー",
      level: {
        healthy: "正常",
        steering: "軌道修正中",
        constrained: "制限中",
        stopped: "停止"
      },
      disabled: "オフ",
      off: "ブレーカーはオフです。暴走したエージェントを止めるものはありません。",
      lineHealthy: "すべてのエージェントが上限内です。",
      lineTripped: "{{name}}で作動、現在は{{level}}",
      enabled: "ブレーカー",
      enabledHint: "ループ、エラーの連発、支出の暴走がないか、すべてのエージェントを監視します。",
      velocity: "トークン速度",
      velocityNow: "毎分{{now}}（上限{{limit}}）",
      velocityLimit: "トークン速度の上限",
      velocityLimitHint: "軌道修正までの、チーム全体での1分あたりの出力トークン数。",
      repeated: "ツール繰り返しの上限",
      repeatedHint: "軌道修正までに同じ呼び出しが連続する回数",
      errors: "エラー連発の上限",
      errorsHint: "制限までにエラーが連続する回数",
      hardStop: "強制停止",
      hardStopHint: "ブレーカーがエージェントを即座に停止できるようにします。オフの場合は、軌道修正と制限のみ行います。",
      lastAction: "最後の操作",
      none: "まだありません",
      ladder: "正常、軌道修正中、制限中、停止。軌道修正では、エージェントに要約して方針を変えるよう指示します。制限では予算を削減します。停止では動作を止めます。"
    },
    board: {
      title: "ボード",
      scribe: "記録係は{{name}}だけです",
      empty: "ボードは空です。作業が始まると{{name}}が書き込みます。",
      copyPath: "ボードのパスをコピー",
      propose: "変更を提案",
      proposeHint: "提案として{{name}}に送られます。ボードを編集できるのは{{name}}だけです。",
      proposePlaceholder: "ボードで何を、なぜ変えるべきか",
      send: "提案を送信",
      sent: "{{name}}に提案を送信しました"
    },
    config: {
      title: "オーケストレーター",
      chordTitle: "このタブを開閉します",
      name: "名前",
      role: "役割",
      roleHint: "フィールドを離れると保存されます。次のセッションで読み込まれます。",
      provider: "プロバイダー",
      model: "モデル",
      apply: "適用",
      engineHint: "{{name}}の次回起動時に適用されます。",
      mayStart: "臨時エージェントを自分で起動できる",
      mayStartHint: "臨時エージェントは1つの仕事をした後、削除されます。オフの場合は、あなただけが起動できます。",
      mayAddLasting: "常駐エージェントを自分で追加できる",
      mayAddLastingHint: "オフにするまではオンです。オフの間、追加のリクエストは保留されます。追加されたエージェントはすべて受信箱に表示されます。",
      workspace: "ワークスペース",
      folder: "フォルダー",
      home: "ワークスペースのホーム",
      noHome: "未設定",
      copyPath: "パスをコピー",
      runningNow: "現在実行中",
      cliDefault: "CLI のデフォルト",
      noSessionYet: "まだありません",
      reach: "連絡手段",
      exportTitle: "ファイルとして共有",
      exportHint: "{{name}}をエージェントファイルとして保存します：役割、エンジン、サーバー、スキルなど、選んだものが含まれます。誰でもこのファイルからエージェントを作成できます。",
      "export": "エージェントをエクスポート",
      slack: "Slack",
      slackOn: "接続済み、{{channel}}、{{way}}",
      slackOff: "オフ",
      webhooks: "Webhook",
      webhooksCount: "{{count}}件、{{on}}件オン",
      automations: "オートメーション",
      team: "チーム",
      connections: "連携",
      restartCommand: "再起動コマンド",
      restartCommandHint: "「再起動」を押したときと、アプリの起動時に実行されるコマンドです。編集して独自のフラグを追加できます。プロバイダーやモデルを選ぶと、新しく書き直されます。プロバイダーが変わっていなければ、前回の会話がその上に引き継がれます。",
      copyCommand: "コマンドをコピー",
      restart: "{{name}}を再起動",
      restarting: "再起動中…",
      restartHint: "実行中のセッションを終了し、同じターミナルでこのコマンドを開始します。",
      restartApplies: "上のプロバイダーとモデルを先に適用してから、再起動します。",
      slackOnAny: "接続済み、すべてのチャンネル、{{way}}"
    }
  },
  onboarding: {
    step: "ステップ{{n}}/{{total}}",
    back: "戻る",
    "continue": "続ける",
    join: {
      title: "サインインしてチームに参加",
      codeLabel: "招待コード",
      codePlaceholder: "XXXX-XXXX",
      noCode: "コードがない場合は、管理者がコンソールのメンバーページで発行します。",
      secondMachine: "すでにシートを持っています。これは新しいマシンです",
      teamPageOpened: "ブラウザーでチームページを開きました。そこでこのマシン用のコードを取得し、上に入力してください。シートはこのマシンに移り、現在シートがあるマシンはチームから外れます。",
      checking: "確認中",
      retry: "再試行",
      error: {
        invalid: "このコードは無効です。招待した人に確認してください。",
        used: "このコードはすでに使用されています。",
        expired: "このコードは期限切れです。管理者に新しいコードを依頼してください。",
        certificate: "Munder Difflin は、サーバーとの安全な接続を確認できませんでした。このコンピューターの日付と時刻を確認してください。正しい場合は、ネットワークやセキュリティソフトの管理者に{{host}}を許可するよう依頼してから、再試行してください。",
        offline: "インターネットに接続されていません。接続を確認して再試行してください。",
        refused: "チームのサーバーがこのコードを拒否しました。招待した人に確認してください。",
        signin: "サインインが完了しませんでした。ブラウザーでもう一度サインインしてください。"
      },
      signin: {
        accountNote: "参加すると、チームのサインインプロバイダーにあなたのアカウントが作成されます。秘密鍵がこのマシンから出ることはありません。"
      },
      identity: {
        lead: "このマシンの ID を作成し、チームに登録しています。少しお待ちください。",
        yourTeam: "あなたのチーム",
        keys: "このマシンでキーを作成中",
        registering: "{{org}}に登録中",
        checking: "チームのメンバーを確認中",
        privateKeyNote: "秘密鍵がこのマシンから出ることはありません。私たちでさえ、あなたのメッセージを読むことはできません。",
        keyringUnavailable: "システムのキーリングが利用できないため、保護できないキーは作成しません。復旧するまで、チームのメッセージ機能は一時停止します。このマシン上のものは何も失われていません。キーリングを復旧できない場合は、新しいマシンとしてもう一度参加できます。",
        keyringNotEncrypting: "このマシンにある唯一のキーリングは、共有キーでシークレットを保存しています。これは暗号化ではないため、秘密鍵をそこには保存しません。正式なキーリングが使えるようになるまで、チームのメッセージ機能は一時停止します。使えるようにならない場合は、新しいマシンとしてもう一度参加できます。"
      },
      joined: {
        title: "参加しました。",
        sub: "{{org}}のメンバーになりました。"
      },
      isLicenseKey: "これは招待コードではなく、ライセンスキーです。",
      useLicenseKey: "代わりに個人でセットアップ",
      codeTitle: "招待コードを入力",
      codeLead: "サインインしました。管理者から送られた招待コードを入力してください。"
    },
    signin: {
      lead: "ブラウザーでサインインしてください。完了すると、この画面は自動で次に進みます。",
      leadTeam: "まずブラウザーでサインインしてください。次に招待コードを入力します。",
      open: "ブラウザーを開いてサインイン",
      linkLabel: "または、このリンクを任意のブラウザーで開いてください",
      linkWait: "リンクを作成中",
      copy: "コピー",
      copied: "コピーしました",
      codeLabel: "ブラウザーに表示されたコード",
      codePlaceholder: "コードまたはリンク全体を貼り付け",
      use: "このコードを使う",
      waiting: "サインインを待っています。この画面は自動で次に進みます。",
      finishing: "サインインを完了しています",
      expired: "このリンクは期限切れです。ボタンを押して新しいリンクを取得してください。",
      inTitle: "サインインしました",
      inAs: "{{email}}としてサインインしています。",
      inNoName: "このマシンはあなたのアカウントにサインインしています。",
      inTeam: "ブラウザーでのサインインが完了しました。次に招待コードを入力します。",
      another: "別のアカウントを使う",
      anotherConfirm: "もう一度押すと、このマシンで{{org}}からサインアウトします",
      again: "もう一度サインイン",
      againLead: "サインインは1回限り、短時間だけ有効です。続けるには、もう一度サインインしてください。",
      keyAddedTitle: "PRO キーが追加されました",
      keyAddedLead: "このアカウントは PRO キーを所有しています。このマシンで有効になりました。",
      keyLabel: "あなたのキー",
      keyFailedTitle: "PRO キーは追加されませんでした",
      keyFailedLead: "サインインしました。キーなしでセットアップを続けます。",
      keyUsedLead: "PRO キーは別のインストールで有効になっています。ライセンス設定を開いてこちらに移動し、もう一度サインインしてください。",
      keyRefusedLead: "サインインしましたが、このアカウントの PRO キーをここで有効にできませんでした。ライセンス設定で確認するか、無料アクセスで続行してください。",
      keyOtherAccountLead: "このコンピューターは別のMunder Difflinアカウントにリンクされています。ウェブサイトでそのアカウントにサインインしてライセンスを移動し、その後ここでもう一度サインインしてください。",
      licenceSettings: "ライセンス設定を開く",
      continueFree: "無料アクセスで続行",
      signInAgain: "もう一度サインイン"
    },
    workspace: {
      title: "ワークスペースに名前を付ける",
      lead: "エージェントが行うことはすべて、このマシン上の1つのフォルダーに保存されます：作業、メモリ、タスク、履歴。",
      forOrg: "{{org}}用にセットアップしています",
      name: "ワークスペース名",
      folder: "フォルダー",
      browse: "参照",
      hint: "おすすめの初期設定です。どちらも後で設定から変更できます。",
      readAs: "技術者ですか、それとも一般ユーザーですか？",
      plain: "一般ユーザー",
      plainDesc: "役割、タスク、対応が必要なことを、わかりやすい言葉で表示します。ID やパスはワンクリックで確認できます。",
      technical: "技術者",
      technicalDesc: "モデル ID、セッション ID、パスをそのまま表示します。",
      engine: "{{godName}}のエンジン",
      engineHint: "{{godName}}を動かす AI エンジンです。ほかのエージェントは後で別のエンジンを使えます。",
      model: "モデル",
      avail: {
        installed: "インストール済み",
        installs: "初回起動時にインストール",
        missing: "未インストール"
      },
      engineMissing: "{{label}}はこのコンピューターにインストールされておらず、アプリにはそのインストーラーがありません。先にインストールしてから再確認するか、初回起動時に自動でインストールされる Claude Code を選んでください。",
      checkAgain: "再確認",
      installDocs: "インストール手順",
      errFolder: "先にワークスペースに名前を付けてください。",
      errCreate: "ワークスペースのフォルダーを作成できませんでした。",
      later: "リポジトリ、通知、スリープ防止は、ワークスペースを開いた後に設定で変更できます。",
      readAsHint: "変わるのは表現だけで、できることは変わりません。どちらを選んでも、同じ情報と同じ操作が表示されます。",
      errSpace: "フォルダー名にスペースは使えません。",
      useSuggestion: "{{suggestion}}を使う"
    },
    team: {
      title: "オーケストレーターを紹介します",
      lead: "{{godName}}は最初からいる唯一のエージェントで、オフィスを運営します。ワークスペースからいつでもエージェントを追加で雇えます。",
      orchestrator: "オーケストレーター",
      orchestratorLine: "すべてのメッセージを振り分け、ボードを管理し、予算とサーキットブレーカーを担当します。",
      firstAgentLine: "最初のエージェントです。今すぐ役割を与えるか、最初のタスクをもとに{{godName}}に説明させましょう。",
      change: "変更",
      open: "ワークスペースを開く",
      opening: "開いています"
    },
    orchestrator: {
      title: "オーケストレーターを紹介します",
      lead: "1つのエージェントがほかのエージェントを動かします。チームの作業はすべてこのエージェントを通るため、手動で設定する価値があります。",
      factRoute: "あなたとエージェントの間、そしてエージェント同士のすべてのメッセージを振り分けます。",
      factBoard: "タスクボードを管理し、仕事を割り振り、止まっているものを追いかけます。",
      factBudget: "予算とサーキットブレーカーを担当し、費用が暴走しないようにします。",
      nameLabel: "名前は何にしますか？",
      nameHint: "これからは{{current}}に代わって、この名前になります。送信するすべてのメッセージでチームメイトにこの名前が表示されるため、組織内のほかの誰も使っていない名前にしてください。",
      command: "コマンド",
      commandHint: "エンジンを起動するコマンドです。入力したとおりにこのマシンで実行されます。",
      noInbox: "{{label}}はほかのエージェントからのメッセージを受け取れないため、これで動くオーケストレーターは仕事を割り振れても、返事を受け取れません。意図して選ぶ場合を除き、別のエンジンを選んでください。"
    },
    entry: {
      title: "Munder Difflin をどのように使いますか？",
      lead: "個人で使うか、チームで使うかを選んでください。後で変更できます。",
      teamTitle: "チームで使う",
      teamDesc: "あなたのエージェントがチームメイトのエージェントに仕事を渡し、受け渡す内容はあなたが承認します。",
      teamNeed: "管理者から送られた招待コードが必要です。",
      soloTitle: "個人で使う",
      soloDesc: "すべてこのマシン上で動作します。チームメイトも共有の頭脳もありません。",
      soloNeed: "サインインにはメールアドレスが必要です。",
      backToClassic: "Classic に戻る",
      wallTitle: "作業を続けるにはアカウントを設定してください",
      wallLead: "このアップデートにはアカウントが必要です。無料アカウントで十分です。エージェント、そのメモリ、ファイルはこのマシンに残ります。何もアップロードされず、何も削除されません。再びサインインすれば、すべてそのまま残っています。",
      wallSame: "PRO キーやチームの招待をお持ちですか？上の2つの選択肢をそのまま使ってください。",
      wallCertificate: "Munder Difflin は、サーバーとの安全な接続を確認できませんでした。このコンピューターの日付と時刻を確認してください。正しい場合は、ネットワークやセキュリティソフトの管理者に{{host}}を許可するよう依頼してから、再試行してください。作業内容はこのマシンに安全に残っています。",
      wallOffline: "サインインにはインターネット接続が必要です。作業内容はこのマシンに安全に残っています。再接続してから再試行してください。"
    },
    license: {
      title: "ライセンスキーを入力",
      lead: "キーは個人プランに付属しています。このマシンをアクティベートします。",
      label: "ライセンスキー",
      whereIsIt: "キーはコンソールと、プランの領収書に記載されています。",
      openConsole: "コンソールを開く",
      activate: "アクティベート",
      checking: "確認中",
      retry: "再試行",
      active: {
        title: "プランが有効になりました",
        sub: "このマシンはライセンス認証済みです。次に、エージェントが作業するワークスペースを設定します。"
      },
      problem: {
        empty: "コンソールに表示されているライセンスキーを入力してください。",
        "looks-like-invite": "これはチームの招待コードです。戻って「チームで使う」を選んでください。",
        "wrong-prefix": "ライセンスキーは MDS で始まります。すべてコピーしたか確認してください。",
        "wrong-length": "ライセンスキーは MDS の後に15文字あります。すべてコピーしたか確認してください。",
        "bad-character": "ライセンスキーに使われない文字が含まれています。コンソールの表示と比べてください。",
        "bad-checksum": "キーに入力ミスがあります。コンソールの表示と比べてください。"
      },
      error: {
        invalid: "サーバーはこのキーを認識していません。",
        used: "このキーはすでに別のマシンで有効になっています。コンソールで解除してから、再試行してください。",
        expired: "このプランは終了しています。コンソールで1か月分または1年分を購入すると、このキーが再び使えるようになります。",
        certificate: "Munder Difflin は、サーバーとの安全な接続を確認できませんでした。このコンピューターの日付と時刻を確認してください。正しい場合は、ネットワークやセキュリティソフトの管理者に{{host}}を許可するよう依頼してから、再試行してください。",
        offline: "サーバーに接続できませんでした。接続を確認してから、再試行してください。",
        refused: "サーバーがこのキーを拒否しました。",
        unavailable: "このビルドではまだキーをアクティベートできません。「バージョンとアップデート」からアプリをアップデートしてから、再試行してください。",
        server: "PROキーの追加中にサーバーで問題が発生しました。1分後にもう一度サインインしてください。",
        unauthorized: "このインストールを確認できませんでした。もう一度サインインしてください。",
        inactive: "PROライセンスが有効ではありません。アカウント > ライセンスで支払いを確認してください。",
        forbidden: "このインストールではこのPROライセンスを有効にできません。アカウント > ライセンスを確認するか、サポートにお問い合わせください。",
        other_account: "このコンピューターは別のアカウントのライセンスを使用しています。"
      }
    },
    theme: {
      kicker: "エージェントが暮らす場所",
      title: "シミュレーションを選びましょう。",
      titleMark: "シミュレーション",
      lead: "これはエージェントが暮らすシミュレーションです。シミュレーションは決定論的です。後からエージェントのためにカスタムのシミュレーションをデザインできます。",
      fine: "設定からいつでも変更できます。",
      picked: "選択中",
      orchestratorLabel: "オーケストレーター",
      selected: "{{name}}を選択中",
      office: "Munder Difflin",
      description: {
        office: "いつもの場所で、仕事を進めましょう。",
        "wizard-school": "次の大きなアイデアに、少しの魔法を。",
        "open-seas": "仲間と一緒に進路を決めましょう。",
        playroom: "大きなアイデア。小さなおもちゃ。",
        "neon-district": "日が暮れてから、何かを作りましょう。",
        "executive-wing": "次の計画を動かしましょう。",
        "hacker-house": "くつろいで、何かを世に送り出しましょう。"
      },
      minimal: {
        name: "ミニマル",
        line: "ミニマルなものがお好みですか？こちらがおすすめです。",
        detail: "オフィスはなく、エージェントの作業、トークン、質問、タスクを1つのボードに表示します。"
      }
    }
  },
  workspace: {
    title: "ワークスペース",
    close: "閉じる",
    lead: "エージェントが行うことはすべて、このマシン上の1つのフォルダーに保存されます。別のワークスペースに切り替える、ディスクから開く、または新しく作成することができます。切り替えるとアプリが再読み込みされます。",
    current: "現在",
    recent: "最近",
    "switch": "切り替え",
    opening: "{{name}}を開いています。アプリが再読み込みされます。",
    openAnother: "別のワークスペースを開く",
    createNew: "新規作成",
    note: "どちらもフォルダーを選択します。空のフォルダーなら新しいワークスペースを作成し、ワークスペースが入っているフォルダーならそれを開きます。",
    errOpen: "そのフォルダーを開けませんでした。"
  },
  bundles: {
    title: "役割バンドルを付与",
    sub: "ワンクリックで、役割に必要なものをすべてエージェントに付与します。後から「機能」で絞り込めます。",
    pickAgent: "エージェント",
    pickBundle: "バンドル",
    noAgents: "先にエージェントを追加してください。",
    grant: "付与",
    grantTo: "{{name}}に付与",
    willGrant: "付与する MCP サーバーは{{count}}個、{{already}}個はオン済みです。",
    nothingToGrant: "付与するものはありません：MCP サーバーは Claude Code でのみ使えます。",
    granted: "{{name}}に付与しました：{{list}}。",
    nothingNew: "{{name}}には、このバンドルのすべての MCP サーバーがすでにあります。",
    failed: "{{name}}にバンドルを付与できませんでした。",
    openAgent: "開く",
    alreadyHas: "このエージェントではオン済み",
    skillsNote: "スキルはアプリに含まれており、次回起動時からすべてのエージェントで使えます。付与するものはありません。",
    toolsNote: "ツールはこのマシンの状態です。「設定」の「前提条件」で確認してください。",
    designer: {
      label: "デザイナー",
      blurb: "デザインの仕事を一貫して担当：参考資料、ドキュメント、ワークスペース内のファイル。"
    },
    "software-engineer": {
      label: "ソフトウェアエンジニア",
      blurb: "技術系のフルセット：コード、git、GitHub、ドキュメント、データベース、監査スキル。"
    },
    "product-manager": {
      label: "プロダクトマネージャー",
      blurb: "Issue、メールとカレンダー、ウェブ検索、レビュー用の期間設定。"
    },
    "frontend-developer": {
      label: "フロントエンド開発者",
      blurb: "UI と UX の仕事に、フレームワークのドキュメント、リポジトリ、オープンソースを把握するための GitHub。"
    },
    "founders-office": {
      label: "アシスタント · 創業者オフィス",
      blurb: "コネクターとマシン：メール、カレンダー、検索、ファイル、アプリの連携。"
    },
    "community-manager": {
      label: "コミュニティマネージャー",
      blurb: "ウェブ、メール、GitHub を読みます。今日、昨日、今週の期間をすぐに使えます。"
    },
    "growth-hacker": {
      label: "グロースハッカー",
      blurb: "検索、ウェブ、データベース。成長を測るための移動期間付き。"
    },
    "demand-generation": {
      label: "デマンドジェネレーション",
      blurb: "営業：検索、ウェブ、メールとカレンダー、データベース、月と四半期の期間。"
    },
    "cold-outreach": {
      label: "コールドアウトリーチ",
      blurb: "人を探して連絡します：検索、ウェブ、メールとカレンダー。"
    },
    cfo: {
      label: "CFO",
      blurb: "財務：データベース、メールとカレンダー、すべての月・四半期・年の期間。"
    },
    legal: {
      label: "法務",
      blurb: "読んで考えます：ウェブ、検索、ワークスペース内のファイル、年単位の期間。"
    },
    includes: "{{role}}に含まれるもの",
    counts: "サーバー{{mcp}}個、スキル{{skills}}個、ツール{{tools}}個",
    thisGrant: "今回の付与",
    toAdd: "追加するサーバー",
    alreadyOn: "オン済み",
    mcpNote: "このボタンで書き込むのはこの部分です。各サーバーはこのエージェントに対してのみオンになり、「機能」で絞り込めます。"
  },
  prereq: {
    title: "前提条件",
    confirm: "このマシンでバージョンとパスをローカルに確認します。外部には何も送信されません。",
    check: "今すぐ確認",
    checking: "確認中",
    recheck: "再確認",
    office: {
      confirm: "{{office}}にあるツールを確認します。何も変更しません。",
      summary: "{{office}}で{{total}}個中{{found}}個が見つかりました",
      foot: "{{office}}にないツールは、こちらで対応します：support@harnessmd.com までご連絡ください。",
      noAnswer: "{{office}}がこの確認に応答しませんでした。後でもう一度お試しください。続く場合は support@harnessmd.com までご連絡ください。"
    },
    summary: "{{total}}個中{{found}}個が見つかりました",
    found: "検出",
    missing: "未検出",
    copied: "コピーしました",
    docs: "ドキュメント",
    kind: {
      prerequisite: "前提条件",
      memory: "メモリレイヤー",
      engine: "エージェントエンジン"
    }
  },
  skills: {
    modeLabel: "インストール済みまたは参照",
    installed: "インストール済み",
    browse: "参照",
    search: "スキルを検索",
    category: "カテゴリー",
    publisher: "公開元",
    allCategories: "すべてのカテゴリー",
    allPublishers: "すべての公開元",
    refresh: "更新",
    scanning: "このマシンをスキャン中",
    none: "スキルはまだインストールされていません。",
    noMatch: "一致するものはありません。",
    loadingCatalog: "カタログを読み込み中",
    cachedCopy: "キャッシュを表示しています：{{error}}",
    count: "{{count}}個のスキル。",
    countShown: "{{count}}個のスキル。最初の{{shown}}個を表示しています。",
    installNote: "インストールすると、このマシンの Claude Code のスキルフォルダーにスキルが追加されます。このマシンのすべてのエージェントが、次回起動時からそのスキルを使えます。",
    install: "インストール",
    installing: "インストール中",
    installedToast: "{{name}}をインストールしました。",
    installFailed: "スキルをインストールできませんでした。",
    learnMore: "詳細を見る",
    openFolder: "フォルダーを開く",
    shipsWithApp: "アプリに付属しています。",
    remove: "削除",
    removeTitle: "{{name}}を削除しますか？",
    removeBody: "このマシンからスキルのフォルダーを削除します。エージェントは次回起動時にこのスキルを使えなくなります。",
    removedToast: "{{name}}を削除しました。",
    removeFailed: "スキルを削除できませんでした。"
  },
  conn: {
    sub: "エージェントがアプリ経由でアクセスする REST エンドポイントです。キーはアプリ内に保管されます。",
    add: "接続を追加",
    addKind: "{{kind}}を追加",
    loading: "読み込み中",
    empty: "接続とは、エージェントがアプリ経由でアクセスする REST API です。キーは暗号化されたストアに保管され、エージェントに渡ることはありません。",
    countLine: "{{count}}件の接続、{{usable}}件がエージェントで利用可能です。",
    label: "ラベル",
    id: "ID",
    baseUrl: "ベース URL",
    baseUrlFixed: "{{kind}}のプリセットで設定されます。",
    auth: "認証",
    authFixed: "プリセットで設定されます。",
    authKind: {
      none: "なし（公開 API）",
      bearer: "Bearer トークン",
      header: "カスタムヘッダー",
      github: "GitHub",
      prefix: "プレフィックス付きヘッダー",
      query: "クエリパラメーター",
      basic: "HTTP Basic 認証"
    },
    header: "ヘッダー名",
    secret: "シークレット",
    secretNote: "書き込み専用：暗号化されたストアに保存され、再表示されません。",
    secretKeep: "キーは保存済みです。そのまま使う場合は空欄のままにし、置き換える場合は新しいキーを貼り付けてください。",
    enabled: "有効",
    enabledHint: "有効な接続には、キーを保存するとすべてのエージェントがアクセスできます。",
    test: "テスト",
    ok: "接続済み",
    okStatus: "接続済み（{{status}}）",
    fail: "失敗：{{error}}",
    testFailed: "テストは実行されませんでした。",
    edit: "編集",
    remove: "削除",
    removeTitle: "{{label}}を削除しますか？",
    removeBody: "エージェントはすぐにこの接続を使えなくなります。保存済みのキーも一緒に削除されます。",
    removed: "{{label}}を削除しました。",
    removeFailed: "接続を削除できませんでした。",
    added: "{{label}}を追加しました。",
    updated: "{{label}}を更新しました。",
    saveFailed: "接続を保存できませんでした。",
    errLabel: "接続にラベルを付けてください。",
    errUrl: "ベース URL は https://（または http://localhost）で始まる必要があります。",
    errHeader: "ヘッダー名に使えるのは、英字、数字、ハイフンだけです。",
    pickTitle: "サービスを選択",
    pickSub: "各プリセットがベース URL と認証形式を入力します。それ以外のサービスには「カスタム REST API」を使います。",
    pickFoot: "すべての項目は次の画面で変更できます。",
    youChooseUrl: "ベース URL は自分で入力します",
    kind: {
      github: "GitHub API",
      "custom-rest": "カスタム REST API",
      git: "Git リポジトリ"
    },
    pick: {
      git: "このオフィスでプライベートリポジトリをクローンし、エージェントがプルとプッシュをできるようにします。GitHub の API を呼び出すには「GitHub API」を選んでください。"
    },
    authWhy: {
      none: "リクエストには何も追加されません。キーが不要な API 向けです。",
      bearer: "Authorization: Bearer とキーを送信します。最も一般的な形式で、Stripe、Notion、Sentry などが使っています。",
      header: "指定したヘッダーでキーだけを送信します。ドキュメントで、キーの前に語がないヘッダーが示されている場合に選んでください。ドキュメントで ID とシークレットが示されている場合は、代わりに「HTTP Basic 認証」を選んでください。",
      prefix: "指定したヘッダーで、語に続けてキーを送信します。ドキュメントでキーの前に Token、ApiKey、SSWS が示されている場合に選んでください。",
      query: "すべての URL にクエリパラメーターとしてキーを付けて送信します。天気、ニュース、地図の API でよく使われます。",
      basic: "ユーザーとキーを HTTP Basic 認証として送信します。Atlassian、Twilio、Mailgun は、この方法でメールアドレスとトークンを受け取ります。",
      github: "Authorization: Bearer とトークンを、GitHub REST API が必要とする2つのヘッダーとともに送信します。"
    },
    headerHint: "プロバイダーのドキュメントに記載されたヘッダー名。英字、数字、ハイフンが使えます。",
    prefix: "プレフィックスの語",
    prefixHint: "1語で入力します。キーの前のスペースは自動で追加されます。",
    param: "クエリパラメーター",
    paramHint: "プロバイダーのドキュメントに記載されたパラメーター名。",
    user: "ユーザー",
    userHint: "ペアの左側で、通常はメールアドレスです。キーは右側で、暗号化されたストアに保管されます。",
    probe: "テストパス",
    probeHint: "任意。ベース URL 以下の読み取り専用パスで、「テスト」で呼び出されます（例：plans?count=1）。空欄にするとベース URL 自体をテストします。",
    keyRejected: "キーが拒否されました（{{status}}）。キーと、HTTP Basic 認証の場合はユーザーを確認してください。",
    pathNotFound: "サービスには到達しましたが、テストパスが見つかりませんでした（404）。キーを確認するには、テストパスを設定してください。",
    sends: "送信される内容",
    sendsNothing: "リクエストには何も追加されません。",
    sendsMasked: "星印の部分にキーが入ります。キー自体は再表示されません。",
    docs: "{{kind}}のドキュメント",
    errPrefix: "プレフィックスは、英字、数字、ハイフンからなる1語です。",
    errParam: "パラメーター名に使えるのは、英字、数字、ドット、アンダースコア、ハイフンだけです。",
    errUser: "ペアのユーザーを、コロンなしで入力してください。",
    errDuplicate: "その ID はすでに別の接続で使われています。ラベルを変更してください。",
    emptyTitle: "接続はまだありません",
    step1: "「接続を追加」を押します。",
    step2: "サービスを選びます。それ以外は「カスタム REST API」を選びます。",
    step3: "キーを貼り付けて保存し、「テスト」を押して API の応答を確認します。"
  },
  limits: {
    title: "使用量の上限",
    md: {
      plan: "無料",
      month: "今月",
      usedOf: "{{used}} / {{tokens}} トークン",
      resets: "{{date}}にリセット",
      tip: "今月のMunder Difflin無料トークン: {{pct}}% 使用",
      topup: "チャージ：{{tokens}} トークンを {{price}} で",
      topupTip: "1回の支払いでサブスクリプションなし：今月の使用量が 0 に戻り、上限が {{tokens}} トークンになります。無料枠は次の月次リセットで戻ります。ウェブサイトを開きます。"
    },
    chipNone: "上限",
    checking: "確認中",
    checkNow: "今すぐ確認",
    checkNowTip: "今すぐ確認します。各エンジンへの問い合わせは最短5分間隔です。",
    upToAge: "数値は最大{{time}}前のものです",
    ageTag: "{{time}}前",
    asOf: "{{time}}前の時点",
    minutes: "{{m}}分",
    hours: "{{h}}時間{{m}}分",
    tabLocal: "ローカルオフィス",
    tabCloud: "Cloud Office",
    h5: "5時間",
    weekly: "週間",
    weeklyLimit: "週間上限",
    h5Limit: "5時間上限",
    weeklyCredits: "週間クレジット",
    used: "{{pct}}%使用済み",
    left: "残り{{pct}}%",
    noReading: "まだデータがありません",
    notInstalled: "未インストール",
    chipUnit: "利用上限のデータがある場合、トップバーに使用率が表示されます。",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "{{m}}分後にリセット",
    resetsIn: "{{h}}時間{{m}}分後にリセット",
    resetsOn: "{{day}} {{time}}にリセット",
    resetPassed: "{{time}}にリセットされました。それ以降、新しい数値はありません。",
    near: "上限間近",
    reached: "上限に達しました",
    notUpdated: "未更新",
    notAvailable: "利用不可",
    inTerminal: "ターミナルで確認",
    whyAntigravityTerminal: "Antigravity のターミナルで /usage を実行すると、利用上限とリセット時刻を確認できます。",
    whyOpencode: "OpenCode はアプリに上限情報を提供していません。OpenCode Go の場合は、そのコンソールで確認してください。",
    notInstalledOffice: "{{engine}}は{{office}}にインストールされていません。",
    notInstalledHere: "{{engine}}はこのコンピューターにインストールされていません。",
    apiKeyNoLimits: "{{engine}}は API キーでサインインしているため、プランの上限はありません。",
    planApiKey: "API キー",
    grokNone: "アプリの起動以降、Grok Build は実行されていません。次回の実行後に数値が表示されます。",
    grokNotRead: "このバージョンの Grok Build からは、アプリが上限を読み取れません。",
    upToAgeMost: "ほとんどの数値は最大{{time}}前のものです",
    planNoteHere: "プランは、このコンピューターのサインインに基づきます。別の方法でサインインしたエージェントは異なる場合があります。",
    planNoteOffice: "プランは、このオフィスのサインインに基づきます。別の方法でサインインしたエージェントは異なる場合があります。",
    lastSeenRunning: "{{engine}}の実行中に最後に確認",
    creditNote: "週間クレジットの使用量",
    loading: "上限を読み取っています。少し時間がかかることがあります。",
    readFailed: "現在、上限を読み取れませんでした。",
    noLimits: "{{engine}}から上限は報告されませんでした。",
    claudeNone: "アプリの起動以降、Claude Code エージェントからの応答がありません。次の応答後にメーターが表示されます。",
    failedOld: "現在、{{engine}}を読み取れませんでした。これらの数値は{{time}}前のものです。",
    failedNone: "現在、{{engine}}を読み取れませんでした。",
    failedRetry: "「今すぐ確認」で再試行します（最短5分間隔）。",
    notReadYet: "{{engine}}からの数値はまだありません。",
    officeNotRead: "現在、{{office}}に接続できませんでした。",
    officeNotReadWhy: "接続できないか、古いバージョンの可能性があります。応答があれば数値が表示されます。",
    foot: "Claude Code と Codex の数値はエージェントの作業中に、Grok Build の数値は実行中に取得されます。Antigravity はこのパネルを開いたときに読み取ります（最短5分間隔）。",
    fromAgent: "{{agent}}の最後の応答から",
    askedEngine: "アプリが{{engine}}に問い合わせ",
    chipAria: "使用量の上限。上限に最も近いもの：{{engine}}、{{window}}、{{pct}}パーセント。{{reset}}",
    cellTip: "{{engine}}、{{window}}：{{pct}}%使用済み。{{reset}}",
    showInBar: "トップバーに表示",
    show: "表示",
    engines: "エンジン",
    office: "オフィス",
    lookAll: "すべてのエンジン",
    lookClosest: "最も近いもののみ",
    lookIcon: "アイコンのみ",
    officeLocal: "ローカル",
    officeCloud: "クラウド",
    officeBoth: "両方"
  },
  chrome: {
    depth: "この人に表示される内容",
    depthTip: "この人に表示される内容。オンボーディングでの「技術者」か「一般ユーザー」の回答に従います。",
    simple: "シンプル",
    technical: "技術者向け",
    connected: "接続済み",
    reconnecting: "再接続中",
    connectionTip: "チームへの接続です。「チーム」画面を開きます。",
    windowMenu: "メニュー",
    themeLight: "ライトテーマ",
    themeDark: "ダークテーマ",
    settings: "設定",
    version: "バージョン{{version}}。クリックしてアップデートを確認",
    update: {
      downloading: "ダウンロード中（{{pct}}%）",
      restart: "v{{version}}、再起動",
      update: "v{{version}}、アップデート",
      download: "v{{version}}、ダウンロード",
      checking: "確認中",
      failed: "アップデートの確認に失敗しました",
      latest: "最新"
    },
    latestToast: "最新バージョン（v{{version}}）を使用中です。たった今確認しました。",
    startedTitle: "v{{version}}をブラウザーでダウンロードしています",
    startedBody: "ダウンロードが完了したら、このアプリを終了し、新しいバージョンを現在のものに上書きでインストールしてください。新しいバージョンを開いて、同じプロジェクトを選んでください。エージェント、メモリ、設定はそのまま残ります。",
    startedOn: "{{os}}の場合",
    gotIt: "わかりました"
  },
  notice: {
    updateDownloaded: "v{{version}}のアップデートをダウンロードしました",
    restartToUpdate: "再起動してアップデート",
    updateAvailable: "v{{version}}が利用可能です",
    download: "ダウンロード",
    openReleases: "リリースを開く",
    completed: "{{name}}が完了しました：{{summary}}",
    needsFix: "{{name}}に修正が必要です：{{message}}",
    request: "{{machine}}の{{name}}があなたに仕事を送ろうとしています：",
    message: "{{machine}}の{{name}}からメッセージが届きました：",
    allowOnce: "今回のみ許可",
    updateDownloadedBody: "いつでも再起動できます。自動で再起動することはありません。",
    updateAvailableBody: "このインストールは自動でアップデートできません。リリースページから新しいビルドを入手してください。",
    whatsNew: "新機能",
    readMore: "続きを読む",
    later: "後で"
  },
  quit: {
    title: "今すぐ終了しますか？",
    runningOne: "1人のエージェントがまだ実行中です",
    runningMany: "{{count}}人のエージェントがまだ実行中です",
    body: "終了すると、実行中のすべてのセッションが終了し、メモリ上にあった未保存の進捗は破棄されます。各セッション内の会話は、終了時に失われます。",
    tip: "安全に終了するには「終業」を使います：オーケストレーターがすべてのエージェントに作業をコミットさせてメモリを保存させ、全員の確認が取れるとアプリが自動で閉じます。何も失われません。",
    keep: "実行を続ける",
    closingTime: "終業",
    kill: "強制終了してアプリを終了",
    killing: "終了中",
    errorStart: "終業を開始できませんでした。",
    ctWorking: "片付け中",
    ctSlow: "まだ片付け中",
    ctDone: "保存しました。また明日",
    ctBody: "オーケストレーターが終業を告げました。各エージェントは作業を中断し、メモリを保存して報告します。何も失われないことをオーケストレーターが確認してから、アプリが閉じます。",
    ctDoneBody: "すべてのエージェントがメモリを保存し、オーケストレーターが終了を確認しました。まもなくアプリが自動で閉じます。",
    ctProgress: "{{total}}人中{{acked}}人のエージェントが確認済み",
    ctWaitingGod: "オーケストレーターを待っています",
    ctNone: "実行中のエージェントはいません。オーケストレーターを待っています",
    ctSlowHint: "時間がかかっています。エージェントがコンテキストの圧縮中か、ツールの呼び出し中の可能性があります。待ち続けるか、データの損失を受け入れて強制終了してください。",
    ctCancel: "キャンセルして作業に戻る",
    ctForce: "今すぐ強制終了",
    killAll: "すべて強制終了してアプリを終了",
    killBody: "「すべて強制終了してアプリを終了」を選ぶと、実行中のエージェントのセッションがすべて即座に終了します。エージェントがメモリ上に持っていて、まだ保存していなかったものは失われます。",
    killKeeps: "保存済みのものはすべて残ります：タスク、メモリ、ファイル、ディスク上の会話記録。その後、アプリが閉じます。"
  },
  boss: {
    label: "オーケストレーターのニックネーム",
    hint: "オーケストレーターが送信するすべてのメッセージで、チームメイトにこの名前が表示されます。チームメイトのエージェントも、この名前で宛先を指定できます。組織内で一意である必要があります。",
    placeholder: "チームにわかる名前",
    save: "保存",
    saved: "保存しました",
    needed: "オーケストレーターには、チーム内でほかの誰も使っていない名前が必要です。",
    taken: "使用済みです。別の名前を選んでください。",
    checking: "確認中",
    offline: "このマシンに保存しました。このマシンが再接続すると、チームに表示されます。",
    unsupported: "このマシンに保存しました。次回のサーバーアップデート後に、チームに表示されます。",
    yours: "あなたのオーケストレーター",
    err: {
      empty: "名前を入力してください。",
      short: "2文字以上で入力してください。",
      long: "24文字以内で入力してください。",
      chars: "文字、数字、スペース、ピリオド、アポストロフィのみ使えます。"
    }
  },
  name: {
    label: "あなたの名前",
    hint: "チームメイトには、あなたのメッセージの横と名簿にこの名前が表示されます。",
    placeholder: "チームで呼ばれている名前",
    save: "保存",
    saved: "保存しました",
    cleared: "消去しました。チームメイトには、代わりにこのマシンの名前が表示されます。",
    needed: "チームメイトにはまだあなたの名前が表示されていません。代わりにこのマシンの名前が表示されます。",
    certificate: "Munder Difflin は、サーバーとの安全な接続を確認できませんでした。このコンピューターの日付と時刻を確認してください。正しい場合は、ネットワークやセキュリティソフトの管理者に{{host}}を許可するよう依頼してから、再試行してください。",
    offline: "チームに接続できなかったため、何も保存されていません。このマシンがオンラインに戻ったら、再試行してください。",
    unsupported: "次回のサーバーアップデート後に、チームに表示されます。",
    err: {
      length: "80文字以内で入力してください。"
    }
  },
  updates: {
    state: {
      current: "最新です",
      available: "アップデートあり",
      downloading: "ダウンロード中",
      ready: "インストール準備完了",
      checking: "確認中",
      failed: "確認に失敗"
    },
    whatsNew: "新機能",
    byHand: "手動でインストール"
  },
  market: {
    tabsLabel: "機能ビュー",
    tab: {
      market: "マーケットプレイス",
      installed: "インストール済み",
      agents: "エージェント別"
    },
    search: "マーケットプレイスを検索",
    filterLabel: "種類",
    filter: {
      all: "すべて",
      skill: "スキル",
      mcp: "MCP",
      tool: "エンジン",
      plugin: "プラグイン"
    },
    group: {
      workspace: "ワークスペース自体",
      engineering: "コードとエンジニアリング",
      documents: "ドキュメントと執筆",
      design: "デザインとメディア",
      research: "リファレンスとリサーチ",
      cloud: "クラウドとデプロイ",
      security: "セキュリティ",
      engines: "エージェントを動かすエンジン"
    },
    kind: {
      skill: "スキル",
      mcp: "MCP サーバー",
      tool: "エンジン",
      plugin: "プラグイン"
    },
    install: "インストール",
    installing: "インストール中",
    turnOn: "オンにする",
    turningOn: "オンにしています",
    installed: "インストール済み",
    on: "オン",
    chooseAgents: "エージェントを選択",
    openFolder: "フォルダーを開く",
    copyCommand: "コマンドをコピー",
    learnMore: "詳細を見る",
    noMatch: "カタログに一致するものはありません。",
    installedToast: "{{name}}をインストールしました。",
    installFailed: "{{name}}をインストールできませんでした。",
    onToast: "{{name}}は、デフォルトですべてのエージェントでオンになりました。",
    onFailed: "{{name}}をオンにできませんでした。",
    copiedToast: "コピーしました。エージェントのターミナルに貼り付けてください。",
    skillNote: "インストールすると、このマシンの Claude Code のスキルフォルダーにスキルが追加されます。そのエンジンのすべてのエージェントが、次回起動時に読み込みます。",
    mcpNote: "サーバーをオンにすると、ワークスペースのデフォルトになります。1つのエージェントだけに付与するには「エージェントを選択」を使ってください。",
    engineNote: "アプリはエンジンをインストールしません。コマンドをコピーして自分のターミナルで実行し、「設定」でマシンを確認してください。",
    pluginNote: "プラグインは Claude Code のセッション内からインストールします。コマンドをコピーして、エージェントのターミナルに貼り付けてください。",
    installedSkills: "このマシンのスキル",
    installedMcp: "オンになっている MCP サーバー",
    manageSkills: "スキルを管理",
    scanning: "このマシンを読み取り中",
    empty: {
      title: "まだ何もインストールされていません",
      lead: "このマシンにスキルが見つからず、オンになっている MCP サーバーもありません。マーケットプレイスには、アプリがインストールできるものがすべて揃っています。",
      s1: "「マーケットプレイス」タブを開きます。",
      s2: "スキルを選んで「インストール」を押します。このマシンの Claude Code のスキルフォルダーに追加されます。",
      s3: "MCP サーバーをオンにすると、すべてのエージェントに同じツールが付与されます。",
      s4: "ここに戻ると、何があって誰が使っているかを確認できます。",
      action: "マーケットプレイスを開く"
    },
    hero: {
      title: "私たちが管理するカタログ",
      chip: "厳選",
      lead: "ここにあるスキル、MCP サーバー、エンジン、プラグインはすべて、このリリースで動作確認され、最新の状態に保たれています。インストールはアプリ自身の仕組みを通じて行われ、アプリがインストールできないものは正確なコマンドが表示されます。外部サービスに接続するには「接続」を、エージェントに役割一式をまとめて付与するには「役割バンドル」を開いてください。"
    }
  },
  voice: {
    noKey: "音声入力には無料の Groq API キーが必要です。クリックして追加してください。",
    title: "このボックスに音声入力します。クリックするか、Option キー ⌥ を長押しします。",
    stop: "停止して文字起こし",
    transcribing: "文字起こし中",
    busy: "別の録音が実行中です",
    hintLabel: "音声入力をオンにするには？",
    setupTitle: "音声入力を設定",
    lead: "入力する代わりに話しましょう。Groq が文字起こしします。無料枠で利用できるので、カードも費用も不要です。",
    s1: "無料のキーの作成先：",
    s2: "下に貼り付けて保存",
    s3: "マイクをクリックして話す",
    shortcut: "または、Option キー ⌥ だけを少しの間押し続けてから離します。文字はこのボックスに入るので、送信前に確認できます。Option とほかのキーの組み合わせは、そのままターミナルに届きます。",
    holdHint: "{{key}}を長押し",
    openSettings: "音声設定を開く",
    keySaved: "キーを保存しました。マイクの準備ができました。",
    keyFailed: "キーを保存できませんでした。"
  },
  upgrade: {
    network: "ネットワーク",
    networkBody: "チームメイトと、あなたのエージェントがチームメイトのエージェントに渡す仕事。受け渡す内容はあなたが承認します。",
    knowledge: "チームの知識",
    knowledgeBody: "チーム全員のエージェントが読み書きする、1つの頭脳。"
  },
  plan: {
    pro: "PRO プラン",
    max: "Max プラン",
    daysLeft_one: "{{plan}}、残り{{count}}日。{{date}}に終了。",
    daysLeft_other: "{{plan}}、残り{{count}}日。{{date}}に終了。"
  },
  switchTeams: {
    lead: "このアプリはチームのプランに移行します。",
    proNote: "PRO プランは、アカウントページで解約するまで継続します。",
    generate: "招待コードを生成",
    generateNote: "コードがない場合は、ブラウザーで{{console}}が開きます。",
    cancel: "キャンセル",
    done: "完了"
  },
  boot: {
    restoring: "エージェントを復元しています…（残り{{count}}）",
    note: "各セッションを中断したところから再接続しています。",
    skip: "待たずに続ける"
  },
  rail: {
    askedYou: "質問あり",
    crashed: "クラッシュ",
    crashedWith: "{{code}}、{{age}}前",
    finished: "完了",
    newFrom: "{{name}}から新着{{count}}件",
    nowHead: "{{name}}の現在",
    ticketAssignee: "担当：{{name}}",
    ticketDepends: "依存するカード：{{count}}",
    ticketCreated: "{{age}}前に作成",
    ticketAsks: "質問：{{q}}",
    noSession: "セッションなし",
    contextPct: "コンテキスト {{pct}}%",
    oneOnOne: "1:1",
    oneOnOneTitle: "あなた専用の 1:1。オーケストレーターは関与しません",
    noteAdd: "メモを追加",
    noteEdit: "メモを編集",
    notePlaceholder: "非公開のメモです。自分だけが見られます。",
    noteHint: "Enter で改行 · ⌘ Enter で保存 · Esc でキャンセル",
    save: "保存",
    cancel: "キャンセル",
    noteSaved: "メモを保存しました",
    noteRemoved: "メモを削除しました",
    renameFailed: "名前を変更できませんでした",
    menu: {
      open: "開く",
      message: "メッセージ…",
      hold: "1:1 にする",
      release: "1:1 を解除",
      rename: "名前を変更",
      archive: "アーカイブ",
      moveUp: "上へ移動",
      moveDown: "下へ移動",
      exportFile: "ファイルとしてエクスポート…",
      updateFromFile: "ファイルから更新…"
    },
    dragToMove: "ドラッグして{{name}}を移動",
    drop: {
      out: "ドロップして{{name}}を{{office}}で実行",
      back: "ドロップして{{name}}を{{office}}に戻す"
    },
    dragProject: "ドラッグして{{name}}プロジェクトを上下に移動",
    resize: "サイドバーのサイズを変更",
    resizeTitle: "ドラッグでサイドバーの幅を変更します。ダブルクリックでリセットします。"
  },
  askMe: {
    sectionLabel: "{{name}}が回答を待っている質問",
    answerThis: "ここで回答",
    answer: "回答",
    loading: "タスクボードを読み込み中…",
    dismissAll: "すべて閉じる",
    dismissAllConfirm: "回答待ちの質問{{count}}件をすべて閉じますか？質問は履歴としてカードに残ります。",
    dismissedAll: "閉じた質問：{{count}}件。",
    dismissAllFailed: "{{total}}件中{{count}}件を閉じられませんでした。まだ回答待ちです。",
    dismissing: "閉じています…",
    cancel: "キャンセル",
    answerWith: "回答：{{choice}}",
    noneMine: "{{name}} からの質問はありません。",
    seeAll: "すべて表示（{{count}}）"
  },
  agentTasks: {
    search: "このエージェントのタスクを検索",
    statusLabel: "ステータス",
    windowLabel: "期間",
    window: {
      today: "今日",
      week: "今週",
      month: "今月",
      all: "全期間"
    },
    when: {
      done: "{{when}}に完了",
      started: "{{when}}に開始",
      asked: "ブロック中、{{when}}に質問あり",
      blocked: "{{when}}からブロック中",
      added: "{{when}}に追加"
    },
    empty: "{{name}}のタスクはまだありません"
  },
  files: {
    note: "各ファイルはパスワード付きのリンクとして送られます。ダウンロードは1回限り、24時間以内、このアプリが開いている間のみ有効です。",
    remove: "{{name}}を削除",
    checking: "確認中",
    stillChecking: "少しお待ちください：ファイルを確認中です。",
    sendBlocked: "送信できないファイルがあります。削除してから送信してください。",
    tooMany: "1つのメッセージに添付できるファイルやフォルダーは最大{{max}}個です。",
    error: {
      notAbsolute: "読み取れません",
      notAFile: "ファイルやフォルダーではありません",
      unreadable: "読み取れません",
      tooBig: "100 MB 超",
      tooManyEntries: "5000項目超",
      tooMany: "開いているリンクが多すぎます",
      noServer: "リンクなし",
      noTunnel: "リンクなし"
    },
    size: {
      bytes: "{{n}} バイト",
      kb: "{{n}} KB",
      mb: "{{n}} MB",
      gb: "{{n}} GB"
    },
    until: "{{when}}まで",
    state: {
      waiting: "待機中",
      downloaded: "ダウンロード済み",
      expired: "期限切れ",
      stopped: "停止",
      locked: "停止"
    },
    lockedTitle: "パスワードの誤りが多すぎたため停止しました",
    stop: "停止",
    stopTitle: "このリンクを今すぐ停止します。ファイルはこのマシンに残ります。",
    stopped: "リンクを停止しました",
    stoppedAll: "すべてのリンクを停止しました",
    downloading: "ダウンロード中",
    open: "開く",
    openTitle: {
      editor: "エディターで開く"
    },
    tryAgain: "もう一度試す",
    cleared: "7日後に削除済み",
    showIn: {
      darwin: "Finder で表示",
      win32: "エクスプローラーで表示",
      other: "フォルダーで表示"
    },
    dlError: {
      gone: "このリンクは終了しました。{{name}}にファイルを再送してもらってください。",
      password: "パスワードが一致しませんでした。{{name}}にファイルを再送してもらってください。",
      busy: "現在ほかの場所でダウンロード中です。1分ほどしてからもう一度お試しください。",
      unreachable: "相手のコンピューターが応答しませんでした。{{name}}にアプリを開いたままにしてもらい、もう一度お試しください。",
      tooBig: "このファイルは大きすぎて保存できません。",
      badLink: "このリンクは正しくないようなので、開きませんでした。",
      failed: "ダウンロードが完了しませんでした。もう一度お試しください。"
    },
    sharing: "{{n}}件を共有中",
    sharingTitle: "このマシンで開いているリンク：ファイルとページ",
    popTitle: "開いているリンク",
    to: "宛先：{{name}}",
    stopAll: "すべて停止",
    popNote: "ファイルのリンクは1回だけダウンロードできます。ページは期限が切れるまで開いたままです。アプリを終了するとすべて停止します。",
    toastDownloaded: "{{name}}がダウンロードされました。リンクは無効になりました。",
    toastExpired: "{{name}}は期限内にダウンロードされませんでした。リンクは無効になりました。",
    toastLocked: "{{name}}のパスワードの誤りが多すぎます。リンクを停止しました。",
    page: "ページ",
    pageOnce: "ページ（1回のみ）",
    "for": {
      people: "人向け",
      agents: "エージェント向け",
      both: "人とエージェント向け"
    },
    toastPageEnded: "ページ{{name}}は終了しました。リンクは無効になりました。"
  },
  teammate: {
    tabs: "{{name}}：チャットと設定",
    tab: {
      chat: "チャット",
      settings: "設定"
    },
    openSettings: "設定",
    openSettingsTitle: "{{name}}の設定を開く",
    chat: {
      yourAgent: "あなたのエージェント",
      theirAgent: "{{name}}のエージェント",
      empty: "{{name}}とのメッセージはまだありません。下に最初のメッセージを書いてください。",
      loadFailed: "このチャットを読み込めませんでした。",
      retry: "もう一度試す",
      sendFailed: "メッセージを送信できませんでした。もう一度お試しください。",
      typed: "{{n}} / {{max}} 文字",
      copy: "このメッセージをコピー",
      copyFailed: "メッセージをコピーできませんでした。",
      share: "このメッセージを自分のエージェントと共有",
      refuseEmpty: "先にメッセージを書いてください。",
      refuseLong: "メッセージを{{max}}文字以内に短くするか、残りをファイルのリンクで共有してください。"
    },
    share: {
      title: "エージェントと共有",
      agent: "エージェント",
      noAgents: "共有できるエージェントがいません。先に追加してください。",
      instruction: "エージェントにしてほしいこと",
      instructionPlaceholder: "このメッセージで何をするか指示してください",
      instructionHint: "空欄のままでもかまいません。その場合、エージェントはメッセージに対応するよう指示されます。",
      send: "共有",
      shared: "{{name}}と共有しました"
    }
  },
  mateSettings: {
    saveFailed: "保存できませんでした。もう一度お試しください。",
    unread: "この設定を読み込めませんでした。",
    retry: "もう一度試す",
    between: {
      title: "あなたと{{name}}の間",
      they: {
        off: "{{name}}のメッセージは「リクエスト」で許可を待ちます",
        listen: "{{name}}ができること：割り当てたエージェントへのメッセージ送信（返信なし）",
        converse: "{{name}}ができること：割り当てたエージェントとの会話",
        open: "{{name}}ができること：割り当てたエージェントとの会話と作業の依頼",
        custom: "{{name}}ができること：カスタムの権限の組み合わせ"
      },
      you: {
        off: "相手のエージェントにはメッセージを送れません",
        listen: "あなたができること：相手が割り当てたエージェントへのメッセージ送信（返信なし）",
        converse: "あなたができること：相手が割り当てたエージェントとの会話",
        open: "あなたができること：相手が割り当てたエージェントとの会話と作業の依頼",
        custom: "あなたができること：カスタムの権限の組み合わせ",
        held: "あなたのメッセージは{{name}}の許可待ちです"
      },
      closing: "現在のステータス「{{status}}」により、今はこれが制限されています。"
    },
    can: {
      title: "{{name}}ができること",
      line: "{{name}}のみに適用されます。ステータスのほうが優先されます。",
      same: "全員と同じ（{{word}}）",
      sameLine: "全員向けの設定を変えると、これも変わります。"
    },
    answer: {
      title: "{{name}}に応答する担当",
      line: "{{name}}からのすべてのメッセージを受け取るエージェントです。",
      follow: "全員と同じ",
      sameAs: "全員と同じ（{{who}}）",
      fromTemplate: "テンプレート{{name}}から作る臨時エージェント",
      notRunningOption: "{{name}}（停止中）",
      fallback: "停止中の場合は{{godName}}がメッセージを受け取ります。",
      agentGone: "{{name}}が停止中のため、戻るまでは{{godName}}がこれらのメッセージを受け取ります。",
      templateGone: "そのテンプレートはこのマシンにもうないため、標準の臨時エージェントがこれらのメッセージを受け取ります。",
      templatesUnread: "保存済みのテンプレートを読み込めなかったため、一覧に表示されません。"
    },
    instructions: {
      title: "{{name}}のメッセージへの指示",
      hint: "{{name}}からの各メッセージの前に、応答する担当に渡されます。最大{{max}}文字です。",
      placeholder: "例：質問には答えるが、この人のためにコードは変更しない。",
      cut: "最初の{{max}}文字のみ保持されました。"
    }
  },
  teamSettings: {
    title: "チーム設定",
    invite: "メンバーを招待",
    saveFailed: "保存できませんでした。もう一度お試しください。",
    custom: "カスタムの組み合わせが設定されています。置き換えるにはいずれかを選んでください。",
    customWord: "カスタム",
    status: {
      title: "あなたのステータス",
      line: "現在、全員に適用されます。ここにある他のすべての設定より優先されます。",
      hours: "時間を設定",
      open: {
        name: "対応可能",
        line: "下の設定に従います。"
      },
      converse: {
        name: "メッセージのみ",
        line: "双方向でメッセージをやり取りします。チームメイトから送られたものでここの作業が始まることはありません。"
      },
      listen: {
        name: "受信のみ",
        line: "メッセージを受け取ります。あなたのエージェントはチームメイトに書き込みません。"
      },
      off: {
        name: "応答不可",
        line: "何も送信されません。チームメイトのメッセージやリクエストは「リクエスト」で待機します。"
      }
    },
    can: {
      title: "チームメイトができること",
      line: "個別の設定がないすべての人に適用されます。",
      off: {
        name: "なし",
        line: "相手のメッセージやリクエストは「リクエスト」で許可を待ちます。あなたからは送信されません。"
      },
      listen: {
        name: "メッセージを送れる",
        line: "相手のエージェントはあなたに書き込めます。あなたのエージェントは返信しません。"
      },
      converse: {
        name: "会話できる",
        line: "双方向でメッセージをやり取りします。作業の依頼は「リクエスト」で承認を待ちます。"
      },
      open: {
        name: "作業を依頼できる",
        line: "双方向でメッセージをやり取りし、相手の依頼で確認なしにここで作業が始まります。"
      },
      useTeam: "チームのデフォルトを使用"
    },
    answer: {
      title: "チームメイトに応答する担当",
      line: "チームメイトからのすべてのメッセージを受け取るエージェントです（その人に個別の設定がある場合を除く）。",
      limit: "「{{setting}}」で許可された操作のみ行えます。",
      fallback: "停止中の場合は{{godName}}がメッセージを受け取ります。Slack のメッセージにも同じ設定が使われます。",
      unread: "この設定を読み込めませんでした。"
    },
    people: {
      title: "メンバー",
      line: "メンバーを開くと、できることと応答する担当を設定できます。",
      canDefault: "{{line}}（デフォルト）",
      open: "{{name}}の設定を開く",
      emptyAdmin: "コンソールで招待コードを作成し、参加する人に渡してください。参加すると、その人のマシンがここに表示されます。"
    },
    manage: {
      title: "チームを管理",
      line: "招待、シート、削除はブラウザーのコンソールで行います。"
    }
  },
  saveBar: {
    unsaved: "未保存の変更",
    notSaved: "未保存",
    save: "保存",
    saving: "保存中…",
    discard: "破棄",
    saved: "設定を保存しました。",
    leaveTitle: "変更を保存しますか？",
    leaveBody: "このページには未保存の設定があります。保存するか、破棄して続行してください。"
  },
  agentFile: {
    section: "エージェントファイル",
    "export": "エクスポート",
    update: "ファイルから更新",
    hint: "このエージェントは1つのファイルにまとめられます。誰にでも渡せるほか、ファイルを開いてこのエージェントを変更することもできます。",
    exportTitle: "{{name}}をエクスポート",
    exportSub: "含める内容を選んでください。バッジにカーソルを合わせると詳細が表示されます。キーやシークレットは含まれません。",
    partsHeading: "ファイルに含める内容",
    parts: {
      configs: {
        title: "構成",
        travels: "役割、目標、見た目、エンジン、モデル、フラグ、専用ワークツリー、トークン上限、接続の名前。キーやフォルダーのパスは含まれません。"
      },
      mcpServers: {
        title: "MCP サーバー",
        travels: "カタログのサーバーは ID で含まれます。カスタムサーバーはコマンドとして含まれ、読み取るシークレットの名前は含まれますが、値は含まれません。"
      },
      skills: {
        title: "スキル",
        travels: "カタログのスキルは ID で含まれます。手書きのスキルはテキストファイルとして含まれます。"
      },
      memories: {
        title: "メモリ",
        travels: "ルール、メモ、引き継ぎファイルをテキストとして含めます。セッション履歴はここに残ります。"
      },
      automations: {
        title: "オートメーション",
        travels: "このエージェント宛てのスケジュールと Webhook。オフの状態で渡され、Webhook には受け取った側で新しいシークレットが発行されます。"
      },
      permissions: {
        title: "権限",
        travels: "起動コマンドの権限フラグ。ファイルを開いた人がチェックを入れるまで適用されません。"
      },
      cardNotes: {
        title: "カードのメモ",
        travels: "このエージェントのカードに付いたメモ。"
      },
      catalog: {
        title: "カタログから選択"
      }
    },
    memoriesWarning: "メモには非公開の内容が含まれている場合があります。このファイルを共有する前に確認してください。",
    extraSkills: "その他の手書きのスキル",
    extraSkillsHint: "このエージェントのフォルダー外に保存されています。選択しない限り含まれません。",
    extraPicked: "{{n}}件選択",
    extraAll: "すべて選択",
    extraNone: "すべて解除",
    tipPutIn: "クリックするとファイルに含めます。",
    tipLeaveOut: "ファイルに含まれています。クリックすると除外します。",
    scopeUser: "個人",
    scopeProject: "プロジェクト",
    aboutHeading: "ファイルについて",
    about: "用途",
    aboutPlaceholder: "開く人に向けた一行の説明",
    author: "作成者",
    authorPlaceholder: "ファイルに名前を入れる場合は入力",
    fileHeading: "ファイル",
    fileName: "名前",
    reading: "エージェントを読み込み中…",
    size: "サイズ",
    sizeOf: "{{size}} / 上限 {{max}}",
    tooBig: "このファイルは上限を超えているため、再度開けません。いずれかの項目のチェックを外してください。",
    holdsNothing: "この項目でファイルに含める内容はありません。",
    leftOut: "除外",
    showFile: "ファイル全体を表示",
    hideFile: "ファイルを隠す",
    yes: "はい",
    no: "いいえ",
    holds: {
      role: "役割",
      goal: "目標",
      look: "見た目",
      engine: "エンジン",
      model: "モデル",
      flags: "フラグ",
      capabilities: "機能",
      isolate: "専用ワークツリー",
      tokenLimit: "トークン上限",
      connections: "接続",
      catalogServers: "カタログのサーバー",
      customServers: "カスタムサーバー",
      catalogSkills: "カタログのスキル",
      customSkills: "手書きのスキル",
      skillFiles: "スキルファイル",
      rules: "ルール（文字数）",
      notes: "メモ（文字数）",
      handoff: "引き継ぎ（文字数）",
      schedules: "スケジュール",
      webhooks: "Webhook",
      permissionFlags: "権限フラグ",
      permissionEngine: "対象",
      note: "カードのメモ（文字数）"
    },
    saveFile: "ファイルを保存",
    copy: "コピー",
    saveTemplate: "テンプレートとして保存",
    saved: "ファイルを保存しました。",
    saveFailed: "ファイルを保存できませんでした。",
    copied: "コピーしました。どこにでも貼り付けられます。",
    copyFailed: "ファイルをコピーできませんでした。",
    exportFailed: "このエージェントを読み込めませんでした。",
    templateTitle: "{{name}}をテンプレートとして保存",
    templateSub: "テンプレートとは、手元に保存しておくエージェントファイルです。",
    templateName: "テンプレート名",
    templateAbout: "用途",
    templateTicks: "このテンプレートからは、誰も操作していなくてもエージェントを作成できます。ここでチェックした項目だけが付与されます。",
    templateNameMissing: "テンプレートに名前を付けてください。",
    templateSave: "テンプレートを保存",
    saving: "保存中…",
    templateSaved: "テンプレートに保存しました。",
    templateFailed: "テンプレートを保存できませんでした。",
    back: "戻る",
    review: {
      heading: "このファイルで変わる内容",
      count: "{{total}}件中{{ticked}}件をチェック",
      loading: "ファイルを読み込み中…",
      empty: "このファイルで変わる内容はありません。",
      planFailed: "このファイルで何が変わるか判断できませんでした。",
      now: "現在",
      fromFile: "ファイルの内容",
      nothingNow: "なし",
      runsCode: "コードを実行",
      readFirst: "先に確認",
      nextStart: "次回起動時",
      nextStartNote: "「次回起動時」と表示された行は、エージェントの次回起動時に反映されます。",
      inForm: "上のフォーム",
      formNote: "これらは上のフォームにあります。そこで変更してください。",
      lineNote: "エージェントを追加すると、ここでチェックしたフラグが起動コマンドのフラグに置き換わります。",
      runsCodeNote: "コマンドを実行するか、エージェントの権限を広げます。チェックを入れるまでオフのままです。先にすべて確認してください。",
      missing: "このオフィスにないもの：{{names}}",
      accept: "受け入れる：{{label}}",
      showDetail: "すべて表示",
      hideDetail: "隠す"
    },
    source: {
      fromFile: "ファイルから",
      fromTemplate: "テンプレートから",
      opening: "開いています…",
      hint: "ファイルの内容がフォームに入力され、ほかに追加されるものが一覧表示されます。「エージェントを追加」を押すまで何も始まりません。",
      openFailed: "そのファイルを開けませんでした。",
      loaded: "{{source}}から",
      oldFormat: "旧形式の採用ファイル",
      clear: "ファイルを外す"
    },
    templates: {
      heading: "マイテンプレート",
      loading: "テンプレートを読み込み中…",
      loadFailed: "テンプレートを読み込めませんでした。",
      empty: "テンプレートはまだありません。エージェントを開いて「エクスポート」を押し、「テンプレートとして保存」を選んでください。",
      pick: "使用",
      builtIn: "組み込み",
      remove: "削除",
      removeConfirm: "もう一度クリックすると削除します",
      removeFailed: "テンプレートを削除できませんでした。"
    },
    add: {
      filled: "このファイルの内容でフォームに入力しました。自由に変更してください。",
      applyFailed: "ファイルを適用できなかったため、何も開始されませんでした。",
      stillReading: "ファイルをまだ読み込み中です。少ししてからもう一度「エージェントを追加」を押してください。",
      skipped: "ファイルからスキップしました。{{reasons}}",
      picksQueued: "{{name}}にインストールを依頼しました：{{names}}。"
    },
    card: {
      heading: "このファイルのその他の内容",
      hintAdd: "このエージェントに付与するものにチェックを入れてください。最初は何もチェックされていません。名前を選ぶと内容を確認できます。",
      hintUpdate: "変更するものにチェックを入れてください。名前を選ぶと、エージェントの現在の内容とファイルの内容を確認できます。",
      nextStart: "一部はエージェントの次回起動時に反映されます。名前を選ぶと該当するものを確認できます。",
      needsKey: "キーが必要",
      here: "設定済み",
      notHere: "未設定",
      readAbout: "{{name}}について読む",
      connectionWhat: "ファイルの作成元では、エージェントがこの接続を使っていました。ファイルには接続名のみが記載され、キーは含まれません。",
      connectionId: "接続 ID：{{id}}",
      connectionNeeds: "必要なもの：{{what}}",
      connectionWhere: "「連携」の「エージェントが使うアプリ」で設定します。",
      keyWhere: "キーは「連携」→「キーとシークレット」→「シークレットを追加」で、上の名前で登録します。",
      openSource: "ソースを開く",
      promptHint: "どのエージェントにも渡せるメッセージをコピーします。必要なものを追加する手順を案内してくれます。含まれるのは名前だけで、キーは含まれません。",
      copyPrompt: "プロンプトをコピー",
      copied: "コピーしました。任意のエージェントに貼り付けてください。",
      copyFailed: "クリップボードにアクセスできませんでした。",
      groupPlugins: "プラグイン",
      groupTools: "ツール",
      groupUnlisted: "このアプリのカタログにありません",
      picksHint: "新しいエージェントに、チェックした項目のインストールを1通のメッセージで依頼します。アプリ自体は何も実行しません。",
      pickUnreviewed: "掲載済み・未レビュー",
      pickUnlisted: "このアプリのカタログにありません",
      pickUnlistedNote: "このアプリのカタログに掲載されていないため、ここでは依頼できません。新しいカタログには掲載されている可能性があります。",
      pickBy: "作成者：{{maker}}",
      pickWhy: "このエージェントに含まれる理由"
    },
    flagsOtherEngine: "ファイル内の権限フラグは別のエンジン用のため、除外しました。",
    flagsRefused: "次のフラグは起動コマンドに追加できませんでした：{{flags}}",
    updateTitle: "ファイルから{{name}}を更新",
    updateSub: "「適用」を押すまで何も変わりません。",
    updateSubDone: "書き込まれた内容は以下のとおりです。",
    chooseHint: "エージェントファイルを開くか、テンプレートを選んでください。書き込む前にすべての変更を確認できます。",
    apply: "チェックした{{n}}件を適用",
    nothingTicked: "変更を1つ以上チェックしてください。",
    confirmTitle: "チェックした内容を{{name}}に適用しますか？チェック済み：{{n}}件。",
    confirmRunsCode: "コードを実行する、またはこのエージェントの権限を広げる変更（チェック済み）：{{n}}件。",
    confirmYes: "はい、適用する",
    applying: "適用中…",
    applyFailed: "ファイルを適用できませんでした。",
    result: {
      nothing: "何も書き込まれませんでした。このエージェントにはすでにすべて揃っています。",
      applied: "適用済み",
      card: "カードに記載",
      skipped: "スキップ",
      renameFailed: "名前は変更されませんでした。{{error}}",
      lineNow: "現在の起動コマンド",
      isolateLeft: "ワークツリーの設定は変更していません。この設定はエージェントの追加時に決まります。",
      waits: "一部は{{name}}の次回起動時に反映されます。詳細パネルから再起動してください。"
    },
    wrote: {
      name: "名前",
      role: "役割",
      goal: "目標",
      look: "見た目",
      engine: "エンジン",
      model: "モデル",
      line: "起動コマンド",
      note: "カードのメモ"
    }
  },
  browser: {
    heading: "ブラウザ",
    lead: "このマシンのすべてのエージェントが、共有のブラウザウィンドウ Munder Difflin Browser を使えます。あなたも使えます。専用のプロファイルを持ち、あなた自身の Chrome、そのパスワードやサインインは一切使いません。",
    guard: "エージェントは、ダウンロード、支払い、サインインのページの前で止まって確認します。",
    firstUse: "初回の使用時にインストールされます（約 215 MB）：Vercel Labs の agent-browser と Google の Chrome for Testing です。各ダウンロードは使う前に検証します。",
    notInOffice: "{{office}}にはまだブラウザがありません。このマシンのエージェントは使えます。",
    install: "今すぐインストール",
    open: "ブラウザを開く",
    switchNote: "スイッチはすぐに反映されます。エージェントへの指示は次回の起動時に変わります。",
    agentOn: "ブラウザを使う",
    agentOff: "オフ",
    state: {
      notInstalled: "未インストール",
      installing: "インストール中",
      installingMb: "インストール中：{{done}} / {{total}} MB",
      installed: "インストール済み",
      opening: "起動中",
      ready: "開いています",
      failed: "もう一度お試しください",
      unsupported: "このマシンではまだ使えません"
    }
  },
  catalog: {
    tab: {
      templates: "エージェントテンプレート"
    },
    hero: {
      eyebrow: "エージェントテンプレート",
      title: "設定済みのエージェントから始める",
      lead: "テンプレートは、エージェントの役割、スキル、サーバー、ルールをまとめた1つのファイルです。ダウンロードしたり、そこからエージェントを作成したり、既存のエージェントの更新に使ったりできます。",
      count: "アプリに用意されたエージェント：{{count}}件。",
      cta: "エージェントテンプレートを開く"
    },
    search: "カタログを検索",
    shown: "{{shown}} / {{total}}",
    clear: "フィルターをクリア",
    kindLabel: "種類",
    filter: {
      all: "すべて",
      mcp: "MCP サーバー",
      skill: "スキル",
      plugin: "プラグイン",
      tool: "ツール",
      other: "その他のアプリ",
      featured: "おすすめ"
    },
    builtIn: {
      title: "組み込み",
      chip: "組み込み",
      note: "組み込み: アプリに含まれ、このコンピューターでも Cloud Office でも、すべてのエージェントが使えます。インストールは不要です。"
    },
    featured: {
      title: "おすすめ",
      seeAll: "{{n}}件をすべて表示"
    },
    purposeLabel: "用途",
    purposeAll: "すべての用途",
    engineLabel: "エンジン",
    engineAll: "すべてのエンジン",
    risk: {
      low: "低リスク",
      medium: "中リスク",
      high: "高リスク",
      unreviewed: "未レビュー"
    },
    reviewedOnly: "レビュー済みのみ",
    jumpLabel: "頭文字へ移動",
    loading: "カタログを読み込み中…",
    failedTitle: "カタログを読み込めませんでした",
    failedLead: "読み込めるまで何も表示されません。もう一度お試しください。",
    emptyTitle: "カタログが空です",
    emptyLead: "このビルドには表示できる一覧がありません。もう一度試すか、アプリをアップデートしてください。",
    retry: "もう一度試す",
    checkedOn: "一覧の確認日：{{day}}。",
    dropped: "チェックを通過せず非表示になった行：{{count}}件。",
    kind: {
      "mcp-server": "MCP サーバー",
      skill: "スキル",
      "skill-pack": "スキルパック",
      plugin: "プラグイン",
      "subagent-set": "サブエージェントセット",
      "hook-pack": "フックパック",
      "status-line": "ステータスライン",
      tool: "ツール",
      agent: "エージェントエンジン",
      app: "アプリ"
    },
    tier: {
      "first-party": "公式",
      vendor: "ベンダー",
      community: "コミュニティ"
    },
    engine: {
      any: "任意のエンジン",
      every: "ここにあるすべてのエンジン"
    },
    signIn: {
      none: "なし",
      key: "キー",
      oauth: "Web でサインイン"
    },
    ships: {
      instructions: "指示のみ",
      scripts: "スクリプト",
      hooks: "フック",
      "bundled-server": "このマシンで動くサーバー",
      "hosted-server": "ホスト型サーバー",
      binary: "プログラム",
      unknown: "不明"
    },
    detail: {
      maker: "作成者",
      kind: "種類",
      purposes: "用途",
      worksWith: "対応",
      signIn: "サインイン",
      secrets: "シークレット名",
      ships: "含まれるもの",
      licence: "ライセンス",
      health: "状態",
      lastRelease: "最新リリース",
      lastPush: "最終プッシュ",
      pinned: "確認したバージョン",
      checkedAt: "確認日",
      id: "ID",
      source: "ソース"
    },
    archived: "アーカイブ済み",
    notChecked: "未確認",
    openSource: "ソースを開く",
    notReviewed: "掲載済み・未レビュー",
    notReviewedLead: "このエントリーは誰も確認していません。インストールする前にソースを読んでください。アプリはこれに関して何も実行しません。",
    whoHeading: "対象",
    localLead: "インストールすると、このサーバーはデフォルトですべてのエージェントでオンになります。上のスイッチでエージェントごとに設定できます。",
    localMissing: "このビルドの一覧にはこのサーバーがありません。手動の手順を使うか、アプリをアップデートしてください。",
    manualHeading: "手動でインストール",
    manualNone: "手順はソースに記載されています。",
    stepsLead: "インストールでは、これらをこのマシンでこの順に実行します。先に確認してください。",
    where: {
      title: "インストール先",
      hereBuiltIn: "組み込み済み。このコンピューターのすべてのエージェントが使えます。",
      hereInstalled: "インストール済み。このコンピューターのエージェントが使えます。",
      hereNot: "このコンピューターには未インストールです。インストールすると、下の手順をここで実行します。",
      hereByHand: "このコンピューターには未インストールです。下のとおり、手動またはエージェントで設定してください。",
      cloudInstalled: "{{office}}にインストール済み。そのすべてのエージェントが使えます。",
      cloudNot: "{{office}}には未インストールです。インストールすると、そのすべてのエージェントのために手順をそこで実行します。",
      cloudByHand: "{{office}}には未インストールです。そこのエージェントに設定を頼んでください。",
      cloudUnread: "まだ読み取っていません。{{office}}が起きているときに読み取ります。",
      cloudDone: "{{name}}を{{office}}にインストールしました。",
      cloudFailed: "{{office}}でのインストールは完了しませんでした。"
    },
    stepsLeadOffice: "インストールでは、これらを{{office}}のすべてのエージェント向けにこの順で実行します。先に確認してください。",
    notInOffice: "{{office}}にはインストールできません：オフィスが動作しているマシン向けのインストール手順がありません。ソースのページに別の設定方法が載っている場合があります。",
    inOfficeImage: "これは{{office}}に含まれています。インストール不要で、エージェントがすぐに使えます。",
    folderLead: "インストールすると、このフォルダーがこのマシンの Claude Code のスキルフォルダーにコピーされます。",
    busyElsewhere: "別のインストールが実行中です。終わるまでお待ちください。",
    outputHeading: "出力内容",
    failed: "インストールできませんでした。",
    promptHeading: "これを任意のエージェントに貼り付け",
    promptNoDoor: "このエントリーには「インストール」ボタンがありません。このプロンプトを使えば、どのエージェントでもインストールできます。",
    promptFailed: "このプロンプトを使えば、どのエージェントでもインストールを完了できます。",
    copyPrompt: "プロンプトをコピー",
    promptCopied: "コピーしました。エージェントに貼り付けてください。",
    copyFailed: "コピーできませんでした。",
    send: {
      agent: "エージェント",
      button: "このエージェントにインストール",
      sent: "{{name}}のキューに送信しました。",
      already: "すでに{{name}}のキューにあります。",
      failed: "{{name}}のキューに届きませんでした。もう一度お試しください。",
      noAgents: "送信先のエージェントがまだいません。先に追加してください。"
    },
    uninstall: {
      heading: "アンインストール",
      button: "アンインストール",
      confirm: "もう一度押すとアンインストールします",
      armed: "まだ何も削除されていません。",
      busy: "アンインストール中…",
      skillLead: "アンインストールすると、このフォルダーがこのマシンから削除され、以降どのエージェントもこのスキルを使えなくなります。エージェントとその他の作業はそのまま残ります。",
      localLead: "アンインストールすると、このサーバーはワークスペースとすべてのエージェントでオフになります。このマシンからは何も削除されず、エージェントとその他の作業もそのまま残ります。再度インストールするとオンに戻ります。",
      bundled: "このスキルはアプリに付属しているため、削除されません。アンインストールするものはありません。",
      promptLead: "アプリからは、これがこのマシンにあるか確認できず、安全に削除する方法もありません。インストール済みの場合は、プロンプトを使ってどのエージェントでもアンインストールできます。",
      showPrompt: "アンインストール用のプロンプトを表示",
      promptFailed: "このプロンプトを使えば、どのエージェントでもアンインストールを完了できます。",
      send: "このエージェントでアンインストール",
      done: "{{name}}をアンインストールしました。",
      doneToast: "{{name}}をアンインストールしました。",
      failed: "アンインストールできませんでした。"
    },
    discretion: "{{thing}}はご自身の判断でご利用ください。信頼できるベンダーのものか確認してください。",
    thing: {
      "mcp-server": "この MCP サーバー",
      skill: "このスキル",
      "skill-pack": "このスキルパック",
      plugin: "このプラグイン",
      "subagent-set": "このサブエージェントセット",
      "hook-pack": "このフックパック",
      "status-line": "このステータスライン",
      tool: "このツール",
      agent: "このエージェントエンジン",
      app: "このアプリ"
    },
    installedEmpty: {
      title: "このマシンにはまだ何もインストールされていません",
      lead: "このマシンでエージェントが使えるスキル、MCP サーバー、プラグイン、ツールと、マーケットプレイスからインストールしたものがすべてここに表示されます。",
      s1: "「マーケットプレイス」タブを開きます。",
      s2: "バーで種類を選び、エントリーを開きます。",
      s3: "「インストール」を押してから、ここに戻ります。"
    },
    local: {
      lead: "このスキルはカタログに掲載されていません。以下はこのマシンが把握している情報です。",
      noDescription: "このスキルには説明がありません。",
      engine: "エンジン",
      where: "インストール先",
      folder: "フォルダー",
      foundIn: "検出場所",
      agents: "エージェント"
    },
    installedTab: {
      search: "インストール済みのものを検索",
      refresh: "更新",
      reading: "読み込み中",
      heading: {
        all: "このマシンにあるすべて",
        skill: "このマシンのスキル",
        mcp: "このマシンの MCP サーバー",
        plugin: "このマシンのプラグイン",
        tool: "このマシンのツール"
      },
      none: {
        all: "このマシンでは何も見つかりませんでした。",
        skill: "このマシンにはスキルが見つかりませんでした。",
        mcp: "このマシンには MCP サーバーが見つかりませんでした。",
        plugin: "このマシンにはプラグインが見つかりませんでした。",
        tool: "このマシンにはツールが見つかりませんでした。"
      },
      noMatch: "該当するインストール済みのものはありません。",
      off: "オフ",
      found: "このマシンで検出",
      skillCount: "スキル：{{count}}",
      serverCount: "サーバー：{{count}}",
      chip: {
        stdio: "ローカル実行",
        http: "Web アドレス"
      },
      foundHere: "このマシン上",
      project: "プロジェクト",
      version: "バージョン",
      pluginId: "プラグイン ID",
      marketplace: "マーケットプレイス",
      enabled: "有効",
      yes: "はい",
      no: "いいえ",
      notKnown: "不明",
      installedOn: "インストール日",
      transport: "実行形式",
      runs: {
        stdio: "このマシン上のプログラム（stdio）",
        http: "Web アドレス（http）"
      },
      agent: "エージェント",
      foundIn: "検出場所",
      command: "コマンド",
      foundAt: "検出パス",
      how: "インストール方法",
      ranHere: "アプリの「インストール」ボタン",
      pluginSkills: "このプラグインのスキル：{{count}}",
      pluginServers: "このプラグインの MCP サーバー：{{count}}",
      noneListed: "なし。",
      leadPlugin: "このプラグインはカタログに掲載されていません。以下はこのマシンが把握している情報です。",
      leadServer: "このサーバーはカタログに掲載されていません。以下は名前と検出されたファイルです。アプリはこのサーバーの設定を読み取りません。",
      leadTool: "このツールはカタログに掲載されなくなりました。以下はこのマシンが把握している情報です。",
      noDescriptionPlugin: "このプラグインには説明がありません。",
      uninstallLead: "これはこのマシンにありますが、アプリが単独で安全に削除する方法はありません。このプロンプトを使えば、どのエージェントでもアンインストールできます。"
    }
  },
  agentTemplates: {
    lead: "テンプレートは保存済みのエージェントファイルです。ダウンロードしたり、そこからエージェントを作成したり、エージェントを更新したりできます。書き込む前にすべての変更を確認できます。",
    shipped: "既製",
    search: "テンプレートを検索",
    shown: "{{shown}} / {{total}}",
    noMatch: "「{{q}}」に一致するテンプレートはありません。",
    make: "エージェントを作成",
    update: "エージェントを更新",
    download: "ダウンロード",
    noAgents: "更新できるエージェントがまだいません。",
    readFailed: "そのテンプレートを読み込めませんでした。",
    pickTitle: "どのエージェントを更新しますか？",
    pickSub: "{{name}}を使用します。「適用」を押すまで何も変わりません。",
    detail: {
      loading: "テンプレートを読み込み中…",
      empty: "このテンプレートには名前しか含まれていません。",
      role: "役割",
      goal: "目標",
      engine: "エンジン",
      model: "モデル",
      worktree: "専用ワークツリー",
      tokenLimit: "トークン上限",
      yes: "はい",
      flags: "起動フラグ",
      goodAt: "得意なこと",
      connections: "接続",
      connectionsNote: "名前のみ。キーがファイルに含まれることはありません。",
      custom: "カスタム",
      files: "ファイル：{{n}}",
      schedule: "スケジュール",
      webhook: "Webhook",
      permissionsNote: "適用する前にチェックを入れる必要があります。",
      rules: "ルール",
      notes: "メモ",
      handoff: "引き継ぎ",
      picksLoading: "カタログを読み込み中…",
      picksNote: "エージェント作成時にこれらにチェックを入れると、1通のメッセージでインストールを依頼します。"
    },
    empty: {
      title: "エージェントテンプレートはまだありません",
      lead: "このビルドには付属しておらず、保存したものもありません。どのエージェントもテンプレートとして保存できます。",
      s1: "エージェントを開きます。",
      s2: "「エクスポート」を押します。",
      s3: "「テンプレートとして保存」を押します。"
    }
  },
  confirmSheet: {
    lead: "Cloud Office とアカウントを使うには、このコンピューターの確認が必要です。ブラウザーで一度だけ行います。",
    doneWord: "確認済み",
    close: "閉じる"
  }
};
const avatars$2 = {
  picker: {
    cast: "Munder Difflin",
    yours: "あなたのアバター",
    presets: "プリセット",
    showPresets: "プリセット{{count}}件を表示",
    hidePresets: "プリセットを隠す",
    "new": "新しいアバター",
    newHint: "スプライトエディターで自分で描く",
    edit: "{{name}}を編集",
    customise: "このプリセットをカスタマイズ",
    empty: "まだありません。新しく作るか、プリセットから始めてください。",
    preset: "プリセット{{n}}"
  },
  editor: {
    title: "スプライトエディター",
    titleEdit: "アバターを編集",
    name: "名前",
    namePlaceholder: "この人の名前は？",
    preview: "カード",
    onTheFloor: "フロア上",
    skin: "肌",
    faceShape: "顔の形",
    eyes: "目",
    eyeColour: "目の色",
    brows: "眉",
    nose: "鼻",
    mouth: "口",
    lipColour: "唇の色",
    extras: "その他",
    blush: "チーク",
    glasses: "メガネ",
    facialHair: "ひげ",
    none: "なし",
    hair: "髪",
    hairColour: "髪の色",
    wardrobe: "服装",
    men: "メンズ",
    women: "レディース",
    garment: "服",
    colour: "色",
    secondColour: "サブカラー",
    tie: "ネクタイ",
    noTie: "ネクタイなし",
    trousers: "ズボン",
    hex: "Hex",
    randomise: "おまかせ",
    presets: "プリセットから始める",
    save: "アバターを保存",
    cancel: "キャンセル",
    "delete": "削除",
    deleteConfirm: "このアバターを削除しますか？使用中のエージェントは Jim に戻ります。",
    saveFailed: "アバターを保存できませんでした。もう一度お試しください。"
  }
};
const teamWindow$2 = {
  title: "チーム",
  tip: "チーム（{{hint}}）",
  unreadAria: "チームからの未読{{count}}件",
  directory: "チームメイト",
  newCount: "新着{{count}}件",
  escHint: "Esc で閉じる"
};
const ide$2 = {
  search: {
    title: "検索",
    placeholder: "このワークスペース内を検索",
    run: "検索",
    caseTitle: "大文字と小文字を区別",
    wordTitle: "単語単位",
    regexTitle: "正規表現",
    none: "一致なし",
    count: "{{files}}ファイル中{{hits}}件",
    truncated: "最初の結果のみ表示しています。残りを見るには検索を絞り込んでください。",
    working: "検索中…",
    hint: "入力するとワークスペース内のすべてのファイルを検索します。ファイル名と内容の両方が対象です。",
    nameCount: "ファイル名{{n}}件",
    sectionNames: "ファイル名",
    sectionText: "ファイル内"
  },
  status: {
    pathLabel: "ファイルパス",
    position: "行 {{line}}、列 {{col}}",
    selected: "{{n}}件選択",
    lines: "{{n}}行",
    bytesTitle: "このバッファーの UTF-8 でのサイズ",
    eolNone: "1行",
    eolMixed: "改行コード混在",
    eolMixedTitle: "このファイルでは LF と CRLF の改行コードが混在しています。",
    plainText: "プレーンテキスト",
    unsaved: "未保存",
    saving: "保存中",
    saveFailed: "保存失敗",
    onDisk: "未保存の変更なし",
    loadingFile: "ファイルを開いています…",
    save: "保存",
    branch: "ブランチ"
  },
  keys: {
    title: "キーボード",
    save: "このファイルを保存",
    newFile: "新規ファイル",
    findFile: "名前でファイルを検索",
    findText: "ファイル内のテキストを検索",
    closeIde: "IDE を閉じる",
    findInFile: "このファイル内を検索",
    replace: "このファイル内で置換",
    palette: "コマンドパレット",
    goToLine: "行へ移動",
    goToSymbol: "シンボルへ移動"
  },
  create: {
    title: "新規ファイル",
    inFolder: "{{folder}}内",
    theWorkspace: "ワークスペースのルート",
    placeholder: "name.ts または docs/name.md",
    willCreate: "{{path}}を作成します",
    willMakeFolders: "先にこれらのフォルダーを作成します：{{folders}}",
    confirm: "作成",
    creating: "作成中…",
    aimHere: "新しいファイルをこのフォルダーに作成",
    badEmpty: "名前を入力してください。",
    badAbsolute: "名前はワークスペースからの相対パスです。先頭のスラッシュを外してください。",
    badTraversal: "名前の中のフォルダー部分を . や .. にすることはできません",
    badFolderNotFile: "それはフォルダー名です。スラッシュの後にファイル名を追加してください。",
    badNullByte: "その名前にはファイル名に使えない文字が含まれています。",
    badTooLong: "その名前は長すぎます。",
    badSpacePadded: "名前の先頭や末尾にスペースは使えません。",
    noteNoExtension: "拡張子がないため、プレーンテキストとして開きます。",
    noteNested: "スラッシュでフォルダーが作成されます。",
    noteHidden: "ドットで始まるため、デフォルトではツリーに表示されません。",
    errExists: "{{folder}}には同じ名前のものがすでにあります。",
    errNoParent: "フォルダー{{folder}}はまだ存在しません。",
    errPermission: "{{folder}}への書き込み権限がありません。",
    errReadOnly: "{{folder}}は読み取り専用のファイルシステム上にあります。",
    errOutsideRoot: "そのパスはワークスペースの外を指しているため、拒否されました。",
    errNameRefused: "ファイルシステムがその名前を拒否しました。",
    errNoSpace: "ディスクの空き容量がありません。"
  },
  find: {
    names: "名前",
    text: "テキスト",
    namesTitle: "ファイルを検索",
    placeholder: "ファイル名の一部を入力",
    reindex: "ファイル一覧を再読み込み",
    indexing: "ファイル一覧を読み込み中…",
    indexed: "{{n}}ファイル",
    none: "一致するファイルなし",
    count: "{{n}}件一致",
    indexTruncated: "ファイル一覧は{{n}}ファイルで打ち切られたため、それ以降の一致は表示されません。",
    listTruncated: "{{total}}件中{{shown}}件を表示。さらに入力すると絞り込めます。"
  },
  md: {
    outline: "アウトライン",
    outlineToggle: "見出しのアウトラインを表示",
    noHeadings: "このドキュメントには見出しがないため、移動先がありません。# で始まる行が見出しになります。",
    untitledHeading: "（空の見出し）",
    words: "{{n}}語",
    readingTime: "約{{n}}分で読めます",
    tasks: "{{total}}件中{{done}}件のタスクが完了"
  },
  frame: {
    home: "ホーム",
    close: "閉じる",
    collapseAll: "すべてのフォルダーを折りたたむ",
    resize: "ドラッグしてサイドバーのサイズを変更",
    openFile: "ファイルを開く",
    homeSubtitle: "{{folder}}（{{branch}}）· {{count}}件変更",
    changedCount: "{{count}}件変更"
  },
  tabs: {
    closeOthers: "他を閉じる",
    closeRight: "右側を閉じる",
    duplicate: "タブを複製",
    reveal: "エクスプローラーで表示",
    newHome: "新しいタブ",
    menu: "タブの操作"
  },
  side: {
    explorer: "エクスプローラー",
    search: "検索",
    git: "ソース",
    explorerTitle: "エクスプローラー",
    searchTitle: "ファイル内を検索",
    gitTitle: "ソース管理"
  },
  git: {
    changes: "変更",
    history: "履歴",
    compare: "比較",
    changesHint: "ファイルをクリックすると HEAD との差分を表示します。「履歴」と「比較」も同様に REV タブを開きます。"
  },
  quick: {
    placeholder: "このワークスペースのファイルやテキストを検索",
    files: "ファイル",
    inFiles: "ファイル内",
    commands: "コマンド",
    showAll: "「検索」タブで{{n}}件をすべて表示",
    none: "{{query}}に一致するものはありません"
  },
  home: {
    newFileHint: "このフォルダー内",
    openFile: "ファイルを開く",
    openFileHint: "名前で検索",
    findInFiles: "コード内を検索",
    findInFilesHint: "すべての行、すべてのファイル",
    recent: "最近",
    changed: "変更あり",
    recentEmpty: "まだ何も開いていません。"
  }
};
const responseStyle$2 = {
  title: "応答スタイル",
  desc: "すべてのエージェントが応答時に従う指示です。6つのエンジンすべてに適用されます。",
  label: "スタイルの指示",
  counter: "{{used}} / {{max}} 文字",
  atCap: "上限に達しました。追加するには指示を短くしてください。",
  save: "スタイルを保存",
  saved: "スタイルを保存しました。",
  couldNotSave: "保存できませんでした。もう一度お試しください。",
  reset: "デフォルトに戻す",
  usingDefault: "デフォルトの指示を使用中です。",
  edited: "編集済みです。",
  claudeStyleLabel: "Claude Code の出力スタイル",
  claudeStyleDesc: "Claude Code には独自の出力スタイル設定があります。ここで起動したエージェントは、トークンを節約できる Concise を使います。その他のエンジンには、代わりに上の指示が渡されます。",
  claudeStyleOff: "オフ（Claude Code のデフォルト）",
  claudeStyleApplies: "エージェントの次回起動または再起動時に適用されます。",
  reach: "Claude、Codex、Gemini、Grok は次のターンから反映します。Cursor と Copilot は、アプリが次に送るメッセージから反映します。"
};
const newFloor$2 = {
  title: "新しいフロア：どこから始めますか？",
  blurb: "フロアは、専用のウィンドウとプロセスで動く1つのハイブです。ハイブを含むフォルダーを選ぶか、新しいフォルダーを選ぶとアプリがその中に新しいハイブを作成します。このウィンドウのハイブはここに残ります。別のフロアで開いているハイブを二重に開くことはできません。",
  remembered: "記憶済み",
  free: "フロアとして開く",
  openHere: "このフロアで開いています",
  openElsewhere: "別のフロアで開いています（pid {{pid}}）",
  missing: "フォルダーがありません",
  opening: "開いています…",
  openExisting: "既存のフォルダーを開く…",
  createNew: "新しいフォルダーを作成…",
  errCurrent: "そのフォルダーは、このフロアですでに開いているハイブです。",
  errHeld: "そのフォルダーは別のフロアで開いています（pid {{pid}}）。先にそのフロアを閉じるか、別のフォルダーを選んでください。",
  errSameData: "このフロアのデータフォルダーを別のフロアで使うことはできません。",
  errInvalid: "このアプリで開けるフォルダーではありません。",
  errMkdir: "フォルダーを作成できませんでした：{{detail}}",
  errNoSpawner: "ハイブを専用のフロアで開く機能は、このビルドにはまだありません。選択画面とロックは実装済みで、フロアごとのプロセスは次に追加されます。",
  errSpawn: "新しいフロアを起動できませんでした：{{detail}}"
};
const integrationActivity$2 = {
  slackIn: "{{where}}で{{who}}からのメッセージ",
  slackInDm: "{{who}}からのダイレクトメッセージ",
  slackInAnon: "{{where}}でメッセージを受信しました",
  slackOut: "{{where}}に返信を投稿しました",
  slackOutFailed: "{{where}}への返信を投稿できませんでした（{{error}}）",
  slackStartedPolling: "Slack を開始しました。新しいメッセージを定期的に確認します",
  slackStartedSocket: "Slack をリアルタイム接続で開始しました",
  slackStartedWebhook: "Slack を開始しました。公開リンクでイベントを受け付けます",
  slackFailed: "Slack を開始できませんでした（{{error}}）",
  slackRefused: "Slack は開始されませんでした：{{error}}",
  slackStopped: "Slack を停止しました",
  slackTempNotQueued: "臨時エージェントが Slack のメッセージを受け取れなかったため、{{godName}}が受け取りました",
  slackConnected: "リアルタイム接続を開きました",
  slackDisconnected: "リアルタイム接続が切れました。再接続しています",
  slackRateLimited: "Slack からペースを落とすよう求められたため、確認の間隔を広げています",
  slackNote: "Slack：{{detail}}",
  slackSetByAgent: "{{agent}}が Slack の設定を変更しました",
  agentChangeFailed: "{{agent}}が求めた変更は行われませんでした",
  webhookIn: "呼び出しを受信し、{{agent}}に渡しました",
  webhookInTemp: "呼び出しを受信し、臨時エージェントが対応しました",
  webhookHeld: "呼び出しを受信しました。承認待ちです",
  webhookApproved: "保留中の呼び出しを承認し、{{agent}}に渡しました",
  webhookApprovedTemp: "保留中の呼び出しを承認し、臨時エージェントが対応しました",
  webhookDeclined: "保留中の呼び出しを拒否しました",
  webhookDone: "呼び出し元への応答の準備ができました",
  webhookRefusedAuth: "呼び出しを拒否しました：シークレットまたは署名が一致しません",
  webhookRefusedBody: "呼び出しを拒否しました：本文がこの Webhook に合いません",
  webhookRefusedSize: "呼び出しを拒否しました：サイズが大きすぎます",
  webhookRefusedRate: "呼び出しを拒否しました：1分あたりの呼び出しが多すぎます",
  webhookError: "呼び出しにステータス{{status}}で応答しました",
  webhookAddedByAgent: "{{agent}}がこの Webhook を設定しました",
  webhookEditedByAgent: "{{agent}}がこの Webhook を変更しました",
  webhookSecretRotatedByAgent: "{{agent}}がこの Webhook に新しいシークレットを設定しました",
  webhookRemovedByAgent: "{{agent}}がこの Webhook を削除しました",
  connCall: "{{agent}}が{{method}}呼び出しを行い、{{status}}が返されました",
  connCallFailed: "{{agent}}が{{method}}呼び出しを行い、サービスから{{status}}が返されました",
  connUnreachable: "{{agent}}が{{method}}呼び出しを行いましたが、サービスに接続できませんでした",
  connDenied: "{{agent}}は拒否されました：この接続はオフか、このエージェントに開放されていません",
  connNoKey: "{{agent}}は使用できませんでした：この接続にはキーが保存されていません",
  connBadRequest: "{{agent}}の{{method}}呼び出しは、オフィスが中継を拒否しました",
  connCallCut: "{{agent}}の{{method}}呼び出しは、応答が完了する前に終了しました",
  connTestOk: "テスト成功：サービスから{{status}}が返されました",
  connTestFailed: "テスト失敗：サービスから{{status}}が返されました",
  connTestUnreachable: "テスト失敗：サービスに接続できませんでした",
  secretRead: "{{agent}}が読み取りました",
  secretMissing: "{{agent}}が要求しましたが、この名前では何も保存されていません"
};
const quitWarning$2 = {
  title: "今すぐ終了しますか？",
  runningOne: "エージェント1人が実行中",
  runningMany: "エージェント{{count}}人が実行中",
  killBody: "「すべて強制終了して終了」を選ぶと、実行中のエージェントセッションがすべて即座に終了します。エージェントがメモリに保持していた未保存の内容は失われます。",
  killKeeps: "保存済みのものはすべて残ります：タスク、メモリ、ファイル、ディスク上の会話記録。その後アプリが閉じます。",
  keep: "実行を続ける",
  killAll: "すべて強制終了して終了",
  killing: "強制終了中..."
};
const paywall$2 = {
  v2: {
    title: {
      sidebar: "エージェントを<m>ひと月ずっと</m>働かせる",
      limit: "エージェントが今月の<m>無料枠</m>に達しました",
      firstrun: "エージェントを<m>会社のように</m>動かす",
      ended: "おかえりなさい。オフィスが<m>待っていました</m>",
      rent: "<m>Cloud Office</m> を借りる"
    },
    sub: {
      sidebar: "無料 Pro は月のトークン上限で止まります。PRO にはトークンの上限がありません。",
      limit: "PRO にすれば、すぐに仕事に戻れます。無料 Pro は{{date}}に戻ります。",
      limitNoDate: "PRO にすれば、すぐに仕事に戻れます。",
      firstrun: "オフィスの準備ができました。プランを選ぶか、無料で始めましょう。",
      ended: "PRO ライセンスが終了しました。エージェントとファイルはこのコンピューターに残っています。",
      rent: "どちらのプランにも、あなたの Pro のすべてが含まれます。"
    },
    ctx: {
      free: "無料 Pro",
      resets: "リセット：{{when}}",
      resetsOn: "{{date}}にリセット",
      backOn: "{{date}}に再開",
      ready: "オフィスの準備ができました",
      ended: "PRO ライセンスは{{date}}に終了",
      endedNoDate: "PRO ライセンスは終了しました",
      yours: "あなたのプラン：Pro"
    },
    bill: {
      yearly: "年払い",
      save: "2か月分無料",
      billedYearly: "年払いで {{price}}",
      billedYearlySeat: "1席あたり年払いで {{price}}"
    },
    pro: {
      pick: "おすすめ",
      why: "エージェントが月中ずっと働けます。トークン上限なし。",
      c1: "仕事を振り分けるオーケストレーター",
      c2: "スケジュールやWebhookで動く自動化",
      c3: "意味で検索できる共有メモリー",
      c4: "どのアプリからでもキャプチャ、録音、音声入力",
      moreT: "Pro に含まれるもの",
      c5: "1万以上のツール、API、MCP と連携",
      c5d: "エージェントは、いつも使っているアプリやサービスの中で、その API と MCP サーバーを通じて働きます。",
      launch: "発売記念価格"
    },
    cloud: {
      all: "Proのすべて",
      grow: "最大 vCPU {{cpu}}、メモリ {{mem}} GB、ディスク {{disk}} GB まで拡張できます。",
      on: "常時稼働",
      still: "稼働中",
      why: "あなたのオフィスを私たちのコンピューターで、昼も夜も。",
      c1: "Pro のすべて、トークン上限なし",
      c2: "コンピューターが眠っている間もエージェントが働く",
      c3: "vCPU {{cpu}}、メモリー {{mem}} GB、ディスク {{disk}} GB",
      moreT: "Max に含まれるもの",
      moreI: "Pro のすべてに加えて、あなた専用の Cloud Office。",
      m1d: "オフィスは私たちのマシンで動くので、コンピューターが眠っている間もエージェントは働き続けます。",
      m2: "マシン",
      m2d: "vCPU {{cpu}}、メモリー {{mem}} GB、ディスク {{disk}} GB。",
      m3: "拡張の余地",
      c4: "クラウド上の専用オーケストレーター",
      m4: "専用のオーケストレーター",
      m4d: "このコンピューターと同じように、1つのエージェントがそこで仕事を振り分けます。",
      os: "Linux（{{os}}）",
      m6: "オペレーティングシステム",
      agents: "マシンに収まるだけのエージェントが24時間働きます",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "エージェントごとの料金なし",
      f3: "任意のサイズのチーム用サンドボックス",
      you: "あなたのオフィス",
      their: "{{name}}のオフィス",
      p1: "料金ページ、お願いできる？",
      p2: "完了：料金ページ",
      why: "チームのオフィスが、一緒に働く。",
      c1: "すべての席に Pro",
      c2: "チームのエージェントがファイルと仕事を受け渡す",
      c3: "チーム全体に管理者ひとり",
      moreT: "Teams に含まれるもの",
      m1d: "メンバー全員が Pro のすべての機能を使えます。",
      m2: "一緒に働くエージェント",
      m2d: "チームのエージェントが互いに話し、ファイルと仕事を受け渡します。マシン間は暗号化されます。",
      m3: "管理者ひとり",
      m4: "招待で席を追加",
      m4d: "メンバーは管理者からの招待コードで参加します。",
      m5d: "支払いは席の数だけ。エージェントの数ではありません。",
      cloudAddon: "Cloud Office アドオン",
      cloudMachine: "ずっと動き続けるコンピューター、vCPU 2、メモリ 4 GB、ディスク 100 GB",
      cloudAgents: "チームのエージェントを24時間稼働させます",
      cloudOnTop: "Teams のシート料金に追加"
    },
    cta: {
      cloud: "Max を入手",
      cloudUpgrade: "Max にアップグレード"
    },
    free: {
      stay: "無料のまま使う",
      back: "{{date}}に再開",
      cap: "毎月 {{tokens}} トークンまで、Proの機能を使えます。",
      topupName: "チャージ",
      topupLine: "{{price}}（1回のみ）：{{tokens}} トークン、使用量をリセット、サブスクリプションなし。",
      topupBuy: "1回購入"
    },
    pay: {
      note: "各ボタンを押すと、そのプランを選んだ状態で当社サイトがブラウザで開きます。お支払いはそこで Stripe 決済で行います。価格は税抜きです。該当する場合は税金が加算されます。"
    },
    link: {
      invite: "招待コードを持っている"
    },
    proof: {
      ghWhat: "今日のリポジトリ",
      phWhat: "今日のプロダクト"
    },
    more: {
      link: "詳しく",
      aria: "{{plan}} の詳細"
    }
  },
  title: "エージェントを会社のように動かす",
  haveKey: "ライセンスキーを持っています",
  buy: "PRO を購入",
  skip: "無料版で続ける",
  fine: "一度に1台のマシンで使えます。ブラウザーで購入ページが開きます。",
  newChip: "{{version}}の新機能",
  newShort: "新機能",
  offer: {
    ends: "{{date}}まで"
  },
  price: {
    monthly: "月額{{amount}}",
    anchor: "{{list}} リリース記念価格 {{offer}}（365日間）",
    was: "通常 {{amount}}（365日間）",
    listOnly: "年額{{amount}}",
    monthlyTerm: "または月ごとに{{amount}}",
    region: "お住まいの国の価格",
    regionAnchor: "{{list}} {{offer}}（365日間）",
    parity: "*{{country}}の購買力平価に合わせて調整した価格です。"
  },
  why: {
    local: "自分のマシンで動作",
    switchBack: "いつでも元に戻せる",
    updates: "アップデート込み"
  },
  road: {
    title: "今後の予定",
    today: "現在の PRO",
    sandboxes: "サンドボックス",
    next: "次",
    browser: "ブラウザー操作",
    brain: "Team Brain（Teams）",
    mobile: "モバイルアプリ",
    computer: "コンピューター操作"
  },
  tour: {
    agents: {
      name: "エージェント",
      desc: "すべてのエージェントの作業を1枚のカードで確認できます。"
    },
    orchestrator: {
      name: "オーケストレーター",
      desc: "1人のエージェントが、支出上限の範囲で作業を振り分けます。"
    },
    tasks: {
      name: "タスク",
      desc: "すべての仕事が担当者付きのカードになります。"
    },
    inbox: {
      name: "受信箱",
      desc: "自分が必要なものにだけ回答します。"
    },
    automations: {
      name: "オートメーション",
      desc: "スケジュールや Webhook で作業が実行されます。"
    },
    memory: {
      name: "メモリ",
      desc: "フロアが知っていることを質問すると、意味で検索します。"
    },
    rooms: {
      name: "エージェントルーム",
      desc: "エージェントとそのライブターミナルを並べて表示します。"
    },
    capabilities: {
      name: "機能",
      desc: "役割ごとのスキルと MCP サーバーのセットをワンクリックで。"
    },
    temps: {
      name: "臨時エージェント",
      desc: "1つの仕事のためにエージェントを雇い、終われば去ります。"
    }
  },
  rent: "Cloud Office を借りる",
  alreadyPaid: "支払い済みですか？もう一度サインイン",
  recoverLead: "支払いに使用したアカウントでサインインし、このインストールで PRO を有効にしてください。",
  upgradeReturnTitle: "新しいプランを確認",
  upgradeReturnLead: "新しいプランを確認するには、もう一度サインインを選択してください。"
};
const skillInstall$2 = {
  refused: {
    "too-many-files": "このスキルは、インストーラーが取得できる{{files}}ファイルを超えています。",
    "too-large": "このスキルは、インストーラーが取得できる{{mb}} MB を超えています。",
    "file-too-large": "{{name}}は{{fileMb}} MB ですが、このインストーラーが取得できるファイルは{{mb}} MB までです。",
    "too-deep": "このスキルのフォルダーは、インストーラーがたどれる{{levels}}階層より深くなっています。"
  }
};
const terminal$2 = {
  starting: "{{name}} のセッションを開始しています…",
  pathLinkFailed: "このリンクを開けませんでした。パスが利用できないか、別のコンピューター上にある可能性があります。",
  cliMissing: {
    title: "{{label}}はこのコンピューターにインストールされていません。",
    customTitle: "コマンド{{bin}}がこのコンピューターに見つかりませんでした。",
    npmWhat: "「インストール」を押すと、下のターミナルでこれを実行します。完了したらサインインして、エージェントを起動します。",
    nodeWhat: "このコンピューターには Node.js がありません。「インストール」を押すと、まず nodejs.org から Node.js {{version}} を入れて（チェックサム確認済み）、その後これを実行します。完了したらサインインして、エージェントを起動します。",
    nativeWhat: "「インストール」を押すと{{label}}独自のインストーラーを実行します。Node.js は不要です。完了したらサインインして、エージェントを起動します。",
    manualNodeWhat: "このコンピューターには Node.js がなく、アプリから実行できるインストーラーもありません。nodejs.org から Node.js をインストールし、下の行をターミナルで実行してから「再確認」を押してください。",
    manualWhat: "アプリには{{label}}のインストーラーがありません。ドキュメントの手順でインストールしてから「再確認」を押してください。",
    customWhat: "エージェントの設定でコマンドを確認し、必要なものをインストールしてから「再確認」を押してください。",
    failed: "インストールはコード{{code}}で終了しました。最後の出力：",
    refused: "何も実行されませんでした：{{error}}。",
    install: "インストール",
    retry: "もう一度試す",
    check: "再確認",
    working: "処理中…",
    docs: "ドキュメントを開く"
  },
  cliLogin: {
    title: "サインインして続行",
    titleKey: "このエンジンには API キーが必要です",
    deviceWhat: "リンクを開いてサインインし、ページにこのコードを入力してください。サイトで承認されると、エージェントがここで自動的に起動します。",
    browserWhat: "リンクを開いてサインインしてください。サイトで承認されると、エージェントがここで自動的に起動します。",
    pasteWhat: "リンクを開いてサインインしてください。サイトにコードが表示されるので、下に貼り付けるとエージェントがここで続行します。",
    keyWhat: "下にキーを貼り付けてください。キーはこのアプリのキーストアにのみ保存され、エージェントの起動時にエンジンに渡されます。保存後にエージェントを再起動してください。",
    openLink: "リンクを開く",
    copy: "コピー",
    copied: "コードをコピーしました",
    paste: "続行",
    pastePlaceholder: "ページのコードを貼り付け",
    keyPlaceholder: "API キーを貼り付け",
    saveKey: "キーを保存",
    keySaved: "キーを保存しました。使用するにはエージェントを再起動してください。",
    useTerminal: "代わりにターミナルを使う",
    refused: "何も実行されませんでした：{{error}}。",
    signedIn: "サインインしました。エージェントが実行中です。",
    copyLink: "リンクをコピー",
    linkCopied: "リンクをコピーしました",
    linkFromTerminal: "このリンクはアプリではなくターミナルから出力されたものです。心当たりがある場合のみ開いてください。",
    deviceWhatSetup: "リンクを開いてサインインし、ページにこのコードを入力してください。サイトで承認されたら、下の「セットアップ完了、エージェントを起動」を押してください。",
    browserWhatSetup: "リンクを開いてサインインしてください。サイトで承認されたら、下の「セットアップ完了、エージェントを起動」を押してください。"
  },
  cliSetup: {
    installingTitle: "{{label}}をインストール中",
    installingBody: "「ターミナル」タブで進行状況を確認できます。送信はエージェントが起動するまで待機します。",
    signinTitle: "サインインが必要です",
    signinBody: "「ターミナル」タブで{{command}}を実行中です。そこでサインインしてから、エージェントを起動してください。",
    signinBodyFirstRun: "{{label}}をインストールしました。初回起動時に「ターミナル」タブでサインインを求められます。",
    start: "セットアップ完了、エージェントを起動",
    starting: "起動中…",
    startFailed: "起動できませんでした：{{error}}",
    showTerminal: "ターミナルを表示",
    holdMissing: "先に CLI をインストールしてください",
    holdInstalling: "インストールの完了を待っています",
    holdSignin: "エージェントの起動を待っています",
    signedIn: "サインイン済み",
    signinWaiting: "サインインが完了すると起動できるようになります。",
    signinDoneTitle: "サインイン済み",
    signinDoneBody: "サインインが完了しました。準備ができたら{{label}}を起動してください。",
    signinFailedTitle: "サインインが完了しませんでした",
    signinFailedBody: "サインインが完了する前に{{command}}が終了しました。もう一度実行するか、エージェントを起動してそこでサインインしてください。",
    retryLogin: "もう一度サインイン",
    startAnyway: "このまま起動",
    manual: "手動でセットアップ",
    manualTitle: "{{label}}を手動でセットアップ",
    manualInstallBody: "「ターミナル」タブで、このエージェントの設定を使って{{command}}を実行します。終了したら、そこで CLI を実行してサインインしてください。",
    manualSigninBody: "「ターミナル」タブで、このエージェントの設定を使って{{command}}を実行します。その中でサインインしてください。",
    manualThen: "そのターミナルでエージェントが動作したら、「セットアップ完了、エージェントを起動」をクリックしてください。",
    exitTitle: "{{label}}が起動直後に終了しました",
    exitBody: "通常はサインインしていないことが原因です。「サインイン」を押すと「ターミナル」タブで{{command}}を実行します。",
    exitBodySaid: "出力：{{line}}。「サインイン」を押すと「ターミナル」タブで{{command}}を実行します。",
    exitBodyNoLogin: "通常は{{label}}にサインインしていないことが原因です。手動でセットアップしてから、エージェントを起動してください。",
    signin: "サインイン"
  }
};
const keys$2 = {
  check: {
    title: {
      integrations: "連携を確認",
      keys: "エージェントに渡すキーを確認",
      both: "連携とキーを確認",
      lost: "これらのキーを再設定"
    },
    intro: "Munder Difflin は、各連携のキーを保存時のアドレスに結び付けて管理するようになりました。以下の各連携は、表示されたアドレスにキーを送信します。各アドレスが自分で設定したものか確認してください。",
    sendsTo: "キーの送信先",
    keep: "正しい",
    off: "オフにする",
    kept: {
      chip: "維持",
      line: "このアドレスは正しいと確認済みです。"
    },
    willOff: {
      chip: "オフになります",
      line: "「完了」を押すと、{{name}}はオフになり、キーは削除されます。再び使うには、「設定」→「連携」でキーを再設定してください。"
    },
    change: "変更",
    left: {
      one: "未回答が1件あります。回答するまではオフのままです。",
      many: "未回答が{{n}}件あります。回答するまではオフのままです。",
      both: "未回答が{{n}}件あります：{{integrations}}と{{keys}}。回答するまではオフのままです。"
    },
    count: {
      integration: {
        one: "連携1件",
        many: "連携{{n}}件"
      },
      key: {
        one: "キー1件",
        many: "キー{{n}}件"
      }
    },
    groups: {
      integrations: "連携",
      keys: "エージェントに渡すキー",
      lost: "引き継げませんでした：再設定してください"
    },
    agents: {
      note: "これらのキーは、各エージェントの起動時に渡されます。それぞれがそのために設定したキーか確認してください。回答するまで、どのエージェントにも渡されません。",
      chars: "{{n}}文字",
      kept: "このキーは正しいと確認済みです。エージェントの起動時に渡されます。",
      willOff: "「完了」を押すと、このキーは削除され、エージェントの起動時に渡されなくなります。再び使うには、「設定」→「キーとシークレット」で再設定してください。"
    },
    lost: {
      text: "アップデートでこれらのキーを引き継げなかったため、現在は設定されていません。アプリが読み取れないキーや、改行を含むキーなど、アプリが受け付けなくなった形式のキーは引き継がれません。「設定」でそれぞれ再入力してください。",
      button: "設定を開く"
    },
    noCheck: {
      title: "保存済みのキーの一部を確認できませんでした",
      unknown: {
        word: "一部のキーは使用されていません。",
        text: "アップデート前に保存したキーを確認できなかったため、現在は使用されていません。Munder Difflin は次回起動時に再確認します。「設定」でキーを再入力することもできます。"
      },
      known: {
        word: {
          one: "1件のキーが使用されていません。",
          many: "{{n}}件のキーが使用されていません。"
        },
        text: {
          one: "アップデートでこのキーを確認できなかったため、現在は使用されていません。Munder Difflin は次回起動時に再確認します。「設定」でキーを再入力することもできます。",
          many: "アップデートでこれらのキーを確認できなかったため、現在は使用されていません。Munder Difflin は次回起動時に再確認します。「設定」でキーを再入力することもできます。"
        }
      },
      where: "「設定」で入力してください：連携のキーは「連携」、エージェントに渡すキーは「キーとシークレット」で入力します。",
      more: "ほか{{n}}件",
      button: "設定を開く"
    },
    saved: {
      word: "保存しました。",
      one: "1件のキーを維持しました。エージェントの起動時に渡されます。",
      many: "{{n}}件のキーを維持しました。エージェントの起動時に渡されます。"
    },
    running: {
      word: "{{names}}を再起動してください。",
      one: "{{names}}は実行中のため、まだキーを受け取っていません。エージェントは起動時にのみキーを受け取るので、その行から再起動してください。",
      many: "{{names}}は実行中のため、まだキーを受け取っていません。エージェントは起動時にのみキーを受け取るので、それぞれの行から再起動してください。",
      more: "ほか{{n}}人",
      close: "閉じる"
    },
    done: "完了",
    saving: "保存中",
    notSaved: {
      word: "保存されませんでした。",
      text: "回答は保存されず、何も変更されていません。もう一度お試しください。"
    },
    later: {
      both: "{{n}}件の連携またはキーがオフになっています。",
      integration: {
        one: "1件の連携がオフになっています。",
        many: "{{n}}件の連携がオフになっています。"
      },
      key: {
        one: "1件のキーがオフになっています。",
        many: "{{n}}件のキーがオフになっています。"
      },
      lost: {
        one: "1件のキーを再入力する必要があります。",
        many: "{{n}}件のキーを再入力する必要があります。",
        rest: "アップデートで引き継げませんでした。"
      },
      unchecked: {
        one: "保存済みのキー1件が使用されていません。",
        many: "保存済みのキー{{n}}件が使用されていません。",
        unknown: "保存済みのキーの一部が使用されていません。",
        rest: "確認できませんでした。ここか「連携」で再入力してください。",
        button: "表示",
        buttonJoined: "キーを表示"
      },
      rest: "まだ確認していません。",
      button: "今すぐ確認"
    }
  }
};
const projectIde$2 = {
  title: "このプロジェクトのエージェント",
  refresh: "再読み込み",
  backToProject: "プロジェクトに戻る",
  uncommitted: "未コミットのファイル：{{count}}",
  unmerged: "{{base}}にないコミット：{{count}}",
  unknown: "Git でこのフォルダーの内容を判別できませんでした。",
  working: "作業中",
  idle: "待機中",
  temp: "臨時",
  openFiles: "ファイルを開く",
  showing: "ファイルを表示中",
  compare: "比較",
  comparing: "比較中",
  changedSince: "{{base}}からの変更",
  nothingSince: "{{base}}から変更はありません。",
  notCommitted: "未コミット",
  compareLabel: "{{base}}以降の{{name}}",
  noBase: "このフォルダーには比較できるブランチがありません。",
  noAgents: "このプロジェクトで作業しているエージェントはまだいません。",
  noGit: "このフォルダーには git がないため、ブランチも比較もありません。",
  askGit: "{{name}}に git のセットアップを依頼",
  askedGit: "{{name}}に git のセットアップを依頼しました。",
  askGitText: "{{path}}に git をセットアップしてください。そこで作業するエージェントがそれぞれブランチを持てるようにするためです。それ以外は何も変更しないでください。",
  worksIn: "{{folder}}で作業中",
  wholeFolder: "フォルダー全体で作業中",
  openBlocked: "先にここでの変更を保存または破棄してから、{{name}}をもう一度開いてください。",
  cloudNotSaved: "未保存",
  cloudSaving: "{{office}}に保存中",
  cloudSaved: "{{time}}に{{office}}に保存しました",
  cloudNotSent: "未送信",
  cloudToPick_one: "未保存：選択が必要な箇所が1か所あります",
  cloudToPick_other: "未保存：選択が必要な箇所が{{count}}か所あります",
  cloudAsleep: "{{office}}はスリープ中です。起動するとファイルが再び表示されます。",
  cloudWake: "起動",
  cloudWaking: "起動中",
  cloudAway: "{{time}}に{{office}}から応答がありませんでした。開いている内容は画面に残ります。",
  cloudTryAgain: "もう一度試す",
  cloudKept: "変更はこのウィンドウ内にのみ保持され、このコンピューターのディスクには保存されません。{{office}}が応答したときに、双方の変更を同じように確認したうえで送信されます。",
  cloudAlso: "{{name}}もこのファイルを変更しています。",
  cloudAlsoSomeone: "エージェントもこのファイルを変更しています。",
  cloudPickHelp: "片方だけが変更した部分はそのまま残ります。双方が同じ行を変更した箇所は、どちらを残すか選んでください。すべての箇所を選ぶまで何も保存されません。",
  cloudSameLines_one: "双方で一致した1行を保持",
  cloudSameLines_other: "双方で一致した{{count}}行を保持",
  cloudYours: "あなたの変更",
  cloudTheirs: "{{name}}の変更",
  cloudTheirsSomeone: "エージェントの変更",
  cloudUseYours: "自分の変更を使う",
  cloudUseTheirs: "{{name}}の変更を使う",
  cloudUseTheirsSomeone: "エージェントの変更を使う",
  cloudHeldBig: "大きなファイルは、指示するまで取得されません。ここで開くとメモリに読み込まれるだけで、このコンピューターには何も保存されません。",
  cloudHeldTooBig: "このファイルは 2 MB を超えているため、ここでは開けません。このコンピューターにコピーを保存できます（事前に確認があります）。",
  cloudHeldBinary: "このファイルはテキストではないため、ここでは開けません。このコンピューターにコピーを保存できます（事前に確認があります）。",
  cloudOpenHere: "ここで開く",
  cloudSaveCopy: "このコンピューターにコピーを保存",
  cloudNoType: "種類なし"
};
const nps$2 = {
  question: "Munder Difflin を友人や同僚に勧める可能性はどのくらいですか？",
  low: "低い",
  high: "とても高い",
  close: "閉じる",
  thanks: "ありがとうございます。"
};
const usageNotice$2 = {
  title: "数えているもの",
  text: "エージェントが使うトークンと、クラッシュやどの機能が使われたかといった匿名のアプリイベントを数えます。プロジェクト、メッセージ、エージェントの作業内容は一切含みません。",
  "continue": "続ける",
  policy: "プライバシーポリシー",
  telemetryOff: "トークンの計測がオフになっているため停止しました。~/.claude/settings.json の env ブロックと、起動するコマンドから CLAUDE_CODE_ENABLE_TELEMETRY と OTEL_ の設定をすべて削除してから、もう一度起動してください。組織が Claude Code の設定を管理している場合は、管理者に確認してください。",
  engineNotCounted: "無料プランでは、このエンジンはまだ起動できません。アプリがトークンを計測できないためです。Claude、Codex、Antigravity、Grok、Qwen、Crush は使えます。Pro または Max ではすべてのエンジンが使えます。"
};
const whatsNewDrop$2 = {
  kicker: "新機能",
  close: "閉じる",
  done: "わかりました",
  star: {
    text: "GitHub でスターをひとつもらえたら、それだけで最高の一日になります :)",
    button: "GitHub でスターする"
  },
  v058: {
    title: "あなたのオフィスが、<m>クラウドに</m>。",
    lead: "{{version}} で押さえておきたい6つのこと。",
    cloud: {
      title: "Cloud Office",
      tag: "Max と Teams",
      body: "クラウド上の専用マシンで動くオフィス。パソコンを閉じても、エージェントは働き続けます。"
    },
    themes: {
      title: "6つの新しいシミュレーション",
      body: "エージェントはその中で暮らし、働きます。「シミュレーション」から選べます。"
    },
    custom: {
      title: "カスタムシミュレーション",
      body: "エージェントに自分だけのものを作ってもらいましょう。世界をひとつのメッセージで伝え、できたら「シミュレーション」から選びます。"
    },
    integrations: {
      title: "連携",
      body: "エージェントは Gmail、Google カレンダー、ドライブなど、1万以上のツール、API、MCP を使えます。パスワードを見ることはありません。"
    },
    languages: {
      title: "11の言語",
      body: "設定の一般から切り替えられます。"
    },
    pro: {
      title: "Pro は月2億トークンまで無料",
      body: "Free、Pro、Max、Teams。設定の請求で比べられます。"
    }
  }
};
const ja = {
  common: common$2,
  commandBar: commandBar$2,
  blockedBanner: blockedBanner$2,
  costHud: costHud$2,
  badge: badge$2,
  agentControl: agentControl$2,
  agentCard: agentCard$2,
  askMe: askMe$2,
  agentMenu: agentMenu$2,
  agentRow: agentRow$2,
  agentStrip: agentStrip$2,
  sidebar: sidebar$2,
  toolWaterfall: toolWaterfall$2,
  agentDetail: agentDetail$2,
  settingsHero: settingsHero$2,
  rail: rail$2,
  org: org$2,
  officeTheme: officeTheme$2,
  settings: settings$2,
  commandCenter: commandCenter$2,
  addAgent: addAgent$2,
  onboarding: onboarding$2,
  office: office$2,
  stationFloor: stationFloor$2,
  error: error$2,
  recovery: recovery$2,
  looks: looks$2,
  projectTheme: projectTheme$2,
  integrity: integrity$2,
  graphics: graphics$2,
  codexLayer: codexLayer$2,
  history: history$2,
  where: where$2,
  setupPanel: setupPanel$2,
  aiEngines: aiEngines$2,
  devicePicker: devicePicker$2,
  realtimeToggle: realtimeToggle$2,
  updatesSection: updatesSection$2,
  triggersTab: triggersTab$2,
  contextSection: contextSection$2,
  schedulesSection: schedulesSection$2,
  webhooksSection: webhooksSection$2,
  triggersUi: triggersUi$2,
  triggerHistory: triggerHistory$2,
  fileTree: fileTree$2,
  fileEditor: fileEditor$2,
  gitTab: gitTab$2,
  fullscreenTerminal: fullscreenTerminal$2,
  memoryPanel: memoryPanel$2,
  threads: threads$2,
  skillsTab: skillsTab$2,
  workersTab: workersTab$2,
  memoryGraph: memoryGraph$2,
  integrations: integrations$2,
  kanban: kanban$2,
  queueComposer: queueComposer$2,
  idePanel: idePanel$2,
  gitPanes: gitPanes$2,
  imagePreview: imagePreview$2,
  team: team$2,
  firstRun: firstRun$2,
  mode: mode$2,
  pro: pro$2,
  avatars: avatars$2,
  teamWindow: teamWindow$2,
  ide: ide$2,
  responseStyle: responseStyle$2,
  newFloor: newFloor$2,
  integrationActivity: integrationActivity$2,
  quitWarning: quitWarning$2,
  paywall: paywall$2,
  skillInstall: skillInstall$2,
  terminal: terminal$2,
  keys: keys$2,
  projectIde: projectIde$2,
  nps: nps$2,
  usageNotice: usageNotice$2,
  whatsNewDrop: whatsNewDrop$2
};
export default ja;
