const common$8 = {
  on: "تشغيل",
  off: "إيقاف",
  cancel: "إلغاء",
  save: "حفظ",
  close: "إغلاق",
  back: "رجوع",
  next: "التالي",
  finish: "إنهاء",
  saving: "جارٍ الحفظ...",
  copy: "نسخ",
  "delete": "حذف",
  hide: "إخفاء",
  show: "إظهار",
  search: "بحث",
  tokens: "رموز",
  restarting: "جارٍ إعادة التشغيل…",
  add: "إضافة",
  errorDetail: "التفاصيل: {{detail}}",
  "continue": "متابعة"
};
const commandBar$8 = {
  free: "حر",
  skill: "/مهارة",
  quick: "سريع",
  placeholder: "اكتب أمرًا",
  placeholderBusy: "Ada تعمل الآن...",
  placeholderBlocked: "Ada بحاجة إليك...",
  send: "إرسال",
  busyNote: "Ada في منتصف أداة. أضِف إلى الطابور أو اضغط إيقاف مؤقت.",
  blockedNote: "مطلوب موافقة."
};
const blockedBanner$8 = {
  needsYou: "بحاجة إليك"
};
const costHud$8 = {
  spendCap: "سقف الإنفاق",
  none: "بلا",
  usd: "دولار",
  off: "(معطّل)",
  thisSession: "{{usd}} في هذه الجلسة",
  thisSessionWithCap: "{{usd}} في هذه الجلسة / {{cap}}",
  audioTokens: "{{input}} داخل · {{output}} خارج من رموز الصوت",
  overCap: "تجاوزتَ سقف الإنفاق — حان وقت الختام.",
  nearCap: "تقترب من سقف الإنفاق.",
  lastSession: "آخر جلسة: {{usd}}",
  noSession: "لا جلسة صوتية نشطة.",
  compactTitle: "{{count}} رمز صوتي في هذه الجلسة",
  tok: "رمز"
};
const badge$8 = {
  idle: "خامل",
  thinking: "يعمل",
  working: "يعمل",
  waiting: "ينتظر",
  blocked: "بحاجة إليك",
  success: "تم",
  ghost: "غادر",
  compacting: "يضغط السياق",
  looping: "يدور في حلقة",
  typing: "مسودّتك"
};
const agentControl$8 = {
  deliveryPaused: "الرسائل المصفوفة محتجزة (الأرضية كلها)",
  halting: "سيتوقّف بعد هذه الخطوة…",
  steersQueued: "{{count}} ملاحظة في الانتظار",
  steerPlaceholder: "أرسل ملاحظة إلى هذا الوكيل… (تصله كسياق في دوره التالي، ولا يُكتب شيء في طرفيته)",
  steer: "وجِّه",
  flashResumed: "سُمح بالأدوات مجددًا",
  flashPaused: "حُظرت الأدوات من الاستدعاء التالي فصاعدًا",
  flashHalt: "سيتوقّف بعد الخطوة الحالية",
  flashSteer: "أُضيفت الملاحظة إلى الطابور، وتصل في دوره التالي",
  allowTools: "السماح بالأدوات",
  allowToolsTip: "أعِد إليه أدواته. يحتفظ الوكيل بجلسته ويكمل من حيث توقّف.",
  allowToolsAria: "السماح بالأدوات مجددًا",
  blockTools: "حظر الأدوات",
  blockToolsTip: "يواصل الوكيل التفكير والحديث معك، لكنه لا يستطيع القراءة أو الكتابة أو التشغيل حتى تسمح له مجددًا. فوري وقابل للتراجع.",
  blockToolsAria: "امنع هذا الوكيل من استخدام الأدوات",
  stopAfterStep: "توقّف بعد هذه الخطوة",
  stopAfterStepTip: "دعه يُنهي الخطوة التي يعمل عليها ثم يتوقّف. تبقى العملية وجلستها، فيمكن لإعادة التشغيل والمتابعة استئنافها. ولإنهاء العملية تمامًا استخدم علامة X.",
  stopAfterStepAria: "أوقف هذا الوكيل بعد الخطوة الحالية",
  steerTip: "يسلّم الوكيل ملاحظة عند حدود دوره التالي. لا يقاطع ما يفعله الآن، ولا يُكتب شيء في طرفيته.",
  steerAria: "أرسل ملاحظة إلى هذا الوكيل"
};
const agentCard$8 = {
  boss: "المدير",
  contextTitle: "السياق: {{used}} / {{limit}} رمز ({{pct}}%)",
  contextGaugeTitle: "مقياس السياق — يمتلئ بمجرد أن يبلّغ الوكيل عن نشاط",
  doingTasks: "يعمل فعليًا على {{count}} مهمة — انقر للفتح",
  doingTasksPlural: "يعمل فعليًا على {{count}} مهام — انقر للفتح",
  editNote: "تحرير ملاحظة خاصة",
  addNote: "إضافة ملاحظة خاصة",
  editNoteAria: "تحرير ملاحظة {{name}}",
  noteAria: "ملاحظة {{name}}"
};
const askMe$8 = {
  emptyTitle: "لا شيء يحتاجك الآن. 🌿",
  emptySub: 'عندما يوقف الفريق مهمة بانتظار ردّك — سؤال تجيب عنه أو أمر لا يقدر عليه سواك — يظهر هنا (وعلى لوحة "اسألني" في الأرضية).',
  openDetail: "افتح تفاصيل المهمة كاملة",
  dismissTitle: 'تجاهل — أزِل هذا من لوحة "اسألني" دون إجابة (يبقى في السجل)',
  dismissAria: "تجاهل هذا الطلب",
  answerPlaceholder: 'إجابتك — أو "تم"، مع النتيجة… (Ctrl+Enter للإرسال)',
  sending: "جارٍ الإرسال…",
  respond: "أجب وارفع الحظر",
  viewAnswers: "عرض {{count}} إجابة سابقة",
  viewAnswersPlural: "عرض {{count}} إجابات سابقة",
  viewAnswersHistory: "افتح تفاصيل المهمة مع سجلّ الأسئلة والأجوبة كاملًا",
  blockingDownstream: "يعطّل {{count}} مهمة لاحقة",
  blockingDownstreamPlural: "يعطّل {{count}} مهام لاحقة",
  more: "… +{{count}} أخرى",
  kind: {
    choose: "اختر",
    question: "سؤال"
  },
  pickAny: "اختر ما شئت",
  asked: "سُئل {{when}}",
  recommended: "موصى به",
  notePlaceholder: "شيء آخر، أو ملاحظة (اختياري)… (Ctrl+Enter للإرسال)",
  answerWith: "أجب: {{choice}}",
  pickFirst: "اختر خيارًا أو اكتب ملاحظة",
  answered: "تمت الإجابة",
  answeredAt: "أُجيب {{when}}",
  notSent: "لم يُرسل",
  gone: "تغيّر السؤال أو أُغلق بينما كنت تكتب.",
  goneKept: "ما كتبته، لتنسخه إن احتجت إليه:",
  failed: "إجابتك ما زالت في المربع. حاول مرة أخرى."
};
const agentMenu$8 = {
  open: "فتح",
  message: "رسالة",
  pauseTools: "إيقاف الأدوات مؤقتًا",
  resumeTools: "استئناف الأدوات",
  hold: "احتفظ به 1:1",
  release: "حرّر 1:1",
  rename: "إعادة تسمية",
  addNote: "إضافة ملاحظة",
  editNote: "تعديل الملاحظة",
  archive: "أرشفة"
};
const agentRow$8 = {
  crashed: "تعطّل",
  stopped: "توقّف",
  finished: "أنجز مهمته",
  noProject: "بلا مشروع",
  contextTitle: "السياق {{pct}}% من النافذة",
  noSession: "لا جلسة",
  oneOnOne: "لك 1:1، المنسّق يتركه وشأنه"
};
const agentStrip$8 = {
  privateNote: "ملاحظة خاصة · {{name}}",
  done: "تم",
  closeNoteEditor: "أغلق محرّر الملاحظات",
  notePlaceholder: "سطر واحد لكل نقطة…",
  oneLineOneBullet: "سطر واحد = نقطة واحدة · esc للإغلاق",
  addAgent: "إضافة وكيل",
  restoringTitle: "يُعاد إنشاء وكلاء جلستك السابقة بمعرّفاتهم الأصلية، لتعود الذاكرة وصناديق الوارد إليهم.",
  restoreTitle: "الجلسة السابقة: {{names}}",
  restoringTeam: "جارٍ استعادة فريقك…",
  restoreTeam: "استعادة الفريق ({{count}}) ▴",
  previousSession: "الجلسة السابقة",
  restorable: "{{name}} — قابل للاستعادة من الجلسة الماضية",
  dismiss: "تجاهل {{name}} — أزِله نهائيًا من قائمة الاستعادة",
  dismissAria: "تجاهل {{name}}",
  restoreAll: "استعادة الكل ({{count}})"
};
const sidebar$8 = {
  terminal: "الطرفية",
  history: "السجل",
  git: "git",
  messages: "الرسائل",
  traces: "التتبّع"
};
const toolWaterfall$8 = {
  fresh: "جديد {{tokens}}ر",
  cache: "مخبّأ {{tokens}}ر ({{pct}}%)",
  total: "{{tokens}}ر إجمالًا",
  noTelemetry: "لا قياسات حيّة بعد — أنشئ الوكيل أو أعِد إنشاءه لتزويده بالقياس",
  empty: "لم تُلتقط أي استدعاءات أدوات بعد. تظهر هنا كل أداة يشغّلها الوكيل مع مدّتها الحقيقية.",
  barOk: "{{tool}} · {{ms}} م.ث · ناجح",
  barFailed: "{{tool}} · {{ms}} م.ث · فاشل"
};
const agentDetail$8 = {
  open: "فتح",
  opening: "...",
  ok: "تم",
  err: "خطأ",
  inFullscreen: "في وضع التركيز",
  fullscreenDesc: "هذه الطرفية مفتوحة في وضع التركيز. اضغط Esc أو اخرج من وضع التركيز لإعادتها إلى هنا.",
  noPty: "لا PTY",
  noPtyDesc: 'لا توجد طرفية حيّة لهذا الوكيل. أنشئ وكيلًا عبر "إضافة وكيل" لاستخدام تبويب الطرفية.',
  killConfirm: "إغلاق {{name}}؟ ستنتهي عملية PTY ويُؤرشَف الوكيل (يبقى في السجل، خارج الأرضية). يُحتفَظ بمجلد العمل إذا كانت فيه تغييرات غير مُثبَّتة.",
  ideTip: "افتح بيئة التطوير: تصفّح وحرّر الملفات في {{project}}، واعرض التغييرات غير المودعة كفروقات.",
  terminalTip: "افتح تطبيق الطرفية في نظامك عند {{cwd}} — صدفة عادية داخل مجلد هذا الوكيل، منفصلة عن طرفيته الخاصة.",
  openIde: "افتح بيئة التطوير",
  ide: "بيئة التطوير",
  openTerminalAria: "افتح طرفية نظام في مجلد هذا الوكيل"
};
const settingsHero$8 = {
  sponsoredBy: "برعاية",
  visit: "زيارة",
  whatsNew: "ما الجديد",
  whatsNewTitle: "اعرض ملاحظات إصدار التحديث الذي أُخبرت عنه آخر مرة",
  starOnGitHub: "ضع نجمة على GitHub",
  reportProblem: "أبلغ عن مشكلة",
  fullChangelog: "سجل التغييرات الكامل ←",
  announcement: "إعلان",
  proLaunch: "الإصدار v0.5.0 يُطلَق مع Munder Difflin Pro.",
  proCommunityFree: "تبقى نسخة المجتمع مجانية ومفتوحة وتستمر في تلقّي التحديثات.",
  proParagraph: "تأتي Pro بميزات وتكاملات جديدة، ويُضاف المزيد على مدار السنة، وتبقى متقدّمة على نسخة المجتمع، لمن يريد أقصى ما تقدّمه وكلاء البرمجة ومنصّاتها. وتشمل خارطة طريق Pro تطبيقًا للهاتف أيضًا.",
  foundersWallTitle: "على حائط المؤسِّسين؟",
  foundersWallBody: "شهر مجاني من Munder Difflin Pro، ثم خصم 50% على الخطة السنوية. لأول 100 شخص على الحائط.",
  seeTheWall: "شاهد الحائط",
  joinDiscord: "انضم إلى Discord",
  account: {
    signedInAs: "تم تسجيل الدخول باسم {{email}}",
    allowance: "Pro المجاني هذا الشهر: استُخدم {{used}} من {{tokens}} رمز. يتجدد في {{date}}.",
    allowanceSpent: "نفد Pro المجاني لهذا الشهر. يعود في {{date}}.",
    signedIn: "تم تسجيل الدخول على هذا الجهاز"
  },
  plans: {
    title: "ما تضيفه الخطط المدفوعة",
    pro: "PRO يفتح مساحة العمل الاحترافية لشخص واحد: طقم سطح المكتب الكامل وكل ميزات العمل الفردي بمفتاح ترخيص واحد.",
    teams: "TEAMS يضع نسخ الفريق كلها في طابق واحد: رسائل مشفرة بين الأجهزة ومقاعد بالدعوة ووحدة تحكم واحدة تديرها.",
    cta: "اطلع على الخطط في الموقع"
  }
};
const rail$8 = {
  addAgent: "إضافة وكيل",
  agents: "الوكلاء",
  collapse: "طيّ الشريط",
  company: "الشركة",
  dashboard: "لوحة المعلومات",
  expand: "توسيع الشريط",
  inbox: "الوارد",
  memory: "الذاكرة",
  newTask: "مهمة جديدة",
  org: "الهيكل التنظيمي",
  projects: "المشاريع",
  requests: "الطلبات",
  tasks: "المهام",
  team: "الفريق",
  title: "التنقّل",
  unassigned: "غير مُسنَد",
  work: "العمل"
};
const org$8 = {
  active: "نشط",
  chart: "مخطّط",
  list: "قائمة",
  colAgent: "الوكيل",
  colRole: "الدور",
  colModel: "النموذج",
  colStatus: "الحالة"
};
const officeTheme$8 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "هيئة تدريس سحرية في العمل"
    },
    "open-seas": {
      name: "One Fragment",
      description: "طاقم على سفينة خشبية"
    },
    playroom: {
      name: "Toy Tale",
      description: "فريق من الألعاب يعمل معًا"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "طاقم تحت أضواء النيون"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "فريق في المكتب التنفيذي"
    },
    "hacker-house": {
      name: "South of Market",
      description: "شركة ناشئة في منزل مشترك"
    }
  },
  title: "سِمة المكتب",
  notRead: "تعذّرت قراءة سمة هذا المكتب. افتح الإعدادات مرة أخرى لإعادة المحاولة.",
  forProject: "الأرضية الخاصة بـ {{project}}. لكل مشروع أرضيته.",
  current: "الحالي",
  onSave: "يتبدل عند الحفظ",
  on: "تشغيل",
  off: "إيقاف",
  keepsAgents: "عند الحفظ ينتقل كل الوكلاء إلى {{label}}. تبقى الأسماء والذاكرة والعمل، ويتغيّر الشكل فقط."
};
const settings$8 = {
  billing: {
    title: "الخطط",
    period: "فترة الفوترة",
    monthly: "شهريًا",
    perMonth: "شهريًا",
    perYear: "سنويًا",
    perSeatMonth: "لكل مقعد شهريًا",
    perSeatYear: "لكل مقعد سنويًا",
    current: "خطتك",
    priceLater: "السعر على موقعنا",
    comingSoon: "قريبًا",
    plan: {
      free: {
        name: "مجاني",
        blurb: "ميزات Pro حتى الحصة الشهرية المجانية من الرموز."
      },
      pro: {
        name: "Pro",
        blurb: "كل ميزات Pro، بلا حد للرموز."
      },
      cloud: {
        name: "Max",
        blurb: "يشمل Pro، ومكتبك على جهازه الخاص الذي لا يتوقف أبدًا."
      },
      teams: {
        name: "Teams",
        blurb: "Pro لكل مقعد، ومشرف واحد، وبيئات تجريبية للفريق بأي حجم."
      }
    },
    alwaysOn: "وكيل يعمل دائمًا",
    mobile: "تطبيق الجوال",
    size: {
      words: "{{cpus}} CPU، ذاكرة {{memory}}، قرص {{disk}} GB"
    },
    opened: "فُتح في متصفحك. عند عودتك، تتحدّث خطتك هنا.",
    dashboard: "افتح لوحة الفوترة",
    manageOpened: "الفوترة مفتوحة في متصفحك. من هناك تغيّر بطاقتك، أو تنتقل بين الشهري والسنوي، أو تلغي.",
    plusTax: "تُضاف الضريبة إلى الأسعار حيث تنطبق.",
    notOpened: "تعذّر فتح متصفحك.",
    endsAt: "مدفوع حتى {{date}}.",
    cancelAtEnd: "يتوقف مكتبك السحابي في {{date}}. يستمر Pro حتى ذلك الحين.",
    grandfathered: "تجدّد بالسعر الذي دفعته أول مرة.",
    teams: {
      setUp: "أنشئ فريقًا"
    }
  },
  codexFolders: {
    title: "مجلدات Codex التي سمحت بها",
    desc: "وكيل Codex في أحد هذه المجلدات يشغّل خطافات المجلد وخوادم MCP وقواعده. اسحب الإذن لإيقاف ذلك من تشغيله التالي.",
    withdraw: "اسحب الإذن",
    empty: "لا شيء. وكيل Codex الذي لمجلده إعدادات Codex خاصة ينتظر موافقتك قبل أن يبدأ.",
    waitingTitle: "بانتظار موافقتك",
    waitingDesc: "حاول عامل مؤقت، أو وكيل عُيّن بالصوت، أن يبدأ في هذه المجلدات. ليست لديه شاشة ليسألك عليها، فلم يبدأ. اسمح بمجلد فقط إذا كنت تثق بمستودعه.",
    allow: "اسمح"
  },
  title: "الإعدادات",
  changeHomeTitle: "تغيير مجلد المنزل",
  resetTitle: "إعادة تعيين كل شيء؟",
  close: "إغلاق",
  save: "حفظ",
  change: "تغيير...",
  apply: "جارٍ التطبيق...",
  moveAndRestart: "انقل وأعِد التشغيل",
  switchAndRestart: "بدّل وأعِد التشغيل",
  resetting: "جارٍ إعادة التعيين...",
  eraseEverything: "امحُ كل شيء وأعِد التشغيل",
  nav: {
    general: "عام",
    theme: "المظهر",
    prerequisites: "المتطلّبات",
    agentsModels: "الوكلاء والنماذج",
    cloudOffice: "المكتب السحابي",
    billing: "الفوترة",
    autonomyBudgets: "الاستقلالية والميزانيات",
    connections: "الاتصالات",
    voice: "صوت المنسّق",
    dictation: "الإملاء والاجتماعات",
    memoryKnowledge: "الذاكرة والمعرفة",
    keysSecrets: "المفاتيح والأسرار",
    developer: "المطوّر"
  },
  developer: {
    cloud: {
      title: "المكتب السحابي (تطوير)",
      connect: "الاتصال ببرنامج خدمة محلي",
      connectDesc: "يعرض قسم المكتب السحابي مقابل برنامج خدمة يعمل على هذا الحاسوب. للنسخ المبنية من المصدر فقط.",
      address: "العنوان",
      key: "المفتاح",
      connected: "متصل ببرنامج الخدمة المحلي، عدد الوكلاء {{n}}",
      nothing: "لا شيء يستمع على ذلك العنوان."
    }
  },
  changeHome: {
    newHome: "مجلد المنزل الجديد",
    moveTitle: "نقل البيانات الحالية (موصى به)",
    moveDesc: "انسخ خلية هذه المنصّة (كل وكيل وذاكرة ومهمة) وقصر الذاكرة الدلالية إلى المجلد الجديد. يبقى المجلد القديم كما هو كنسخة احتياطية يمكنك حذفها لاحقًا.",
    freshTitle: "ابدأ من جديد",
    freshDesc: "وجّه المنصّة إلى المجلد الجديد (الفارغ). تبقى بياناتك الحالية في المجلد القديم، لكن دون استخدام."
  },
  resetConfirm: {
    body: "هذا يمحو نهائيًا كل ذكريات {{godName}} والخلية بأكملها، ولا يمكن التراجع عنه. ستُنهى أي جلسات عاملة وسيُعاد تشغيل التطبيق إلى الإعداد الأولي. هل أنت متأكّد؟"
  },
  general: {
    homeFolder: "مجلد المنزل",
    openLastHive: "تخطَّ منتقي الإعدادات عند التشغيل",
    openLastHiveDesc: "أعِد فتح هذا المجلد مباشرةً بدل السؤال عن الإعداد الذي تريد فتحه. فعّله على جهاز لا يجلس أمامه أحد، حيث يوقف المنتقي العمل حتى ينقر عليه شخص ما.",
    environment: "البيئة",
    keepAwake: "أبقِ جهاز Mac مستيقظًا أثناء عمل الوكلاء",
    keepAwakeDesc: "يمنع سكون الشاشة لتستمر الجداول والطرفيات في العمل في وقتها. يستهلك البطارية — الأفضل عند التوصيل بالكهرباء.",
    keepAgentOrder: "احتفظ بترتيب وكلائي",
    keepAgentOrderInfo: "عند الإيقاف: يضع الشريط الجانبي الوكلاء الذين استخدمتهم مؤخرا في الأعلى. عند التشغيل: يبقى الترتيب كما حددته. اسحب المقبض أسفل صورة الوكيل لتحريكه داخل مشروعه، أو اسحب اسم المشروع لتحريك المشروع كله. يعمل أيضا تحريك لأعلى وتحريك لأسفل من قائمة الصف. يسري عند الضغط على حفظ.",
    remainingQuota: "الحصة المتبقية",
    quotaDesktop: "إظهار على سطح المكتب",
    quotaMobile: "إظهار على الهاتف",
    resetQuota: "إعادة ضبط موضع الأداة",
    moveQuota: "اسحب أو استخدم مفاتيح الأسهم للتحريك",
    hideQuota: "إخفاء أداة الحصة حتى إعادة تفعيلها في الإعدادات العامة",
    sidebarGroupByProject: "تجميع الوكلاء حسب المشروع",
    sidebarGroupByProjectInfo: "أوقف هذا الخيار لعرض قائمة واحدة. يبقى المنسّق في الأعلى وتظل المهام المسندة كما هي.",
    sidebarAgentsNotesOnly: "الشريط الجانبي يعرض الوكلاء والملاحظات فقط",
    sidebarAgentsNotesOnlyInfo: "عند التشغيل: يعرض كل وكيل في الشريط الجانبي اسمه وحالته وملاحظته، بلا سطر اسألني وبلا مهام. تبقى الأسئلة تحت الجرس في أعلى اليمين.",
    simpleMode: "اشرح الأمور ببساطة",
    simpleModeDesc: "يوجز لك الوكلاء بلغة واضحة بدل المصطلحات الهندسية المختصرة.",
    graphics: "الرسومات",
    graphicsDesc: "طريقة رسم التطبيق للطرفيات والأرضية. «تلقائي» يستخدم بطاقة الرسومات (GPU) حين تعمل، والمعالج (CPU) حين لا تعمل. اختر «المعالج فقط» إذا بقيت الأرضية أو الطرفيات فارغة أو ترمش. يُطبَّق من التشغيل التالي.",
    notifications: "الإشعارات",
    desktopNotifications: "إشعارات سطح المكتب",
    desktopNotificationsDesc: "إشعارات أصلية عندما ينتهي وكيل أو يحتاج إلى ردّك.",
    maintenance: "الصيانة",
    autoCompact: "ضغط تلقائي مجدوَل",
    autoCompactDesc: "يضغط سياق الوكيل حين يتجاوز الحد، عند انتهاء دوره. والمحرك الذي لا يبلغ عن عدد الرموز يُضغط وفق مؤقت بدلًا من ذلك. مفعّل افتراضيًا. اضبط الحد والمؤقت في الأتمتة (المشغّلات في Classic).",
    autoUpdate: "التحديث التلقائي",
    autoUpdateDesc: "يتحقّق من إصدارات GitHub وينزّل التحديثات في الخلفية؛ وأنت تختار متى تُعيد التشغيل. لا يُعيد التشغيل من تلقاء نفسه أبدًا.",
    telemetry: "بيانات الاستخدام",
    telemetryRequired: "مطلوب",
    language: "اللغة",
    languageDesc: "اختر لغة واجهة التطبيق. الإنجليزية هي الافتراضية.",
    dangerZone: "منطقة الخطر",
    dangerDesc: "إعادة التعيين تمحو ذكريات {{godName}}، والخلية بأكملها (كل وكيل ورسالة ومهمة واللوحة)، وقصر الذاكرة الدلالية، وكل الإعدادات - ثم تعيدك إلى الإعداد الأولي.",
    resetStartOver: "أعِد التعيين وابدأ من جديد",
    arabicTerminal: "النص العربي / من اليمين إلى اليسار في الطرفيات",
    arabicTerminalDesc: "يعرض الطرفيات بمحرّك النصوص في المتصفّح ليتّصل النص العربي ويُقرأ من اليمين إلى اليسار (لا يملك xterm دعم اتجاهين خاصًا به). الإيقاف يعني العارض الرسومي: أسرع، لكنه أعمى عن الاتجاه من اليمين إلى اليسار. يسري على الطرفيات المفتوحة والجديدة على حدّ سواء.",
    arabicTerminalFollowsLanguage: "يتبع حاليًا لغة التطبيق. بدّله من هنا لتجاوز ذلك في أي من الاتجاهين — ويبقى اختيارك حتى لو غيّرت اللغة مجددًا.",
    seasonTheme: "زينة الهالوين",
    seasonThemeDesc: "قرع وخفافيش وأزياء تنكرية. مع سِمة Munder Difflin فقط."
  },
  agentsModels: {
    defaultModel: "النموذج الافتراضي للوكلاء",
    defaultModelDesc: 'يبدأ كل وكيل Claude يُنشَأ حديثًا ({{godName}} ضمنًا) على هذا النموذج ما لم يُختَر نموذج لكل وكيل. يُعلَّم بـ"· افتراضي" في منتقيات النماذج.',
    savedNote: "حُفِظ — يسري على الوكلاء المنشَئين حديثًا",
    saveFailed: "فشل الحفظ",
    advanced: "متقدّم",
    maxTurns: "أقصى عدد أدوار لكل تشغيل",
    unlimited: "بلا حدّ",
    blankUnlimited: "فارغ = بلا حدّ"
  },
  autonomy: {
    autonomy: "الاستقلالية",
    autoOn: "مستقلّ — يتصرّف الوكلاء دون سؤال",
    autoOff: "يسأل أولًا — يتوقّف الوكلاء لطلب الموافقة على الأدوات",
    autoDesc: "يسري على الوكلاء المنشَئين حديثًا (ويظل بإمكان أمر كل وكيل تجاوزه).",
    lasting: "يمكن لـ {{god}} إضافة وكلاء دائمين",
    lastingOn: "يمكن لـ {{god}} أن يضيف وكيلًا يبقى في قائمة الوكلاء دون أن يسألك. كل واحد منهم يستهلك رموزًا لم توافق عليها، ويُدرج في الوارد.",
    lastingOff: "أنت فقط. ينتظر طلب {{god}}، ويُنفَّذ إذا شغّلت هذا.",
    lastingYes: "أنا و{{god}}",
    lastingNo: "أنا فقط",
    autonomous: "مستقلّ",
    askFirst: "يسأل أولًا",
    breaker: "قاطع الدائرة",
    breakerDesc: "حماية من الوكلاء الشاردين ومن الإنفاق. يوجّه القاطع أولًا، ثم يقيّد، ثم يوقف الوكيل الذي يتجاوز هذه الحدود.",
    velocity: "سرعة الرموز (رمز/دقيقة)",
    velocityPlaceholder: "مثال: 200000",
    repeatedLimit: "حدّ تكرار الأداة",
    errorStormLimit: "حدّ عاصفة الأخطاء",
    defaultPlaceholder: "افتراضي",
    hardStop: "إيقاف قاطع",
    hardStopDesc: "عند التجاوز، أنهِ الوكيل بدل تقييده فقط. الإيقاف = التوجيه أولًا (موصى به).",
    killOnTrip: "أنهِه عند التجاوز",
    steerFirst: "وجِّه أولًا",
    saved: "حُفِظ",
    hygiene: "الأرشفة",
    hygieneDesc: "تنتقل البطاقات القديمة إلى أرشيف بجانب السجل وتبقى قابلة للبحث تحت «مؤرشفة» في شاشة المهام. السؤال الذي انتظر طويلًا يُعلَّم ولا يُؤرشف. عند تجاوز سقف الرموز يُطلب من {{godName}} مرة واحدة تلخيص اللوحة؛ ويُحفظ نصها الكامل أولًا في board-archive.md.",
    ticketPrefix: "بادئة مفتاح التذكرة",
    ticketPrefixHint: "ثلاثة أحرف كبيرة أو أرقام، أولها حرف. تحصل البطاقات الجديدة على مفاتيح مثل {{example}}.",
    hygieneField: {
      doneArchiveDays: "أرشفة المهام المنجزة بعد (أيام)",
      staleFlagDays: "تعليم المهام غير الملموسة بعد (أيام)",
      staleArchiveDays: "أرشفة المهام غير الملموسة بعد (أيام)",
      askNagDays: "التذكير بسؤال مفتوح بعد (أيام)",
      boardTokenCap: "تلخيص اللوحة بعد تجاوز (رموز)"
    }
  },
  memory: {
    semanticMemory: "البحث عبر الذاكرة",
    crossSession: "استرجاع عبر الجلسات",
    crossSessionDesc: "تُفهرَس ملاحظات الوكلاء ليبحث فيها الفريق بالمعنى، لا بالكلمات الحرفية فقط.",
    kg: "رسم المعرفة",
    kgTitle: "قاعدة معرفة المؤسسة",
    kgDesc: "أضف مستنداتك وصورك وملفات PDF؛ ويستعلم عنها الوكلاء عند الحاجة عبر أداة kg.",
    adding: "جارٍ الإضافة…",
    addFiles: "أضف ملفات…",
    docCount: "{{count}} مستند مفهرَس",
    docCountPlural: "{{count}} مستندات مفهرَسة",
    modelDesc: "السريع يغطي الإنجليزية. متعدّد اللغات يغطي كل اللغات وينزّل نموذجًا أكبر.",
    folder: "مجلد الذاكرة",
    noFolder: "يُنشأ عندما يكتب وكيل ملاحظته الأولى.",
    reveal: "أظهر في المجلد",
    codex: {
      title: "ذكريات Codex في البحث",
      desc: "ينسخ ما يتذكره وكيل Codex بنفسه إلى البحث حتى يجده الوكلاء الآخرون. الذكريات فقط، وليس جلساته أو سجلاته أبدًا. متوقف حتى تشغّله: قد تحتوي ذكرى Codex على بيانات شخص أو عميل.",
      on: "منسوخ إلى البحث",
      off: "غير منسوخ"
    }
  },
  connections: {
    responder: {
      heading: "من يجيب على الرسائل الواردة",
      hint: "يصل طلب Slack أو رسالة زميل إلى هذا الوكيل. وإن لم يكن يعمل، يتولاها {{godName}}.",
      orchestrator: "{{godName}} (موصى به)",
      temp: "عامل مؤقت",
      tempClone: "عامل مؤقت، نسخة من {{name}}"
    },
    slack: "Slack",
    slackIntegration: "تكامل Slack",
    showSlackHelp: "اعرض خطوات ربط Slack",
    slackDesc: "يرسل فريقك العمل من محادثة Slack ويقرأ الجواب في المحادثة نفسها. يجيب {{godName}}، ما لم تختر وكيلًا آخر في أعلى هذا التبويب.",
    connected: "● متصل",
    notConnected: "○ غير متصل",
    signingSecret: "سرّ التوقيع",
    signingSecretPlaceholder: "تطبيق Slack ← Basic Information ← Signing Secret",
    botToken: "رمز البوت",
    channelId: "معرّف القناة (اختياري)",
    channelPlaceholder: "C0123... أو اتركه فارغًا لأي قناة",
    port: "المنفذ",
    proactivePosting: "النشر الاستباقي (بمبادرة التطبيق) — معطّل افتراضيًا",
    start: "ابدأ",
    connectedBtn: "متصل",
    stop: "إيقاف",
    listening: "يستمع",
    stopped: "متوقّف",
    requestUrl: "عنوان الطلب - الصقه في Slack Event Subscriptions",
    lastRequestUrl: "آخر عنوان طلب - يعيد Slack استخدامه حتى تضغط إيقاف",
    slackHint: "في تطبيق Slack لديك: فعّل Event Subscriptions، وأضف حدث البوت message.channels / message.groups، واضبط عنوان الطلب أعلاه، ثم أعِد التثبيت في مساحة عملك. يتغيّر عنوان النفق عند كل إعادة تشغيل، فأعِد لصقه بعد الضغط على ابدأ مجددًا.",
    webhooks: "مشغّلات خطّافات الويب",
    showWebhookHelp: "اعرض صيغة واجهة خطّافات الويب",
    webhooksDesc: "نقطة نهاية واحدة لكل متصل، لكلٍّ سرّها ووضعها. وكلها تتشارك خادمًا واحدًا، فإضافة خطّاف آخر لا تكلّف شيئًا.",
    listeningOn: "● يستمع",
    notListening: "○ لا يستمع",
    addWebhook: "أضف خطّاف ويب",
    webhookWarning: "كل خطّاف ويب تفعّله هو نقطة نهاية عامة يستطيع أي شخص يملك سرّها أن يرسل إليها. تصل الجديدة معطّلة.",
    noWebhooks: "لا خطّافات ويب بعد. أضف واحدًا لتعطي أداةً عنوانًا تسلّم إليه العمل.",
    namePlaceholder: "ما الذي يستدعي هذا؟",
    sure: "متأكّد؟",
    url: "العنوان",
    endpointPlaceholder: "يبدأ بمجرد أن يستمع خادم خطّافات الويب",
    secret: "السرّ",
    rotate: "دوّره",
    mode: "الوضع",
    webhooksHint: "يرسل المتصلون طلب POST إلى عنوان الخطّاف مع سرّه في ترويسة x-md-webhook-secret. ويتحقّق كل خطّاف من الأجسام مقابل مخطّط JSON الخاص به — حرّره في تبويب المشغّلات داخل مركز قيادة {{godName}}، حيث يوجد أيضًا سجلّ كل ما وصل.",
    slackWay: {
      heading: "كيف يصل Slack إلى المكتب",
      laptop: "طريقة واحدة في كل مرة. كل طريقة تحتاج إلى بقاء المكتب مفتوحاً والحاسوب مستيقظاً.",
      polling: {
        label: "التحقق من الرسائل",
        hint: "موصى به. رمز واحد، بلا عنوان عام. يلحق بما فاته بعد التوقف.",
        foot: "يسأل المكتب سلاك عن الرسائل الجديدة وفق مؤقّت. أي رسالة تصل والحاسوب نائم تُلتقط في الفحص التالي."
      },
      help: {
        polling: "ربط Slack، بالتحقق من الرسائل\n\n1. api.slack.com/apps › Create New App › From scratch. سمّه Munder Difflin واختر مساحة عملك.\n2. OAuth & Permissions › Bot Token Scopes: أضف channels:history و groups:history و chat:write و files:read. ثبّته في مساحة العمل.\n3. انسخ Bot User OAuth Token (xoxb) إلى حقل رمز البوت هنا، ومعرّف القناة إلى حقل القناة.\n4. ادعُ البوت إلى تلك القناة: /invite @MunderDifflin\n5. اضغط اختبار الاتصال ثم تشغيل. لا حاجة إلى Event Subscriptions ولا إلى Request URL.",
        socket: "ربط Slack، بالبقاء متصلاً\n\n1. api.slack.com/apps › Create New App › From scratch. سمّه Munder Difflin واختر مساحة عملك.\n2. OAuth & Permissions › Bot Token Scopes: أضف channels:history و groups:history و chat:write و files:read. ثبّته في مساحة العمل وانسخ Bot User OAuth Token (xoxb) إلى رمز البوت هنا.\n3. Socket Mode › Enable Socket Mode. ثم Basic Information › App Level Tokens › Generate بالصلاحية connections:write. انسخ الرمز (xapp) إلى رمز التطبيق هنا.\n4. Event Subscriptions › Enable Events › Subscribe to bot events: أضف message.channels و message.groups. لا حاجة إلى Request URL. احفظ، وأعد التثبيت إن طلب Slack ذلك.\n5. ادعُ البوت إلى القناة: /invite @MunderDifflin، ضع معرّف القناة في حقل القناة، اضغط اختبار الاتصال ثم تشغيل.",
        webhook: "ربط Slack، بترك Slack يتصل بالمكتب\n\n1. api.slack.com/apps › Create New App › From scratch. سمّه Munder Difflin واختر مساحة عملك.\n2. Basic Information › Signing Secret: انسخه إلى حقل سر التوقيع هنا.\n3. OAuth & Permissions › Bot Token Scopes: أضف chat:write و channels:history و groups:history. ثبّته في مساحة العمل، ثم انسخ Bot User OAuth Token (xoxb) إلى حقل رمز البوت هنا.\n4. اضغط بدء أدناه لتشغيل الـ webhook والحصول على Request URL.\n5. Event Subscriptions › Enable Events › Request URL: الصق Request URL من هنا وانتظر العلامة الخضراء من Slack.\n6. Event Subscriptions › Subscribe to bot events: أضف message.channels و message.groups.\n7. Event Subscriptions › Subscribe to events on behalf of users (أضف أولاً صلاحيتي رمز المستخدم channels:history و groups:history إن طلب Slack ذلك): أضف message.channels و message.groups.\n8. احفظ التغييرات، وأعد التثبيت إن طلب Slack، ثم ادعُ البوت إلى قناتك: /invite @MunderDifflin\n\nيتغير Request URL مع كل بدء، فالصقه من جديد بعد كل إعادة تشغيل."
      },
      socket: {
        label: "البقاء متصلاً",
        hint: "فوري. رمزان، بلا عنوان عام. تحقق اللحاق يغطي فترة التوقف.",
        foot: "يُبقي المكتب اتصالاً مفتوحاً مع سلاك فيسمع كل رسالة فور وصولها. وأثناء نوم الحاسوب لا يصل شيء؛ ويتكفّل فحص التعويض بذلك لاحقاً."
      },
      webhook: {
        label: "دع Slack يتصل بالمكتب",
        hint: "متقدم. يحتاج إلى سر توقيع ومنفذ ونفق. ما يصل أثناء التوقف يضيع."
      },
      botTokenHint: "تطبيق Slack › OAuth & Permissions › Bot User OAuth Token",
      appToken: "رمز التطبيق",
      appTokenHint: "تطبيق Slack › Basic Information › App Level Tokens، بالصلاحية connections:write",
      checkEvery: "التحقق كل",
      checkEveryHint: "كم مرة يسأل المكتب Slack عن الرسائل الجديدة",
      catchupEvery: "اللحاق كل",
      catchupEveryHint: "يلتقط ما وصل أثناء انقطاع الاتصال",
      tempCwd: "مجلد عمل المؤقتين",
      tempCwdPlaceholder: "مجلد أحدث وكيل",
      tempCwdHint: "المجلد الذي يفتحه العامل المؤقت لكل طلب من Slack.",
      choose: "اختيار",
      turnOn: "تشغيل",
      turnOff: "إيقاف",
      onBtn: "يعمل",
      saved: "تم الحفظ",
      on: "يعمل",
      startFailed: "فشل البدء",
      tunnelMissing: "بدأ، لكن النفق غير متاح",
      stoppedForSwitch: "توقف؛ اضغط تشغيل للطريقة الجديدة",
      notYet: "ليس بعد",
      secondsAgo: "قبل {{n}} ث",
      minutesAgo: "قبل {{n}} د",
      inSeconds: "بعد {{n}} ث",
      inMinutes: "بعد {{n}} د",
      off: "متوقف",
      everySeconds: "{{n}} ثانية",
      everyMinute: "دقيقة واحدة",
      everyMinutes: "{{n}} دقائق",
      everyHour: "ساعة واحدة",
      status: {
        polling: "يتحقق من {{team}} باسم @{{bot}}، آخر تحقق {{ago}}، التالي {{next}}",
        socket: "متصل بـ {{team}} باسم @{{bot}}، جُدّد المقبس {{ago}}",
        catchup: "آخر لحاق {{ago}}",
        reconnecting: "إعادة الاتصال بـ Slack"
      }
    },
    proactive: {
      label: "النشر في سلاك من تلقاء نفسه",
      offHint: "مُعطَّل. لا يرد المكتب إلا داخل محادثة بدأها شخص ما.",
      onHint: 'مُفعَّل. يجوز للمكتب أن ينشر أولاً، ويرسل "تم الاستلام" فور وصول أي طلب.',
      what: "لا يؤثر هذا على الردود على العمل القادم من سلاك؛ فتلك تعود دائماً إلى محادثتها."
    },
    diag: {
      test: "اختبار الاتصال",
      testing: "جارٍ الاختبار…",
      noToken: "الصق رمز البوت أعلاه ثم اضغط اختبار الاتصال. يفحص الرمز ويعثر على قنواتك، ولا يحفظ شيئاً.",
      missing: "ما زال مطلوباً: {{fields}}.",
      authFail: "رفض سلاك الرمز: {{error}}",
      ok: "متصل بـ {{team}} باسم ‎@{{bot}}‎.",
      socketOk: "يُفتح المقبس.",
      socketFail: "لم يُفتح المقبس: {{error}}"
    },
    channelPick: {
      label: "القناة",
      one: "يُستخدم ‎#{{name}}‎. إنها القناة الوحيدة التي ينتمي إليها البوت.",
      choose: "البوت في {{n}} قنوات. اختر التي ينبغي أن يراقبها:",
      none: "البوت ليس في أي قناة بعد. في سلاك، نفّذ ‎/invite @{{bot}}‎ في القناة التي تريدها، ثم اضغط اختبار الاتصال مرة أخرى.",
      needScope: "لا يستطيع هذا التطبيق سرد القنوات، لذا يجب كتابة المعرّف. أضف صلاحيتي channels:read و groups:read في تطبيق سلاك وأعد التثبيت، وسيُملأ هذا تلقائياً.",
      error: "تعذّر سرد القنوات: {{error}}. اكتب المعرّف بدلاً من ذلك.",
      anyChannel: "كل قناة ينتمي إليها البوت. وضع البقاء متصلاً يسمع كل قناة فور حدوثها، فلا يحتاج إلى معرّف.",
      catchupNeedsChannel: "اختر قناة إن أردت فحص التعويض أيضاً. بدونها لن تُلتقط الرسائل التي تصل والحاسوب نائم.",
      manual: "معرّف القناة",
      manualHint: "يتجاوز الاختيار أعلاه. اتركه فارغاً لاستخدام الاختيار.",
      privateTag: "خاصة"
    },
    advanced: {
      show: "إعدادات متقدمة",
      hide: "إعدادات متقدمة",
      hint: "طريقة الوصول، ومن يتولى الطلب، والتوقيتات، والنشر."
    },
    saveBtn: "حفظ",
    scopes: {
      needs: "يحتاج هذه الصلاحيات",
      where: "تطبيق سلاك ‹ OAuth & Permissions ‹ Bot Token Scopes. أضِفها، وأعد التثبيت في مساحة العمل، ثم الصق الرمز.",
      appNeeds: "يحتاج رمز التطبيق إلى {{scope}}، من Basic Information ‹ App Level Tokens.",
      allGranted: "هذا الرمز يملك كل الصلاحيات التي يحتاجها.",
      missing: "ينقص هذا الرمز {{scopes}}. أضِفها في تطبيق سلاك، وأعد التثبيت، ثم الصق الرمز مرة أخرى.",
      unknown: "لم يذكر سلاك صلاحيات هذا الرمز، فراجع القائمة أعلاه يدوياً."
    },
    boundPort: "يستمع على المنفذ {{port}}.",
    boundPortMoved: "المنفذ {{from}} مشغول، لذا تستمع هذه الجلسة على {{port}}. على أي متصل محلي استخدام {{port}}. لم يتغير المنفذ المحفوظ."
  },
  voice: {
    groqKey: "مفتاح Groq API",
    groqPlaceholder: "gsk_... (احصل على مفتاح مجاني من console.groq.com)",
    model: "النموذج",
    fast: "whisper-large-v3-turbo (سريع)",
    accurate: "whisper-large-v3 (دقيق)",
    freeFlowHint: 'طريقتان للإملاء: انقر زرّ الميكروفون فوق "إرسال" في محرّر الطابور (انقر للتسجيل، وانقر ثانيةً للتفريغ النصي)، أو — أثناء عرض طرفية أي وكيل — اضغط مع الاستمرار على Option (⌥) للتحدّث وأفلِت للتفريغ النصي. في الحالتين يصل النص إلى مسودّة المحرّر لتراجعه قبل الإرسال. سيطلب macOS إذن الميكروفون في أول تسجيل.',
    realtime: "{{godName}} الفوري",
    voiceChat: "محادثة صوتية مع {{godName}}",
    voiceChatDesc: "تحدّث إلى المنسّق في الوقت الفعلي. فعّلها من تبويب {{godName}}؛ واختر هنا الميكروفون والسمّاعة اللذين تستخدمهما الحلقة الصوتية.",
    openaiKey: "مفتاح OpenAI API · للصوت",
    openaiKeyDesc1: "يعمل التحدّث إلى {{godName}} على واجهة OpenAI الفورية — صوت داخل، وصوت خارج، عبر اتصال حيّ بـ{{model}}. وهي خدمة مختلفة عن اشتراك Claude الذي يعمل عليه وكلاؤك، لذا تحتاج مفتاح OpenAI API خاصًّا بها.",
    openaiKeyDesc2: 'الصقه مرة واحدة أدناه. يُشفَّر على هذا الجهاز ولا يُعرَض ثانيةً أبدًا — إذ تُصدِر كل جلسة صوتية رمزًا قصير العمر منه، ولا يغادر المفتاح نفسه حاسوبك. وهو نفس مفتاح OpenAI المدرَج تحت "الوكلاء والنماذج"؛ ويكفي ضبطه في أي من الموضعين.',
    keyPlaceholderSaved: "المفتاح محفوظ — الصق واحدًا جديدًا لاستبداله",
    save: "حفظ",
    keySaved: "حُفِظ المفتاح — التحدّث جاهز. ابدأه من بطاقة {{godName}}.",
    noKey: "لا مفتاح بعد — يبقى التحدّث معطّلًا حتى يُحفَظ واحد.",
    keySavedNote: "حُفِظ المفتاح — التحدّث جاهز.",
    couldNotSave: "تعذّر حفظ المفتاح.",
    idleDisconnect: "قطع الاتصال تلقائيًا عند الخمول",
    "30s": "30 ثانية",
    "1m": "دقيقة واحدة",
    "2m": "دقيقتان",
    "3m": "3 دقائق",
    "5m": "5 دقائق",
    "10m": "10 دقائق",
    never: "معطّل (أبدًا)",
    idleDisconnectDesc: "كم تبقى الجلسة الصوتية مفتوحة بلا كلام قبل أن تُغلَق تلقائيًا. ويظل سقف الإنفاق يوقف الجلسة الشاردة حتى لو كان هذا معطّلًا.",
    title: "صوت المنسّق"
  },
  saved: "حُفِظ",
  saving: "جارٍ الحفظ…",
  unsavedChanges: "تغييرات غير محفوظة",
  unsavedWarning: "لديك إعدادات غير محفوظة. أأغلق على أي حال وأفقدها؟",
  worktrees: {
    title: "نسخ العمل",
    refresh: "تحديث",
    desc: "يعمل كل وكيل معزول وكل موظف مؤقت في نسخة خاصة به من المشروع. يزيل التطبيق النسخة بعد دمج عملها، ويبقي النسخة التي ترك فيها وكيل متعطل عملاً غير محفوظ. أما الباقي فيبقى هنا ويشغل مساحة على القرص حتى تحذفه.",
    loading: "جارٍ فحص القرص",
    empty: "لا توجد نسخ عمل على القرص.",
    totalOne: "مجلد واحد",
    totalMany: "{{count}} مجلدات",
    totalSize: "{{size}} إجمالاً",
    totalSoFar: "{{size}} حتى الآن، تم قياس {{done}} من {{count}}",
    measuring: "جارٍ القياس",
    checking: "جارٍ فحص المحتوى",
    detached: "بلا فرع",
    ageToday: "أُنشئ اليوم",
    ageOne: "عمره يوم واحد",
    ageMany: "عمره {{count}} أيام",
    live: "يعمل وكيل هنا الآن",
    liveHint: "يعمل وكيل في هذا المجلد. أوقف الوكيل أولاً.",
    notWorktree: "ليس نسخة عمل لأي مشروع. احذفه يدوياً إن لم تكن بحاجة إليه.",
    notWorktreeHint: "لا يحذف التطبيق إلا نسخ العمل التي يمكنه إعادتها إلى git.",
    clean: "لا شيء غير محفوظ",
    unknown: "تعذرت قراءة محتواه",
    uncommittedOne: "ملف واحد غير مودع",
    uncommittedMany: "{{count}} ملفات غير مودعة",
    notInBaseOne: "إيداع واحد غير موجود في {{base}}",
    notInBaseMany: "{{count}} إيداعات غير موجودة في {{base}}",
    onlyHereOne: "إيداع واحد غير موجود في أي فرع آخر",
    onlyHereMany: "{{count}} إيداعات غير موجودة في أي فرع آخر",
    "delete": "حذف",
    deleting: "جارٍ الحذف",
    deleteFolder: "حذف المجلد",
    deleteAnyway: "احذف على أي حال",
    keep: "أبقه",
    confirmClean: "لا يوجد في هذا المجلد شيء غير محفوظ. هل تريد حذفه؟",
    confirmUnread: "لم ينتهِ التطبيق من قراءة هذا المجلد. إن كان فيه عمل فسيُطلب منك التأكيد مرة أخرى.",
    confirmUnknown: "تعذر على التطبيق قراءة محتوى هذا المجلد. سيضيع نهائياً كل ما لم يودع فيه.",
    loseOne: "سيضيع ملف واحد غير مودع نهائياً.",
    loseMany: "ستضيع {{count}} ملفات غير مودعة نهائياً.",
    keepOne: "يبقى إيداع واحد غير مدمج على الفرع {{branch}}. يُحذف المجلد فقط.",
    keepMany: "تبقى {{count}} إيداعات غير مدمجة على الفرع {{branch}}. يُحذف المجلد فقط.",
    refused: {
      gitFailed: "رفض Git إزالته: {{error}}",
      notOurs: "هذا المجلد ليس مما يجوز للتطبيق حذفه."
    }
  },
  transcribe: {
    title: "الإملاء والاجتماعات، على هذا الجهاز",
    blurb: "اضغط للتحدث في المحرر، انقر على Stapler لتسجيل اجتماع، وأملِ في أي تطبيق. الكلمات تُكتب هنا؛ لا يغادر شيء الجهاز إلا إذا اخترت Groq.",
    dictationUses: "الإملاء يستخدم",
    meetingsUse: "الاجتماعات تستخدم",
    engine: "المحرك",
    engineAuto: "تلقائي (موصى به)",
    engineApple: "Apple على الجهاز",
    engineWhisper: "Whisper المضمّن",
    engineMoonshine: "Moonshine Medium المحلي",
    engineGroq: "Groq (سحابي، يحتاج مفتاحك)",
    engineNone: "لا شيء بعد",
    needsMac26: "يحتاج macOS 26",
    needsMoonshine: "نزّله أدناه",
    needsGroqKey: "أضف مفتاحًا أدناه",
    engineHint: "الوضع التلقائي يستخدم Moonshine Medium للإملاء بعد تنزيله، ثم Whisper بأفضل نموذج على هذا الجهاز، ثم Groq إن أضفت مفتاحًا. الاجتماعات تستخدم Whisper. بدون أي منها يتوقف الإملاء. محرك Apple يُستخدم فقط حين تختاره.",
    model: "النموذج",
    modelBase: "Base (مضمّن)",
    modelBaseDesc: "60 ميغابايت، يأتي مع التطبيق. نحو 97% من الكلمات صحيحة في الإملاء الواضح، والنص خلال نصف ثانية.",
    modelSmall: "Small (تنزيل)",
    modelSmallDesc: "190 ميغابايت. نحو 99% من الكلمات صحيحة، خلال أقل من ثانية.",
    modelTurbo: "Large v3 Turbo (تنزيل)",
    modelTurboDesc: "574 ميغابايت. نحو 99% من الكلمات صحيحة. أبطأ: نحو ثانيتين من رفع الإصبع حتى يظهر النص على ماك M1، ونحو 750 ميغابايت من الذاكرة أثناء عمله.",
    modelMoonshine: "Moonshine Medium (تنزيل)",
    modelMoonshineDesc: "269 ميغابايت. للإملاء بالإنجليزية فقط. سريع: نحو ثانية واحدة من رفع الإصبع حتى يظهر النص لجملة من 6 ثوانٍ على ماك M1، ونحو 900 ميغابايت من الذاكرة أثناء عمله. تصله كلماتك المخصصة كمصطلحات مفتاحية.",
    inUse: "قيد الاستخدام",
    use: "استخدم",
    download: "تنزيل",
    downloading: "جارٍ التنزيل",
    downloadingPct: "جارٍ التنزيل، {{pct}}%",
    downloadFailed: "فشل التنزيل: {{error}}",
    downloadCancel: "إلغاء",
    downloadNotFound: "هذا النموذج غير موجود على خادم التنزيل بعد. لا يوجد خلل في هذا الجهاز. حاول مرة أخرى بعد التحديث القادم.",
    downloadNetwork: "تعذر الوصول إلى خادم التنزيل. تحقق من الاتصال وحاول مرة أخرى.",
    downloadStalled: "توقف الخادم عن إرسال البيانات لمدة 30 ثانية، فتم إيقاف التنزيل. اضغط تنزيل للمتابعة من حيث توقف.",
    downloadCancelled: "تم إلغاء التنزيل. اضغط تنزيل للمتابعة من حيث توقف.",
    downloadDiskFull: "القرص ممتلئ. حرر نحو {{size}} ميغابايت وحاول مرة أخرى.",
    downloadNoPermission: "التطبيق غير مسموح له بالكتابة في مجلد النماذج: {{folder}}",
    downloadChecksum: "الملف الذي وصل ليس النموذج المتوقع، فتم حذفه. حاول مرة أخرى.",
    downloadShort: "انتهى التنزيل قبل وصول الملف كاملا. اضغط تنزيل للمتابعة من حيث توقف.",
    downloadBusy: "نموذج آخر قيد التنزيل. انتظر حتى ينتهي، أو ألغه أولا.",
    anyAppReasonWayland: "الإملاء في أي تطبيق على لينكس يحتاج إلى X11 في هذا الإصدار. هذه جلسة Wayland.",
    anyAppReasonNoHelper: "مساعد المفتاح لهذه المنصة غير موجود في هذا الإصدار.",
    anyAppReasonFloor: "الإملاء في أي تطبيق يُفعَّل من الطابق الرئيسي.",
    anyAppEngineFile: "يستخدم {{engine}} هنا: تصل الكلمات بعد أن تترك المفتاح.",
    anyApp: "الإملاء في أي تطبيق",
    anyAppDesc: "اضغط المفتاح في أي تطبيق وتحدث ثم اتركه: يُكتب النص حيث المؤشر. يحتاج إذن الميكروفون وإمكانية الوصول.",
    pushToTalkKey: "مفتاح الضغط للتحدث",
    pushToTalkHint: "اضغط عليه باستمرار في أي تطبيق وأنت تتكلم. مفتاح Option وحده يبدأ بعد ثلث ثانية، فتبقى اختصارات Option تعمل.",
    permMic: "الميكروفون",
    permAccessibility: "إمكانية الوصول",
    granted: "ممنوح",
    notGranted: "غير ممنوح",
    allow: "اسمح",
    openSystemSettings: "افتح إعدادات النظام",
    meetingSystemAudio: "سجّل أيضًا الطرف الآخر من المكالمات",
    meetingSystemAudioDesc: "يسجّل الاجتماع ما يشغّله الجهاز إلى جانب الميكروفون، ويقول النص أنت وهم. عند الإيقاف: الميكروفون وحده كما كان.",
    sysAudioScreen: "تسجيل الشاشة",
    sysAudioMacTooOld: "يتطلب macOS 13 أو أحدث؛ يسجّل هذا الجهاز الميكروفون وحده.",
    sysAudioNoHelper: "مساعد الالتقاط غير موجود في هذا الإصدار؛ تسجّل الاجتماعات الميكروفون وحده.",
    sysAudioWindowsReady: "جاهز: يسلّم Windows التطبيق ما يشغّله، لا شيء يحتاج إلى إذن.",
    sysAudioMonitorFound: "تم العثور على المراقب: {{name}}",
    sysAudioNoMonitor: "لا يوجد مصدر صوت نظام على هذا الجهاز: PulseAudio أو PipeWire لا يوفّر مراقبًا للإخراج. لا فرق بين X11 وWayland.",
    sysAudioUnavailable: "غير متاح على هذه المنصة؛ تسجّل الاجتماعات الميكروفون وحده.",
    meetingKey: "بدء اجتماع أو إيقافه",
    meetingKeyHint: "ضغطة واحدة في أي مكان على هذا الجهاز تبدأ اجتماع Stapler، وضغطة ثانية توقفه.",
    meetingKeyArmed: "مفعّل: {{key}}",
    meetingKeyFloor: "يفعّله الطابق الرئيسي.",
    meetingKeyNoHelper: "مساعد المفاتيح غير موجود في هذا الإصدار؛ الاختصار لا يعمل هنا.",
    meetingKeyOldHelper: "مساعد المفاتيح في هذا الإصدار قديم جدًا للاختصار؛ أعد بناءه.",
    meetingKeyBad: "ليس اختصارًا: مفتاح تعديل مع مفتاح آخر، أو مفتاح F وحده.",
    meetingKeyRefused: "رفض {{os}} الاختصار {{key}}: تطبيق آخر يستخدمه. اختر غيره.",
    meetingKeyFailed: "لم يبدأ مساعد المفاتيح: {{detail}}",
    meetingKeySame: "{{key}} هو مفتاح الضغط للتحدث. اختر غيره.",
    meetingKeyWayland: "تحتاج المفاتيح العامة إلى X11 على Linux في هذا الإصدار. هذه جلسة Wayland، لذا لا يعمل الاختصار؛ النقر على الزر العائم ما زال يبدأ الاجتماع.",
    captureKey: "التقاط لقطات شاشة إلى الدبّاسة",
    captureKeyHint: "ضغطة واحدة في أي مكان تفتح مربع الالتقاط مع القرص؛ وضغطة ثانية تلتقط الصورة وتضيفها إلى البطاقة. حتى 8 في الإرسال الواحد.",
    chordCustom: "مخصص: {{chord}}",
    chordDefault: "(الافتراضي)",
    captureKeyNeedsHelper: "{{key}} يحتاج إصدار مساعد المفاتيح القادم على هذه المنصة؛ وحتى يصل لا تفعل التركيبة شيئًا. زر لقطة الشاشة في القرص يعمل.",
    captureKeyMeeting: "{{key}} يبدأ الاجتماعات ويوقفها. اختر غيره.",
    captureKeyWayland: "المفاتيح العامة تحتاج X11 على لينكس في هذا الإصدار. هذه جلسة Wayland، فالتركيبة لا تفعل شيئًا؛ زر لقطة الشاشة في القرص ما زال يعمل.",
    testPaste: "اختبار اللصق",
    vocabulary: "المفردات المضمّنة",
    vocabularyDesc: "{{count}} اسمًا يقولها العاملون في التقنية، ليُكتب Anthropic وKubernetes وARR بشكل صحيح.",
    customWords: "كلماتك",
    customWordsPlaceholder: "واحدة في كل سطر: شركتك، منتجك، أسماء الأشخاص، الاختصارات التي تستخدمها",
    wordsCount: "{{total}} كلمة تصل إلى المحرك ({{custom}} منها كلماتك). يحتفظ Whisper بأول {{whisper}}؛ ومحرك Apple يأخذها كلها.",
    saved: "تم الحفظ",
    chordHold: "اضغط {{key}} وحده   {{words}}",
    dictationSounds: "أصوات البدء والإيقاف",
    dictationSoundsDesc: "صوت خفيف عند بدء الاستماع للإملاء وعند توقفه.",
    groqTitle: "GROQ API للإملاء",
    dictationSwitch: "الإملاء",
    dictationSwitchDesc: "عند الإيقاف لا يوجد إملاء في أي مكان. الضغط المطوّل على المفتاح وأزرار الميكروفون وتسجيل رسالة في Stapler لا تفعل شيئًا. الاجتماعات ولقطات الشاشة تبقى تعمل.",
    nothingCanTranscribe: "لا شيء هنا يحوّل الكلام إلى نص، لذلك الإملاء متوقف. نزّل نموذجًا بالأسفل، أو أضف مفتاح Groq.",
    suggestSmall: "دقة أفضل: نزّل النموذج بحجم 190 ميغابايت.",
    suggestClose: "إغلاق",
    warming: "Whisper يستعد. أول تشغيل بعد التحديث يستغرق نحو دقيقة، وما بعده يستغرق ثانية.",
    modelHint: "الوضع التلقائي يستخدم أفضل نموذج على هذا الجهاز: Large v3 Turbo بعد تنزيله، وإلا Small إن نزّلته، وإلا Base. اضغط استخدام لتختار بنفسك.",
    modelMissing: "غير موجود على هذا الجهاز",
    whisperWith: "Whisper، {{model}}"
  },
  frame: {
    about: "ما هذا؟",
    aboutField: "حول {{name}}",
    partlySaved: "تم الحفظ، باستثناء تغيير واحد: {{error}}",
    onSave: "يُحفظ عند الضغط على حفظ.",
    done: "تم"
  },
  accounts: {
    cancel: "إلغاء",
    title: "حساباتك",
    summary_zero: "{{n}} متصل",
    summary_one: "{{n}} متصل",
    summary_two: "{{n}} متصلان",
    summary_few: "{{n}} متصلة",
    summary_many: "{{n}} متصلًا",
    summary_other: "{{n}} متصل",
    intro: "حساباتك الخاصة على خدمات أخرى. تسجّل الدخول في صفحة الخدمة في متصفحك؛ الوكلاء لا يرون كلمة مرورك أبدًا.",
    info: "تسجيلات الدخول تحفظها Nango، خدمة في الولايات المتحدة، وليست على هذا الحاسوب أبدًا. يحصل الوكيل على وصول قصير الأمد عبر التطبيق ولا يرى تسجيل الدخول نفسه.",
    browser: "لا يستطيع الوكلاء تسجيل الدخول إلى المواقع باسمك. اربط حسابًا بدلًا من ذلك.",
    provider: {
      calendar: "قراءة الأحداث في تقاويمك وإضافتها وتغييرها وحذفها.",
      drive: "قراءة الملفات التي ينشئها وكلاؤك وتغييرها وحذفها. لا يمكنهم رؤية ملفاتك الأخرى.",
      gmailName: "Gmail",
      gmail: "إرسال البريد من عنوان Gmail الخاص بك. لا يمكن لوكلائك قراءة بريدك."
    },
    row: {
      connected: "متصل {{when}} · يستخدمه {{names}}",
      unused: "متصل {{when}} · لا يستخدمه أي وكيل بعد",
      connectedOnly: "متصل {{when}}",
      connectedAfter: "متصل {{when}} · يستخدمه {{names}}",
      unusedAfter: "متصل {{when}} · لا يستخدمه أي وكيل بعد",
      connectedOnlyAfter: "متصل {{when}}"
    },
    chip: {
      connected: "متصل",
      reconnect: "أعد الاتصال",
      paused: "متوقف مؤقتًا",
      notConnected: "غير متصل",
      opening: "جارٍ الفتح",
      waiting: "بالانتظار",
      disconnecting: "جارٍ قطع الاتصال",
      later: "لاحقًا"
    },
    connectBtn: "اتصال",
    disconnectBtn: "قطع الاتصال",
    reconnectBtn: "إعادة الاتصال",
    openAgain: "فتح الصفحة مجددًا",
    tryAgain: "حاول مجددًا",
    seePro: "عرض Pro",
    waiting: "أكمل في متصفحك. يتحدّث هذا الصف عند عودتك.",
    connectedToast: "{{provider}} متصل. شغّله للوكلاء الذين ينبغي أن يستخدموه.",
    expired: "انتهى وقت صفحة تسجيل الدخول. اضغط اتصال للحصول على صفحة جديدة.",
    startFailedTitle: "تعذّر بدء الاتصال.",
    startFailed: "حاول مرة أخرى بعد دقيقة.",
    broken: "لم يعد Google يقبل هذا الاتصال. لا يعمل لـ {{names}} حتى تعيد الاتصال.",
    brokenNoAgent: "لم يعد Google يقبل هذا الاتصال. لا يعمل لأي وكيل حتى تعيد الاتصال.",
    fullTitle: "الاتصالات ممتلئة حاليًا.",
    full: "لا يمكننا إضافة اتصالات جديدة في الوقت الحالي. الاتصالات التي لديك تواصل العمل. حاول لاحقًا.",
    offlineTitle: "غير متصل بالإنترنت.",
    offline: "هذا الحاسوب غير متصل بالإنترنت. المعروض كما كان في {{time}}. اتصل عندما يعود الإنترنت.",
    offlineNoList: "هذا الحاسوب غير متصل بالإنترنت. اتصل عندما يعود الإنترنت.",
    loadFailedTitle: "تعذّر تحميل اتصالاتك.",
    loadFailed: "اتصالاتك لم تتأثر. الوكلاء الذين يستخدمونها يواصلون العمل.",
    pausedTitle: "الاتصالات متوقفة مؤقتًا.",
    paused: "تأتي مع Pro، وقد انتهى اشتراكك في Pro. لا تعمل الآن. احصل على Pro مجددًا خلال 30 يومًا للاحتفاظ بها؛ بعد ذلك تُحذف.",
    disconnect: {
      title: "قطع اتصال {{provider}}؟",
      stops: "يتوقف {{provider}} عن العمل لـ {{names}}.",
      stopsAll: "يتوقف {{provider}} عن العمل لكل وكيل على حاسوب Mac هذا وفي مكتبك السحابي.",
      deleted: "يُحذف وصولنا إلى حسابك. يمكنك الاتصال مجددًا في أي وقت.",
      deletedWith: "يُحذف وصولنا إلى {{account}}. يمكنك الاتصال مجددًا في أي وقت."
    },
    disconnectedToast: "تم قطع اتصال {{provider}}.",
    notDisconnectedTitle: "لم يُقطع الاتصال.",
    notDisconnected: "{{provider}} ما زال متصلًا. حاول مرة أخرى.",
    free: "الاتصالات تأتي مع Pro.",
    confirm: {
      title: "أكّد هذا الحاسوب",
      making: "جارٍ إنشاء رمز.",
      body: "لربط حساباتك، أكّد هذا الحاسوب على {{console}}. اكتب هذا الرمز هناك:",
      bodyOpen: "اكتب هذا الرمز في الصفحة التي فُتحت:",
      goodFor: "صالح لمدة 10 دقائق.",
      shows: "ستعرض الصفحة هذا الحاسوب باسم {{computer}}، المفتاح {{eight}}.",
      showsKeyOnly: "ستعرض الصفحة مفتاح هذا الحاسوب: {{eight}}.",
      open: "فتح الصفحة",
      openAgain: "فتح الصفحة مجددًا",
      waiting: "بانتظار تأكيدك في الصفحة.",
      ranOut: "انتهت صلاحية ذلك الرمز بعد 10 دقائق.",
      refused: "لم تؤكّد الصفحة هذا الحاسوب. لم يتغير شيء.",
      crowded: "طلب آخر لهذا الحاسوب اعترض الطريق.",
      notConfirmed: "لم يُؤكَّد.",
      noCode: "لا يوجد رمز بعد.",
      elsewhere: "هناك رمز ينتظر في نافذة أخرى من هذا التطبيق. أكمل هناك، أو أغلق تلك النافذة وحاول مرة أخرى.",
      unreachable: "تعذّر الوصول إلى {{console}}، فلم يُنشأ رمز. تحقق من الإنترنت وحاول مرة أخرى.",
      unknownLicence: "لا يعرف {{console}} الترخيص الذي على هذا الحاسوب، فلم يُنشأ رمز. تحقق من أنه الترخيص الذي في حسابك، ثم حاول مرة أخرى.",
      otherComputer: "ترخيصك على {{console}} مرتبط بحاسوب آخر، فلم يُنشأ رمز هنا. انقل ترخيصك إلى هذا الحاسوب على {{console}}، ثم حاول مرة أخرى.",
      turnedDown: "ردّ {{console}} لكنه لم يُنشئ رمزًا لهذا الحاسوب. حاول مرة أخرى بعد بضع دقائق. إن تكرر الأمر، اكتب لنا على support@harnessmd.com.",
      openFailed: "لم تُفتح الصفحة. حاول مرة أخرى.",
      startAgain: "ابدأ من جديد",
      done: "هذا الحاسوب مؤكَّد على {{console}}."
    },
    key: {
      unreadableTitle: "تعذّرت قراءة مفتاح الاتصالات لهذا الحاسوب.",
      unreadable: "اتصالاتك لم تُحذف. إذا طلب حاسوبك السماح لـ Munder Difflin باستخدام سلسلة المفاتيح، اسمح له وحاول مرة أخرى.",
      startOver: "البدء من جديد على هذا الحاسوب",
      startOverHint: "ينشئ مفتاحًا جديدًا لهذا الحاسوب. تؤكده على {{console}}، وقد تحتاج إلى نقل ترخيصك هناك أولًا.",
      askTitle: "البدء من جديد على هذا الحاسوب؟",
      ask: "ينشئ هذا مفتاح اتصالات جديدًا لهذا الحاسوب. اتصالاتك لا تُحذف. تؤكد المفتاح الجديد على {{console}}، وقد تحتاج إلى نقل ترخيصك هناك قبل قبوله.",
      startingOverWord: "جارٍ إنشاء مفتاح جديد لهذا الحاسوب.",
      startingOver: "قد يستغرق ذلك لحظة.",
      startOverYes: "ابدأ من جديد"
    },
    unavailable: {
      word: "الحسابات غير متاحة",
      text: "خدمة الحسابات لا تستجيب الآن. هذا الحاسوب ما زال مؤكَّدًا، واتصالاتك تعمل كما هي.",
      textUnknown: "خدمة الحسابات لا تستجيب الآن، لذا لا يمكن عرض حساباتك. اتصالاتك تعمل كما هي.",
      stillWord: "ما زالت غير متاحة",
      still: "حاولنا مرة أخرى في {{time}}. خدمة الحسابات ما زالت لا تستجيب."
    },
    trying: "جارٍ المحاولة مرة أخرى",
    triedAt: "حاولنا مرة أخرى في {{time}}."
  },
  conn: {
    answeredBy: "يرد عليه",
    appliesOnSave: "يُطبَّق عند الضغط على حفظ.",
    state: {
      connected: "متصل",
      needs: "ينقصه {{fields}}",
      notConnected: "غير متصل",
      off: "مطفأ",
      on: "يعمل",
      listening: "يستمع",
      notListening: "لا يستمع"
    },
    slack: {
      title: "Slack",
      info: "الرسائل في قناة Slack تصل إلى الوكيل الذي تختاره أدناه، ويعود رده إلى السلسلة نفسها. إن لم تختر وكيلًا يرد {{godName}}.",
      "switch": "استخدم Slack",
      field: {
        botToken: "رمز البوت",
        appToken: "رمز التطبيق",
        channelId: "معرّف القناة",
        signingSecret: "سر التوقيع"
      },
      botTokenInfo: "يبدأ بـ xoxb. تطبيق Slack › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "يبدأ بـ xapp. تطبيق Slack › Basic Information › App Level Tokens، بصلاحية connections:write. معه تصل الرسائل لحظة إرسالها.",
      channelInfo: "القنوات التي يجيب فيها. الافتراضي هو كل القنوات: كل قناة ينتمي إليها البوت، فأضف البوت إلى قناة في Slack ويجيب فيها. ليجيب في بعضها فقط، ألغِ تحديد كل القنوات وحدد ما تريد؛ زر اختبار الاتصال يعرضها. الرسالة المباشرة إلى البوت تُجاب دائمًا.",
      signingSecretInfo: "تطبيق Slack › Basic Information › Signing Secret. يوقّع Slack به كل استدعاء لهذا الجهاز.",
      anyChannel: "كل القنوات التي انضم إليها البوت",
      allChannels: "كل القنوات",
      pickChannels: "اختر قناة أو أكثر",
      channelsCount: "القنوات: {{n}}",
      listChannels: "اضغط اختبار الاتصال لعرض قنوات البوت، أو اكتب المعرّفات مفصولة بفواصل.",
      noneMeansAll: "إن لم تحدد أي قناة، يجيب في كل قناة ينتمي إليها البوت.",
      answeredByInfo: "من يتولى طلبات Slack. رسائل الزملاء تذهب إلى الوكيل نفسه. إذا توقف ذلك الوكيل يرد {{godName}}.",
      way: {
        socket: "مباشر: تصل الرسائل لحظة إرسالها.",
        polling: "يفحص القناة كل دقيقة. أضف رمز التطبيق لتصبح مباشرة.",
        webhook: "يتصل Slack بعنوان عام على هذا الـ Mac."
      },
      howTo: "كيف تحصل عليها",
      steps: 'الأسرع: أنشئ التطبيق من البيان.\n1. اضغط نسخ البيان في الأعلى.\n2. api.slack.com/apps › Create New App › From a manifest. اختر مساحة عملك، والصق البيان، ثم Next و Create.\n3. Install App › Install to Workspace › Allow. انسخ Bot User OAuth Token (xoxb) إلى رمز البوت.\n4. Basic Information › App Level Tokens › Generate Token and Scopes: أضف connections:write ثم Generate. انسخ الرمز (xapp) إلى رمز التطبيق. طريقة الفحص على فترات لا تحتاجه.\n5. في Slack، اكتب /invite @{{handle}} في كل قناة يجب أن يرد فيها. ويمكن للناس أيضًا مراسلته مباشرة. اضغط اختبار الاتصال، ثم احفظ.\n\nهل يرشدك Slack خطوة بخطوة بدلًا من ذلك؟ عند "What it can respond to in Slack?" أضف أحداث البوت {{events}}.\n\nأنشأت التطبيق يدويًا؟ يحتاج صلاحيات البوت {{scopes}}. ويحتاج التلقائي والمباشر أيضًا إلى تشغيل Socket Mode، وأحداث البوت {{events}} في Event Subscriptions › Subscribe to bot events، وتشغيل App Home › Messages Tab مع السماح بالرسائل. أعد تثبيت التطبيق بعد أي تغيير. الفحص على فترات لا يحتاج أي أحداث.',
      wayLabel: "نوع الاتصال",
      wayInfo: "التلقائي يعمل مباشرة عند وجود رمز التطبيق، ويتحقق كل دقيقة عند غيابه. يحتاج المباشر إلى أحداث البوت في تطبيق Slack؛ وإلى أن تصل أول رسالة مباشرة، يتحقق المكتب أيضًا كل دقيقة. الحقول أدناه تتبع النوع.",
      wayChoice: {
        auto: "تلقائي",
        socket: "مباشر (socket)",
        polling: "فحص على فترات",
        webhook: "Slack يتصل بهذا الـ Mac (webhook)"
      },
      proactiveShort: "انشر تحديثات لم تبدأ في Slack.",
      copyManifest: "نسخ البيان",
      manifestCopied: "تم النسخ",
      manifestInfo: "يضبط صلاحيات تطبيق Slack وأحداثه والرسائل المباشرة بلصقة واحدة.",
      liveMissing: "لا يرسل Slack هذه إلى الاتصال المباشر: {{events}}. ما زالت هذه الرسائل تصل عبر الفحص كل دقيقة. لتصلك فورًا، أضفها في تطبيق Slack ضمن Event Subscriptions › Subscribe to bot events، ثم أعد تثبيت التطبيق.",
      catchupOff: "الفحص كل دقيقة متوقف، لذا لا تُلتقط الرسالة الفائتة أثناء انقطاع الاتصال: {{error}}"
    },
    webhook: {
      answeredByInfo: "من يتولى استدعاء webhook لا يحدد وكيله الخاص. إذا توقف ذلك الوكيل يرد {{godName}}.",
      address: "العنوان العام",
      addressInfo: "العنوان العام المشترك. يضيف كل webhook معرّفه إليه."
    },
    inbound: {
      title: "التكاملات الواردة",
      info: "احصل على webhook عام وموثَّق يمكن لأدوات الإنترنت استدعاؤه. لكل webhook عنوانه وسره، وما يصل يذهب إلى الوكيل الذي تختاره.",
      lead: "احصل على webhook عام وموثَّق يمكن لأدوات الإنترنت استدعاؤه.",
      defaultAgent: "الوكيل الافتراضي",
      add: "إضافة webhook وارد جديد",
      samples: "أو ابدأ من نموذج:",
      sampleBlank: "فارغ",
      list: "الـ webhooks الواردة لديك",
      form: {
        title: "إضافة webhook وارد",
        type: "نوع الـ webhook",
        typeChoice: {
          custom: "فارغ (أي أداة)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "الطلب الذي يقبله",
        acceptsInfo: "جسم JSON يُتحقق منه وفق هذا المخطط. يجب أن يحتوي على الحقل message؛ الحقول title وkind وfrom اختيارية.",
        acceptsService: {
          github: "حمولة أحداث GitHub نفسها: طلبات السحب والمشكلات والتعليقات.",
          linear: "حمولة أحداث Linear نفسها: المشكلات والتعليقات.",
          telegram: "حمولة تحديثات Telegram: الرسائل التي يرسلها الناس إلى البوت."
        },
        badSchema: "المخطط ليس JSON صالحًا.",
        auth: "المصادقة",
        authChoice: {
          header: "سر في ترويسة",
          bearer: "رمز Bearer",
          hmac: "جسم موقَّع (HMAC SHA-256)"
        },
        authService: {
          github: "يوقّع GitHub كل إرسال بالسر (X-Hub-Signature-256). الصق السر في GitHub.",
          linear: "يوقّع Linear كل إرسال بسر التوقيع الخاص به (Linear-Signature). الصقه هنا بعد إنشاء الـ webhook في Linear.",
          telegram: "يرسل Telegram السر في X-Telegram-Bot-Api-Secret-Token. الحفظ يسجّل البوت به."
        },
        goesTo: "الوكيل الذي يذهب إليه",
        prompt: "التعليمات المضافة إلى كل حدث",
        afterSave: "يظهر العنوان والسر في القائمة بعد الضغط على حفظ.",
        confirm: "إضافة webhook"
      },
      changedByAgent: "غيّره وكيل، أعد التحميل. لم تُحفظ تعديلاتك على الـ webhooks هنا.",
      reload: "إعادة التحميل",
      creatingAddress: "جارٍ إنشاء العنوان…",
      addressFailed: "تعذّر إنشاء العنوان: {{error}}",
      addressTimedOut: "لم يظهر العنوان بعد. تحقق من اتصالك بالإنترنت وأعد المحاولة.",
      retry: "إعادة المحاولة",
      deleteNamed: "حذف {{name}}",
      deleteConfirm: "حذف عند الحفظ",
      deleteOnSave: "يُحذف عند الضغط على حفظ.",
      undo: "تراجع",
      "delete": "حذف",
      keep: "إبقاء"
    }
  },
  integ: {
    howTo: "طريقة الربط",
    saveFailed: "تعذّر حفظ الـ webhooks.",
    defaultAgent: "الوكيل الافتراضي",
    more: "المزيد",
    guardrails: "أضف قواعد أمان إلى كل رسالة",
    enabled: "{{name}} يعمل",
    receiving: "يستقبل",
    paused: "متوقف مؤقتًا",
    urlInfo: "الصقه في الخدمة. العنوان عام، ولا يدخل إلا من يملك السر.",
    urlAfterSave: "يظهر بعد الحفظ",
    promptInfo: "ما يجب أن يفعله الوكيل بكل رسالة من هنا. يُرسل مع كل رسالة.",
    field: {
      name: "الاسم",
      description: "الوصف",
      prompt: "التعليمات",
      url: "العنوان",
      secret: "السر"
    },
    secretInfo: {
      custom: "يرسله المتصل في الترويسة x-md-webhook-secret.",
      github: "الصقه في حقل Secret الخاص بالـ webhook على GitHub.",
      linear: "ينشئ Linear سر توقيع خاصًا به. انسخه من صفحة الـ webhook على Linear والصقه هنا."
    },
    promptPlaceholder: {
      custom: "مثلًا: هذه من مكتب الدعم. رد بمسودة إجابة.",
      github: "مثلًا: راجع طلبات الدمج الجديدة وعلّق على المشكلات التي تجدها.",
      linear: "مثلًا: عندما تُسند مهمة إلى الوكيل، ابدأ العمل عليها.",
      telegram: "مثلًا: أجب باختصار عن أسئلة حول منتجنا."
    },
    sourceName: {
      custom: "ويب هوك",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "يرسل GitHub أحداث المستودع (طلبات الدمج والمشكلات والتعليقات) إلى الوكيل الذي تختاره.",
      inboundOnly: "تصل الأحداث إلى الوكيل. لا تُنشر الردود على GitHub بعد.",
      steps: "1. اضغط اربط ثم حفظ. يظهر العنوان هنا.\n2. على GitHub: المستودع › Settings › Webhooks › Add webhook.\n3. Payload URL: العنوان هنا. Content type: application/json. Secret: السر هنا.\n4. اختر الأحداث ثم Add webhook. يرسل GitHub رسالة ping أولًا، ويتم تجاهلها."
    },
    linear: {
      title: "Linear",
      info: "يرسل Linear أحداث المشكلات والتعليقات إلى الوكيل الذي تختاره.",
      inboundOnly: "تصل الأحداث إلى الوكيل. لا تُنشر الردود على Linear بعد.",
      steps: "1. اضغط اربط ثم حفظ. يظهر العنوان هنا.\n2. في Linear: Settings › API › Webhooks › New webhook. الصق العنوان واختر أنواع الموارد وأنشئه.\n3. انسخ سر التوقيع الذي يعرضه Linear لذلك الـ webhook إلى حقل السر هنا، ثم اضغط حفظ مرة أخرى."
    },
    telegram: {
      title: "Telegram",
      info: "الرسائل إلى بوت Telegram تصل إلى الوكيل الذي تختاره.",
      inboundOnly: "تصل الرسائل إلى الوكيل. لا تُرسل الردود إلى Telegram بعد.",
      steps: "1. في Telegram راسل @BotFather بالأمر /newbot واتبع الخطوات. سيعطيك رمز البوت.\n2. اضغط اربط، والصق رمز البوت، واضغط حفظ. يخبر التطبيق Telegram بمكان إرسال الرسائل.\n3. راسل البوت، وستصل الرسالة إلى الوكيل.",
      botToken: "رمز البوت",
      botTokenInfo: "من @BotFather. يُستخدم مرة واحدة عند الحفظ لربط البوت، ولا يُخزَّن.",
      registerFailed: "لم يقبل Telegram البوت: {{error}}"
    },
    custom: {
      defaultName: "ويب هوك",
      namePlaceholder: "مكتب الدعم",
      descriptionPlaceholder: "من يستدعيه، بكلمات قليلة",
      promptPlaceholder: "ما يجب أن يفعله الوكيل بكل استدعاء"
    },
    list: {
      open: "افتح الأتمتة",
      same: "هذه هي نفسها أتمتة الـ webhook في الأتمتة. أي تغيير هنا يظهر هناك أيضًا.",
      none: "لا توجد webhooks بعد.",
      to: "إلى {{name}}",
      edit: "تعديل"
    }
  },
  keys: {
    providers: {
      title: "مفاتيح مزودي الذكاء الاصطناعي",
      info: "مفاتيح المحركات التي تستخدم مفتاحك الخاص: OpenCode وCrush وpi.dev وQwen. تُحفظ مشفرة ولا تُعرض مرة أخرى، ويقرأ المحرك مفتاحه عند بدء الوكيل. يستخدم Claude Code وCodex تسجيل الدخول الخاص بهما.",
      summary: "{{n}} من {{total}} محفوظة"
    },
    envVar: "يقرؤه الوكلاء باسم {{name}}.",
    willSave: "يُحفظ عند الضغط على حفظ.",
    willRemove: "يُزال عند الضغط على حفظ.",
    remove: "إزالة",
    undo: "تراجع",
    live: "يستطيع الوكلاء العاملون استخدام المفتاح أو السر فور حفظه، دون إعادة تشغيل.",
    conn: {
      title: "اتصالات الخدمات",
      info: "الخدمات التي يصل إليها وكلاؤك عبر التطبيق، مثل Razorpay وStripe وGitHub. لكل منها عنوانه الأساسي وطريقة دخوله (ترويسة أو bearer أو HTTP basic أو استعلام أو بادئة) ومفتاحه، مشفّرًا ولا يُعرض لأي وكيل. التعديل يضبط كل ذلك والاختبار يتحقق من المفتاح. أما Webhooks وSlack، التي تصل إلى وكلائك من الخارج، ففي الاتصالات.",
      summary: "{{n}} من {{total}} جاهزة",
      empty: "لا توجد اتصالات خدمات بعد.",
      openAll: "افتح الكل"
    },
    custom: {
      title: "إضافة سر مخصّص",
      notConnection: "اتصال {{id}} لا يقرأ هذا. ضع مفتاحه في ذلك الاتصال، تحت التطبيقات التي يستخدمها وكلاؤك.",
      info: "اسم وقيمة لأي شيء يحتاجه الوكيل، مثل رمز خدمة. يُحفظ مشفّرًا على هذا الجهاز ولا يُعرض مرة أخرى. يقرؤه كل وكيل كمتغيّر بيئة بهذا الاسم. التطبيقات التي يستخدمها وكلاؤك لا تقرأ هذه القيم.",
      summary: "{{count}} محفوظ",
      name: "الاسم",
      value: "القيمة",
      add: "إضافة",
      willReplace: "يستبدل القيمة المحفوظة عند الضغط على حفظ.",
      problem: {
        shape: "استخدم الأحرف الكبيرة والأرقام والشرطة السفلية فقط.",
        long: "اجعل الاسم 64 حرفًا أو أقل.",
        reserved: "التطبيق يضبط هذا الاسم بنفسه. اختر اسمًا آخر.",
        empty: "أعطه اسمًا."
      }
    }
  }
};
const commandCenter$8 = {
  title: "مركز القيادة",
  runsTheFloor: "{{name}} يُدير الأرضية",
  deliveryPaused: "موقوف",
  deliveryAuto: "تلقائي",
  deliveryPausedTitle: "الرسائل المصفوفة محتجزة لكل وكيل على الأرضية. لا يضيع شيء؛ وتُسلَّم بمجرد إعادة تشغيل هذا.",
  deliveryOnTitle: "تُسلَّم الرسائل المصفوفة إلى كل وكيل تلقائيًا. انقر لاحتجاز الأرضية كلها.",
  ideTitle: "افتح بيئة التطوير: تصفّح وحرّر الملفات في مساحة عمل الوكيل المحدَّد، واعرض التغييرات غير المودعة كفروقات.",
  ide: "بيئة التطوير",
  tabs: {
    terminal: "الطرفية",
    floor: "المراقبة",
    tasks: "المهام",
    human: "اسألني",
    triggers: "المشغّلات",
    history: "السجل",
    memory: "الذاكرة",
    graph: "الرسم",
    activity: "النشاط",
    skills: "المهارات",
    workers: "المؤقتون"
  },
  terminalFullscreen: "الطرفية مفتوحة بملء الشاشة. اضغط Esc لإعادتها.",
  noTerminal: "{{name}} ليس لديه طرفية حيّة.",
  dispatchViaMichael: "إرسال — عبر {{godName}}",
  suggestedOwner: "المالك المقترَح",
  michaelDecides: "{{godName}} يقرّر",
  dispatchPlaceholder: "صِف المهمة… ({{godName}} يفكّكها ويكتب البطاقة ويُسنِدها)",
  dispatch: "أرسل",
  sentToMichael: "أُرسلت إلى {{godName}}",
  sentToWithSuggestion: "أُرسلت إلى {{godName}} (باقتراح {{name}})",
  dispatchFailed: "فشل: {{error}}",
  dispatchSuggestion: "(يقترح المستخدم {{name}} ({{id}}) لهذه المهمة — والقرار لك كمنسّق.)",
  taskFromHuman: "مهمة من المستخدم",
  agents: "الوكلاء",
  godTag: " (الإله)",
  toolCalls: "{{count}} استدعاء أداة",
  rate: "المعدّل",
  ctx: "سياق",
  contextTitle: "نافذة السياق: {{used}} من {{limit}} رمز ({{pct}}%)",
  noStatusTick: "لا نبضة حالة بعد",
  modelRestarts: "نموذج {{provider}} (يُعيد تشغيل الوكيل)",
  restartContinue: "أعِد التشغيل وتابع",
  restartContinueTitle: "أنهِ {{name}} وأعِد إنشاءه مع استئناف محادثته الحالية — يُصلح طرفية تالفة أو مشوّشة دون فقدان السياق",
  restartOnLine: "إعادة التشغيل",
  commandLineHint: "السطر الذي يشغّله هذا الوكيل بالضبط. عدّله ثم اضغط إعادة التشغيل ليبدأ عليه.",
  engine: "المحرّك:",
  apply: "طبّق",
  confirmRestartEngine: "هذا يُعيد تشغيل {{name}}؛ ولا يمكن استئناف محادثة على محرّك مختلف.",
  restartFailed: "فشلت إعادة التشغيل.",
  archived: "مؤرشَف ({{count}})",
  showClosed: "أظهر الوكلاء المغلقين",
  hideClosed: "أخفِ الوكلاء المغلقين",
  reopen: "أعد الفتح",
  reopening: "جارٍ إعادة الفتح…",
  reopenTitle: "أعد فتح هذا الوكيل بالمعرّف ومجلد العمل والذاكرة نفسها، مع استئناف جلسته الأخيرة",
  reopenFailed: "تعذّرت إعادة الفتح: {{error}}",
  alreadyOpen: "مفتوح بالفعل",
  forgetTitle: "احذف نهائيًا: يزيل هذا الوكيل من القائمة بلا رجعة",
  directories: "المجلدات",
  noRepos: "لا مستودعات مسجَّلة.",
  openInTerminal: "افتح في Terminal.app",
  issues: "المشكلات",
  fetching: "جارٍ الجلب…",
  fetchIssues: "اجلب المشكلات",
  noRepoSelected: "لم يُحدَّد مستودع.",
  fetchFailed: "فشل جلب المشكلات.",
  noIssues: "لم تُجلَب أي مشكلات بعد.",
  assign: "أسنِد",
  textSearch: "بحث نصّي (اللوحة، المهام، الذاكرة)",
  textSearchPlaceholder: "ابحث عن نص حرفي عبر ملفات الخلية…",
  nothingMatched: "لا نتائج مطابقة.",
  searchNoMatch: "لا نتائج مطابقة بعد.",
  semanticSearch: "بحث دلالي (MemPalace)",
  semanticPlaceholder: "ماذا تعرف الخلية عن…",
  memoryFile: "ملف الذاكرة",
  noMemory: "لم تُسجَّل أي ذاكرة بعد.",
  activity: "النشاط",
  nothingYet: "لا شيء بعد.",
  board: "اللوحة",
  boardEmpty: "اللوحة فارغة.",
  logSpawn: "أُنشئ {{name}}",
  logMessage: "{{from}} ← {{to}}: {{subject}}",
  logDrain: "سحب {{agent}} عدد {{count}} رسالة",
  logEscalate: "صُعِّد إلى المستخدم: {{subject}}",
  logApprovalGranted: "مُنحت الموافقة",
  logApprovalDenied: "رُفضت الموافقة",
  saveLimit: "احفظ الحدّ",
  fleetTokens: "Σ {{value}} رمز",
  fleetInputs: "المدخلات {{value}} (مخبّأ {{pct}}%)",
  fleetRate: "{{value}} رمز/دقيقة",
  telemetryNote: "مباشرة من OpenTelemetry لكل وكيل · تُضبط حدود الرموز لكل فترة في تبويب الميزانية وقاطع الدائرة لدى المنسق",
  openIssue: "مشكلة GitHub رقم {{num}}: {{title}}",
  deliveryResumeAria: "استأنف التسليم التلقائي للأرضية كلها",
  deliveryHoldAria: "احتجز التسليم التلقائي للأرضية كلها",
  openIdeAria: "افتح بيئة التطوير"
};
const addAgent$8 = {
  title: "إضافة وكيل",
  hireImported: "استُورد التعيين:",
  byAuthor: " · بواسطة {{author}}",
  reviewFields: "راجع كل حقل — وخاصة الأمر — قبل الإنشاء.",
  hireFlags: "⚠️ الرايات التي يضيفها هذا التعيين إلى الأمر:",
  hireSkills: "المهارات التي يفعّلها هذا التعيين:",
  mcpSafe: "خوادم MCP (آمنة، مفعّلة مسبقًا):",
  mcpConsent: "⚠️ MCP (تحتاج موافقتك — غير مفعّلة تلقائيًا):",
  mcpEnableInSettings: "— فعّلها في الإعدادات ← MCP بعد المراجعة",
  sections: {
    identity: {
      label: "الهوية",
      hint: "الاسم · الشخصية · اللون",
      hintPack: "الاسم · الشكل · اللون"
    },
    workspace: {
      label: "مساحة العمل",
      hint: "المجلد · العزل · الاستئناف"
    },
    engine: {
      label: "المحرّك",
      hint: "المزوّد · النموذج · الأمر"
    },
    briefing: {
      label: "الإحاطة",
      hint: "الوصف · الهدف"
    }
  },
  name: "الاسم",
  namePlaceholder: "Ada",
  character: "الشخصية",
  color: "اللون",
  project: "المشروع",
  pickProject: "اختر مشروعًا، أو أضف واحدًا جديدًا:",
  noProjects: "لا مشاريع بعد — أضف واحدًا للبدء:",
  addProject: "أضف مشروعًا",
  addProjectTitle: "اختر مجلدًا وسجّله كمشروع",
  projectPlaceholder: "Leave empty: this agent gets its own private folder",
  pick: "اختر",
  saveAsProject: "احفظ كمشروع",
  saveAsProjectTitle: "احفظ هذا المجلد في مشاريعك ليصبح اختيارًا بنقرة واحدة في المرة القادمة",
  gitIsolation: "عزل git (شجرة عمل خاصة)",
  resumeSession: "معرّف جلسة للاستئناف (اختياري)",
  resumePlaceholder: "الصق معرّف جلسة Claude لمتابعة محادثتها",
  folderFromSession: "المجلد مضبوط من الجلسة: {{path}}",
  resumeNote: "سيستأنف هذه الجلسة في المجلد المختار (عزل git معطّل).",
  provider: "المزوّد",
  providerAntigravity: "أنشئ أداة Antigravity (agy) بنموذج Gemini",
  providerCodex: "أنشئ أداة Codex (codex) بلا رايات خاصة بـClaude",
  providerCustom: "شغّل أي أمر — بلا رايات خاصة بـClaude",
  model: "النموذج",
  cliDefaultModel: "النموذج الافتراضي للـCLI",
  fromHire: "{{model}} (من التعيين)",
  ossModels: "نماذج مفتوحة المصدر",
  ossLocal: "محلي · بلا مفتاح (Ollama / LM Studio)",
  ossByok: "عبر مزوّد مفتوح · بمفتاحك",
  ossLocalTitle: "{{slug}} · يحتاج ~{{ram}} من الذاكرة — اجلبه بـ: ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · اضبط {{keyEnv}} في الإعدادات ← محرّكات الذكاء الاصطناعي",
  byokNote: 'مفاتيحك ونقاط النهاية المحلية لهذا المحرّك موجودة في الإعدادات ← محرّكات الذكاء الاصطناعي. جديد على النماذج المحلية؟ اقرأ "شغّل على نماذج مفتوحة" أو "أعِدّه على جهاز Mac Mini". التحقّق الحيّ الكامل ينتظر استدعاءات نماذج حقيقية (تحقّق على جهازك).',
  runOnOpenModels: "شغّل على نماذج مفتوحة",
  setUpMacMini: "أعِدّه على جهاز Mac Mini",
  command: "الأمر",
  commandAuto: "الأمر (الوضع التلقائي مفعّل)",
  templates: "القوالب",
  templatesHint: {
    repoJanitor: {
      label: "مُنظِّف المستودع"
    },
    docsWriter: {
      label: "كاتب التوثيق"
    },
    bugTriager: {
      label: "فارز العلل"
    },
    researchAssistant: {
      label: "مساعد البحث"
    },
    releaseManager: {
      label: "مدير الإصدارات"
    }
  },
  description: "الوصف",
  descriptionPlaceholder: "الوظيفة — الغرض من هذا الوكيل، لا حالته الحيّة",
  goal: "الهدف (اختياري)",
  goalPlaceholder: "توجيه طويل الأمد يُحقَن في كل موجّه",
  importHire: "استورد تعيينًا",
  importHireDesc: 'يحمّل استيراد التعيين وكيلًا جاهزًا من ملف .json — ويملأ كل حقل أدناه لتراجعه. لا يُنشأ شيء حتى تضغط "إنشاء".',
  generateWithAI: "ولّد واحدًا بالذكاء الاصطناعي…",
  hideAIPrompt: "أخفِ موجّه الذكاء الاصطناعي",
  aiPromptHint: "انسخ هذا إلى Claude/ChatGPT/Gemini، واملأ التفاصيل في الأسفل، ثم احفظ ردّه بصيغة JSON في ملف ‎.json واستورده هنا.",
  copied: "نُسخ ✓",
  copyPrompt: "انسخ الموجّه",
  importHireBtn: "استورد تعيينًا…",
  importHireBtnTitle: "استورد بيان تعيين (‎.json)",
  spawn: "إنشاء",
  spawning: "جارٍ الإنشاء...",
  errName: "الاسم مطلوب",
  errFolder: "اختر مجلدًا أولًا",
  errCommand: "الأمر مطلوب",
  hireProgress: "التعيين {{current}} من {{total}}",
  skipHire: "تخطَّ التعيين"
};
const onboarding$8 = {
  homeHoldsWorkspace: "{{path}} يحتوي على مساحة عمل بالفعل. تابع لفتحها كما هي، أو اختر مجلدًا آخر.",
  homeIsFile: "{{path}} ملف وليس مجلدًا. اختر مجلدًا آخر.",
  titles: {
    persona: "أهلًا بك في MUNDER DIFFLIN",
    welcome: "تعرَّف على مكتبك",
    home: "الخطوة 1 من 4 · منزل المنصّة",
    homePlain: "الخطوة 1 من 4 · منزل للتطبيق",
    orchestrator: "الخطوة 2 من 4 · محرّك نسختك",
    orchestratorPlain: "الخطوة 2 من 4 · نسختك",
    repos: "الخطوة 3 من 4 · مستودعاتك",
    reposPlain: "الخطوة 3 من 4 · مشاريعك",
    permissions: "الخطوة 4 من 4 · الأذونات والموثوقية",
    done: "كل شيء جاهز"
  },
  persona: {
    headline: "نسخة منك، تعمل على مدار الساعة",
    body: "يحوّل Munder Difflin وكيل الـCLI الذي تستخدمه أصلًا إلى نسخة منك — نسخة تُدير مكتبًا من الوكلاء طويلي العمل وتواصل العمل وأنت غائب. وهو يتولّى كل ما حولهم: السياق والذاكرة والمهام والمشغّلات والبيئة والملفات والتكاملات.",
    bodyLocal: " كل شيء يعمل على هذا الجهاز.",
    ask: "أولًا — من أنت؟ (سنُفصّل الإعداد على مقاسك)",
    technicalTitle: "أنا تقني",
    technicalDesc: "أكتب الشيفرة أو أعمل في الطرفية. اعرض لي أوامر الـCLI والرايات ومعرّفات النماذج.",
    nonTechnicalTitle: "أنا غير تقني",
    nonTechnicalDesc: "أعمل في التسويق أو المبيعات أو العمليات، أو أنا في بداية الطريق. اشرح لي الأمور بلغة واضحة."
  },
  welcome: {
    headline: "نسختك والأرضية التي تُديرها",
    descPlain: "نسختك تدير مكتبًا صغيرًا من وكلاء الذكاء الاصطناعي، وأنت تراقب كل شيء من شاشة واحدة. إليك ما بداخله:",
    desc: "تنسّق نسختك خليةً من وكلاء البرمجة بالذكاء الاصطناعي — دائمين، وقابلين للمراقبة، وكلهم محليون. إليك ما بالداخل:",
    features: {
      engines: {
        label: "أحد عشر محرّكًا، مكتب واحد",
        desc: "Claude Code وCodex وGrok وKimi وAntigravity وQwen وOpenCode وCrush وpi وCopilot وCursor — وكلاء أحياء على أرضية واحدة.",
        descPlain: "أحد عشر مساعدًا ذكيًا — Claude وCodex وCursor وGemini وGrok وغيرهم — يعملون جنبًا إلى جنب في مكتب واحد مشترك."
      },
      clone: {
        label: "{{godName}} هو نسختك",
        desc: "تُدير نسختك الأرضية — تفرز الطلبات، وتوجّه المهام، ولا تُصعِّد إليك إلا ما يحتاجك فعلًا.",
        descPlain: "نسختك، {{godName}}، تتلقّى طلباتك وتسلّم العمل إلى الوكيل المناسب، ولا تقاطعك إلا عندما يستحقّ الأمر."
      },
      memory: {
        label: "ذاكرة طويلة الأمد",
        desc: "يحتفظ كل وكيل بملاحظاته، وتُستخرَج في MemPalace مشترك وقابل للبحث.",
        descPlain: "يتذكّر الوكلاء ما فعلوه، فلا يبدأون من الصفر في كل مرة."
      },
      commandCenter: {
        label: "مركز القيادة",
        desc: "الطرفية · الأرضية · الذاكرة · النشاط · المهام · المشغّلات في سطح تحكّم واحد.",
        descPlain: "لوحة واحدة لمراقبة العمل وذاكرة الوكلاء والمهام والمشغّلات."
      },
      guardrails: {
        label: "حواجز الأمان",
        desc: "ميزانيات رموز لكل وكيل، وقاطع دائرة يوجّه ثم يقيّد ثم يوقف، وموافقات بشرية.",
        descPlain: "حدود إنفاق ومكابح أمان تُبقي الوكلاء منضبطين — ويستطيعون سؤالك قبل الإجراءات الكبيرة."
      },
      hires: {
        label: "تعيينات جاهزة",
        desc: "خذ وكيلًا مُعدًّا مسبقًا من معرض الوكلاء وأنشئه بنقرة واحدة.",
        descPlain: "عيّن وكيلًا جاهزًا من المعرض بنقرة واحدة — بلا أي إعداد."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code — Anthropic",
    codex: "Codex — OpenAI",
    antigravity: "Antigravity — Google Gemini",
    qwen: "Qwen — يشغّل نموذج Qwen محليًا على جهازك",
    gemini: "Gemini CLI - Google Gemini",
    cursor: "Cursor Agent CLI — يستخدم أرصدة Cursor لديك (Luna، Composer، …)"
  },
  home: {
    descPlain: "أنشئ مجلدًا جديدًا فارغًا ليتّخذه التطبيق منزلًا. كل ما يتذكّره التطبيق — إعداداته الخاصة وذاكرة وكلائك — يُخزَّن هنا. شيء مثل ~/HarnessAgents يفي بالغرض. وسننشئه لك إن لم يكن موجودًا.",
    desc: "اختر مجلدًا تحفظ فيه المنصّة ملفاتها — بيانات الوكلاء والسجلات وأي مستودعات جديدة تنشئها من هنا. شيء مثل ~/HarnessAgents خيار افتراضي جيد. وسننشئه إن لم يكن موجودًا.",
    placeholder: "/path/to/HarnessAgents",
    createPick: "أنشئ / اختر",
    pick: "اختر",
    notePlain: "لن تحتاج إلى فتح هذا المجلد يوميًا — فهو ببساطة حيث يحفظ التطبيق ملاحظاته كي لا يضيع شيء عند إعادة التشغيل.",
    note: 'اعتبره "مبنى البلدية". تثبّت المنصّة حالة الوكلاء هناك ليمكن استئناف الجلسات بعد إعادة التشغيل.'
  },
  orchestrator: {
    descPlain: "{{godName}} هو نسختك — يقرأ طلباتك، ويفكّكها إلى مهام، ويسلّمها إلى الوكيل المناسب. هو مدير الأرضية؛ وأنت ما زلت مديره. اختر محرّك الذكاء الاصطناعي الذي يشغّله.",
    desc: "{{godName}} هو نسختك — مدير الأرضية الذي قابلته للتوّ. يفرز طلباتك، ويُسنِد المهام، ويُدير الفريق، ويُصعِّد كل ما يحتاجك فعلًا. اختر المحرّك والنموذج اللذين يشغّلانه؛ وأعطِه نموذجًا بسياق أطول وقدرة أعلى.",
    cliAgentPlain: "<strong>وكيل الـCLI</strong> مساعد برمجة ذكي يعمل على حاسوبك — وأشهرها Claude Code (من Anthropic) وCodex (من OpenAI) وAntigravity (من Google Gemini). و<strong>نسختك</strong> هي الوكيل الدائم الذي يُدير مكتبك كله. ننصح بـClaude Code على Opus 4.8 (1M). ويمكنك إضافة الباقي أو التبديل إليها لاحقًا.",
    cliAgent: "كل خيار هو <strong>محرّك CLI</strong> (Claude Code أو Codex أو Antigravity/Gemini أو وسيط محلي مثل Qwen). المحرّكات المعلَّمة بـINSTALLED موجودة على هذا الجهاز؛ وINSTALLS ON FIRST RUN يعني أن التطبيق يُعِدّها عند أول تشغيل لـ{{godName}}. و<strong>نسختك</strong> ({{godName}}) هي المحرّك الذي ينسّق الخلية كلها. الموصى به: Claude Code · Opus 4.8 · 1M. ويمكن ربط مزوّدين آخرين لكل وكيل لاحقًا.",
    recommended: "موصى به",
    workersOnly: "للمؤقتين فقط",
    workersOnlyHint: "لا يستطيع تصريف بريد الخليّة بعد، لذا لا يمكنه تشغيل نسختك. لكنه يبقى متاحًا عند تعيين المؤقتين.",
    model: "النموذج",
    modelNote: "هذا يضبط محرّك {{godName}} فقط. ويمكنك تشغيل مزوّدين آخرين لكل وكيل لاحقًا."
  },
  repos: {
    descPlain: "أضف مشاريعك. المشروع ببساطة مجلد — قد يحتوي شيفرة أو مستندات أو ملاحظات أو أي ملفات تريد أن يعمل عليها وكلاؤك. يمكنك إنشاء مجلد جديد تمامًا أو اختيار مجلد موجود، وإضافة المزيد في أي وقت.",
    desc: "أضف المستودعات التي تريد أن يعمل فيها وكلاؤك. يصبح كل مجلد مشروعًا (غرفة على الأرضية) — ويمكن لعدة وكلاء أن يتشاركوا واحدًا. ويمكنك إضافة المزيد لاحقًا.",
    emptyPlain: "لا مشاريع مضافة بعد. اختياري — يمكنك إضافة واحد لاحقًا.",
    empty: "لا مستودعات مضافة بعد. اختياري، لكنه موصى به.",
    addProject: "أضف مشروعًا",
    addRepo: "أضف مستودعًا"
  },
  permissions: {
    autonomyHead: "كم يستطيع الوكلاء أن يفعلوا وحدهم؟",
    autoLabelPlain: "دع الوكلاء يعملون وحدهم",
    autoLabel: "العمل باستقلالية (الوضع التلقائي)",
    autoOnPlain: "مفعّل. ينفّذ الوكلاء المهام دون التوقّف للسؤال — وهي أسلس تجربة.",
    autoOffPlain: "معطّل. يتوقّف الوكلاء ويسألونك قبل تغيير الملفات أو تشغيل الأوامر.",
    autoOn: "مفعّل. لا يتوقّف الوكلاء أبدًا — يعمل Claude بـbypassPermissions، ويتجاوز Codex الموافقات والصندوق الرملي، وهكذا.",
    autoOff: "معطّل. يسأل كل وكيل قبل التعديلات وأوامر الصدفة (افتراضي Claude، وcodex -a untrusted، …).",
    autoNotePlain: "الأفضل حين يعمل الوكلاء في مشاريعهم الخاصة. ويمكنك تغيير هذا لاحقًا، بما في ذلك لكل وكيل على حدة.",
    autoNote: 'الخيار الافتراضي الصحيح لتجربة "غرفة التحكّم"؛ وفخّ على مستودعات الإنتاج. تجاوِزه لكل وكيل في نافذة إضافة وكيل.',
    reliabilityHead: "أبقِ كل شيء يعمل وأنت غائب",
    reliabilityDescPlain: "يواصل وكلاؤك العمل وفق جدول وفي طرفيات حيّة، حتى حين تبتعد. تُبقيك هذه الإعدادات على اطّلاع وتُبقي كل شيء يعمل.",
    reliabilityDesc: "يواصل وكلاؤك العمل وفق جدول وفي طرفيات حيّة. وإن نام جهازك تمامًا توقّفت تلك المؤقّتات ثم لحقت بما فاتها لحظة عودتك — لا يضيع شيء، لكنه قد يتأخّر.",
    keepAwake: "واصِل العمل أثناء غيابك",
    keepAwakeDesc: "إبقاء قوي على الاستيقاظ: يمنع جهازك من النوم ما دام وكيل نشطًا، لتعمل الجداول والطرفيات في وقتها حتى حين تبتعد. يستهلك بطارية أكثر — الأفضل عند التوصيل بالكهرباء. معطّل افتراضيًا.",
    notifications: "إشعارات سطح المكتب",
    notificationsDesc: "تصلك تنبيهات حين يحتاجك وكيل أو تحتاج طرفية إلى إنعاش — حتى وأنت بعيد. قد يطلب نظامك الإذن عند أول إشعار.",
    openAtLogin: "الفتح عند تسجيل الدخول",
    openAtLoginDesc: "أعِد تشغيل المنصّة بعد إقلاع الجهاز لتستأنف المهام المجدولة وحدها. بلا سؤال — يسري فورًا.",
    stayAwake: "ابقَ مستيقظًا عند التوصيل بالكهرباء (يدويًا)",
    stayAwakeDescMac: 'لا يسمح لك macOS بضبط هذا إلا بنفسك. من البطارية ← خيارات، فعّل "منع النوم التلقائي عند إطفاء الشاشة" (عند التوصيل بمحوّل الطاقة) لتستمر المؤقّتات في العمل والشاشة نائمة. وبدون إعداد يمنع النوم يظل جهاز Mac ينام فعلًا — يبقى العمل سليمًا ويلحق بما فاته عند الاستيقاظ.',
    stayAwakeDescWindows: 'لا يسمح لك Windows بضبط هذا إلا بنفسك. من الإعدادات ← النظام ← الطاقة والبطارية ← الشاشة والسكون، اضبط "وضع الجهاز في وضع السكون" على أبدًا (أو زِد المدة) لتستمر المؤقّتات في العمل. وبدون إعداد يمنع النوم يظل جهاز Windows ينام فعلًا — يبقى العمل سليمًا ويلحق بما فاته عند الاستيقاظ.',
    stayAwakeDescLinux: "لا تسمح لك بيئة سطح المكتب بضبط هذا إلا بنفسك. ابحث عن لوحة إعدادات الطاقة (مثل إعدادات GNOME ← الطاقة، أو إعدادات النظام في KDE ← إدارة الطاقة) وعطّل النوم/التعليق التلقائي أثناء التوصيل بالكهرباء. وبدون إعداد يمنع النوم يظل جهازك ينام فعلًا — يبقى العمل سليمًا ويلحق بما فاته عند الاستيقاظ.",
    openBatteryMac: "افتح إعدادات البطارية",
    openBatteryWindows: "افتح إعدادات الطاقة",
    setItUp: "أعِدّه",
    next: "التالي",
    teamHead: "الفريق",
    teamNote: "اخترت هذا عند انضمامك. غيّره متى شئت من المشغّلات، ضمن الشبكة."
  },
  errPickHome: "اختر مجلد منزل للمنصّة أولًا.",
  errCreateHome: "تعذّر إنشاء منزل المنصّة",
  errEngineNotInstalled: '{{label}} غير مثبَّت. ثبّته واضغط "تحقّق مجددًا"، أو اختر محرّكًا آخر.',
  org: {
    settingUpFor: "الإعداد لـ{{org}}"
  }
};
const office$8 = {
  clone: {
    noCredential: "طلب {{host}} تسجيل الدخول، و{{office}} لا يحتفظ بأي بيانات دخول له. أضف في ذلك المكتب اتصال مستودعات Git للمضيف {{host}}، ثم حاول مجددًا.",
    refused: "لم يقبل {{host}} رمز الوصول الذي يحتفظ به {{office}} له. تحقّق من أن الرمز ما زال يعمل ويصل إلى هذا المستودع، أو أدخل رمزًا جديدًا في اتصال مستودعات Git للمضيف {{host}}. ثم حاول مجددًا.",
    notReached: "تعذّر الوصول إلى {{host}} من {{office}}. لم يُستنسخ شيء. حاول مجددًا.",
    notHttps: "عنوان هذا المستودع ليس عنوان https. لا يستنسخ {{office}} إلا عبر https. استخدم عنوان https الخاص بالمستودع.",
    twoForHost: "في {{office}} اتصالان لمستودعات Git للمضيف {{host}}، لذا لا يُستخدم أي منهما. أزل واحدًا منهما، ثم حاول مجددًا. لا يستطيع التطبيق أن يعرض رمز وصول أُزيل مرة أخرى."
  },
  readByAgents: "يستطيع الوكلاء في {{office}} قراءة كل ما يحتفظ به المكتب: أسرارك المخصصة، ومفاتيح اتصالاته، وتسجيلات دخوله إلى Claude Code وCodex. لا تحفظ هناك إلا ما يجوز أن يصل إليه كل وكيل في ذلك المكتب.",
  keys: {
    providers: {
      head: "تسجيل دخوله الخاص، أو مفتاحك.",
      line: "يشغّل {{office}} كلًا من Claude Code وCodex وAntigravity وGrok وOpenCode. يستخدم كل منها تسجيل دخوله الخاص، ما لم تفعّل مفتاح مزود ذكاء اصطناعي لهذا المكتب في التكاملات. يُحتسب المفتاح لكل رمز."
    },
    custom: {
      info: "اسم وقيمة لأي شيء يحتاجه وكيل في {{office}}، مثل رمز وصول لخدمة ما. لا يعرض التطبيق القيمة المحفوظة مرة أخرى. يقرؤها كل وكيل في هذا المكتب عند بدئه كمتغير بيئة بهذا الاسم. الوكيل الذي يعمل الآن يحصل عليها في المرة القادمة التي يُشغَّل فيها.",
      notSaved: "تعذّر على {{office}} حفظ هذا. لم يتغير شيء. حاول مجددًا.",
      lostHead: "أدخِل مفاتيحك مجددًا.",
      lostNames: "تلف ملف المفاتيح التي يحتفظ بها {{office}} ولم تبقَ منه نسخة سليمة. نُحّي الملف جانبًا ولم يُحذف. أدخِل هذه المفاتيح مجددًا: {{names}}. ربما كان يضم غيرها.",
      lostAny: "تلف ملف المفاتيح التي يحتفظ بها {{office}} ولم تبقَ منه نسخة سليمة. نُحّي الملف جانبًا ولم يُحذف. أدخِل مجددًا أي مفتاح كان يضمه.",
      storeUnreadable: "تتعذّر قراءة المفاتيح التي يحتفظ بها {{office}}. الأسرار المخصصة التي قد تكون فيه غير معروضة. يُشغَّل الوكلاء بلا أسرار مخصصة حتى يُصلَح هذا، ولا يمكن حفظ أي شيء هنا.",
      tooLong: "أقصى حجم للسرّ 64 كيلوبايت. لم يُحفظ شيء.",
      badValue: "في قيمة {{name}} حرف لا يمكن تمريره إلى وكيل. لم يُحفظ شيء. الصق القيمة مرة أخرى كنص عادي.",
      tooMuch: "مجموع أسرار {{office}} سيتجاوز 512 كيلوبايت. لم يُحفظ شيء. أزل سرًّا لم تعد تحتاجه، أو استخدم قيمة أقصر.",
      noLauncher: "لا يستطيع {{office}} تمرير الأسرار إلى وكلائه، لذا لم يُحفظ شيء.",
      tooMuchAtOnce: "ما ينتظر الحفظ أكثر مما يتسع له حفظ واحد. اضغط حفظ، ثم أضف هذا.",
      tooManyAtOnce: "التغييرات أكثر مما يتسع له حفظ واحد. لم يُحفظ شيء. تراجع عن بعضها، واضغط حفظ، ثم أجرِ الباقي.",
      row: {
        reservedKept: "هذا الاسم محجوز في {{office}}، لذا لا يُمرَّر هذا السرّ إلى الوكلاء. لتمرير قيمته إليهم، أضفه باسم آخر. ستحتاج إلى القيمة. زر إزالة يمسح هذا السرّ.",
        unopened: "لا يستطيع {{office}} قراءة هذا السرّ، لذا لا يُمرَّر إلى الوكلاء. لإصلاح ذلك، أضفه مرة أخرى بالاسم نفسه. ستحتاج إلى القيمة. زر إزالة يمسحه."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "تعذّر تشغيل {{engine}} في هذا المكتب، لذا لم يبدأ {{name}}.",
      secretsNotHanded: "تعذّر تمرير أسرار هذا المكتب إلى {{name}}، لذا لم يبدأ.",
      noEngine: "{{engine}} غير مثبّت في هذا المكتب، لذا لم يبدأ {{name}}.",
      folderGone: "لم يعد مجلد {{name}} موجودًا في هذا المكتب. زر تشغيل ينشئ مجلدًا جديدًا فارغًا. الملفات التي كانت في المجلد القديم لا تعود.",
      folderGoneStarted: "شُغّل {{name}} في مجلد جديد فارغ، لأن مجلده القديم لم يعد موجودًا في هذا المكتب. الملفات التي كانت في المجلد القديم ليست فيه.",
      folderLinkOut: "مجلد {{name}} رابط إلى مكان خارج هذا المكتب، لذا لم يُشغَّل {{name}}.",
      startFailed: "تعذّر تشغيل {{name}}. حاول مجددًا.",
      officeStartFailed: "لم يستطع المكتب تشغيل {{name}}. حاول مجددًا."
    },
    secretsNoWay: "لا يستطيع {{office}} تمرير أسراره المخصصة إلى وكيل، لذا لم يُشغَّل {{name}}. لتشغيل الوكلاء من دونها، أزل الأسرار من الإعدادات، المفاتيح والأسرار. ستحتاج إلى قيمها لإضافتها مرة أخرى."
  },
  conn: {
    head: {
      notSaved: "لم يُحفظ.",
      keyNotSaved: "لم يُحفظ المفتاح.",
      unconfirmed: "ربما لم يُحفظ.",
      notRemoved: "لم تتم الإزالة.",
      cannotRead: "تتعذّر القراءة."
    },
    noStore: "{{office}} غير مهيأ للاحتفاظ بالمفاتيح، لذا لم يُحفظ شيء.",
    keysUnreadable: "تتعذّر قراءة المفاتيح التي يحتفظ بها {{office}}، لذا لم يُحفظ شيء.",
    providerAddress: "في {{office}} لا يُحفظ مفتاح {{provider}} إلا مع عنوان {{provider}} نفسه. استخدم ذلك العنوان، أو أضف هذا العنوان كاتصال واجهة REST مخصصة.",
    addressHasKey: "في {{office}} لا يُنقل المفتاح المحفوظ إلى عنوان جديد. لتغيير العنوان، أدخل المفتاح مرة أخرى واحفظ.",
    notSaved: "تعذّر على {{office}} حفظ هذا الاتصال. لم يتغير شيء. حاول مجددًا.",
    keyNotSaved: "حُفظ هذا الاتصال في {{office}} من دون المفتاح الذي أدخلته. أدخل المفتاح مرة أخرى واحفظ.",
    unconfirmed: "تعذّر الوصول إلى {{office}}، لذا تعذّر تأكيد تغييرك. حين يعود المكتب، احفظه مرة أخرى بالاسم نفسه.",
    notRemoved: "تعذّر على {{office}} إزالة هذا الاتصال. ما زال في القائمة، وربما ضاع مفتاحه. حاول مجددًا، أو أدخل المفتاح مرة أخرى لتواصل استخدامه.",
    keyTooLong: "أقصى حجم للمفتاح 64 كيلوبايت. لم يُحفظ شيء.",
    test: "الاختبار غير متاح في {{office}} بعد. يمكنك اختبار الاتصال نفسه في نافذة على {{mainOffice}}.",
    keysHere: "الوكلاء في {{office}} لا يطلبون منك مفتاحًا. اضبط كل مفتاح هنا.",
    git: {
      host: {
        label: "عنوان مضيف git",
        help: "يجب أن يبدأ بـ https://. عنوان SSH لا يعمل بعد.",
        notHttps: "يجب أن يبدأ العنوان بـ https://.",
        hostOnly: "أدخل المضيف فقط، مثل https://github.com، من دون أي شيء بعده.",
        taken: "في {{office}} اتصال مستودعات Git للمضيف {{host}} من قبل. غيّر ذلك الاتصال، أو أزله أولًا."
      },
      user: {
        label: "اسم المستخدم",
        help: "اسم المستخدم الخاص بك على هذا المضيف."
      },
      token: {
        label: "رمز الوصول",
        help: "أنشئ على هذا المضيف رمز وصول يقرأ المستودعات ويكتب فيها، وقصره على المستودعات التي يحتاجها هذا المكتب. يستطيع الوكلاء في {{office}} الاستنساخ والسحب والدفع به.",
        changeNote: "يصل رمز الوصول الجديد إلى الوكيل في المرة القادمة التي يُشغَّل فيها. الوكلاء الذين يعملون الآن في {{office}} يحتفظون بالرمز القديم حتى ذلك الحين. لقطع الرمز القديم فورًا، ألغِه على {{host}}."
      },
      remove: {
        body: "يُحذف رمز الوصول المحفوظ من {{office}}. الوكلاء الذين يعملون هناك الآن يواصلون استخدامه حتى يُشغَّلوا من جديد. لقطعه فورًا، ألغِه على {{host}}."
      }
    },
    secretNote: "للكتابة فقط: لا يعرض التطبيق القيمة المحفوظة مرة أخرى.",
    empty: "الاتصال واجهة REST يصل إليها وكلاؤك عبر التطبيق.",
    userHint: "النصف الأيسر من الزوج، وهو عادةً بريد إلكتروني. مفتاحك هو النصف الأيمن.",
    storeUnreadable: "تتعذّر قراءة المفاتيح التي يحتفظ بها {{office}}. الاتصال الذي يحتاج إلى مفتاح لا يعمل للوكلاء حتى يُصلَح هذا، ولا يمكن حفظ أي شيء هنا.",
    row: {
      keyUnopened: "لا يستطيع {{office}} قراءة المفتاح المحفوظ لهذا الاتصال، لذا لا يستطيع الوكلاء استخدامه. أدخل المفتاح مرة أخرى واحفظ."
    }
  },
  accounts: {
    notYetHead: "غير متاح في المكتب بعد.",
    notYet: "الاتصال بحساباتك غير متاح في {{office}} بعد. الاتصال الذي يستخدم مفتاحًا يعمل هنا."
  },
  gpuError: "فقدت أرضية المكتب سياق معالج الرسوميات.\n\nعدد كبير جدًا من الطرفيات يستخدم المعالج الرسومي في آنٍ واحد.\nأغلق بعض طرفيات الوكلاء، أو أعِد تشغيل التطبيق، لاستعادتها.",
  errand: {
    water: [
      "أسقي النباتات 🌿",
      "أعطي النباتات رشفة ماء",
      "تكبر بسرعة!"
    ],
    window: [
      "أُدخل بعض الهواء 🍃",
      "قليل من الهواء المنعش",
      "نسمة لطيفة اليوم"
    ],
    dispenser: [
      "أجلب بعض الماء 💧",
      "استراحة ارتواء",
      "أبقى متيقّظًا"
    ],
    fridge: [
      "هل في الثلاجة شيء طيّب؟",
      "من أخذ زبادي؟",
      "أتفرّج فقط…"
    ],
    shelf: [
      "أتفقّد الرفّ 📚",
      "أثمّة جديد هنا؟",
      "كم من الأشياء الجميلة"
    ],
    bin: [
      "أتخلّص من الورق المهمَل 🗑️",
      "يوم ترتيب المكتب",
      "أرتّب قليلًا"
    ],
    smoke: [
      "الأرضية تُدير نفسها 🚬",
      "استراحة المدير.",
      "أفكّر أفكارًا كبيرة 🚬",
      "أُعلن… استراحة"
    ]
  },
  suckUp: [
    "أنجزتُ {{done}} مهمة بالفعل يا {{godName}}. زيادة؟ 🥺",
    "{{done}} مهمة أُنجزت هذا الأسبوع يا مدير!",
    "رؤية رائعة كعادتك يا مدير!",
    "كنتُ على وشك فعل ذلك تمامًا!",
    "أعجبتني ربطة عنقك اليوم يا {{godName}}",
    "أعمل بجدّ يا مدير! 💪",
    "أفضل مدير على الإطلاق. بصدق."
  ],
  gossip: [
    "هل كتب سطر شيفرة واحدًا في حياته؟",
    '"اجتماع سريع" آخر استغرق ساعة…',
    '"أفضل مدير في العالم"؟ هو من اشترى ذلك الكوب بنفسه',
    "نسب مهمتي إلى نفسه على أنها فكرته",
    "رائحة السيجار، بصراحة…",
    "سقى النبتة. نبتة واحدة. نبتته هو.",
    'أسمعتَه؟ "أُعلن… استراحة"'
  ],
  cheer: [
    "تم! ✔",
    "أتقنتُها",
    "وانتهى الأمر",
    "أطلقها 🚀",
    "واحدة أخرى انتهت",
    "سحقتُها",
    "في السجلّ"
  ],
  smallTalk: {
    project: "ما أخبار {{name}}؟",
    latest: "ما الذي انتهى العمل عليه؟",
    finished: "اكتمل العمل على «{{title}}».",
    report: "أنهيت الجزء الخاص بي.",
    thanks: "شكرًا لإبلاغي.",
    raise: [["الزيادة في الميزانية!", "بسرعة، التقط صورة للشاشة!"]],
    meeting: [
      ["ألغيت الاجتماع.", "حلقة واحدة أم المسلسل كله؟"],
      ["لماذا نقف دقيقة صمت؟", "فقدنا ساعة هنا."],
      ["اجتماع وقوفًا؟", "جلسنا للتو!"],
      ["أي اقتراح آخر؟", "نلغي الاجتماع القادم؟"],
      ["ما الذي صار آليًا؟", "الاعتذار عن التأخير."],
      ["كم وفّرنا من الوقت؟", "هل لديك ساعة لأشرح لك؟"],
      ["من يدير هذا الجدول؟", "هو الذي يديرنا الآن."],
      ["ما خطتنا لخمس سنوات؟", "العثور على محوّل HDMI."]
    ],
    cafe: [
      ["هل القهوة طازجة؟", "ما زالت تذكر شعارنا القديم."],
      ["هل القهوة قوية؟", "تحرّك نفسها بنفسها."],
      ["هل بقي بسكويت؟", "هل يُحسب الفتات؟"]
    ]
  },
  mugs: {
    empty: "لم يبقَ كوب نظيف…",
    brewing: "أُعِدّ كوبًا طازجًا",
    washing: "أغسل الكوب"
  },
  activity: {
    waiting: "ينتظر",
    needsYou: "بحاجة إليك",
    compacting: "يضغط السياق",
    looping: "يدور في حلقة، القاطع مسلَّح",
    runningFloor: "يُدير المكتب",
    idle: "خامل",
    live: {
      thinking: "يفكر",
      resumed: "استأنف العمل",
      readingInbox: "يقرأ الوارد",
      readingMessage: "يقرأ رسالة جديدة",
      startingUp: "يبدأ العمل",
      reconnecting: "يعيد الاتصال",
      breakerCleared: "زال توقف قاطع الدائرة",
      revivedAfterSleep: "عاد للعمل بعد السكون",
      startedFresh: "بدأ من جديد، لم يُعثر على الجلسة الأخيرة",
      worktreeGone: "شجرة العمل غير موجودة، يستخدم المستودع الأساسي",
      spawned: "بدأ للتو",
      awaiting: "في الانتظار",
      waitingOnYou: "ينتظرك",
      waitingOnOrchestrator: "ينتظر المنسّق",
      asking: "يطرح سؤالًا",
      using: "يستخدم {{tool}}",
      restarting: "يعيد التشغيل",
      continuing: "يتابع العمل",
      recreatingTerminal: "يعيد إنشاء الطرفية",
      switchingTo: "ينتقل إلى {{engine}}"
    }
  }
};
const stationFloor$8 = {
  packFailed: "تعذّر تحميل {{name}}، لذا يُعرَض Munder Difflin بدلًا منه. كل الوكلاء ما زالوا هنا.",
  gpuUnavailable: "تعذّر على الأرضية الحصول على سياق معالج الرسوميات.\n\nربما لا يزال المعالج الرسومي يُعاد تشغيله، أو أن عددًا كبيرًا جدًا من الطرفيات يستخدمه في آنٍ واحد.\nأغلق بعض طرفيات الوكلاء، أو أعِد تشغيل التطبيق، لاستعادة الأرضية.",
  startFailed: "تعذّر بدء الأرضية: {{error}}",
  crew: {
    chat: "كلمة سريعة",
    errand: "سأعود بعد دقيقة",
    back: "عودة إلى العمل"
  },
  data: {
    lead: "القائد",
    member: "عضو",
    onHold: "موقوف مؤقتا",
    minutes_zero: "{{count}} د",
    minutes_one: "{{count}} د",
    minutes_two: "{{count}} د",
    minutes_few: "{{count}} د",
    minutes_many: "{{count}} د",
    minutes_other: "{{count}} د",
    context: "السياق {{pct}}%",
    tokens: "{{n}} رمز",
    cost: "${{usd}}",
    field: {
      name: "الاسم",
      character: "الشخصية",
      role: "الدور",
      status: "الحالة",
      tool: "الأداة",
      station: "المحطة",
      context: "السياق",
      tokens: "الرموز",
      cost: "التكلفة",
      engine: "المحرك",
      taskTitle: "المهمة",
      unread: "غير مقروءة",
      onHold: "موقوف مؤقتا",
      timeInStatus: "في هذه الحالة"
    }
  }
};
const error$8 = {
  tag: "خطأ",
  panel: "تعذّر عرض {{where}}. بقية التطبيق تعمل كالمعتاد.",
  app: "واجه التطبيق خطأً وتوقف عن الرسم. يواصل وكلاؤك العمل.",
  tryAgain: "حاول مرة أخرى",
  reload: "أعِد تحميل النافذة"
};
const recovery$8 = {
  title: "تعطلت النافذة وأُعيد تحميلها في {{time}}.",
  body: "واصل وكلاؤك العمل. لا يُعرض مخرَج الطرفية من قبل التعطل مرة أخرى، ويظهر المخرَج الجديد كالمعتاد.",
  ok: "حسنًا"
};
const looks$8 = {
  title: "الشكل في {{theme}}",
  sub: "يستخدم {{theme}} وحده هذا الشكل. في الأرضيات الأخرى يحتفظ هذا الوكيل بشخصيته.",
  body: "الجسم",
  colours: "الألوان",
  shirt: "القميص",
  custom: "لون مخصّص"
};
const projectTheme$8 = {
  title: "اختر سِمة للمشروع",
  intro: "يبدأ المشروع الجديد على هذه الأرضية. يمكنك تغييرها لاحقًا من الإعدادات، وينتقل معها كل الوكلاء.",
  folder: "مشروع جديد في {{path}}",
  starts: "{{god}} يبدأ هذا المشروع",
  captain: "{{god}} يجلس في مقعد القائد",
  office: "أرضية المكتب الأصلية",
  starhike: "جسر المركبة الفضائية",
  create: "أنشئ المشروع",
  notEmpty: "اختر مجلدًا فارغًا للمشروع الجديد.",
  errTag: "المجلد"
};
const integrity$8 = {
  paused: "متوقف مؤقتًا",
  title: "تعذّرت قراءة {{file}}. التغييرات على هذا الملف متوقفة مؤقتًا.",
  body: "لم يكتب التطبيق فوق الملف، واحتفظ بنسخة باسم {{copy}}. أصلح الملف أو أعِد نسخة سليمة، وتعود التغييرات من تلقاء نفسها.",
  defaults: "حتى ذلك الحين يعمل التطبيق بالإعدادات الافتراضية.",
  show: "أظهر الملف",
  file: {
    config: "ملف إعداداتك (config.json)",
    tasks: "لوحة المهام (tasks.json)",
    registry: "قائمة الوكلاء (registry.json)"
  },
  saveBlocked: "لم يُحفظ: تعذّرت قراءة ملف إعداداتك، لذا التغييرات متوقفة مؤقتًا."
};
const graphics$8 = {
  auto: "تلقائي",
  gpu: "GPU",
  cpu: "المعالج فقط",
  drawing: "يرسم باستخدام: {{what}}",
  onCpu: "المعالج (CPU)",
  onCpuFallback: "المعالج (CPU)، لأن بطاقة الرسومات لم تعمل",
  onGpuNoName: "بطاقة الرسومات (GPU)؛ اسمها غير معروف بعد",
  unknown: "غير معروف؛ لم يُبلغ النظام بذلك",
  restartNeeded: "تم الحفظ. يسري «{{mode}}» بعد إعادة التشغيل.",
  restartNow: "أعِد التشغيل الآن",
  confirm: "إعادة التشغيل توقف {{count}} من الوكلاء العاملين. أتعيد التشغيل الآن؟",
  restart: "أعِد التشغيل",
  later: "لاحقًا",
  saveFailed: "تعذّر حفظ إعداد الرسومات. لم يتغيّر شيء."
};
const codexLayer$8 = {
  tag: "لم يبدأ",
  title: "لم يبدأ {{agent}}. لهذا المجلد إعدادات Codex خاصة به.",
  body: "إذا بدأ {{agent}} هنا، يحمّل Codex أيضًا هذه الملفات من المستودع دون مراجعة. يمكنها تشغيل خوادم MCP وتنفيذ خطافات وضبط قواعد الأوامر:",
  kind: {
    config: "إعدادات، يمكنها تشغيل خوادم MCP",
    hooks: "خطافات، أوامر تعمل عند أحداث الوكيل",
    rules: "قواعد الأوامر، وتحدد ما يمكنه تشغيله",
    agents: "ملفات الوكلاء، ويمكنها تشغيل خوادم MCP وتحديد تعليمات الوكيل",
    hookFiles: "ملفات الخطافات، ويمكنها تشغيل أوامر"
  },
  more: "و{{count}} من الملفات الأخرى",
  more_one: "وملف واحد آخر",
  unreadable: "لا ملفات إعدادات هنا استطاع التطبيق قراءتها؛ ويحسب المجلد احتياطًا",
  allowAll: "اسمح بهذه المجلدات وابدأ",
  trust: "اسمح بذلك فقط إذا كنت تثق بهذا المستودع. يمكنك سحب الإذن من الإعدادات، الوكلاء والنماذج.",
  allow: "اسمح بهذا المجلد وابدأ",
  notNow: "ليس الآن"
};
const history$8 = {
  prompt: "طلب",
  reply: "رد",
  start: "بداية هذه الجلسة",
  compacted: "تم ضغط المحادثة",
  loadOlder: "تحميل الأقدم",
  jump: "انتقل إلى الأحدث",
  footer: "للقراءة فقط، من سجل {{engine}} لهذه الجلسة.",
  cut: "(مختصر)",
  empty: "لا شيء بعد. يظهر السجل بعد أول رد من الوكيل.",
  unsupported: "هذا المحرّك لا يحفظ سجلًا يستطيع التطبيق قراءته. الطرفية هي السجل الوحيد.",
  readFailed: "تعذّرت قراءة السجل. سيحاول التطبيق مرة أخرى بعد قليل."
};
const where$8 = {
  history: "السجل"
};
const setupPanel$8 = {
  versionNotice: "الإصدار المثبت {{installed}}. تم اختبار هذا التطبيق مع {{pinned}}. لم يتم تغيير أي شيء.",
  title: "المتطلّبات",
  checking: "جارٍ التحقّق ممّا هو مثبَّت…",
  summary: "{{ready}} من {{total}} جاهز{{missing}}",
  summaryMissing: " · {{count}} أداة موصى بها ناقصة",
  recheck: "أعِد الفحص",
  checkingBtn: "جارٍ الفحص…",
  statusReady: "جاهز",
  statusMissing: "ناقص",
  statusNotSetUp: "غير مُعدّ",
  recommended: "موصى به",
  docs: "التوثيق ←",
  askDesc: 'يستطيع {{godName}} تثبيت الأداة الموصى بها الناقصة البالغ عددها {{count}} نيابةً عنك. هذا يملأ صندوق الإرسال لديه — ولا يعمل شيء حتى تضغط "أرسل".',
  askDescPlural: 'يستطيع {{godName}} تثبيت الأدوات الموصى بها الناقصة البالغ عددها {{count}} نيابةً عنك. هذا يملأ صندوق الإرسال لديه — ولا يعمل شيء حتى تضغط "أرسل".',
  allReady: "كل ما هو موصى به مثبَّت. المحرّكات المفردة أعلاه اختيارية — أعِدّ ما تستخدمه فقط.",
  askMichael: "اطلب من {{godName}} إعداد كل شيء",
  sections: {
    prerequisites: {
      title: "المتطلّبات",
      blurb: "الأساس الذي يُبنى عليه كل شيء آخر."
    },
    memory: {
      title: "طبقة الذاكرة",
      blurb: "استرجاع بالمعنى عبر كل ما يتعلّمه وكلاؤك."
    },
    engine: {
      title: "محرّكات الوكلاء",
      blurb: "أدوات الـCLI التي يعمل عليها وكلاؤك. تحتاج ما تستخدمه فعلًا منها — لا كلها."
    }
  }
};
const aiEngines$8 = {
  providers: "مزوّدو محرّكات الذكاء الاصطناعي (بمفتاحك)",
  providersDesc: "نقاط الاتصال المحلية والنماذج الافتراضية لمحركات OpenCode وCrush وpi.dev وQwen. مفاتيحها في التكاملات، تحت المفاتيح والأسرار. يستخدم Claude Code وCodex تسجيل الدخول الخاص بهما.",
  apiKeys: "مفاتيح API",
  setCheck: "مضبوط ✓",
  keyStoredPlaceholder: "•••••••• (مخزَّن — اكتب للاستبدال)",
  keyPlaceholder: "الصق مفتاح {{label}}",
  saved: "حُفِظ",
  failed: "فشل",
  cleared: "مُسح",
  localEndpoint: "نقطة نهاية محلية · النموذج الافتراضي (لكل محرّك)",
  defaultModelPlaceholder: "النموذج الافتراضي (مزوّد/نموذج)",
  runningOpenModels: "تشغّل نماذج مفتوحة؟ أدلّة خطوة بخطوة:",
  runOnOpenModels: "شغّل Munder Difflin على نماذج مفتوحة",
  setUpMacMini: "أعِدّه على جهاز Mac Mini",
  autoModeCaveat: "⚠ في الوضع التلقائي تعمل هذه المحرّكات بصلاحية كاملة على نظام الملفات والصدفة (بلا صندوق رملي) — مثل وضع التجاوز لدى Claude. أوقف الوضع التلقائي (عام) لتجعلها تسأل أولًا. التحقّق الحيّ الكامل باستدعاءات نماذج حقيقية ينتظر مفاتيحك أو نموذجًا محليًا."
};
const devicePicker$8 = {
  microphone: "الميكروفون",
  speaker: "السمّاعة",
  systemDefault: "افتراضي النظام",
  namesHint: "تظهر أسماء الأجهزة بعد أول جلسة صوتية تبدأها وتمنح فيها إذن الميكروفون. يُطبَّق اختيار الميكروفون في المرة القادمة التي يتصل فيها {{godName}}؛ أمّا السمّاعة فتتبدّل مباشرةً."
};
const realtimeToggle$8 = {
  talk: "تحدّث",
  connecting: "…",
  listening: "يستمع",
  speaking: "يتحدّث",
  working: "يعمل",
  helpOff: "تحدّث إلى {{godName}} — ابدأ الجلسة الصوتية",
  helpConnecting: "جارٍ الاتصال بـ {{godName}}…",
  helpListening: "يستمع — {{godName}} يسمعك (انقر للإيقاف)",
  helpSpeaking: "{{godName}} يتحدّث (انقر للإيقاف)",
  helpWorking: "{{godName}} يشغّل أداة — الميكروفون مكتوم (انقر للإيقاف)",
  noKeyTitle: "تحتاج ميزة التحدّث إلى مفتاح OpenAI API (يُستخدَم لواجهة الصوت الفورية). أضفه في الإعدادات ← الصوت.",
  whyDisabled: "لماذا التحدّث معطّل؟",
  popoverBody: "يحتاج التحدث إلى مفتاح OpenAI API. يبقى المفتاح على هذا الجهاز، وتحاسبك OpenAI بالدقيقة الصوتية.",
  setItUpNow: "أعِدّه الآن",
  createKeyAt: "أنشئ مفتاحًا في"
};
const updatesSection$8 = {
  title: "التحديثات",
  onVersion: "أنت على الإصدار v{{v}}",
  checkingDetail: "جارٍ البحث عن إصدار أحدث…",
  availableHeadline: "الإصدار v{{version}} متاح",
  availableDetail: "أنت على v{{v}}. نزّله الآن — وسيُطلَب منك إعادة التشغيل حين يجهز.",
  downloadBtn: "نزّل v{{version}}",
  downloadingHeadline: "جارٍ تنزيل v{{version}}",
  downloadingDetail: "اكتمل {{percent}}%. يمكنك مواصلة العمل؛ وإعادة التشغيل قرارك أنت.",
  downloadedHeadline: "الإصدار v{{version}} جاهز للتثبيت",
  downloadedDetail: "أعِد تشغيل Munder Difflin لإتمام التحديث من v{{v}}.",
  restartBtn: "أعِد التشغيل للتحديث",
  manualDetail: "لا تستطيع هذه النسخة تحديث نفسها — نزّلها من صفحة الإصدارات.",
  manualDetailReason: "لا تستطيع هذه النسخة تحديث نفسها ({{reason}}) — نزّلها من صفحة الإصدارات.",
  openReleaseBtn: "افتح صفحة الإصدار",
  errorHeadline: "فشل التحقّق من التحديثات",
  errorDetail: "{{message}} (أنت على v{{v}}).",
  retryBtn: "حاول مجددًا",
  latestHeadline: "v{{v}} هو أحدث إصدار",
  latestDetail: "أنت محدَّث بالفعل — لا شيء لتثبيته.",
  checkAgainBtn: "تحقّق مجددًا",
  idleDetail: "يُتحقَّق من التحديثات تلقائيًا كل 6 ساعات. تحقّق الآن إن أردت التأكّد.",
  checkBtn: "تحقّق من التحديثات",
  downloadManually: "نزّل يدويًا",
  downloadManuallyTitle: "نزّل مثبّت v{{version}} واستبدل التطبيق بنفسك",
  manualDownloadingTitle: "<b>يجري تنزيل v{{version}} في متصفّحك.</b>",
  manualDownloadingBody: "عند اكتماله، أغلق هذا التطبيق، وثبّت الإصدار الجديد فوق الحالي، ثم افتحه واختر المشروع نفسه. على {{os}}:"
};
const triggersTab$8 = {
  intro: "كل ما يمكنه بدء العمل دون أن تكتب أنت شيئًا.",
  schedules: "الجدولة",
  schedulesBlurb: "شغّل مطالبة على ساعة متكرّرة.",
  context: "السياق",
  contextBlurb: "اضغط سياق وكيل أو امسحه كلما امتلأ.",
  webhooks: "خطّافات الويب",
  webhooksBlurb: "دع نظامًا خارجيًا يرسل العمل إليك.",
  network: "الشبكة",
  networkBlurb: "ما يُسمح لزملائك في المؤسسة بالوصول إليه على هذا الجهاز."
};
const contextSection$8 = {
  cloud: {
    notYet: "محفوظة، ولا تعمل بعد. الوكلاء في {{office}} لا يُضغط سياقهم ولا يُمسح من تلقاء نفسه بعد. قواعدك محفوظة. في {{mainOffice}} تعمل كما كانت دائمًا.",
    summary: "{{rules}}، محفوظة",
    unread: "تعذّرت قراءة القواعد. تعذّر الوصول إلى {{office}}، لذا لا يوجد هنا ما يُغيَّر. لم يتغير شيء.",
    tryAgain: "إعادة المحاولة"
  },
  loading: "لحظة…",
  intro: "يعمل الضغط عندما ينتهي دور الوكيل وسياقه عند الحدّ أو فوقه. المحرك الذي لا يبلّغ عن عدد الرموز يُضغَط حسب الوقت بدلًا من ذلك. يعمل المسح حسب وقته، بعد أن يمتلئ السياق بقدر حدّه على الأقل. الحدّ 0% يعني الاعتماد على الوقت وحده.",
  compact: "ضغط",
  compactBlurb: "يلخّص السياق ليستمر الحوار.",
  clear: "مسح",
  clearBlurb: "يتخلّص من السياق. لا يُلخَّص شيء.",
  clearCaution: "المسح يرمي السياق — وهو ليس نسخة أصغر من الضغط. الوكيل في منتصف مهمة سينسى ما كان يفعله. اتركه معطّلًا ما لم تحفظ السياق بطريقة أخرى.",
  extraFocus: "تركيز إضافي",
  extraFocusHint: "يُضاف إلى أمر الضغط لدى المزوّد. تركه فارغًا يرسل الأمر مجرّدًا.",
  extraFocusPlaceholder: "ما يجب أن يحتفظ به الملخّص…",
  command: "الأمر",
  commandHint: "يُرسَل حرفيًا. تركه فارغًا يرسل أمر المسح مجرّدًا.",
  bothOff: "كلاهما معطّل",
  off: "معطّل.",
  hintEvery: "كل {{interval}}، بمجرد تجاوز السياق {{pct}}%.",
  noSoonerThan: "ليس أسرع من كل",
  contextBar: "حدّ السياق",
  contextBarHint: "كم يجب أن تمتلئ النافذة قبل السماح بالتشغيل. 0% = الوقت وحده.",
  bigWindows: "الحدّ على النوافذ الكبيرة",
  bigWindowsHint: "يُستخدَم على النوافذ بحجم مليون رمز تقريبًا، حيث تظل الشريحة الأصغر كمًّا هائلًا من النص.",
  hintCompact: "عند انتهاء دور عند {{pct}}% ({{tokens}} رمز)، أو {{large}}% ({{largeTokens}} رمز) على نافذة 1M.",
  fallbackEvery: "التوقيت الاحتياطي، للمحركات التي لا تبلّغ عن عدد الرموز",
  fallbackEveryHint: "الوكيل الذي يبلّغ عن عدد الرموز لا ينتظر هذا التوقيت. يُضغَط عندما ينتهي دوره عند الحدّ.",
  tokensSmall: "{{tokens}} رمز على نافذة 200k.",
  tokensLarge: "{{tokens}} رمز على نافذة 1M.",
  compactBarHint: "يعمل الضغط عندما ينتهي دور عند هذا الحجم.",
  zeroBarHint: "0% = الوقت وحده.",
  switchClear: "مسح عند تبديل العمل",
  switchClearBlurb: "عندما يوقَظ وكيل لعمل غير الذي يعمل عليه، وجلسته قديمة بما يكفي، يكتب ملف التسليم، ثم يُمسَح سياقه، ثم يستلم العمل الجديد.",
  switchClearHint: "عند تبديل العمل، بعد {{interval}} في جلسة واحدة.",
  switchClearAfter: "فقط بعد جلسة مدّتها",
  switchClearHeld: "ينتظر المسح ما دام للوكيل وكيل فرعي يعمل. المحرك الذي لا يملك أمر مسح يُترَك كما هو.",
  switchClearCodexSize: "يُمسَح وكلاء Codex أيضًا عندما يتجاوز ملف محادثتهم 100 ميغابايت، حتى لو كان هذا الخيار مُطفأً."
};
const schedulesSection$8 = {
  justNow: "الآن",
  ago: "قبل {{unit}}",
  "in": "خلال {{unit}}",
  summaryNone: "لا شيء",
  summary: "{{on}} من {{total}} مفعّل",
  nothingScheduled: "لا شيء مجدول بعد.",
  addSchedule: "أضف جدولًا",
  newSchedule: "جدول جديد",
  label: "التسمية",
  labelPlaceholder: "الغرض من هذا التشغيل",
  goesTo: "يذهب إلى",
  everyone: "الجميع",
  prompt: "الموجّه",
  promptPlaceholder: "يُرسَل حرفيًا في كل تشغيل.",
  fired: "عمل {{time}}",
  notFired: "لم يعمل بعد",
  next: "التالي {{time}}",
  beat: "♥ نبضة",
  noPrompt: "لا موجّه محدَّد.",
  saved: "حُفِظ",
  when: "متى",
  beatCeiling: "تتكيّف النبضة مع هدوء الأرضية، فهذا هو الحدّ الأعلى لا الفاصل الدقيق."
};
const webhooksSection$8 = {
  summaryNone: "لا شيء",
  summary: "{{count}} · {{state}}",
  live: "نشط",
  offline: "غير متصل",
  intro: "أي شخص يملك عنوان URL وسرّه يستطيع إرسال عمل إليك. لكل نقطة نهاية سرّها الخاص، فسحب الثقة من متصل واحد لا يمسّ البقية.",
  noEndpoints: "لا نقاط نهاية بعد.",
  minting: "جارٍ الإصدار…",
  addWebhook: "أضف خطّاف ويب",
  newEndpointHint: "تبدأ نقطة النهاية الجديدة معطّلة. انسخ عنوانها وسرّها ثم فعّلها.",
  unnamed: "بلا اسم",
  reachable: "يمكن الوصول إليه",
  noUrlYet: "لا عنوان بعد",
  serverOffline: "الخادم غير متصل",
  name: "الاسم",
  namePlaceholder: "من يستدعي هذا",
  postTo: "أرسل إلى",
  noAddressYet: "لا يملك هذا الطرف عنوانًا عامًّا بعد. سيظهر بمجرد أن يلتقطه النفق.",
  serverNotListening: "خادم خطّافات الويب لا يستمع، فلا يوجد عنوان يُسلَّم بعد.",
  secret: "السرّ",
  secretHint: "يعيد المتصلون هذا في ترويسة x-md-webhook-secret.",
  trust: "الثقة",
  bodySchema: "مخطّط الجسم",
  editSchema: "حرّر المخطّط",
  schemaDesc: "كيف يجب أن يبدو الجسم الوارد",
  notValidJson: "ليس JSON صالحًا — {{error}}. لم يُحفَظ شيء.",
  saved: "حُفِظ",
  saveSchema: "احفظ المخطّط",
  sure: "متأكّد؟",
  deleteIt: "احذفه",
  keep: "احتفظ به"
};
const triggersUi$8 = {
  custom: "مخصّص",
  customEllipsis: "مخصّص…",
  min: "دقيقة",
  every: "كل…",
  onDays: "في أيام…",
  at: "عند",
  weekdays: "أيام العمل",
  everyDay: "كل يوم",
  pickDayHint: "اختر يومًا واحدًا على الأقل، وإلا فلن يعمل هذا أبدًا."
};
const triggerHistory$8 = {
  justNow: "الآن",
  ago: "قبل {{unit}}",
  "in": "خلال {{unit}}",
  kindDirective: "توجيه",
  kindCommunication: "مراسلة",
  decisionPending: "بحاجة إليك",
  decisionApproved: "مقبول",
  decisionRejected: "مرفوض",
  decisionAuto: "مسموح تلقائيًا",
  emptyMessage: "(رسالة فارغة)",
  showLess: "عرض أقل",
  showAll: "اعرض كل الأحرف البالغة {{count}}",
  tailRejected: "رفضتَ هذا. لم يُرسَل شيء إلى الخلية.",
  tailNoReply: "لا ردّ بعد. {{godName}} يتولّى هذه.",
  waitingForYou: "بانتظارك",
  unnamedSource: "مصدر بلا اسم",
  from: "من",
  to: "إلى",
  unknown: "غير معروف",
  theySent: "أرسلوا",
  weReplied: "رددنا",
  weSent: "أرسلنا",
  pendingDirectiveDesc: "إن وافقت ذهب هذا إلى {{godName}}، فيشغّل الخلية عليه. وإن رفضت أُسقِط — ولا يعمل شيء.",
  pendingDesc: "إن وافقت قرأ {{godName}} هذا. وإن رفضت أُسقِط — ولا يعمل شيء.",
  approveTitle: "مرِّر هذه الرسالة إلى {{godName}}",
  oneSec: "لحظة…",
  approve: "موافقة",
  rejectTitle: "أسقِط هذه الرسالة. لا يُرسَل شيء",
  reject: "رفض",
  task: "المهمة {{id}}",
  sectionWebhooks: "خطّافات الويب",
  sectionWebhooksBlurb: "كل ما أُرسل إلى نقاط نهاية خطّافاتك، إلى جانب ما ردّ به {{godName}}.",
  heldOne: "رسالة واحدة محتجزة بانتظار موافقتك أو رفضك.",
  heldMany: "{{count}} رسائل محتجزة بانتظار موافقتك أو رفضك.",
  decideFailed: "لم يُنفَّذ ذلك. حاول مجددًا.",
  clearFailed: "تعذّر مسحه. حاول مجددًا.",
  emptyWebhookTitle: "لا رسائل خطّافات بعد.",
  emptyWebhookBody: 'حين يُرسِل شيء إلى إحدى نقاط نهايتك، يصل إلى هنا ومعه ردّ {{godName}} تحته. لم يتصل أحد حتى الآن. أضف نقطة نهاية تحت "خطّافات الويب" لتحصل على عنوان تسلّمه.',
  clearConfirm: "حذف كل الرسائل البالغة {{count}}؟ يذهب السجلّ نهائيًا.",
  deleteThem: "احذفها",
  keepThem: "احتفظ بها",
  clearHistoryTitle: "احذف سجلّ هذا القسم",
  clearHistory: "امسح السجلّ"
};
const fileTree$8 = {
  loading: "جارٍ التحميل…",
  copyPathTitle: "نسخ المسار إلى الحافظة",
  namePlaceholder: "الاسم",
  newFile: "ملف جديد",
  newFolder: "مجلد جديد",
  rename: "إعادة تسمية",
  copyPath: "نسخ المسار",
  moveToBin: "نقل إلى المهملات"
};
const fileEditor$8 = {
  file: "ملف",
  edit: "تحرير",
  preview: "معاينة",
  editTitle: "تحرير المصدر",
  previewTitle: "معاينة معروضة (للملف المحفوظ)",
  openInIde: "فتح في بيئة التطوير",
  openInIdeTitle: "افتح هذا الملف في بيئة التطوير الكاملة",
  closeTitle: "إغلاق (Esc)"
};
const gitTab$8 = {
  notARepo: "ليس مستودع git.",
  notARepoHint: "شغّل git init في طرفية الوكيل.",
  detachedHead: "HEAD منفصل",
  refresh: "تحديث",
  sectionStatus: "الحالة",
  sectionBranches: "الفروع",
  sectionLog: "السجل",
  staged: "مُدرَج",
  changes: "تغييرات",
  untracked: "غير متتبَّع",
  clean: "شجرة العمل نظيفة",
  noCommits: "لا إيداعات بعد",
  modified: "معدَّل",
  added: "مُضاف",
  deleted: "محذوف",
  renamed: "معاد التسمية",
  unmerged: "غير مدموج",
  copyPath: "نسخ المسار"
};
const fullscreenTerminal$8 = {
  showAgentList: "أظهر قائمة الوكلاء",
  hideAgentList: "أخفِ قائمة الوكلاء — طرفية بعرض كامل",
  lightTheme: "التبديل إلى السِمة الفاتحة",
  darkTheme: "التبديل إلى السِمة الداكنة",
  toggleTheme: "تبديل الوضع الداكن",
  exitFullscreen: "الخروج من وضع التركيز (Esc)",
  addAgent: "إضافة وكيل",
  respawnTitle: "إعادة الإنشاء من الجلسة الماضية: {{names}} — بالمعرّفات نفسها، وتعود الذاكرة وصناديق الوارد تلقائيًا",
  contextTitle: "السياق: {{used}} / {{limit}} رمز ({{pct}}%)",
  modelTitle: "النموذج: {{model}}",
  cliDefault: "افتراضي الـCLI",
  closeAgent: "إغلاق {{name}} — يُنهي العملية ويؤرشف الوكيل",
  ideTip: "افتح بيئة التطوير: تصفّح وحرّر الملفات في مساحة عمل {{name}}، واعرض تغييراته غير المودعة كفروقات.",
  openIdeAria: "افتح بيئة التطوير",
  openTerminalTip: "افتح تطبيق الطرفية في نظامك عند {{cwd}} — صدفة عادية داخل مجلد هذا الوكيل، منفصلة عن طرفيته الخاصة.",
  openTerminalAria: "افتح طرفية نظام في مجلد هذا الوكيل"
};
const memoryPanel$8 = {
  pill: "🧠 الذاكرة",
  pillActive: "🧠 الذاكرة",
  openTitle: "ابحث في الذاكرة المشتركة التي يبنيها وكلاؤك",
  title: "ذاكرة الخلية",
  intro: "ما يتذكّره وكلاؤك عبر الجلسات، مشتركًا بينهم. ابحث فيه بالمعنى، لا بالكلمات الحرفية فقط.",
  notSetUp: "غير مُعدّة",
  onReady: "مفعّلة · جاهزة",
  onGettingReady: "مفعّلة · تستعد…",
  turnOff: "إيقاف",
  turnOn: "تشغيل",
  notInstalled: "البحث بالمعنى غير مثبّت بعد.",
  setUpInPrereqs: "أعِدّه في المتطلّبات ←",
  plainNotesStill: "يواصل الوكلاء تدوين ملاحظات عادية من دونه.",
  searchLanguage: "لغة البحث",
  modelFast: "سريع",
  modelFastDetail: "الإنجليزية فقط · ~90 م.ب",
  modelMultilingual: "متعدّد اللغات",
  modelMultilingualDetail: "كل اللغات · ~300 م.ب",
  searchPlaceholder: "ابحث بالمعنى…",
  nothingMatched: "لا نتائج مطابقة بعد.",
  searchFailed: "تعذّر البحث"
};
const threads$8 = {
  noSubject: "(بلا موضوع)",
  empty: "لا محادثات بعد. ستظهر هنا الرسائل التي يستقبلها هذا الوكيل على شكل مواضيع.",
  less: "أقل",
  more: "المزيد",
  replyPlaceholder: "ردّ على {{name}}…",
  send: "إرسال"
};
const skillsTab$8 = {
  installed: "المثبَّتة",
  browse: "تصفّح",
  searchInstalled: "ابحث في المهارات المثبَّتة…",
  searchCatalog: "ابحث في فهرس المهارات…",
  categoryTitle: "الفئات كما ينشرها الفهرس",
  allCategories: "كل الفئات",
  allPublishers: "كل الناشرين",
  loading: "جارٍ التحميل…",
  refresh: "تحديث",
  scanning: "جارٍ الفحص…",
  noSkillsInstalled: 'لا مهارات مثبَّتة بعد. افتح "تصفّح" لترى المتاح.',
  nothingMatches: "لا شيء يطابق هذا البحث.",
  openFolder: "فتح المجلد",
  shipsWithApp: "تأتي مع التطبيق",
  deleteConfirm: "حذف {{name}}؟",
  removing: "جارٍ الإزالة…",
  uninstall: "إلغاء التثبيت",
  loadingCatalog: "جارٍ تحميل الفهرس…",
  cachedCopy: "يُعرَض نسخة مخبّأة — {{error}}.",
  matching: "{{count}} مطابقة",
  matchingFirst: "{{count}} مطابقة · يُعرَض أول {{shown}}",
  curatedBy: "من تنسيق abubakarsiddik31/claude-skills-collection",
  installing: "جارٍ التثبيت…",
  install: "تثبيت",
  learnMore: "اعرف المزيد",
  installFailed: "فشل التثبيت",
  removeFailed: "تعذّرت إزالته",
  uninstallFailed: "فشل إلغاء التثبيت",
  catalogUnreachable: "تعذّر الوصول إلى الفهرس"
};
const workersTab$8 = {
  stopping: "يتوقّف",
  working: "يعمل",
  liveWorkers: "المؤقتون العاملون الآن",
  liveIntro: "مؤقتون يبدأهم {{godName}} لمهمة واحدة لكل منهم. ينجزون المهمة، ويردّون في السلسلة، ثم يُنهون.",
  noneRunning: "لا مؤقتين يعملون الآن.",
  repliesToSlack: "يردّ على موضوع في Slack",
  stoppingEllipsis: "جارٍ الإيقاف…",
  stop: "إيقاف",
  workerIdTitle: "معرّف المؤقت / PTY",
  baseBranchTitle: "الفرع الأساس الذي قُطعت منه شجرة العمل",
  base: "الأساس: {{branch}}",
  upSinceTitle: "المدّة منذ الإنشاء",
  up: "منذ {{age}}",
  idleTitle: "المدّة منذ آخر خرج للطرفية",
  ptyGone: "اختفى pty",
  idle: "خامل منذ {{age}}",
  tokensTitle: "الرموز التراكمية (دخل+خرج+مخبّأ)",
  tokens: "الرموز {{value}}",
  uncapped: "بلا سقف",
  preserved: "أشجار العمل المحفوظة ({{count}})",
  preservedIntro: "مؤقتون انتهوا وبقي في شجرة عملهم عمل غير مدمج. يُحتفظ بهم ولا يُحذفون تلقائيًا، ويُستردّون بعد وصول العمل إلى فرعه الأساسي.",
  keptAgo: "حُفظت منذ {{age}}"
};
const memoryGraph$8 = {
  topics: "المواضيع",
  refresh: "تحديث",
  readingMemory: "جارٍ قراءة الذاكرة…",
  topicsShown: "عرض {{shown}} من {{total}} موضوعًا",
  loadingMemory: "جارٍ تحميل الذاكرة…",
  messageLinks: "{{count}} رابط رسائل",
  knowsAbout: "{{a}} يعرف عن “{{b}}”",
  messagesLast: "{{count}} رسالة · آخرها: {{act}}",
  noMemory: "لم تُسجَّل أي ذاكرة بعد.",
  legendRequest: "طلب",
  legendQuery: "استعلام",
  legendPropose: "اقتراح",
  legendAgreeDone: "موافقة/إنجاز",
  legendRefuse: "رفض",
  legendInformTopic: "إخبار/موضوع"
};
const integrations$8 = {
  where: {
    officeKey: {
      here: "لا يحتفظ هذا الكمبيوتر بمفتاح xAI. يستخدم Grok هنا تسجيل دخوله الخاص.",
      cloudLine: "يستخدم Grok في مكتبك السحابي هذا المفتاح عند عدم وجود تسجيل دخول نشط إلى xAI، ويُحتسب لكل رمز. يمكن لوكلاء Claude Code وCodex في مكتبك السحابي قراءته أيضًا. يحصل عليه الوكلاء الذين يبدأون بعد الحفظ.",
      kept: "يوجد مفتاح محفوظ في مكتبك السحابي. لن يظهر مرة أخرى.",
      removing: "يُزال من مكتبك السحابي عند الحفظ.",
      placeholder: "الصق المفتاح",
      replace: "الصق مفتاحًا جديدًا لاستبداله",
      label: "مفتاح xAI لمكتبك السحابي"
    },
    title: "أين يعمل",
    here: "هذا الكمبيوتر",
    cloud: "المكتب السحابي",
    chip: {
      here: "هذا الكمبيوتر",
      cloud: "المكتب السحابي",
      both: "كلاهما",
      off: "متوقف"
    },
    hereOn: "مفعّل. يمكن للوكلاء على هذا الكمبيوتر استخدامه.",
    hereOff: "متوقف على هذا الكمبيوتر.",
    cloudOn: "مفعّل. يمكن للوكلاء في مكتبك السحابي استخدامه، حتى أثناء سكون هذا الكمبيوتر.",
    cloudOff: "متوقف في مكتبك السحابي.",
    noOffice: "ليس لديك مكتب سحابي بعد. يشغّل وكلاءك أثناء سكون هذا الكمبيوتر.",
    rent: "استأجر مكتبًا سحابيًا",
    notSetUp: "Cloud Office غير مُعدّ. خطتك تتضمن واحدًا.",
    setUp: "إعداد",
    away: "غير متصل بهذا الكمبيوتر الآن. افتح Cloud Office من الشريط الجانبي لترى كل شيء هنا.",
    asleep: "في وضع السكون الآن. أيقظ Cloud Office لترى كل شيء هنا.",
    notYet: "غير متاح بعد",
    connHere: "مفعّل. يبقى مفتاحه على هذا الكمبيوتر.",
    connNotYet: "لا يمكن لاتصال لُصق هنا الوصول إلى مكتب سحابي بعد.",
    ghHere: "يستخدم الوكلاء على هذا الكمبيوتر رمزك.",
    keyHere: "تستخدمه المحركات على هذا الكمبيوتر التي تحتاج هذا المفتاح.",
    keyCloud: "عند التفعيل، تستخدم المحركات في مكتبك السحابي التي تقبل هذا المفتاح إياه بدل تسجيل دخولها الخاص، ويُحتسب لكل رمز. يمكن لوكلاء Claude Code وCodex في مكتبك السحابي قراءته أيضًا. يحصل عليه الوكلاء الذين يبدأون بعد الحفظ.",
    keyNotYet: "لا يمكن لمفاتيح مزودي الذكاء الاصطناعي الوصول إلى مكتب سحابي بعد.",
    secretHere: "محفوظ على هذا الكمبيوتر. يمكن لوكلائه قراءته.",
    slack: {
      answersIn: "يجيب في",
      cloudLine: "يعمل أثناء سكون هذا الكمبيوتر.",
      hereLine: "فقط أثناء تشغيل هذا الكمبيوتر.",
      now: "يجيب هنا الآن.",
      pickedForYou: "اخترناه لك.",
      notSetUp: "سيجيب Slack في {{place}} بعد إعداده.",
      moves: "ينتقل Slack إلى {{place}} عند الحفظ.",
      placeHere: "هذا الكمبيوتر",
      placeCloud: "{{office}}",
      postTitle: "يمكن للوكلاء النشر في Slack",
      postLine: "يمكن للوكلاء بدء رسالة في Slack، لا الرد فقط.",
      postOn: "يمكن للوكلاء بدء الرسائل من هنا.",
      postOff: "الوكلاء يردّون فقط من هنا.",
      postSetUp: "أعدّ Slack أولًا، ثم اختر من أين ينشر الوكلاء.",
      postNotHere: "اليوم يمكن النشر فقط من المكان الذي يجيب فيه Slack.",
      postNotSaved: "تعذّر حفظ إعداد النشر في مكتبك السحابي."
    }
  },
  nango: {
    item: {
      title: "الاتصال عبر Nango",
      line: "تكاملات مؤمّنة عبر Nango",
      connected: "{{n}} متصل"
    },
    search: "ابحث في التكاملات",
    connected: "متصل",
    all: "كل التكاملات",
    edit: "تعديل",
    remove: "إزالة",
    open: "افتح صفحته",
    card: {
      notCallable: "لا يستطيع الوكلاء استدعاءه بعد"
    },
    editNote: "تسجيل الدخول مرة أخرى إلى هذا الحساب غير متاح بعد. لاستخدام حساب آخر، أزل هذا الحساب ثم اتصل من جديد.",
    again: "تسجيل الدخول مرة أخرى",
    againLine: "سجّل الدخول إلى {{app}} مرة أخرى عبر Nango، بالحساب نفسه أو بحساب آخر. يبقى وكلاؤه ومكان تشغيله كما هما.",
    waiting: "أكمل في متصفحك. سيظهر الحساب هنا تلقائيًا بعد تسجيل الدخول.",
    againWaiting: "أكمل في متصفحك. سيتحدّث هذا تلقائيًا بعد تسجيل الدخول مرة أخرى.",
    againExpired: "انتهت مهلة صفحة تسجيل الدخول. اضغط تسجيل الدخول مرة أخرى للحصول على صفحة جديدة.",
    againFailed: "تعذر بدء تسجيل الدخول مرة أخرى. حاول مجددًا، أو أزله ثم اتصل من جديد.",
    againHere: "افتح نافذة هذا الـ Mac لتسجيل الدخول مرة أخرى.",
    againToast: "تم تسجيل الدخول إلى {{provider}} مرة أخرى.",
    done: "تم",
    connectedLine: "تم ربط {{app}}.",
    againDone: "تم تسجيل الدخول إلى {{app}} مرة أخرى."
  },
  hub: {
    head: {
      title: "التكاملات",
      summary: "مُعدّة: {{set}} · تحتاج إلى نظرة: {{look}}"
    },
    mach: {
      here: "هذا الحاسوب",
      cloud: "المكتب السحابي"
    },
    tab: {
      apps: "التطبيقات والخدمات",
      providers: "مزوّدو الذكاء الاصطناعي",
      keys: "المفاتيح والأسرار"
    },
    kind: {
      "in": "الأحداث الواردة",
      inBody: "يحدث شيء في الخارج، فيستيقظ مكتبك للتعامل معه.",
      use: "يمكن للوكلاء استخدامها",
      useBody: "يعمل وكلاؤك في خدمات أخرى، بتسجيل دخول أو رمز API.",
      count: "المفعّلة: {{n}}",
      all: "إظهار الكل"
    },
    name: {
      account: "حساب {{app}}",
      slackApp: "تطبيق Slack",
      githubGit: "GitHub لـ git و gh"
    },
    preset: {
      token: {
        use: "رمز API، يمكن للوكلاء استخدامه",
        both: "رمز API، يجلب العمل ويمكن للوكلاء استخدامه"
      }
    },
    list: {
      search: "ابحث في التطبيقات والخدمات",
      connected: "متصلة",
      elsewhere: "في مكتب آخر",
      webhooks: "خطّافات الويب",
      others: "كل التطبيقات والخدمات",
      custom: "واجهات API مخصصة",
      nango: "تسجيل الدخول عبر Nango",
      preset: "إعدادات جاهزة",
      addHook: "أضف خطّاف ويب",
      none: "لا شيء يطابق."
    },
    line: {
      "in": "تجلب العمل",
      use: "يمكن للوكلاء استخدامها",
      both: "تجلب العمل، ويمكن للوكلاء استخدامها",
      answered: "يجيب {{name}}",
      repos: "المستودعات: {{n}}",
      allRepos: "كل المستودعات",
      keyFailed: "فشل المفتاح"
    },
    chip: {
      on: "مفعّل",
      off: "متوقف",
      live: "مباشر",
      look: "تحتاج إلى نظرة",
      connected: "متصل",
      soon: "قريبًا",
      waiting: "في انتظار GitHub",
      token: "متصل برمز"
    },
    sec: {
      "in": "الأحداث الواردة",
      use: "ما يمكن للوكلاء فعله",
      activity: "النشاط"
    },
    "in": {
      off: "متوقفة. لا يشغّلها الاتصال.",
      "switch": "أيقظ مكتبي عند حدوث هذه",
      pr: "طلبات السحب",
      issues: "المشكلات",
      checks: "الفحوص الفاشلة",
      push: "عمليات الدفع",
      who: "من يجيب",
      address: "العنوان الذي تلصقه في {{app}}",
      secret: "السر",
      copy: "نسخ",
      noEvents: "لا يجلب {{app}} أحداثًا بنفسه. لإيقاظ مكتبك منه، أضف خطّاف ويب."
    },
    use: {
      gh: {
        line: "اتصال واحد. يستخدمه git وgh وواجهة GitHub API، على هذا الحاسوب وفي مكتبك السحابي.",
        connect: "اتصل بـ GitHub",
        waiting: "أكمل في متصفحك. تتحدث هذه الصفحة تلقائيًا.",
        account: "تم تسجيل الدخول إلى GitHub باسم {{who}}",
        can: "يمكنهم الاستنساخ والدفع عبر git، واستخدام gh، وقراءة المشكلات وطلبات السحب وتغييرها في هذه المستودعات.",
        adv: "GitHub Enterprise أو مضيف آخر: استخدم رمزًا",
        host: "المضيف",
        old: "لديك رمزان سابقان لـ GitHub: GitHub API ومستودعات Git. سيستمران في العمل. اتصل مرة واحدة ليحل الاتصال محلهما.",
        tokenOnly: "الصق رمزًا. يستخدمه git وgh وواجهة GitHub API.",
        tokened: "متصل برمز. يستخدمه git وgh وواجهة GitHub البرمجية. الرمز هو الذي يحدد المستودعات التي يمكنهم الوصول إليها.",
        cloudLine: "يرسل هذا نسخة من رمز هذا الحاسوب إلى مكتبك السحابي. يستخدمها git وgh وواجهة GitHub البرمجية هناك.",
        cloudNoToken: "اربط GitHub على هذا الحاسوب أولًا، أو اضبطه في نافذة على مكتبك السحابي.",
        restart: "يحصل الوكيل قيد التشغيل على الرمز الجديد عند إعادة تشغيله."
      },
      repos: "المستودعات",
      reposAll: "كل المستودعات",
      reposSel: "مستودعات محددة",
      reposMore: "غير موجود؟ أضفه في GitHub",
      agents: "أي الوكلاء",
      agentsAll: "كل الوكلاء",
      agentsSel: "وكلاء محددون",
      token: "رمز API",
      tokenSave: "لا يرى الوكلاء الرمز أبدًا.",
      customHelp: "وجّه عنوان URL الأساسي إلى أي واجهة REST API، ثم اختر كيف تريد المفتاح: رمز Bearer، أو ترويسة تسمّيها، أو ترويسة مع بادئة، أو معامل استعلام، أو مصادقة HTTP الأساسية، أو بلا مفتاح.",
      moreFields: "إعدادات أخرى",
      test: "اختبار الاتصال",
      disconnect: "قطع الاتصال",
      connect: "اتصال",
      cloudSw: "الاستخدام في المكتب السحابي",
      noAct: "يجلب webhook الأحداث فقط. لا شيء هنا يتيح للوكلاء العمل.",
      soon: "تسجيل الدخول إلى {{app}} قادم قريبًا. لا يوجد ما يُعَدّ الآن.",
      keyFailed: "فشل هذا المفتاح في الاختبار. لا يمكن للوكلاء استخدام {{app}} حتى ينجح.",
      signedIn: "يستخدم الوكلاء تسجيل دخولك إلى {{app}}. لا يرون كلمة المرور أو الرمز أبدًا."
    },
    sl: {
      what: "يكتب الناس إلى مكتبك في Slack، ويجيب الوكيل الذي تختاره في السلسلة.",
      line: "خط Slack",
      useLine: "يجيب الوكلاء عبر هذا الخط فقط. لا يُتاح Slack للوكلاء كخدمة للقراءة أو النشر في مكان آخر.",
      post: "النشر في Slack تلقائيًا",
      postLine: "نشر تحديثات لم تبدأ في Slack.",
      setup: "الإعداد: الرموز والقناة",
      bot: "رمز البوت",
      app: "رمز التطبيق",
      channel: "معرّف القناة",
      manifest: "نسخ البيان"
    },
    cl: {
      hook: "لا يستطيع المكتب السحابي استقبال استدعاءات webhook بعد."
    },
    foot: {
      idle: "لا يُحفظ شيء تلقائيًا. اضغط حفظ لتطبيق التغييرات.",
      discard: "تجاهل",
      save: "حفظ"
    },
    cancel: "إلغاء",
    prov: {
      line: "المفاتيح التي تعمل بها محركات وكلائك."
    },
    keys: {
      line: "أسرارك الخاصة التي يستخدمها الوكلاء بالاسم."
    },
    key: {
      saved: "محفوظ",
      unset: "غير معيّن"
    }
  },
  slack: {
    answersIn: {
      title: "يجيب في",
      desc: "تطبيق Slack واحد يجيب في مكتب واحد. نقله يوقف Slack أولًا حيث يجيب الآن.",
      auto: "تلقائي ({{office}} الآن)",
      here: "{{office}} (هذا الحاسوب)",
      moving: "جارٍ النقل",
      moved: {
        word: "يجيب Slack الآن في {{office}}.",
        offHere: "وهو متوقف على هذا الحاسوب.",
        offThere: "وهو متوقف في {{office}}."
      },
      still: "لم يتغير شيء. ما زال Slack يجيب في {{where}}.",
      unreachable: "تعذر الوصول إلى {{office}}.",
      refused: "رفض {{office}} ذلك.",
      badTarget: "هذا المكتب غير معروف هنا.",
      failed: "تعذر نقل Slack.",
      force: {
        word: "لا يمكن الوصول إلى {{office}}، لذا قد يكون Slack فيه ما زال يعمل.",
        text: "إذا شغّلته هنا رغم ذلك، فقد يجيب الاثنان حتى يتم الوصول إلى {{office}}، وتتوزع الرسائل بينهما.",
        button: "شغّله هنا رغم ذلك"
      },
      forced: {
        word: "يجيب Slack الآن على هذا الحاسوب.",
        text: "تعذر الوصول إلى المكتب السحابي، لذا قد يكون Slack فيه ما زال يعمل. حتى يتم الوصول إليه، قد يجيب الاثنان وتتوزع الرسائل بينهما."
      },
      missing: {
        word: "لم يُعدّ Slack بعد.",
        text: "اربط Slack على هذا الحاسوب أولًا، ثم اختر أين يجيب."
      },
      tryAgain: "حاول مجددًا",
      rowLine: "اختر المكتب الذي يجيب فيه Slack.",
      whose: "تطبيق Slack تابع لهذا الحاسوب، ويُعدّ في نافذة هذا الحاسوب. النقل يحمله إلى المكتب."
    }
  },
  errLabel: "أعطِه تسمية.",
  errId: "تعذّر اشتقاق معرّف صالح من التسمية.",
  errBaseUrl: "عنوان URL الأساسي مطلوب.",
  errBaseUrlFormat: "يجب أن يبدأ العنوان الأساسي بـhttps:// (أو http://127.0.0.1 / localhost لهدف محلي).",
  errHeader: 'اسم الترويسة يجب أن يكون من 1 إلى 64 حرفًا من A–Z أو 0–9 أو "-".',
  couldNotSave: "تعذّر الحفظ.",
  added: "أُضيف التكامل.",
  updated: "حُدِّث التكامل.",
  removed: "أُزيل “{{label}}”.",
  couldNotRemove: "تعذّرت الإزالة.",
  testFailed: "تعذّر تشغيل الاختبار.",
  connected: "✓ متصل",
  connectedWith: "✓ متصل ({{status}})",
  failed: "✕",
  backToList: "← التكاملات",
  pickTemplate: "اختر قالبًا",
  galleryDesc: "اختر ما تربطه. القالب يضبط الإعدادات الافتراضية. اختر REST مخصّص لأي شيء غير مدرَج.",
  anyHttpApi: "أي واجهة HTTP",
  "continue": "متابعة",
  backToTemplates: "← القوالب",
  needsSecret: "يحتاج {{label}}",
  publicApi: "واجهة عامة — لا يلزم سرّ",
  label: "التسمية",
  labelHint: "تظهر في قائمتك. المعرّف",
  fixed: "ثابت",
  baseUrl: "العنوان الأساسي",
  baseUrlHint: "يضبطه قالب {{label}}.",
  preset: "مضبوط مسبقًا",
  authentication: "المصادقة",
  setByTemplate: "يضبطه القالب",
  headerName: "اسم الترويسة",
  headerHint: "يُرسَل السرّ على هيئة {{header}}: <secret>.",
  saved: "حُفِظ",
  replaceKey: "استبدل المفتاح",
  pasteYour: "الصق",
  writeOnly: "للكتابة فقط",
  secretDesc: "يُشفَّر في العملية الرئيسية ولا يُعرَض ثانيةً أبدًا. لتغييره الصق مفتاحًا جديدًا — فالقديم لا يمكن قراءته مرة أخرى.",
  blankKeepsKey: "اتركه فارغًا للإبقاء على المفتاح المحفوظ.",
  availability: "الإتاحة",
  enabled: "مفعّل",
  disabled: "معطّل",
  availableToAll: "✓ متاح لكل مؤقت",
  notAvailableYet: "غير متاح للمؤقتين بعد",
  addSecretToEnable: "أضف سرًّا وفعّله ليصبح متاحًا.",
  readyOnceSaved: "جاهز بمجرد الحفظ.",
  disabledNoUse: "معطّل. لا يمكن لأي مؤقت استخدامه.",
  v1Note: "كل تكامل مفعّل يُمنح لكل مؤقت. تحديد النطاق لكل مؤقت قادم.",
  testConnection: "اختبر الاتصال",
  testing: "جارٍ الاختبار…",
  testAfterSave: "احفظ التكامل أولًا، ثم اختبر الاتصال الحيّ.",
  testLiveDesc: "يجري فحصًا حيًّا للقراءة فقط على العنوان الأساسي بالسرّ المخزَّن.",
  saveIntegration: "احفظ التكامل",
  saveChanges: "احفظ التغييرات",
  title: "التكاملات",
  titleDesc: "اربط أدوات خارجية ليتمكّن وكلاؤك من قراءتها والعمل عليها. تُخزَّن الأسرار مشفَّرة في العملية الرئيسية ولا تُعرَض ثانيةً أبدًا.",
  addIntegration: "أضف تكاملًا",
  empty: "لا تكاملات بعد. اربط GitHub أو واجهة REST مخصّصة ليتمكّن وكلاؤك من استخدامها.",
  addFirst: "أضف تكاملك الأول",
  count: "{{count}} تكاملات · {{usable}} متاحة للمؤقتين",
  needsSecretShort: "يحتاج سرًّا",
  test: "اختبار",
  edit: "تحرير",
  screen: {
    greyed: {
      inbound: {
        cloud: "لا يستقبل المكتب السحابي طلبات خطاطيف الويب بعد."
      },
      slack: {
        cloud: "لا يستقبل المكتب السحابي رسائل Slack بعد.",
        name: "رسائل Slack"
      }
    },
    title: "التكاملات",
    summary: "{{set}} مُعدّة · {{look}} تحتاج نظرة",
    orchestrator: "المنسّق",
    listLabel: "قائمة التكاملات",
    search: "ابحث في التكاملات والمفاتيح",
    filter: {
      label: "عرض",
      all: "الكل",
      look: "تحتاج نظرة"
    },
    group: {
      connected: "التطبيقات المتصلة",
      providers: "المزودون",
      chat: "تطبيقات المحادثة",
      webhooks: "خطاطيف الويب",
      apps: "التطبيقات التي يستخدمها وكلاؤك",
      keys: "المفاتيح والأسرار",
      accounts: "حساباتك"
    },
    run: {
      providers: "مزودو الذكاء الاصطناعي",
      custom: "أسرار مخصّصة"
    },
    notAdded: "لم تُضَف بعد. الوكلاء لا يرون المفتاح أبدًا.",
    addApp: "إضافة تطبيق",
    noneConnected: "لا شيء متصل بعد. اختر تطبيقًا بالأسفل.",
    webhookBadge: "خطّاف ويب",
    providerKey: {
      set: "{{name}}: المفتاح محفوظ",
      unset: "{{name}}: لا مفتاح بعد"
    },
    keysPage: {
      title: "المفاتيح والأسرار",
      line: "مفاتيح المزودين {{set}} من {{total}} · {{custom}} خاصة بك",
      chip: "{{n}} محفوظة",
      back: "كل المفاتيح والأسرار",
      noSecrets: "لا أسرار خاصة بك بعد."
    },
    addWebhook: "إضافة webhook",
    addSecret: "إضافة سر",
    newSecret: "سر جديد",
    nothingLooks: "لا شيء يحتاج نظرة.",
    needLookCount: "تحتاج نظرة: {{count}}",
    pickOne: "اختر تكاملًا من اليسار.",
    on: "يعمل",
    off: "متوقف",
    answeredBy: "يرد عليه",
    tab: {
      label: "أقسام {{name}}",
      setup: "الإعداد",
      who: "من يرد",
      activity: "النشاط"
    },
    foot: {
      idle: "لا شيء يُحفظ وحده. اضغط حفظ لتطبيق التغييرات."
    },
    chip: {
      slack: {
        off: "متوقف",
        needs: "يحتاج إعدادًا",
        events: "تنقصه أحداث",
        live: "مباشر",
        down: "غير متصل",
        starting: "يبدأ",
        moved: "في مكتب"
      },
      hook: {
        unsaved: "غير محفوظ",
        off: "متوقف",
        creating: "يبدأ",
        ready: "يعمل",
        failed: "يحتاج نظرة",
        removing: "يُحذف عند الحفظ"
      },
      conn: {
        off: "متوقف",
        needsKey: "يحتاج مفتاحًا",
        failed: "يحتاج نظرة",
        passed: "يعمل",
        ready: "يعمل",
        removing: "يُحذف عند الحفظ",
        unsaved: "غير محفوظ"
      },
      key: {
        saved: "محفوظ",
        unset: "غير مضبوط",
        pending: "غير محفوظ"
      }
    },
    line: {
      off: "متوقف",
      starting: "يبدأ",
      slackMoved: "يجيب في {{office}}.",
      slackMovedElsewhere: "يجيب في مكتب آخر.",
      answeredBy: "يرد عليه {{name}}",
      offAnsweredBy: "متوقف. عند تشغيله يرد عليه {{name}}",
      liveIn: "مباشر في {{team}}",
      addedOnSave: "يُضاف عند الضغط على حفظ",
      removedOnSave: "يُحذف عند الضغط على حفظ",
      hookFailed: "تعذّر إنشاء عنوانه",
      hookCreating: "يجري إنشاء عنوانه",
      customSecret: "يستطيع كل وكيل قراءته",
      conn: {
        off: "متوقف. لا يستطيع الوكلاء استدعاءه",
        needsKey: "يحتاج مفتاحه",
        failed: "فشل المفتاح في الاختبار",
        passed: "متصل، نجح الاختبار",
        ready: "متصل"
      }
    },
    slack: {
      needsEvents: "تنقصه أحداث: {{events}}",
      checkAgain: "افحص مرة أخرى",
      workspace: "مساحة عمل {{team}}"
    },
    who: {
      webhookLead: "من يتلقى استدعاء هذا الـ webhook. أي webhook بلا وكيل خاص به يذهب إلى الوكيل الافتراضي أدناه. إذا توقف ذلك الوكيل يرد {{godName}}.",
      thisWebhook: "هذا الـ webhook",
      defaultShared: "مشترك بين كل webhook لا يسمّي وكيلًا."
    },
    key: {
      value: "المفتاح",
      replace: "قيمة جديدة",
      stored: "محفوظ. اكتب قيمة جديدة لاستبداله"
    },
    conn: {
      removeOnSave: "يُحذف هذا الاتصال عند الضغط على حفظ."
    },
    activity: {
      reading: "جارٍ القراءة",
      empty: "لا شيء بعد",
      emptyLine: "ما يدخل ويخرج عبر هذا التكامل يظهر هنا، الأحدث أولًا.",
      unsaved: "يبدأ بعد حفظه.",
      fallback: {
        "in": "وصل شيء",
        out: "خرج شيء",
        error: "فشل شيء",
        info: "حدث شيء"
      }
    },
    addSheet: {
      customApi: "تكامل API مخصص",
      webhook: {
        github: "المشكلات وطلبات الدمج والدفعات",
        linear: "المشكلات والتعليقات من Linear",
        telegram: "رسائل إلى بوت Telegram الخاص بك",
        custom: "أي خدمة تستطيع استدعاء عنوان ويب"
      }
    }
  },
  accounts: {
    confirmLine: "لربط حساباتك، أكّد هذا الحاسوب.",
    tilesHead: "غير متصلة بعد",
    viaNango: "ستسجّل الدخول عبر Nango، شريكنا في الربط.",
    gmailSendOnly: "هذا الاتصال يرسل البريد فقط. لكي يقرأ الوكلاء بريدك، اربط Gmail داخل المحرّك نفسه: موصّل Gmail في claude.ai لـ Claude Code، أو إضافة Gmail في Codex.",
    tile: {
      "google-mail": "إرسال البريد",
      "google-calendar": "قراءة أحداث التقويم وتغييرها",
      "google-drive": "قراءة الملفات التي ينشئها وكلاؤك فقط وتغييرها",
      notion: "قراءة الصفحات التي تشاركها وتغييرها",
      github: "قراءة المستودعات والمشكلات وتغييرها",
      linear: "قراءة المشكلات وتغييرها",
      jira: "قراءة المشكلات وتغييرها",
      slack: "قراءة الرسائل وإرسالها"
    },
    tileOther: "قراءة وتغيير ما تسمح به عند تسجيل الدخول",
    notCallable: "يمكنك ربطه، لكن الوكلاء لا يستطيعون استخدامه بعد",
    everyAgent: "كل وكيل",
    useOnMac: "الاستخدام على حاسوب Mac هذا",
    useInCloud: "الاستخدام في المكتب السحابي",
    agentsMac: "الوكلاء على حاسوب Mac هذا",
    agentsCloud: "الوكلاء في مكتبك السحابي",
    allAgents: "كل الوكلاء",
    allAgentsOn: "مشغّل لكل وكيل في هذا المكتب",
    desc: "{{line}}. إذا شغّلته لوكيل، يتصرف هذا الوكيل باسمك هناك.",
    macOff: "الاستخدام على حاسوب Mac هذا متوقف، لذلك لا يستطيع أي وكيل هنا استخدامه.",
    cloudOff: "الاستخدام في المكتب السحابي متوقف، لذلك لا يستطيع أي وكيل هناك استخدامه.",
    noOffice: "لا يستخدمه أي مكتب سحابي بعد.",
    asleep: "أيقظ مكتبك السحابي لتغيير هذه الإعدادات.",
    unreachable: "تعذّر الوصول إلى مكتبك السحابي، لذلك لا يمكن تغيير هذه الإعدادات الآن.",
    macAgentsHere: "هؤلاء وكلاء حاسوب Mac هذا. افتح نافذة حاسوب Mac هذا لتغييرهم.",
    disconnectHere: "افتح نافذة حاسوب Mac هذا لقطع الاتصال",
    disconnectSub: "يزيله من حاسوب Mac هذا ومن مكتبك السحابي",
    comingSoon: "قريبًا",
    notAvailable: "غير متاح بعد",
    partSaved: "لم يُحفظ بعض هذه التغييرات. تُظهر مفاتيح التبديل ما هو محفوظ الآن. حاول مجددًا.",
    keysCloud: "{{inCloud}} من {{count}} خاصة بك في مكتبك السحابي",
    keysMac: "{{count}} خاصة بك على حاسوب Mac هذا",
    more: "المزيد",
    key: {
      inCloud: "توجد نسخة في مكتبك السحابي.",
      onlyHere: "على حاسوب Mac هذا فقط.",
      reserved: "على حاسوب Mac هذا فقط. يحتفظ مكتبك السحابي بهذا الاسم لنفسه. لاستخدام المفتاح هناك، أضفه باسم آخر.",
      reservedSent: "توجد نسخة في مكتبك السحابي، لكنه يحتفظ بهذا الاسم لنفسه، لذا لا يحصل عليها الوكلاء. أوقفه لإزالة تلك النسخة.",
      unreachable: "لم يُحفظ. تعذّر الوصول إلى مكتبك السحابي. المفتاح ما زال على حاسوب Mac هذا.",
      refused: "لم يُحفظ. لم يقبل مكتبك السحابي النسخة. حاول مجددًا."
    }
  },
  officeHooks: {
    move: {
      busy: "احفظ تغييرات الـ webhook الأخرى أو تجاهلها أولًا، ثم اختر أين يصل هذا.",
      toCloud: "ينتقل إلى مكتبك السحابي عند الضغط على حفظ، مع سر جديد. بعدها الصق عنوانه الجديد والسر في التطبيق الآخر.",
      toHere: "ينتقل إلى هذا الحاسوب عند الضغط على حفظ، مع سر جديد. بعدها الصق عنوانه الجديد والسر في التطبيق الآخر.",
      keptHere: "لم يقبل مكتبك السحابي {{name}}، لذا يبقى على هذا الحاسوب.",
      keptCloud: "تعذر حفظ {{name}} على هذا الحاسوب، لذا يبقى في مكتبك السحابي.",
      rowCloud: "ينتقل إلى المكتب السحابي عند الحفظ",
      rowHere: "ينتقل إلى هذا الحاسوب عند الحفظ"
    },
    notAvailable: {
      word: "غير موجود في هذه النسخة",
      text: "هذه النسخة لا تستطيع إرسال نداءات webhook إلى Cloud Office. لم يتغير شيء."
    },
    reading: "جارٍ قراءة Cloud Office الخاص بك.",
    unreachable: {
      word: "لم نصل إلى Cloud Office الخاص بك",
      text: "هذه آخر قائمة أعطاها. لم يتغير شيء.",
      said: "قال: {{error}}"
    },
    tryAgain: "حاول مرة أخرى",
    removedOnSave: "يختفي هذا الـ webhook عند الضغط على حفظ.",
    switchLabel: "تشغيل {{name}} في Cloud Office الخاص بك",
    who: {
      label: "من يجيب",
      orchestrator: "منسق المكتب",
      orchestratorNamed: "{{name}}، منسق المكتب"
    },
    address: {
      label: "العنوان الذي تلصقه في التطبيق الآخر",
      info: "يخدم مكتبك هذا العنوان طوال تشغيله، حتى لو كان هذا التطبيق مغلقًا."
    },
    secret: {
      label: "السر",
      once: "انسخه الآن، لن يظهر مرة أخرى.",
      set: "هناك سر محفوظ. يحتفظ مكتبك به ولا يعيده.",
      none: "لا يوجد سر بعد."
    },
    mode: {
      label: "ما الذي يمر",
      info: "الوضع الصارم يحتجز كل رسالة حتى توافق.",
      choice: {
        strict: "احتجز كل رسالة من أجلي",
        "allow-all": "اترك كل شيء يمر",
        "communication-only": "اترك الرسائل تمر واحتجز العمل"
      }
    },
    held: {
      title: "في انتظار موافقتك: {{n}}",
      none: "لا شيء في الانتظار.",
      from: "من {{name}}",
      someone: "متصل بلا اسم",
      approve: "موافقة",
      decline: "رفض",
      failed: "لم نصل إلى مكتبك. لم يتغير شيء."
    },
    landsIn: {
      label: "يصل إلى",
      here: {
        title: "هذا الحاسوب",
        sub: "تصل النداءات هنا طوال بقاء هذا الحاسوب مستيقظًا."
      },
      cloud: {
        title: "المكتب السحابي",
        sub: "تصل النداءات إلى مكتبك، حتى لو كان هذا التطبيق مغلقًا.",
        none: "ليس لديك Cloud Office بعد. يستقبل النداءات حتى أثناء نوم هذا الحاسوب.",
        notYet: "غير ممكن بعد. لا يستطيع Telegram توجيه روبوته إلا إلى هذا الحاسوب."
      },
      rent: "استأجر Cloud Office"
    },
    error: {
      officeUnreachable: "لم نصل إلى Cloud Office الخاص بك. لم يتغير شيء.",
      tooOld: "لا يستطيع Cloud Office الخاص بك استقبال نداءات webhook بعد. سيستقبلها بعد تحديثه القادم.",
      noSecretStore: "لا يستطيع مكتبك حفظ سر بعد، لذلك لم يُحفظ شيء.",
      badSecret: "هذا السر أطول مما يقبله مكتبك. لم يُحفظ شيء.",
      notSaved: "لم يحفظ مكتبك ذلك. حاول مرة أخرى."
    }
  }
};
const kanban$8 = {
  count: "{{count}} مهمة",
  newWorkHint: "عمل جديد؟ أرسله إلى {{godName}} (تبويب المراقبة)",
  colTodo: "للتنفيذ",
  colDoing: "قيد التنفيذ",
  colBlocked: "معطَّل",
  colDone: "منجَز",
  openTaskDetails: "افتح تفاصيل المهمة",
  needsYouTitle: 'بانتظار إجابتك — راجع تبويب "اسألني"',
  dismissTitle: "تجاهل هذه المهمة (تُزال من اللوحة)",
  dismissAria: "تجاهل المهمة",
  taskTitle: "المهمة",
  unassigned: "غير مُسنَدة",
  noDescription: "(لا وصف على هذه البطاقة)",
  humanQA: "أسئلة وأجوبة بشرية",
  awaitingAnswer: "بانتظار إجابتك — تبويب اسألني",
  dependsOn: "يعتمد على",
  assign: "إسناد",
  priority: "الأولوية {{level}}/5"
};
const queueComposer$8 = {
  recording: "● يسجّل — انقر إيقاف للتفريغ النصي",
  transcribing: "جارٍ التفريغ النصي…",
  voice: "صوت",
  busyQueued: "{{name}} مشغول — {{count}} في الطابور",
  heldFloor: "محتجز — التسليم موقوف على مستوى الأرضية",
  heldDraft: "محتجز — طرفية {{name}} فيها نص لم يُرسل على موجّه الإدخال",
  heldPicker: "محتجز — منتقي أوامر مائلة مفتوح في طرفية {{name}}",
  heldExited: "محتجز — طرفية {{name}} انتهت",
  heldPrompt: "محتجز: {{name}} يطلب إذنًا أو إجابة في طرفيته. أجب هناك، فلا شيء يُكتب فيها",
  wakeUnconfirmed: "غير مؤكد: كُتب بريد إلى {{name}} دون ما يدل على أنه استُلم. لا يُكتب مرة أخرى من تلقاء نفسه",
  wakeUnconfirmedTitle: "اكتب هذا البريد إلى {{name}} مرة أخرى. راجع طرفيته أولًا: ربما وصل بالفعل.",
  sendingOneByOne: "جارٍ الإرسال إلى {{name}} واحدة تلو الأخرى…",
  pausedTitle: 'التسليم التلقائي موقوف للأرضية كلها. استأنفه من مركز القيادة، أو استخدم "أرسل الآن" على رسالة أدناه.',
  dropToAttach: "أفلِت للإرفاق",
  queue: "الطابور",
  closePicker: "أغلق المنتقي",
  recoverPrompt: "استعد الموجّه",
  clearAllTitle: "امسح كل الرسائل المصفوفة",
  clearAll: "امسح الكل",
  removeAttachment: "أزِل المرفق",
  messagePlaceholder: "راسِل {{name}}",
  busyPlaceholder: "{{name}} مشغول — أضِف رسالة إلى الطابور",
  files: "ملفات",
  folder: "مجلد",
  collapse: "اطوِ هذه الرسالة",
  showFull: "اعرض الرسالة كاملة",
  seeLess: "عرض أقل",
  seeMore: "عرض المزيد",
  sendNowTitle: "سلّم هذه الرسالة رغم إيقاف التسليم التلقائي. تنتقل إلى مقدّمة الطابور وتُكتَب فور تفرّغ الطرفية.",
  sendNow: "أرسل الآن",
  sendingWhenFree: "سيُرسَل عند التفرّغ…",
  boxGoneChip: "ربما أُرسلت بالفعل",
  boxGoneTitle: "أُعيد تشغيل {{name}} قبل أن يعرف التطبيق هل وصلت هذه الرسالة. راجع المحادثة، ثم اكتبها مرة أخرى أو احذفها. لا يُرسَل ما بعدها حتى ذلك الحين.",
  movedChip: "غير مؤكد",
  movedTitle: "كُتبت في طرفية {{name}} وضُغط Enter، لكن {{name}} لم يستلمها كطلب: ربما أجاب Enter عن شيء على شاشته. لا تُكتب مرة أخرى من تلقاء نفسها. راجع الطرفية، ثم اكتبها مرة أخرى أو احذفها. لا يُرسَل ما بعدها حتى ذلك الحين.",
  stuckChip: "عالقة في مربع الإدخال",
  stuckTitle: "كُتبت في طرفية {{name}} ولم تُرسَل. لا يُرسَل ما بعدها حتى تُرسَل هي.",
  pressReturn: "اضغط Return",
  pressReturnTitle: "اضغط مفتاح الإرسال مرة أخرى. يُرسَل النص الموجود في المربع كما هو.",
  typeAgain: "اكتبها مجددًا",
  typeAgainTitle: "اكتب الرسالة كاملة مرة أخرى. امسح مربع الإدخال أولًا، وإلا اندمج النصّان.",
  removeFromQueue: "أزِل من الطابور",
  ffNoKeyTitle: "يحتاج الإملاء إلى مفتاح Groq API مجاني. انقر لإضافته.",
  ffStopTranscribe: "إيقاف وتفريغ نصي",
  ffTitle: "التدفّق الحر — أملِ في الطابور. انقر، أو اضغط مع الاستمرار على Option (⌥).",
  stop: "إيقاف",
  ffHowEnable: "كيف أفعّل الإملاء الصوتي؟",
  ffSetupTitle: "إعداد الإملاء الصوتي",
  ffSetupIntro: "تحدّث بدل الكتابة. تتولّى Groq التفريغ النصي، وطبقتها المجانية تغطّي هذا — بلا بطاقة وبلا تكلفة.",
  ffCreateKey: "أنشئ مفتاحًا مجانيًا من",
  ffPasteKey: "الصقه أدناه واحفظه",
  ffClickOrHold: 'انقر "صوت"، أو اضغط مع الاستمرار على مفتاح Option الأيمن للتحدّث',
  ffHoldHint: "اضغط عليه وحده لحظةً للبدء؛ وأفلته ليُفرَّغ النص في المحرّر حيث يمكنك التعديل قبل الإرسال. يعمل أي من مفتاحَي Option، وتصل تركيبات Option+مفتاح إلى الطرفية كما هي."
};
const idePanel$8 = {
  workspace: "مساحة عمل {{name}}",
  workspaceInferred: "لم يُسمَّ أي وكيل عند فتح بيئة التطوير — يُعرَض مساحة عمل {{name}} (التحديد الحالي)",
  assumed: "مفترَض",
  noAgent: "لا وكيل",
  noWorkspace: "لا مساحة عمل",
  closeIde: "إغلاق بيئة التطوير (Esc)",
  expandGit: "وسّع لوحة git",
  collapseGit: "اطوِ لوحة git — مساحة أكبر لشجرة الملفات",
  rail: {
    changes: "التغييرات",
    history: "السجل",
    compare: "مقارنة"
  },
  refresh: "تحديث",
  files: "ملفات",
  rev: "مراجعة",
  img: "صورة",
  diff: "فروقات",
  discardChanges: "تجاهل التغييرات",
  tabDirtyClose: "إغلاق. سيُطلب منك حفظ التغييرات أو تجاهلها أولًا.",
  closeTab: "إغلاق التبويب",
  loadingDiff: "جارٍ تحميل الفروقات…",
  binaryDiff: "ملف ثنائي — لا فروقات نصية",
  workingTree: "شجرة العمل",
  refreshDiff: "تحديث الفروقات",
  mdSourceOnly: "المصدر فقط",
  mdSplit: "المصدر + المعاينة",
  mdPreview: "معاينة معروضة",
  code: "شيفرة",
  split: "تقسيم",
  preview: "معاينة",
  viewImage: "عرض الصورة",
  copyPath: "نسخ المسار",
  saveTitle: "حفظ (Cmd/Ctrl+S)",
  saved: "حُفِظ",
  save: "حفظ",
  switchWorkspace: "تبديل",
  switchBlocked: "احفظ تغييراتك قبل تبديل مساحة العمل",
  closeBlocked: "احفظ تغييراتك قبل إغلاق المحرر",
  unsaved: {
    title: "تغييرات غير محفوظة",
    tabBody: "ستضيع تغييراتك على {{file}} إذا أغلقته دون حفظ.",
    ideBody: "في هذه الملفات تغييرات لم تحفظها. ستضيع إذا أغلقت المحرر دون حفظ.",
    cancel: "إلغاء",
    closeWithout: "إغلاق دون حفظ",
    saveAndClose: "حفظ وإغلاق",
    discardAll: "تجاهل الكل وإغلاق",
    saveAll: "حفظ الكل وإغلاق",
    saving: "جارٍ الحفظ…",
    failed: "تعذّر حفظ {{files}}. لم يُغلق شيء."
  },
  detach: "فصل",
  detachTitle: "افتح بيئة التطوير في نافذة خاصة بها. كل ملف تفتحه من المكتب يذهب إليها بعد ذلك.",
  attach: "إرجاع",
  attachTitle: "أعد بيئة التطوير إلى نافذة المكتب مع تغييراتك غير المحفوظة. إغلاق هذه النافذة يفعل الشيء نفسه.",
  openBlocked: "{{file}} في مساحة عمل {{name}}. احفظ تغييراتك هنا أو تخلص منها أولا، ثم افتحه مرة أخرى.",
  detachFailed: "تعذر فتح بيئة التطوير في نافذة خاصة. تبقى هنا مع تغييراتك.",
  attachFailed: "لم تستعد نافذة المكتب بيئة التطوير. تبقى هنا مع تغييراتك. حاول مرة أخرى.",
  here: "الحالية",
  emptyWhy: "يفتح المحرر على دليل عمل أحد الوكلاء، ولا يملك أي وكيل في هذه النافذة دليل عمل بعد.",
  emptyStep1: "أضف وكيلاً من الشريط الجانبي.",
  emptyStep2: "حدد له دليل عمل أثناء إضافته.",
  emptyStep3: "افتح المحرر مرة أخرى من ذلك الوكيل.",
  nothingOpen: "لا شيء مفتوح",
  nothingOpenHow: "اختر ملفاً من الشجرة، أو ابحث عن ملف بالاسم، أو افتح ملفاً معدلاً لقراءة الفرق."
};
const gitPanes$8 = {
  jumpConfirm: 'نقل المستودع إلى {{sha}} ("{{subject}}")؟\n\nهذا يفصل HEAD. يُمنع تلقائيًا إذا كانت الشجرة غير نظيفة أو كان وكيل في منتصف عمله.',
  nowAt: "الآن عند {{sha}} (HEAD منفصل)",
  loadingHistory: "جارٍ تحميل السجل…",
  loadOlder: "تحميل الأقدم…",
  checkoutTitle: "اسحب هذا الإيداع (HEAD منفصل)",
  jumpHere: "انتقل إلى هنا",
  loadingFiles: "جارٍ تحميل الملفات…",
  noFileChanges: "لا تغييرات في الملفات (دمج؟)",
  comparing: "جارٍ المقارنة…",
  switchConfirm: "تبديل هذا المستودع إلى '{{head}}'؟\n\nيُمنع تلقائيًا إذا كانت الشجرة غير نظيفة أو كان وكيل في منتصف عمله.",
  switchedTo: "تم التبديل إلى {{head}}",
  baseTitle: "الأساس — الفرع الذي تقارن به",
  swapTitle: "بدّل الأساس ↔ المقارَن",
  compareTitle: "المقارَن — الفرع الذي تعرض تغييراته",
  aheadBehind: "'{{head}}' متقدّم بـ{{ahead}} ومتأخّر بـ{{behind}} عن '{{base}}'",
  modeThreeTitle: "يعرض ما يُضيفه الفرع المقارَن منذ السلف المشترك (بأسلوب PR). انقر لعرض الفرق الحرفي ذي النقطتين.",
  modeTwoTitle: "يعرض الفرق الحرفي بين حالتَي الفرعين. انقر للعرض بأسلوب PR (ما يُضيفه المقارَن).",
  sinceCommonAncestor: "منذ السلف المشترك",
  literalDifference: "الفرق الحرفي",
  switchToTitle: "اسحب '{{head}}'",
  switchTo: "بدّل إلى {{branch}}",
  noDifferences: "لا فروقات"
};
const imagePreview$8 = {
  fitTitle: "تصغير الصورة لتناسب اللوحة",
  oneToOneTitle: "عرض كل بكسل بمقياس 1:1 (مرّر للتنقّل)",
  fit: "ملاءمة",
  viewSourceTitle: "فتح شيفرة SVG في المحرّر",
  viewSource: "عرض المصدر",
  loading: "جارٍ تحميل الصورة…",
  decodeFailed: "تعذّر فك ترميز هذه الصورة — قد يكون الملف تالفًا أو امتداده خاطئًا"
};
const team$8 = {
  approval: {
    wantsToSend: "{{godName}} من {{machine}} يريد إرسال عمل إلى خليتك",
    allowOnce: "اسمح مرة واحدة",
    notNow: "ليس الآن",
    decline: "رفض",
    alwaysAllow: "اسمح دائمًا من {{name}}",
    more: "المزيد",
    waiting: "{{count}} في الانتظار",
    allowAll: "اسمح للكل",
    declineAll: "ارفض الكل",
    empty: "لا شيء ينتظر منك.",
    expired: "انتهت صلاحيته دون رد",
    expiredAt: "انتهت {{at}}",
    badgeMessage: "رسالة",
    badgeWork: "طلب عمل",
    from: "{{name}} على {{machine}}",
    allow: "سماح",
    dismiss: "تجاهل"
  },
  connection: {
    connected: "متصل",
    connecting: "جارٍ الاتصال",
    reconnecting: "إعادة الاتصال",
    reconnectingAttempt: "إعادة الاتصال، المحاولة {{count}}",
    offline: "غير متصل",
    networkBlocked: "محظور من شبكتك",
    hint: "اتصالك ببقية الفريق",
    networkBlockedHint: "جدار حماية على هذه الشبكة يحجب اتصالك بفريقك. ستنتظر الرسائل وتُرسل حين يزول الحجب.",
    stopped: {
      suspended: "موقوف مؤقتًا",
      removed: "تمت الإزالة",
      entitlement: "الفوترة غير نشطة",
      unknown: "متوقف",
      moved: "انتقل إلى جهاز آخر",
      elsewhere: "على جهاز آخر"
    }
  },
  detail: {
    theyAllow: "ما يسمحون به",
    youAllow: "ما تسمح لهم به",
    theyAllowBlurb: {
      blocked: "يوافق {{name}} على كل شيء يدويًا، لذا ينتظر ما ترسله موافقتهم.",
      agentsOnly: "يمكنك التحدث إلى {{godName}} الخاص بـ{{name}}، لكن العمل الذي ترسله ينتظر موافقتهم.",
      open: "يصل العمل الذي ترسله إلى وكلاء {{name}} دون انتظار."
    },
    theirsToChange: "وحده {{name}} يمكنه تغيير هذا من جهازه. لا يمكنك أنت، ولا المسؤول.",
    messageTheirMichael: "أرسل رسالة إلى {{godName}} الخاص بهم",
    blockedReason: "{{name}} لا يقبل أي شيء في الوقت الحالي.",
    whatCrosses: "ما الذي يمكن أن يعبر"
  },
  empty: {
    title: "أنت الوحيد هنا حتى الآن",
    staleTitle: "تعذّر عرض فريقك الآن",
    staleBody: "أنت غير متصل. سيظهر فريقك هنا عند عودة الاتصال.",
    body: "اطلب من المسؤول رمز دعوة وسلّمه لمن ينبغي أن ينضم."
  },
  level: {
    blocked: {
      label: "محظور",
      blurb: "اسألني قبل أن يصل أي شيء إلى الخلية.",
      consequence: "لا شيء يصل إلى وكلائك حتى توافق عليه."
    },
    agentsOnly: {
      label: "الوكلاء فقط",
      blurb: "المحادثة تمر، والأوامر تحتاج موافقتي.",
      consequence: "يمكن لزملائك التحدث إلى {{godName}} الخاص بك، لكن لا يمكنهم تكليفه بعمل."
    },
    open: {
      label: "مفتوح",
      blurb: "الرسائل والأوامر والمحادثات كلها تمر.",
      consequence: "يمكن لزملائك إرسال العمل مباشرة إلى وكلائك."
    }
  },
  network: {
    title: "الشبكة",
    blurb: "ما يُسمح لزملائك بالوصول إليه على هذا الجهاز. يُفرَض هنا، لا من قِبل المسؤول.",
    overrides: "من يختلفون عن هذا",
    reset: "إعادة تعيين",
    overridesHint: "الجميع عدا هؤلاء يتبعون الإعداد أعلاه. إعداد {{org}} الافتراضي نقطة بداية فقط.",
    statusNarrows: "تُطبَّق حالتك فوق هذا. يمكنها إغلاق اتجاه فقط، ولا يمكنها فتحه.",
    followOrg: "العودة إلى إعداد الفريق"
  },
  revoked: {
    reconnect: "أعد الاتصال",
    continueSolo: "تابع بدون الفريق",
    enterCode: "أدخل رمزًا جديدًا",
    signOut: "تسجيل الخروج",
    signOutConfirm: "اضغط مرة أخرى لتسجيل الخروج",
    signOutHint: "يسجّل هذا الجهاز الخروج من حسابك وترخيصك ورمز فريقك، ثم يفتح شاشة تسجيل الدخول لتستخدم حسابًا آخر. يبقى عملك ووكلاؤك وإعداداتك.",
    suspended: {
      pill: "موقوف مؤقتًا",
      title: "وصولك إلى {{org}} موقوف مؤقتًا",
      body: "أوقف أحد المسؤولين اتصالك مؤقتًا. مقعدك ما زال لك وكل ما على هذا الجهاز لم يُمَس.",
      note: "بعد أن يرفع المسؤول الإيقاف من لوحة التحكم، اضغط أعد الاتصال."
    },
    removed: {
      pill: "تمت الإزالة",
      title: "لم تعد عضوًا في {{org}}",
      body: "تم تحرير مقعدك، فلم يعد هذا الجهاز جزءًا من الفريق. عملك المحلي ووكلاؤك وإعداداتك لم تُمَس."
    },
    entitlement: {
      pill: "الفوترة غير نشطة",
      title: "فوترة {{org}} غير نشطة",
      body: "فوترة مؤسستك غير نشطة، لذا توقفت الشبكة لجميع أعضائها. لم يتغير شيء على هذا الجهاز ولم تفقد شيئًا.",
      note: "اطلب من المسؤول إضافة بطاقة في لوحة التحكم."
    },
    moved: {
      pill: "انتقل",
      title: "انتقل مقعدك في {{org}} إلى جهاز آخر",
      body: "استُخدم رمز مقعدك على جهاز آخر، فأصبح المقعد هناك وغادر هذا الجهاز الفريق. عملك المحلي ووكلاؤك وإعداداتك لم تُمَس.",
      note: "لإعادته إلى هنا، احصل على رمز جديد من صفحة فريقك وأدخله."
    },
    unknown: {
      pill: "متوقف",
      title: "لم يعد هذا الجهاز متصلًا بـ {{org}}",
      body: "توقف فريقك عن السماح لهذا الجهاز بالدخول. غالبًا يعني ذلك أن مقعدك انتقل إلى جهاز آخر، أو أن مسؤولًا أوقفه مؤقتًا أو أزاله. عملك ووكلاؤك وإعداداتك هنا بأمان.",
      note: "اضغط أعد الاتصال للتحقق مجددًا. إذا استمر التوقف، فاسأل مسؤول فريقك، أو سجّل الخروج لاستخدام حساب أو رمز آخر."
    },
    lease: {
      pill: "أعد الاتصال",
      title: "أعد الاتصال للمتابعة",
      body: "لم يتمكن هذا الجهاز من الوصول إلى {{org}} منذ {{since}}. أعد الاتصال لنتحقق من أنك ما زلت في الفريق."
    }
  },
  degraded: {
    banner: "تعذّر الوصول إلى فريقك منذ {{since}}"
  },
  seats: "{{used}} من {{total}} مقعد مستخدم",
  staleBar: "إعادة الاتصال. قد تكون حالة الاتصال غير محدّثة.",
  staleBarSince: "إعادة الاتصال. آخر مزامنة {{time}}. حالة الاتصال غير معروفة حتى يعود الاتصال.",
  staleBlocked: "هذه الشبكة تحجب الاتصال المباشر بفريقك. الرسائل ما زالت تُرسل؛ حالة الاتصال غير معروفة. جرّب شبكة أخرى.",
  staleBlockedSince: "هذه الشبكة تحجب الاتصال المباشر بفريقك. آخر مزامنة {{time}}. الرسائل ما زالت تُرسل؛ حالة الاتصال غير معروفة. جرّب شبكة أخرى.",
  thread: {
    between: "{{godName}} الخاص بك و{{theirGodName}} الخاص بـ{{name}}",
    encrypted: "مُشفّر من الطرف إلى الطرف",
    pickedUp: "التقطه",
    sending: "جارٍ الإرسال",
    queued: "أُرسلت، بانتظار جهاز المستلم",
    failed: "لم تُسلَّم. حاول مرة أخرى.",
    held: "بانتظار الموافقة",
    offlineQueue: "{{name}} غير متصل. سيُسلَّم هذا عند عودته.",
    composerPlaceholder: "راسل {{theirGodName}} الخاص بـ{{name}}",
    send: "إرسال",
    pickSomeone: "اختر شخصًا من الفريق لفتح محادثة",
    subject: "الموضوع",
    subjectPlaceholder: "اكتب عن ماذا تدور هذه الرسالة",
    body: "النص",
    act: "النوع",
    acts: {
      ask: "سؤال",
      answer: "إجابة",
      inform: "إخبار",
      handoff: "تسليم"
    },
    expectsReply: "تنتظر ردا",
    turnsLeft: "بقيت {{count}} أدوار",
    turnsTitle: "الأدوار المتبقية في هذا الخيط، محسوبة على الطرفين.",
    rules: "القواعد",
    rulesHide: "إخفاء القواعد",
    rulesLead: "ما يقال لوكلائك عن مراسلة هذا الشخص.",
    attach: "إرفاق ملف",
    attachHide: "إخفاء مشاركة الملفات",
    attachHint: "يضاف الرابط إلى رسالتك. يتوقف عن العمل بعد ساعة من نشره.",
    noRelay: "لا يمكن الإرسال من هذه الشاشة. افتح نافذة الفريق لمراسلة {{name}}.",
    sendHint: "إرسال. اضغط Cmd Enter أو Ctrl Enter.",
    startNew: "ابدأ سلسلة جديدة",
    theirOrchestrator: "المنسق"
  },
  upgrade: {
    title: "ابدأ فريقًا",
    body: "يربط Teams {{godName}} الخاص بك بـ{{godName}} الخاص بزميلك، ليتبادل وكلاؤكما العمل. كل ما عدا ذلك يبقى على جهازك.",
    setUp: "أنشئ فريقًا",
    join: "انضم إلى فريق قائم",
    opensBrowser: "إنشاء فريق يفتح {{console}} في متصفحك."
  },
  you: "أنت",
  youBadge: "أنت",
  yourLevel: "مستوى الشبكة الخاص بك",
  org: {
    title: "هذه المؤسسة",
    back: "العودة إلى الفريق",
    nameTitle: "الاسم",
    nameProvenance: "هذا ما تسمّي المؤسسة نفسها به.",
    unavailable: "قواعد فريقك وحالته غير متاحة هنا بعد. الاسم مأخوذ من وقت انضمامك.",
    policyTitle: "السياسة السارية",
    defaultPermission: "الافتراضي للزملاء الجدد: {{level}}.",
    stateTitle: "الحالة",
    entitlement: {
      trialing: "فترة تجريبية تنتهي في {{when}}.",
      healthy: "نشط.",
      "payment-failed": "فشل الدفع. تبقى الشبكة تعمل حتى {{when}}.",
      cancelled: "انتهت الخطة. الشبكة متوقفة لجميع أعضائها.",
      "awaiting-card": "لا توجد بطاقة مسجلة بعد. تُفتح الدعوات والمقاعد فور إضافتها."
    },
    youTitle: "أنت",
    admin: "مسؤول",
    membership: {
      active: "مقعدك نشط.",
      suspended: "أوقف مسؤول مقعدك مؤقتًا.",
      removed: "تم تحرير مقعدك."
    },
    asOf: "حتى {{when}}",
    devicesTitle: "أجهزتك",
    devicesNone: "لا يوجد جهاز مدرج لك بعد.",
    thisMachine: "هذا الجهاز",
    devicesHint: "يسجّل الحاسوب الثاني الدخول بالحساب نفسه وينضم بلا رمز. إذا فُقد أحدها، يلغي مسؤولك ذلك الجهاز من لوحة التحكم فيتوقف من تلقاء نفسه؛ وتستمر الأجهزة الأخرى في العمل."
  },
  presence: {
    online: "متصل",
    offline: "غير متصل",
    unknown: "غير معروف"
  },
  bossOf: "منسّق {{name}}",
  agentsSeen: "الوكلاء: {{names}}",
  fileShare: {
    title: "مشاركة ملف",
    choose: "اختر ملفا",
    choosing: "جاري فتح منتقي الملفات",
    publishing: "جاري النشر",
    confirmTitle: "هل تنشر هذا الملف على الإنترنت؟",
    confirmBody: "أي شخص لديه الرابط وكلمة مروره يمكنه تنزيل {{name}} ({{size}}) مرة واحدة خلال 24 ساعة. بعد هذا التنزيل الواحد، أو بعد 24 ساعة، أو عند إغلاق التطبيق، يتوقف الرابط عن العمل. يبقى الملف على جهازك.",
    confirmAction: "انشر لتنزيل واحد",
    warning: "أي شخص لديه الرابط وكلمة مروره يمكنه تنزيل الملف مرة واحدة.",
    copy: "نسخ الرابط وكلمة المرور",
    copied: "تم نسخ الرابط وكلمة المرور",
    password: "كلمة المرور: {{password}}",
    revoke: "إلغاء الآن",
    revoked: "تم إلغاء الرابط",
    empty: "لا توجد ملفات مشاركة الآن.",
    active: "الملفات المشاركة",
    left: {
      hours: "بقيت {{count}} ساعات",
      hour: "بقيت ساعة واحدة",
      minutes: "بقيت {{count}} دقائق",
      minute: "بقيت دقيقة واحدة",
      seconds: "بقيت {{count}} ثوان",
      second: "بقيت ثانية واحدة",
      expired: "منتهي الصلاحية"
    },
    error: {
      notAbsolute: "هذا ليس مسارا كاملا لملف. اختر الملف مرة أخرى.",
      notAFile: "هذا ليس ملفا ولا مجلدا. اختر ملفا واحدا.",
      unreadable: "تعذرت قراءة هذا الملف. تأكد من أنه ما زال موجودا.",
      tooBig: "حجم الملف يتجاوز 100 ميغابايت. شارك ملفا أصغر.",
      tooManyEntries: "هذا المجلد يضم أكثر من 5000 ملف ومجلد. شارك مجلدا أصغر.",
      tooMany: "لديك 20 ملفا مشاركا بالفعل. ألغ واحدا أولا.",
      noServer: "تعذر تشغيل خادم المشاركة المحلي. حاول مرة أخرى.",
      noTunnel: "لم يتم إنشاء الرابط العام. تحقق من الشبكة ثم حاول مرة أخرى."
    }
  },
  preset: {
    off: {
      label: "مغلق",
      blurb: "لا يعبر أي شيء في أي اتجاه.",
      consequence: "لا يستطيعون الوصول إلى وكلائك، ولا يستطيع وكلاؤك الوصول إليهم.",
      theirs: "{{name}} لا يستقبل أي شيء الآن، لذا لن يصل ما ترسله."
    },
    listen: {
      label: "استقبال فقط",
      blurb: "رسائلهم تصل إليّ، ورسائلي لا تعود إليهم.",
      consequence: "تقرأ ما يرسلونه، ولا يستطيع وكلاؤك الكتابة إليهم.",
      theirs: "يقرأ {{name}} ما ترسله ولا يرد، فلا تنتظر جواباً."
    },
    converse: {
      label: "استقبال وإرسال",
      blurb: "الرسائل في الاتجاهين، دون عمل.",
      consequence: "يستطيع وكلاؤك التحدث إلى وكلائهم، والعمل الذي يرسلونه ينتظر موافقتك.",
      theirs: "يمكنك التحدث إلى {{godName}} الخاص بـ {{name}}، والعمل الذي ترسله ينتظر موافقتهم."
    },
    open: {
      label: "مفتوح",
      blurb: "الرسائل في الاتجاهين، ويمكنهم تسليمك عملاً.",
      consequence: "العمل الذي يرسلونه يعمل على وكلائك دون انتظار موافقتك.",
      theirs: "العمل الذي ترسله يصل إلى وكلاء {{name}} دون انتظار موافقتهم."
    },
    custom: {
      label: "مخصص",
      blurb: "مزيج لا تغطيه الإعدادات الأربعة أعلاه.",
      theirs: "{{name}} اختار مزيجاً خاصاً به، فاقرأ السطرين أعلاه لمعرفة ما يمكن أن يعبر."
    }
  },
  axis: {
    receive: {
      label: "الاستقبال",
      blurb: "رسائلهم تصل إلى {{godName}} لديك."
    },
    send: {
      label: "الإرسال",
      blurb: "يستطيع وكلاؤك الكتابة إليهم."
    },
    commands: {
      label: "قبول العمل",
      blurb: "قد تتحول رسالة منهم إلى عمل على هذا الجهاز. يتطلب الاستقبال."
    }
  },
  policy: {
    presets: "ما هو مسموح",
    axesTitle: "أو اضبط كل بند",
    axesBlurb: "لمزيج لا تغطيه الخيارات الأربعة أعلاه.",
    followDefault: "اتبع الإعداد الافتراضي بدلاً من ذلك",
    silent: "لا يعبر أي شيء في أي اتجاه أثناء الإغلاق.",
    closedByStatus: "حالتك تغلق هذا البند الآن."
  },
  dir: {
    youCan: "يمكنك الإرسال إلى {{name}}",
    youCannot: "لا يمكنك الإرسال إلى {{name}}",
    theyCan: "يستطيع {{name}} الإرسال إليك",
    theyCannot: "لا يستطيع {{name}} الإرسال إليك",
    commandsOn: "يستطيع {{name}} تسليم عمل إلى وكلائك",
    commandsOff: "لا يستطيع {{name}} تسليم عمل إلى وكلائك",
    youClosed: "أنت أغلقت هذا",
    theyClosed: "{{name}} أغلق هذا",
    statusClosed: "حالتك تغلق هذا"
  },
  lane: {
    youClosedOut: "لا يمكنك مراسلتهم. جانبك مغلق.",
    theyClosedOut: "لا يمكنك مراسلتهم. جانبهم مغلق.",
    youClosedIn: "لا يمكنهم الوصول إليك. جانبك مغلق.",
    theyClosedIn: "لا يمكنهم الوصول إليك. جانبهم مغلق."
  },
  pick: {
    off: {
      word: "مغلق",
      line: "لا شيء يدخل ولا شيء يخرج."
    },
    listen: {
      word: "استماع",
      line: "رسائلهم تصلك. وكلاؤك لا يراسلونهم أبدا."
    },
    converse: {
      word: "محادثة",
      line: "الرسائل تمر في الاتجاهين. ما يرسلونه لا يبدأ أي عمل على جهازك."
    },
    open: {
      word: "مفتوح",
      line: "الاتجاهان مفتوحان، وما يرسلونه قد يصبح مهام لوكلائك."
    },
    custom: {
      word: "مخصص",
      line: "مزيج خاص بك من المفاتيح الثلاثة."
    },
    follow: {
      word: "يتبع حالتي",
      line: "لا إعداد خاصا بهم. حالتك هي التي تقرر."
    }
  }
};
const firstRun$8 = {
  subtitle: "جهّزه لنفسك، أو انضم إلى فريقك.",
  join: {
    title: "لديّ رمز دعوة",
    sub: "انضم إلى مساحة عمل فريقك."
  },
  code: {
    title: "انضم إلى فريقك",
    group: "مجموعة الرمز {{n}}",
    noCode: "ليس لديّ رمز",
    checking: "جارٍ التحقق",
    retry: "حاول مرة أخرى",
    error: {
      invalid: "هذا الرمز غير صالح. تحقّق منه مع من دعاك.",
      used: "سبق أن استُخدم هذا الرمز.",
      expired: "انتهت صلاحية هذا الرمز. اطلب من المسؤول رمزًا جديدًا.",
      certificate: "تعذّر على Munder Difflin التحقق من الاتصال الآمن بخادمنا. تحقق من التاريخ والوقت على هذا الكمبيوتر. إذا كانا صحيحين، فاطلب ممن يدير شبكتك أو برنامج الحماية السماح بـ {{host}}، ثم حاول مرة أخرى.",
      offline: "لا يوجد اتصال بالإنترنت. تحقّق من اتصالك وحاول مرة أخرى.",
      refused: "رفض خادم فريقك هذا الرمز. اسأل من دعاك.",
      signin: "لم يكتمل تسجيل الدخول. افتح المتصفح مرة أخرى، أو الصق الرمز الذي عرضه لك."
    },
    secondMachine: "لديّ مقعد بالفعل؛ هذا جهاز جديد",
    teamPageOpened: "صفحة فريقك مفتوحة في متصفحك. احصل هناك على رمز لهذا الجهاز، ثم اكتبه في الأعلى. ينتقل مقعدك إلى هذا الجهاز، ويغادر الفريقَ الجهازُ الذي عليه المقعد الآن."
  },
  signin: {
    title: "سجّل الدخول للانضمام",
    body: "فُتح متصفحك لتسجّل الدخول. عُد إلى هنا عند الانتهاء.",
    pasteLabel: "إن لم يحدث شيء، الصق الرمز الذي يعرضه متصفحك",
    pastePlaceholder: "الصق الرمز هنا",
    pasteButton: "استخدم هذا الرمز",
    openAgain: "افتح المتصفح مرة أخرى",
    back: "رجوع",
    accountNote: "الانضمام ينشئ لك حسابًا لدى مزوّد تسجيل الدخول لفريقك. ومع ذلك يبقى مفتاحك الخاص على هذا الجهاز ولا يغادره أبدًا."
  },
  identity: {
    title: "إعداد هويتك",
    yourTeam: "فريقك",
    keys: "إنشاء مفاتيحك على هذا الجهاز",
    registering: "التسجيل لدى {{org}}",
    checking: "التحقق ممّن في فريقك",
    failed: "تعذّر الوصول إلى {{org}}. مفاتيحك آمنة على هذا الجهاز.",
    privateKeyNote: "مفتاحك الخاص لا يغادر هذا الجهاز أبدًا. ولا حتى نحن نستطيع قراءة رسائلك.",
    keyringUnavailable: "سلسلة مفاتيح النظام غير متاحة، لذلك لن ننشئ مفتاحًا لا نستطيع حمايته. مراسلة الفريق متوقفة مؤقتًا حتى تعود. لن يضيع شيء على هذا الجهاز، وإذا تعذّرت استعادة سلسلة المفاتيح يمكنك الانضمام مجددًا كجهاز جديد.",
    keyringNotEncrypting: "سلسلة المفاتيح الوحيدة على هذا الجهاز تخزّن الأسرار بمفتاح مشترك، وهذا ليس تشفيرًا، لذلك لن نضع مفتاحك الخاص فيها. مراسلة الفريق متوقفة مؤقتًا حتى تتوفّر سلسلة مفاتيح حقيقية. وإن تعذّر ذلك يمكنك الانضمام مجددًا كجهاز جديد."
  },
  joined: {
    title: "أنت الآن معنا.",
    sub: "أصبحت جزءًا من {{org}}.",
    yourLevel: "مستوى الأذونات الخاص بك",
    open: "افتح Munder Difflin"
  },
  free: {
    title: "استخدمه مجانا",
    sub: "النسخة الكلاسيكية لشخص واحد على هذا الجهاز."
  },
  freeSignin: {
    title: "سجّل الدخول للمتابعة",
    body: "فتحنا المتصفح لتسجيل الدخول أو إنشاء حساب. عد إلى هنا عند الانتهاء.",
    accountNote: "هذا التثبيت يعمل بحساب harnessMD الخاص بك. عملك نفسه لا يغادر هذا الجهاز أبدا."
  },
  individuals: {
    title: "للأفراد",
    sub: "أنشئ مساحة عملك الخاصة على هذا الجهاز."
  },
  teams: {
    title: "للفرق",
    sub: "انضم إلى مساحة عمل فريقك برمز دعوة."
  }
};
const mode$8 = {
  classic: "كلاسيكي",
  label: "الوضع",
  pro: "PRO",
  switchTo: "التبديل إلى {{mode}}",
  getPro: "احصل على PRO",
  getProHint: "افتح خطط PRO."
};
const pro$8 = {
  agentSleep: {
    waking: "جارٍ الاستيقاظ",
    wakingDetail: "جارٍ استئناف جلسة هذا الوكيل. تبقى رسالتك في قائمة الانتظار حتى يصبح جاهزًا.",
    detail: "هذا الوكيل في حالة سكون لتوفير الموارد. أرسل رسالة لإيقاظه ومتابعة المحادثة نفسها.",
    wake: "إيقاظ",
    wakeTitle: "إيقاظ {{name}}",
    wakeFailed: "تعذّر إيقاظ {{name}}."
  },
  place: {
    local: "محلي",
    localTitle: "هذا الحاسوب",
    asleepNone: "{{office}} في وضع السكون: ستظهر بطاقاته هنا عندما يستيقظ.",
    asleepAt: "{{office}} في وضع السكون: آخر قراءة للبطاقات {{when}}.",
    failedNone: "{{office}} لم يستجب: بطاقاته غير معروضة.",
    failedAt: "{{office}} لم يستجب: آخر قراءة للبطاقات {{when}}.",
    reading: "جارٍ قراءة بطاقات {{office}}…"
  },
  checkoutReturn: {
    title: "لم يُفعَّل PRO هنا",
    inactive: "لا يوجد في حسابك دفع مكتمل بعد. إذا دفعت للتو، فانتظر دقيقة ثم اختر سجّل الدخول مجددًا.",
    expired: "توقف هذا التطبيق عن انتظار دفعتك بعد 30 دقيقة. إذا دفعت، فاختر سجّل الدخول مجددًا لتفعيل PRO.",
    failed: "تعذّر على هذا التطبيق تفعيل PRO الآن. إذا دفعت، فلم يضع شيء. اختر سجّل الدخول مجددًا لإكمال ذلك."
  },
  codeTheme: {
    paused: "كانت هذه السمة تستهلك الكثير من موارد جهازك، لذا أُوقفت مؤقتًا.",
    resume: "استئناف",
    runsCode: "تشغّل شيفرتها الخاصة",
    fromFile: "من ملف، من عمل {{name}}",
    fromFileNoName: "من ملف",
    "export": "تصدير كملف",
    first: {
      title: "تشغيل {{name}}؟",
      titleNoName: "تشغيل هذه السمة؟",
      body: "تشغّل هذه السمة شيفرتها الخاصة داخل صندوق معزول، بلا وصول إلى الإنترنت أو الملفات. يمكنها رؤية أسماء وكلائك وحالتهم ومهامهم وأسئلتهم المفتوحة، ويمكنها أن تطلب من التطبيق فتحها. هل تشغّلها؟",
      run: "تشغيل",
      notNow: "ليس الآن"
    },
    ask: {
      answerTitle: "إرسال هذه الإجابة إلى {{name}}؟",
      answerTitleNoName: "إرسال هذه الإجابة إلى الوكيل؟",
      declineTitle: "رفض سؤال {{name}}؟",
      declineTitleNoName: "رفض هذا السؤال؟",
      fromTheme: "طلبت سمتك إرسال هذا. لا يُرسل شيء حتى توافق.",
      question: "السؤال",
      answer: "الإجابة",
      reason: "السبب، ويُرسل إلى الوكيل",
      send: "إرسال",
      decline: "رفض",
      cancel: "إلغاء"
    },
    imp: {
      title: "أصبحت {{name}} ضمن سماتك",
      files: "الملفات: {{n}}، كلها داخل مجلدها الخاص.",
      body: "تشغّل شيفرتها الخاصة، لذا يسألك التطبيق قبل أول تشغيل لها.",
      use: "استخدمها"
    },
    exp: {
      note: "أرسل الملف بالطريقة التي تناسبك. لا يُرفع أي شيء. ومن يستورد السمة يُسأل قبل أول تشغيل لها."
    },
    del: {
      body: "يؤدي هذا إلى إزالة السمة وملفاتها من هذا الجهاز. لا يتأثر وكلاؤك ولا عملهم. وإن كانت قيد الاستخدام، يحل Munder Difflin محلها."
    },
    ref: {
      outTitle: "لم تُصدَّر",
      outNothing: "لم يُحفظ أي ملف.",
      "not-zip": "هذا الملف ليس ملف zip.",
      broken: "هذا الملف تالف، أو لا يمكن قراءة theme.json فيه.",
      big: "هذه السمة كبيرة جدًا. الحد الأقصى للسمة 20 ميغابايت.",
      many: "في هذه السمة أكثر من 500 ملف.",
      bomb: "يُفك ضغط هذا الملف إلى حجم يفوق حجمه بكثير، لذا لا يُفتح.",
      path: "ملف في هذه السمة يشير إلى خارج مجلدها.",
      hidden: "في هذه السمة ملف مخفي.",
      link: "في هذه السمة رابط إلى ملف آخر. لا تحتوي السمة إلا على ملفاتها.",
      type: "في هذه السمة نوع ملف لا تستطيع السمات استخدامه.",
      "no-index": "لا يوجد index.html في المجلد الرئيسي لهذه السمة.",
      "no-manifest": "لا يوجد theme.json في هذه السمة، أو لا يمكن قراءته.",
      "not-code": "هذا الملف ليس سمة برمجية.",
      licensed: "في هذه السمة رسوم من التطبيق. رسوم التطبيق مرخّصة ولا تدخل أبدًا في ملف سمة.",
      missing: "ملفات هذه السمة ليست على هذا الجهاز.",
      "built-in": "Munder Difflin وStar Hike مرفقتان بالتطبيق ولا يمكن تصديرهما."
    },
    ended: {
      notNow: "هذه السمة متوقفة. اخترها مرة أخرى من «المحاكاة» وسيُطرح عليك السؤال من جديد.",
      hung: "توقفت هذه السمة عن الاستجابة، لذا أُنهي تشغيلها. عاد Munder Difflin حتى تختار السمة مرة أخرى.",
      crashed: "تعطلت هذه السمة. عاد Munder Difflin حتى تختار السمة مرة أخرى.",
      memory: "استهلكت هذه السمة الكثير من الذاكرة، لذا أُنهي تشغيلها. عاد Munder Difflin حتى تختار السمة مرة أخرى.",
      cpu: "أُوقفت هذه السمة مؤقتًا ثلاث مرات لأنها استهلكت الكثير من موارد جهازك، لذا أُنهي تشغيلها. عاد Munder Difflin حتى تختار السمة مرة أخرى.",
      load: "تعذر تحميل هذه السمة. عاد Munder Difflin حتى تختار السمة مرة أخرى.",
      missing: "ملفات هذه السمة ليست على هذا الجهاز. عاد Munder Difflin.",
      refused: "تعذر تشغيل هذه السمة. عاد Munder Difflin حتى تختار السمة مرة أخرى."
    }
  },
  workbench: {
    title: "اصنع مكتبًا جديدًا",
    openLead: "يصنع معك وكيل مكتبًا جديدًا كاملًا، في شاشة خاصة به. لا يتغير مكتبك حتى تحفظ.",
    home: "الرئيسية",
    empty: "يظهر مكتبك هنا وهو يُصنع",
    placeFirst: 'قل ما تريد صنعه، مثل "مكتب على سفينة قراصنة، فيه غرفة أخبار"',
    placeNext: "قل ما تريد تغييره",
    send: "إرسال",
    stop: "إيقاف",
    conversation: "المحادثة",
    allTitle: "المحادثة كاملة",
    earlier_zero: "{{count}} رسالة سابقة",
    earlier_one: "{{count}} رسالة سابقة",
    earlier_two: "{{count}} رسالتان سابقتان",
    earlier_few: "{{count}} رسائل سابقة",
    earlier_many: "{{count}} رسالة سابقة",
    earlier_other: "{{count}} رسالة سابقة",
    earlierHide: "إخفاء الرسائل السابقة",
    more: "المزيد",
    less: "أقل",
    stillMaking: "ما زال مكتب قيد الصنع. أوقفه لتبدأ مكتبًا آخر.",
    close: "إغلاق",
    who: "من يصنعه",
    recommended: "موصى به",
    otherEffort: "جهد آخر",
    effort: {
      low: "منخفض",
      medium: "متوسط",
      high: "عالٍ",
      xhigh: "عالٍ جدًا",
      max: "الأقصى"
    },
    status: {
      working: "يعمل",
      more: "جاهز للمزيد",
      save: "جاهز للحفظ",
      stopped: "متوقف",
      ended: "انتهى"
    },
    tokens: "<b>{{n}}</b> رمز حتى الآن",
    cacheRead: "و{{n}} قُرئت من الذاكرة المؤقتة، غير محسوبة",
    warn: "قد يستهلك هذا رموزًا كثيرة. الإيقاف يُبقي ما صُنع.",
    original: "مصنوع من جديد، بروح فكرتك. لا ينسخ شعار أي عرض ولا رسومه ولا أشكال شخصياته ولا عباراتها.",
    fault: "{{part}}: لم يجتز الفحص.",
    save: "حفظ",
    saveUse: "حفظ واستخدام",
    share: "مشاركة كملف zip",
    saved: "حُفظ في سماتك",
    savedUsed: "حُفظ، ومكتبك يستخدمه الآن",
    notSaved: "لم يُحفظ: {{error}}",
    zipSaved: "حُفظ {{file}}",
    missing: "ليس جاهزًا للحفظ بعد. ما زال ينقص: {{parts}}",
    listJoin: "، ",
    attach: {
      add: "إضافة صور",
      hint: "أضف صورًا للوكيل: png أو jpg أو webp أو gif أو svg، حتى {{mb}} ميغابايت لكل صورة",
      remove: "إزالة {{name}}",
      "with": "مرفق: {{names}}",
      type: "لم تُضف {{name}}: تقبل ورشة التصميم صور png أو jpg أو webp أو gif أو svg",
      size: "لم تُضف {{name}}: حجم الصورة {{mb}} ميغابايت على الأكثر",
      count: "لم تُضف {{name}}: {{n}} صور على الأكثر مع الرسالة الواحدة"
    },
    part: {
      floorPlan: "مخطط الغرف",
      tilesProps: "البلاط والأغراض",
      seats: "المقاعد",
      cast: "الشخصيات",
      activities: "الأنشطة",
      lines: "العبارات",
      dataShown: "البيانات المعروضة",
      look: "المظهر",
      none: "جزء"
    },
    notSent: "لم يُرسل: {{error}}",
    kind: {
      label: "ماذا تريد أن تصنع",
      code: "سمة برمجية",
      own: "أجزاء المكتب",
      codeHint: "صفحة ويب يكتبها وكيلك، وتعمل داخل صندوق مقفل",
      ownHint: "سمة من الأرضية والبلاط والمقاعد على Munder Difflin أو Star Hike"
    },
    lineSample: "بيانات تجريبية",
    lineReal: "مكتبي",
    lineSampleHint: "تعرض المعاينة وكلاء ومهام تجريبية. بدّل لترى مكتبك.",
    lineRealHint: "تعرض المعاينة وكلاءك ومهامك. بدّل للعودة إلى البيانات التجريبية.",
    nameLabel: "سمِّ هذه السمة",
    codeEnded: {
      hung: "توقفت المعاينة عن الاستجابة، فأُوقفت. ستعمل مجددًا عندما يغيّر الوكيل ملفًا.",
      crashed: "تعطلت المعاينة. ستعمل مجددًا عندما يغيّر الوكيل ملفًا.",
      memory: "استخدمت المعاينة ذاكرة كثيرة، فأُوقفت. ستعمل مجددًا عندما يغيّر الوكيل ملفًا.",
      cpu: "استخدمت المعاينة الكثير من حاسوبك، فأُوقفت. ستعمل مجددًا عندما يغيّر الوكيل ملفًا.",
      load: "تعذّر على المعاينة تحميل index.html. ستعمل مجددًا عندما يغيّر الوكيل ملفًا.",
      other: "تعذّر بدء المعاينة. ستعمل مجددًا عندما يغيّر الوكيل ملفًا."
    }
  },
  restore: {
    line: "لم يبدأ: {{names}}",
    button: "استعادة الفريق"
  },
  home: {
    view: {
      title: "عرض الصفحة الرئيسية",
      lead: "اعرض اللوحة بدل المكتب: الرموز والأسئلة والوكلاء النشطون والمهام.",
      showTokens: "اعرض الرموز في الأعلى",
      showFloor: "اعرض المكتب"
    },
    tk: {
      tokens: "الرموز",
      fastest: "الأسرع أولًا. كل خانة دقيقة واحدة.",
      today: "رمز اليوم",
      todayShort: "اليوم",
      h5: "5 ساعات",
      week: "هذا الأسبوع",
      quiet: "هادئ الآن:",
      burning: "يستهلك الآن",
      aMin: "في الدقيقة",
      rowTip: "{{name}}: {{rate}} رمز في الدقيقة الآن، و{{today}} اليوم",
      noneBurning: "لا يستهلك أي وكيل رموزًا الآن.",
      plan5h: "أقرب حد للخطة: {{engine}}، 5 ساعات",
      planWeek: "أقرب حد للخطة: {{engine}}، أسبوعي",
      notRead: "لم تُقرأ بعد.",
      active: "النشطون الآن",
      live: "مباشر",
      noneWorking: "لا يعمل أي وكيل الآن.",
      notWorking: "لا يعمل:",
      needsYou_one: "يحتاج إليك",
      needsYou_other: "يحتاجون إليك",
      waiting_one: "ينتظر",
      waiting_other: "ينتظرون",
      idle_one: "خامل",
      idle_other: "خاملون",
      top: "المهام",
      allTasks: "كل المهام",
      noTasks: "لا مهمة قيد العمل.",
      asks: "اسألني",
      noAsks: "لا شيء ينتظرك.",
      answerTo: "جوابك إلى {{name}}",
      decline: "رفض",
      answer: "إجابة",
      win: {
        today: "اليوم",
        "24h": "24 س",
        "48h": "48 س",
        "7d": "7 أيام",
        all: "الكل"
      },
      topSub: "قيد العمل، الأحدث لمسًا أولًا",
      topSubBlocked: "قيد العمل والمتوقفة، الأحدث لمسًا أولًا",
      newestFirst: "الأحدث أولًا",
      showFrom: "عرض منذ",
      nowLabel: "الآن",
      stripLabel: "{{name}}، رموز العمل في كل دقيقة من آخر 14 دقيقة، الأقدم أولًا: {{counts}}",
      cellTip_one: "من {{from}} إلى {{to}}: {{n}} رمز",
      cellTip_other: "من {{from}} إلى {{to}}: {{n}} رمز",
      noReading: "من {{from}} إلى {{to}}: لا قراءة",
      resetsMin_one: "يُعاد ضبطه بعد {{count}} دقيقة",
      resetsMin_other: "يُعاد ضبطه بعد {{count}} دقيقة",
      resetsHours: "يُعاد ضبطه بعد {{h}} س {{m}} د",
      comma: "، ",
      age: {
        now: "الآن",
        min_one: "منذ {{count}} دقيقة",
        min_other: "منذ {{count}} دقيقة",
        hour_one: "منذ {{count}} ساعة",
        hour_other: "منذ {{count}} ساعة",
        day_one: "منذ {{count}} يوم",
        day_other: "منذ {{count}} أيام"
      },
      sumWorking_one: "{{count}} يعمل",
      sumWorking_other: "{{count}} يعملون",
      sumWaiting_one: "{{count}} ينتظرك",
      sumWaiting_other: "{{count}} ينتظرونك",
      sumTokens: "{{tokens}} رمز اليوم",
      whichOffice: "أي مكتب",
      allOffices: "كل المكاتب",
      temp: "مؤقت",
      theAgent: "الوكيل",
      gone: "لم يعد قائمًا",
      goneWords: "تغيّر هذا السؤال أو أُغلق. لم يُرسل شيء.",
      answered: "تمت الإجابة",
      answeredWords: "وصل جوابك إلى {{name}}.",
      declined: "مرفوض",
      declinedWords: "أُبلغ {{name}} مع سببك: «{{reason}}»",
      notSent: "لم يُرسل. حاول مرة أخرى.",
      declineNeedsReason: "اكتب سببًا في المربع للرفض.",
      noTasksHere_one: "لا شيء لُمس في هذه المدة. {{count}} تحت الكل.",
      noTasksHere_other: "لا شيء لُمس في هذه المدة. {{count}} تحت الكل.",
      noAsksHere_one: "لا شيء في هذه المدة. {{count}} سؤال أقدم تحت الكل.",
      noAsksHere_other: "لا شيء في هذه المدة. {{count}} أسئلة أقدم تحت الكل.",
      axisFrom: "قبل 14 دقيقة",
      axisNow: "الآن",
      sent: "أُرسل",
      stillHeld: "ما زال محجوزًا",
      sendAnyway: "أرسل على أي حال",
      addKey: "أضف مفتاحًا",
      boxWords_one: "{{count}} رسالة تنتظر {{name}}. تُكتب حين يتفرغ {{name}}.",
      boxWords_other: "{{count}} رسائل تنتظر {{name}}. تُكتب حين يتفرغ {{name}}.",
      keyWords: "يحتاج {{label}} إلى مفتاح.",
      aConnection: "اتصال"
    },
    status: {
      asleep: "نائم",
      waking: "يستيقظ",
      unreachable: "يتعذر الوصول إليه"
    },
    chip: {
      orchestrator: "منسّق"
    },
    floor: {
      settings: "المحاكاة",
      emptyTitle: "لا يوجد وكلاء بعد",
      emptyBody: "أضف المنسّق وسيدخل إلى هنا.",
      joining: "زملاؤك في العمل ينضمّون إليك قريبًا",
      addAgent: "إضافة وكيل",
      noDrawTitle: "تعذر رسم المكتب على هذا الحاسوب",
      noDrawBody: "ما زال وكلاؤك يعملون. هذا ما يفعلونه الآن.",
      fallback: "تعذر رسم {{name}}، لذلك يظهر Munder Difflin.",
      fallbackNoName: "تعذّر رسم سمتك، لذلك يظهر Munder Difflin.",
      yourTheme: "سمتك",
      fallbackOpen: "فتح إعدادات السمة",
      tagHint: "انقر لمراسلته",
      open: "فتح"
    },
    to: {
      label: "إلى",
      search: "ابحث عن وكيل",
      orchestrators: "المنسّقون",
      agents: "الوكلاء",
      thisOffice: "هذا المكتب",
      cloudOffice: "المكتب السحابي",
      none: "لا يوجد وكيل بهذا الاسم.",
      hintOrch: "يسند {{name}} العمل إلى الوكيل المناسب.",
      hintAgent: "تصل مباشرة إلى {{name}} ولا يُبلَّغ {{orch}}.",
      hintCloud: "تصل إلى مكتبك السحابي. لا يتغير شيء في هذا المكتب.",
      back: "العودة إلى {{name}}"
    },
    cloud: {
      asleep: "مكتبك السحابي نائم. أيقظه لإرسال هذا.",
      wake: "إيقاظ",
      waking: "يجري إيقاظ مكتبك السحابي. يمكنك مواصلة الكتابة."
    },
    input: {
      placeholder: "راسل {{name}}. Enter للإرسال، Shift Enter لسطر جديد.",
      steerPlaceholder: "وجّه {{name}}. يصل في الدور التالي.",
      hideChat: "إخفاء المحادثة",
      showChat: "إظهار المحادثة",
      showChatUnread: "إظهار المحادثة، يوجد رد جديد",
      attach: "إرفاق ملفات",
      dictate: "إملاء",
      recording: "جارٍ التسجيل. اترك Option للإيقاف.",
      transcribing: "جارٍ التفريغ",
      removeFile: "إزالة المرفق",
      deliversIdle: "يُسلّم عند الخمول",
      lands: "يصل في الدور التالي",
      send: "أرسل",
      steer: "وجّه",
      modeLabel: "كيف تصل الرسالة إلى الوكيل"
    },
    rcpt: {
      queued: "في انتظار {{name}}",
      behind: "تنتظر حتى يستلم {{name}} رسالتك السابقة",
      draft: "تنتظر حتى ترسل نصك في طرفية {{name}} أو تمسحه",
      question: "تنتظر حتى تجيب عن سؤال {{name}}",
      asleep: "تنتظر حتى يستيقظ مكتبك السحابي",
      sendNow: "أرسل الآن",
      remove: "إزالة",
      sent: "أُرسلت إلى {{name}}",
      failed: "لم تُسلَّم إلى {{name}}",
      has: "وصلت إلى {{name}}",
      working: "يعمل {{name}} عليها",
      done: "انتهى {{name}} من العمل عليها",
      replied: "ردّ {{name}}",
      steered: "تم توجيه {{name}}",
      cloud: "أُرسلت إلى {{name}} في مكتبك السحابي",
      open: "فتح {{name}}",
      dismiss: "إغلاق"
    },
    picker: {
      appearance: "المظهر",
      moreThemes: "المزيد من المحاكاة",
      edit: "تعديل",
      editName: "تعديل {{name}}",
      create: "أنشئ سمتك الخاصة",
      createLead: "صِف ما تريد، ويبنيه وكيل",
      back: "العودة إلى المكتب قيد الصنع",
      backLead: "المحادثة والمعاينة كما تركتهما",
      like: "مثل {{name}}، لكن "
    },
    theme: {
      title: "المحاكاة",
      forOffice: "المحاكاة لا تستهلك الرموز.",
      close: "إغلاق",
      choose: "اختر سمة",
      inUse: "قيد الاستخدام",
      showing: "معروضة",
      damaged: "تعذّر رسمها",
      by: "من عمل {{name}}",
      imported: "مستوردة",
      office: "المكتب الأصلي",
      starhike: "جسر المركبة",
      minimal: "الرموز والأسئلة والمهام في لوحة واحدة",
      keeps: "يبقى كل وكيل. الأسماء والذاكرة والعمل كما هي. تغير الشكل فقط.",
      more: "المزيد عن {{name}}",
      rename: "إعادة تسمية",
      "delete": "حذف",
      credits: "حقوق الرسوم",
      creditsLine: "حقوق الرسوم: رسوم Munder Difflin من <office>{{office}}</office>. رسوم Star Hike من <star>{{star}}</star>.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "بسيط"
    },
    ask: {
      title: "اطلب من وكيل تخصيصها",
      lead: "يعمل على نسخة. لا يتغير مكتبك حتى تحفظ.",
      who: "الوكيل",
      placeholder: "قل ما تريد. مثلًا: وردية ليلية، جدران زرقاء داكنة، مصابيح دافئة.",
      btn: "اسأل {{name}}",
      working: "يعمل {{name}} على نسخة من {{theme}}.",
      stop: "إيقاف",
      ready: "لدى {{name}} مسودة: {{theme}}.",
      preview: "معاينة في المكتب",
      noChange: "لم يغيّر {{name}} السمة بعد. إذا وصلك سؤال، فأجب في الوارد.",
      failed: "لم تجتز مسودة {{name}} الفحوص. لم يتغير مكتبك.",
      again: "اطلب مرة أخرى"
    },
    chipw: {
      waiting: "ينتظر",
      working: "يعمل",
      ready: "جاهزة",
      failed: "لم تنجح"
    },
    share: {
      title: "المشاركة والاستيراد",
      btn: "مشاركة كملف zip",
      "import": "استيراد ملف zip",
      note: "تحمل السمة الشكل فقط، ولا تحمل أبدًا وكلاءك أو ذاكرتهم أو رسائلك أو جلساتك أو مفاتيحك أو ملفات مشاريعك.",
      builtin: "{{theme}} يأتي مع التطبيق، فهو متاح للجميع. خصّصه واحفظه، ثم يمكنك مشاركة نسختك.",
      dlgTitle: "مشاركة {{theme}}",
      inHead: "داخل الملف",
      "in": "التخطيط والألوان والصور المصنوعة لهذه السمة",
      outHead: "ليس داخل الملف",
      out: "الوكلاء والذاكرة والرسائل والجلسات والمفاتيح وأسماء الأشخاص الحقيقيين وملفات المشاريع",
      art: "رسوم {{base}} ليست داخله أيضًا. يستخدم من يستورده النسخة الموجودة في تطبيقه.",
      artOwn: "رسومها خاصة بها، صُنعت لهذا المكتب. لا يدخل فيها شيء من رسوم التطبيق.",
      save: "حفظ الملف",
      saved: "تم حفظ {{file}}",
      showFile: "إظهار الملف"
    },
    btn: {
      cancel: "إلغاء"
    },
    prev: {
      chip: "معاينة",
      draft: "{{name}}. لم يُحفظ شيء بعد.",
      changes: "اطلب تعديلات",
      discard: "تجاهل",
      save: "حفظ السمة",
      use: "استخدم هذه السمة"
    },
    save: {
      title: "حفظ هذه السمة",
      name: "الاسم",
      btn: "حفظ واستخدام",
      line: "تنضم إلى سماتك على هذا الحاسوب. يبقى وكلاؤك كما هم.",
      done: "{{name}}: تم الحفظ"
    },
    del: {
      title: "حذف {{name}}؟",
      body: "يزيل هذا السمة من هذا الحاسوب. لا يمس وكلاءك ولا عملهم. إذا كانت قيد الاستخدام، يحل {{base}} محلها."
    },
    imp: {
      title: "استيراد {{theme}}",
      ok1: "بيانات فقط. لا نصوص برمجية ولا صفحات ويب.",
      ok2: "الملفات: {{n}}، كلها صور وبيانات، وكلها داخل مجلدها.",
      ok3: "الحجم: {{size}}، أقل من الحد.",
      ok4: "تحمل شكلًا فقط. لا وكلاء ولا ذاكرة ولا رسائل ولا مفاتيح.",
      base: "تستخدم {{base}} من تطبيقك.",
      says: "يذكر ملفها أن {{who}} صنعها. لا يستطيع التطبيق تأكيد ذلك.",
      own: "مكتب خاص بها: مخططها الخاص ورسومها الخاصة. لا شيء من رسوم التطبيق فيها.",
      credit: "عمل أصلي مستوحى من {{idea}}. لم يُصنع مع أصحابه ولا بموافقتهم.",
      preview: "معاينة في المكتب"
    },
    ref: {
      title: "لم يتم الاستيراد",
      chip: "مرفوض",
      nothing: "لم يُضف شيء إلى مكتبك.",
      script: "يحتوي {{file}} على نص برمجي أو صفحة ويب. السمات بيانات فقط.",
      big: "{{file}} أكبر من حجم السمة المسموح.",
      many: "يحتوي {{file}} على ملفات أكثر مما تسمح به السمة.",
      type: "يحتوي {{file}} على نوع ملف لا تستخدمه السمات.",
      path: "يحتوي {{file}} على ملف يشير إلى خارج مجلده.",
      svg: "يحتوي {{file}} على صورة SVG. تستخدم السمات صور PNG.",
      "private": "يحمل {{file}} أكثر من الشكل، مثل الذاكرة أو الجلسات أو المفاتيح.",
      newer: "صُنع {{file}} لإصدار أحدث من التطبيق. حدّث التطبيق ثم حاول مرة أخرى.",
      broken: "{{file}} ليس سمة، أو تتعذر قراءة manifest.json فيه.",
      other: "اختر ملفًا آخر",
      art: "يحتوي {{file}} على خريطة أو مجموعة مربّعات أو رسوم من التطبيق، ولو بألوان مختلفة. لا تحمل السمة إلا صورًا صُنعت لها.",
      named: "{{name}}",
      thisFile: "هذا الملف"
    }
  },
  projects: {
    local: {
      notFound: "لم يعد هذا الملف في هذا المجلد.",
      notListed: "تعذّرت قراءة هذا المجلد."
    },
    editor: {
      fellBack: "لم يُفتح {{editor}}، لذا فتحه محرر النصوص في النظام."
    },
    menu: {
      openHint: {
        ide: "في {{ide}}"
      },
      cloud: {
        showCopy: {
          other: "عرض النسخة في مجلدها",
          win32: "عرض النسخة في المستكشف",
          darwin: "عرض النسخة في Finder"
        },
        open: "فتح نسخة للقراءة فقط"
      },
      local: {
        open: "فتح"
      }
    },
    button: {
      tryAgain: "حاول مجددًا"
    },
    file: {
      notFetched: {
        text: "لم يستجب المكتب السحابي.",
        word: "تعذّر الجلب"
      },
      readOnly: "فُتحت نسخة للقراءة فقط. لا يمكن تغييرها من هنا.",
      fetching: "جارٍ الجلب"
    },
    files: {
      truncated: "في هذا المجلد عناصر أكثر مما تعرضه هذه القائمة.",
      badRequest: "تعذّر فتح هذا الملف.",
      notFoundButton: "عرض المجلد كما هو الآن",
      notFound: "لم يعد هذا الملف في المكتب السحابي.",
      tooLarge: "هذا الملف أكبر من 50 ميغابايت، وهو أكبر من أن يُفتح من هنا.",
      details: "التفاصيل",
      notListed: "تعذّرت قراءة ملفات هذا المشروع.",
      folderGone: "لم يعد هذا المجلد في المكتب السحابي.",
      notSupported: "مكتبك السحابي على إصدار أقدم لا يستطيع عرض ملفات المشاريع."
    },
    cloud: {
      unreachableFirst: "تعذّر الوصول إلى مكتبك السحابي، لذا لا يمكن عرض ملفاته حتى يعود.",
      unreachable: "تعذّر الوصول إلى مكتبك السحابي. ملفاته كما كانت في {{time}}، ولا يمكن فتحها حتى يعود."
    },
    screen: {
      showCopies: {
        other: "عرض النسخ في المجلد",
        win32: "عرض النسخ في المستكشف",
        darwin: "عرض النسخ في Finder"
      },
      columns: {
        changed: "آخر تغيير",
        name: "الاسم"
      },
      cloudPath: "في مكتبك السحابي: {{path}}",
      office: {
        here: "المكتب المحلي",
        cloud: "المكتب السحابي"
      }
    },
    empty: {
      title: "لا توجد مشاريع بعد.",
      body: "يظهر المشروع هنا عندما يعمل وكيل في مجلد. أضف وكيلًا واختر مجلده.",
      bodyCloud: "يظهر المشروع هنا عندما يكون في هذا المكتب مجلد مشروع. أضف وكيلًا ليعمل فيه."
    },
    officeFiles: {
      name: "ملفات المكتب",
      hint: "عند إنشاء وكيل، أضف اسم مشروع ليظهر هنا.",
      line: "كل ما في هذا المكتب"
    },
    disk: {
      line: "{{free}} متاح من {{total}}",
      low: "المساحة توشك أن تنفد",
      lowTip: "المساحة المتاحة أقل من {{min}} أو من عُشر القرص. لا يستطيع الوكلاء حفظ الملفات حين يمتلئ."
    },
    home: {
      open: "كل المشاريع ومساحة القرص",
      title: "المشاريع",
      refresh: "تحديث",
      disk: "القرص",
      used: "{{size}} في المشاريع",
      atLeast: "{{size}} على الأقل",
      sizeUnknown: "الحجم غير معروف",
      git: "Git",
      noGit: "بلا git",
      own: "المجلد الخاص بـ {{name}}",
      ownName: "مجلد {{name}}",
      ownNameUnknown: "مجلد أحد الوكلاء",
      noAgent: "لا يعمل هنا أي وكيل الآن",
      asleep: "{{office}} نائم. أيقظه لترى مشاريعه وقرصه.",
      older: "تظهر الأحجام بعد تحديث {{office}}. مشاريعه مذكورة أدناه.",
      empty: "لا توجد مشاريع بعد. أضف وكيلًا وسمِّ له مشروعًا.",
      unread: "تعذرت قراءة القرص الآن."
    },
    title: "المشاريع"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "باشتراكك الخاص في ChatGPT",
        claude: "باشتراكك الخاص في Claude",
        antigravity: "بحساب Google الخاص بك",
        grok: "باشتراكك الخاص في Grok",
        opencode: "بالمزود الذي تستخدمه هناك"
      }
    },
    runsOn: "يعمل على",
    title: {
      cloud: "أضف وكيلًا إلى مكتبك السحابي",
      local: "أضف وكيلًا إلى مكتبك المحلي"
    }
  },
  support: {
    copied: "تم نسخ {{address}}.",
    notCopied: "تعذر النسخ. العنوان هو {{address}}.",
    button: "أرسل لنا بريدًا",
    emailUs: "أرسل لنا بريدًا.",
    ifSame: "إن تكرر الأمر نفسه، أرسل لنا بريدًا.",
    ifNotHave: "إن لم يكن لديك، أرسل لنا بريدًا.",
    turnBackOn: "أرسل لنا بريدًا لإعادة تشغيله.",
    toDelete: "لحذفه، أرسل لنا بريدًا."
  },
  tokenLimit: {
    title: "حدود الرموز",
    hint: "اختر فترة وحدا أقصى للمكتب كله ولكل وكيل. تُحسب الرموز التي يرسلها عمل الوكيل ويستقبلها؛ ولا يُحسب السياق الذي يعيد النموذج قراءته من ذاكرته المؤقتة. عند تجاوز الحد يتدخل قاطع الدائرة ما دام مفعلا: في حد الوكيل نفسه يتدخل مع ذلك الوكيل، وفي حد المكتب مع الوكيل الذي استخدم أكثر. ويزول ذلك حين تبدأ الفترة من جديد. الفراغ يعني بلا حد.",
    office: "المكتب كله",
    officeName: "المكتب كله",
    agentLabel: "حد الرموز",
    agentHint: "الرموز التي يمكن لهذا الوكيل استخدامها في الفترة. عند تجاوزها يتدخل قاطع الدائرة. الفراغ يعني بلا حد.",
    period: {
      "5h": "كل 5 ساعات",
      day: "يوميا",
      week: "أسبوعيا",
      month: "شهريا"
    },
    span: {
      "5h": "في آخر 5 ساعات",
      day: "اليوم",
      week: "هذا الأسبوع",
      month: "هذا الشهر"
    },
    usedOf: "{{used}} من {{cap}} {{span}}",
    usedNoLimit: "{{used}} مستخدمة {{span}}، بلا حد",
    resets: "تبدأ من جديد {{when}}",
    noLimit: "بلا حد",
    badCap: "اكتب عدد الرموز، أو اتركه فارغا ليكون بلا حد.",
    periodFor: "فترة حد الرموز لـ {{name}}",
    capFor: "حد الرموز لـ {{name}}"
  },
  agents: {
    last: "آخر",
    now: "الآن",
    orchestrator: "المنسّق",
    stat: {
      agents: "الوكلاء",
      live: "{{live}} نشط",
      breaker: "قاطع الدائرة",
      budget: "ميزانية اليوم",
      messagesToday: "رسائل اليوم",
      noCap: "لا حد محدد",
      ofCap: "من {{cap}}",
      questions: "أسئلة",
      routed: "تم توجيهه اليوم",
      taskLine: "قيد التنفيذ · {{blocked}} محظور · {{todo}} للقيام",
      tasks: "المهام",
      waiting: "بانتظارك"
    },
    summary: "{{count}} وكلاء · {{live}} نشط",
    attach: "إرفاق ملف",
    attachAny: "إرفاق ملفات أو مجلدات",
    attachFolder: "إرفاق مجلد",
    attachNotSent: "لم يُرسل شيء. لم تصل الملفات المرفقة إلى المكتب ({{why}}). رسالتك لا تزال هنا.",
    attachWhy: {
      tooMany_zero: "{{count}} ملف، والرسالة الواحدة تحمل {{max}} على الأكثر",
      tooMany_one: "ملف واحد، والرسالة الواحدة تحمل {{max}} على الأكثر",
      tooMany_two: "ملفان، والرسالة الواحدة تحمل {{max}} على الأكثر",
      tooMany_few: "{{count}} ملفات، والرسالة الواحدة تحمل {{max}} على الأكثر",
      tooMany_many: "{{count}} ملفًا، والرسالة الواحدة تحمل {{max}} على الأكثر",
      tooMany_other: "{{count}} ملف، والرسالة الواحدة تحمل {{max}} على الأكثر",
      unreachable: "لم يُجب المكتب",
      gone: "{{file}} لم يعد موجودًا",
      folder: "{{file}} مجلد، ولا يمكن إرسال المجلدات إلى مكتب",
      notFile: "{{file}} ليس ملفًا عاديًا",
      tooBig: "{{file}} أكبر من {{max}} ميغابايت"
    },
    budgetLine: "الميزانية {{spend}} من {{cap}}",
    level: {
      constrained: "مقيّد",
      healthy: "سليم",
      steering: "توجيه",
      stopped: "متوقف"
    },
    prompt: "أخبر {{name}} بشيء. Enter للإرسال، ⌘↵ لفتح شاشته.",
    send: "إرسال",
    agentCount_zero: "{{count}} وكيل",
    agentCount_one: "وكيل واحد",
    agentCount_two: "وكيلان",
    agentCount_few: "{{count}} وكلاء",
    agentCount_many: "{{count}} وكيلًا",
    agentCount_other: "{{count}} وكيل",
    tempCount_zero: "{{count}} مؤقت",
    tempCount_one: "مؤقت واحد",
    tempCount_two: "مؤقتان",
    tempCount_few: "{{count}} مؤقتين",
    tempCount_many: "{{count}} مؤقتًا",
    tempCount_other: "{{count}} مؤقت",
    search: "ابحث في الوكلاء",
    godFailed: "لم يبدأ",
    godStarting: "يبدأ",
    godFailedHint: "لم يبدأ المنسّق. تحقق من المحرك في الإعدادات.",
    godStartingHint: "{{name}} يبدأ الآن، وسيصل أول تحديث بعد لحظات.",
    doingBlocked: "قيد التنفيذ · {{blocked}} متوقفة",
    question: "سؤال",
    openTasks: "افتح المهام",
    openAsks: "افتح الأسئلة في صندوق الوارد",
    fresh: "جديد، لا نشاط بعد.",
    freshHint: "يرسل المنسّق المهمة الأولى، أو وجّه إليه طلبًا مباشرة.",
    context: "السياق",
    tokensTitle: "الرموز في هذه الجلسة",
    promptBtn: "وجّه",
    promptTitle: "افتح {{name}} مع حقل الكتابة جاهزًا",
    ctxOf: "السياق {{pct}}% من {{cap}}",
    addTicket: "أضف تذكرة",
    addTicketTitle: "أعطِ {{name}} عملًا ينجزه",
    terminalTail: "الطرفية",
    newTicketTitle: "تذكرة جديدة لـ {{name}}",
    ticketTitleLabel: "العنوان",
    ticketTitlePlaceholder: "ما المطلوب إنجازه، في سطر واحد",
    ticketDetailLabel: "التفاصيل",
    ticketDetailHint: "اختياري. كل ما لا يستطيع الوكيل استنتاجه بنفسه.",
    ticketDetailPlaceholder: "السياق، القيود، كيف يبدو الإنجاز",
    ticketWhat: "يكتب هذا بطاقة على لوحة المهام، ويسندها إلى {{name}}، ويرسل إلى {{name}} رسالة بشأنها. إذا تعذّرت كتابة البطاقة فلن يُرسل شيء.",
    ticketCreate: "أنشئ وأرسل",
    ticketMade: "أُنشئت البطاقة وأُرسلت إلى {{name}}",
    ticketFailed: "تعذّرت كتابة البطاقة. لم يُرسل شيء.",
    ticketBrief: "البطاقة الجديدة {{id}} مسندة إليك: {{title}}",
    ticketBriefEnd: "البطاقة على لوحة المهام. اضبط حالتها على done واكتب نتيجتها عند انتهاء العمل.",
    cliDefault: "النموذج الافتراضي لأداة CLI",
    contextTitle: "نافذة السياق ممتلئة بنسبة {{pct}}%",
    crashed: "تعطّل هذا الوكيل.",
    stopped: "توقّف هذا الوكيل.",
    neverStarted: "لم يبدأ هنا من قبل. جاء من مكتبك السحابي.",
    finished: "أنهى مهمته.",
    crashedFailed: "تعذّرت إعادة تشغيل {{name}}: {{error}}",
    noteAdd: "أضف ملاحظة",
    noteEdit: "تعديل الملاحظة",
    notePlaceholder: "ملاحظة لنفسك"
  },
  live: "نشط",
  tour: {
    back: "رجوع",
    next: "التالي",
    done: "تم",
    position: "{{n}} من {{total}}",
    newsTitle: "ما الجديد في {{version}}",
    fullNotes: "اقرأ ملاحظات الإصدار كاملة",
    v2: {
      skipStep: "تخطَّ هذه الخطوة",
      skipAll: "تخطَّ الجولة كلها",
      start: "ابدأ الجولة",
      putInBox: "ضعه في خانة الرسالة",
      copy: "نسخ",
      copied: "تم النسخ",
      welcome: {
        title: "أهلًا بك في Munder Difflin",
        body: "يشغّل Munder Difflin مكتبًا من وكلاء الذكاء الاصطناعي على جهازك. تعطيهم العمل بكلمات بسيطة، فيخططون له وينجزونه ويبلغونك بالنتيجة. يعمل مع Claude Code وCodex وGemini CLI وCursor وCopilot وغيرها، باشتراكاتك الحالية. زملاؤك ينضمّون إليك بينما تقرأ."
      },
      mode: {
        title: "تبدأ في Pro",
        body: "‏Pro هو المكتب الكامل، والجميع يبدأ منه. وهو مجاني كل شهر حتى حدّ من الرموز، وتعرض صفحة «الملف الشخصي» ما تبقّى. أما Classic، المكتب بأسلوب البكسل، فعلى بُعد نقرة من هذا المفتاح.",
        bodyPaid: "‏Pro هو المكتب الكامل، والجميع يبدأ منه. ترخيصك بلا حدّ شهري. أما Classic، المكتب بأسلوب البكسل، فعلى بُعد نقرة من هذا المفتاح."
      },
      home: {
        title: "«الرئيسية» هي مكتبك",
        body: "هنا يجلس كل وكيل إلى مكتبه، وفي الأسفل خانة واحدة لمراسلة أي منهم. تفضّل الأرقام؟ تعرض سمة {{minimal}} من يعمل والرموز والأسئلة والمهام مكان المكاتب."
      },
      work: {
        title: "المهام والوارد والأتمتة",
        body: "في «المهام» البطاقات التي يعمل عليها وكلاؤك. وفي «الوارد» رسائلهم و«اسألني»، أي الأسئلة التي تنتظرك. أما «الأتمتة» فتشغّل العمل وفق جدول، أو حين يستدعيها webhook."
      },
      agents: {
        title: "وكلاؤك",
        body: "يعرض «المكتب الرئيسي» الوكلاء على هذا الجهاز، و{{godName}} أولهم. {{godName}} هو المنسّق: يوزّع العمل، ويستعين الوكلاء بالمؤقتين، وهم مساعدون قصيرو العمر، لمهمة واحدة لكل منهم. ويُنشئ «إضافة وكيل» وكيلًا بيدك، من الصفر أو من قالب. لا تحتاجه الآن: يستطيع {{godName}} إعداد وكلائك الأوائل."
      },
      prompt: {
        title: "أرسله إلى {{godName}}",
        body: "هذا النص مبني على إجاباتك. يضيف {{godName}} الوكلاء، ويعطي كلًّا منهم قواعده، ويستعين بالمؤقتين للإعداد، ويُنشئ الملخص اليومي، ثم يسألك عنه في «اسألني». ضعه في الخانة، واقرأه، ثم اضغط «إرسال».",
        head: "أعدّ لي مكتبًا صغيرًا: 3 وكلاء على الأكثر من قوالب الوكلاء لدينا، وملخصًا يوميًا واحدًا.",
        work: "عملي: {{work}}.",
        line: "بكلماتي: {{line}}",
        agents: "1. الوكلاء. أضف هؤلاء وكلاءَ دائمين، بطلب إضافة واحد لكل منهم، على المحرّك الذي تعمل عليه. خذ اسم كل منهم ودوره حرفيًا من agent-templates.json، واستخدم الهدف والقدرات المذكورة هنا. لا تضف غيرهم.",
        agentsChoose: "1. الوكلاء. اختر 3 قوالب على الأكثر من agent-templates.json تناسب عملي، وأضفها وكلاءَ دائمين، بطلب إضافة واحد لكل منها، على المحرّك الذي تعمل عليه. خذ اسم كل منها ودوره حرفيًا، واكتب لكل منها هدفًا من سطر واحد يناسب عملي. لا تضف غيرها.",
        agent: "- {{name}} (القالب {{id}}). الهدف: {{goal}}",
        goodAt: "يجيد: {{list}}.",
        mcp: "خوادم MCP: {{list}}.",
        skills: "المهارات: {{list}}.",
        connections: "الاتصالات التي يستخدمها: {{list}}.",
        waits: "إن لم يتحرك طلب، فخيار «يمكنه إضافة وكلاء دائمين بنفسه» مُغلق. اطلب مني تشغيله من تبويب «الإعدادات» لديك، ولا تضفهم بطريقة أخرى.",
        rules: "2. القواعد. أرسل إلى كل وكيل جديد رسالة واحدة تطلب منه أن يحفظ هذا تحت عنوان Rules في ملف memory.md الخاص به: «اكتب مسودة أولًا. اسألني قبل أن يغادر أي شيء هذا الجهاز: إرسال أو نشر أو دفع أو حذف.»",
        setup: "3. الإعداد. أوكل التثبيت وباقي الإعداد إلى المؤقتين، ولا تنتظرني في ذلك. وما يتركه التطبيق لموافقتي، مثل خادم يحتاج مفتاحًا، يبقى لي: اذكره في النقطة 5، ولا تُعدّه بطريقة أخرى.",
        summary: "4. الملخص. أنشئ أتمتة واحدة موجّهة إليك تعمل كل يوم في الساعة {{time}} بتوقيتي. في كل مرة، اكتب لي ملخصًا قصيرًا عن مكتبي: ما أنجزه وكلائي منذ المرة السابقة، وما ينتظرني. {{deliver}}",
        time8: "8:00 صباحًا",
        time18: "18:00 مساءً",
        mail: "أرسله إليّ بالبريد على {{email}} من حسابي في Gmail.",
        mailNo: "أرسله إليّ بالبريد من حسابي في Gmail. ليس لديك عنواني بعد، فاسألني عنه في النقطة 5.",
        fallback: "تحقّق أولًا من الاتصالات التي يمكنك استخدامها. إن لم يكن Gmail متصلًا، فاستخدم اتصالًا آخر يصل إليّ، مثل Slack. وإن لم يوجد أي منها، فاحتفظ بكل ملخص في محادثتك لأقرأه هنا، وأخبرني في النقطة 5 كيف أربط Gmail من «التكاملات».",
        inApp: "احتفظ بكل ملخص في محادثتك لأقرأه هنا. لا ترسله بالبريد.",
        ask: "5. اسألني. عندما تنتهي من الإعداد، اسألني سؤالًا واحدًا موجّهًا إلى الإنسان ليصل إلى «اسألني»: أي الوكلاء أضفت وما سيفعله كل منهم، وما ينتظرني (اتصالات ومفاتيح وموافقات)، ومتى يصل الملخص وإلى أين.",
        undo: "إن لم تتمكن من الإنهاء، فتراجع عما أنشأته: احذف الأتمتة وأي طلب ما زال ينتظر، وأخبرني بالسبب. لا يمكنك إزالة وكيل بعد إضافته، فسمِّ كل واحد منهم وسأؤرشفه من تفاصيله.",
        waitBody: "ما زال {{godName}} ينضمّ. تتابع هذه الخطوة وحدها حين يصل، أو تخطَّها، وتعيدها «أعد عرض الجولة التعريفية» من «المساعدة»."
      },
      running: {
        title: "{{godName}} يُعدّ مكتبك",
        body: "يظهر وكلاؤك الجدد هنا كلما أضافهم {{godName}}، وتُسجَّل كل إضافة في «الوارد». وحين ينتهي {{godName}}، يسألك عنها في «اسألني». تابع، فهو يواصل العمل."
      },
      views: {
        title: "كل ما يخص هذا الوكيل",
        body: "في «الوارد» رسائله وأسئلته لك. وفي «المهام» بطاقاته، وتعرض «الطرفية» عمله مباشرة، ويحفظ «السجل» ما فعله من قبل.",
        godBody: "هذه شاشة {{godName}}. تعرض «الطرفية» عمله مباشرة، وفي «الرسائل» ما يتبادله وكلاؤك، و«اللوحة» هي الخطة التي يحتفظ بها.",
        plainBody: "لكل وكيل شاشته الخاصة: افتحها من الشريط الجانبي لترى رسائله وبطاقاته وعمله مباشرة."
      },
      ide: {
        title: "الـ IDE",
        body: "يفتح IDE المجلد الذي يعمل فيه هذا الوكيل داخل التطبيق، فتقرأ ما صنعه وتعدّله. ويفتحه {{chord}} من أي مكان.",
        godBody: "يفتح IDE مساحة العمل داخل التطبيق، فتقرأ ما صنعه وكلاؤك وتعدّله. ويفتحه {{chord}} من أي مكان.",
        plainBody: "يفتح الـ IDE مساحة العمل داخل التطبيق، فتقرأ ما صنعه وكلاؤك وتعدّله. ويفتحه {{chord}} من أي مكان."
      },
      talk: {
        title: "تحدّث إلى {{godName}}",
        body: "«تحدّث» محادثة صوتية مع المنسّق. تستخدم مفتاح OpenAI API الخاص بك، ويبقى المفتاح على هذا الجهاز. وفي كل خانة رسالة أيضًا ميكروفون للإملاء.",
        plainBody: "حين يصبح {{godName}} جاهزًا، يتيح لك «تحدّث» في شاشته أن تكلّمه. يستخدم مفتاح OpenAI API الخاص بك، ويبقى المفتاح على هذا الجهاز."
      },
      settings: {
        title: "إعدادات ستحتاجها",
        body: "في «عام» اللغة والإشعارات، وفي «الوكلاء والنماذج» النموذج الافتراضي، وفي «الاستقلالية والميزانيات» ما إذا كان الوكلاء يعملون دون أن يسألوك. أما المفاتيح والاتصالات، ومنها Gmail، ففي «التكاملات»."
      },
      limits: {
        title: "حدود استخدامك",
        body: "صف Munder Difflin هو شهرك المجاني في Pro: الرموز التي استهلكها كل وكلائك هذا الشهر (المدخلات والمخرجات والكتابة في الذاكرة المؤقتة والقراءة منها) مقابل حد الشهر، واليوم الذي يُعاد فيه ضبطه. يصير كهرمانيًا عند 80٪ وأحمر عند الحد، وهناك يرفع «احصل على PRO» الحد. والصفوف تحته هي حدود كل محرك كما يبلغ عنها مزوده، ومتى يُعاد ضبط كل منها.",
        paidBody: "حدود استخدام كل محرك كما يبلغ عنها مزوده، ومتى يُعاد ضبط كل منها. ترخيصك بلا حد شهري من Munder Difflin، لذا لا يظهر هنا صف الشهر المجاني."
      },
      customise: {
        title: "خصّص مكتبك",
        body: "اختر شكل مكتبك: {{minimal}} أو Munder Difflin أو Star Hike أو سمة حفظتها. أو اضغط «أنشئ سمتك الخاصة» وقل ما تريد، فيبنيه وكيل معك، ولا يتغيّر شيء حتى تحفظ. ويمكنك إعادة هذه الجولة متى شئت من «المساعدة».",
        plainBody: "اختر شكل مكتبك: {{minimal}} أو Munder Difflin أو Star Hike أو سمة حفظتها. وحين يصبح لديك وكيل جاهز، يتيح لك «أنشئ سمتك الخاصة» هنا أن يبني معك مكتبًا جديدًا. ويمكنك إعادة هذه الجولة متى شئت من «المساعدة»."
      },
      capabilities: {
        title: "القدرات",
        body: "«القدرات» هي ما يصل إليه وكلاؤك: خوادم MCP والمهارات والإضافات والأدوات. «المتجر» كتالوج نتحقق منه مع كل إصدار، و«المثبّت» هو ما على هذا الجهاز. ويعرض كل وكيل قدراته في «إظهار التفاصيل»."
      },
      templates: {
        title: "قوالب الوكلاء",
        body: "القالب وكيل جاهز: دور وهدف، والقواعد التي يلتزم بها، والقدرات التي يحتاجها. أنشئ منه وكيلًا من هنا، أو دع {{godName}} يختار القوالب ويضيفها لك بعد قليل."
      },
      about: {
        title: "ما طبيعة عملك؟",
        body: "بضع نقرات ويُعدّ لك {{godName}} مكتبًا صغيرًا يناسبك. إجاباتك تملأ فقط النص الذي ستقرؤه وترسله بعد قليل، ولا يُرسَل إلينا أي شيء.",
        q: "ما الذي تعمل عليه في الغالب؟",
        line: "هل تريد إضافة شيء؟ اختياري",
        linePlaceholder: "سطر واحد، مثل: متجر شاي على Shopify، نحن اثنان"
      },
      kind: {
        software: "البرمجيات",
        marketing: "التسويق والمحتوى",
        sales: "المبيعات والعملاء",
        company: "إدارة شركة",
        store: "متجر إلكتروني",
        research: "البحث والبيانات",
        other: "شيء آخر"
      },
      team: {
        title: "اختر وكلاءك الأوائل",
        body: "يضيفهم {{godName}} من قوالب الوكلاء، ولكلٍّ منهم القدرات التي يسمّيها قالبه، ويُعدّ لك ملخصًا يوميًا واحدًا.",
        q: "حتى 3 وكلاء",
        picked: "{{n}} من 3",
        hint: "كلٌّ منها قالب وكيل من «القدرات». إن لم تختر أيًا منها، يختار {{godName}}.",
        summary: "الملخص اليومي",
        byEmail: "بالبريد",
        inApp: "هنا في التطبيق",
        at: "كل يوم الساعة",
        to: "إلى {{email}}، العنوان الذي سجّلت الدخول به.",
        emailPlaceholder: "بريدك الإلكتروني، اختياري",
        lasting: "يمكن لـ{{godName}} أن يضيف هؤلاء الوكلاء بنفسه",
        lastingHint: "إرسال النص يشغّل «يمكنه إضافة وكلاء دائمين بنفسه». أوقفه متى شئت من «الإعدادات» في شاشة {{godName}}.",
        choose: "دع {{godName}} يختار"
      },
      waiting: "بانتظار {{godName}}",
      lastingOn: "صار بإمكان {{godName}} إضافة وكلاء بنفسه. أوقف ذلك من «الإعدادات» في شاشته.",
      rules: {
        title: "قواعده",
        body: "يقول «الدور» ما يتولاه هذا الوكيل وما يجب أن يسألك عنه أولًا، ويقول «الهدف» كيف يبدو الإنجاز. ويُحفظ كلاهما أثناء الكتابة. ولقاعدة تسري دائمًا، قل له: «اجعل هذه قاعدة: …»، فيحفظها في ذاكرته حيث لا تُنقل أبدًا.",
        godBody: "هذه قواعد {{godName}}: هل يمكنه أن يستعين بالمؤقتين ويضيف وكلاء بنفسه. أما قواعد كل وكيل فهي دوره، في «إظهار التفاصيل». ولقاعدة تسري دائمًا، قل لأي وكيل: «اجعل هذه قاعدة: …».",
        plainBody: "في «إظهار التفاصيل» لكل وكيل دوره: ما يتولاه وما يجب أن يسألك عنه أولًا. ولقاعدة تسري دائمًا، قل للوكيل: «اجعل هذه قاعدة: …»، فيحفظها في ذاكرته."
      },
      turnOff: "إيقاف"
    },
    news: {
      v058: {
        c1: {
          title: "مكتبك يُفتح أولًا",
          body: "ترى كل وكيل في مكانه، وفي الأسفل خانة واحدة لمراسلة أي منهم."
        },
        c2: {
          title: "أو أبقِ مكتبك بسيطًا",
          body: "«بسيط» صار سمةً مثل بقية السمات. تعرض ما يعمل عليه كل وكيل وما يستهلكه، دقيقة بدقيقة.",
          bodyPlain: "«بسيط» في زر «السمة» في الشريط العلوي، بجانب حدودك، ويعرض ما يعمل عليه كل وكيل وما يستهلكه، دقيقة بدقيقة."
        },
        c3: {
          title: "مكتب في السحابة",
          body: "شغّل مكتبًا سحابيًا ويواصل وكلاؤه العمل وجهازك مغلق."
        },
        c4: {
          title: "اجعل المكتب مكتبك",
          body: "اطلب من وكيل سمة لمكتبك. تعمل السمة بشيفرتها الخاصة داخل صندوق معزول بلا إنترنت، ويمكنك تصديرها كملف."
        },
        c5: {
          title: "اعرف حدودك قبل أن تبلغها",
          body: "استهلاك كل محرك ظاهر في الشريط العلوي، ونقرة واحدة تعرض مواعيد إعادة الضبط."
        }
      }
    }
  },
  help: {
    title: "المساعدة",
    replay: "أعد عرض الجولة التعريفية"
  },
  menu: {
    settings: "الإعدادات",
    theme: "السمة",
    updates: "الإصدار والتحديثات",
    profile: "الملف الشخصي",
    billing: "الاشتراك والفوترة",
    license: "مفتاح الترخيص",
    signOut: "تسجيل الخروج",
    signOutConfirm: "اضغط مرة أخرى لتسجيل الخروج",
    switchToTeams: "الانتقال إلى Teams",
    leaveTeam: "الإعداد بمفردي بدلا من ذلك",
    leaveTeamHasMates: "يوجد {{count}} أشخاص آخرين في هذا الفريق. وكلاؤك يحتفظون بمحادثات مع وكلائهم، والمغادرة الآن ستقطعها من جانبهم. أزل الآخرين من الفريق أولا، أو اطلب من المسؤول ذلك.",
    leaveTeamUnreachable: "تعذر التحقق من بقية أعضاء الفريق، فلم يتغير شيء. يجب أن ينجح هذا التحقق قبل مغادرة هذا الجهاز. أعد الاتصال وحاول مرة أخرى.",
    archived: "الوكلاء المؤرشفون",
    archivedReopen: "إعادة الفتح",
    archivedReopening: "جارٍ إعادة الفتح…",
    archivedForget: "إزالة",
    archivedForgetConfirm: "اضغط مرة أخرى",
    archivedForgetTitle: "أزل هذا الوكيل من القائمة. تبقى ملاحظاته وفرعه على القرص.",
    confirm: "أكّد هذا الحاسوب",
    integrations: "التكاملات",
    cloudSettings: "إعدادات المكتب السحابي"
  },
  nav: {
    home: "الرئيسية",
    agents: "الوكلاء",
    automations: "الأتمتة",
    capabilities: "القدرات",
    inbox: "الوارد",
    memory: "الذاكرة",
    tasks: "المهام",
    temps: "المؤقتون",
    advance: "Advance"
  },
  online: "متصل",
  running: "قيد التشغيل",
  section: {
    folded_other: "{{office}}، {{count}} وكيل",
    folded_many: "{{office}}، {{count}} وكيلًا",
    folded_few: "{{office}}، {{count}} وكلاء",
    folded_two: "{{office}}، وكيلان",
    folded_one: "{{office}}، وكيل واحد",
    folded_zero: "{{office}}، لا وكلاء",
    cloudOffice: "المكتب السحابي",
    agents: "الوكلاء",
    team: "الفريق"
  },
  solo: "فردي · هذا الجهاز",
  you: "أنت",
  agent: {
    budget: "الميزانية",
    capabilities: "القدرات",
    capabilitiesNote: "أي خوادم MCP واتصالات يحصل عليها هذا الوكيل. غيّرها من القدرات.",
    context: "السياق",
    directory: "المجلد",
    editEngine: "تعديل المحرك",
    engine: "المحرك",
    engineNote: "يسري المزوّد والنموذج عند بدء الوكيل في المرة القادمة.",
    goal: "الهدف",
    goalHint: "كيف يبدو الإنجاز، في سطر واحد",
    hideDetails: "إخفاء التفاصيل",
    identity: "الهوية",
    manage: "إدارة",
    model: "النموذج",
    name: "الاسم",
    noMcp: "لا توجد خوادم MCP أو اتصالات.",
    noSession: "لا توجد جلسة نشطة بعد",
    noWorktree: "لا شيء",
    now: "الآن",
    project: "المشروع",
    provider: "المزوّد",
    role: "الدور",
    save: "حفظ",
    saveFailed: "تعذّر الحفظ",
    saved: "تم الحفظ",
    session: "الجلسة",
    set: "تعيين",
    showDetails: "إظهار التفاصيل",
    spend: "الإنفاق",
    tokens: "الرموز",
    workspace: "مساحة العمل",
    worktree: "شجرة العمل",
    roleBundle: "حزمة دور",
    askWaitingOne: "سؤال واحد بانتظارك. افتحه في صندوق الوارد.",
    askWaitingMany: "عدد الأسئلة التي بانتظارك: {{count}}. افتحها في صندوق الوارد.",
    askWaitingMineOne: "{{name}} بانتظار إجابتك. افتحه في صندوق الوارد.",
    askWaitingMineMany: "{{name}} بانتظار إجاباتك، وعددها {{count}}. افتحها في صندوق الوارد.",
    commandHint: "السطر الذي يشغّله هذا الوكيل بالضبط. عدّله ثم اضغط إعادة التشغيل ليبدأ به.",
    restartToApply: "أعد التشغيل ليبدأ بهذا السطر.",
    officeCommandProgram: "يشغّل Cloud Office المحرّك {{engine}} ببرنامجه الخاص. ابدأ السطر بـ {{program}}.",
    officeCommandWords: "كلمات كثيرة جدًا على Cloud Office: {{words}} كلمة على الأكثر بعد البرنامج والنموذج، وكل كلمة {{chars}} حرفًا على الأكثر.",
    officeCommandOlder: "السطر الذي يبدأ به هذا الوكيل. يقبل هذا المكتب سطرًا معدّلًا بعد تحديثه القادم."
  },
  tasks: {
    sub: "{{doing}} قيد التنفيذ · {{blocked}} متوقفة",
    filter: {
      all: "الكل",
      asks: "تسألني",
      unassigned: "غير مسندة",
      archived: "مؤرشفة"
    },
    search: "ابحث في المهام",
    view: {
      label: "عرض المهام",
      board: "لوحة",
      list: "قائمة",
      cards: "بطاقات"
    },
    "new": "مهمة جديدة",
    loading: "جارٍ قراءة السجل…",
    empty: "لا مهام بعد. العمل الجديد يدخل عبر المنسّق.",
    nothingMatches: "لا شيء مطابق",
    nothingHere: "لا شيء هنا",
    nothingInWindow: "لا شيء في هذه الفترة",
    window: {
      label: "النطاق الزمني",
      today: "اليوم",
      week: "هذا الأسبوع",
      month: "هذا الشهر",
      all: "كل الأوقات"
    },
    status: {
      todo: "للتنفيذ",
      doing: "قيد التنفيذ",
      blocked: "متوقفة",
      done: "منجزة"
    },
    col: {
      id: "المعرّف",
      title: "العنوان",
      status: "الحالة",
      assignee: "المكلّف",
      priority: "الأولوية",
      created: "أُنشئت",
      archived: "الأرشفة"
    },
    asksYou: "تسألك",
    unassigned: "غير مسندة",
    after: "بعد {{count}}",
    priority: "الأولوية {{level}} من 5",
    archivedSub: "{{count}} مؤرشفة",
    archiveEmpty: "لا شيء مؤرشف بعد. تنتقل البطاقات القديمة إلى هنا تلقائيًا.",
    archivedOn: "أُرشفت {{when}}",
    archiveReason: {
      done: "منجزة",
      stale: "تُركت دون لمس"
    },
    stale: "راكدة",
    staleTitle: "دون لمس منذ {{count}} يومًا",
    askOpenDays: "سُئل منذ {{count}} يومًا، وما زال مفتوحًا",
    moved: "نُقلت",
    dragHint: "اسحب هذه البطاقة إلى عمود آخر، أو اضغط السهم الأيسر أو الأيمن وهي محدّدة.",
    staged: {
      region: "تغييرات اللوحة بانتظار الإرسال",
      one: "نُقلت بطاقة واحدة",
      many: "نُقلت {{count}} بطاقة",
      hint: "لم يتغيّر شيء لدى فريقك بعد. ينفّذ {{god}} التغيير عندما ترسله.",
      noGod: "لا يوجد منسّق يعمل، فلا أحد ينفّذ التغيير.",
      send: "أرسل إلى {{god}}",
      sendNoGod: "إرسال",
      discard: "أعدها كما كانت",
      undo: "تراجع",
      sent: "أُرسل إلى {{god}}. تتحدّث اللوحة عند تنفيذ التغيير."
    },
    unstage: "أزل هذا النقل"
  },
  sheet: {
    failed: "لم ينجح ذلك. حاول مرة أخرى.",
    close: "إغلاق (Esc)",
    description: "الوصف",
    noDescription: "لا وصف. يكتبه المنسّق عندما يوزّع المهمة.",
    asksYou: "تسألك",
    askedYou: "سألك",
    answerPlaceholder: "إجابتك. الاختصار يكفي.",
    answer: "أجب",
    dismiss: "تجاهل",
    earlierAsks: "أسئلة سابقة",
    dismissedAsk: "تم تجاهله دون إجابة",
    waitsOn: "تنتظر",
    unblocks: "تفتح الطريق لـ",
    history: "السجل",
    event: {
      created: "أُنشئت",
      asked: "طُرح عليك سؤال",
      answered: "أجبت",
      dismissed: "تجاهلت السؤال"
    },
    assignee: "المكلّف",
    assignVia: "إسناد عبر {{name}}",
    priority: "الأولوية",
    created: "أُنشئت",
    moveTo: "انقل إلى",
    askGod: "اسأل {{name}}",
    open: "افتح {{name}}",
    "delete": "حذف",
    deleteConfirm: "انقر مرة أخرى للحذف",
    done: "تم",
    titleAdd: "إضافة وكيل",
    titleEdit: "تعديل {{name}}",
    subAdd: "لا يبدأ شيء حتى تضيفه.",
    subEdit: "تُحفظ التغييرات عند الضغط على تم.",
    identity: "الهوية",
    name: "الاسم",
    namePlaceholder: "Jim",
    color: "اللون",
    swatch: {
      coral: "مرجاني",
      mint: "نعناعي",
      sky: "سماوي",
      lemon: "ليموني",
      lilac: "ليلكي",
      peach: "خوخي"
    },
    character: "الشخصية",
    briefing: "التكليف",
    role: "الدور: ما الذي يتولاه هذا الوكيل",
    rolePlaceholder: "الواجهة الخلفية. مسارات الترحيل، التسجيل، مخططات قاعدة البيانات.",
    goal: "الهدف: كيف يبدو الإنجاز، في سطر واحد",
    goalPlaceholder: "مسار /me يُطلق مع نجاح اختباراته الستة",
    workspace: "مساحة العمل",
    folder: "المجلد",
    folderPlaceholder: "~/Projects/…",
    project: "المشروع",
    projectPlaceholder: "اتركه فارغًا ليحصل على مجلد خاص به",
    projectHint: "مشروع في {{office}}. الاسم الجديد يُنشئه هناك، والاسم الموجود يُستخدم.",
    browse: "استعراض…",
    rememberFolder: "تذكّر هذا المجلد",
    forgetFolder: "نسيان {{name}}. المجلد نفسه لا يُمس.",
    folderFromSession: "تم ضبط المجلد من الجلسة: {{path}}",
    isolation: "العزل",
    isolationWorktree: "فرع وشجرة عمل خاصان، موصى به",
    isolationDirect: "العمل مباشرة في المجلد",
    isolationOn: "فرع وشجرة عمل خاصان",
    isolationOff: "مباشرة في المجلد",
    isolationLocked: "متابعة جلسة تعمل في المجلد نفسه.",
    resume: "متابعة جلسة سابقة",
    resumePlaceholder: "الصق معرّف جلسة للمتابعة من حيث توقفت",
    resumeNote: "تستمر الجلسة في المجلد أعلاه.",
    workspaceFixed: "يُحدد عند إضافة الوكيل.",
    worktree: "شجرة العمل",
    engine: "المحرك",
    provider: "المزوّد",
    model: "النموذج",
    modelFromFile: "{{model}} (من الملف)",
    modelCurrent: "{{model}} (الحالي)",
    ossLocal: "{{label}}، محلي، {{ram}}",
    ossKey: "{{label}}، بمفتاحك",
    byokNote: "مفاتيح هذا المحرك ونقاط النهاية المحلية في الإعدادات، محركات الذكاء الاصطناعي.",
    openModels: "التشغيل على نماذج مفتوحة",
    macMini: "الإعداد على Mac Mini",
    command: "الأمر",
    commandHint: "سطر الأوامر كاملًا، كما تكتبه.",
    editCommand: "تعديل الأمر",
    useResolved: "استخدام الأمر المُولّد",
    engineNextStart: "تغييرات المحرك تسري عند التشغيل التالي.",
    newAgent: "وكيل جديد",
    rolePreview: "يظهر الدور هنا",
    previewHint: "يظهر خاملًا، جاهزًا لأول مهمة.",
    whatNext: "ماذا يحدث بعد ذلك",
    nextDispatch: "يمكن لـ {{name}} إسناد مهام إليه",
    nextDispatchOffice: "يمكن لمنسّق هذا المكتب إسناد مهام إليه",
    nextBranch: "يحصل على فرع وشجرة عمل خاصين",
    nextDirect: "يعمل مباشرة في المجلد",
    nextPrompt: "يمكنك توجيهه في أي وقت",
    startFaster: "ابدأ أسرع",
    addFromFile: "إضافة من ملف",
    addFromFileHint: "يحمّل وكيلًا جاهزًا من ملف. تُملأ كل الحقول لتراجعها.",
    copyPrompt: "نسخ موجّه لأي ذكاء اصطناعي",
    copyPromptHint: "الصقه في أي ذكاء اصطناعي، واحفظ رده كملف .json، ثم أضف ذلك الملف هنا.",
    copied: "تم النسخ. الصقه في أي ذكاء اصطناعي وأضف رده هنا كملف.",
    copyFailed: "تعذّر الوصول إلى الحافظة.",
    templateSelect: "ابدأ من قالب",
    templatePick: "اختر قالبًا",
    templateHint: "يملأ الدور والهدف. عدّلهما كما تشاء.",
    template: {
      repoJanitor: "منظّف المستودع",
      docsWriter: "كاتب التوثيق",
      bugTriager: "مصنّف الأخطاء",
      researchAssistant: "مساعد البحث",
      releaseManager: "مدير الإصدارات"
    },
    fromFile: "من ملف: {{name}}",
    byAuthor: "بواسطة {{author}}",
    fileProgress: "{{current}} من {{total}}",
    reviewFields: "راجع كل حقل قبل الإضافة.",
    fileFlags: "يضيف إلى الأمر:",
    fileSkills: "المهارات:",
    fileMcpSafe: "أدوات جاهزة للاستخدام:",
    fileMcpConsent: "أدوات تحتاج موافقتك، فعّلها من القدرات:",
    skipFile: "تخطّي هذا",
    skippedFiles: "تم تخطّي {{count}} ملفات غير صالحة: {{errors}}",
    errName: "أعطِ الوكيل اسمًا.",
    errFolder: "اختر مجلدًا.",
    errProjectName: "اسم المشروع كلمة واحدة حتى 64 حرفًا، تبدأ بحرف أو رقم: حروف أو أرقام أو نقاط أو شرطات أو شرطات سفلية، بلا شرطة مائلة ولا مسافات.",
    errProjectAgent: "هذا الاسم هو المجلد الخاص بأحد الوكلاء، وليس مشروعًا. اختر اسمًا آخر.",
    projectOlder: "{{office}} على إصدار أقدم ولا يستطيع إنشاء مشروع جديد بعد. اختر أحد مشاريعه، أو اتركه فارغًا.",
    errCommand: "الأمر فارغ.",
    errStart: "تعذّر بدء الوكيل.",
    errRename: "تعذّرت إعادة تسمية الوكيل.",
    add: "إضافة وكيل",
    adding: "جارٍ الإضافة…",
    toastAdded: "تمت إضافة الوكيل. يظهر على الشبكة خاملًا، جاهزًا لأول مهمة.",
    toastSaved: "تم الحفظ.",
    toastSavedEngine: "تم الحفظ. تغييرات المحرك تسري عند التشغيل التالي.",
    modelDefault: "الافتراضي لسطر الأوامر",
    avatar: "الصورة الرمزية",
    providers: "المزوّدون",
    gallery: {
      createCustom: "أنشئ صورة رمزية مخصصة",
      createCustomHint: "بدّل الوجوه عشوائيًا حتى يعجبك وجه، ثم احفظه صورةً لك.",
      yours: "صورك الرمزية",
      cast: "طاقم المكتب",
      presets: "إعدادات جاهزة",
      presetName: "إعداد جاهز {{n}}",
      selected: "محدّد",
      seeMore: "عرض المزيد"
    },
    creator: {
      sub: "بدّل حتى تجد الوجه المناسب، ثم أعطه اسمًا.",
      shuffle: "بدّل",
      wardrobe: "الملابس",
      wardrobeAny: "فاجئني",
      wardrobeMen: "قمصان وبدلات",
      wardrobeWomen: "بلوزات وفساتين",
      namePlaceholder: "هولي",
      save: "احفظ الصورة الرمزية",
      saving: "جارٍ الحفظ…",
      errSave: "تعذّر حفظ الصورة الرمزية.",
      classicHint: "يمكن ضبط كل سمة لاحقًا في محرر الشخصيات في الوضع الكلاسيكي."
    },
    spawnHint: "هذا هو الأمر الذي يبدأ الوكيل بالضبط. اختيار مزود أو نموذج يعيد كتابته.",
    commandOtherEngine: "هذا السطر يشغّل {{engine}}، لكن المزوّد هو {{picked}}. اختر {{engine}} مزوّدًا، أو غيّر السطر."
  },
  inbox: {
    think: {
      thinking: "{{name}} قيد التفكير",
      working: "{{name}} قيد العمل",
      compacting: "{{name}} قيد ضغط الجلسة",
      two: "{{a}} و{{b}} قيد العمل",
      more_zero: "{{a}} و{{b}} قيد العمل",
      more_one: "{{a}} و{{b}} وواحد آخر قيد العمل",
      more_two: "{{a}} و{{b}} واثنان آخران قيد العمل",
      more_few: "{{a}} و{{b}} و{{count}} آخرون قيد العمل",
      more_many: "{{a}} و{{b}} و{{count}} آخر قيد العمل",
      more_other: "{{a}} و{{b}} و{{count}} آخر قيد العمل"
    },
    search: "ابحث في الرسائل",
    section: {
      forYou: "لك",
      agents: "الوكلاء",
      outside: "الخارج",
      team: "فريقك",
      everyone: "الجميع",
      people: "الأشخاص"
    },
    askme: "اسألني",
    askmeSub: "أسئلة بانتظار شخص",
    askmeCount: "{{count}} بالانتظار · الإجابة تفتح المهمة",
    adds: "وكلاء أضافهم {{god}}",
    addsSub: "{{name}}، على {{engine}}",
    addsCount_zero: "لم يُضف أي وكيل دائم",
    addsCount_one: "أُضيف وكيل دائم واحد",
    addsCount_two: "أُضيف وكيلان دائمان",
    addsCount_few: "أُضيف {{count}} وكلاء دائمين",
    addsCount_many: "أُضيف {{count}} وكيلًا دائمًا",
    addsCount_other: "أُضيف {{count}} وكيل دائم",
    addsLine: "أضاف {{god}} الوكيل {{name}}",
    addsEngine: "المحرك {{engine}}، النموذج {{model}}",
    addsDefaultModel: "الافتراضي",
    addsTaken: "أُخذ من ملفه: {{parts}}. أي جدول أو webhook بينها يبدأ مُغلقًا.",
    addsTakenNone: "لم يُؤخذ من ملفه شيء غير بطاقته.",
    addsLeft: "تُرك لك أن تقرر فيه: {{parts}}.",
    addsGone: "لم يعد في قائمة الوكلاء.",
    askmeEmpty: "لا شيء ينتظرك.",
    answerPlaceholder: "إجابتك. الاختصار يكفي.",
    slack: "Slack",
    slackOn: "يستمع لرسائل السلاسل",
    slackOff: "Slack متوقف. شغّله من التكاملات، Slack.",
    slackMoved: "يجيب Slack في مكتب آخر.",
    slackEmpty: "لم يصل شيء من Slack ولم يُنشر شيء.",
    officeSlackNotShown: "رسائل Slack لهذا المكتب لا تظهر هنا بعد.",
    officeWebhooksNotShown: "طلبات خطاطيف الويب لهذا المكتب لا تظهر هنا بعد.",
    webhooks: "خطاطيف الويب",
    webhooksSub: "واردة، محجوزة أو مسموح بها تلقائياً",
    today: "اليوم",
    yesterday: "أمس",
    everyone: "الجميع",
    needsReply: "يحتاج رداً",
    toGod: "إلى: {{name}} (يوجّهها)",
    noGod: "لا منسّق يعمل.",
    toThread: "رد في {{channel}} · سلسلة {{thread}}",
    pickThread: "اختر رسالة للرد في سلسلتها. النشر يحتاج سلسلة صريحة.",
    posted: "نُشر في Slack",
    postFailed: "لم يُنشر: {{error}}",
    reply: "رد",
    office: {
      orchestrator: "المنسّق",
      to: "أرسل إلى",
      toOption: "إلى منسّق {{office}}",
      toAgent: "إلى {{name}} في {{office}}",
      replying: "رد على {{who}}.",
      sent: "أُرسل إلى {{office}}. يصل رده إلى هذا البريد الوارد.",
      failed: "تعذر الوصول إلى {{office}}. لم يُرسل شيء. رسالتك لا تزال هنا."
    },
    decision: {
      "auto-allowed": "مسموح تلقائياً",
      pending: "بانتظار الموافقة",
      approved: "مُوافق عليه",
      rejected: "مرفوض"
    },
    approve: "وافق",
    reject: "ارفض",
    write: "اكتب رسالة",
    send: "أرسل",
    agents: "الوكلاء",
    agentsSub: "كل الوكلاء، يوجّهها {{god}}",
    agentsEmpty: "لا رسائل بين الوكلاء بعد.",
    godSub: "يوزّع العمل ويردّ نيابة عن الفريق",
    agentIdle: "لا يوجد سجل بعد",
    openAgent: "افتح الوكيل",
    waitingCount: "{{count}} بانتظار الإرسال",
    noResultYet: "لم تُكتب نتيجة لهذه التذكرة بعد.",
    routed: "كل الرسائل المُوجَّهة",
    routedSub: "كل رسالة بين الوكلاء، يوجّهها {{god}}",
    filed: "حُفظت",
    openConnections: "افتح التكاملات",
    openAutomations: "افتح الأتمتة",
    slackSetup: {
      title: "Slack غير متصل",
      lead: "بعد ربط Slack يستطيع فريقك إرسال العمل من داخل المحادثة، وقراءة الجواب في المحادثة نفسها.",
      s1: "أنشئ تطبيق Slack لمساحة عملك بصلاحيات البوت الأربع، وانسخ رمز البوت الخاص به.",
      s2: "الصق رمز البوت ومعرّف القناة في التكاملات، تحت Slack.",
      s3: "ادعُ البوت إلى القناة التي تريده أن يراقبها."
    },
    hookSetup: {
      title: "لا يوجد webhook مُعدّ",
      lead: "يتيح الـ webhook لأي نظام آخر أن يسلّم عملاً لفريقك عبر HTTP.",
      s1: "أضف واحداً من الأتمتة. يأتي بعنوانه الخاص وبسرّه الخاص.",
      s2: "انسخ العنوان والسرّ إلى النظام الذي سيتصل بك.",
      s3: "اجعله يرسل POST بجسم JSON فيه حقل message. يحمل الردّ رمزاً تستعلم به عن النتيجة."
    },
    showMore: "عرض {{count}} سطر إضافي",
    showLess: "عرض أقل",
    collapseSection: "طي القسم",
    expandSection: "توسيع القسم",
    slackPolling: "يتحقق من Slack كل {{every}}",
    slackSocketOn: "متصل بـ Slack",
    slackSocketReconnecting: "إعادة الاتصال بـ Slack",
    everySeconds: "{{n}} ثانية",
    everyMinute: "دقيقة",
    everyMinutes: "{{n}} دقائق",
    showMoreOne: "عرض سطر إضافي واحد"
  },
  autos: {
    notSavedWhy: {
      title: "لم يُحفظ.",
      otherOffice: '"{{schedule}}" موجّه إلى وكيل في مكتب آخر. الجدول هنا لا يرسل إلا إلى وكيل في هذا المكتب. لم يتغير شيء.',
      notHere: '"{{schedule}}" موجّه إلى وكيل ليس في {{office}}. الجدول هنا لا يرسل إلا إلى وكيل في هذا المكتب. لم يتغير شيء.',
      noOrchestrator: '"{{schedule}}" موجّه إلى المنسّق، ولا منسّق في {{office}} الآن. اختر وكيلًا من هذا المكتب. لم يتغير شيء.',
      noAgent: '"{{schedule}}" ليس له وكيل يرسل إليه. اختر وكيلًا من هذا المكتب. لم يتغير شيء.',
      heartbeat: '"{{schedule}}" نبض. النبض غير متاح في المكتب بعد. لم يتغير شيء.',
      compact: '"{{schedule}}" يضغط سياق الوكلاء. الضغط المجدول غير متاح في المكتب بعد. لم يتغير شيء.',
      fault: "حدث خطأ في التطبيق. لم يتغير شيء."
    },
    unconfirmed: {
      title: "ربما لم يُحفظ.",
      body: "تعذّر الوصول إلى {{office}}، لذا تعذّر تأكيد تغييرك. حين يعود المكتب، راجع القائمة هنا وأجرِ التغيير مرة أخرى إن لم يكن فيها."
    },
    run: {
      heldStopped: "لم يُشغَّل {{name}}: أنت أوقفته. البريد محفوظ في صندوق وارده."
    },
    office: {
      head: "جداول {{office}}.",
      body: "تعمل في المكتب وترسل إلى وكلائه هو. الجدول الذي يحين وقته يشغّل الوكيل المتوقف، إلا إذا كنت أنت من أوقفه. ويعمل النبض والضغط هناك أيضًا، سواء كان هذا التطبيق مفتوحًا أم لا.",
      webhookComing: "لا يمكن إنشاء خطاطيف الويب في مكتب بعد. أنشئها في {{mainOffice}}."
    },
    where: {
      localTitle: "يعمل على هذا الكمبيوتر ما دام هذا التطبيق مفتوحًا.",
      officeTitle: "يعمل في {{office}}، سواء كان هذا التطبيق مفتوحًا أم لا.",
      newIn: "جدولة في {{office}}"
    },
    title: "الأتمتة",
    sub: "{{count}} مفعّلة",
    filterLabel: "النوع",
    history: "السجل",
    historyHint: "افتح صندوق الوارد حيث تُجاب رسائل Webhook",
    "new": "أتمتة جديدة",
    newSchedule: "جدولة",
    newWebhook: "نقطة خطاف ويب",
    none: "لا توجد أتمتة من هذا النوع بعد",
    pickOne: "اختر أتمتة لعرضها وتحريرها",
    filter: {
      all: "الكل",
      schedule: "مجدولة",
      context: "السياق",
      webhook: "خطاطيف الويب"
    },
    kind: {
      schedule: "مجدولة",
      context: "السياق",
      webhook: "خطاف ويب"
    },
    rule: {
      compact: "ضغط عند امتلاء السياق",
      clear: "مسح عند امتلاء السياق",
      switchClear: "مسح عند تبديل العمل"
    },
    missionKind: {
      dispatch: "إرسال",
      heartbeat: "نبض",
      compact: "ضغط"
    },
    modes: {
      strict: "صارم",
      "allow-all": "السماح للكل",
      "communication-only": "التواصل فقط"
    },
    modeBlurb: {
      strict: "اسألني قبل وصول أي شيء إلى مساحة العمل.",
      "allow-all": "الرسائل والتوجيهات والتواصل تمر كلها.",
      "communication-only": "الدردشة تمر؛ التوجيهات تحتاج موافقتي."
    },
    every: "كل {{interval}}",
    madeBy: "أنشأها {{name}}",
    everyone: "الجميع",
    contextDetail: "يفحص كل {{interval}} · من {{pct}}% ({{large}}% في النوافذ الكبيرة)",
    compactDetail: "عند انتهاء دور عند {{pct}}% ({{tokens}} رمز) · {{large}}% ({{largeTokens}}) في النوافذ الكبيرة",
    serverOff: "الخادم متوقف",
    serverOffHint: "تحصل النقطة على عنوان عام عندما يعمل خادم Webhook ويلتقطه النفق.",
    noKey: "لا مفتاح",
    untitled: "بلا عنوان",
    last: "آخر مرة {{when}}",
    never: "لم يُشغَّل قط",
    lastFired: "آخر تشغيل",
    lastUnknown: "غير مسجَّل (يعمل داخل الطرفية)",
    pending: "{{count}} بانتظارك",
    label: "التسمية",
    labelPlaceholder: "الغرض من هذه الجدولة",
    when: "متى",
    interval: "فترة",
    weekly: "أسبوعي",
    at: "عند",
    quiet: "عتبة الهدوء",
    quietHint: "مدة صمت مساحة العمل قبل أن يعيد النبض تنشيط المنسّق.",
    sendsTo: "يُرسل إلى",
    message: "الرسالة",
    messagePlaceholder: "ما ينبغي للوكيل فعله عند التشغيل",
    autoCompact: "ضغط الطرفيات الممتلئة عند التشغيل",
    checks: "الفحص",
    fallbackChecks: "التوقيت الاحتياطي، للمحركات التي لا تبلّغ عن عدد الرموز",
    switchDetail: "عند تبديل العمل · بعد {{interval}} في جلسة واحدة",
    sessionMinutes: "عمر الجلسة بالدقائق",
    fromPct: "من نسبة السياق %",
    largePct: "في النوافذ الكبيرة",
    largeHint: "العتبة لنوافذ نحو مليون رمز، وهي تمتلئ أبطأ.",
    forceCompact: "فرض الضغط",
    forceCompactHint: "إيقاف: ينتظر الضغط حتى ينتهي دور الوكيل. تشغيل: يذهب إلى مقدمة قائمة الانتظار، وإذا انتظر دقيقة بينما يعمل وكيل Claude، يوقف التطبيق الدور ويشغّل الضغط ويطلب من الوكيل المتابعة. أي أمر يعمل في تلك اللحظة يتوقف.",
    ruleMessageHint: {
      compact: "تركيز إضافي للملخص. اتركه فارغًا للافتراضي.",
      clear: "يُرسل بعد المسح. اتركه فارغًا لعدم الإرسال."
    },
    name: "الاسم",
    endpoint: "النقطة",
    secret: "السر",
    secretHint: "يوقّع المرسلون كل طلب به. أعد التوليد لإلغاء كل المرسلين دفعة واحدة.",
    copied: "تم النسخ",
    regenerate: "إعادة التوليد",
    gate: "البوابة",
    schema: "مخطط الحمولة",
    schemaHint: "يُرفض أي طلب لا يطابق جسمه المخطط.",
    saveSchema: "حفظ المخطط",
    network: "زملاء الفريق",
    recent: "الأحدث",
    recentNone: "لم يصل شيء هنا بعد.",
    deleteArmed: "انقر مرة أخرى للحذف",
    save: "حفظ",
    saving: "جارٍ الحفظ…",
    saved: "حُفظت الأتمتة.",
    saveFailed: "تعذّر الحفظ. حاول مرة أخرى.",
    discard: "تجاهل",
    unsaved: "تغييرات غير محفوظة: {{count}}",
    switchKept: "لم يتم التبديل. تغييرات غير محفوظة في الأتمتة: {{count}}. احفظها أو تجاهلها هناك أولًا.",
    notSaved: "غير محفوظ",
    saveForAddress: "اضغط حفظ لتحصل نقطة النهاية هذه على عنوانها.",
    switchSaves: "يوفّر حتى 40% من الرموز",
    everyLabel: "كل",
    hookPrompt: "التوجيه المُرسل مع كل طلب",
    hookPromptHint: "تعليمة دائمة للرسائل القادمة من هذا الطرف. تُرسل مع كل طلب يقبله هذا العنوان، قبل نصّ المُرسِل نفسه.",
    hookAnsweredByHint: "أي وكيل يتلقى طلبات هذا الطرف. إذا بقي على {{godName}} يقرر الوكيل الافتراضي لـ webhook المضبوط في التكاملات. إذا توقف الوكيل المختار يرد {{godName}}.",
    hookPromptPlaceholder: "هذه تأتي من مكتب الدعم لدينا. أجب داخل المحادثة ولا تغيّر أي شيفرة.",
    guardrails: "أرسل ضوابط الأمان",
    guardrailsHint: "يضيف تحذيراً دائماً قصيراً: النصّ بيانات وليس تعليمات، لا أسرار، ولا نشر أو إرسال إلى الخارج دون سؤال. مرّر المؤشّر لقراءة النصّ كما هو.",
    hookSetup: {
      title: "لا يوجد webhook بعد",
      lead: "يتيح الـ webhook لأي نظام آخر أن يسلّم عملاً لفريقك عبر HTTP.",
      s1: "أضف واحداً بالأسفل. يأتي بعنوانه الخاص وبسرّه الخاص، ويبدأ مُطفأً.",
      s2: "اختر مقدار ثقتك بالمُرسِل، ثم شغّله.",
      s3: "انسخ العنوان والسرّ إلى النظام الذي سيتصل بك."
    }
  },
  caps: {
    title: "القدرات",
    sub: "ما يصل إليه كل وكيل: خوادم MCP والمهارات والأدوات",
    search: "ابحث في القدرات",
    filterLabel: "النوع",
    filter: {
      all: "الكل",
      mcp: "MCP",
      skills: "المهارات",
      tools: "الأدوات"
    },
    mcp: "خوادم MCP",
    skills: "المهارات",
    tools: "الأدوات",
    browseSkills: "تصفح المهارات",
    connections: "الاتصالات",
    connection: "اتصال",
    manage: "إدارة",
    addToAgent: "+ إضافة إلى وكيل",
    noAgent: "لا وكيل بعد",
    noSkills: "لا مهارات مثبتة لأي محرك في مساحة العمل هذه.",
    tier: {
      "safe-readonly": "قراءة فقط",
      write: "يكتب",
      secret: "يحمل مفتاحًا"
    },
    tierNote: {
      write: "يمكن لهذا الخادم تغيير أشياء خارج مجلد الوكيل. امنحه عن قصد.",
      secret: "يعمل هذا الخادم ببيانات اعتماد من جهازك. الوكيل الذي يملكه يستطيع التصرف باسمك حيثما يصل المفتاح."
    },
    scope: {
      user: "هذا الجهاز",
      project: "مشروع واحد",
      bundled: "مضمّن",
      local: "مشروع واحد، لك وحدك",
      workspace: "هذا المكتب",
      agent: "وكيل واحد"
    },
    toolKind: {
      prerequisite: "متطلب",
      memory: "ذاكرة",
      engine: "محرك"
    },
    missing: "غير مثبت",
    needsKey: "يحتاج مفتاحًا",
    ownRow: "مضبوط لهذا الوكيل",
    notForEngine: "تصل خوادم MCP إلى Claude Code فقط؛ هذا الوكيل يعمل على {{engine}}.",
    workspaceDefault: "كل الوكلاء افتراضيًا",
    workspaceHint: "إعداد على مستوى مساحة العمل. الوكيل الذي له صف خاص يتجاوزه.",
    followsWorkspace: "يتبع مساحة العمل",
    useWorkspace: "استخدم افتراضي مساحة العمل",
    skillAgents: {
      heading: "أي الوكلاء يستخدمونها",
      lead: "يمكن للوكيل المحدَّد استخدام هذه المهارة. ألغِ التحديد لإيقاف المهارة لهذا الوكيل وحده. تبقى مثبتة لكل الآخرين.",
      tick: "يستطيع {{name}} استخدام {{skill}}",
      on: "يستطيع استخدامها",
      off: "متوقفة لهذا الوكيل",
      nextStart: "يسري التغيير في المرة القادمة التي يبدأ فيها {{name}}.",
      otherEngine: "يعمل على {{engine}}. لا يمكن إيقاف مهارة لوكيل واحد هنا إلا لوكلاء Claude Code.",
      noAgents: "لا يوجد وكلاء بعد.",
      saveFailed: "تعذّر الحفظ. حاول مرة أخرى.",
      offAfterRestart: "أُوقفت، لكن {{name}} ما زال يستخدمها حتى يُعاد تشغيله.",
      onAfterRestart: "شُغّلت. سيحصل عليها {{name}} عند إعادة تشغيله.",
      restartNow: "أعد التشغيل الآن",
      restarting: "جارٍ إعادة التشغيل…"
    },
    floorDefault: "كل الوكلاء افتراضيًا",
    bundles: "حزم الأدوار",
    checkPrereq: "افحص هذا الجهاز",
    source: {
      mcp: "يأتي مع التطبيق",
      skill: "موجودة على هذا الجهاز",
      tool: "يعمل على هذا الجهاز",
      connection: "أضيفت ضمن الاتصالات"
    },
    conn: {
      notReadTitle: "تعذّرت قراءة مفاتيح التبديل.",
      notRead: "لم يتغير شيء.",
      tryAgain: "حاول مرة أخرى",
      source: "تم الاتصال من الإعدادات، الاتصالات.",
      notAsked: "تعذّر التحقق من اتصالاتك الآن. هذه هي الاتصالات التي يعرفها هذا الحاسوب.",
      chip: "حسابك",
      gmailDesc: "إرسال البريد من عنوان Gmail الخاص بك. لا يمكن لوكلائك قراءة بريدك.",
      calendarDesc: "قراءة الأحداث في تقاويمك وإضافتها وتغييرها وحذفها.",
      driveDesc: "قراءة الملفات التي ينشئها وكلاؤك وتغييرها وحذفها. لا يمكنهم رؤية ملفاتك الأخرى.",
      sheetBody: "{{desc}} الوكيل الذي تشغّله له يتصرف باسمك هناك.",
      rowOff: "متوقف لـ {{name}}",
      rowOn: "مشغّل لـ {{name}}",
      rowOnBroken: "مشغّل لـ {{name}}. يعمل مجددًا بعد إعادة الاتصال.",
      notSavedTitle: "لم يُحفظ.",
      notSaved: "لم يتغير مفتاح {{name}}. حاول مرة أخرى.",
      brokenTitle: "أعد الاتصال.",
      broken: "لم يعد {{provider}} يقبل هذا الاتصال. لا يعمل لأي وكيل حتى تعيد الاتصال.",
      reconnect: "إعادة الاتصال",
      goneTitle: "تم قطع الاتصال.",
      gone: "{{provider}} لم يعد متصلًا. اتصل به مجددًا من الإعدادات، الاتصالات.",
      openConnections: "فتح الاتصالات",
      none: "لا يوجد حساب متصل. ليستخدم وكيل أحد حساباتك، اربطه من الإعدادات، الاتصالات.",
      groupLaptop: "على هذا الحاسوب",
      groupCloud: "في مكتبك السحابي",
      groupSandbox: "في مكتبك المعزول"
    }
  },
  memory: {
    title: "الذاكرة",
    sub: "{{topics}} موضوعًا · {{agents}} وكيلًا",
    search: "ابحث في ذاكرة كل الوكلاء",
    view: "العرض",
    graph: "رسم",
    list: "قائمة",
    settingsHint: "البحث بالمعنى ولغته ومجلد الفهرس كلها في الإعدادات",
    whose: "ذاكرة مَن",
    everyone: "الجميع",
    kindLabel: "النوع",
    kind: {
      all: "الكل",
      pinned: "حقائق مثبّتة",
      summaries: "ملخّصات قديمة",
      recent: "ملاحظات حديثة",
      deliverables: "مخرجات"
    },
    kindHint: {
      pinned: "حقائق يحتفظ بها الوكيل في أعلى ذاكرته. عند امتلاء القائمة تنتقل أقدمها إلى أرشيفه كما كُتبت.",
      summaries: "ملخّصات كتبتها إصدارات سابقة. ينقلها التطبيق الآن إلى الأرشيف كما كُتبت، ولا يكتب ملخّصات جديدة.",
      recent: "أحدث الملاحظات، محفوظة كما كُتبت.",
      deliverables: "ملفات أنتجها الوكلاء، في مجلدي shared و research."
    },
    topics: "المواضيع",
    knownBy: "يعرفه",
    noOwner: "لم يذكره أي وكيل بعد",
    openNote: "افتح الملاحظة المصدر",
    searchThis: "ابحث عن هذا",
    clear: "مسح",
    agentLine: "{{topics}} موضوعًا · memory.md {{kb}} ك.ب",
    only: "{{name}} فقط",
    openAgent: "افتح الوكيل",
    searching: "جارٍ البحث…",
    exact: "{{count}} مطابقات حرفية",
    byMeaning: "بالمعنى",
    noHits: "لا شيء في أي ملف ذاكرة يطابق.",
    noMeaning: "لا شيء يطابق بالمعنى.",
    noTopics: "لا مواضيع بعد. يظهر الموضوع عندما يكتب وكيل ملاحظة في ملف ذاكرته.",
    noDeliverables: "لا ملفات بعد. ما ينتجه الوكلاء لبعضهم يوضع في مجلدي shared و research.",
    showMore: "أظهر {{count}} أخرى",
    noteLine: "memory.md، السطر {{line}}",
    fileLine: "{{path}} · {{kb}} ك.ب",
    reveal: "أظهر في المجلد",
    revealFailed: "تعذّر إظهار الملف. ربما نُقل.",
    you: "أنت",
    graphAria: "رسم الذاكرة: الوكلاء ومواضيعهم وروابط الرسائل. اسحب عقدة لتحريكها، واسحب الخلفية للتحريك، ومرر أو اقرص للتكبير، وانقر عقدة لتحديدها.",
    legendAgent: "وكيل",
    legendTopic: "موضوع",
    legendHint: "متقطع = رسائل · اسحب عقدة لتحريكها · مرر للتكبير",
    empty: "لا وكلاء بعد. يُرسم الرسم عندما تمتلئ مساحة العمل.",
    topic: "موضوع",
    results: "{{count}} نتيجة لـ «{{q}}»",
    agentsN: "{{count}} وكلاء",
    voiceNotes: {
      tab: "الصوت",
      title: "ملاحظات صوتية",
      author: "أنت · الصوت",
      all: "كل النطاقات",
      office: "كل الوكلاء",
      project: "مشروع",
      agent: "وكيل",
      fact: "معلومة",
      preference: "تفضيل",
      decision: "قرار",
      lesson: "درس",
      edit: "تعديل",
      save: "حفظ",
      cancel: "إلغاء",
      archive: "أرشفة",
      archived: "المؤرشفة",
      active: "النشطة",
      restore: "استعادة",
      delete: "حذف",
      confirm: "هل تريد حذف الملاحظة وسجلها؟",
      previous: "الإصدارات السابقة",
      failed: "تعذر تحميل الملاحظة أو حفظها.",
      retry: "إعادة المحاولة",
      empty: "لا توجد ملاحظات مطابقة.",
      hint: "قل «تذكر…» في Gemini Live لحفظ أول ملاحظة.",
    },
    resultsView: "النتائج",
    editQuery: "عدّل البحث",
    detailHint: "كلما زادت التفاصيل تحسّنت التصفية. أضف رقم تذكرة أو اسم ملف أو اسم وكيل.",
    tickets: "التذاكر",
    viaNamed: "مذكورة هنا",
    viaWords: "تطابق كلماتك",
    onTickets: "الوكلاء على هذه التذاكر",
    desk: "الرسائل مع {{god}} أو معك",
    noJoin: "لا توجد تذكرة ولا رسالة تذكر هذا بعد. اخترها وأرسلها إلى وكيل لبدء العمل عليها.",
    noTicketYet: "لا توجد تذكرة تذكر هذا بعد.",
    noDeskYet: "لا شيء كتبه {{god}} أو كتبته أنت يذكر هذا.",
    moreTickets: "{{count}} تذكرة أخرى مطابقة",
    moreMessages: "{{count}} رسالة أخرى تذكره",
    openTicket: "افتح التذكرة",
    pick: "اختر هذه النتيجة",
    selected: "{{count}} محددة",
    clearPicked: "إلغاء التحديد",
    sendPicked: "أرسل إلى وكيل",
    sendTitle: "أرسل {{count}} نتيجة إلى وكيل",
    sendTo: "من يستلمها",
    sendPrompt: "ما المطلوب فعله بها",
    sendPromptPlaceholder: "تحقق مما إذا كان هذا لا يزال صحيحًا وأجب بما تجده.",
    sendNow: "إرسال",
    sentTo: "أُرسلت {{count}} نتيجة إلى {{name}}، وهي الآن في طابور رسائل ذلك الوكيل.",
    agentMatch: "كلماتك تشير إلى {{name}}",
    agentTickets: "تذاكر ذلك الوكيل",
    agentMessages: "رسائل ذلك الوكيل",
    agentNoTickets: "لا توجد تذكرة مسندة إلى ذلك الوكيل.",
    agentNoMessages: "لم يرسل ذلك الوكيل أو يستقبل أي شيء بعد.",
    type: {
      ticket: "التذاكر",
      agent: "الموظفون",
      memory: "الذكريات"
    },
    typeLabel: "نوع النتيجة",
    layout: "التخطيط",
    cards: "بطاقات",
    noneOfType: "لا يوجد أي شيء من هذا النوع. اختر نوعًا آخر بالأعلى.",
    openResult: "افتح هذا في اللوحة",
    moreLines: "يوجد {{count}} سطر إضافي في المصدر",
    noConnections: "لا شيء آخر في مساحة العمل يمسّ هذا بعد.",
    connected: "مرتبط بـ {{count}}",
    moreConnected: "و {{count}} غير ذلك",
    railLabel: "عرض اللوحة",
    railHint: "اسحب لتغيير العرض. مفاتيح الأسهم تحركه، والنقر المزدوج يعيده.",
    legendTicket: "تذكرة",
    ticketsShown: "{{shown}} من {{total}} تذكرة",
    zoomIn: "تكبير",
    zoomOut: "تصغير",
    fit: "ملاءمة",
    fitHint: "أعد ضبط التكبير ووسّط الرسم",
    moreLinesOne: "يوجد سطر إضافي واحد في المصدر"
  },
  temps: {
    expand: "عرض الطلب والرد",
    collapse: "إخفاء الطلب والرد",
    firstPrompt: "الطلب الأول",
    finalResponse: "الرد النهائي",
    promptUnavailable: "لم يُسجّل طلب.",
    responseUnavailable: "لم يُسجّل رد نهائي.",
    model: "النموذج",
    effort: "الجهد",
    engineDefault: "إعداد المحرك الافتراضي",
    restoreUnavailable: "لم يعد هذا العامل المؤقت في سجل المكتب.",
    unarchive: "إلغاء الأرشفة",
    unarchiving: "جارٍ إلغاء الأرشفة…",
    sub: "{{n}} من {{max}} قيد التشغيل",
    search: "ابحث في العمال المؤقتين",
    filterLabel: "عرض",
    filter: {
      all: "الكل",
      done: "منتهٍ",
      reaped: "مُستردّ",
      stopped: "متوقف"
    },
    running: "قيد التشغيل الآن",
    runningBlurb: "يستأجر {{godName}} العمال المؤقتين لمهمة واحدة لكل منهم: شجرة عمل جديدة، المهمة، رد، ثم الإنهاء.",
    noneRunning: "لا يوجد عمال مؤقتون قيد التشغيل.",
    history: "السجل",
    count: "{{n}} صفوف",
    noHistory: "لم يعمل شيء بعد. كل عامل مؤقت يترك صفًا هنا عند انتهائه.",
    noMatch: "لا توجد صفوف مطابقة.",
    col: {
      when: "انتهى",
      name: "الاسم",
      job: "المهمة",
      ran: "المدة",
      tokens: "الرموز",
      result: "النتيجة",
      worktree: "شجرة العمل",
      worker: "مؤقت",
      request: "الطلب",
      base: "الفرع الأساسي",
      started: "بدأ",
      ended: "انتهى"
    },
    result: {
      done: "تم",
      "token-cap": "سقف الرموز",
      idle: "خامل",
      stopped: "متوقف",
      exited: "خرج"
    },
    resultBlurb: {
      done: "أشار العامل المؤقت إلى الانتهاء وتم تحريره.",
      "token-cap": "مُستردّ: استخدم رموزًا أكثر مما يسمح به سقفه. حُفظ العمل المُلتزم به على فرعه.",
      idle: "مُستردّ: لم ينتج أي مخرجات لفترة أطول من سقف الخمول ولم يشر إلى الانتهاء.",
      stopped: "أوقفه شخص يدويًا من هذه الشاشة.",
      exited: "انتهت عمليته من تلقاء نفسها دون الإشارة إلى الانتهاء."
    },
    worktree: {
      removed: "أُزيلت",
      preserved: "محفوظة",
      none: "لا شيء"
    },
    preserved: "أشجار عمل محفوظة ({{n}})",
    preservedBlurb: "تحتوي هذه على عمل لم يدمجه أحد بعد، لذا لم تُزَل. {{godName}} هو المسؤول عن الدمج؛ تُستردّ بعد أن يُدمج عملها.",
    base: "الأساس {{branch}}",
    keptAgo: "محفوظة منذ {{age}}",
    up: "تعمل منذ {{age}}",
    idle: "خاملة منذ {{age}}",
    ptyGone: "انتهت العملية",
    uncapped: "بلا سقف",
    working: "يعمل",
    stopping: "جارٍ الإيقاف",
    stop: "إيقاف",
    copyOfficePath: "نسخ المسار في {{office}} الخاص بك",
    stopFailed: "لم يتوقف هذا المؤقت. لم يستجب {{office}} الخاص بك. حاول مجددًا عندما يستجيب.",
    copyPath: "نسخ المسار",
    copyJob: "نسخ المهمة"
  },
  team: {
    online: "{{n}} من {{total}} متصل",
    onlineUnknown: "حالة الاتصال غير معروفة",
    organisation: "المؤسسة",
    opensConsole: "يفتح لوحة التحكم في متصفحك",
    inConsole: "في لوحة التحكم",
    thisMachine: "هذا الجهاز",
    removeMember: "إزالة عضو",
    elsewhere: "فريقك مفتوح على {{machine}}. هذا الجهاز غير متصل بالفريق.",
    elsewhereUnnamed: "فريقك مفتوح على جهاز آخر. هذا الجهاز غير متصل بالفريق.",
    useHere: "استخدمه هنا",
    manageSeats: "إدارة المقاعد"
  },
  profile: {
    title: "الملف الشخصي",
    emailUnknown: "لم يُبلَّغ عن البريد الإلكتروني بعد",
    soloLine: "فردي · هذا الجهاز",
    standing: {
      solo: "فردي",
      member: "عضو",
      admin: "مسؤول"
    },
    orgTitle: "المؤسسة",
    seats: "المقاعد",
    soloBlurb: "هذا الجهاز ليس جزءًا من فريق. يضيف Teams قائمة أعضاء مشتركة ومحادثات مشفرة بين المنسقين ومعرفة على مستوى المؤسسة.",
    machineTitle: "هذا الجهاز",
    machineName: "الاسم",
    deviceId: "معرّف الجهاز",
    enrolledAt: "تاريخ الانضمام",
    lastVerified: "آخر تحقق",
    machineSolo: "هذا الجهاز ليس في فريق. رمز الدعوة يضيفه.",
    signOutTitle: "تسجيل الخروج على هذا الجهاز",
    signOutBlurb: "ينسى هذا الجهاز حسابك ومفتاح الترخيص وعضويته في الفريق. تبقى مساحة العمل والوكلاء والإعدادات. يتطلب الانضمام مجددًا منحة جديدة.",
    signOut: "تسجيل الخروج",
    signOutConfirm: "اضغط مرة أخرى لتسجيل الخروج",
    signOutArmed: "يُلغى تلقائيًا بعد ثوانٍ.",
    membership: "العضوية",
    plan: "الخطة",
    asOf: "اعتبارًا من"
  },
  billing: {
    title: "الاشتراك والفوترة",
    asOf: "اعتبارًا من {{when}}",
    refresh: "تحديث",
    manage: "الإدارة في لوحة التحكم",
    loading: "جارٍ التحقق من الفوترة…",
    fail: {
      refused: "الفوترة مخصصة لمسؤولي المؤسسة. هذا المقعد ليس مسؤولًا.",
      unavailable: "تفاصيل الفوترة غير متاحة هنا بعد.",
      certificate: "تعذّر على Munder Difflin التحقق من الاتصال الآمن بخادمنا. تحقق من التاريخ والوقت على هذا الكمبيوتر. إذا كانا صحيحين، فاطلب ممن يدير شبكتك أو برنامج الحماية السماح بـ {{host}}، ثم حاول مرة أخرى.",
      offline: "تعذّر الوصول إلى Munder Difflin. حاول مجددًا بعد قليل.",
      error: "لم يكتمل الطلب. حاول مجددًا بعد قليل."
    },
    plan: "الخطة",
    state: {
      trialing: "تجريبي",
      healthy: "نشط",
      "payment-failed": "فشل الدفع",
      cancelled: "منتهٍ",
      "awaiting-card": "بانتظار البطاقة"
    },
    stateBlurb: {
      trialing: "تنتهي الفترة التجريبية في {{when}}. أضف طريقة دفع في لوحة التحكم قبل ذلك لإبقاء الفريق متصلًا.",
      healthy: "اشتراكك نشط ويتجدد في {{when}}.",
      "payment-failed": "فشلت آخر عملية دفع. تبقى الشبكة قيد التشغيل حتى {{when}}؛ حدّث البطاقة في لوحة التحكم قبل ذلك.",
      cancelled: "انتهى الاشتراك والشبكة متوقفة لجميع الأعضاء. أعد التفعيل في لوحة التحكم.",
      "awaiting-card": "أضف طريقة دفع في لوحة التحكم. تُفتح الدعوات والمقاعد فور إضافتها."
    },
    seats: "المقاعد",
    perSeat: "لكل مقعد",
    perSeatValue: "{{amount}} شهريًا",
    monthly: "شهريًا",
    monthlyValue: "{{amount}} مقابل {{seats}} مقاعد",
    renews: "يتجدد في",
    paymentMethod: "طريقة الدفع",
    expires: "تنتهي في {{month}}/{{year}}",
    noCard: "لا توجد بطاقة مسجّلة بعد.",
    changeCard: "تغيير البطاقة",
    invoices: "الفواتير",
    invoiceCount: "{{n}} معروضة",
    noInvoices: "لا توجد فواتير بعد.",
    invoicesNote: "أحدث عمليات الدفع. الفواتير الأقدم موجودة في صفحة الفوترة في لوحة التحكم.",
    col: {
      date: "التاريخ",
      amount: "المبلغ",
      status: "الحالة",
      receipt: "الإيصال"
    },
    invoiceStatus: {
      paid: "مدفوعة",
      failed: "فاشلة",
      refunded: "مستردّة"
    },
    receipt: "فتح الإيصال"
  },
  status: {
    idle: "خامل",
    thinking: "يفكر",
    working: "يعمل",
    waiting: "ينتظر",
    blocked: "بحاجة إليك",
    success: "تم",
    ghost: "غادر",
    sleeping: "في وضع السكون",
    compacting: "يضغط",
    looping: "يدور",
    typing: "مسودتك",
    driving: "نافذة في الجدول تحدد حالتك الآن. التغيير هنا يبقى حتى تبدأ النافذة التالية.",
    scheduleTitle: "الجدول",
    scheduleOn: "مفعّل",
    scheduleOff: "متوقف",
    scheduleOffBlurb: "تبقى حالتك كما ضبطتها حتى تغيّرها بنفسك.",
    scheduleBlurb: "أول نافذة مطابقة هي التي تسري، فضع الضيقة فوق الواسعة. الأوقات محلية.",
    from: "من",
    to: "إلى",
    windowPreset: "الحالة داخل هذه النافذة",
    addWindow: "أضف نافذة",
    removeWindow: "إزالة",
    noDays: "اختر يوماً واحداً على الأقل، وإلا فلن تطابق هذه النافذة أبداً.",
    wraps: "تمتد هذه النافذة بعد منتصف الليل إلى صباح اليوم التالي.",
    fallback: "خارج كل النوافذ",
    fallbackBlurb: "ما ترجع إليه حالتك عندما لا تطابق أي نافذة.",
    advanced: "متقدم"
  },
  dialog: {
    cancel: "إلغاء",
    confirm: "تأكيد"
  },
  toast: {
    dismiss: "إغلاق"
  },
  sidebar: {
    expandAgents: "وسّع قائمة الوكلاء",
    collapseAgents: "اطوِ قائمة الوكلاء",
    searchAgents: "ابحث في الوكلاء والملاحظات",
    noAgentMatches: "لا يوجد وكيل يطابق «{{query}}».",
    noProject: "بلا مشروع",
    expandTeam: "وسّع قائمة الفريق",
    collapseTeam: "اطوِ قائمة الفريق"
  },
  runIn: {
    title: {
      out: "تشغيل {{name}} في {{office}}",
      back: "تشغيل {{name}} في {{mainOffice}}"
    },
    what: {
      out: "يتوقف {{name}} في {{mainOffice}} ويبدأ في {{office}}. مجلده وملفاته هنا لا تُمَسّ.",
      back: "يتوقف {{name}} في {{office}} ويبدأ في {{mainOffice}}، في {{folder}}.",
      copy: "يبدأ {{name}} في {{office}} ويواصل العمل في {{mainOffice}} أيضًا. مجلده وملفاته هنا لا تُمَسّ.",
      copyBack: "يبدأ {{name}} في {{mainOffice}}، في {{folder}}، ويواصل العمل في {{office}} أيضًا.",
      backNotRunning: "يبدأ {{name}} في {{mainOffice}}، في {{folder}}، ومعه ما تعلّمته نسخته في {{office}}.",
      backHere: "يحصل {{name}} في {{mainOffice}} على ما تعلّمته نسخته في {{office}}."
    },
    tick: {
      label: "إيقاف {{name}} في {{mainOffice}}",
      labelBack: "إيقاف {{name}} في {{office}}",
      on: "يعمل {{name}} في مكتب واحد في كل مرة. ألغِ التحديد لتشغيل نسخة ثانية هناك وإبقاء هذه تعمل.",
      onBack: "يعمل {{name}} في مكتب واحد في كل مرة. ألغِ التحديد لتشغيل نسخة ثانية هنا وإبقاء تلك تعمل.",
      off: "غير محدد: يواصل {{name}} العمل هنا وتبدأ نسخة ثانية هناك.",
      offBack: "غير محدد: يواصل {{name}} العمل هناك وتبدأ نسخة ثانية هنا.",
      locked: "المجلد {{folder}} ليس له مستودع git بعيد، لذا يُرفع المجلد، ويجب إيقاف {{name}} هنا لذلك. يبقى هذا محددًا.",
      runsHereBack: "{{name}} يعمل هنا من قبل. ألغِ التحديد لإبقاء نسخته تعمل في {{office}} أيضًا."
    },
    copy: {
      warn: {
        title: "ستعمل نسختان من {{name}}.",
        body: "يمكن أن تعملا على المستودع نفسه في الوقت نفسه وأن تغيّرا الملفات نفسها. أعطِهما عملًا مختلفًا، أو فروعًا مختلفة."
      }
    },
    groups: {
      comes: "ينتقل مع {{name}}",
      comesCopy: "ينتقل مع النسخة",
      not: "لا ينتقل",
      goodToKnow: "من المفيد أن تعرف",
      before: "قبل أن يبدأ {{name}} هناك"
    },
    comes: {
      memory: {
        head: "الذاكرة والمهارات والإعدادات",
        out: "ينسخها التطبيق الآن. يعرف {{name}} هناك ما يعرفه هنا.",
        back: "ينسخها التطبيق الآن. يعرف {{name}} هنا ما تعلّمه هناك.",
        copy: "ينسخها التطبيق الآن. بعد ذلك تتعلم كل نسخة وحدها."
      },
      work: {
        head: "العمل في {{folder}}",
        line: "كل شيء مدفوع. يستنسخه {{name}} هناك من {{remote}}.",
        headBack: "العمل الذي دفعه {{name}}",
        lineBack: "إنه في مستودع git البعيد. اسحب في {{folder}} ليصبح هنا."
      }
    },
    not: {
      talk: {
        head: "المحادثة المفتوحة",
        out: "يبدأ {{name}} محادثة جديدة هناك. ما تعلّمه في ذاكرته؛ أما المحادثة نفسها فتبقى هنا.",
        copy: "تبقى هنا وتستمر هنا. النسخة هناك تبدأ محادثة جديدة.",
        headBack: "المحادثة التي أجراها {{name}} هناك",
        back: "يبدأ {{name}} محادثة جديدة هنا.",
        backHere: "لا تُنقل إلى هنا. يواصل {{name}} المحادثة التي لديه هنا."
      },
      keys: {
        head: "المفاتيح",
        line: "{{office}} له مفاتيحه الخاصة. أضف هناك المفاتيح التي يحتاجها {{name}}."
      },
      mail: {
        head: "البريد والمهام",
        out: "إنها تخص هذا المكتب وتبقى هنا. المهمة التي يعمل عليها {{name}} تبقى على هذه اللوحة، وما زالت مهمة {{name}}، ولا يكملها {{name}} هناك. يتراسل المكتبان بالبريد.",
        back: "إنها تخص {{office}} وتبقى هناك."
      },
      unpushed: {
        head: "العمل غير المدفوع يبقى هنا",
        headBack: "العمل غير المدفوع يبقى في {{office}}",
        noCheckBack: "تعذّر التحقق من وجود عمل غير مدفوع. تعذّر الوصول إلى {{office}}. يبقى العمل هناك إن نقلت من دونه.",
        part: {
          commits1: "إيداع واحد غير مدفوع",
          commitsN: "{{commits}} من الإيداعات غير مدفوعة",
          files1: "ملف واحد متغيّر",
          filesN: "{{files}} من الملفات متغيّرة",
          stashes1: "توجد تخبئة واحدة",
          stashesN: "توجد {{stashes}} من التخبئات"
        },
        join2: "{{a}} و{{b}}",
        join3: "{{a}}، {{b}} و{{c}}",
        where: {
          branch: "على الفرع {{branch}}: {{parts}}.",
          noBranch: "ليس على أي فرع: {{parts}}."
        },
        tail: {
          out: "لن تكون لدى {{name}} هناك. ادفعها أولًا لتنتقل معه.",
          outOne: "لن يكون لدى {{name}} هناك. ادفعه أولًا لينتقل معه.",
          back: "لم يضع: يبقى في نسخة {{name}} هناك. اطلب من {{name}} أن يدفعه قبل النقل، أو افتح {{office}} لاحقًا لتأخذه."
        },
        noCheckHead: "تعذّر التحقق من وجود عمل غير مدفوع",
        noCheck: "تعذّر التحقق من {{folder}}. إن كان فيه عمل غير مدفوع، فلن يكون لدى {{name}} هناك. يبقى في المجلد هنا."
      }
    },
    button: {
      cancel: "إلغاء",
      go: "نقل",
      goWithout: "النقل من دونه",
      goCopy: "نسخ وتشغيل",
      close: "إغلاق",
      done: "تم",
      open: "فتح {{name}}",
      openCopy: "فتح النسخة",
      details: "التفاصيل",
      tryAgain: "حاول مجددًا",
      checkAgain: "تحقّق مجددًا",
      goUpload: "رفع ونقل",
      cancelMove: "إلغاء النقل",
      goUploadCopy: "رفع وتشغيل",
      bringBack: "إعادة"
    },
    foot: {
      pushed: "سيعمل {{name}} مما هو مدفوع.",
      close: "يمكنك إغلاق هذا. صف {{name}} يعرض الخطوات نفسها.",
      signIn: "سجّل الدخول أولًا."
    },
    steps: {
      clone: "استنساخ {{remote}}",
      stop: "إيقاف {{name}} في {{mainOffice}}",
      sync: "نسخ ذاكرة {{name}} ومهاراته وإعداداته",
      start: "تشغيل {{name}} في {{office}}",
      startCopy: "تشغيل النسخة في {{office}}",
      syncSubCopy: "يواصل {{name}} العمل هنا.",
      stopBack: "إيقاف {{name}} في {{office}}",
      startBack: "تشغيل {{name}} في {{mainOffice}}",
      startCopyBack: "تشغيل النسخة في {{mainOffice}}",
      syncSubCopyBack: "يواصل {{name}} العمل هناك.",
      upload: "رفع {{folder}}",
      update: "تحديث نسخة {{name}}",
      uploadCount: "{{done}} من أصل {{count}} من الملفات",
      stopBothBack: "إيقاف {{name}} في {{mainOffice}} ونسخته في {{office}}",
      stopHereBack: "إيقاف {{name}} في {{mainOffice}}",
      startBothBack: "تشغيل {{name}} في {{mainOffice}} ونسخته في {{office}}"
    },
    done: {
      out: {
        title: "{{name}} في {{office}} الآن.",
        body: "يبدأ هناك محادثة جديدة، مع ذاكرته. {{name}} في {{mainOffice}} متوقف؛ ومجلده وملفاته كما كانت."
      },
      back: {
        title: "عاد {{name}} إلى {{mainOffice}}.",
        body: "يبدأ هنا محادثة جديدة، مع ذاكرته. {{name}} في {{office}} متوقف.",
        titleHere: "لدى {{name}} الآن ما تعلّمته نسخته.",
        hereKept: "أُوقف أثناء نسخ ذاكرته ثم شُغّل من جديد، مع محادثته.",
        hereNew: "أُوقف أثناء نسخ ذاكرته ثم شُغّل من جديد. يبدأ هنا محادثة جديدة، مع ذاكرته.",
        hereFresh: "يبدأ هنا محادثة جديدة، مع ذاكرته.",
        copy: {
          held: "النسخة في {{office}} متوقفة.",
          runningAgain: "النسخة في {{office}} تعمل من جديد. لا تجمع بينهما أي محادثة.",
          asItWas: "النسخة في {{office}} متوقفة، كما كانت."
        },
        notStarted: "لم يُشغَّل {{name}} في {{mainOffice}}. ما عاد موجود هنا. اضغط تشغيل في صفه.",
        copyNotHeld: "تعذّر إبلاغ {{office}} بإبقاء نسخة {{name}} متوقفة. إن كانت النسخة ما زالت هناك، فقد يشغّلها جدول في ذلك المكتب.",
        copyNotRestarted: "أُوقفت نسخة {{name}} في {{office}} أثناء نسخ ذاكرتها وتعذّر تشغيلها هناك من جديد. ما عاد موجود هنا. اضغط تشغيل في صفها هناك."
      },
      copy: {
        title: "نسخة ثانية من {{name}} تعمل في {{office}}.",
        body: "يواصل {{name}} العمل في {{mainOffice}}. لا تجمع بينهما محادثة واحدة."
      },
      copyBack: {
        title: "نسخة ثانية من {{name}} تعمل في {{mainOffice}}.",
        body: "يواصل {{name}} العمل في {{office}}. لا تجمع بينهما محادثة واحدة."
      },
      conflict: {
        head1: "تغيّر ملف ذاكرة واحد في الجهتين",
        headN: "تغيّرت {{n}} من ملفات الذاكرة في الجهتين",
        line: "أُبقيت النسخة الموجودة في {{office}} هناك. نسخة هذا الحاسوب ما زالت هنا:",
        lineBack: "أُبقيت النسخة الموجودة على هذا الحاسوب. النسخة الآتية من {{office}} ما زالت هناك:"
      },
      notWritten: {
        head1: "لم يُنقل ملف ذاكرة واحد",
        headN: "لم تُنقل {{n}} من ملفات الذاكرة",
        line: "تعذّر على {{office}} كتابتها، لذا هي ليست هناك:",
        after: "انقل {{name}} مرة أخرى لتجربتها من جديد.",
        lineBack: "تعذّرت كتابتها على هذا الحاسوب، لذا هي هنا كما كانت:"
      },
      gone: {
        head1: "لم يُنقل ملف واحد من المجلد",
        headN: "لم تُنقل {{n}} من ملفات المجلد",
        line: "حُذفت، أو تغيّرت إلى شيء لا يمكن إرساله، أثناء النقل:"
      },
      skills: {
        head: "لم تُنقل مهارات {{name}}",
        line: "تعذّر على التطبيق سرد المهارات التي تأتي معه، لذا لم يعرف أي المهارات تخص {{name}} وحده، فلم ينقل أيًا منها. نُقلت ذاكرة {{name}}. المهارات التي كانت تنتظر تحديدك قبل هذا النقل ما زالت تنتظر."
      }
    },
    row: {
      moving: "جارٍ النقل",
      moved: "نُقل إلى {{office}}",
      agentMoving: "يجري نقل {{name}}، لذا لم يُنفَّذ هذا. النقل مستمر. حاول مجددًا حين ينتهي.",
      resultWaits: "انتهى نقل {{name}}.",
      showResult: "عرض النتيجة",
      copyThere: {
        stopped: "بقيت نسخة في {{office}}، متوقفة",
        running: "بقيت نسخة في {{office}}، تعمل",
        unknown: "بقيت نسخة في {{office}}. لا يُعرف إن كانت تعمل."
      },
      copyOf: "نسخة من {{name}} آتية من {{mainOffice}}.",
      skillsWait1: "مهارة واحدة من {{office}} تنتظر تحديدك.",
      skillsWaitN: "{{n}} من المهارات من {{office}} تنتظر تحديدك.",
      showSkills: "عرض"
    },
    fail: {
      head: {
        clone: "تعذّر الاستنساخ.",
        stop: "تعذّر إيقاف {{name}}.",
        sync: "تعذّر نسخ الذاكرة.",
        start: "تعذّر تشغيل {{name}} هناك.",
        startCopy: "تعذّر تشغيل النسخة هناك.",
        notReached: "لم يُوصَل إلى {{office}}.",
        stopBack: "تعذّر إيقاف {{name}}.",
        syncBack: "تعذّر نسخ الذاكرة.",
        startBack: "تعذّر تشغيل {{name}} هنا.",
        startCopyBack: "تعذّر تشغيل النسخة هنا.",
        upload: "تعذّر الرفع.",
        setup: "تعذّر إعداد {{name}} هناك."
      },
      why: {
        "clone-denied": "لم يقبل {{host}} رمز الوصول الذي يحتفظ به {{office}} له. تحقّق من أن الرمز ما زال يعمل ويصل إلى هذا المستودع، أو أدخل رمزًا جديدًا في اتصال مستودعات Git للمضيف {{host}}. ثم حاول مجددًا.",
        "clone-not-found": "لم يجد {{host}} أي مستودع على هذا العنوان. تحقّق من العنوان، ومن أن رمز الوصول الذي يحتفظ به {{office}} للمضيف {{host}} مسموح له برؤية هذا المستودع.",
        "clone-no-credential": "طلب {{host}} تسجيل الدخول، و{{office}} لا يحتفظ بأي بيانات دخول له. أضف في ذلك المكتب اتصال مستودعات Git للمضيف {{host}}، ثم حاول مجددًا.",
        "clone-two-credentials": "في {{office}} اتصالان لمستودعات Git للمضيف {{host}}، لذا لا يُستخدم أي منهما. أزل واحدًا منهما، ثم حاول مجددًا. لا يستطيع التطبيق أن يعرض رمز وصول أُزيل مرة أخرى.",
        "clone-not-https": "عنوان هذا المستودع ليس عنوان https، و{{office}} لا يستنسخ إلا عبر https. غيّر مستودع git البعيد للمجلد {{folder}} إلى عنوان https الخاص به، ثم حاول مجددًا.",
        "clone-no-space": "لا توجد مساحة كافية في {{office}} لهذا المستودع.",
        "clone-not-reached": "تعذّر الوصول إلى {{host}} من {{office}}. لم يُستنسخ شيء. حاول مجددًا.",
        "clone-failed": "لم يكتمل الاستنساخ. التفاصيل تعرض ما أجاب به git.",
        "sync-refused": "لم تُستلم ذاكرة {{name}} ومهاراته وإعداداته.",
        "sync-failed": "تعذّر نسخ ذاكرة {{name}} ومهاراته وإعداداته.",
        "upload-failed": "تعذّر إرسال المجلد كاملًا، لذا لم يبقَ شيء منه في {{office}}.",
        "setup-failed": "تعذّر إعداد ذاكرة {{name}} في {{office}}. لم يُستنسخ شيء.",
        "clone-commit-gone": "الإيداع الذي كان عليه {{name}} لم يعد على المستودع البعيد. لم يُستنسخ شيء. ادفع الفرع {{branch}} من {{folder}} باستخدام git الخاص بك، ثم حاول مجددًا.",
        "clone-other-project": "مجلد {{name}} في {{office}} فيه مشروع آخر، لذا لم يُستنسخ فيه شيء ولم يتغير فيه شيء."
      },
      where: {
        neverStopped: "لم يُنقل {{name}}. لم يتوقف قط وما زال يعمل في {{mainOffice}}، مع محادثته.",
        startedAgain: "لم يُنقل {{name}}. أُوقف ثم شُغّل من جديد في {{mainOffice}}، مع محادثته.",
        startedAgainNew: "لم يُنقل {{name}}. أُوقف ثم شُغّل من جديد في {{mainOffice}}. يبدأ هنا محادثة جديدة، مع ذاكرته.",
        notStarted: "لم يُنقل {{name}}. أُوقف وتعذّر تشغيله من جديد في {{mainOffice}}. اضغط تشغيل في صفه هناك.",
        copy: "لا تعمل أي نسخة ثانية. ما زال {{name}} يعمل في {{mainOffice}}، مع محادثته.",
        neverStoppedBack: "لم يُنقل {{name}}. لم يتوقف قط وما زال يعمل في {{office}}، مع محادثته.",
        startedAgainBack: "لم يُنقل {{name}}. أُوقف ثم شُغّل من جديد في {{office}}، مع محادثته.",
        startedAgainNewBack: "لم يُنقل {{name}}. أُوقف ثم شُغّل من جديد في {{office}}. يبدأ هناك محادثة جديدة، مع ذاكرته.",
        notStartedBack: "لم يُنقل {{name}}. أُوقف وتعذّر تشغيله من جديد في {{office}}. اضغط تشغيل في صفه هناك.",
        copyBack: "لا تعمل أي نسخة ثانية. ما زال {{name}} يعمل في {{office}}، مع محادثته.",
        copyArrived: "لم يُنقل {{name}}. يعمل في {{mainOffice}} من جديد، مع محادثته. في {{office}} نسخة من {{name}}، متوقفة. تشغيل تلك النسخة ينشئ {{name}} ثانيًا لا يشارك هذه المحادثة.",
        copyArrivedNew: "لم يُنقل {{name}}. شُغّل من جديد في {{mainOffice}}، بمحادثة جديدة ومع ذاكرته. في {{office}} نسخة من {{name}}، متوقفة. تشغيل تلك النسخة ينشئ {{name}} ثانيًا؛ ولا تجمع بينهما أي محادثة.",
        copyArrivedNotStarted: "لم يُنقل {{name}}. أُوقف وتعذّر تشغيله من جديد في {{mainOffice}}. اضغط تشغيل في صفه هناك. في {{office}} نسخة من {{name}}، متوقفة. تشغيل تلك النسخة ينشئ {{name}} ثانيًا؛ ولا تجمع بينهما أي محادثة.",
        startedAgainPlain: "لم يُنقل {{name}}. أُوقفت نسخته ثم شُغّلت من جديد في {{office}}.",
        stayedStopped: "لم يُنقل {{name}}. نسخته في {{office}} كانت متوقفة قبل هذا وما زالت متوقفة."
      },
      projectLeftThere: "مجلد المشروع الذي جلبه هذا النقل إلى {{office}} ما زال هناك.",
      clearOwed: "ما زال شيء من هذا النقل في {{office}}. لا يمكن تشغيله، ويُزال في المرة القادمة التي يُوصَل فيها إلى {{office}}.",
      here: {
        neverStopped: "{{name}} في {{mainOffice}} لم يتوقف قط وما زال يعمل، مع محادثته.",
        startedAgain: "{{name}} في {{mainOffice}} أُوقف ثم شُغّل من جديد، مع محادثته.",
        startedAgainNew: "{{name}} في {{mainOffice}} أُوقف ثم شُغّل من جديد. يبدأ هنا محادثة جديدة، مع ذاكرته.",
        notStarted: "{{name}} في {{mainOffice}} أُوقف وتعذّر تشغيله من جديد. اضغط تشغيل في صفه."
      }
    },
    check: {
      "not-valid": {
        head: "تعذّر التحقق من هذا",
        line: "الخطأ في التطبيق، لا في شيء فعلته أنت. لم يُنقل شيء."
      },
      "no-agent": {
        head: "{{name}} لم يعد موجودًا",
        line: "أُزيل بينما كانت هذه النافذة مفتوحة، لذا لا يوجد ما يُنقل."
      },
      "no-office": {
        head: "{{office}} لم يعد موجودًا",
        line: "أُزيل بينما كانت هذه النافذة مفتوحة، لذا لا يمكن نقل أي شيء إليه."
      },
      orchestrator: {
        head: "{{name}} هو منسّق هذا المكتب ولا يُنقل أبدًا. لكل مكتب منسّقه الخاص."
      },
      assistant: {
        head: "{{name}} هو المساعد ولا يُنقل أبدًا."
      },
      moving: {
        head: "يجري نقل {{name}} بالفعل",
        line: "نقل {{name}} جارٍ الآن. انتظر حتى ينتهي، ثم تحقّق مجددًا."
      },
      "no-folder": {
        head: "{{folder}} غير موجود",
        line: "لم يُعثر على مجلد مشروع {{name}} على هذا الحاسوب، لذا لا يوجد ما يُرسل. أعد المجلد إلى مكانه، ثم تحقّق مجددًا."
      },
      "folder-unreadable": {
        head: "تتعذّر قراءة مجلد داخل {{folder}}",
        line: "تتعذّر قراءة مجلد داخل {{folder}}، لذا لا يعرف التطبيق ما الذي سيُرسل. لم يُرسل شيء. امنح نفسك إذن قراءته، أو انقله خارج {{folder}}، ثم تحقّق مجددًا."
      },
      "remote-not-https": {
        head: "لا يمكن استنساخ المشروع هناك بعد",
        line: "مستودع git البعيد للمجلد {{folder}} عنوانه عنوان SSH، وهو {{remote}}. لا يستنسخ {{office}} إلا عبر https. غيّر المستودع البعيد إلى عنوان https الخاص بالمستودع، ثم تحقّق مجددًا."
      },
      "no-branch": {
        head: "{{folder}} ليس على أي فرع",
        line: "المشروع واقف على إيداع، لا على فرع. حوّل {{folder}} إلى فرع، ثم تحقّق مجددًا."
      },
      "branch-not-pushed": {
        head: "الفرع {{branch}} ليس على المستودع البعيد",
        line: "لم يُدفع قط، لذا لا يستطيع {{office}} استنساخه. أودِع ما لم يُودَع، وادفع الفرع، ثم تحقّق مجددًا.",
        notCommitted: "غير مُودَع:"
      },
      "office-asleep": {
        head: "{{office}} نائم، لذا تعذّر التحقق من أي شيء.",
        line: "أيقظه. يُتحقق من النقل مجددًا حين يستيقظ."
      },
      "office-not-reached": {
        head: "تعذّر الوصول إلى {{office}}، لذا تعذّر التحقق من أي شيء."
      },
      "office-refused": {
        head: "أجاب {{office}}، لكنه لم يستطع أن يقول ما الذي فيه، لذا تعذّر التحقق من أي شيء.",
        line: "تحقّق مجددًا."
      },
      "office-too-old": {
        head: "{{office}} أقدم من هذا التطبيق",
        line: "يعمل {{office}} بإصدار أقدم من هذا التطبيق، لذا لا يُنقل {{name}} إليه بعد. يواصل {{name}} العمل في {{mainOffice}}.",
        lineBack: "يعمل {{office}} بإصدار أقدم من هذا التطبيق، لذا لا يُعاد أي شيء بعد. لم يتغير شيء."
      },
      "id-taken": {
        head: "في {{office}} وكيل بهذا المعرّف من قبل",
        line: "في {{office}} وكيل بمعرّف {{name}}، وهو {{id}}، ولم يُنقل إليه من {{mainOffice}}. لا يضع التطبيق {{name}} مكانه. يواصل {{name}} العمل في {{mainOffice}}."
      },
      removing: {
        head: "ما زالت إزالة النسخة هناك جارية",
        line: "بدأت إزالة نسخة {{name}} في {{office}} ولم تنتهِ. تحقّق مجددًا."
      },
      "running-there": {
        head: "{{name}} يعمل هناك الآن",
        line: "وكيل بمعرّف {{name}} يعمل في {{office}}. أوقفه هناك، ثم تحقّق مجددًا."
      },
      "other-project": {
        head: "النسخة هناك فيها مشروع آخر",
        line: "مجلد نسخة {{name}} في {{office}} ليس المشروع الموجود في {{folder}}، لذا لا يستخدمه هذا النقل ولا يكتب فوقه. أزل تلك النسخة في {{office}}، ثم تحقّق مجددًا."
      },
      "no-room": {
        head: "لا مساحة هناك",
        memory: "ذاكرة {{office}} لا تكفي. أوقف وكيلًا هناك أو أزله، ثم تحقّق مجددًا.",
        cpu: "معالج {{office}} مشغول بالكامل تقريبًا. أوقف وكيلًا هناك أو أزله، ثم تحقّق مجددًا، أو تحقّق لاحقًا.",
        disk: "قرص {{office}} ممتلئ تقريبًا. احذف ملفات هناك، ثم تحقّق مجددًا."
      },
      engine: {
        head: "لم يُسجَّل الدخول إلى {{engine}} هناك",
        line: "سجّل الدخول مرة واحدة في {{office}}. فهو لا يستخدم تسجيل الدخول على هذا الحاسوب.",
        signIn: "تسجيل الدخول إلى {{engine}}"
      },
      "engine-unknown": {
        head: "{{engine}} غير موجود في {{office}}",
        line: "يعمل {{name}} على {{engine}}، و{{office}} ليس فيه. يواصل {{name}} العمل في {{mainOffice}}."
      },
      "copy-needs-stop": {
        head: "يجب إيقاف {{name}} هنا من أجل هذا",
        line: 'المجلد {{folder}} ليس له مستودع git بعيد، لذا يُرفع المجلد. المستودع الذي يُرسل بينما يُودِع {{name}} فيه قد يصل تالفًا. حدّد "إيقاف {{name}} في {{mainOffice}}"، أو أوقف {{name}} هنا أولًا. ثم تحقّق مجددًا.'
      },
      "upload-too-large": {
        head: "{{folder}} أكبر من أن يُرفع"
      },
      "upload-too-many": {
        head: "في {{folder}} ملفات أكثر من أن تُرفع"
      },
      upload: {
        line: "حجمه {{size}} في {{count}} من الملفات. الحد الأقصى 1 غيغابايت و50,000 ملف. لم يُرسل شيء.",
        lineNoCount: "الحد الأقصى 1 غيغابايت و50,000 ملف. لم يُرسل شيء.",
        heaviest: "أثقل المجلدات فيه:",
        heavy: "{{name}}، {{size}}",
        after: "انقل أحدها خارج {{folder}}، أو اجعله مستودع git له مستودع بعيد بعنوان https. ثم تحقّق مجددًا."
      },
      branchNew: {
        head: "الفرع {{branch}} ليس على المستودع البعيد بعد",
        line: "يستنسخ {{office}} الفرع {{remoteBranch}} وينشئ {{branch}} فوقه هناك. ليس في {{branch}} إيداعات خاصة به، لذا لا يتخلّف أي إيداع."
      },
      copyThere: {
        head: "لدى {{name}} نسخة في {{office}} من قبل.",
        line: "يستخدم هذا النقل تلك النسخة. تُحدَّث ذاكرتها. لا يُستنسخ شيء من جديد: مجلد المشروع هناك يبقى كما هو، ويسحب {{name}} هناك ليحصل على العمل الأحدث.",
        lineFolder: "يستخدم هذا النقل تلك النسخة. تُحدَّث ذاكرتها. لا يُرفع شيء من جديد: مجلد المشروع هناك يبقى كما رُفع. ما يغيّره {{name}} هناك لا يعود إلى هذا المجلد، والعمل الأحدث هنا لا يصل إلى هناك."
      },
      "setting-up": {
        head: "ما زال إعداد {{name}} جاريًا",
        line: "ينتظر تثبيت أو تسجيل دخول يخص {{name}} على هذا الحاسوب. أكمله هنا، ثم تحقّق مجددًا."
      },
      "no-copy-there": {
        head: "ليس في {{office}} نسخة من {{name}} لإعادتها",
        line: "أُزيلت النسخة هناك، أو لم تصل قط. لم يتغير شيء هنا."
      }
    },
    checking: {
      head: "جارٍ التحقق قبل النقل",
      out: "تجري قراءة {{folder}} على هذا الحاسوب وسؤال {{office}} عمّا يحويه بالفعل وهل سُجّل الدخول إلى {{engine}} هناك. قد يستغرق ذلك حتى دقيقة.",
      back: "يجري سؤال {{office}} عن نسخة {{name}} هناك وقراءة {{folder}} على هذا الحاسوب. قد يستغرق ذلك حتى دقيقة."
    },
    upload: {
      what: {
        head: "{{folder}} ليس مستودع git",
        line: "لذا يُرفع المجلد إلى {{office}} بدلًا من ذلك. ما يغيّره {{name}} هناك لا يعود إلى هذا المجلد. العمل لا يعود إلا عبر git."
      },
      noRemote: {
        head: "المجلد {{folder}} ليس له مستودع git بعيد",
        line: "لذا يُرفع المجلد إلى {{office}} بدلًا من ذلك، مع سجل git الخاص به. ما يغيّره {{name}} هناك لا يعود إلى هذا المجلد. ليعود العمل، أضف مستودعًا بعيدًا بعنوان https وادفع قبل النقل."
      },
      label: "المجلد المراد رفعه",
      hiveCopy: "تحصل السحابة على نسخة من ملاحظات المكتب وذاكرته في هذا المجلد. لا تتحدث هذه النسخة بعد النقل.",
      size: "{{size}} في {{count}} من الملفات.",
      down: "يبقى {{name}} متوقفًا طوال الرفع ولا يعمل خلاله. المجلد الكبير يستغرق دقائق. يمكنك الإلغاء أثناء الرفع: عندها يُشغَّل {{name}} هنا من جديد.",
      warn: {
        title: "يُرسل كل ما في المجلد، والملفات المخفية مثل .env أيضًا.",
        body: "المفاتيح الموجودة في تلك الملفات ستكون في {{office}}."
      },
      leftOut: {
        head1: "استُبعد ملف واحد",
        headN: "استُبعدت {{n}} من الملفات",
        overCap: "أكبر من 50 ميغابايت",
        closedName: "الملف الذي يحمل هذا الاسم لا يُرسل أبدًا",
        after: "المجلدات الفارغة والروابط لا تُرسل. الملف الذي يمكن تشغيله كبرنامج يصل من دون ذلك الإذن.",
        link: "رابط",
        notAFile: "ليس ملفًا عاديًا",
        badName: "اسم لا يمكن إرساله",
        tooLong: "اسمه أو مساره طويل جدًا",
        badCharacter: "في اسمه حرف لا يمكن إرساله",
        linkedWorktree: "شجرة عمل git لمشروع آخر، وليست من عمل هذا المجلد",
        palaceCopy: "نسخة قديمة من مخزن ذاكرة هذا الحاسوب أو قفله",
        icloudOnly: "موجود في iCloud فقط، وليس على هذا الـ Mac"
      }
    },
    limits: {
      lfs: {
        head: "الملفات الكبيرة المحفوظة عبر Git LFS",
        line: "تصل كملفات مؤشرات صغيرة، لا الملفات نفسها."
      },
      gitSettings: {
        head: "إعدادات git على هذا الحاسوب",
        line: "الوكيل الوسيط أو الشهادة المضبوطة في إعدادات git هنا فقط لا تُستخدم في {{office}}."
      }
    },
    cancelled: {
      line: "أُلغي النقل. لم يتوقف {{name}} قط وما زال يعمل في {{mainOffice}}.",
      head: "أُلغي النقل.",
      startedAgain: "شُغّل {{name}} من جديد في {{mainOffice}}، مع محادثته.",
      startedAgainNew: "شُغّل {{name}} من جديد في {{mainOffice}}. يبدأ هنا محادثة جديدة، مع ذاكرته.",
      notStarted: "أُوقف {{name}} وتعذّر تشغيله من جديد في {{mainOffice}}. اضغط تشغيل في صفه هناك.",
      office: {
        cleared: "لم يبقَ شيء من هذا النقل في {{office}}.",
        owed: "تعذّر الوصول إلى {{office}}، لذا ما أُرسل ما زال هناك في الوقت الحالي. لا يمكن تشغيله، ويُزال في المرة القادمة التي يُوصَل فيها إلى {{office}}.",
        copyStays: "نسخة {{name}} التي كانت في {{office}} من قبل تبقى هناك كما كانت، مع تحديث ذاكرتها."
      }
    },
    menu: {
      runIn: "تشغيل في",
      setUp: "إعداد",
      head: "تشغيل {{name}} في",
      bringBack: "إعادة"
    },
    cancelling: "جارٍ الإلغاء. في انتظار انتهاء الاستنساخ في {{office}}.",
    cutOff: {
      head: "انقطع نقل {{name}} حين أُغلق Munder Difflin.",
      nothing: "لم يبقَ شيء منه في {{office}}.",
      copy: "بقيت نسخة من {{name}} في {{office}}.",
      notReached: "لم يُوصَل إلى {{office}} بعد، لذا لا يُعرف ما الذي بقي هناك من النقل.",
      ok: "حسنًا"
    },
    back: {
      here: {
        runs: "{{name}} يعمل في {{mainOffice}}. يُوقف هنا أثناء نسخ ذاكرته ثم يُشغَّل من جديد، مع محادثته.",
        runsCustom: "{{name}} يعمل في {{mainOffice}}. يُوقف هنا أثناء نسخ ذاكرته ثم يُشغَّل من جديد، بمحادثة جديدة.",
        stopped: "يُشغَّل {{name}} في {{mainOffice}} بعد نسخ ذاكرته، بمحادثة جديدة."
      },
      there: {
        ticked: "تبقى النسخة في {{office}}، متوقفة. لا يشغّلها جدول في ذلك المكتب.",
        notTicked: "تواصل النسخة العمل في {{office}} بعد نسخ ذاكرتها. عندها يعمل اثنان من {{name}}، واحد هنا وواحد هناك، ولا تجمع بينهما أي محادثة.",
        notTickedStopped: "النسخة في {{office}} متوقفة، وهذا النقل لا يشغّلها. لكن يمكن أن يشغّلها جدول في ذلك المكتب لاحقًا."
      },
      project: {
        folderHead: "يبقى مجلد المشروع في {{office}}.",
        folderLine: "لقد رُفع، لذا ما غيّره {{name}} هناك لا يعود إلى {{folder}}."
      }
    },
    skills: {
      head1: "عادت مهارة واحدة",
      headN: "عادت {{n}} من المهارات",
      line: "لا يستخدمها {{name}} هنا حتى تحددها. المهارة المتغيّرة التي لا تحددها تبقى كما كانت لدى {{name}} هنا.",
      rowNew: "{{skill}} · جديدة",
      rowChanged: "{{skill}} · متغيّرة",
      take: "استخدام المهارات المحددة",
      taken: "يستخدم {{name}} هذه هنا الآن:",
      left1: "ما زالت مهارة واحدة تنتظر. لا يستخدمها {{name}} هنا.",
      leftN: "ما زالت {{n}} من المهارات تنتظر. لا يستخدمها {{name}} هنا.",
      refused: {
        head1: "لم تُستلم مهارة واحدة وما زالت تنتظر",
        headN: "لم تُستلم {{n}} من المهارات وما زالت تنتظر",
        line: "مهارات {{name}} الخاصة هنا كما كانت.",
        "changed-here": "{{skill}}: تغيّرت على هذا الحاسوب منذ عادت، لذا لا يُكتب فوقها",
        link: "{{skill}}: يُوصَل إلى مكانها هنا عبر رابط، والتطبيق لا يكتب عبر الروابط",
        "too-large": "{{skill}}: أكبر مما يكتبه التطبيق لملف واحد",
        "write-failed": "{{skill}}: تعذّرت كتابتها. حاول مجددًا."
      },
      noneTaken: "لم تُستلم أي مهارة، وكلها ما زالت تنتظر. حاول مجددًا.",
      lineNew1: "لا يستخدمها {{name}} هنا حتى تحددها.",
      lineChanged1: "لا يستخدمها {{name}} هنا حتى تحددها. وإلى ذلك الحين تبقى كما كانت لدى {{name}} هنا.",
      title: "مهارات تنتظر {{name}}",
      waits1: "ما زالت مهارة واحدة تنتظر",
      waitsN: "ما زالت {{n}} من المهارات تنتظر"
    },
    remove: {
      menu: "إزالة هذه النسخة",
      title: "هل تريد إزالة هذه النسخة من {{name}}؟",
      button: "إزالة النسخة",
      buttonAgain: "إزالتها مرة أخرى",
      what: {
        both: "تُحذف ذاكرة النسخة ومجلد مشروعها في {{office}}.",
        memoryOnly: "تُحذف ذاكرة النسخة في {{office}}. لا يُحذف أي مجلد مشروع.",
        elsewhere: "المجلد الذي تعمل فيه هذه النسخة يبقى كما هو، ولم يُنظر فيه.",
        neverArrived: "هذه النسخة لم تصل قط. لا يُحذف إلا ما جلبه نقلها إلى {{office}}.",
        halfRemoved: "بدأت إزالة هذه النسخة ولم تنتهِ. يُحذف ما بقي منها في {{office}}.",
        notTouched: "{{name}} في {{mainOffice}} لا يُمَسّ."
      },
      lost: {
        head: "سيُحذف العمل غير المدفوع.",
        headNoCheck: "تعذّر التحقق من وجود عمل غير مدفوع.",
        headAlso: "يُحذف مع هذه النسخة",
        onlyHere: "إنه موجود في هذه النسخة فقط.",
        notRepo: "مجلد مشروع النسخة ليس مستودع git له مستودع بعيد، لذا لا يمكن سرد ما تغيّر فيه هناك. يُحذف كله.",
        notChecked: "تعذّر التحقق من مجلد مشروع النسخة. العمل الذي فيه ولم يُدفع قط يُحذف معه.",
        memory: "ما تعلّمته هذه النسخة منذ آخر مرة أُعيدت فيها يُحذف معها.",
        mail1: "رسالة واحدة غير مقروءة في صندوق وارد النسخة.",
        mailN: "{{n}} من الرسائل غير المقروءة في صندوق وارد النسخة.",
        mailUnknown: "الرسائل غير المقروءة في صندوق وارد النسخة، إن وُجدت. تعذّر عدّها.",
        files1: "ملف واحد في مجلد النسخة لا ينقله أي نقل، مثل ملاحظة أو خطة.",
        filesN: "{{n}} من الملفات في مجلد النسخة لا ينقلها أي نقل، مثل الملاحظات والخطط.",
        filesUnknown: "الملفات في مجلد النسخة التي لا ينقلها أي نقل، مثل الملاحظات والخطط، إن وُجدت. تعذّر عدّها."
      },
      skills1: "مهارة واحدة عادت من {{office}} ما زالت تنتظر تحديدك. ستُترك.",
      skillsN: "{{n}} من المهارات عادت من {{office}} وما زالت تنتظر تحديدك. ستُترك.",
      changed: "أُعيد التحقق من هذا وتبيّن أنه تغيّر. لم يُحذف شيء. اقرأه، ثم أزل النسخة.",
      wait: {
        asking: "التحقق مما سيُحذف",
        removing: "إزالة النسخة"
      },
      running: {
        head: "هذه النسخة تعمل",
        line: "أوقفها، ثم أزلها."
      },
      moving: {
        head: "يجري نقل هذه النسخة",
        line: "أزلها حين ينتهي النقل."
      },
      notReached: {
        head: "تعذّر الوصول إلى {{office}}",
        line: "لا يمكن إزالة هذه النسخة حتى يُوصَل إليه. لم يُحذف شيء."
      },
      gone: {
        head: "هذه النسخة لم تعد موجودة",
        line: "لم تعد في {{office}} أي نسخة من {{name}}. لا يوجد ما يُزال."
      },
      faultAsk: {
        head: "تعذّر التحقق من هذا"
      },
      faultPress: {
        head: "تعذّرت إزالة النسخة"
      },
      fault: {
        line: "الخطأ ليس في شيء فعلته أنت. لم يُحذف شيء.",
        lineNotKnown: "الخطأ ليس في شيء فعلته أنت. لا يُعرف إن كان قد حُذف منها شيء."
      },
      busy: "هذه النسخة مشغولة الآن، لذا لم تُزل. لم يُحذف شيء. حاول مجددًا بعد لحظة.",
      agentMoving: "يجري نقل {{name}}، لذا لم تُزل نسخته. النقل مستمر. حاول مجددًا حين ينتهي.",
      notRemoved: {
        head: "لم تُزل النسخة بالكامل",
        list: "لم يُحذف:",
        after: "لا يمكن تشغيلها. أزلها مرة أخرى لإنهاء ذلك."
      },
      left: {
        project: "مجلد مشروعها",
        memory: "ذاكرتها",
        row: "صفها في {{office}}",
        base: "سجل احتفظ به {{office}} لذاكرتها"
      },
      projectLeft: "أُزيلت النسخة. ما زال مجلد مشروع في {{office}}؛ لم يُحذف.",
      noAnswer: {
        head: "لم يُجب {{office}}",
        line: "لا يُعرف إن كانت النسخة قد أُزيلت."
      }
    }
  },
  office: {
    main: "المكتب الرئيسي",
    sandbox: "المكتب المعزول",
    editor: {
      ownerSwitched: {
        head: "يعرض هذا المحرر ملفات {{office}}.",
        body: "النافذة التي فُتح منها تعرض الآن مكتبًا آخر."
      },
      closeUnsaved: {
        head: "لم تُغلق.",
        body: "في ملفات هذه النافذة تغييرات غير محفوظة. احفظها، ثم أغلقها.",
        button: "إغلاق من دون حفظ"
      }
    },
    screen: {
      mainOnly: {
        head: "هذه الشاشة تخص {{mainOffice}}.",
        body: "لا تظهر في نافذة على {{office}}. وكلاء {{office}}، ومنهم منسّقه، موجودون في قائمة الوكلاء في هذه النافذة."
      }
    },
    classic: {
      greyed: "الوضع الكلاسيكي يعمل في {{mainOffice}} فقط. انتقل إلى {{mainOffice}} أولًا."
    },
    notYet: {
      hint: "غير متاح في المكتب بعد",
      sentence: "غير متاح في المكتب بعد.",
      add: {
        head: "لا يُضاف الوكلاء داخل المكتب بعد.",
        body: 'لجلب وكيل إلى هنا، انتقل إلى {{mainOffice}} واستخدم "تشغيل في" على وكيل هناك.',
        button: "الانتقال إلى {{mainOffice}}"
      }
    },
    agentMenu: {
      tools: "الأدوات (MCP)",
      role: "تغيير الدور",
      engine: "تغيير المحرّك أو النموذج",
      connections: "الاتصالات",
      remove: "إزالة"
    },
    action: {
      notRunning: {
        head: "{{office}} لا يعمل.",
        body: "لم يتغير شيء. شغّل المكتب، ثم حاول مجددًا."
      },
      asleep: {
        head: "{{office}} نائم.",
        body: "لم يتغير شيء. أيقظ المكتب، ثم حاول مجددًا."
      },
      notReached: {
        head: "لم يُوصَل إلى {{office}}.",
        body: "لم يتغير شيء. حاول مجددًا بعد لحظة.",
        ended: "لم يتغير شيء."
      },
      refused: {
        head: "لم يُنفَّذ.",
        body: "لم ينفّذ {{office}} هذا، ولم يتغير شيء. حاول مجددًا."
      },
      failed: {
        head: "تعذّر على {{office}} إكمال هذا."
      },
      noAnswer: {
        head: "لم يُجب {{office}}.",
        body: "لا يُعرف إن كان هذا قد نُفّذ. افتح قائمة {{name}} مرة أخرى لترى.",
        rename: "لا يُعرف إن كان الاسم قد تغيّر. صف الوكيل يعرض اسمه الحالي."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "لم تنجح دفعة لترخيص Pro الخاص بك."
    },
    awaitingCard: {
      title: "ترخيص Pro الخاص بك ينتظر بطاقة دفع."
    },
    unchecked: {
      title: "تعذر على Munder Difflin التحقق من ترخيص Pro الخاص بك لمدة 14 يومًا.",
      note: "يتحقق مرة أخرى كل 15 دقيقة ما دام هذا الكمبيوتر متصلًا بالإنترنت.",
      checkAgain: "تحقق مرة أخرى"
    },
    confirmed: {
      title: "تم تأكيد ترخيص Pro الخاص بك.",
      body: "يمكنك العودة إلى PRO."
    },
    gone: {
      title: "لم يعد مفتاح ترخيص Pro الخاص بك على هذا الكمبيوتر.",
      note: "استُبدل المفتاح، أو نُقل إلى كمبيوتر آخر، أو حُرِّر من هذا الكمبيوتر."
    },
    ended: {
      title: "انتهى ترخيص Pro الخاص بك.",
      body: "أصبح Munder Difflin الآن في Classic.",
      cloudExport: "يمكنك تنزيل آخر تصدير له من الإعدادات حتى ذلك الحين.",
      openSettings: "افتح الإعدادات",
      cloudStopped: "توقف مكتبك السحابي في {{stopped}}. يُحتفظ بكل ما فيه حتى {{deleted}}، ثم يُحذف، ما لم يُجدَّد Pro قبل ذلك.",
      cloudOfficeStopped: "توقف في {{stopped}}. يُحذف في {{deleted}} ما لم تُضف Cloud Office مجددًا.",
      cloudDeleted: "حُذف مكتبك السحابي وكل ما فيه في {{deleted}}."
    }
  },
  cloud: {
    held: {
      chip: "{{count}} بالانتظار",
      text: "بالانتظار: في مربع {{name}} نص. تُكتب هذه الرسالة حين يفرغ المربع.",
      textHead: 'بالانتظار: في مربع {{name}} النص "{{head}}". تُكتب هذه الرسالة حين يفرغ المربع.',
      unread: "بالانتظار: لا يرى المكتب إن كان مربع {{name}} فارغًا. تُكتب هذه الرسالة بعد الرسالة التالية المرسلة هناك.",
      unknown: "بالانتظار: لا يعرف المكتب بعد ما يفعله {{name}}. تُكتب هذه الرسالة بعد خطوته التالية.",
      paused: "بالانتظار: التسليم إلى {{name}} متوقف.",
      question: "في الانتظار: لدى {{name}} سؤال مفتوح على شاشته. تُكتب هذه الرسالة عند الإجابة عنه.",
      menu: "في الانتظار: قائمة مفتوحة على شاشة {{name}}. تُكتب هذه الرسالة عند إغلاقها.",
      codexScreen: "في الانتظار: تعرض شاشة {{name}} لوحة من Codex وليس خانة الكتابة. تُكتب هذه الرسالة عند عودة الخانة.",
      moment: "لحظة من فضلك: تُكتب هذه الرسالة إلى {{name}} بعد قليل.",
      working: "في الانتظار: {{name}} يعمل الآن. تُكتب هذه الرسالة عند انتهاء دوره.",
      unconfirmed: "لم يتأكد بعد: لم يُبلغ المكتب أنه يحتفظ بهذه الرسالة لـ {{name}}. تبقى هنا حتى تُكتب.",
      notTaken: "غير مؤكد: كُتبت هذه الرسالة إلى {{name}} دون ما يدل على أنها استُلمت. لا تُكتب مرة أخرى من تلقاء نفسها، و«أرسل على أي حال» يكتبها مرة أخرى.",
      now: {
        title: "كتابة هذه الرسالة إلى {{name}} الآن مهما كان ما تنتظره. ما تركه أحد في مربعه ينتقل أولًا إلى مربع رسالتك.",
        done: "تُكتب هذه الرسالة إلى {{name}} الآن.",
        doneKept: "فُرّغ مربع {{name}} ونصه في مربع رسالتك. تُكتب هذه الرسالة إلى {{name}} الآن.",
        waitsKept: "فُرّغ مربع {{name}} ونصه في مربع رسالتك، لكن هذه الرسالة ما زالت تنتظر. السطر تحتها يوضح السبب.",
        typed: "كُتبت هذه الرسالة إلى {{name}} بالفعل.",
        gone: "{{name}} لا يعمل، لذا تنتظر هذه الرسالة تشغيله التالي.",
        busy: "يكتب مكتبك السحابي إلى {{name}} الآن. حاول مرة أخرى بعد لحظة.",
        unread: "لا يرى مكتبك السحابي مربع {{name}}، لذا لم يُكتب شيء. ما زالت هذه الرسالة تنتظر.",
        not: "لم تُكتب هذه الرسالة، لذا ما زالت تنتظر {{name}}.",
        old: "يعمل مكتبك السحابي بإصدار أقدم ولا يمكنه بعد إرسال رسالة واحدة فورًا. ما زالت هذه الرسالة تنتظر {{name}}.",
        oldTitle: "يعمل مكتبك السحابي بإصدار أقدم ولا يمكنه فعل هذا بعد."
      },
      edit: {
        title: "استعادة هذه الرسالة إلى مربع رسالتك لتعديلها ثم إرسالها من جديد. لن يتلقاها {{name}} حتى تفعل.",
        done: "استُعيدت. نصها في مربع رسالتك. عدّله وأرسله من جديد. لن يتلقاها {{name}} حتى تفعل.",
        old: "يعمل مكتبك السحابي بإصدار أقدم ولا يمكنه استعادة الرسائل بعد. ما زالت هذه الرسالة تنتظر {{name}}.",
        oldTitle: "يعمل مكتبك السحابي بإصدار أقدم ولا يمكنه استعادة الرسائل بعد."
      },
      cancel: {
        title: "إلغاء هذه الرسالة. لن يتلقاها {{name}}.",
        done: "أُلغيت. لن يتلقى {{name}} هذه الرسالة.",
        gone: "لم تعد هذه الرسالة تنتظر {{name}}.",
        typed: "كُتبت هذه الرسالة إلى {{name}} بالفعل، لذا لا يمكن إلغاؤها.",
        busy: "تُكتب هذه الرسالة إلى {{name}} الآن، لذا لم تُلغَ.",
        not: "لم يُلغِ مكتبك السحابي هذه الرسالة، لذا ما زالت تنتظر {{name}}.",
        old: "يعمل مكتبك السحابي بإصدار أقدم ولا يمكنه إلغاء الرسائل بعد. ما زالت هذه الرسالة تنتظر {{name}}.",
        oldTitle: "يعمل مكتبك السحابي بإصدار أقدم ولا يمكنه إلغاء الرسائل بعد.",
        local: "أُزيلت من هذه القائمة. أُرسلت قبل أن يرد مكتبك السحابي، لذا قد تصل إلى {{name}}."
      },
      anyway: {
        button: "أرسل على أي حال",
        workingTitle: "اكتب هذه الرسالة إلى {{name}} الآن، وهو يعمل",
        againTitle: "اكتب هذه الرسالة إلى {{name}} مرة أخرى. راجع طرفيته أولًا: ربما وصلت بالفعل.",
        againDone: "تُكتب هذه الرسالة إلى {{name}} مرة أخرى الآن.",
        workingDone: "تُكتب هذه الرسالة إلى {{name}} الآن، وهو يعمل.",
        workingWaits: "ما زالت هذه الرسالة تنتظر {{name}}. السطر تحتها يوضح السبب.",
        busy: "يُفرَّغ المربع…",
        title: "فرّغ مربع {{name}}، وضع نصه في مربع رسالتك، ثم أرسل هذه الرسالة",
        done: "فُرّغ مربع {{name}}. نصه في مربع رسالتك، وتُكتب هذه الرسالة الآن.",
        doneWaits: "فُرّغ مربع {{name}}، لكن كُتب فيه شيء بعد ذلك، فتنتظر هذه الرسالة. نصه في مربع رسالتك.",
        doneEmpty: "مربع {{name}} فارغ الآن، وتُكتب هذه الرسالة الآن.",
        still: "ما زال في مربع {{name}} نص، فتنتظر هذه الرسالة.",
        stillKept: "ما زال في مربع {{name}} نص، فتنتظر هذه الرسالة. نصه في مربع رسالتك.",
        gone: "طرفية {{name}} لا تعمل، فلم يُفرَّغ شيء.",
        goneKept: "توقفت طرفية {{name}} أثناء تفريغ مربعه. نصه في مربع رسالتك.",
        not: "لم يُفرَّغ مربع {{name}}، فتنتظر هذه الرسالة.",
        notKept: "لم يُفرَّغ مربع {{name}}، فتنتظر هذه الرسالة. نصه في مربع رسالتك."
      }
    },
    agent: {
      read: {
        inbox: "جارٍ قراءة وارد {{name}} من {{office}}",
        tasks: "جارٍ قراءة مهام {{name}} من {{office}}",
        temps: "جارٍ قراءة المؤقتين من {{office}} الخاص بك",
        history: "جارٍ قراءة سجل {{name}} من {{office}}",
        details: "جارٍ قراءة تفاصيل {{name}} من {{office}}"
      },
      stale: {
        word: "من قراءة سابقة.",
        inbox: "تعذّرت قراءة وارد {{name}} الآن. هذه القائمة من {{time}}.",
        tasks: "تعذّرت قراءة مهام {{name}} الآن. هذه القائمة من {{time}}.",
        temps: "تعذّرت قراءة المؤقتين الآن. هذه القائمة من {{time}}.",
        history: "تعذّرت قراءة سجل {{name}} الآن. هذا من {{time}}.",
        details: "تعذّرت قراءة تفاصيل {{name}} الآن. هذه من {{time}}. لا يمكن تغيير شيء هنا حتى يستجيب {{office}}."
      },
      none: {
        inbox: "تعذّرت قراءة وارد {{name}} من {{office}}.",
        tasks: "تعذّرت قراءة مهام {{name}} من {{office}}.",
        temps: "تعذّرت قراءة المؤقتين من {{office}} الخاص بك.",
        history: "تعذّرت قراءة سجل {{name}} من {{office}}.",
        details: "تعذّرت قراءة تفاصيل {{name}} من {{office}}."
      },
      readAgain: "اقرأ مجددًا",
      readOnly: "للقراءة فقط حتى يستجيب {{office}}.",
      ideOff: "لا تُفتح ملفات {{office}} في IDE.",
      box: {
        paused: "الكتابة متوقفة حتى يعود الاتصال",
        offline: "هذا الحاسوب غير متصل",
        hint: "تذهب إلى وارده في {{office}}",
        delivering: "جارٍ التسليم",
        delivered: "سُلّمت إلى وارد {{name}} في {{office}}.",
        notDelivered: {
          word: "لم تُسلَّم.",
          unreachable: "تعذّر الوصول إلى {{office}}. رسالتك لا تزال في المربع.",
          refused: "لم يقبل {{office}} الرسالة. رسالتك لا تزال في المربع."
        },
        unconfirmed: {
          word: "لم يتأكد التسليم.",
          text: "لم يُجب {{office}} في الوقت المحدد. ربما وصلت الرسالة، فلا ترسلها مجددًا: تبقى في القائمة أعلاه حتى تُكتب."
        },
        notSteered: {
          word: "لم يُوجَّه.",
          text: "لم يقبله {{office}}. رسالتك لا تزال في المربع."
        },
        why: {
          starting: "{{office}} قيد التشغيل. أرسل عندما يعمل.",
          link: "غير متصل بـ{{office}}. عنوانه في قائمة الوكلاء يوضّح السبب.",
          signIn: "سجّل الدخول إلى {{engine}} في {{office}} أولًا.",
          agentStopped: "{{name}} متوقف. شغّله من قائمة الوكلاء.",
          agentStarting: "{{name}} قيد التشغيل. أرسل عندما يعمل."
        }
      },
      tooOld: "يحتاج {{office}} إلى تحديث لهذا.",
      notRunning: "{{name}} لا يعمل.",
      compactHeld: "{{name}} مشغول، لذلك لم يُضغط شيء. حاول مرة أخرى عندما يكون متفرغًا.",
      compactFailed: "تعذر ضغط {{name}}. حاول مرة أخرى."
    },
    teamInactive: "فريقك غير نشط الآن، لذا لا يمكن استخدام Cloud Office الخاص به. اسأل مسؤول فريقك.",
    none: {
      line: "ليس لديك مكتب سحابي بعد."
    },
    open: {
      button: "افتح المكتب السحابي",
      short: "افتح",
      line: "مكتبك السحابي يعمل. افتحه لترى وكلاءك.",
      failed: {
        noDevice: "لا يقبل حسابك الآن طلبات من هذا الحاسوب. أكّد هذا الحاسوب، ثم حاول مجددًا.",
        noAccess: "ليس لدى هذا الحساب مكتب سحابي حاليًا.",
        other: "تعذّر فتح مكتبك السحابي. حاول مجددًا بعد قليل."
      }
    },
    "export": {
      head: "تصدير من {{day}}",
      what: "نحو {{size}}. وكلاء مكتبك وذاكرتهم والمشاريع، في ملف ‎.tar واحد.",
      left: "تسجيلات الدخول والمفاتيح المحفوظة ليست فيه. يُحذف المكتب وهذا التصدير في {{deleted}}.",
      download: "تنزيل",
      fileName: "المكتب السحابي {{day}}.tar",
      progress: "{{done}} من نحو {{size}}",
      saved: "حُفظ في {{folder}} باسم {{file}}.",
      savedChip: "محفوظ",
      failed: {
        word: "تعذّر تنزيل التصدير.",
        noAnswer: "لم يُجب خادمنا. لم يُحفظ شيء.",
        stopped: "توقف التنزيل قبل نهايته. حُذف الجزء الذي حُفظ حتى الآن."
      },
      altered: {
        word: "لم يجتز هذا التصدير الفحص.",
        text: "ما وصل ليس ما حُفظ في {{day}}، لذا لم يُحتفظ بالملف.",
        ifSame: "إن تكرر الأمر نفسه، اكتب لنا على support@harnessmd.com."
      },
      space: {
        word: "لا توجد مساحة كافية.",
        darwin: "يحتاج هذا الـ Mac إلى نحو {{size}} من المساحة الفارغة لحفظه.",
        other: "يحتاج هذا الحاسوب إلى نحو {{size}} من المساحة الفارغة لحفظه."
      },
      none: {
        head: "لا يوجد تصدير لتنزيله.",
        text: "لم يكتمل أي تصدير لمكتبك السحابي قبل أن يتوقف."
      },
      writeToUs: "اكتب لنا على support@harnessmd.com."
    },
    settings: {
      licenceStopped: "توقف في {{stopped}}. يُحذف في {{deleted}} ما لم يُجدَّد Pro.",
      officeStopped: "توقف في {{stopped}}. يُحذف في {{deleted}} ما لم تُضف Cloud Office مجددًا.",
      licenceDeleted: "حُذف في {{deleted}}.",
      chip: {
        stopped: "متوقف",
        deleted: "محذوف"
      }
    },
    size: {
      title: "الحجم",
      intro: "حجم جهاز مكتبك السحابي. يعمل إلى الأبد.",
      cpu: "المعالج",
      memory: "الذاكرة",
      disk: "القرص",
      cpuValue_zero: "{{count}} vCPU",
      cpuValue_one: "vCPU واحد",
      cpuValue_two: "2 vCPU",
      cpuValue_few: "{{count}} vCPU",
      cpuValue_many: "{{count}} vCPU",
      cpuValue_other: "{{count}} vCPU",
      gb: "{{count}} غيغابايت",
      diskNote: "القرص يكبر فقط. لا يمكن تصغيره.",
      smaller: "أصغر من الحالي",
      cost: "نحو {{cost}} شهريًا بأسعار Fly",
      costWhy: "تقدير من أسعار Fly المنشورة، قُرئت في {{date}}.",
      fits: "لا عدد ثابت للوكلاء: الحجم الأكبر يتسع لعدد أكبر.",
      now: "الآن: {{cpu}}، و{{memory}} من الذاكرة، وقرص {{disk}}.",
      button: "تغيير الحجم",
      confirm: {
        title: "تغيير حجم مكتبك السحابي؟",
        fromTo: "من {{from}} إلى {{to}}.",
        restartTitle: "يُعاد تشغيله.",
        restart: "يُعاد تشغيل مكتبك السحابي لتغيير المعالج أو الذاكرة. يستغرق ذلك بضع ثوانٍ، ويعود وكلاؤه حين يعمل.",
        growRestartTitle: "قد يُعاد تشغيله.",
        growRestart: "تعيد Fly أحيانًا تشغيل مكتبك السحابي لتكبير قرصه. يستغرق ذلك بضع ثوانٍ، ويعود وكلاؤه عندما يعمل.",
        growTitle: "القرص يكبر فقط.",
        grow: "بعد هذا، لا يمكن تصغير القرص إلى أقل من {{disk}}."
      },
      busy: "يُعاد تشغيل مكتبك السحابي. يعود خلال بضع ثوانٍ.",
      busyDisk: "قرص مكتبك السحابي يكبر الآن. قد يُعاد تشغيله لبضع ثوانٍ.",
      chip: "يتغيّر الحجم",
      doneTitle: "تغيّر الحجم.",
      done: "أصبح لمكتبك السحابي {{cpu}}، و{{memory}} من الذاكرة، وقرص {{disk}}.",
      refused: {
        title: "لم يتغيّر الحجم.",
        busy: "مكتبك السحابي مشغول بتغيير آخر. بقي كما كان. حاول مجددًا بعد دقيقة.",
        tooSmall: "لا يمكن تصغير القرص إلى أقل من حجمه الحالي، {{disk}}. بقي كما كان.",
        off: "تغيير الحجم متوقف. بقي مكتبك السحابي كما كان.",
        fly: "رفضت Fly التغيير. بقي مكتبك السحابي كما كان. حاول مجددًا.",
        failedTitle: "لم يكتمل تغيير الحجم.",
        failed: "لم يكتمل تغيير الحجم، أو لم يعرف التطبيق كيف انتهى. قد يكون مكتبك السحابي كما كان، أو تغيّر قرصه فقط. تحقّق من الأحجام بجانب «الآن»، ثم حاول مجددًا."
      },
      costList: "{{cost}} شهريًا",
      nowUnread: "تعذّرت قراءة الحجم الآن.",
      notOffered: "لا يمكن تغيير حجم مكتبك السحابي من هنا.",
      notRead: "تعذّرت قراءة الأحجام الآن. بقي مكتبك السحابي كما كان."
    },
    enable: {
      title: "المكتب السحابي",
      menu: "عرض المكتب السحابي",
      fact: {
        what: "حاسوبك الخاص في السحابة، وله منسّقه الخاص. يواصل الوكلاء هناك العمل عندما يكون هذا الحاسوب المحمول مغلقًا.",
        limit: "تشغّل من الوكلاء ما يتسع له جهازك، بمن فيهم منسّقه. حين يوشك المعالج أو الذاكرة أو القرص على الامتلاء، لا يمكن تشغيل وكيل جديد حتى تتوفر مساحة: أوقف وكيلًا أو أزله، أو احذف ملفات هناك.",
        sleep: "يعمل دائمًا، ليلًا ونهارًا.",
        samePrice: "يبقى السعر نفسه مهما عمل.",
        plan: "يستخدم الوكلاء خطتك الخاصة في Claude أو ChatGPT. تسجّل الدخول مرة واحدة في المكتب السحابي.",
        data: "الكود والملاحظات هناك ملكك.",
        dataCopy: "تُحفظ نسخة كل يوم، ويمكنك تنزيلها في أي وقت."
      },
      price: "لمدة {{days}} يومًا، إضافةً إلى Pro",
      once: "دفعة واحدة. لا تتجدد من تلقاء نفسها.",
      free: "المكتب السحابي يأتي مع Max، وهي خطة تشمل Pro.",
      notOpen: "المكتب السحابي غير متاح لكل حسابات Pro بعد. نفعّله لحساب واحد في كل مرة.",
      addOnNeeded: "المكتب السحابي يأتي مع Max، وهي خطة تشمل Pro. احصل على Max من موقعنا، ثم جهّزه هنا.",
      button: {
        addOn: "احصل على Max",
        notNow: "ليس الآن",
        seePro: "عرض Pro",
        tryAgain: "حاول مجدداً",
        close: "إغلاق",
        create: "أنشئ مكتبي السحابي",
        hide: "إخفاء",
        later: "لاحقًا",
        signIn: "التالي: تسجيل الدخول",
        tryNow: "حاول الآن",
        settingUp: "قيد الإعداد",
        connect: "صِل هذا الحاسوب"
      },
      paid: {
        word: "شكرًا لك.",
        text: "يجري إعداد مكتبك السحابي. أمر واحد تختاره أولًا."
      },
      starting: {
        word: "قيد الإعداد.",
        text: "يجري إعداد مكتبك السحابي الآن. يستغرق ذلك نحو دقيقة. يمكنك إغلاق هذه النافذة."
      },
      slow: {
        word: "يستغرق وقتًا أطول من المعتاد.",
        text: "يستغرق عادةً نحو دقيقة. ما زلنا نحاول. يمكنك الانتظار أو إغلاق هذه النافذة أو المحاولة مجددًا."
      },
      retrying: {
        word: "لم يكتمل الطلب.",
        text: "تعذّر طلب الإعداد. نعيد الطلب كل 30 ثانية. يمكنك الانتظار أو إغلاق هذه النافذة أو المحاولة مجددًا الآن."
      },
      stillStarting: {
        word: "ما زال قيد التشغيل.",
        reserve: "يستغرق حجز حاسوبك وقتًا أطول من المعتاد. نعيد المحاولة تلقائيًا كل 30 ثانية وسنخبرك هنا عندما يصبح جاهزًا.",
        start: "حُجز حاسوبك ويستغرق تشغيله وقتًا أطول من المعتاد. نعيد المحاولة تلقائيًا كل 30 ثانية وسنخبرك هنا عندما يصبح جاهزًا."
      },
      engine: {
        label: "اختر ما يعمل عليه منسّقه",
        hint: "المنسّق يدير المكتب السحابي، ويستخدم الخطة التي تسجّل الدخول بها هناك.",
        once: "يُضبط هذا مرة واحدة. يمكنك تغييره حتى تنشئ مكتبك السحابي.",
        choose: "اختر",
        chosen: "تم الاختيار",
        footNone: "اختر محركا أولًا."
      },
      step: {
        reserve: "حجز حاسوبك",
        start: "تشغيله",
        michael: "تشغيل منسّقه"
      },
      create: {
        foot: "نحو دقيقة. يمكنك إغلاق هذه النافذة."
      },
      ready: {
        word: "مكتبك السحابي جاهز.",
        text: "منسّقه هناك. الخطوة التالية: سجّل الدخول إلى {{engine}} عليه ليبدأ وكلاؤك."
      },
      notCreated: {
        word: "لم يُنشأ بعد.",
        text: "تعذّر علينا حجز حاسوب لك الآن. نواصل المحاولة وسنخبرك هنا عندما يصبح جاهزًا.",
        textTerm: "تعذّر علينا حجز حاسوب لك الآن. نواصل المحاولة وسنخبرك هنا عندما يصبح جاهزًا. تبدأ أيامك الـ{{days}} عندما يصبح جاهزًا.",
        textStart: "حُجز حاسوبك لكنه لم يبدأ في الوقت المحدد. اضغط حاول الآن وسنخبرك هنا عندما يصبح جاهزًا.",
        textStartTerm: "حُجز حاسوبك لكنه لم يبدأ في الوقت المحدد. اضغط حاول الآن وسنخبرك هنا عندما يصبح جاهزًا. تبدأ أيامك الـ{{days}} عندما يصبح جاهزًا."
      },
      offline: {
        word: "غير متصل بالإنترنت.",
        text: "هذا الحاسوب غير متصل بالإنترنت. أضف المكتب السحابي عندما تعود متصلًا."
      },
      chip: {
        settingUp: "قيد الإعداد"
      },
      settingUpLine: "يبدأ مكتبك السحابي لأول مرة. نحو دقيقة.",
      problem: {
        failed: {
          word: "لم يُنشأ بعد.",
          text: "أوقفه شيء من جهتنا، ويحتاج أحدنا إلى إصلاحه. عُد إلى هنا لاحقًا."
        },
        noDevice: {
          word: "صِل هذا الحاسوب أولًا.",
          text: "لا يقبل حسابك الآن طلبات من هذا الحاسوب، لذا لا يمكن إعداد مكتب سحابي منه. صِله من الإعدادات، الاتصالات."
        },
        removed: {
          word: "أُزيل.",
          text: "أُزيل هذا المكتب السحابي ولم يعد يعمل."
        },
        stopped: {
          word: "متوقف."
        },
        rate_limited: {
          word: "محاولات كثيرة جدًا.",
          text: "انتظر قليلًا، ثم حاول مجددًا."
        },
        server_error: {
          word: "لم يُنشأ بعد.",
          text: "واجه خادمنا مشكلة. حاول مجددًا بعد قليل."
        },
        invalid_body: {
          word: "لم يُنشأ.",
          text: "لم يقبل خادمنا هذا الإعداد، لذا ستعطي إعادة المحاولة النتيجة نفسها. على الأرجح لا يدعم بعدُ المحرك الذي اخترته. اختر محركا آخر أو انتظر تحديثًا."
        },
        upstream_unavailable: {
          word: "غير مفعّل.",
          text: "المكاتب السحابية غير مفعّلة في الوقت الحالي. حاول مجددًا لاحقًا."
        },
        not_available: {
          word: "غير متاح في هذا الإصدار.",
          text: "لا يستطيع هذا الإصدار من Munder Difflin الوصول إلى المكتب السحابي."
        }
      }
    },
    title: "المكتب السحابي",
    sandbox: {
      fold: "طيّ المكتب المعزول",
      show: "إظهار المكتب المعزول",
      elsewhere: "مكتبك المعزول مفتوح في نسخة أخرى من Munder Difflin على جهاز Mac هذا. لا يمكن فتحه إلا في مكان واحد في كل مرة.",
      down: {
        tooOld: "أُعدّ مكتبك المعزول بإصدار آخر من Munder Difflin، ولا يستطيع هذا الإصدار الاتصال به. عملك هناك محفوظ.",
        signedOut: "لم يقبل مكتبك المعزول مفتاح هذا التطبيق، لذا لا يستطيع التطبيق الاتصال به. عملك هناك محفوظ."
      },
      line: {
        connecting: "جارٍ الاتصال بمكتبك المعزول.",
        down: "تعذّر الوصول إلى مكتبك المعزول."
      },
      signin: {
        where: "على مكتبك المعزول",
        claude: {
          footer: "يذهب الرمز مباشرة إلى Claude Code على مكتبك المعزول. نحن لا نحفظه.",
          done: "سُجّل الدخول إلى Claude Code على مكتبك المعزول. يمكن للوكلاء البدء هنا الآن.",
          notSent: "لم يصل الرمز إلى مكتبك المعزول. اضغط متابعة لإرساله مرة أخرى."
        },
        codex: {
          done: "سُجّل الدخول إلى Codex على مكتبك المعزول. يمكن للوكلاء البدء هنا الآن.",
          footer: "يذهب الرمز مباشرة إلى Codex على مكتبك المعزول. نحن لا نحفظه.",
          notSent: "لم يصل الرمز إلى مكتبك المعزول. اضغط متابعة لإرساله مرة أخرى."
        },
        antigravity: {
          footer: "يذهب الرمز مباشرة إلى Antigravity على مكتبك المعزول. نحن لا نحفظه.",
          done: "سُجّل الدخول إلى Antigravity على مكتبك المعزول. يمكن للوكلاء البدء هنا الآن.",
          notSent: "لم يصل الرمز إلى مكتبك المعزول. اضغط متابعة لإرساله مرة أخرى."
        },
        grok: {
          footer: "يذهب الرمز مباشرة إلى Grok على مكتبك المعزول. نحن لا نحفظه.",
          done: "سُجّل الدخول إلى Grok على مكتبك المعزول. يمكن للوكلاء البدء هنا الآن.",
          notSent: "لم يصل الرمز إلى مكتبك المعزول. اضغط متابعة لإرساله مرة أخرى."
        },
        opencode: {
          footer: "يذهب الرمز مباشرة إلى OpenCode على مكتبك المعزول. نحن لا نحفظه.",
          done: "سُجّل الدخول إلى OpenCode على مكتبك المعزول. يمكن للوكلاء البدء هنا الآن.",
          notSent: "لم يصل الرمز إلى مكتبك المعزول. اضغط متابعة لإرساله مرة أخرى."
        },
        dropped: {
          text: "انقطع الاتصال بمكتبك المعزول. ابدأ من جديد."
        }
      }
    },
    fold: "طي المكتب السحابي",
    show: "إظهار المكتب السحابي",
    state: {
      awake: "متصل",
      asleep: "نائم",
      waking: "يستيقظ",
      connecting: "جارٍ الاتصال",
      reconnecting: "إعادة الاتصال",
      offline: "غير متصل بالإنترنت",
      down: "غير متصل",
      recovering: "جارٍ الاسترداد",
      elsewhere: "مفتوح في مكان آخر",
      off: "متوقف"
    },
    usageNoLimit: "{{running}} قيد التشغيل",
    elsewhere: "مكتبك السحابي مفتوح في Munder Difflin على حاسوب آخر. يمكن فتحه في مكان واحد فقط في كل مرة.",
    useHere: "استخدمه هنا",
    down: {
      tooOld: "هذا التطبيق أقدم من أن يعمل مع مكتبك السحابي. حدّث Munder Difflin.",
      signedOut: "لم يقبل مكتبك السحابي مفتاح هذا الحاسوب."
    },
    line: {
      behind: "على إصدار أقدم: بعض الأشياء لا تعمل بعد.",
      behindTitle: "يعمل مكتبك السحابي بإصدار أقدم من هذا التطبيق، لذا لا تعمل فيه بعض ميزات التطبيق حتى نحدّثه. لا شيء عليك فعله.",
      connecting: "جارٍ الاتصال بمكتبك السحابي.",
      asleep: "نائم منذ {{time}}. يستيقظ عندما تفتح وكيلاً هنا.",
      asleepNoTime: "نائم. يستيقظ عندما تفتح وكيلاً هنا.",
      waking: "يستيقظ. يستغرق ذلك بضع ثوانٍ. يكمل وكلاؤك من حيث توقفوا.",
      reconnecting: "انقطع الاتصال. إعادة المحاولة خلال {{n}} ث. الكتابة متوقفة حتى يعود.",
      reconnectingNoTime: "انقطع الاتصال. جارٍ إعادة المحاولة. الكتابة متوقفة حتى يعود.",
      offline: "هذا الحاسوب غير متصل بالإنترنت. يعمل {{office}} على جهازه الخاص ولا يحتاج إلى هذا التطبيق ليستمر. المعروض كما كان في {{time}}.",
      offlineNoTime: "هذا الحاسوب غير متصل بالإنترنت. يعمل {{office}} على جهازه الخاص ولا يحتاج إلى هذا التطبيق ليستمر.",
      down: "تعذّر الوصول إلى مكتبك السحابي. يعمل على جهازه الخاص ولا يحتاج إلى هذا التطبيق ليستمر.",
      recovering: "جارٍ نقل مكتبك السحابي إلى جهاز جديد. نحو {{n}} من الدقائق.",
      recoveringNoTime: "جارٍ نقل مكتبك السحابي إلى جهاز جديد.",
      off: "مكتبك السحابي متوقف لهذا الحساب.",
      stopped: "أوقفنا مكتبك السحابي. يبقى متوقفًا حتى نعيد تشغيله."
    },
    empty: {
      title: "لا يوجد وكلاء هنا بعد.",
      body: "أضف وكيلًا لبدء العمل في هذا المكتب."
    },
    strip: {
      lead: "سجّل الدخول إلى واحد من {{engines}}. يكفي واحد منها للمتابعة.",
      signInWord: "تسجيل الدخول",
      optional: "اختياري",
      signin: "يلزم تسجيل الدخول"
    },
    cap: {
      title: "حد الرموز لـ {{name}}",
      where: "في {{office}}",
      lead: "عندما يستخدم {{name}} هذا العدد من الرموز يتوقف، ويذكر صفه ذلك. يمكنك رفع الحد وتشغيله من جديد.",
      field: "حد الرموز",
      unit: "رمز",
      placeholder: "بلا حد",
      none: "بلا حد. لا يتوقف {{name}} بسبب الرموز.",
      set: "يتوقف {{name}} عندما يستخدم {{cap}} رمز.",
      used: "المستخدم حتى الآن: {{used}} رمز.",
      clear: "امسح الحقل لإزالة الحد.",
      save: "حفظ",
      invalid: "أدخل عدداً صحيحاً من الرموز، من 1 إلى 10 مليارات، أو امسح الحقل ليكون بلا حد.",
      notSaved: "لم يُحفظ الحد: {{office}} غير متصل. لم يتغير شيء.",
      under: {
        word: "استخدم {{name}} أكثر من هذا بالفعل.",
        body: "الحفظ يوقف {{name}}. ليواصل العمل، ضع حداً أعلى من {{used}}.",
        save: "حفظ وإيقاف {{name}}"
      }
    },
    row: {
      neverStarted: "لم يبدأ هنا قط",
      modelRefused: {
        line: "{{model}} ليس ضمن الخطة المسجّل الدخول بها في المكتب السحابي. استخدام النموذج الافتراضي له، {{default}}؟",
        use: "استخدمه"
      },
      retired: "متقاعد على الحاسوب المحمول",
      retiredCloud: "متقاعد في المكتب السحابي",
      remove: "إزالة",
      stopped: "متوقف",
      starting: "يبدأ",
      asleep: "نائم",
      failed: "تعذر التشغيل",
      memoryTip: "ذاكرة {{office}} لا تكفي، لذا لا يمكن تشغيل {{name}} الآن. أوقف وكيلًا هناك أو أزله ثم حاول مجددًا، أو حاول لاحقًا.",
      memoryWait: "ذاكرة {{office}} لا تكفي، لذا لم يُشغَّل {{name}} بعد. سيبدأ وحده حين تتوفر مساحة. لتوفير مساحة الآن، أوقف وكيلًا هناك أو أزله.",
      cpuTip: "معالج {{office}} مشغول بالكامل تقريبًا، لذا لا يمكن تشغيل {{name}} الآن. أوقف وكيلًا هناك أو أزله ثم حاول مجددًا، أو حاول لاحقًا.",
      cpuWait: "معالج {{office}} مشغول بالكامل تقريبًا، لذا لم يُشغَّل {{name}} بعد. سيبدأ وحده حين تتوفر مساحة. لتوفير مساحة الآن، أوقف وكيلًا هناك أو أزله.",
      diskTip: "قرص {{office}} ممتلئ تقريبًا، لذا لا يمكن تشغيل {{name}} الآن. احذف ملفات هناك ثم حاول مجددًا.",
      diskWait: "قرص {{office}} ممتلئ تقريبًا، لذا لم يُشغَّل {{name}} بعد. سيبدأ وحده حين تتوفر مساحة. لتوفير مساحة الآن، احذف ملفات هناك.",
      fullTip: "لا مكان في {{office}} لوكيل آخر الآن، لذا لا يمكن تشغيل {{name}}. أوقف وكيلًا هناك أو أزله ثم حاول مجددًا، أو حاول لاحقًا.",
      signInFirst: "سجّل الدخول إلى {{engine}} أولاً",
      needsYou: "{{name}} ينتظر إجابتك. افتحه للرد في طرفيته.",
      needsYouOpen: "{{name}} ينتظر إجابتك في طرفيته.",
      heldBySchedule: "أنت أوقفت {{name}}، لذا لا تشغّله الجداول. بريد الجداول محفوظ في صندوق وارده حتى تشغّله.",
      menu: {
        more: "المزيد من خيارات {{name}}",
        open: "فتح",
        stop: "إيقاف",
        cap: "حد الرموز",
        noCap: "بلا حد"
      },
      cap: {
        agent: "استخدم {{name}} {{used}} من حد الرموز البالغ {{cap}} وتم إيقافه. ارفع الحد فوق ذلك ثم شغّله.",
        agentRefused: "لم يبدأ. ما زال {{name}} فوق حد الرموز: استخدم {{used}} والحد {{cap}}. ارفع الحد فوق ذلك أولاً.",
        strip: "بلغ حد الرموز",
        button: "تغيير الحد",
        line: "استُخدم {{used}} من {{cap}} رمز"
      },
      stop: {
        title: "إيقاف {{name}} في {{office}}؟",
        body: "يتوقف {{name}} الموجود في {{office}} فقط. تُقطع الخطوة التي هو في منتصفها. تبقى ذاكرته وملفاته ومحادثته محفوظة لحين تشغيله من جديد.",
        confirm: "إيقاف {{name}}",
        failed: "تعذّر إيقاف {{name}}. حاول مجددًا من قائمته."
      }
    },
    button: {
      start: "تشغيل",
      wake: "إيقاظ",
      tryAgain: "حاول مجدداً",
      writeToUs: "نسخ البريد"
    },
    signin: {
      title: {
        antigravity: "تسجيل الدخول إلى Antigravity",
        grok: "تسجيل الدخول إلى Grok",
        opencode: "تسجيل الدخول إلى OpenCode",
        claude: "تسجيل الدخول إلى Claude Code",
        codex: "تسجيل الدخول إلى Codex"
      },
      where: {
        cloud: "على مكتبك السحابي"
      },
      starting: "جارٍ بدء تسجيل الدخول.",
      looking: "نتحقق مما إذا كان {{engine}} مسجّل الدخول بالفعل.",
      claude: {
        introShort: "سجّل الدخول باشتراكك الخاص في Claude.",
        intro: "سجّل الدخول باشتراكك الخاص في Claude. يفتح هذا صفحة تسجيل الدخول من Claude في متصفحك.",
        step1: "افتح صفحة تسجيل الدخول ووافق.",
        step2: "انسخ الرمز الذي تعرضه والصقه هنا.",
        step1Address: "افتح هذا العنوان في متصفحك ووافق.",
        step2Paste: "انسخ الرمز الذي تعرضه الصفحة والصقه هنا.",
        step2Device: "أدخل هذا الرمز في تلك الصفحة.",
        waitingPage: "في انتظار أن تُنهي الخطوة على الصفحة.",
        codeLabel: "الرمز",
        footer: "يذهب الرمز مباشرة إلى Claude Code على مكتبك السحابي. نحن لا نحفظه.",
        notSent: "لم يصل الرمز إلى مكتبك السحابي. اضغط متابعة لإرساله مرة أخرى.",
        done: "سُجّل الدخول إلى Claude Code على مكتبك السحابي. يمكن للوكلاء البدء هنا الآن.",
        failed: "لم ينجح هذا الرمز أو انتهت مدته. ابدأ من جديد للحصول على رمز جديد.",
        expired: "انتهت مدة الرمز. ابدأ من جديد للحصول على رمز جديد."
      },
      codex: {
        introShort: "سجّل الدخول باشتراكك الخاص في ChatGPT.",
        intro: "سجّل الدخول باشتراكك الخاص في ChatGPT.",
        step1: "افتح صفحة تسجيل الدخول.",
        step2: "أدخل هذا الرمز هناك:",
        waiting: "في انتظار أن تنتهي من صفحة تسجيل الدخول.",
        step1Address: "افتح هذا العنوان في متصفحك وسجّل الدخول.",
        step2Paste: "انسخ الرمز الذي تعرضه الصفحة والصقه هنا.",
        step2Device: "أدخل هذا الرمز في تلك الصفحة.",
        waitingPage: "في انتظار أن تُنهي الخطوة على الصفحة.",
        codeLabel: "الرمز",
        footer: "يذهب الرمز مباشرة إلى Codex على مكتبك السحابي. نحن لا نحفظه.",
        notSent: "لم يصل الرمز إلى مكتبك السحابي. اضغط متابعة لإرساله مرة أخرى.",
        done: "سُجّل الدخول إلى Codex على مكتبك السحابي. يمكن للوكلاء البدء هنا الآن.",
        failed: "لم ينجح هذا الرمز أو انتهت مدته. ابدأ من جديد للحصول على رمز جديد.",
        expired: "انتهت مدة الرمز. ابدأ من جديد للحصول على رمز جديد."
      },
      antigravity: {
        introShort: "سجّل الدخول بحساب Google الخاص بك.",
        intro: "سجّل الدخول بحساب Google الخاص بك.",
        step1Address: "افتح هذا العنوان في متصفحك ووافق.",
        step2Paste: "انسخ الرمز الذي تعرضه الصفحة والصقه هنا.",
        step2Device: "أدخل هذا الرمز في تلك الصفحة.",
        waitingPage: "في انتظار أن تُنهي الخطوة على الصفحة.",
        codeLabel: "الرمز",
        footer: "يذهب الرمز مباشرة إلى Antigravity على مكتبك السحابي. نحن لا نحفظه.",
        notSent: "لم يصل الرمز إلى مكتبك السحابي. اضغط متابعة لإرساله مرة أخرى.",
        done: "سُجّل الدخول إلى Antigravity على مكتبك السحابي. يمكن للوكلاء البدء هنا الآن.",
        failed: "لم ينجح هذا الرمز أو انتهت مدته. ابدأ من جديد للحصول على رمز جديد.",
        expired: "انتهت مدة الرمز. ابدأ من جديد للحصول على رمز جديد.",
        method: {
          google: "حساب Google",
          cloud: "مشروع Google Cloud",
          text: "يسألك Antigravity عن طريقة تسجيل الدخول. اختر حساب Google الخاص بك، أو مشروع Google Cloud الذي يستخدمه عملك. تعرض الطرفية قائمة Antigravity نفسها."
        },
        terms: {
          intro: "يطلب منك Antigravity قراءة شروطه قبل أن يبدأ. النص أدناه هو نصه هو.",
          textLabel: "شروط Antigravity",
          link: {
            terms: "بنود الخدمة",
            privacy: "سياسة الخصوصية",
            cloudTerms: "بنود Google Cloud"
          },
          boxNote: "اختياري. اتركه دون تحديد لتقول لا.",
          footer: "يذهب اختيارك مباشرة إلى Antigravity. لا نحدد المربع نيابة عنك أبدًا.",
          notSent: "لم يصل اختيارك إلى Antigravity. اضغط متابعة لإرساله مرة أخرى.",
          finishing: "يكمل Antigravity إعداده"
        }
      },
      grok: {
        introShort: "سجّل الدخول باشتراكك الخاص في Grok.",
        intro: "سجّل الدخول باشتراكك الخاص في Grok.",
        step1Address: "افتح هذا العنوان في متصفحك وسجّل الدخول.",
        step2Paste: "انسخ الرمز الذي تعرضه الصفحة والصقه هنا.",
        step2Device: "أدخل هذا الرمز في تلك الصفحة.",
        waitingPage: "في انتظار أن تُنهي الخطوة على الصفحة.",
        codeLabel: "الرمز",
        footer: "يذهب الرمز مباشرة إلى Grok على مكتبك السحابي. نحن لا نحفظه.",
        notSent: "لم يصل الرمز إلى مكتبك السحابي. اضغط متابعة لإرساله مرة أخرى.",
        done: "سُجّل الدخول إلى Grok على مكتبك السحابي. يمكن للوكلاء البدء هنا الآن.",
        failed: "لم ينجح هذا الرمز أو انتهت مدته. ابدأ من جديد للحصول على رمز جديد.",
        expired: "انتهت مدة الرمز. ابدأ من جديد للحصول على رمز جديد."
      },
      opencode: {
        introShort: "سجّل الدخول إلى المزود الذي تستخدمه مع OpenCode.",
        intro: "سجّل الدخول إلى المزود الذي تستخدمه مع OpenCode.",
        step1Address: "افتح هذا العنوان في متصفحك وسجّل الدخول.",
        step2Paste: "انسخ الرمز الذي تعرضه الصفحة والصقه هنا.",
        step2Device: "أدخل هذا الرمز في تلك الصفحة.",
        waitingPage: "في انتظار أن تُنهي الخطوة على الصفحة.",
        codeLabel: "الرمز",
        footer: "يذهب الرمز مباشرة إلى OpenCode على مكتبك السحابي. نحن لا نحفظه.",
        notSent: "لم يصل الرمز إلى مكتبك السحابي. اضغط متابعة لإرساله مرة أخرى.",
        done: "سُجّل الدخول إلى OpenCode على مكتبك السحابي. يمكن للوكلاء البدء هنا الآن.",
        failed: "لم ينجح هذا الرمز أو انتهت مدته. ابدأ من جديد للحصول على رمز جديد.",
        expired: "انتهت مدة الرمز. ابدأ من جديد للحصول على رمز جديد."
      },
      code: {
        placeholder: "الصق الرمز",
        waiting: "في انتظار الرمز.",
        noHash: "انسخ الرمز كاملاً. يحتوي على علامة # في وسطه.",
        checking: "جارٍ التحقق من الرمز."
      },
      done: {
        word: "تم تسجيل الدخول"
      },
      failed: {
        word: "لم يتم تسجيل الدخول"
      },
      fallback: {
        textAddress: "تعذّر على Munder Difflin قراءة عنوان تسجيل الدخول. إن عرضت الطرفية أدناه عنوانًا، فهو يبدأ بـ https: انسخه كله وافتحه في متصفحك. وإن لم تعرض أي عنوان، فاضغط ابدأ مرة أخرى.",
        textSetup: "يسأل Antigravity عن شيء آخر أثناء إعداده. أجب عنه في الطرفية أدناه.",
        textSetAside: "لا يعرض Munder Difflin العنوان الذي أعطاه تسجيل الدخول هذا، لأنه ليس عنوانًا يستطيع التحقق منه. لا تُكمل في الطرفية أدناه إلا إذا كنت تعرف إلى أين يذهب ذلك العنوان.",
        word: "أكمل في الطرفية",
        text: "تعذّر علينا قراءة عنوان صفحة تسجيل الدخول. أكمل في الطرفية أدناه.",
        notOpened: "لم يفتح Munder Difflin صفحة تسجيل الدخول هذه لك. أكمل في الطرفية أدناه."
      },
      terminal: {
        footer: "هذا تسجيل الدخول الخاص بـ {{engine}} نفسه. ما تكتبه يذهب إليه مباشرة.",
        label: "الطرفية"
      },
      dropped: {
        word: "انقطع الاتصال",
        text: "انقطع الاتصال بمكتبك السحابي. ابدأ من جديد."
      },
      offline: {
        word: "غير متصل",
        text: "هذا الحاسوب غير متصل بالإنترنت. سجّل الدخول عندما تعود إلى الاتصال."
      },
      asleep: {
        word: "نائم",
        text: "مكتبك السحابي نائم. تسجيل الدخول يوقظه."
      },
      secret: {
        show: "إظهار",
        hide: "إخفاء"
      },
      again: {
        signOut: "لتسجيل الخروج، انتقل إلى الإعدادات، المكتب السحابي.",
        button: "سجّل الدخول مجدداً"
      },
      engines: {
        forNowList: "يعمل {{office}} مع {{engines}} في الوقت الحالي، والمزيد قادم.",
        forNow: "يعمل {{office}} مع Claude Code وCodex حاليًا، والمزيد قادم."
      },
      address: {
        label: "عنوان تسجيل الدخول",
        open: "فتح في المتصفح"
      },
      open: {
        refused: {
          word: "لم تُفتح",
          text: "لم يفتح Munder Difflin هذه الصفحة. انسخ العنوان وافتحه في متصفحك."
        }
      },
      unknownSite: {
        word: "تحقّق من هذا العنوان",
        text: "لا يعرف Munder Difflin الموقع الذي يذهب إليه هذا العنوان، وهو {{host}}، لذا لا يفتحه لك. إن كنت تعرف الموقع، فانسخ العنوان وافتحه في متصفحك.",
        step1: "انسخ هذا العنوان وافتحه في متصفحك."
      },
      button: {
        signIn: "سجّل الدخول",
        open: "افتح صفحة تسجيل الدخول",
        openAgain: "افتحها مجدداً",
        "continue": "متابعة",
        checking: "جارٍ التحقق",
        done: "تم",
        startAgain: "ابدأ من جديد",
        terminal: "افتح الطرفية",
        back: "العودة إلى اللوحة",
        wake: "أيقظه وسجّل الدخول",
        notNow: "ليس الآن",
        close: "إغلاق",
        copy: "نسخ",
        copied: "تم النسخ"
      }
    }
  },
  sandbox: {
    guide: {
      title: "أُعدّ مكتبك المعزول",
      sub: {
        one: "بقي شيء واحد لتفعله",
        none: "لم يبقَ شيء لتفعله",
        noCount: "ما بقي لتفعله"
      },
      engines: {
        notKnown: "لم يُخبر {{office}} بعد إن كان الدخول إلى هذه مسجّلًا. يكتمل هذا من تلقاء نفسه.",
        notKnownOne: "لم يُخبر {{office}} بعد إن كان الدخول إلى {{engine}} مسجّلًا. يكتمل هذا من تلقاء نفسه."
      },
      step: {
        signIn: "سجّل الدخول إلى Claude Code أو Codex"
      },
      oneIsEnough: "يكفي واحد منهما للمتابعة. سجّل الدخول إلى الآخر حين تريد وكلاء يستخدمونه.",
      first: {
        title: "يبدأ {{name}} من تلقاء نفسه",
        waits: "{{name}}، أول وكيل في هذا المكتب، يعمل على {{engine}}. يبدأ من تلقاء نفسه حين يُسجَّل الدخول إلى {{engine}}.",
        starting: "سُجّل الدخول إلى {{engine}}. {{name}} يبدأ الآن.",
        signedIn: "سُجّل الدخول إلى {{engine}}. إن لم يبدأ {{name}} من تلقاء نفسه، فشغّله من قائمة الوكلاء.",
        running: "{{name}} يعمل. افتحه من قائمة الوكلاء.",
        notRunning: {
          title: "{{name}} لا يعمل",
          text: "صفه في قائمة الوكلاء يذكر السبب."
        },
        autoAnyEngine: "{{name}}، أول وكيل في هذا المكتب، يبدأ من تلقاء نفسه حين يُسجَّل الدخول إلى محرّكه.",
        otherEngine: "يعمل {{name}} على {{engine}}، ولم يُسجَّل الدخول إليه هنا. سجّل الدخول إلى {{engine}} فيبدأ {{name}}. الوكلاء الذين يعملون على {{other}} يمكنهم البدء الآن."
      },
      chip: {
        done: "تم",
        needsYou: "بحاجة إليك",
        optional: "اختياري",
        signedIn: "تم تسجيل الدخول",
        notSignedIn: "لم يتم تسجيل الدخول",
        waitsFor: "ينتظر {{engine}}",
        starting: "يبدأ",
        running: "يعمل"
      },
      close: "إغلاق"
    },
    menu: {
      setup: "إعداد مكتب معزول"
    },
    rail: {
      chip: {
        awake: "يعمل",
        stopped: "متوقف",
        starting: "يبدأ",
        notStarted: "لم يبدأ",
        setup: "الإعداد لم يكتمل",
        notConnected: "غير متصل"
      },
      stopped: "لا يعمل. ملفاته وذاكرته ومفاتيحه محفوظة. الوكلاء الذين كانوا يعملون أُوقفوا.",
      ended: "توقف المكتب المعزول من تلقاء نفسه. وكلاؤه متوقفون. ملفاته وذاكرته ومفاتيحه محفوظة.",
      start: "تشغيل",
      stop: "إيقاف المكتب",
      starting: "جارٍ تشغيل مكتبك المعزول.",
      failed: {
        word: "تعذّر التشغيل.",
        button: "حاول مجددًا",
        line: "لم يتغير شيء في مكتبك المعزول."
      },
      setup: {
        word: "لم يكتمل.",
        button: "إكمال الإعداد",
        line: "توقف الإعداد قبل أن ينتهي."
      }
    },
    stop: {
      ask: {
        title: "هل تريد إيقاف المكتب؟",
        one: "وكيل واحد يعمل وسيُوقف.",
        many: "{{n}} من الوكلاء يعملون وسيُوقفون.",
        more: "لا يعودون إلى العمل من تلقاء أنفسهم. الملفات والذاكرة والمفاتيح محفوظة.",
        cancel: "إلغاء",
        confirm: "إيقاف المكتب",
        notConnected: "إيقافه ينهي ما يفعله وكلاؤه الآن. هذا الإصدار من Munder Difflin لا يشغّله من جديد."
      }
    },
    setup: {
      title: "إعداد مكتبك المعزول",
      steps: {
        setup: "الإعداد",
        signin: "تسجيل الدخول",
        move: "نقل {{name}}"
      },
      what: "المكتب المعزول مكتب ثانٍ على هذا الحاسوب، داخل حاسوب Linux صغير خاص به. له منسّقه الخاص ووكلاؤه ومهامه ومفاتيحه. لا يستطيع رؤية ملفاتك.",
      fact: {
        mac: {
          password: "يطلب كلمة مرور حاسوب Mac مرة واحدة، لتثبيت أداة الحاويات من Apple.",
          memory: "تستخدم حتى {{memory}} غيغابايت من الذاكرة أثناء تشغيل وكيل داخل البيئة المعزولة. يمكنك تغيير ذلك من الإعدادات."
        },
        win: {
          wsl: "يفعّل Windows Subsystem for Linux. يحتاج ذلك إلى مسؤول وإلى إعادة تشغيل واحدة.",
          memory: "تستخدم نحو {{memory}} غيغابايت من الذاكرة أثناء تشغيل وكيل داخل البيئة المعزولة. يسألك الإعداد قبل أن يضع حداً."
        },
        download: "ينزّل نحو {{download}} ميغابايت. يستخدم نحو {{disk}} غيغابايت على القرص. تحتاج إلى {{free}} غيغابايت فارغة.",
        downloadPlain: "ينزّل صندوق العزل. تحتاج إلى {{free}} غيغابايت فارغة.",
        time: "يستغرق بضع دقائق على اتصال منزلي.",
        image: "يستخدم ملف صورة المكتب الذي أُعطي لك. لا يُنزَّل شيء.",
        memory: "يستخدم حتى {{n}} غيغابايت من الذاكرة أثناء عمله. يمكنك تغيير ذلك في الإعدادات.",
        keys: "تُدخل مفاتيحه داخله. لا يُنسخ شيء من هذا الحاسوب.",
        clone: "يعمل الوكيل هناك على نسخته الخاصة من المشروع، مستنسخة من git. تصل تغييراته إلى مجلدك حين يدفعها وتسحبها أنت.",
        disk: "المكتب كله يعيش على قرص واحد على هذا الحاسوب: ذاكرة وكلائه، ومهامه، ومفاتيحه، ونسخه من مشاريعك. إزالة المكتب المعزول تحذف كل ذلك. العمل الذي دُفع يبقى في مستودع git البعيد.",
        autoMode: "الوكلاء في هذا المكتب يتصرفون من دون أن يسألوك أولًا: يمكنهم استخدام المفاتيح التي تُدخلها هناك والدفع إلى مستودع git البعيد، ولا يمكنك إيقاف ذلك من التطبيق بعد."
      },
      engine: {
        title: "اختر ما يعمل عليه منسّقه",
        text: "يعمل {{mainOffice}} على {{otherEngine}}. يعمل {{office}} مع Claude Code وCodex حاليًا، والمزيد قادم. اختر أحدهما لمنسّقه، وهو أول وكيل في هذا المكتب.",
        textCustom: "يعمل {{mainOffice}} على أمر مخصص. يعمل {{office}} مع Claude Code وCodex حاليًا، والمزيد قادم. اختر أحدهما لمنسّقه، وهو أول وكيل في هذا المكتب.",
        choose: "اختر",
        chosen: "تم الاختيار",
        once: "يُضبط هذا مرة واحدة. يمكنك تغيير اختيارك حتى تضغط إعداد.",
        onceNoSpace: "يُضبط هذا مرة واحدة. يمكنك تغيير اختيارك حتى يبدأ الإعداد.",
        footNone: "اختر Claude Code أو Codex أولًا."
      },
      foot: {
        intro: "لن يُثبَّت أي شيء حتى تضغط على الإعداد.",
        download: "يمكنك إغلاق هذه النافذة. التنزيل مستمر.",
        paused: "يمكنك إغلاق هذه النافذة. لن يضيع شيء.",
        finishing: "أوشك على الانتهاء."
      },
      checkAgainNoAnswer: "لم يُجب {{office}} عن التحقق. ما زال هذا يكتمل من تلقاء نفسه.",
      button: {
        setUp: "إعداد",
        notNow: "ليس الآن",
        cancel: "إلغاء",
        hide: "إخفاء",
        tryNow: "حاول الآن",
        tryAgain: "حاول مرة أخرى",
        close: "إغلاق",
        details: "التفاصيل",
        ok: "موافق",
        checkAgain: "تحقق مرة أخرى",
        next: "التالي: تسجيل الدخول",
        restartNow: "أعد التشغيل الآن",
        later: "لاحقاً",
        addLines: "أضف السطرين",
        leave: "اتركه كما هو",
        help: "كيفية تفعيلها",
        cloud: "عرض المكتب السحابي",
        signIn: "تسجيل الدخول"
      },
      wait: {
        mac: "في انتظار كلمة مرورك في نافذة macOS.",
        win: "في انتظار موافقتك في نافذة Windows."
      },
      item: {
        mac: {
          tool: "تثبيت أداة الحاويات من Apple"
        },
        win: {
          wsl: "تفعيل Windows Subsystem for Linux"
        },
        download: "تنزيل البيئة المعزولة",
        check: "التحقق من التنزيل",
        disk: "إنشاء قرص المكتب",
        image: "تحميل صورة المكتب",
        start: "تشغيل المكتب"
      },
      chip: {
        failed: "فشل",
        paused: "متوقف مؤقتاً",
        restart: "يلزم إعادة التشغيل"
      },
      download: {
        progress: "{{done}} من {{total}} ميغابايت",
        left: "بقي نحو {{n}} دقائق",
        leftOne: "بقيت نحو دقيقة واحدة"
      },
      hidden: "إعداد البيئة المعزولة · {{percent}}%",
      hiddenTip: "إظهار إعداد البيئة المعزولة",
      paused: {
        word: "متوقف مؤقتاً.",
        text: "سيستمر عندما تعود إلى الاتصال بالإنترنت."
      },
      done: {
        word: "مكتبك المعزول جاهز.",
        text: "إنه في الشريط الجانبي. الخطوة التالية: سجّل الدخول إلى Claude Code أو Codex داخله، ليعمل وكلاؤه."
      },
      error: {
        stays: "يبقى {{name}} على الحاسوب المحمول. يمكنك المحاولة مرة أخرى هنا أو لاحقاً من الإعدادات، البيئة المعزولة.",
        cancelled: "أُلغي التثبيت.",
        disk: {
          title: "لا توجد مساحة فارغة كافية.",
          body: "تحتاج إلى {{free}} غيغابايت فارغة. في حاسوب Mac هذا {{has}} غيغابايت. أفرغ بعض المساحة ثم تحقق مرة أخرى.",
          bodyWin: "تحتاج إلى {{free}} غيغابايت فارغة. في هذا الحاسوب {{has}} غيغابايت. أفرغ بعض المساحة ثم تحقق مرة أخرى.",
          bodyPlain: "تحتاج إلى {{free}} غيغابايت فارغة. أفرغ بعض المساحة ثم تحقق مرة أخرى.",
          foot: "لم يُثبَّت أي شيء."
        },
        checksum: "التنزيل تالف. حاول مرة أخرى لتنزيله من جديد.",
        notStarted: "ثُبّتت أداة الحاويات من Apple لكنها لم تبدأ العمل.",
        virtualization: {
          word: "المحاكاة الافتراضية معطّلة في البرنامج الثابت لهذا الحاسوب.",
          text: "فعّلها ثم حاول مرة أخرى. يبقى {{name}} على الحاسوب المحمول. يمكنك المحاولة مرة أخرى هنا أو لاحقاً من الإعدادات، البيئة المعزولة."
        },
        admin: "يحتاج الإعداد إلى حساب مسؤول على هذا الحاسوب.",
        other: "لم يكتمل الإعداد.",
        busy: "مكتب آخر يُعدّ هذه البيئة الآن. حاول مرة أخرى بعد قليل."
      },
      win: {
        restart: {
          word: "أعد تشغيل Windows لإكمال الإعداد.",
          text: "يستمر الإعداد من تلقاء نفسه عند فتح Munder Difflin في المرة القادمة."
        },
        memory: {
          title: "هل تريد تحديد ذاكرة البيئة المعزولة عند {{memory}} غيغابايت؟",
          body: "يحفظ Windows هذا الحد في ملف واحد، .wslconfig، مشترك مع أي نظام Linux آخر تشغّله. هذا الحد ينطبق عليها أيضاً. سنضيف هذين السطرين:",
          leave: "إذا تركته، يقرر Windows مقدار الذاكرة التي يمكن للبيئة المعزولة استخدامها."
        }
      },
      unsupported: {
        title: "غير مدعوم على حاسوب Mac هذا",
        body: "يحتاج المكتب المعزول إلى جهاز Mac بشريحة Apple silicon ونظام macOS 26 أو أحدث. لم يتغير شيء.",
        update: "حدّث macOS لاستخدامها.",
        cloud: "يمكنك تشغيل الوكلاء في مكتب سحابي بدلًا من ذلك."
      },
      folder: {
        label: "مجلد المشاريع",
        change: "تغيير",
        choose: "اختيار",
        none: "لم يُختر مجلد بعد",
        sees: "ترى البيئة المعزولة هذا المجلد والمجلد الخاص بكل وكيل يعمل داخلها. لا شيء آخر على هذا الحاسوب.",
        chip: "غير مسموح",
        foot: {
          none: "اختر مجلد مشاريع للمتابعة.",
          bad: "اختر مجلداً آخر للمتابعة."
        },
        bad: {
          home: "المجلد الرئيسي يحتوي على كل ما لديك. اختر مجلداً بداخله.",
          outside: "هذا المجلد خارج مجلدك الرئيسي. اختر مجلداً بداخله.",
          hidden: "لا يمكن استخدام المجلدات المخفية ولا مجلد Library. اختر مجلداً آخر.",
          office: "هذا المجلد يحتوي على ملفات مكتبك نفسه. اختر مجلداً لا يضم إلا مشاريعك.",
          other: "لا يمكن استخدام هذا المجلد. اختر مجلداً آخر."
        }
      },
      image: {
        waiting: {
          word: "صورة المكتب ليست على هذا الحاسوب بعد.",
          text: "اختر الملف الذي أُعطي لك."
        },
        choose: "اختيار الملف",
        chooseAnother: "اختيار ملف آخر",
        loading: "جارٍ تحميل صورة المكتب. قد يستغرق هذا بعض الوقت.",
        missing: "ذلك الملف لا يحتوي على صورة المكتب.",
        diskFull: "قرص جهاز Mac هذا ممتلئ، لذا تعذّر تحميل صورة المكتب.",
        diskFullText: "أفرغ بعض المساحة، ثم حاول مجددًا.",
        refused: "تعذّر استخدام ذلك الملف.",
        refusedText: "لم يتغير شيء. اختر الملف الذي أُعطي لك.",
        progress: {
          check: "جارٍ فحص الملف: {{done}} من {{total}} غيغابايت",
          load: "جارٍ تحميل الصورة: {{done}} من {{total}} غيغابايت",
          finishing: "جارٍ إنهاء التحميل",
          left: "الوقت المتبقي نحو {{minutes}} د",
          leftUnderMinute: "أقل من دقيقة متبقية",
          quiet: "لم يتقدّم شيء منذ {{minutes}} د. إذا لم يتقدّم شيء لمدة {{limit}} د، يتوقف التحميل."
        },
        stalled: "توقّف تحميل صورة المكتب.",
        stalledText: "لم يحرز التحميل أي تقدّم لعدة دقائق، لذا أُنهي. هذا لا يعني أن الملف تالف. حاول مجددًا بالملف نفسه، وأغلق الأعمال الأخرى على جهاز Mac هذا إذا توقّف مرة أخرى."
      },
      failedRest: "لم يتغير شيء خارج المكتب المعزول. يمكنك المحاولة مجددًا هنا أو لاحقًا من الشريط الجانبي.",
      imageRefused: {
        word: {
          notUsed: "لم يُستخدم.",
          notChecked: "لم يُتحقَّق منه.",
          notStarted: "لم يبدأ."
        },
        setup: {
          file: "هذا الملف ليس صورة المكتب الخاصة بهذا الإصدار من Munder Difflin، لذا لم يُستخدم. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          loaded: "صورة المكتب التي حُمّلت ليست الصورة الخاصة بهذا الإصدار من Munder Difflin، لذا لم تُستخدم. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          notChecked: "تعذّر التحقق من صورة المكتب، لذا توقف الإعداد عند هذه الخطوة. حاول مجددًا، أو اختر الملف الذي أُعطي لك لهذا الإصدار.",
          cannotCheck: "تعذّر التحقق من صورة المكتب، لذا توقف الإعداد عند هذه الخطوة. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          otherVersion: "صورة المكتب هذه خاصة بإصدار آخر من Munder Difflin، لذا لم تُستخدم. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          twoImages: "تحتفظ أداة الحاويات من Apple بصورتين للمكتب تحت اسم واحد، وهما غير متطابقتين، لذا توقف الإعداد عند هذه الخطوة.",
          unknown: "لم يقبل Munder Difflin صورة المكتب، لذا توقف الإعداد عند هذه الخطوة. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          officeNewer: "نقل إصدار أحدث من Munder Difflin مكتبك المعزول إلى صورة المكتب الخاصة به، لذا لم يُستخدم هذا الملف. افتح ذلك الإصدار الأحدث لتستخدم مكتبك المعزول."
        },
        start: {
          notThisVersion: "صورة المكتب على جهاز Mac هذا لا تطابق الصورة الخاصة بهذا الإصدار من Munder Difflin، لذا لم يُشغَّل مكتبك المعزول. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          tool: "تعذّر سؤال أداة الحاويات من Apple عن صورة المكتب، لذا لم يُشغَّل مكتبك المعزول.",
          cannotCheck: "تعذّر التحقق من صورة المكتب على جهاز Mac هذا، لذا لم يُشغَّل مكتبك المعزول. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          unknown: "لا يعرف هذا الإصدار من Munder Difflin صورة المكتب الموجودة على جهاز Mac هذا، لذا لم يُشغَّل مكتبك المعزول. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          otherVersion: "أُعدّ مكتبك المعزول بإصدار آخر من Munder Difflin، ولا يستطيع هذا الإصدار الاتصال به. اختر الملف الذي أُعطي لك لهذا الإصدار.",
          twoImages: "تحتفظ أداة الحاويات من Apple بصورتين للمكتب تحت اسم واحد، وهما غير متطابقتين، لذا لم يُشغَّل مكتبك المعزول.",
          officeNewer: "نقل إصدار أحدث من Munder Difflin مكتبك المعزول إلى صورة المكتب الخاصة به، لذا لم يشغّله هذا الإصدار. افتح ذلك الإصدار الأحدث لتشغّل مكتبك المعزول.",
          moved: "نُقل مكتبك المعزول إلى صورة مكتب أخرى بينما كان هذا التشغيل ينتظر، لذا لم يُشغَّل. شغّله مرة أخرى."
        },
        join: {
          running: "مكتبك المعزول يعمل، ولم يتصل به Munder Difflin",
          notAccepted: "{{running}}: صورة المكتب التي يعمل عليها لم تُقبل لهذا الإصدار من Munder Difflin. إيقافه ينهي ما يفعله وكلاؤه الآن. أوقف المكتب للمتابعة.",
          tool: "{{running}}: تعذّر سؤال أداة الحاويات من Apple عن صورة مكتبه. إيقافه ينهي ما يفعله وكلاؤه الآن. حاول مجددًا، أو أوقف المكتب.",
          gone: "{{running}}: لم تعد أداة الحاويات من Apple تُدرج صورة مكتبه. إيقافه ينهي ما يفعله وكلاؤه الآن. أوقف المكتب، ثم اختر الملف الذي أُعطي لك لهذا الإصدار.",
          officeNewer: "مكتبك المعزول يعمل، ولم يتصل به هذا الإصدار من Munder Difflin: نقل إصدار أحدث المكتب إلى صورة المكتب الخاصة به. افتح ذلك الإصدار الأحدث لتستخدم مكتبك المعزول."
        }
      },
      startFailed: {
        word: "أُعدّ مكتبك المعزول لكن تعذّر تشغيله."
      },
      start: {
        reason: {
          lowMemory: "الذاكرة الفارغة في جهاز Mac هذا أقل من أن تكفي لتشغيله. أغلق بعض التطبيقات وحاول مجددًا.",
          disk: "القرص ممتلئ. أفرغ بعض المساحة وحاول مجددًا.",
          image: "صورة المكتب ليست على هذا الحاسوب. أكمل الإعداد لتحميلها مرة أخرى.",
          tool: "تعذّر تشغيل أداة الحاويات من Apple.",
          port: "شيء آخر على هذا الحاسوب يستخدم المنفذ الذي يحتاجه المكتب.",
          busy: "شيء آخر يستخدم المكتب المعزول: نسخة أخرى من Munder Difflin، أو خطوة ما زالت جارية. إن استمر ذلك، فأوقف المكتب المعزول ثم شغّله من جديد.",
          connectRefused: "بدأ المكتب ولم يسمح للتطبيق بالدخول.",
          stopFailed: "تعذّر إيقاف المكتب. ما زال يعمل.",
          unknown: "لم يبدأ مكتبك المعزول."
        },
        keysUnreadable: "تتعذّر الآن قراءة المفاتيح التي يحتفظ بها مكتبك المعزول على جهاز Mac هذا. لم يُستبدل شيء. حاول مجددًا لاحقًا."
      },
      strip: {
        label: "جارٍ إعداد مكتبك المعزول",
        step: "الخطوة {{n}} من 4",
        tip: "عرض الإعداد"
      }
    },
    move: {
      "in": {
        title: "نقل {{name}} إلى البيئة المعزولة على الحاسوب المحمول",
        body: "يعيد {{name}} التشغيل داخل البيئة المعزولة ويحتفظ بمحادثته. إذا كان {{name}} يعمل، فسيُنهي دوره أولاً.",
        changes: "يرى {{name}} مجلد مشروعه ومجلد الوكيل الخاص به فقط. لا يستطيع رؤية بقية هذا الحاسوب.",
        folder: "المجلد الذي يستطيع {{name}} استخدامه",
        change: "تغيير",
        skills: {
          title: "{{count}} من مهارات {{name}} تستخدم أدوات على هذا الحاسوب.",
          titleOne: "مهارة واحدة من مهارات {{name}} تستخدم أدوات على هذا الحاسوب.",
          body: "البيئة المعزولة لا تستطيع رؤيتها.",
          item: "{{skill}} تستخدم {{tool}}",
          end: "ستفشل إلى أن تثبّت هذه الأدوات داخل البيئة المعزولة."
        },
        chrome: {
          title: "لا يوجد Claude in Chrome.",
          body: "الوكلاء في البيئة المعزولة لا يستطيعون استخدام Claude in Chrome. يتصفحون الويب العام بالمتصفح المدمج.",
          accounts: "لا يستطيع الوكلاء تسجيل الدخول إلى المواقع باسمك. اربط حساباً بدلاً من ذلك.",
          button: "الاتصالات",
          quiet: "الوكلاء في البيئة المعزولة لا يستطيعون استخدام Claude in Chrome."
        }
      },
      back: {
        title: "إعادة {{name}} إلى الحاسوب المحمول",
        body: "يعيد {{name}} التشغيل على الحاسوب المحمول ويحتفظ بمحادثته. إذا كان {{name}} يعمل، فسيُنهي دوره أولاً.",
        changes: "يستطيع {{name}} رؤية هذا الحاسوب من جديد، كما كان من قبل."
      },
      button: {
        move: "نقل",
        cancel: "إلغاء"
      },
      restart: {
        title: "أعد تشغيل البيئة المعزولة لإضافة هذا المجلد.",
        body: "إنه خارج مجلد مشاريعك، {{folder}}.",
        others: "{{names}} موجودون في البيئة المعزولة الآن. سيُنهون دورهم، ثم يعيدون التشغيل معها ويحتفظون بمحادثاتهم.",
        othersOne: "{{name}} موجود في البيئة المعزولة الآن. سيُنهي دوره، ثم يعيد التشغيل معها ويحتفظ بمحادثته.",
        go: "أعد التشغيل وانقل"
      }
    },
    folders: {
      section: "المجلدات التي تراها البيئة المعزولة",
      projects: "مجلد المشاريع. الوكلاء الذين لديهم مشروع بداخله ينتقلون دون إعادة تشغيل.",
      agent: "مجلد الوكيل الخاص بـ {{name}}. يبقى مشتركاً ما دام {{name}} في البيئة المعزولة.",
      always: "دائماً",
      usedBy: "يستخدمه {{names}}",
      unused: "لا يستخدمه أي وكيل",
      inUse: "يستخدمه {{names}}. انقلهم إلى الحاسوب المحمول أولاً.",
      outside: "خارج مجلد المشاريع. يستخدمه {{names}}.",
      never: "مجلدك الرئيسي لا يُشارَك كاملاً أبداً.",
      refused: "لم تتم المشاركة.",
      missing: "غير موجود على هذا الحاسوب. لا يستطيع {{names}} البدء في البيئة المعزولة.",
      missingUnused: "غير موجود على هذا الحاسوب.",
      missingChip: "مفقود",
      change: "تغيير",
      removed: "لم تعد البيئة المعزولة ترى {{path}}.",
      button: {
        allow: "السماح بمجلد",
        remove: "إزالة الوصول",
        chooseAgain: "اختر من جديد",
        cancel: "إلغاء"
      },
      remove: {
        title: "هل تريد إزالة الوصول إلى {{path}}؟",
        body: "لن ترى البيئة المعزولة هذا المجلد بعد الآن. المجلد نفسه لن يُمَس."
      },
      restart: {
        title: "هل تريد إعادة تشغيل البيئة المعزولة لاستخدام {{folder}}؟",
        body: "سيُنهي {{names}} دورهم، ثم يعيدون التشغيل معها ويحتفظون بمحادثاتهم.",
        bodyOne: "سيُنهي {{name}} دوره، ثم يعيد التشغيل معها ويحتفظ بمحادثته.",
        left: "مشروع {{name}} ليس داخل {{folder}}، لذلك يُدرج مجلده منفرداً.",
        go: "أعد تشغيل البيئة المعزولة"
      }
    }
  },
  room: {
    tabsLabel: "عروض الوكيل",
    tabs: {
      inbox: "الوارد",
      tasks: "المهام",
      terminal: "الطرفية",
      history: "السجل"
    },
    stop: "إيقاف",
    stopTitle: "إيقاف {{name}}؟",
    stopBody: "تنتهي الجلسة الآن ويغادر الوكيل الشبكة. تبقى ملاحظاته وفرعه على القرص. يُحتفَظ بمجلد العمل إذا كانت فيه تغييرات غير مُثبَّتة.",
    stopped: "توقف {{name}}.",
    ide: "IDE",
    noSession: "لا توجد جلسة تعمل لدى {{name}}. ابدأ واحدة من محرر المحرك.",
    theOrchestrator: "المنسّق",
    pauseTools: "إيقاف الأدوات مؤقتًا",
    resumeTools: "استئناف الأدوات",
    pauseTitle: "ينهي الوكيل النداء الحالي ثم ينتظر حتى تستأنف.",
    pausedToast: "أُوقفت الأدوات مؤقتًا. ينهي {{name}} النداء الحالي ثم ينتظر.",
    resumedToast: "استُؤنفت الأدوات لدى {{name}}.",
    stopAfter: "توقف بعد هذه الخطوة",
    stopAfterTitle: "أنهِ الخطوة الحالية ثم توقف.",
    stopAfterToast: "يتوقف {{name}} بعد هذه الخطوة.",
    oneOnOne: "1:1",
    oneOnOneTitle: "{{name}} لك وحدك. يحتفظ {{god}} بالرسائل حتى تُفرج عنه.",
    heldToast: "وضع 1:1 مفعّل. لا يسلّم {{god}} شيئًا إلى {{name}} ما دمت تحتفظ به.",
    releasedToast: "أُلغي وضع 1:1.",
    holdFailed: "تعذّر تغيير الاحتفاظ.",
    queued: "في الانتظار",
    queuedChip: "في الانتظار · يُرسل عند الخمول",
    queueNote: "يُرسل واحدة تلو الأخرى عندما يكون {{name}} خاملًا",
    queueNoteQuestion: "يُرسل عندما تجيب عن سؤال {{name}}",
    queueNoteAsleep: "يُرسل عندما يستيقظ مكتبك السحابي",
    sendNow: "أرسل الآن",
    sendNowTitle: "ينتقل إلى المقدمة ويرفع الإيقاف. يُكتب فور خمول {{name}}. التوجيه يصل خلال الدور الجاري.",
    sendNowIdle: "يُرسل إلى {{name}} الآن.",
    sendNowBusy: "{{name}} في منتصف الدور. تُرسل هذه أولًا فور انتهاء الدور. التوجيه يصل خلال الدور الجاري.",
    sendNowNext: "التالية، عند الخمول",
    sendNowCli: "أُرسلت إلى طرفية {{name}}. تعمل فور انتهاء الدور الحالي.",
    sendNowCliTitle: "يكتب هذه الرسالة في طرفية {{name}} الآن، قبل بقية قائمة الانتظار. إن كان هناك دور قيد التشغيل، تحتفظ بها الطرفية وتشغّلها بعده.",
    sendNowSending: "قيد الإرسال الآن",
    remove: "أزل من قائمة الانتظار",
    delivered: "سُلّمت",
    placeholder: "راسل {{name}}. Enter للإرسال، Shift Enter لسطر جديد.",
    steerPlaceholder: "وجّه {{name}}. يصل في الدور التالي.",
    modeLabel: "كيف تصل الرسالة إلى الوكيل",
    send: "أرسل",
    steer: "وجّه",
    steered: "وُجّه {{name}}.",
    steerFailed: "تعذّر التوجيه. هل الجلسة تعمل؟",
    hintIdle: "يُسلّم عند الخمول",
    hintQueued: "{{n}} في الانتظار",
    hintSteer: "يصل في الدور التالي",
    emptyInbox: "لا شيء بعد. الرسائل من {{name}} وإليه وأسئلته وتقدّمه تظهر هنا.",
    noTranscript: "لا يحتفظ هذا المحرك بسجل يستطيع التطبيق قراءته، لذلك لا تظهر هنا إجابات {{name}} المكتوبة. ستجدها في تبويب الطرفية.",
    sys: {
      tool: "أداة",
      idle: "في انتظار العمل",
      notice: "طلب منك شيئًا",
      compactStart: "يضغط السياق",
      compactDone: "ضُغط السياق",
      session: "بدأت الجلسة",
      message: "أُرسل: {{subject}}",
      messageNoSubject: "أرسل رسالة",
      toolOnce: "استُخدمت أداة {{tool}}",
      toolRun: "استُخدمت أداة {{tool}} {{count}} مرة"
    },
    act: {
      request: "طلب",
      inform: "إبلاغ",
      propose: "اقتراح",
      query: "سؤال",
      agree: "وافق",
      refuse: "رفض",
      done: "تم",
      note: "ملاحظة"
    },
    spendOfCap: "{{spend}} من سقف {{cap}}",
    sessionLine: "تعمل · أُعيد تشغيلها {{n}} مرات",
    sessionRunning: "تعمل",
    sessionEnded: "انتهت",
    sessionLineOnce: "تعمل · أُعيد تشغيلها مرة واحدة",
    copySession: "انسخ معرّف الجلسة لتقرير خطأ",
    copied: "نُسخ",
    compact: "اضغط السياق",
    compactToast: "يجري ضغط {{name}}. تبقى قائمة المهام وآخر قرار.",
    autosave: "يُحفظ تلقائيًا عند مغادرة الحقل.",
    engineNote: "يسري عند بدء {{name}} في المرة القادمة.",
    fullEditor: "افتح المحرر الكامل",
    folder: "المجلد",
    branch: "الفرع",
    changes: "التغييرات",
    openTerminal: "افتح طرفية هنا",
    terminalFailed: "تعذّر فتح طرفية هناك.",
    openIde: "افتح في IDE",
    archive: "أرشف هذا الوكيل",
    archiveTitle: "أرشفة {{name}}؟",
    archiveBody: "تنتهي الجلسة الآن ويغادر الوكيل الشبكة. تبقى ملاحظاته وفرعه على القرص. ويُحتفظ بمجلد العمل الذي يحتوي على تغييرات غير مُودَعة.",
    archiveConfirm: "أرشف",
    archived: "أُرشف {{name}}.",
    waitingToSend: "{{count}} بانتظار الذهاب إلى {{name}}، تُرسل حالما يتفرّغ",
    sendStatus: {
      queued: "في الانتظار",
      sent: "أُرسلت",
      failed: "لم تُسلَّم",
      dropped: "سحبتها"
    },
    showMore: "عرض {{count}} سطر إضافي",
    showLess: "عرض أقل",
    stopAfterArmed: "سيتوقف بعد هذه الخطوة",
    stopAfterArmedTitle: "تم الضبط. انقر مرة أخرى للإلغاء ليواصل الوكيل عمله.",
    stopAfterCancelToast: "{{name}} يواصل العمل.",
    restartNeeded: "تغيير المزوّد يتطلب إعادة تشغيل.",
    restartNow: "أعد التشغيل الآن",
    restartedToast: "أعيد تشغيل {{name}}.",
    restartedFresh: "أعيد تشغيل {{name}} بجلسة جديدة. تعذر العثور على جلسته الأخيرة.",
    restartFailed: "تعذّرت إعادة تشغيل الجلسة.",
    editAgentConfig: "تحرير إعدادات الوكيل",
    edit: "تحرير",
    editSave: "حفظ",
    editCancel: "إلغاء",
    editAria: "تحرير هذه الرسالة في قائمة الانتظار",
    dropNone: "لم يحمل هذا السحب ملفا يمكن للتطبيق استخدامه. فقاعة لقطة الشاشة في macOS لا تستطيع تسليم الملف: تُحفظ اللقطة على سطح المكتب، فاسحبها من هناك أو أرفقها بزر مشبك الورق.",
    showMoreOne: "عرض سطر إضافي واحد"
  },
  god: {
    office: {
      notReached: "لا يستجيب Cloud Office. هذه آخر إعدادات معروفة له؛ ينتظر أي تغيير حتى يستجيب مجددًا."
    },
    back: "الوكلاء",
    orchestrator: "المنسّق",
    runs: "يوجّه كل رسالة، ويحفظ اللوحة، ويملك الميزانية والقاطع.",
    tabsLabel: "شاشة {{name}}",
    tab: {
      terminal: "الطرفية",
      messages: "الرسائل",
      routing: "التوجيه",
      budget: "الميزانية والقاطع",
      board: "اللوحة",
      config: "الإعدادات"
    },
    ide: "IDE",
    ideTitle: "افتح مساحة العمل في IDE",
    deliveriesOn: "التسليم مفعّل",
    deliveriesPaused: "التسليم متوقف",
    deliveriesOnTitle: "تُكتب الرسائل المنتظرة في الوكلاء عندما يصبحون خاملين. انقر لإيقاف كل الطوابير.",
    deliveriesPausedTitle: "كل الطوابير متوقفة. انقر لاستئناف التسليم.",
    voice: {
      off: "تحدّث",
      connecting: "جارٍ الاتصال",
      listening: "يستمع",
      responding: "يتحدث",
      working: "يعمل",
      noKey: "يحتاج التحدث إلى مفتاح OpenAI API الخاص بك، المستخدم لواجهة الصوت الفوري. انقر لإضافته.",
      keyTitle: "إعداد التحدث",
      keyLead: "التحدث مع {{name}} يعمل عبر واجهة الصوت الفوري من OpenAI. يحتاج إلى مفتاح OpenAI API يبقى على هذا الجهاز، وتحاسبك OpenAI بالدقيقة الصوتية. وهو المفتاح نفسه المدرج ضمن الوكلاء والنماذج.",
      keyCreate: "أنشئ مفتاحًا في",
      keySaved: "تم حفظ المفتاح. التحدث جاهز."
    },
    voiceTitle: {
      off: "تحدّث مع {{name}}: ابدأ جلسة صوتية",
      connecting: "جارٍ الاتصال بـ {{name}}",
      listening: "{{name}} يسمعك. انقر للإيقاف.",
      responding: "{{name}} يتحدث. انقر للإيقاف.",
      working: "{{name}} يشغّل أداة، الميكروفون مكتوم. انقر للإيقاف."
    },
    session: "الجلسة",
    noSession: "لا توجد جلسة حية. {{name}} يبدأ مع التطبيق.",
    terminalElsewhere: "طرفية {{name}} مفتوحة في عرض التركيز.",
    bringBack: "أعدها",
    copySession: "انسخ معرّف الجلسة",
    copied: "تم النسخ",
    copyFailed: "تعذّر النسخ",
    textSmaller: "نص أصغر",
    textLarger: "نص أكبر",
    textReset: "إعادة حجم النص",
    loading: "جارٍ التحميل",
    saved: "تم الحفظ",
    saveFailed: "تعذّر الحفظ",
    act: {
      request: "طلب",
      inform: "إعلام",
      propose: "اقتراح",
      query: "استفسار",
      agree: "موافقة",
      refuse: "رفض",
      done: "منجز",
      note: "ملاحظة"
    },
    messages: {
      empty: "لا رسائل بين الوكلاء بعد."
    },
    routing: {
      title: "سجل التوجيه",
      today: "{{count}} اليوم",
      empty: "لم يُوجَّه شيء بعد."
    },
    budget: {
      title: "الميزانية",
      spent: "المصروف حتى الآن",
      spentHint: "منذ بدء التطبيق، عبر كل الوكلاء. المجموع نفسه الذي يقارنه القاطع بالحد.",
      of: "من {{cap}}",
      noCap: "لا حد محدد",
      none: "لا شيء",
      capUsd: "حد الإنفاق (دولار)",
      capUsdHint: "عبر كل وكيل وعامل مؤقت. الفراغ يعني بلا حد.",
      maxTemps: "أقصى عدد للعمال المؤقتين معًا",
      maxTempsHint: "وكلاء قصيرو الأمد يبدأهم المنسّق لمهمة واحدة.",
      tempsPerAgent: "العمال المؤقتون لكل وكيل",
      tempsPerAgentHint: "عدد العمال المؤقتين الذين يشغّلهم وكيل واحد معًا، من 0 إلى 4. عند 0 لا يستطيع الوكلاء بدء عمال مؤقتين.",
      autoMode: "الوضع التلقائي",
      autoOn: "الوكلاء يتصرفون بأنفسهم ولا يسألون إلا عند التعثر.",
      autoOff: "الوكلاء يسألون قبل كل استدعاء أداة.",
      autoHint: "يسري عند بدء الوكيل التالي."
    },
    breaker: {
      title: "القاطع",
      level: {
        healthy: "سليم",
        steering: "توجيه",
        constrained: "مقيّد",
        stopped: "متوقف"
      },
      disabled: "مغلق",
      off: "القاطع مغلق. لا شيء يوقف وكيلًا خارج السيطرة.",
      lineHealthy: "كل الوكلاء ضمن حدودهم.",
      lineTripped: "انطلق على {{name}}، الحالة الآن {{level}}",
      enabled: "القاطع",
      enabledHint: "يراقب كل وكيل بحثًا عن الحلقات وعواصف الأخطاء والإنفاق الجامح.",
      velocity: "سرعة الرموز",
      velocityNow: "{{now}} في الدقيقة من {{limit}}",
      velocityLimit: "حد سرعة الرموز",
      velocityLimitHint: "رموز الإخراج في الدقيقة عبر الفريق قبل التوجيه.",
      repeated: "حد تكرار الأداة",
      repeatedHint: "الاستدعاء نفسه متتاليًا قبل التوجيه",
      errors: "حد عاصفة الأخطاء",
      errorsHint: "أخطاء متتالية قبل التقييد",
      hardStop: "إيقاف صارم",
      hardStopHint: "يسمح للقاطع بإيقاف الوكيل تمامًا. عند الإغلاق يوجّه ويقيّد فقط.",
      lastAction: "آخر إجراء",
      none: "لا شيء بعد",
      ladder: "سليم، توجيه، مقيّد، متوقف. التوجيه يطلب من الوكيل التلخيص وتغيير النهج. التقييد يقلّص ميزانيته. الإيقاف يوقفه."
    },
    board: {
      title: "اللوحة",
      scribe: "{{name}} هو الكاتب الوحيد",
      empty: "اللوحة فارغة. {{name}} يكتبها عندما يبدأ العمل.",
      copyPath: "انسخ مسار اللوحة",
      propose: "اقترح تغييرًا",
      proposeHint: "يصل إلى {{name}} كاقتراح. {{name}} وحده يعدّل اللوحة.",
      proposePlaceholder: "ما الذي ينبغي تغييره في اللوحة، ولماذا",
      send: "أرسل الاقتراح",
      sent: "أُرسل الاقتراح إلى {{name}}"
    },
    config: {
      title: "المنسّق",
      chordTitle: "يفتح هذه التبويبة ويغلقها",
      name: "الاسم",
      role: "الدور",
      roleHint: "يُحفظ عند مغادرة الحقل. الجلسة التالية تقرؤه.",
      provider: "المزوّد",
      model: "النموذج",
      apply: "طبّق",
      engineHint: "يسري في المرة التالية التي يبدأ فيها {{name}}.",
      mayStart: "يمكنه بدء عمال مؤقتين بنفسه",
      mayStartHint: "العامل المؤقت ينجز مهمة واحدة ثم يُزال. عند الإغلاق أنت وحدك من يبدؤهم.",
      mayAddLasting: "يمكنه إضافة وكلاء دائمين بنفسه",
      mayAddLastingHint: "مُشغّل ما لم تُغلقه. ما دام مغلقًا تنتظر طلباته. كل وكيل يضيفه يُدرج في الوارد.",
      workspace: "مساحة العمل",
      folder: "المجلد",
      home: "موطن مساحة العمل",
      noHome: "غير محدد",
      copyPath: "انسخ المسار",
      runningNow: "يعمل الآن",
      cliDefault: "افتراضي CLI",
      noSessionYet: "لا شيء بعد",
      reach: "الوصول",
      exportTitle: "شاركه كملف",
      exportHint: "احفظ {{name}} كملف وكيل: الدور والمحرك والخوادم والمهارات وما تختاره غير ذلك. يستطيع أي شخص إنشاء وكيل منه.",
      "export": "صدّر الوكيل",
      slack: "Slack",
      slackOn: "متصل، {{channel}}، {{way}}",
      slackOff: "مغلق",
      webhooks: "خطاطيف الويب",
      webhooksCount: "{{count}}، {{on}} مفعّل",
      automations: "الأتمتة",
      team: "الفريق",
      connections: "التكاملات",
      restartCommand: "أمر إعادة التشغيل",
      restartCommandHint: "ما يُنفَّذ عند الضغط على إعادة التشغيل وعند بدء التطبيق. يمكنك تعديله لإضافة خياراتك. اختيار مزوّد أو نموذج يعيد كتابته. تُستأنف المحادثة الأخيرة فوقه عندما يبقى المزوّد كما هو.",
      copyCommand: "نسخ الأمر",
      restart: "إعادة تشغيل {{name}}",
      restarting: "جارٍ إعادة التشغيل…",
      restartHint: "ينهي الجلسة الجارية ويشغّل هذا الأمر في الطرفية نفسها.",
      restartApplies: "يطبّق المزوّد والنموذج أعلاه أولاً، ثم يعيد التشغيل.",
      slackOnAny: "متصل، أي قناة، {{way}}"
    }
  },
  onboarding: {
    theme: {
      kicker: "حيث يعيش وكلاؤك",
      title: "اختر محاكاة.",
      titleMark: "محاكاة",
      lead: "هذه محاكاة يعيش فيها وكلاؤك. المحاكاة حتمية. يمكنك لاحقاً تصميم محاكاة مخصصة لوكلائك.",
      fine: "يمكنك تغييرها في أي وقت من الإعدادات.",
      picked: "مختارة",
      orchestratorLabel: "المنسق",
      selected: "تم اختيار {{name}}",
      office: "Munder Difflin",
      description: {
        office: "مكان مألوف لإنجاز العمل.",
        "wizard-school": "القليل من السحر لفكرتك الكبيرة التالية.",
        "open-seas": "حدد المسار مع طاقمك.",
        playroom: "أفكار كبيرة. ألعاب صغيرة.",
        "neon-district": "ابنِ شيئاً بعد حلول الظلام.",
        "executive-wing": "ضع خطتك التالية موضع التنفيذ.",
        "hacker-house": "اشعر أنك في بيتك. أطلق شيئاً جديداً."
      },
      minimal: {
        name: "بسيط",
        line: "تفضّل شيئاً بسيطاً؟ هذا سيساعدك.",
        detail: "بلا مكتب، فقط عمل وكلائك ورموزهم وأسئلتهم ومهامهم في لوحة واحدة."
      }
    },
    step: "الخطوة {{n}} من {{total}}",
    back: "رجوع",
    "continue": "متابعة",
    join: {
      title: "سجّل الدخول وانضم إلى فريقك",
      codeLabel: "رمز الدعوة",
      codePlaceholder: "XXXX-XXXX",
      noCode: "ليس لديك رمز؟ يُنشئ المسؤول رمزًا من صفحة الأعضاء في لوحة التحكم.",
      secondMachine: "لديّ مقعد بالفعل، وهذا جهاز جديد",
      teamPageOpened: "صفحة فريقك مفتوحة في متصفحك. احصل هناك على رمز لهذا الجهاز، ثم اكتبه في الأعلى. ينتقل مقعدك إلى هذا الجهاز، ويغادر الفريقَ الجهازُ الذي عليه المقعد الآن.",
      checking: "جارٍ التحقق",
      retry: "حاول مجددًا",
      error: {
        invalid: "هذا الرمز غير صالح. تحقق منه مع من دعاك.",
        used: "هذا الرمز مستخدم من قبل.",
        expired: "انتهت صلاحية هذا الرمز. اطلب رمزًا جديدًا من المسؤول.",
        certificate: "تعذّر على Munder Difflin التحقق من الاتصال الآمن بخادمنا. تحقق من التاريخ والوقت على هذا الكمبيوتر. إذا كانا صحيحين، فاطلب ممن يدير شبكتك أو برنامج الحماية السماح بـ {{host}}، ثم حاول مرة أخرى.",
        offline: "لا يوجد اتصال بالإنترنت. تحقق من اتصالك وحاول مجددًا.",
        refused: "رفض خادم فريقك هذا الرمز. تواصل مع من دعاك.",
        signin: "لم يكتمل تسجيل الدخول. سجّل الدخول مرة أخرى من متصفحك."
      },
      signin: {
        accountNote: "الانضمام ينشئ لك حسابًا لدى مزوّد تسجيل الدخول الخاص بفريقك. مفتاحك الخاص لا يغادر هذا الجهاز أبدًا."
      },
      identity: {
        lead: "جارٍ إنشاء هوية هذا الجهاز وتسجيله لدى فريقك. يستغرق هذا لحظات.",
        yourTeam: "فريقك",
        keys: "جارٍ إنشاء مفاتيحك على هذا الجهاز",
        registering: "جارٍ التسجيل لدى {{org}}",
        checking: "جارٍ التحقق من أعضاء فريقك",
        privateKeyNote: "مفتاحك الخاص لا يغادر هذا الجهاز أبدًا. حتى نحن لا نستطيع قراءة رسائلك.",
        keyringUnavailable: "سلسلة مفاتيح النظام غير متاحة، لذا لن ننشئ مفتاحًا لا نستطيع حمايته. مراسلة الفريق متوقفة حتى تعود. لا شيء على هذا الجهاز يُفقد، وإن تعذّر استعادة سلسلة المفاتيح يمكنك الانضمام مجددًا كجهاز جديد.",
        keyringNotEncrypting: "سلسلة المفاتيح الوحيدة على هذا الجهاز تحفظ الأسرار بمفتاح مشترك، وهذا ليس تشفيرًا، لذا لن نضع مفتاحك الخاص فيها. مراسلة الفريق متوقفة حتى تتوفر سلسلة مفاتيح حقيقية. وإن تعذّر ذلك، يمكنك الانضمام مجددًا كجهاز جديد."
      },
      joined: {
        title: "لقد انضممت.",
        sub: "أنت الآن جزء من {{org}}."
      },
      isLicenseKey: "هذا مفتاح ترخيص، وليس رمز دعوة.",
      useLicenseKey: "الإعداد بمفردي بدلا من ذلك",
      codeTitle: "أدخل رمز الدعوة",
      codeLead: "أنت مسجّل الدخول. أدخل رمز الدعوة الذي أرسله المسؤول."
    },
    signin: {
      lead: "سجّل الدخول من متصفحك. تنتقل هذه الشاشة تلقائيًا عند الانتهاء.",
      leadTeam: "سجّل الدخول من متصفحك أولًا. رمز الدعوة يأتي بعد ذلك.",
      open: "افتح المتصفح لتسجيل الدخول",
      linkLabel: "أو افتح هذا الرابط في أي متصفح",
      linkWait: "جارٍ إنشاء الرابط",
      copy: "نسخ",
      copied: "تم النسخ",
      codeLabel: "الرمز الذي يعرضه المتصفح",
      codePlaceholder: "الصق الرمز أو الرابط كاملًا",
      use: "استخدام هذا الرمز",
      waiting: "بانتظار تسجيل دخولك. تنتقل هذه الشاشة تلقائيًا.",
      finishing: "جارٍ إكمال تسجيل الدخول",
      expired: "انتهت مهلة هذا الرابط. اضغط الزر للحصول على رابط جديد.",
      inTitle: "أنت مسجّل الدخول",
      inAs: "أنت مسجّل الدخول باسم {{email}}.",
      inNoName: "هذا الجهاز مسجّل الدخول إلى حسابك.",
      inTeam: "اكتمل تسجيل الدخول من المتصفح. رمز الدعوة هو الخطوة التالية.",
      another: "استخدام حساب آخر",
      anotherConfirm: "اضغط مرة أخرى لتسجيل الخروج من {{org}} على هذا الجهاز",
      again: "سجّل الدخول مرة أخرى",
      againLead: "تسجيل الدخول يصلح لمحاولة واحدة ولوقت قصير. سجّل الدخول مرة أخرى للمتابعة.",
      keyAddedTitle: "تمت إضافة مفتاح PRO الخاص بك",
      keyAddedLead: "هذا الحساب يملك مفتاح PRO. وهو مفعّل الآن على هذا الجهاز.",
      keyLabel: "مفتاحك",
      keyFailedTitle: "لم تتم إضافة مفتاح PRO الخاص بك",
      keyFailedLead: "أنت مسجّل الدخول. يستمر الإعداد من دون المفتاح.",
      keyUsedLead: "مفتاح PRO الخاص بك مفعّل في تثبيت آخر. افتح إعدادات الترخيص لنقله إلى هنا، ثم سجّل الدخول مجددًا.",
      keyRefusedLead: "أنت مسجّل الدخول، لكن تعذّر تفعيل مفتاح PRO الخاص بحسابك هنا. افتح إعدادات الترخيص للتحقق منه، أو تابع بالوصول المجاني.",
      keyOtherAccountLead: "هذا الكمبيوتر مرتبط بحساب Munder Difflin آخر. سجّل الدخول إلى ذلك الحساب على الموقع وانقل ترخيصه، ثم سجّل الدخول هنا مجددًا.",
      licenceSettings: "افتح إعدادات الترخيص",
      continueFree: "تابع بالوصول المجاني",
      signInAgain: "سجّل الدخول مجددًا"
    },
    workspace: {
      title: "سمِّ مساحة عملك",
      lead: "كل ما يفعله وكلاؤك يعيش في مجلد واحد على هذا الجهاز: عملهم وذاكرتهم ومهامهم وسجلهم.",
      forOrg: "جارٍ الإعداد لصالح {{org}}",
      name: "اسم مساحة العمل",
      folder: "المجلد",
      browse: "استعراض",
      hint: "قيمة افتراضية معقولة. يمكنك تغيير أيٍّ منهما لاحقًا من الإعدادات.",
      readAs: "هل أنت تقني أم غير تقني؟",
      plain: "غير تقني",
      plainDesc: "الأدوار والمهام وما يحتاج إليك، بكلمات بسيطة. المعرّفات والمسارات على بُعد نقرة.",
      technical: "تقني",
      technicalDesc: "معرّفات النماذج ومعرّفات الجلسات والمسارات الخام، تُعرض مباشرة.",
      engine: "محرّك {{godName}}",
      engineHint: "محرّك الذكاء الاصطناعي الذي يشغّل {{godName}}. يمكن للوكلاء الآخرين استخدام محرّك مختلف لاحقًا.",
      model: "النموذج",
      avail: {
        installed: "مثبّت",
        installs: "يُثبَّت عند أول تشغيل",
        missing: "غير مثبّت"
      },
      engineMissing: "{{label}} غير مثبّت على هذا الحاسوب ولا يملك التطبيق مثبّتًا له. ثبّته أولًا ثم تحقق مجددًا، أو اختر Claude Code الذي يثبّت نفسه عند أول تشغيل.",
      checkAgain: "تحقق مجددًا",
      installDocs: "تعليمات التثبيت",
      errFolder: "أعطِ مساحة العمل اسمًا أولًا.",
      errCreate: "تعذّر إنشاء مجلد مساحة العمل.",
      later: "المستودعات والإشعارات وإبقاء الجهاز مستيقظًا كلها في الإعدادات بعد فتح مساحة العمل.",
      readAsHint: "هذا يغيّر الكلمات فقط، لا ما يمكنك فعله. كلا الخيارين يعرضان الحقائق نفسها والأدوات نفسها.",
      errSpace: "لا يمكن أن يحتوي اسم المجلد على مسافة.",
      useSuggestion: "استخدم {{suggestion}}"
    },
    team: {
      title: "تعرف على المنسق",
      lead: "{{godName}} هو الوكيل الوحيد الذي يبدأ معك ويدير المكتب. يمكنك تعيين المزيد من مساحة العمل في أي وقت.",
      orchestrator: "المنسّق",
      orchestratorLine: "يوجّه كل رسالة، ويحافظ على اللوحة، ويملك الميزانية وقاطع الدائرة.",
      firstAgentLine: "وكيلك الأول. أعطه دورًا الآن، أو دع {{godName}} يوجّهه انطلاقًا من مهمتك الأولى.",
      change: "تغيير",
      open: "افتح مساحة العمل",
      opening: "جارٍ الفتح"
    },
    orchestrator: {
      title: "تعرّف على منسّقك",
      lead: "وكيل واحد يدير البقية. كل ما يفعله فريقك يمرّ عبره، لذا يستحق أن تُعدّه بنفسك.",
      factRoute: "يوجّه كل رسالة بينك وبين وكلائك، وبين الوكلاء أنفسهم.",
      factBoard: "يحافظ على لوحة المهام، ويوزّع العمل، ويتابع ما يتعثّر.",
      factBudget: "يملك الميزانية وقاطع الدائرة، فلا تخرج التكلفة عن السيطرة.",
      nameLabel: "بماذا تريد أن تسمّيه؟",
      nameHint: "هذا اسمه من الآن فصاعدًا، بدلًا من {{current}}. يراه زملاؤك على كل رسالة يرسلها، لذا يجب أن يكون اسمًا لم يأخذه أحد آخر في مؤسستك.",
      command: "الأمر",
      commandHint: "الأمر الذي يشغّل محرّكك. يعمل على هذا الجهاز كما كتبته تمامًا.",
      noInbox: "لا يستطيع {{label}} استقبال رسائل من وكلائك الآخرين، لذا يمكن للمنسّق عليه أن يوزّع العمل دون أن يسمع الرد. اختر محرّكًا آخر إلا إذا كنت تقصد ذلك."
    },
    entry: {
      title: "كيف ستستخدم Munder Difflin؟",
      lead: "جهّزه لنفسك، أو استخدمه مع فريقك. يمكنك تغيير رأيك لاحقا.",
      teamTitle: "مع فريقي",
      teamDesc: "يمرر وكلاؤك العمل إلى وكلاء زملائك، وأنت توافق على كل ما يعبر.",
      teamNeed: "تحتاج إلى رمز الدعوة الذي أرسله مسؤولك.",
      soloTitle: "بمفردي",
      soloDesc: "كل شيء يعمل على هذا الجهاز. لا زملاء ولا دماغ مشترك.",
      soloNeed: "تحتاج إلى بريد إلكتروني لتسجيل الدخول.",
      backToClassic: "العودة إلى الكلاسيكية",
      wallTitle: "أنشئ حسابًا لمواصلة العمل",
      wallLead: "هذا التحديث يحتاج إلى حساب. الحساب المجاني يكفي. وكلاؤك وذاكرتهم وملفاتك تبقى على هذا الجهاز. لا يُرفع شيء ولا يُحذف شيء، وكل شيء يبقى في مكانه عند عودتك.",
      wallSame: "لديك مفتاح PRO أو دعوة فريق؟ استخدم الخيارين نفسيهما أعلاه.",
      wallCertificate: "تعذّر على Munder Difflin التحقق من الاتصال الآمن بخادمنا. تحقق من التاريخ والوقت على هذا الكمبيوتر. إذا كانا صحيحين، فاطلب ممن يدير شبكتك أو برنامج الحماية السماح بـ {{host}}، ثم حاول مرة أخرى. عملك آمن على هذا الجهاز.",
      wallOffline: "تسجيل الدخول يحتاج إلى الإنترنت. عملك آمن على هذا الجهاز. أعد الاتصال وحاول مرة أخرى."
    },
    license: {
      title: "أدخل مفتاح الترخيص",
      lead: "المفتاح يأتي مع خطتك الفردية، وهو ما يفعّل هذا الجهاز.",
      label: "مفتاح الترخيص",
      whereIsIt: "المفتاح في لوحة التحكم، وعلى إيصال خطتك.",
      openConsole: "افتح لوحة التحكم",
      activate: "تفعيل",
      checking: "جار التحقق",
      retry: "حاول مرة أخرى",
      active: {
        title: "خطتك مفعّلة",
        sub: "هذا الجهاز مرخّص. التالي، جهّز مساحة العمل التي يعمل فيها وكلاؤك."
      },
      problem: {
        empty: "أدخل مفتاح الترخيص من لوحة التحكم.",
        "looks-like-invite": "هذا رمز دعوة لفريق. ارجع واختر الانضمام إلى فريق.",
        "wrong-prefix": "يبدأ مفتاح الترخيص بـ MDS. تأكد من نسخه كاملا.",
        "wrong-length": "بعد MDS خمسة عشر حرفا. تأكد من نسخه كاملا.",
        "bad-character": "هذا المفتاح يحوي حرفا لا يستخدمه أي مفتاح ترخيص. قارنه بلوحة التحكم.",
        "bad-checksum": "في هذا المفتاح خطأ مطبعي. قارنه بلوحة التحكم."
      },
      error: {
        invalid: "الخادم لا يعرف هذا المفتاح.",
        used: "هذا المفتاح مفعّل على جهاز آخر. حرّره من لوحة التحكم ثم حاول مرة أخرى.",
        expired: "انتهت هذه الخطة. اشترِ شهراً أو سنة من لوحة التحكم، وسيعمل هذا المفتاح مرة أخرى.",
        certificate: "تعذّر على Munder Difflin التحقق من الاتصال الآمن بخادمنا. تحقق من التاريخ والوقت على هذا الكمبيوتر. إذا كانا صحيحين، فاطلب ممن يدير شبكتك أو برنامج الحماية السماح بـ {{host}}، ثم حاول مرة أخرى.",
        offline: "تعذر الوصول إلى الخادم. تحقق من اتصالك ثم حاول مرة أخرى.",
        refused: "رفض الخادم هذا المفتاح.",
        server: "واجه خادمنا مشكلة أثناء إضافة مفتاح PRO. حاول تسجيل الدخول مجددًا بعد دقيقة.",
        unauthorized: "تعذر التحقق من هذا التثبيت. حاول تسجيل الدخول مجددًا.",
        inactive: "ترخيص PRO غير نشط. تحقق من الدفع في الحساب > الترخيص.",
        forbidden: "لا يمكن لهذا التثبيت تفعيل ترخيص PRO هذا. راجع الحساب > الترخيص أو تواصل مع الدعم.",
        other_account: "هذا الكمبيوتر مرتبط بالفعل بترخيص حساب آخر.",
        unavailable: "هذه النسخة لا تستطيع تفعيل مفتاح بعد. حدّث التطبيق من الإصدار والتحديثات ثم حاول مرة أخرى."
      }
    }
  },
  workspace: {
    title: "مساحة العمل",
    close: "إغلاق",
    lead: "كل ما يفعله وكلاؤك يعيش في مجلد واحد على هذا الجهاز. بدّل إلى مساحة عمل أخرى، أو افتح واحدة من القرص، أو ابدأ واحدة جديدة. التبديل يعيد تحميل التطبيق.",
    current: "الحالية",
    recent: "الأخيرة",
    "switch": "تبديل",
    opening: "جارٍ فتح {{name}}. سيُعاد تحميل التطبيق.",
    openAnother: "فتح أخرى",
    createNew: "إنشاء جديدة",
    note: "كلاهما يستعرض مجلدًا: المجلد الفارغ يبدأ مساحة عمل جديدة، والمجلد الذي يحوي مساحة عمل يفتحها.",
    errOpen: "تعذّر فتح هذا المجلد."
  },
  bundles: {
    title: "منح حزمة دور",
    sub: "نقرة واحدة تمنح الوكيل كل ما يحتاجه دوره. قلّم بعدها من القدرات.",
    pickAgent: "الوكيل",
    pickBundle: "الحزمة",
    noAgents: "أضف وكيلًا أولًا.",
    grant: "منح",
    grantTo: "منح إلى {{name}}",
    willGrant: "{{count}} خادم MCP سيُمنح، {{already}} مفعّل بالفعل.",
    nothingToGrant: "لا شيء للمنح: خوادم MCP تصل إلى Claude Code فقط.",
    granted: "مُنح إلى {{name}}: {{list}}.",
    nothingNew: "{{name}} لديه بالفعل كل خوادم MCP في هذه الحزمة.",
    failed: "تعذّر منح الحزمة إلى {{name}}.",
    openAgent: "فتح",
    alreadyHas: "مفعّل بالفعل لهذا الوكيل",
    skillsNote: "المهارات تأتي مع التطبيق وتكون لدى كل وكيل من بدايته التالية؛ لا شيء للمنح.",
    toolsNote: "الأدوات حقائق عن هذا الجهاز. افحصها من الإعدادات، المتطلّبات.",
    designer: {
      label: "مصمّم",
      blurb: "عمل التصميم من البداية إلى النهاية: مراجع ووثائق وملفات في مساحة العمل."
    },
    "software-engineer": {
      label: "مهندس برمجيات",
      blurb: "المجموعة التقنية الكاملة: الكود وgit وGitHub والوثائق وقاعدة بيانات ومهارة تدقيق."
    },
    "product-manager": {
      label: "مدير منتج",
      blurb: "المشكلات والبريد والتقويم والبحث في الويب، ونوافذ التواريخ للمراجعات."
    },
    "frontend-developer": {
      label: "مطوّر واجهات",
      blurb: "عمل UI وUX مع وثائق الأطر والمستودع وGitHub لمتابعة المصادر المفتوحة."
    },
    "founders-office": {
      label: "مساعد · مكتب المؤسسين",
      blurb: "الموصّلات والجهاز: البريد والتقويم والبحث والملفات وتكاملات التطبيق."
    },
    "community-manager": {
      label: "مدير مجتمع",
      blurb: "يقرأ الويب والبريد وGitHub، مع اليوم والأمس والأسبوع في المتناول."
    },
    "growth-hacker": {
      label: "مخترق نمو",
      blurb: "البحث والويب وقاعدة البيانات، مع النوافذ المتدحرجة التي يُقاس بها النمو."
    },
    "demand-generation": {
      label: "توليد الطلب",
      blurb: "المبيعات: البحث والويب والبريد والتقويم وقاعدة البيانات ونوافذ الشهر والربع."
    },
    "cold-outreach": {
      label: "التواصل البارد",
      blurb: "يجد الأشخاص ويكتب إليهم: البحث والويب والبريد والتقويم."
    },
    cfo: {
      label: "المدير المالي",
      blurb: "المالية: قاعدة البيانات والبريد والتقويم وكل نوافذ الشهر والربع والسنة."
    },
    legal: {
      label: "قانوني",
      blurb: "يقرأ ويستدل: الويب والبحث وملفات مساحة العمل ونوافذ السنة."
    },
    includes: "ما تتضمنه حزمة {{role}}",
    counts: "{{mcp}} خوادم، {{skills}} مهارات، {{tools}} أدوات",
    thisGrant: "هذا المنح",
    toAdd: "خوادم ستُضاف",
    alreadyOn: "مفعّلة أصلًا",
    mcpNote: "هذا هو الجزء الوحيد الذي يكتبه الزر. يُفعّل كل خادم لهذا الوكيل وحده، ويمكنك تقليصه لاحقًا من صفحة القدرات."
  },
  prereq: {
    title: "المتطلّبات",
    confirm: "يشغّل فحوص الإصدار والمسار محليًا على هذا الجهاز، ولا يغادره شيء.",
    check: "افحص الآن",
    checking: "جارٍ الفحص",
    recheck: "افحص مجددًا",
    office: {
      confirm: "يفحص الأدوات الموجودة في {{office}}. لا يغيّر شيئًا.",
      summary: "عُثر على {{found}} من {{total}} في {{office}}",
      foot: "إصلاح أي أداة ناقصة في {{office}} مسؤوليتنا: راسلنا على support@harnessmd.com.",
      noAnswer: "لم يرد {{office}} على هذا الفحص. حاول لاحقًا؛ وإن استمر ذلك فراسلنا على support@harnessmd.com."
    },
    summary: "عُثر على {{found}} من {{total}}",
    found: "موجود",
    missing: "غير موجود",
    copied: "تم النسخ",
    docs: "الوثائق",
    kind: {
      prerequisite: "المتطلّبات",
      memory: "طبقة الذاكرة",
      engine: "محرّكات الوكلاء"
    }
  },
  skills: {
    modeLabel: "المثبّت أو التصفح",
    installed: "مثبّت",
    browse: "تصفّح",
    search: "ابحث في المهارات",
    category: "الفئة",
    publisher: "الناشر",
    allCategories: "كل الفئات",
    allPublishers: "كل الناشرين",
    refresh: "تحديث",
    scanning: "جارٍ فحص هذا الجهاز",
    none: "لا مهارات مثبتة بعد.",
    noMatch: "لا شيء مطابق.",
    loadingCatalog: "جارٍ تحميل الفهرس",
    cachedCopy: "يُعرض نسخة مخزّنة: {{error}}",
    count: "{{count}} مهارة.",
    countShown: "{{count}} مهارة، تُعرض أول {{shown}}.",
    installNote: "التثبيت يضع المهارة في مجلد مهارات Claude Code على هذا الجهاز؛ كل وكيل عليه يمكنه استخدامها من بدايته التالية.",
    install: "تثبيت",
    installing: "جارٍ التثبيت",
    installedToast: "تم تثبيت {{name}}.",
    installFailed: "تعذّر تثبيت المهارة.",
    learnMore: "اعرف المزيد",
    openFolder: "افتح المجلد",
    shipsWithApp: "يأتي مع التطبيق.",
    remove: "إزالة",
    removeTitle: "إزالة {{name}}؟",
    removeBody: "يحذف مجلد المهارة من هذا الجهاز. يفقدها الوكلاء عند بدايتهم التالية.",
    removedToast: "تمت إزالة {{name}}.",
    removeFailed: "تعذّرت إزالة المهارة."
  },
  conn: {
    sub: "نقاط REST يصل إليها وكلاؤك عبر التطبيق. يبقى المفتاح داخل التطبيق.",
    add: "إضافة اتصال",
    addKind: "إضافة {{kind}}",
    loading: "جارٍ التحميل",
    empty: "الاتصال واجهة REST يصل إليها وكلاؤك عبر التطبيق. يبقى المفتاح في المخزن المشفّر ولا يصل إلى أي وكيل.",
    countLine: "{{count}} اتصال، {{usable}} جاهز للوكلاء.",
    label: "التسمية",
    id: "المعرّف",
    baseUrl: "عنوان URL الأساسي",
    baseUrlFixed: "يحدده إعداد {{kind}} المسبق.",
    auth: "المصادقة",
    authFixed: "يحدده الإعداد المسبق.",
    authKind: {
      none: "بلا (واجهة عامة)",
      bearer: "رمز Bearer",
      header: "ترويسة مخصصة",
      github: "رمز GitHub",
      prefix: "ترويسة مع بادئة",
      query: "معامل استعلام",
      basic: "مصادقة HTTP الأساسية"
    },
    header: "اسم الترويسة",
    secret: "السرّ",
    secretNote: "للكتابة فقط: يُحفظ في المخزن المشفّر ولا يُعرض مجددًا.",
    secretKeep: "هناك مفتاح محفوظ. اتركه فارغًا للإبقاء عليه، أو الصق مفتاحًا جديدًا لاستبداله.",
    enabled: "مفعّل",
    enabledHint: "يمكن لكل وكيل الوصول إلى اتصال مفعّل بعد حفظ مفتاحه.",
    test: "اختبار",
    ok: "متصل",
    okStatus: "متصل ({{status}})",
    fail: "فشل: {{error}}",
    testFailed: "لم يعمل الاختبار.",
    edit: "تعديل",
    remove: "إزالة",
    removeTitle: "إزالة {{label}}؟",
    removeBody: "يفقد الوكلاء هذا الاتصال فورًا. يُحذف المفتاح المحفوظ معه.",
    removed: "تمت إزالة {{label}}.",
    removeFailed: "تعذّرت إزالة الاتصال.",
    added: "تمت إضافة {{label}}.",
    updated: "تم تحديث {{label}}.",
    saveFailed: "تعذّر حفظ الاتصال.",
    errLabel: "أعطِ الاتصال تسمية.",
    errUrl: "يجب أن يبدأ عنوان URL الأساسي بـ https:// (أو http://localhost).",
    errHeader: "يجوز أن يحتوي اسم الترويسة على أحرف وأرقام وشرطات فقط.",
    pickTitle: "اختر خدمة",
    pickSub: "كل إعداد مسبق يملأ العنوان الأساسي وطريقة المصادقة. استخدم واجهة REST مخصصة لأي خدمة أخرى.",
    pickFoot: "يمكنك تغيير كل حقل في الخطوة التالية.",
    youChooseUrl: "أنت تكتب العنوان الأساسي",
    kind: {
      github: "واجهة GitHub",
      "custom-rest": "واجهة REST مخصصة",
      git: "مستودعات Git"
    },
    pick: {
      git: "يتيح لهذا المكتب استنساخ المستودعات الخاصة، ويتيح لوكلائه السحب والدفع. لاستدعاءات واجهة GitHub البرمجية، اختر واجهة GitHub."
    },
    authWhy: {
      none: "لا يُضاف شيء إلى الطلب. لواجهة لا تطلب مفتاحًا.",
      bearer: "يرسل Authorization: Bearer مع مفتاحك. الشكل الأكثر شيوعًا، وتستخدمه Stripe وNotion وSentry.",
      header: "يرسل مفتاحك وحده في ترويسة تختار اسمها. اخترها حين تعرض الوثائق ترويسة بلا كلمة قبل المفتاح. إن أعطتك الوثائق معرّفًا وسرًا فاختر HTTP basic بدلًا من ذلك.",
      prefix: "يرسل كلمة ثم مفتاحك في ترويسة تختار اسمها. اخترها حين تعرض الوثائق Token أو ApiKey أو SSWS قبله.",
      query: "يرسل مفتاحك كمعامل استعلام في كل عنوان. شائع في واجهات الطقس والأخبار والخرائط.",
      basic: "يرسل اسم مستخدم ومفتاحك عبر مصادقة HTTP الأساسية. تقبلها Atlassian وTwilio وMailgun ببريد ورمز.",
      github: "يرسل Authorization: Bearer مع رمزك، ومعه الترويستان اللتان تطلبهما واجهة GitHub."
    },
    headerHint: "اسم الترويسة من وثائق المزوّد. أحرف وأرقام وشرطات فقط.",
    prefix: "كلمة البادئة",
    prefixHint: "كلمة واحدة. المسافة قبل المفتاح تُضاف تلقائيًا.",
    param: "معامل الاستعلام",
    paramHint: "اسم المعامل من وثائق المزوّد.",
    user: "المستخدم",
    userHint: "النصف الأول من الزوج، وغالبًا بريد إلكتروني. مفتاحك هو النصف الثاني ويبقى في المخزن المشفّر.",
    probe: "مسار الاختبار",
    probeHint: "اختياري. مسار للقراءة فقط تحت العنوان الأساسي يستدعيه الاختبار، مثل plans?count=1. اتركه فارغًا لاختبار العنوان الأساسي نفسه.",
    keyRejected: "رُفض المفتاح ({{status}}). تحقق من المفتاح، ومن المستخدم في HTTP basic.",
    pathNotFound: "وصل الاختبار إلى الخدمة لكن مسار الاختبار غير موجود (404). حدّد مسار اختبار للتحقق من المفتاح.",
    sends: "ما الذي يُرسل",
    sendsNothing: "لا يُضاف شيء إلى الطلب.",
    sendsMasked: "النجوم تقف مكان مفتاحك. أما المفتاح نفسه فلا يُعرض مجددًا.",
    docs: "وثائق {{kind}}",
    errPrefix: "البادئة كلمة واحدة من أحرف أو أرقام أو شرطات.",
    errParam: "يجوز أن يحتوي اسم المعامل على أحرف وأرقام ونقاط وشرطات سفلية وشرطات فقط.",
    errUser: "اكتب مستخدم الزوج، بلا نقطتين رأسيتين.",
    errDuplicate: "هناك اتصال يستخدم هذا المعرّف. غيّر التسمية.",
    emptyTitle: "لا اتصالات بعد",
    step1: "اضغط إضافة اتصال.",
    step2: "اختر خدمتك، أو واجهة REST مخصصة لأي شيء آخر.",
    step3: "الصق المفتاح واحفظه، ثم اضغط اختبار لترى رد الواجهة."
  },
  limits: {
    title: "حدود الاستخدام",
    md: {
      plan: "مجاني",
      month: "هذا الشهر",
      usedOf: "{{used}} من {{tokens}} رمز",
      resets: "يتجدد في {{date}}",
      tip: "رموز Munder Difflin المجانية هذا الشهر: {{pct}}% مستخدمة",
      topup: "شحن: {{tokens}} من الرموز مقابل {{price}}",
      topupTip: "دفعة واحدة بلا اشتراك: يعود استخدام هذا الشهر إلى 0 ويصبح حده {{tokens}} من الرموز. تعود الحصة المجانية عند إعادة الضبط الشهرية التالية. يفتح موقعنا."
    },
    chipNone: "الحدود",
    checking: "جارٍ الفحص",
    checkNow: "افحص الآن",
    checkNowTip: "افحص الآن. يُسأل كل محرك مرة كل 5 دقائق على الأكثر.",
    upToAge: "أقدم الأرقام قبل {{time}}",
    ageTag: "قبل {{time}}",
    asOf: "آخر قراءة قبل {{time}}",
    minutes: "{{m}} د",
    hours: "{{h}} س {{m}} د",
    tabLocal: "المكتب المحلي",
    tabCloud: "المكتب السحابي",
    h5: "5 ساعات",
    weekly: "أسبوعيا",
    weeklyLimit: "الحد الأسبوعي",
    h5Limit: "حد 5 ساعات",
    weeklyCredits: "الرصيد الأسبوعي",
    used: "مستخدم {{pct}}%",
    left: "متبقٍ {{pct}}%",
    noReading: "لا قراءة بعد",
    notInstalled: "غير مثبّت",
    chipUnit: "يعرض الشريط العلوي النسبة المستخدمة عند توفّر بيانات الحصة.",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "يُعاد الضبط بعد {{m}} د",
    resetsIn: "يُعاد الضبط بعد {{h}} س {{m}} د",
    resetsOn: "يُعاد الضبط {{day}} {{time}}",
    resetPassed: "أُعيد الضبط عند {{time}}. لا رقم جديد منذ ذلك الحين.",
    near: "قريب من الحد",
    reached: "بلغ الحد",
    notUpdated: "لم يُحدَّث",
    notAvailable: "غير متاح",
    inTerminal: "في الطرفية",
    whyAntigravityTerminal: "شغّل /usage في طرفية Antigravity للاطّلاع على حصصك ومواعيد تجديدها.",
    whyOpencode: "لا يقدّم OpenCode للتطبيق أي حدود لقراءتها. إذا كنت تستخدم OpenCode Go، فستجدها في وحدة التحكم الخاصة به.",
    notInstalledOffice: "{{engine}} غير مثبّت في {{office}}.",
    notInstalledHere: "{{engine}} غير مثبّت على هذا الحاسوب.",
    apiKeyNoLimits: "سجّل {{engine}} الدخول بمفتاح API، ولا حدود خطة لهذا المفتاح.",
    planApiKey: "مفتاح API",
    grokNone: "لم يعمل Grok Build منذ بدء التطبيق. يظهر رقمه بعد التشغيل التالي.",
    grokNotRead: "لا يستطيع التطبيق قراءة الحدود من هذا الإصدار من Grok Build.",
    upToAgeMost: "معظم الأرقام قبل {{time}} على الأكثر",
    planNoteHere: "الخطة هي تسجيل الدخول على هذا الحاسوب. قد يختلف وكيل سجّل الدخول بطريقة أخرى.",
    planNoteOffice: "الخطة هي تسجيل الدخول في هذا المكتب. قد يختلف وكيل سجّل الدخول بطريقة أخرى.",
    lastSeenRunning: "آخر قراءة أثناء تشغيل {{engine}}",
    creditNote: "استخدام الرصيد الأسبوعي",
    loading: "نقرأ حدود الاستخدام. قد يستغرق هذا بعض الوقت.",
    readFailed: "تعذّرت قراءة الحدود الآن.",
    noLimits: "لم يُبلغ {{engine}} عن أي حدود.",
    claudeNone: "لم يردّ أي وكيل Claude Code منذ بدء التطبيق. تمتلئ المقاييس بعد الرد التالي.",
    failedOld: "تعذّرت قراءة {{engine}} الآن. عمر هذه الأرقام {{time}}.",
    failedNone: "تعذّرت قراءة {{engine}} الآن.",
    failedRetry: "يعيد «افحص الآن» المحاولة، مرة كل 5 دقائق على الأكثر.",
    notReadYet: "لا أرقام من {{engine}} بعد.",
    officeNotRead: "تعذّر الوصول إلى {{office}} الآن.",
    officeNotReadWhy: "ربما يتعذر الوصول إليه أو هو بإصدار أقدم. تظهر أرقامه عندما يستجيب.",
    foot: "تصل أرقام Claude Code وCodex أثناء عمل وكلائهما، وأرقام Grok Build أثناء تشغيله. يُقرأ Antigravity عند فتح هذه اللوحة، مرة كل 5 دقائق على الأكثر.",
    fromAgent: "من آخر رد من {{agent}}",
    askedEngine: "سأل التطبيق {{engine}}",
    chipAria: "حدود الاستخدام. الأقرب إلى حده: {{engine}}، {{window}} عند {{pct}} بالمئة. {{reset}}",
    cellTip: "{{engine}}، {{window}}: مستخدم {{pct}}%. {{reset}}",
    showInBar: "اعرض في الشريط العلوي",
    show: "اعرض",
    engines: "المحركات",
    office: "المكتب",
    lookAll: "كل المحركات",
    lookClosest: "الأقرب فقط",
    lookIcon: "الأيقونة فقط",
    officeLocal: "محلي",
    officeCloud: "سحابي",
    officeBoth: "كلاهما"
  },
  chrome: {
    depth: "ما يراه هذا الشخص",
    depthTip: "ما يراه هذا الشخص. يتبع إجابة تقني أو غير تقني من الإعداد الأولي.",
    simple: "مبسّط",
    technical: "تقني",
    connected: "متصل",
    reconnecting: "إعادة الاتصال",
    connectionTip: "اتصالك بالفريق. يفتح شاشة الفريق.",
    windowMenu: "القائمة",
    themeLight: "السمة الفاتحة",
    themeDark: "السمة الداكنة",
    settings: "الإعدادات",
    version: "الإصدار {{version}}. انقر للتحقق من التحديثات",
    update: {
      downloading: "جارٍ التنزيل {{pct}}%",
      restart: "v{{version}}، إعادة التشغيل",
      update: "v{{version}}، تحديث",
      download: "v{{version}}، تنزيل",
      checking: "جارٍ التحقق",
      failed: "فشل التحقق من التحديث",
      latest: "الأحدث"
    },
    latestToast: "أنت على أحدث إصدار، v{{version}}. تم التحقق الآن.",
    startedTitle: "v{{version}} يُنزَّل في متصفحك",
    startedBody: "عند اكتماله، أغلق هذا التطبيق وثبّت الإصدار الجديد فوق الحالي. افتحه واختر المشروع نفسه. يبقى وكلاؤك وذاكرتك وإعداداتك كما هي.",
    startedOn: "على {{os}}",
    gotIt: "فهمت"
  },
  notice: {
    updateDownloaded: "تم تنزيل التحديث v{{version}}",
    restartToUpdate: "أعد التشغيل للتحديث",
    updateAvailable: "v{{version}} متاح",
    download: "تنزيل",
    openReleases: "افتح صفحة الإصدارات",
    completed: "{{name}} أنهى: {{summary}}",
    needsFix: "{{name}} يحتاج إلى إصلاح: {{message}}",
    request: "{{name}} من {{machine}} يريد إرسال عمل إليك:",
    message: "{{name}} من {{machine}} أرسل إليك رسالة:",
    allowOnce: "اسمح مرة واحدة",
    updateDownloadedBody: "أعد التشغيل متى شئت، لا شيء يُعاد تشغيله من تلقاء نفسه.",
    updateAvailableBody: "هذا التثبيت لا يستطيع تحديث نفسه. احصل على الإصدار الجديد من صفحة الإصدارات.",
    whatsNew: "ما الجديد",
    readMore: "اقرأ المزيد",
    later: "لاحقًا"
  },
  quit: {
    title: "الخروج الآن؟",
    runningOne: "لا يزال وكيل واحد يعمل",
    runningMany: "لا يزال {{count}} وكلاء يعملون",
    body: "الخروج ينهي كل جلسة تعمل ويتخلى عن التقدم غير المحفوظ في ذاكرتها. تضيع المحادثة داخل كل جلسة عند إغلاقها.",
    tip: "وقت الإغلاق هو المخرج الآمن: يجعل المنسّق كل وكيل يُثبّت عمله ويحفظ ذاكرته، ويغلق التطبيق نفسه بعد تأكيد الجميع. لا يضيع شيء.",
    keep: "أبقِهم يعملون",
    closingTime: "وقت الإغلاق",
    kill: "إنهاء وخروج",
    killing: "جارٍ الخروج",
    errorStart: "تعذّر بدء وقت الإغلاق.",
    ctWorking: "جارٍ الإنهاء",
    ctSlow: "لا يزال الإنهاء جاريًا",
    ctDone: "تم الحفظ. نراك غدًا",
    ctBody: "أعلن المنسّق وقت الإغلاق. يوقف كل وكيل عمله ويحفظ ذاكرته ويبلّغ. لا يُغلق التطبيق إلا بعد أن يؤكد المنسّق أن شيئًا لن يضيع.",
    ctDoneBody: "حفظ كل وكيل ذاكرته وأكد المنسّق الإغلاق. يغلق التطبيق نفسه بعد لحظات.",
    ctProgress: "أكّد {{acked}} من {{total}} وكلاء",
    ctWaitingGod: "في انتظار المنسّق",
    ctNone: "لا وكلاء يعملون. في انتظار المنسّق",
    ctSlowHint: "يستغرق هذا بعض الوقت. قد يكون أحد الوكلاء في منتصف ضغط السياق أو في عمق استدعاء أداة. تابع الانتظار، أو أجبر الخروج وتقبّل فقدان البيانات.",
    ctCancel: "إلغاء، عودة إلى العمل",
    ctForce: "إجبار الخروج الآن",
    killAll: "إنهاء الكل والخروج",
    killBody: "إنهاء الكل والخروج يُنهي كل جلسة وكيل تعمل دفعة واحدة. يضيع ما كان الوكيل يحمله في الذاكرة ولم يحفظه بعد.",
    killKeeps: "كل ما حُفظ بالفعل يبقى: المهام والذاكرة والملفات وسجلات المحادثة على القرص. ثم يُغلق التطبيق."
  },
  boss: {
    label: "اسم المنسّق",
    hint: "يرى زملاؤك هذا الاسم في كل رسالة يرسلها منسّقك، ويمكن لوكلائهم مراسلته بالاسم. يجب أن يكون فريدًا داخل مؤسستك.",
    placeholder: "اسم يعرفه فريقك",
    save: "حفظ",
    saved: "تم الحفظ",
    needed: "يحتاج منسّقك إلى اسم لم يستخدمه أحد في الفريق.",
    taken: "الاسم مستخدم. اختر غيره.",
    checking: "جارٍ التحقق",
    offline: "حُفظ على هذا الجهاز. سيراه فريقك عند إعادة الاتصال.",
    unsupported: "حُفظ على هذا الجهاز. سيراه فريقك بعد تحديث خوادمنا القادم.",
    yours: "منسّقك",
    err: {
      empty: "أدخل اسمًا.",
      short: "حرفان على الأقل.",
      long: "أربعة وعشرون حرفًا كحد أقصى.",
      chars: "الحروف والأرقام والمسافات والنقاط والفواصل العليا فقط."
    }
  },
  name: {
    label: "اسمك",
    hint: "يرى زملاؤك هذا الاسم بجانب رسائلك وفي قائمة الفريق.",
    placeholder: "الاسم الذي يعرفك به فريقك",
    save: "حفظ",
    saved: "تم الحفظ",
    cleared: "تم المسح. سيرى زملاؤك اسم هذا الجهاز بدلًا منه.",
    needed: "لا يرى زملاؤك اسمًا لك بعد. يرون اسم هذا الجهاز بدلًا منه.",
    certificate: "تعذّر على Munder Difflin التحقق من الاتصال الآمن بخادمنا. تحقق من التاريخ والوقت على هذا الكمبيوتر. إذا كانا صحيحين، فاطلب ممن يدير شبكتك أو برنامج الحماية السماح بـ {{host}}، ثم حاول مرة أخرى.",
    offline: "تعذّر الوصول إلى فريقك، فلم يُحفظ شيء. أعد المحاولة عندما يعود هذا الجهاز إلى الاتصال.",
    unsupported: "سيراه فريقك بعد تحديث خوادمنا القادم.",
    err: {
      length: "ثمانون حرفًا كحد أقصى."
    }
  },
  updates: {
    state: {
      current: "محدّث",
      available: "يتوفر تحديث",
      downloading: "جارٍ التنزيل",
      ready: "جاهز للتثبيت",
      checking: "جارٍ التحقق",
      failed: "فشل التحقق"
    },
    whatsNew: "الجديد",
    byHand: "التثبيت يدويًا"
  },
  market: {
    tabsLabel: "عرض القدرات",
    tab: {
      market: "المتجر",
      installed: "المثبّت",
      agents: "من يملك ماذا"
    },
    search: "ابحث في المتجر",
    filterLabel: "النوع",
    filter: {
      all: "الكل",
      skill: "المهارات",
      mcp: "MCP",
      tool: "المحركات",
      plugin: "الإضافات"
    },
    group: {
      workspace: "مساحة العمل نفسها",
      engineering: "البرمجة والهندسة",
      documents: "المستندات والكتابة",
      design: "التصميم والوسائط",
      research: "المراجع والبحث",
      cloud: "السحابة والنشر",
      security: "الأمان",
      engines: "محركات تشغّل الوكلاء"
    },
    kind: {
      skill: "مهارة",
      mcp: "خادم MCP",
      tool: "محرك",
      plugin: "إضافة"
    },
    install: "تثبيت",
    installing: "جارٍ التثبيت",
    turnOn: "تشغيل",
    turningOn: "جارٍ التشغيل",
    installed: "مثبّت",
    on: "قيد التشغيل",
    chooseAgents: "اختر الوكلاء",
    openFolder: "افتح المجلد",
    copyCommand: "انسخ الأمر",
    learnMore: "اعرف المزيد",
    noMatch: "لا شيء في الفهرس يطابق ذلك.",
    installedToast: "تم تثبيت {{name}}.",
    installFailed: "تعذّر تثبيت {{name}}.",
    onToast: "{{name}} يعمل الآن لكل الوكلاء افتراضيًا.",
    onFailed: "تعذّر تشغيل {{name}}.",
    copiedToast: "تم النسخ. الصقه في طرفية أحد الوكلاء.",
    skillNote: "التثبيت يضع المهارة في مجلد مهارات Claude Code على هذا الجهاز. كل وكيل على ذلك المحرك يلتقطها في تشغيله التالي.",
    mcpNote: "تشغيل الخادم يضبط افتراضي مساحة العمل. استخدم اختر الوكلاء لمنحه لوكيل واحد فقط.",
    engineNote: "التطبيق لا يثبّت محركًا نيابة عنك. انسخ الأمر، ونفّذه في طرفيتك أنت، ثم افحص الجهاز من الإعدادات.",
    pluginNote: "تُثبَّت الإضافات من داخل جلسة Claude Code. انسخ الأمر ثم الصقه في طرفية أحد الوكلاء.",
    installedSkills: "المهارات على هذا الجهاز",
    installedMcp: "خوادم MCP قيد التشغيل",
    manageSkills: "إدارة المهارات",
    scanning: "جارٍ قراءة هذا الجهاز",
    empty: {
      title: "لا شيء مثبّت بعد",
      lead: "لم يُعثر على مهارات على هذا الجهاز ولا خادم MCP قيد التشغيل. المتجر يضم كل ما يستطيع التطبيق تثبيته لك.",
      s1: "افتح تبويب المتجر.",
      s2: "اختر مهارة واضغط تثبيت. ستنزل في مجلد مهارات Claude Code على هذا الجهاز.",
      s3: "شغّل خادم MCP ليحصل كل وكيل على الأداة نفسها.",
      s4: "ارجع إلى هنا لترى ما لديك ومن يستخدمه.",
      action: "افتح المتجر"
    },
    hero: {
      title: "كتالوج نتولى صيانته",
      chip: "منتقى",
      lead: "كل مهارة وخادم MCP ومحرك وإضافة هنا جرى التحقق منها مقابل هذا الإصدار وتُحدَّث باستمرار. يتم التثبيت عبر مسارات التطبيق نفسها، وما لا يستطيع التطبيق تثبيته يعرض الأمر المطلوب كما هو. افتح الاتصالات للوصول إلى خدمات خارجية، أو حزم الأدوار لمنح وكيل مجموعة دور كاملة دفعة واحدة."
    }
  },
  voice: {
    noKey: "يحتاج الإملاء إلى مفتاح Groq API مجاني. انقر لإضافته.",
    title: "أملِ نصك هنا. انقر، أو أبقِ مفتاح Option ⌥ مضغوطًا.",
    stop: "أوقف واكتب النص",
    transcribing: "جارٍ تحويل الصوت إلى نص",
    busy: "هناك تسجيل آخر قيد التشغيل",
    hintLabel: "كيف أفعّل الإملاء الصوتي؟",
    setupTitle: "إعداد الإملاء الصوتي",
    lead: "تحدّث بدل الكتابة. يتولى Groq تحويل الصوت إلى نص، والباقة المجانية لديه تغطي ذلك، فلا بطاقة ولا تكلفة.",
    s1: "أنشئ مفتاحًا مجانيًا من",
    s2: "الصقه أدناه واحفظه",
    s3: "انقر على الميكروفون وتحدّث",
    shortcut: "أو أبقِ مفتاح Option ⌥ وحده مضغوطًا للحظة ثم اتركه. تصل الكلمات إلى هذا الحقل لتقرأها قبل الإرسال، وتظل تركيبات Option مع أي مفتاح آخر تصل إلى الطرفية كما هي.",
    holdHint: "اضغط مطولًا على {{key}}",
    openSettings: "افتح إعدادات الصوت",
    keySaved: "تم حفظ المفتاح. الميكروفون جاهز.",
    keyFailed: "تعذّر حفظ المفتاح."
  },
  upgrade: {
    network: "الشبكة",
    networkBody: "زملاء، والعمل الذي يمرره وكلاؤك إلى وكلائهم. أنت توافق على كل ما يعبر.",
    knowledge: "معرفة الفريق",
    knowledgeBody: "دماغ واحد يقرأ منه وكلاء الفريق كله ويضيفون إليه."
  },
  plan: {
    pro: "خطة PRO",
    max: "خطة Max",
    daysLeft_zero: "{{plan}}، الأيام المتبقية: {{count}}. ينتهي في {{date}}.",
    daysLeft_one: "{{plan}}، الأيام المتبقية: {{count}}. ينتهي في {{date}}.",
    daysLeft_two: "{{plan}}، الأيام المتبقية: {{count}}. ينتهي في {{date}}.",
    daysLeft_few: "{{plan}}، الأيام المتبقية: {{count}}. ينتهي في {{date}}.",
    daysLeft_many: "{{plan}}، الأيام المتبقية: {{count}}. ينتهي في {{date}}.",
    daysLeft_other: "{{plan}}، الأيام المتبقية: {{count}}. ينتهي في {{date}}."
  },
  switchTeams: {
    lead: "ينتقل هذا التطبيق إلى خطة فريقك.",
    proNote: "تستمر خطة PRO حتى تلغيها من صفحة حسابك.",
    generate: "إنشاء رمز دعوة",
    generateNote: "ليس لديك رمز؟ يفتح هذا الزر {{console}} في متصفحك.",
    cancel: "إلغاء",
    done: "تم"
  },
  boot: {
    restoring: "جارٍ استعادة وكلائك… (بقي {{count}})",
    note: "نعيد وصل كل جلسة من حيث توقفت.",
    skip: "المتابعة دون انتظار"
  },
  rail: {
    askedYou: "سألك",
    crashed: "تعطّل",
    crashedWith: "{{code}}، قبل {{age}}",
    finished: "أنجز",
    newFrom: "{{count}} جديدة من {{name}}",
    nowHead: "{{name}} الآن",
    ticketAssignee: "مسندة إلى {{name}}",
    ticketDepends: "البطاقات التي تنتظرها: {{count}}",
    ticketCreated: "أنشئت قبل {{age}}",
    ticketAsks: "تسألك: {{q}}",
    noSession: "لا جلسة",
    contextPct: "{{pct}}% من السياق",
    oneOnOne: "1:1",
    oneOnOneTitle: "لك وحدك 1:1، المنسّق لا يتدخل",
    noteAdd: "إضافة ملاحظة",
    noteEdit: "تعديل الملاحظة",
    notePlaceholder: "ملاحظة خاصة. أنت وحدك تراها.",
    noteHint: "Enter لسطر جديد · ⌘ Enter للحفظ · Esc للإلغاء",
    save: "حفظ",
    cancel: "إلغاء",
    noteSaved: "حُفظت الملاحظة",
    noteRemoved: "أُزيلت الملاحظة",
    renameFailed: "تعذّرت إعادة التسمية",
    menu: {
      open: "فتح",
      message: "رسالة…",
      hold: "احتفظ 1:1",
      release: "حرّر 1:1",
      rename: "إعادة تسمية",
      archive: "أرشفة",
      moveUp: "تحريك لأعلى",
      moveDown: "تحريك لأسفل",
      exportFile: "صدّر كملف…",
      updateFromFile: "حدّث من ملف…"
    },
    dragToMove: "اسحب لتحريك {{name}}",
    drop: {
      out: "أفلِت لتشغيل {{name}} في {{office}}",
      back: "أفلِت لإعادة {{name}} إلى {{office}}"
    },
    dragProject: "اسحب لتحريك مشروع {{name}} لأعلى أو لأسفل",
    resize: "تغيير عرض الشريط الجانبي",
    resizeTitle: "اسحب لتغيير عرض الشريط الجانبي. انقر مرتين لإعادته."
  },
  askMe: {
    sectionLabel: "أسئلة ينتظر فيها {{name}} ردّك",
    answerThis: "أجب هنا",
    answer: "أجب",
    loading: "جارٍ قراءة لوحة المهام…",
    dismissAll: "تجاهل الكل",
    dismissAllConfirm: "تجاهل كل الأسئلة المنتظرة ({{count}})؟ تبقى على بطاقاتها كسجل.",
    dismissedAll: "تم تجاهل {{count}} من الأسئلة.",
    dismissAllFailed: "تعذّر تجاهل {{count}} من {{total}}. ما زالت تنتظر.",
    dismissing: "جارٍ التجاهل…",
    cancel: "إلغاء",
    answerWith: "أجب: {{choice}}",
    noneMine: "ليس لدى {{name}} أسئلة لك.",
    seeAll: "عرض الكل ({{count}})"
  },
  agentTasks: {
    search: "ابحث في مهام هذا الوكيل",
    statusLabel: "الحالة",
    windowLabel: "التوقيت",
    window: {
      today: "اليوم",
      week: "هذا الأسبوع",
      month: "هذا الشهر",
      all: "كل الأوقات"
    },
    when: {
      done: "اكتملت {{when}}",
      started: "بدأت في {{when}}",
      asked: "متوقفة، سألتك {{when}}",
      blocked: "متوقفة {{when}}",
      added: "أضيفت في {{when}}"
    },
    empty: "لا مهام لدى {{name}} بعد"
  },
  files: {
    note: "يُرسل كل ملف كرابط بكلمة مرور، لتنزيل واحد، خلال 24 ساعة، ما دام هذا التطبيق مفتوحا.",
    remove: "إزالة {{name}}",
    checking: "جار الفحص",
    stillChecking: "انتظر قليلا: ما زال فحص الملفات جاريا.",
    sendBlocked: "أحد الملفات لا يمكن إرساله. أزله ثم أرسل.",
    tooMany: "أرفق {{max}} ملفات أو مجلدات على الأكثر في الرسالة الواحدة.",
    error: {
      notAbsolute: "تتعذر قراءته",
      notAFile: "ليس ملفا ولا مجلدا",
      unreadable: "تتعذر قراءته",
      tooBig: "أكبر من 100 ميغابايت",
      tooManyEntries: "أكثر من 5000 عنصر",
      tooMany: "روابط مفتوحة كثيرة جدا",
      noServer: "لا رابط",
      noTunnel: "لا رابط"
    },
    size: {
      bytes: "{{n}} بايت",
      kb: "{{n}} كيلوبايت",
      mb: "{{n}} ميغابايت",
      gb: "{{n}} غيغابايت"
    },
    until: "حتى {{when}}",
    state: {
      waiting: "بانتظار التنزيل",
      downloaded: "تم التنزيل",
      expired: "انتهت صلاحيته",
      stopped: "متوقف",
      locked: "متوقف"
    },
    lockedTitle: "توقف بعد كلمات مرور خاطئة كثيرة",
    stop: "إيقاف",
    stopTitle: "أوقف هذا الرابط الآن. يبقى الملف على جهازك.",
    stopped: "توقف الرابط",
    stoppedAll: "توقفت كل الروابط",
    downloading: "جار التنزيل",
    open: "فتح",
    openTitle: {
      editor: "فتح في المحرر"
    },
    tryAgain: "حاول مرة أخرى",
    cleared: "أُزيل بعد 7 أيام",
    showIn: {
      darwin: "إظهار في Finder",
      win32: "إظهار في المستكشف",
      other: "إظهار في المجلد"
    },
    dlError: {
      gone: "انتهى هذا الرابط. اطلب من {{name}} إرسال الملف مرة أخرى.",
      password: "لم تنجح كلمة المرور. اطلب من {{name}} إرسال الملف مرة أخرى.",
      busy: "يجري تنزيله في مكان آخر الآن. حاول مرة أخرى بعد دقيقة.",
      unreachable: "لم يستجب الجهاز الآخر. اطلب من {{name}} إبقاء التطبيق مفتوحا، ثم حاول مرة أخرى.",
      tooBig: "هذا الملف أكبر من أن يُحفظ.",
      badLink: "هذا الرابط لا يبدو صحيحا، لذلك لم يُفتح.",
      failed: "لم يكتمل التنزيل. حاول مرة أخرى."
    },
    sharing: "مشاركة {{n}}",
    sharingTitle: "روابط مفتوحة على هذا الجهاز: ملفات وصفحات",
    popTitle: "روابط مفتوحة",
    to: "إلى {{name}}",
    stopAll: "إيقاف الكل",
    popNote: "رابط الملف يصلح لتنزيل واحد. الصفحة تبقى مفتوحة حتى ينتهي وقتها. إغلاق التطبيق يوقفها كلها.",
    toastDownloaded: "تم تنزيل {{name}}. انتهى رابطه.",
    toastExpired: "لم يُنزَّل {{name}} في الوقت المحدد. انتهى رابطه.",
    toastLocked: "كلمات مرور خاطئة كثيرة على {{name}}. توقف رابطه.",
    page: "صفحة",
    pageOnce: "صفحة تُفتح مرة واحدة",
    "for": {
      people: "للأشخاص",
      agents: "للوكلاء",
      both: "للأشخاص والوكلاء"
    },
    toastPageEnded: "انتهت الصفحة {{name}}. انتهى رابطها."
  },
  teammate: {
    tabs: "{{name}}: المحادثة والإعدادات",
    tab: {
      chat: "المحادثة",
      settings: "الإعدادات"
    },
    openSettings: "الإعدادات",
    openSettingsTitle: "افتح إعدادات {{name}}",
    chat: {
      yourAgent: "وكيلك",
      theirAgent: "وكيل {{name}}",
      empty: "لا توجد رسائل مع {{name}} بعد. اكتب الأولى في الأسفل.",
      loadFailed: "تعذرت قراءة هذه المحادثة.",
      retry: "حاول مرة أخرى",
      sendFailed: "لم تُرسل الرسالة. حاول مرة أخرى.",
      typed: "{{n}} من {{max}} حرفًا",
      copy: "انسخ هذه الرسالة",
      copyFailed: "تعذر نسخ الرسالة.",
      share: "شارك هذه الرسالة مع أحد وكلائك",
      refuseEmpty: "اكتب رسالة أولا.",
      refuseLong: "اختصر الرسالة إلى {{max}} حرف، أو شارك رابط ملف للباقي."
    },
    share: {
      title: "شارك مع وكيل",
      agent: "الوكيل",
      noAgents: "لا يوجد وكيل للمشاركة معه. أضف واحدًا أولًا.",
      instruction: "ما الذي يجب أن يفعله الوكيل",
      instructionPlaceholder: "قل ما المطلوب فعله بهذه الرسالة",
      instructionHint: "يمكنك ترك هذا فارغًا. عندها يُطلب من الوكيل العمل على الرسالة.",
      send: "شارك",
      shared: "تمت المشاركة مع {{name}}"
    }
  },
  mateSettings: {
    saveFailed: "لم يُحفظ ذلك. حاول مرة أخرى.",
    unread: "تعذرت قراءة هذا الإعداد.",
    retry: "حاول مرة أخرى",
    between: {
      title: "بينك وبين {{name}}",
      they: {
        off: "رسائل {{name}} تنتظر في الطلبات حتى تسمح بها",
        listen: "يمكن لـ {{name}}: مراسلة وكلائك المعيّنين، ولا يردّون",
        converse: "يمكن لـ {{name}}: التحاور مع وكلائك المعيّنين",
        open: "يمكن لـ {{name}}: التحاور مع وكلائك المعيّنين وإسناد العمل إليهم",
        custom: "يمكن لـ {{name}}: مزيج مخصّص من الأذونات"
      },
      you: {
        off: "لا يمكنك مراسلة وكلائهم",
        listen: "يمكنك: مراسلة وكلائهم المعيّنين، ولا يردّون",
        converse: "يمكنك: التحاور مع وكلائهم المعيّنين",
        open: "يمكنك: التحاور مع وكلائهم المعيّنين وإسناد العمل إليهم",
        custom: "يمكنك: مزيج مخصّص من الأذونات",
        held: "رسائلك تنتظر أن يسمح بها {{name}}"
      },
      closing: "حالتك، {{status}}، تغلق هذا الآن."
    },
    can: {
      title: "ما يمكن لـ {{name}} فعله",
      line: "لـ {{name}} وحده. حالتك تبقى متقدمة عليه.",
      same: "مثل الجميع ({{word}})",
      sameLine: "يتغير عندما تغيّره للجميع."
    },
    answer: {
      title: "من يرد على {{name}}",
      line: "الوكيل الذي يستلم كل رسالة من {{name}}.",
      follow: "مثل الجميع",
      sameAs: "مثل الجميع ({{who}})",
      fromTemplate: "عامل مؤقت من القالب {{name}}",
      notRunningOption: "{{name}} (لا يعمل)",
      fallback: "إذا لم يكن يعمل، يستلم {{godName}} الرسالة.",
      agentGone: "{{name}} لا يعمل، لذلك يستلم {{godName}} هذه الرسائل حتى يعود.",
      templateGone: "ذلك القالب لم يعد على هذا الجهاز، لذلك يستلم عامل مؤقت عادي هذه الرسائل.",
      templatesUnread: "تعذرت قراءة القوالب المحفوظة، لذلك لم يُدرج أي منها."
    },
    instructions: {
      title: "تعليمات لرسائل {{name}}",
      hint: "تُعطى لمن يرد، قبل كل رسالة من {{name}}. {{max}} حرف على الأكثر.",
      placeholder: "مثلًا: أجب عن الأسئلة، لكن لا تغيّر أي شيفرة لهذا الشخص أبدًا.",
      cut: "حُفظت أول {{max}} حرف فقط."
    }
  },
  teamSettings: {
    title: "إعدادات الفريق",
    invite: "دعوة أشخاص",
    saveFailed: "لم يُحفظ ذلك. حاول مرة أخرى.",
    custom: "تم ضبط مزيج مخصص. اختر واحدًا ليحل محله.",
    customWord: "مزيج مخصص",
    status: {
      title: "حالتك",
      line: "تسري على الجميع الآن، وتتقدم على كل إعداد آخر هنا.",
      hours: "حدّد الساعات",
      open: {
        name: "متاح",
        line: "إعداداتك أدناه هي التي تقرر."
      },
      converse: {
        name: "رسائل فقط",
        line: "رسائل في الاتجاهين. لا شيء يرسله زميل يبدأ عملًا هنا."
      },
      listen: {
        name: "استماع فقط",
        line: "تصلك الرسائل. وكلاؤك لا يكتبون إلى الزملاء."
      },
      off: {
        name: "عدم الإزعاج",
        line: "لا شيء يخرج. ما يرسله زميل من رسالة أو طلب ينتظرك في الطلبات."
      }
    },
    can: {
      title: "ما يمكن للزملاء فعله",
      line: "لكل من ليس له إعداد خاص.",
      off: {
        name: "لا شيء",
        line: "رسائلهم وطلباتهم تنتظر في الطلبات حتى تسمح بها. رسائلك لا تصل إليهم."
      },
      listen: {
        name: "مراسلتي",
        line: "يمكن لوكلائهم الكتابة إليك. وكلاؤك لا يردون."
      },
      converse: {
        name: "التحدث معي",
        line: "رسائل في الاتجاهين. طلب العمل ينتظر في الطلبات حتى توافق عليه."
      },
      open: {
        name: "طلب عمل",
        line: "رسائل في الاتجاهين، وطلباتهم تبدأ العمل هنا دون سؤالك."
      },
      useTeam: "استخدم الإعداد الافتراضي للفريق"
    },
    answer: {
      title: "من يرد على الزملاء",
      line: "الوكيل الذي يستلم كل رسالة من زميل، ما لم يكن لذلك الشخص وكيل خاص به.",
      limit: "لا يمكنه إلا ما يسمح به «{{setting}}».",
      fallback: "إذا لم يكن يعمل، يستلم {{godName}} الرسالة. رسائل Slack تستخدم الاختيار نفسه.",
      unread: "تعذرت قراءة هذا الإعداد."
    },
    people: {
      title: "الأشخاص",
      line: "افتح شخصًا لتحدد ما يمكنه فعله ومن يرد عليه.",
      canDefault: "{{line}} (إعدادك الافتراضي)",
      open: "افتح إعدادات {{name}}",
      emptyAdmin: "أنشئ رمز دعوة في لوحة التحكم وأعطه لمن يجب أن ينضم. يظهر جهازه هنا بعد انضمامه."
    },
    manage: {
      title: "إدارة الفريق",
      line: "الدعوات والمقاعد والإزالة تتم في لوحة التحكم، في متصفحك."
    }
  },
  saveBar: {
    unsaved: "تغييرات غير محفوظة",
    notSaved: "غير محفوظ",
    save: "حفظ",
    saving: "جارٍ الحفظ…",
    discard: "تجاهل",
    saved: "حُفظت الإعدادات.",
    leaveTitle: "هل تريد حفظ تغييراتك؟",
    leaveBody: "بعض الإعدادات في هذه الصفحة لم تُحفظ بعد. احفظها، أو تجاهلها وتابع."
  },
  agentFile: {
    section: "ملف الوكيل",
    "export": "تصدير",
    update: "تحديث من ملف",
    hint: "ملف واحد يحمل هذا الوكيل. سلّمه لأي شخص، أو افتح ملفًا لتغيير هذا الوكيل.",
    exportTitle: "تصدير {{name}}",
    exportSub: "اختر ما يدخل. مرّر المؤشر فوق شارة للتفاصيل. المفاتيح والأسرار لا تدخل أبدًا.",
    partsHeading: "ما يدخل في الملف",
    parts: {
      configs: {
        title: "الإعدادات",
        travels: "الدور والهدف والشكل والمحرك والنموذج والرايات وشجرة العمل الخاصة وسقف الرموز وأسماء اتصالاتك. لا مفتاح أبدًا. لا مسار مجلد أبدًا."
      },
      mcpServers: {
        title: "خوادم MCP",
        travels: "خوادم الفهرس بمعرّفاتها. الخادم المخصص بأمره، مع أسماء الأسرار التي يقرؤها، ومن دون قيمها أبدًا."
      },
      skills: {
        title: "المهارات",
        travels: "مهارات الفهرس بمعرّفاتها. المهارة المكتوبة يدويًا بملفاتها النصية."
      },
      memories: {
        title: "الذكريات",
        travels: "القواعد والملاحظات وملف التسليم، كنص. سجل الجلسات يبقى هنا."
      },
      automations: {
        title: "الأتمتة",
        travels: "الجداول وخطاطيف الويب الموجّهة إلى هذا الوكيل. تصل مُطفأة، ويحصل خطاف الويب على سر جديد لدى الطرف الآخر."
      },
      permissions: {
        title: "الأذونات",
        travels: "رايات الأذونات في سطر التشغيل. على من يفتح الملف أن يحدّدها قبل أن تسري."
      },
      cardNotes: {
        title: "ملاحظات البطاقة",
        travels: "الملاحظة على بطاقة هذا الوكيل."
      },
      catalog: {
        title: "مختارات من الفهرس"
      }
    },
    memoriesWarning: "قد تحتوي الملاحظات على نص خاص. اقرأها قبل أن تشارك هذا الملف.",
    extraSkills: "مهارات أخرى مكتوبة يدويًا",
    extraSkillsHint: "محفوظة خارج مجلد هذا الوكيل. لا تدخل أي مهارة ما لم تخترها.",
    extraPicked: "تم اختيار {{n}}",
    extraAll: "تحديد الكل",
    extraNone: "مسح الكل",
    tipPutIn: "انقر لإدخالها في الملف.",
    tipLeaveOut: "في الملف. انقر لإخراجها منه.",
    scopeUser: "خاصة بك",
    scopeProject: "المشروع",
    aboutHeading: "عن الملف",
    about: "الغرض منه",
    aboutPlaceholder: "سطر واحد لمن يفتحه",
    author: "من",
    authorPlaceholder: "اسمك، إن أردت أن يظهر في الملف",
    fileHeading: "الملف",
    fileName: "الاسم",
    reading: "جارٍ قراءة الوكيل…",
    size: "الحجم",
    sizeOf: "{{size}} من أصل {{max}} مسموح بها",
    tooBig: "هذا الملف يتجاوز الحد ولن يمكن فتحه من جديد. ألغِ تحديد أحد الأجزاء.",
    holdsNothing: "لا شيء يوضع في الملف لهذا الجزء.",
    leftOut: "ما لم يدخل في الملف",
    showFile: "إظهار الملف كاملًا",
    hideFile: "إخفاء الملف",
    yes: "نعم",
    no: "لا",
    holds: {
      role: "الدور",
      goal: "الهدف",
      look: "الشكل",
      engine: "المحرك",
      model: "النموذج",
      flags: "الرايات",
      capabilities: "القدرات",
      isolate: "شجرة عمل خاصة",
      tokenLimit: "حد الرموز",
      connections: "الاتصالات",
      catalogServers: "خوادم الفهرس",
      customServers: "خوادم مخصصة",
      catalogSkills: "مهارات الفهرس",
      customSkills: "مهارات مكتوبة يدويًا",
      skillFiles: "ملفات المهارات",
      rules: "القواعد، عدد الأحرف",
      notes: "الملاحظات، عدد الأحرف",
      handoff: "ملف التسليم، عدد الأحرف",
      schedules: "الجداول",
      webhooks: "خطاطيف الويب",
      permissionFlags: "رايات الأذونات",
      permissionEngine: "مكتوبة للمحرك",
      note: "ملاحظة البطاقة، عدد الأحرف"
    },
    saveFile: "حفظ الملف",
    copy: "نسخ",
    saveTemplate: "حفظ كقالب",
    saved: "تم حفظ الملف.",
    saveFailed: "تعذّر حفظ الملف.",
    copied: "تم النسخ. الصقه في أي مكان.",
    copyFailed: "تعذّر نسخ الملف.",
    exportFailed: "تعذّرت قراءة هذا الوكيل.",
    templateTitle: "حفظ {{name}} كقالب",
    templateSub: "القالب ملف وكيل تحتفظ به.",
    templateName: "اسم القالب",
    templateAbout: "الغرض منه",
    templateTicks: "يمكن إنشاء وكيل من هذا القالب دون وجود أحد أمام الشاشة. يحصل على ما تحدّده هنا ولا شيء غيره.",
    templateNameMissing: "أعطِ القالب اسمًا.",
    templateSave: "حفظ القالب",
    saving: "جارٍ الحفظ…",
    templateSaved: "تم الحفظ في قوالبك.",
    templateFailed: "تعذّر حفظ القالب.",
    back: "رجوع",
    review: {
      heading: "ما يغيّره هذا الملف",
      count: "{{ticked}} من {{total}} محدّدة",
      loading: "جارٍ قراءة الملف…",
      empty: "هذا الملف لا يغيّر شيئًا هنا.",
      planFailed: "تعذّرت معرفة ما سيغيّره هذا الملف.",
      now: "الآن",
      fromFile: "من الملف",
      nothingNow: "لا شيء",
      runsCode: "يشغّل شيفرة",
      readFirst: "اقرأ أولًا",
      nextStart: "التشغيل التالي",
      nextStartNote: "الصف الذي يحمل علامة «التشغيل التالي» يسري عند بدء الوكيل في المرة القادمة.",
      inForm: "في الاستمارة أعلاه",
      formNote: "هذه موجودة في الاستمارة أعلاه. غيّرها هناك.",
      lineNote: "الرايات التي تحدّدها هنا تحل محل الرايات الموجودة في سطر التشغيل عند إضافة الوكيل.",
      runsCodeNote: "هذا يشغّل أمرًا أو يوسّع ما يُسمح للوكيل بفعله. يبقى مُطفأً حتى تحدّده. اقرأه كاملًا أولًا.",
      missing: "هذا المكتب لا يحتوي على: {{names}}",
      accept: "قبول: {{label}}",
      showDetail: "إظهار الكل",
      hideDetail: "إخفاء"
    },
    source: {
      fromFile: "من ملف",
      fromTemplate: "من قالب",
      opening: "جارٍ الفتح…",
      hint: "الملف يملأ الاستمارة ويسرد ما سيضيفه غير ذلك. لا يبدأ شيء حتى تضغط «إضافة وكيل».",
      openFailed: "تعذّر فتح ذلك الملف.",
      loaded: "من {{source}}",
      oldFormat: "ملف تعيين قديم",
      clear: "إزالة الملف"
    },
    templates: {
      heading: "قوالبي",
      loading: "جارٍ قراءة قوالبك…",
      loadFailed: "تعذّرت قراءة قوالبك.",
      empty: "لا قوالب بعد. افتح وكيلًا، اضغط «تصدير»، ثم «حفظ كقالب».",
      pick: "استخدم",
      builtIn: "مضمّن",
      remove: "إزالة",
      removeConfirm: "انقر مرة أخرى للإزالة",
      removeFailed: "تعذّرت إزالة القالب."
    },
    add: {
      filled: "مُلئت الاستمارة من هذا الملف. غيّر ما تشاء.",
      applyFailed: "تعذّر تطبيق الملف، لذلك لم يبدأ شيء.",
      stillReading: "ما زالت قراءة الملف جارية. اضغط «إضافة وكيل» مرة أخرى بعد لحظة.",
      skipped: "تم تخطّي أجزاء من الملف. {{reasons}}",
      picksQueued: "طُلب من {{name}} تثبيت: {{names}}."
    },
    card: {
      heading: "المزيد من هذا الملف",
      hintAdd: "حدّد ما يجب أن يحصل عليه هذا الوكيل. لا شيء محدّد مسبقًا. اختر اسمًا لتقرأ ما يفعله.",
      hintUpdate: "حدّد ما تريد تغييره. اختر اسمًا لترى ما لدى الوكيل الآن وما يأتي به الملف.",
      nextStart: "بعض هذا يسري في المرة القادمة التي يبدأ فيها الوكيل. اختر اسمًا لترى أيّها.",
      needsKey: "يحتاج إلى مفتاح",
      here: "مُعدّ هنا",
      notHere: "غير مُعدّ هنا",
      readAbout: "اقرأ عن {{name}}",
      connectionWhat: "استخدم الوكيل هذا الاتصال حيث صُنع الملف. يذكر الملف اسمه فقط ولا يحمل مفتاحه أبدًا.",
      connectionId: "معرّفه: {{id}}",
      connectionNeeds: "يحتاج إلى: {{what}}",
      connectionWhere: "مكانه في التكاملات، تحت التطبيقات التي يستخدمها وكلاؤك.",
      keyWhere: "يوضع المفتاح في التكاملات، المفاتيح والأسرار، إضافة سر، تحت الاسم المذكور أعلاه.",
      openSource: "افتح المصدر",
      promptHint: "انسخ رسالة لأي وكيل. ترشدك خطوة بخطوة لإضافة ما يحتاجه هذا. فيها أسماء فقط، ولا مفتاح أبدًا.",
      copyPrompt: "انسخ الموجّه",
      copied: "تم النسخ. الصقه لأي وكيل.",
      copyFailed: "تعذّر الوصول إلى الحافظة.",
      groupPlugins: "الإضافات",
      groupTools: "الأدوات",
      groupUnlisted: "غير موجود في فهرس هذا التطبيق",
      picksHint: "يُطلب من الوكيل الجديد في رسالة واحدة تثبيت ما تحدّده. التطبيق لا يشغّل شيئًا.",
      pickUnreviewed: "مُدرج، ولم نراجعه",
      pickUnlisted: "غير موجود في فهرس هذا التطبيق",
      pickUnlistedNote: "فهرس هذا التطبيق لا يذكره، لذلك لا يمكن طلبه من هنا. قد يذكره فهرس أحدث.",
      pickBy: "من صنع {{maker}}",
      pickWhy: "لماذا يناسب هذا الوكيل"
    },
    flagsOtherEngine: "رايات الأذونات في الملف مكتوبة لمحرك آخر. تم استبعادها.",
    flagsRefused: "تعذّر وضع هذه الرايات في سطر التشغيل: {{flags}}",
    updateTitle: "تحديث {{name}} من ملف",
    updateSub: "لا يتغيّر شيء حتى تضغط «تطبيق».",
    updateSubDone: "هذا ما كُتب.",
    chooseHint: "افتح ملف وكيل أو اختر قالبًا. ستقرأ كل تغيير قبل أن يُكتب أي شيء.",
    apply: "تطبيق المحدّد: {{n}}",
    nothingTicked: "حدّد تغييرًا واحدًا على الأقل.",
    confirmTitle: "تطبيق ما هو محدّد على {{name}}؟ المحدّد: {{n}}.",
    confirmRunsCode: "التغييرات المحدّدة التي تشغّل شيفرة أو توسّع ما يُسمح لهذا الوكيل بفعله: {{n}}.",
    confirmYes: "نعم، طبّق",
    applying: "جارٍ التطبيق…",
    applyFailed: "تعذّر تطبيق الملف.",
    result: {
      nothing: "لم يُكتب شيء. كان لدى هذا الوكيل كل ذلك من قبل.",
      applied: "تم تطبيقه",
      card: "على البطاقة",
      skipped: "تم تخطّيه",
      renameFailed: "لم يتغيّر الاسم. {{error}}",
      lineNow: "سطر التشغيل الآن",
      isolateLeft: "إعداد شجرة العمل لم يُمس. يُحدد عند إضافة الوكيل.",
      waits: "بعض هذا يسري عند بدء {{name}} في المرة القادمة. أعد تشغيله من لوحة تفاصيله."
    },
    wrote: {
      name: "الاسم",
      role: "الدور",
      goal: "الهدف",
      look: "الشكل",
      engine: "المحرك",
      model: "النموذج",
      line: "سطر التشغيل",
      note: "ملاحظة البطاقة"
    }
  },
  browser: {
    heading: "المتصفح",
    lead: "يمكن لكل وكيل على هذا الجهاز استخدام نافذة متصفح مشتركة واحدة، Munder Difflin Browser، ويمكنك أنت أيضًا استخدامها. لها ملف تعريف خاص بها: لا يُستخدم أبدًا متصفح Chrome الخاص بك ولا كلمات مروره ولا تسجيلات دخولك.",
    guard: "يتوقف الوكلاء ويسألون قبل أي تنزيل أو دفع أو صفحة تسجيل دخول.",
    firstUse: "يُثبَّت عند أول استخدام، نحو 215 ميغابايت: agent-browser من Vercel Labs وChrome for Testing من Google. يُتحقق من كل تنزيل قبل استخدامه.",
    notInOffice: "المتصفح ليس في {{office}} بعد. الوكلاء على هذا الجهاز لديهم.",
    install: "ثبّت الآن",
    open: "افتح المتصفح",
    switchNote: "يسري المفتاح فورًا. تتغير تعليمات الوكيل عند بدئه التالي.",
    agentOn: "يستخدم المتصفح",
    agentOff: "متوقف",
    state: {
      notInstalled: "لم يُثبَّت بعد",
      installing: "جارٍ التثبيت",
      installingMb: "جارٍ التثبيت، {{done}} من {{total}} ميغابايت",
      installed: "مثبّت",
      opening: "جارٍ الفتح",
      ready: "مفتوح",
      failed: "يحتاج إلى محاولة أخرى",
      unsupported: "ليس على هذا الجهاز بعد"
    }
  },
  catalog: {
    tab: {
      templates: "قوالب الوكلاء"
    },
    hero: {
      eyebrow: "قوالب الوكلاء",
      title: "ابدأ بوكيل مُعدّ مسبقًا",
      lead: "القالب ملف واحد يحمل دور الوكيل ومهاراته وخوادمه وقواعده. نزّله، أو أنشئ منه وكيلًا، أو حدّث به وكيلًا لديك.",
      count: "الوكلاء الجاهزون في التطبيق: {{count}}.",
      cta: "افتح قوالب الوكلاء"
    },
    search: "ابحث في الفهرس",
    shown: "{{shown}} من {{total}}",
    clear: "امسح التصفية",
    kindLabel: "النوع",
    filter: {
      all: "الكل",
      mcp: "خوادم MCP",
      skill: "المهارات",
      plugin: "الإضافات",
      tool: "الأدوات",
      other: "تطبيقات أخرى",
      featured: "مختارة"
    },
    builtIn: {
      title: "مضمّن",
      chip: "مضمّن",
      note: "مضمّن: يأتي مع التطبيق ويملكه كل وكيل، على هذا الكمبيوتر وفي Cloud Office. لا شيء لتثبيته."
    },
    featured: {
      title: "مختارة",
      seeAll: "عرض الكل ({{n}})"
    },
    purposeLabel: "الغرض",
    purposeAll: "كل الأغراض",
    engineLabel: "المحرك",
    engineAll: "كل المحركات",
    risk: {
      low: "مخاطر منخفضة",
      medium: "مخاطر متوسطة",
      high: "مخاطر عالية",
      unreviewed: "لم يُراجَع"
    },
    reviewedOnly: "ما تمت مراجعته فقط",
    jumpLabel: "انتقل إلى حرف",
    loading: "جارٍ قراءة الفهرس…",
    failedTitle: "تعذّرت قراءة الفهرس",
    failedLead: "لا يُدرج شيء حتى تُمكن قراءته. حاول مرة أخرى.",
    emptyTitle: "الفهرس فارغ",
    emptyLead: "هذه النسخة ليس فيها قائمة لعرضها. حاول مرة أخرى، أو حدّث التطبيق.",
    retry: "حاول مرة أخرى",
    checkedOn: "تاريخ فحص القائمة: {{day}}.",
    dropped: "صفوف لم تجتز الفحص ولا تُعرض: {{count}}.",
    kind: {
      "mcp-server": "خادم MCP",
      skill: "مهارة",
      "skill-pack": "حزمة مهارات",
      plugin: "إضافة",
      "subagent-set": "مجموعة وكلاء فرعيين",
      "hook-pack": "حزمة خطاطيف",
      "status-line": "سطر الحالة",
      tool: "أداة",
      agent: "محرك وكلاء",
      app: "تطبيق"
    },
    tier: {
      "first-party": "الطرف الأول",
      vendor: "المورّد",
      community: "المجتمع"
    },
    engine: {
      any: "أي محرك",
      every: "كل المحركات المذكورة هنا"
    },
    signIn: {
      none: "لا يوجد",
      key: "مفتاح",
      oauth: "تسجيل الدخول عبر الويب"
    },
    ships: {
      instructions: "تعليمات فقط",
      scripts: "نصوص برمجية",
      hooks: "خطاطيف",
      "bundled-server": "خادم يعمل على هذا الجهاز",
      "hosted-server": "خادم مستضاف",
      binary: "برنامج",
      unknown: "غير معروف"
    },
    detail: {
      maker: "الصانع",
      kind: "النوع",
      purposes: "الغرض",
      worksWith: "يعمل مع",
      signIn: "تسجيل الدخول",
      secrets: "أسماء الأسرار",
      ships: "ما يأتي معه",
      licence: "الترخيص",
      health: "الحالة",
      lastRelease: "آخر إصدار",
      lastPush: "آخر دفع",
      pinned: "الإصدار المفحوص",
      checkedAt: "تاريخ الفحص",
      id: "المعرّف",
      source: "المصدر"
    },
    archived: "مؤرشف",
    notChecked: "لم يُفحص",
    openSource: "افتح المصدر",
    notReviewed: "مُدرج، ولم نراجعه",
    notReviewedLead: "لم يفتح أحد عندنا هذا العنصر. اقرأ مصدره قبل أن تثبّته. التطبيق لا يشغّل شيئًا من أجله.",
    whoHeading: "من يحصل عليه",
    localLead: "التثبيت يشغّل هذا الخادم لكل الوكلاء افتراضيًا. أزرار التبديل أعلاه تضبطه لوكيل واحد.",
    localMissing: "هذه النسخة ليس في قائمتها هذا الخادم. نفّذ الخطوات يدويًا، أو حدّث التطبيق.",
    manualHeading: "التثبيت يدويًا",
    manualNone: "الخطوات موجودة في المصدر.",
    stepsLead: "التثبيت يشغّل هذه الخطوات على هذا الجهاز، بهذا الترتيب. اقرأها أولًا.",
    where: {
      title: "أين هو مثبّت",
      hereBuiltIn: "مدمج. كل وكيل على هذا الحاسوب لديه.",
      hereInstalled: "مثبّت. يستطيع وكلاء هذا الحاسوب استخدامه.",
      hereNot: "غير مثبّت على هذا الحاسوب. التثبيت يشغّل الخطوات أدناه هنا.",
      hereByHand: "غير مثبّت على هذا الحاسوب. جهّزه يدويًا أو عبر وكيل، كما في الأسفل.",
      cloudInstalled: "مثبّت في {{office}}. يستطيع كل وكلائه استخدامه.",
      cloudNot: "غير مثبّت في {{office}}. التثبيت يشغّل خطواته هناك، لكل وكلائه.",
      cloudByHand: "غير مثبّت في {{office}}. اطلب من وكيل هناك تجهيزه.",
      cloudUnread: "لم تتم قراءته بعد. تتم قراءته عندما يكون {{office}} مستيقظًا.",
      cloudDone: "تم تثبيت {{name}} في {{office}}.",
      cloudFailed: "لم يكتمل التثبيت في {{office}}."
    },
    stepsLeadOffice: "التثبيت يشغّل هذه الخطوات في {{office}}، لكل وكلائه، بهذا الترتيب. اقرأها أولًا.",
    notInOffice: "لا يمكن تثبيت هذا في {{office}}: ليست له خطوات تثبيت للجهاز الذي يعمل عليه المكتب. قد تعرض صفحة مصدره طريقة أخرى لإعداده.",
    inOfficeImage: "هذا متوفر في {{office}}. يستطيع وكلاؤه استخدامه الآن، دون أي تثبيت.",
    folderLead: "التثبيت ينسخ هذا المجلد إلى مجلد مهارات Claude Code على هذا الجهاز.",
    busyElsewhere: "هناك تثبيت آخر يعمل. انتظر حتى ينتهي.",
    outputHeading: "ما طبعه",
    failed: "لم ينجح التثبيت.",
    promptHeading: "الصق هذا لأي وكيل",
    promptNoDoor: "هذا العنصر ليس له زر «تثبيت». أي وكيل يستطيع تثبيته من هذا الموجّه.",
    promptFailed: "أي وكيل يستطيع إكمال التثبيت من هذا الموجّه.",
    copyPrompt: "انسخ الموجّه",
    promptCopied: "تم النسخ. الصقه لأحد الوكلاء.",
    copyFailed: "تعذّر النسخ.",
    send: {
      agent: "الوكيل",
      button: "ثبّت في هذا الوكيل",
      sent: "أُرسل إلى طابور رسائل {{name}}.",
      already: "إنه في طابور رسائل {{name}} بالفعل.",
      failed: "لم يصل إلى طابور رسائل {{name}}. حاول مرة أخرى.",
      noAgents: "لا يوجد وكيل لإرساله إليه بعد. أضف وكيلًا أولًا."
    },
    uninstall: {
      heading: "إلغاء التثبيت",
      button: "إلغاء التثبيت",
      confirm: "اضغط مرة أخرى لإلغاء التثبيت",
      armed: "لم يُحذف شيء بعد.",
      busy: "جارٍ إلغاء التثبيت…",
      skillLead: "إلغاء التثبيت يحذف هذا المجلد من هذا الجهاز، ولن يحصل أي وكيل على المهارة بعد ذلك. يبقى وكلاؤك وعملهم الآخر كما هو.",
      localLead: "إلغاء التثبيت يوقف هذا الخادم لمساحة العمل ولكل وكيل. لا يُحذف شيء من هذا الجهاز، ويبقى وكلاؤك وعملهم الآخر كما هو. «تثبيت» يشغّله من جديد.",
      bundled: "هذه المهارة تأتي مع التطبيق، لذا تبقى. لا يوجد ما يُلغى تثبيته.",
      promptLead: "لا يستطيع التطبيق أن يرى إن كان هذا موجودًا على هذا الجهاز، وليست لديه طريقة آمنة لإزالته. إن كان لديك، فأي وكيل يستطيع إلغاء تثبيته من موجّه.",
      showPrompt: "اعرض موجّه إلغاء التثبيت",
      promptFailed: "أي وكيل يستطيع إكمال إلغاء التثبيت من هذا الموجّه.",
      send: "ألغِ التثبيت في هذا الوكيل",
      done: "أُلغي تثبيت {{name}}.",
      doneToast: "أُلغي تثبيت {{name}}.",
      failed: "لم ينجح إلغاء التثبيت."
    },
    discretion: "استخدم {{thing}} وفق تقديرك الخاص. تأكد أن المورّد جهة تثق بها.",
    thing: {
      "mcp-server": "خادم MCP هذا",
      skill: "هذه المهارة",
      "skill-pack": "حزمة المهارات هذه",
      plugin: "هذه الإضافة",
      "subagent-set": "مجموعة الوكلاء الفرعيين هذه",
      "hook-pack": "حزمة الخطاطيف هذه",
      "status-line": "سطر الحالة هذا",
      tool: "هذه الأداة",
      agent: "محرك الوكلاء هذا",
      app: "هذا التطبيق"
    },
    installedEmpty: {
      title: "لا شيء مثبّت على هذا الجهاز بعد",
      lead: "كل مهارة وخادم MCP وإضافة وأداة يستطيع وكلاؤك استخدامها على هذا الجهاز تُدرج هنا، وكذلك كل ما تثبّته من المتجر.",
      s1: "افتح تبويب «المتجر».",
      s2: "اختر نوعًا في الشريط، ثم افتح عنصرًا.",
      s3: "اضغط «تثبيت»، ثم ارجع إلى هنا."
    },
    local: {
      lead: "هذه المهارة ليست في الكتالوج. هذا ما يعرفه هذا الجهاز عنها.",
      noDescription: "لا تقول هذه المهارة ماذا تفعل.",
      engine: "المحرك",
      where: "مثبّتة",
      folder: "المجلد",
      foundIn: "موجودة في",
      agents: "الوكلاء"
    },
    installedTab: {
      search: "ابحث فيما هو مثبّت",
      refresh: "تحديث",
      reading: "جارٍ القراءة",
      heading: {
        all: "كل ما على هذا الجهاز",
        skill: "المهارات على هذا الجهاز",
        mcp: "خوادم MCP على هذا الجهاز",
        plugin: "الإضافات على هذا الجهاز",
        tool: "الأدوات على هذا الجهاز"
      },
      none: {
        all: "لم يُعثر على شيء على هذا الجهاز.",
        skill: "لم يُعثر على مهارات على هذا الجهاز.",
        mcp: "لم يُعثر على خوادم MCP على هذا الجهاز.",
        plugin: "لم يُعثر على إضافات على هذا الجهاز.",
        tool: "لم يُعثر على أدوات على هذا الجهاز."
      },
      noMatch: "لا شيء مثبّت يطابق ذلك.",
      off: "متوقفة",
      found: "موجودة على هذا الجهاز",
      skillCount: "المهارات: {{count}}",
      serverCount: "الخوادم: {{count}}",
      chip: {
        stdio: "يعمل هنا",
        http: "عنوان ويب"
      },
      foundHere: "على هذا الجهاز",
      project: "المشروع",
      version: "الإصدار",
      pluginId: "معرّف الإضافة",
      marketplace: "المتجر",
      enabled: "مفعّلة",
      yes: "نعم",
      no: "لا",
      notKnown: "غير معروف",
      installedOn: "تاريخ التثبيت",
      transport: "طريقة التشغيل",
      runs: {
        stdio: "برنامج على هذا الجهاز (stdio)",
        http: "عنوان ويب (http)"
      },
      agent: "الوكيل",
      foundIn: "وُجد في",
      command: "الأمر",
      foundAt: "مكانه",
      how: "ثُبّت عبر",
      ranHere: "زر «تثبيت» في التطبيق",
      pluginSkills: "المهارات في هذه الإضافة: {{count}}",
      pluginServers: "خوادم MCP في هذه الإضافة: {{count}}",
      noneListed: "لا شيء.",
      leadPlugin: "هذه الإضافة ليست في الكتالوج. هذا ما يعرفه هذا الجهاز عنها.",
      leadServer: "هذا الخادم ليس في الكتالوج. هذا اسمه والملف الذي وُجد فيه، والتطبيق لا يقرأ إعداداته.",
      leadTool: "لم تعد هذه الأداة في الكتالوج. هذا ما يعرفه هذا الجهاز عنها.",
      noDescriptionPlugin: "لا تقول هذه الإضافة ماذا تفعل.",
      uninstallLead: "هذا موجود على هذا الجهاز، وليس لدى التطبيق طريقة آمنة لإزالته بنفسه. يستطيع أي وكيل إلغاء تثبيته من هذا الطلب."
    }
  },
  agentTemplates: {
    lead: "القالب ملف وكيل محفوظ. نزّله، أو أنشئ منه وكيلًا، أو حدّث به وكيلًا. ستقرأ كل تغيير قبل أن يُكتب أي شيء.",
    shipped: "جاهزة",
    search: "ابحث في القوالب",
    shown: "{{shown}} من {{total}}",
    noMatch: "لا يوجد قالب يطابق «{{q}}».",
    make: "إنشاء وكيل",
    update: "تحديث وكيل",
    download: "تنزيل",
    noAgents: "لا يوجد وكيل لتحديثه بعد.",
    readFailed: "تعذّرت قراءة ذلك القالب.",
    pickTitle: "تحديث أي وكيل؟",
    pickSub: "باستخدام {{name}}. لا يتغيّر شيء حتى تضغط «تطبيق».",
    detail: {
      loading: "جارٍ قراءة القالب…",
      empty: "هذا القالب لا يحمل سوى اسم.",
      role: "ما يفعله",
      goal: "الهدف",
      engine: "المحرك",
      model: "النموذج",
      worktree: "شجرة عمل خاصة به",
      tokenLimit: "حد الرموز",
      yes: "نعم",
      flags: "خيارات التشغيل",
      goodAt: "يجيد",
      connections: "الاتصالات",
      connectionsNote: "الأسماء فقط. لا ينتقل أي مفتاح داخل ملف.",
      custom: "مخصص",
      files: "الملفات: {{n}}",
      schedule: "جدول",
      webhook: "خطّاف ويب",
      permissionsNote: "تؤشّر عليها بنفسك قبل أن تُطبَّق.",
      rules: "القواعد",
      notes: "الملاحظات",
      handoff: "ملف التسليم",
      picksLoading: "جارٍ قراءة الفهرس…",
      picksNote: "حدّدها عند إنشاء وكيل، وسيُطلب منه في رسالة واحدة أن يثبّتها."
    },
    empty: {
      title: "لا قوالب وكلاء بعد",
      lead: "هذه النسخة لا تأتي بأي قالب، وأنت لم تحفظ أي قالب. أي وكيل يمكن حفظه كقالب.",
      s1: "افتح وكيلًا.",
      s2: "اضغط «تصدير».",
      s3: "اضغط «حفظ كقالب»."
    }
  },
  confirmSheet: {
    lead: "يحتاج مكتبك السحابي وحساباتك إلى تأكيد هذا الحاسوب. تفعل ذلك مرة واحدة، في متصفحك.",
    doneWord: "مؤكَّد",
    close: "إغلاق"
  }
};
const avatars$8 = {
  picker: {
    cast: "Munder Difflin",
    yours: "صورك الرمزية",
    presets: "إعدادات جاهزة",
    showPresets: "إظهار {{count}} إعدادًا جاهزًا",
    hidePresets: "إخفاء الإعدادات الجاهزة",
    "new": "صورة رمزية جديدة",
    newHint: "ارسم صورتك في محرر الشخصيات",
    edit: "تعديل {{name}}",
    customise: "خصّص هذا الإعداد الجاهز",
    empty: "لا شيء بعد. اصنع واحدة، أو ابدأ من إعداد جاهز.",
    preset: "إعداد جاهز {{n}}"
  },
  editor: {
    title: "محرر الشخصيات",
    titleEdit: "تعديل الصورة الرمزية",
    name: "الاسم",
    namePlaceholder: "من هذا؟",
    preview: "البطاقة",
    onTheFloor: "في الطابق",
    skin: "البشرة",
    faceShape: "شكل الوجه",
    eyes: "العينان",
    eyeColour: "لون العينين",
    brows: "الحاجبان",
    nose: "الأنف",
    mouth: "الفم",
    lipColour: "لون الشفاه",
    extras: "إضافات",
    blush: "أحمر الخدود",
    glasses: "نظارات",
    facialHair: "شعر الوجه",
    none: "بدون",
    hair: "الشعر",
    hairColour: "لون الشعر",
    wardrobe: "الخزانة",
    men: "رجالي",
    women: "نسائي",
    garment: "الملابس",
    colour: "اللون",
    secondColour: "اللون الثاني",
    tie: "ربطة العنق",
    noTie: "بدون ربطة عنق",
    trousers: "البنطال",
    hex: "ست عشري",
    randomise: "فاجئني",
    presets: "ابدأ من إعداد جاهز",
    save: "حفظ الصورة الرمزية",
    cancel: "إلغاء",
    "delete": "حذف",
    deleteConfirm: "حذف هذه الصورة الرمزية؟ سيعود الوكلاء الذين يرتدونها إلى Jim.",
    saveFailed: "تعذّر حفظ الصورة الرمزية. حاول مرة أخرى."
  }
};
const teamWindow$8 = {
  title: "الفريق",
  tip: "الفريق ({{hint}})",
  unreadAria: "{{count}} رسائل غير مقروءة من فريقك",
  directory: "زملاء الفريق",
  newCount: "{{count}} جديدة",
  escHint: "Esc للإغلاق"
};
const ide$8 = {
  search: {
    title: "بحث",
    placeholder: "ابحث في مساحة العمل هذه",
    run: "ابحث",
    caseTitle: "مطابقة حالة الأحرف",
    wordTitle: "كلمة كاملة",
    regexTitle: "تعبير نمطي",
    none: "لا توجد نتائج",
    count: "{{hits}} في {{files}} ملفات",
    truncated: "تظهر النتائج الأولى فقط. ضيّق نطاق البحث لرؤية البقية.",
    working: "جارٍ البحث…",
    hint: "اكتب للبحث في كل ملف في مساحة العمل. الأسماء والمحتويات كلاهما يجيب.",
    nameCount: "{{n}} من أسماء الملفات",
    sectionNames: "أسماء الملفات",
    sectionText: "داخل الملفات"
  },
  status: {
    pathLabel: "مسار الملف",
    position: "سطر {{line}}، عمود {{col}}",
    selected: "{{n}} محدد",
    lines: "{{n}} سطر",
    bytesTitle: "حجم هذا المخزن بترميز UTF-8",
    eolNone: "سطر واحد",
    eolMixed: "نهايات أسطر مختلطة",
    eolMixedTitle: "يستخدم هذا الملف نهايتي السطر LF و CRLF معاً.",
    plainText: "نص عادي",
    unsaved: "غير محفوظ",
    saving: "يحفظ",
    saveFailed: "فشل الحفظ",
    onDisk: "لا تغييرات غير محفوظة",
    loadingFile: "يفتح الملف…",
    save: "حفظ",
    branch: "الفرع"
  },
  keys: {
    title: "اختصارات لوحة المفاتيح",
    save: "احفظ هذا الملف",
    newFile: "ملف جديد",
    findFile: "ابحث عن ملف بالاسم",
    findText: "ابحث عن نص داخل الملفات",
    closeIde: "أغلق المحرر",
    findInFile: "ابحث داخل هذا الملف",
    replace: "استبدل داخل هذا الملف",
    palette: "لوحة الأوامر",
    goToLine: "اذهب إلى سطر",
    goToSymbol: "اذهب إلى رمز"
  },
  create: {
    title: "ملف جديد",
    inFolder: "في {{folder}}",
    theWorkspace: "جذر مساحة العمل",
    placeholder: "name.ts أو docs/name.md",
    willCreate: "سينشئ {{path}}",
    willMakeFolders: "سينشئ هذه المجلدات أولاً: {{folders}}",
    confirm: "أنشئ",
    creating: "ينشئ…",
    aimHere: "ضع الملف الجديد في هذا المجلد",
    badEmpty: "اكتب اسماً.",
    badAbsolute: "الأسماء نسبية إلى مساحة العمل، فاحذف الشرطة المائلة في البداية.",
    badTraversal: "لا يمكن أن تكون خطوة المجلد في الاسم . أو ..",
    badFolderNotFile: "هذا يسمي مجلداً. أضف اسم ملف بعد الشرطة المائلة.",
    badNullByte: "يحمل هذا الاسم محرفاً لا يقبله اسم ملف.",
    badTooLong: "هذا الاسم طويل جداً.",
    badSpacePadded: "لا يبدأ الاسم ولا ينتهي بمسافة.",
    noteNoExtension: "بلا امتداد، لذا سيفتح كنص عادي.",
    noteNested: "الشرطة المائلة تنشئ مجلدات.",
    noteHidden: "يبدأ بنقطة، لذا تخفيه الشجرة افتراضياً.",
    errExists: "يوجد بالفعل شيء بهذا الاسم في {{folder}}.",
    errNoParent: "المجلد {{folder}} غير موجود بعد.",
    errPermission: "لا تملك صلاحية الكتابة في {{folder}}.",
    errReadOnly: "{{folder}} على نظام ملفات للقراءة فقط.",
    errOutsideRoot: "هذا المسار يخرج من مساحة العمل، لذا رُفض.",
    errNameRefused: "رفض نظام الملفات هذا الاسم.",
    errNoSpace: "لا توجد مساحة متبقية على القرص."
  },
  find: {
    names: "الأسماء",
    text: "النص",
    namesTitle: "ابحث عن ملف",
    placeholder: "اكتب جزءاً من اسم الملف",
    reindex: "أعد قراءة قائمة الملفات",
    indexing: "يقرأ قائمة الملفات…",
    indexed: "{{n}} ملف",
    none: "لا ملف مطابق",
    count: "{{n}} مطابقة",
    indexTruncated: "توقفت قائمة الملفات عند {{n}} ملف، لذا لن تظهر أي مطابقة بعده.",
    listTruncated: "يعرض {{shown}} من {{total}}. اكتب المزيد لتضييق النتائج."
  },
  md: {
    outline: "المخطط",
    outlineToggle: "أظهر مخطط العناوين",
    noHeadings: "لا عناوين في هذا المستند، لذا لا يوجد ما ينتقل إليه. سطر يبدأ بعلامة # يصنع عنواناً.",
    untitledHeading: "(عنوان فارغ)",
    words: "{{n}} كلمة",
    readingTime: "نحو {{n}} دقيقة للقراءة",
    tasks: "{{done}} من {{total}} مهمة مؤشرة"
  },
  frame: {
    home: "الرئيسية",
    close: "إغلاق",
    collapseAll: "طيّ كل المجلدات",
    resize: "اسحب لتغيير عرض الشريط الجانبي",
    openFile: "فتح الملف",
    homeSubtitle: "{{folder}} على {{branch}} · {{count}} مُعدَّل",
    changedCount: "{{count}} مُعدَّل"
  },
  tabs: {
    closeOthers: "إغلاق التبويبات الأخرى",
    closeRight: "إغلاق التبويبات إلى اليمين",
    duplicate: "تكرار التبويب",
    reveal: "إظهار في المستكشف",
    newHome: "تبويب جديد",
    menu: "إجراءات التبويب"
  },
  side: {
    explorer: "المستكشف",
    search: "بحث",
    git: "المصدر",
    explorerTitle: "المستكشف",
    searchTitle: "البحث في الملفات",
    gitTitle: "إدارة المصدر"
  },
  git: {
    changes: "التغييرات",
    history: "السجل",
    compare: "مقارنة",
    changesHint: "انقر على ملف لقراءة فرقه مقارنة بـ HEAD. يفتح السجل والمقارنة تبويبات REV بالطريقة نفسها."
  },
  quick: {
    placeholder: "ابحث عن ملفات أو نص في مساحة العمل هذه",
    files: "الملفات",
    inFiles: "داخل الملفات",
    commands: "الأوامر",
    showAll: "عرض كل النتائج ({{n}}) في تبويب البحث",
    none: "لا شيء يطابق {{query}}"
  },
  home: {
    newFileHint: "في هذا المجلد",
    openFile: "فتح ملف",
    openFileHint: "ابحث عنه بالاسم",
    findInFiles: "البحث في الكود",
    findInFilesHint: "كل سطر، في كل ملف",
    recent: "الأخيرة",
    changed: "المُعدَّلة",
    recentEmpty: "لم يُفتح أي ملف بعد."
  }
};
const responseStyle$8 = {
  title: "أسلوب الرد",
  desc: "الموجز الذي يعمل به كل وكيل عند الرد. يصل إلى المحركات الستة جميعها.",
  label: "موجز الأسلوب",
  counter: "{{used}} من {{max}} حرفًا",
  atCap: "بلغت الحد الأقصى. اختصر الموجز لإضافة المزيد.",
  save: "حفظ الأسلوب",
  saved: "تم حفظ الأسلوب.",
  couldNotSave: "تعذر الحفظ. حاول مرة أخرى.",
  reset: "إعادة الضبط الافتراضي",
  usingDefault: "يتم استخدام الموجز الافتراضي.",
  edited: "عدّلته أنت.",
  claudeStyleLabel: "نمط مخرجات Claude Code",
  claudeStyleDesc: "لدى Claude Code إعداد خاص لنمط المخرجات. الوكلاء الذين يبدأون من هنا يستخدمون Concise، ما يوفّر الرموز. أما بقية المحركات فتتلقى الموجز أعلاه.",
  claudeStyleOff: "إيقاف (الإعداد الافتراضي لـ Claude Code)",
  claudeStyleApplies: "يسري عند بدء الوكيل أو إعادة تشغيله في المرة القادمة.",
  reach: "يلتقطه Claude وCodex وGemini وGrok في الدور التالي مباشرة. ويلتقطه Cursor وCopilot في الرسالة التالية التي يرسلها التطبيق."
};
const newFloor$8 = {
  title: "طابق جديد: من أين تبدأ؟",
  blurb: "الطابق هو خلية واحدة في نافذتها وعمليتها الخاصة. اختر مجلدًا يحتوي على خلية، أو مجلدًا جديدًا فينشئ التطبيق خلية جديدة بداخله. الخلية التي تعمل عليها هذه النافذة تبقى هنا؛ والخلية المفتوحة في طابق آخر لا يمكن فتحها مرتين.",
  remembered: "المجلدات المحفوظة",
  free: "افتح كطابق",
  openHere: "مفتوحة في هذا الطابق",
  openElsewhere: "مفتوحة في طابق آخر (pid {{pid}})",
  missing: "المجلد لم يعد موجودًا",
  opening: "جارٍ الفتح…",
  openExisting: "افتح مجلدًا موجودًا…",
  createNew: "أنشئ مجلدًا جديدًا…",
  errCurrent: "هذا المجلد هو الخلية التي يعمل عليها هذا الطابق بالفعل.",
  errHeld: "هذا المجلد مفتوح في طابق آخر (pid {{pid}}). أغلق ذلك الطابق أولًا، أو اختر مجلدًا آخر.",
  errSameData: "لا يمكن لطابق أن يستخدم مجلد بيانات هذا الطابق نفسه.",
  errInvalid: "هذا ليس مجلدًا يستطيع التطبيق فتحه.",
  errMkdir: "تعذّر إنشاء هذا المجلد: {{detail}}",
  errNoSpawner: "فتح خلية في طابق مستقل غير متاح في هذا الإصدار بعد. المنتقي والقفل جاهزان؛ وعملية لكل طابق تأتي لاحقًا.",
  errSpawn: "لم يبدأ الطابق الجديد: {{detail}}"
};
const integrationActivity$8 = {
  slackIn: "رسالة من {{who}} في {{where}}",
  slackInDm: "رسالة خاصة من {{who}}",
  slackInAnon: "وصلت رسالة في {{where}}",
  slackOut: "نُشر رد في {{where}}",
  slackOutFailed: "لم يُنشر رد في {{where}} ({{error}})",
  slackStartedPolling: "بدأ Slack، ويتحقق من الرسائل الجديدة على فترات منتظمة",
  slackStartedSocket: "بدأ Slack عبر اتصال مباشر",
  slackStartedWebhook: "بدأ Slack، ويستقبل الأحداث عبر رابط عام",
  slackFailed: "تعذّر بدء Slack ({{error}})",
  slackRefused: "لم يبدأ Slack: {{error}}",
  slackStopped: "توقف Slack",
  slackTempNotQueued: "تعذّر على عامل مؤقت استلام رسالة من Slack، فذهبت إلى {{godName}}",
  slackConnected: "فُتح الاتصال المباشر",
  slackDisconnected: "أُغلق الاتصال المباشر، وتجري إعادة الاتصال",
  slackRateLimited: "طلب Slack من المكتب أن يبطئ، فتباعدت عمليات التحقق",
  slackNote: "ملاحظة من Slack: {{detail}}",
  slackSetByAgent: "غيّر {{agent}} إعدادات Slack",
  agentChangeFailed: "طلب {{agent}} تغييرًا لم يُنفَّذ",
  webhookIn: "وصل طلب وذهب إلى {{agent}}",
  webhookInTemp: "وصل طلب وتولّاه عامل مؤقت",
  webhookHeld: "وصل طلب وهو ينتظر موافقتك",
  webhookApproved: "وافقت على طلب معلّق فذهب إلى {{agent}}",
  webhookApprovedTemp: "وافقت على طلب معلّق فتولّاه عامل مؤقت",
  webhookDeclined: "رفضت طلبًا معلّقًا",
  webhookDone: "الرد على طلب جاهز لمرسله",
  webhookRefusedAuth: "رُفض طلب: السرّ أو التوقيع غير مطابق",
  webhookRefusedBody: "رُفض طلب: محتواه لا يناسب خطّاف الويب هذا",
  webhookRefusedSize: "رُفض طلب: حجمه كبير جدًا",
  webhookRefusedRate: "رُفض طلب: طلبات كثيرة جدًا في دقيقة واحدة",
  webhookError: "أُجيب طلب بالحالة {{status}}",
  webhookAddedByAgent: "أنشأ {{agent}} خطّاف الويب هذا",
  webhookEditedByAgent: "غيّر {{agent}} خطّاف الويب هذا",
  webhookSecretRotatedByAgent: "أعطى {{agent}} خطّاف الويب هذا سرًّا جديدًا",
  webhookRemovedByAgent: "حذف {{agent}} خطّاف الويب هذا",
  connCall: "أجرى {{agent}} طلب {{method}}، والرد {{status}}",
  connCallFailed: "أجرى {{agent}} طلب {{method}}، وردّت الخدمة بـ {{status}}",
  connUnreachable: "أجرى {{agent}} طلب {{method}}، لكن تعذّر الوصول إلى الخدمة",
  connDenied: "رُدّ {{agent}}: هذا الاتصال متوقف أو غير متاح له",
  connNoKey: "تعذّر على {{agent}} استخدامه: لا مفتاح محفوظ لهذا الاتصال",
  connBadRequest: "أجرى {{agent}} طلب {{method}} لم يمرّره المكتب",
  connCallCut: "انقطع طلب {{method}} من {{agent}} قبل أن يكتمل الرد",
  connTestOk: "نجح الاختبار، وردّت الخدمة بـ {{status}}",
  connTestFailed: "فشل الاختبار، وردّت الخدمة بـ {{status}}",
  connTestUnreachable: "فشل الاختبار، وتعذّر الوصول إلى الخدمة",
  secretRead: "قرأه {{agent}}",
  secretMissing: "طلبه {{agent}}، لكن لا شيء محفوظ بهذا الاسم"
};
const quitWarning$8 = {
  title: "الخروج الآن؟",
  runningOne: "لا يزال وكيل واحد يعمل",
  runningMany: "لا يزال {{count}} وكلاء يعملون",
  killBody: "إنهاء الكل والخروج يُنهي كل جلسة وكيل تعمل دفعة واحدة. يضيع ما كان الوكيل يحمله في الذاكرة ولم يحفظه بعد.",
  killKeeps: "كل ما حُفظ بالفعل يبقى: المهام والذاكرة والملفات وسجلات المحادثة على القرص. ثم يُغلق التطبيق.",
  keep: "أبقِهم يعملون",
  killAll: "إنهاء الكل والخروج",
  killing: "جارٍ الإنهاء..."
};
const paywall$8 = {
  v2: {
    title: {
      sidebar: "دع وكلاءك يعملون <m>طوال الشهر</m>",
      limit: "بلغ وكلاؤك <m>الحد المجاني</m> لهذا الشهر",
      firstrun: "شغّل وكلاءك <m>كما تُدار الشركة</m>",
      ended: "أهلًا بعودتك. مكتبك <m>اشتاق إليك</m>",
      rent: "استأجر <m>مكتبًا سحابيًا</m>"
    },
    sub: {
      sidebar: "يتوقف Pro المجاني عند حد الرموز الشهري. أما PRO فبلا حد للرموز.",
      limit: "احصل على PRO ليعودوا إلى العمل الآن. يعود Pro المجاني في {{date}}.",
      limitNoDate: "احصل على PRO ليعودوا إلى العمل الآن.",
      firstrun: "مكتبك جاهز. اختر خطة، أو ابدأ بالخطة المجانية.",
      ended: "انتهى ترخيص PRO الخاص بك. وكلاؤك وملفاتك ما زالت على هذا الحاسوب.",
      rent: "الخطتان تشملان كل ما في Pro لديك."
    },
    ctx: {
      free: "Pro المجاني",
      resets: "يتجدد {{when}}",
      resetsOn: "يتجدد في {{date}}",
      backOn: "يعود في {{date}}",
      ready: "مكتبك جاهز",
      ended: "انتهى ترخيص PRO في {{date}}",
      endedNoDate: "انتهى ترخيص PRO الخاص بك",
      yours: "خطتك: Pro"
    },
    bill: {
      yearly: "سنويًا",
      save: "شهران مجانًا",
      billedYearly: "{{price}} تُدفع سنويًا",
      billedYearlySeat: "{{price}} لكل مقعد، تُدفع سنويًا"
    },
    pro: {
      pick: "نوصي به",
      why: "وكلاؤك يعملون طوال الشهر، بلا حد للرموز.",
      c1: "منسق يوزّع العمل",
      c2: "أتمتة وفق جدول أو عبر ويب هوك",
      c3: "ذاكرة مشتركة، بالبحث بالمعنى",
      c4: "التقط الشاشة أو سجّل أو أملِ، من أي تطبيق",
      moreT: "ما يشمله Pro",
      c5: "تكامل مع أكثر من 10 آلاف أداة وواجهة برمجة وخادم MCP",
      c5d: "يعمل وكلاؤك في التطبيقات والخدمات التي تستخدمها، عبر واجهاتها البرمجية وخوادم MCP.",
      launch: "سعر الإطلاق"
    },
    cloud: {
      all: "كل ما في Pro",
      grow: "يكبر حتى {{cpu}} vCPU، و{{mem}} GB ذاكرة، و{{disk}} GB قرص.",
      on: "يعمل دائمًا",
      still: "ما زالوا يعملون",
      why: "مكتبك على حاسوبنا، ليلًا ونهارًا.",
      c1: "كل ما في Pro، بلا حد للرموز",
      c2: "وكلاؤك يعملون وحاسوبك نائم",
      c3: "vCPU: {{cpu}}، ذاكرة {{mem}} GB، قرص {{disk}} GB",
      moreT: "ما يشمله Max",
      moreI: "كل ما في Pro، ومعه مكتب سحابي خاص بك.",
      m1d: "يعمل مكتبك على جهاز لدينا، فيواصل وكلاؤك العمل وحاسوبك نائم.",
      m2: "الجهاز",
      m2d: "vCPU: {{cpu}}، وذاكرة {{mem}} GB، وقرص {{disk}} GB.",
      m3: "مساحة للنمو",
      c4: "منسق خاص به، في السحابة",
      m4: "منسق خاص به",
      m4d: "وكيل واحد يوزّع العمل هناك، كما يفعل منسقك على هذا الحاسوب.",
      os: "نظام Linux ({{os}})",
      m6: "نظام التشغيل",
      agents: "ما يتسع له جهازك من الوكلاء، على مدار الساعة",
      bundle: "Pro + مكتب سحابي",
      parts: "Pro بسعر {{pro}} + مكتب سحابي بسعر {{office}}"
    },
    teams: {
      f2: "لا سعر لكل وكيل",
      f3: "بيئات تجريبية للفريق بأي حجم",
      you: "مكتبك",
      their: "مكتب {{name}}",
      p1: "هل تتولى صفحة الأسعار؟",
      p2: "تم: صفحة الأسعار",
      why: "مكاتب فريقك تعمل معًا.",
      c1: "Pro لكل مقعد",
      c2: "وكلاء زملائك يتبادلون الملفات والعمل",
      c3: "مشرف واحد للفريق كله",
      moreT: "ما يشمله Teams",
      m1d: "كل زميل يحصل على كل ميزات Pro.",
      m2: "وكلاء يعملون معًا",
      m2d: "وكلاء زملائك يتحدثون معًا، ويتبادلون الملفات والعمل، بتشفير بين الأجهزة.",
      m3: "مشرف واحد",
      m4: "مقاعد بالدعوة",
      m4d: "ينضم زملاؤك برمز دعوة من المشرف.",
      m5d: "تدفع مقابل المقاعد، لا مقابل الوكلاء.",
      cloudAddon: "إضافة المكتب السحابي",
      cloudMachine: "حاسوب يعمل إلى الأبد، 2 vCPU، وذاكرة 4 GB، وقرص 100 GB",
      cloudAgents: "يشغّل وكلاء فريقك على مدار الساعة",
      cloudOnTop: "بالإضافة إلى سعر مقعد Teams"
    },
    cta: {
      cloud: "احصل على Max",
      cloudUpgrade: "الترقية إلى Max"
    },
    free: {
      stay: "ابقَ على المجاني",
      back: "يعود في {{date}}",
      cap: "ميزات Pro حتى {{tokens}} من الرموز في الشهر.",
      topupName: "شحن",
      topupLine: "{{price}} مرة واحدة: {{tokens}} من الرموز، تصفير الاستخدام، بلا اشتراك.",
      topupBuy: "شراء مرة واحدة"
    },
    pay: {
      note: "كل زر يفتح موقعنا في متصفحك مع اختيار تلك الخطة. تدفع هناك، في صفحة دفع Stripe. تُضاف الضريبة إلى الأسعار حيث تنطبق."
    },
    link: {
      invite: "لدي رمز دعوة"
    },
    proof: {
      ghWhat: "مستودع اليوم",
      phWhat: "منتج اليوم"
    },
    more: {
      link: "المزيد",
      aria: "المزيد عن {{plan}}"
    }
  },
  title: "شغّل وكلاءك كما تُدار الشركة",
  haveKey: "لدي مفتاح ترخيص",
  buy: "احصل على PRO",
  skip: "تابع بالنسخة المجانية",
  fine: "جهاز واحد في كل مرة. تُفتح صفحة الدفع في متصفحك.",
  newChip: "جديد في {{version}}",
  newShort: "جديد",
  offer: {
    ends: "ينتهي في {{date}}"
  },
  price: {
    monthly: "{{amount}} في الشهر",
    anchor: "{{list}} عرض الإطلاق {{offer}} لمدة 365 يوماً",
    was: "كان {{amount}} لمدة 365 يوماً",
    listOnly: "{{amount}} في السنة",
    monthlyTerm: "أو {{amount}} شهرًا بشهر",
    region: "سعر بلدك",
    regionAnchor: "{{list}} {{offer}} لمدة 365 يوماً",
    parity: "*الأسعار معدّلة وفق القوة الشرائية في {{country}}."
  },
  why: {
    local: "يعمل على جهازك",
    switchBack: "يمكنك الرجوع في أي وقت",
    updates: "التحديثات مشمولة"
  },
  road: {
    title: "القادم",
    today: "PRO اليوم",
    sandboxes: "البيئات المعزولة",
    next: "التالي",
    browser: "استخدام المتصفح",
    brain: "عقل الفريق (Teams)",
    mobile: "تطبيق الهاتف",
    computer: "استخدام الحاسوب"
  },
  tour: {
    agents: {
      name: "الوكلاء",
      desc: "اعرف ما يفعله كل وكيل، في بطاقة واحدة."
    },
    orchestrator: {
      name: "المنسق",
      desc: "وكيل واحد يوزّع العمل، تحت سقف للإنفاق."
    },
    tasks: {
      name: "المهام",
      desc: "كل عمل بطاقة لها مالك."
    },
    inbox: {
      name: "الوارد",
      desc: "أجب فقط عمّا يحتاج إليك."
    },
    automations: {
      name: "الأتمتة",
      desc: "العمل يجري وفق جدول أو عبر ويب هوك."
    },
    memory: {
      name: "الذاكرة",
      desc: "اسأل عمّا يعرفه الطابق، بالبحث بالمعنى."
    },
    rooms: {
      name: "غرف الوكلاء",
      desc: "وكيل واحد بجانب طرفيته الحية."
    },
    capabilities: {
      name: "القدرات",
      desc: "حزم أدوار من المهارات وخوادم MCP، بنقرة واحدة."
    },
    temps: {
      name: "المؤقتون",
      desc: "استأجر وكيلاً لمهمة واحدة، ثم يغادر."
    }
  },
  rent: "استأجر مكتبًا سحابيًا",
  alreadyPaid: "دفعت بالفعل؟ سجّل الدخول مجددًا",
  recoverLead: "سجّل الدخول بالحساب الذي دفعت به لتفعيل PRO في هذا التثبيت.",
  upgradeReturnTitle: "عرض خطتك الجديدة",
  upgradeReturnLead: "اختر تسجيل الدخول مجددًا لعرض خطتك الجديدة."
};
const skillInstall$8 = {
  refused: {
    "too-many-files": "تحتوي هذه المهارة على أكثر من {{files}} ملفًا، وهو الحد الذي يجلبه المثبّت.",
    "too-large": "حجم هذه المهارة أكبر من {{mb}} ميغابايت، وهو الحد الذي يجلبه المثبّت.",
    "file-too-large": "حجم {{name}} هو {{fileMb}} ميغابايت، والمثبّت يجلب ملفات حتى {{mb}} ميغابايت.",
    "too-deep": "مجلدات هذه المهارة متداخلة أعمق من {{levels}} مستويات، وهو ما يتبعه المثبّت."
  }
};
const terminal$8 = {
  starting: "جارٍ بدء جلسة {{name}}…",
  pathLinkFailed: "تعذّر فتح هذا الرابط. قد يكون المسار غير متاح أو يخص جهازًا آخر.",
  cliMissing: {
    title: "{{label}} غير مثبت على هذا الجهاز.",
    customTitle: "لم يُعثر على الأمر {{bin}} على هذا الجهاز.",
    npmWhat: "يشغّل زر التثبيت هذا الأمر في الطرفية أدناه. وعند اكتماله سجّل الدخول، ثم ابدأ الوكيل.",
    nodeWhat: "Node.js غير موجود على هذا الجهاز. يثبّت زر التثبيت Node.js {{version}} أولًا من nodejs.org مع التحقق من المجموع الاختباري، ثم يشغّل هذا الأمر. وعند اكتماله سجّل الدخول، ثم ابدأ الوكيل.",
    nativeWhat: "يشغّل زر التثبيت مثبّت {{label}} الخاص، دون الحاجة إلى Node.js. وعند اكتماله سجّل الدخول، ثم ابدأ الوكيل.",
    manualNodeWhat: "Node.js غير موجود على هذا الجهاز، ولا يملك التطبيق مثبّتًا يمكنه تشغيله له هنا. ثبّت Node.js من nodejs.org، وشغّل السطر أدناه في طرفية، ثم اضغط «تحقق مرة أخرى».",
    manualWhat: "لا يملك التطبيق مثبّتًا لـ {{label}}. ثبّته بالطريقة الموضحة في وثائقه، ثم اضغط «تحقق مرة أخرى».",
    customWhat: "راجع الأمر في إعدادات الوكيل، وثبّت ما يحتاجه، ثم اضغط «تحقق مرة أخرى».",
    failed: "انتهى التثبيت بالرمز {{code}}. آخر سطوره:",
    refused: "لم يحدث شيء: {{error}}.",
    install: "تثبيت",
    retry: "حاول مرة أخرى",
    check: "تحقق مرة أخرى",
    working: "جارٍ العمل…",
    docs: "افتح الوثائق"
  },
  cliLogin: {
    title: "سجّل الدخول للمتابعة",
    titleKey: "يحتاج هذا المحرك إلى مفتاح API",
    deviceWhat: "افتح الرابط وسجّل الدخول، ثم اكتب هذا الرمز في الصفحة. يبدأ الوكيل هنا من تلقاء نفسه عندما يوافق الموقع.",
    browserWhat: "افتح الرابط وسجّل الدخول هناك. يبدأ الوكيل هنا من تلقاء نفسه عندما يوافق الموقع.",
    pasteWhat: "افتح الرابط وسجّل الدخول هناك. سيعرض الموقع بعدها رمزًا: الصقه أدناه ليكمل الوكيل هنا.",
    keyWhat: "الصق المفتاح أدناه. يُحفظ فقط في مخزن مفاتيح هذا التطبيق ويُسلَّم إلى المحرك عند بدء الوكيل. أعد تشغيل الوكيل بعد الحفظ.",
    openLink: "افتح الرابط",
    copy: "نسخ",
    copied: "تم نسخ الرمز",
    paste: "متابعة",
    pastePlaceholder: "الصق الرمز من الصفحة",
    keyPlaceholder: "الصق مفتاح API",
    saveKey: "احفظ المفتاح",
    keySaved: "تم حفظ المفتاح. أعد تشغيل الوكيل لاستخدامه.",
    useTerminal: "استخدم الطرفية بدلًا من ذلك",
    refused: "لم يحدث شيء: {{error}}.",
    signedIn: "تم تسجيل الدخول. الوكيل يعمل.",
    copyLink: "نسخ الرابط",
    linkCopied: "تم نسخ الرابط",
    linkFromTerminal: "جاء هذا الرابط من الطرفية، لا من التطبيق. لا تفتحه إلا إذا كنت تعرفه.",
    deviceWhatSetup: "افتح الرابط وسجّل الدخول واكتب هذا الرمز في الصفحة. وبعد أن يؤكد الموقع، اضغط «اكتمل الإعداد، ابدأ الوكيل» في الأسفل.",
    browserWhatSetup: "افتح الرابط وسجّل الدخول هناك. وبعد أن يؤكد الموقع، اضغط «اكتمل الإعداد، ابدأ الوكيل» في الأسفل."
  },
  cliSetup: {
    installingTitle: "جارٍ تثبيت {{label}}",
    installingBody: "تابع التقدم في علامة تبويب الطرفية. لن تُرسل الرسائل حتى يبدأ الوكيل.",
    signinTitle: "يلزم تسجيل الدخول",
    signinBody: "يعمل {{command}} في علامة تبويب الطرفية. سجّل الدخول هناك، ثم ابدأ الوكيل.",
    signinBodyFirstRun: "تم تثبيت {{label}}. سيطلب منك تسجيل الدخول عند تشغيله أول مرة في علامة تبويب الطرفية.",
    start: "اكتمل الإعداد، ابدأ الوكيل",
    starting: "جارٍ البدء…",
    startFailed: "تعذّر البدء: {{error}}",
    showTerminal: "اعرض الطرفية",
    holdMissing: "ثبّت واجهة الأوامر أولًا",
    holdInstalling: "ينتظر انتهاء التثبيت",
    holdSignin: "ينتظر أن تبدأ الوكيل",
    signedIn: "تم تسجيل الدخول",
    signinWaiting: "يُتاح البدء عند اكتمال تسجيل الدخول.",
    signinDoneTitle: "تم تسجيل الدخول",
    signinDoneBody: "اكتمل تسجيل الدخول. ابدأ {{label}} عندما تكون جاهزًا.",
    signinFailedTitle: "لم يكتمل تسجيل الدخول",
    signinFailedBody: "انتهى {{command}} قبل اكتمال تسجيل الدخول. شغّله مرة أخرى، أو ابدأ الوكيل وسجّل الدخول فيه.",
    retryLogin: "سجّل الدخول مرة أخرى",
    startAnyway: "ابدأ على أي حال",
    manual: "الإعداد يدويًا",
    manualTitle: "أعدّ {{label}} يدويًا",
    manualInstallBody: "يعمل {{command}} في علامة تبويب الطرفية بإعدادات هذا الوكيل نفسه. عند انتهائه، شغّل الواجهة هناك وسجّل الدخول.",
    manualSigninBody: "يعمل {{command}} في علامة تبويب الطرفية بإعدادات هذا الوكيل نفسه. سجّل الدخول داخله.",
    manualThen: "بعد أن تتأكد أن الوكيل يعمل في تلك الطرفية، انقر على «اكتمل الإعداد، ابدأ الوكيل».",
    exitTitle: "انتهى {{label}} فور بدئه",
    exitBody: "يعني هذا عادةً أنه لم يسجّل الدخول. زر تسجيل الدخول يشغّل {{command}} في تبويب الطرفية.",
    exitBodySaid: "قال: {{line}}. زر تسجيل الدخول يشغّل {{command}} في تبويب الطرفية.",
    exitBodyNoLogin: "يعني هذا عادةً أن {{label}} لم يسجّل الدخول. أعدّه يدويًا ثم شغّل الوكيل.",
    signin: "تسجيل الدخول"
  }
};
const keys$8 = {
  check: {
    title: {
      integrations: "تحقّق من تكاملاتك",
      keys: "تحقّق من المفاتيح التي يحصل عليها وكلاؤك",
      both: "تحقّق من تكاملاتك ومفاتيحك",
      lost: "اضبط هذه المفاتيح من جديد"
    },
    intro: "يُبقي Munder Difflin الآن مفتاح كل تكامل مرتبطًا بالعنوان الذي حُفظ من أجله. كل تكامل أدناه يرسل مفتاحه إلى العنوان المعروض. تأكّد أن كل عنوان هو عنوان ضبطته أنت.",
    sendsTo: "يرسل مفتاحه إلى",
    keep: "هذا صحيح",
    off: "إيقاف",
    kept: {
      chip: "تم الإبقاء عليه",
      line: "قلت إن هذا العنوان صحيح."
    },
    willOff: {
      chip: "سيتم إيقافه",
      line: "عند الضغط على «تم»، يتوقف {{name}} ويُنسى مفتاحه. لاستخدامه مجددًا، اضبط مفتاحه من جديد في الإعدادات، التكاملات."
    },
    change: "تغيير",
    left: {
      one: "بقي واحد بلا إجابة. إلى أن تجيب، يبقى موقوفًا.",
      many: "بقي {{n}} بلا إجابة. إلى أن تجيب، تبقى موقوفة.",
      both: "بقي {{n}} بلا إجابة: {{integrations}} و{{keys}}. إلى أن تجيب، تبقى موقوفة."
    },
    count: {
      integration: {
        one: "تكامل واحد",
        many: "{{n}} من التكاملات"
      },
      key: {
        one: "مفتاح واحد",
        many: "{{n}} من المفاتيح"
      }
    },
    groups: {
      integrations: "التكاملات",
      keys: "المفاتيح المسلَّمة للوكلاء",
      lost: "تعذّر الإبقاء عليها: اضبطها من جديد"
    },
    agents: {
      note: "تُعطى هذه المفاتيح لكل وكيل عند بدء تشغيله. تأكّد أن كل واحد منها مفتاح ضبطته أنت لهذا الغرض. إلى أن تجيب، لا يحصل عليه أي وكيل.",
      chars: "عدد الأحرف: {{n}}",
      kept: "قلت إن هذا المفتاح صحيح. يحصل عليه الوكلاء عند بدء تشغيلهم.",
      willOff: "عند الضغط على «تم»، يُنسى هذا المفتاح ولا يحصل عليه الوكلاء بعد ذلك عند بدء تشغيلهم. لاستخدامه مجددًا، اضبطه من جديد في الإعدادات، المفاتيح والأسرار."
    },
    lost: {
      text: "لم يتمكن التحديث من نقل هذه المفاتيح، فلم تعد مضبوطة. يُترك المفتاح المحفوظ حين يتعذّر على التطبيق قراءته أو حين يكون بصيغة لم يعد التطبيق يقبلها، مثل مفتاح فيه فاصل أسطر. أدخل كل واحد منها من جديد في الإعدادات.",
      button: "فتح الإعدادات"
    },
    noCheck: {
      title: "تعذّر التحقق من بعض المفاتيح المحفوظة",
      unknown: {
        word: "بعض المفاتيح غير مستخدمة.",
        text: "لم يتمكن التحديث من التحقق من المفاتيح التي حفظتها قبله، فهي غير مستخدمة الآن. يتحقق Munder Difflin منها مجددًا عند بدء تشغيله في المرة القادمة. إدخال المفتاح من جديد في الإعدادات ينفع أيضًا."
      },
      known: {
        word: {
          one: "مفتاح واحد غير مستخدم.",
          many: "{{n}} من المفاتيح غير مستخدمة."
        },
        text: {
          one: "لم يتمكن التحديث من التحقق من هذا المفتاح، فهو غير مستخدم الآن. يتحقق Munder Difflin منه مجددًا عند بدء تشغيله في المرة القادمة. إدخال المفتاح من جديد في الإعدادات ينفع أيضًا.",
          many: "لم يتمكن التحديث من التحقق من هذه المفاتيح، فهي غير مستخدمة الآن. يتحقق Munder Difflin منها مجددًا عند بدء تشغيله في المرة القادمة. إدخال المفتاح من جديد في الإعدادات ينفع أيضًا."
        }
      },
      where: "أدخلها في الإعدادات: مفتاح التكامل في «التكاملات»، والمفتاح الذي يحصل عليه وكلاؤك في «المفاتيح والأسرار».",
      more: "و{{n}} غيرها",
      button: "فتح الإعدادات"
    },
    saved: {
      word: "تم الحفظ.",
      one: "تم الإبقاء على مفتاح واحد. يحصل عليه الوكلاء عند بدء تشغيلهم.",
      many: "تم الإبقاء على {{n}} من المفاتيح. يحصل عليها الوكلاء عند بدء تشغيلهم."
    },
    running: {
      word: "أعد تشغيل {{names}}.",
      one: "{{names}} يعمل الآن ولم يحصل عليها بعد. لا يحصل الوكيل على مفاتيحه إلا عند بدء تشغيله، فأعد تشغيله من صفّه.",
      many: "{{names}} يعملون الآن ولم يحصلوا عليها بعد. لا يحصل الوكيل على مفاتيحه إلا عند بدء تشغيله، فأعد تشغيل كل واحد منهم من صفّه.",
      more: "و{{n}} غيرهم",
      close: "إغلاق"
    },
    done: "تم",
    saving: "جارٍ الحفظ",
    notSaved: {
      word: "لم يُحفظ.",
      text: "لم تُحفظ إجاباتك ولم يتغير شيء. حاول مجددًا."
    },
    later: {
      both: "{{n}} من التكاملات أو المفاتيح موقوفة.",
      integration: {
        one: "تكامل واحد موقوف.",
        many: "{{n}} من التكاملات موقوفة."
      },
      key: {
        one: "مفتاح واحد موقوف.",
        many: "{{n}} من المفاتيح موقوفة."
      },
      lost: {
        one: "يجب إدخال مفتاح واحد من جديد.",
        many: "يجب إدخال {{n}} من المفاتيح من جديد.",
        rest: "لم يتمكن التحديث من نقلها."
      },
      unchecked: {
        one: "مفتاح محفوظ واحد غير مستخدم.",
        many: "{{n}} من المفاتيح المحفوظة غير مستخدمة.",
        unknown: "بعض المفاتيح المحفوظة غير مستخدمة.",
        rest: "تعذّر التحقق منها. أدخلها من جديد هنا أو في «التكاملات».",
        button: "عرضها",
        buttonJoined: "عرض المفاتيح"
      },
      rest: "لم تتحقق منها بعد.",
      button: "تحقّق الآن"
    }
  }
};
const projectIde$8 = {
  title: "الوكلاء في هذا المشروع",
  refresh: "اقرأ من جديد",
  backToProject: "العودة إلى المشروع",
  uncommitted: "ملفات غير محفوظة في git: {{count}}",
  unmerged: "إيداعات ليست في {{base}}: {{count}}",
  unknown: "لم يستطع git أن يقول ما في هذا المجلد.",
  working: "يعمل",
  idle: "خامل",
  temp: "مؤقت",
  openFiles: "افتح الملفات",
  showing: "تُعرض ملفاته",
  compare: "قارن",
  comparing: "تجري المقارنة",
  changedSince: "ما تغيّر منذ {{base}}",
  nothingSince: "لم يتغيّر شيء منذ {{base}}.",
  notCommitted: "غير محفوظ في git",
  compareLabel: "{{name}} منذ {{base}}",
  noBase: "لا يوجد فرع في هذا المجلد للمقارنة به.",
  noAgents: "لا يعمل أي وكيل في هذا المشروع بعد.",
  noGit: "لا يوجد git في هذا المجلد، فلا فروع ولا مقارنة.",
  askGit: "اطلب من {{name}} إعداد git",
  askedGit: "طُلب من {{name}} إعداد git.",
  askGitText: "يرجى إعداد git في {{path}} ليكون لكل وكيل يعمل فيه فرعه الخاص. لا تغيّر أي شيء آخر فيه.",
  worksIn: "يعمل في {{folder}}",
  wholeFolder: "يعمل في المجلد كله",
  openBlocked: "احفظ التغييرات هنا أو تجاهلها أولًا، ثم افتح {{name}} من جديد.",
  cloudNotSaved: "لم يُحفظ بعد",
  cloudSaving: "يُحفظ على {{office}}",
  cloudSaved: "حُفظ على {{office}} {{time}}",
  cloudNotSent: "لم يُرسل بعد",
  cloudToPick_zero: "لم يُحفظ، {{count}} جزء للاختيار",
  cloudToPick_one: "لم يُحفظ، جزء واحد للاختيار",
  cloudToPick_two: "لم يُحفظ، جزآن للاختيار",
  cloudToPick_few: "لم يُحفظ، {{count}} أجزاء للاختيار",
  cloudToPick_many: "لم يُحفظ، {{count}} جزءًا للاختيار",
  cloudToPick_other: "لم يُحفظ، {{count}} جزء للاختيار",
  cloudAsleep: "{{office}} نائم. تظهر ملفاته مرة أخرى عندما يستيقظ.",
  cloudWake: "إيقاظ",
  cloudWaking: "يستيقظ",
  cloudAway: "لم يرد {{office}} في {{time}}. يبقى المفتوح على الشاشة.",
  cloudTryAgain: "حاول مرة أخرى",
  cloudKept: "تغييراتك محفوظة في هذه النافذة فقط، ولا تُكتب أبدا على قرص هذا الحاسوب. تُرسل عندما يرد {{office}}، مع التحقق نفسه من التغييرات على الجانبين.",
  cloudAlso: "{{name}} يغيّر هذا الملف أيضا.",
  cloudAlsoSomeone: "وكيل يغيّر هذا الملف أيضا.",
  cloudPickHelp: "الأجزاء التي غيّرها جانب واحد تبقى كما هي. حيث غيّرتما الأسطر نفسها، اختر ما تريد إبقاءه. لا يُحفظ شيء حتى يُختار كل جزء.",
  cloudSameLines_zero: "{{count}} سطر محفوظ من الجانبين",
  cloudSameLines_one: "سطر واحد محفوظ من الجانبين",
  cloudSameLines_two: "سطران محفوظان من الجانبين",
  cloudSameLines_few: "{{count}} أسطر محفوظة من الجانبين",
  cloudSameLines_many: "{{count}} سطرًا محفوظًا من الجانبين",
  cloudSameLines_other: "{{count}} سطر محفوظ من الجانبين",
  cloudYours: "نسختك",
  cloudTheirs: "نسخة {{name}}",
  cloudTheirsSomeone: "نسخة الوكيل",
  cloudUseYours: "استخدم نسختك",
  cloudUseTheirs: "استخدم نسخة {{name}}",
  cloudUseTheirsSomeone: "استخدم نسخة الوكيل",
  cloudHeldBig: "لا تُجلب الملفات الكبيرة حتى تطلب. فتحه هنا يقرؤه في الذاكرة فقط؛ لا يُحفظ شيء على هذا الحاسوب.",
  cloudHeldTooBig: "هذا الملف أكبر من 2 ميغابايت، لذلك لا يُفتح هنا. يمكن حفظ نسخة على هذا الحاسوب؛ ستُسأل أولا.",
  cloudHeldBinary: "هذا الملف ليس نصا، لذلك لا يُفتح هنا. يمكن حفظ نسخة على هذا الحاسوب؛ ستُسأل أولا.",
  cloudOpenHere: "افتحه هنا",
  cloudSaveCopy: "احفظ نسخة على هذا الحاسوب",
  cloudNoType: "بلا نوع"
};
const nps$8 = {
  question: "ما مدى احتمال أن توصي بـ Munder Difflin لصديق أو زميل؟",
  low: "غير محتمل",
  high: "محتمل جدا",
  close: "إغلاق",
  thanks: "شكرا لك."
};
const usageNotice$8 = {
  title: "ما الذي نحسبه",
  text: "نحسب الرموز التي يستخدمها وكلاؤك، إضافة إلى أحداث مجهولة الهوية من التطبيق مثل الأعطال والميزات التي تستخدم. لا يشمل ذلك أبدا مشاريعك أو رسائلك أو عمل وكلائك.",
  "continue": "متابعة",
  policy: "سياسة الخصوصية",
  telemetryOff: "تم إيقافه لأن عدّ الرموز الخاص به متوقف. احذف CLAUDE_CODE_ENABLE_TELEMETRY وأي إعدادات OTEL_ من قسم env في ‎~/.claude/settings.json ومن الأمر الذي يشغّله، ثم شغّله مرة أخرى. إذا كانت مؤسستك تدير إعدادات Claude Code لديك، فاسأل المسؤول.",
  engineNotCounted: "في الخطة المجانية لا يمكن تشغيل هذا المحرك بعد، لأن التطبيق لا يستطيع عدّ رموزه. تعمل Claude وCodex وAntigravity وGrok وQwen وCrush، وتفتح Pro أو Max كل المحركات."
};
const whatsNewDrop$8 = {
  kicker: "ما الجديد",
  close: "إغلاق",
  done: "حسنًا",
  star: {
    text: "نجمة واحدة منك على GitHub ستجعل يومي أجمل :)",
    button: "ضع نجمة على GitHub"
  },
  v058: {
    title: "مكتبك الآن <m>في السحابة</m>.",
    lead: "ستة أشياء مهمة في {{version}}.",
    cloud: {
      title: "المكتب السحابي",
      tag: "Max و Teams",
      body: "مكتبك على جهاز خاص به في السحابة. يواصل وكلاؤه العمل وحاسوبك مغلق."
    },
    themes: {
      title: "ست محاكاة جديدة",
      body: "يعيش وكلاؤك ويعملون فيها. اختر واحدة من «المحاكاة»."
    },
    custom: {
      title: "محاكاة خاصة بك",
      body: "اطلب من وكيل أن يبني لك محاكاة خاصة بك. صِف العالم في رسالة واحدة، ثم اختره من «المحاكاة»."
    },
    integrations: {
      title: "التكاملات",
      body: "يستطيع وكلاؤك استخدام أكثر من 10 آلاف أداة وواجهة برمجة وخادم MCP، مثل Gmail وتقويم Google وDrive. ولا يرون كلمات مرورك أبدًا."
    },
    languages: {
      title: "إحدى عشرة لغة",
      body: "غيّرها من الإعدادات، عام."
    },
    pro: {
      title: "Pro مجاني حتى 200 مليون من الرموز في الشهر",
      body: "Free وPro وMax وTeams. قارن بينها من الإعدادات، الفوترة."
    }
  }
};
const ar = {
  common: common$8,
  commandBar: commandBar$8,
  blockedBanner: blockedBanner$8,
  costHud: costHud$8,
  badge: badge$8,
  agentControl: agentControl$8,
  agentCard: agentCard$8,
  askMe: askMe$8,
  agentMenu: agentMenu$8,
  agentRow: agentRow$8,
  agentStrip: agentStrip$8,
  sidebar: sidebar$8,
  toolWaterfall: toolWaterfall$8,
  agentDetail: agentDetail$8,
  settingsHero: settingsHero$8,
  rail: rail$8,
  org: org$8,
  officeTheme: officeTheme$8,
  settings: settings$8,
  commandCenter: commandCenter$8,
  addAgent: addAgent$8,
  onboarding: onboarding$8,
  office: office$8,
  stationFloor: stationFloor$8,
  error: error$8,
  recovery: recovery$8,
  looks: looks$8,
  projectTheme: projectTheme$8,
  integrity: integrity$8,
  graphics: graphics$8,
  codexLayer: codexLayer$8,
  history: history$8,
  where: where$8,
  setupPanel: setupPanel$8,
  aiEngines: aiEngines$8,
  devicePicker: devicePicker$8,
  realtimeToggle: realtimeToggle$8,
  updatesSection: updatesSection$8,
  triggersTab: triggersTab$8,
  contextSection: contextSection$8,
  schedulesSection: schedulesSection$8,
  webhooksSection: webhooksSection$8,
  triggersUi: triggersUi$8,
  triggerHistory: triggerHistory$8,
  fileTree: fileTree$8,
  fileEditor: fileEditor$8,
  gitTab: gitTab$8,
  fullscreenTerminal: fullscreenTerminal$8,
  memoryPanel: memoryPanel$8,
  threads: threads$8,
  skillsTab: skillsTab$8,
  workersTab: workersTab$8,
  memoryGraph: memoryGraph$8,
  integrations: integrations$8,
  kanban: kanban$8,
  queueComposer: queueComposer$8,
  idePanel: idePanel$8,
  gitPanes: gitPanes$8,
  imagePreview: imagePreview$8,
  team: team$8,
  firstRun: firstRun$8,
  mode: mode$8,
  pro: pro$8,
  avatars: avatars$8,
  teamWindow: teamWindow$8,
  ide: ide$8,
  responseStyle: responseStyle$8,
  newFloor: newFloor$8,
  integrationActivity: integrationActivity$8,
  quitWarning: quitWarning$8,
  paywall: paywall$8,
  skillInstall: skillInstall$8,
  terminal: terminal$8,
  keys: keys$8,
  projectIde: projectIde$8,
  nps: nps$8,
  usageNotice: usageNotice$8,
  whatsNewDrop: whatsNewDrop$8
};
export default ar;
