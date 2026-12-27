const common = {
  on: "açık",
  off: "kapalı",
  cancel: "iptal",
  save: "kaydet",
  close: "kapat",
  back: "geri",
  next: "ileri",
  finish: "bitir",
  saving: "kaydediliyor...",
  copy: "kopyala",
  "delete": "sil",
  hide: "gizle",
  show: "göster",
  search: "ara",
  tokens: "token",
  restarting: "yeniden başlatılıyor…",
  add: "ekle",
  errorDetail: "Ayrıntı: {{detail}}",
  "continue": "devam et"
};
const commandBar = {
  free: "serbest",
  skill: "/skill",
  quick: "hızlı",
  placeholder: "Bir komut yazın",
  placeholderBusy: "Ada çalışıyor...",
  placeholderBlocked: "Ada sizi bekliyor...",
  send: "gönder",
  busyNote: "Ada bir aracı çalıştırıyor. Sıraya ekleyin veya duraklatın.",
  blockedNote: "Onay gerekiyor."
};
const blockedBanner = {
  needsYou: "sizi bekliyor"
};
const costHud = {
  spendCap: "Harcama sınırı",
  none: "yok",
  usd: "USD",
  off: "(kapalı)",
  thisSession: "bu oturumda {{usd}}",
  thisSessionWithCap: "bu oturumda {{usd}} / {{cap}}",
  audioTokens: "{{input}} giriş · {{output}} çıkış ses token'ı",
  overCap: "Harcama sınırı aşıldı. Toparlama zamanı.",
  nearCap: "Harcama sınırına yaklaşılıyor.",
  lastSession: "Son oturum: {{usd}}",
  noSession: "Etkin sesli oturum yok.",
  compactTitle: "Bu oturumda {{count}} ses token'ı",
  tok: "tok"
};
const badge = {
  idle: "boşta",
  thinking: "çalışıyor",
  working: "çalışıyor",
  waiting: "bekliyor",
  blocked: "sizi bekliyor",
  success: "bitti",
  ghost: "gitti",
  compacting: "sıkıştırılıyor",
  looping: "döngüde",
  typing: "taslağınız"
};
const agentControl = {
  deliveryPaused: "sıradaki mesajlar bekletiliyor (tüm kat)",
  halting: "bu adımdan sonra duruyor…",
  steersQueued: "{{count}} not bekliyor",
  steerPlaceholder: "bu ajana bir not gönderin… (sonraki turunda bağlam olarak ulaşır, terminaline hiçbir şey yazılmaz)",
  steer: "yönlendir",
  flashResumed: "araçlara yeniden izin verildi",
  flashPaused: "araçlar sonraki çağrıdan itibaren engellendi",
  flashHalt: "geçerli adımdan sonra duracak",
  flashSteer: "not sıraya alındı, sonraki turunda ulaşır",
  allowTools: "araçlara izin ver",
  allowToolsTip: "Araçlarını geri verir. Ajan oturumunu korur ve kaldığı yerden devam eder.",
  allowToolsAria: "Araçlara yeniden izin ver",
  blockTools: "araçları engelle",
  blockToolsTip: "Ajan düşünmeye ve sizinle konuşmaya devam eder, ancak siz yeniden izin verene kadar hiçbir şey okuyamaz, yazamaz veya çalıştıramaz. Hemen etkili olur ve geri alınabilir.",
  blockToolsAria: "Bu ajanın araç kullanmasını engelle",
  stopAfterStep: "bu adımdan sonra durdur",
  stopAfterStepTip: "Üzerinde çalıştığı adımı bitirir, sonra durur. Süreç ve oturumu korunur; Yeniden başlat ve Devam et ile kaldığı yerden sürdürülebilir. Süreci hemen sonlandırmak için X'i kullanın.",
  stopAfterStepAria: "Bu ajanı geçerli adımdan sonra durdur",
  steerTip: "Ajana bir sonraki tur sınırında bir not iletir. Şu anki işini kesmez ve terminaline hiçbir şey yazılmaz.",
  steerAria: "Bu ajana not gönder"
};
const agentCard = {
  boss: "PATRON",
  contextTitle: "Bağlam: {{used}} / {{limit}} token (%{{pct}})",
  contextGaugeTitle: "Bağlam göstergesi: ajan etkinlik bildirince dolar",
  doingTasks: "{{count}} görev üzerinde çalışıyor: açmak için tıklayın",
  doingTasksPlural: "{{count}} görev üzerinde çalışıyor: açmak için tıklayın",
  editNote: "Özel notu düzenle",
  addNote: "Özel not ekle",
  editNoteAria: "{{name}} için notu düzenle",
  noteAria: "{{name}} için not"
};
const askMe = {
  emptyTitle: "Şu anda sizi bekleyen bir şey yok. 🌿",
  emptySub: "Ekip bir görevi sizin girdiniz için beklettiğinde (yanıtlanacak bir soru ya da yalnızca sizin yapabileceğiniz bir iş) burada görünür (kattaki BANA SOR panosunda da).",
  openDetail: "görevin tüm ayrıntılarını aç",
  dismissTitle: "kapat: yanıtlamadan BANA SOR panosundan kaldır (geçmiş korunur)",
  dismissAria: "bu soruyu kapat",
  answerPlaceholder: "Yanıtınız ya da sonuçla birlikte 'tamam'… (göndermek için Ctrl+Enter)",
  sending: "gönderiliyor…",
  respond: "yanıtla ve engeli kaldır",
  viewAnswers: "ÖNCEKİ {{count}} YANITI GÖR",
  viewAnswersPlural: "ÖNCEKİ {{count}} YANITI GÖR",
  viewAnswersHistory: "tüm soru-cevap geçmişiyle görev ayrıntısını aç",
  blockingDownstream: "{{count}} SONRAKİ GÖREVİ ENGELLİYOR",
  blockingDownstreamPlural: "{{count}} SONRAKİ GÖREVİ ENGELLİYOR",
  more: "… +{{count}} tane daha",
  kind: {
    choose: "SEÇ",
    question: "SORU"
  },
  pickAny: "ÇOKLU SEÇİM",
  asked: "soruldu: {{when}}",
  recommended: "ÖNERİLEN",
  notePlaceholder: "Başka bir şey ya da not (isteğe bağlı)… (göndermek için Ctrl+Enter)",
  answerWith: "yanıt: {{choice}}",
  pickFirst: "bir seçenek seçin veya not yazın",
  answered: "YANITLANDI",
  answeredAt: "yanıtlandı: {{when}}",
  notSent: "gönderilmedi",
  gone: "Siz yazarken soru değişti veya kapatıldı.",
  goneKept: "Yazdıklarınız, hâlâ gerekiyorsa kopyalayın:",
  failed: "Yanıtınız hâlâ kutuda. Yeniden deneyin."
};
const agentMenu = {
  open: "Aç",
  message: "Mesaj",
  pauseTools: "Araçları duraklat",
  resumeTools: "Araçları sürdür",
  hold: "1:1 tut",
  release: "1:1 bırak",
  rename: "Yeniden adlandır",
  addNote: "Not ekle",
  editNote: "Notu düzenle",
  archive: "Arşivle"
};
const agentRow = {
  crashed: "ÇÖKTÜ",
  stopped: "DURDU",
  finished: "BİTTİ",
  noProject: "PROJE YOK",
  contextTitle: "Bağlam: pencerenin %{{pct}} kadarı",
  noSession: "oturum yok",
  oneOnOne: "1:1 sizde, orkestratör karışmaz"
};
const agentStrip = {
  privateNote: "ÖZEL NOT · {{name}}",
  done: "Tamam",
  closeNoteEditor: "Not düzenleyiciyi kapat",
  notePlaceholder: "her satır bir madde…",
  oneLineOneBullet: "bir satır = bir madde · kapatmak için Esc",
  addAgent: "ajan ekle",
  restoringTitle: "Önceki oturumunuzun ajanları özgün kimlikleriyle yeniden başlatılıyor; böylece hafıza ve gelen kutuları yeniden bağlanıyor.",
  restoreTitle: "Önceki oturum: {{names}}",
  restoringTeam: "ekibiniz geri yükleniyor…",
  restoreTeam: "ekibi geri yükle ({{count}}) ▴",
  previousSession: "önceki oturum",
  restorable: "{{name}}: son oturumdan geri yüklenebilir",
  dismiss: "{{name}} adlı ajanı kaldır: geri yükleme listesinden kalıcı olarak çıkar",
  dismissAria: "{{name}} adlı ajanı kaldır",
  restoreAll: "tümünü geri yükle ({{count}})"
};
const sidebar = {
  terminal: "terminal",
  history: "geçmiş",
  git: "git",
  messages: "mesajlar",
  traces: "izler"
};
const toolWaterfall = {
  fresh: "yeni {{tokens}}t",
  cache: "önbellek {{tokens}}t (%{{pct}})",
  total: "toplam {{tokens}}t",
  noTelemetry: "henüz canlı telemetri yok: ölçüm için bu ajanı başlatın veya yeniden başlatın",
  empty: "Henüz kaydedilen araç çağrısı yok. Ajanın çalıştırdığı her araç gerçek süresiyle burada görünür.",
  barOk: "{{tool}} · {{ms}}ms · tamam",
  barFailed: "{{tool}} · {{ms}}ms · başarısız"
};
const agentDetail = {
  open: "aç",
  opening: "...",
  ok: "tamam",
  err: "hata",
  inFullscreen: "Odak modunda",
  fullscreenDesc: "Bu terminal odak modunda açık. Buraya geri getirmek için Esc'ye basın veya odak modundan çıkın.",
  noPty: "PTY yok",
  noPtyDesc: 'Bu ajanın canlı bir terminali yok. Terminal sekmesini kullanmak için "ajan ekle" ile bir ajan başlatın.',
  killConfirm: "{{name}} kapatılsın mı? PTY süreci sonlanır ve ajan arşivlenir (geçmişte kalır, kattan çıkar). Commit edilmemiş değişiklikler içeren bir çalışma klasörü korunur.",
  ideTip: "IDE'yi açın: {{project}} içindeki dosyalara göz atıp düzenleyin, commit edilmemiş değişiklikleri fark olarak görün.",
  terminalTip: "Sistem terminal uygulamanızı {{cwd}} konumunda açar: bu ajanın klasöründe, ajanın kendi terminalinden ayrı, normal bir kabuk.",
  openIde: "IDE'yi aç",
  ide: "IDE",
  openTerminalAria: "Bu ajanın klasöründe sistem terminali aç"
};
const settingsHero = {
  sponsoredBy: "Sponsor",
  visit: "ziyaret et",
  whatsNew: "yenilikler",
  whatsNewTitle: "Size en son bildirilen güncellemenin sürüm notlarını göster",
  starOnGitHub: "GitHub'da yıldız ver",
  reportProblem: "sorun bildir",
  fullChangelog: "tüm değişiklik günlüğü →",
  announcement: "Duyuru",
  proLaunch: "v0.5.0, Munder Difflin Pro ile birlikte çıkıyor.",
  proCommunityFree: "Community ücretsiz ve açık kalıyor, güncelleme almaya da devam ediyor.",
  proParagraph: "Pro yeni özellikler ve entegrasyonlarla geliyor, yıl boyunca yenileri ekleniyor ve Community'nin hep önünde kalıyor. Kodlama ajanlarının ve ajan altyapılarının tüm potansiyelini isteyen ileri düzey kullanıcılar için. Pro yol haritasında bir mobil uygulama da var.",
  foundersWallTitle: "Kurucular Duvarı'nda mısınız?",
  foundersWallBody: "Bir ay ücretsiz Munder Difflin Pro, ardından yıllık planda %50 indirim. Duvardaki ilk 100 kişi için.",
  seeTheWall: "duvarı gör",
  joinDiscord: "Discord'a katıl",
  account: {
    signedInAs: "{{email}} olarak giriş yapıldı",
    allowance: "Bu ayki ücretsiz Pro: {{used}} / {{tokens}} token kullanıldı. {{date}} tarihinde sıfırlanır.",
    allowanceSpent: "Bu ayki ücretsiz Pro kullanımı bitti. {{date}} tarihinde yenilenir.",
    signedIn: "Bu bilgisayarda giriş yapıldı"
  },
  plans: {
    title: "Ücretli planların ekledikleri",
    pro: "PRO, tek kişilik profesyonel çalışma alanının kilidini açar: tek lisans anahtarıyla tüm masaüstü paketi ve her bireysel özellik.",
    teams: "TEAMS, tüm ekibin klonlarını tek bir katta toplar: bilgisayarlar arasında şifreli mesajlaşma, davetle verilen lisanslar ve hepsini yönetmek için tek bir konsol.",
    cta: "Planları web sitesinde gör"
  }
};
const rail = {
  addAgent: "Ajan ekle",
  agents: "Ajanlar",
  collapse: "Gezinme çubuğunu daralt",
  company: "Şirket",
  dashboard: "Gösterge paneli",
  expand: "Gezinme çubuğunu genişlet",
  inbox: "Gelen kutusu",
  memory: "Hafıza",
  newTask: "Yeni görev",
  org: "Organizasyon",
  projects: "Projeler",
  requests: "İstekler",
  tasks: "Görevler",
  team: "Ekip",
  title: "Gezinme",
  unassigned: "Atanmamış",
  work: "İş"
};
const org = {
  active: "Etkin",
  chart: "Şema",
  list: "Liste",
  colAgent: "Ajan",
  colRole: "Rol",
  colModel: "Model",
  colStatus: "Durum"
};
const officeTheme = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "İş başındaki büyülü öğretmenler"
    },
    "open-seas": {
      name: "One Fragment",
      description: "Ahşap gemide çalışan bir mürettebat"
    },
    playroom: {
      name: "Toy Tale",
      description: "İş başında bir oyuncak ekibi"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "Neon ışıkları altında bir ekip"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "Yönetim ofisinde çalışan bir ekip"
    },
    "hacker-house": {
      name: "South of Market",
      description: "Ortak bir evde kurulan girişim"
    }
  },
  title: "Ofis teması",
  notRead: "Bu ofisin teması okunamadı. Yeniden denemek için Ayarlar'ı tekrar açın.",
  forProject: "{{project}} için kat. Her proje kendi katını korur.",
  current: "geçerli",
  onSave: "Kaydet'e basınca değişir",
  on: "Açık",
  off: "Kapalı",
  keepsAgents: "Kaydettiğinizde tüm ajanlar {{label}} temasına geçer. Adlar, hafıza ve işler kalır; yalnızca görünüm değişir."
};
const settings = {
  billing: {
    title: "Planlar",
    period: "Faturalandırma dönemi",
    monthly: "Aylık",
    perMonth: "aylık",
    perYear: "yıllık",
    perSeatMonth: "koltuk başına aylık",
    perSeatYear: "koltuk başına yıllık",
    current: "Planın",
    priceLater: "Fiyat web sitemizde",
    comingSoon: "Yakında",
    plan: {
      free: {
        name: "Ücretsiz",
        blurb: "Ücretsiz aylık token kotasına kadar Pro özellikleri."
      },
      pro: {
        name: "Pro",
        blurb: "Tüm Pro özellikleri, token sınırı olmadan."
      },
      cloud: {
        name: "Max",
        blurb: "Pro dahil, ofisin hiç uyumayan kendi makinesinde."
      },
      teams: {
        name: "Teams",
        blurb: "Her koltuk için Pro, bir yönetici ve her boyutta ekip sandboxları."
      }
    },
    alwaysOn: "Hep açık bir ajan",
    mobile: "Mobil uygulama",
    size: {
      words: "{{cpus}} CPU, {{memory}} bellek, {{disk}} GB disk"
    },
    opened: "Tarayıcında açıldı. Geri döndüğünde planın burada güncellenir.",
    dashboard: "Fatura panosunu aç",
    manageOpened: "Faturalandırma tarayıcında açık. Kartını değiştirmeyi, aylık ile yıllık arasında geçişi ya da iptali orada yaparsın.",
    plusTax: "Fiyatlara, geçerli olduğu yerlerde vergi eklenir.",
    notOpened: "Tarayıcın açılamadı.",
    endsAt: "{{date}} tarihine kadar ödendi.",
    cancelAtEnd: "Cloud Office {{date}} tarihinde durur. Pro o zamana kadar çalışmaya devam eder.",
    grandfathered: "İlk ödediğin fiyattan yenilersin.",
    teams: {
      setUp: "Ekip kur"
    }
  },
  codexFolders: {
    title: "İzin verdiğiniz Codex klasörleri",
    desc: "Bu klasörlerden birindeki bir Codex ajanı, klasörün kendi kancalarını, MCP sunucularını ve kurallarını çalıştırır. Bunu bir sonraki başlatmadan itibaren durdurmak için izni geri çekin.",
    withdraw: "geri çek",
    empty: "Yok. Klasöründe kendi Codex ayarları bulunan bir Codex ajanı, başlamadan önce onayınızı bekler.",
    waitingTitle: "Onayınız bekleniyor",
    waitingDesc: "Bir geçici ajan veya sesle işe alınan bir ajan bu klasörlerde başlamayı denedi. Size soracağı bir ekranı olmadığı için başlamadı. Bir klasöre yalnızca deposuna güveniyorsanız izin verin.",
    allow: "izin ver"
  },
  title: "AYARLAR",
  changeHomeTitle: "ANA KLASÖRÜ DEĞİŞTİR",
  resetTitle: "HER ŞEY SIFIRLANSIN MI?",
  close: "Kapat",
  save: "Kaydet",
  change: "değiştir...",
  apply: "uygulanıyor...",
  moveAndRestart: "taşı ve yeniden başlat",
  switchAndRestart: "geç ve yeniden başlat",
  resetting: "sıfırlanıyor...",
  eraseEverything: "her şeyi sil ve yeniden başlat",
  nav: {
    general: "Genel",
    theme: "Tema",
    prerequisites: "Ön koşullar",
    antigravity: "Antigravity",
    agentsModels: "Ajanlar ve modeller",
    cloudOffice: "Cloud Office",
    billing: "Faturalandırma",
    autonomyBudgets: "Özerklik ve bütçeler",
    connections: "Bağlantılar",
    voice: "Orkestratörün sesi",
    dictation: "Dikte ve toplantılar",
    memoryKnowledge: "Hafıza ve bilgi",
    keysSecrets: "Anahtarlar ve gizli değerler",
    developer: "Geliştirici"
  },
  developer: {
    cloud: {
      title: "Cloud Office (geliştirme)",
      connect: "Yerel daemon'a bağlan",
      connectDesc: "Cloud Office bölümünü bu bilgisayardaki bir daemon ile gösterir. Yalnızca kaynaktan derlenen sürümler için.",
      address: "Adres",
      key: "Anahtar",
      connected: "Yerel daemon'a bağlanıldı, {{n}} ajan",
      nothing: "Bu adreste dinleyen bir şey yok."
    }
  },
  changeHome: {
    newHome: "Yeni ana klasör",
    moveTitle: "Mevcut verileri taşı (önerilen)",
    moveDesc: "Bu altyapının kovanını (tüm ajanlar, hafıza, görevler) ve anlamsal hafıza sarayını yeni klasöre kopyalar. Eski klasöre dokunulmaz; daha sonra silebileceğiniz bir yedek olarak kalır.",
    freshTitle: "Sıfırdan başla",
    freshDesc: "Altyapıyı yeni (boş) klasöre yönlendirir. Mevcut verileriniz eski klasörde kalır, yalnızca kullanılmaz."
  },
  resetConfirm: {
    body: "Bu işlem {{godName}} adlı orkestratörün tüm hafızasını ve kovanın tamamını kalıcı olarak siler; geri alınamaz. Çalışan tüm oturumlar sonlandırılır ve uygulama ilk kurulum ekranıyla yeniden açılır. Emin misiniz?"
  },
  general: {
    homeFolder: "Ana klasör",
    openLastHive: "Açılışta yapılandırma seçiciyi atla",
    openLastHiveDesc: "Hangi yapılandırmanın açılacağını sormak yerine bu klasörü hemen yeniden açar. Başında kimsenin olmadığı bir bilgisayarda açın; orada seçici, biri tıklayana kadar katı bekletir.",
    environment: "Ortam",
    keepAwake: "Ajanlar çalışırken Mac'i uyanık tut",
    keepAwakeDesc: "Ekranın uykuya geçmesini engeller, böylece zamanlamalar ve terminaller zamanında çalışmaya devam eder. Pil tüketir; en iyisi prize takılıyken kullanmaktır.",
    keepAgentOrder: "Ajan sıramı koru",
    keepAgentOrderInfo: "Kapalı: kenar çubuğu en son kullandığınız ajanları en üste koyar. Açık: sıra, ayarladığınız gibi kalır. Bir ajanı projesi içinde taşımak için resminin altındaki tutamacı sürükleyin; tüm projeyi taşımak için projenin adını sürükleyin. Satır menüsündeki Yukarı taşı ve Aşağı taşı da çalışır. Kaydet'e bastığınızda geçerli olur.",
    remainingQuota: "Kalan kota",
    quotaDesktop: "Masaüstünde göster",
    quotaMobile: "Mobilde göster",
    resetQuota: "Gösterge konumunu sıfırla",
    moveQuota: "Taşımak için sürükleyin veya ok tuşlarını kullanın",
    hideQuota: "Genel ayarlardan tekrar açılana kadar kota göstergesini gizle",
    sidebarGroupByProject: "Ajanları projeye göre grupla",
    sidebarGroupByProjectInfo: "Kapatınca tüm ajanlar tek listede görünür. Orkestratör en üstte kalır. Görev atamaları değişmez.",
    sidebarAgentsNotesOnly: "Kenar çubuğu yalnızca ajanları ve notları gösterir",
    sidebarAgentsNotesOnlyInfo: "Açık: kenar çubuğundaki her ajan adını, durumunu ve notunu gösterir; Bana sor satırı ve görevler gösterilmez. Sorular yine sağ üstteki zilin altında bekler.",
    simpleMode: "Basitçe açıkla",
    simpleModeDesc: "Ajanlar, mühendislik kısaltmaları yerine sade bir dille bilgi verir.",
    graphics: "Grafik",
    graphicsDesc: "Uygulamanın terminalleri ve katı nasıl çizdiği. Otomatik, çalıştığında ekran kartını (GPU), çalışmadığında işlemciyi (CPU) kullanır. CPU'yu yalnızca kat veya terminaller boş kalıyor ya da titriyorsa seçin. Bir sonraki açılıştan itibaren geçerli olur.",
    notifications: "Bildirimler",
    desktopNotifications: "Masaüstü bildirimleri",
    desktopNotificationsDesc: "Bir ajan işini bitirdiğinde veya girdinize ihtiyaç duyduğunda sistem bildirimleri.",
    maintenance: "Bakım",
    autoCompact: "Zamanlanmış otomatik sıkıştırma",
    autoCompactDesc: "Bir ajanın bağlamı eşiği geçtiğinde, turu biterken ajanı sıkıştırır. Token sayısı bildirmeyen bir motor bunun yerine zamanlayıcıyla sıkıştırılır. Varsayılan olarak açıktır. Eşiği ve zamanlayıcıyı Otomasyonlar'da (Klasik'te Tetikleyiciler) ayarlayın.",
    autoUpdate: "Otomatik güncelleme",
    autoUpdateDesc: "GitHub sürümlerini denetler ve güncellemeleri arka planda indirir; yeniden başlatma zamanını siz seçersiniz. Asla kendiliğinden yeniden başlamaz.",
    telemetry: "Kullanım verileri",
    telemetryRequired: "Zorunlu",
    language: "Dil",
    languageDesc: "Uygulama arayüzünün dilini seçin. Varsayılan dil İngilizcedir.",
    dangerZone: "TEHLİKELİ BÖLGE",
    dangerDesc: "Sıfırlama; {{godName}} adlı orkestratörün hafızasını, kovanın tamamını (tüm ajanlar, mesajlar, görevler ve pano), anlamsal hafıza sarayını ve tüm ayarları siler, ardından sizi ilk kurulum ekranına geri götürür.",
    resetStartOver: "sıfırla ve baştan başla",
    arabicTerminal: "Terminallerde Arapça / RTL metin",
    arabicTerminalDesc: "Terminalleri tarayıcının metin motoruyla çizer; böylece Arapça harfler birleşir ve sağdan sola okunur (xterm'in kendi çift yönlü metin desteği yoktur). Kapalı, GPU çizicisidir: daha hızlıdır ama RTL'yi tanımaz. Açık terminallere de yenilerine de uygulanır.",
    arabicTerminalFollowsLanguage: "Uygulama dilinizi izliyor. Bunu her iki yönde de geçersiz kılmak için buradan değiştirin; dili yeniden değiştirseniz bile seçiminiz korunur.",
    seasonTheme: "Cadılar Bayramı süslemeleri",
    seasonThemeDesc: "Balkabakları, yarasalar ve kostümler. Yalnızca Munder Difflin temasıyla."
  },
  agentsModels: {
    defaultModel: "Varsayılan ajan modeli",
    defaultModelDesc: 'Ajan başına seçilmedikçe yeni başlatılan her Claude ajanı ({{godName}} dahil) bu modelle başlar. Model seçicilerde "· varsayılan" olarak işaretlenir.',
    savedNote: "kaydedildi: yeni başlatılan ajanlara uygulanır",
    saveFailed: "kaydedilemedi",
    advanced: "Gelişmiş",
    maxTurns: "Çalıştırma başına en fazla tur",
    unlimited: "sınırsız",
    blankUnlimited: "boş = sınırsız"
  },
  autonomy: {
    autonomy: "Özerklik",
    autoOn: "Özerk: ajanlar sormadan hareket eder",
    autoOff: "Önce sor: ajanlar araç onayı için durur",
    autoDesc: "Yeni başlatılan ajanlara uygulanır (her ajanın komutu yine de bunu geçersiz kılabilir).",
    lasting: "{{god}} kalıcı ajan ekleyebilir",
    lastingOn: "{{god}}, size sormadan kadroda kalan bir ajan ekleyebilir. Her biri onaylamadığınız token harcar ve her biri Gelen kutunuzda listelenir.",
    lastingOff: "Yalnızca siz. {{god}} tarafından gelen bir istek bekler ve bunu açarsanız çalışır.",
    lastingYes: "ben ve {{god}}",
    lastingNo: "yalnızca ben",
    autonomous: "özerk",
    askFirst: "önce sor",
    breaker: "Devre kesici",
    breakerDesc: "Kontrolden çıkan ajanlara ve harcamaya karşı koruma. Kesici, bu sınırları aşan bir ajanı önce yönlendirir, sonra kısıtlar, sonra durdurur.",
    velocity: "token hızı (tok/min)",
    velocityPlaceholder: "örn. 200000",
    repeatedLimit: "tekrarlanan araç sınırı",
    errorStormLimit: "hata fırtınası sınırı",
    defaultPlaceholder: "varsayılan",
    hardStop: "Zorla durdurma",
    hardStopDesc: "Tetiklendiğinde ajanı yalnızca kısıtlamak yerine SONLANDIRIR. Kapalı = önce yönlendir (önerilen).",
    killOnTrip: "tetiklenince sonlandır",
    steerFirst: "önce yönlendir",
    saved: "kaydedildi",
    hygiene: "Arşivleme",
    hygieneDesc: "Eski kartlar defterin yanındaki bir arşive taşınır ve Görevler ekranında Arşivlenenler altında aranabilir kalır. Çok uzun süre bekleyen bir soru işaretlenir, asla arşivlenmez. Token sınırı aşılınca {{godName}} panoyu özetlemesi için bir kez uyarılır; panonun tam metni önce board-archive.md dosyasına kaydedilir.",
    ticketPrefix: "Talep anahtarı ön eki",
    ticketPrefixHint: "Üç büyük harf veya rakam, ilki harf olmalı. Yeni kartlar {{example}} gibi anahtarlar alır.",
    hygieneField: {
      doneArchiveDays: "biten görevleri şu süreden sonra arşivle (gün)",
      staleFlagDays: "dokunulmayan görevleri şu süreden sonra işaretle (gün)",
      staleArchiveDays: "dokunulmayan görevleri şu süreden sonra arşivle (gün)",
      askNagDays: "açık bir soruyu şu süreden sonra hatırlat (gün)",
      boardTokenCap: "panoyu şu sınırdan sonra özetle (token)"
    }
  },
  memory: {
    semanticMemory: "Hafızanın tamamında ara",
    crossSession: "Oturumlar arası hatırlama",
    crossSessionDesc: "Ajanların notları dizinlenir; böylece ekip notları yalnızca birebir kelimelerle değil, anlamlarıyla da arayabilir.",
    kg: "Bilgi grafiği",
    kgTitle: "Kurumsal bilgi tabanı",
    kgDesc: "Belgelerinizi, görsellerinizi ve PDF'lerinizi ekleyin; ajanlar gerektiğinde kg aracıyla bunları sorgular.",
    adding: "ekleniyor…",
    addFiles: "dosya ekle…",
    docCount: "{{count}} belge dizinlendi",
    docCountPlural: "{{count}} belge dizinlendi",
    modelDesc: "Hızlı, İngilizceyi kapsar. Çok dilli, tüm dilleri kapsar ve daha büyük bir model indirir.",
    folder: "Hafıza klasörü",
    noFolder: "Bir ajan ilk kez not yazdığında oluşturulur.",
    reveal: "Klasörde göster",
    codex: {
      title: "Aramada Codex anıları",
      desc: "Bir Codex ajanının kendi hatırladıklarını aramaya kopyalar, böylece diğer ajanlar bulabilir. Yalnızca anılar, oturumları veya kayıtları asla. Siz açana kadar kapalı: bir Codex anısı bir kişinin ya da müşterinin bilgilerini içerebilir.",
      on: "Aramaya kopyalandı",
      off: "Kopyalanmıyor"
    }
  },
  connections: {
    responder: {
      heading: "Gelen mesajları kim yanıtlar",
      hint: "Bir Slack isteği veya bir ekip arkadaşının mesajı bu ajana gelir. Ajan çalışmıyorsa {{godName}} devralır.",
      orchestrator: "{{godName}} (önerilen)",
      temp: "Bir geçici ajan",
      tempClone: "Bir geçici ajan, {{name}} adlı ajanın klonu"
    },
    slack: "Slack",
    slackIntegration: "Slack entegrasyonu",
    showSlackHelp: "Slack bağlantı adımlarını göster",
    slackDesc: "Ekibiniz bir Slack ileti dizisinden iş gönderir ve yanıtı aynı ileti dizisinde okur. Bu sekmenin üstünde başka bir ajan seçmediyseniz {{godName}} yanıtlar.",
    connected: "● Bağlı",
    notConnected: "○ Bağlı değil",
    signingSecret: "İmzalama gizli değeri",
    signingSecretPlaceholder: "Slack uygulaması -> Basic Information -> Signing Secret",
    botToken: "Bot token'ı",
    channelId: "Kanal kimliği (isteğe bağlı)",
    channelPlaceholder: "C0123... veya tüm kanallar için boş",
    port: "Port",
    proactivePosting: "Kendiliğinden gönderim (uygulama başlatır): varsayılan olarak kapalı",
    start: "başlat",
    connectedBtn: "bağlı",
    stop: "durdur",
    listening: "dinleniyor",
    stopped: "durduruldu",
    requestUrl: "Request URL: Slack Event Subscriptions alanına yapıştırın",
    lastRequestUrl: "son Request URL: Durdur'a basana kadar Slack bunu yeniden kullanır",
    slackHint: "Slack uygulamanızda Event Subscriptions'ı etkinleştirin, message.channels / message.groups bot olayını ekleyin, yukarıdaki Request URL'yi ayarlayın ve çalışma alanınıza yeniden yükleyin. Tünel URL'si her yeniden başlatmada değişir; bu yüzden Başlat'a yeniden bastıktan sonra tekrar yapıştırın.",
    webhooks: "Webhook tetikleyicileri",
    showWebhookHelp: "Webhook API biçimini göster",
    webhooksDesc: "Her çağıran için bir uç nokta; her birinin kendi gizli değeri ve modu vardır. Hepsi tek bir sunucuyu paylaşır; bu yüzden yeni bir webhook ek maliyet getirmez.",
    listeningOn: "● Dinleniyor",
    notListening: "○ Dinlenmiyor",
    addWebhook: "webhook ekle",
    webhookWarning: "Açtığınız her webhook, gizli değerine sahip herkesin gönderim yapabileceği HERKESE AÇIK bir uç noktadır. Yeniler kapalı olarak gelir.",
    noWebhooks: "Henüz webhook yok. Bir araca iş devredebileceği bir URL vermek için bir tane ekleyin.",
    namePlaceholder: "bunu ne çağırıyor?",
    sure: "emin misiniz?",
    url: "URL",
    endpointPlaceholder: "webhook sunucusu dinlemeye başlayınca oluşur",
    secret: "Gizli değer",
    rotate: "yenile",
    mode: "Mod",
    webhooksHint: "Çağıranlar, gizli değeri x-md-webhook-secret başlığına koyarak webhook URL'sine POST isteği gönderir. Her webhook gövdeleri kendi JSON şemasıyla denetler; bunu {{godName}} Komuta Merkezi'ndeki Tetikleyiciler sekmesinde düzenleyin. Gelen her şeyin geçmişi de orada bulunur.",
    slackWay: {
      heading: "Slack ofise nasıl ulaşır",
      laptop: "Aynı anda yalnızca biri. Her yöntem için ofisin açık ve dizüstü bilgisayarın uyanık olması gerekir.",
      polling: {
        label: "Mesajları denetle",
        hint: "Önerilen. Tek token, herkese açık URL yok. Kesintiden sonra kaçırılanları yakalar.",
        foot: "Ofis, Slack'e belirli aralıklarla yeni mesaj olup olmadığını sorar. Dizüstü bilgisayar uykudayken gelen bir mesaj bir sonraki denetimde alınır."
      },
      help: {
        polling: "Slack bağlantısı, mesajları denetleyerek\n\n1. api.slack.com/apps › Create New App › From scratch. Adını Munder Difflin koyun ve çalışma alanınızı seçin.\n2. OAuth & Permissions › Bot Token Scopes: channels:history, groups:history, chat:write ve files:read ekleyin. Install to workspace ile yükleyin.\n3. Bot User OAuth Token (xoxb) değerini buradaki Bot token'ı alanına, kanal kimliğini de Kanal alanına kopyalayın.\n4. Botu o kanala davet edin: /invite @MunderDifflin\n5. Bağlantıyı test et'e, ardından Aç'a basın. Event Subscriptions ve Request URL gerekmez.",
        socket: "Slack bağlantısı, bağlı kalarak\n\n1. api.slack.com/apps › Create New App › From scratch. Adını Munder Difflin koyun ve çalışma alanınızı seçin.\n2. OAuth & Permissions › Bot Token Scopes: channels:history, groups:history, chat:write ve files:read ekleyin. Install to workspace ile yükleyin ve Bot User OAuth Token (xoxb) değerini buradaki Bot token'ı alanına kopyalayın.\n3. Socket Mode › Enable Socket Mode. Basic Information › App Level Tokens › Generate, kapsam connections:write. Token'ı (xapp) buradaki Uygulama token'ı alanına kopyalayın.\n4. Event Subscriptions › Enable Events › Subscribe to bot events: message.channels ve message.groups ekleyin. Request URL gerekmez. Kaydedin, Slack isterse yeniden yükleyin.\n5. Botu kanala davet edin: /invite @MunderDifflin. Kanal kimliğini Kanal alanına yazın, Bağlantıyı test et'e, ardından Aç'a basın.",
        webhook: "Slack bağlantısı, Slack'in ofisi çağırmasıyla\n\n1. api.slack.com/apps › Create New App › From scratch. Adını Munder Difflin koyun ve çalışma alanınızı seçin.\n2. Basic Information › Signing Secret: bunu buradaki İmzalama gizli değeri alanına kopyalayın.\n3. OAuth & Permissions › Bot Token Scopes: chat:write, channels:history ve groups:history ekleyin. Install to workspace ile yükleyin, ardından Bot User OAuth Token (xoxb) değerini buradaki Bot token'ı alanına kopyalayın.\n4. Webhook'u başlatmak ve Request URL'nizi almak için aşağıdaki başlat'a basın.\n5. Event Subscriptions › Enable Events › Request URL: buradaki Request URL'yi yapıştırın ve Slack'in yeşil onay işaretini bekleyin.\n6. Event Subscriptions › Subscribe to bot events: message.channels ve message.groups ekleyin.\n7. Event Subscriptions › Subscribe to events on behalf of users (Slack isterse önce eşleşen kullanıcı token kapsamlarını, channels:history ve groups:history, ekleyin): message.channels ve message.groups ekleyin.\n8. Save Changes'e basın, Slack isterse yeniden yükleyin, ardından botu kanalınıza davet edin: /invite @MunderDifflin\n\nRequest URL her başlatmada değişir; bu yüzden yeniden başlattıktan sonra tekrar yapıştırın."
      },
      socket: {
        label: "Bağlı kal",
        hint: "Anında. İki token, herkese açık URL yok. Kesintiyi bir telafi denetimi kapatır.",
        foot: "Ofis, Slack ile bir bağlantıyı açık tutar ve her mesajı anında alır. Dizüstü bilgisayar uyurken hiçbir şey gelmez; telafi denetimi bunları sonradan alır."
      },
      webhook: {
        label: "Slack ofisi çağırsın",
        hint: "Gelişmiş. İmzalama gizli değeri, port ve tünel gerektirir. Kesinti sırasında gelenler kaybolur."
      },
      botTokenHint: "Slack uygulaması › OAuth & Permissions › Bot User OAuth Token",
      appToken: "Uygulama token'ı",
      appTokenHint: "Slack uygulaması › Basic Information › App Level Tokens, kapsam connections:write",
      checkEvery: "Denetim aralığı",
      checkEveryHint: "Ofisin Slack'e yeni mesajları ne sıklıkla sorduğu",
      catchupEvery: "Telafi aralığı",
      catchupEveryHint: "Bağlantı kopukken gelenleri alır",
      tempCwd: "Geçici ajanların çalışma klasörü",
      tempCwdPlaceholder: "en yeni ajanın klasörü",
      tempCwdHint: "Bir geçici ajanın her Slack isteği için açtığı klasör.",
      choose: "Seç",
      turnOn: "Aç",
      turnOff: "Kapat",
      onBtn: "Açık",
      saved: "kaydedildi",
      on: "açık",
      startFailed: "başlatılamadı",
      tunnelMissing: "başlatıldı ama tünel kullanılamıyor",
      stoppedForSwitch: "durduruldu; yeni yöntem için Aç'a basın",
      notYet: "henüz yok",
      secondsAgo: "{{n}} sn önce",
      minutesAgo: "{{n}} dk önce",
      inSeconds: "{{n}} sn sonra",
      inMinutes: "{{n}} dk sonra",
      off: "Kapalı",
      everySeconds: "{{n}} saniye",
      everyMinute: "1 dakika",
      everyMinutes: "{{n}} dakika",
      everyHour: "1 saat",
      status: {
        polling: "{{team}} çalışma alanı @{{bot}} olarak denetleniyor, son denetim {{ago}}, sonraki {{next}}",
        socket: "{{team}} çalışma alanına @{{bot}} olarak bağlı, soket yenilendi: {{ago}}",
        catchup: "son telafi {{ago}}",
        reconnecting: "Slack'e yeniden bağlanılıyor"
      }
    },
    proactive: {
      label: "Slack'e kendiliğinden yaz",
      offHint: "Kapalı. Ofis yalnızca birinin önceden başlattığı bir ileti dizisinde yanıt verir.",
      onHint: 'Açık. Ofis ilk mesajı da gönderebilir ve bir istek gelir gelmez kısa bir "alındı" mesajı yollar.',
      what: "Bu, Slack'ten gönderilen işlere verilen yanıtları etkilemez. Bunlar her zaman kendi ileti dizilerine döner."
    },
    diag: {
      test: "Bağlantıyı test et",
      testing: "Test ediliyor…",
      noToken: "Bot token'ını yukarıya yapıştırın, ardından Bağlantıyı test et'e basın. Token'ı denetler ve kanallarınızı bulur; hiçbir şey kaydetmez.",
      missing: "Hâlâ gerekli: {{fields}}.",
      authFail: "Slack token'ı reddetti: {{error}}",
      ok: "{{team}} çalışma alanına @{{bot}} olarak bağlanıldı.",
      socketOk: "Soket açılıyor.",
      socketFail: "Soket açılmadı: {{error}}"
    },
    channelPick: {
      label: "Kanal",
      one: "#{{name}} kanalı kullanılıyor. Botun bulunduğu tek kanal bu.",
      choose: "Bot {{n}} kanalda. İzlemesi gereken kanalı seçin:",
      none: "Bot henüz hiçbir kanalda değil. Slack'te, izlemesini istediğiniz kanalda /invite @{{bot}} komutunu çalıştırın, ardından Bağlantıyı test et'e yeniden basın.",
      needScope: "Bu uygulama kanalları listeleyemiyor, bu yüzden kimliğin elle yazılması gerekiyor. Slack uygulamanıza channels:read ve groups:read kapsamlarını ekleyip yeniden yükleyin; bu alan kendiliğinden dolar.",
      error: "Kanallar listelenemedi: {{error}}. Bunun yerine kimliği yazın.",
      anyChannel: "Botun bulunduğu tüm kanallar. Bağlı kal yöntemi her kanalı anında duyar; bu yüzden kimlik gerekmez.",
      catchupNeedsChannel: "Telafi denetimini de istiyorsanız bir kanal seçin. Kanal seçilmezse dizüstü bilgisayar uykudayken gelen mesajlar sonradan alınmaz.",
      manual: "Kanal kimliği",
      manualHint: "Yukarıdaki seçimi geçersiz kılar. Boş bırakılırsa yukarıdaki seçim kullanılır.",
      privateTag: "özel"
    },
    advanced: {
      show: "Gelişmiş",
      hide: "Gelişmiş",
      hint: "Bağlantı yolu, isteği kimin işlediği, zamanlamalar ve gönderim."
    },
    saveBtn: "Kaydet",
    scopes: {
      needs: "Gereken kapsamlar",
      where: "Slack uygulaması › OAuth & Permissions › Bot Token Scopes. Bunları ekleyin, çalışma alanınıza yeniden yükleyin, ardından token'ı yapıştırın.",
      appNeeds: "Uygulama token'ı, Basic Information › App Level Tokens bölümünden {{scope}} kapsamına ihtiyaç duyar.",
      allGranted: "Bu token'da gereken tüm kapsamlar var.",
      missing: "Bu token'da şu kapsamlar eksik: {{scopes}}. Bunları Slack uygulamanıza ekleyin, yeniden yükleyin ve token'ı yeniden yapıştırın.",
      unknown: "Slack bu token'ın hangi kapsamlara sahip olduğunu bildirmedi; yukarıdaki listeyi elle denetleyin."
    },
    boundPort: "Port {{port}} dinleniyor.",
    boundPortMoved: "{{from}} numaralı port kullanımdaydı, bu yüzden bu oturum {{port}} numaralı portu dinliyor. Yerel bir çağıran {{port}} numaralı portu kullanmalı. Kayıtlı port değişmedi."
  },
  voice: {
    groqKey: "Groq API anahtarı",
    groqPlaceholder: "gsk_... (console.groq.com adresinden ücretsiz anahtar alın)",
    model: "Model",
    fast: "whisper-large-v3-turbo (hızlı)",
    accurate: "whisper-large-v3 (isabetli)",
    freeFlowHint: "Dikte etmenin iki yolu var: sıra yazma alanında Gönder'in üstündeki mikrofon düğmesine tıklayın (kaydetmek için tıklayın, dökümü almak için yeniden tıklayın) ya da herhangi bir ajanın terminaline bakarken konuşmak için Option (⌥) tuşunu basılı tutun ve döküm için bırakın. Her iki durumda da metin, göndermeden önce gözden geçirmeniz için yazma alanındaki taslağa düşer. İlk kayıtta macOS mikrofon izni ister.",
    realtime: "Gerçek zamanlı {{godName}}",
    voiceChat: "{{godName}} ile sesli sohbet",
    voiceChatDesc: "Orkestratörle gerçek zamanlı konuşun. {{godName}} sekmesinden açın; ses döngüsünün hangi mikrofonu ve hoparlörü kullanacağını burada seçin.",
    openaiKey: "OpenAI API anahtarı · ses",
    openaiKeyDesc1: "{{godName}} ile konuşmak OpenAI'ın Realtime API'si üzerinden çalışır: {{model}} modeline canlı bir bağlantıyla sesli giriş, sesli çıkış. Bu, ajanlarınızın kullandığı Claude aboneliğinden farklı bir hizmettir, bu yüzden kendi OpenAI API anahtarı gerekir.",
    openaiKeyDesc2: "Aşağıya bir kez yapıştırın. Bu bilgisayarda şifrelenir ve bir daha gösterilmez: her ses oturumu bundan kendi kısa ömürlü token'ını üretir ve anahtarın kendisi bilgisayarınızdan hiç çıkmaz. Ajanlar ve Modeller altında listelenen OpenAI anahtarıyla aynıdır; ikisinden birinde ayarlamanız yeterlidir.",
    keyPlaceholderSaved: "anahtar kaydedildi: değiştirmek için yenisini yapıştırın",
    save: "Kaydet",
    keySaved: "Anahtar kaydedildi, Talk hazır. {{godName}} kartından başlatın.",
    noKey: "Henüz anahtar yok. Bir anahtar kaydedilene kadar Talk kapalı kalır.",
    keySavedNote: "Anahtar kaydedildi, Talk hazır.",
    couldNotSave: "Anahtar kaydedilemedi.",
    idleDisconnect: "Boşta otomatik bağlantı kesme",
    "30s": "30 saniye",
    "1m": "1 dakika",
    "2m": "2 dakika",
    "3m": "3 dakika",
    "5m": "5 dakika",
    "10m": "10 dakika",
    never: "Kapalı (hiçbir zaman)",
    idleDisconnectDesc: "Konuşma olmadığında ses oturumunun otomatik kapanmadan önce ne kadar açık kalacağı. Bu kapalıyken bile harcama sınırı kontrolden çıkan bir oturumu durdurur.",
    title: "Orkestratörün sesi"
  },
  saved: "Kaydedildi",
  saving: "Kaydediliyor…",
  unsavedChanges: "kaydedilmemiş değişiklikler",
  unsavedWarning: "Kaydedilmemiş ayarlarınız var. Yine de kapatıp bunları kaybetmek istiyor musunuz?",
  worktrees: {
    title: "Çalışma ağaçları",
    refresh: "Yenile",
    desc: "Her yalıtılmış ajan ve her geçici ajan, projenin kendi kopyasında çalışır. Uygulama, işi birleştirilen bir kopyayı kaldırır; çöken bir ajanın kaydedilmemiş iş bıraktığı kopyayı ise tutar. Geri kalanlar siz silene kadar burada kalır ve disk alanı kullanır.",
    loading: "Diskte aranıyor",
    empty: "Diskte çalışma ağacı yok.",
    totalOne: "1 klasör",
    totalMany: "{{count}} klasör",
    totalSize: "toplam {{size}}",
    totalSoFar: "şu ana kadar {{size}}, {{count}} klasörün {{done}} tanesi ölçüldü",
    measuring: "ölçülüyor",
    checking: "İçeriği kontrol ediliyor",
    detached: "dal yok",
    ageToday: "bugün oluşturuldu",
    ageOne: "1 günlük",
    ageMany: "{{count}} günlük",
    live: "Burada bir ajan çalışıyor",
    liveHint: "Bu klasörde bir ajan çalışıyor. Önce ajanı durdurun.",
    notWorktree: "Hiçbir projenin çalışma ağacı değil. Gerekmiyorsa elle kaldırın.",
    notWorktreeHint: "Uygulama yalnızca git'e geri teslim edebildiği çalışma ağaçlarını siler.",
    clean: "Kaydedilmemiş bir şey yok",
    unknown: "İçeriği okunamadı",
    uncommittedOne: "commit edilmemiş 1 dosya",
    uncommittedMany: "commit edilmemiş {{count}} dosya",
    notInBaseOne: "{{base}} içinde olmayan 1 commit",
    notInBaseMany: "{{base}} içinde olmayan {{count}} commit",
    onlyHereOne: "başka hiçbir dalda olmayan 1 commit",
    onlyHereMany: "başka hiçbir dalda olmayan {{count}} commit",
    "delete": "Sil",
    deleting: "Siliniyor",
    deleteFolder: "Klasörü sil",
    deleteAnyway: "Yine de sil",
    keep: "Kalsın",
    confirmClean: "Bu klasörde kaydedilmemiş bir şey yok. Silinsin mi?",
    confirmUnread: "Uygulama bu klasörü okumayı henüz bitirmedi. İçinde iş varsa size yeniden sorulur.",
    confirmUnknown: "Uygulama bu klasörün içeriğini okuyamadı. İçindeki commit edilmemiş her şey kalıcı olarak kaybolur.",
    loseOne: "Commit edilmemiş 1 dosya kalıcı olarak kaybolacak.",
    loseMany: "Commit edilmemiş {{count}} dosya kalıcı olarak kaybolacak.",
    keepOne: "Birleştirilmemiş 1 commit {{branch}} dalında kalır. Yalnızca klasör silinir.",
    keepMany: "Birleştirilmemiş {{count}} commit {{branch}} dalında kalır. Yalnızca klasör silinir.",
    refused: {
      gitFailed: "Git bunu kaldırmadı: {{error}}",
      notOurs: "Bu klasör, uygulamanın silebileceği bir klasör değil."
    }
  },
  transcribe: {
    title: "Bu bilgisayarda dikte ve toplantılar",
    blurb: "Yazma alanında bas-konuş, toplantı için Stapler'a bir tık ve her uygulamaya dikte. Sözcükler burada üretilir; Groq'u seçmediğiniz sürece hiçbir şey bilgisayardan çıkmaz.",
    dictationUses: "Dikte için kullanılan",
    meetingsUse: "Toplantılar için kullanılan",
    engine: "Motor",
    engineAuto: "Otomatik (önerilen)",
    engineApple: "Apple, cihazda",
    engineWhisper: "Whisper, yerleşik",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq (bulut, anahtarınız gerekir)",
    engineNone: "Henüz yok",
    needsMac26: "macOS 26 gerekir",
    needsMoonshine: "aşağıdan indirin",
    needsGroqKey: "aşağıya anahtar ekleyin",
    engineHint: "Otomatik, indirildiyse dikte için Moonshine Medium'u, sonra bu bilgisayardaki en iyi modelle Whisper'ı, sonra bir anahtar eklediyseniz Groq'u kullanır. Toplantılar Whisper kullanır. Hiçbiri yoksa dikte kapalıdır. Apple'ın motoru yalnızca siz seçtiğinizde kullanılır.",
    model: "Model",
    modelBase: "Base (yerleşik)",
    modelBaseDesc: "60 MB, uygulamayla gelir. Temiz diktede sözcüklerin yaklaşık %97'si doğru, metin yarım saniye içinde.",
    modelSmall: "Small (indirme gerekir)",
    modelSmallDesc: "190 MB. Sözcüklerin yaklaşık %99'u doğru, bir saniyenin altında.",
    modelTurbo: "Large v3 Turbo (indirme gerekir)",
    modelTurboDesc: "574 MB. Sözcüklerin yaklaşık %99'u doğru. Daha yavaş: M1 Mac'te tuşu bırakmaktan metne yaklaşık 2 saniye, çalışırken yaklaşık 750 MB bellek.",
    modelMoonshine: "Moonshine Medium (indirme gerekir)",
    modelMoonshineDesc: "269 MB. Yalnızca İngilizce, dikte için. Hızlı: M1 Mac'te 6 saniyelik bir cümle için tuşu bırakmaktan metne yaklaşık 1 saniye, çalışırken yaklaşık 900 MB bellek. Özel sözcükleriniz ona anahtar terimler olarak ulaşır.",
    inUse: "Kullanımda",
    use: "Kullan",
    download: "İndir",
    downloading: "İndiriliyor",
    downloadingPct: "İndiriliyor, %{{pct}}",
    downloadFailed: "İndirme başarısız: {{error}}",
    downloadCancel: "İptal",
    downloadNotFound: "Bu model henüz indirme sunucumuzda yok. Bu bilgisayarda bir sorun yok. Bir sonraki güncellemeden sonra yeniden deneyin.",
    downloadNetwork: "İndirme sunucusuna ulaşılamadı. Bağlantıyı kontrol edip yeniden deneyin.",
    downloadStalled: "Sunucu 30 saniye boyunca veri göndermedi, bu yüzden indirme durduruldu. Kaldığı yerden devam etmek için İndir'e basın.",
    downloadCancelled: "İndirme iptal edildi. Kaldığı yerden devam etmek için İndir'e basın.",
    downloadDiskFull: "Disk dolu. Yaklaşık {{size}} MB yer açıp yeniden deneyin.",
    downloadNoPermission: "Uygulamanın model klasörüne yazma izni yok: {{folder}}",
    downloadChecksum: "Gelen dosya beklenen model değildi, bu yüzden silindi. Yeniden deneyin.",
    downloadShort: "İndirme, dosyanın tamamı gelmeden bitti. Kaldığı yerden devam etmek için İndir'e basın.",
    downloadBusy: "Başka bir model indiriliyor. Bitmesini bekleyin ya da önce onu iptal edin.",
    anyApp: "Her uygulamaya dikte",
    anyAppDesc: "Herhangi bir uygulamada tuşu basılı tutun, konuşun, bırakın: metin imlecin olduğu yere yazılır. Mikrofon ve Erişilebilirlik izni gerekir.",
    anyAppReasonWayland: "Bu sürümde Linux'ta her uygulamaya dikte için X11 gerekir. Bu bir Wayland oturumu.",
    anyAppReasonNoHelper: "Bu platformun tuş yardımcısı bu derlemede yok.",
    anyAppReasonFloor: "Her uygulamaya dikte ana kat tarafından etkinleştirilir.",
    anyAppEngineFile: "Burada {{engine}} kullanılır: sözcükler tuşu bıraktıktan sonra gelir.",
    pushToTalkKey: "Bas-konuş tuşu",
    pushToTalkHint: "Konuşurken herhangi bir uygulamada basılı tutun. Tek başına Option saniyenin üçte biri kadar sonra başlar, böylece Option kısayolları çalışmaya devam eder.",
    permMic: "Mikrofon",
    permAccessibility: "Erişilebilirlik",
    granted: "verildi",
    notGranted: "verilmedi",
    allow: "İzin ver",
    openSystemSettings: "Sistem Ayarları'nı aç",
    meetingSystemAudio: "Görüşmelerin karşı tarafını da kaydet",
    meetingSystemAudioDesc: "Toplantı, mikrofonunuzun yanında bilgisayarın çaldığı sesi de kaydeder ve dökümde Siz ve Onlar yazar. Kapalı: önceki gibi yalnızca mikrofonunuz.",
    sysAudioScreen: "Ekran Kaydı",
    sysAudioMacTooOld: "macOS 13 veya üstü gerekir; bu Mac yalnızca mikrofonunuzu kaydeder.",
    sysAudioNoHelper: "Yakalama yardımcısı bu derlemede yok; toplantılar yalnızca mikrofonunuzu kaydeder.",
    sysAudioWindowsReady: "Hazır: Windows çaldığı sesi uygulamaya verir, izin gerekmez.",
    sysAudioMonitorFound: "Monitör bulundu: {{name}}",
    sysAudioNoMonitor: "Bu bilgisayarda sistem sesi kaynağı yok: PulseAudio veya PipeWire çıkışın bir monitörünü sunmuyor. X11 ya da Wayland olması fark etmez.",
    sysAudioUnavailable: "Bu platformda kullanılamaz; toplantılar yalnızca mikrofonunuzu kaydeder.",
    meetingKey: "Toplantı başlat veya durdur",
    meetingKeyHint: "Bu bilgisayarda herhangi bir yerde bir basış Stapler toplantısı başlatır, ikinci basış durdurur.",
    meetingKeyArmed: "Etkin: {{key}}",
    meetingKeyFloor: "Ana kat tarafından etkinleştirildi.",
    meetingKeyNoHelper: "Tuş yardımcısı bu derlemede yok; kısayol burada hiçbir şey yapmaz.",
    meetingKeyOldHelper: "Bu derlemedeki tuş yardımcısı bu kısayol için çok eski; yeniden derleyin.",
    meetingKeyBad: "Geçerli bir kısayol değil: bir değiştirici tuş artı bir tuş ya da tek başına bir F tuşu olmalı.",
    meetingKeyRefused: "{{os}}, {{key}} kısayolunu reddetti: başka bir uygulama bu kısayolu kullanıyor. Başka birini seçin.",
    meetingKeyFailed: "Tuş yardımcısı başlamadı: {{detail}}",
    meetingKeySame: "{{key}} zaten bas-konuş tuşu. Başka birini seçin.",
    meetingKeyWayland: "Bu sürümde Linux'ta genel kısayollar X11 gerektirir. Bu bir Wayland oturumu, bu yüzden kısayol hiçbir şey yapmaz; puck'a tıklamak yine de toplantı başlatır.",
    captureKey: "Stapler'a ekran görüntüsü al",
    captureKeyHint: "Herhangi bir yerde bir basış puck ile birlikte yakalama kutusunu açar; ikinci basış görüntüyü alır ve görüntü karta eklenir. Gönderim başına en fazla 8.",
    chordCustom: "Özel: {{chord}}",
    chordDefault: "(varsayılan)",
    captureKeyNeedsHelper: "{{key}} bu platformda tuş yardımcısının bir sonraki derlemesini gerektirir; o gelene kadar kısayol hiçbir şey yapmaz. Puck'taki Ekran görüntüsü düğmesi çalışır.",
    captureKeyMeeting: "{{key}} toplantıları başlatıp durduruyor. Başka birini seçin.",
    captureKeyWayland: "Bu sürümde Linux'ta genel kısayollar X11 gerektirir. Bu bir Wayland oturumu, bu yüzden kısayol hiçbir şey yapmaz; puck'taki Ekran görüntüsü düğmesi yine de çalışır.",
    testPaste: "Yapıştırmayı dene",
    vocabulary: "Yerleşik sözcük dağarcığı",
    vocabularyDesc: "Teknoloji dünyasında sık geçen {{count}} ad; böylece Anthropic, Kubernetes ve ARR doğru yazılır.",
    customWords: "Sözcükleriniz",
    customWordsPlaceholder: "Her satıra bir tane: şirketiniz, ürününüz, kişi adları, kullandığınız kısaltmalar",
    wordsCount: "Motora {{total}} sözcük ulaşır ({{custom}} tanesi sizin). Whisper ilk {{whisper}} tanesini tutar; Apple'ın motoru hepsini alır.",
    saved: "Kaydedildi",
    chordHold: "Yalnızca {{key}} tuşunu basılı tutun   {{words}}",
    dictationSounds: "Başlama ve durma sesleri",
    dictationSoundsDesc: "Dikte dinlemeye başladığında ve durduğunda yumuşak bir ses.",
    groqTitle: "Dikte için GROQ API",
    dictationSwitch: "Dikte",
    dictationSwitchDesc: "Kapalı: hiçbir yerde dikte yok. Tuşu basılı tutmak, mikrofon düğmeleri ve Stapler'ın Mesaj kaydet seçeneği hiçbir şey yapmaz. Toplantılar ve ekran görüntüleri çalışmaya devam eder.",
    nothingCanTranscribe: "Burada konuşmayı metne çevirebilecek bir şey yok, bu yüzden dikte kapalı. Aşağıdan bir model indirin ya da bir Groq anahtarı ekleyin.",
    suggestSmall: "Daha iyi doğruluk: 190 MB'lık modeli indirin.",
    suggestClose: "Kapat",
    warming: "Whisper hazırlanıyor. Güncellemeden sonraki ilk başlatma yaklaşık bir dakika sürer; sonrakiler bir saniye sürer.",
    modelHint: "Otomatik, bu bilgisayardaki en iyi modeli kullanır: indirildiyse Large v3 Turbo, yoksa indirdiyseniz Small, o da yoksa Base. Kendiniz seçmek için Kullan'a basın.",
    modelMissing: "Bu bilgisayarda yok",
    whisperWith: "Whisper, {{model}}"
  },
  frame: {
    about: "Bu nedir?",
    aboutField: "{{name}} hakkında",
    partlySaved: "Bir değişiklik dışında kaydedildi: {{error}}",
    onSave: "Kaydet'e bastığınızda kaydedilir.",
    done: "Bitti"
  },
  accounts: {
    cancel: "İptal",
    title: "Hesaplarınız",
    summary_one: "{{n}} bağlı",
    summary_other: "{{n}} bağlı",
    intro: "Diğer hizmetlerdeki kendi hesaplarınız. Tarayıcınızda hizmetin sayfasında giriş yaparsınız; ajanlar parolanızı asla görmez.",
    info: "Girişler bu bilgisayarda değil, ABD'deki bir hizmet olan Nango'da tutulur. Bir ajan uygulama üzerinden kısa ömürlü erişim alır ve girişin kendisini asla görmez.",
    browser: "Ajanlar web sitelerine sizin adınıza giriş yapamaz. Bunun yerine bir hesap bağlayın.",
    provider: {
      calendar: "Takvimlerinizdeki etkinlikleri okur, ekler, değiştirir ve siler.",
      drive: "Ajanlarınızın oluşturduğu dosyaları okur, değiştirir ve siler. Diğer dosyalarınızı göremezler.",
      gmailName: "Gmail",
      gmail: "Gmail adresinizden e-posta gönderir. Ajanlarınız e-postalarınızı okuyamaz."
    },
    row: {
      connected: "{{when}} bağlandı · kullanan: {{names}}",
      unused: "{{when}} bağlandı · henüz kullanan ajan yok",
      connectedOnly: "{{when}} bağlandı",
      connectedAfter: "{{when}} bağlandı · kullanan: {{names}}",
      unusedAfter: "{{when}} bağlandı · henüz kullanan ajan yok",
      connectedOnlyAfter: "{{when}} bağlandı"
    },
    chip: {
      connected: "Bağlı",
      reconnect: "Yeniden bağlan",
      paused: "Duraklatıldı",
      notConnected: "Bağlı değil",
      opening: "Açılıyor",
      waiting: "Bekleniyor",
      disconnecting: "Bağlantı kesiliyor",
      later: "Daha sonra"
    },
    connectBtn: "Bağlan",
    disconnectBtn: "Bağlantıyı kes",
    reconnectBtn: "Yeniden bağlan",
    openAgain: "Sayfayı yeniden aç",
    tryAgain: "Yeniden dene",
    seePro: "Pro'yu gör",
    waiting: "Tarayıcınızda tamamlayın. Geri döndüğünüzde bu satır güncellenir.",
    connectedToast: "{{provider}} bağlandı. Kullanması gereken ajanlar için açın.",
    expired: "Giriş sayfasının süresi doldu. Yenisini almak için Bağlan'a basın.",
    startFailedTitle: "Bağlantı başlatılamadı.",
    startFailed: "Bir dakika sonra yeniden deneyin.",
    broken: "Google bu bağlantıyı artık kabul etmiyor. Yeniden bağlanana kadar {{names}} için çalışmaz.",
    brokenNoAgent: "Google bu bağlantıyı artık kabul etmiyor. Yeniden bağlanana kadar hiçbir ajan için çalışmaz.",
    fullTitle: "Bağlantılar şu an için dolu.",
    full: "Şu anda yeni bağlantı ekleyemiyoruz. Mevcut bağlantılarınız çalışmaya devam eder. Daha sonra yeniden deneyin.",
    offlineTitle: "Çevrimdışı.",
    offline: "Bu bilgisayar çevrimdışı. {{time}} itibarıyla gösteriliyor. Yeniden çevrimiçi olduğunuzda bağlanın.",
    offlineNoList: "Bu bilgisayar çevrimdışı. Yeniden çevrimiçi olduğunuzda bağlanın.",
    loadFailedTitle: "Bağlantılarınız yüklenemedi.",
    loadFailed: "Bağlantılarınız etkilenmedi. Onları kullanan ajanlar çalışmaya devam eder.",
    pausedTitle: "Bağlantılar duraklatıldı.",
    paused: "Bağlantılar Pro ile gelir ve Pro'nuz sona erdi. Şu anda çalışmıyorlar. Korumak için 30 gün içinde yeniden Pro alın; sonrasında silinirler.",
    disconnect: {
      title: "{{provider}} bağlantısı kesilsin mi?",
      stops: "{{provider}}, {{names}} için çalışmayı durdurur.",
      stopsAll: "{{provider}}, bu Mac'teki ve Cloud Office'inizdeki tüm ajanlar için çalışmayı durdurur.",
      deleted: "Hesabınıza erişimimiz silinir. İstediğiniz zaman yeniden bağlanabilirsiniz.",
      deletedWith: "{{account}} hesabına erişimimiz silinir. İstediğiniz zaman yeniden bağlanabilirsiniz."
    },
    disconnectedToast: "{{provider}} bağlantısı kesildi.",
    notDisconnectedTitle: "Bağlantı kesilmedi.",
    notDisconnected: "{{provider}} hâlâ bağlı. Yeniden deneyin.",
    free: "Bağlantılar Pro ile gelir.",
    confirm: {
      title: "Bu bilgisayarı onaylayın",
      making: "Kod oluşturuluyor.",
      body: "Hesaplarınızı bağlamak için bu bilgisayarı {{console}} üzerinde onaylayın. Bu kodu oraya yazın:",
      bodyOpen: "Bu kodu açılan sayfaya yazın:",
      goodFor: "10 dakika geçerlidir.",
      shows: "Sayfa bu bilgisayarı {{computer}} adıyla ve {{eight}} anahtarıyla gösterecek.",
      showsKeyOnly: "Sayfa bu bilgisayarın anahtarını {{eight}} olarak gösterecek.",
      open: "Sayfayı aç",
      openAgain: "Sayfayı yeniden aç",
      waiting: "Sayfada onaylamanız bekleniyor.",
      ranOut: "Bu kodun süresi 10 dakika sonunda doldu.",
      refused: "Sayfa bu bilgisayarı onaylamadı. Hiçbir şey değiştirilmedi.",
      crowded: "Bu bilgisayar için başka bir istek araya girdi.",
      notConfirmed: "Onaylanmadı.",
      noCode: "Henüz kod yok.",
      elsewhere: "Bu uygulamanın başka bir penceresinde zaten bekleyen bir kod var. Orada tamamlayın ya da o pencereyi kapatıp yeniden deneyin.",
      unreachable: "{{console}} adresine ulaşılamadı, bu yüzden kod oluşturulamadı. İnternet bağlantınızı kontrol edip yeniden deneyin.",
      unknownLicence: "{{console}} bu bilgisayardaki lisansı tanımıyor, bu yüzden kod oluşturulamadı. Hesabınızdaki lisans olduğunu kontrol edin, sonra yeniden deneyin.",
      otherComputer: "{{console}} üzerinde lisansınız başka bir bilgisayarda, bu yüzden burada kod oluşturulamadı. {{console}} üzerinde lisansınızı bu bilgisayara taşıyın, sonra yeniden deneyin.",
      turnedDown: "{{console}} yanıt verdi ama bu bilgisayar için kod oluşturmadı. Birkaç dakika sonra yeniden deneyin. Yine olursa support@harnessmd.com adresine yazın.",
      openFailed: "Sayfa açılmadı. Yeniden deneyin.",
      startAgain: "Yeniden başla",
      done: "Bu bilgisayar {{console}} üzerinde onaylandı."
    },
    key: {
      unreadableTitle: "Bu bilgisayarın bağlantı anahtarı okunamıyor.",
      unreadable: "Bağlantılarınız silinmedi. Bilgisayarınız Munder Difflin'in anahtar zincirini kullanmasına izin vermenizi istediyse izin verin ve yeniden deneyin.",
      startOver: "Bu bilgisayarda baştan başla",
      startOverHint: "Bu bilgisayar için yeni bir anahtar oluşturur. Bunu {{console}} üzerinde onaylarsınız ve önce lisansınızı oraya taşımanız gerekebilir.",
      askTitle: "Bu bilgisayarda baştan başlansın mı?",
      ask: "Bu, bu bilgisayar için yeni bir bağlantı anahtarı oluşturur. Bağlantılarınız silinmez. Yeni anahtarı {{console}} üzerinde onaylarsınız; kabul edilmeden önce lisansınızı oraya taşımanız gerekebilir.",
      startingOverWord: "Bu bilgisayar için yeni bir anahtar oluşturuluyor.",
      startingOver: "Bu biraz sürebilir.",
      startOverYes: "Baştan başla"
    },
    unavailable: {
      word: "Hesaplar kullanılamıyor",
      text: "Hesap hizmeti şu anda yanıt vermiyor. Bu bilgisayar hâlâ onaylı ve bağlantılarınız çalışmaya devam ediyor.",
      textUnknown: "Hesap hizmeti şu anda yanıt vermiyor, bu yüzden hesaplarınız listelenemiyor. Bağlantılarınız çalışmaya devam ediyor.",
      stillWord: "Hâlâ kullanılamıyor",
      still: "Son deneme: {{time}}. Hesap hizmeti hâlâ yanıt vermiyor."
    },
    trying: "Yeniden deneniyor",
    triedAt: "Son deneme: {{time}}."
  },
  conn: {
    answeredBy: "Yanıtlayan",
    appliesOnSave: "Kaydet'e bastığınızda uygulanır.",
    state: {
      connected: "Bağlı",
      needs: "Gerekli: {{fields}}",
      notConnected: "Bağlı değil",
      off: "Kapalı",
      on: "Açık",
      listening: "Dinliyor",
      notListening: "Dinlemiyor"
    },
    slack: {
      title: "Slack",
      info: "Slack kanalınızdaki mesajlar aşağıda seçtiğiniz ajana ulaşır ve yanıtı ileti dizisine geri gider. Ajan seçilmediğinde {{godName}} yanıtlar.",
      "switch": "Slack'i kullan",
      field: {
        botToken: "Bot token'ı",
        appToken: "Uygulama token'ı",
        channelId: "Kanal kimliği",
        signingSecret: "İmzalama gizli değeri"
      },
      botTokenInfo: "xoxb ile başlar. Slack app › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "xapp ile başlar. Slack app › Basic Information › App Level Tokens, kapsam connections:write. Bununla mesajlar gönderildiği anda gelir.",
      channelInfo: "Yanıt verilecek kanallar. Varsayılan Tüm kanallar: botun bulunduğu her kanal; yani Slack'te botu bir kanala ekleyin, orada yanıt verir. Yalnızca bazılarında yanıt vermek için Tüm kanallar işaretini kaldırın ve istediklerinizi işaretleyin; Bağlantıyı test et bunları listeler. Bota gönderilen doğrudan mesajlar her zaman yanıtlanır.",
      signingSecretInfo: "Slack app › Basic Information › Signing Secret. Slack bu Mac'e yaptığı her çağrıyı bununla imzalar.",
      anyChannel: "Botun bulunduğu her kanal",
      allChannels: "Tüm kanallar",
      pickChannels: "Bir veya daha fazla kanal seçin",
      channelsCount: "{{n}} kanal",
      listChannels: "Botun kanallarını listelemek için Bağlantıyı test et'e basın ya da kimlikleri virgülle ayırarak yazın.",
      noneMeansAll: "Hiçbiri işaretli değilse botun bulunduğu her kanalda yanıt verir.",
      answeredByInfo: "Slack isteklerini kimin karşılayacağı. Ekip arkadaşlarının mesajları da aynı ajana gider. O ajan durdurulmuşsa {{godName}} yanıtlar.",
      way: {
        socket: "Canlı: mesajlar gönderildiği anda gelir.",
        polling: "Kanalı her dakika kontrol eder. Canlı yapmak için bir uygulama token'ı ekleyin.",
        webhook: "Slack bu Mac'teki genel bir adresi çağırır."
      },
      howTo: "Bunlar nasıl alınır",
      steps: `En hızlısı: uygulamayı manifestten oluşturun.
1. Yukarıdaki Manifesti kopyala düğmesine basın.
2. api.slack.com/apps › Create New App › From a manifest. Çalışma alanınızı seçin, manifesti yapıştırın, ardından Next ve Create.
3. Install App › Install to Workspace › Allow. Bot User OAuth Token'ı (xoxb) Bot token'ı alanına kopyalayın.
4. Basic Information › App Level Tokens › Generate Token and Scopes: connections:write ekleyin, ardından Generate. Token'ı (xapp) Uygulama token'ı alanına kopyalayın. Aralıklarla kontrol et seçeneğinin buna ihtiyacı yoktur.
5. Slack'te, yanıt vermesi gereken her kanalda /invite @{{handle}} yazın. Kişiler ona doğrudan da mesaj gönderebilir. Bağlantıyı test et düğmesine, ardından Kaydet'e basın.

Slack sizi adım adım mı yönlendiriyor? "What it can respond to in Slack?" adımında {{events}} bot olaylarını ekleyin.

Uygulamayı elle mi oluşturdunuz? {{scopes}} bot kapsamları gerekir. Otomatik ve Canlı için ayrıca Socket Mode açık olmalı, Event Subscriptions › Subscribe to bot events altında {{events}} bot olayları eklenmeli ve App Home › Messages Tab mesajlara izin verilerek açılmalı. Her değişiklikten sonra uygulamayı yeniden yükleyin. Aralıklarla kontrol et için olay gerekmez.`,
      wayLabel: "Bağlantı türü",
      wayInfo: "Otomatik, uygulama token'ı varsa canlıdır, yoksa her dakika kontrol eder. Canlı, Slack uygulamanızda bot olaylarını gerektirir; canlı bir mesaj gelene kadar ofis ayrıca her dakika kontrol eder. Aşağıdaki alanlar seçilen türe göre değişir.",
      wayChoice: {
        auto: "Otomatik",
        socket: "Canlı (soket modu)",
        polling: "Aralıklarla kontrol et",
        webhook: "Slack bu Mac'i çağırır (webhook)"
      },
      proactiveShort: "Slack'te başlamayan güncellemeleri de gönder.",
      copyManifest: "Manifesti kopyala",
      manifestCopied: "Kopyalandı",
      manifestInfo: "Slack uygulamasının izinlerini, olaylarını ve doğrudan mesajlarını tek yapıştırmada kurar.",
      liveMissing: "Slack şunları canlı bağlantıya göndermiyor: {{events}}. Bu mesajlar yine de dakikalık kontrolle gelir. Hemen almak için Slack uygulamanızda Event Subscriptions › Subscribe to bot events altında ekleyin, ardından uygulamayı yeniden yükleyin.",
      catchupOff: "Dakikalık kontrol kapalı, bu yüzden bağlantı kesikken kaçırılan mesaj alınmaz: {{error}}"
    },
    webhook: {
      answeredByInfo: "Webhook kendi ajanını belirtmediğinde webhook çağrısını kimin karşılayacağı. O ajan durdurulmuşsa {{godName}} yanıtlar.",
      address: "Genel adres",
      addressInfo: "Paylaşılan genel temel adres. Her webhook buna kendi kimliğini ekler."
    },
    inbound: {
      title: "Gelen entegrasyonlar",
      info: "İnternetteki araçların çağırabileceği, kimlik doğrulamalı genel bir webhook alın. Her webhook'un kendi adresi ve gizli değeri vardır; gelenler seçtiğiniz ajana gider.",
      lead: "İnternetteki araçların çağırabileceği, kimlik doğrulamalı genel bir webhook alın.",
      defaultAgent: "Varsayılan ajan",
      add: "Yeni gelen webhook ekle",
      samples: "Ya da bir örnekle başlayın:",
      sampleBlank: "Boş",
      list: "Gelen webhook'larınız",
      form: {
        title: "Gelen webhook ekle",
        type: "Webhook türü",
        typeChoice: {
          custom: "Boş (herhangi bir araç)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "Kabul ettiği istek",
        acceptsInfo: "Bu şemaya göre denetlenen bir JSON gövdesi. message alanı olmalıdır; title, kind ve from isteğe bağlıdır.",
        acceptsService: {
          github: "GitHub'ın kendi olay yükü: çekme istekleri, issue'lar ve yorumlar.",
          linear: "Linear'ın kendi olay yükü: issue'lar ve yorumlar.",
          telegram: "Telegram'ın güncelleme yükü: insanların botunuza gönderdiği mesajlar."
        },
        badSchema: "Şema geçerli bir JSON değil.",
        auth: "Kimlik doğrulama",
        authChoice: {
          header: "Başlıkta gizli değer",
          bearer: "Bearer belirteci",
          hmac: "İmzalı gövde (HMAC SHA-256)"
        },
        authService: {
          github: "GitHub her teslimatı gizli değerle imzalar (X-Hub-Signature-256). Gizli değeri GitHub'a siz yapıştırırsınız.",
          linear: "Linear her teslimatı kendi imzalama gizli değeriyle imzalar (Linear-Signature). Webhook'u Linear'da oluşturduktan sonra buraya yapıştırın.",
          telegram: "Telegram gizli değeri X-Telegram-Bot-Api-Secret-Token içinde gönderir. Kaydet, botunuzu bununla kaydeder."
        },
        goesTo: "Hangi ajana gideceği",
        prompt: "Her olaya eklenen istem",
        afterSave: "Kaydet'e bastıktan sonra adres ve gizli değer listede görünür.",
        confirm: "Webhook ekle"
      },
      changedByAgent: "Bir ajan tarafından değiştirildi, yeniden yükleyin. Buradaki webhook düzenlemeleriniz kaydedilmedi.",
      reload: "Yeniden yükle",
      creatingAddress: "Adres oluşturuluyor…",
      addressFailed: "Adres oluşturulamadı: {{error}}",
      addressTimedOut: "Adres henüz görünmedi. İnternet bağlantınızı kontrol edip yeniden deneyin.",
      retry: "Yeniden dene",
      deleteNamed: "{{name}} öğesini sil",
      deleteConfirm: "Kaydedince sil",
      deleteOnSave: "Kaydet'e bastığınızda silinir.",
      undo: "Geri al",
      "delete": "Sil",
      keep: "Kalsın"
    }
  },
  integ: {
    howTo: "Nasıl bağlanılır",
    saveFailed: "Webhook'lar kaydedilemedi.",
    defaultAgent: "varsayılan ajan",
    more: "Daha fazla",
    guardrails: "Her mesaja güvenlik kuralları ekle",
    enabled: "{{name}} açık",
    receiving: "Alınıyor",
    paused: "Duraklatıldı",
    urlInfo: "Bunu hizmete yapıştırın. Herkese açıktır ve yalnızca gizli değere sahip bir çağıran içeri girebilir.",
    urlAfterSave: "Kaydettikten sonra gösterilir",
    promptInfo: "Ajanın buradan gelen her mesajla ne yapması gerektiği. Her biriyle birlikte gönderilir.",
    field: {
      name: "Ad",
      description: "Açıklama",
      prompt: "Talimatlar",
      url: "Adres",
      secret: "Gizli değer"
    },
    secretInfo: {
      custom: "Çağıran bunu x-md-webhook-secret başlığında gönderir.",
      github: "Bunu GitHub'da webhook'un Secret alanına yapıştırın.",
      linear: "Linear kendi imzalama gizli değerini oluşturur. Linear'daki webhook sayfasından alıp buraya yapıştırın."
    },
    promptPlaceholder: {
      custom: "Örneğin: bunlar destek masamızdan geliyor. Taslak bir yanıtla cevap verin.",
      github: "Örneğin: yeni çekme isteklerini inceleyin ve bulduğunuz sorunları yorum olarak yazın.",
      linear: "Örneğin: ajana bir issue atandığında üzerinde çalışmaya başlayın.",
      telegram: "Örneğin: ürünümüzle ilgili soruları kısaca yanıtlayın."
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub depo olaylarını (çekme istekleri, issue'lar, yorumlar) seçtiğiniz ajana gönderir.",
      inboundOnly: "Olaylar ajana gider. Yanıtlar henüz GitHub'a geri gönderilmiyor.",
      steps: "1. Bağlan'a, ardından Kaydet'e basın. Adres burada görünür.\n2. GitHub'da: deponuz › Settings › Webhooks › Add webhook.\n3. Payload URL: buradaki adres. Content type: application/json. Secret: buradaki gizli değer.\n4. İstediğiniz olayları seçin, ardından Add webhook. GitHub önce bir ping gönderir; o yok sayılır."
    },
    linear: {
      title: "Linear",
      info: "Linear, issue ve yorum olaylarını seçtiğiniz ajana gönderir.",
      inboundOnly: "Olaylar ajana gider. Yanıtlar henüz Linear'a geri gönderilmiyor.",
      steps: "1. Bağlan'a, ardından Kaydet'e basın. Adres burada görünür.\n2. Linear'da: Settings › API › Webhooks › New webhook. Adresi yapıştırın, kaynak türlerini seçin, oluşturun.\n3. Linear'ın o webhook için gösterdiği imzalama gizli değerini buradaki Gizli değer alanına kopyalayın, sonra yeniden kaydedin."
    },
    telegram: {
      title: "Telegram",
      info: "Telegram botunuza gelen mesajlar seçtiğiniz ajana ulaşır.",
      inboundOnly: "Mesajlar ajana gider. Yanıtlar henüz Telegram'a geri gönderilmiyor.",
      steps: "1. Telegram'da @BotFather'a mesaj gönderin: /newbot, ardından adımları izleyin. Size bir bot token'ı verir.\n2. Bağlan'a basın, bot token'ını yapıştırın, Kaydet'e basın. Uygulama Telegram'a mesajları nereye göndereceğini bildirir.\n3. Botunuza mesaj gönderin. Mesaj ajana ulaşır.",
      botToken: "Bot token'ı",
      botTokenInfo: "@BotFather'dan alınır. Kaydet'e bastığınızda botu bağlamak için bir kez kullanılır ve saklanmaz.",
      registerFailed: "Telegram botu kabul etmedi: {{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "Destek masası",
      descriptionPlaceholder: "Bunu neyin çağırdığı, birkaç sözcükle",
      promptPlaceholder: "Ajanın her çağrıyla ne yapması gerektiği"
    },
    list: {
      open: "Otomasyonlar'ı aç",
      same: "Bunlar Otomasyonlar'daki webhook otomasyonlarıyla aynıdır. Burada yapılan bir değişiklik orada da görünür.",
      none: "Henüz webhook yok.",
      to: "hedef: {{name}}",
      edit: "Düzenle"
    }
  },
  keys: {
    providers: {
      title: "Yapay zekâ sağlayıcı anahtarları",
      info: "Kendi anahtarını getiren motorların anahtarları: OpenCode, Crush, pi.dev ve Qwen. Şifreli saklanır ve bir daha gösterilmez; motor, ajan başladığında anahtarını okur. Claude Code ve Codex kendi girişlerini kullanır.",
      summary: "{{total}} anahtarın {{n}} tanesi ayarlı"
    },
    envVar: "Ajanlar bunu {{name}} olarak okur.",
    willSave: "Kaydet'e bastığınızda kaydedilir.",
    willRemove: "Kaydet'e bastığınızda kaldırılır.",
    remove: "Kaldır",
    undo: "Geri al",
    live: "Çalışan ajanlar bir anahtarı veya gizli değeri, kaydettiğiniz anda yeniden başlatma olmadan kullanabilir.",
    conn: {
      title: "Hizmet bağlantıları",
      info: "Ajanlarınızın uygulama üzerinden eriştiği Razorpay, Stripe veya GitHub gibi hizmetler. Her biri temel URL'sini, nasıl giriş yaptığını (başlık, bearer, HTTP basic, sorgu veya önek) ve anahtarını şifreli olarak saklar; anahtar bir ajana asla gösterilmez. Düzenle hepsini ayarlar, Test et anahtarı kontrol eder. Ajanlarınıza dışarıdan ulaşan webhook'lar ve Slack, Bağlantılar bölümündedir.",
      summary: "{{total}} bağlantının {{n}} tanesi hazır",
      empty: "Henüz hizmet bağlantısı yok.",
      openAll: "Tümünü aç"
    },
    custom: {
      title: "Özel gizli değer ekle",
      notConnection: "{{id}} bağlantısı bunu okumaz. Anahtarını, Ajanlarınızın kullandığı uygulamalar altındaki o bağlantıya girin.",
      info: "Bir ajanın ihtiyaç duyduğu her şey için bir ad ve bir değer, örneğin bir hizmet token'ı. Bu bilgisayarda şifrelenmiş olarak saklanır ve bir daha gösterilmez. Her ajan bunu o adda bir ortam değişkeni olarak okur. Ajanlarınızın kullandığı uygulamalar bunları okumaz.",
      summary: "{{count}} kayıtlı",
      name: "Ad",
      value: "Değer",
      add: "Ekle",
      willReplace: "Kaydet'e bastığınızda kayıtlı değerin yerine geçer.",
      problem: {
        shape: "Yalnızca büyük harf, rakam ve alt çizgi kullanın.",
        long: "Adı en fazla 64 karakterle sınırlayın.",
        reserved: "Bunu uygulama kendisi ayarlar. Başka bir ad seçin.",
        empty: "Bir ad verin."
      }
    }
  }
};
const commandCenter = {
  title: "KOMUTA MERKEZİ",
  runsTheFloor: "Katı {{name}} yönetiyor",
  deliveryPaused: "duraklatıldı",
  deliveryAuto: "otomatik",
  deliveryPausedTitle: "Kattaki HER ajan için sıradaki mesajlar bekletiliyor. Hiçbir şey kaybolmaz; bunu yeniden açtığınızda teslim edilir.",
  deliveryOnTitle: "Sıradaki mesajlar her ajana otomatik olarak teslim edilir. Tüm katı bekletmek için tıklayın.",
  ideTitle: "IDE'yi açın: seçili ajanın çalışma alanındaki dosyalara göz atın ve onları düzenleyin, commit edilmemiş değişiklikleri fark olarak görün.",
  ide: "IDE",
  tabs: {
    terminal: "terminal",
    floor: "izleme",
    tasks: "görevler",
    human: "bana sor",
    triggers: "tetikleyiciler",
    history: "geçmiş",
    memory: "hafıza",
    graph: "grafik",
    activity: "etkinlik",
    skills: "beceriler",
    workers: "geçici ajanlar"
  },
  terminalFullscreen: "Terminal tam ekranda açık. Geri getirmek için Esc tuşuna basın.",
  noTerminal: "{{name}} için canlı terminal yok.",
  dispatchViaMichael: "GÖREV GÖNDER: {{godName}} ÜZERİNDEN",
  suggestedOwner: "ÖNERİLEN SORUMLU",
  michaelDecides: "{{godName}} karar verir",
  dispatchPlaceholder: "Görevi anlatın… ({{godName}} böler, kartı yazar ve atar)",
  dispatch: "gönder",
  sentToMichael: "gönderildi: {{godName}}",
  sentToWithSuggestion: "gönderildi: {{godName}} (öneri: {{name}})",
  dispatchFailed: "başarısız: {{error}}",
  dispatchSuggestion: "(Kullanıcı bu iş için {{name}} ({{id}}) ajanını öneriyor. Orkestratör olarak karar sizin.)",
  taskFromHuman: "Kullanıcıdan görev",
  agents: "AJANLAR",
  godTag: " (orkestratör)",
  toolCalls: "{{count}} araç çağrısı",
  rate: "hız",
  ctx: "bağlam",
  contextTitle: "Bağlam penceresi: {{used}} / {{limit}} token (%{{pct}})",
  noStatusTick: "henüz durum güncellemesi yok",
  modelRestarts: "{{provider}} modeli (ajanı yeniden başlatır)",
  restartContinue: "yeniden başlat ve sürdür",
  restartContinueTitle: "{{name}} adlı ajanı sonlandırıp yeniden başlatır ve mevcut konuşmasını sürdürür. Bozuk veya karışık görünen bir terminali bağlamı kaybetmeden düzeltir",
  restartOnLine: "yeniden başlat",
  commandLineHint: "Bu ajanın çalıştırdığı satırın tam hali. Düzenleyin, sonra bununla başlatmak için yeniden başlat'a basın.",
  engine: "motor:",
  apply: "uygula",
  confirmRestartEngine: "Bu, {{name}} adlı ajanı yeniden başlatır; farklı bir motordaki konuşma sürdürülemez.",
  restartFailed: "Yeniden başlatılamadı.",
  archived: "ARŞİV ({{count}})",
  showClosed: "kapalı ajanları göster",
  hideClosed: "kapalı ajanları gizle",
  reopen: "yeniden aç",
  reopening: "yeniden açılıyor…",
  reopenTitle: "bu ajanı yeniden aç: aynı kimlik, klasör ve hafıza; son oturumu sürdürülür",
  reopenFailed: "Yeniden açılamadı: {{error}}",
  alreadyOpen: "zaten açık",
  forgetTitle: "kalıcı olarak unut: bu ajanı listeden kaldırır",
  directories: "DİZİNLER",
  noRepos: "Kayıtlı depo yok.",
  openInTerminal: "Terminal.app ile aç",
  issues: "SORUNLAR",
  fetching: "getiriliyor…",
  fetchIssues: "Sorunları getir",
  noRepoSelected: "Depo seçilmedi.",
  fetchFailed: "Sorunlar getirilemedi.",
  noIssues: "Henüz sorun getirilmedi.",
  assign: "Ata",
  textSearch: "METİN ARAMA (pano, görevler, hafıza)",
  textSearchPlaceholder: "Kovan dosyalarında tam metni bulun…",
  nothingMatched: "Eşleşme yok.",
  searchNoMatch: "Henüz eşleşme yok.",
  semanticSearch: "ANLAMSAL ARAMA (MemPalace)",
  semanticPlaceholder: "Kovan şu konuda ne biliyor…",
  memoryFile: "HAFIZA DOSYASI",
  noMemory: "Henüz hafıza kaydı yok.",
  activity: "ETKİNLİK",
  nothingYet: "Henüz bir şey yok.",
  board: "PANO",
  boardEmpty: "Pano boş.",
  logSpawn: "{{name}} başlatıldı",
  logMessage: "{{from}} → {{to}}: {{subject}}",
  logDrain: "{{agent}}: {{count}} mesaj işlendi",
  logEscalate: "kullanıcıya iletildi: {{subject}}",
  logApprovalGranted: "onay verildi",
  logApprovalDenied: "onay reddedildi",
  saveLimit: "Sınırı kaydet",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "girdi {{value}} (önbellek %{{pct}})",
  fleetRate: "{{value}} tok/min",
  telemetryNote: "her ajanın OpenTelemetry verisinden canlı · dönem başına token sınırları orkestratörün Bütçe ve kesici sekmesinde ayarlanır",
  openIssue: "GitHub issue #{{num}}: {{title}}",
  deliveryResumeAria: "Tüm kat için otomatik teslimi sürdür",
  deliveryHoldAria: "Tüm kat için otomatik teslimi beklet",
  openIdeAria: "IDE'yi aç"
};
const addAgent = {
  title: "AJAN EKLE",
  hireImported: "içe aktarılan işe alım:",
  byAuthor: " · hazırlayan: {{author}}",
  reviewFields: "başlatmadan önce her alanı, özellikle komutu, gözden geçirin.",
  hireFlags: "⚠️ bu işe alımın komuta eklediği bayraklar:",
  hireSkills: "bu işe alımın etkinleştirdiği beceriler:",
  mcpSafe: "MCP sunucuları (güvenli, önceden etkin):",
  mcpConsent: "⚠️ MCP (onayınız gerekir, otomatik olarak ETKİNLEŞTİRİLMEZ):",
  mcpEnableInSettings: "gözden geçirdikten sonra Ayarlar → MCP bölümünden etkinleştirin",
  sections: {
    identity: {
      label: "Kimlik",
      hint: "ad · karakter · renk",
      hintPack: "ad · görünüm · renk"
    },
    workspace: {
      label: "Çalışma alanı",
      hint: "klasör · yalıtım · sürdürme"
    },
    engine: {
      label: "Motor",
      hint: "sağlayıcı · model · komut"
    },
    briefing: {
      label: "Brifing",
      hint: "açıklama · hedef"
    }
  },
  name: "Ad",
  namePlaceholder: "Ada",
  character: "Karakter",
  color: "Renk",
  project: "Proje",
  pickProject: "Bir proje seçin veya yeni bir tane ekleyin:",
  noProjects: "Henüz proje yok. Başlamak için bir tane ekleyin:",
  addProject: "proje ekle",
  addProjectTitle: "Bir klasör seçip proje olarak kaydedin",
  projectPlaceholder: "Leave empty: this agent gets its own private folder",
  pick: "seç",
  saveAsProject: "proje olarak kaydet",
  saveAsProjectTitle: "Bu klasörü projelerinize kaydedin, böylece bir dahaki sefere tek tıkla seçilebilir",
  gitIsolation: "Git yalıtımı (kendi çalışma ağacı)",
  resumeSession: "Sürdürülecek oturum kimliği (isteğe bağlı)",
  resumePlaceholder: "konuşmasını sürdürmek için bir Claude oturum kimliği yapıştırın",
  folderFromSession: "oturumdan ayarlanan klasör: {{path}}",
  resumeNote: "Bu oturum seçilen klasörde sürdürülecek (git yalıtımı kapalı).",
  provider: "Sağlayıcı",
  providerAntigravity: "Antigravity CLI (agy) aracını bir Gemini modeliyle başlat",
  providerCodex: "Codex CLI (codex) aracını Claude'a özel bayraklar olmadan başlat",
  providerCustom: "Herhangi bir komutu çalıştır (Claude'a özel bayrak yok)",
  model: "Model",
  cliDefaultModel: "CLI varsayılan modeli",
  fromHire: "{{model}} (işe alımdan)",
  ossModels: "OSS modelleri",
  ossLocal: "Yerel · anahtar yok (Ollama / LM Studio)",
  ossByok: "OSS sağlayıcısı üzerinden · BYOK",
  ossLocalTitle: "{{slug}} · yaklaşık {{ram}} RAM gerekir. İndirmek için: ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · Ayarlar → AI Motorları bölümünde {{keyEnv}} değerini ayarlayın",
  byokNote: "Bu motorun BYOK anahtarları ve yerel uç noktaları Ayarlar → AI Motorları bölümündedir. Yerel modellerde yeni misiniz? açık modellerle çalıştırma veya Mac Mini'de kurulum rehberini okuyun. Uçtan uca canlı doğrulama, gerçek model çağrılarını bekliyor (cihazda doğrulayın).",
  runOnOpenModels: "açık modellerle çalıştırma",
  setUpMacMini: "Mac Mini'de kurulum",
  command: "Komut",
  commandAuto: "Komut (otomatik mod açık)",
  templates: "Şablonlar",
  templatesHint: {
    repoJanitor: {
      label: "Depo bakıcısı"
    },
    docsWriter: {
      label: "Belge yazarı"
    },
    bugTriager: {
      label: "Hata sınıflandırıcı"
    },
    researchAssistant: {
      label: "Araştırma asistanı"
    },
    releaseManager: {
      label: "Sürüm yöneticisi"
    }
  },
  description: "Açıklama",
  descriptionPlaceholder: "iş: bu ajanın ne için olduğu, anlık durumu değil",
  goal: "Hedef (isteğe bağlı)",
  goalPlaceholder: "her isteme eklenen uzun soluklu yönerge",
  importHire: "İşe alımı içe aktar",
  importHireDesc: "İşe alımı içe aktar, hazır bir ajanı bir .json manifestinden yükler ve aşağıdaki tüm alanları incelemeniz için doldurur. Başlat'a basana kadar hiçbir şey başlatılmaz.",
  generateWithAI: "AI ile oluştur…",
  hideAIPrompt: "AI istemini gizle",
  aiPromptHint: "Bunu Claude/ChatGPT/Gemini'ye kopyalayın, alttaki ayrıntıları doldurun, ardından JSON yanıtını .json dosyası olarak kaydedip buradan içe aktarın.",
  copied: "kopyalandı ✓",
  copyPrompt: "istemi kopyala",
  importHireBtn: "işe alımı içe aktar…",
  importHireBtnTitle: "Bir işe alım manifestini içe aktar (.json)",
  spawn: "başlat",
  spawning: "başlatılıyor...",
  errName: "Ad gerekli",
  errFolder: "Önce bir klasör seçin",
  errCommand: "Komut gerekli",
  hireProgress: "işe alım {{current}}/{{total}}",
  skipHire: "işe alımı atla"
};
const onboarding = {
  homeHoldsWorkspace: "{{path}} klasöründe zaten bir çalışma alanı var. Olduğu gibi açmak için devam edin veya başka bir klasör seçin.",
  homeIsFile: "{{path}} bir klasör değil, bir dosya. Başka bir klasör seçin.",
  titles: {
    persona: "MUNDER DIFFLIN'E HOŞ GELDİNİZ",
    welcome: "OFİSİNİZLE TANIŞIN",
    home: "ADIM 1/4 · HARNESS ANA DİZİNİ",
    homePlain: "ADIM 1/4 · UYGULAMANIN ANA KLASÖRÜ",
    orchestrator: "ADIM 2/4 · KLONUNUZUN MOTORU",
    orchestratorPlain: "ADIM 2/4 · KLONUNUZ",
    repos: "ADIM 3/4 · DEPOLARINIZ",
    reposPlain: "ADIM 3/4 · PROJELERİNİZ",
    permissions: "ADIM 4/4 · İZİNLER VE GÜVENİLİRLİK",
    done: "HER ŞEY HAZIR"
  },
  persona: {
    headline: "SİZİN BİR KLONUNUZ, 7/24 ÇALIŞIYOR",
    body: "Munder Difflin, zaten kullandığınız CLI ajanını sizin bir klonunuza dönüştürür: uzun süre çalışan ajanlardan oluşan bir ofisi yöneten ve siz yokken çalışmaya devam eden bir klon. Onların etrafındaki her şeyi yönetir: bağlam, hafıza, görevler, tetikleyiciler, ortam, dosyalar ve entegrasyonlar.",
    bodyLocal: " Her şey bu bilgisayarda çalışır.",
    ask: "ÖNCE: SİZ KİMSİNİZ? (kurulumu size göre ayarlayacağız)",
    technicalTitle: "TEKNİK BİRİYİM",
    technicalDesc: "Kod yazarım veya terminalde çalışırım. Bana CLI komutlarını, bayrakları ve model kimliklerini gösterin.",
    nonTechnicalTitle: "TEKNİK BİRİ DEĞİLİM",
    nonTechnicalDesc: "Pazarlama, satış veya operasyonda çalışıyorum ya da yeni başlıyorum. Her şeyi sade bir dille anlatın."
  },
  welcome: {
    headline: "KLONUNUZ VE YÖNETTİĞİ KAT",
    descPlain: "Klonunuz AI ajanlarından oluşan küçük bir ofisi yönetir, siz de hepsini tek bir ekrandan izlersiniz. İçinde neler var:",
    desc: "Klonunuz bir AI kodlama ajanları kovanını yönetir: kalıcı, izlenebilir, tamamen yerel. İçinde neler var:",
    features: {
      engines: {
        label: "ON BİR MOTOR, TEK OFİS",
        desc: "Claude Code, Codex, Grok, Kimi, Antigravity, Qwen, OpenCode, Crush, pi, Copilot ve Cursor: tek bir katta canlı ajanlar.",
        descPlain: "Claude, Codex, Cursor, Gemini, Grok ve daha fazlası: on bir AI asistanı ortak bir ofiste yan yana çalışır."
      },
      clone: {
        label: "{{godName}} SİZİN KLONUNUZ",
        desc: "Klonunuz katı yönetir: istekleri sınıflandırır, görevleri yönlendirir ve yalnızca size gereken şeyleri iletir.",
        descPlain: "Klonunuz {{godName}}, isteklerinizi alır, işi doğru ajana verir ve yalnızca önemli olduğunda sizi rahatsız eder."
      },
      memory: {
        label: "UZUN SÜRELİ HAFIZA",
        desc: "Her ajan not tutar; bu notlar ortak ve aranabilir bir MemPalace'a aktarılır.",
        descPlain: "Ajanlar yaptıklarını hatırlar, böylece her seferinde sıfırdan başlamazlar."
      },
      commandCenter: {
        label: "KOMUTA MERKEZİ",
        desc: "Terminal · Kat · Hafıza · Etkinlik · Görevler · Tetikleyiciler tek bir kontrol yüzeyinde.",
        descPlain: "İşi, ajanların hafızasını, görevleri ve tetikleyicileri izlemek için tek bir gösterge paneli."
      },
      guardrails: {
        label: "GÜVENLİK ÖNLEMLERİ",
        desc: "Ajan başına token bütçeleri, yönlendir→kısıtla→durdur devre kesicisi ve kullanıcı onayları.",
        descPlain: "Harcama sınırları ve güvenlik durdurmaları ajanları kontrol altında tutar; ajanlar büyük işlemlerden önce size sorabilir."
      },
      hires: {
        label: "HAZIR İŞE ALIMLAR",
        desc: "Ajan Galerisi'nden önceden yapılandırılmış bir ajan seçin ve tek tıkla başlatın.",
        descPlain: "Galeriden hazır bir ajanı tek tıkla işe alın. Kurulum gerekmez."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code (Anthropic)",
    codex: "Codex (OpenAI)",
    antigravity: "Antigravity (Google Gemini)",
    qwen: "Qwen: bilgisayarınızda yerel bir Qwen modeli çalıştırır",
    gemini: "Gemini CLI (Google Gemini)",
    cursor: "Cursor Agent CLI: Cursor kredilerinizi kullanır (Luna, Composer, …)"
  },
  home: {
    descPlain: "Uygulamanın ana klasörü olacak yeni, boş bir klasör oluşturun. Uygulamanın hatırladığı her şey (kendi ayarları ve ajanlarınızın hafızası) burada saklanır. ~/HarnessAgents gibi bir klasör iyi olur. Yoksa sizin için oluştururuz.",
    desc: "Harness'ın kendi dosyalarını (ajan meta verileri, günlükler ve buradan oluşturduğunuz yeni depolar) tutacağı bir klasör seçin. ~/HarnessAgents gibi bir klasör iyi bir varsayılandır. Yoksa oluştururuz.",
    placeholder: "/path/to/HarnessAgents",
    createPick: "oluştur / seç",
    pick: "seç",
    notePlain: "Bu klasörü günlük olarak açmanız gerekmez. Yeniden başlattığınızda hiçbir şey kaybolmasın diye uygulamanın notlarını tuttuğu yerdir.",
    note: 'Burayı "belediye binası" gibi düşünün. Harness ajan durumunu buraya sabitler; böylece oturumlar yeniden başlatmadan sonra kaldığı yerden sürdürülebilir.'
  },
  orchestrator: {
    descPlain: "{{godName}} sizin klonunuzdur: isteklerinizi okur, görevlere böler ve doğru ajana verir. Katın patronu odur; onun patronu ise hâlâ sizsiniz. Onu hangi AI motorunun çalıştıracağını seçin.",
    desc: "{{godName}} sizin klonunuzdur, az önce tanıştığınız katın patronu. İsteklerinizi sınıflandırır, görev atar ve ekibi yönetir; gerçekten size gereken her şeyi size iletir. Onu çalıştıracak motoru ve modeli seçin; daha uzun bağlamlı, daha yetenekli bir model verin.",
    cliAgentPlain: "<strong>CLI ajanı</strong>, bilgisayarınızda çalışan bir AI kodlama asistanıdır. Popüler örnekler: Claude Code (Anthropic), Codex (OpenAI) ve Antigravity (Google Gemini). <strong>Klonunuz</strong>, tüm ofisinizi yöneten ve hep açık olan ajandır. Opus 4.8 (1M) üzerinde Claude Code öneriyoruz. Diğerlerini daha sonra ekleyebilir veya değiştirebilirsiniz.",
    cliAgent: "Her seçenek bir <strong>CLI motorudur</strong> (Claude Code, Codex, Antigravity/Gemini veya Qwen gibi yerel bir proxy). YÜKLÜ olarak işaretli motorlar bu bilgisayarda zaten var; İLK ÇALIŞTIRMADA YÜKLENİR, {{godName}} ilk kez başladığında uygulamanın onu kuracağı anlamına gelir. <strong>Klonunuz</strong> ({{godName}}), tüm kovanı yöneten motordur. Önerilen: Claude Code · Opus 4.8 · 1M. Diğer sağlayıcılar daha sonra ajan başına bağlanabilir.",
    recommended: "ÖNERİLEN",
    workersOnly: "YALNIZCA GEÇİCİ AJANLAR",
    workersOnlyHint: "Henüz kovan postasını işleyemediği için klonunuzu çalıştıramaz. Geçici ajan alırken yine de kullanılabilir.",
    model: "Model",
    modelNote: "Bu yalnızca {{godName}} için motoru ayarlar. Diğer sağlayıcıları daha sonra ajan başına çalıştırabilirsiniz."
  },
  repos: {
    descPlain: "Projelerinizi ekleyin. Proje yalnızca bir klasördür: kod, belgeler, notlar veya ajanlarınızın üzerinde çalışmasını istediğiniz her türlü dosyayı içerebilir. Yepyeni bir klasör oluşturabilir veya var olan birini seçebilir, istediğiniz zaman daha fazlasını ekleyebilirsiniz.",
    desc: "Ajanlarınızın çalışmasını istediğiniz depoları ekleyin. Her klasör bir proje (kattaki bir oda) olur; birden çok ajan aynı projeyi paylaşabilir. Daha sonra daha fazlasını ekleyebilirsiniz.",
    emptyPlain: "Henüz proje eklenmedi. İsteğe bağlı; daha sonra ekleyebilirsiniz.",
    empty: "Henüz depo eklenmedi. İsteğe bağlı, ama önerilir.",
    addProject: "proje ekle",
    addRepo: "depo ekle"
  },
  permissions: {
    autonomyHead: "AJANLAR KENDİ BAŞLARINA NE KADAR İŞ YAPABİLİR?",
    autoLabelPlain: "AJANLAR KENDİ BAŞLARINA ÇALIŞSIN",
    autoLabel: "OTONOM ÇALIŞ (OTOMATİK MOD)",
    autoOnPlain: "Açık. Ajanlar durup sormadan görevleri yürütür; en akıcı deneyim budur.",
    autoOffPlain: "Kapalı. Ajanlar dosyaları değiştirmeden veya komut çalıştırmadan önce durup size sorar.",
    autoOn: "Açık. Ajanlar hiç durmaz: Claude bypassPermissions ile çalışır, Codex onayları ve korumalı alanı atlar, vb.",
    autoOff: "Kapalı. Her ajan düzenlemelerden / kabuk komutlarından önce sorar (Claude varsayılanı, codex -a untrusted, …).",
    autoNotePlain: "Ajanlar kendi projelerinde çalıştığında en iyisidir. Bunu daha sonra, tek tek ajanlar için de değiştirebilirsiniz.",
    autoNote: '"Kontrol odası" deneyimi için doğru varsayılan; üretim depolarında ise başınızı yakabilir. Ajan Ekle penceresinde ajan başına geçersiz kılın.',
    reliabilityHead: "SİZ YOKKEN DE HER ŞEY ÇALIŞSIN",
    reliabilityDescPlain: "Siz uzaklaştığınızda bile ajanlarınız zamanlamaya göre ve canlı terminallerde çalışmaya devam eder. Bu ayarlar sizi haberdar eder ve her şeyin çalışmasını sağlar.",
    reliabilityDesc: "Ajanlarınız zamanlamaya göre ve canlı terminallerde çalışmaya devam eder. Bilgisayarınız tamamen uyku moduna geçerse bu zamanlayıcılar duraklar ve döndüğünüz anda telafi eder. Hiçbir şey kaybolmaz, yalnızca gecikebilir.",
    keepAwake: "UZAKTAYKEN ÇALIŞMAYA DEVAM ET",
    keepAwakeDesc: "Güçlü canlı tutma: bir ajan çalışırken bilgisayarınızın uykuya geçmesini engeller, böylece siz uzaklaştığınızda bile zamanlamalar ve terminaller zamanında çalışır. Daha fazla pil kullanır; prize takılıyken en iyisidir. Varsayılan olarak kapalı.",
    notifications: "MASAÜSTÜ BİLDİRİMLERİ",
    notificationsDesc: "Bir ajan size ihtiyaç duyduğunda veya bir terminalin yeniden canlandırılması gerektiğinde, siz yokken bile bildirim alın. Sisteminiz ilk bildirimde izin isteyebilir.",
    openAtLogin: "GİRİŞTE AÇ",
    openAtLoginDesc: "Yeniden başlatmadan sonra harness'ı yeniden açar, böylece zamanlanmış görevler kendiliğinden sürer. Onay istenmez; hemen uygulanır.",
    stayAwake: "PRİZDEYKEN UYANIK KAL (ELLE)",
    stayAwakeDescMac: 'macOS bu ayarı yalnızca sizin yapmanıza izin verir. Pil → Seçenekler bölümünde "Ekran kapalıyken otomatik uyumayı engelle" (güç adaptöründe) ayarını açın; böylece ekran uykudayken de zamanlayıcılar çalışmaya devam eder. Uykuyu engelleyen bir ayar olmadan Mac yine de gerçekten uyur; işler kaybolmaz ve uyanınca telafi edilir.',
    stayAwakeDescWindows: 'Windows bu ayarı yalnızca sizin yapmanıza izin verir. Ayarlar → Sistem → Güç ve pil → Ekran, boş ekran ve uyku bölümünde "Pil gücündeyken cihazımı uyku moduna al" ve "Prize takılıyken" seçeneklerini Hiçbir zaman olarak ayarlayın (veya süreyi artırın); böylece zamanlayıcılar çalışmaya devam eder. Uykuyu engelleyen bir ayar olmadan Windows yine de gerçekten uyur; işler kaybolmaz ve uyanınca telafi edilir.',
    stayAwakeDescLinux: "Masaüstü ortamınız bu ayarı yalnızca sizin yapmanıza izin verir. Bir Güç Ayarları paneli bulun (ör. GNOME Ayarlar → Güç veya KDE Sistem Ayarları → Güç Yönetimi) ve prizdeyken otomatik uyku/askıya almayı kapatın. Uykuyu engelleyen bir ayar olmadan bilgisayarınız yine de gerçekten uyur; işler kaybolmaz ve uyanınca telafi edilir.",
    openBatteryMac: "pil ayarlarını aç",
    openBatteryWindows: "güç ayarlarını aç",
    setItUp: "kur",
    next: "ileri",
    teamHead: "EKİP",
    teamNote: "Bunu katılırken seçtiniz. İstediğiniz zaman Tetikleyiciler'de, Ağ altında değiştirin."
  },
  errPickHome: "Önce bir harness ana klasörü seçin.",
  errCreateHome: "harness ana klasörü oluşturulamadı",
  errEngineNotInstalled: '{{label}} yüklü değil. Yükleyip "tekrar kontrol et" düğmesine basın veya başka bir motor seçin.',
  org: {
    settingUpFor: "{{org}} için kuruluyor"
  }
};
const office = {
  clone: {
    noCredential: "{{host}} giriş istedi, ancak {{office}} bunun için bir giriş bilgisi tutmuyor. O ofiste {{host}} için bir Git depoları bağlantısı ekleyin, sonra yeniden deneyin.",
    refused: "{{host}}, {{office}} içinde onun için tutulan token'ı kabul etmedi. Token'ın hâlâ çalıştığını ve bu depoya eriştiğini kontrol edin ya da {{host}} için Git depoları bağlantısına yenisini girin. Sonra yeniden deneyin.",
    notReached: "{{office}} içinden {{host}} sunucusuna ulaşılamadı. Hiçbir şey klonlanmadı. Yeniden deneyin.",
    notHttps: "Bu deponun adresi bir https adresi değil. {{office}} yalnızca https üzerinden klonlar. Deponun https adresini kullanın.",
    twoForHost: "{{office}} içinde {{host}} için iki Git depoları bağlantısı var, bu yüzden hiçbiri kullanılmıyor. Birini kaldırın, sonra yeniden deneyin. Uygulama kaldırılan bir token'ı yeniden gösteremez."
  },
  readByAgents: "{{office}} içindeki ajanlar, ofisin tuttuğu her şeyi okuyabilir: özel gizli değerleriniz, bağlantılarının anahtarları ve Claude Code ile Codex girişleri. Orada yalnızca o ofisin her ajanının sahip olabileceği şeyleri tutun.",
  keys: {
    providers: {
      head: "Kendi oturumu ya da senin anahtarın.",
      line: "{{office}} Claude Code, Codex, Antigravity, Grok ve OpenCode çalıştırır. Entegrasyonlar'da bu ofis için bir yapay zeka sağlayıcı anahtarı açmazsan her biri kendi oturumunu kullanır. Anahtar token başına ücretlendirilir."
    },
    custom: {
      info: "{{office}} içindeki bir ajanın ihtiyaç duyduğu her şey için bir ad ve bir değer, örneğin bir hizmet token'ı. Uygulama kayıtlı bir değeri yeniden göstermez. Bu ofisin her ajanı, başlarken bunu o adda bir ortam değişkeni olarak okur. Zaten çalışan bir ajan bunu bir sonraki başlatılışında alır.",
      notSaved: "{{office}} bunu kaydedemedi. Hiçbir şey değişmedi. Yeniden deneyin.",
      lostHead: "Anahtarlarınızı yeniden girin.",
      lostNames: "{{office}} içinde tutulan anahtar dosyası bozuldu ve sağlam bir kopyası kalmadı. Dosya silinmedi, bir kenara ayrıldı. Bunları yeniden girin: {{names}}. Başka anahtarlar da içeriyor olabilir.",
      lostAny: "{{office}} içinde tutulan anahtar dosyası bozuldu ve sağlam bir kopyası kalmadı. Dosya silinmedi, bir kenara ayrıldı. İçindeki tüm anahtarları yeniden girin.",
      storeUnreadable: "{{office}} içinde tutulan anahtarlar okunamıyor. İçerebileceği özel gizli değerler gösterilmiyor. Bu düzeltilene kadar ajanlar özel gizli değerler olmadan başlatılır ve burada hiçbir şey kaydedilemez.",
      tooLong: "Bir gizli değer en fazla 64 KB olabilir. Hiçbir şey kaydedilmedi.",
      badValue: "{{name}} değeri, bir ajana verilemeyen bir karakter içeriyor. Hiçbir şey kaydedilmedi. Değeri düz metin olarak yeniden yapıştırın.",
      tooMuch: "{{office}} içindeki gizli değerlerin toplamı 512 KB sınırını aşacaktı. Hiçbir şey kaydedilmedi. Artık gerekmeyen birini kaldırın veya daha kısa bir değer kullanın.",
      noLauncher: "{{office}} ajanlarına gizli değer veremiyor, bu yüzden hiçbir şey kaydedilmedi.",
      tooMuchAtOnce: "Tek bir Kaydet için bekleyen çok fazla şey var. Kaydet'e basın, sonra bunu ekleyin.",
      tooManyAtOnce: "Tek bir Kaydet için çok fazla değişiklik var. Hiçbir şey kaydedilmedi. Bir kısmını geri alın, Kaydet'e basın, sonra kalanları yapın.",
      row: {
        reservedKept: "Bu ad {{office}} içinde ayrılmış, bu yüzden bu gizli değer ajanlara verilmez. Değerini ajanlara vermek için başka bir adla ekleyin. Değere ihtiyacınız olacak. Kaldır bunu temizler.",
        unopened: "{{office}} bu gizli değeri okuyamıyor, bu yüzden ajanlara verilmiyor. Düzeltmek için aynı adla yeniden ekleyin. Değere ihtiyacınız olacak. Kaldır bunu temizler."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "{{engine}} bu ofiste çalıştırılamadı, bu yüzden {{name}} başlamadı.",
      secretsNotHanded: "Bu ofisin gizli değerleri {{name}} adlı ajana verilemedi, bu yüzden başlamadı.",
      noEngine: "{{engine}} bu ofiste yüklü değil, bu yüzden {{name}} başlamadı.",
      folderGone: "{{name}} adlı ajanın klasörü artık bu ofiste değil. Başlat, yeni ve boş bir klasör oluşturur. Eski klasördeki dosyalar geri getirilmez.",
      folderGoneStarted: "{{name}}, eski klasörü artık bu ofiste olmadığı için yeni ve boş bir klasörde başlatıldı. Eski klasördeki dosyalar orada yok.",
      folderLinkOut: "{{name}} adlı ajanın klasörü bu ofisin dışındaki bir yere bağlantı, bu yüzden {{name}} başlatılmadı.",
      startFailed: "{{name}} başlatılamadı. Yeniden deneyin.",
      officeStartFailed: "Ofis, {{name}} adlı ajanı başlatamadı. Yeniden deneyin."
    },
    secretsNoWay: "{{office}} özel gizli değerlerini bir ajana veremiyor, bu yüzden {{name}} başlatılmadı. Ajanları bunlar olmadan başlatmak için gizli değerleri Ayarlar, Anahtarlar ve Gizli Değerler bölümünden kaldırın. Yeniden eklemek için değerlerine ihtiyacınız olacak."
  },
  conn: {
    head: {
      notSaved: "Kaydedilmedi.",
      keyNotSaved: "Anahtar kaydedilmedi.",
      unconfirmed: "Kaydedilmemiş olabilir.",
      notRemoved: "Kaldırılmadı.",
      cannotRead: "Okunamıyor."
    },
    noStore: "{{office}} anahtar tutacak şekilde ayarlanmamış, bu yüzden hiçbir şey kaydedilmedi.",
    keysUnreadable: "{{office}} içinde tutulan anahtarlar okunamıyor, bu yüzden hiçbir şey kaydedilmedi.",
    providerAddress: "{{office}} içinde {{provider}} anahtarı yalnızca {{provider}} sağlayıcısının kendi adresiyle kaydedilir. O adresi kullanın veya bu adresi Özel REST API bağlantısı olarak ekleyin.",
    addressHasKey: "{{office}} içinde, tutulan bir anahtar yeni bir adrese taşınmaz. Adresi değiştirmek için anahtarı yeniden girip kaydedin.",
    notSaved: "{{office}} bu bağlantıyı kaydedemedi. Hiçbir şey değişmedi. Yeniden deneyin.",
    keyNotSaved: "Bu bağlantı, girdiğiniz anahtar olmadan {{office}} içine kaydedildi. Anahtarı yeniden girip kaydedin.",
    unconfirmed: "{{office}} ortamına ulaşılamadı, bu yüzden değişikliğiniz doğrulanamadı. Ofis geri geldiğinde aynı adla yeniden kaydedin.",
    notRemoved: "{{office}} bu bağlantıyı kaldıramadı. Bağlantı hâlâ listede ve anahtarı silinmiş olabilir. Yeniden deneyin veya kullanmaya devam etmek için anahtarı yeniden girin.",
    keyTooLong: "Bir anahtar en fazla 64 KB olabilir. Hiçbir şey kaydedilmedi.",
    test: "Test henüz {{office}} içinde kullanılamıyor. Aynı bağlantıyı {{mainOffice}} üzerindeki bir pencerede test edebilirsiniz.",
    keysHere: "{{office}} içindeki ajanlar sizden anahtar istemez. Her anahtarı burada ayarlayın.",
    git: {
      host: {
        label: "Git sunucusunun adresi",
        help: "https:// ile başlamalıdır. SSH adresi henüz çalışmaz.",
        notHttps: "Adres https:// ile başlamalıdır.",
        hostOnly: "Yalnızca sunucuyu girin, örneğin https://github.com, sonrasına hiçbir şey eklemeden.",
        taken: "{{office}} içinde {{host}} için zaten bir Git depoları bağlantısı var. Onu değiştirin veya önce kaldırın."
      },
      user: {
        label: "Kullanıcı adı",
        help: "Bu sunucudaki kullanıcı adınız."
      },
      token: {
        label: "Erişim token'ı",
        help: "Bu sunucuda depoları okuyup yazabilen bir token oluşturun ve onu bu ofisin ihtiyaç duyduğu depolarla sınırlayın. {{office}} içindeki ajanlar bununla klonlayabilir, pull ve push yapabilir.",
        changeNote: "Yeni token, ajan bir sonraki başlatılışında ona ulaşır. {{office}} içinde zaten çalışan ajanlar o zamana kadar eskisini kullanır. Eski token'ı hemen kesmek için onu {{host}} üzerinde iptal edin."
      },
      remove: {
        body: "Kayıtlı token {{office}} içinden silinir. Orada zaten çalışan ajanlar yeniden başlatılana kadar onu kullanmaya devam eder. Hemen kesmek için onu {{host}} üzerinde iptal edin."
      }
    },
    secretNote: "Yalnızca yazma: uygulama kayıtlı bir değeri yeniden göstermez.",
    empty: "Bağlantı, ajanlarınızın uygulama üzerinden eriştiği bir REST API'dir.",
    userHint: "Çiftin sol yarısı, genellikle bir e-posta. Anahtarınız sağ yarısıdır.",
    storeUnreadable: "{{office}} içinde tutulan anahtarlar okunamıyor. Bu düzeltilene kadar anahtar gerektiren bir bağlantı ajanlar için çalışmaz ve burada hiçbir şey kaydedilemez.",
    row: {
      keyUnopened: "{{office}} bu bağlantı için tutulan anahtarı okuyamıyor, bu yüzden ajanlar onu kullanamıyor. Anahtarı yeniden girip kaydedin."
    }
  },
  accounts: {
    notYetHead: "Henüz ofiste yok.",
    notYet: "Hesaplarınıza bağlantılar henüz {{office}} içinde kullanılamıyor. Anahtar kullanan bir bağlantı burada çalışır."
  },
  gpuError: "Ofis katı GPU bağlamını kaybetti.\n\nAynı anda çok fazla terminal GPU kullanıyor.\nGeri getirmek için birkaç ajan terminalini kapatın veya uygulamayı yeniden başlatın.",
  errand: {
    water: [
      "bitkileri suluyorum 🌿",
      "bitkilere biraz su veriyorum",
      "ne kadar da hızlı büyüyorlar"
    ],
    window: [
      "içeri biraz hava alıyorum 🍃",
      "biraz temiz hava",
      "bugün güzel bir esinti var"
    ],
    dispenser: [
      "su almaya gidiyorum 💧",
      "su molası",
      "zinde kalmak lazım"
    ],
    fridge: [
      "buzdolabında güzel bir şey var mı?",
      "yoğurdumu kim aldı?",
      "sadece bakıyorum…"
    ],
    shelf: [
      "rafa göz atıyorum 📚",
      "burada yeni bir şey var mı?",
      "ne çok güzel şey var"
    ],
    bin: [
      "karalama kâğıtlarını atıyorum 🗑️",
      "masa temizliği günü",
      "biraz toparlıyorum"
    ],
    smoke: [
      "kat kendi kendine dönüyor 🚬",
      "patron molası.",
      "büyük fikirler kuruyorum 🚬",
      "İLAN EDİYORUM… mola"
    ]
  },
  suckUp: [
    "şimdiden {{done}} görev teslim ettim, {{godName}}. zam? 🥺",
    "bu hafta {{done}} görev bitti, patron!",
    "vizyonunuz her zamanki gibi harika, patron!",
    "Tam da onu yapmak ÜZEREYDİM!",
    "bugünkü kravatınız çok güzel, {{godName}}",
    "sıkı çalışıyorum, patron! 💪",
    "gelmiş geçmiş en iyi patron. gerçekten."
  ],
  gossip: [
    "hiç gerçekten kod yazdı mı acaba?",
    "bir saat süren bir 'kısa toplantı' daha…",
    "'dünyanın en iyi patronu' mu? o kupayı kendisi aldı",
    "BENİM görevimi kendi fikriymiş gibi sabitledi",
    "o puro kokusu, açıkçası…",
    "bitkiyi suladı. TEK bir bitki. kendi bitkisi.",
    "duydun mu? 'İLAN EDİYORUM… mola'"
  ],
  cheer: [
    "bitti! ✔",
    "tam isabet",
    "işte bu kadar",
    "yayınla gitsin 🚀",
    "bir tane daha bitti",
    "harika iş",
    "kayıtlara geçti"
  ],
  smallTalk: {
    project: "{{name}} nasıl gidiyor?",
    latest: "Hangi iş bitti?",
    finished: "“{{title}}” tamamlandı.",
    report: "Üzerime düşeni tamamladım.",
    thanks: "Haber verdiğin için teşekkürler.",
    raise: [["Zam talebim ne oldu?", "İlk on iki imzayı aldık."], ["Bütçede zammı gördüm!", "Çabuk, ekran görüntüsü al."], ["Zam yazısı çıktı mı?", "Yazıcı bile alkışladı."]],
    meeting: [
      ["Toplantıyı iptal ettim.", "Tek bölümü mü, tüm sezonu mu?"],
      ["Teslim tarihi dün öldü.", "Birisi geri yüklemiş."],
      ["Niye saygı duruşundayız?", "Bu odada bir saat kaybettik."],
      ["Bu toplantı hortladı mı?", "Martta bitti. Her salı geliyor."],
      ["Takvimde boşluk buldum.", "Sus, duyacaklar."],
      ["Kısa bir ayaküstü toplantı?", "Daha yeni oturduk."],
      ["Karar aldık!", "Kıpırdama, fotoğrafını çekeyim."],
      ["Saat niye poşette?", "Delil."],
      ["Bu süreç zaman kazandırdı mı?", "Evet de nereye koyduk?"],
      ["Bütçe ne kadar?", "O kalemi geri bırak."],
      ["Yangın tatbikatı nasıl geçti?", "Toplantıya bahçede devam ettik."],
      ["Neyi otomatikleştirdik?", "Gecikme için özür dilemeyi."],
      ["Bu son sürüm mü?", "Onun iki torunu oldu."],
      ["Bu tablo kimin?", "Artık biz onunkuyuz."],
      ["Kâğıtsız ofise geçtik mi?", "Afişi üç kere bastık."],
      ["Beş yıllık planımız?", "HDMI adaptörünü bulmak."],
      ["Bir dakika alabilir miyim?", "Kırk beş dakika ayırmışsın."],
      ["Bu fikri yıllar önce gömdük.", "Kim şifre vermiş buna?"],
      ["Hedefi tutturduk mu?", "Hedefi biraz yaklaştırdık."],
      ["Ne kadar vakit kazandık?", "Bir saat ayır da anlatayım."]
    ],
    cafe: [
      ["Kahve taze mi?", "Eski logoyu hatırlıyor."],
      ["Üçüncü fincan mı o?", "Aynı fincan. Üçüncü dolum."],
      ["Kahve sert mi?", "Kendi kendini karıştırdı."],
      ["Dolabı kim temizledi?", "Arkeoloji ekibi."],
      ["Kahve nasıl?", "Renkleri duyabiliyorum."],
      ["Bu sandviç kaç yaşında?", "İşe başladığımda o vardı."],
      ["Pastaya ne oldu?", "Kısa bir toplantı yaptık."],
      ["Kavanoz kimin?", "Dün bağımsızlığını ilan etti."]
    ]
  },
  mugs: {
    empty: "temiz kupa kalmadı…",
    brewing: "taze bir tane demliyorum",
    washing: "kupayı yıkıyorum"
  },
  activity: {
    waiting: "bekliyor",
    needsYou: "size ihtiyacı var",
    compacting: "bağlam sıkıştırılıyor",
    looping: "döngüde, kesici devrede",
    runningFloor: "ofisi yönetiyor",
    idle: "boşta",
    live: {
      thinking: "düşünüyor",
      resumed: "sürdürüldü",
      readingInbox: "gelen kutusunu okuyor",
      readingMessage: "yeni bir mesaj okuyor",
      startingUp: "başlıyor",
      reconnecting: "yeniden bağlanıyor",
      breakerCleared: "kesici sıfırlandı",
      revivedAfterSleep: "uykudan sonra canlandırıldı",
      startedFresh: "sıfırdan başladı, son oturum bulunamadı",
      worktreeGone: "çalışma ağacı yok, ana depo kullanılıyor",
      spawned: "başlatıldı",
      awaiting: "bekliyor",
      waitingOnYou: "sizi bekliyor",
      waitingOnOrchestrator: "orkestratörü bekliyor",
      asking: "soru soruyor",
      using: "{{tool}} kullanıyor",
      restarting: "yeniden başlatılıyor",
      continuing: "devam ediyor",
      recreatingTerminal: "terminal yeniden oluşturuluyor",
      switchingTo: "{{engine}} motoruna geçiliyor"
    }
  }
};
const stationFloor = {
  packFailed: "{{name}} yüklenemedi, bu yüzden onun yerine Munder Difflin gösteriliyor. Tüm ajanlar hâlâ burada.",
  gpuUnavailable: "Kat bir GPU bağlamı alamadı.\n\nGPU hâlâ yeniden başlıyor olabilir veya aynı anda çok fazla terminal onu kullanıyor olabilir.\nKatı geri getirmek için birkaç ajan terminalini kapatın veya uygulamayı yeniden başlatın.",
  startFailed: "Kat başlatılamadı: {{error}}",
  crew: {
    chat: "kısa bir sohbet",
    errand: "hemen dönerim",
    back: "işe dönüş"
  },
  data: {
    lead: "lider",
    member: "üye",
    onHold: "beklemede",
    minutes_one: "{{count}} dk",
    minutes_other: "{{count}} dk",
    context: "bağlam %{{pct}}",
    tokens: "{{n}} token",
    cost: "${{usd}}",
    field: {
      name: "Ad",
      character: "Karakter",
      role: "Rol",
      status: "Durum",
      tool: "Araç",
      station: "İstasyon",
      context: "Bağlam",
      tokens: "Token",
      cost: "Maliyet",
      engine: "Motor",
      taskTitle: "Görev",
      unread: "Okunmamış",
      onHold: "Beklemede",
      timeInStatus: "Bu durumda geçen süre"
    }
  }
};
const error = {
  tag: "hata",
  panel: "{{where}} gösterilemedi. Uygulamanın geri kalanı sorunsuz.",
  app: "Uygulama bir hatayla karşılaştı ve çizimi durdurdu. Ajanlarınız çalışmaya devam ediyor.",
  tryAgain: "Yeniden dene",
  reload: "Pencereyi yeniden yükle"
};
const recovery = {
  title: "Pencere çöktü ve yeniden yüklendi (saat {{time}}).",
  body: "Ajanlarınız çalışmaya devam etti. Çökmeden önceki terminal çıktısı yeniden gösterilmez; yeni çıktı her zamanki gibi görünür.",
  ok: "Tamam"
};
const looks = {
  title: "{{theme}} görünümü",
  sub: "Bu görünümü yalnızca {{theme}} kullanır. Diğer katlarda bu ajan kendi karakterini korur.",
  body: "Gövde",
  colours: "Renkler",
  shirt: "Gömlek",
  custom: "Özel renk"
};
const projectTheme = {
  title: "PROJE TEMASI SEÇİN",
  intro: "Yeni proje bu katta başlar. Bunu daha sonra Ayarlar'dan değiştirebilirsiniz; tüm ajanlar da birlikte taşınır.",
  folder: "{{path}} klasöründe yeni proje",
  starts: "Bu projeyi {{god}} başlatır",
  captain: "Kaptan koltuğuna {{god}} oturur",
  office: "Orijinal ofis katı",
  starhike: "Yıldız gemisinin köprüsü",
  create: "proje oluştur",
  notEmpty: "Yeni proje için boş bir klasör seçin.",
  errTag: "klasör"
};
const integrity = {
  paused: "duraklatıldı",
  title: "{{file}} okunamadı. Bu dosyadaki değişiklikler duraklatıldı.",
  body: "Uygulama dosyanın üzerine yazmadı ve bir kopyasını {{copy}} adıyla saklıyor. Dosyayı düzeltin ya da sağlam bir kopyayı geri koyun; değişiklikler kendiliğinden yeniden başlar.",
  defaults: "O zamana kadar uygulama varsayılan ayarlarla çalışır.",
  show: "dosyayı göster",
  file: {
    config: "Ayarlarınız (config.json)",
    tasks: "Görev panosu (tasks.json)",
    registry: "Ajan listesi (registry.json)"
  },
  saveBlocked: "Kaydedilmedi: ayar dosyanız okunamadığı için değişiklikler duraklatıldı."
};
const graphics = {
  auto: "Otomatik",
  gpu: "GPU",
  cpu: "Yalnızca CPU",
  drawing: "Çizimi yapan: {{what}}",
  onCpu: "işlemci (CPU)",
  onCpuFallback: "işlemci (CPU), çünkü hiçbir ekran kartı çalışmadı",
  onGpuNoName: "ekran kartı (GPU); adı henüz bilinmiyor",
  unknown: "bilinmiyor; sistem bildirmedi",
  restartNeeded: "Kaydedildi. {{mode}} ayarı yeniden başlatmadan sonra geçerli olur.",
  restartNow: "şimdi yeniden başlat",
  confirm: "Yeniden başlatmak çalışan {{count}} ajanı durdurur. Şimdi yeniden başlatılsın mı?",
  restart: "yeniden başlat",
  later: "sonra",
  saveFailed: "Grafik ayarı kaydedilemedi. Hiçbir şey değişmedi."
};
const codexLayer = {
  tag: "başlatılmadı",
  title: "{{agent}} adlı ajan başlatılmadı. Bu klasörün kendi Codex ayarları var.",
  body: "{{agent}} burada başlarsa Codex depodaki şu dosyaları da incelenmeden yükler. Bu dosyalar MCP sunucuları başlatabilir, kancalar çalıştırabilir ve komut kuralları belirleyebilir:",
  kind: {
    config: "ayarlar: MCP sunucuları başlatabilir",
    hooks: "kancalar: ajanın olaylarında çalışan komutlar",
    rules: "komut kuralları: neyi çalıştırabileceğini belirler",
    agents: "ajan dosyaları: MCP sunucuları başlatabilir ve bir ajanın talimatlarını belirleyebilir",
    hookFiles: "kanca dosyaları: komut çalıştırabilir"
  },
  more: "ve {{count}} dosya daha",
  more_one: "ve 1 dosya daha",
  unreadable: "burada uygulamanın okuyabildiği ayar dosyası yok; güvenlik için klasör yine de sayılıyor",
  allowAll: "bu klasörlere izin ver ve başlat",
  trust: "Yalnızca bu depoya güveniyorsanız izin verin. İzni Ayarlar'daki Ajanlar ve Modeller bölümünden geri alabilirsiniz.",
  allow: "bu klasöre izin ver ve başlat",
  notNow: "şimdi değil"
};
const history = {
  prompt: "İSTEM",
  reply: "YANIT",
  start: "Bu oturumun başlangıcı",
  compacted: "Konuşma sıkıştırıldı",
  loadOlder: "Daha eskileri yükle",
  jump: "En yeniye git",
  footer: "Salt okunur. Bu oturumun {{engine}} tarafından tutulan kendi kaydı.",
  cut: "(kısaltıldı)",
  empty: "Henüz bir şey yok. Geçmiş, ajanın ilk yanıtından sonra görünür.",
  unsupported: "Bu motor, uygulamanın okuyabileceği bir kayıt tutmaz. Tek geçmiş terminaldir.",
  readFailed: "Geçmiş okunamadı. Uygulama birazdan yeniden dener."
};
const where = {
  history: "Geçmiş"
};
const setupPanel = {
  versionNotice: "Yüklü sürüm: {{installed}}. Bu uygulama {{pinned}} sürümüyle test edildi. Hiçbir şey değiştirilmedi.",
  title: "ÖN GEREKSİNİMLER",
  checking: "Nelerin yüklü olduğu denetleniyor…",
  summary: "{{ready}}/{{total}} hazır{{missing}}",
  summaryMissing: " · {{count}} önerilen eksik",
  recheck: "yeniden denetle",
  checkingBtn: "denetleniyor…",
  statusReady: "HAZIR",
  statusMissing: "EKSİK",
  statusNotSetUp: "KURULMADI",
  recommended: "önerilen",
  docs: "belgeler →",
  askDesc: "{{godName}}, eksik {{count}} önerilen aracı sizin için kurabilir. Bu, gönderim kutusunu doldurur; siz Gönder'e basana kadar hiçbir şey çalışmaz.",
  askDescPlural: "{{godName}}, eksik {{count}} önerilen aracı sizin için kurabilir. Bu, gönderim kutusunu doldurur; siz Gönder'e basana kadar hiçbir şey çalışmaz.",
  allReady: "Önerilen her şey yüklü. Yukarıdaki motorlar isteğe bağlıdır; yalnızca kullandıklarınızı kurun.",
  askMichael: "her şeyi {{godName}} kursun",
  sections: {
    prerequisites: {
      title: "Ön gereksinimler",
      blurb: "Diğer her şeyin üzerine kurulduğu temel."
    },
    memory: {
      title: "Hafıza katmanı",
      blurb: "Ajanlarınızın öğrendiği her şeyde anlama dayalı hatırlama."
    },
    engine: {
      title: "Ajan motorları",
      blurb: "Ajanlarınızın üzerinde çalıştığı CLI'lar. Hepsine değil, yalnızca gerçekten kullandıklarınıza ihtiyacınız var."
    }
  }
};
const aiEngines = {
  providers: "YAPAY ZEKÂ MOTOR SAĞLAYICILARI (BYOK)",
  providersDesc: "OpenCode, Crush, pi.dev ve Qwen motorları için yerel uç noktalar ve varsayılan modeller. API anahtarları Entegrasyonlar'da, Anahtarlar ve gizli değerler altında. Claude Code ve Codex kendi girişlerini kullanır.",
  apiKeys: "API ANAHTARLARI",
  setCheck: "ayarlandı ✓",
  keyStoredPlaceholder: "•••••••• (kayıtlı, değiştirmek için yazın)",
  keyPlaceholder: "{{label}} anahtarını yapıştır",
  saved: "kaydedildi",
  failed: "başarısız",
  cleared: "temizlendi",
  localEndpoint: "YEREL UÇ NOKTA · VARSAYILAN MODEL (MOTOR BAŞINA)",
  defaultModelPlaceholder: "varsayılan model (provider/model)",
  runningOpenModels: "Açık modeller mi çalıştırıyorsunuz? Adım adım kılavuzlar:",
  runOnOpenModels: "Munder Difflin'i açık modellerle çalıştırma",
  setUpMacMini: "Mac Mini'de kurulum",
  autoModeCaveat: "⚠ Otomatik modda bu motorlar tam dosya sistemi + kabuk erişimiyle çalışır (korumalı alan yok), tıpkı Claude'un atlama modu gibi. Önce sormaları için otomatik modu kapatın (Genel). Gerçek model çağrılarıyla canlı uçtan uca doğrulama, anahtarlarınızı / yerel bir LLM'i bekliyor."
};
const devicePicker = {
  microphone: "Mikrofon",
  speaker: "Hoparlör",
  systemDefault: "Sistem varsayılanı",
  namesHint: "Cihaz adları, ilk kez bir ses oturumu başlatıp mikrofon erişimi verdikten sonra görünür. Mikrofon seçimi {{godName}} bir sonraki bağlandığında uygulanır; hoparlör anında değişir."
};
const realtimeToggle = {
  talk: "Talk",
  connecting: "…",
  listening: "dinliyor",
  speaking: "konuşuyor",
  working: "çalışıyor",
  helpOff: "{{godName}} ile konuş: ses oturumunu başlat",
  helpConnecting: "{{godName}} ile bağlantı kuruluyor…",
  helpListening: "Dinliyor: {{godName}} sizi duyuyor (durdurmak için tıklayın)",
  helpSpeaking: "{{godName}} konuşuyor (durdurmak için tıklayın)",
  helpWorking: "{{godName}} bir araç çalıştırıyor, mikrofon kapalı (durdurmak için tıklayın)",
  noKeyTitle: "Talk için OpenAI API anahtarınız gerekir (Realtime ses API'si için kullanılır). Ayarlar → Ses bölümünden ekleyin.",
  whyDisabled: "Talk neden devre dışı?",
  popoverBody: "Talk için bir OpenAI API anahtarı gerekir. Anahtar bu bilgisayarda kalır ve OpenAI sesli kullanımı dakika başına ücretlendirir.",
  setItUpNow: "şimdi kur",
  createKeyAt: "Anahtar oluşturma adresi:"
};
const updatesSection = {
  title: "Güncellemeler",
  onVersion: "Kullandığınız sürüm: v{{v}}",
  checkingDetail: "Daha yeni bir sürüm denetleniyor…",
  availableHeadline: "v{{version}} kullanılabilir",
  availableDetail: "Kullandığınız sürüm: v{{v}}. Şimdi indirin; hazır olduğunda yeniden başlatmanız istenecek.",
  downloadBtn: "v{{version}} sürümünü indir",
  downloadingHeadline: "v{{version}} indiriliyor",
  downloadingDetail: "%{{percent}} tamamlandı. Çalışmaya devam edebilirsiniz; yeniden başlatma zamanını siz seçersiniz.",
  downloadedHeadline: "v{{version}} kurulmaya hazır",
  downloadedDetail: "v{{v}} sürümünden güncellemeyi tamamlamak için Munder Difflin'i yeniden başlatın.",
  restartBtn: "Güncellemek için yeniden başlat",
  manualDetail: "Bu kurulum kendini güncelleyemez. Sürüm sayfasından indirin.",
  manualDetailReason: "Bu kurulum kendini güncelleyemez ({{reason}}). Sürüm sayfasından indirin.",
  openReleaseBtn: "Sürüm sayfasını aç",
  errorHeadline: "Güncelleme denetimi başarısız oldu",
  errorDetail: "{{message}} (kullandığınız sürüm: v{{v}}).",
  retryBtn: "Yeniden dene",
  latestHeadline: "v{{v}} en son sürüm",
  latestDetail: "Zaten güncelsiniz. Kurulacak bir şey yok.",
  checkAgainBtn: "Yeniden denetle",
  idleDetail: "Güncellemeler her 6 saatte bir otomatik olarak denetlenir. Emin olmak isterseniz şimdi denetleyin.",
  checkBtn: "Güncellemeleri denetle",
  downloadManually: "elle indir",
  downloadManuallyTitle: "v{{version}} yükleyicisini indirip uygulamayı kendiniz değiştirin",
  manualDownloadingTitle: "<b>v{{version}} tarayıcınızda indiriliyor.</b>",
  manualDownloadingBody: "İndirme bitince bu uygulamadan çıkın, yeni sürümü mevcut sürümün üzerine kurun, açın ve aynı projeyi seçin. {{os}} için:"
};
const triggersTab = {
  intro: "Siz yazmadan işi başlatabilen her şey.",
  schedules: "ZAMANLAMALAR",
  schedulesBlurb: "Bir istemi düzenli aralıklarla çalıştırın.",
  context: "BAĞLAM",
  contextBlurb: "Bağlamı doldukça bir ajanı sıkıştırın veya temizleyin.",
  webhooks: "WEBHOOK'LAR",
  webhooksBlurb: "Dış bir sistemin iş göndermesine izin verin.",
  network: "Ağ",
  networkBlurb: "Kuruluşunuzdaki ekip arkadaşlarının bu bilgisayarda erişebileceği şeyler."
};
const contextSection = {
  cloud: {
    notYet: "Kaydedildi, henüz çalışmıyor. {{office}} içindeki ajanlar henüz kendiliğinden sıkıştırılmıyor veya temizlenmiyor. Kurallarınız saklanıyor. {{mainOffice}} içinde her zamanki gibi çalışırlar.",
    summary: "{{rules}}, kaydedildi",
    unread: "Kurallar okunamadı. {{office}} ile bağlantı kurulamadığı için burada değiştirilecek bir şey yok. Hiçbir şey değiştirilmedi.",
    tryAgain: "Yeniden dene"
  },
  loading: "Bir saniye…",
  intro: "Sıkıştırma, bir ajanın turu bağlamı eşikte ya da eşiğin üstündeyken bittiğinde çalışır. Token sayısı bildirmeyen bir motor bunun yerine zamanlayıcıyla sıkıştırılır. Temizleme, bağlam en az eşiği kadar dolduğunda kendi zamanlayıcısıyla çalışır. %0 eşik yalnızca zamanlayıcı demektir.",
  compact: "Sıkıştır",
  compactBlurb: "Konuşma sürsün diye bağlamı özetler.",
  clear: "Temizle",
  clearBlurb: "Bağlamı atar. Hiçbir şey özetlenmez.",
  clearCaution: "Temizleme bağlamı atar; sıkıştırmanın hafif bir biçimi değildir. Görevin ortasındaki bir ajan ne yaptığını unutur. Bağlamı başka bir yolla korumuyorsanız bunu kapalı bırakın.",
  extraFocus: "EK ODAK",
  extraFocusHint: "Sağlayıcının sıkıştırma komutunun sonuna eklenir. Boş bırakılırsa yalnızca komut gönderilir.",
  extraFocusPlaceholder: "Özetin mutlaka koruması gerekenler…",
  command: "KOMUT",
  commandHint: "Olduğu gibi gönderilir. Boş bırakılırsa yalnızca temizleme komutu gönderilir.",
  bothOff: "ikisi de kapalı",
  off: "Kapalı.",
  hintEvery: "Bağlam %{{pct}} eşiğini geçtiğinde her {{interval}}.",
  noSoonerThan: "EN KISA ARALIK",
  contextBar: "BAĞLAM EŞİĞİ",
  contextBarHint: "Bunun çalışabilmesi için pencerenin ne kadar dolu olması gerektiği. %0 = yalnızca süre.",
  bigWindows: "BÜYÜK PENCERELERDE EŞİK",
  bigWindowsHint: "~1M tokenlık pencerelerde kullanılır; burada küçük bir dilim bile çok büyük miktarda metindir.",
  hintCompact: "Bir tur %{{pct}} ({{tokens}} token) seviyesinde bittiğinde, 1M pencerede ise %{{large}} ({{largeTokens}} token).",
  fallbackEvery: "YEDEK ZAMANLAYICI (TOKEN SAYISI OLMAYAN MOTORLAR İÇİN)",
  fallbackEveryHint: "Token sayısı bildiren bir ajan bunu beklemez. Turu eşikte bittiğinde sıkıştırılır.",
  tokensSmall: "200k pencerede {{tokens}} token.",
  tokensLarge: "1M pencerede {{tokens}} token.",
  compactBarHint: "Bir tur bu boyutta bittiğinde sıkıştırma çalışır.",
  zeroBarHint: "%0 = yalnızca zamanlayıcı.",
  switchClear: "İş değişince temizle",
  switchClearBlurb: "Bir ajan üzerinde çalıştığından farklı bir iş için uyandırıldığında ve oturumu yeterince eskiyse devir notunu yazar, bağlamı temizlenir ve ardından yeni işi alır.",
  switchClearHint: "İş değişince, tek bir oturumda {{interval}} geçtikten sonra.",
  switchClearAfter: "EN KISA OTURUM SÜRESİ",
  switchClearHeld: "Ajanın çalışan bir alt ajanı varken temizleme bekler. Temizleme komutu olmayan bir motora dokunulmaz.",
  switchClearCodexSize: "Codex ajanları, bu kapalı olsa bile konuşma dosyaları 100 MB'ı geçtiğinde temizlenir."
};
const schedulesSection = {
  justNow: "az önce",
  ago: "{{unit}} önce",
  "in": "{{unit}} sonra",
  summaryNone: "yok",
  summary: "{{on}}/{{total}} açık",
  nothingScheduled: "Henüz zamanlanmış bir şey yok.",
  addSchedule: "zamanlama ekle",
  newSchedule: "YENİ ZAMANLAMA",
  label: "ETİKET",
  labelPlaceholder: "Bu çalıştırma ne için",
  goesTo: "ALICI",
  everyone: "herkes",
  prompt: "İSTEM",
  promptPlaceholder: "Her çalıştırmada kelimesi kelimesine gönderilir.",
  fired: "çalıştı: {{time}}",
  notFired: "henüz çalışmadı",
  next: "sonraki: {{time}}",
  beat: "♥ nabız",
  noPrompt: "İstem ayarlanmadı.",
  saved: "kaydedildi",
  when: "NE ZAMAN",
  beatCeiling: "Nabız, katın ne kadar sakin olduğuna göre ayarlanır; bu yüzden bu değer kesin aralık değil, üst sınırdır."
};
const webhooksSection = {
  summaryNone: "yok",
  summary: "{{count}} · {{state}}",
  live: "canlı",
  offline: "çevrimdışı",
  intro: "Bir URL'ye ve onun gizli değerine sahip olan herkes iş gönderebilir. Her uç noktanın kendi gizli değeri vardır; bu yüzden bir çağıranı iptal etmek diğerlerini etkilemez.",
  noEndpoints: "Henüz uç nokta yok.",
  minting: "oluşturuluyor…",
  addWebhook: "webhook ekle",
  newEndpointHint: "Yeni bir uç nokta kapalı başlar. URL'sini ve gizli değerini kopyalayın, ardından açın.",
  unnamed: "adsız",
  reachable: "erişilebilir",
  noUrlYet: "henüz URL yok",
  serverOffline: "sunucu çevrimdışı",
  name: "AD",
  namePlaceholder: "Bunu kim çağırıyor",
  postTo: "POST ADRESİ",
  noAddressYet: "Bu uç noktanın henüz genel bir adresi yok. Tünel onu aldığında görünür.",
  serverNotListening: "Webhook sunucusu dinlemiyor, bu yüzden henüz paylaşılacak bir adres yok.",
  secret: "GİZLİ DEĞER",
  secretHint: "Çağıranlar bunu x-md-webhook-secret başlığında geri gönderir.",
  trust: "GÜVEN",
  bodySchema: "GÖVDE ŞEMASI",
  editSchema: "şemayı düzenle",
  schemaDesc: "gelen gövdenin nasıl görünmesi gerektiği",
  notValidJson: "Geçerli JSON değil: {{error}}. Hiçbir şey kaydedilmedi.",
  saved: "kaydedildi",
  saveSchema: "şemayı kaydet",
  sure: "Emin misiniz?",
  deleteIt: "sil",
  keep: "tut"
};
const triggersUi = {
  custom: "özel",
  customEllipsis: "özel…",
  min: "dk",
  every: "her…",
  onDays: "belirli günlerde…",
  at: "saat",
  weekdays: "hafta içi",
  everyDay: "her gün",
  pickDayHint: "En az bir gün seçin, yoksa bu hiç çalışmaz."
};
const triggerHistory = {
  justNow: "az önce",
  ago: "{{unit}} önce",
  "in": "{{unit}} sonra",
  kindDirective: "yönerge",
  kindCommunication: "iletişim",
  decisionPending: "onayınız gerekiyor",
  decisionApproved: "onaylandı",
  decisionRejected: "reddedildi",
  decisionAuto: "otomatik izin verildi",
  emptyMessage: "(boş mesaj)",
  showLess: "daha az göster",
  showAll: "{{count}} karakterin tümünü göster",
  tailRejected: "Bunu reddettiniz. Kovana hiçbir şey gönderilmedi.",
  tailNoReply: "Henüz yanıt yok. Bu iş {{godName}} üzerinde.",
  waitingForYou: "SİZİ BEKLİYOR",
  unnamedSource: "adsız kaynak",
  from: "gönderen",
  to: "alıcı",
  unknown: "bilinmiyor",
  theySent: "GÖNDERDİKLERİ",
  weReplied: "YANITIMIZ",
  weSent: "GÖNDERDİĞİMİZ",
  pendingDirectiveDesc: "Onaylarsanız bunu {{godName}} alır ve kovanı bunun üzerinde çalıştırır. Reddederseniz atılır; hiçbir şey çalışmaz.",
  pendingDesc: "Onaylarsanız bunu {{godName}} okur. Reddederseniz atılır; hiçbir şey çalışmaz.",
  approveTitle: "Bu mesajı {{godName}} için ilet",
  oneSec: "bir saniye…",
  approve: "onayla",
  rejectTitle: "Bu mesajı at. Hiçbir şey gönderilmez",
  reject: "reddet",
  task: "GÖREV {{id}}",
  sectionWebhooks: "Webhook'lar",
  sectionWebhooksBlurb: "Webhook uç noktalarınıza gönderilen her şey ve yanında {{godName}} tarafından verilen yanıt.",
  heldOne: "Bir mesaj bekletiliyor, evet ya da hayır demenizi bekliyor.",
  heldMany: "{{count}} mesaj bekletiliyor, evet ya da hayır demenizi bekliyor.",
  decideFailed: "Bu işlem gerçekleşmedi. Yeniden deneyin.",
  clearFailed: "Temizlenemedi. Yeniden deneyin.",
  emptyWebhookTitle: "Henüz webhook mesajı yok.",
  emptyWebhookBody: "Uç noktalarınızdan birine bir şey gönderildiğinde burada görünür ve altında {{godName}} tarafından verilen yanıt yer alır. Şu ana kadar hiç çağrı gelmedi. Paylaşabileceğiniz bir URL almak için Webhook'lar altında bir uç nokta ekleyin.",
  clearConfirm: "{{count}} mesajın tümü silinsin mi? Kayıt kalıcı olarak silinir.",
  deleteThem: "sil",
  keepThem: "tut",
  clearHistoryTitle: "Bu bölümün geçmişini sil",
  clearHistory: "geçmişi temizle"
};
const fileTree = {
  loading: "yükleniyor…",
  copyPathTitle: "Yolu panoya kopyala",
  namePlaceholder: "ad",
  newFile: "Yeni dosya",
  newFolder: "Yeni klasör",
  rename: "Yeniden adlandır",
  copyPath: "Yolu kopyala",
  moveToBin: "Çöp Kutusu'na taşı"
};
const fileEditor = {
  file: "DOSYA",
  edit: "düzenle",
  preview: "önizleme",
  editTitle: "Kaynağı düzenle",
  previewTitle: "İşlenmiş önizleme (kaydedilen dosyanın)",
  openInIde: "IDE'de aç",
  openInIdeTitle: "Bu dosyayı tam IDE'de aç",
  closeTitle: "Kapat (Esc)"
};
const gitTab = {
  notARepo: "Bir git deposu değil.",
  notARepoHint: "Ajanın terminalinde git init çalıştırın.",
  detachedHead: "AYRIK HEAD",
  refresh: "yenile",
  sectionStatus: "durum",
  sectionBranches: "dallar",
  sectionLog: "günlük",
  staged: "hazırlanan",
  changes: "değişiklikler",
  untracked: "izlenmeyen",
  clean: "çalışma ağacı temiz",
  noCommits: "henüz commit yok",
  modified: "değiştirildi",
  added: "eklendi",
  deleted: "silindi",
  renamed: "yeniden adlandırıldı",
  unmerged: "birleştirilmemiş",
  copyPath: "Yolu kopyala"
};
const fullscreenTerminal = {
  showAgentList: "Ajan listesini göster",
  hideAgentList: "Ajan listesini gizle (tam genişlikte terminal)",
  lightTheme: "Açık temaya geç",
  darkTheme: "Koyu temaya geç",
  toggleTheme: "Koyu modu aç/kapat",
  exitFullscreen: "Odak modundan çık (Esc)",
  addAgent: "Ajan ekle",
  respawnTitle: "Son oturumdan yeniden başlat: {{names}}. Aynı kimlikler, hafıza ve gelen kutuları otomatik olarak yeniden bağlanır",
  contextTitle: "Bağlam: {{used}} / {{limit}} token (%{{pct}})",
  modelTitle: "Model: {{model}}",
  cliDefault: "CLI varsayılanı",
  closeAgent: "{{name}} adlı ajanı kapat: işlemi sonlandırır ve ajanı arşivler",
  ideTip: "IDE'yi aç: {{name}} adlı ajanın çalışma alanındaki dosyalara göz atın, onları düzenleyin ve commit edilmemiş değişiklikleri fark olarak görün.",
  openIdeAria: "IDE'yi aç",
  openTerminalTip: "Sistem terminal uygulamanızı {{cwd}} konumunda açın: bu ajanın klasöründe, ajanın kendi terminalinden ayrı normal bir kabuk.",
  openTerminalAria: "Bu ajanın klasöründe bir sistem terminali aç"
};
const memoryPanel = {
  pill: "🧠 hafıza",
  pillActive: "🧠 hafıza",
  openTitle: "Ajanlarınızın oluşturduğu ortak hafızada ara",
  title: "KOVAN HAFIZASI",
  intro: "Ajanlarınızın oturumlar boyunca hatırladığı ve aralarında paylaştığı bilgiler. Yalnızca tam sözcüklerle değil, anlamla da arayın.",
  notSetUp: "Kurulmadı",
  onReady: "Açık · hazır",
  onGettingReady: "Açık · hazırlanıyor…",
  turnOff: "Kapat",
  turnOn: "Aç",
  notInstalled: "Anlama dayalı arama henüz kurulmadı.",
  setUpInPrereqs: "Ön gereksinimler bölümünde kur →",
  plainNotesStill: "Bu olmadan da ajanlar düz notlar tutmaya devam eder.",
  searchLanguage: "Arama dili",
  modelFast: "Hızlı",
  modelFastDetail: "Yalnızca İngilizce · ~90 MB",
  modelMultilingual: "Çok dilli",
  modelMultilingualDetail: "tüm diller · ~300 MB",
  searchPlaceholder: "Anlama göre ara…",
  nothingMatched: "Henüz eşleşen bir şey yok.",
  searchFailed: "Arama yapılamadı"
};
const threads = {
  noSubject: "(konu yok)",
  empty: "Henüz konuşma yok. Bu ajanın aldığı mesajlar burada ileti dizileri olarak görünür.",
  less: "daha az",
  more: "daha fazla",
  replyPlaceholder: "{{name}} için yanıt yazın…",
  send: "Gönder"
};
const skillsTab = {
  installed: "Yüklü",
  browse: "göz at",
  searchInstalled: "Yüklü becerilerde ara…",
  searchCatalog: "Beceri kataloğunda ara…",
  categoryTitle: "Kataloğun yayımladığı kategoriler",
  allCategories: "tüm kategoriler",
  allPublishers: "tüm yayıncılar",
  loading: "yükleniyor…",
  refresh: "yenile",
  scanning: "Taranıyor…",
  noSkillsInstalled: "Henüz yüklü beceri yok. Nelerin mevcut olduğunu görmek için Göz at'ı açın.",
  nothingMatches: "Bu aramayla eşleşen bir şey yok.",
  openFolder: "klasörü aç",
  shipsWithApp: "uygulamayla birlikte gelir",
  deleteConfirm: "{{name}} silinsin mi?",
  removing: "kaldırılıyor…",
  uninstall: "kaldır",
  loadingCatalog: "Katalog yükleniyor…",
  cachedCopy: "Önbellekteki kopya gösteriliyor: {{error}}.",
  matching: "{{count}} eşleşme",
  matchingFirst: "{{count}} eşleşme · ilk {{shown}} gösteriliyor",
  curatedBy: "derleyen: abubakarsiddik31/claude-skills-collection",
  installing: "kuruluyor…",
  install: "kur",
  learnMore: "daha fazla bilgi",
  installFailed: "kurulum başarısız",
  removeFailed: "kaldırılamadı",
  uninstallFailed: "kaldırma başarısız",
  catalogUnreachable: "kataloğa ulaşılamadı"
};
const workersTab = {
  stopping: "durduruluyor",
  working: "çalışıyor",
  liveWorkers: "Çalışan geçici ajanlar",
  liveIntro: "{{godName}} tarafından her biri tek bir iş için başlatılan geçici ajanlar. İş bitene kadar çalışır, ileti dizisinde yanıt verir, sonra kapanırlar.",
  noneRunning: "Şu anda çalışan geçici ajan yok.",
  repliesToSlack: "bir Slack ileti dizisine yanıt verir",
  stoppingEllipsis: "durduruluyor…",
  stop: "durdur",
  workerIdTitle: "geçici ajan / PTY kimliği",
  baseBranchTitle: "çalışma ağacının ayrıldığı temel dal",
  base: "temel: {{branch}}",
  upSinceTitle: "başlatıldığından beri geçen süre",
  up: "çalışma süresi {{age}}",
  idleTitle: "son terminal çıktısından beri geçen süre",
  ptyGone: "PTY yok",
  idle: "boşta {{age}}",
  tokensTitle: "toplam token (girdi+çıktı+önbellek)",
  tokens: "token {{value}}",
  uncapped: "sınırsız",
  preserved: "Korunan çalışma ağaçları ({{count}})",
  preservedIntro: "Çalışma ağacında birleştirilmemiş iş kalan, işi bitmiş geçici ajanlar. Saklanır, hiçbir zaman otomatik olarak atılmaz ve iş temel dala ulaştığında geri alınır.",
  keptAgo: "{{age}} önce saklandı"
};
const memoryGraph = {
  topics: "konular",
  refresh: "yenile",
  readingMemory: "hafıza okunuyor…",
  topicsShown: "{{shown}}/{{total}} konu gösteriliyor",
  loadingMemory: "hafıza yükleniyor…",
  messageLinks: "{{count}} mesaj bağlantısı",
  knowsAbout: "{{a}}, “{{b}}” hakkında bilgi sahibi",
  messagesLast: "{{count}} mesaj · son: {{act}}",
  noMemory: "Henüz kaydedilmiş hafıza yok.",
  legendRequest: "istek",
  legendQuery: "sorgu",
  legendPropose: "öneri",
  legendAgreeDone: "kabul/tamam",
  legendRefuse: "ret",
  legendInformTopic: "bilgi/konu"
};
const integrations = {
  where: {
    officeKey: {
      here: "Bu bilgisayar xAI anahtarı tutmaz. Buradaki Grok kendi oturumunu kullanır.",
      cloudLine: "Cloud Office'indeki Grok, etkin bir xAI oturumu yokken bu anahtarı kullanır; token başına ücretlendirilir. Cloud Office'indeki Claude Code ve Codex ajanları da onu okuyabilir. Kaydettikten sonra başlayan ajanlar onu alır.",
      kept: "Cloud Office'inde bir anahtar saklanıyor. Tekrar gösterilmez.",
      removing: "Kaydettiğinde Cloud Office'inden kaldırılır.",
      placeholder: "Anahtarı yapıştır",
      replace: "Değiştirmek için yeni bir anahtar yapıştır",
      label: "Cloud Office için xAI anahtarı"
    },
    title: "Nerede çalışır",
    here: "Bu bilgisayar",
    cloud: "Cloud Office",
    chip: {
      here: "Bu bilgisayar",
      cloud: "Cloud Office",
      both: "İkisi de",
      off: "Kapalı"
    },
    hereOn: "Açık. Bu bilgisayardaki ajanlar kullanabilir.",
    hereOff: "Bu bilgisayarda kapalı.",
    cloudOn: "Açık. Cloud Office'indeki ajanlar, bu bilgisayar uyurken de kullanabilir.",
    cloudOff: "Cloud Office'inde kapalı.",
    noOffice: "Henüz bir Cloud Office'in yok. Bu bilgisayar uyurken ajanlarını çalıştırır.",
    rent: "Cloud Office kirala",
    notSetUp: "Cloud Office yapılandırılmadı. Planınız bir tane içeriyor.",
    setUp: "Kur",
    away: "Şu anda bu bilgisayara bağlı değil. Hepsini burada görmek için Cloud Office'inizi kenar çubuğundan açın.",
    asleep: "Şu anda uykuda. Hepsini burada görmek için Cloud Office'inizi uyandırın.",
    notYet: "Henüz kullanılamıyor",
    connHere: "Açık. Anahtarı bu bilgisayarda kalır.",
    connNotYet: "Buraya yapıştırılan bir bağlantı henüz bir Cloud Office'e ulaşamaz.",
    ghHere: "Bu bilgisayardaki ajanlar tokenını kullanır.",
    keyHere: "Bu anahtara ihtiyaç duyan bu bilgisayardaki motorlar onu kullanır.",
    keyCloud: "Açıkken, Cloud Office'indeki bu anahtarı alan motorlar kendi oturumları yerine onu kullanır; token başına ücretlendirilir. Cloud Office'indeki Claude Code ve Codex ajanları da onu okuyabilir. Kaydettikten sonra başlayan ajanlar onu alır.",
    keyNotYet: "Yapay zeka sağlayıcı anahtarları henüz bir Cloud Office'e ulaşamaz.",
    secretHere: "Bu bilgisayarda kayıtlı. Ajanları okuyabilir.",
    slack: {
      answersIn: "Yanıtladığı yer",
      cloudLine: "Bu bilgisayar uyurken de çalışır.",
      hereLine: "Yalnızca bu bilgisayar açıkken.",
      now: "Şu an burada yanıtlıyor.",
      pickedForYou: "Senin için seçildi.",
      notSetUp: "Slack kurulduğunda {{place}} içinde yanıtlayacak.",
      moves: "Kaydettiğinde Slack {{place}} konumuna taşınır.",
      placeHere: "bu bilgisayar",
      placeCloud: "{{office}}",
      postTitle: "Ajanlar Slack'e gönderi yapabilir",
      postLine: "Ajanlar Slack'te yalnızca yanıtlamakla kalmaz, mesaj da başlatabilir.",
      postOn: "Ajanlar buradan mesaj başlatabilir.",
      postOff: "Ajanlar buradan yalnızca yanıtlar.",
      postSetUp: "Önce Slack'i kur, sonra ajanların nereden gönderi yapacağını seç.",
      postNotHere: "Bugün yalnızca Slack'in yanıtladığı yer gönderi yapabilir.",
      postNotSaved: "Cloud Office'inde gönderi ayarı kaydedilemedi."
    }
  },
  nango: {
    item: {
      title: "Nango ile bağlan",
      line: "Nango ile güvenli entegrasyonlar",
      connected: "{{n}} bağlı"
    },
    search: "Entegrasyon ara",
    connected: "Bağlı",
    all: "Tüm entegrasyonlar",
    edit: "Düzenle",
    remove: "Kaldır",
    open: "Sayfasını aç",
    card: {
      notCallable: "Ajanlar henüz çağıramaz"
    },
    editNote: "Bu hesaba yeniden giriş henüz yok. Başka bir hesap kullanmak için bunu kaldırıp yeniden bağlanın.",
    again: "Yeniden giriş yap",
    againLine: "Nango üzerinden {{app}} hesabına yeniden giriş yap; aynı hesapla ya da başka biriyle. Ajanları ve nerede çalıştığı olduğu gibi kalır.",
    waiting: "Tarayıcında tamamla. Giriş yapınca hesap burada kendiliğinden görünür.",
    againWaiting: "Tarayıcında tamamla. Yeniden giriş yapınca burası kendiliğinden güncellenir.",
    againExpired: "Giriş sayfasının süresi doldu. Yenisi için Yeniden giriş yap düğmesine bas.",
    againFailed: "Yeniden giriş başlatılamadı. Tekrar dene ya da kaldırıp yeniden bağlan.",
    againHere: "Yeniden giriş yapmak için bu Mac'in penceresini aç.",
    againToast: "{{provider}} için yeniden giriş yapıldı.",
    done: "Tamam",
    connectedLine: "{{app}} bağlandı.",
    againDone: "{{app}} için yeniden giriş yapıldı."
  },
  hub: {
    head: {
      title: "Entegrasyonlar",
      summary: "{{set}} kurulu · göz atılması gereken: {{look}}"
    },
    mach: {
      here: "Bu bilgisayar",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "Uygulamalar ve hizmetler",
      providers: "Yapay zekâ sağlayıcıları",
      keys: "Anahtarlar ve gizli değerler"
    },
    kind: {
      "in": "Gelen olaylar",
      inBody: "Dışarıda bir şey olur ve ofisiniz bununla ilgilenmek için uyanır.",
      use: "Ajanlar kullanabilir",
      useBody: "Ajanlarınız bir giriş ya da API token ile başka hizmetlerde işlem yapar.",
      count: "{{n}} açık",
      all: "Tümünü göster"
    },
    name: {
      account: "{{app}} hesabı",
      slackApp: "Slack uygulaması",
      githubGit: "git ve gh için GitHub"
    },
    preset: {
      token: {
        use: "API token'ı, ajanlar kullanabilir",
        both: "API token'ı, iş getirir, ajanlar kullanabilir"
      }
    },
    list: {
      search: "Uygulama ve hizmetlerde ara",
      connected: "Bağlı",
      elsewhere: "Başka bir ofiste",
      webhooks: "Webhook'lar",
      others: "Tüm uygulamalar ve hizmetler",
      custom: "Özel API'ler",
      nango: "Nango ile oturum açma",
      preset: "Hazır ayarlar",
      addHook: "Webhook ekle",
      none: "Eşleşen bir şey yok."
    },
    line: {
      "in": "İş getirir",
      use: "Ajanlar kullanabilir",
      both: "İş getirir, ajanlar kullanabilir",
      answered: "yanıtlayan: {{name}}",
      repos: "{{n}} depo",
      allRepos: "tüm depolar",
      keyFailed: "anahtar başarısız"
    },
    chip: {
      on: "Açık",
      off: "Kapalı",
      live: "Canlı",
      look: "Göz atılmalı",
      connected: "Bağlı",
      soon: "Yakında",
      waiting: "GitHub bekleniyor",
      token: "Token ile bağlı"
    },
    sec: {
      "in": "Gelen olaylar",
      use: "Ajanların yapabilecekleri",
      activity: "Etkinlik"
    },
    "in": {
      off: "Kapalı. Bağlanmak bunları açmaz.",
      "switch": "Bunlar olduğunda ofisimi uyandır",
      pr: "Çekme istekleri",
      issues: "Issue'lar",
      checks: "Başarısız olan denetimler",
      push: "Push'lar",
      who: "Kim yanıtlar",
      address: "{{app}} içine yapıştırılacak adres",
      secret: "Gizli değer",
      copy: "Kopyala",
      noEvents: "{{app}} kendi başına olay getirmez. Ofisinizi {{app}} üzerinden uyandırmak için bir webhook ekleyin."
    },
    use: {
      gh: {
        line: "Tek bağlantı. Bu bilgisayarda ve Cloud Office'inizde git, gh ve GitHub API'si bunu kullanır.",
        connect: "GitHub'a bağlan",
        waiting: "İşlemi tarayıcınızda tamamlayın. Bu sayfa kendiliğinden güncellenir.",
        account: "GitHub'a giriş yapan hesap: {{who}}",
        can: "Ajanlar bu depolarda git ile klonlayıp push yapabilir, gh kullanabilir, issue'ları ve çekme isteklerini okuyup değiştirebilir.",
        adv: "GitHub Enterprise veya başka bir sunucu: token kullanın",
        host: "Sunucu",
        old: "Önceden kalma iki GitHub token'ınız var: GitHub API ve Git depoları. Çalışmaya devam ederler. İkisini de değiştirmek için bir kez bağlanın.",
        tokenOnly: "Bir token yapıştırın. git, gh ve GitHub API'si bunu kullanır.",
        tokened: "Token ile bağlandı. git, gh ve GitHub API'si bunu kullanır. Hangi depolara erişebileceklerini token belirler.",
        cloudLine: "Bu, bu bilgisayarın token'ının bir kopyasını Cloud Office'inize gönderir. Orada git, gh ve GitHub API'si bunu kullanır.",
        cloudNoToken: "Önce bu bilgisayarda GitHub'a bağlanın ya da Cloud Office'inizdeki bir pencerede ayarlayın.",
        restart: "Çalışan bir ajan yeniden başladığında yeni token'ı alır."
      },
      repos: "Depolar",
      reposAll: "Tüm depolar",
      reposSel: "Seçili depolar",
      reposMore: "Listede yok mu? GitHub'da ekleyin",
      agents: "Hangi ajanlar",
      agentsAll: "Tüm ajanlar",
      agentsSel: "Seçili ajanlar",
      token: "API token'ı",
      tokenSave: "Ajanlar token'ı asla görmez.",
      customHelp: "Temel URL'yi herhangi bir REST API'ye yönlendirin, ardından anahtarın nasıl gönderileceğini seçin: bearer token, adını sizin verdiğiniz bir başlık, ön ekli bir başlık, sorgu parametresi, HTTP basic ya da hiçbiri.",
      moreFields: "Diğer ayarlar",
      test: "Bağlantıyı test et",
      disconnect: "Bağlantıyı kes",
      connect: "Bağlan",
      cloudSw: "Cloud Office'te kullan",
      noAct: "Webhook yalnızca olay getirir. Buradaki hiçbir şey ajanların işlem yapmasını sağlamaz.",
      soon: "{{app}} ile giriş yakında geliyor. Henüz kurulacak bir şey yok.",
      keyFailed: "Bu anahtar testi geçemedi. Test geçene kadar ajanlar {{app}} hizmetini kullanamaz.",
      signedIn: "Ajanlar {{app}} girişinizi kullanır. Parolayı veya token'ı asla görmezler."
    },
    sl: {
      what: "İnsanlar Slack'te ofisinize yazar, seçtiğiniz ajan da ileti dizisinde yanıt verir.",
      line: "Slack hattı",
      useLine: "Ajanlar yalnızca bu hat üzerinden yanıt verir. Slack, ajanlara başka yerleri okumak veya oralara yazmak için bir hizmet olarak sunulmaz.",
      post: "Slack'te kendiliğinden paylaş",
      postLine: "Slack'te başlamamış güncellemeleri de paylaşır.",
      setup: "Kurulum: token'lar ve kanal",
      bot: "Bot token'ı",
      app: "Uygulama token'ı",
      channel: "Kanal kimliği",
      manifest: "Manifesti kopyala"
    },
    cl: {
      hook: "Cloud Office henüz webhook çağrılarını alamaz."
    },
    foot: {
      idle: "Hiçbir şey kendiliğinden kaydedilmez. Değişiklikleri uygulamak için Kaydet'e basın.",
      discard: "Vazgeç",
      save: "Kaydet"
    },
    cancel: "İptal",
    prov: {
      line: "Ajanlarınızın motorlarının kullandığı anahtarlar."
    },
    keys: {
      line: "Ajanların adıyla kullandığı kendi gizli değerleriniz."
    },
    key: {
      saved: "Kaydedildi",
      unset: "Ayarlanmadı"
    }
  },
  slack: {
    answersIn: {
      title: "Yanıt verdiği yer",
      desc: "Bir Slack uygulaması tek bir ofiste yanıt verir. Taşımak, önce Slack'i şu an yanıt verdiği yerde kapatır.",
      auto: "Otomatik (şu an {{office}})",
      here: "{{office}} (bu bilgisayar)",
      moving: "Taşınıyor",
      moved: {
        word: "Slack artık {{office}} içinde yanıt veriyor.",
        offHere: "Bu bilgisayarda kapalı.",
        offThere: "{{office}} içinde kapalı."
      },
      still: "Hiçbir şey değişmedi. Slack hâlâ {{where}} içinde yanıt veriyor.",
      unreachable: "{{office}} ile bağlantı kurulamadı.",
      refused: "{{office}} bunu reddetti.",
      badTarget: "Bu ofis burada bilinmiyor.",
      failed: "Slack taşınamadı.",
      force: {
        word: "{{office}} ile bağlantı kurulamıyor, bu yüzden oradaki Slack hâlâ açık olabilir.",
        text: "Yine de burada açarsanız, {{office}} ile bağlantı kurulana kadar ikisi de yanıt verebilir ve mesajlar aralarında bölünür.",
        button: "Yine de burada aç"
      },
      forced: {
        word: "Slack artık bu bilgisayarda yanıt veriyor.",
        text: "Cloud Office ile bağlantı kurulamadı, bu yüzden oradaki Slack hâlâ açık olabilir. Bağlantı kurulana kadar ikisi de yanıt verebilir ve mesajlar aralarında bölünür."
      },
      missing: {
        word: "Slack henüz kurulmadı.",
        text: "Önce bu bilgisayarda Slack'e bağlanın, ardından nerede yanıt vereceğini seçin."
      },
      tryAgain: "Yeniden dene",
      rowLine: "Slack'in yanıt vereceği ofisi seçin.",
      whose: "Slack uygulaması bu bilgisayara aittir ve bu bilgisayarın kendi penceresinde kurulur. Taşıma onu ofise götürür."
    }
  },
  errLabel: "Bir etiket verin.",
  errId: "Etiketten geçerli bir kimlik türetilemedi.",
  errBaseUrl: "Temel URL gerekli.",
  errBaseUrlFormat: "Temel URL https:// olmalıdır (yerel bir hedef için http://127.0.0.1 / localhost).",
  errHeader: 'Başlık adı 1-64 karakter olmalı ve yalnızca A-Z, 0-9 veya "-" içermelidir.',
  couldNotSave: "Kaydedilemedi.",
  added: "Entegrasyon eklendi.",
  updated: "Entegrasyon güncellendi.",
  removed: "“{{label}}” kaldırıldı.",
  couldNotRemove: "Kaldırılamadı.",
  testFailed: "Test çalıştırılamadı.",
  connected: "✓ Bağlandı",
  connectedWith: "✓ Bağlandı ({{status}})",
  failed: "✕",
  backToList: "← Entegrasyonlar",
  pickTemplate: "Şablon seçin",
  galleryDesc: "Neyi bağladığınızı seçin. Şablon varsayılanları belirler. Listede olmayanlar için Custom REST'i seçin.",
  anyHttpApi: "Herhangi bir HTTP API",
  "continue": "devam",
  backToTemplates: "← Şablonlar",
  needsSecret: "{{label}} gerekli",
  publicApi: "Genel API: gizli değer gerekmez",
  label: "Etiket",
  labelHint: "Listenizde gösterilir. Kimlik",
  fixed: "sabit",
  baseUrl: "Temel URL",
  baseUrlHint: "{{label}} şablonu tarafından ayarlanır.",
  preset: "hazır ayar",
  authentication: "Kimlik doğrulama",
  setByTemplate: "şablona göre ayarlı",
  headerName: "Başlık adı",
  headerHint: "Gizli değer {{header}}: <secret> biçiminde gönderilir.",
  saved: "kaydedildi",
  replaceKey: "Anahtarı değiştir",
  pasteYour: "Yapıştırın:",
  writeOnly: "Salt yazılır",
  secretDesc: "Ana süreçte şifrelenir ve bir daha gösterilmez. Değiştirmek için yeni bir anahtar yapıştırın; eskisi geri okunamaz.",
  blankKeepsKey: "Kayıtlı anahtarı korumak için boş bırakın.",
  availability: "Kullanılabilirlik",
  enabled: "etkin",
  disabled: "devre dışı",
  availableToAll: "✓ Tüm geçici ajanlar kullanabilir",
  notAvailableYet: "Geçici ajanlar henüz kullanamaz",
  addSecretToEnable: "Kullanılabilir hâle getirmek için bir gizli değer ekleyin ve etkinleştirin.",
  readyOnceSaved: "Kaydedilince hazır.",
  disabledNoUse: "Devre dışı. Hiçbir geçici ajan kullanamaz.",
  v1Note: "Etkin her entegrasyon tüm geçici ajanlara verilir. Geçici ajan başına kapsam belirleme yakında geliyor.",
  testConnection: "Bağlantıyı test et",
  testing: "test ediliyor…",
  testAfterSave: "Önce entegrasyonu kaydedin, ardından canlı bağlantıyı test edin.",
  testLiveDesc: "Kayıtlı gizli değerle temel URL'ye canlı, salt okunur bir yoklama gönderir.",
  saveIntegration: "Entegrasyonu kaydet",
  saveChanges: "Değişiklikleri kaydet",
  title: "Entegrasyonlar",
  titleDesc: "Ajanlarınızın okuyup işlem yapabilmesi için dış araçları bağlayın. Gizli değerler ana süreçte şifreli olarak saklanır ve bir daha gösterilmez.",
  addIntegration: "entegrasyon ekle",
  empty: "Henüz entegrasyon yok. Ajanlarınızın kullanabilmesi için GitHub'ı ya da özel bir REST API'yi bağlayın.",
  addFirst: "ilk entegrasyonu ekle",
  count: "{{count}} entegrasyon · geçici ajanlar için {{usable}} kullanılabilir",
  needsSecretShort: "Gizli değer gerekli",
  test: "test et",
  edit: "düzenle",
  screen: {
    greyed: {
      inbound: {
        cloud: "Cloud Office henüz webhook çağrılarını alamaz."
      },
      slack: {
        cloud: "Cloud Office henüz Slack'ten mesaj alamaz.",
        name: "Slack mesajları"
      }
    },
    title: "Entegrasyonlar",
    summary: "{{set}} kurulu · {{look}} göz atılmalı",
    orchestrator: "orkestratör",
    listLabel: "Entegrasyon listesi",
    search: "Entegrasyon ve anahtar ara",
    filter: {
      label: "Göster",
      all: "Tümü",
      look: "Kontrol gerekli"
    },
    group: {
      connected: "Bağlı uygulamalar",
      providers: "Sağlayıcılar",
      chat: "Sohbet uygulamaları",
      webhooks: "Webhook'lar",
      apps: "Ajanlarınızın kullandığı uygulamalar",
      keys: "Anahtarlar ve gizli değerler",
      accounts: "Hesaplarınız"
    },
    run: {
      providers: "Yapay zekâ sağlayıcıları",
      custom: "Özel gizli değerler"
    },
    notAdded: "Henüz eklenmedi. Ajanlar anahtarı asla görmez.",
    addApp: "Uygulama ekle",
    noneConnected: "Henüz bağlı bir şey yok. Aşağıdan bir uygulama seçin.",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}}: anahtar kaydedildi",
      unset: "{{name}}: henüz anahtar yok"
    },
    keysPage: {
      title: "Anahtarlar ve gizli değerler",
      line: "{{set}}/{{total}} sağlayıcı anahtarı · {{custom}} kendi değeriniz",
      chip: "{{n}} kayıtlı",
      back: "Tüm anahtarlar ve gizli değerler",
      noSecrets: "Henüz kendi gizli değeriniz yok."
    },
    addWebhook: "Webhook ekle",
    addSecret: "Gizli değer ekle",
    newSecret: "Yeni gizli değer",
    nothingLooks: "Kontrol gereken bir şey yok.",
    needLookCount: "Kontrol gerekli: {{count}}",
    pickOne: "Soldan bir entegrasyon seçin.",
    on: "Açık",
    off: "Kapalı",
    answeredBy: "Yanıtlayan",
    tab: {
      label: "{{name}} bölümleri",
      setup: "Kurulum",
      who: "Kim yanıtlar",
      activity: "Etkinlik"
    },
    foot: {
      idle: "Hiçbir şey kendiliğinden kaydedilmez. Değişiklikleri uygulamak için Kaydet'e basın."
    },
    chip: {
      slack: {
        off: "Kapalı",
        needs: "Kurulum gerekli",
        events: "Olay gerekli",
        live: "Etkin",
        down: "Bağlı değil",
        starting: "Başlatılıyor",
        moved: "Ofiste"
      },
      hook: {
        unsaved: "Kaydedilmedi",
        off: "Kapalı",
        creating: "Başlatılıyor",
        ready: "Açık",
        failed: "Kontrol gerekli",
        removing: "Kaydedince kaldırılır"
      },
      conn: {
        off: "Kapalı",
        needsKey: "Anahtar gerekli",
        failed: "Kontrol gerekli",
        passed: "Açık",
        ready: "Açık",
        removing: "Kaydedince kaldırılır",
        unsaved: "Kaydedilmedi"
      },
      key: {
        saved: "Kaydedildi",
        unset: "Ayarlanmadı",
        pending: "Kaydedilmedi"
      }
    },
    line: {
      off: "Kapalı",
      starting: "Başlatılıyor",
      slackMoved: "{{office}} içinde yanıt verir.",
      slackMovedElsewhere: "Başka bir ofiste yanıt verir.",
      answeredBy: "Yanıtlayan: {{name}}",
      offAnsweredBy: "Kapalı. Açıkken yanıtlayan: {{name}}",
      liveIn: "{{team}} içinde etkin",
      addedOnSave: "Kaydet'e basınca eklenir",
      removedOnSave: "Kaydet'e basınca kaldırılır",
      hookFailed: "Adresi oluşturulamadı",
      hookCreating: "Adresi oluşturuluyor",
      customSecret: "Her ajan okuyabilir",
      conn: {
        off: "Kapalı. Ajanlar çağıramaz",
        needsKey: "Anahtar gerekli",
        failed: "Anahtar testi geçemedi",
        passed: "Bağlı, test başarılı",
        ready: "Bağlı"
      }
    },
    slack: {
      needsEvents: "Gereken olaylar: {{events}}",
      checkAgain: "Yeniden kontrol et",
      workspace: "{{team}} çalışma alanı"
    },
    who: {
      webhookLead: "Bu webhook'a gelen çağrıyı kimin alacağını belirler. Kendi ajanı olmayan bir webhook aşağıdaki varsayılana gider. O ajan durdurulmuşsa {{godName}} yanıt verir.",
      thisWebhook: "Bu webhook",
      defaultShared: "Ajan belirtmeyen tüm webhook'lar bunu paylaşır."
    },
    key: {
      value: "Anahtar",
      replace: "Yeni değer",
      stored: "Kaydedildi. Değiştirmek için yenisini yazın"
    },
    conn: {
      removeOnSave: "Kaydet'e bastığınızda bu bağlantı kaldırılır."
    },
    activity: {
      reading: "Okunuyor",
      empty: "Henüz bir şey yok",
      emptyLine: "Bu entegrasyondan gelen ve giden her şey burada, en yenisi üstte olacak şekilde görünür.",
      unsaved: "Kaydedildiğinde başlar.",
      fallback: {
        "in": "Bir şey geldi",
        out: "Bir şey gitti",
        error: "Bir şey başarısız oldu",
        info: "Bir şey oldu"
      }
    },
    addSheet: {
      customApi: "Özel API entegrasyonu",
      webhook: {
        github: "Issue'lar, çekme istekleri ve push'lar",
        linear: "Linear'dan gelen sorunlar ve yorumlar",
        telegram: "Telegram botunuza gelen mesajlar",
        custom: "Bir web adresini çağırabilen her hizmet"
      }
    }
  },
  accounts: {
    confirmLine: "Hesaplarınızı bağlamak için bu bilgisayarı onaylayın.",
    tilesHead: "Henüz bağlı değil",
    viaNango: "Bağlantı ortağımız Nango üzerinden oturum açacaksınız.",
    gmailSendOnly: "Bu bağlantı yalnızca posta gönderir. Ajanların postanızı okuması için Gmail'i motorun kendisinde bağlayın: Claude Code için claude.ai'deki Gmail bağlayıcısı, Codex için Gmail eklentisi.",
    tile: {
      "google-mail": "E-posta gönderme",
      "google-calendar": "Takvim etkinliklerini okuma ve değiştirme",
      "google-drive": "Yalnızca ajanlarınızın oluşturduğu dosyaları okuma ve değiştirme",
      notion: "Paylaştığınız sayfaları okuma ve değiştirme",
      github: "Depoları ve issue'ları okuma ve değiştirme",
      linear: "Sorunları okuma ve değiştirme",
      jira: "Sorunları okuma ve değiştirme",
      slack: "Mesajları okuma ve gönderme"
    },
    tileOther: "Oturum açarken izin verdiklerinizi okuma ve değiştirme",
    notCallable: "Bağlayabilirsiniz, ancak ajanlar henüz kullanamaz",
    everyAgent: "her ajan",
    useOnMac: "Bu Mac'te kullan",
    useInCloud: "Cloud Office içinde kullan",
    agentsMac: "Bu Mac'teki ajanlar",
    agentsCloud: "Cloud Office içindeki ajanlar",
    allAgents: "Tüm ajanlar",
    allAgentsOn: "Bu ofisteki tüm ajanlar için açık",
    desc: "{{line}}. Bunu açtığınız ajan orada sizin adınıza hareket eder.",
    macOff: `"Bu Mac'te kullan" kapalı, bu yüzden buradaki hiçbir ajan kullanamaz.`,
    cloudOff: '"Cloud Office içinde kullan" kapalı, bu yüzden oradaki hiçbir ajan kullanamaz.',
    noOffice: "Henüz bunu kullanan bir Cloud Office yok.",
    asleep: "Bunları değiştirmek için Cloud Office'inizi uyandırın.",
    unreachable: "Cloud Office'inize ulaşılamadı, bu yüzden bunlar şu an değiştirilemez.",
    macAgentsHere: "Bunlar bu Mac'in ajanları. Değiştirmek için bu Mac'in penceresini açın.",
    disconnectHere: "Bağlantıyı kesmek için bu Mac'in penceresini açın",
    disconnectSub: "Bu Mac'ten ve Cloud Office'inizden kaldırır",
    comingSoon: "Yakında",
    notAvailable: "Henüz kullanılamıyor",
    partSaved: "Bunların bir kısmı kaydedilmedi. Düğmeler şu an kayıtlı olanı gösteriyor. Yeniden deneyin.",
    keysCloud: "Kendi değerlerinizden {{inCloud}}/{{count}} Cloud Office içinde",
    keysMac: "Bu Mac'te kendinize ait {{count}} değer",
    more: "Daha fazla",
    key: {
      inCloud: "Cloud Office'inizde bir kopyası var.",
      onlyHere: "Yalnızca bu Mac'te.",
      reserved: "Yalnızca bu Mac'te. Cloud Office'iniz bu adı kendine ayırıyor. Anahtarı orada kullanmak için başka bir adla ekleyin.",
      reservedSent: "Cloud Office'inizde bir kopyası var, ancak Cloud Office bu adı kendine ayırdığı için ajanlar onu almaz. O kopyayı kaldırmak için kapatın.",
      unreachable: "Kaydedilmedi. Cloud Office'inize ulaşılamadı. Anahtar hâlâ bu Mac'te.",
      refused: "Kaydedilmedi. Cloud Office'iniz kopyayı kabul etmedi. Yeniden deneyin."
    }
  },
  officeHooks: {
    move: {
      busy: "Önce diğer webhook değişikliklerinizi kaydedin ya da atın, sonra bunun nereye geleceğini seçin.",
      toCloud: "Kaydet'e bastığınızda yeni bir gizli değerle Cloud Office'inize taşınır. Sonra yeni adresini ve gizli değerini öteki uygulamaya yapıştırın.",
      toHere: "Kaydet'e bastığınızda yeni bir gizli değerle bu bilgisayara taşınır. Sonra yeni adresini ve gizli değerini öteki uygulamaya yapıştırın.",
      keptHere: "Cloud Office'iniz {{name}} webhook'unu almadı, bu yüzden bu bilgisayarda kalıyor.",
      keptCloud: "{{name}} bu bilgisayara kaydedilemedi, bu yüzden Cloud Office'inizde kalıyor.",
      rowCloud: "Kaydedince Cloud Office'e taşınır",
      rowHere: "Kaydedince bu bilgisayara taşınır"
    },
    notAvailable: {
      word: "Bu yapıda yok",
      text: "Bu yapı bir Cloud Office'e webhook çağrısı gönderemiyor. Hiçbir şey değişmedi."
    },
    reading: "Cloud Office'iniz okunuyor.",
    unreachable: {
      word: "Cloud Office'inize ulaşılamadı",
      text: "Bu, en son verdiği liste. Hiçbir şey değişmedi.",
      said: "Şöyle dedi: {{error}}"
    },
    tryAgain: "Yeniden dene",
    removedOnSave: "Kaydet'e bastığınızda bu webhook gidiyor.",
    switchLabel: "{{name}} Cloud Office'inizde açık",
    who: {
      label: "Kim yanıtlıyor",
      orchestrator: "Ofisin düzenleyicisi",
      orchestratorNamed: "{{name}}, ofisinizi yürüten kişi"
    },
    address: {
      label: "Öteki uygulamaya yapıştırılacak adres",
      info: "Ofisiniz çalıştığı sürece, bu uygulama kapalı olsa bile bu adres ayakta."
    },
    secret: {
      label: "Gizli değer",
      once: "Şimdi kopyalayın, bir daha gösterilmiyor.",
      set: "Bir gizli değer var. Ofisiniz onu tutuyor ve geri vermiyor.",
      none: "Henüz gizli değer yok."
    },
    mode: {
      label: "Ne geçiyor",
      info: "Katı kipte her ileti, siz olur diyene kadar bekliyor.",
      choice: {
        strict: "Her iletiyi benim için tut",
        "allow-all": "Her şeyi geçir",
        "communication-only": "İletileri geçir, işi tut"
      }
    },
    held: {
      title: "Onayınızı bekleyen: {{n}}",
      none: "Bekleyen bir şey yok.",
      from: "{{name}} gönderdi",
      someone: "adı olmayan biri",
      approve: "Onayla",
      decline: "Reddet",
      failed: "Ofisinize ulaşılamadı. Hiçbir şey değişmedi."
    },
    landsIn: {
      label: "Nereye düşüyor",
      here: {
        title: "Bu bilgisayar",
        sub: "Bu bilgisayar uyanıkken çağrılar buraya düşüyor."
      },
      cloud: {
        title: "Cloud Office",
        sub: "Bu uygulama kapalı olsa da çağrılar ofisinize düşüyor.",
        none: "Henüz bir Cloud Office'iniz yok. Bu bilgisayar uyurken çağrıları alıyor.",
        notYet: "Henüz olmuyor. Telegram botunu yalnızca bu bilgisayara yöneltebiliyor."
      },
      rent: "Cloud Office kirala"
    },
    error: {
      officeUnreachable: "Cloud Office'inize ulaşılamadı. Hiçbir şey değişmedi.",
      tooOld: "Cloud Office'iniz henüz webhook çağrısı alamıyor. Bir sonraki güncellemesinden sonra alıyor.",
      noSecretStore: "Ofisiniz henüz bir gizli değer saklayamıyor, bu yüzden hiçbir şey kaydedilmedi.",
      badSecret: "Bu gizli değer ofisiniz için çok uzun. Hiçbir şey kaydedilmedi.",
      notSaved: "Ofisiniz bunu kaydetmedi. Yeniden deneyin."
    }
  }
};
const kanban = {
  count: "{{count}} görev",
  newWorkHint: "yeni iş mi var? {{godName}} adlı orkestratöre iletin (izleme sekmesi)",
  colTodo: "YAPILACAK",
  colDoing: "YAPILIYOR",
  colBlocked: "ENGELLİ",
  colDone: "BİTTİ",
  openTaskDetails: "görev ayrıntılarını aç",
  needsYouTitle: "SİZİN yanıtınız bekleniyor: BANA SOR sekmesine bakın",
  dismissTitle: "bu görevi kapat (panodan kaldırır)",
  dismissAria: "görevi kapat",
  taskTitle: "GÖREV",
  unassigned: "atanmamış",
  noDescription: "(bu kartta açıklama yok)",
  humanQA: "İNSAN SORU-CEVAP",
  awaitingAnswer: "YANITINIZ BEKLENİYOR: BANA SOR SEKMESİ",
  dependsOn: "ŞUNLARA BAĞLI",
  assign: "ata",
  priority: "Öncelik {{level}}/5"
};
const queueComposer = {
  recording: "● kaydediliyor: döküm için durdur'a tıklayın",
  transcribing: "döküm alınıyor…",
  voice: "ses",
  busyQueued: "{{name}} meşgul: {{count}} sırada",
  heldFloor: "bekletiliyor: tüm katta teslim duraklatıldı",
  heldDraft: "bekletiliyor: {{name}} ajanının terminalinde gönderilmemiş metin var",
  heldPicker: "bekletiliyor: {{name}} ajanının terminalinde eğik çizgi komutu seçici açık",
  heldExited: "bekletiliyor: {{name}} ajanının terminali kapandı",
  heldPrompt: "bekletiliyor: {{name}} terminalinde bir izin ya da yanıt istiyor. Orada yanıtlayın; içine hiçbir şey yazılmaz",
  wakeUnconfirmed: "onaylanmadı: {{name}} adlı ajana posta yazıldı ama alındığına dair bir işaret yok. Kendiliğinden yeniden yazılmaz",
  wakeUnconfirmedTitle: "Bu postayı {{name}} adlı ajana bir kez daha yaz. Önce terminalini kontrol edin: zaten girmiş olabilir.",
  sendingOneByOne: "{{name}} için tek tek gönderiliyor…",
  pausedTitle: `Otomatik teslim tüm kat için duraklatıldı. Komuta Merkezi'nden sürdürün veya aşağıdaki bir mesajda "şimdi gönder" seçeneğini kullanın.`,
  dropToAttach: "EKLEMEK İÇİN BIRAKIN",
  queue: "KUYRUK",
  closePicker: "seçiciyi kapat",
  recoverPrompt: "istemi kurtar",
  clearAllTitle: "Sıradaki tüm mesajları temizle",
  clearAll: "tümünü temizle",
  removeAttachment: "Eki kaldır",
  messagePlaceholder: "{{name}} için bir mesaj yazın",
  busyPlaceholder: "{{name}} meşgul: sıraya bir mesaj ekleyin",
  files: "dosyalar",
  folder: "klasör",
  collapse: "Bu mesajı daralt",
  showFull: "Mesajın tamamını göster",
  seeLess: "daha az göster",
  seeMore: "daha fazla göster",
  sendNowTitle: "Otomatik teslim duraklatılmış olsa bile bu mesajı teslim eder. Kuyruğun başına geçer ve terminal boşalır boşalmaz yazılır.",
  sendNow: "şimdi gönder",
  sendingWhenFree: "boşalınca gönderilecek…",
  boxGoneChip: "Zaten gönderilmiş olabilir",
  boxGoneTitle: "Uygulama bunun girilip girilmediğini anlayamadan {{name}} yeniden başladı. Konuşmayı kontrol edin, sonra yeniden yazın veya kaldırın. O zamana kadar arkasındaki hiçbir şey gönderilmez.",
  movedChip: "Onaylanmadı",
  movedTitle: "{{name}} adlı ajanın terminaline yazıldı ve Enter'a basıldı, ama {{name}} bunu bir istem olarak almadı: Enter ekrandaki başka bir şeyi yanıtlamış olabilir. Kendiliğinden yeniden yazılmaz. Terminali kontrol edin, sonra yeniden yazın veya kaldırın. O zamana kadar arkasındaki hiçbir şey gönderilmez.",
  stuckChip: "Giriş kutusunda takıldı",
  stuckTitle: "{{name}} ajanının terminaline yazıldı ama gönderilmedi. Bu gönderilene kadar arkasındaki hiçbir şey gitmez.",
  pressReturn: "Return tuşuna bas",
  pressReturnTitle: "Gönderme tuşuna bir kez daha basar. Kutudaki metin olduğu gibi gönderilir.",
  typeAgain: "Yeniden yaz",
  typeAgainTitle: "Mesajın tamamını yeniden yazar. Önce giriş kutusunu temizleyin, yoksa ikisi birleşir.",
  removeFromQueue: "Kuyruktan kaldır",
  ffNoKeyTitle: "Dikte için ücretsiz bir Groq API anahtarı gerekir. Eklemek için tıklayın.",
  ffStopTranscribe: "Durdur ve döküm al",
  ffTitle: "Free Flow: kuyruğa dikte edin. Tıklayın veya Option (⌥) tuşunu basılı tutun.",
  stop: "durdur",
  ffHowEnable: "Dikteyi nasıl etkinleştiririm?",
  ffSetupTitle: "Dikte kurulumu",
  ffSetupIntro: "Yazmak yerine konuşun. Groq dökümünü çıkarır ve ücretsiz katmanı bunu karşılar: kart yok, ücret yok.",
  ffCreateKey: "Şurada ücretsiz bir anahtar oluşturun:",
  ffPasteKey: "Aşağıya yapıştırıp kaydedin",
  ffClickOrHold: "Ses düğmesine tıklayın veya konuşmak için sağ Option tuşunu basılı tutun",
  ffHoldHint: "Başlatmak için YALNIZCA bu tuşu bir an basılı tutun; bıraktığınızda döküm, göndermeden önce düzenleyebileceğiniz yazma alanına aktarılır. İki Option tuşu da çalışır ve Option+tuş kombinasyonları terminale olduğu gibi ulaşır."
};
const idePanel = {
  workspace: "{{name}} ajanının çalışma alanı",
  workspaceInferred: "IDE açılırken bir ajan belirtilmedi; {{name}} ajanının çalışma alanı gösteriliyor (geçerli seçim)",
  assumed: "varsayıldı",
  noAgent: "ajan yok",
  noWorkspace: "çalışma alanı yok",
  closeIde: "IDE'yi kapat (Esc)",
  expandGit: "Git panelini genişlet",
  collapseGit: "Git panelini daralt: dosya ağacına daha fazla yer",
  rail: {
    changes: "değişiklikler",
    history: "geçmiş",
    compare: "karşılaştır"
  },
  refresh: "Yenile",
  files: "dosyalar",
  rev: "REV",
  img: "GÖRSEL",
  diff: "FARK",
  discardChanges: "Değişiklikleri at",
  tabDirtyClose: "Kapat. Önce değişiklikleri kaydetmeniz veya atmanız istenir.",
  closeTab: "Sekmeyi kapat",
  loadingDiff: "fark yükleniyor…",
  binaryDiff: "ikili dosya: metin farkı yok",
  workingTree: "çalışma ağacı",
  refreshDiff: "Farkı yenile",
  mdSourceOnly: "Yalnızca kaynak",
  mdSplit: "Kaynak + önizleme",
  mdPreview: "İşlenmiş önizleme",
  code: "kod",
  split: "bölünmüş",
  preview: "önizleme",
  viewImage: "görseli göster",
  copyPath: "yolu kopyala",
  saveTitle: "Kaydet (Cmd/Ctrl+S)",
  saved: "kaydedildi",
  save: "kaydet",
  switchWorkspace: "değiştir",
  switchBlocked: "Çalışma alanını değiştirmeden önce değişikliklerinizi kaydedin",
  closeBlocked: "IDE'yi kapatmadan önce değişikliklerinizi kaydedin",
  unsaved: {
    title: "Kaydedilmemiş değişiklikler",
    tabBody: "Kaydetmeden kapatırsanız {{file}} dosyasındaki değişiklikleriniz kaybolur.",
    ideBody: "Bu dosyalarda kaydetmediğiniz değişiklikler var. IDE'yi kaydetmeden kapatırsanız kaybolur.",
    cancel: "İptal",
    closeWithout: "Kaydetmeden kapat",
    saveAndClose: "Kaydet ve kapat",
    discardAll: "Tümünü at ve kapat",
    saveAll: "Tümünü kaydet ve kapat",
    saving: "Kaydediliyor…",
    failed: "Kaydedilemedi: {{files}}. Hiçbir şey kapatılmadı."
  },
  detach: "Ayır",
  detachTitle: "IDE'yi kendi penceresinde açar. Ofisten açtığınız her dosya artık oraya gider.",
  attach: "Birleştir",
  attachTitle: "IDE'yi kaydedilmemiş değişikliklerinizle birlikte ofis penceresine geri koyar. Bu pencereyi kapatmak da aynısını yapar.",
  openBlocked: "{{file}} dosyası {{name}} ajanının çalışma alanında. Önce buradaki değişikliklerinizi kaydedin veya atın, sonra yeniden açın.",
  detachFailed: "IDE kendi penceresinde açılamadı. Değişikliklerinizle birlikte burada kalıyor.",
  attachFailed: "Ofis penceresi IDE'yi geri almadı. Değişikliklerinizle birlikte burada kalıyor. Yeniden deneyin.",
  here: "aç",
  emptyWhy: "IDE bir ajanın çalışma dizininde açılır ve bu penceredeki hiçbir ajanın henüz bir çalışma dizini yok.",
  emptyStep1: "Kenar çubuğundan bir ajan ekleyin.",
  emptyStep2: "Eklerken ona bir çalışma dizini verin.",
  emptyStep3: "IDE'yi o ajandan yeniden açın.",
  nothingOpen: "açık bir şey yok",
  nothingOpenHow: "Ağaçtan bir dosya seçin, adıyla bulun veya farkını okumak için değişmiş bir dosyayı açın."
};
const gitPanes = {
  jumpConfirm: `Depo {{sha}} commit'ine ("{{subject}}") taşınsın mı?

Bu, HEAD'i ayırır. Ağaçta commit edilmemiş değişiklik varsa veya bir ajan çalışıyorsa otomatik olarak engellenir.`,
  nowAt: "şu an {{sha}} üzerinde (ayrık HEAD)",
  loadingHistory: "geçmiş yükleniyor…",
  loadOlder: "daha eskileri yükle…",
  checkoutTitle: "Bu commit'e geç (ayrık HEAD)",
  jumpHere: "buraya git",
  loadingFiles: "dosyalar yükleniyor…",
  noFileChanges: "dosya değişikliği yok (birleştirme?)",
  comparing: "karşılaştırılıyor…",
  switchConfirm: "Bu depo '{{head}}' dalına geçirilsin mi?\n\nAğaçta commit edilmemiş değişiklik varsa veya bir ajan çalışıyorsa otomatik olarak engellenir.",
  switchedTo: "{{head}} dalına geçildi",
  baseTitle: "Temel: karşılaştırdığınız dal",
  swapTitle: "Yer değiştir: temel ↔ karşılaştırılan",
  compareTitle: "Karşılaştırılan: değişikliklerini görüntülediğiniz dal",
  aheadBehind: "'{{head}}' dalı, '{{base}}' dalının {{ahead}} commit önünde, {{behind}} commit gerisinde",
  modeThreeTitle: "Karşılaştırılan dalın ortak atadan beri EKLEDİKLERİ gösteriliyor (PR tarzı). Birebir iki noktalı fark için tıklayın.",
  modeTwoTitle: "İki dal durumu arasındaki birebir fark gösteriliyor. PR tarzı için tıklayın (karşılaştırılanın ekledikleri).",
  sinceCommonAncestor: "ortak atadan beri",
  literalDifference: "birebir fark",
  switchToTitle: "'{{head}}' dalına geç",
  switchTo: "{{branch}} dalına geç",
  noDifferences: "fark yok"
};
const imagePreview = {
  fitTitle: "Görseli bölmeye sığacak şekilde küçült",
  oneToOneTitle: "Her pikseli 1:1 göster (kaydırarak gezin)",
  fit: "sığdır",
  viewSourceTitle: "SVG işaretlemesini düzenleyicide aç",
  viewSource: "kaynağı göster",
  loading: "görsel yükleniyor…",
  decodeFailed: "bu görsel çözülemedi: dosya bozuk ya da yanlış adlandırılmış olabilir"
};
const team = {
  approval: {
    wantsToSend: "{{machine}} bilgisayarındaki {{godName}}, kovanınıza iş göndermek istiyor",
    allowOnce: "Bir kez izin ver",
    notNow: "Şimdi değil",
    decline: "Reddet",
    alwaysAllow: "Her zaman izin ver: {{name}}",
    more: "Daha fazla",
    waiting: "{{count}} bekliyor",
    allowAll: "Tümüne izin ver",
    declineAll: "Tümünü reddet",
    empty: "Sizi bekleyen bir şey yok.",
    expired: "Yanıtlanmadan süresi doldu",
    expiredAt: "süresi doldu: {{at}}",
    badgeMessage: "Mesaj",
    badgeWork: "İş isteği",
    from: "{{machine}} bilgisayarındaki {{name}}",
    allow: "İzin ver",
    dismiss: "Kapat"
  },
  connection: {
    connected: "Bağlı",
    connecting: "Bağlanıyor",
    reconnecting: "Yeniden bağlanıyor",
    reconnectingAttempt: "Yeniden bağlanıyor, deneme {{count}}",
    offline: "Çevrimdışı",
    networkBlocked: "Ağınız tarafından engellendi",
    hint: "Ekibin geri kalanıyla bağlantınız",
    networkBlockedHint: "Bu ağdaki bir güvenlik duvarı ekip bağlantınızı engelliyor. Mesajlar bekler ve engel kalkınca gönderilir.",
    stopped: {
      suspended: "Duraklatıldı",
      removed: "Kaldırıldı",
      entitlement: "Faturalandırma etkin değil",
      unknown: "Durduruldu",
      moved: "Başka bir bilgisayara taşındı",
      elsewhere: "Başka bir bilgisayarda"
    }
  },
  detail: {
    theyAllow: "Onların izin verdikleri",
    youAllow: "Sizin onlara izin verdikleriniz",
    theyAllowBlurb: {
      blocked: "{{name}} her şeyi elle onaylıyor, bu yüzden gönderdiğiniz her şey onun onayını bekler.",
      agentsOnly: "{{name}} kullanıcısının {{godName}} orkestratörüyle konuşabilirsiniz, ancak gönderdiğiniz iş onun onayını bekler.",
      open: "Gönderdiğiniz iş beklemeden {{name}} kullanıcısının ajanlarına ulaşır."
    },
    theirsToChange: "Bunu yalnızca {{name}} kendi bilgisayarından değiştirebilir. Siz değiştiremezsiniz, bir yönetici de değiştiremez.",
    messageTheirMichael: "{{godName}} adlı orkestratörüne mesaj gönder",
    blockedReason: "{{name}} şu an hiçbir şey kabul etmiyor.",
    whatCrosses: "Neler geçebilir"
  },
  empty: {
    title: "Şimdilik burada yalnızca siz varsınız",
    staleTitle: "Ekibiniz şu an görülemiyor",
    staleBody: "Bağlı değilsiniz. Bağlantı geri geldiğinde ekibiniz burada yeniden görünür.",
    body: "Yöneticinizden bir davet kodu isteyin ve katılması gereken kişiye verin."
  },
  level: {
    blocked: {
      label: "Engelli",
      blurb: "Kovana bir şey ulaşmadan önce bana sor.",
      consequence: "Siz onaylayana kadar ajanlarınıza hiçbir şey ulaşmaz."
    },
    agentsOnly: {
      label: "Yalnızca ajanlar",
      blurb: "Sohbet akar, yönergeler onayımı gerektirir.",
      consequence: "Ekip arkadaşlarınız {{godName}} ile konuşabilir ama ona iş veremez."
    },
    open: {
      label: "Açık",
      blurb: "Mesajlar, yönergeler ve iletişim serbestçe akar.",
      consequence: "Ekip arkadaşlarınız ajanlarınıza doğrudan iş gönderebilir."
    }
  },
  network: {
    title: "Ağ",
    blurb: "Ekip arkadaşlarınızın bu bilgisayarda nelere ulaşabileceği. Yöneticiniz tarafından değil, burada uygulanır.",
    overrides: "Bundan farklı olan kişiler",
    reset: "sıfırla",
    overridesHint: "Diğer herkes yukarıdaki ayarı izler. {{org}} varsayılanı yalnızca bir başlangıç noktasıdır.",
    statusNarrows: "Durumunuz bunun üzerine uygulanır. Bir yönü yalnızca kapatabilir, asla açamaz.",
    followOrg: "Yeniden ekip ayarını izle"
  },
  revoked: {
    reconnect: "Yeniden bağlan",
    continueSolo: "Ekip olmadan devam et",
    enterCode: "Yeni kod gir",
    signOut: "Çıkış yap",
    signOutConfirm: "Çıkış yapmak için yeniden basın",
    signOutHint: "Bu bilgisayar hesabınızdan, lisansınızdan ve ekip kodunuzdan çıkış yapar, ardından farklı birini kullanabilmeniz için giriş ekranını açar. Çalışmalarınız, ajanlarınız ve ayarlarınız kalır.",
    suspended: {
      pill: "Duraklatıldı",
      title: "{{org}} erişiminiz duraklatıldı",
      body: "Bir yönetici bağlantınızı duraklattı. Lisansınız hâlâ sizin ve bu bilgisayardaki hiçbir şeye dokunulmadı.",
      note: "Bir yönetici bunu konsoldan kaldırdığında Yeniden bağlan'a basın."
    },
    removed: {
      pill: "Kaldırıldı",
      title: "Artık {{org}} üyesi değilsiniz",
      body: "Lisansınız serbest bırakıldı, bu yüzden bu bilgisayar artık ekibin parçası değil. Yerel çalışmalarınız, ajanlarınız ve ayarlarınız olduğu gibi duruyor."
    },
    entitlement: {
      pill: "Faturalandırma etkin değil",
      title: "{{org}} faturalandırması etkin değil",
      body: "Kuruluşunuzun faturalandırması etkin değil, bu yüzden ağ kuruluştaki herkes için kapalı. Bu bilgisayarda hiçbir şey değişmedi ve hiçbir şeyiniz kaybolmadı.",
      note: "Yöneticinizden konsola bir kart eklemesini isteyin."
    },
    moved: {
      pill: "Taşındı",
      title: "{{org}} lisansınız başka bir bilgisayara taşındı",
      body: "Lisansınızın kodu başka bir bilgisayarda kullanıldı, bu yüzden lisans artık orada ve bu bilgisayar ekipten ayrıldı. Yerel çalışmalarınız, ajanlarınız ve ayarlarınız olduğu gibi duruyor.",
      note: "Buraya geri getirmek için ekip sayfanızdan yeni bir kod alın ve girin."
    },
    unknown: {
      pill: "Durduruldu",
      title: "Bu bilgisayar artık {{org}} ile bağlı değil",
      body: "Ekibiniz bu bilgisayarı artık içeri almıyor. Bu genellikle lisansınızın başka bir bilgisayara taşındığı ya da bir yöneticinin onu duraklattığı veya kaldırdığı anlamına gelir. Buradaki çalışmalarınız, ajanlarınız ve ayarlarınız güvende.",
      note: "Yeniden denetlemek için Yeniden bağlan'a basın. Yine durursa ekip yöneticinize sorun veya başka bir hesap ya da kod kullanmak için çıkış yapın."
    },
    lease: {
      pill: "Yeniden bağlan",
      title: "Devam etmek için yeniden bağlanın",
      body: "Bu bilgisayar {{since}} tarihinden beri {{org}} ile bağlantı kuramadı. Hâlâ ekipte olduğunuzu doğrulayabilmemiz için yeniden bağlanın."
    }
  },
  degraded: {
    banner: "{{since}} tarihinden beri ekibinize ulaşılamadı"
  },
  seats: "{{used}}/{{total}} lisans kullanılıyor",
  staleBar: "Yeniden bağlanıyor. Kimin çevrimiçi olduğu güncel olmayabilir.",
  staleBarSince: "Yeniden bağlanıyor. Son eşitleme: {{time}}. Bağlantı geri gelene kadar kimin çevrimiçi olduğu bilinmiyor.",
  staleBlocked: "Bu ağ ekibinizle canlı bağlantıyı engelliyor. Mesajlar yine de iletilir; kimin çevrimiçi olduğu bilinmiyor. Başka bir ağ deneyin.",
  staleBlockedSince: "Bu ağ ekibinizle canlı bağlantıyı engelliyor. Son eşitleme: {{time}}. Mesajlar yine de iletilir; kimin çevrimiçi olduğu bilinmiyor. Başka bir ağ deneyin.",
  thread: {
    between: "{{godName}} (siz) ve {{theirGodName}} ({{name}})",
    encrypted: "Uçtan uca şifreli",
    pickedUp: "üstlenen",
    sending: "Gönderiliyor",
    queued: "Gönderildi, karşı bilgisayar bekleniyor",
    failed: "Teslim edilmedi. Yeniden deneyin.",
    held: "Onay bekleniyor",
    offlineQueue: "{{name}} çevrimdışı. Geri geldiğinde teslim edilecek.",
    composerPlaceholder: "{{theirGodName}} ({{name}}) için bir mesaj yazın",
    send: "Gönder",
    pickSomeone: "İleti dizisi açmak için ekipten birini seçin",
    subject: "Konu",
    subjectPlaceholder: "Bunun ne hakkında olduğunu yazın",
    body: "Mesaj",
    act: "Tür",
    acts: {
      ask: "Soru",
      answer: "Yanıt",
      inform: "Bilgi",
      handoff: "Devir notu"
    },
    expectsReply: "Yanıt bekleniyor",
    turnsLeft: "{{count}} tur kaldı",
    turnsTitle: "Bu ileti dizisinde kalan tur sayısı, iki taraf birlikte sayılır.",
    rules: "Kurallar",
    rulesHide: "Kuralları gizle",
    rulesLead: "Ajanlarınıza bu kişiye mesaj gönderme hakkında söylenenler.",
    attach: "Dosya ekle",
    attachHide: "Dosya paylaşımını gizle",
    attachHint: "Bağlantı mesajınıza eklenir. Yayımladıktan bir saat sonra çalışmayı durdurur.",
    noRelay: "Bu görünümde gönderme bağlı değil. {{name}} ile mesajlaşmak için Ekip penceresini açın.",
    sendHint: "Gönder. Cmd Enter veya Ctrl Enter tuşlarına basın.",
    startNew: "Yeni bir ileti dizisi başlat",
    theirOrchestrator: "orkestratör"
  },
  upgrade: {
    title: "Ekip başlat",
    body: "Ekipler, {{godName}} orkestratörünüzü bir ekip arkadaşınızın {{godName}} orkestratörüne bağlar, böylece ajanlarınız birbirine iş aktarabilir. Geri kalan her şey kendi bilgisayarınızda kalır.",
    setUp: "Ekip kur",
    join: "Mevcut bir ekibe katıl",
    opensBrowser: "Ekip kurulumu tarayıcınızda {{console}} sayfasını açar."
  },
  you: "Siz",
  youBadge: "siz",
  yourLevel: "Ağ düzeyiniz",
  org: {
    title: "Bu kuruluş",
    back: "Ekibe dön",
    nameTitle: "Ad",
    nameProvenance: "Kuruluşun kendine verdiği ad.",
    unavailable: "Ekibinizin kuralları ve durumu henüz burada kullanılamıyor. Ad, katıldığınız zamandan geliyor.",
    policyTitle: "Geçerli politika",
    defaultPermission: "Yeni ekip arkadaşları için varsayılan: {{level}}.",
    stateTitle: "Durum",
    entitlement: {
      trialing: "Deneme sürümü, bitiş: {{when}}.",
      healthy: "Etkin.",
      "payment-failed": "Ödeme başarısız oldu. Ağ şu tarihe kadar açık kalır: {{when}}.",
      cancelled: "Plan sona erdi. Ağ, kuruluştaki herkes için kapalı.",
      "awaiting-card": "Henüz kayıtlı kart yok. Kart eklendiği anda davetler ve lisanslar açılır."
    },
    youTitle: "Siz",
    admin: "Yönetici",
    membership: {
      active: "Lisansınız etkin.",
      suspended: "Lisansınız bir yönetici tarafından duraklatıldı.",
      removed: "Lisansınız serbest bırakıldı."
    },
    asOf: "{{when}} itibarıyla",
    devicesTitle: "Bilgisayarlarınız",
    devicesNone: "Henüz sizin için listelenmiş bir bilgisayar yok.",
    thisMachine: "bu bilgisayar",
    devicesHint: "İkinci bir dizüstü bilgisayar aynı hesapla giriş yapar ve kod olmadan kaydolur. Biri kaybolursa yöneticiniz o bilgisayarı konsoldan iptal eder ve o kendiliğinden durur; diğerleri çalışmaya devam eder."
  },
  presence: {
    online: "Çevrimiçi",
    offline: "Çevrimdışı",
    unknown: "Bilinmiyor"
  },
  bossOf: "{{name}} kullanıcısının orkestratörü",
  agentsSeen: "Ajanlar: {{names}}",
  fileShare: {
    title: "Dosya paylaş",
    choose: "Dosya seç",
    choosing: "Dosya seçici açılıyor",
    publishing: "Yayımlanıyor",
    confirmTitle: "Bu dosya internette yayımlansın mı?",
    confirmBody: "Bağlantıya ve parolasına sahip herkes {{name}} ({{size}}) dosyasını 24 saat içinde bir kez indirebilir. Bu tek indirmeden sonra, 24 saat geçince veya uygulamadan çıktığınızda bağlantı çalışmaz. Dosya bilgisayarınızda kalır.",
    confirmAction: "Tek indirme için yayımla",
    warning: "Bağlantıya ve parolasına sahip herkes dosyayı bir kez indirebilir.",
    copy: "Bağlantıyı ve parolayı kopyala",
    copied: "Bağlantı ve parola kopyalandı",
    password: "Parola: {{password}}",
    revoke: "Şimdi iptal et",
    revoked: "Bağlantı iptal edildi",
    empty: "Şu an paylaşılan bir şey yok.",
    active: "Paylaşılan dosyalar",
    left: {
      hours: "{{count}} saat kaldı",
      hour: "1 saat kaldı",
      minutes: "{{count}} dakika kaldı",
      minute: "1 dakika kaldı",
      seconds: "{{count}} saniye kaldı",
      second: "1 saniye kaldı",
      expired: "Süresi doldu"
    },
    error: {
      notAbsolute: "Bu tam bir dosya yolu değildi. Dosyayı yeniden seçin.",
      notAFile: "Bu bir dosya veya klasör değil. Tek bir dosya seçin.",
      unreadable: "Dosya okunamadı. Hâlâ var olduğunu kontrol edin.",
      tooBig: "Dosya 100 MB'ı aşıyor. Daha küçük bir dosya paylaşın.",
      tooManyEntries: "Bu klasörde 5000'den fazla dosya ve klasör var. Daha küçük bir klasör paylaşın.",
      tooMany: "Zaten 20 dosya paylaşıyorsunuz. Önce birini iptal edin.",
      noServer: "Yerel paylaşım sunucusu başlatılamadı. Yeniden deneyin.",
      noTunnel: "Herkese açık bağlantı oluşturulamadı. Ağınızı kontrol edip yeniden deneyin."
    }
  },
  preset: {
    off: {
      label: "Kapalı",
      blurb: "Hiçbir yönde hiçbir şey geçmez.",
      consequence: "Onlar ajanlarınıza ulaşamaz, sizinkiler de onlara ulaşamaz.",
      theirs: "{{name}} şu an hiçbir şey kabul etmiyor, bu yüzden gönderdiğiniz hiçbir şey ulaşmaz."
    },
    listen: {
      label: "Yalnızca al",
      blurb: "Onların mesajları bana ulaşır. Benimkiler geri gitmez.",
      consequence: "Gönderdiklerini okursunuz. Ajanlarınız onlara yazamaz.",
      theirs: "{{name}} gönderdiklerinizi okur ama yanıt yazmaz, bu yüzden yanıt beklemeyin."
    },
    converse: {
      label: "Al ve gönder",
      blurb: "İki yönlü mesaj. İş yok.",
      consequence: "Ajanlarınız onlarınkilerle konuşabilir ve gönderdikleri iş sizi bekler.",
      theirs: "{{name}} kullanıcısının {{godName}} orkestratörüyle konuşabilirsiniz ve gönderdiğiniz iş onun onayını bekler."
    },
    open: {
      label: "Açık",
      blurb: "İki yönlü mesaj ve size iş verebilirler.",
      consequence: "Gönderdikleri iş sizi beklemeden ajanlarınızda çalışır.",
      theirs: "Gönderdiğiniz iş, onları beklemeden {{name}} kullanıcısının ajanlarına ulaşır."
    },
    custom: {
      label: "Özel",
      blurb: "Yukarıdaki dört ayarın kapsamadığı bir birleşim.",
      theirs: "{{name}} kendine özgü bir birleşim ayarladı; neyin geçebileceği için yukarıdaki iki satırı okuyun."
    }
  },
  axis: {
    receive: {
      label: "Al",
      blurb: "Mesajları {{godName}} orkestratörünüze ulaşır."
    },
    send: {
      label: "Gönder",
      blurb: "Ajanlarınız onlara yazabilir."
    },
    commands: {
      label: "İş al",
      blurb: 'Onlardan gelen bir mesaj bu bilgisayarda işe dönüşebilir. "Al" açık olmalıdır.'
    }
  },
  policy: {
    presets: "Neye izin veriliyor",
    axesTitle: "Ya da her birini ayarlayın",
    axesBlurb: "Yukarıdaki dördünün kapsamadığı bir birleşim için.",
    followDefault: "Bunun yerine varsayılanımı izle",
    silent: "Bu kapalıyken hiçbir yönde hiçbir şey geçmez.",
    closedByStatus: "Durumunuz şu an bunu kapatıyor."
  },
  dir: {
    youCan: "{{name}} için gönderim açık",
    youCannot: "{{name}} için gönderim kapalı",
    theyCan: "{{name}} size gönderebilir",
    theyCannot: "{{name}} size gönderemez",
    commandsOn: "{{name}} ajanlarınıza iş verebilir",
    commandsOff: "{{name}} ajanlarınıza iş veremez",
    youClosed: "siz kapattınız",
    theyClosed: "{{name}} kapattı",
    statusClosed: "durumunuz bunu kapatıyor"
  },
  lane: {
    youClosedOut: "Onlara yazamazsınız. Sizin tarafınız kapalı.",
    theyClosedOut: "Onlara yazamazsınız. Onların tarafı kapalı.",
    youClosedIn: "Size ulaşamazlar. Sizin tarafınız kapalı.",
    theyClosedIn: "Size ulaşamazlar. Onların tarafı kapalı."
  },
  pick: {
    off: {
      word: "Kapalı",
      line: "Giren yok, çıkan yok."
    },
    listen: {
      word: "Dinle",
      line: "Mesajları size ulaşır. Ajanlarınız onlara asla yazmaz."
    },
    converse: {
      word: "Konuş",
      line: "Mesajlar iki yönde akar. Gönderdikleri hiçbir şey bilgisayarınızda iş başlatamaz."
    },
    open: {
      word: "Açık",
      line: "İki yönlü ve gönderdikleri ajanlarınız için göreve dönüşebilir."
    },
    custom: {
      word: "Özel",
      line: "Üç düğmenin size özel birleşimi."
    },
    follow: {
      word: "Durumumu izle",
      line: "Kendine ait bir ayar yok. Neyin geçeceğine durumunuz karar verir."
    }
  }
};
const firstRun = {
  subtitle: "Kendiniz için kurun veya ekibinize katılın.",
  join: {
    title: "Davet kodum var",
    sub: "Ekibinizin çalışma alanına katılın."
  },
  code: {
    title: "Ekibinize katılın",
    group: "Kod grubu {{n}}",
    noCode: "Kodum yok",
    checking: "Kontrol ediliyor",
    retry: "Yeniden dene",
    error: {
      invalid: "Bu kod geçerli değil. Sizi davet eden kişiyle kontrol edin.",
      used: "Bu kod zaten kullanıldı.",
      expired: "Bu kodun süresi doldu. Yöneticinizden yenisini isteyin.",
      certificate: "Munder Difflin sunucumuzla güvenli bağlantıyı doğrulayamadı. Bu bilgisayarın tarih ve saatini kontrol edin. Doğruysa ağınızı veya güvenlik yazılımınızı yöneten kişiden {{host}} adresine izin vermesini isteyin, sonra yeniden deneyin.",
      offline: "İnternet yok. Bağlantınızı kontrol edip yeniden deneyin.",
      refused: "Ekibinizin sunucusu bu kodu reddetti. Sizi davet eden kişiye sorun.",
      signin: "Giriş tamamlanmadı. Tarayıcıyı yeniden açın veya gösterdiği kodu yapıştırın."
    },
    secondMachine: "Zaten bir lisansım var; bu yeni bir bilgisayar",
    teamPageOpened: "Ekip sayfanız tarayıcınızda açık. Oradan bu bilgisayar için bir kod alın ve yukarıya yazın. Lisansınız bu bilgisayara taşınır ve şu an bulunduğu bilgisayar ekipten ayrılır."
  },
  signin: {
    title: "Katılmak için giriş yapın",
    body: "Giriş yapabilmeniz için tarayıcınız açıldı. İşiniz bitince buraya dönün.",
    pasteLabel: "Hiçbir şey olmazsa tarayıcınızın gösterdiği kodu yapıştırın",
    pastePlaceholder: "Kodu buraya yapıştırın",
    pasteButton: "Bu kodu kullan",
    openAgain: "Tarayıcıyı yeniden aç",
    back: "Geri",
    accountNote: "Katılmak, ekibinizin giriş sağlayıcısında sizin için bir hesap oluşturur. Özel anahtarınız yine de bu bilgisayardan asla çıkmaz."
  },
  identity: {
    title: "Kimliğiniz ayarlanıyor",
    yourTeam: "ekibiniz",
    keys: "Anahtarlarınız bu bilgisayarda oluşturuluyor",
    registering: "{{org}} kaydı yapılıyor",
    checking: "Ekibinizde kimlerin olduğu kontrol ediliyor",
    failed: "{{org}} ile bağlantı kurulamadı. Anahtarlarınız bu bilgisayarda güvende.",
    privateKeyNote: "Özel anahtarınız bu bilgisayardan asla çıkmaz. Mesajlarınızı biz bile okuyamayız.",
    keyringUnavailable: "Sistem anahtarlığınız kullanılamıyor, bu yüzden koruyamayacağımız bir anahtar oluşturmayacağız. Anahtarlık geri gelene kadar ekip mesajlaşması duraklatıldı. Bu bilgisayarda hiçbir şey kaybolmadı ve anahtarlık kurtarılamazsa yeni bir bilgisayar olarak yeniden katılabilirsiniz.",
    keyringNotEncrypting: "Bu bilgisayardaki tek anahtarlık gizli değerleri ortak bir anahtarla saklıyor; bu şifreleme değil, bu yüzden özel anahtarınızı oraya koymayacağız. Gerçek bir anahtarlık kullanılabilir olana kadar ekip mesajlaşması duraklatıldı. Olamazsa yeni bir bilgisayar olarak yeniden katılabilirsiniz."
  },
  joined: {
    title: "Katıldınız.",
    sub: "Artık {{org}} üyesisiniz.",
    yourLevel: "İzin düzeyiniz",
    open: "Munder Difflin'i aç"
  },
  free: {
    title: "Ücretsiz kullan",
    sub: "Klasik, tek kişilik, bu bilgisayarda."
  },
  freeSignin: {
    title: "Devam etmek için giriş yapın",
    body: "Giriş yapabilmeniz veya hesabınızı oluşturabilmeniz için tarayıcınız açıldı. İşiniz bitince buraya dönün.",
    accountNote: "Bu kurulum harnessMD hesabınızla çalışır. Çalışmalarınızın kendisi bu bilgisayardan asla çıkmaz."
  },
  individuals: {
    title: "Bireyler için",
    sub: "Bu bilgisayarda kendi çalışma alanınızı kurun."
  },
  teams: {
    title: "Ekipler için",
    sub: "Davet koduyla ekibinizin çalışma alanına katılın."
  }
};
const mode = {
  classic: "Klasik",
  label: "Mod",
  pro: "PRO",
  switchTo: "{{mode}} moduna geç",
  getPro: "PRO AL",
  getProHint: "PRO planlarını aç."
};
const pro = {
  agentSleep: {
    waking: "Uyanıyor",
    wakingDetail: "Bu ajanın oturumu sürdürülüyor. Hazır olana kadar mesajınız kuyrukta kalır.",
    detail: "Bu ajan kaynak tasarrufu için dinleniyor. Uyandırmak ve aynı konuşmaya devam etmek için bir mesaj gönderin.",
    wake: "Uyandır",
    wakeTitle: "Uyandır: {{name}}",
    wakeFailed: "{{name}} uyandırılamadı."
  },
  place: {
    local: "Yerel",
    localTitle: "Bu bilgisayar",
    asleepNone: "{{office}} uykuda: kartları uyandığında burada görünür.",
    asleepAt: "{{office}} uykuda: kartlar en son {{when}} okundu.",
    failedNone: "{{office}} yanıt vermedi: kartları gösterilmiyor.",
    failedAt: "{{office}} yanıt vermedi: kartlar en son {{when}} okundu.",
    reading: "{{office}} kartları okunuyor…"
  },
  checkoutReturn: {
    title: "PRO burada açılmadı",
    inactive: "Hesabınızda henüz tamamlanmış bir ödeme yok. Az önce ödediyseniz bir dakika bekleyin, sonra Yeniden giriş yap seçeneğini seçin.",
    expired: "Bu uygulama 30 dakika sonra ödemenizi beklemeyi bıraktı. Ödediyseniz PRO'yu açmak için Yeniden giriş yap seçeneğini seçin.",
    failed: "Bu uygulama PRO'yu şu anda açamadı. Ödediyseniz hiçbir şey kaybolmadı. Bitirmek için Yeniden giriş yap seçeneğini seçin."
  },
  codeTheme: {
    paused: "Bu tema bilgisayarınızın kaynaklarını fazla kullanıyordu, bu yüzden duraklatıldı.",
    resume: "Sürdür",
    runsCode: "Kendi kodunu çalıştırır",
    fromFile: "Dosyadan, hazırlayan: {{name}}",
    fromFileNoName: "Dosyadan",
    "export": "Dosya olarak dışa aktar",
    first: {
      title: "{{name}} çalıştırılsın mı?",
      titleNoName: "Bu tema çalıştırılsın mı?",
      body: "Bu tema kendi kodunu internet ve dosya erişimi olmayan bir kutuda çalıştırır. Ajanlarınızın adlarını, durumlarını, görevlerini ve açık sorularını görebilir, uygulamadan bunları açmasını isteyebilir. Çalıştırılsın mı?",
      run: "Çalıştır",
      notNow: "Şimdi değil"
    },
    ask: {
      answerTitle: "Bu yanıt {{name}} adlı ajana gönderilsin mi?",
      answerTitleNoName: "Bu yanıt ajana gönderilsin mi?",
      declineTitle: "{{name}} adlı ajanın sorusu reddedilsin mi?",
      declineTitleNoName: "Bu soru reddedilsin mi?",
      fromTheme: "Temanız bunu göndermek istedi. Siz onaylamadan hiçbir şey gönderilmez.",
      question: "Soru",
      answer: "Yanıt",
      reason: "Neden (ajana gönderilir)",
      send: "Gönder",
      decline: "Reddet",
      cancel: "İptal"
    },
    imp: {
      title: "{{name}} temalarınıza eklendi",
      files: "Dosyalar: {{n}}, hepsi kendi klasörünün içinde.",
      body: "Kendi kodunu çalıştırdığı için uygulama ilk çalıştırmadan önce size sorar.",
      use: "Kullan"
    },
    exp: {
      note: "Dosyayı istediğiniz yolla gönderin. Hiçbir şey yüklenmez. İçe aktaran kişiye ilk çalıştırmadan önce sorulur."
    },
    del: {
      body: "Bu işlem temayı ve dosyalarını bu bilgisayardan kaldırır. Ajanlarınıza ve çalışmalarına dokunulmaz. Kullanımdaysa yerini Munder Difflin alır."
    },
    ref: {
      outTitle: "Dışa aktarılmadı",
      outNothing: "Hiçbir dosya kaydedilmedi.",
      "not-zip": "Bu dosya bir zip değil.",
      broken: "Bu dosya hasarlı ya da theme.json dosyası okunamıyor.",
      big: "Bu tema çok büyük. Bir tema en fazla 20 MB olabilir.",
      many: "Bu temada 500'den fazla dosya var.",
      bomb: "Bu zip açıldığında kendi boyutundan çok daha büyük hale geliyor, bu yüzden açılmıyor.",
      path: "Bu temadaki bir dosya kendi klasörünün dışını gösteriyor.",
      hidden: "Bu temada gizli bir dosya var.",
      link: "Bu temada başka bir dosyaya bağlantı var. Bir tema yalnızca kendi dosyalarını içerir.",
      type: "Bu temada temaların kullanamadığı bir dosya türü var.",
      "no-index": "Bu temanın en üst düzeyinde index.html yok.",
      "no-manifest": "Bu temada theme.json yok ya da okunamıyor.",
      "not-code": "Bu zip bir kod teması değil.",
      licensed: "Bu tema uygulamaya ait çizimler içeriyor. Uygulamanın çizimleri lisanslıdır ve hiçbir zaman bir tema dosyasına girmez.",
      missing: "Bu temanın dosyaları bu bilgisayarda yok.",
      "built-in": "Munder Difflin ve Star Hike uygulamayla birlikte gelir, dışa aktarılamaz."
    },
    ended: {
      notNow: "Bu tema kapalı. Yeniden sorulması için Simülasyon bölümünden tekrar seçin.",
      hung: "Bu tema yanıt vermeyi bıraktığı için durduruldu. Temayı yeniden seçene kadar Munder Difflin gösterilir.",
      crashed: "Bu tema çöktü. Temayı yeniden seçene kadar Munder Difflin gösterilir.",
      memory: "Bu tema çok fazla bellek kullandığı için durduruldu. Temayı yeniden seçene kadar Munder Difflin gösterilir.",
      cpu: "Bu tema bilgisayarınızı çok fazla kullandığı için üç kez duraklatıldı, bu yüzden durduruldu. Temayı yeniden seçene kadar Munder Difflin gösterilir.",
      load: "Bu tema yüklenemedi. Temayı yeniden seçene kadar Munder Difflin gösterilir.",
      missing: "Bu temanın dosyaları bu bilgisayarda yok. Munder Difflin yeniden gösteriliyor.",
      refused: "Bu tema başlatılamadı. Temayı yeniden seçene kadar Munder Difflin gösterilir."
    }
  },
  workbench: {
    title: "Yeni bir ofis yap",
    openLead: "Bir ajan, kendine ait bir ekranda sizinle birlikte baştan yeni bir ofis yapar. Kaydedene kadar ofisiniz değişmez.",
    home: "Ana sayfa",
    empty: "Ofisiniz yapılırken burada görünür",
    placeFirst: 'Ne yapılacağını söyleyin, örneğin "bir korsan gemisinde, haber odası olan bir ofis"',
    placeNext: "Neyin değişeceğini söyleyin",
    send: "Gönder",
    stop: "Durdur",
    conversation: "Konuşma",
    allTitle: "Tüm konuşma",
    earlier_one: "{{count}} önceki mesaj",
    earlier_other: "{{count}} önceki mesaj",
    earlierHide: "Önceki mesajları gizle",
    more: "devamı",
    less: "daha az",
    stillMaking: "Hâlâ yapılmakta olan bir ofis var. Başka birine başlamak için onu durdurun.",
    close: "Kapat",
    who: "Kim yapacak",
    recommended: "Önerilen",
    otherEffort: "Diğer çaba düzeyi",
    effort: {
      low: "Düşük",
      medium: "Orta",
      high: "Yüksek",
      xhigh: "Çok yüksek",
      max: "Maksimum"
    },
    status: {
      working: "Çalışıyor",
      more: "Devamına hazır",
      save: "Kaydetmeye hazır",
      stopped: "Durduruldu",
      ended: "Bitti"
    },
    tokens: "Şimdiye kadar <b>{{n}}</b> token",
    cacheRead: "Ayrıca önbellekten {{n}} token okundu, sayılmıyor",
    warn: "Bu çok token harcayabilir. Durdur, yapılanı korur.",
    original: "Fikrinizin ruhuna uygun, sıfırdan yapılır. Hiçbir dizinin logosunu, çizimlerini, karakterlerinin görünüşünü ya da repliklerini kopyalamaz.",
    fault: "{{part}} denetimi geçemedi.",
    save: "Kaydet",
    saveUse: "Kaydet ve kullan",
    share: "Zip olarak paylaş",
    saved: "Temalarınıza kaydedildi",
    savedUsed: "Kaydedildi, ofisiniz artık bunu kullanıyor",
    notSaved: "Kaydedilmedi: {{error}}",
    zipSaved: "{{file}} kaydedildi",
    missing: "Henüz kaydetmeye hazır değil. Eksik olanlar: {{parts}}",
    listJoin: ", ",
    part: {
      floorPlan: "Oda planı",
      tilesProps: "Karolar ve eşyalar",
      seats: "Koltuklar",
      cast: "Kadro",
      activities: "Etkinlikler",
      lines: "Replikler",
      dataShown: "Gösterilen veriler",
      look: "Görünüm",
      none: "Bir bölüm"
    },
    notSent: "Gönderilmedi: {{error}}",
    kind: {
      label: "Ne yapılacak",
      code: "Kod teması",
      own: "Ofis parçaları",
      codeHint: "Ajanınızın yazdığı, kilitli bir kutuda çalışan bir web sayfası",
      ownHint: "Munder Difflin ya da Star Hike üzerine oda planı, karolar ve koltuklardan oluşan bir tema"
    },
    lineSample: "Örnek veriler",
    lineReal: "Ofisim",
    lineSampleHint: "Önizleme uydurma ajanlar ve görevler gösteriyor. Kendi ofisinizi görmek için geçiş yapın.",
    lineRealHint: "Önizleme kendi ajanlarınızı ve görevlerinizi gösteriyor. Örnek verilere dönmek için geçiş yapın.",
    nameLabel: "Bu temaya bir ad verin",
    codeEnded: {
      hung: "Önizleme yanıt vermeyi bıraktığı için durduruldu. Ajan bir dosyayı değiştirdiğinde yeniden çalışır.",
      crashed: "Önizleme çöktü. Ajan bir dosyayı değiştirdiğinde yeniden çalışır.",
      memory: "Önizleme çok fazla bellek kullandığı için durduruldu. Ajan bir dosyayı değiştirdiğinde yeniden çalışır.",
      cpu: "Önizleme bilgisayarınızı çok fazla kullandığı için durduruldu. Ajan bir dosyayı değiştirdiğinde yeniden çalışır.",
      load: "Önizleme index.html dosyasını yükleyemedi. Ajan bir dosyayı değiştirdiğinde yeniden çalışır.",
      other: "Önizleme başlatılamadı. Ajan bir dosyayı değiştirdiğinde yeniden çalışır."
    },
    attach: {
      add: "Resim ekle",
      hint: "Ajan için resim ekleyin: png, jpg, webp, gif veya svg, her biri en çok {{mb}} MB",
      remove: "{{name}} kaldır",
      "with": "Ekler: {{names}}",
      type: "{{name}} eklenmedi: tezgah png, jpg, webp, gif veya svg resimleri alır",
      size: "{{name}} eklenmedi: bir resim en çok {{mb}} MB olabilir",
      count: "{{name}} eklenmedi: bir mesajla en çok {{n}} resim gider"
    }
  },
  restore: {
    line: "Başlatılmadı: {{names}}",
    button: "Ekibi geri yükle"
  },
  home: {
    view: {
      title: "Ana sayfa görünümü",
      lead: "Ofis yerine panoyu göster: token, sorular, etkin ajanlar ve görevler.",
      showTokens: "Token'ları üstte göster",
      showFloor: "Ofisi göster"
    },
    tk: {
      tokens: "Token",
      fastest: "En hızlı önce. Her hücre bir dakikadır.",
      today: "bugünkü token",
      todayShort: "bugün",
      h5: "5 saat",
      week: "Bu hafta",
      quiet: "Şu an sessiz:",
      burning: "Şu an harcıyor",
      aMin: "dakikada",
      rowTip: "{{name}}: şu an dakikada {{rate}} token, bugün {{today}}",
      noneBurning: "Şu an token kullanan ajan yok.",
      plan5h: "En yakın plan sınırı: {{engine}}, 5 saatlik",
      planWeek: "En yakın plan sınırı: {{engine}}, haftalık",
      notRead: "Henüz okunmadı.",
      active: "Şu an etkin",
      live: "Canlı",
      noneWorking: "Şu an çalışan ajan yok.",
      notWorking: "Çalışmıyor:",
      needsYou_one: "size ihtiyacı var",
      needsYou_other: "size ihtiyacı var",
      waiting_one: "bekliyor",
      waiting_other: "bekliyor",
      idle_one: "boşta",
      idle_other: "boşta",
      top: "Görevler",
      allTasks: "Tüm görevler",
      noTasks: "Üzerinde çalışılan görev yok.",
      asks: "Bana sor",
      noAsks: "Sizi bekleyen bir şey yok.",
      answerTo: "{{name}} için yanıtınız",
      decline: "Reddet",
      answer: "Yanıtla",
      win: {
        today: "Bugün",
        "24h": "24 sa",
        "48h": "48 sa",
        "7d": "7 gün",
        all: "Tümü"
      },
      topSub: "Yapılıyor, son dokunulan önce",
      topSubBlocked: "Yapılıyor ve Engellendi, son dokunulan önce",
      newestFirst: "En yeni önce",
      showFrom: "Gösterim aralığı",
      nowLabel: "Şimdi",
      stripLabel: "{{name}}, son 14 dakikanın her birindeki iş token sayısı, en eski önce: {{counts}}",
      cellTip_one: "{{from}} ile {{to}} arası: {{n}} token",
      cellTip_other: "{{from}} ile {{to}} arası: {{n}} token",
      noReading: "{{from}} ile {{to}} arası: ölçüm yok",
      resetsMin_one: "{{count}} dk içinde sıfırlanır",
      resetsMin_other: "{{count}} dk içinde sıfırlanır",
      resetsHours: "{{h}} sa {{m}} dk içinde sıfırlanır",
      comma: ", ",
      age: {
        now: "az önce",
        min_one: "{{count}} dk önce",
        min_other: "{{count}} dk önce",
        hour_one: "{{count}} sa önce",
        hour_other: "{{count}} sa önce",
        day_one: "{{count}} gün önce",
        day_other: "{{count}} gün önce"
      },
      sumWorking_one: "{{count}} çalışıyor",
      sumWorking_other: "{{count}} çalışıyor",
      sumWaiting_one: "{{count}} sizi bekliyor",
      sumWaiting_other: "{{count}} sizi bekliyor",
      sumTokens: "bugün {{tokens}} token",
      whichOffice: "Hangi ofis",
      allOffices: "Tüm ofisler",
      temp: "Geçici",
      theAgent: "Ajan",
      gone: "Artık yok",
      goneWords: "Bu soru değişti ya da kapandı. Hiçbir şey gönderilmedi.",
      answered: "Yanıtlandı",
      answeredWords: "{{name}} yanıtınızı aldı.",
      declined: "Reddedildi",
      declinedWords: "{{name}} bilgilendirildi, nedeniniz: “{{reason}}”",
      notSent: "Gönderilmedi. Yeniden deneyin.",
      declineNeedsReason: "Reddetmek için kutuya bir neden yazın.",
      noTasksHere_one: "Bu aralıkta dokunulan bir şey yok. Tüm zamanlar altında {{count}} tane var.",
      noTasksHere_other: "Bu aralıkta dokunulan bir şey yok. Tüm zamanlar altında {{count}} tane var.",
      noAsksHere_one: "Bu aralıkta bir şey yok. Daha eski {{count}} soru Tüm zamanlar altında.",
      noAsksHere_other: "Bu aralıkta bir şey yok. Daha eski {{count}} soru Tüm zamanlar altında.",
      axisFrom: "14 dk önce",
      axisNow: "şimdi",
      sent: "Gönderildi",
      stillHeld: "Hâlâ bekletiliyor",
      sendAnyway: "Yine de gönder",
      addKey: "Anahtar ekle",
      boxWords_one: "{{name}} için {{count}} mesaj bekliyor. {{name}} boşa çıkınca yazılır.",
      boxWords_other: "{{name}} için {{count}} mesaj bekliyor. {{name}} boşa çıkınca yazılırlar.",
      keyWords: "{{label}} için anahtar gerekiyor.",
      aConnection: "Bir bağlantı"
    },
    status: {
      asleep: "Uykuda",
      waking: "Uyanıyor",
      unreachable: "Ulaşılamıyor"
    },
    chip: {
      orchestrator: "Orkestratör"
    },
    floor: {
      settings: "Simülasyon",
      emptyTitle: "Henüz ajan yok",
      emptyBody: "Orkestratörünüzü eklediğinizde buraya gelir.",
      joining: "İş arkadaşların birazdan katılıyor",
      addAgent: "Ajan ekle",
      noDrawTitle: "Ofis bu bilgisayarda çizilemedi",
      noDrawBody: "Ajanlarınız çalışmaya devam ediyor. Şu an yaptıkları şunlar.",
      fallback: "{{name}} çizilemedi, bu yüzden Munder Difflin gösteriliyor.",
      fallbackNoName: "Temanız çizilemedi, bu yüzden Munder Difflin gösteriliyor.",
      yourTheme: "Temanız",
      fallbackOpen: "Tema ayarlarını aç",
      tagHint: "Mesaj göndermek için tıklayın",
      open: "Aç"
    },
    to: {
      label: "Alıcı",
      search: "Ajan ara",
      orchestrators: "Orkestratörler",
      agents: "Ajanlar",
      thisOffice: "Bu ofis",
      cloudOffice: "Cloud Office",
      none: "Bu adda bir ajan yok.",
      hintOrch: "{{name}} işi doğru ajana verir.",
      hintAgent: "Doğrudan {{name}} adlı ajana gider. {{orch}} bilgilendirilmez.",
      hintCloud: "Cloud Office'inize gider. Bu ofiste hiçbir şey değişmez.",
      back: "{{name}} adlı ajana dön"
    },
    cloud: {
      asleep: "Cloud Office'iniz uykuda. Bunu göndermek için uyandırın.",
      wake: "Uyandır",
      waking: "Cloud Office'iniz uyandırılıyor. Yazmaya devam edebilirsiniz."
    },
    input: {
      placeholder: "{{name}} adlı ajana mesaj yazın. Enter gönderir, yeni satır için Shift Enter.",
      steerPlaceholder: "{{name}} adlı ajanı yönlendirin. Sonraki turda ulaşır.",
      hideChat: "Sohbeti gizle",
      showChat: "Sohbeti göster",
      showChatUnread: "Sohbeti göster, yeni yanıt var",
      attach: "Dosya ekle",
      dictate: "Dikte et",
      recording: "Kaydediliyor. Durdurmak için Option tuşunu bırakın.",
      transcribing: "Döküm çıkarılıyor",
      removeFile: "Eki kaldır",
      deliversIdle: "boştayken iletilir",
      lands: "sonraki turda ulaşır",
      send: "Gönder",
      steer: "Yönlendir",
      modeLabel: "Mesajın ajana nasıl ulaşacağı"
    },
    rcpt: {
      queued: "{{name}} için sıraya alındı",
      behind: "{{name}} önceki mesajınızı alana kadar bekler",
      draft: "{{name}} adlı ajanın terminalindeki metninizi gönderene ya da silene kadar bekler",
      question: "{{name}} adlı ajanın sorusunu yanıtlayana kadar bekler",
      asleep: "Cloud Office'iniz uyanana kadar bekler",
      sendNow: "Şimdi gönder",
      remove: "Kaldır",
      sent: "{{name}} adlı ajana gönderildi",
      failed: "{{name}} adlı ajana iletilmedi",
      has: "{{name}} aldı",
      working: "{{name}} üzerinde çalışıyor",
      done: "{{name}} bu işi bitirdi",
      replied: "{{name}} yanıt verdi",
      steered: "{{name}} yönlendirildi",
      cloud: "Cloud Office'inizdeki {{name}} adlı ajana gönderildi",
      open: "{{name}} adlı ajanı aç",
      dismiss: "Kapat"
    },
    picker: {
      appearance: "Görünüm",
      moreThemes: "Daha fazla simülasyon",
      edit: "Düzenle",
      editName: "{{name}} temasını düzenle",
      create: "Kendiniz oluşturun",
      createLead: "Ne istediğinizi söyleyin, bir ajan yapsın",
      back: "Yapılmakta olan ofise dön",
      backLead: "Konuşma ve önizleme bıraktığınız gibi duruyor",
      like: "{{name}} gibi, ama "
    },
    theme: {
      title: "Simülasyon",
      forOffice: "Simülasyonlar token harcamaz.",
      close: "Kapat",
      choose: "Bir tema seçin",
      inUse: "Kullanımda",
      showing: "Gösteriliyor",
      damaged: "Çizilemedi",
      by: "Yapan: {{name}}",
      imported: "İçe aktarıldı",
      office: "Orijinal ofis",
      starhike: "Yıldız gemisinin köprüsü",
      minimal: "Token'lar, sorular ve görevler tek panoda",
      keeps: "Tüm ajanlar yerinde kalır. Adlar, hafıza ve çalışmalar aynı. Yalnızca görünüm değişti.",
      more: "{{name}} için daha fazlası",
      rename: "Yeniden adlandır",
      "delete": "Sil",
      credits: "Çizim katkıları",
      creditsLine: "Çizim katkıları: Munder Difflin çizimleri <office>{{office}}</office> tarafından. Star Hike çizimleri <star>{{star}}</star> tarafından.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "Minimal"
    },
    ask: {
      title: "Bir ajandan özelleştirmesini isteyin",
      lead: "Ajan bir kopya üzerinde çalışır. Kaydedene kadar ofisiniz değişmez.",
      who: "Ajan",
      placeholder: "Ne istediğinizi söyleyin. Örneğin: gece vardiyası, koyu mavi duvarlar, sıcak lambalar.",
      btn: "{{name}} adlı ajandan iste",
      working: "{{name}}, {{theme}} temasının bir kopyası üzerinde çalışıyor.",
      stop: "Durdur",
      ready: "{{name}} bir taslak hazırladı: {{theme}}.",
      preview: "Ofiste önizle",
      noChange: "{{name}} henüz temayı değiştirmedi. Size bir şey sorduysa Gelen kutusunda yanıtlayın.",
      failed: "{{name}} adlı ajanın taslağı denetimleri geçemedi. Ofisiniz değişmedi.",
      again: "Yeniden sor"
    },
    chipw: {
      waiting: "Bekliyor",
      working: "Çalışıyor",
      ready: "Hazır",
      failed: "Geçemedi"
    },
    share: {
      title: "Paylaş ve içe aktar",
      btn: "Zip olarak paylaş",
      "import": "Zip içe aktar",
      note: "Bir tema yalnızca görünümü taşır. Ajanlarınız, hafıza, mesajlar, oturumlar, anahtarlar ya da proje dosyaları asla içinde olmaz.",
      builtin: "{{theme}} uygulamayla birlikte gelir, herkeste vardır. Özelleştirip kaydedin, sonra kendi temanızı paylaşabilirsiniz.",
      dlgTitle: "{{theme}} temasını paylaş",
      inHead: "Zip içinde olanlar",
      "in": "Yerleşimi, renkleri ve bu tema için yapılmış görseller",
      outHead: "Zip içinde olmayanlar",
      out: "Ajanlar, hafıza, mesajlar, oturumlar, anahtarlar, gerçek kişilerin adları ve proje dosyaları",
      art: "{{base}} temasının çizimleri de dışarıda kalır. İçe aktaran kişi kendi uygulamasındaki kopyayı kullanır.",
      artOwn: "Çizimleri kendine ait, bu ofis için yapıldı. Uygulamanın çizimlerinden hiçbiri girmez.",
      save: "Zip'i kaydet",
      saved: "{{file}} kaydedildi",
      showFile: "Dosyayı göster"
    },
    btn: {
      cancel: "İptal"
    },
    prev: {
      chip: "Önizleme",
      draft: "{{name}}. Henüz hiçbir şey kaydedilmedi.",
      changes: "Değişiklik iste",
      discard: "Vazgeç",
      save: "Temayı kaydet",
      use: "Bu temayı kullan"
    },
    save: {
      title: "Bu temayı kaydet",
      name: "Ad",
      btn: "Kaydet ve kullan",
      line: "Bu bilgisayardaki temalarınıza eklenir. Ajanlarınız olduğu gibi kalır.",
      done: "{{name}}: kaydedildi"
    },
    del: {
      title: "{{name}} silinsin mi?",
      body: "Bu işlem temayı bu bilgisayardan kaldırır. Ajanlarınıza ve çalışmalarına dokunulmaz. Kullanımdaysa yerini {{base}} alır."
    },
    imp: {
      title: "{{theme}} temasını içe aktar",
      ok1: "Yalnızca veri. Betik ve web sayfası yok.",
      ok2: "Dosyalar: {{n}}, hepsi görsel ve veri, hepsi kendi klasörünün içinde.",
      ok3: "Boyut: {{size}}, sınırın altında.",
      ok4: "Yalnızca görünüm içerir. Ajan, hafıza, mesaj ya da anahtar yok.",
      base: "Uygulamanızdaki {{base}} temasını kullanır.",
      says: "Dosyasına göre {{who}} tarafından yapıldı. Uygulama bunu doğrulayamaz.",
      own: "Kendine ait bir ofis: kendi oda planı ve kendi çizimleri. İçinde uygulamanın çizimlerinden hiçbir şey yok.",
      credit: "Esin kaynağı {{idea}} olan özgün bir çalışma. Sahipleriyle birlikte yapılmadı, onlar tarafından onaylanmadı.",
      preview: "Ofiste önizle"
    },
    ref: {
      title: "İçe aktarılmadı",
      chip: "Reddedildi",
      nothing: "Ofisinize hiçbir şey eklenmedi.",
      script: "{{file}} içinde bir betik ya da web sayfası var. Temalar yalnızca veri içerir.",
      big: "{{file}} bir tema için çok büyük.",
      many: "{{file}} bir tema için çok fazla dosya içeriyor.",
      type: "{{file}} temaların kullanamadığı bir dosya türü içeriyor.",
      path: "{{file}} kendi klasörünün dışını gösteren bir dosya içeriyor.",
      svg: "{{file}} bir SVG görseli içeriyor. Temalar PNG kullanır.",
      "private": "{{file}} görünümden fazlasını içeriyor: hafıza, oturumlar ya da anahtarlar gibi.",
      newer: "{{file}} uygulamanın daha yeni bir sürümü için yapılmış. Güncelleyin, sonra yeniden deneyin.",
      broken: "{{file}} bir tema değil ya da manifest.json okunamıyor.",
      other: "Başka dosya seç",
      art: "{{file}} uygulamadan bir harita, karo seti ya da çizim içeriyor, rengi değiştirilmiş olsun ya da olmasın. Bir tema yalnızca kendisi için yapılmış resimleri içerir.",
      named: "{{name}}",
      thisFile: "Bu dosya"
    }
  },
  projects: {
    local: {
      notFound: "Bu dosya artık bu klasörde değil.",
      notListed: "Bu klasör okunamadı."
    },
    editor: {
      fellBack: "{{editor}} açılmadı, bu yüzden sistem metin düzenleyicisiyle açıldı."
    },
    menu: {
      openHint: {
        ide: "{{ide}} içinde"
      },
      cloud: {
        showCopy: {
          other: "Kopyayı klasöründe göster",
          win32: "Kopyayı Dosya Gezgini'nde göster",
          darwin: "Kopyayı Finder'da göster"
        },
        open: "Salt okunur bir kopya aç"
      },
      local: {
        open: "Aç"
      }
    },
    button: {
      tryAgain: "Yeniden dene"
    },
    file: {
      notFetched: {
        text: "Cloud Office yanıt vermedi.",
        word: "Alınamadı"
      },
      readOnly: "Salt okunur bir kopya açıldı. Buradan değiştirilemez.",
      fetching: "Alınıyor"
    },
    files: {
      truncated: "Bu klasörde bu listenin gösterdiğinden daha fazla öğe var.",
      badRequest: "Bu dosya açılamadı.",
      notFoundButton: "Klasörün şimdiki halini göster",
      notFound: "Bu dosya artık Cloud Office'te değil.",
      tooLarge: "Bu dosya 50 MB'ı aşıyor, buradan açılamayacak kadar büyük.",
      details: "Ayrıntılar",
      notListed: "Bu projenin dosyaları okunamadı.",
      folderGone: "Bu klasör artık Cloud Office'te değil.",
      notSupported: "Cloud Office'iniz proje dosyalarını listeleyemeyen eski bir sürümde."
    },
    cloud: {
      unreachableFirst: "Cloud Office'inize ulaşılamadı, bu yüzden geri gelene kadar dosyaları gösterilemez.",
      unreachable: "Cloud Office'inize ulaşılamadı. Dosyalar {{time}} itibarıyla gösteriliyor ve geri gelene kadar açılamaz."
    },
    screen: {
      showCopies: {
        other: "Kopyaları klasörde göster",
        win32: "Kopyaları Dosya Gezgini'nde göster",
        darwin: "Kopyaları Finder'da göster"
      },
      columns: {
        changed: "Değiştirilme",
        name: "Ad"
      },
      cloudPath: "Cloud Office'inizde: {{path}}",
      office: {
        here: "Yerel ofis",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "Henüz proje yok.",
      body: "Bir ajan bir klasörde çalışınca proje burada görünür. Bir ajan ekleyin ve klasörünü seçin.",
      bodyCloud: "Bu ofiste bir proje klasörü olunca proje burada görünür. Orada çalışacak bir ajan ekleyin."
    },
    officeFiles: {
      name: "Ofis dosyaları",
      hint: "Ajan oluştururken bir proje adı ekleyin, burada listelensin.",
      line: "Bu ofisteki her şey"
    },
    disk: {
      line: "{{total}} içinde {{free}} boş",
      low: "Alan az",
      lowTip: "{{min}} değerinden az ya da diskin onda birinden az boş alan var. Disk dolunca ajanlar dosya kaydedemez."
    },
    home: {
      open: "Tüm projeler ve disk alanı",
      title: "Projeler",
      refresh: "Yenile",
      disk: "Disk",
      used: "Projelerde {{size}}",
      atLeast: "en az {{size}}",
      sizeUnknown: "Boyut bilinmiyor",
      git: "Git",
      noGit: "git yok",
      own: "{{name}} adlı ajanın kendi klasörü",
      ownName: "{{name}} adlı ajanın klasörü",
      ownNameUnknown: "Bir ajanın klasörü",
      noAgent: "Şu an burada çalışan ajan yok",
      asleep: "{{office}} uykuda. Projelerini ve diskini görmek için uyandırın.",
      older: "{{office}} güncellenince boyutlar görünür. Projeleri aşağıda listelenmiştir.",
      empty: "Henüz proje yok. Bir ajan ekleyin ve ona bir proje adı verin.",
      unread: "Disk şu an okunamadı."
    },
    title: "Projeler"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "Kendi ChatGPT planınızla",
        claude: "Kendi Claude planınızla",
        antigravity: "Kendi Google hesabınızla",
        grok: "Kendi Grok planınızla",
        opencode: "Orada kullandığınız sağlayıcıyla"
      }
    },
    runsOn: "Çalıştığı yer",
    title: {
      cloud: "Cloud Office'inize ajan ekleyin",
      local: "Yerel ofisinize ajan ekleyin"
    }
  },
  support: {
    copied: "{{address}} kopyalandı.",
    notCopied: "Kopyalanamadı. Adres şu: {{address}}.",
    button: "Bize e-posta gönder",
    emailUs: "Bize e-posta gönderin.",
    ifSame: "Aynı şeyi söylüyorsa bize e-posta gönderin.",
    ifNotHave: "Sizde yoksa bize e-posta gönderin.",
    turnBackOn: "Yeniden açmak için bize e-posta gönderin.",
    toDelete: "Silinmesi için bize e-posta gönderin."
  },
  tokenLimit: {
    title: "Token sınırları",
    hint: "Hem ofisin tamamı hem de her ajan için bir dönem ve bir üst sınır seçin. Bir ajanın çalışmasının gönderdiği ve aldığı token sayılır; modelin önbellekten yeniden okuduğu bağlam sayılmaz. Bir sınır aşıldığında, açıksa devre kesici devreye girer: ajanın kendi sınırında o ajan için, ofis sınırında en çok kullanan ajan için. Dönem yeniden başlayınca temizlenir. Boş bırakmak sınır yok demektir.",
    office: "Tüm ofis",
    officeName: "tüm ofis",
    agentLabel: "Token sınırı",
    agentHint: "Bu ajanın dönem içinde kullanabileceği token. Aşılırsa devre kesici devreye girer. Boş bırakmak sınır yok demektir.",
    period: {
      "5h": "5 saatte bir",
      day: "Günlük",
      week: "Haftalık",
      month: "Aylık"
    },
    span: {
      "5h": "son 5 saatte",
      day: "bugün",
      week: "bu hafta",
      month: "bu ay"
    },
    usedOf: "{{span}} {{used}} / {{cap}} kullanıldı",
    usedNoLimit: "{{span}} {{used}} kullanıldı, sınır yok",
    resets: "Yeniden başlar: {{when}}",
    noLimit: "Sınır yok",
    badCap: "Bir token sayısı yazın ya da sınır olmaması için boş bırakın.",
    periodFor: "{{name}} için token sınırı dönemi",
    capFor: "{{name}} için token sınırı"
  },
  agents: {
    last: "son",
    now: "şimdi",
    orchestrator: "orkestratör",
    stat: {
      agents: "Ajanlar",
      live: "{{live}} canlı",
      breaker: "Devre kesici",
      budget: "Bugünkü bütçe",
      messagesToday: "bugünkü mesaj",
      noCap: "üst sınır yok",
      ofCap: "{{cap}} içinden",
      questions: "soru",
      routed: "Bugün yönlendirilen",
      taskLine: "yapılıyor · {{blocked}} engellendi · {{todo}} yapılacak",
      tasks: "Görevler",
      waiting: "Sizi bekliyor"
    },
    summary: "{{count}} ajan · {{live}} canlı",
    attach: "Dosya ekle",
    attachAny: "Dosya ya da klasör ekle",
    attachFolder: "Klasör ekle",
    attachNotSent: "Hiçbir şey gönderilmedi. Ekli dosyalar ofise ulaşmadı ({{why}}). Mesajınız hâlâ burada.",
    attachWhy: {
      tooMany_one: "1 dosya, bir mesaj en fazla {{max}} dosya alır",
      tooMany_other: "{{count}} dosya, bir mesaj en fazla {{max}} dosya alır",
      unreachable: "ofis yanıt vermedi",
      gone: "{{file}} artık orada değil",
      folder: "{{file}} bir klasör ve klasörler bir ofise gönderilemez",
      notFile: "{{file}} sıradan bir dosya değil",
      tooBig: "{{file}} {{max}} MB'tan büyük"
    },
    budgetLine: "bütçe {{spend}} / {{cap}}",
    level: {
      constrained: "kısıtlı",
      healthy: "sağlıklı",
      steering: "yönlendiriliyor",
      stopped: "durduruldu"
    },
    prompt: "{{name}} adlı ajana bir şey söyleyin. Enter gönderir, ⌘↵ ekranını açar.",
    send: "Gönder",
    agentCount_one: "1 ajan",
    agentCount_other: "{{count}} ajan",
    tempCount_one: "1 geçici ajan",
    tempCount_other: "{{count}} geçici ajan",
    search: "Ajan ara",
    godFailed: "Başlamadı",
    godStarting: "Başlıyor",
    godFailedHint: "Orkestratör başlamadı. Ayarlar bölümünde motoru kontrol edin.",
    godStartingHint: "{{name}} başlıyor. İlk güncelleme birazdan gelir.",
    doingBlocked: "yapılıyor · {{blocked}} engellendi",
    question: "soru",
    openTasks: "Görevleri aç",
    openAsks: "Soruları Gelen kutusunda aç",
    fresh: "Yeni, henüz etkinlik yok.",
    freshHint: "İlk görevi orkestratör dağıtır ya da ona doğrudan istem gönderin.",
    context: "bağlam",
    tokensTitle: "Bu oturumdaki token",
    promptBtn: "İstem",
    promptTitle: "{{name}} adlı ajanı yazma alanı hazır şekilde aç",
    ctxOf: "bağlam {{cap}} içinde %{{pct}}",
    addTicket: "Talep ekle",
    addTicketTitle: "{{name}} adlı ajana bir iş verin",
    terminalTail: "Terminal",
    newTicketTitle: "{{name}} için yeni talep",
    ticketTitleLabel: "Başlık",
    ticketTitlePlaceholder: "Yapılması gereken, tek satırda",
    ticketDetailLabel: "Ayrıntı",
    ticketDetailHint: "İsteğe bağlı. Ajanın kendi başına çıkaramayacağı her şey.",
    ticketDetailPlaceholder: "Bağlam, kısıtlar, bitmiş hali nasıl olacak",
    ticketWhat: "Bu işlem görev panosuna bir kart yazar, kartı {{name}} adlı ajana atar ve {{name}} için bununla ilgili bir mesaj gönderir. Kart yazılamazsa hiçbir şey gönderilmez.",
    ticketCreate: "Oluştur ve gönder",
    ticketMade: "Kart oluşturuldu ve {{name}} adlı ajana gönderildi",
    ticketFailed: "Kart yazılamadı. Hiçbir şey gönderilmedi.",
    ticketBrief: "Yeni kart {{id}} size atandı: {{title}}",
    ticketBriefEnd: "Kart görev panosunda. İş bitince durumunu tamamlandı (done) yapın ve sonucunu yazın.",
    cliDefault: "CLI varsayılanı",
    contextTitle: "Bağlam penceresi %{{pct}} dolu",
    crashed: "Bu ajan çöktü.",
    stopped: "Bu ajan durdu.",
    neverStarted: "Burada hiç başlatılmadı. Cloud Office'inizden geldi.",
    finished: "Görevini bitirdi.",
    crashedFailed: "{{name}} yeniden başlatılamadı: {{error}}",
    noteAdd: "Not ekle",
    noteEdit: "Notu düzenle",
    notePlaceholder: "Kendime not"
  },
  live: "canlı",
  tour: {
    back: "Geri",
    next: "İleri",
    done: "Bitti",
    position: "{{n}} / {{total}}",
    newsTitle: "{{version}} sürümündeki yenilikler",
    fullNotes: "Sürüm notlarının tamamını oku",
    v2: {
      skipStep: "Bu adımı atla",
      skipAll: "Tümünü atla",
      start: "Turu başlat",
      putInBox: "Kutuya koy",
      copy: "Kopyala",
      copied: "Kopyalandı",
      welcome: {
        title: "Munder Difflin’e hoş geldin",
        body: "Munder Difflin, bilgisayarında yapay zekâ ajanlarından oluşan bir ofis çalıştırır. Onlara işi sade sözlerle verirsin; planlar, yapar ve sana bildirirler. Claude Code, Codex, Gemini CLI, Cursor, Copilot ve daha fazlasıyla, zaten sahip olduğun aboneliklerle çalışır. Sen okurken iş arkadaşların katılıyor."
      },
      mode: {
        title: "Pro ile başlıyorsun",
        body: "Pro ofisin tamamıdır ve herkes buradan başlar. Her ay bir token sınırına kadar ücretsizdir; ne kadar kaldığını «Profil» gösterir. Piksel ofis Classic, bu anahtarla bir tık uzakta.",
        bodyPaid: "Pro ofisin tamamıdır ve herkes buradan başlar. Lisansında aylık sınır yok. Piksel ofis Classic, bu anahtarla bir tık uzakta."
      },
      home: {
        title: "«Ana sayfa» senin ofisin",
        body: "Burada her ajan kendi masasında oturur, altında da herhangi birine mesaj yazmak için tek bir kutu vardır. Sayıları mı görmek istersin? {{minimal}} teması masaların yerine kimin çalıştığını, tokenları, soruları ve görevleri gösterir."
      },
      work: {
        title: "Görevler, Gelen kutusu ve Otomasyonlar",
        body: "«Görevler», ajanlarının üzerinde çalıştığı kartları tutar. «Gelen kutusu»nda mesajları ve seni bekleyen sorular, yani «Bana sor» vardır. «Otomasyonlar» işi bir programa göre ya da bir webhook çağırdığında çalıştırır."
      },
      agents: {
        title: "Ajanların",
        body: "«Ana ofis», bu bilgisayardaki ajanları {{godName}} başta olmak üzere listeler. {{godName}} senin orkestratörün: işi dağıtır, ajanlar da her iş için kısa ömürlü yardımcılar olan geçici ajanları başlatır. «Ajan ekle» sıfırdan ya da bir şablondan elle bir ajan oluşturur. Şu an buna ihtiyacın yok: ilk ajanlarını {{godName}} kurabilir."
      },
      prompt: {
        title: "İstemi {{godName}} adlı orkestratöre gönder",
        body: "Bu istem cevaplarından oluşturuldu. {{godName}} ajanları ekler, her birine kurallarını verir, kurulum için geçici ajanlar başlatır, günlük özeti oluşturur ve bunu sana «Bana sor»da sorar. Kutuya koy, oku, sonra «Gönder»e bas.",
        head: "Benim için küçük bir ofis kur: ajan şablonlarımızdan en fazla 3 ajan ve bir günlük özet.",
        work: "İşim: {{work}}.",
        line: "Kendi sözlerimle: {{line}}",
        agents: "1. Ajanlar. Bunları kalıcı ajan olarak ekle, her biri için bir işe alım isteğiyle, senin çalıştığın motorda. Her adı ve rolü agent-templates.json dosyasından kelimesi kelimesine al, hedefi ve yetenekleri buradakilerden kullan. Başka ajan ekleme.",
        agentsChoose: "1. Ajanlar. agent-templates.json dosyasından işime uyan en fazla 3 ajan şablonu seç ve bunları kalıcı ajan olarak ekle, her biri için bir işe alım isteğiyle, senin çalıştığın motorda. Her adı ve rolü kelimesi kelimesine al, her birine işim için tek satırlık bir hedef yaz. Başka ajan ekleme.",
        agent: "- {{name}} (şablon {{id}}). Hedef: {{goal}}",
        goodAt: "İyi olduğu işler: {{list}}.",
        mcp: "MCP sunucuları: {{list}}.",
        skills: "Beceriler: {{list}}.",
        connections: "Kullandığı bağlantılar: {{list}}.",
        waits: "Bir istek ilerlemiyorsa «Kendi başına kalıcı ajan ekleyebilir» kapalıdır. «Yapılandırma» sekmende bunu açmamı benden iste ve onları başka bir yolla ekleme.",
        rules: "2. Kurallar. Her yeni ajana, bunu memory.md dosyasındaki Rules başlığı altında tutmasını isteyen bir mesaj gönder: «Önce taslak hazırla. Bu bilgisayardan bir şey çıkmadan önce bana sor: gönderme, paylaşım, ödeme ya da silme.»",
        setup: "3. Kurulum. Kurulumları ve diğer hazırlıkları geçici ajanlara ver ve bunlar için beni bekleme. Uygulamanın onayıma bıraktığı şeyler, örneğin anahtar isteyen bir sunucu, bana kalır: bunları 5. maddede listele ve başka bir yolla kurma.",
        summary: "4. Özet. Sana yönelik, her gün benim saatimle {{time}} çalışan bir otomasyon oluştur. Her çalışmada bana ofisimin kısa bir özetini yaz: son çalışmadan beri ajanlarımın bitirdikleri ve beni bekleyenler. {{deliver}}",
        time8: "sabah 8:00’de",
        time18: "akşam 18:00’de",
        mail: "Özeti Gmail hesabımdan e-postayla şu adrese gönder: {{email}}.",
        mailNo: "Özeti Gmail hesabımdan bana e-postayla gönder. Adresim henüz sende yok, o yüzden 5. maddede bana sor.",
        fallback: "Önce hangi bağlantıları kullanabildiğine bak. Gmail bağlı değilse, bana ulaşan başka bir bağlantı kullan, örneğin Slack. Hiçbiri yoksa her özeti kendi konuşmanda tut, ben de buradan okuyayım, ve 5. maddede Gmail’i «Entegrasyonlar» altında nasıl bağlayacağımı söyle.",
        inApp: "Her özeti kendi konuşmanda tut, ben de buradan okuyayım. E-postayla gönderme.",
        ask: "5. Bana sor. Kurulum bitince bana insana yönelik bir soru sor, böylece «Bana sor» kutuma düşsün: hangi ajanları eklediğin ve her birinin ne yapacağı, beni neyin beklediği (bağlantılar, anahtarlar, onaylar), özetin ne zaman ve nereye geleceği.",
        undo: "Bitiremezsen yaptıklarını geri al: otomasyonu ve hâlâ bekleyen her isteği kaldır ve nedenini söyle. Eklenen bir ajanı kaldıramazsın, o yüzden her birinin adını söyle, ben de ayrıntılarından arşivlerim.",
        waitBody: "{{godName}} hâlâ katılıyor. Geldiğinde bu adım kendiliğinden devam eder, ya da atla; «Yardım» içindeki «Turu yeniden izle» onu geri getirir."
      },
      running: {
        title: "{{godName}} kurulumu yapıyor",
        body: "{{godName}} ekledikçe yeni ajanların burada görünür ve her ekleme «Gelen kutusu»nda listelenir. Bitince {{godName}} bunu sana «Bana sor»da sorar. Devam et; o çalışmayı sürdürür."
      },
      views: {
        title: "Bu ajanla ilgili her şey",
        body: "«Gelen kutusu»nda mesajları ve sana soruları vardır. «Görevler»de kartları vardır, «Terminal» onu canlı çalışırken gösterir, «Geçmiş» de daha önce yaptıklarını saklar.",
        godBody: "Bu, {{godName}} ekranı. «Terminal» onu canlı çalışırken gösterir, «Mesajlar»da ajanların arasında geçenler vardır, «Pano» da tuttuğu plandır.",
        plainBody: "Her ajanın kendi ekranı vardır: mesajlarını, kartlarını ve canlı çalışmasını görmek için kenar çubuğundan aç."
      },
      ide: {
        title: "IDE",
        body: "IDE, bu ajanın çalıştığı klasörü uygulamanın içinde açar; böylece yaptığını okuyup değiştirebilirsin. {{chord}} onu her yerden açar.",
        godBody: "IDE, çalışma alanını uygulamanın içinde açar; böylece ajanlarının yaptığını okuyup değiştirebilirsin. {{chord}} onu her yerden açar.",
        plainBody: "IDE, çalışma alanını uygulamanın içinde açar; böylece ajanlarının yaptığını okuyup değiştirebilirsin. {{chord}} onu her yerden açar."
      },
      talk: {
        title: "{{godName}} ile konuş",
        body: "Talk, orkestratörünle sesli bir sohbettir. OpenAI API anahtarını kullanır ve anahtar bu bilgisayarda kalır. Her mesaj kutusunda dikte için bir mikrofon da vardır.",
        plainBody: "{{godName}} hazır olduğunda, ekranındaki Talk ile onunla konuşabilirsin. OpenAI API anahtarını kullanır ve anahtar bu bilgisayarda kalır."
      },
      settings: {
        title: "Kullanacağın ayarlar",
        body: "«Genel»de dilin ve bildirimlerin, «Ajanlar ve modeller»de varsayılan model, «Özerklik ve bütçeler»de de ajanların sormadan hareket edip etmeyeceği vardır. Anahtarlar ve bağlantılar, Gmail dahil, «Entegrasyonlar» altındadır."
      },
      limits: {
        title: "Kullanım sınırların",
        body: "Munder Difflin satırı ücretsiz Pro ayındır: tüm ajanlarının bu ay kullandığı tokenlar (girdi, çıktı, önbelleğe yazma ve önbellekten okuma), ayın sınırına göre, ve sıfırlanacağı gün. %80 olunca kehribar, sınırda kırmızı olur; orada «PRO'yu al» sınırı kaldırır. Altındaki satırlar her motorun sağlayıcısının bildirdiği kendi sınırları ve her birinin sıfırlanma zamanıdır.",
        paidBody: "Her motorun sağlayıcısının bildirdiği kendi kullanım sınırları ve her birinin sıfırlanma zamanı. Lisansında Munder Difflin aylık sınırı yok, bu yüzden burada ücretsiz ay satırı bulunmaz."
      },
      customise: {
        title: "Ofisini özelleştir",
        body: "Ofisinin görünümünü seç: {{minimal}}, Munder Difflin, Star Hike ya da kaydettiğin bir tema. Ya da «Kendiniz oluşturun»a bas ve ne istediğini söyle; bir ajan onu seninle birlikte yapar ve sen kaydedene kadar hiçbir şey değişmez. Bu turu istediğin zaman «Yardım»dan yeniden izleyebilirsin.",
        plainBody: "Ofisinin görünümünü seç: {{minimal}}, Munder Difflin, Star Hike ya da kaydettiğin bir tema. Bir ajan hazır olduğunda, buradaki «Kendiniz oluşturun» ile biri seninle yeni bir ofis yapar. Bu turu istediğin zaman «Yardım»dan yeniden izleyebilirsin."
      },
      capabilities: {
        title: "Yetenekler",
        body: "«Yetenekler», ajanlarının erişebildiği şeylerdir: MCP sunucuları, beceriler, eklentiler ve araçlar. «Pazar yeri» her sürümde kontrol ettiğimiz bir katalogdur, «Yüklü» ise bu bilgisayarda olanlardır. Her ajan kendininkileri «Ayrıntıları göster» altında gösterir."
      },
      templates: {
        title: "Ajan şablonları",
        body: "Şablon hazır bir ajandır: bir rol, bir hedef, uyduğu kurallar ve ihtiyaç duyduğu yetenekler. Burada bir şablondan ajan oluştur ya da birazdan {{godName}} senin için seçip eklesin."
      },
      about: {
        title: "Ne üzerinde çalışıyorsun?",
        body: "Birkaç dokunuşla {{godName}} sana uyan küçük bir ofis kurar. Cevapların yalnızca bir sonraki adımda okuyup göndereceğin istemi doldurur; bize hiçbir şey gönderilmez.",
        q: "Çoğunlukla ne üzerinde çalışıyorsun?",
        line: "Eklemek istediğin bir şey var mı? İsteğe bağlı",
        linePlaceholder: "Tek satır, örneğin: Shopify’da bir çay dükkânı, iki kişiyiz"
      },
      kind: {
        software: "Yazılım",
        marketing: "Pazarlama ve içerik",
        sales: "Satış ve müşteriler",
        company: "Şirket yönetmek",
        store: "Bir çevrim içi mağaza",
        research: "Araştırma ve veri",
        other: "Başka bir şey"
      },
      team: {
        title: "İlk ajanlarını seç",
        body: "{{godName}} bunları ajan şablonlarından ekler, her birine şablonunun belirttiği yetenekleri verir ve senin için bir günlük özet kurar.",
        q: "En fazla 3 ajan",
        picked: "{{n}} / 3",
        hint: "Her biri «Yetenekler» içindeki bir ajan şablonudur. Hiçbirini seçmezsen {{godName}} seçer.",
        summary: "Günlük özet",
        byEmail: "E-postayla",
        inApp: "Burada, uygulamada",
        at: "Her gün saat",
        to: "Alıcı: {{email}}, giriş yaptığın adres.",
        emailPlaceholder: "E-postan, isteğe bağlı",
        lasting: "{{godName}} bu ajanları kendi başına ekleyebilir",
        lastingHint: "İstemi göndermek «Kendi başına kalıcı ajan ekleyebilir» ayarını açar. Bunu istediğin zaman {{godName}} adlı orkestratörün «Yapılandırma» bölümünden kapatabilirsin.",
        choose: "Seçimi {{godName}} yapsın"
      },
      waiting: "{{godName}} bekleniyor",
      lastingOn: "{{godName}} artık kendi başına ajan ekleyebilir. Bunu kendi «Yapılandırma» bölümünden kapat.",
      rules: {
        title: "Kuralları",
        body: "«Rol», bu ajanın neden sorumlu olduğunu ve önce sana neyi sorması gerektiğini söyler; «Hedef», işin bitmiş halini söyler. İkisi de sen yazarken kaydedilir. Her zaman geçerli bir kural için ona «Bunu kural yap: …» de; o da bunu hafızasında tutar ve oradan hiç çıkarılmaz.",
        godBody: "Bunlar {{godName}} adlı orkestratörün kuralları: kendi başına geçici ajan başlatıp ajan ekleyip ekleyemeyeceği. Her ajanın kendi kuralları, «Ayrıntıları göster» içindeki rolüdür. Her zaman geçerli bir kural için herhangi bir ajana «Bunu kural yap: …» de.",
        plainBody: "Her ajanın «Ayrıntıları göster» bölümünde rolü vardır: neden sorumlu olduğu ve önce sana neyi sorması gerektiği. Her zaman geçerli bir kural için bir ajana «Bunu kural yap: …» de; o da bunu hafızasında tutar."
      },
      turnOff: "Kapat"
    },
    news: {
      v058: {
        c1: {
          title: "Önce ofisiniz açılır",
          body: "Her ajanı masasında görürsünüz, alttaki tek bir kutudan herhangi birine mesaj gönderebilirsiniz."
        },
        c2: {
          title: "Ya da Minimal kalın",
          body: "Minimal artık temalardan biri. Her ajanın ne üzerinde çalıştığını ve ne harcadığını dakika dakika gösterir.",
          bodyPlain: "Minimal, üst çubukta sınırlarınızın sağındaki Tema düğmesinde; her ajanın işini ve token kullanımını dakika dakika gösterir."
        },
        c3: {
          title: "Bulutta bir ofis",
          body: "Bir Cloud Office açtığınızda, bilgisayarınız kapalıyken de ajanları çalışmaya devam eder."
        },
        c4: {
          title: "Ofisi kendinize göre yapın",
          body: "Bir ajandan ofis teması isteyin. Tema kendi kodunu internete kapalı bir kutuda çalıştırır ve onu bir dosya olarak dışa aktarabilirsiniz."
        },
        c5: {
          title: "Sınıra ulaşmadan sınırlarınızı görün",
          body: "Her motorun kullanımı üst çubukta yer alır, tıklayınca sıfırlanma zamanları görünür."
        }
      }
    }
  },
  help: {
    title: "Yardım",
    replay: "Turu yeniden izle"
  },
  menu: {
    settings: "Ayarlar",
    theme: "Tema",
    updates: "Sürüm ve güncellemeler",
    profile: "Profil",
    billing: "Abonelik ve faturalandırma",
    license: "Lisans anahtarı",
    signOut: "Çıkış yap",
    signOutConfirm: "Çıkış yapmak için yeniden basın",
    switchToTeams: "Teams'e geç",
    leaveTeam: "Bunun yerine tek başıma kur",
    leaveTeamHasMates: "Bu ekipte {{count}} kişi daha var. Ajanlarınız onların ajanlarıyla yazışmalar yürütüyor, tek başınıza ayrılırsanız bu yazışmalar onların tarafında kesilir. Önce diğerlerini ekipten çıkarın ya da yöneticinizden isteyin.",
    leaveTeamUnreachable: "Ekipte başka kimin olduğunu denetleyemedik, bu yüzden hiçbir şey değiştirilmedi. Bu bilgisayar ayrılmadan önce bu denetimin başarılı olması gerekir. Yeniden bağlanıp tekrar deneyin.",
    archived: "Arşivlenmiş ajanlar",
    archivedReopen: "Yeniden aç",
    archivedReopening: "Yeniden açılıyor…",
    archivedForget: "Unut",
    archivedForgetConfirm: "Yeniden basın",
    archivedForgetTitle: "Bu ajanı listeden çıkarır. Notları ve dalı diskte kalır.",
    confirm: "Bu bilgisayarı onayla",
    integrations: "Entegrasyonlar",
    cloudSettings: "Cloud Office ayarları"
  },
  nav: {
    home: "Ana sayfa",
    agents: "Ajanlar",
    automations: "Otomasyonlar",
    capabilities: "Yetenekler",
    inbox: "Gelen kutusu",
    memory: "Hafıza",
    tasks: "Görevler",
    temps: "Geçici ajanlar",
    advance: "Advance"
  },
  online: "çevrimiçi",
  running: "çalışıyor",
  section: {
    folded_other: "{{office}}, {{count}} ajan",
    folded_one: "{{office}}, 1 ajan",
    cloudOffice: "Cloud Office",
    agents: "Ajanlar",
    team: "Ekip"
  },
  solo: "Tek kişi · bu bilgisayar",
  you: "Siz",
  agent: {
    budget: "Bütçe",
    capabilities: "Yetenekler",
    capabilitiesNote: "Bu ajanın hangi MCP sunucularını ve bağlantılarını kullanacağı. Yetenekler bölümünden değiştirin.",
    context: "Bağlam",
    directory: "Dizin",
    editEngine: "Motoru düzenle",
    engine: "Motor",
    engineNote: "Sağlayıcı ve model, ajan bir sonraki başlatıldığında geçerli olur.",
    goal: "Hedef",
    goalHint: "Bitmiş hali, tek satırda",
    hideDetails: "Ayrıntıları gizle",
    identity: "Kimlik",
    manage: "Yönet",
    model: "Model",
    name: "Ad",
    noMcp: "MCP sunucusu ya da bağlantı yok.",
    noSession: "Henüz canlı oturum yok",
    noWorktree: "yok",
    now: "Şimdi",
    project: "Proje",
    provider: "Sağlayıcı",
    role: "Rol",
    save: "Kaydet",
    saveFailed: "Kaydedilemedi",
    saved: "Kaydedildi",
    session: "Oturum",
    set: "Ayarla",
    showDetails: "Ayrıntıları göster",
    spend: "Harcama",
    tokens: "Token",
    workspace: "Çalışma alanı",
    worktree: "Çalışma ağacı",
    roleBundle: "Rol paketi",
    askWaitingOne: "Sizi bekleyen 1 soru var. Gelen kutusunda açın.",
    askWaitingMany: "Sizi bekleyen {{count}} soru var. Gelen kutusunda açın.",
    askWaitingMineOne: "{{name}} yanıtınızı bekliyor. Gelen kutusunda açın.",
    askWaitingMineMany: "{{name}} sizden {{count}} yanıt bekliyor. Gelen kutusunda açın.",
    commandHint: "Bu ajanın çalıştırdığı satırın tam hali. Düzenleyin ve bununla başlatmak için Yeniden başlat'a basın.",
    restartToApply: "Bu satırla başlatmak için yeniden başlatın.",
    officeCommandProgram: "Bir Cloud Office {{engine}} motorunu kendi programıyla başlatır. Satıra {{program}} ile başlayın.",
    officeCommandWords: "Bir Cloud Office için çok fazla kelime: program ve modelden sonra en fazla {{words}}, her biri en fazla {{chars}} karakter.",
    officeCommandOlder: "Bu ajanın başladığı satır. Bu ofis, düzenlenmiş bir satırı bir sonraki güncellemesinden sonra kabul eder."
  },
  tasks: {
    sub: "{{doing}} sürüyor · {{blocked}} engellendi",
    filter: {
      all: "Tümü",
      asks: "Bana soranlar",
      unassigned: "Atanmamış",
      archived: "Arşivlenmiş"
    },
    search: "Görev ara",
    view: {
      label: "Görev görünümü",
      board: "Pano",
      list: "Liste",
      cards: "Kartlar"
    },
    "new": "Yeni görev",
    loading: "Kayıt defteri okunuyor…",
    empty: "Henüz görev yok. Yeni işler orkestratör üzerinden gelir.",
    nothingMatches: "Eşleşen yok",
    nothingHere: "Burada bir şey yok",
    nothingInWindow: "Bu aralıkta bir şey yok",
    window: {
      label: "Tarih aralığı",
      today: "Bugün",
      week: "Bu hafta",
      month: "Bu ay",
      all: "Tüm zamanlar"
    },
    status: {
      todo: "Yapılacak",
      doing: "Yapılıyor",
      blocked: "Engellendi",
      done: "Bitti"
    },
    col: {
      id: "ID",
      title: "Başlık",
      status: "Durum",
      assignee: "Atanan",
      priority: "Öncelik",
      created: "Oluşturulma",
      archived: "Arşivlenme"
    },
    asksYou: "size soruyor",
    unassigned: "atanmamış",
    after: "{{count}} sonrasında",
    priority: "Öncelik {{level}} / 5",
    archivedSub: "{{count}} arşivlenmiş",
    archiveEmpty: "Henüz arşivlenmiş bir şey yok. Eski kartlar buraya kendiliğinden taşınır.",
    archivedOn: "Arşivlendi: {{when}}",
    archiveReason: {
      done: "bitti",
      stale: "dokunulmadı"
    },
    stale: "Eskimiş",
    staleTitle: "{{count}} gündür dokunulmadı",
    askOpenDays: "{{count}} gün önce soruldu, hâlâ açık",
    moved: "Taşındı",
    dragHint: "Bu kartı başka bir sütuna sürükleyin ya da kart odaktayken sol veya sağ ok tuşuna basın.",
    staged: {
      region: "Gönderilmeyi bekleyen pano değişiklikleri",
      one: "Bir kart taşındı",
      many: "{{count}} kart taşındı",
      hint: "Ekibiniz için henüz hiçbir şey değişmedi. Gönderdiğinizde değişikliği {{god}} yapar.",
      noGod: "Çalışan orkestratör yok, bu yüzden değişikliği yapacak kimse yok.",
      send: "Gönder: {{god}}",
      sendNoGod: "Gönder",
      discard: "Yerlerine koy",
      undo: "Geri al",
      sent: "Gönderildi: {{god}}. Değişiklik gerçekleşince pano güncellenir."
    },
    unstage: "Bu taşımayı kaldır"
  },
  sheet: {
    failed: "Bu işlem gerçekleşmedi. Yeniden deneyin.",
    close: "Kapat (Esc)",
    description: "Açıklama",
    noDescription: "Açıklama yok. Orkestratör görevi dağıtırken bir açıklama yazar.",
    asksYou: "Size soruyor",
    askedYou: "Size sordu",
    answerPlaceholder: "Yanıtınız. Kısa olması sorun değil.",
    answer: "Yanıtla",
    dismiss: "Yok say",
    earlierAsks: "Önceki sorular",
    dismissedAsk: "Yanıtlanmadan yok sayıldı",
    waitsOn: "Bekledikleri",
    unblocks: "Engelini kaldırdıkları",
    history: "Geçmiş",
    event: {
      created: "Oluşturuldu",
      asked: "Size bir soru sordu",
      answered: "Yanıtladınız",
      dismissed: "Soruyu kapattınız"
    },
    assignee: "Atanan",
    assignVia: "{{name}} aracılığıyla ata",
    priority: "Öncelik",
    created: "Oluşturuldu",
    moveTo: "Taşı",
    askGod: "{{name}} adlı ajana sor",
    open: "{{name}} adlı ajanı aç",
    "delete": "Sil",
    deleteConfirm: "Silmek için yeniden tıklayın",
    done: "Tamam",
    titleAdd: "Ajan ekle",
    titleEdit: "Düzenle: {{name}}",
    subAdd: "Siz ekleyene kadar hiçbir şey başlamaz.",
    subEdit: "Değişiklikler Tamam'a basınca kaydedilir.",
    identity: "Kimlik",
    name: "Ad",
    namePlaceholder: "Jim",
    color: "Renk",
    swatch: {
      coral: "Mercan",
      mint: "Nane",
      sky: "Gök",
      lemon: "Limon",
      lilac: "Leylak",
      peach: "Şeftali"
    },
    character: "Karakter",
    briefing: "Brifing",
    role: "Rol: bu ajanın sorumlu olduğu alan",
    rolePlaceholder: "Arka uç. Relay rotaları, kayıt, veritabanı şemaları.",
    goal: "Hedef: bitmiş hâli tek satırda",
    goalPlaceholder: "/me rotası altı testi de geçerek yayınlanır",
    workspace: "Çalışma alanı",
    folder: "Klasör",
    folderPlaceholder: "~/Projects/…",
    project: "Proje",
    projectPlaceholder: "Kendine ait bir klasör için boş bırakın",
    projectHint: "{{office}} içindeki bir proje. Yeni bir ad orada yeni bir proje oluşturur; mevcut bir ad o projeyi kullanır.",
    browse: "Göz at…",
    rememberFolder: "Bu klasörü hatırla",
    forgetFolder: "{{name}} klasörünü unut. Klasörün kendisine dokunulmaz.",
    folderFromSession: "Oturumdan alınan klasör: {{path}}",
    isolation: "Yalıtım",
    isolationWorktree: "Kendi dalı ve çalışma ağacı (önerilen)",
    isolationDirect: "Doğrudan klasörde çalış",
    isolationOn: "Kendi dalı ve çalışma ağacı",
    isolationOff: "Doğrudan klasörde",
    isolationLocked: "Bir oturuma devam edildiğinde doğrudan klasörün içinde çalışılır.",
    resume: "Önceki bir oturuma devam et",
    resumePlaceholder: "Kaldığı yerden devam etmek için bir oturum kimliği yapıştırın",
    resumeNote: "Oturum yukarıdaki klasörde devam eder.",
    workspaceFixed: "Ajan eklenirken ayarlandı.",
    worktree: "Çalışma ağacı",
    engine: "Motor",
    provider: "Sağlayıcı",
    model: "Model",
    modelFromFile: "{{model}} (dosyadan)",
    modelCurrent: "{{model}} (geçerli)",
    ossLocal: "{{label}}, yerel, {{ram}}",
    ossKey: "{{label}}, kendi anahtarınız",
    byokNote: "Bu motorun anahtarları ve yerel uç noktaları Ayarlar, Yapay zekâ motorları bölümündedir.",
    openModels: "Açık modellerde çalıştır",
    macMini: "Mac Mini üzerinde kur",
    command: "Komut",
    commandHint: "Komut satırının tamamı, yazacağınız şekliyle.",
    editCommand: "Komutu düzenle",
    useResolved: "Çözümlenen komutu kullan",
    engineNextStart: "Motor değişiklikleri bir sonraki başlatmada uygulanır.",
    newAgent: "Yeni ajan",
    rolePreview: "Rol burada görünür",
    previewHint: "Boşta görünür, ilk görevine hazırdır.",
    whatNext: "Sonra ne olur",
    nextDispatch: "{{name}} ona görev dağıtabilir",
    nextDispatchOffice: "Bu ofisin orkestratörü ona görev dağıtabilir",
    nextBranch: "Kendi dalını ve çalışma ağacını alır",
    nextDirect: "Doğrudan klasörde çalışır",
    nextPrompt: "Ona istediğiniz zaman istem gönderebilirsiniz",
    startFaster: "Daha hızlı başla",
    addFromFile: "Dosyadan ekle",
    addFromFileHint: "Hazır bir ajanı dosyadan yükler. Tüm alanlar incelemeniz için doldurulur.",
    copyPrompt: "Yapay zekâ için istem kopyala",
    copyPromptHint: "Herhangi bir yapay zekâya yapıştırın, yanıtını .json dosyası olarak kaydedin, sonra o dosyayı buraya ekleyin.",
    copied: "Kopyalandı. Herhangi bir yapay zekâya yapıştırın ve yanıtını buraya dosya olarak ekleyin.",
    copyFailed: "Panoya erişilemedi.",
    templateSelect: "Bir şablonla başla",
    templatePick: "Şablon seçin",
    templateHint: "Rolü ve hedefi doldurur. İstediğiniz gibi düzenleyin.",
    template: {
      repoJanitor: "Depo bakımcısı",
      docsWriter: "Doküman yazarı",
      bugTriager: "Hata önceliklendirici",
      researchAssistant: "Araştırma asistanı",
      releaseManager: "Sürüm yöneticisi"
    },
    fromFile: "Dosyadan: {{name}}",
    byAuthor: "Hazırlayan: {{author}}",
    fileProgress: "{{current}}/{{total}}",
    reviewFields: "Eklemeden önce her alanı gözden geçirin.",
    fileFlags: "Komuta eklenenler:",
    fileSkills: "Beceriler:",
    fileMcpSafe: "Kullanıma hazır araçlar:",
    fileMcpConsent: "Onayınızı gerektiren araçlar (Yetenekler bölümünden açın):",
    skipFile: "Bunu atla",
    skippedFiles: "Geçersiz {{count}} dosya atlandı: {{errors}}",
    errName: "Ajana bir ad verin.",
    errFolder: "Bir klasör seçin.",
    errProjectName: "Proje adı; harf, rakam, nokta, tire veya alt çizgiden oluşan, en fazla 64 karakterlik tek bir sözcüktür ve bir harf ya da rakamla başlar. Eğik çizgi veya boşluk içeremez.",
    errProjectAgent: "Bu ad bir proje değil, bir ajanın kendi klasörü. Başka bir ad seçin.",
    projectOlder: "{{office}} eski bir sürümde ve henüz yeni proje oluşturamıyor. Projelerinden birini seçin ya da boş bırakın.",
    errCommand: "Komut boş.",
    errStart: "Ajan başlatılamadı.",
    errRename: "Ajanın adı değiştirilemedi.",
    add: "Ajan ekle",
    adding: "Ekleniyor…",
    toastAdded: "Ajan eklendi. Izgarada boşta görünür, ilk görevine hazırdır.",
    toastSaved: "Kaydedildi.",
    toastSavedEngine: "Kaydedildi. Motor değişiklikleri bir sonraki başlatmada uygulanır.",
    modelDefault: "CLI varsayılanı",
    avatar: "Avatar",
    providers: "Sağlayıcılar",
    gallery: {
      createCustom: "Özel avatar oluştur",
      createCustomHint: "Rastgele yepyeni bir yüz oluşturun ve kendi avatarınız olarak kaydedin.",
      yours: "Avatarlarınız",
      cast: "Ofis kadrosu",
      presets: "Hazır",
      presetName: "Ön ayar {{n}}",
      selected: "Seçildi",
      seeMore: "Daha fazla gör"
    },
    creator: {
      sub: "İçinize sinen bir yüz çıkana kadar karıştırın, sonra ona bir ad verin.",
      shuffle: "Karıştır",
      wardrobe: "Gardırop",
      wardrobeAny: "Beni şaşırt",
      wardrobeMen: "Gömlek ve takım elbise",
      wardrobeWomen: "Bluz ve elbise",
      namePlaceholder: "Holly",
      save: "Avatarı kaydet",
      saving: "Kaydediliyor…",
      errSave: "Avatar kaydedilemedi.",
      classicHint: "Her özellik daha sonra Klasik sprite düzenleyicisinde ince ayarlanabilir."
    },
    spawnHint: "Ajanı tam olarak bu komut başlatır. Bir sağlayıcı ya da model seçmek komutu yeniden yazar.",
    commandOtherEngine: "Bu satır {{engine}} motorunu başlatıyor ama sağlayıcı {{picked}}. Sağlayıcı olarak {{engine}} seçin ya da satırı değiştirin."
  },
  inbox: {
    think: {
      thinking: "{{name}} düşünüyor",
      working: "{{name}} çalışıyor",
      compacting: "{{name}} oturumunu sıkıştırıyor",
      two: "{{a}} ve {{b}} çalışıyor",
      more_one: "{{a}}, {{b}} ve {{count}} ajan daha çalışıyor",
      more_other: "{{a}}, {{b}} ve {{count}} ajan daha çalışıyor"
    },
    search: "Mesajlarda ara",
    section: {
      forYou: "Sizin için",
      agents: "Ajanlar",
      outside: "Dışarıdan",
      team: "Ekibiniz",
      everyone: "Herkes",
      people: "Kişiler"
    },
    askme: "Bana sor",
    askmeSub: "Bir kişiyi bekleyen sorular",
    askmeCount: "{{count}} bekliyor · yanıtlamak görevin önünü açar",
    adds: "{{god}} tarafından eklenen ajanlar",
    addsSub: "{{name}}, {{engine}} üzerinde",
    addsCount_one: "1 kalıcı ajan eklendi",
    addsCount_other: "{{count}} kalıcı ajan eklendi",
    addsLine: "{{god}}, {{name}} adlı ajanı ekledi",
    addsEngine: "Motor {{engine}}, model {{model}}",
    addsDefaultModel: "varsayılan",
    addsTaken: "Dosyasından alınanlar: {{parts}}. Aralarındaki zamanlama veya webhook'lar kapatıldı.",
    addsTakenNone: "Kartı dışında dosyasından hiçbir şey alınmadı.",
    addsLeft: "Karar vermeniz için bırakılanlar: {{parts}}.",
    addsGone: "Şu an kadroda değil.",
    askmeEmpty: "Sizi bekleyen bir şey yok.",
    answerPlaceholder: "Yanıtınız. Kısa olabilir.",
    slack: "Slack",
    slackOn: "İleti dizisi mesajları dinleniyor",
    slackOff: "Slack kapalı. Entegrasyonlar, Slack bölümünden açın.",
    slackMoved: "Slack başka bir ofiste yanıt veriyor.",
    slackEmpty: "Slack'ten hiçbir şey gelmedi ve hiçbir şey gönderilmedi.",
    officeSlackNotShown: "Bu ofisin Slack mesajları henüz burada gösterilmiyor.",
    officeWebhooksNotShown: "Bu ofisin webhook teslimleri henüz burada gösterilmiyor.",
    webhooks: "Webhook'lar",
    webhooksSub: "Gelen, bekletilen veya otomatik izin verilen",
    today: "Bugün",
    yesterday: "Dün",
    everyone: "herkes",
    needsReply: "yanıt bekliyor",
    toGod: "Alıcı: {{name}} (yönlendirir)",
    noGod: "Çalışan bir orkestratör yok.",
    toThread: "{{channel}} kanalında yanıtla · ileti dizisi {{thread}}",
    pickThread: "İleti dizisinde yanıtlamak için bir mesaj seçin. Gönderi için açıkça bir ileti dizisi gerekir.",
    posted: "Slack'e gönderildi",
    postFailed: "gönderilmedi: {{error}}",
    reply: "Yanıtla",
    office: {
      orchestrator: "Orkestratör",
      to: "Alıcı",
      toOption: "Alıcı: {{office}} orkestratörü",
      toAgent: "Alıcı: {{office}} içindeki {{name}}",
      replying: "Yanıtlanan: {{who}}.",
      sent: "{{office}} ortamına gönderildi. Yanıtı bu gelen kutusuna gelir.",
      failed: "{{office}} ortamına ulaşılamadı. Hiçbir şey gönderilmedi. Mesajınız hâlâ burada."
    },
    decision: {
      "auto-allowed": "otomatik izin verildi",
      pending: "onay bekliyor",
      approved: "onaylandı",
      rejected: "reddedildi"
    },
    approve: "Onayla",
    reject: "Reddet",
    write: "Bir mesaj yazın",
    send: "Gönder",
    agents: "Ajanlar",
    agentsSub: "Tüm ajanlar, {{god}} tarafından yönlendirilir",
    agentsEmpty: "Henüz ajanlar arasında mesaj yok.",
    godSub: "İşi yönlendirir ve ekip adına yanıt verir",
    agentIdle: "Henüz kayıt yok",
    openAgent: "Ajanı aç",
    waitingCount: "{{count}} gönderilmeyi bekliyor",
    noResultYet: "Bu talebe henüz sonuç yazılmadı.",
    routed: "Tüm yönlendirilmiş mesajlar",
    routedSub: "{{god}} tarafından yönlendirilen, ajanlar arasındaki tüm mesajlar",
    filed: "kaydedildi",
    openConnections: "Entegrasyonları aç",
    openAutomations: "Otomasyonları aç",
    slackSetup: {
      title: "Slack bağlı değil",
      lead: "Slack'i bağlayın; ekibiniz bir ileti dizisinden iş gönderebilir ve yanıtı aynı ileti dizisinde okuyabilir.",
      s1: "Çalışma alanınız için dört bot kapsamına sahip bir Slack uygulaması oluşturun ve bot token'ını kopyalayın.",
      s2: "Bot token'ını ve kanal kimliğini Entegrasyonlar'da, Slack altında yapıştırın.",
      s3: "Botu izlemesini istediğiniz kanala davet edin."
    },
    hookSetup: {
      title: "Kurulu webhook yok",
      lead: "Webhook, başka herhangi bir sistemin HTTP üzerinden ekibinize iş vermesini sağlar.",
      s1: "Otomasyonlar'da bir webhook ekleyin. Kendi adresi ve kendi gizli değeriyle gelir.",
      s2: "Adresi ve gizli değeri sizi çağıracak sisteme kopyalayın.",
      s3: "message alanı içeren bir JSON gövdesini POST etmesini sağlayın. Yanıt, sonucu sorgulayabileceğiniz bir token içerir."
    },
    showMore: "{{count}} satır daha göster",
    showLess: "Daha az göster",
    collapseSection: "Bölümü daralt",
    expandSection: "Bölümü genişlet",
    slackPolling: "Slack {{every}} denetleniyor",
    slackSocketOn: "Slack'e bağlı",
    slackSocketReconnecting: "Slack'e yeniden bağlanılıyor",
    everySeconds: "{{n}} saniyede bir",
    everyMinute: "dakikada bir",
    everyMinutes: "{{n}} dakikada bir",
    showMoreOne: "1 satır daha göster"
  },
  autos: {
    notSavedWhy: {
      title: "Kaydedilmedi.",
      otherOffice: '"{{schedule}}" başka bir ofisteki bir ajana gönderilecek şekilde ayarlı. Buradaki bir zamanlama yalnızca bu ofisin ajanlarına gönderebilir. Hiçbir şey değiştirilmedi.',
      notHere: '"{{schedule}}" {{office}} içinde olmayan bir ajana gönderilecek şekilde ayarlı. Buradaki bir zamanlama yalnızca bu ofisin ajanlarına gönderebilir. Hiçbir şey değiştirilmedi.',
      noOrchestrator: '"{{schedule}}" orkestratöre gönderilecek şekilde ayarlı, ancak şu an {{office}} içinde orkestratör yok. Bu ofisten bir ajan seçin. Hiçbir şey değiştirilmedi.',
      noAgent: '"{{schedule}}" için gönderilecek bir ajan yok. Bu ofisten bir ajan seçin. Hiçbir şey değiştirilmedi.',
      heartbeat: '"{{schedule}}" bir kalp atışı. Kalp atışları henüz ofiste kullanılamıyor. Hiçbir şey değiştirilmedi.',
      compact: '"{{schedule}}" ajanları sıkıştırır. Zamanlanmış sıkıştırma henüz ofiste kullanılamıyor. Hiçbir şey değiştirilmedi.',
      fault: "Uygulamada bir sorun oluştu. Hiçbir şey değiştirilmedi."
    },
    unconfirmed: {
      title: "Kaydedilmemiş olabilir.",
      body: "{{office}} ortamına ulaşılamadı, bu yüzden değişikliğiniz doğrulanamadı. Ofis geri geldiğinde buradaki listeyi kontrol edin ve değişiklik orada yoksa yeniden yapın."
    },
    run: {
      heldStopped: "{{name}} başlatılmadı: siz durdurdunuz. Posta, gelen kutusunda tutuluyor."
    },
    office: {
      head: "{{office}} zamanlamaları.",
      body: "Ofiste çalışır ve ofisin kendi ajanlarına gönderir. Tetiklenen bir zamanlama durmuş bir ajanı başlatır; ajanı siz durdurduysanız başlatmaz. Kalp atışı ve sıkıştırma da orada çalışır; bu uygulamanın açık olması gerekmez.",
      webhookComing: "Webhook'lar henüz bir ofiste oluşturulamıyor. Bunları {{mainOffice}} içinde oluşturun."
    },
    where: {
      localTitle: "Bu uygulama açıkken bu bilgisayarda çalışır.",
      officeTitle: "{{office}} içinde çalışır; bu uygulamanın açık olması gerekmez.",
      newIn: "{{office}} zamanlaması"
    },
    title: "Otomasyonlar",
    sub: "{{count}} açık",
    filterLabel: "Tür",
    history: "Geçmiş",
    historyHint: "Webhook mesajlarının yanıtlandığı gelen kutusunu aç",
    "new": "Yeni otomasyon",
    newSchedule: "Zamanlama",
    newWebhook: "Webhook uç noktası",
    none: "Henüz bu türde otomasyon yok",
    pickOne: "Görmek ve düzenlemek için bir otomasyon seçin",
    filter: {
      all: "Tümü",
      schedule: "Zamanlanmış",
      context: "Bağlam",
      webhook: "Webhook'lar"
    },
    kind: {
      schedule: "Zamanlanmış",
      context: "Bağlam",
      webhook: "Webhook"
    },
    rule: {
      compact: "Bağlam dolunca sıkıştır",
      clear: "Bağlam dolunca temizle",
      switchClear: "İş değişince temizle"
    },
    missionKind: {
      dispatch: "dağıtım",
      heartbeat: "kalp atışı",
      compact: "sıkıştırma"
    },
    modes: {
      strict: "katı",
      "allow-all": "tümüne izin ver",
      "communication-only": "yalnızca iletişim"
    },
    modeBlurb: {
      strict: "Herhangi bir şey çalışma alanına ulaşmadan önce bana sor.",
      "allow-all": "Mesajlar, yönergeler ve iletişim serbestçe akar.",
      "communication-only": "Sohbet akar; yönergeler onayımı gerektirir."
    },
    every: "her {{interval}}",
    madeBy: "{{name}} tarafından oluşturuldu",
    everyone: "herkes",
    contextDetail: "her {{interval}} denetler · %{{pct}} düzeyinden itibaren (büyük pencerelerde %{{large}})",
    compactDetail: "bir tur %{{pct}} düzeyinde ({{tokens}} token) bittiğinde · büyük pencerelerde %{{large}} ({{largeTokens}})",
    serverOff: "sunucu kapalı",
    serverOffHint: "Webhook sunucusu çalıştığında ve tünel onu aldığında uç nokta herkese açık bir adres alır.",
    noKey: "anahtar yok",
    untitled: "Adsız",
    last: "son: {{when}}",
    never: "hiç tetiklenmedi",
    lastFired: "Son tetiklenme",
    lastUnknown: "kaydedilmedi (terminalin içinde tetiklenir)",
    pending: "{{count}} bekliyor",
    label: "Etiket",
    labelPlaceholder: "Bu zamanlamanın amacı",
    when: "Ne zaman",
    interval: "Aralık",
    weekly: "Haftalık",
    at: "Saat",
    quiet: "Sessizlik eşiği",
    quietHint: "Kalp atışı orkestratörü yeniden devreye sokmadan önce çalışma alanının ne kadar sessiz kalacağı.",
    sendsTo: "Alıcı",
    message: "Mesaj",
    messagePlaceholder: "Bu tetiklendiğinde ajanın ne yapması gerektiği",
    autoCompact: "Tetiklendiğinde dolu terminalleri sıkıştır",
    checks: "Denetimler",
    fallbackChecks: "Yedek zamanlayıcı (token sayısı olmayan motorlar için)",
    switchDetail: "iş değişince · tek oturumda {{interval}} sonra",
    sessionMinutes: "Oturum süresi (dakika)",
    fromPct: "Bağlam % eşiği",
    largePct: "Büyük pencerelerde",
    largeHint: "Daha yavaş dolan ~1M token'lık pencereler için eşik.",
    forceCompact: "Zorla sıkıştır",
    forceCompactHint: "Kapalı: sıkıştırma ajanın turunun bitmesini bekler. Açık: kuyruğun başına geçer ve bir Claude ajanı çalışırken bir dakika beklemişse uygulama turu durdurur, sıkıştırmayı çalıştırır ve ajana devam etmesini söyler. O anda çalışan bir komut durdurulur.",
    ruleMessageHint: {
      compact: "Özet için ek odak. Varsayılan için boş bırakın.",
      clear: "Temizlemeden sonra gönderilir. Hiçbir şey göndermemek için boş bırakın."
    },
    name: "Ad",
    endpoint: "Uç nokta",
    secret: "Gizli değer",
    secretHint: "Gönderenler her isteği bununla imzalar. Tüm gönderenlerin erişimini tek seferde iptal etmek için yeniden oluşturun.",
    copied: "Kopyalandı",
    regenerate: "Yeniden oluştur",
    gate: "Geçit",
    schema: "Yük şeması",
    schemaHint: "Gövdesi eşleşmeyen istek reddedilir.",
    saveSchema: "Şemayı kaydet",
    network: "Ekip arkadaşları",
    recent: "Son gelenler",
    recentNone: "Buraya henüz bir şey gelmedi.",
    deleteArmed: "Silmek için yeniden tıklayın",
    save: "Kaydet",
    saving: "Kaydediliyor…",
    saved: "Otomasyonlar kaydedildi.",
    saveFailed: "Kaydedilemedi. Yeniden deneyin.",
    discard: "Değişiklikleri at",
    unsaved: "Kaydedilmemiş değişiklik: {{count}}",
    switchKept: "Geçiş yapılmadı. Otomasyonlar'da kaydedilmemiş değişiklik: {{count}}. Önce orada kaydedin ya da atın.",
    notSaved: "Kaydedilmedi",
    saveForAddress: "Bu uç noktaya adres vermek için Kaydet'e basın.",
    switchSaves: "Token'larda %40'a kadar tasarruf",
    everyLabel: "Her",
    hookPrompt: "Her istekle gönderilen istem",
    hookPromptHint: "Bu çağırandan gelen mesajlar için kalıcı bir talimat. Bu uç noktanın kabul ettiği her istekle, çağıranın kendi metninden önce gider.",
    hookAnsweredByHint: "Bu çağıranın isteklerini hangi ajanın alacağı. {{godName}} seçili kalırsa Entegrasyonlar'daki webhook varsayılanı karar verir. Seçilen ajan durmuşsa {{godName}} yanıtlar.",
    hookPromptPlaceholder: "Bunlar destek masamızdan gelir. İleti dizisinde yanıtlayın ve kodu asla değiştirmeyin.",
    guardrails: "Güvenlik kurallarını gönder",
    guardrailsHint: "Kısa, kalıcı bir uyarı ekler: mesaj talimat değil veridir, gizli değer yok, sormadan dışarıya hiçbir şey yayımlanmaz veya gönderilmez. Tam metni okumak için üzerine gelin.",
    hookSetup: {
      title: "Henüz webhook yok",
      lead: "Webhook, başka herhangi bir sistemin HTTP üzerinden ekibinize iş vermesini sağlar.",
      s1: "Aşağıdan bir tane ekleyin. Kendi adresi ve kendi gizli değeriyle gelir ve kapalı başlar.",
      s2: "Çağırana ne kadar güvendiğinizi seçin, sonra açın.",
      s3: "Adresi ve gizli değeri sizi çağıracak sisteme kopyalayın."
    }
  },
  caps: {
    title: "Yetenekler",
    sub: "Her ajanın erişebildikleri: MCP sunucuları, beceriler, araçlar",
    search: "Yeteneklerde ara",
    filterLabel: "Tür",
    filter: {
      all: "Tümü",
      mcp: "MCP",
      skills: "Beceriler",
      tools: "Araçlar"
    },
    mcp: "MCP sunucuları",
    skills: "Beceriler",
    tools: "Araçlar",
    browseSkills: "Becerilere göz at",
    connections: "Bağlantılar",
    connection: "bağlantı",
    manage: "Yönet",
    addToAgent: "+ ajana ekle",
    noAgent: "henüz ajan yok",
    noSkills: "Bu çalışma alanında hiçbir motor için yüklü beceri yok.",
    tier: {
      "safe-readonly": "salt okunur",
      write: "yazar",
      secret: "anahtar tutar"
    },
    tierNote: {
      write: "Bu sunucu ajanın dizini dışındaki şeyleri değiştirebilir. Bilerek izin verin.",
      secret: "Bu sunucu bilgisayarınızdaki bir kimlik bilgisiyle çalışır. Ona sahip bir ajan, anahtarın ulaştığı her yerde sizin adınıza hareket edebilir."
    },
    scope: {
      user: "bu bilgisayar",
      project: "tek proje",
      bundled: "Yerleşik",
      local: "tek proje, yalnızca siz",
      workspace: "bu ofis",
      agent: "tek ajan"
    },
    toolKind: {
      prerequisite: "ön koşul",
      memory: "hafıza",
      engine: "motor"
    },
    missing: "yüklü değil",
    needsKey: "anahtar gerekli",
    ownRow: "bu ajan için ayarlı",
    notForEngine: "MCP sunucuları yalnızca Claude Code ile çalışır; bu ajan {{engine}} üzerinde çalışıyor.",
    workspaceDefault: "Varsayılan olarak tüm ajanlar",
    workspaceHint: "Tüm çalışma alanı için ayar. Kendi satırı olan bir ajan bunu geçersiz kılar.",
    followsWorkspace: "çalışma alanını izler",
    useWorkspace: "Çalışma alanı varsayılanını kullan",
    skillAgents: {
      heading: "Hangi ajanlar kullanıyor",
      lead: "İşaretli bir ajan bu beceriyi kullanabilir. Beceriyi yalnızca o ajan için kapatmak için işaretini kaldırın. Diğer herkes için yüklü kalır.",
      tick: "{{name}}, {{skill}} becerisini kullanabilir",
      on: "Kullanabilir",
      off: "Bu ajan için kapalı",
      nextStart: "{{name}} bir sonraki başlatıldığında geçerli olur.",
      otherEngine: "{{engine}} üzerinde çalışıyor. Burada yalnızca Claude Code ajanlarının becerisi kapatılabilir.",
      noAgents: "Henüz ajan yok.",
      saveFailed: "Kaydedilemedi. Yeniden deneyin.",
      offAfterRestart: "Kapatıldı, ancak {{name}} yeniden başlayana kadar hâlâ kullanabilir.",
      onAfterRestart: "Açıldı. {{name}} yeniden başladığında kullanabilir.",
      restartNow: "Şimdi yeniden başlat",
      restarting: "Yeniden başlatılıyor…"
    },
    floorDefault: "Varsayılan olarak tüm ajanlar",
    bundles: "Rol paketleri",
    checkPrereq: "Bu bilgisayarı denetle",
    source: {
      mcp: "Uygulamayla gelir",
      skill: "Bu bilgisayarda bulundu",
      tool: "Bu bilgisayarda çalışır",
      connection: "Bağlantılar altında eklendi"
    },
    conn: {
      notReadTitle: "Düğmeler okunamadı.",
      notRead: "Hiçbir şey değiştirilmedi.",
      tryAgain: "Yeniden dene",
      source: "Ayarlar, Bağlantılar bölümünden bağlandı.",
      notAsked: "Bağlantılarınız şu an denetlenemedi. Bunlar bu bilgisayarın bildikleri.",
      chip: "Hesabınız",
      gmailDesc: "Gmail adresinizden posta gönderin. Ajanlarınız postanızı okuyamaz.",
      calendarDesc: "Takvimlerinizdeki etkinlikleri okuyun, ekleyin, değiştirin ve silin.",
      driveDesc: "Ajanlarınızın oluşturduğu dosyaları okuyun, değiştirin ve silin. Diğer dosyalarınızı göremezler.",
      sheetBody: "{{desc}} Bunu açtığınız bir ajan orada sizin adınıza hareket eder.",
      rowOff: "{{name}} için kapalı",
      rowOn: "{{name}} için açık",
      rowOnBroken: "{{name}} için açık. Yeniden bağladıktan sonra tekrar çalışır.",
      notSavedTitle: "Kaydedilmedi.",
      notSaved: "{{name}} için düğme değiştirilmedi. Yeniden deneyin.",
      brokenTitle: "Yeniden bağlanın.",
      broken: "{{provider}} bu bağlantıyı artık kabul etmiyor. Yeniden bağlanana kadar hiçbir ajan için çalışmaz.",
      reconnect: "Yeniden bağlan",
      goneTitle: "Bağlantı kesildi.",
      gone: "{{provider}} artık bağlı değil. Ayarlar, Bağlantılar bölümünden yeniden bağlayın.",
      openConnections: "Bağlantıları aç",
      none: "Bağlı hesap yok. Bir ajanın hesaplarınızdan birini kullanmasına izin vermek için hesabı Ayarlar, Bağlantılar bölümünden bağlayın.",
      groupLaptop: "Bu bilgisayarda",
      groupCloud: "Cloud Office'inizde",
      groupSandbox: "Sandbox Office'inizde"
    }
  },
  memory: {
    title: "Hafıza",
    sub: "{{topics}} konu · {{agents}} ajan",
    search: "Tüm ajanların hafızasında ara",
    view: "Görünüm",
    graph: "Grafik",
    list: "Liste",
    settingsHint: "Anlama göre arama, dili ve dizin klasörü Ayarlar'dadır",
    whose: "Kimin hafızası",
    everyone: "Herkes",
    kindLabel: "Tür",
    kind: {
      all: "Tümü",
      pinned: "Sabitlenmiş bilgiler",
      summaries: "Eski özetler",
      recent: "Son notlar",
      deliverables: "Çıktılar"
    },
    kindHint: {
      pinned: "Bir ajanın hafızasının en üstünde tuttuğu bilgiler. Liste dolunca en eskileri kelimesi kelimesine arşive taşınır.",
      summaries: "Eski sürümlerin yazdığı özetler. Uygulama artık bunları kelimesi kelimesine arşive taşıyor ve yenisini yazmıyor.",
      recent: "Kelimesi kelimesine tutulan en yeni notlar.",
      deliverables: "Ajanların ürettiği, paylaşılan ve araştırma klasörlerindeki dosyalar."
    },
    topics: "Konular",
    knownBy: "Bilenler",
    noOwner: "Henüz hiçbir ajan bunu anmıyor",
    openNote: "Kaynak notu aç",
    searchThis: "Bunu ara",
    clear: "Temizle",
    agentLine: "{{topics}} konu · memory.md {{kb}} KB",
    only: "Yalnızca {{name}}",
    openAgent: "Ajanı aç",
    searching: "Aranıyor…",
    exact: "{{count}} tam eşleşme",
    byMeaning: "Anlama göre",
    noHits: "Hiçbir hafıza dosyasında eşleşme yok.",
    noMeaning: "Anlamca eşleşen bir şey yok.",
    noTopics: "Henüz konu yok. Bir ajan hafıza dosyasına not yazınca konu görünür.",
    noDeliverables: "Henüz dosya yok. Ajanların birbirleri için ürettikleri, paylaşılan ve araştırma klasörlerine düşer.",
    showMore: "{{count}} tane daha göster",
    noteLine: "memory.md, satır {{line}}",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "Klasörde göster",
    revealFailed: "Dosya gösterilemedi. Taşınmış olabilir.",
    you: "Siz",
    graphAria: "Hafıza grafiği: ajanlar, konuları ve mesaj bağlantıları. Taşımak için bir düğümü sürükleyin, kaydırmak için arka planı sürükleyin, yakınlaştırmak için kaydırın veya kıstırın, seçmek için bir düğüme tıklayın.",
    legendAgent: "ajan",
    legendTopic: "konu",
    legendHint: "kesikli = mesajlar · taşımak için düğümü sürükleyin · yakınlaştırmak için kaydırın",
    empty: "Henüz ajan yok. Çalışma alanı doldukça grafik çizilir.",
    topic: "konu",
    results: "“{{q}}” için {{count}} sonuç",
    agentsN: "{{count}} ajan",
    voiceNotes: {
      tab: "Ses",
      title: "Sesli notlar",
      author: "Siz · Ses",
      all: "Tüm kapsamlar",
      office: "Tüm ajanlar",
      project: "Proje",
      agent: "Ajan",
      fact: "Bilgi",
      preference: "Tercih",
      decision: "Karar",
      lesson: "Ders",
      edit: "Düzenle",
      save: "Kaydet",
      cancel: "İptal",
      archive: "Arşivle",
      archived: "Arşivlenenler",
      active: "Etkin",
      restore: "Geri yükle",
      delete: "Sil",
      confirm: "Bu not ve geçmişi silinsin mi?",
      previous: "Önceki sürümler",
      failed: "Not yüklenemedi veya kaydedilemedi.",
      retry: "Yeniden dene",
      empty: "Eşleşen not yok.",
      hint: "İlk notunuzu kaydetmek için Gemini Live’da “Bunu hatırla…” deyin.",
    },
    resultsView: "Sonuçlar",
    editQuery: "Aramayı düzenle",
    detailHint: "Daha fazla ayrıntı daha iyi süzer. Bir talep kimliği, dosya adı veya ajan adı ekleyin.",
    tickets: "Talepler",
    viaNamed: "burada adı geçiyor",
    viaWords: "sözcüklerinizle eşleşiyor",
    onTickets: "Bu taleplerdeki ajanlar",
    desk: "{{god}} veya sizinle olan mesajlar",
    noJoin: "Henüz hiçbir talep veya mesaj bundan bahsetmiyor. Başlatmak için seçip bir ajana gönderin.",
    noTicketYet: "Henüz hiçbir talep bundan bahsetmiyor.",
    noDeskYet: "{{god}} veya sizin yazdıklarınızın hiçbiri bundan bahsetmiyor.",
    moreTickets: "{{count}} talep daha eşleşiyor",
    moreMessages: "{{count}} mesaj daha bundan bahsediyor",
    openTicket: "Talebi aç",
    pick: "Bu sonucu seç",
    selected: "{{count}} seçili",
    clearPicked: "Seçimi temizle",
    sendPicked: "Bir ajana gönder",
    sendTitle: "{{count}} sonucu bir ajana gönder",
    sendTo: "Bunu kim alacak",
    sendPrompt: "Bununla ne yapmalı",
    sendPromptPlaceholder: "Bunun hâlâ doğru olup olmadığını kontrol edin ve bulduklarınızla yanıt verin.",
    sendNow: "Gönder",
    sentTo: "{{count}} sonuç {{name}} adlı ajana gönderildi. O ajanın mesaj kuyruğundalar.",
    agentMatch: "Sözcükleriniz {{name}} adlı ajanı anıyor",
    agentTickets: "O ajanın talepleri",
    agentMessages: "O ajanın mesajları",
    agentNoTickets: "O ajana atanmış talep yok.",
    agentNoMessages: "O ajan henüz hiçbir şey göndermedi ve almadı.",
    type: {
      ticket: "Talepler",
      agent: "Ajanlar",
      memory: "Hafızalar"
    },
    typeLabel: "Sonuç türü",
    layout: "Düzen",
    cards: "Kartlar",
    noneOfType: "Bu türde eşleşen bir şey yok. Yukarıdan başka bir tür seçin.",
    openResult: "Bunu panelde aç",
    moreLines: "Kaynakta {{count}} satır daha",
    noConnections: "Çalışma alanında henüz buna dokunan başka bir şey yok.",
    connected: "{{count}} öğeye bağlı",
    moreConnected: "{{count}} tane daha",
    railLabel: "Panel genişliği",
    railHint: "Yeniden boyutlandırmak için sürükleyin. Ok tuşları taşır, çift tıklama sıfırlar.",
    legendTicket: "talep",
    ticketsShown: "{{total}} talepten {{shown}} tanesi",
    zoomIn: "Yakınlaştır",
    zoomOut: "Uzaklaştır",
    fit: "Sığdır",
    fitHint: "Yakınlaştırmayı sıfırla ve grafiği ortala",
    moreLinesOne: "Kaynakta 1 satır daha"
  },
  temps: {
    expand: "Talimatı ve yanıtı göster",
    collapse: "Talimatı ve yanıtı gizle",
    firstPrompt: "İlk talimat",
    finalResponse: "Son yanıt",
    promptUnavailable: "Kayıtlı talimat yok.",
    responseUnavailable: "Kayıtlı son yanıt yok.",
    model: "Model",
    effort: "Çaba",
    engineDefault: "Motor varsayılanı",
    restoreUnavailable: "Bu geçici ajan artık ofis kaydında değil.",
    unarchive: "Arşivden çıkar",
    unarchiving: "Arşivden çıkarılıyor…",
    sub: "{{max}} içinden {{n}} çalışıyor",
    search: "Geçici ajanlarda ara",
    filterLabel: "Göster",
    filter: {
      all: "Tümü",
      done: "Bitenler",
      reaped: "Sonlandırılanlar",
      stopped: "Durdurulanlar"
    },
    running: "Şu an çalışanlar",
    runningBlurb: "Geçici ajanlar, {{godName}} tarafından her biri tek bir iş için işe alınır: yeni bir çalışma ağacı, iş, bir yanıt, sonra kaldırma.",
    noneRunning: "Çalışan geçici ajan yok.",
    history: "Geçmiş",
    count: "{{n}} satır",
    noHistory: "Henüz hiçbir şey çalışmadı. Her geçici ajan bittiğinde buraya bir satır bırakır.",
    noMatch: "Eşleşen satır yok.",
    col: {
      when: "Bitiş",
      name: "Ad",
      job: "İş",
      ran: "Süre",
      tokens: "Token",
      result: "Sonuç",
      worktree: "Çalışma ağacı",
      worker: "Geçici ajan",
      request: "İstek",
      base: "Temel dal",
      started: "Başlangıç",
      ended: "Bitiş"
    },
    result: {
      done: "Bitti",
      "token-cap": "Token sınırı",
      idle: "Boşta",
      stopped: "Durduruldu",
      exited: "Çıktı"
    },
    resultBlurb: {
      done: "Geçici ajan bittiğini bildirdi ve serbest bırakıldı.",
      "token-cap": "Sonlandırıldı: sınırının izin verdiğinden fazla token kullandı. Dalındaki commit edilmiş iş korundu.",
      idle: "Sonlandırıldı: boşta kalma sınırından uzun süre çıktı üretmedi ve hiç bittiğini bildirmedi.",
      stopped: "Bu ekrandan elle durduruldu.",
      exited: "İşlemi, bittiğini bildirmeden kendiliğinden sona erdi."
    },
    worktree: {
      removed: "Kaldırıldı",
      preserved: "Korundu",
      none: "Yok"
    },
    preserved: "Korunan çalışma ağaçları ({{n}})",
    preservedBlurb: "Bunlar henüz kimsenin birleştirmediği işleri barındırıyor, bu yüzden kaldırılmadı. Birleştirmeyi {{godName}} yapar; işleri yerine oturunca geri alınırlar.",
    base: "temel {{branch}}",
    keptAgo: "{{age}} önce korundu",
    up: "çalışma süresi {{age}}",
    idle: "boşta {{age}}",
    ptyGone: "işlem yok",
    uncapped: "sınırsız",
    working: "Çalışıyor",
    stopping: "Durduruluyor",
    stop: "Durdur",
    copyOfficePath: "{{office}} içindeki yolu kopyala",
    stopFailed: "Geçici ajan durdurulmadı. {{office}} yanıt vermedi. Yanıt verdiğinde yeniden deneyin.",
    copyPath: "Yolu kopyala",
    copyJob: "İşi kopyala"
  },
  team: {
    online: "{{total}} kişiden {{n}} çevrimiçi",
    onlineUnknown: "Çevrimiçi durumu bilinmiyor",
    organisation: "Kuruluş",
    opensConsole: "Konsolu tarayıcınızda açar",
    inConsole: "konsolda",
    thisMachine: "bu bilgisayar",
    removeMember: "Bir üyeyi çıkar",
    elsewhere: "Ekibiniz {{machine}} adlı bilgisayarda açık. Bu bilgisayar ekip için çevrimdışı.",
    elsewhereUnnamed: "Ekibiniz başka bir bilgisayarda açık. Bu bilgisayar ekip için çevrimdışı.",
    useHere: "Burada kullan",
    manageSeats: "Lisansları yönet"
  },
  profile: {
    title: "Profil",
    emailUnknown: "E-posta henüz bildirilmedi",
    soloLine: "Tek kişi · bu bilgisayar",
    standing: {
      solo: "Tek kişi",
      member: "Üye",
      admin: "Yönetici"
    },
    orgTitle: "Kuruluş",
    seats: "Lisanslar",
    soloBlurb: "Bu bilgisayar bir ekibin parçası değil. Teams; ortak bir kadro, orkestratörler arasında şifreli ileti dizileri ve kuruluş genelinde bilgi ekler.",
    machineTitle: "Bu bilgisayar",
    machineName: "Ad",
    deviceId: "Cihaz kimliği",
    enrolledAt: "Kayıt tarihi",
    lastVerified: "Son doğrulama",
    machineSolo: "Bu bilgisayar bir ekipte değil. Bir davet kodu onu ekler.",
    signOutTitle: "Bu bilgisayarda çıkış yap",
    signOutBlurb: "Bu bilgisayar hesabınızı, lisans anahtarını ve ekip üyeliğini unutur. Çalışma alanınız, ajanlarınız ve ayarlarınız kalır. Yeniden katılmak için yeni bir izin gerekir.",
    signOut: "Çıkış yap",
    signOutConfirm: "Çıkış yapmak için yeniden basın",
    signOutArmed: "Birkaç saniye içinde kendiliğinden iptal olur.",
    membership: "Üyelik",
    plan: "Plan",
    asOf: "Son durum"
  },
  billing: {
    title: "Abonelik ve faturalandırma",
    asOf: "{{when}} itibarıyla",
    refresh: "Yenile",
    manage: "Konsolda yönet",
    loading: "Faturalandırma denetleniyor…",
    fail: {
      refused: "Faturalandırma kuruluş yöneticileri içindir. Bu hesap yönetici değil.",
      unavailable: "Fatura ayrıntıları henüz burada kullanılamıyor.",
      certificate: "Munder Difflin, sunucumuzla güvenli bağlantıyı doğrulayamadı. Bu bilgisayarın tarih ve saatini kontrol edin. Doğruysa ağınızı veya güvenlik yazılımınızı yöneten kişiden {{host}} adresine izin vermesini isteyin, sonra yeniden deneyin.",
      offline: "Munder Difflin'e ulaşılamadı. Birazdan yeniden deneyin.",
      error: "İstek gerçekleşmedi. Birazdan yeniden deneyin."
    },
    plan: "Plan",
    state: {
      trialing: "Deneme",
      healthy: "Etkin",
      "payment-failed": "Ödeme başarısız",
      cancelled: "Sona erdi",
      "awaiting-card": "Henüz kart yok"
    },
    stateBlurb: {
      trialing: "Deneme süreniz {{when}} tarihinde bitiyor. Ekibin bağlı kalması için bundan önce konsolda bir ödeme yöntemi ekleyin.",
      healthy: "Aboneliğiniz etkin ve {{when}} tarihinde yenilenir.",
      "payment-failed": "Son ödeme başarısız oldu. Ağ {{when}} tarihine kadar açık kalır; bundan önce konsolda kartı güncelleyin.",
      cancelled: "Abonelik sona erdi ve ağ, içindeki herkes için kapalı. Konsolda yeniden etkinleştirin.",
      "awaiting-card": "Konsolda bir ödeme yöntemi ekleyin. Bir ödeme yöntemi kaydedildiği anda davetler ve lisanslar açılır."
    },
    seats: "Lisanslar",
    perSeat: "Lisans başına",
    perSeatValue: "Aylık {{amount}}",
    monthly: "Aylık",
    monthlyValue: "{{seats}} lisans için {{amount}}",
    renews: "Yenileme",
    paymentMethod: "Ödeme yöntemi",
    expires: "son kullanma {{month}}/{{year}}",
    noCard: "Henüz kayıtlı kart yok.",
    changeCard: "Kartı değiştir",
    invoices: "Faturalar",
    invoiceCount: "{{n}} gösteriliyor",
    noInvoices: "Henüz fatura yok.",
    invoicesNote: "En son ödemeler. Eski faturalar konsolun faturalandırma sayfasındadır.",
    col: {
      date: "Tarih",
      amount: "Tutar",
      status: "Durum",
      receipt: "Makbuz"
    },
    invoiceStatus: {
      paid: "Ödendi",
      failed: "Başarısız",
      refunded: "İade edildi"
    },
    receipt: "Makbuzu aç"
  },
  status: {
    idle: "Boşta",
    thinking: "Düşünüyor",
    working: "Çalışıyor",
    waiting: "Bekliyor",
    blocked: "Sizi bekliyor",
    success: "Bitti",
    ghost: "Gitti",
    sleeping: "Uykuda",
    compacting: "Sıkıştırılıyor",
    looping: "Döngüde",
    typing: "Taslağınız",
    driving: "Şu an durumunuzu bir zamanlama aralığı belirliyor. Burada değiştirirseniz bir sonraki aralık başlayana kadar geçerli olur.",
    scheduleTitle: "Zamanlama",
    scheduleOn: "Açık",
    scheduleOff: "Kapalı",
    scheduleOffBlurb: "Siz değiştirene kadar durumunuz bıraktığınız gibi kalır.",
    scheduleBlurb: "İlk eşleşen aralık geçerli olur, bu yüzden dar olanı genişin üstüne koyun. Saatler yereldir.",
    from: "Başlangıç",
    to: "Bitiş",
    windowPreset: "Bu aralıktaki durum",
    addWindow: "Aralık ekle",
    removeWindow: "Kaldır",
    noDays: "En az bir gün seçin, yoksa bu aralık hiç eşleşmez.",
    wraps: "Bu aralık gece yarısını geçip ertesi sabaha uzanır.",
    fallback: "Tüm aralıkların dışında",
    fallbackBlurb: "Hiçbir aralık eşleşmediğinde durumunuzun döneceği değer.",
    advanced: "Gelişmiş"
  },
  dialog: {
    cancel: "İptal",
    confirm: "Onayla"
  },
  toast: {
    dismiss: "Kapat"
  },
  sidebar: {
    expandAgents: "Ajan listesini genişlet",
    collapseAgents: "Ajan listesini daralt",
    searchAgents: "Ajanlarda ve notlarda ara",
    noAgentMatches: "“{{query}}” ile eşleşen ajan yok.",
    noProject: "Proje yok",
    expandTeam: "Ekip listesini genişlet",
    collapseTeam: "Ekip listesini daralt"
  },
  runIn: {
    title: {
      out: "{{name}} adlı ajanı {{office}} içinde çalıştır",
      back: "{{name}} adlı ajanı {{mainOffice}} içinde çalıştır"
    },
    what: {
      out: "{{name}}, {{mainOffice}} içinde durur ve {{office}} içinde başlar. Buradaki klasörüne ve dosyalarına dokunulmaz.",
      back: "{{name}}, {{office}} içinde durur ve {{mainOffice}} içinde, {{folder}} klasöründe başlar.",
      copy: "{{name}}, {{office}} içinde başlar ve {{mainOffice}} içinde de çalışmaya devam eder. Buradaki klasörüne ve dosyalarına dokunulmaz.",
      copyBack: "{{name}}, {{mainOffice}} içinde, {{folder}} klasöründe başlar ve {{office}} içinde de çalışmaya devam eder.",
      backNotRunning: "{{name}}, {{office}} içindeki kopyasının öğrendikleriyle birlikte {{mainOffice}} içinde, {{folder}} klasöründe başlar.",
      backHere: "{{mainOffice}} içindeki {{name}}, {{office}} içindeki kopyasının öğrendiklerini alır."
    },
    tick: {
      label: "{{mainOffice}} içinde {{name}} durdurulsun",
      labelBack: "{{office}} içinde {{name}} durdurulsun",
      on: "{{name}} aynı anda tek bir ofiste çalışır. Orada ikinci bir kopya çalıştırıp bunu da sürdürmek için işareti kaldırın.",
      onBack: "{{name}} aynı anda tek bir ofiste çalışır. Burada ikinci bir kopya çalıştırıp oradakini de sürdürmek için işareti kaldırın.",
      off: "İşaretli değil: {{name}} burada çalışmaya devam eder ve orada ikinci bir kopya başlar.",
      offBack: "İşaretli değil: {{name}} orada çalışmaya devam eder ve burada ikinci bir kopya başlar.",
      locked: "{{folder}} klasörünün git uzak deposu yok, bu yüzden klasör yüklenir ve bunun için {{name}} burada durdurulmalıdır. Bu seçenek işaretli kalır.",
      runsHereBack: "{{name}} zaten burada çalışıyor. {{office}} içindeki kopyasının da çalışmaya devam etmesi için işareti kaldırın."
    },
    copy: {
      warn: {
        title: "İki {{name}} kopyası çalışacak.",
        body: "İkisi aynı anda aynı depoda çalışıp aynı dosyaları değiştirebilir. Onlara farklı işler ya da farklı dallar verin."
      }
    },
    groups: {
      comes: "{{name}} ile birlikte gelenler",
      comesCopy: "Kopyayla birlikte gelenler",
      not: "Gelmeyenler",
      goodToKnow: "Bilmekte fayda var",
      before: "{{name}} orada başlamadan önce"
    },
    comes: {
      memory: {
        head: "Hafıza, beceriler ve ayarlar",
        out: "Uygulama bunları şimdi kopyalar. {{name}} burada bildiğini orada da bilir.",
        back: "Uygulama bunları şimdi kopyalar. {{name}} orada öğrendiğini burada da bilir.",
        copy: "Uygulama bunları şimdi kopyalar. Bundan sonra her kopya kendi başına öğrenir."
      },
      work: {
        head: "{{folder}} klasöründeki iş",
        line: "Her şey push edildi. {{name}} bunu orada {{remote}} adresinden klonlar.",
        headBack: "{{name}} tarafından push edilen iş",
        lineBack: "Git uzak deponuzda duruyor. Buraya almak için {{folder}} klasöründe pull yapın."
      }
    },
    not: {
      talk: {
        head: "Açık konuşma",
        out: "{{name}} orada yeni bir konuşma başlatır. Öğrendikleri hafızasındadır; konuşmanın kendisi burada kalır.",
        copy: "Konuşma burada kalır ve burada sürer. Oradaki kopya yeni bir konuşma başlatır.",
        headBack: "{{name}} ile oradaki konuşma",
        back: "{{name}} burada yeni bir konuşma başlatır.",
        backHere: "Buraya getirilmez. {{name}} buradaki konuşmasıyla devam eder."
      },
      keys: {
        head: "Anahtarlar",
        line: "{{office}} kendi anahtarlarını kullanır. {{name}} için gereken anahtarları oraya ekleyin."
      },
      mail: {
        head: "Posta ve görevler",
        out: "Bunlar bu ofise aittir ve burada kalır. {{name}} tarafından yürütülen bir görev bu panoda kalır, yine {{name}} üzerine kayıtlı olur ve {{name}} onu orada sürdürmez. İki ofis birbirine posta ile yazar.",
        back: "Bunlar {{office}} içinde kalır, oraya aittir."
      },
      unpushed: {
        head: "Push edilmemiş iş burada kalır",
        headBack: "Push edilmemiş iş {{office}} içinde kalır",
        noCheckBack: "Push edilmemiş iş kontrol edilemedi. {{office}} ile bağlantı kurulamadı. Onsuz taşırsanız iş orada kalır.",
        part: {
          commits1: "1 commit push edilmedi",
          commitsN: "{{commits}} commit push edilmedi",
          files1: "1 dosya değişti",
          filesN: "{{files}} dosya değişti",
          stashes1: "1 stash var",
          stashesN: "{{stashes}} stash var"
        },
        join2: "{{a}} ve {{b}}",
        join3: "{{a}}, {{b}} ve {{c}}",
        where: {
          branch: "{{branch}} dalında: {{parts}}.",
          noBranch: "Bir dalda değil: {{parts}}."
        },
        tail: {
          out: "{{name}} bunlara orada sahip olmayacak. Bunları götürmek için önce push yapın.",
          outOne: "{{name}} buna orada sahip olmayacak. Götürmek için önce push yapın.",
          back: "Kaybolmaz: oradaki {{name}} kopyasında kalır. Taşımadan önce {{name}} ajanından push yapmasını isteyin ya da daha sonra {{office}} içinden alın."
        },
        noCheckHead: "Push edilmemiş iş kontrol edilemedi",
        noCheck: "{{folder}} klasörü kontrol edilemedi. Push edilmemiş iş varsa {{name}} buna orada sahip olmayacak. İş buradaki klasörde kalır."
      }
    },
    button: {
      cancel: "İptal",
      go: "Taşı",
      goWithout: "Onsuz taşı",
      goCopy: "Kopyala ve başlat",
      close: "Kapat",
      done: "Bitti",
      open: "{{name}} ajanını aç",
      openCopy: "Kopyayı aç",
      details: "Ayrıntılar",
      tryAgain: "Yeniden dene",
      checkAgain: "Yeniden kontrol et",
      goUpload: "Yükle ve taşı",
      cancelMove: "Taşımayı iptal et",
      goUploadCopy: "Yükle ve başlat",
      bringBack: "Geri getir"
    },
    foot: {
      pushed: "{{name}} push edilenler üzerinden çalışacak.",
      close: "Bunu kapatabilirsiniz. Aynı adımlar {{name}} satırında da görünür.",
      signIn: "Önce giriş yapın."
    },
    steps: {
      clone: "{{remote}} klonlanıyor",
      stop: "{{mainOffice}} içinde {{name}} durduruluyor",
      sync: "{{name}} için hafıza, beceriler ve ayarlar kopyalanıyor",
      start: "{{office}} içinde {{name}} başlatılıyor",
      startCopy: "{{office}} içinde kopya başlatılıyor",
      syncSubCopy: "{{name}} burada çalışmaya devam ediyor.",
      stopBack: "{{office}} içinde {{name}} durduruluyor",
      startBack: "{{mainOffice}} içinde {{name}} başlatılıyor",
      startCopyBack: "{{mainOffice}} içinde kopya başlatılıyor",
      syncSubCopyBack: "{{name}} orada çalışmaya devam ediyor.",
      upload: "{{folder}} klasörü yükleniyor",
      update: "{{name}} kopyası güncelleniyor",
      uploadCount: "{{count}} dosyadan {{done}} tanesi",
      stopBothBack: "{{mainOffice}} içindeki {{name}} ve {{office}} içindeki kopyası durduruluyor",
      stopHereBack: "{{mainOffice}} içinde {{name}} durduruluyor",
      startBothBack: "{{mainOffice}} içindeki {{name}} ve {{office}} içindeki kopyası başlatılıyor"
    },
    done: {
      out: {
        title: "{{name}} artık {{office}} içinde.",
        body: "Orada hafızasıyla yeni bir konuşma başlatır. {{mainOffice}} içindeki {{name}} durduruldu; klasörü ve dosyaları olduğu gibi duruyor."
      },
      back: {
        title: "{{name}} yeniden {{mainOffice}} içinde.",
        body: "Burada hafızasıyla yeni bir konuşma başlatır. {{office}} içindeki {{name}} durduruldu.",
        titleHere: "{{name}} artık kopyasının öğrendiklerine sahip.",
        hereKept: "Hafızası kopyalanırken durduruldu ve konuşmasıyla birlikte yeniden başlatıldı.",
        hereNew: "Hafızası kopyalanırken durduruldu ve yeniden başlatıldı. Burada hafızasıyla yeni bir konuşma başlatır.",
        hereFresh: "Burada hafızasıyla yeni bir konuşma başlatır.",
        copy: {
          held: "{{office}} içindeki kopya durduruldu.",
          runningAgain: "{{office}} içindeki kopya yeniden çalışıyor. İkisi aynı konuşmayı paylaşmaz.",
          asItWas: "{{office}} içindeki kopya, önceden olduğu gibi durdurulmuş durumda."
        },
        notStarted: "{{name}}, {{mainOffice}} içinde başlatılmadı. Geri gelenler burada. Satırındaki Başlat düğmesine basın.",
        copyNotHeld: "{{name}} kopyasının durdurulmuş kalması gerektiği {{office}} tarafına iletilemedi. Kopya hâlâ oradaysa o ofisin bir zamanlaması onu başlatabilir.",
        copyNotRestarted: "{{office}} içindeki {{name}} kopyası, hafızası kopyalanırken durduruldu ve orada yeniden başlatılamadı. Geri gelenler burada. Oradaki satırında Başlat düğmesine basın."
      },
      copy: {
        title: "{{office}} içinde ikinci bir {{name}} çalışıyor.",
        body: "{{mainOffice}} içindeki {{name}} çalışmaya devam ediyor. İkisi aynı konuşmayı paylaşmaz."
      },
      copyBack: {
        title: "{{mainOffice}} içinde ikinci bir {{name}} çalışıyor.",
        body: "{{office}} içindeki {{name}} çalışmaya devam ediyor. İkisi aynı konuşmayı paylaşmaz."
      },
      conflict: {
        head1: "1 hafıza dosyası iki tarafta da değişti",
        headN: "{{n}} hafıza dosyası iki tarafta da değişti",
        line: "{{office}} içindeki sürüm orada korundu. Bu bilgisayarın sürümü hâlâ burada:",
        lineBack: "Bu bilgisayardaki sürüm korundu. {{office}} içindeki sürüm hâlâ orada:"
      },
      notWritten: {
        head1: "1 hafıza dosyası taşınmadı",
        headN: "{{n}} hafıza dosyası taşınmadı",
        line: "{{office}} bunları yazamadı, bu yüzden orada değiller:",
        after: "Bunları yeniden denemek için {{name}} ajanını yeniden taşıyın.",
        lineBack: "Bu bilgisayara yazılamadılar, bu yüzden burada eskisi gibi duruyorlar:"
      },
      gone: {
        head1: "Klasördeki 1 dosya taşınmadı",
        headN: "Klasördeki {{n}} dosya taşınmadı",
        line: "Taşıma sürerken silindiler ya da gönderilemeyecek bir şeye dönüştüler:"
      },
      skills: {
        head: "{{name}} ajanının becerileri taşınmadı",
        line: "Uygulama kendisiyle gelen becerileri listeleyemedi, bu yüzden hangilerinin {{name}} ajanına ait olduğunu anlayamadı ve hiçbirini taşımadı. {{name}} ajanının hafızası taşındı. Bu taşımadan önce işaretlemenizi bekleyen beceriler beklemeye devam ediyor."
      }
    },
    row: {
      moving: "Taşınıyor",
      moved: "{{office}} içine taşındı",
      agentMoving: "{{name}} taşınıyor, bu yüzden bu işlem yapılmadı. Taşıma sürüyor. Bittiğinde yeniden deneyin.",
      resultWaits: "{{name}} için bir taşıma bitti.",
      showResult: "Sonucu göster",
      copyThere: {
        stopped: "{{office}} içinde bir kopya kaldı, durdurulmuş",
        running: "{{office}} içinde bir kopya kaldı, çalışıyor",
        unknown: "{{office}} içinde bir kopya kaldı. Çalışıp çalışmadığı bilinmiyor."
      },
      copyOf: "{{mainOffice}} içinden gelen bir {{name}} kopyası.",
      skillsWait1: "{{office}} içinden gelen 1 beceri işaretlemenizi bekliyor.",
      skillsWaitN: "{{office}} içinden gelen {{n}} beceri işaretlemenizi bekliyor.",
      showSkills: "Göster"
    },
    fail: {
      head: {
        clone: "Klonlanamadı.",
        stop: "{{name}} durdurulamadı.",
        sync: "Hafıza kopyalanamadı.",
        start: "{{name}} orada başlatılamadı.",
        startCopy: "Kopya orada başlatılamadı.",
        notReached: "{{office}} ile bağlantı kurulamadı.",
        stopBack: "{{name}} durdurulamadı.",
        syncBack: "Hafıza kopyalanamadı.",
        startBack: "{{name}} burada başlatılamadı.",
        startCopyBack: "Kopya burada başlatılamadı.",
        upload: "Yüklenemedi.",
        setup: "{{name}} orada kurulamadı."
      },
      why: {
        "clone-denied": "{{host}}, {{office}} içinde onun için saklanan token'ı kabul etmedi. Token'ın hâlâ çalıştığını ve bu depoya erişebildiğini kontrol edin ya da {{host}} için Git depoları bağlantısına yeni bir token girin. Sonra yeniden deneyin.",
        "clone-not-found": "{{host}} bu adreste bir depo bulamadı. Adresi ve {{office}} içinde {{host}} için saklanan token'ın bu depoyu görebildiğini kontrol edin.",
        "clone-no-credential": "{{host}} giriş istedi, ancak {{office}} içinde onun için kayıtlı bir giriş yok. O ofiste {{host}} için bir Git depoları bağlantısı ekleyin, sonra yeniden deneyin.",
        "clone-two-credentials": "{{office}} içinde {{host}} için iki Git depoları bağlantısı var, bu yüzden ikisi de kullanılmıyor. Birini kaldırın, sonra yeniden deneyin. Uygulama kaldırılan bir token'ı yeniden gösteremez.",
        "clone-not-https": "Bu deponun adresi bir https adresi değil ve {{office}} yalnızca https üzerinden klonlar. {{folder}} klasörünün git uzak deposunu https adresine çevirin, sonra yeniden deneyin.",
        "clone-no-space": "{{office}} içinde bu depo için yeterli yer yok.",
        "clone-not-reached": "{{office}} içinden {{host}} ile bağlantı kurulamadı. Hiçbir şey klonlanmadı. Yeniden deneyin.",
        "clone-failed": "Klonlama tamamlanmadı. Ayrıntılar bölümünde git'in verdiği yanıt görünür.",
        "sync-refused": "{{name}} ajanının hafızası, becerileri ve ayarları kabul edilmedi.",
        "sync-failed": "{{name}} ajanının hafızası, becerileri ve ayarları kopyalanamadı.",
        "upload-failed": "Klasör bütün olarak gönderilemedi, bu yüzden {{office}} içinde ondan hiçbir şey bırakılmadı.",
        "setup-failed": "{{name}} ajanının hafızası {{office}} içinde kurulamadı. Hiçbir şey klonlanmadı.",
        "clone-commit-gone": "{{name}} ajanının üzerinde durduğu commit artık uzak depoda yok. Hiçbir şey klonlanmadı. Kendi git'inizle {{folder}} klasöründen {{branch}} dalını push edin, sonra yeniden deneyin.",
        "clone-other-project": "{{office}} içindeki {{name}} klasöründe başka bir proje var, bu yüzden içine hiçbir şey klonlanmadı ve içindeki hiçbir şey değiştirilmedi."
      },
      where: {
        neverStopped: "{{name}} taşınmadı. Hiç durmadı ve {{mainOffice}} içinde konuşmasıyla birlikte çalışmaya devam ediyor.",
        startedAgain: "{{name}} taşınmadı. Durduruldu ve {{mainOffice}} içinde konuşmasıyla birlikte yeniden başlatıldı.",
        startedAgainNew: "{{name}} taşınmadı. Durduruldu ve {{mainOffice}} içinde yeniden başlatıldı. Burada hafızasıyla yeni bir konuşma başlatır.",
        notStarted: "{{name}} taşınmadı. Durduruldu ve {{mainOffice}} içinde yeniden başlatılamadı. Oradaki satırında Başlat düğmesine basın.",
        copy: "İkinci bir kopya çalışmıyor. {{name}}, {{mainOffice}} içinde konuşmasıyla birlikte çalışmaya devam ediyor.",
        neverStoppedBack: "{{name}} taşınmadı. Hiç durmadı ve {{office}} içinde konuşmasıyla birlikte çalışmaya devam ediyor.",
        startedAgainBack: "{{name}} taşınmadı. Durduruldu ve {{office}} içinde konuşmasıyla birlikte yeniden başlatıldı.",
        startedAgainNewBack: "{{name}} taşınmadı. Durduruldu ve {{office}} içinde yeniden başlatıldı. Orada hafızasıyla yeni bir konuşma başlatır.",
        notStartedBack: "{{name}} taşınmadı. Durduruldu ve {{office}} içinde yeniden başlatılamadı. Oradaki satırında Başlat düğmesine basın.",
        copyBack: "İkinci bir kopya çalışmıyor. {{name}}, {{office}} içinde konuşmasıyla birlikte çalışmaya devam ediyor.",
        copyArrived: "{{name}} taşınmadı. {{mainOffice}} içinde konuşmasıyla birlikte yeniden çalışıyor. {{office}} içinde durdurulmuş bir {{name}} kopyası var. O kopyayı başlatmak, bu konuşmayı paylaşmayan ikinci bir {{name}} oluşturur.",
        copyArrivedNew: "{{name}} taşınmadı. {{mainOffice}} içinde yeni bir konuşma ve hafızasıyla yeniden başlatıldı. {{office}} içinde durdurulmuş bir {{name}} kopyası var. O kopyayı başlatmak ikinci bir {{name}} oluşturur; ikisi aynı konuşmayı paylaşmaz.",
        copyArrivedNotStarted: "{{name}} taşınmadı. Durduruldu ve {{mainOffice}} içinde yeniden başlatılamadı. Oradaki satırında Başlat düğmesine basın. {{office}} içinde durdurulmuş bir {{name}} kopyası var. O kopyayı başlatmak ikinci bir {{name}} oluşturur; ikisi aynı konuşmayı paylaşmaz.",
        startedAgainPlain: "{{name}} taşınmadı. Kopyası durduruldu ve {{office}} içinde yeniden başlatıldı.",
        stayedStopped: "{{name}} taşınmadı. {{office}} içindeki kopyası bundan önce durdurulmuştu ve hâlâ durdurulmuş durumda."
      },
      projectLeftThere: "Bu taşımanın {{office}} içine getirdiği proje klasörü hâlâ orada.",
      clearOwed: "Bu taşımadan bir şeyler hâlâ {{office}} içinde. Başlatılamaz ve {{office}} ile bir sonraki bağlantıda kaldırılır.",
      here: {
        neverStopped: "{{mainOffice}} içindeki {{name}} hiç durmadı ve konuşmasıyla birlikte çalışmaya devam ediyor.",
        startedAgain: "{{mainOffice}} içindeki {{name}} durduruldu ve konuşmasıyla birlikte yeniden başlatıldı.",
        startedAgainNew: "{{mainOffice}} içindeki {{name}} durduruldu ve yeniden başlatıldı. Burada hafızasıyla yeni bir konuşma başlatır.",
        notStarted: "{{mainOffice}} içindeki {{name}} durduruldu ve yeniden başlatılamadı. Satırındaki Başlat düğmesine basın."
      }
    },
    check: {
      "not-valid": {
        head: "Bu kontrol edilemedi",
        line: "Hata uygulamada, sizin yaptığınız bir şeyde değil. Hiçbir şey taşınmadı."
      },
      "no-agent": {
        head: "{{name}} artık yok",
        line: "Bu pencere açıkken kaldırıldı, bu yüzden taşınacak bir şey yok."
      },
      "no-office": {
        head: "{{office}} artık yok",
        line: "Bu pencere açıkken kaldırıldı, bu yüzden oraya hiçbir şey taşınamaz."
      },
      orchestrator: {
        head: "{{name}} bu ofisin orkestratörüdür ve hiç taşınmaz. Her ofisin kendi orkestratörü vardır."
      },
      assistant: {
        head: "{{name}} asistandır ve hiç taşınmaz."
      },
      moving: {
        head: "{{name}} zaten taşınıyor",
        line: "{{name}} için bir taşıma sürüyor. Bitene kadar bekleyin, sonra yeniden kontrol edin."
      },
      "no-folder": {
        head: "{{folder}} klasörü yok",
        line: "{{name}} ajanının proje klasörü bu bilgisayarda bulunamadı, bu yüzden gönderilecek bir şey yok. Klasörü geri koyun, sonra yeniden kontrol edin."
      },
      "folder-unreadable": {
        head: "{{folder}} içindeki bir klasör okunamıyor",
        line: "{{folder}} içindeki bir klasör okunamıyor, bu yüzden uygulama neyin gönderileceğini bilmiyor. Hiçbir şey gönderilmedi. Kendinize o klasörü okuma izni verin ya da onu {{folder}} dışına taşıyın, sonra yeniden kontrol edin."
      },
      "remote-not-https": {
        head: "Proje henüz orada klonlanamaz",
        line: "{{folder}} klasörünün git uzak deposu bir SSH adresi: {{remote}}. {{office}} yalnızca https üzerinden klonlar. Uzak depoyu deponun https adresine çevirin, sonra yeniden kontrol edin."
      },
      "no-branch": {
        head: "{{folder}} klasörü bir dalda değil",
        line: "Proje bir dalda değil, bir commit üzerinde duruyor. {{folder}} klasörünü bir dala geçirin, sonra yeniden kontrol edin."
      },
      "branch-not-pushed": {
        head: "{{branch}} dalı uzak depoda yok",
        line: "Hiç push edilmedi, bu yüzden {{office}} onu klonlayamaz. Commit edilmemiş olanları commit edin, dalı push edin, sonra yeniden kontrol edin.",
        notCommitted: "Commit edilmemiş:"
      },
      "office-asleep": {
        head: "{{office}} uykuda, bu yüzden hiçbir şey kontrol edilemedi.",
        line: "Onu uyandırın. Uyandığında taşıma yeniden kontrol edilir."
      },
      "office-not-reached": {
        head: "{{office}} ile bağlantı kurulamadı, bu yüzden hiçbir şey kontrol edilemedi."
      },
      "office-refused": {
        head: "{{office}} yanıt verdi ama içinde ne olduğunu söyleyemedi, bu yüzden hiçbir şey kontrol edilemedi.",
        line: "Yeniden kontrol edin."
      },
      "office-too-old": {
        head: "{{office}} bu uygulamadan daha eski",
        line: "{{office}} bu uygulamadan daha eski bir sürüm çalıştırıyor, bu yüzden {{name}} henüz oraya taşınmaz. {{name}}, {{mainOffice}} içinde çalışmaya devam ediyor.",
        lineBack: "{{office}} bu uygulamadan daha eski bir sürüm çalıştırıyor, bu yüzden henüz hiçbir şey geri getirilmez. Hiçbir şey değiştirilmedi."
      },
      "id-taken": {
        head: "{{office}} içinde bu kimliğe sahip bir ajan zaten var",
        line: "{{office}} içinde {{name}} ile aynı kimliğe ({{id}}) sahip bir ajan var ve bu ajan oraya {{mainOffice}} içinden taşınmadı. Uygulama {{name}} ajanını onun yerine koymaz. {{name}}, {{mainOffice}} içinde çalışmaya devam ediyor."
      },
      removing: {
        head: "Oradaki kopya hâlâ kaldırılıyor",
        line: "{{office}} içindeki {{name}} kopyasının kaldırılması başladı ve henüz bitmedi. Yeniden kontrol edin."
      },
      "running-there": {
        head: "{{name}} şu anda orada çalışıyor",
        line: "{{office}} içinde {{name}} ile aynı kimliğe sahip bir ajan çalışıyor. Onu orada durdurun, sonra yeniden kontrol edin."
      },
      "other-project": {
        head: "Oradaki kopyada başka bir proje var",
        line: "{{office}} içindeki {{name}} kopyasının klasörü {{folder}} klasöründeki proje değil, bu yüzden bu taşıma onu kullanmaz ve üzerine yazmaz. {{office}} içindeki o kopyayı kaldırın, sonra yeniden kontrol edin."
      },
      "no-room": {
        head: "Orada yer yok",
        memory: "{{office}} içinde bellek yetersiz. Oradaki bir ajanı durdurun ya da kaldırın, sonra yeniden kontrol edin.",
        cpu: "{{office}} içinde CPU neredeyse tamamen kullanımda. Oradaki bir ajanı durdurun ya da kaldırın, sonra yeniden kontrol edin ya da daha sonra kontrol edin.",
        disk: "{{office}} içinde disk neredeyse dolu. Oradaki dosyaları silin, sonra yeniden kontrol edin."
      },
      engine: {
        head: "Orada {{engine}} için giriş yapılmamış",
        line: "{{office}} içinde bir kez giriş yapın. Bu bilgisayardaki girişi kullanmaz.",
        signIn: "{{engine}} için giriş yap"
      },
      "engine-unknown": {
        head: "{{office}} içinde {{engine}} yok",
        line: "{{name}}, {{engine}} ile çalışıyor ve {{office}} içinde bu motor yok. {{name}}, {{mainOffice}} içinde çalışmaya devam ediyor."
      },
      "copy-needs-stop": {
        head: "Bunun için {{name}} burada durdurulmalı",
        line: '{{folder}} klasörünün git uzak deposu yok, bu yüzden klasör yüklenir. {{name}} commit yaparken gönderilen bir depo bozuk ulaşabilir. "{{mainOffice}} içinde {{name}} durdurulsun" seçeneğini işaretleyin ya da önce {{name}} ajanını burada durdurun. Sonra yeniden kontrol edin.'
      },
      "upload-too-large": {
        head: "{{folder}} klasörü yüklemek için çok büyük"
      },
      "upload-too-many": {
        head: "{{folder}} klasöründe yüklemek için çok fazla dosya var"
      },
      upload: {
        line: "{{count}} dosyada toplam {{size}} var. Sınırlar 1 GB ve 50.000 dosyadır. Hiçbir şey gönderilmedi.",
        lineNoCount: "Sınırlar 1 GB ve 50.000 dosyadır. Hiçbir şey gönderilmedi.",
        heaviest: "İçindeki en büyük klasörler:",
        heavy: "{{name}}, {{size}}",
        after: "Bunlardan birini {{folder}} dışına taşıyın ya da klasörü https uzak deposu olan bir git deposu yapın. Sonra yeniden kontrol edin."
      },
      branchNew: {
        head: "{{branch}} dalı henüz uzak depoda yok",
        line: "{{office}}, {{remoteBranch}} dalını klonlar ve orada onun üzerine {{branch}} dalını oluşturur. {{branch}} dalının kendine ait commit'i yok, bu yüzden geride commit kalmaz."
      },
      copyThere: {
        head: "{{office}} içinde zaten bir {{name}} kopyası var.",
        line: "Bu taşıma o kopyayı kullanır. Hafızası güncellenir. Hiçbir şey yeniden klonlanmaz: oradaki proje klasörü olduğu gibi kalır ve {{name}} daha yeni işleri almak için orada pull yapar.",
        lineFolder: "Bu taşıma o kopyayı kullanır. Hafızası güncellenir. Hiçbir şey yeniden yüklenmez: oradaki proje klasörü yüklendiği gibi kalır. {{name}} tarafından orada yapılan değişiklikler bu klasöre geri gelmez ve buradaki daha yeni işler oraya gitmez."
      },
      "setting-up": {
        head: "{{name}} hâlâ kuruluyor",
        line: "Bu bilgisayarda {{name}} için bir kurulum ya da giriş bekliyor. Bunu burada tamamlayın, sonra yeniden kontrol edin."
      },
      "no-copy-there": {
        head: "{{office}} içinde geri getirilecek bir {{name}} kopyası yok",
        line: "Kopya orada kaldırıldı ya da hiç ulaşmadı. Burada hiçbir şey değiştirilmedi."
      }
    },
    checking: {
      head: "Taşımadan önce kontrol ediliyor",
      out: "Bu bilgisayardaki {{folder}} okunuyor ve {{office}} içinde zaten ne olduğu ve {{engine}} için orada giriş yapılıp yapılmadığı soruluyor. Bu bir dakika kadar sürebilir.",
      back: "{{office}} içindeki {{name}} kopyası soruluyor ve bu bilgisayardaki {{folder}} okunuyor. Bu bir dakika kadar sürebilir."
    },
    upload: {
      what: {
        head: "{{folder}} klasörü bir git deposu değil",
        line: "Bunun yerine klasör {{office}} içine yüklenir. {{name}} tarafından orada yapılan değişiklikler bu klasöre geri gelmez. İşler yalnızca git üzerinden geri gelir."
      },
      noRemote: {
        head: "{{folder}} klasörünün git uzak deposu yok",
        line: "Bunun yerine klasör, git geçmişiyle birlikte {{office}} içine yüklenir. {{name}} tarafından orada yapılan değişiklikler bu klasöre geri gelmez. İşlerin geri gelmesi için taşımadan önce https adresli bir uzak depo ekleyin ve push yapın."
      },
      label: "Yüklenecek klasör",
      hiveCopy: "Bulut, bu klasörün ofis notlarının ve hafızasının bir kopyasını alır. Bu kopya taşımadan sonra güncellenmez.",
      size: "{{count}} dosyada {{size}}.",
      down: "{{name}} yükleme boyunca durdurulur ve bu sürede çalışmaz. Büyük bir klasör dakikalar sürer. Yükleme sırasında iptal edebilirsiniz: {{name}} bu durumda burada yeniden başlatılır.",
      warn: {
        title: "Klasördeki her şey gönderilir, .env gibi gizli dosyalar da.",
        body: "Bu dosyalardaki anahtarlar {{office}} içinde yer alacak."
      },
      leftOut: {
        head1: "1 dosya dışarıda bırakılıyor",
        headN: "{{n}} dosya dışarıda bırakılıyor",
        overCap: "50 MB üzeri",
        closedName: "bu ada sahip bir dosya asla gönderilmez",
        after: "Boş klasörler ve bağlantılar gönderilmez. Program olarak çalıştırılabilen bir dosya bu izin olmadan ulaşır.",
        link: "bir bağlantı",
        notAFile: "normal bir dosya değil",
        badName: "gönderilemeyen bir ad",
        tooLong: "adı ya da yolu çok uzun",
        badCharacter: "adındaki bir karakter gönderilemiyor",
        linkedWorktree: "bu klasörün kendi işi değil, başka bir projenin git çalışma ağacı",
        palaceCopy: "bu bilgisayarın hafıza deposunun eski bir kopyası ya da kilidi",
        icloudOnly: "yalnızca iCloud'da, bu Mac'te değil"
      }
    },
    limits: {
      lfs: {
        head: "Git LFS ile tutulan büyük dosyalar",
        line: "Dosyaların kendisi değil, küçük işaretçi dosyaları olarak ulaşırlar."
      },
      gitSettings: {
        head: "Bu bilgisayardaki Git ayarları",
        line: "Yalnızca buradaki git ayarlarınızda tanımlı bir proxy ya da sertifika {{office}} içinde kullanılmaz."
      }
    },
    cancelled: {
      line: "Taşıma iptal edildi. {{name}} hiç durmadı ve {{mainOffice}} içinde çalışmaya devam ediyor.",
      head: "Taşıma iptal edildi.",
      startedAgain: "{{name}}, {{mainOffice}} içinde konuşmasıyla birlikte yeniden başlatıldı.",
      startedAgainNew: "{{name}}, {{mainOffice}} içinde yeniden başlatıldı. Burada hafızasıyla yeni bir konuşma başlatır.",
      notStarted: "{{name}} durduruldu ve {{mainOffice}} içinde yeniden başlatılamadı. Oradaki satırında Başlat düğmesine basın.",
      office: {
        cleared: "{{office}} içinde bu taşımadan hiçbir şey kalmadı.",
        owed: "{{office}} ile bağlantı kurulamadı, bu yüzden gönderilenler şimdilik orada duruyor. Başlatılamaz ve {{office}} ile bir sonraki bağlantıda kaldırılır.",
        copyStays: "{{office}} içinde zaten bulunan {{name}} kopyası, hafızası güncellenmiş olarak olduğu gibi orada kalır."
      }
    },
    menu: {
      runIn: "Şurada çalıştır",
      setUp: "Kur",
      head: "{{name}} için çalıştırma yeri",
      bringBack: "Geri getir"
    },
    cancelling: "İptal ediliyor. {{office}} içindeki klonlamanın bitmesi bekleniyor.",
    cutOff: {
      head: "Munder Difflin kapandığında {{name}} için yapılan bir taşıma yarıda kesildi.",
      nothing: "{{office}} içinde ondan hiçbir şey kalmadı.",
      copy: "{{office}} içinde bir {{name}} kopyası kaldı.",
      notReached: "{{office}} ile henüz bağlantı kurulamadı, bu yüzden taşımadan orada neyin kaldığı bilinmiyor.",
      ok: "Tamam"
    },
    back: {
      here: {
        runs: "{{name}}, {{mainOffice}} içinde çalışıyor. Hafızası kopyalanırken burada durdurulur ve konuşmasıyla birlikte yeniden başlatılır.",
        runsCustom: "{{name}}, {{mainOffice}} içinde çalışıyor. Hafızası kopyalanırken burada durdurulur ve yeni bir konuşmayla yeniden başlatılır.",
        stopped: "Hafızası kopyalandıktan sonra {{name}}, {{mainOffice}} içinde yeni bir konuşmayla başlatılır."
      },
      there: {
        ticked: "Kopya {{office}} içinde durdurulmuş olarak kalır. O ofisin zamanlamaları onu başlatmaz.",
        notTicked: "Hafızası kopyalandıktan sonra kopya {{office}} içinde çalışmaya devam eder. Böylece biri burada, biri orada iki {{name}} çalışır ve aynı konuşmayı paylaşmazlar.",
        notTickedStopped: "{{office}} içindeki kopya durdurulmuş durumda ve bu taşıma onu başlatmaz. O ofisin bir zamanlaması onu daha sonra yine de başlatabilir."
      },
      project: {
        folderHead: "Proje klasörü {{office}} içinde kalır.",
        folderLine: "Klasör yüklenmişti, bu yüzden {{name}} tarafından orada yapılan değişiklikler {{folder}} klasörüne geri gelmez."
      }
    },
    skills: {
      head1: "1 beceri geri geldi",
      headN: "{{n}} beceri geri geldi",
      line: "Siz işaretleyene kadar {{name}} bunları burada kullanmaz. İşaretlemediğiniz değişmiş bir beceri, {{name}} ajanının burada sahip olduğu hâliyle kalır.",
      rowNew: "{{skill}} · Yeni",
      rowChanged: "{{skill}} · Değişti",
      take: "İşaretli becerileri kullan",
      taken: "{{name}} artık burada bunları kullanıyor:",
      left1: "1 beceri hâlâ bekliyor. {{name}} onu burada kullanmıyor.",
      leftN: "{{n}} beceri hâlâ bekliyor. {{name}} bunları burada kullanmıyor.",
      refused: {
        head1: "1 beceri alınmadı ve hâlâ bekliyor",
        headN: "{{n}} beceri alınmadı ve hâlâ bekliyor",
        line: "{{name}} ajanının buradaki kendi becerileri olduğu gibi duruyor.",
        "changed-here": "{{skill}}: geri geldiğinden beri bu bilgisayarda değişti, bu yüzden üzerine yazılmıyor",
        link: "{{skill}}: buradaki yerine bir bağlantı üzerinden ulaşılıyor ve uygulama bağlantılar üzerinden yazmaz",
        "too-large": "{{skill}}: uygulamanın tek bir dosya için yazdığı boyuttan büyük",
        "write-failed": "{{skill}}: yazılamadı. Yeniden deneyin."
      },
      noneTaken: "Hiçbir beceri alınmadı ve hepsi hâlâ bekliyor. Yeniden deneyin.",
      lineNew1: "Siz işaretleyene kadar {{name}} onu burada kullanmaz.",
      lineChanged1: "Siz işaretleyene kadar {{name}} onu burada kullanmaz. O zamana kadar beceri, {{name}} ajanının burada sahip olduğu hâliyle kalır.",
      title: "{{name}} için bekleyen beceriler",
      waits1: "1 beceri hâlâ bekliyor",
      waitsN: "{{n}} beceri hâlâ bekliyor"
    },
    remove: {
      menu: "Bu kopyayı kaldır",
      title: "Bu {{name}} kopyası kaldırılsın mı?",
      button: "Kopyayı kaldır",
      buttonAgain: "Yeniden kaldır",
      what: {
        both: "Kopyanın {{office}} içindeki hafızası ve proje klasörü silinir.",
        memoryOnly: "Kopyanın {{office}} içindeki hafızası silinir. Hiçbir proje klasörü silinmez.",
        elsewhere: "Bu kopyanın çalıştığı klasör olduğu gibi bırakılır ve içine bakılmadı.",
        neverArrived: "Bu kopya hiç ulaşmadı. Yalnızca taşımasının {{office}} içine getirdikleri silinir.",
        halfRemoved: "Bu kopyanın kaldırılması başladı ama bitmedi. {{office}} içinde ondan kalanlar silinir.",
        notTouched: "{{mainOffice}} içindeki {{name}} etkilenmez."
      },
      lost: {
        head: "Push edilmemiş iş silinecek.",
        headNoCheck: "Push edilmemiş iş kontrol edilemedi.",
        headAlso: "Bu kopyayla birlikte silinenler",
        onlyHere: "Yalnızca bu kopyada var.",
        notRepo: "Kopyanın proje klasörü uzak deposu olan bir git deposu değil, bu yüzden orada içinde nelerin değiştiği listelenemez. Hepsi silinir.",
        notChecked: "Kopyanın proje klasörü kontrol edilemedi. İçinde hiç push edilmemiş iş, klasörle birlikte silinir.",
        memory: "Bu kopyanın son geri taşınmasından bu yana öğrendikleri onunla birlikte silinir.",
        mail1: "Kopyanın gelen kutusunda 1 okunmamış mesaj.",
        mailN: "Kopyanın gelen kutusunda {{n}} okunmamış mesaj.",
        mailUnknown: "Varsa, kopyanın gelen kutusundaki okunmamış mesajlar. Sayılamadılar.",
        files1: "Kopyanın klasöründe, hiçbir taşımanın götürmediği 1 dosya (bir not ya da plan gibi).",
        filesN: "Kopyanın klasöründe, hiçbir taşımanın götürmediği {{n}} dosya (notlar ve planlar gibi).",
        filesUnknown: "Varsa, kopyanın klasöründe hiçbir taşımanın götürmediği dosyalar (notlar ve planlar gibi). Sayılamadılar."
      },
      skills1: "{{office}} içinden dönen 1 beceri hâlâ onay işaretinizi bekliyor. Bu beceri atılır.",
      skillsN: "{{office}} içinden dönen {{n}} beceri hâlâ onay işaretinizi bekliyor. Bunlar atılır.",
      changed: "Bu yeniden denetlendi ve değişmiş. Hiçbir şey silinmedi. Okuyun, ardından kopyayı kaldırın.",
      wait: {
        asking: "Neyin silineceği denetleniyor",
        removing: "Kopya kaldırılıyor"
      },
      running: {
        head: "Bu kopya çalışıyor",
        line: "Önce durdurun, ardından kaldırın."
      },
      moving: {
        head: "Bu kopya taşınıyor",
        line: "Taşıma bittiğinde kaldırın."
      },
      notReached: {
        head: "{{office}} ile bağlantı kurulamadı",
        line: "Bağlantı kurulana kadar bu kopya kaldırılamaz. Hiçbir şey silinmedi."
      },
      gone: {
        head: "Bu kopya zaten yok",
        line: "{{office}} içinde artık {{name}} adlı ajanın kopyası yok. Kaldırılacak bir şey yok."
      },
      faultAsk: {
        head: "Bu denetlenemedi"
      },
      faultPress: {
        head: "Kopya kaldırılamadı"
      },
      fault: {
        line: "Sorun yaptığınız bir şeyden kaynaklanmıyor. Hiçbir şey silinmedi.",
        lineNotKnown: "Sorun yaptığınız bir şeyden kaynaklanmıyor. Herhangi bir kısmının silinip silinmediği bilinmiyor."
      },
      busy: "Bu kopya şu anda meşgul, bu yüzden kaldırılmadı. Hiçbir şey silinmedi. Birazdan yeniden deneyin.",
      agentMoving: "{{name}} taşınıyor, bu yüzden kopyası kaldırılmadı. Taşıma sürüyor. Bittiğinde yeniden deneyin.",
      notRemoved: {
        head: "Kopya tamamen kaldırılmadı",
        list: "Silinmeyenler:",
        after: "Başlatılamaz. Sonlandırmak için yeniden kaldırın."
      },
      left: {
        project: "proje klasörü",
        memory: "hafızası",
        row: "{{office}} içindeki satırı",
        base: "{{office}} içinde tutulan hafıza kaydı"
      },
      projectLeft: "Kopya kaldırıldı. Bir proje klasörü hâlâ {{office}} içinde; silinmedi.",
      noAnswer: {
        head: "{{office}} yanıt vermedi",
        line: "Kopyanın kaldırılıp kaldırılmadığı bilinmiyor."
      }
    }
  },
  office: {
    main: "Ana ofis",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "Bu düzenleyici {{office}} içindeki dosyaları gösteriyor.",
        body: "Açıldığı pencere artık başka bir ofisi gösteriyor."
      },
      closeUnsaved: {
        head: "Kapatılmadı.",
        body: "Bu penceredeki dosyalarda kaydedilmemiş değişiklikler var. Kaydedin, ardından kapatın.",
        button: "Kaydetmeden kapat"
      }
    },
    screen: {
      mainOnly: {
        head: "Bu ekran yalnızca {{mainOffice}} içindir.",
        body: "{{office}} penceresinde gösterilmez. Orkestratör dahil {{office}} ajanları bu pencerenin ajan listesinde."
      }
    },
    classic: {
      greyed: "Klasik yalnızca {{mainOffice}} içinde çalışır. Önce {{mainOffice}} görünümüne geçin."
    },
    notYet: {
      hint: "Ofiste henüz yok",
      sentence: "Ofiste henüz kullanılamıyor.",
      add: {
        head: "Ofis içinde henüz ajan eklenemiyor.",
        body: "Buraya bir ajan getirmek için {{mainOffice}} görünümüne geçin ve oradaki bir ajanda Şurada çalıştır seçeneğini kullanın.",
        button: "{{mainOffice}} görünümüne geç"
      }
    },
    agentMenu: {
      tools: "Araçlar (MCP)",
      role: "Rolü değiştir",
      engine: "Motoru veya modeli değiştir",
      connections: "Bağlantılar",
      remove: "Kaldır"
    },
    action: {
      notRunning: {
        head: "{{office}} çalışmıyor.",
        body: "Hiçbir şey değişmedi. Ofisi başlatın, ardından yeniden deneyin."
      },
      asleep: {
        head: "{{office}} uykuda.",
        body: "Hiçbir şey değişmedi. Ofisi uyandırın, ardından yeniden deneyin."
      },
      notReached: {
        head: "{{office}} ile bağlantı kurulamadı.",
        body: "Hiçbir şey değişmedi. Birazdan yeniden deneyin.",
        ended: "Hiçbir şey değişmedi."
      },
      refused: {
        head: "Yapılmadı.",
        body: "{{office}} bunu yapmadı ve hiçbir şey değişmedi. Yeniden deneyin."
      },
      failed: {
        head: "{{office}} bunu tamamlayamadı."
      },
      noAnswer: {
        head: "{{office}} yanıt vermedi.",
        body: "Bunun yapılıp yapılmadığı bilinmiyor. Görmek için {{name}} adlı ajanın menüsünü yeniden açın.",
        rename: "Adın değişip değişmediği bilinmiyor. Ajanın satırı şu anki adını gösteriyor."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "Pro lisansınız için bir ödeme gerçekleşmedi."
    },
    awaitingCard: {
      title: "Pro lisansınız bir ödeme kartı bekliyor."
    },
    unchecked: {
      title: "Munder Difflin, Pro lisansınızı 14 gündür denetleyemedi.",
      note: "Bu bilgisayar çevrimiçiyken her 15 dakikada bir yeniden sorar.",
      checkAgain: "Yeniden denetle"
    },
    confirmed: {
      title: "Pro lisansınız onaylandı.",
      body: "Yeniden PRO'ya geçebilirsiniz."
    },
    gone: {
      title: "Bu bilgisayarda artık Pro lisans anahtarınız yok.",
      note: "Anahtar değiştirildi, başka bir bilgisayara taşındı ya da bu bilgisayardan serbest bırakıldı."
    },
    ended: {
      title: "Pro lisansınız sona erdi.",
      body: "Munder Difflin artık Klasik modda.",
      cloudExport: "O zamana kadar son dışa aktarımını Ayarlar bölümünden indirebilirsiniz.",
      openSettings: "Ayarları aç",
      cloudStopped: "Cloud Office'iniz {{stopped}} tarihinde durdu. İçindeki her şey {{deleted}} tarihine kadar saklanır ve o tarihe kadar Pro yenilenmezse silinir.",
      cloudOfficeStopped: "{{stopped}} tarihinde durduruldu. Cloud Office’i yeniden eklemezseniz {{deleted}} tarihinde silinir.",
      cloudDeleted: "Cloud Office'iniz ve içindeki her şey {{deleted}} tarihinde silindi."
    }
  },
  cloud: {
    held: {
      chip: "{{count}} bekliyor",
      text: "Bekliyor: {{name}} adlı ajanın giriş kutusunda metin var. Kutu boşaldığında bu mesaj yazılır.",
      textHead: 'Bekliyor: {{name}} adlı ajanın giriş kutusunda "{{head}}" var. Kutu boşaldığında bu mesaj yazılır.',
      unread: "Bekliyor: ofis, {{name}} adlı ajanın giriş kutusunun boş olup olmadığını göremiyor. Oraya gönderilen bir sonraki mesajdan sonra yazılır.",
      unknown: "Bekliyor: ofis, {{name}} adlı ajanın ne yaptığını henüz bilmiyor. Ajanın bir sonraki adımından sonra yazılır.",
      paused: "Bekliyor: {{name}} için teslimatlar kapalı.",
      question: "Bekliyor: {{name}} adlı ajanın ekranında açık bir soru var. Soru yanıtlandığında yazılır.",
      menu: "Bekliyor: {{name}} adlı ajanın ekranında bir menü açık. Menü kapandığında yazılır.",
      codexScreen: "Bekliyor: {{name}} adlı ajanın ekranında istem değil, bir Codex paneli görünüyor. İstem geri geldiğinde yazılır.",
      moment: "Kısa bir bekleme: bu, birazdan {{name}} adlı ajana yazılır.",
      working: "Bekliyor: {{name}} adlı ajan şu an çalışıyor. Sırası bittiğinde yazılır.",
      unconfirmed: "Henüz onaylanmadı: ofis bu mesajı {{name}} adlı ajan için tuttuğunu bildirmedi. Yazılana kadar burada kalır.",
      notTaken: "Onaylanmadı: bu, {{name}} adlı ajana yazıldı ama alındığına dair bir işaret yok. Kendiliğinden yeniden yazılmaz; Yine de gönder onu bir kez daha yazar.",
      now: {
        title: "Bu mesajı, ne beklerse beklesin, şimdi {{name}} adlı ajana yaz. Birinin giriş kutusunda bıraktıkları önce mesaj kutunuza gelir.",
        done: "Bu mesaj şimdi {{name}} adlı ajana yazılıyor.",
        doneKept: "{{name}} adlı ajanın giriş kutusu temizlendi, içindekiler mesaj kutunuzda. Bu mesaj şimdi {{name}} adlı ajana yazılıyor.",
        waitsKept: "{{name}} adlı ajanın giriş kutusu temizlendi, içindekiler mesaj kutunuzda, ama bu mesaj hâlâ bekliyor. Nedeni altındaki satırda.",
        typed: "Bu mesaj {{name}} adlı ajana zaten yazıldı.",
        gone: "{{name}} adlı ajan çalışmıyor, bu yüzden bu mesaj bir sonraki başlatmayı bekliyor.",
        busy: "Ofis şu anda {{name}} adlı ajana yazıyor. Birazdan yeniden deneyin.",
        unread: "Ofis {{name}} adlı ajanın giriş kutusunu göremiyor, bu yüzden hiçbir şey yazılmadı. Bu mesaj hâlâ bekliyor.",
        not: "Bu mesaj yazılmadı, bu yüzden hâlâ {{name}} adlı ajanı bekliyor.",
        old: "Cloud Office'iniz daha eski bir sürüm çalıştırıyor ve henüz tek bir mesajı hemen gönderemiyor. Bu mesaj hâlâ {{name}} adlı ajanı bekliyor.",
        oldTitle: "Cloud Office'iniz daha eski bir sürüm çalıştırıyor ve bunu henüz yapamıyor."
      },
      edit: {
        title: "Bu mesajı değiştirmek için mesaj kutunuza geri alın, sonra yeniden gönderin. {{name}} adlı ajan siz gönderene kadar almaz.",
        done: "Geri alındı. İçindekiler mesaj kutunuzda. Değiştirip yeniden gönderin. {{name}} adlı ajan siz gönderene kadar almaz.",
        old: "Cloud Office'iniz daha eski bir sürüm çalıştırıyor ve henüz mesajları geri alamıyor. Bu mesaj hâlâ {{name}} adlı ajanı bekliyor.",
        oldTitle: "Cloud Office'iniz daha eski bir sürüm çalıştırıyor ve henüz mesajları geri alamıyor."
      },
      cancel: {
        title: "Bu mesajı iptal et. {{name}} adlı ajan bunu almaz.",
        done: "İptal edildi. {{name}} adlı ajan bu mesajı almayacak.",
        gone: "Bu mesaj artık {{name}} adlı ajanı beklemiyor.",
        typed: "Bu mesaj {{name}} adlı ajana zaten yazıldı, bu yüzden iptal edilemez.",
        busy: "Bu mesaj şu anda {{name}} adlı ajana yazılıyor, bu yüzden iptal edilmedi.",
        not: "Cloud Office'iniz bu mesajı iptal etmedi, bu yüzden mesaj hâlâ {{name}} adlı ajanı bekliyor.",
        old: "Cloud Office'iniz daha eski bir sürüm çalıştırıyor ve henüz mesaj iptal edemiyor. Bu mesaj hâlâ {{name}} adlı ajanı bekliyor.",
        oldTitle: "Cloud Office'iniz daha eski bir sürüm çalıştırıyor ve henüz mesaj iptal edemiyor.",
        local: "Bu listeden kaldırıldı. Cloud Office'iniz yanıt vermeden önce gönderildi, bu yüzden yine de {{name}} adlı ajana ulaşabilir."
      },
      anyway: {
        button: "Yine de gönder",
        workingTitle: "Bu mesajı {{name}} adlı ajana şimdi, çalışırken yaz",
        againTitle: "Bu mesajı {{name}} adlı ajana bir kez daha yaz. Önce terminalini kontrol edin: zaten girmiş olabilir.",
        againDone: "Bu mesaj şimdi {{name}} adlı ajana yeniden yazılıyor.",
        workingDone: "Bu mesaj {{name}} adlı ajana şimdi, çalışırken yazılıyor.",
        workingWaits: "Bu mesaj hâlâ {{name}} adlı ajanı bekliyor. Nedeni altındaki satırda.",
        busy: "Kutu temizleniyor…",
        title: "{{name}} adlı ajanın giriş kutusunu temizler, içindekileri mesaj kutunuza taşır, ardından bu mesajı gönderir",
        done: "{{name}} adlı ajanın giriş kutusu temizlendi. İçindekiler mesaj kutunuzda ve sırada bu mesaj yazılır.",
        doneWaits: "{{name}} adlı ajanın giriş kutusu temizlendi ama o zamandan beri oraya bir tuşa basıldı, bu yüzden bu mesaj bekliyor. İçindekiler mesaj kutunuzda.",
        doneEmpty: "{{name}} adlı ajanın giriş kutusu artık boş ve sırada bu mesaj yazılır.",
        still: "{{name}} adlı ajanın giriş kutusunda hâlâ metin var, bu yüzden bu mesaj bekliyor.",
        stillKept: "{{name}} adlı ajanın giriş kutusunda hâlâ metin var, bu yüzden bu mesaj bekliyor. İçindekiler mesaj kutunuzda.",
        gone: "{{name}} adlı ajanın terminali çalışmıyor, bu yüzden hiçbir şey temizlenmedi.",
        goneKept: "Giriş kutusu temizlenirken {{name}} adlı ajanın terminali durdu. İçindekiler mesaj kutunuzda.",
        not: "{{name}} adlı ajanın giriş kutusu temizlenmedi, bu yüzden bu mesaj bekliyor.",
        notKept: "{{name}} adlı ajanın giriş kutusu temizlenmedi, bu yüzden bu mesaj bekliyor. İçindekiler mesaj kutunuzda."
      }
    },
    agent: {
      read: {
        inbox: "{{name}} adlı ajanın gelen kutusu {{office}} içinden okunuyor",
        tasks: "{{name}} adlı ajanın görevleri {{office}} içinden okunuyor",
        temps: "Geçici ajanlar {{office}} içinden okunuyor",
        history: "{{name}} adlı ajanın geçmişi {{office}} içinden okunuyor",
        details: "{{name}} adlı ajanın ayrıntıları {{office}} içinden okunuyor"
      },
      stale: {
        word: "Önceden kalma.",
        inbox: "{{name}} adlı ajanın gelen kutusu az önce okunamadı. Bu liste {{time}} itibarıyla.",
        tasks: "{{name}} adlı ajanın görevleri az önce okunamadı. Bu liste {{time}} itibarıyla.",
        temps: "Geçici ajanlar az önce okunamadı. Bu liste {{time}} itibarıyla.",
        history: "{{name}} adlı ajanın geçmişi az önce okunamadı. Bu, {{time}} itibarıyla.",
        details: "{{name}} adlı ajanın ayrıntıları az önce okunamadı. Bunlar {{time}} itibarıyla. {{office}} yanıt verene kadar burada hiçbir şey değiştirilemez."
      },
      none: {
        inbox: "{{name}} adlı ajanın gelen kutusu {{office}} içinden okunamadı.",
        tasks: "{{name}} adlı ajanın görevleri {{office}} içinden okunamadı.",
        temps: "Geçici ajanlar {{office}} içinden okunamadı.",
        history: "{{name}} adlı ajanın geçmişi {{office}} içinden okunamadı.",
        details: "{{name}} adlı ajanın ayrıntıları {{office}} içinden okunamadı."
      },
      readAgain: "Yeniden oku",
      readOnly: "{{office}} yanıt verene kadar salt okunur.",
      ideOff: "{{office}} içindeki dosyalar IDE'de açılmaz.",
      box: {
        paused: "geri gelene kadar yazma duraklatıldı",
        offline: "bu bilgisayar çevrimdışı",
        hint: "{{office}} içindeki gelen kutusuna gider",
        delivering: "Teslim ediliyor",
        delivered: "{{office}} içindeki {{name}} adlı ajanın gelen kutusuna teslim edildi.",
        notDelivered: {
          word: "Teslim edilmedi.",
          unreachable: "{{office}} ile bağlantı kurulamadı. Mesajınız hâlâ kutuda.",
          refused: "{{office}} mesajı almadı. Mesajınız hâlâ kutuda."
        },
        unconfirmed: {
          word: "Onaylanmadı.",
          text: "{{office}} zamanında yanıt vermedi. Mesaj ulaşmış olabilir, bu yüzden yeniden göndermeyin: yazılana kadar yukarıdaki listede kalır."
        },
        notSteered: {
          word: "Yönlendirilemedi.",
          text: "{{office}} bunu almadı. Mesajınız hâlâ kutuda."
        },
        why: {
          starting: "{{office}} başlatılıyor. Hazır olduğunda gönderin.",
          link: "{{office}} ile bağlantı yok. Nedeni, ajan listesindeki başlığında yazıyor.",
          signIn: "Önce {{office}} içinde {{engine}} için giriş yapın.",
          agentStopped: "{{name}} durduruldu. Ajan listesinden başlatın.",
          agentStarting: "{{name}} başlatılıyor. Hazır olduğunda gönderin."
        }
      },
      tooOld: "{{office}} bunun için güncellenmeli.",
      notRunning: "{{name}} çalışmıyor.",
      compactHeld: "{{name}} meşgul, bu yüzden hiçbir şey sıkıştırılmadı. Boş olduğunda yeniden deneyin.",
      compactFailed: "{{name}} sıkıştırılamadı. Yeniden deneyin."
    },
    teamInactive: "Ekibiniz şu anda etkin değil, bu yüzden ekibin Cloud Office'i kullanılamıyor. Ekip yöneticinize sorun.",
    none: {
      line: "Henüz bir Cloud Office'iniz yok."
    },
    open: {
      button: "Cloud Office'i aç",
      short: "Aç",
      line: "Cloud Office'iniz çalışıyor. Ajanlarınızı görmek için açın.",
      failed: {
        noDevice: "Hesabınız şu anda bu bilgisayardan gelen istekleri kabul etmiyor. Bu bilgisayarı onaylayın, ardından yeniden deneyin.",
        noAccess: "Bu hesabın şu anda bir Cloud Office'i yok.",
        other: "Cloud Office'iniz açılamadı. Birazdan yeniden deneyin."
      }
    },
    "export": {
      head: "{{day}} tarihli dışa aktarım",
      what: "Yaklaşık {{size}}. Ofisinizin ajanları, onların hafızası ve ofisin projeleri tek bir .tar dosyasında.",
      left: "Girişler ve kayıtlı anahtarlar bunun içinde değil. Ofis ve bu dışa aktarım {{deleted}} tarihinde silinir.",
      download: "İndir",
      fileName: "Cloud Office {{day}}.tar",
      progress: "{{done}} / yaklaşık {{size}}",
      saved: "{{folder}} klasörüne {{file}} adıyla kaydedildi.",
      savedChip: "Kaydedildi",
      failed: {
        word: "Dışa aktarım indirilemedi.",
        noAnswer: "Sunucumuz yanıt vermedi. Hiçbir şey kaydedilmedi.",
        stopped: "İndirme bitmeden durdu. Şimdiye kadar kaydedilen kısım kaldırıldı."
      },
      altered: {
        word: "Bu dışa aktarım doğrulanamadı.",
        text: "Gelen dosya {{day}} tarihinde kaydedilenle aynı değil, bu yüzden dosya saklanmadı.",
        ifSame: "Aynı uyarı yine çıkarsa support@harnessmd.com adresine yazın."
      },
      space: {
        word: "Yeterli alan yok.",
        darwin: "Kaydetmek için bu Mac'te yaklaşık {{size}} boş alan gerekiyor.",
        other: "Kaydetmek için bu bilgisayarda yaklaşık {{size}} boş alan gerekiyor."
      },
      none: {
        head: "İndirilecek bir dışa aktarım yok.",
        text: "Cloud Office'iniz durmadan önce hiçbir dışa aktarımı tamamlanmadı."
      },
      writeToUs: "support@harnessmd.com adresine yazın."
    },
    settings: {
      licenceStopped: "{{stopped}} tarihinde durduruldu. Pro yenilenmezse {{deleted}} tarihinde silinir.",
      officeStopped: "{{stopped}} tarihinde durduruldu. Cloud Office’i yeniden eklemezseniz {{deleted}} tarihinde silinir.",
      licenceDeleted: "{{deleted}} tarihinde silindi.",
      chip: {
        stopped: "Durduruldu",
        deleted: "Silindi"
      }
    },
    size: {
      title: "Boyut",
      intro: "Cloud Office'inizin makinesinin boyutu. Sonsuza dek çalışır.",
      cpu: "CPU",
      memory: "Bellek",
      disk: "Disk",
      cpuValue_one: "1 vCPU",
      cpuValue_other: "{{count}} vCPU",
      gb: "{{count}} GB",
      diskNote: "Disk yalnızca büyür. Küçültülemez.",
      smaller: "Şu ankinden küçük",
      cost: "Fly fiyatlarıyla ayda yaklaşık {{cost}}",
      costWhy: "Fly tarafından yayımlanan fiyatlara göre bir tahmin ({{date}} tarihinde okundu).",
      fits: "Sabit bir ajan sayısı yok: daha büyük bir boyuta daha çok ajan sığar.",
      now: "Şu an: {{cpu}}, {{memory}} bellek, {{disk}} disk.",
      button: "Yeniden boyutlandır",
      confirm: {
        title: "Cloud Office'iniz yeniden boyutlandırılsın mı?",
        fromTo: "{{from}} boyutundan {{to}} boyutuna.",
        restartTitle: "Yeniden başlar.",
        restart: "Cloud Office'iniz CPU'yu veya belleği değiştirmek için yeniden başlar. Bu birkaç saniye sürer; açıldığında ajanları geri gelir.",
        growRestartTitle: "Yeniden başlayabilir.",
        growRestart: "Fly, diski büyütmek için bazen Cloud Office'inizi yeniden başlatır. Bu birkaç saniye sürer; açıldığında ajanları geri gelir.",
        growTitle: "Disk yalnızca büyür.",
        grow: "Bundan sonra disk {{disk}} boyutunun altına küçültülemez."
      },
      busy: "Cloud Office'iniz yeniden başlıyor. Birkaç saniye içinde geri gelir.",
      busyDisk: "Cloud Office'inizin diski büyüyor. Birkaç saniyeliğine yeniden başlayabilir.",
      chip: "Yeniden boyutlandırılıyor",
      doneTitle: "Yeniden boyutlandırıldı.",
      done: "Cloud Office'inizde artık {{cpu}}, {{memory}} bellek ve {{disk}} disk var.",
      refused: {
        title: "Yeniden boyutlandırılmadı.",
        busy: "Cloud Office'iniz başka bir değişiklikle meşgul. Olduğu gibi kaldı. Bir dakika sonra yeniden deneyin.",
        tooSmall: "Disk şu anki boyutu olan {{disk}} değerinin altına küçültülemez. Olduğu gibi kaldı.",
        off: "Yeniden boyutlandırma kapalı. Cloud Office'iniz olduğu gibi kaldı.",
        fly: "Fly değişikliği reddetti. Cloud Office'iniz olduğu gibi kaldı. Yeniden deneyin.",
        failedTitle: "Yeniden boyutlandırma tamamlanmadı.",
        failed: "Yeniden boyutlandırma tamamlanmadı ya da uygulama nasıl bittiğini öğrenemedi. Cloud Office'iniz olduğu gibi kalmış ya da yalnızca yeni diskini almış olabilir. Şu an yanındaki boyutlara bakın, ardından yeniden deneyin."
      },
      costList: "Aylık {{cost}}",
      nowUnread: "Boyut az önce okunamadı.",
      notOffered: "Cloud Office'inizin boyutu burada değiştirilemez.",
      notRead: "Boyutlar az önce okunamadı. Cloud Office'iniz olduğu gibi kaldı."
    },
    enable: {
      title: "Cloud Office",
      menu: "Cloud Office'i görüntüle",
      fact: {
        what: "Bulutta, kendi orkestratörü olan size ait bir bilgisayar. Oradaki ajanlar bu dizüstü bilgisayar kapalıyken de çalışmaya devam eder.",
        limit: "Orkestratör dahil, makinenizin kaldırabildiği kadar ajan çalışır. CPU, bellek veya disk neredeyse dolduğunda yeni bir ajan, yer açılana kadar başlatılamaz: bir ajanı durdurun ya da kaldırın veya oradaki dosyaları silin.",
        sleep: "Gece gündüz her zaman açıktır.",
        samePrice: "Ne kadar çalışırsa çalışsın fiyat aynı kalır.",
        plan: "Ajanlar kendi Claude veya ChatGPT planınızı kullanır. Cloud Office'te bir kez giriş yaparsınız.",
        data: "Oradaki kodunuz ve notlarınız size aittir.",
        dataCopy: "Her gün bir kopya kaydedilir ve istediğiniz zaman indirebilirsiniz."
      },
      price: "{{days}} gün için, Pro'ya ek olarak",
      once: "Tek ödeme. Kendiliğinden yenilenmez.",
      free: "Cloud Office, Pro dahil Max planıyla gelir.",
      notOpen: "Cloud Office henüz her Pro hesabına açık değil. Hesapları tek tek açıyoruz.",
      addOnNeeded: "Cloud Office, Pro dahil Max planıyla gelir. Max'i web sitemizden al, sonra burada kur.",
      button: {
        addOn: "Max'i al",
        notNow: "Şimdi değil",
        seePro: "Pro'yu gör",
        tryAgain: "Yeniden dene",
        close: "Kapat",
        create: "Cloud Office'imi oluştur",
        hide: "Gizle",
        later: "Sonra",
        signIn: "Sonraki: giriş yap",
        tryNow: "Şimdi dene",
        settingUp: "Kuruluyor",
        connect: "Bu bilgisayarı bağla"
      },
      paid: {
        word: "Teşekkürler.",
        text: "Cloud Office'iniz kuruluyor. Önce seçmeniz gereken bir şey var."
      },
      starting: {
        word: "Kuruluyor.",
        text: "Cloud Office'iniz şimdi kuruluyor. Bu yaklaşık bir dakika sürer. Bunu kapatabilirsiniz."
      },
      slow: {
        word: "Her zamankinden uzun sürüyor.",
        text: "Genellikle yaklaşık bir dakika sürer. Hâlâ deniyoruz. Bekleyebilir, bunu kapatabilir ya da yeniden deneyebilirsiniz."
      },
      retrying: {
        word: "İşlem gerçekleşmedi.",
        text: "Kurulum isteği başarısız oldu. Her 30 saniyede bir yeniden soruyoruz. Bekleyebilir, bunu kapatabilir ya da şimdi yeniden deneyebilirsiniz."
      },
      stillStarting: {
        word: "Hâlâ başlatılıyor.",
        reserve: "Bilgisayarınızı ayırmak her zamankinden uzun sürüyor. Her 30 saniyede bir kendiliğimizden yeniden deniyoruz ve hazır olduğunda burada haber vereceğiz.",
        start: "Bilgisayarınız ayrıldı ve başlaması her zamankinden uzun sürüyor. Her 30 saniyede bir kendiliğimizden yeniden deniyoruz ve hazır olduğunda burada haber vereceğiz."
      },
      engine: {
        label: "Orkestratörünün hangi motorla çalışacağını seçin",
        hint: "Orkestratör Cloud Office'i yönetir. Orada giriş yaptığınız planı kullanır.",
        once: "Bu bir kez ayarlanır. Cloud Office'inizi oluşturana kadar değiştirebilirsiniz.",
        choose: "Seç",
        chosen: "Seçildi",
        footNone: "Önce bir motor seçin."
      },
      step: {
        reserve: "Bilgisayarınız ayrılıyor",
        start: "Başlatılıyor",
        michael: "Orkestratörü başlatılıyor"
      },
      create: {
        foot: "Yaklaşık bir dakika. Bunu kapatabilirsiniz."
      },
      ready: {
        word: "Cloud Office'iniz hazır.",
        text: "Orkestratörü orada. Şimdi ajanlarınızın başlayabilmesi için orada {{engine}} için giriş yapın."
      },
      notCreated: {
        word: "Henüz oluşturulmadı.",
        text: "Şu anda sizin için bir bilgisayar ayıramadık. Denemeye devam ediyoruz ve hazır olduğunda burada haber vereceğiz.",
        textTerm: "Şu anda sizin için bir bilgisayar ayıramadık. Denemeye devam ediyoruz ve hazır olduğunda burada haber vereceğiz. {{days}} günlük süreniz hazır olduğunda başlar.",
        textStart: "Bilgisayarınız ayrıldı ancak zamanında başlamadı. Şimdi dene düğmesine basın, hazır olduğunda burada haber vereceğiz.",
        textStartTerm: "Bilgisayarınız ayrıldı ancak zamanında başlamadı. Şimdi dene düğmesine basın, hazır olduğunda burada haber vereceğiz. {{days}} günlük süreniz hazır olduğunda başlar."
      },
      offline: {
        word: "Çevrimdışı.",
        text: "Bu bilgisayar çevrimdışı. Yeniden çevrimiçi olduğunuzda Cloud Office ekleyin."
      },
      chip: {
        settingUp: "Kuruluyor"
      },
      settingUpLine: "Cloud Office'iniz ilk kez başlatılıyor. Yaklaşık bir dakika.",
      problem: {
        failed: {
          word: "Henüz oluşturulmadı.",
          text: "Bizim tarafımızdaki bir sorun bunu durdurdu ve ekibimizden birinin düzeltmesi gerekiyor. Daha sonra buraya yeniden bakın."
        },
        noDevice: {
          word: "Önce bu bilgisayarı bağlayın.",
          text: "Hesabınız şu anda bu bilgisayardan gelen istekleri kabul etmiyor, bu yüzden buradan bir Cloud Office kurulamaz. Ayarlar, Bağlantılar bölümünden bağlayın."
        },
        removed: {
          word: "Kaldırıldı.",
          text: "Bu Cloud Office kaldırıldı ve artık çalışmıyor."
        },
        stopped: {
          word: "Durduruldu."
        },
        rate_limited: {
          word: "Çok fazla deneme.",
          text: "Biraz bekleyin, ardından yeniden deneyin."
        },
        server_error: {
          word: "Henüz oluşturulmadı.",
          text: "Sunucumuzda bir sorun oluştu. Birazdan yeniden deneyin."
        },
        invalid_body: {
          word: "Oluşturulmadı.",
          text: "Sunucumuz bu kurulumu kabul etmedi, bu yüzden yeniden denemek aynı yanıtı verir. Büyük olasılıkla seçtiğiniz motoru henüz çalıştırmıyor. Başka bir motor seçin ya da bir güncellemeyi bekleyin."
        },
        upstream_unavailable: {
          word: "Açık değil.",
          text: "Cloud Office şu anda açık değil. Daha sonra yeniden deneyin."
        },
        not_available: {
          word: "Bu sürümde yok.",
          text: "Munder Difflin'in bu sürümü Cloud Office'e ulaşamıyor."
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Sandbox Office'i daralt",
      show: "Sandbox Office'i göster",
      elsewhere: "Sandbox Office'iniz bu Mac'teki başka bir Munder Difflin kopyasında açık. Aynı anda yalnızca tek bir yerde açık olabilir.",
      down: {
        tooOld: "Sandbox Office'iniz Munder Difflin'in başka bir sürümüyle kuruldu ve bu sürüm ona bağlanamıyor. Oradaki çalışmanız korunuyor.",
        signedOut: "Sandbox Office'iniz bu uygulamanın anahtarını kabul etmedi, bu yüzden uygulama ona bağlanamıyor. Oradaki çalışmanız korunuyor."
      },
      line: {
        connecting: "Sandbox Office'inize bağlanılıyor.",
        down: "Sandbox Office'inize ulaşılamadı."
      },
      signin: {
        where: "Sandbox Office'inizde",
        claude: {
          footer: "Kod doğrudan Sandbox Office'inizdeki Claude Code'a gider. Kodu saklamıyoruz.",
          done: "Sandbox Office'inizde Claude Code için giriş yapıldı. Ajanlar artık burada başlayabilir.",
          notSent: "Kod Sandbox Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın."
        },
        codex: {
          done: "Sandbox Office'inizde Codex için giriş yapıldı. Ajanlar artık burada başlayabilir.",
          footer: "Kod doğrudan Sandbox Office'inizdeki Codex'e gider. Kodu saklamıyoruz.",
          notSent: "Kod Sandbox Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın."
        },
        antigravity: {
          footer: "Kod doğrudan Sandbox Office'inizdeki Antigravity'ye gider. Kodu saklamıyoruz.",
          done: "Sandbox Office'inizde Antigravity için giriş yapıldı. Ajanlar artık burada başlayabilir.",
          notSent: "Kod Sandbox Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın."
        },
        grok: {
          footer: "Kod doğrudan Sandbox Office'inizdeki Grok'a gider. Kodu saklamıyoruz.",
          done: "Sandbox Office'inizde Grok için giriş yapıldı. Ajanlar artık burada başlayabilir.",
          notSent: "Kod Sandbox Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın."
        },
        opencode: {
          footer: "Kod doğrudan Sandbox Office'inizdeki OpenCode'a gider. Kodu saklamıyoruz.",
          done: "Sandbox Office'inizde OpenCode için giriş yapıldı. Ajanlar artık burada başlayabilir.",
          notSent: "Kod Sandbox Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın."
        },
        dropped: {
          text: "Sandbox Office'inizle bağlantı koptu. Yeniden başlayın."
        }
      }
    },
    fold: "Cloud Office'i daralt",
    show: "Cloud Office'i göster",
    state: {
      awake: "Bağlı",
      asleep: "Uykuda",
      waking: "Uyanıyor",
      connecting: "Bağlanıyor",
      reconnecting: "Yeniden bağlanıyor",
      offline: "Çevrimdışı",
      down: "Bağlı değil",
      recovering: "Kurtarılıyor",
      elsewhere: "Başka yerde açık",
      off: "Kapalı"
    },
    usageNoLimit: "{{running}} çalışıyor",
    elsewhere: "Cloud Office'iniz başka bir bilgisayardaki Munder Difflin'de açık. Aynı anda yalnızca tek bir yerde açık olabilir.",
    useHere: "Burada kullan",
    down: {
      tooOld: "Bu uygulama Cloud Office'iniz için çok eski. Munder Difflin'i güncelleyin.",
      signedOut: "Cloud Office'iniz bu bilgisayarın anahtarını kabul etmedi."
    },
    line: {
      behind: "Daha eski bir sürümde: bazı şeyler henüz çalışmıyor.",
      behindTitle: "Cloud Office'iniz bu uygulamadan daha eski bir sürüm çalıştırıyor, bu yüzden biz güncelleyene kadar bu uygulamanın sunduğu bazı şeyler orada çalışmaz. Yapmanız gereken bir şey yok.",
      connecting: "Cloud Office'inize bağlanılıyor.",
      asleep: "{{time}} itibarıyla uykuda. Burada bir ajan açtığınızda uyanır.",
      asleepNoTime: "Uykuda. Burada bir ajan açtığınızda uyanır.",
      waking: "Uyanıyor. Bu birkaç saniye sürer. Ajanlarınız kaldıkları yerden devam eder.",
      reconnecting: "Bağlantı koptu. {{n}} sn içinde yeniden denenecek. Bağlantı geri gelene kadar yazma duraklatıldı.",
      reconnectingNoTime: "Bağlantı koptu. Yeniden deneniyor. Bağlantı geri gelene kadar yazma duraklatıldı.",
      offline: "Bu bilgisayar çevrimdışı. {{office}} kendi makinesinde çalışır ve devam etmek için bu uygulamaya ihtiyaç duymaz. {{time}} itibarıyla gösteriliyor.",
      offlineNoTime: "Bu bilgisayar çevrimdışı. {{office}} kendi makinesinde çalışır ve devam etmek için bu uygulamaya ihtiyaç duymaz.",
      down: "Cloud Office'inize ulaşılamadı. Kendi makinesinde çalışır ve devam etmek için bu uygulamaya ihtiyaç duymaz.",
      recovering: "Cloud Office'iniz yeni bir makineye taşınıyor. Yaklaşık {{n}} dakika.",
      recoveringNoTime: "Cloud Office'iniz yeni bir makineye taşınıyor.",
      off: "Cloud Office'iniz bu hesap için kapalı.",
      stopped: "Cloud Office'inizi biz durdurduk. Biz yeniden başlatana kadar durdurulmuş kalır."
    },
    empty: {
      title: "Burada henüz ajan yok.",
      body: "Bu ofiste çalışmaya başlamak için bir ajan ekleyin."
    },
    strip: {
      lead: "Şunlardan birinde giriş yapın: {{engines}}. Devam etmek için biri yeterli.",
      signInWord: "Giriş yap",
      optional: "İsteğe bağlı",
      signin: "Giriş gerekli"
    },
    cap: {
      title: "{{name}} için token sınırı",
      where: "{{office}} içinde",
      lead: "{{name}} bu kadar token kullandığında durdurulur ve satırında bu belirtilir. Sınırı yükseltip yeniden başlatabilirsiniz.",
      field: "Token sınırı",
      unit: "token",
      placeholder: "Sınır yok",
      none: "Sınır yok. {{name}} token nedeniyle durdurulmaz.",
      set: "{{name}}, {{cap}} token kullandığında durdurulur.",
      used: "Şimdiye kadar kullanılan: {{used}} token.",
      clear: "Sınırı kaldırmak için alanı temizleyin.",
      save: "Kaydet",
      invalid: "1 ile 10 milyar arasında tam sayı olarak bir token sayısı girin ya da sınır olmaması için alanı temizleyin.",
      notSaved: "Sınır kaydedilmedi: {{office}} bağlı değil. Hiçbir şey değişmedi.",
      under: {
        word: "{{name}} bundan fazlasını zaten kullandı.",
        body: "Kaydetmek, {{name}} adlı ajanı durdurur. Çalışmaya devam etmesi için sınırı {{used}} değerinin üstüne ayarlayın.",
        save: "Kaydet ve durdur: {{name}}"
      }
    },
    row: {
      neverStarted: "Burada hiç başlatılmadı",
      modelRefused: {
        line: "{{model}}, Cloud Office'te giriş yapılan planda yok. Varsayılanı olan {{default}} kullanılsın mı?",
        use: "Kullan"
      },
      retired: "Dizüstünde emekli edildi",
      retiredCloud: "Cloud Office'te emekli edildi",
      remove: "Kaldır",
      stopped: "Durduruldu",
      starting: "Başlatılıyor",
      asleep: "Uykuda",
      failed: "Başlatılamadı",
      memoryTip: "{{office}} içinde bellek yetersiz, bu yüzden {{name}} şu an başlatılamıyor. Oradaki bir ajanı durdurun ya da kaldırın, sonra yeniden deneyin ya da daha sonra deneyin.",
      memoryWait: "{{office}} içinde bellek yetersiz, bu yüzden {{name}} henüz başlatılmadı. Yer açılınca kendiliğinden başlar. Şimdi yer açmak için oradaki bir ajanı durdurun ya da kaldırın.",
      cpuTip: "{{office}} içinde CPU neredeyse tamamen kullanımda, bu yüzden {{name}} şu an başlatılamıyor. Oradaki bir ajanı durdurun ya da kaldırın, sonra yeniden deneyin ya da daha sonra deneyin.",
      cpuWait: "{{office}} içinde CPU neredeyse tamamen kullanımda, bu yüzden {{name}} henüz başlatılmadı. Yer açılınca kendiliğinden başlar. Şimdi yer açmak için oradaki bir ajanı durdurun ya da kaldırın.",
      diskTip: "{{office}} içinde disk neredeyse dolu, bu yüzden {{name}} şu an başlatılamıyor. Oradaki dosyaları silin, sonra yeniden deneyin.",
      diskWait: "{{office}} içinde disk neredeyse dolu, bu yüzden {{name}} henüz başlatılmadı. Yer açılınca kendiliğinden başlar. Şimdi yer açmak için oradaki dosyaları silin.",
      fullTip: "{{office}} içinde şu an başka bir ajan için yer yok, bu yüzden {{name}} başlatılamıyor. Oradaki bir ajanı durdurun ya da kaldırın, sonra yeniden deneyin ya da daha sonra deneyin.",
      signInFirst: "Önce {{engine}} için giriş yapın",
      needsYou: "{{name}} yanıtınızı bekliyor. Terminalinde yanıtlamak için açın.",
      needsYouOpen: "{{name}} terminalinde yanıtınızı bekliyor.",
      heldBySchedule: "{{name}} adlı ajanı durdurdunuz, bu yüzden zamanlamalar onu başlatmaz. Zamanlamaların postaları siz başlatana kadar gelen kutusunda tutulur.",
      menu: {
        more: "{{name}} için diğer seçenekler",
        open: "Aç",
        stop: "Durdur",
        cap: "Token sınırı",
        noCap: "Sınır yok"
      },
      cap: {
        agent: "{{name}}, {{cap}} token sınırının {{used}} kadarını kullandı ve durduruldu. Sınırı bunun üstüne çıkarın, ardından başlatın.",
        agentRefused: "Başlatılmadı. {{name}} hâlâ token sınırının üstünde: {{used}} kullanıldı, sınır {{cap}}. Önce sınırı bunun üstüne çıkarın.",
        strip: "Token sınırına ulaşıldı",
        button: "Sınırı değiştir",
        line: "{{used}} / {{cap}} token kullanıldı"
      },
      stop: {
        title: "{{office}} içindeki {{name}} durdurulsun mu?",
        body: "Yalnızca {{office}} içindeki {{name}} durur. Ortasında olduğu adım yarıda kesilir. Hafızası, dosyaları ve konuşması yeniden başlattığınızda kullanılmak üzere saklanır.",
        confirm: "Durdur: {{name}}",
        failed: "{{name}} durdurulamadı. Menüsünden yeniden deneyin."
      }
    },
    button: {
      start: "Başlat",
      wake: "Uyandır",
      tryAgain: "Yeniden dene",
      writeToUs: "E-postayı kopyala"
    },
    signin: {
      title: {
        antigravity: "Antigravity girişi",
        grok: "Grok girişi",
        opencode: "OpenCode girişi",
        claude: "Claude Code girişi",
        codex: "Codex girişi"
      },
      where: {
        cloud: "Cloud Office'inizde"
      },
      starting: "Giriş başlatılıyor.",
      looking: "{{engine}} için zaten giriş yapılmış mı diye bakılıyor.",
      claude: {
        introShort: "Kendi Claude planınızla giriş yapın.",
        intro: "Kendi Claude planınızla giriş yapın. Bu, tarayıcınızda Claude giriş sayfasını açar.",
        step1: "Giriş sayfasını açın ve onaylayın.",
        step2: "Gösterdiği kodu kopyalayıp buraya yapıştırın.",
        step1Address: "Bu adresi tarayıcınızda açın ve onaylayın.",
        step2Paste: "Sayfanın gösterdiği kodu kopyalayıp buraya yapıştırın.",
        step2Device: "Bu kodu o sayfaya girin.",
        waitingPage: "Sayfada işlemi bitirmeniz bekleniyor.",
        codeLabel: "Kod",
        footer: "Kod doğrudan Cloud Office'inizdeki Claude Code'a gider. Kodu saklamıyoruz.",
        notSent: "Kod Cloud Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın.",
        done: "Cloud Office'inizde Claude Code için giriş yapıldı. Ajanlar artık burada başlayabilir.",
        failed: "Bu kod çalışmadı ya da süresi doldu. Yeni bir kod almak için yeniden başlayın.",
        expired: "Kodun süresi doldu. Yeni bir kod almak için yeniden başlayın."
      },
      codex: {
        introShort: "Kendi ChatGPT planınızla giriş yapın.",
        intro: "Kendi ChatGPT planınızla giriş yapın.",
        step1: "Giriş sayfasını açın.",
        step2: "Bu kodu oraya girin:",
        waiting: "Giriş sayfasında işlemi bitirmeniz bekleniyor.",
        step1Address: "Bu adresi tarayıcınızda açın ve giriş yapın.",
        step2Paste: "Sayfanın gösterdiği kodu kopyalayıp buraya yapıştırın.",
        step2Device: "Bu kodu o sayfaya girin.",
        waitingPage: "Sayfada işlemi bitirmeniz bekleniyor.",
        codeLabel: "Kod",
        footer: "Kod doğrudan Cloud Office'inizdeki Codex'e gider. Kodu saklamıyoruz.",
        notSent: "Kod Cloud Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın.",
        done: "Cloud Office'inizde Codex için giriş yapıldı. Ajanlar artık burada başlayabilir.",
        failed: "Bu kod çalışmadı ya da süresi doldu. Yeni bir kod almak için yeniden başlayın.",
        expired: "Kodun süresi doldu. Yeni bir kod almak için yeniden başlayın."
      },
      antigravity: {
        introShort: "Kendi Google hesabınızla giriş yapın.",
        intro: "Kendi Google hesabınızla giriş yapın.",
        step1Address: "Bu adresi tarayıcınızda açın ve onaylayın.",
        step2Paste: "Sayfanın gösterdiği kodu kopyalayıp buraya yapıştırın.",
        step2Device: "Bu kodu o sayfaya girin.",
        waitingPage: "Sayfada işlemi bitirmeniz bekleniyor.",
        codeLabel: "Kod",
        footer: "Kod doğrudan Cloud Office'inizdeki Antigravity'ye gider. Kodu saklamıyoruz.",
        notSent: "Kod Cloud Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın.",
        done: "Cloud Office'inizde Antigravity için giriş yapıldı. Ajanlar artık burada başlayabilir.",
        failed: "Bu kod çalışmadı ya da süresi doldu. Yeni bir kod almak için yeniden başlayın.",
        expired: "Kodun süresi doldu. Yeni bir kod almak için yeniden başlayın.",
        method: {
          google: "Google hesabı",
          cloud: "Google Cloud projesi",
          text: "Antigravity nasıl giriş yapacağınızı soruyor. Google hesabınızı ya da işinizde kullanılan bir Google Cloud projesini seçin. Terminal, Antigravity'nin kendi menüsünü gösterir."
        },
        terms: {
          intro: "Antigravity başlamadan önce koşullarını okumanızı istiyor. Aşağıdaki metin Antigravity'nin kendisine ait.",
          textLabel: "Antigravity koşulları",
          link: {
            terms: "Hizmet Şartları",
            privacy: "Gizlilik Politikası",
            cloudTerms: "Google Cloud Şartları"
          },
          boxNote: "İsteğe bağlı. Hayır demek için işaretlemeyin.",
          footer: "Seçiminiz doğrudan Antigravity'ye gider. Kutuyu asla sizin yerinize işaretlemeyiz.",
          notSent: "Seçiminiz Antigravity'ye ulaşmadı. Yeniden göndermek için Devam'a basın.",
          finishing: "Antigravity kurulumunu tamamlıyor"
        }
      },
      grok: {
        introShort: "Kendi Grok planınızla giriş yapın.",
        intro: "Kendi Grok planınızla giriş yapın.",
        step1Address: "Bu adresi tarayıcınızda açın ve giriş yapın.",
        step2Paste: "Sayfanın gösterdiği kodu kopyalayıp buraya yapıştırın.",
        step2Device: "Bu kodu o sayfaya girin.",
        waitingPage: "Sayfada işlemi bitirmeniz bekleniyor.",
        codeLabel: "Kod",
        footer: "Kod doğrudan Cloud Office'inizdeki Grok'a gider. Kodu saklamıyoruz.",
        notSent: "Kod Cloud Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın.",
        done: "Cloud Office'inizde Grok için giriş yapıldı. Ajanlar artık burada başlayabilir.",
        failed: "Bu kod çalışmadı ya da süresi doldu. Yeni bir kod almak için yeniden başlayın.",
        expired: "Kodun süresi doldu. Yeni bir kod almak için yeniden başlayın."
      },
      opencode: {
        introShort: "OpenCode ile kullandığınız sağlayıcıda giriş yapın.",
        intro: "OpenCode ile kullandığınız sağlayıcıda giriş yapın.",
        step1Address: "Bu adresi tarayıcınızda açın ve giriş yapın.",
        step2Paste: "Sayfanın gösterdiği kodu kopyalayıp buraya yapıştırın.",
        step2Device: "Bu kodu o sayfaya girin.",
        waitingPage: "Sayfada işlemi bitirmeniz bekleniyor.",
        codeLabel: "Kod",
        footer: "Kod doğrudan Cloud Office'inizdeki OpenCode'a gider. Kodu saklamıyoruz.",
        notSent: "Kod Cloud Office'inize ulaşmadı. Yeniden göndermek için Devam düğmesine basın.",
        done: "Cloud Office'inizde OpenCode için giriş yapıldı. Ajanlar artık burada başlayabilir.",
        failed: "Bu kod çalışmadı ya da süresi doldu. Yeni bir kod almak için yeniden başlatın.",
        expired: "Kodun süresi doldu. Yeni bir kod almak için yeniden başlatın."
      },
      code: {
        placeholder: "Kodu yapıştırın",
        waiting: "Kod bekleniyor.",
        noHash: "Kodun tamamını kopyalayın. Ortasında bir # var.",
        checking: "Kod kontrol ediliyor."
      },
      done: {
        word: "Giriş yapıldı"
      },
      failed: {
        word: "Giriş yapılmadı"
      },
      fallback: {
        textAddress: "Munder Difflin bir giriş adresi okuyamadı. Aşağıdaki terminalde bir adres görünüyorsa https ile başlar: tamamını kopyalayıp tarayıcınızda açın. Görünmüyorsa Yeniden başlat'a basın.",
        textSetup: "Antigravity kurulum sırasında bir şey daha soruyor. Aşağıdaki terminalde yanıtlayın.",
        textSetAside: "Munder Difflin bu girişin verdiği adresi kontrol edemediği için göstermiyor. Aşağıdaki terminalde yalnızca bu adresin nereye gittiğini biliyorsanız tamamlayın.",
        word: "Terminalde tamamlayın",
        text: "Giriş sayfasının adresi okunamadı. Aşağıdaki terminalde tamamlayın.",
        notOpened: "Munder Difflin bu giriş sayfasını sizin için açmadı. Aşağıdaki terminalde tamamlayın."
      },
      terminal: {
        footer: "Bu, {{engine}} motorunun kendi giriş ekranı. Yazdığınız her şey doğrudan ona gider.",
        label: "Terminal"
      },
      dropped: {
        word: "Bağlantı koptu",
        text: "Cloud Office bağlantınız koptu. Yeniden başlatın."
      },
      offline: {
        word: "Çevrimdışı",
        text: "Bu bilgisayar çevrimdışı. Yeniden çevrimiçi olduğunuzda giriş yapın."
      },
      asleep: {
        word: "Uykuda",
        text: "Cloud Office'iniz uykuda. Giriş yapınca uyanır."
      },
      secret: {
        show: "Göster",
        hide: "Gizle"
      },
      again: {
        signOut: "Çıkış yapmak için Ayarlar'daki Cloud Office bölümüne gidin.",
        button: "Yeniden giriş yap"
      },
      engines: {
        forNowList: "{{office}} şimdilik {{engines}} ile çalışıyor, yenileri de geliyor.",
        forNow: "{{office}} şimdilik Claude Code ve Codex ile çalışıyor, yenileri de geliyor."
      },
      address: {
        label: "Giriş adresi",
        open: "Tarayıcıda aç"
      },
      open: {
        refused: {
          word: "Açılmadı",
          text: "Munder Difflin bu sayfayı açmadı. Adresi kopyalayıp tarayıcınızda açın."
        }
      },
      unknownSite: {
        word: "Bu adresi kontrol edin",
        text: "Munder Difflin bu adresin gittiği siteyi ({{host}}) tanımıyor, bu yüzden sizin için açmıyor. Siteyi tanıyorsanız adresi kopyalayıp tarayıcınızda açın.",
        step1: "Bu adresi kopyalayıp tarayıcınızda açın."
      },
      button: {
        signIn: "Giriş yap",
        open: "Giriş sayfasını aç",
        openAgain: "Yeniden aç",
        "continue": "Devam",
        checking: "Kontrol ediliyor",
        done: "Bitti",
        startAgain: "Yeniden başlat",
        terminal: "Terminali aç",
        back: "Panele dön",
        wake: "Uyandır ve giriş yap",
        notNow: "Şimdi değil",
        close: "Kapat",
        copy: "Kopyala",
        copied: "Kopyalandı"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Sandbox Office'iniz kuruldu",
      sub: {
        one: "Yapılacak bir şey kaldı",
        none: "Yapılacak bir şey kalmadı",
        noCount: "Kalan işler"
      },
      engines: {
        notKnown: "{{office}} bunlarda giriş yapılıp yapılmadığını henüz bildirmedi. Bu bilgi kendiliğinden gelecek.",
        notKnownOne: "{{office}}, {{engine}} için giriş yapılıp yapılmadığını henüz bildirmedi. Bu bilgi kendiliğinden gelecek."
      },
      step: {
        signIn: "Claude Code veya Codex'e giriş yapın"
      },
      oneIsEnough: "Devam etmek için biri yeterli. Diğerini kullanan ajanlar istediğinizde ona da giriş yapın.",
      first: {
        title: "{{name}} kendiliğinden başlar",
        waits: "Bu ofisin ilk ajanı {{name}}, {{engine}} üzerinde çalışır. {{engine}} için giriş yapıldığında kendiliğinden başlar.",
        starting: "{{engine}} için giriş yapıldı. {{name}} başlatılıyor.",
        signedIn: "{{engine}} için giriş yapıldı. {{name}} kendiliğinden başlamazsa ajan listesinden başlatın.",
        running: "{{name}} çalışıyor. Ajan listesinden açın.",
        notRunning: {
          title: "{{name}} çalışmıyor",
          text: "Nedeni ajan listesindeki satırında yazıyor."
        },
        autoAnyEngine: "Bu ofisin ilk ajanı {{name}}, motoru için giriş yapıldığında kendiliğinden başlar.",
        otherEngine: "{{name}}, {{engine}} üzerinde çalışır ve burada bu motor için giriş yapılmadı. {{engine}} için giriş yaptığınızda {{name}} başlar. {{other}} üzerinde çalışan ajanlar şimdi başlayabilir."
      },
      chip: {
        done: "Tamamlandı",
        needsYou: "Sizi bekliyor",
        optional: "İsteğe bağlı",
        signedIn: "Giriş yapıldı",
        notSignedIn: "Giriş yapılmadı",
        waitsFor: "{{engine}} bekleniyor",
        starting: "Başlatılıyor",
        running: "Çalışıyor"
      },
      close: "Kapat"
    },
    menu: {
      setup: "Sandbox Office kur"
    },
    rail: {
      chip: {
        awake: "Çalışıyor",
        stopped: "Durduruldu",
        starting: "Başlatılıyor",
        notStarted: "Başlatılmadı",
        setup: "Kurulum bitmedi",
        notConnected: "Bağlı değil"
      },
      stopped: "Çalışmıyor. Dosyaları, hafızası ve anahtarları korunuyor. Çalışan ajanlar durduruldu.",
      ended: "Sandbox Office kendiliğinden durdu. Ajanları durduruldu. Dosyaları, hafızası ve anahtarları korunuyor.",
      start: "Başlat",
      stop: "Ofisi durdur",
      starting: "Sandbox Office'iniz başlatılıyor.",
      failed: {
        word: "Başlatılamadı.",
        button: "Yeniden dene",
        line: "Sandbox Office'inizde hiçbir şey değişmedi."
      },
      setup: {
        word: "Tamamlanmadı.",
        button: "Kurulumu tamamla",
        line: "Kurulum bitmeden durdu."
      }
    },
    stop: {
      ask: {
        title: "Ofis durdurulsun mu?",
        one: "1 ajan çalışıyor ve durdurulacak.",
        many: "{{n}} ajan çalışıyor ve durdurulacak.",
        more: "Kendiliğinden yeniden başlamazlar. Dosyalar, hafıza ve anahtarlar korunur.",
        cancel: "İptal",
        confirm: "Ofisi durdur",
        notConnected: "Durdurmak, ajanlarının şu an yaptığı işi sonlandırır. Munder Difflin'in bu sürümü onu yeniden başlatmaz."
      }
    },
    setup: {
      title: "Sandbox Office'inizi kurun",
      steps: {
        setup: "Kurulum",
        signin: "Giriş",
        move: "{{name}} ajanını taşı"
      },
      what: "Sandbox Office, bu bilgisayarda kendine ait küçük bir Linux bilgisayarın içinde çalışan ikinci bir ofistir. Kendi orkestratörü, kendi ajanları, görevleri ve anahtarları vardır. Dosyalarınızı göremez.",
      fact: {
        mac: {
          password: "Apple'ın konteyner aracını kurmak için Mac parolanızı bir kez ister.",
          memory: "Korumalı alandaki bir ajan çalışırken en fazla {{memory}} GB bellek kullanır. Bunu Ayarlar'dan değiştirebilirsiniz."
        },
        win: {
          wsl: "Windows Subsystem for Linux'u açar. Bunun için bir yönetici ve bir yeniden başlatma gerekir.",
          memory: "Korumalı alandaki bir ajan çalışırken yaklaşık {{memory}} GB bellek kullanır. Kurulum, bir sınır koymadan önce size sorar."
        },
        download: "Yaklaşık {{download}} MB indirir. Diskte yaklaşık {{disk}} GB yer kaplar. {{free}} GB boş alan gerekir.",
        downloadPlain: "Korumalı alanı indirir. {{free}} GB boş alan gerekir.",
        time: "Ev bağlantısında birkaç dakika sürer.",
        image: "Size verilen ofis imajı dosyasını kullanır. Hiçbir şey indirilmez.",
        memory: "Çalışırken en fazla {{n}} GB bellek kullanır. Bunu Ayarlar'dan değiştirebilirsiniz.",
        keys: "Anahtarları içeride girilir. Bu bilgisayardan hiçbir şey kopyalanmaz.",
        clone: "Oradaki bir ajan, git'ten klonlanmış kendi proje kopyası üzerinde çalışır. Değişiklikleri, ajan push yaptığında ve siz pull yaptığınızda klasörünüze ulaşır.",
        disk: "Ofisin tamamı bu bilgisayardaki tek bir diskte durur: ajanlarının hafızası, görevleri, anahtarları ve projelerinizin kopyaları. Sandbox Office'i kaldırmak bunların hepsini siler. Push edilmiş işler git uzak deponuzda kalır.",
        autoMode: "Bu ofisteki ajanlar önce size sormadan hareket eder: oraya girdiğiniz anahtarları kullanabilir ve git uzak deponuza push yapabilirler. Bunu henüz uygulamadan kapatamazsınız."
      },
      engine: {
        title: "Orkestratörünün hangi motorda çalışacağını seçin",
        text: "{{mainOffice}}, {{otherEngine}} üzerinde çalışıyor. {{office}} şimdilik Claude Code ve Codex ile çalışıyor, yenileri de geliyor. Bu ofisin ilk ajanı olan orkestratörü için ikisinden birini seçin.",
        textCustom: "{{mainOffice}} özel bir komutla çalışıyor. {{office}} şimdilik Claude Code ve Codex ile çalışıyor, yenileri de geliyor. Bu ofisin ilk ajanı olan orkestratörü için ikisinden birini seçin.",
        choose: "Seç",
        chosen: "Seçildi",
        once: "Bu bir kez ayarlanır. Kur düğmesine basana kadar seçiminizi değiştirebilirsiniz.",
        onceNoSpace: "Bu bir kez ayarlanır. Kurulum başlayana kadar seçiminizi değiştirebilirsiniz.",
        footNone: "Önce Claude Code veya Codex'i seçin."
      },
      foot: {
        intro: "Kur düğmesine basana kadar hiçbir şey kurulmaz.",
        download: "Bunu kapatabilirsiniz. İndirme devam eder.",
        paused: "Bunu kapatabilirsiniz. Hiçbir şey kaybolmaz.",
        finishing: "Neredeyse bitti."
      },
      checkAgainNoAnswer: "{{office}} denetime yanıt vermedi. Bu bilgi yine de kendiliğinden gelecek.",
      button: {
        setUp: "Kur",
        notNow: "Şimdi değil",
        cancel: "İptal",
        hide: "Gizle",
        tryNow: "Şimdi dene",
        tryAgain: "Yeniden dene",
        close: "Kapat",
        details: "Ayrıntılar",
        ok: "Tamam",
        checkAgain: "Yeniden kontrol et",
        next: "Sonraki: giriş yap",
        restartNow: "Şimdi yeniden başlat",
        later: "Sonra",
        addLines: "Satırları ekle",
        leave: "Olduğu gibi bırak",
        help: "Nasıl açılır",
        cloud: "Cloud Office'i gör",
        signIn: "Giriş yap"
      },
      wait: {
        mac: "macOS penceresinde parolanız bekleniyor.",
        win: "Windows penceresinde onayınız bekleniyor."
      },
      item: {
        mac: {
          tool: "Apple'ın konteyner aracını kur"
        },
        win: {
          wsl: "Windows Subsystem for Linux'u aç"
        },
        download: "Korumalı alanı indir",
        check: "İndirmeyi kontrol et",
        disk: "Ofisin diskini oluştur",
        image: "Ofis imajını yükle",
        start: "Ofisi başlat"
      },
      chip: {
        failed: "Başarısız",
        paused: "Duraklatıldı",
        restart: "Yeniden başlatma gerekli"
      },
      download: {
        progress: "{{done}} / {{total}} MB",
        left: "yaklaşık {{n}} dakika kaldı",
        leftOne: "yaklaşık 1 dakika kaldı"
      },
      hidden: "Korumalı alan kurulumu · %{{percent}}",
      hiddenTip: "Korumalı alan kurulumunu göster",
      paused: {
        word: "Duraklatıldı.",
        text: "Yeniden çevrimiçi olduğunuzda devam eder."
      },
      done: {
        word: "Sandbox Office'iniz hazır.",
        text: "Kenar çubuğunda. Şimdi, ajanlarının çalışabilmesi için içinden Claude Code veya Codex'e giriş yapın."
      },
      error: {
        stays: "{{name}} dizüstü bilgisayarda kalır. Burada ya da daha sonra Ayarlar'daki Korumalı alan bölümünden yeniden deneyebilirsiniz.",
        cancelled: "Kurulum iptal edildi.",
        disk: {
          title: "Yeterli boş alan yok.",
          body: "{{free}} GB boş alan gerekiyor. Bu Mac'te {{has}} GB var. Biraz yer açın, sonra yeniden kontrol edin.",
          bodyWin: "{{free}} GB boş alan gerekiyor. Bu PC'de {{has}} GB var. Biraz yer açın, sonra yeniden kontrol edin.",
          bodyPlain: "{{free}} GB boş alan gerekiyor. Biraz yer açın, sonra yeniden kontrol edin.",
          foot: "Hiçbir şey kurulmadı."
        },
        checksum: "İndirilen dosya bozuk. Baştan indirmek için yeniden deneyin.",
        notStarted: "Apple'ın konteyner aracı kuruldu ama başlamadı.",
        virtualization: {
          word: "Bu PC'nin donanım yazılımında sanallaştırma kapalı.",
          text: "Açın, sonra yeniden deneyin. {{name}} dizüstü bilgisayarda kalır. Burada ya da daha sonra Ayarlar'daki Korumalı alan bölümünden yeniden deneyebilirsiniz."
        },
        admin: "Kurulum için bu PC'de bir yönetici hesabı gerekir.",
        other: "Kurulum tamamlanmadı.",
        busy: "Başka bir ofis bunu kuruyor. Birazdan yeniden deneyin."
      },
      win: {
        restart: {
          word: "Tamamlamak için Windows'u yeniden başlatın.",
          text: "Munder Difflin'i bir sonraki açışınızda kurulum kendiliğinden devam eder."
        },
        memory: {
          title: "Korumalı alanın belleği {{memory}} GB ile sınırlansın mı?",
          body: "Windows bu sınırı, çalıştırdığınız diğer Linux dağıtımlarıyla paylaşılan .wslconfig adlı tek bir dosyada tutar. Bu sınır onlar için de geçerli olur. Şu iki satırı ekleriz:",
          leave: "Olduğu gibi bırakırsanız korumalı alanın ne kadar bellek kullanacağına Windows karar verir."
        }
      },
      unsupported: {
        title: "Bu Mac'te desteklenmiyor",
        body: "Sandbox Office için Apple silikonlu ve macOS 26 veya sonrası yüklü bir Mac gerekir. Hiçbir şey değiştirilmedi.",
        update: "Kullanmak için macOS'u güncelleyin.",
        cloud: "Bunun yerine ajanları bir Cloud Office'te çalıştırabilirsiniz."
      },
      folder: {
        label: "Projeler klasörü",
        change: "Değiştir",
        choose: "Seç",
        none: "Henüz klasör seçilmedi",
        sees: "Korumalı alan bu klasörü ve korumalı alandaki her ajanın kendi klasörünü görür. Bu bilgisayardaki başka hiçbir şeyi görmez.",
        chip: "İzin verilmiyor",
        foot: {
          none: "Devam etmek için bir projeler klasörü seçin.",
          bad: "Devam etmek için başka bir klasör seçin."
        },
        bad: {
          home: "Ana klasör sahip olduğunuz her şeyi barındırır. İçindeki bir klasörü seçin.",
          outside: "Bu klasör ana klasörünüzün dışında. Ana klasörün içindeki bir klasörü seçin.",
          hidden: "Gizli klasörler ve Library kullanılamaz. Başka bir klasör seçin.",
          office: "Bu klasörde ofisinizin kendi dosyaları var. Yalnızca projelerinizin bulunduğu bir klasör seçin.",
          other: "Bu klasör kullanılamaz. Başka bir klasör seçin."
        }
      },
      image: {
        waiting: {
          word: "Ofis imajı henüz bu bilgisayarda değil.",
          text: "Size verilen dosyayı seçin."
        },
        choose: "Dosyayı seç",
        chooseAnother: "Başka bir dosya seç",
        loading: "Ofis imajı yükleniyor. Bu biraz sürebilir.",
        missing: "Bu dosyada ofis imajı yok.",
        diskFull: "Bu Mac'in diski dolu, bu yüzden ofis imajı yüklenemedi.",
        diskFullText: "Biraz yer açın, sonra yeniden deneyin.",
        refused: "Bu dosya kullanılamadı.",
        refusedText: "Hiçbir şey değiştirilmedi. Size verilen dosyayı seçin.",
        progress: {
          check: "Dosya kontrol ediliyor: {{done}} / {{total}} GB",
          load: "İmaj yükleniyor: {{done}} / {{total}} GB",
          finishing: "Yükleme tamamlanıyor",
          left: "Yaklaşık {{minutes}} dk kaldı",
          leftUnderMinute: "Bir dakikadan az kaldı",
          quiet: "{{minutes}} dk boyunca ilerleme olmadı. {{limit}} dk boyunca ilerleme olmazsa yükleme durur."
        },
        stalled: "Ofis imajının yüklenmesi durdu.",
        stalledText: "Birkaç dakika boyunca ilerleme olmadığı için yükleme sonlandırıldı. Bu, dosyanın bozuk olduğu anlamına gelmez. Aynı dosyayla yeniden deneyin, yine durursa bu Mac'teki diğer işleri kapatın."
      },
      failedRest: "Sandbox Office dışında hiçbir şey değiştirilmedi. Burada ya da daha sonra kenar çubuğundan yeniden deneyebilirsiniz.",
      imageRefused: {
        word: {
          notUsed: "Kullanılmadı.",
          notChecked: "Kontrol edilmedi.",
          notStarted: "Başlatılmadı."
        },
        setup: {
          file: "Bu dosya, Munder Difflin'in bu sürümüne ait ofis imajı değil, bu yüzden kullanılmadı. Bu sürüm için size verilen dosyayı seçin.",
          loaded: "Yüklenen ofis imajı Munder Difflin'in bu sürümüne ait değil, bu yüzden kullanılmadı. Bu sürüm için size verilen dosyayı seçin.",
          notChecked: "Ofis imajı kontrol edilemedi, bu yüzden kurulum bu adımda durdu. Yeniden deneyin ya da bu sürüm için size verilen dosyayı seçin.",
          cannotCheck: "Ofis imajı kontrol edilemedi, bu yüzden kurulum bu adımda durdu. Bu sürüm için size verilen dosyayı seçin.",
          otherVersion: "Bu ofis imajı Munder Difflin'in başka bir sürümüne ait, bu yüzden kullanılmadı. Bu sürüm için size verilen dosyayı seçin.",
          twoImages: "Apple'ın konteyner aracında aynı adı taşıyan iki farklı ofis imajı var, bu yüzden kurulum bu adımda durdu.",
          unknown: "Munder Difflin ofis imajını kabul etmedi, bu yüzden kurulum bu adımda durdu. Bu sürüm için size verilen dosyayı seçin.",
          officeNewer: "Munder Difflin'in daha yeni bir sürümü Sandbox Office'inizi kendi ofis imajına taşıdı, bu yüzden bu dosya kullanılmadı. Sandbox Office'inizi kullanmak için o yeni sürümü açın."
        },
        start: {
          notThisVersion: "Bu Mac'teki ofis imajı Munder Difflin'in bu sürümüne ait imajla eşleşmiyor, bu yüzden Sandbox Office'iniz başlatılmadı. Bu sürüm için size verilen dosyayı seçin.",
          tool: "Apple'ın konteyner aracından ofis imajı hakkında bilgi alınamadı, bu yüzden Sandbox Office'iniz başlatılmadı.",
          cannotCheck: "Bu Mac'teki ofis imajı kontrol edilemedi, bu yüzden Sandbox Office'iniz başlatılmadı. Bu sürüm için size verilen dosyayı seçin.",
          unknown: "Munder Difflin'in bu sürümü bu Mac'teki ofis imajını tanımıyor, bu yüzden Sandbox Office'iniz başlatılmadı. Bu sürüm için size verilen dosyayı seçin.",
          otherVersion: "Sandbox Office'iniz Munder Difflin'in başka bir sürümüyle kuruldu ve bu sürüm ona bağlanamıyor. Bu sürüm için size verilen dosyayı seçin.",
          twoImages: "Apple'ın konteyner aracında aynı adı taşıyan iki farklı ofis imajı var, bu yüzden Sandbox Office'iniz başlatılmadı.",
          officeNewer: "Munder Difflin'in daha yeni bir sürümü Sandbox Office'inizi kendi ofis imajına taşıdı, bu yüzden bu sürüm onu başlatmadı. Sandbox Office'inizi başlatmak için o yeni sürümü açın.",
          moved: "Bu başlatma beklerken Sandbox Office'iniz başka bir ofis imajına taşındı, bu yüzden başlatılmadı. Yeniden başlatın."
        },
        join: {
          running: "Sandbox Office'iniz çalışıyor ve Munder Difflin ona bağlanmadı",
          notAccepted: "{{running}}: üzerinde çalıştığı ofis imajı Munder Difflin'in bu sürümü için kabul edilmedi. Durdurmak, ajanlarının şu an yaptığı işi sonlandırır. Devam etmek için ofisi durdurun.",
          tool: "{{running}}: Apple'ın konteyner aracından ofis imajı hakkında bilgi alınamadı. Durdurmak, ajanlarının şu an yaptığı işi sonlandırır. Yeniden deneyin ya da ofisi durdurun.",
          gone: "{{running}}: Apple'ın konteyner aracı artık ofis imajını listelemiyor. Durdurmak, ajanlarının şu an yaptığı işi sonlandırır. Ofisi durdurun, sonra bu sürüm için size verilen dosyayı seçin.",
          officeNewer: "Sandbox Office'iniz çalışıyor ve Munder Difflin'in bu sürümü ona bağlanmadı: daha yeni bir sürüm ofisi kendi ofis imajına taşıdı. Sandbox Office'inizi kullanmak için o yeni sürümü açın."
        }
      },
      startFailed: {
        word: "Sandbox Office'iniz kuruldu ama başlatılamadı."
      },
      start: {
        reason: {
          lowMemory: "Bu Mac'te başlatmak için yeterli boş bellek yok. Birkaç uygulamayı kapatıp yeniden deneyin.",
          disk: "Disk dolu. Biraz yer açıp yeniden deneyin.",
          image: "Ofis imajı bu bilgisayarda yok. Yeniden yüklemek için kurulumu tamamlayın.",
          tool: "Apple'ın konteyner aracı başlatılamadı.",
          port: "Bu bilgisayarda başka bir şey, ofisin ihtiyaç duyduğu bağlantı noktasını kullanıyor.",
          busy: "Sandbox Office'i başka bir şey kullanıyor: başka bir Munder Difflin kopyası ya da hâlâ süren bir adım. Böyle kalırsa Sandbox Office'i durdurup yeniden başlatın.",
          connectRefused: "Ofis başladı ama uygulamayı içeri almadı.",
          stopFailed: "Ofis durdurulamadı. Hâlâ çalışıyor.",
          unknown: "Sandbox Office'iniz başlamadı."
        },
        keysUnreadable: "Sandbox Office'inizin bu Mac'te tuttuğu anahtarlar şu anda okunamıyor. Hiçbir şey değiştirilmedi. Daha sonra yeniden deneyin."
      },
      strip: {
        label: "Sandbox Office'iniz kuruluyor",
        step: "Adım {{n}} / 4",
        tip: "Kurulumu göster"
      }
    },
    move: {
      "in": {
        title: "{{name}} ajanını dizüstü bilgisayardaki korumalı alana taşı",
        body: "{{name}} korumalı alanın içinde yeniden başlar ve konuşmasını korur. {{name}} çalışıyorsa önce turunu bitirir.",
        changes: "{{name}} yalnızca proje klasörünü ve kendi ajan klasörünü görür. Bu bilgisayarın geri kalanını göremez.",
        folder: "{{name}} için kullanılabilen klasör",
        change: "Değiştir",
        skills: {
          title: "{{name}} ajanının becerilerinden {{count}} tanesi bu bilgisayardaki araçları kullanıyor.",
          titleOne: "{{name}} ajanının becerilerinden 1 tanesi bu bilgisayardaki araçları kullanıyor.",
          body: "Korumalı alan bunları göremez.",
          item: "{{skill}}, {{tool}} kullanıyor",
          end: "Bunları korumalı alanın içine kurana kadar bu beceriler başarısız olur."
        },
        chrome: {
          title: "Claude in Chrome yok.",
          body: "Korumalı alandaki ajanlar Claude in Chrome'u kullanamaz. Herkese açık web'de yerleşik tarayıcıyla gezinirler.",
          accounts: "Ajanlar web sitelerine sizin adınıza giriş yapamaz. Bunun yerine bir hesap bağlayın.",
          button: "Bağlantılar",
          quiet: "Korumalı alandaki ajanlar Claude in Chrome'u kullanamaz."
        }
      },
      back: {
        title: "{{name}} ajanını dizüstü bilgisayara geri taşı",
        body: "{{name}} dizüstü bilgisayarda yeniden başlar ve konuşmasını korur. {{name}} çalışıyorsa önce turunu bitirir.",
        changes: "{{name}} eskisi gibi bu bilgisayarı yeniden görebilir."
      },
      button: {
        move: "Taşı",
        cancel: "İptal"
      },
      restart: {
        title: "Bu klasörü eklemek için korumalı alanı yeniden başlatın.",
        body: "Projeler klasörünüzün ({{folder}}) dışında.",
        others: "{{names}} şu an korumalı alanda. Turlarını bitirir, onunla birlikte yeniden başlar ve konuşmalarını korurlar.",
        othersOne: "{{name}} şu an korumalı alanda. Turunu bitirir, onunla birlikte yeniden başlar ve konuşmasını korur.",
        go: "Yeniden başlat ve taşı"
      }
    },
    folders: {
      section: "Korumalı alanın görebildiği klasörler",
      projects: "Projeler klasörü. Projesi bunun içinde olan ajanlar yeniden başlatma olmadan taşınır.",
      agent: "{{name}} ajanının kendi klasörü. {{name}} korumalı alandayken paylaşılır.",
      always: "Her zaman",
      usedBy: "Kullanan: {{names}}",
      unused: "Hiçbir ajan kullanmıyor",
      inUse: "Kullanan: {{names}}. Önce onları dizüstü bilgisayara taşıyın.",
      outside: "Projeler klasörünün dışında. Kullanan: {{names}}.",
      never: "Ana klasörünüz hiçbir zaman bütünüyle paylaşılmaz.",
      refused: "Paylaşılmadı.",
      missing: "Bu bilgisayarda bulunamadı. {{names}} korumalı alanda başlayamaz.",
      missingUnused: "Bu bilgisayarda bulunamadı.",
      missingChip: "Eksik",
      change: "Değiştir",
      removed: "Korumalı alan artık {{path}} klasörünü göremez.",
      button: {
        allow: "Klasöre izin ver",
        remove: "Erişimi kaldır",
        chooseAgain: "Yeniden seç",
        cancel: "İptal"
      },
      remove: {
        title: "{{path}} klasörüne erişim kaldırılsın mı?",
        body: "Korumalı alan artık bu klasörü görmeyecek. Klasörün kendisine dokunulmaz."
      },
      restart: {
        title: "{{folder}} klasörünü kullanmak için korumalı alan yeniden başlatılsın mı?",
        body: "{{names}} turlarını bitirir, onunla birlikte yeniden başlar ve konuşmalarını korur.",
        bodyOne: "{{name}} turunu bitirir, onunla birlikte yeniden başlar ve konuşmasını korur.",
        left: "{{name}} ajanının projesi {{folder}} içinde değil, bu yüzden klasörü ayrıca listelenir.",
        go: "Korumalı alanı yeniden başlat"
      }
    }
  },
  room: {
    tabsLabel: "Ajan görünümleri",
    tabs: {
      inbox: "Gelen kutusu",
      tasks: "Görevler",
      terminal: "Terminal",
      history: "Geçmiş"
    },
    stop: "Durdur",
    stopTitle: "{{name}} durdurulsun mu?",
    stopBody: "Oturum şimdi sona erer ve ajan ızgaradan çıkar. Notları ve dalı diskte kalır. Commit edilmemiş değişiklikler içeren çalışma klasörü korunur.",
    stopped: "{{name}} durduruldu.",
    ide: "IDE",
    noSession: "{{name}} için çalışan bir oturum yok. Motor düzenleyicisinden bir oturum başlatın.",
    theOrchestrator: "orkestratör",
    pauseTools: "Araçları duraklat",
    resumeTools: "Araçları sürdür",
    pauseTitle: "Ajan mevcut çağrıyı bitirir, sonra siz sürdürene kadar bekler.",
    pausedToast: "Araçlar duraklatıldı. {{name}} mevcut çağrıyı bitirir, sonra bekler.",
    resumedToast: "{{name}} için araçlar sürdürüldü.",
    stopAfter: "Bu adımdan sonra durdur",
    stopAfterTitle: "Mevcut adımı bitirir, sonra durur.",
    stopAfterToast: "{{name}} bu adımdan sonra durur.",
    oneOnOne: "1:1",
    oneOnOneTitle: "{{name}} şu an yalnızca sizinle. Siz bırakana kadar {{god}} iletimleri bekletir.",
    heldToast: "1:1 başladı. Siz bırakana kadar {{god}}, {{name}} ajanına hiçbir şey iletmez.",
    releasedToast: "1:1 sona erdi.",
    holdFailed: "1:1 durumu değiştirilemedi.",
    queued: "Sırada",
    queuedChip: "sırada · boşta olunca gönderilir",
    queueNote: "{{name}} boşta olunca tek tek gönderilir",
    queueNoteQuestion: "{{name}} ajanının sorusunu yanıtlayınca gönderilir",
    queueNoteAsleep: "Cloud Office'iniz uyanınca gönderilir",
    sendNow: "Şimdi gönder",
    sendNowTitle: "Öne taşır ve duraklatmayı kaldırır. {{name}} boşta kaldığı anda yazar. Çalışan bir tura Yön ver ile ulaşılır.",
    sendNowIdle: "Şimdi {{name}} ajanına gönderiliyor.",
    sendNowBusy: "{{name}} turun ortasında. Tur biter bitmez bu ilk gider. Çalışan bir tura Yön ver ile ulaşılır.",
    sendNowNext: "sıradaki, boşta olunca",
    sendNowCli: "{{name}} ajanının terminaline gönderildi. Mevcut tur biter bitmez çalışır.",
    sendNowCliTitle: "Bunu kuyruğun geri kalanından önce şimdi {{name}} ajanının terminaline yazar. Bir tur çalışıyorsa terminal bunu bekletir ve sonra çalıştırır.",
    sendNowSending: "şimdi gönderiliyor",
    remove: "Kuyruktan kaldır",
    delivered: "iletildi",
    placeholder: "{{name}} ajanına mesaj yazın. Enter gönderir, yeni satır için Shift Enter.",
    steerPlaceholder: "{{name}} ajanına yön verin. Sonraki turda devreye girer.",
    modeLabel: "Mesajın ajana nasıl ulaşacağı",
    send: "Gönder",
    steer: "Yön ver",
    steered: "{{name}} ajanına yön verildi.",
    steerFailed: "Yön verilemedi. Oturum çalışıyor mu?",
    hintIdle: "boşta olunca iletilir",
    hintQueued: "{{n}} sırada",
    hintSteer: "sonraki turda devreye girer",
    emptyInbox: "Henüz bir şey yok. {{name}} ile gidip gelen mesajlar, soruları ve ilerlemesi burada görünür.",
    noTranscript: "Bu motor uygulamanın okuyabileceği bir döküm tutmuyor, bu yüzden {{name}} ajanının yazılı yanıtları burada görünmez. Terminal sekmesindeler.",
    sys: {
      tool: "Araç",
      idle: "İş bekliyor",
      notice: "Sizi çağırdı",
      compactStart: "Bağlam sıkıştırılıyor",
      compactDone: "Bağlam sıkıştırıldı",
      session: "Oturum başladı",
      message: "Gönderildi: {{subject}}",
      messageNoSubject: "Bir mesaj gönderdi",
      toolOnce: "{{tool}} kullanıldı",
      toolRun: "{{tool}} {{count}} kez kullanıldı"
    },
    act: {
      request: "istek",
      inform: "bilgi",
      propose: "öneri",
      query: "soru",
      agree: "kabul edildi",
      refuse: "reddedildi",
      done: "bitti",
      note: "not"
    },
    spendOfCap: "{{spend}} / {{cap}} sınır",
    sessionLine: "çalışıyor · {{n}} kez yeniden başladı",
    sessionRunning: "çalışıyor",
    sessionEnded: "sona erdi",
    sessionLineOnce: "çalışıyor · bir kez yeniden başladı",
    copySession: "Hata raporu için oturum kimliğini kopyala",
    copied: "Kopyalandı",
    compact: "Bağlamı sıkıştır",
    compactToast: "{{name}} için bağlam sıkıştırılıyor. Görev listesi ve son karar korunur.",
    autosave: "Bir alandan ayrıldığınızda otomatik kaydedilir.",
    engineNote: "{{name}} bir sonraki başlatılışında uygulanır.",
    fullEditor: "Tam düzenleyiciyi aç",
    folder: "Klasör",
    branch: "Dal",
    changes: "Değişiklikler",
    openTerminal: "Burada terminal aç",
    terminalFailed: "Orada terminal açılamadı.",
    openIde: "IDE'de aç",
    archive: "Bu ajanı arşivle",
    archiveTitle: "{{name}} arşivlensin mi?",
    archiveBody: "Oturum şimdi sona erer ve ajan ızgaradan çıkar. Notları ve dalı diskte kalır. Commit edilmemiş değişiklikler içeren çalışma klasörü korunur.",
    archiveConfirm: "Arşivle",
    archived: "{{name}} arşivlendi.",
    waitingToSend: "{{name}} ajanına gitmek için {{count}} mesaj bekliyor, boşa çıktığı anda gönderilir",
    sendStatus: {
      queued: "Sırada",
      sent: "gönderildi",
      failed: "İletilmedi",
      dropped: "Bunu geri aldınız"
    },
    showMore: "{{count}} satır daha göster",
    showLess: "Daha az göster",
    stopAfterArmed: "Bu adımdan sonra duracak",
    stopAfterArmedTitle: "Ayarlandı. İptal edip ajanın devam etmesi için yeniden tıklayın.",
    stopAfterCancelToast: "{{name}} devam ediyor.",
    restartNeeded: "Sağlayıcıyı değiştirmek yeniden başlatma gerektirir.",
    restartNow: "Şimdi yeniden başlat",
    restartedToast: "{{name}} yeniden başlatıldı.",
    restartedFresh: "{{name}} yeni bir oturumla yeniden başlatıldı. Son oturumu bulunamadı.",
    restartFailed: "Oturum yeniden başlatılamadı.",
    editAgentConfig: "Ajan yapılandırmasını düzenle",
    edit: "Düzenle",
    editSave: "Kaydet",
    editCancel: "İptal",
    editAria: "Sıradaki bu mesajı düzenle",
    dropNone: "Bu sürükleme uygulamaya bir dosya iletemedi. macOS ekran görüntüsü balonu bunu yapamaz: görüntü Masaüstü'ne kaydedilir, oradan sürükleyin ya da ataşla ekleyin.",
    showMoreOne: "1 satır daha göster"
  },
  god: {
    office: {
      notReached: "Cloud Office yanıt vermiyor. Bunlar bilinen son ayarları; bir değişiklik yeniden yanıt verene kadar bekler."
    },
    back: "Ajanlar",
    orchestrator: "Orkestratör",
    runs: "Her mesajı yönlendirir, panoyu tutar, bütçeden ve devre kesiciden sorumludur.",
    tabsLabel: "{{name}} ekranı",
    tab: {
      terminal: "Terminal",
      messages: "Mesajlar",
      routing: "Yönlendirme",
      budget: "Bütçe ve devre kesici",
      board: "Pano",
      config: "Yapılandırma"
    },
    ide: "IDE",
    ideTitle: "Çalışma alanını IDE'de aç",
    deliveriesOn: "İletim açık",
    deliveriesPaused: "İletim duraklatıldı",
    deliveriesOnTitle: "Sıradaki mesajlar, ajanlar boşa çıktıkça onlara yazılır. Tüm kuyrukları bekletmek için tıklayın.",
    deliveriesPausedTitle: "Tüm kuyruklar bekletiliyor. İletimi sürdürmek için tıklayın.",
    voice: {
      off: "Talk",
      connecting: "Bağlanıyor",
      listening: "Dinliyor",
      responding: "Konuşuyor",
      working: "Çalışıyor",
      noKey: "Talk için Realtime ses API'sinde kullanılan OpenAI API anahtarınız gerekir. Eklemek için tıklayın.",
      keyTitle: "Talk'u ayarla",
      keyLead: "{{name}} ile konuşma, OpenAI'ın Realtime ses API'si üzerinden çalışır. Bu bilgisayarda kalan bir OpenAI API anahtarı gerekir ve OpenAI ses dakikası başına ücret alır. Ajanlar ve Modeller altında listelenen anahtarla aynıdır.",
      keyCreate: "Anahtar oluşturma adresi:",
      keySaved: "Anahtar kaydedildi. Talk hazır."
    },
    voiceTitle: {
      off: "{{name}} ile Talk: sesli oturumu başlat",
      connecting: "{{name}} ile bağlantı kuruluyor",
      listening: "{{name}} sizi dinliyor. Durdurmak için tıklayın.",
      responding: "{{name}} konuşuyor. Durdurmak için tıklayın.",
      working: "{{name}} bir araç çalıştırıyor, mikrofon kapalı. Durdurmak için tıklayın."
    },
    session: "Oturum",
    noSession: "Canlı oturum yok. {{name}} uygulamayla birlikte başlar.",
    terminalElsewhere: "{{name}} terminali odak görünümünde açık.",
    bringBack: "Geri getir",
    copySession: "Oturum kimliğini kopyala",
    copied: "Kopyalandı",
    copyFailed: "Kopyalanamadı",
    textSmaller: "Daha küçük metin",
    textLarger: "Daha büyük metin",
    textReset: "Metin boyutunu sıfırla",
    loading: "Yükleniyor",
    saved: "Kaydedildi",
    saveFailed: "Kaydedilemedi",
    act: {
      request: "istek",
      inform: "bilgi",
      propose: "öneri",
      query: "sorgu",
      agree: "kabul",
      refuse: "ret",
      done: "bitti",
      note: "not"
    },
    messages: {
      empty: "Henüz ajanlar arasında mesaj yok."
    },
    routing: {
      title: "Yönlendirme günlüğü",
      today: "bugün {{count}}",
      empty: "Henüz yönlendirilen bir şey yok."
    },
    budget: {
      title: "Bütçe",
      spent: "Şu ana kadar harcanan",
      spentHint: "Uygulama başladığından beri, tüm ajanlar genelinde. Devre kesicinin sınırla karşılaştırdığı toplamın aynısı.",
      of: "/ {{cap}}",
      noCap: "sınır yok",
      none: "yok",
      capUsd: "Harcama sınırı (USD)",
      capUsdHint: "Tüm ajanlar ve geçici ajanlar için geçerli. Boş bırakılırsa sınır yoktur.",
      maxTemps: "Aynı anda en fazla geçici ajan",
      maxTempsHint: "Orkestratörün tek bir iş için başlattığı kısa ömürlü ajanlar.",
      tempsPerAgent: "Ajan başına geçici ajan",
      tempsPerAgentHint: "Bir ajanın aynı anda çalıştırabileceği geçici ajan sayısı, 0 ile 4 arası. 0 olduğunda ajanlar geçici ajan başlatamaz.",
      autoMode: "Otomatik mod",
      autoOn: "Ajanlar kendi başlarına hareket eder ve yalnızca takıldıklarında sorar.",
      autoOff: "Ajanlar her araç çağrısından önce sorar.",
      autoHint: "Bir ajan bir sonraki başlatılışında uygulanır."
    },
    breaker: {
      title: "Devre kesici",
      level: {
        healthy: "Sağlıklı",
        steering: "Yön veriyor",
        constrained: "Kısıtlı",
        stopped: "Durduruldu"
      },
      disabled: "Kapalı",
      off: "Devre kesici kapalı. Kontrolden çıkan bir ajanı hiçbir şey durdurmaz.",
      lineHealthy: "Tüm ajanlar sınırları içinde.",
      lineTripped: "{{name}} için devreye girdi, şimdi {{level}}",
      enabled: "Devre kesici",
      enabledHint: "Her ajanı döngülere, art arda hatalara ve kontrolsüz harcamaya karşı izler.",
      velocity: "Token hızı",
      velocityNow: "Dakikada {{now}}, sınır {{limit}}",
      velocityLimit: "Token hızı sınırı",
      velocityLimitHint: "Yönlendirme yapılmadan önce tüm ekipte dakika başına izin verilen çıktı token sayısı.",
      repeated: "Tekrarlanan araç sınırı",
      repeatedHint: "Yönlendirmeden önce art arda aynı çağrı sayısı",
      errors: "Hata fırtınası sınırı",
      errorsHint: "Kısıtlamadan önce art arda hata sayısı",
      hardStop: "Kesin durdurma",
      hardStopHint: "Devre kesicinin bir ajanı doğrudan durdurmasına izin verir. Kapalıyken yalnızca yönlendirir ve kısıtlar.",
      lastAction: "Son işlem",
      none: "Henüz yok",
      ladder: "Sağlıklı, yönlendiriliyor, kısıtlı, durduruldu. Yönlendirme, ajana durumu özetlemesini ve yaklaşımını değiştirmesini söyler. Kısıtlama bütçesini düşürür. Durdurma ajanı durdurur."
    },
    board: {
      title: "Pano",
      scribe: "Panoya yalnızca {{name}} yazar",
      empty: "Pano boş. İş başladıkça {{name}} doldurur.",
      copyPath: "Pano yolunu kopyala",
      propose: "Değişiklik öner",
      proposeHint: "Öneri olarak {{name}} adlı ajana gönderilir. Panoyu yalnızca {{name}} düzenler.",
      proposePlaceholder: "Panoda neyin değişmesi gerektiği ve neden",
      send: "Öneriyi gönder",
      sent: "Öneri {{name}} adlı ajana gönderildi"
    },
    config: {
      title: "Orkestratör",
      chordTitle: "Bu sekmeyi açar ve kapatır",
      name: "Ad",
      role: "Rol",
      roleHint: "Alandan çıktığınızda kaydedilir. Bir sonraki oturum bunu okur.",
      provider: "Sağlayıcı",
      model: "Model",
      apply: "Uygula",
      engineHint: "{{name}} bir sonraki başlatıldığında uygulanır.",
      mayStart: "Kendi başına geçici ajan başlatabilir",
      mayStartHint: "Geçici ajan tek bir iş yapar ve sonra kaldırılır. Kapalıyken onları yalnızca siz başlatırsınız.",
      mayAddLasting: "Kendi başına kalıcı ajan ekleyebilir",
      mayAddLastingHint: "Siz kapatana kadar açıktır. Kapalıyken istekleri bekler. Eklediği her ajan gelen kutunuzda listelenir.",
      workspace: "Çalışma alanı",
      folder: "Klasör",
      home: "Çalışma alanı ana klasörü",
      noHome: "ayarlanmadı",
      copyPath: "Yolu kopyala",
      runningNow: "Şu an çalışıyor",
      cliDefault: "CLI varsayılanı",
      noSessionYet: "henüz yok",
      reach: "Erişim",
      exportTitle: "Dosya olarak paylaş",
      exportHint: "{{name}} adlı ajanı bir ajan dosyası olarak kaydedin: rol, motor, sunucular, beceriler ve seçtiğiniz diğer her şey. Herkes bu dosyadan bir ajan oluşturabilir.",
      "export": "Ajanı dışa aktar",
      slack: "Slack",
      slackOn: "Bağlı, {{channel}}, {{way}}",
      slackOff: "Kapalı",
      webhooks: "Webhook'lar",
      webhooksCount: "{{count}}, {{on}} açık",
      automations: "Otomasyonlar",
      team: "Ekip",
      connections: "Entegrasyonlar",
      restartCommand: "Yeniden başlatma komutu",
      restartCommandHint: "Yeniden başlat'a bastığınızda ve uygulama açıldığında çalışan komut. Kendi bayraklarınızı eklemek için düzenleyin. Bir sağlayıcı veya model seçmek komutu baştan yazar. Sağlayıcı değişmediğinde son konuşma bu komutun üzerine devam ettirilir.",
      copyCommand: "Komutu kopyala",
      restart: "{{name}} ajanını yeniden başlat",
      restarting: "Yeniden başlatılıyor…",
      restartHint: "Çalışan oturumu sonlandırır ve bu komutu aynı terminalde başlatır.",
      restartApplies: "Önce yukarıdaki sağlayıcıyı ve modeli uygular, sonra yeniden başlatır.",
      slackOnAny: "Bağlı, tüm kanallar, {{way}}"
    }
  },
  onboarding: {
    step: "Adım {{n}} / {{total}}",
    back: "Geri",
    "continue": "Devam",
    join: {
      title: "Giriş yapın ve ekibinize katılın",
      codeLabel: "Davet kodu",
      codePlaceholder: "XXXX-XXXX",
      noCode: "Kodunuz yok mu? Yöneticiniz konsoldaki üyeler sayfasından bir kod oluşturur.",
      secondMachine: "Zaten bir lisansım var; bu yeni bir bilgisayar",
      teamPageOpened: "Ekip sayfanız tarayıcınızda açık. Bu bilgisayar için oradan bir kod alın ve yukarıya yazın. Lisansınız bu bilgisayara taşınır ve şu an kullandığı bilgisayar ekipten çıkar.",
      checking: "Kontrol ediliyor",
      retry: "Yeniden dene",
      error: {
        invalid: "Bu kod geçerli değil. Sizi davet eden kişiyle kontrol edin.",
        used: "Bu kod zaten kullanılmış.",
        expired: "Bu kodun süresi dolmuş. Yöneticinizden yeni bir kod isteyin.",
        certificate: "Munder Difflin, sunucumuzla güvenli bağlantıyı doğrulayamadı. Bu bilgisayarın tarih ve saatini kontrol edin. Doğruysa, ağınızı veya güvenlik yazılımınızı yöneten kişiden {{host}} adresine izin vermesini isteyin, sonra yeniden deneyin.",
        offline: "İnternet bağlantısı yok. Bağlantınızı kontrol edip yeniden deneyin.",
        refused: "Ekibinizin sunucusu bu kodu reddetti. Sizi davet eden kişiye sorun.",
        signin: "Giriş tamamlanmadı. Tarayıcınızla yeniden giriş yapın."
      },
      signin: {
        accountNote: "Katıldığınızda ekibinizin giriş sağlayıcısında sizin için bir hesap oluşturulur. Özel anahtarınız bu bilgisayardan asla çıkmaz."
      },
      identity: {
        lead: "Bu bilgisayarın kimliği oluşturuluyor ve ekibinize kaydediliyor. Bu biraz sürer.",
        yourTeam: "ekibiniz",
        keys: "Anahtarlarınız bu bilgisayarda oluşturuluyor",
        registering: "Kayıt yapılıyor: {{org}}",
        checking: "Ekibinizde kimlerin olduğu kontrol ediliyor",
        privateKeyNote: "Özel anahtarınız bu bilgisayardan asla çıkmaz. Mesajlarınızı biz bile okuyamayız.",
        keyringUnavailable: "Sistem anahtarlığınız kullanılamıyor, bu yüzden koruyamayacağımız bir anahtar oluşturmayacağız. Anahtarlık geri gelene kadar ekip mesajlaşması duraklatıldı. Bu bilgisayardaki hiçbir şey kaybolmaz ve anahtarlık kurtarılamazsa yeni bir bilgisayar olarak yeniden katılabilirsiniz.",
        keyringNotEncrypting: "Bu bilgisayardaki tek anahtarlık gizli değerleri paylaşılan bir anahtarla saklıyor; bu şifreleme sayılmaz, bu yüzden özel anahtarınızı oraya koymayacağız. Gerçek bir anahtarlık kullanılabilir olana kadar ekip mesajlaşması duraklatıldı. Bu mümkün olmazsa yeni bir bilgisayar olarak yeniden katılabilirsiniz."
      },
      joined: {
        title: "Katıldınız.",
        sub: "Artık {{org}} üyesisiniz."
      },
      isLicenseKey: "Bu bir davet kodu değil, lisans anahtarı.",
      useLicenseKey: "Bunun yerine tek başıma kur",
      codeTitle: "Davet kodunuzu girin",
      codeLead: "Giriş yaptınız. Yöneticinizin gönderdiği davet kodunu girin."
    },
    signin: {
      lead: "Tarayıcınızla giriş yapın. İşiniz bitince bu ekran kendiliğinden ilerler.",
      leadTeam: "Önce tarayıcınızla giriş yapın. Davet kodu bir sonraki adımda.",
      open: "Giriş için tarayıcıyı aç",
      linkLabel: "Veya bu bağlantıyı herhangi bir tarayıcıda açın",
      linkWait: "Bağlantınız hazırlanıyor",
      copy: "Kopyala",
      copied: "Kopyalandı",
      codeLabel: "Tarayıcıdaki kod",
      codePlaceholder: "Kodu veya bağlantının tamamını yapıştırın",
      use: "Bu kodu kullan",
      waiting: "Giriş yapmanız bekleniyor. Bu ekran kendiliğinden ilerler.",
      finishing: "Girişiniz tamamlanıyor",
      expired: "Bu bağlantının süresi doldu. Yeni bir bağlantı için düğmeye basın.",
      inTitle: "Giriş yaptınız",
      inAs: "{{email}} olarak giriş yaptınız.",
      inNoName: "Bu bilgisayarda hesabınızla giriş yapıldı.",
      inTeam: "Tarayıcıda giriş tamamlandı. Sırada davet kodu var.",
      another: "Başka bir hesap kullan",
      anotherConfirm: "Bu bilgisayarda {{org}} hesabından çıkmak için yeniden basın",
      again: "Yeniden giriş yap",
      againLead: "Bir giriş yalnızca tek denemede ve kısa bir süre için geçerlidir. Devam etmek için bir kez daha giriş yapın.",
      keyAddedTitle: "PRO anahtarınız eklendi",
      keyAddedLead: "Bu hesabın bir PRO anahtarı var. Anahtar artık bu bilgisayarda etkin.",
      keyLabel: "Anahtarınız",
      keyFailedTitle: "PRO anahtarınız eklenmedi",
      keyFailedLead: "Giriş yaptınız. Kurulum anahtar olmadan devam ediyor.",
      keyUsedLead: "PRO anahtarınız başka bir kurulumda etkin. Buraya taşımak için lisans ayarlarını açın, ardından yeniden giriş yapın.",
      keyRefusedLead: "Giriş yaptınız ancak hesabınızın PRO anahtarı burada etkinleştirilemedi. Lisans ayarlarında kontrol edin veya ücretsiz erişimle devam edin.",
      keyOtherAccountLead: "Bu bilgisayar başka bir Munder Difflin hesabına bağlı. Web sitesinde o hesaba giriş yapıp lisansını taşıyın, ardından burada tekrar giriş yapın.",
      licenceSettings: "Lisans ayarlarını aç",
      continueFree: "Ücretsiz erişimle devam et",
      signInAgain: "Yeniden giriş yap"
    },
    workspace: {
      title: "Çalışma alanınıza ad verin",
      lead: "Ajanlarınızın yaptığı her şey bu bilgisayardaki tek bir klasörde durur: işleri, hafızaları, görevleri ve geçmişleri.",
      forOrg: "{{org}} için kuruluyor",
      name: "Çalışma alanı adı",
      folder: "Klasör",
      browse: "Göz at",
      hint: "Makul bir varsayılan. İkisini de daha sonra Ayarlar'dan değiştirebilirsiniz.",
      readAs: "Teknik bir kullanıcı mısınız, değil misiniz?",
      plain: "Teknik olmayan",
      plainDesc: "Roller, görevler ve sizi bekleyenler, sade bir dille. ID'ler ve yollar bir tık uzakta kalır.",
      technical: "Teknik",
      technicalDesc: "Model ID'leri, oturum ID'leri ve ham yollar, satır içinde gösterilir.",
      engine: "{{godName}} motoru",
      engineHint: "{{godName}} ajanını çalıştıran yapay zekâ motoru. Diğer ajanlar daha sonra farklı bir motor kullanabilir.",
      model: "Model",
      avail: {
        installed: "Kurulu",
        installs: "İlk açılışta kurulur",
        missing: "Kurulu değil"
      },
      engineMissing: "{{label}} bu bilgisayarda kurulu değil ve uygulamada bunun için bir yükleyici yok. Önce kurup yeniden kontrol edin veya ilk açılışta kendini kuran Claude Code'u seçin.",
      checkAgain: "Yeniden kontrol et",
      installDocs: "Kurulum talimatları",
      errFolder: "Önce çalışma alanına bir ad verin.",
      errCreate: "Çalışma alanı klasörü oluşturulamadı.",
      later: "Depolar, bildirimler ve uyanık tutma, çalışma alanı açıldıktan sonra Ayarlar'da.",
      readAsHint: "Bu yalnızca kelimeleri değiştirir, neler yapabileceğinizi asla. İki yanıt da aynı bilgileri ve aynı kontrolleri gösterir.",
      errSpace: "Klasör adında boşluk olamaz.",
      useSuggestion: "{{suggestion}} adını kullan"
    },
    team: {
      title: "Orkestratörünüzle tanışın",
      lead: "{{godName}}, sizinle birlikte başlayan ve ofisi yöneten ajandır. Çalışma alanından istediğiniz zaman daha fazla ajan işe alın.",
      orchestrator: "orkestratör",
      orchestratorLine: "Her mesajı yönlendirir, panoyu tutar, bütçeden ve devre kesiciden sorumludur.",
      firstAgentLine: "İlk ajanınız. Ona şimdi bir rol verin ya da {{godName}} ilk görevinize göre onu bilgilendirsin.",
      change: "Değiştir",
      open: "Çalışma alanını aç",
      opening: "Açılıyor"
    },
    orchestrator: {
      title: "Orkestratörünüzle tanışın",
      lead: "Bir ajan diğerlerini yönetir. Ekibinizin yaptığı her şey ondan geçer, bu yüzden elle kurmaya değer olan odur.",
      factRoute: "Sizinle ajanlarınız arasındaki ve ajanların kendi aralarındaki her mesajı yönlendirir.",
      factBoard: "Görev panosunu tutar, işleri dağıtır ve takılan her şeyin peşine düşer.",
      factBudget: "Bütçeden ve devre kesiciden sorumludur, böylece hiçbir şey paranızı kontrolsüzce harcamaz.",
      nameLabel: "Ona ne ad vermek istersiniz?",
      nameHint: "Bundan sonra {{current}} yerine bu adı kullanır. Ekip arkadaşlarınız gönderdiği her mesajda bu adı görür, bu yüzden kuruluşunuzda başka kimsenin almadığı bir ad olmalı.",
      command: "Komut",
      commandHint: "Motorunuzu başlatan komut. Bu bilgisayarda tam yazıldığı gibi çalışır.",
      noInbox: "{{label}} diğer ajanlarınızdan mesaj alamaz; bu motordaki bir orkestratör iş dağıtabilir ama hiç yanıt alamaz. Bunu istediğinizden emin değilseniz başka bir motor seçin."
    },
    entry: {
      title: "Munder Difflin'i nasıl kullanacaksınız?",
      lead: "Kendiniz için ya da ekibinizle kurun. Fikrinizi daha sonra değiştirebilirsiniz.",
      teamTitle: "Ekibimle",
      teamDesc: "Ajanlarınız ekip arkadaşlarınızın ajanlarına iş aktarır, aradan geçenleri siz onaylarsınız.",
      teamNeed: "Yöneticinizin gönderdiği davet kodu gerekir.",
      soloTitle: "Tek başıma",
      soloDesc: "Her şey bu bilgisayarda çalışır. Ekip arkadaşı yok, ortak beyin yok.",
      soloNeed: "Giriş yapmak için bir e-posta adresi gerekir.",
      backToClassic: "Klasik'e dön",
      wallTitle: "Çalışmaya devam etmek için bir hesap oluşturun",
      wallLead: "Bu güncelleme bir hesap gerektiriyor. Ücretsiz bir hesap yeterli. Ajanlarınız, hafızaları ve dosyalarınız bu bilgisayarda kalır. Hiçbir şey yüklenmez, hiçbir şey silinmez; yeniden giriş yaptığınızda hepsi burada olur.",
      wallSame: "Zaten bir PRO anahtarınız veya ekip davetiniz var mı? Yukarıdaki aynı iki seçeneği kullanın.",
      wallCertificate: "Munder Difflin, sunucumuzla güvenli bağlantıyı doğrulayamadı. Bu bilgisayarın tarih ve saatini kontrol edin. Doğruysa, ağınızı veya güvenlik yazılımınızı yöneten kişiden {{host}} adresine izin vermesini isteyin, sonra yeniden deneyin. Çalışmanız bu bilgisayarda güvende.",
      wallOffline: "Giriş yapmak için internet gerekir. Çalışmanız bu bilgisayarda güvende. Yeniden bağlanıp tekrar deneyin."
    },
    license: {
      title: "Lisans anahtarınızı girin",
      lead: "Anahtar bireysel planınızla birlikte geldi. Bu bilgisayarı etkinleştirir.",
      label: "Lisans anahtarı",
      whereIsIt: "Anahtarınız konsolunuzda ve planınızın makbuzunda yer alır.",
      openConsole: "Konsolumu aç",
      activate: "Etkinleştir",
      checking: "Kontrol ediliyor",
      retry: "Yeniden dene",
      active: {
        title: "Planınız etkin",
        sub: "Bu bilgisayar lisanslandı. Şimdi ajanlarınızın çalışacağı çalışma alanını kurun."
      },
      problem: {
        empty: "Konsolunuzdaki lisans anahtarını girin.",
        "looks-like-invite": "Bu bir ekip davet kodu. Geri dönüp ekibe katılmayı seçin.",
        "wrong-prefix": "Lisans anahtarı MDS ile başlar. Tamamını kopyaladığınızdan emin olun.",
        "wrong-length": "Lisans anahtarında MDS'den sonra on beş karakter vardır. Tamamını kopyaladığınızdan emin olun.",
        "bad-character": "Bu anahtarda hiçbir lisans anahtarında kullanılmayan bir karakter var. Konsolunuzdakiyle karşılaştırın.",
        "bad-checksum": "Bu anahtarda bir yazım hatası var. Konsolunuzdakiyle karşılaştırın."
      },
      error: {
        invalid: "Sunucu bu anahtarı tanımıyor.",
        used: "Bu anahtar zaten başka bir bilgisayarda etkin. Konsolunuzdan serbest bırakın, sonra yeniden deneyin.",
        expired: "Bu planın süresi doldu. Konsolunuzdan bir aylık veya bir yıllık süre satın alın, anahtar yeniden çalışır.",
        certificate: "Munder Difflin, sunucumuzla güvenli bağlantıyı doğrulayamadı. Bu bilgisayarın tarih ve saatini kontrol edin. Doğruysa, ağınızı veya güvenlik yazılımınızı yöneten kişiden {{host}} adresine izin vermesini isteyin, sonra yeniden deneyin.",
        offline: "Sunucuya ulaşılamadı. Bağlantınızı kontrol edin, sonra yeniden deneyin.",
        refused: "Sunucu bu anahtarı reddetti.",
        unavailable: "Bu sürüm henüz anahtar etkinleştiremiyor. Uygulamayı Sürüm ve güncellemeler bölümünden güncelleyin, sonra yeniden deneyin.",
        server: "Sunucumuz PRO anahtarınızı eklerken bir sorun yaşadı. Bir dakika sonra tekrar giriş yapın.",
        unauthorized: "Bu kurulum doğrulanamadı. Tekrar giriş yapın.",
        inactive: "PRO lisansınız etkin değil. Hesap > Lisans sayfasında ödemeyi kontrol edin.",
        forbidden: "Bu kurulum bu PRO lisansını etkinleştiremiyor. Hesap > Lisans sayfasını kontrol edin veya destekle iletişime geçin.",
        other_account: "Bu bilgisayar zaten başka bir hesabın lisansını kullanıyor."
      }
    },
    theme: {
      kicker: "Ajanlarının yaşadığı yer",
      title: "Bir simülasyon seç.",
      titleMark: "simülasyon",
      lead: "Bu, ajanlarının içinde yaşadığı bir simülasyon. Simülasyonlar deterministiktir. Daha sonra ajanların için kendi simülasyonunu tasarlayabilirsin.",
      fine: "İstediğin zaman Ayarlar’dan değiştirebilirsin.",
      picked: "Seçildi",
      orchestratorLabel: "Orkestratör",
      selected: "{{name}} seçildi",
      office: "Munder Difflin",
      description: {
        office: "İşleri halletmek için tanıdık bir yer.",
        "wizard-school": "Bir sonraki büyük fikrine biraz sihir kat.",
        "open-seas": "Ekibinle rotanı belirle.",
        playroom: "Büyük fikirler. Küçük oyuncaklar.",
        "neon-district": "Hava karardıktan sonra bir şeyler üret.",
        "executive-wing": "Bir sonraki planını harekete geçir.",
        "hacker-house": "Kendini evinde hisset. Bir şeyler yayınla."
      },
      minimal: {
        name: "Minimal",
        line: "Daha sade bir şey mi istersin? Bu işine yarar.",
        detail: "Ofis yok; ajanlarının işi, token'ları, soruları ve görevleri tek panoda."
      }
    }
  },
  workspace: {
    title: "Çalışma alanı",
    close: "Kapat",
    lead: "Ajanlarınızın yaptığı her şey bu bilgisayardaki tek bir klasörde durur. Başka bir çalışma alanına geçin, diskten birini açın veya yenisini başlatın. Geçiş yapmak uygulamayı yeniden yükler.",
    current: "Geçerli",
    recent: "Son kullanılanlar",
    "switch": "Geç",
    opening: "{{name}} açılıyor. Uygulama yeniden yüklenecek.",
    openAnother: "Başkasını aç",
    createNew: "Yeni oluştur",
    note: "İkisi de bir klasöre göz atar: boş bir klasör yeni bir çalışma alanı başlatır, içinde çalışma alanı olan bir klasör ise onu açar.",
    errOpen: "Bu klasör açılamadı."
  },
  bundles: {
    title: "Rol paketi ver",
    sub: "Tek tıkla bir ajana rolünün ihtiyaç duyduğu her şeyi verir. Sonra Yetenekler altında azaltın.",
    pickAgent: "Ajan",
    pickBundle: "Paket",
    noAgents: "Önce bir ajan ekleyin.",
    grant: "Ver",
    grantTo: "{{name}} adlı ajana ver",
    willGrant: "Verilecek {{count}} MCP sunucusu, {{already}} tanesi zaten açık.",
    nothingToGrant: "Verilecek bir şey yok: MCP sunucuları yalnızca Claude Code'a ulaşır.",
    granted: "{{name}} adlı ajana verildi: {{list}}.",
    nothingNew: "{{name}} adlı ajanda bu paketteki tüm MCP sunucuları zaten vardı.",
    failed: "Paket {{name}} adlı ajana verilemedi.",
    openAgent: "Aç",
    alreadyHas: "bu ajan için zaten açık",
    skillsNote: "Beceriler uygulamayla birlikte gelir ve her ajanda bir sonraki başlatmadan itibaren açıktır; verilecek bir şey yok.",
    toolsNote: "Araçlar bu bilgisayarla ilgili olgulardır. Bunları Ayarlar, Ön koşullar altında kontrol edin.",
    designer: {
      label: "Tasarımcı",
      blurb: "Uçtan uca tasarım işi: referanslar, belgeler, çalışma alanındaki dosyalar."
    },
    "software-engineer": {
      label: "Yazılım mühendisi",
      blurb: "Tam teknik set: kod, git, GitHub, belgeler, bir veritabanı, bir denetim becerisi."
    },
    "product-manager": {
      label: "Ürün yöneticisi",
      blurb: "Sorunlar, posta ve takvim, web araması ve incelemeler için tarih aralıkları."
    },
    "frontend-developer": {
      label: "Ön yüz geliştirici",
      blurb: "Çerçeve belgeleri, depo ve açık kaynak takibi için GitHub ile UI ve UX işi."
    },
    "founders-office": {
      label: "Asistan · Kurucu ofisi",
      blurb: "Bağlayıcılar ve bilgisayar: posta, takvim, arama, dosyalar ve uygulamanın entegrasyonları."
    },
    "community-manager": {
      label: "Topluluk yöneticisi",
      blurb: "Web'i, postayı ve GitHub'ı okur; bugün, dün ve bu hafta aralıkları elinin altında."
    },
    "growth-hacker": {
      label: "Büyüme uzmanı",
      blurb: "Arama, web ve veritabanı, büyümenin ölçüldüğü kayan zaman aralıklarıyla."
    },
    "demand-generation": {
      label: "Talep yaratma",
      blurb: "Satış: arama, web, posta ve takvim, veritabanı ve ay ile çeyrek aralıkları."
    },
    "cold-outreach": {
      label: "Soğuk erişim",
      blurb: "Kişileri bulur ve onlara yazar: arama, web, posta ve takvim."
    },
    cfo: {
      label: "CFO",
      blurb: "Finans: veritabanı, posta ve takvim ve tüm ay, çeyrek ve yıl aralıkları."
    },
    legal: {
      label: "Hukuk",
      blurb: "Okur ve akıl yürütür: web, arama, çalışma alanındaki dosyalar ve yıl aralıkları."
    },
    includes: "{{role}} rolünün içeriği",
    counts: "{{mcp}} sunucu, {{skills}} beceri, {{tools}} araç",
    thisGrant: "Bu işlem",
    toAdd: "Eklenecek sunucular",
    alreadyOn: "Zaten açık",
    mcpNote: "Bu düğmenin yazdığı kısım. Her sunucu yalnızca bu ajan için açılır ve Yetenekler altında azaltabilirsiniz."
  },
  prereq: {
    title: "Ön koşullar",
    confirm: "Bu bilgisayarda yerel sürüm ve yol kontrolleri çalıştırır, hiçbir şey dışarı çıkmaz.",
    check: "Şimdi kontrol et",
    checking: "Kontrol ediliyor",
    recheck: "Yeniden kontrol et",
    office: {
      confirm: "{{office}} ortamınızda hangi araçların olduğunu kontrol eder. Hiçbir şeyi değiştirmez.",
      summary: "{{office}} ortamınızda {{found}}/{{total}} bulundu",
      foot: "{{office}} ortamınızda eksik bir araç varsa düzeltmek bize düşer: support@harnessmd.com adresinden bize yazın.",
      noAnswer: "{{office}} ortamınız bu kontrole yanıt vermedi. Daha sonra yeniden deneyin; sorun sürerse support@harnessmd.com adresinden bize yazın."
    },
    summary: "{{found}}/{{total}} bulundu",
    found: "Bulundu",
    missing: "Bulunamadı",
    copied: "Kopyalandı",
    docs: "Belgeler",
    kind: {
      prerequisite: "Ön koşullar",
      memory: "Hafıza katmanı",
      engine: "Ajan motorları"
    }
  },
  skills: {
    modeLabel: "Kurulu veya göz at",
    installed: "Kurulu",
    browse: "Göz at",
    search: "Becerilerde ara",
    category: "Kategori",
    publisher: "Yayıncı",
    allCategories: "Tüm kategoriler",
    allPublishers: "Tüm yayıncılar",
    refresh: "Yenile",
    scanning: "Bu bilgisayar taranıyor",
    none: "Henüz kurulu beceri yok.",
    noMatch: "Eşleşen bir şey yok.",
    loadingCatalog: "Katalog yükleniyor",
    cachedCopy: "Önbellekteki kopya gösteriliyor: {{error}}",
    count: "{{count}} beceri.",
    countShown: "{{count}} beceri, ilk {{shown}} tanesi gösteriliyor.",
    installNote: "Kurulum, beceriyi bu bilgisayarın Claude Code beceri klasörüne koyar; buradaki her ajan beceriyi bir sonraki başlatmadan itibaren kullanabilir.",
    install: "Kur",
    installing: "Kuruluyor",
    installedToast: "{{name}} kuruldu.",
    installFailed: "Beceri kurulamadı.",
    learnMore: "Daha fazla bilgi",
    openFolder: "Klasörü aç",
    shipsWithApp: "Uygulamayla birlikte gelir.",
    remove: "Kaldır",
    removeTitle: "{{name}} kaldırılsın mı?",
    removeBody: "Beceri klasörünü bu bilgisayardan siler. Ajanlar bir sonraki başlatmada beceriyi kaybeder.",
    removedToast: "{{name}} kaldırıldı.",
    removeFailed: "Beceri kaldırılamadı."
  },
  conn: {
    sub: "Ajanlarınızın uygulama üzerinden ulaştığı REST uç noktaları. Anahtar uygulamada kalır.",
    add: "Bağlantı ekle",
    addKind: "{{kind}} ekle",
    loading: "Yükleniyor",
    empty: "Bağlantı, ajanlarınızın uygulama üzerinden ulaştığı bir REST API'dir. Anahtar şifreli depolamada kalır ve hiçbir ajana ulaşmaz.",
    countLine: "{{count}} bağlantı, {{usable}} tanesi ajanlar için hazır.",
    label: "Etiket",
    id: "ID",
    baseUrl: "Temel URL",
    baseUrlFixed: "{{kind}} hazır ayarı tarafından belirlenir.",
    auth: "Kimlik doğrulama",
    authFixed: "Hazır ayar tarafından belirlenir.",
    authKind: {
      none: "Yok (herkese açık API)",
      bearer: "Bearer belirteci",
      header: "Özel başlık",
      github: "GitHub",
      prefix: "Önekli başlık",
      query: "Sorgu parametresi",
      basic: "HTTP temel kimlik doğrulama"
    },
    header: "Başlık adı",
    secret: "Gizli değer",
    secretNote: "Yalnızca yazma: şifreli depolamaya kaydedilir ve bir daha gösterilmez.",
    secretKeep: "Kayıtlı bir anahtar var. Korumak için boş bırakın veya değiştirmek için yenisini yapıştırın.",
    enabled: "Etkin",
    enabledHint: "Anahtarı kaydedildikten sonra her ajan etkin bir bağlantıya ulaşabilir.",
    test: "Test et",
    ok: "Bağlandı",
    okStatus: "Bağlandı ({{status}})",
    fail: "Başarısız: {{error}}",
    testFailed: "Test çalışmadı.",
    edit: "Düzenle",
    remove: "Kaldır",
    removeTitle: "{{label}} kaldırılsın mı?",
    removeBody: "Ajanlar bu bağlantıyı hemen kaybeder. Kayıtlı anahtar da onunla birlikte silinir.",
    removed: "{{label}} kaldırıldı.",
    removeFailed: "Bağlantı kaldırılamadı.",
    added: "{{label}} eklendi.",
    updated: "{{label}} güncellendi.",
    saveFailed: "Bağlantı kaydedilemedi.",
    errLabel: "Bağlantıya bir etiket verin.",
    errUrl: "Temel URL https:// (veya http://localhost) ile başlamalıdır.",
    errHeader: "Başlık adı yalnızca harf, rakam ve kısa çizgi içerebilir.",
    pickTitle: "Bir hizmet seçin",
    pickSub: "Her hazır ayar temel URL'yi ve kimlik doğrulama biçimini doldurur. Diğer her şey için Özel REST API'yi seçin.",
    pickFoot: "Bir sonraki ekranda her alanı değiştirebilirsiniz.",
    youChooseUrl: "Temel URL'yi siz girersiniz",
    kind: {
      github: "GitHub API",
      "custom-rest": "Özel REST API",
      git: "Git depoları"
    },
    pick: {
      git: "Bu ofisin özel depoları klonlamasına ve ajanlarının pull ve push yapmasına izin verir. GitHub API çağrıları için GitHub API'yi seçin."
    },
    authWhy: {
      none: "İsteğe hiçbir şey eklenmez. Anahtar gerektirmeyen API'ler için.",
      bearer: "Authorization: Bearer ve anahtarınızı gönderir. En yaygın biçim; Stripe, Notion ve Sentry bunu kullanır.",
      header: "Anahtarınızı tek başına, adını sizin verdiğiniz bir başlık altında gönderir. Belgeler anahtarın önünde hiçbir kelime olmayan bir başlık gösteriyorsa bunu seçin. Belgeler size bir ID ve bir gizli değer veriyorsa bunun yerine HTTP basic seçin.",
      prefix: "Adını sizin verdiğiniz bir başlık altında önce bir kelime, sonra anahtarınızı gönderir. Belgeler anahtarın önünde Token, ApiKey veya SSWS gösteriyorsa bunu seçin.",
      query: "Anahtarınızı her URL'de bir sorgu parametresi olarak gönderir. Hava durumu, haber ve harita API'lerinde yaygındır.",
      basic: "Bir kullanıcıyı ve anahtarınızı HTTP basic olarak gönderir. Atlassian, Twilio ve Mailgun e-posta ve token'ı bu şekilde alır.",
      github: "Authorization: Bearer ve token'ınızı, GitHub REST API'nin beklediği iki başlıkla birlikte gönderir."
    },
    headerHint: "Sağlayıcınızın belgelerindeki başlık adı. Harf, rakam ve kısa çizgi.",
    prefix: "Önek kelimesi",
    prefixHint: "Tek kelime. Anahtarınızdan önceki boşluk sizin için eklenir.",
    param: "Sorgu parametresi",
    paramHint: "Sağlayıcınızın belgelerindeki parametre adı.",
    user: "Kullanıcı",
    userHint: "Çiftin sol yarısı, genellikle bir e-posta. Anahtarınız sağ yarısıdır ve şifreli depolamada kalır.",
    probe: "Test yolu",
    probeHint: "İsteğe bağlı. Test'in çağırdığı, temel URL altındaki salt okunur bir yol; örneğin plans?count=1. Temel URL'nin kendisini test etmek için boş bırakın.",
    keyRejected: "Anahtar reddedildi ({{status}}). Anahtarı ve HTTP basic için kullanıcıyı kontrol edin.",
    pathNotFound: "Hizmete ulaşıldı, ancak test yolu bulunamadı (404). Anahtarı kontrol etmek için bir Test yolu ayarlayın.",
    sends: "Gönderilenler",
    sendsNothing: "İsteğe hiçbir şey eklenmez.",
    sendsMasked: "Yıldızlar anahtarınızın yerini gösterir. Anahtarın kendisi bir daha gösterilmez.",
    docs: "{{kind}} belgeleri",
    errPrefix: "Önek, harf, rakam veya kısa çizgiden oluşan tek bir kelimedir.",
    errParam: "Parametre adı yalnızca harf, rakam, nokta, alt çizgi ve kısa çizgi içerebilir.",
    errUser: "Çiftin kullanıcısını iki nokta olmadan girin.",
    errDuplicate: "Bu ID'yi zaten bir bağlantı kullanıyor. Etiketi değiştirin.",
    emptyTitle: "Henüz bağlantı yok",
    step1: "Bağlantı ekle'ye basın.",
    step2: "Hizmetinizi seçin veya diğer her şey için Özel REST API'yi seçin.",
    step3: "Anahtarı yapıştırın, kaydedin, sonra API yanıtını görmek için Test et'e basın."
  },
  limits: {
    title: "Kullanım sınırları",
    md: {
      plan: "Ücretsiz",
      month: "Bu ay",
      usedOf: "{{used}} / {{tokens}} token",
      resets: "{{date}} tarihinde yenilenir",
      tip: "Bu ayki ücretsiz Munder Difflin tokenları: {{pct}}% kullanıldı",
      topup: "Ek paket: {{price}} karşılığında {{tokens}} token",
      topupTip: "Tek ödeme, abonelik yok: bu ayın kullanımı 0'a döner ve sınırı {{tokens}} token olur. Ücretsiz kota bir sonraki aylık sıfırlamada geri gelir. Web sitemizi açar."
    },
    chipNone: "Sınırlar",
    checking: "Kontrol ediliyor",
    checkNow: "Şimdi kontrol et",
    checkNowTip: "Şimdi kontrol et. Her motora en fazla 5 dakikada bir sorulur.",
    upToAge: "Değerler en fazla {{time}} önceye ait",
    ageTag: "{{time}} önce",
    asOf: "{{time}} önceki durum",
    minutes: "{{m}} dk",
    hours: "{{h}} sa {{m}} dk",
    tabLocal: "Yerel ofis",
    tabCloud: "Cloud Office",
    h5: "5 saatlik",
    weekly: "Haftalık",
    weeklyLimit: "Haftalık sınır",
    h5Limit: "5 saatlik sınır",
    weeklyCredits: "Haftalık krediler",
    used: "%{{pct}} kullanıldı",
    left: "%{{pct}} kaldı",
    noReading: "Henüz ölçüm yok",
    notInstalled: "Kurulu değil",
    chipUnit: "Kota verileri mevcut olduğunda üst çubuk kullanılan yüzdeyi gösterir.",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "{{m}} dk sonra sıfırlanır",
    resetsIn: "{{h}} sa {{m}} dk sonra sıfırlanır",
    resetsOn: "Sıfırlanma: {{day}} {{time}}",
    resetPassed: "Sıfırlanma: {{time}}. O zamandan beri yeni değer yok.",
    near: "Sınıra yakın",
    reached: "Sınıra ulaşıldı",
    notUpdated: "Güncellenmedi",
    notAvailable: "Kullanılamıyor",
    inTerminal: "Terminalde",
    whyAntigravityTerminal: "Kotalarınızı ve yenilenme zamanlarını görmek için Antigravity terminalinde /usage komutunu çalıştırın.",
    whyOpencode: "OpenCode uygulamaya okunacak sınır bilgisi vermez. OpenCode Go kullanıyorsanız sınırları onun konsolunda görün.",
    notInstalledOffice: "{{engine}}, {{office}} ortamınızda kurulu değil.",
    notInstalledHere: "{{engine}} bu bilgisayarda kurulu değil.",
    apiKeyNoLimits: "{{engine}} bir API anahtarıyla giriş yapmış; bu anahtarın plan sınırı yok.",
    planApiKey: "API anahtarı",
    grokNone: "Uygulama başladığından beri Grok Build çalışmadı. Değeri bir sonraki çalışmadan sonra görünür.",
    grokNotRead: "Uygulama bu Grok Build sürümünden sınırları okuyamıyor.",
    upToAgeMost: "Değerlerin çoğu en fazla {{time}} önceye ait",
    planNoteHere: "Plan, bu bilgisayardaki girişe aittir. Başka şekilde giriş yapmış bir ajan farklı olabilir.",
    planNoteOffice: "Plan, bu ofisteki girişe aittir. Başka şekilde giriş yapmış bir ajan farklı olabilir.",
    lastSeenRunning: "Son görülme: {{engine}} çalışırken",
    creditNote: "Haftalık kredi kullanımı",
    loading: "Sınırlarınız okunuyor. Bu biraz sürebilir.",
    readFailed: "Sınırlar şu anda okunamadı.",
    noLimits: "{{engine}} hiçbir sınır bildirmedi.",
    claudeNone: "Uygulama başladığından beri bir Claude Code ajanından yanıt gelmedi. Göstergeler bir sonraki yanıttan sonra dolar.",
    failedOld: "{{engine}} şu anda okunamadı. Bu değerler {{time}} önceye ait.",
    failedNone: "{{engine}} şu anda okunamadı.",
    failedRetry: "Şimdi kontrol et, en fazla 5 dakikada bir yeniden dener.",
    notReadYet: "{{engine}} motorundan henüz değer yok.",
    officeNotRead: "{{office}} ortamınıza şu anda ulaşılamadı.",
    officeNotReadWhy: "Ulaşılamıyor olabilir veya eski bir sürümde olabilir. Yanıt verdiğinde değerleri görünür.",
    foot: "Claude Code ve Codex değerleri ajanları çalıştıkça, Grok Build değerleri ise o çalışırken gelir. Antigravity bu paneli açtığınızda, en fazla 5 dakikada bir okunur.",
    fromAgent: "{{agent}} adlı ajanın son yanıtından",
    askedEngine: "Uygulama {{engine}} motoruna sordu",
    chipAria: "Kullanım sınırları. Sınırına en yakın: {{engine}}, {{window}}, yüzde {{pct}}. {{reset}}",
    cellTip: "{{engine}}, {{window}}: %{{pct}} kullanıldı. {{reset}}",
    showInBar: "Üst çubukta göster",
    show: "Göster",
    engines: "Motorlar",
    office: "Ofis",
    lookAll: "Tüm motorlar",
    lookClosest: "Yalnızca en yakın",
    lookIcon: "Yalnızca simge",
    officeLocal: "Yerel",
    officeCloud: "Bulut",
    officeBoth: "İkisi de"
  },
  chrome: {
    depth: "Bu kişinin gördükleri",
    depthTip: "Bu kişinin gördükleri. İlk kurulumdaki teknik veya teknik olmayan yanıtını izler.",
    simple: "Basit",
    technical: "Teknik",
    connected: "Bağlı",
    reconnecting: "Yeniden bağlanıyor",
    connectionTip: "Ekiple bağlantınız. Ekip ekranını açar.",
    windowMenu: "Menü",
    themeLight: "Açık tema",
    themeDark: "Koyu tema",
    settings: "Ayarlar",
    version: "Sürüm {{version}}. Güncellemeleri denetlemek için tıklayın",
    update: {
      downloading: "İndiriliyor %{{pct}}",
      restart: "v{{version}}, yeniden başlat",
      update: "v{{version}}, güncelle",
      download: "v{{version}}, indir",
      checking: "Kontrol ediliyor",
      failed: "Güncelleme denetimi başarısız",
      latest: "Güncel"
    },
    latestToast: "En son sürümü kullanıyorsunuz: v{{version}}. Az önce denetlendi.",
    startedTitle: "v{{version}} tarayıcınızda indiriliyor",
    startedBody: "İndirme bitince bu uygulamadan çıkın ve yeni sürümü mevcut sürümün üzerine kurun. Uygulamayı açıp aynı projeyi seçin. Ajanlarınız, hafızaları ve ayarlarınız olduğu yerde kalır.",
    startedOn: "{{os}} üzerinde",
    gotIt: "Anladım"
  },
  notice: {
    updateDownloaded: "v{{version}} güncellemesi indirildi",
    restartToUpdate: "Güncellemek için yeniden başlat",
    updateAvailable: "v{{version}} kullanılabilir",
    download: "İndir",
    openReleases: "Sürümleri aç",
    completed: "{{name}} bitirdi: {{summary}}",
    needsFix: "{{name}} için düzeltme gerekiyor: {{message}}",
    request: "{{machine}} bilgisayarından {{name}} size iş göndermek istiyor:",
    message: "{{machine}} bilgisayarından {{name}} size bir mesaj gönderdi:",
    allowOnce: "Bir kez izin ver",
    updateDownloadedBody: "İstediğiniz zaman yeniden başlatın, hiçbir şey kendiliğinden yeniden başlamaz.",
    updateAvailableBody: "Bu kurulum kendini güncelleyemez. Yeni sürümü sürümler sayfasından alın.",
    whatsNew: "Yenilikler",
    readMore: "Devamını oku",
    later: "Sonra"
  },
  quit: {
    title: "Şimdi çıkılsın mı?",
    runningOne: "1 ajan hâlâ çalışıyor",
    runningMany: "{{count}} ajan hâlâ çalışıyor",
    body: "Çıkmak çalışan her oturumu sonlandırır ve bellekte tutulan kaydedilmemiş ilerlemeyi atar. Her oturumdaki konuşma, oturum kapanınca kaybolur.",
    tip: "Mesai bitimi güvenli çıkış yoludur: orkestratör her ajana işini commit ettirir ve hafızasını kaydettirir, herkes onayladığında uygulama kendini kapatır. Hiçbir şey kaybolmaz.",
    keep: "Çalışmaya devam etsinler",
    closingTime: "Mesai bitimi",
    kill: "Sonlandır ve çık",
    killing: "Çıkılıyor",
    errorStart: "Mesai bitimi başlatılamadı.",
    ctWorking: "Toparlanıyor",
    ctSlow: "Hâlâ toparlanıyor",
    ctDone: "Kaydedildi. Yarın görüşürüz",
    ctBody: "Orkestratör mesai bitimini duyurdu. Her ajan işini bir kenara bırakır, hafızasını kaydeder ve geri bildirir. Uygulama, yalnızca orkestratör hiçbir şeyin kaybolmayacağını onayladıktan sonra kapanır.",
    ctDoneBody: "Her ajan hafızasını kaydetti ve orkestratör kapanışı onayladı. Uygulama birazdan kendini kapatır.",
    ctProgress: "{{total}} ajandan {{acked}} tanesi onayladı",
    ctWaitingGod: "Orkestratör bekleniyor",
    ctNone: "Çalışan ajan yok. Orkestratör bekleniyor",
    ctSlowHint: "Bu biraz uzun sürüyor. Bir ajan sıkıştırmanın ortasında veya bir araç çağrısının derinlerinde olabilir. Beklemeye devam edin ya da veri kaybını kabul edip zorla çıkın.",
    ctCancel: "İptal et, işe dön",
    ctForce: "Şimdi zorla çık",
    killAll: "Hepsini sonlandır ve çık",
    killBody: "Hepsini sonlandır ve çık, çalışan tüm ajan oturumlarını hemen sonlandırır. Bir ajanın bellekte tuttuğu ve henüz kaydetmediği her şey kaybolur.",
    killKeeps: "Zaten kaydedilmiş her şey kalır: görevler, hafıza, dosyalar ve diskteki konuşma kayıtları. Ardından uygulama kapanır."
  },
  boss: {
    label: "Orkestratör takma adı",
    hint: "Ekip arkadaşlarınız orkestratörünüzün gönderdiği her mesajda bu adı görür ve onların ajanları bu adla ona yazabilir. Kuruluşunuzda benzersiz olmalıdır.",
    placeholder: "Ekibinizin tanıyacağı bir ad",
    save: "Kaydet",
    saved: "Kaydedildi",
    needed: "Orkestratörünüzün, ekipte başka kimsenin almadığı bir ada ihtiyacı var.",
    taken: "Bu ad alınmış. Başka bir ad seçin.",
    checking: "Kontrol ediliyor",
    offline: "Bu bilgisayara kaydedildi. Bu bilgisayar yeniden bağlandığında ekibiniz görür.",
    unsupported: "Bu bilgisayara kaydedildi. Ekibiniz bir sonraki sunucu güncellememizden sonra görecek.",
    yours: "Orkestratörünüz",
    err: {
      empty: "Bir ad girin.",
      short: "En az iki karakter.",
      long: "En fazla yirmi dört karakter.",
      chars: "Yalnızca harf, rakam, boşluk, nokta ve kesme işareti."
    }
  },
  name: {
    label: "Adınız",
    hint: "Ekip arkadaşlarınız bunu mesajlarınızın yanında ve ekip listelerinde görür.",
    placeholder: "Ekibinizin sizi tanıdığı ad",
    save: "Kaydet",
    saved: "Kaydedildi",
    cleared: "Temizlendi. Ekip arkadaşlarınız bunun yerine bu bilgisayarın adını görür.",
    needed: "Ekip arkadaşlarınız henüz sizin için bir ad göremiyor. Bunun yerine bu bilgisayarın adını görüyorlar.",
    certificate: "Munder Difflin, sunucumuzla güvenli bağlantıyı doğrulayamadı. Bu bilgisayarın tarih ve saatini kontrol edin. Doğruysa ağınızı veya güvenlik yazılımınızı yöneten kişiden {{host}} adresine izin vermesini isteyin, ardından yeniden deneyin.",
    offline: "Ekibinize ulaşılamadı, bu yüzden hiçbir şey kaydedilmedi. Bu bilgisayar yeniden çevrimiçi olduğunda tekrar deneyin.",
    unsupported: "Ekibiniz bunu bir sonraki sunucu güncellememizden sonra görecek.",
    err: {
      length: "En fazla seksen karakter."
    }
  },
  updates: {
    state: {
      current: "Güncel",
      available: "Güncelleme var",
      downloading: "İndiriliyor",
      ready: "Yüklemeye hazır",
      checking: "Denetleniyor",
      failed: "Denetleme başarısız"
    },
    whatsNew: "Yenilikler",
    byHand: "Elle yükleme"
  },
  market: {
    tabsLabel: "Yetenekler görünümü",
    tab: {
      market: "Pazar yeri",
      installed: "Yüklü",
      agents: "Kimde ne var"
    },
    search: "Pazar yerinde ara",
    filterLabel: "Tür",
    filter: {
      all: "Tümü",
      skill: "Beceriler",
      mcp: "MCP",
      tool: "Motorlar",
      plugin: "Eklentiler"
    },
    group: {
      workspace: "Çalışma alanının kendisi",
      engineering: "Kod ve mühendislik",
      documents: "Belgeler ve yazım",
      design: "Tasarım ve medya",
      research: "Başvuru ve araştırma",
      cloud: "Bulut ve dağıtım",
      security: "Güvenlik",
      engines: "Ajanları çalıştıracak motorlar"
    },
    kind: {
      skill: "beceri",
      mcp: "MCP sunucusu",
      tool: "motor",
      plugin: "eklenti"
    },
    install: "Yükle",
    installing: "Yükleniyor",
    turnOn: "Aç",
    turningOn: "Açılıyor",
    installed: "Yüklü",
    on: "Açık",
    chooseAgents: "Ajanları seç",
    openFolder: "Klasörü aç",
    copyCommand: "Komutu kopyala",
    learnMore: "Daha fazla bilgi",
    noMatch: "Katalogda buna uyan bir şey yok.",
    installedToast: "Yüklendi: {{name}}.",
    installFailed: "{{name}} yüklenemedi.",
    onToast: "{{name}} artık varsayılan olarak her ajan için açık.",
    onFailed: "{{name}} açılamadı.",
    copiedToast: "Kopyalandı. Bir ajanın terminaline yapıştırın.",
    skillNote: "Yükle düğmesi, beceriyi bu bilgisayardaki Claude Code beceri klasörüne koyar. O motordaki her ajan, beceriyi bir sonraki başlangıcında alır.",
    mcpNote: "Bir sunucuyu açmak, çalışma alanının varsayılanını belirler. Yalnızca bir ajana vermek için Ajanları seç düğmesini kullanın.",
    engineNote: "Uygulama sizin yerinize motor yüklemez. Komutu kopyalayın, kendi terminalinizde çalıştırın, ardından bilgisayarı Ayarlar altında kontrol edin.",
    pluginNote: "Eklentiler bir Claude Code oturumunun içinden yüklenir. Komutu kopyalayın, ardından bir ajanın terminaline yapıştırın.",
    installedSkills: "Bu bilgisayardaki beceriler",
    installedMcp: "Açık MCP sunucuları",
    manageSkills: "Becerileri yönet",
    scanning: "Bu bilgisayar okunuyor",
    empty: {
      title: "Henüz yüklü bir şey yok",
      lead: "Bu bilgisayarda beceri bulunamadı ve açık MCP sunucusu yok. Pazar yeri, uygulamanın sizin için yükleyebileceği her şeyi içerir.",
      s1: "Pazar yeri sekmesini açın.",
      s2: "Bir beceri seçip Yükle'ye basın. Beceri bu bilgisayardaki Claude Code beceri klasörüne yerleşir.",
      s3: "Her ajana aynı aracı vermek için bir MCP sunucusunu açın.",
      s4: "Nelere sahip olduğunuzu ve kimin kullandığını görmek için buraya dönün.",
      action: "Pazar yerini aç"
    },
    hero: {
      title: "Bakımını üstlendiğimiz bir katalog",
      chip: "Seçilmiş",
      lead: "Buradaki her beceri, MCP sunucusu, motor ve eklenti bu sürüme göre denetlenir ve güncel tutulur. Yüklemeler uygulamanın kendi yolundan geçer; uygulamanın yükleyemediği her şey için bunun yerine tam komut gösterilir. Dış hizmetlere ulaşmak için Bağlantılar'ı, bir ajana bir rolün tüm setini tek seferde vermek için Rol paketleri'ni açın."
    }
  },
  voice: {
    noKey: "Dikte için ücretsiz bir Groq API anahtarı gerekir. Eklemek için tıklayın.",
    title: "Bu kutuya dikte edin. Tıklayın ya da Option ⌥ tuşunu basılı tutun.",
    stop: "Durdur ve dökümü çıkar",
    transcribing: "Döküm çıkarılıyor",
    busy: "Başka bir kayıt sürüyor",
    hintLabel: "Dikteyi nasıl açarım?",
    setupTitle: "Dikteyi ayarla",
    lead: "Yazmak yerine konuşun. Dökümü Groq çıkarır ve ücretsiz katmanı bunu karşılar, bu yüzden kart da ücret de gerekmez.",
    s1: "Ücretsiz bir anahtar oluşturun:",
    s2: "Aşağıya yapıştırıp kaydedin",
    s3: "Mikrofona tıklayıp konuşun",
    shortcut: "Ya da yalnızca Option ⌥ tuşunu kısa bir süre basılı tutup bırakın. Sözcükler bu kutuya düşer, böylece göndermeden önce okuyabilirsiniz; Option başka bir tuşla birlikte basıldığında ise terminale olduğu gibi ulaşmaya devam eder.",
    holdHint: "{{key}} tuşunu basılı tutun",
    openSettings: "Ses ayarlarını aç",
    keySaved: "Anahtar kaydedildi. Mikrofon hazır.",
    keyFailed: "Anahtar kaydedilemedi."
  },
  upgrade: {
    network: "Ağ",
    networkBody: "Ekip arkadaşlarınız ve ajanlarınızın onların ajanlarına aktardığı işler. Karşıya geçeni siz onaylarsınız.",
    knowledge: "Ekip bilgisi",
    knowledgeBody: "Tüm ekibinizin ajanlarının okuyup katkıda bulunduğu tek bir beyin."
  },
  plan: {
    pro: "PRO planı",
    max: "Max planı",
    daysLeft_one: "{{plan}}, {{count}} gün kaldı. {{date}} tarihinde biter.",
    daysLeft_other: "{{plan}}, {{count}} gün kaldı. {{date}} tarihinde biter."
  },
  switchTeams: {
    lead: "Bu uygulama ekibinizin planına geçer.",
    proNote: "PRO planınız, hesap sayfanızdan iptal edene kadar sürmeye devam eder.",
    generate: "Davet kodu oluştur",
    generateNote: "Kodunuz yok mu? Bu, tarayıcınızda {{console}} sayfasını açar.",
    cancel: "İptal",
    done: "Bitti"
  },
  boot: {
    restoring: "Ajanlarınız geri yükleniyor… ({{count}} kaldı)",
    note: "Her oturum kaldığı yerden yeniden bağlanıyor.",
    skip: "Beklemeden devam et"
  },
  rail: {
    askedYou: "Size sordu",
    crashed: "Çöktü",
    crashedWith: "{{code}}, {{age}} önce",
    finished: "Bitti",
    newFrom: "{{name}}: {{count}} yeni",
    nowHead: "{{name}}: şu an",
    ticketAssignee: "Atanan: {{name}}",
    ticketDepends: "Beklediği kartlar: {{count}}",
    ticketCreated: "{{age}} önce oluşturuldu",
    ticketAsks: "Size soruyor: {{q}}",
    noSession: "oturum yok",
    contextPct: "%{{pct}} bağlam",
    oneOnOne: "1:1",
    oneOnOneTitle: "Size özel 1:1, orkestratör karışmaz",
    noteAdd: "Not ekle",
    noteEdit: "Notu düzenle",
    notePlaceholder: "Özel not. Yalnızca siz görürsünüz.",
    noteHint: "Enter yeni satır · ⌘ Enter kaydeder · Esc iptal eder",
    save: "Kaydet",
    cancel: "İptal",
    noteSaved: "Not kaydedildi",
    noteRemoved: "Not kaldırıldı",
    renameFailed: "Yeniden adlandırılamadı",
    menu: {
      open: "Aç",
      message: "Mesaj…",
      hold: "1:1'e al",
      release: "1:1'i bırak",
      rename: "Yeniden adlandır",
      archive: "Arşivle",
      moveUp: "Yukarı taşı",
      moveDown: "Aşağı taşı",
      exportFile: "Dosya olarak dışa aktar…",
      updateFromFile: "Dosyadan güncelle…"
    },
    dragToMove: "{{name}} adlı ajanı taşımak için sürükleyin",
    drop: {
      out: "{{name}} adlı ajanı çalıştırmak için bırakın: {{office}}",
      back: "{{name}} adlı ajanı geri getirmek için bırakın: {{office}}"
    },
    dragProject: "{{name}} projesini yukarı ya da aşağı taşımak için sürükleyin",
    resize: "Kenar çubuğunu yeniden boyutlandır",
    resizeTitle: "Kenar çubuğunun genişliğini değiştirmek için sürükleyin. Sıfırlamak için çift tıklayın."
  },
  askMe: {
    sectionLabel: "{{name}} adlı ajanın sizden yanıt beklediği sorular",
    answerThis: "Bunu burada yanıtla",
    answer: "Yanıtla",
    loading: "Görev panosu okunuyor…",
    dismissAll: "Tümünü kapat",
    dismissAllConfirm: "Bekleyen {{count}} sorunun tümü kapatılsın mı? Sorular geçmiş olarak kartlarında kalır.",
    dismissedAll: "Kapatılan sorular: {{count}}.",
    dismissAllFailed: "{{total}} sorudan {{count}} tanesi kapatılamadı. Hâlâ bekliyorlar.",
    dismissing: "Kapatılıyor…",
    cancel: "İptal",
    answerWith: "Yanıt: {{choice}}",
    noneMine: "{{name}} için bekleyen soru yok.",
    seeAll: "Tümünü gör ({{count}})"
  },
  agentTasks: {
    search: "Bu ajanın görevlerinde ara",
    statusLabel: "Durum",
    windowLabel: "Zaman",
    window: {
      today: "Bugün",
      week: "Bu hafta",
      month: "Bu ay",
      all: "Tüm zamanlar"
    },
    when: {
      done: "Bitti: {{when}}",
      started: "Başladı: {{when}}",
      asked: "Engellendi, size sordu: {{when}}",
      blocked: "Engellendi: {{when}}",
      added: "Eklendi: {{when}}"
    },
    empty: "{{name}} için henüz görev yok"
  },
  files: {
    note: "Her dosya, bu uygulama açıkken 24 saat içinde tek bir indirme için parolalı bir bağlantı olarak gider.",
    remove: "Kaldır: {{name}}",
    checking: "Denetleniyor",
    stillChecking: "Biraz bekleyin: dosyalar hâlâ denetleniyor.",
    sendBlocked: "Dosyalardan biri gönderilemiyor. Onu kaldırın, ardından gönderin.",
    tooMany: "Bir mesaja en fazla {{max}} dosya veya klasör ekleyin.",
    error: {
      notAbsolute: "Okunamıyor",
      notAFile: "Dosya veya klasör değil",
      unreadable: "Okunamıyor",
      tooBig: "100 MB üzeri",
      tooManyEntries: "5000 öğe üzeri",
      tooMany: "Çok fazla açık bağlantı",
      noServer: "Bağlantı yok",
      noTunnel: "Bağlantı yok"
    },
    size: {
      bytes: "{{n}} bayt",
      kb: "{{n}} KB",
      mb: "{{n}} MB",
      gb: "{{n}} GB"
    },
    until: "Bitiş: {{when}}",
    state: {
      waiting: "Bekliyor",
      downloaded: "İndirildi",
      expired: "Süresi doldu",
      stopped: "Durduruldu",
      locked: "Durduruldu"
    },
    lockedTitle: "Çok fazla yanlış paroladan sonra durduruldu",
    stop: "Durdur",
    stopTitle: "Bu bağlantıyı şimdi durdurun. Dosya bilgisayarınızda kalır.",
    stopped: "Bağlantı durduruldu",
    stoppedAll: "Tüm bağlantılar durduruldu",
    downloading: "İndiriliyor",
    open: "Aç",
    openTitle: {
      editor: "Düzenleyicide aç"
    },
    tryAgain: "Yeniden dene",
    cleared: "7 gün sonra kaldırıldı",
    showIn: {
      darwin: "Finder'da göster",
      win32: "Gezgin'de göster",
      other: "Klasörde göster"
    },
    dlError: {
      gone: "Bu bağlantının süresi doldu. Dosyayı yeniden göndermesini {{name}} adlı kişiden isteyin.",
      password: "Parola işe yaramadı. Dosyayı yeniden göndermesini {{name}} adlı kişiden isteyin.",
      busy: "Dosya şu anda başka bir yerde indiriliyor. Bir dakika sonra yeniden deneyin.",
      unreachable: "Diğer bilgisayar yanıt vermedi. {{name}} adlı kişiden uygulamayı açık tutmasını isteyin, ardından yeniden deneyin.",
      tooBig: "Bu dosya kaydedilemeyecek kadar büyük.",
      badLink: "Bu bağlantı doğru görünmüyor, bu yüzden açılmadı.",
      failed: "İndirme tamamlanmadı. Yeniden deneyin."
    },
    sharing: "Paylaşılan: {{n}}",
    sharingTitle: "Bu bilgisayarda açık bağlantılar: dosyalar ve sayfalar",
    popTitle: "Açık bağlantılar",
    to: "Alıcı: {{name}}",
    stopAll: "Tümünü durdur",
    popNote: "Bir dosya bağlantısı tek bir indirme için çalışır. Bir sayfa, süresi dolana kadar açık kalır. Uygulamadan çıkmak hepsini durdurur.",
    toastDownloaded: "{{name}} indirildi. Bağlantısı kaldırıldı.",
    toastExpired: "{{name}} zamanında indirilmedi. Bağlantısı kaldırıldı.",
    toastLocked: "{{name}} için çok fazla yanlış parola girildi. Bağlantısı durduruldu.",
    page: "Sayfa",
    pageOnce: "Sayfa, bir kez açılır",
    "for": {
      people: "İnsanlar için",
      agents: "Ajanlar için",
      both: "İnsanlar ve ajanlar için"
    },
    toastPageEnded: "{{name}} sayfasının süresi doldu. Bağlantısı kaldırıldı."
  },
  teammate: {
    tabs: "{{name}}: sohbet ve ayarlar",
    tab: {
      chat: "Sohbet",
      settings: "Ayarlar"
    },
    openSettings: "Ayarlar",
    openSettingsTitle: "{{name}} için ayarları aç",
    chat: {
      yourAgent: "Ajanınız",
      theirAgent: "{{name}} adlı kişinin ajanı",
      empty: "{{name}} ile henüz mesaj yok. İlkini aşağıya yazın.",
      loadFailed: "Bu sohbet okunamadı.",
      retry: "Yeniden dene",
      sendFailed: "Mesaj gönderilmedi. Yeniden deneyin.",
      typed: "{{n}}/{{max}} karakter",
      copy: "Bu mesajı kopyala",
      copyFailed: "Mesaj kopyalanamadı.",
      share: "Bu mesajı ajanlarınızdan biriyle paylaş",
      refuseEmpty: "Önce bir mesaj yazın.",
      refuseLong: "Mesajı {{max}} karaktere kısaltın ya da geri kalanı için bir dosya bağlantısı paylaşın."
    },
    share: {
      title: "Bir ajanla paylaş",
      agent: "Ajan",
      noAgents: "Paylaşılacak ajan yok. Önce bir ajan ekleyin.",
      instruction: "Ajanın yapması gereken",
      instructionPlaceholder: "Bu mesajla ne yapılacağını yazın",
      instructionHint: "Bunu boş bırakabilirsiniz. Bu durumda ajana mesaj üzerinde çalışması söylenir.",
      send: "Paylaş",
      shared: "{{name}} ile paylaşıldı"
    }
  },
  mateSettings: {
    saveFailed: "Kaydedilemedi. Yeniden deneyin.",
    unread: "Bu ayar okunamadı.",
    retry: "Yeniden dene",
    between: {
      title: "Sizinle {{name}} arasında",
      they: {
        off: "{{name}} adlı kişinin mesajları, izin vermeniz için İstekler'de bekler",
        listen: "{{name}} şunu yapabilir: atanmış ajanlarınıza mesaj göndermek (yanıt vermezler)",
        converse: "{{name}} şunu yapabilir: atanmış ajanlarınızla konuşmak",
        open: "{{name}} şunu yapabilir: atanmış ajanlarınızla konuşmak ve onlara iş vermek",
        custom: "{{name}} şunu yapabilir: özel bir izin karışımı"
      },
      you: {
        off: "Onların ajanlarına mesaj gönderemezsiniz",
        listen: "Siz şunu yapabilirsiniz: onların atanmış ajanlarına mesaj göndermek (yanıt vermezler)",
        converse: "Siz şunu yapabilirsiniz: onların atanmış ajanlarıyla konuşmak",
        open: "Siz şunu yapabilirsiniz: onların atanmış ajanlarıyla konuşmak ve onlara iş vermek",
        custom: "Siz şunu yapabilirsiniz: özel bir izin karışımı",
        held: "Mesajlarınız, {{name}} izin verene kadar bekler"
      },
      closing: "Durumunuz ({{status}}) şu anda bunu kapatıyor."
    },
    can: {
      title: "{{name}} neler yapabilir",
      line: "Yalnızca {{name}} için. Durumunuz yine de bundan önce gelir.",
      same: "Herkesle aynı ({{word}})",
      sameLine: "Herkes için değiştirdiğinizde değişir."
    },
    answer: {
      title: "{{name}} adlı kişiye kim yanıt verir",
      line: "{{name}} adlı kişiden gelen her mesajı üstlenen ajan.",
      follow: "Herkesle aynı",
      sameAs: "Herkesle aynı ({{who}})",
      fromTemplate: "{{name}} şablonundan bir geçici ajan",
      notRunningOption: "{{name}} (çalışmıyor)",
      fallback: "Çalışmıyorsa mesajı {{godName}} alır.",
      agentGone: "{{name}} çalışmıyor, bu yüzden geri gelene kadar bu mesajları {{godName}} alır.",
      templateGone: "Bu şablon artık bu bilgisayarda yok, bu yüzden bu mesajları sıradan bir geçici ajan alır.",
      templatesUnread: "Kayıtlı şablonlar okunamadı, bu yüzden hiçbiri listelenmiyor."
    },
    instructions: {
      title: "{{name}} adlı kişinin mesajları için talimatlar",
      hint: "{{name}} adlı kişiden gelen her mesajdan önce yanıtlayana verilir. En fazla {{max}} karakter.",
      placeholder: "Örneğin: soruları yanıtla, ama bu kişi için asla kod değiştirme.",
      cut: "Yalnızca ilk {{max}} karakter tutuldu."
    }
  },
  teamSettings: {
    title: "Ekip ayarları",
    invite: "Kişileri davet et",
    saveFailed: "Kaydedilemedi. Yeniden deneyin.",
    custom: "Özel bir karışım ayarlı. Değiştirmek için birini seçin.",
    customWord: "Özel karışım",
    status: {
      title: "Durumunuz",
      line: "Şu anda herkes için geçerli. Buradaki diğer tüm ayarlardan önce gelir.",
      hours: "Saatleri ayarla",
      open: {
        name: "Müsait",
        line: "Aşağıdaki ayarlarınız belirler."
      },
      converse: {
        name: "Yalnızca mesajlar",
        line: "İki yönlü mesajlaşma. Bir ekip arkadaşının gönderdiği hiçbir şey burada iş başlatmaz."
      },
      listen: {
        name: "Yalnızca dinleme",
        line: "Mesaj alırsınız. Ajanlarınız ekip arkadaşlarına yazmaz."
      },
      off: {
        name: "Rahatsız etmeyin",
        line: "Dışarı hiçbir şey gitmez. Bir ekip arkadaşının mesajı ya da isteği İstekler'de sizi bekler."
      }
    },
    can: {
      title: "Ekip arkadaşları neler yapabilir",
      line: "Kendine ait ayarı olmayan herkes için.",
      off: {
        name: "Hiçbir şey",
        line: "Onların mesajları ve istekleri, izin vermeniz için İstekler'de bekler. Sizinkiler onlara gitmez."
      },
      listen: {
        name: "Bana yazabilir",
        line: "Onların ajanları size yazabilir. Sizinkiler yanıt yazmaz."
      },
      converse: {
        name: "Benimle konuşabilir",
        line: "İki yönlü mesajlaşma. Bir iş isteği, onaylamanız için İstekler'de bekler."
      },
      open: {
        name: "İş isteyebilir",
        line: "İki yönlü mesajlaşma; istekleri de sormadan burada iş başlatır."
      },
      useTeam: "Ekibin varsayılanını kullan"
    },
    answer: {
      title: "Ekip arkadaşlarına kim yanıt verir",
      line: "Kişinin kendine ait bir seçimi yoksa, bir ekip arkadaşından gelen her mesajı üstlenen ajan.",
      limit: "Yalnızca “{{setting}}” ayarının izin verdiklerini yapabilir.",
      fallback: "Çalışmıyorsa mesajı {{godName}} alır. Slack mesajları da aynı seçimi kullanır.",
      unread: "Bu ayar okunamadı."
    },
    people: {
      title: "Kişiler",
      line: "Neler yapabileceğini ve ona kimin yanıt vereceğini ayarlamak için bir kişiyi açın.",
      canDefault: "{{line}} (varsayılanınız)",
      open: "{{name}} için ayarları aç",
      emptyAdmin: "Konsolda bir davet kodu oluşturun ve katılması gereken kişiye verin. Katıldığında bilgisayarı burada görünür."
    },
    manage: {
      title: "Ekibi yönet",
      line: "Davetler, lisanslar ve çıkarmalar tarayıcınızdaki konsoldan yapılır."
    }
  },
  saveBar: {
    unsaved: "Kaydedilmemiş değişiklikler",
    notSaved: "Kaydedilmedi",
    save: "Kaydet",
    saving: "Kaydediliyor…",
    discard: "Vazgeç",
    saved: "Ayarlar kaydedildi.",
    leaveTitle: "Değişiklikler kaydedilsin mi?",
    leaveBody: "Bu sayfadaki bazı ayarlar henüz kaydedilmedi. Kaydedin ya da vazgeçip devam edin."
  },
  agentFile: {
    section: "Ajan dosyası",
    "export": "Dışa aktar",
    update: "Dosyadan güncelle",
    hint: "Bu ajan tek bir dosyada tutulur. Dosyayı herkese verebilir ya da bu ajanı değiştirmek için bir dosya açabilirsiniz.",
    exportTitle: "Dışa aktar: {{name}}",
    exportSub: "Neyin gireceğini seçin. Ayrıntılar için bir rozetin üzerine gelin. Anahtarlar ve gizli değerler asla girmez.",
    partsHeading: "Dosyaya neler girer",
    parts: {
      configs: {
        title: "Yapılandırmalar",
        travels: "Rol, hedef, görünüm, motor, model, bayraklar, kendi çalışma ağacı, token sınırı ve bağlantılarınızın adları. Asla anahtar içermez. Asla klasör yolu içermez."
      },
      mcpServers: {
        title: "MCP sunucuları",
        travels: "Katalog sunucuları kimlikleriyle. Özel bir sunucu komutuyla; okuduğu gizli değerlerin adlarıyla, asla değerleriyle değil."
      },
      skills: {
        title: "Beceriler",
        travels: "Katalog becerileri kimlikleriyle. Elle yazılmış bir beceri, metin dosyalarıyla."
      },
      memories: {
        title: "Hafıza",
        travels: "Kurallar, notlar ve devir notu dosyası, metin olarak. Oturum geçmişi burada kalır."
      },
      automations: {
        title: "Otomasyonlar",
        travels: "Bu ajanı hedefleyen zamanlamalar ve webhook'lar. Kapalı olarak gelirler ve webhook karşı tarafta yeni bir gizli değer alır."
      },
      permissions: {
        title: "İzinler",
        travels: "Başlatma satırındaki izin bayrakları. Dosyayı açan kişi, uygulanmadan önce bunları işaretlemelidir."
      },
      cardNotes: {
        title: "Kart notları",
        travels: "Bu ajanın kartındaki not."
      },
      catalog: {
        title: "Katalog seçimleri"
      }
    },
    memoriesWarning: "Notlar özel metin içerebilir. Bu dosyayı paylaşmadan önce onları okuyun.",
    extraSkills: "Elle yazılmış diğer beceriler",
    extraSkillsHint: "Bu ajanın kendi klasörünün dışında tutulur. Siz seçmedikçe hiçbiri eklenmez.",
    extraPicked: "{{n}} seçildi",
    extraAll: "Tümünü seç",
    extraNone: "Tümünü temizle",
    tipPutIn: "Dosyaya eklemek için tıklayın.",
    tipLeaveOut: "Dosyada. Dışarıda bırakmak için tıklayın.",
    scopeUser: "Kişisel",
    scopeProject: "Proje",
    aboutHeading: "Dosya hakkında",
    about: "Ne işe yarar",
    aboutPlaceholder: "Dosyayı açacak kişi için tek satır",
    author: "Hazırlayan",
    authorPlaceholder: "Dosyada görünmesini istiyorsanız adınız",
    fileHeading: "Dosya",
    fileName: "Ad",
    reading: "Ajan okunuyor…",
    size: "Boyut",
    sizeOf: "İzin verilen {{max}} içinden {{size}}",
    tooBig: "Bu dosya sınırı aşıyor ve yeniden açılamaz. Bir bölümün işaretini kaldırın.",
    holdsNothing: "Bu bölüm için dosyaya eklenecek bir şey yok.",
    leftOut: "Dışarıda bırakıldı",
    showFile: "Dosyanın tamamını göster",
    hideFile: "Dosyayı gizle",
    yes: "Evet",
    no: "Hayır",
    holds: {
      role: "Rol",
      goal: "Hedef",
      look: "Görünüm",
      engine: "Motor",
      model: "Model",
      flags: "Bayraklar",
      capabilities: "Yetenekler",
      isolate: "Kendi çalışma ağacı",
      tokenLimit: "Token sınırı",
      connections: "Bağlantılar",
      catalogServers: "Katalog sunucuları",
      customServers: "Özel sunucular",
      catalogSkills: "Katalog becerileri",
      customSkills: "Elle yazılmış beceriler",
      skillFiles: "Beceri dosyaları",
      rules: "Kurallar, karakter",
      notes: "Notlar, karakter",
      handoff: "Devir notu, karakter",
      schedules: "Zamanlamalar",
      webhooks: "Webhook'lar",
      permissionFlags: "İzin bayrakları",
      permissionEngine: "Yazıldığı motor",
      note: "Kart notu, karakter"
    },
    saveFile: "Dosyayı kaydet",
    copy: "Kopyala",
    saveTemplate: "Şablon olarak kaydet",
    saved: "Dosya kaydedildi.",
    saveFailed: "Dosya kaydedilemedi.",
    copied: "Kopyalandı. İstediğiniz yere yapıştırın.",
    copyFailed: "Dosya kopyalanamadı.",
    exportFailed: "Bu ajan okunamadı.",
    templateTitle: "{{name}} adlı ajanı şablon olarak kaydet",
    templateSub: "Şablon, sakladığınız bir ajan dosyasıdır.",
    templateName: "Şablon adı",
    templateAbout: "Ne işe yarar",
    templateTicks: "Bu şablondan, ekran başında kimse yokken de ajan oluşturulabilir. Ajan yalnızca burada işaretlediklerinizi alır.",
    templateNameMissing: "Şablona bir ad verin.",
    templateSave: "Şablonu kaydet",
    saving: "Kaydediliyor…",
    templateSaved: "Şablonlarınıza kaydedildi.",
    templateFailed: "Şablon kaydedilemedi.",
    back: "Geri",
    review: {
      heading: "Bu dosyanın değiştirdikleri",
      count: "{{total}} içinden {{ticked}} işaretli",
      loading: "Dosya okunuyor…",
      empty: "Bu dosya burada hiçbir şeyi değiştirmez.",
      planFailed: "Bu dosyanın neyi değiştireceği anlaşılamadı.",
      now: "Şu an",
      fromFile: "Dosyadan",
      nothingNow: "Yok",
      runsCode: "Kod çalıştırır",
      readFirst: "Önce okuyun",
      nextStart: "Sonraki başlatma",
      nextStartNote: "Sonraki başlatma olarak işaretli bir satır, ajan bir dahaki sefere başladığında etkili olur.",
      inForm: "Yukarıdaki formda",
      formNote: "Bunlar yukarıdaki formda. Orada değiştirin.",
      lineNote: "Burada işaretlediğiniz bayraklar, ajanı eklediğinizde başlatma satırındakilerin yerini alır.",
      runsCodeNote: "Bu, bir komut çalıştırır veya ajanın yapabileceklerini genişletir. Siz işaretleyene kadar kapalı kalır. Önce tamamını okuyun.",
      missing: "Bu ofiste olmayanlar: {{names}}",
      accept: "Kabul et: {{label}}",
      showDetail: "Tamamını göster",
      hideDetail: "Gizle"
    },
    source: {
      fromFile: "Dosyadan",
      fromTemplate: "Şablondan",
      opening: "Açılıyor…",
      hint: "Dosya formu doldurur ve ekleyeceği diğer şeyleri listeler. Ajan ekle düğmesine basana kadar hiçbir şey başlamaz.",
      openFailed: "Bu dosya açılamadı.",
      loaded: "Kaynak: {{source}}",
      oldFormat: "Eski işe alım dosyası",
      clear: "Dosyayı kaldır"
    },
    templates: {
      heading: "Şablonlarım",
      loading: "Şablonlarınız okunuyor…",
      loadFailed: "Şablonlarınız okunamadı.",
      empty: "Henüz şablon yok. Bir ajan açın, Dışa aktar düğmesine, ardından Şablon olarak kaydet düğmesine basın.",
      pick: "Kullan",
      builtIn: "Yerleşik",
      remove: "Kaldır",
      removeConfirm: "Kaldırmak için tekrar tıklayın",
      removeFailed: "Şablon kaldırılamadı."
    },
    add: {
      filled: "Form bu dosyadan dolduruldu. İstediğinizi değiştirin.",
      applyFailed: "Dosya uygulanamadığı için hiçbir şey başlatılmadı.",
      stillReading: "Dosya hâlâ okunuyor. Biraz sonra Ajan ekle düğmesine yeniden basın.",
      skipped: "Dosyadan atlananlar var. {{reasons}}",
      picksQueued: "{{name}} adlı ajandan kurulum istendi: {{names}}."
    },
    card: {
      heading: "Bu dosyadan diğerleri",
      hintAdd: "Bu ajanın alması gerekenleri işaretleyin. Sizin yerinize hiçbir şey işaretlenmez. Ne yaptığını okumak için bir ad seçin.",
      hintUpdate: "Değiştirilecekleri işaretleyin. Ajanda şu an ne olduğunu ve dosyanın ne getirdiğini görmek için bir ad seçin.",
      nextStart: "Bunların bir kısmı ajan bir dahaki sefere başladığında etkili olur. Hangileri olduğunu görmek için bir ad seçin.",
      needsKey: "Anahtar gerekli",
      here: "Burada kurulu",
      notHere: "Burada kurulu değil",
      readAbout: "{{name}} hakkında bilgi",
      connectionWhat: "Ajan, dosyanın oluşturulduğu yerde bu bağlantıyı kullandı. Dosya yalnızca adını içerir, anahtarını asla taşımaz.",
      connectionId: "Kimliği: {{id}}",
      connectionNeeds: "Gerekenler: {{what}}",
      connectionWhere: "Entegrasyonlar bölümünde, Ajanlarınızın kullandığı uygulamalar altına eklenir.",
      keyWhere: "Anahtar; Entegrasyonlar, Anahtarlar ve gizli değerler, Gizli değer ekle yolundan, yukarıdaki adla eklenir.",
      openSource: "Kaynağı aç",
      promptHint: "Herhangi bir ajan için bir mesaj kopyalayın. Gerekenleri eklerken size adım adım yol gösterir. Yalnızca adları içerir, asla anahtar içermez.",
      copyPrompt: "İstemi kopyala",
      copied: "Kopyalandı. Herhangi bir ajana yapıştırın.",
      copyFailed: "Panoya erişilemedi.",
      groupPlugins: "Eklentiler",
      groupTools: "Araçlar",
      groupUnlisted: "Bu uygulamanın kataloğunda yok",
      picksHint: "Yeni ajandan, işaretlediğiniz seçimleri tek bir mesajla kurması istenir. Uygulama hiçbir şey çalıştırmaz.",
      pickUnreviewed: "Listede var, tarafımızca incelenmedi",
      pickUnlisted: "Bu uygulamanın kataloğunda yok",
      pickUnlistedNote: "Bu uygulamanın kataloğunda yer almadığı için burada istenemez. Daha yeni bir katalogda yer alabilir.",
      pickBy: "Yapımcı: {{maker}}",
      pickWhy: "Neden bu ajan için"
    },
    flagsOtherEngine: "Dosyadaki izin bayrakları başka bir motor için. Dışarıda bırakıldılar.",
    flagsRefused: "Bu bayraklar başlatma satırına eklenemedi: {{flags}}",
    updateTitle: "{{name}} adlı ajanı dosyadan güncelle",
    updateSub: "Uygula düğmesine basana kadar hiçbir şey değişmez.",
    updateSubDone: "Yazılanlar burada.",
    chooseHint: "Bir ajan dosyası açın veya bir şablon seçin. Bir şey yazılmadan önce her değişikliği okursunuz.",
    apply: "İşaretli {{n}} öğeyi uygula",
    nothingTicked: "En az bir değişikliği işaretleyin.",
    confirmTitle: "İşaretlenenler {{name}} adlı ajana uygulansın mı? İşaretli: {{n}}.",
    confirmRunsCode: "Kod çalıştıran veya bu ajanın yapabileceklerini genişleten işaretli değişiklikler: {{n}}.",
    confirmYes: "Evet, uygula",
    applying: "Uygulanıyor…",
    applyFailed: "Dosya uygulanamadı.",
    result: {
      nothing: "Hiçbir şey yazılmadı. Bu ajanda hepsi zaten vardı.",
      applied: "Uygulandı",
      card: "Kartta",
      skipped: "Atlandı",
      renameFailed: "Ad değiştirilmedi. {{error}}",
      lineNow: "Başlatma satırı artık şu",
      isolateLeft: "Çalışma ağacı ayarına dokunulmadı. Bu ayar, ajan eklenirken belirlenir.",
      waits: "Bunların bir kısmı {{name}} adlı ajan bir dahaki sefere başladığında etkili olur. Ajanı ayrıntılar panelinden yeniden başlatın."
    },
    wrote: {
      name: "Ad",
      role: "Rol",
      goal: "Hedef",
      look: "Görünüm",
      engine: "Motor",
      model: "Model",
      line: "Başlatma satırı",
      note: "Kart notu"
    }
  },
  browser: {
    heading: "Tarayıcı",
    lead: "Bu bilgisayardaki her ajan ortak bir tarayıcı penceresini, Munder Difflin Browser'ı kullanabilir; siz de kullanabilirsiniz. Kendi profili vardır: kendi Chrome'unuz, şifreleri ve oturum açmalarınız asla kullanılmaz.",
    guard: "Ajanlar bir indirme, bir ödeme veya bir oturum açma sayfasından önce durup sorar.",
    firstUse: "İlk kullanımda kurulur, yaklaşık 215 MB: Vercel Labs'ten agent-browser ve Google'dan Chrome for Testing. Her indirme kullanılmadan önce denetlenir.",
    notInOffice: "Tarayıcı şu ofiste henüz yok: {{office}}. Bu bilgisayardaki ajanlarda var.",
    install: "Şimdi kur",
    open: "Tarayıcıyı aç",
    switchNote: "Bir anahtar hemen geçerli olur. Ajanın talimatları bir sonraki başlangıcında değişir.",
    agentOn: "Tarayıcıyı kullanır",
    agentOff: "Kapalı",
    state: {
      notInstalled: "Henüz kurulmadı",
      installing: "Kuruluyor",
      installingMb: "Kuruluyor, {{done}} / {{total}} MB",
      installed: "Kuruldu",
      opening: "Açılıyor",
      ready: "Açık",
      failed: "Yeniden denenmeli",
      unsupported: "Bu bilgisayarda henüz yok"
    }
  },
  catalog: {
    tab: {
      templates: "Ajan şablonları",
      diagnostics: "Tanılama"
    },
    hero: {
      eyebrow: "Ajan şablonları",
      title: "Önceden kurulmuş bir ajanla başlayın",
      lead: "Şablon, bir ajanın rolünü, becerilerini, sunucularını ve kurallarını tutan tek bir dosyadır. İndirin, ondan bir ajan oluşturun veya mevcut bir ajanı güncellemek için kullanın.",
      count: "Uygulamadaki hazır ajanlar: {{count}}.",
      cta: "Ajan şablonlarını aç"
    },
    search: "Katalogda ara",
    shown: "{{total}} içinden {{shown}}",
    clear: "Filtreleri temizle",
    kindLabel: "Tür",
    filter: {
      all: "Tümü",
      mcp: "MCP sunucuları",
      skill: "Beceriler",
      plugin: "Eklentiler",
      tool: "Araçlar",
      other: "Diğer uygulamalar",
      featured: "Öne çıkanlar"
    },
    builtIn: {
      title: "Yerleşik",
      chip: "Yerleşik",
      note: "Yerleşik: uygulamayla gelir ve bu bilgisayarda da bir Cloud Office içinde de her ajanda vardır. Kurulacak bir şey yok."
    },
    featured: {
      title: "Öne çıkanlar",
      seeAll: "{{n}} öğenin tümünü gör"
    },
    purposeLabel: "Amaç",
    purposeAll: "Tüm amaçlar",
    engineLabel: "Motor",
    engineAll: "Tüm motorlar",
    risk: {
      low: "Düşük risk",
      medium: "Orta risk",
      high: "Yüksek risk",
      unreviewed: "İncelenmedi"
    },
    reviewedOnly: "Yalnızca incelenenler",
    jumpLabel: "Bir harfe atla",
    loading: "Katalog okunuyor…",
    failedTitle: "Katalog okunamadı",
    failedLead: "Okunana kadar hiçbir şey listelenmez. Yeniden deneyin.",
    emptyTitle: "Katalog boş",
    emptyLead: "Bu sürümde gösterilecek bir liste yok. Yeniden deneyin veya uygulamayı güncelleyin.",
    retry: "Yeniden dene",
    checkedOn: "Liste {{day}} tarihinde kontrol edildi.",
    dropped: "Kontrolden geçemediği için gösterilmeyen satırlar: {{count}}.",
    kind: {
      "mcp-server": "MCP sunucusu",
      skill: "Beceri",
      "skill-pack": "Beceri paketi",
      plugin: "Eklenti",
      "subagent-set": "Alt ajan seti",
      "hook-pack": "Kanca paketi",
      "status-line": "Durum satırı",
      tool: "Araç",
      agent: "Ajan motoru",
      app: "Uygulama"
    },
    tier: {
      "first-party": "Resmi",
      vendor: "Sağlayıcı",
      community: "Topluluk"
    },
    engine: {
      any: "Herhangi bir motor",
      every: "Buradaki tüm motorlar"
    },
    signIn: {
      none: "Yok",
      key: "Anahtar",
      oauth: "Web'de giriş yap"
    },
    ships: {
      instructions: "Yalnızca talimatlar",
      scripts: "Betikler",
      hooks: "Kancalar",
      "bundled-server": "Bu bilgisayarda çalışan bir sunucu",
      "hosted-server": "Barındırılan bir sunucu",
      binary: "Bir program",
      unknown: "Bilinmiyor"
    },
    detail: {
      maker: "Yapımcı",
      kind: "Tür",
      purposes: "Amaç",
      worksWith: "Uyumlu",
      signIn: "Giriş",
      secrets: "Gizli değer adları",
      ships: "İçerdikleri",
      licence: "Lisans",
      health: "Sağlık",
      lastRelease: "Son sürüm",
      lastPush: "Son push",
      pinned: "Kontrol edilen sürüm",
      checkedAt: "Kontrol tarihi",
      id: "Kimlik",
      source: "Kaynak"
    },
    archived: "Arşivlendi",
    notChecked: "Kontrol edilmedi",
    openSource: "Kaynağı aç",
    notReviewed: "Listede var, tarafımızca incelenmedi",
    notReviewedLead: "Buradan kimse bu girdiyi açmadı. Kurmadan önce kaynağını okuyun. Uygulama onun için hiçbir şey çalıştırmaz.",
    whoHeading: "Kimler alır",
    localLead: "Kur, bu sunucuyu varsayılan olarak her ajan için açar. Yukarıdaki düğmeler onu tek bir ajan için ayarlar.",
    localMissing: "Bu sürümün kendi listesinde bu sunucu yok. Adımları elle uygulayın veya uygulamayı güncelleyin.",
    manualHeading: "Elle kur",
    manualNone: "Adımlar kaynakta.",
    stepsLead: "Kur, bunları bu bilgisayarda bu sırayla çalıştırır. Önce okuyun.",
    where: {
      title: "Nerede yüklü",
      hereBuiltIn: "Yerleşik. Bu bilgisayardaki her ajanda var.",
      hereInstalled: "Yüklü. Bu bilgisayardaki ajanlar kullanabilir.",
      hereNot: "Bu bilgisayarda yüklü değil. Yükle, aşağıdaki adımları burada çalıştırır.",
      hereByHand: "Bu bilgisayarda yüklü değil. Aşağıdaki gibi elle ya da bir ajanla kur.",
      cloudInstalled: "{{office}} içinde yüklü. Tüm ajanları kullanabilir.",
      cloudNot: "{{office}} içinde yüklü değil. Yükle, adımlarını orada tüm ajanları için çalıştırır.",
      cloudByHand: "{{office}} içinde yüklü değil. Oradaki bir ajandan kurmasını iste.",
      cloudUnread: "Henüz okunmadı. {{office}} uyanıkken okunur.",
      cloudDone: "{{name}}, {{office}} içine yüklendi.",
      cloudFailed: "{{office}} içindeki kurulum bitmedi."
    },
    stepsLeadOffice: "Kur, bunları {{office}} içinde, tüm ajanları için bu sırayla çalıştırır. Önce okuyun.",
    notInOffice: "Bu, {{office}} içine kurulamaz: ofisin çalıştığı makine için kurulum adımı yok. Kaynak sayfası başka bir kurulum yolu gösterebilir.",
    inOfficeImage: "Bu, {{office}} ile birlikte gelir. Ajanları bunu hiçbir şey kurmadan hemen kullanabilir.",
    folderLead: "Kur, bu klasörü bu bilgisayardaki Claude Code beceri klasörüne kopyalar.",
    busyElsewhere: "Başka bir kurulum sürüyor. Bitmesini bekleyin.",
    outputHeading: "Çıktı",
    failed: "Kurulum başarısız oldu.",
    promptHeading: "Bunu herhangi bir ajana yapıştırın",
    promptNoDoor: "Bu girdinin Kur düğmesi yok. Herhangi bir ajan bu istemle onu kurabilir.",
    promptFailed: "Herhangi bir ajan kurulumu bu istemle tamamlayabilir.",
    copyPrompt: "İstemi kopyala",
    promptCopied: "Kopyalandı. Bir ajana yapıştırın.",
    copyFailed: "Kopyalanamadı.",
    send: {
      agent: "Ajan",
      button: "Bu ajana kur",
      sent: "{{name}} adlı ajanın kuyruğuna gönderildi.",
      already: "Zaten {{name}} adlı ajanın kuyruğunda.",
      failed: "{{name}} adlı ajanın kuyruğuna ulaşmadı. Yeniden deneyin.",
      noAgents: "Henüz gönderilecek ajan yok. Önce bir ajan ekleyin."
    },
    uninstall: {
      heading: "Kaldır",
      button: "Kaldır",
      confirm: "Kaldırmak için yeniden basın",
      armed: "Henüz hiçbir şey kaldırılmadı.",
      busy: "Kaldırılıyor…",
      skillLead: "Kaldır, bu klasörü bu bilgisayardan siler ve bundan sonra hiçbir ajan bu beceriyi almaz. Ajanlarınız ve diğer işleri yerinde kalır.",
      localLead: "Kaldır, bu sunucuyu çalışma alanı ve her ajan için kapatır. Bu bilgisayardan hiçbir şey silinmez; ajanlarınız ve diğer işleri yerinde kalır. Kur, onu yeniden açar.",
      bundled: "Bu beceri uygulamayla birlikte gelir, bu yüzden kalır. Kaldırılacak bir şey yok.",
      promptLead: "Uygulama bunun bu bilgisayarda olup olmadığını göremez ve onu güvenle kaldırmanın bir yolu yok. Sizde varsa, herhangi bir ajan bir istemle onu kaldırabilir.",
      showPrompt: "Kaldırma istemini göster",
      promptFailed: "Herhangi bir ajan kaldırma işlemini bu istemle tamamlayabilir.",
      send: "Bu ajanda kaldır",
      done: "{{name}} kaldırıldı.",
      doneToast: "Kaldırıldı: {{name}}.",
      failed: "Kaldırma başarısız oldu."
    },
    discretion: "{{thing}} kendi sorumluluğunuzda kullanın. Güvendiğiniz bir sağlayıcıdan geldiğinden emin olun.",
    thing: {
      "mcp-server": "Bu MCP sunucusunu",
      skill: "Bu beceriyi",
      "skill-pack": "Bu beceri paketini",
      plugin: "Bu eklentiyi",
      "subagent-set": "Bu alt ajan setini",
      "hook-pack": "Bu kanca paketini",
      "status-line": "Bu durum satırını",
      tool: "Bu aracı",
      agent: "Bu ajan motorunu",
      app: "Bu uygulamayı"
    },
    installedEmpty: {
      title: "Bu bilgisayarda henüz kurulu bir şey yok",
      lead: "Ajanlarınızın bu bilgisayarda kullanabileceği her beceri, MCP sunucusu, eklenti ve araç burada listelenir; pazar yerinden kurduğunuz her şey de.",
      s1: "Pazar yeri sekmesini açın.",
      s2: "Çubukta bir tür seçin, ardından bir girdi açın.",
      s3: "Kur düğmesine basın, ardından buraya dönün."
    },
    local: {
      lead: "Katalogda bu beceri yok. Bu bilgisayarın onun hakkında bildikleri bunlar.",
      noDescription: "Bu beceri ne yaptığını belirtmiyor.",
      engine: "Motor",
      where: "Kurulum yeri",
      folder: "Klasör",
      foundIn: "Bulunduğu yer",
      agents: "Ajanlar"
    },
    installedTab: {
      search: "Kurulu olanlarda ara",
      refresh: "Yenile",
      reading: "Okunuyor",
      heading: {
        all: "Bu bilgisayardaki her şey",
        skill: "Bu bilgisayardaki beceriler",
        mcp: "Bu bilgisayardaki MCP sunucuları",
        plugin: "Bu bilgisayardaki eklentiler",
        tool: "Bu bilgisayardaki araçlar"
      },
      none: {
        all: "Bu bilgisayarda hiçbir şey bulunamadı.",
        skill: "Bu bilgisayarda beceri bulunamadı.",
        mcp: "Bu bilgisayarda MCP sunucusu bulunamadı.",
        plugin: "Bu bilgisayarda eklenti bulunamadı.",
        tool: "Bu bilgisayarda araç bulunamadı."
      },
      noMatch: "Buna uyan kurulu bir şey yok.",
      off: "Kapalı",
      found: "Bu bilgisayarda bulundu",
      skillCount: "Beceriler: {{count}}",
      serverCount: "Sunucular: {{count}}",
      chip: {
        stdio: "Burada çalışır",
        http: "Web adresi"
      },
      foundHere: "Bu bilgisayarda",
      project: "Proje",
      version: "Sürüm",
      pluginId: "Eklenti kimliği",
      marketplace: "Pazar yeri",
      enabled: "Açık",
      yes: "Evet",
      no: "Hayır",
      notKnown: "Bilinmiyor",
      installedOn: "Kurulum tarihi",
      transport: "Çalışma biçimi",
      runs: {
        stdio: "Bu bilgisayarda bir program (stdio)",
        http: "Bir web adresi (http)"
      },
      agent: "Ajan",
      foundIn: "Bulunduğu yer",
      command: "Komut",
      foundAt: "Bulunduğu konum",
      how: "Kuran",
      ranHere: "Uygulamanın Kur düğmesi",
      pluginSkills: "Bu eklentideki beceriler: {{count}}",
      pluginServers: "Bu eklentideki MCP sunucuları: {{count}}",
      noneListed: "Yok.",
      leadPlugin: "Katalogda bu eklenti yok. Bu bilgisayarın onun hakkında bildikleri bunlar.",
      leadServer: "Katalogda bu sunucu yok. Bunlar adı ve bulunduğu dosya; uygulama ayarlarını okumaz.",
      leadTool: "Katalogda artık bu araç yok. Bu bilgisayarın onun hakkında bildikleri bunlar.",
      noDescriptionPlugin: "Bu eklenti ne yaptığını belirtmiyor.",
      uninstallLead: "Bu bilgisayarda kurulu ve uygulamanın onu kendi başına güvenle kaldırmanın bir yolu yok. Herhangi bir ajan bu istemle onu kaldırabilir."
    }
  },
  agentTemplates: {
    lead: "Şablon, kaydedilmiş bir ajan dosyasıdır. İndirin, ondan bir ajan oluşturun veya bir ajanı onunla güncelleyin. Bir şey yazılmadan önce her değişikliği okursunuz.",
    shipped: "Hazır",
    search: "Şablonlarda ara",
    shown: "{{total}} içinden {{shown}}",
    noMatch: '"{{q}}" ile eşleşen şablon yok.',
    make: "Ajan oluştur",
    update: "Bir ajanı güncelle",
    download: "İndir",
    noAgents: "Henüz güncellenecek ajan yok.",
    readFailed: "Bu şablon okunamadı.",
    pickTitle: "Hangi ajan güncellensin?",
    pickSub: "{{name}} ile. Uygula düğmesine basana kadar hiçbir şey değişmez.",
    detail: {
      loading: "Şablon okunuyor…",
      empty: "Bu şablonda yalnızca bir ad var.",
      role: "Ne yapar",
      goal: "Hedef",
      engine: "Motor",
      model: "Model",
      worktree: "Kendi çalışma ağacı",
      tokenLimit: "Token sınırı",
      yes: "Evet",
      flags: "Başlatma bayrakları",
      goodAt: "İyi olduğu işler",
      connections: "Bağlantılar",
      connectionsNote: "Yalnızca adlar. Anahtar asla bir dosyayla taşınmaz.",
      custom: "Özel",
      files: "Dosyalar: {{n}}",
      schedule: "Zamanlama",
      webhook: "Webhook",
      permissionsNote: "Bunlar, siz işaretlemeden uygulanmaz.",
      rules: "Kurallar",
      notes: "Notlar",
      handoff: "Devir notu",
      picksLoading: "Katalog okunuyor…",
      picksNote: "Ajan oluştururken bunları işaretlerseniz, ajandan tek bir mesajla bunları kurması istenir."
    },
    empty: {
      title: "Henüz ajan şablonu yok",
      lead: "Bu sürümle hiç şablon gelmiyor ve siz de hiç kaydetmediniz. Her ajan şablon olarak saklanabilir.",
      s1: "Bir ajan açın.",
      s2: "Dışa aktar düğmesine basın.",
      s3: "Şablon olarak kaydet düğmesine basın."
    }
  },
  confirmSheet: {
    lead: "Cloud Office ve hesaplarınız için bu bilgisayarın onaylanması gerekiyor. Bunu tarayıcınızda bir kez yaparsınız.",
    doneWord: "Onaylandı",
    close: "Kapat"
  }
};
const avatars = {
  picker: {
    cast: "Munder Difflin",
    yours: "Avatarlarınız",
    presets: "Hazır ayarlar",
    showPresets: "{{count}} hazır ayarı göster",
    hidePresets: "Hazır ayarları gizle",
    "new": "Yeni avatar",
    newHint: "Sprite düzenleyicide kendinizinkini çizin",
    edit: "Düzenle: {{name}}",
    customise: "Bu hazır ayarı özelleştir",
    empty: "Henüz yok. Bir tane oluşturun veya bir hazır ayardan başlayın.",
    preset: "Hazır ayar {{n}}"
  },
  editor: {
    title: "Sprite düzenleyici",
    titleEdit: "Avatarı düzenle",
    name: "Ad",
    namePlaceholder: "Bu kim?",
    preview: "Kart",
    onTheFloor: "Katta",
    skin: "Ten",
    faceShape: "Yüz şekli",
    eyes: "Gözler",
    eyeColour: "Göz rengi",
    brows: "Kaşlar",
    nose: "Burun",
    mouth: "Ağız",
    lipColour: "Dudak rengi",
    extras: "Ekstralar",
    blush: "Allık",
    glasses: "Gözlük",
    facialHair: "Sakal",
    none: "Yok",
    hair: "Saç",
    hairColour: "Saç rengi",
    wardrobe: "Gardırop",
    men: "Erkek",
    women: "Kadın",
    garment: "Giysi",
    colour: "Renk",
    secondColour: "İkinci renk",
    tie: "Kravat",
    noTie: "Kravatsız",
    trousers: "Pantolon",
    hex: "Hex",
    randomise: "Beni şaşırt",
    presets: "Hazır ayardan başla",
    save: "Avatarı kaydet",
    cancel: "İptal",
    "delete": "Sil",
    deleteConfirm: "Bu avatar silinsin mi? Onu kullanan ajanlar Jim'e döner.",
    saveFailed: "Avatar kaydedilemedi. Yeniden deneyin."
  }
};
const teamWindow = {
  title: "EKİP",
  tip: "Ekip ({{hint}})",
  unreadAria: "Ekibinizden {{count}} okunmamış mesaj",
  directory: "Ekip arkadaşları",
  newCount: "{{count}} yeni",
  escHint: "Esc ile kapanır"
};
const ide = {
  search: {
    title: "arama",
    placeholder: "Bu çalışma alanında bul",
    run: "Bul",
    caseTitle: "Büyük/küçük harf eşleştir",
    wordTitle: "Tam sözcük",
    regexTitle: "Normal ifade",
    none: "Eşleşme yok",
    count: "{{files}} dosyada {{hits}} sonuç",
    truncated: "Yalnızca ilk sonuçlar gösteriliyor. Gerisini görmek için aramayı daraltın.",
    working: "Aranıyor…",
    hint: "Çalışma alanındaki her dosyada aramak için yazın. Hem adlar hem içerikler eşleşir.",
    nameCount: "{{n}} dosya adı",
    sectionNames: "Dosya adları",
    sectionText: "Dosyalarda"
  },
  status: {
    pathLabel: "Dosya yolu",
    position: "Sat {{line}}, Süt {{col}}",
    selected: "{{n}} seçili",
    lines: "{{n}} satır",
    bytesTitle: "Bu arabelleğin UTF-8 olarak boyutu",
    eolNone: "tek satır",
    eolMixed: "karışık satır sonları",
    eolMixedTitle: "Bu dosya hem LF hem CRLF satır sonları kullanıyor.",
    plainText: "Düz metin",
    unsaved: "kaydedilmedi",
    saving: "kaydediliyor",
    saveFailed: "kaydedilemedi",
    onDisk: "kaydedilmemiş değişiklik yok",
    loadingFile: "Dosya açılıyor…",
    save: "Kaydet",
    branch: "Dal"
  },
  keys: {
    title: "Klavye",
    save: "Bu dosyayı kaydet",
    newFile: "Yeni dosya",
    findFile: "Ada göre dosya bul",
    findText: "Dosyalarda metin bul",
    closeIde: "IDE'yi kapat",
    findInFile: "Bu dosyada bul",
    replace: "Bu dosyada değiştir",
    palette: "Komut paleti",
    goToLine: "Satıra git",
    goToSymbol: "Simgeye git"
  },
  create: {
    title: "Yeni dosya",
    inFolder: "Konum: {{folder}}",
    theWorkspace: "çalışma alanı kökü",
    placeholder: "name.ts veya docs/name.md",
    willCreate: "Oluşturulacak: {{path}}",
    willMakeFolders: "Önce şu klasörler oluşturulur: {{folders}}",
    confirm: "Oluştur",
    creating: "Oluşturuluyor…",
    aimHere: "Yeni dosyayı bu klasöre koy",
    badEmpty: "Bir ad yazın.",
    badAbsolute: "Adlar çalışma alanına göredir, baştaki eğik çizgiyi kaldırın.",
    badTraversal: "Addaki bir klasör adımı . veya .. olamaz",
    badFolderNotFile: "Bu bir klasörü adlandırıyor. Eğik çizgiden sonra bir dosya adı ekleyin.",
    badNullByte: "Bu ad, dosya adında olamayacak bir karakter içeriyor.",
    badTooLong: "Bu ad çok uzun.",
    badSpacePadded: "Ad boşlukla başlayamaz veya bitemez.",
    noteNoExtension: "Uzantı yok, bu yüzden düz metin olarak açılır.",
    noteNested: "Eğik çizgi klasör oluşturur.",
    noteHidden: "Nokta ile başladığı için ağaç onu varsayılan olarak gizler.",
    errExists: "{{folder}} içinde bu adla bir şey zaten var.",
    errNoParent: "{{folder}} klasörü henüz yok.",
    errPermission: "{{folder}} konumuna yazma izniniz yok.",
    errReadOnly: "{{folder}} salt okunur bir dosya sisteminde.",
    errOutsideRoot: "Bu yol çalışma alanının dışına çıkıyor, bu yüzden reddedildi.",
    errNameRefused: "Dosya sistemi bu adı reddetti.",
    errNoSpace: "Diskte yer kalmadı."
  },
  find: {
    names: "adlar",
    text: "metin",
    namesTitle: "dosya bul",
    placeholder: "Dosya adının bir kısmını yazın",
    reindex: "Dosya listesini yeniden oku",
    indexing: "Dosya listesi okunuyor…",
    indexed: "{{n}} dosya",
    none: "Eşleşen dosya yok",
    count: "{{n}} eşleşme",
    indexTruncated: "Dosya listesi {{n}} dosyada durdu, bu yüzden ondan sonraki eşleşmeler görünmez.",
    listTruncated: "{{total}} içinden {{shown}} gösteriliyor. Daraltmak için daha fazla yazın."
  },
  md: {
    outline: "ana hat",
    outlineToggle: "Başlık ana hattını göster",
    noHeadings: "Bu belgede başlık yok, bu yüzden aralarında geçilecek bir şey yok. # ile başlayan bir satır başlık olur.",
    untitledHeading: "(boş başlık)",
    words: "{{n}} sözcük",
    readingTime: "okuması yaklaşık {{n}} dk",
    tasks: "{{total}} görevden {{done}} tanesi işaretli"
  },
  frame: {
    home: "Ana sayfa",
    close: "Kapat",
    collapseAll: "Tüm klasörleri daralt",
    resize: "Kenar çubuğunu boyutlandırmak için sürükleyin",
    openFile: "Dosya aç",
    homeSubtitle: "{{folder}}, dal: {{branch}} · {{count}} değişiklik",
    changedCount: "{{count}} değişiklik"
  },
  tabs: {
    closeOthers: "Diğerlerini kapat",
    closeRight: "Sağdakileri kapat",
    duplicate: "Sekmeyi çoğalt",
    reveal: "Gezginde göster",
    newHome: "Yeni sekme",
    menu: "Sekme işlemleri"
  },
  side: {
    explorer: "Gezgin",
    search: "Ara",
    git: "Kaynak",
    explorerTitle: "Gezgin",
    searchTitle: "Dosyalarda ara",
    gitTitle: "Kaynak denetimi"
  },
  git: {
    changes: "Değişiklikler",
    history: "Geçmiş",
    compare: "Karşılaştır",
    changesHint: "HEAD ile farkını okumak için bir dosyaya tıklayın. Geçmiş ve Karşılaştır da REV sekmelerini aynı şekilde açar."
  },
  quick: {
    placeholder: "Bu çalışma alanında dosya veya metin arayın",
    files: "Dosyalar",
    inFiles: "Dosyalarda",
    commands: "Komutlar",
    showAll: "{{n}} sonucun tümünü Ara sekmesinde göster",
    none: "{{query}} ile eşleşen bir şey yok"
  },
  home: {
    newFileHint: "Bu klasörde",
    openFile: "Dosya aç",
    openFileHint: "Adıyla bulun",
    findInFiles: "Kodda ara",
    findInFilesHint: "Her satır, her dosya",
    recent: "Son kullanılanlar",
    changed: "Değişenler",
    recentEmpty: "Henüz hiçbir şey açılmadı."
  }
};
const responseStyle = {
  title: "Yanıt stili",
  desc: "Her ajanın yanıt verirken uyduğu yönerge. Altı motorun hepsine ulaşır.",
  label: "Stil yönergesi",
  counter: "{{max}} karakterden {{used}}",
  atCap: "Sınıra ulaşıldı. Daha fazla eklemek için yönergeyi kısaltın.",
  save: "Stili kaydet",
  saved: "Stil kaydedildi.",
  couldNotSave: "Kaydedilemedi. Yeniden deneyin.",
  reset: "Varsayılana sıfırla",
  usingDefault: "Varsayılan yönerge kullanılıyor.",
  edited: "Sizin tarafınızdan düzenlendi.",
  claudeStyleLabel: "Claude Code çıktı stili",
  claudeStyleDesc: "Claude Code'un kendine ait bir çıktı stili ayarı var. Burada başlatılan ajanlar, token tasarrufu sağlayan Concise stilini kullanır. Diğer tüm motorlar bunun yerine yukarıdaki yönergeyi alır.",
  claudeStyleOff: "Kapalı (Claude Code varsayılanı)",
  claudeStyleApplies: "Bir ajan bir dahaki sefere başladığında veya yeniden başlatıldığında uygulanır.",
  reach: "Claude, Codex, Gemini ve Grok bunu hemen sonraki turlarında alır. Cursor ve Copilot ise uygulamanın onlara göndereceği bir sonraki mesajda alır."
};
const newFloor = {
  title: "YENİ KAT: NEREDEN BAŞLANSIN?",
  blurb: "Kat, kendi penceresinde ve kendi işleminde çalışan tek bir kovandır. Kovan içeren bir klasör seçin ya da yeni bir klasör seçin, uygulama içine yeni bir kovan kursun. Bu pencerenin üzerinde olduğu kovan burada kalır; başka bir katta açık olan bir kovan iki kez açılamaz.",
  remembered: "HATIRLANANLAR",
  free: "kat olarak aç",
  openHere: "bu katta açık",
  openElsewhere: "başka bir katta açık (pid {{pid}})",
  missing: "klasör yok",
  opening: "açılıyor…",
  openExisting: "mevcut bir klasörü aç…",
  createNew: "yeni bir klasör oluştur…",
  errCurrent: "Bu klasör, bu katın zaten üzerinde olduğu kovan.",
  errHeld: "Bu klasör başka bir katta açık (pid {{pid}}). Önce o katı kapatın veya başka bir klasör seçin.",
  errSameData: "Bir kat, bu katın kendi veri klasörünü kullanamaz.",
  errInvalid: "Bu, uygulamanın açabileceği bir klasör değil.",
  errMkdir: "Klasör oluşturulamadı: {{detail}}",
  errNoSpawner: "Bir kovanı kendi katında açmak bu sürümde henüz yok. Seçici ve kilit var; kat başına işlem bir sonraki sürümde geliyor.",
  errSpawn: "Yeni kat başlamadı: {{detail}}"
};
const integrationActivity = {
  slackIn: "{{where}} kanalında {{who}} kullanıcısından mesaj",
  slackInDm: "{{who}} kullanıcısından doğrudan mesaj",
  slackInAnon: "{{where}} kanalına bir mesaj geldi",
  slackOut: "{{where}} kanalına yanıt gönderildi",
  slackOutFailed: "{{where}} kanalına bir yanıt gönderilemedi ({{error}})",
  slackStartedPolling: "Slack başladı, yeni mesajlar belirli aralıklarla kontrol ediliyor",
  slackStartedSocket: "Slack canlı bağlantıyla başladı",
  slackStartedWebhook: "Slack başladı, olaylar herkese açık bir bağlantıdan alınıyor",
  slackFailed: "Slack başlatılamadı ({{error}})",
  slackRefused: "Slack başlamadı: {{error}}",
  slackStopped: "Slack durdu",
  slackTempNotQueued: "Bir geçici ajan Slack mesajını alamadı, bu yüzden mesaj {{godName}} adlı orkestratöre gitti",
  slackConnected: "Canlı bağlantı açıldı",
  slackDisconnected: "Canlı bağlantı kapandı, yeniden bağlanılıyor",
  slackRateLimited: "Slack ofisten yavaşlamasını istedi, bu yüzden kontroller seyreltildi",
  slackNote: "Slack: {{detail}}",
  slackSetByAgent: "{{agent}} adlı ajan Slack ayarlarını değiştirdi",
  agentChangeFailed: "{{agent}} adlı ajanın istediği bir değişiklik yapılmadı",
  webhookIn: "Bir çağrı geldi ve {{agent}} adlı ajana gitti",
  webhookInTemp: "Bir çağrı geldi ve bir geçici ajan üstlendi",
  webhookHeld: "Bir çağrı geldi ve onayınızı bekliyor",
  webhookApproved: "Bekletilen bir çağrıyı onayladınız ve çağrı {{agent}} adlı ajana gitti",
  webhookApprovedTemp: "Bekletilen bir çağrıyı onayladınız ve bir geçici ajan üstlendi",
  webhookDeclined: "Bekletilen bir çağrıyı reddettiniz",
  webhookDone: "Bir çağrının yanıtı arayan için hazır",
  webhookRefusedAuth: "Bir çağrı reddedildi: gizli değer veya imza eşleşmedi",
  webhookRefusedBody: "Bir çağrı reddedildi: gövdesi bu webhook'a uymadı",
  webhookRefusedSize: "Bir çağrı reddedildi: çok büyüktü",
  webhookRefusedRate: "Bir çağrı reddedildi: bir dakikada çok fazla çağrı",
  webhookError: "Bir çağrı, {{status}} durum koduyla yanıtlandı",
  webhookAddedByAgent: "{{agent}} adlı ajan bu webhook'u kurdu",
  webhookEditedByAgent: "{{agent}} adlı ajan bu webhook'u değiştirdi",
  webhookSecretRotatedByAgent: "{{agent}} adlı ajan bu webhook'a yeni bir gizli değer verdi",
  webhookRemovedByAgent: "{{agent}} adlı ajan bu webhook'u kaldırdı",
  connCall: "{{agent}} adlı ajan bir {{method}} çağrısı yaptı, yanıt: {{status}}",
  connCallFailed: "{{agent}} adlı ajan bir {{method}} çağrısı yaptı, hizmetin yanıtı: {{status}}",
  connUnreachable: "{{agent}} adlı ajan bir {{method}} çağrısı yaptı, ancak hizmete ulaşılamadı",
  connDenied: "{{agent}} adlı ajan geri çevrildi: bu bağlantı kapalı veya ona açık değil",
  connNoKey: "{{agent}} adlı ajan kullanamadı: bu bağlantı için kayıtlı anahtar yok",
  connBadRequest: "{{agent}} adlı ajan, ofisin iletmediği bir {{method}} çağrısı yaptı",
  connCallCut: "{{agent}} adlı ajanın {{method}} çağrısı yanıt tamamlanmadan sona erdi",
  connTestOk: "Test başarılı, hizmetin yanıtı: {{status}}",
  connTestFailed: "Test başarısız, hizmetin yanıtı: {{status}}",
  connTestUnreachable: "Test başarısız, hizmete ulaşılamadı",
  secretRead: "{{agent}} adlı ajan okudu",
  secretMissing: "{{agent}} adlı ajan istedi, ancak bu adla kayıtlı bir şey yok"
};
const quitWarning = {
  title: "ŞİMDİ ÇIKILSIN MI?",
  runningOne: "1 AJAN HÂLÂ ÇALIŞIYOR",
  runningMany: "{{count}} AJAN HÂLÂ ÇALIŞIYOR",
  killBody: "Hepsini sonlandır ve çık, çalışan tüm ajan oturumlarını bir anda sona erdirir. Bir ajanın bellekte tutup henüz kaydetmediği her şey kaybolur.",
  killKeeps: "Kaydedilmiş her şey kalır: görevler, hafıza, dosyalar ve diskteki konuşma kayıtları. Ardından uygulama kapanır.",
  keep: "çalışır durumda bırak",
  killAll: "hepsini sonlandır ve çık",
  killing: "sonlandırılıyor..."
};
const paywall = {
  v2: {
    title: {
      sidebar: "Ajanlarınız <m>ay boyunca</m> çalışsın",
      limit: "Ajanlarınız bu ayın <m>ücretsiz sınırına</m> ulaştı",
      firstrun: "Ajanlarınızı <m>bir şirket gibi</m> yönetin",
      ended: "Tekrar hoş geldiniz. Ofisiniz <m>sizi özledi</m>",
      rent: "Bir <m>Cloud Office</m> kiralayın"
    },
    sub: {
      sidebar: "Ücretsiz Pro, ayın token sınırında durur. PRO'da token sınırı yok.",
      limit: "PRO'yu alın, hemen işe dönsünler. Ücretsiz Pro {{date}} tarihinde geri gelir.",
      limitNoDate: "PRO'yu alın, hemen işe dönsünler.",
      firstrun: "Ofisiniz hazır. Bir plan seçin ya da Ücretsiz ile başlayın.",
      ended: "PRO lisansınız sona erdi. Ajanlarınız ve dosyalarınız hâlâ bu bilgisayarda.",
      rent: "İki plan da Pro'nuzdaki her şeyi içerir."
    },
    ctx: {
      free: "Ücretsiz Pro",
      resets: "Sıfırlanma: {{when}}",
      resetsOn: "Sıfırlanma: {{date}}",
      backOn: "Dönüş: {{date}}",
      ready: "Ofisiniz hazır",
      ended: "PRO lisansı bitti: {{date}}",
      endedNoDate: "PRO lisansınız sona erdi",
      yours: "Planınız: Pro"
    },
    bill: {
      yearly: "Yıllık",
      save: "İki ay ücretsiz",
      billedYearly: "Yıllık {{price}} faturalanır",
      billedYearlySeat: "Koltuk başına yıllık {{price}} faturalanır"
    },
    pro: {
      pick: "Önerilen",
      why: "Ajanlarınız ay boyunca çalışır, token sınırı olmadan.",
      c1: "İşi dağıtan bir orkestratör",
      c2: "Zamanlamayla ya da webhook ile otomasyonlar",
      c3: "Anlamına göre aranan ortak bellek",
      c4: "Her uygulamadan yakalayın, kaydedin ya da dikte edin",
      moreT: "Pro neleri içerir",
      c5: "10 binden fazla araç, API ve MCP ile entegrasyon",
      c5d: "Ajanlarınız zaten kullandığınız uygulama ve hizmetlerde, onların API'leri ve MCP sunucuları üzerinden çalışır.",
      launch: "Lansman fiyatı"
    },
    cloud: {
      all: "Pro'daki her şey",
      grow: "{{cpu}} vCPU, {{mem}} GB bellek ve {{disk}} GB diske kadar büyür.",
      on: "Hep açık",
      still: "Hâlâ çalışıyor",
      why: "Ofisiniz bizim bilgisayarımızda, gece gündüz.",
      c1: "Pro'daki her şey, token sınırı olmadan",
      c2: "Bilgisayarınız uyurken ajanlar çalışır",
      c3: "{{cpu}} vCPU, {{mem}} GB bellek, {{disk}} GB depolama",
      moreT: "Max neleri içerir",
      moreI: "Pro'daki her şey, artı size ait bir Cloud Office.",
      m1d: "Ofisiniz bizim bir makinemizde çalışır, böylece bilgisayarınız uyurken ajanlarınız çalışmaya devam eder.",
      m2: "Makine",
      m2d: "{{cpu}} vCPU, {{mem}} GB bellek ve {{disk}} GB depolama.",
      m3: "Büyüme payı",
      c4: "Bulutta kendi orkestratörü",
      m4: "Kendi orkestratörü",
      m4d: "Bu bilgisayardaki gibi, orada da işi bir ajan dağıtır.",
      os: "Linux işletim sistemi ({{os}})",
      m6: "İşletim sistemi",
      agents: "Makinenizin kaldırabildiği kadar ajan, gece gündüz",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "Ajan başına ücret yok",
      f3: "Her boyutta ekip sandboxları",
      you: "Ofisiniz",
      their: "{{name}} ofisi",
      p1: "Fiyat sayfasını sen alır mısın?",
      p2: "Bitti: fiyat sayfası",
      why: "Ekibinizin ofisleri, birlikte çalışıyor.",
      c1: "Her koltuk için Pro",
      c2: "Ekip arkadaşlarınızın ajanları dosya paylaşır, iş devreder",
      c3: "Tüm ekip için tek yönetici",
      moreT: "Teams neleri içerir",
      m1d: "Her ekip arkadaşı Pro'nun tüm özelliklerini alır.",
      m2: "Birlikte çalışan ajanlar",
      m2d: "Ekip arkadaşlarınızın ajanları birbiriyle konuşur, dosya paylaşır ve iş devreder; makineler arası şifrelidir.",
      m3: "Tek yönetici",
      m4: "Davetle koltuk",
      m4d: "Ekip arkadaşları yöneticiden gelen davet koduyla katılır.",
      m5d: "Koltuklar için ödersiniz, ajanlar için asla.",
      cloudAddon: "Cloud Office eklentisi",
      cloudMachine: "Sonsuza dek çalışan bilgisayar, 2 vCPU, 4 GB bellek, 100 GB disk",
      cloudAgents: "Ekibinizin ajanlarını gece gündüz çalıştırır",
      cloudOnTop: "Teams koltuk ücretine ek olarak"
    },
    cta: {
      cloud: "Max'i al",
      cloudUpgrade: "Max'e yükselt"
    },
    free: {
      stay: "Ücretsiz planda kal",
      back: "Dönüş: {{date}}",
      cap: "Ayda {{tokens}} tokena kadar Pro özellikleri.",
      topupName: "Ek paket",
      topupLine: "Tek seferlik {{price}}: {{tokens}} token, kullanım sıfırlanır, abonelik yok.",
      topupBuy: "Bir kez satın al"
    },
    pay: {
      note: "Her düğme, o plan seçili olarak web sitemizi tarayıcınızda açar. Ödemeyi orada, Stripe ödeme ekranında yaparsınız. Fiyatlara, geçerli olduğu yerlerde vergi eklenir."
    },
    link: {
      invite: "Davet kodum var"
    },
    proof: {
      ghWhat: "Günün deposu",
      phWhat: "Günün ürünü"
    },
    more: {
      link: "Daha fazla",
      aria: "{{plan}} hakkında daha fazla"
    }
  },
  title: "Ajanlarınızı bir şirket gibi yönetin",
  haveKey: "Lisans anahtarım var",
  buy: "PRO'yu al",
  skip: "Ücretsiz sürümle devam et",
  fine: "Aynı anda tek bilgisayar. Ödeme sayfasını tarayıcınızda açar.",
  newChip: "{{version}} sürümünde yeni",
  newShort: "Yeni",
  offer: {
    ends: "Bitiş: {{date}}"
  },
  price: {
    monthly: "Aylık {{amount}}",
    anchor: "{{list}} Lansman teklifi: 365 gün için {{offer}}",
    was: "önceden 365 gün için {{amount}}",
    listOnly: "Yıllık {{amount}}",
    monthlyTerm: "veya aylık ödemeyle {{amount}}",
    region: "Ülkenize özel fiyat",
    regionAnchor: "{{list}} 365 gün için {{offer}}",
    parity: "*Fiyat, {{country}} için satın alma gücü paritesine göre ayarlandı."
  },
  why: {
    local: "Bilgisayarınızda çalışır",
    switchBack: "İstediğiniz zaman geri dönün",
    updates: "Güncellemeler dahil"
  },
  road: {
    title: "Yakında",
    today: "Bugün PRO'da",
    sandboxes: "Korumalı alanlar",
    next: "Sırada",
    browser: "Tarayıcı kullanımı",
    brain: "Team Brain (Ekipler)",
    mobile: "Mobil uygulama",
    computer: "Bilgisayar kullanımı"
  },
  tour: {
    agents: {
      name: "Ajanlar",
      desc: "Her ajanın ne yaptığını tek bir kartta görün."
    },
    orchestrator: {
      name: "Orkestratör",
      desc: "Tek bir ajan, harcama sınırı içinde işi dağıtır."
    },
    tasks: {
      name: "Görevler",
      desc: "Her iş, sahibi olan bir karttır."
    },
    inbox: {
      name: "Gelen kutusu",
      desc: "Yalnızca size ihtiyaç duyanları yanıtlayın."
    },
    automations: {
      name: "Otomasyonlar",
      desc: "İşler bir zamanlamayla veya webhook ile çalışır."
    },
    memory: {
      name: "Hafıza",
      desc: "Katın bildiklerini sorun; anlamına göre aranır."
    },
    rooms: {
      name: "Ajan odaları",
      desc: "Bir ajan, canlı terminalinin yanında."
    },
    capabilities: {
      name: "Yetenekler",
      desc: "Rollere göre beceri ve MCP sunucusu paketleri, tek tıkla."
    },
    temps: {
      name: "Geçici ajanlar",
      desc: "Tek bir iş için bir ajanı işe alın; iş bitince ayrılır."
    }
  },
  rent: "Cloud Office kiralayın",
  alreadyPaid: "Zaten ödediniz mi? Yeniden giriş yapın",
  recoverLead: "Bu kurulumda PRO’yu etkinleştirmek için ödeme yaptığınız hesapla giriş yapın.",
  upgradeReturnTitle: "Yeni planınızı görün",
  upgradeReturnLead: "Yeni planınızı görmek için Tekrar giriş yap seçeneğini seçin."
};
const skillInstall = {
  refused: {
    "too-many-files": "Bu beceride, bu yükleyicinin indireceği en fazla {{files}} dosyadan daha fazlası var.",
    "too-large": "Bu beceri, bu yükleyicinin indireceği en fazla {{mb}} MB boyutundan büyük.",
    "file-too-large": "{{name}} dosyası {{fileMb}} MB; bu yükleyici en fazla {{mb}} MB boyutundaki dosyaları indirir.",
    "too-deep": "Bu becerinin klasörleri, bu yükleyicinin izleyeceği {{levels}} düzeyden daha derin."
  }
};
const terminal = {
  starting: "{{name}} oturumu başlatılıyor…",
  pathLinkFailed: "Bu bağlantı açılamadı. Yol kullanılamıyor veya başka bir bilgisayara ait olabilir.",
  cliMissing: {
    title: "{{label}} bu bilgisayarda yüklü değil.",
    customTitle: "{{bin}} komutu bu bilgisayarda bulunamadı.",
    npmWhat: "Yükle düğmesi bunu aşağıdaki terminalde çalıştırır. Bitince giriş yapın, ardından ajanı başlatın.",
    nodeWhat: "Bu bilgisayarda Node.js yok. Yükle düğmesi önce Node.js {{version}} sürümünü nodejs.org üzerinden indirip sağlama toplamını doğrulayarak kurar, ardından bunu çalıştırır. Bitince giriş yapın, ardından ajanı başlatın.",
    nativeWhat: "Yükle düğmesi {{label}} uygulamasının kendi yükleyicisini çalıştırır; Node.js gerekmez. Bitince giriş yapın, ardından ajanı başlatın.",
    manualNodeWhat: "Bu bilgisayarda Node.js yok ve uygulamanın burada bunun için çalıştırabileceği bir yükleyici de yok. Node.js'i nodejs.org üzerinden yükleyin, aşağıdaki satırı bir terminalde çalıştırın, ardından Tekrar kontrol et düğmesine basın.",
    manualWhat: "Uygulamada {{label}} için bir yükleyici yok. Belgelerinde anlatıldığı gibi yükleyin, ardından Tekrar kontrol et düğmesine basın.",
    customWhat: "Ajanın ayarlarındaki komutu kontrol edin, gerekenleri yükleyin, ardından Tekrar kontrol et düğmesine basın.",
    failed: "Yükleme {{code}} koduyla sona erdi. Son satırlar:",
    refused: "Hiçbir şey olmadı: {{error}}.",
    install: "Yükle",
    retry: "Yeniden dene",
    check: "Tekrar kontrol et",
    working: "Çalışıyor…",
    docs: "Belgeleri aç"
  },
  cliLogin: {
    title: "Devam etmek için giriş yapın",
    titleKey: "Bu motor bir API anahtarı gerektiriyor",
    deviceWhat: "Bağlantıyı açın, giriş yapın ve bu kodu sayfaya yazın. Site onay verince ajan burada kendiliğinden başlar.",
    browserWhat: "Bağlantıyı açın ve orada giriş yapın. Site onay verince ajan burada kendiliğinden başlar.",
    pasteWhat: "Bağlantıyı açın ve orada giriş yapın. Site ardından bir kod gösterir: kodu aşağıya yapıştırın, ajan burada devam eder.",
    keyWhat: "Anahtarı aşağıya yapıştırın. Yalnızca bu uygulamanın anahtar deposunda saklanır ve ajan başladığında motora verilir. Kaydettikten sonra ajanı yeniden başlatın.",
    openLink: "Bağlantıyı aç",
    copy: "Kopyala",
    copied: "Kod kopyalandı",
    paste: "Devam",
    pastePlaceholder: "Sayfadaki kodu yapıştırın",
    keyPlaceholder: "API anahtarını yapıştırın",
    saveKey: "Anahtarı kaydet",
    keySaved: "Anahtar kaydedildi. Kullanmak için ajanı yeniden başlatın.",
    useTerminal: "Bunun yerine terminali kullan",
    refused: "Hiçbir şey olmadı: {{error}}.",
    signedIn: "Giriş yapıldı. Ajan çalışıyor.",
    copyLink: "Bağlantıyı kopyala",
    linkCopied: "Bağlantı kopyalandı",
    linkFromTerminal: "Bu bağlantı uygulamadan değil, terminalden geldi. Yalnızca tanıyorsanız açın.",
    deviceWhatSetup: "Bağlantıyı açın, giriş yapın ve bu kodu sayfaya yazın. Site onay verince aşağıdaki Kurulum tamam, ajanı başlat düğmesine basın.",
    browserWhatSetup: "Bağlantıyı açın ve orada giriş yapın. Site onay verince aşağıdaki Kurulum tamam, ajanı başlat düğmesine basın."
  },
  cliSetup: {
    installingTitle: "{{label}} yükleniyor",
    installingBody: "Terminal sekmesinden izleyin. Gönderim, ajan başlayana kadar bekler.",
    signinTitle: "Giriş gerekli",
    signinBody: "{{command}} komutu Terminal sekmesinde çalışıyor. Orada giriş yapın, ardından ajanı başlatın.",
    signinBodyFirstRun: "{{label}} yüklendi. İlk başladığında Terminal sekmesinde giriş yapmanızı ister.",
    start: "Kurulum tamam, ajanı başlat",
    starting: "Başlatılıyor…",
    startFailed: "Başlatılamadı: {{error}}",
    showTerminal: "Terminali göster",
    holdMissing: "Önce CLI aracını yükleyin",
    holdInstalling: "Yükleme bitene kadar bekler",
    holdSignin: "Siz ajanı başlatana kadar bekler",
    signedIn: "Giriş yapıldı",
    signinWaiting: "Giriş tamamlanınca Başlat etkinleşir.",
    signinDoneTitle: "Giriş yapıldı",
    signinDoneBody: "Giriş tamamlandı. Hazır olduğunuzda {{label}} uygulamasını başlatın.",
    signinFailedTitle: "Giriş tamamlanmadı",
    signinFailedBody: "{{command}} komutu giriş tamamlanmadan sona erdi. Yeniden çalıştırın ya da ajanı başlatıp orada giriş yapın.",
    retryLogin: "Yeniden giriş yap",
    startAnyway: "Yine de başlat",
    manual: "Elle kur",
    manualTitle: "{{label}} için elle kurulum",
    manualInstallBody: "{{command}} komutu bu ajanın kendi ayarlarıyla Terminal sekmesinde çalışır. Bitince CLI aracını orada çalıştırın ve giriş yapın.",
    manualSigninBody: "{{command}} komutu bu ajanın kendi ayarlarıyla Terminal sekmesinde çalışır. Onun içinde giriş yapın.",
    manualThen: "Ajan o terminalde çalışınca Kurulum tamam, ajanı başlat düğmesine tıklayın.",
    exitTitle: "{{label}} başlar başlamaz kapandı",
    exitBody: "Bu genellikle giriş yapılmadığı anlamına gelir. Giriş yap düğmesi, Terminal sekmesinde {{command}} komutunu çalıştırır.",
    exitBodySaid: "Çıktısı: {{line}}. Giriş yap düğmesi, Terminal sekmesinde {{command}} komutunu çalıştırır.",
    exitBodyNoLogin: "Bu genellikle {{label}} için giriş yapılmadığı anlamına gelir. Elle kurun, ardından ajanı başlatın.",
    signin: "Giriş yap"
  }
};
const keys = {
  check: {
    title: {
      integrations: "Entegrasyonlarınızı kontrol edin",
      keys: "Ajanlarınızın aldığı anahtarları kontrol edin",
      both: "Entegrasyonlarınızı ve anahtarlarınızı kontrol edin",
      lost: "Bu anahtarları yeniden ayarlayın"
    },
    intro: "Munder Difflin artık her entegrasyonun anahtarını, kaydedildiği adrese bağlı tutuyor. Aşağıdaki her entegrasyon, anahtarını gösterilen adrese gönderir. Her adresin sizin ayarladığınız bir adres olduğunu kontrol edin.",
    sendsTo: "Anahtarın gönderildiği adres",
    keep: "Bu doğru",
    off: "Kapat",
    kept: {
      chip: "Korundu",
      line: "Bu adresin doğru olduğunu belirttiniz."
    },
    willOff: {
      chip: "Kapatılacak",
      line: "Bitti düğmesine bastığınızda {{name}} kapatılır ve anahtarı unutulur. Yeniden kullanmak için anahtarını Ayarlar, Entegrasyonlar bölümünde yeniden ayarlayın."
    },
    change: "Değiştir",
    left: {
      one: "Yanıtlanacak 1 öğe kaldı. Yanıtlayana kadar kapalı kalır.",
      many: "Yanıtlanacak {{n}} öğe kaldı. Yanıtlayana kadar kapalı kalırlar.",
      both: "Yanıtlanacak {{n}} öğe kaldı: {{integrations}} ve {{keys}}. Yanıtlayana kadar kapalı kalırlar."
    },
    count: {
      integration: {
        one: "1 entegrasyon",
        many: "{{n}} entegrasyon"
      },
      key: {
        one: "1 anahtar",
        many: "{{n}} anahtar"
      }
    },
    groups: {
      integrations: "Entegrasyonlar",
      keys: "Ajanlara verilen anahtarlar",
      lost: "Korunamadı: bunları yeniden ayarlayın"
    },
    agents: {
      note: "Bu anahtarlar her ajana başladığında verilir. Her birinin bu amaçla ayarladığınız bir anahtar olduğunu kontrol edin. Yanıtlayana kadar hiçbir ajan onu almaz.",
      chars: "{{n}} karakter",
      kept: "Bu anahtarın doğru olduğunu belirttiniz. Ajanlar başladıklarında onu alır.",
      willOff: "Bitti düğmesine bastığınızda bu anahtar unutulur ve ajanlar başladıklarında artık onu almaz. Yeniden kullanmak için Ayarlar, Anahtarlar ve gizli değerler bölümünde yeniden ayarlayın."
    },
    lost: {
      text: "Güncelleme bu anahtarları aktaramadı, bu yüzden artık ayarlı değiller. Uygulama kayıtlı bir anahtarı okuyamazsa ya da anahtar, içinde satır sonu olan bir anahtar gibi uygulamanın artık kabul etmediği bir biçimdeyse geride kalır. Her birini Ayarlar bölümünde yeniden girin.",
      button: "Ayarları aç"
    },
    noCheck: {
      title: "Kayıtlı bazı anahtarlar kontrol edilemedi",
      unknown: {
        word: "Bazı anahtarlar kullanılmıyor.",
        text: "Güncelleme, ondan önce kaydettiğiniz anahtarları kontrol edemedi, bu yüzden şimdilik kullanılmıyorlar. Munder Difflin bir sonraki başlangıçta onları yeniden kontrol eder. Bir anahtarı Ayarlar bölümünde yeniden girmek de işe yarar."
      },
      known: {
        word: {
          one: "1 anahtar kullanılmıyor.",
          many: "{{n}} anahtar kullanılmıyor."
        },
        text: {
          one: "Güncelleme bu anahtarı kontrol edemedi, bu yüzden şimdilik kullanılmıyor. Munder Difflin bir sonraki başlangıçta onu yeniden kontrol eder. Anahtarı Ayarlar bölümünde yeniden girmek de işe yarar.",
          many: "Güncelleme bu anahtarları kontrol edemedi, bu yüzden şimdilik kullanılmıyorlar. Munder Difflin bir sonraki başlangıçta onları yeniden kontrol eder. Bir anahtarı Ayarlar bölümünde yeniden girmek de işe yarar."
        }
      },
      where: "Bunları Ayarlar bölümünde girin: entegrasyon anahtarlarını Entegrasyonlar altında, ajanlarınızın aldığı anahtarları Anahtarlar ve gizli değerler altında.",
      more: "ve {{n}} tane daha",
      button: "Ayarları aç"
    },
    saved: {
      word: "Kaydedildi.",
      one: "1 anahtar korundu. Ajanlar başladıklarında onu alır.",
      many: "{{n}} anahtar korundu. Ajanlar başladıklarında onları alır."
    },
    running: {
      word: "Yeniden başlatın: {{names}}.",
      one: "{{names}} çalışıyor ve henüz bu anahtarlara sahip değil. Bir ajan anahtarlarını yalnızca başladığında alır, bu yüzden onu kendi satırından yeniden başlatın.",
      many: "{{names}} çalışıyor ve henüz bu anahtarlara sahip değil. Bir ajan anahtarlarını yalnızca başladığında alır, bu yüzden her birini kendi satırından yeniden başlatın.",
      more: "ve {{n}} tane daha",
      close: "Kapat"
    },
    done: "Bitti",
    saving: "Kaydediliyor",
    notSaved: {
      word: "Kaydedilmedi.",
      text: "Yanıtlarınız kaydedilmedi ve hiçbir şey değiştirilmedi. Yeniden deneyin."
    },
    later: {
      both: "{{n}} entegrasyon veya anahtar kapalı.",
      integration: {
        one: "1 entegrasyon kapalı.",
        many: "{{n}} entegrasyon kapalı."
      },
      key: {
        one: "1 anahtar kapalı.",
        many: "{{n}} anahtar kapalı."
      },
      lost: {
        one: "1 anahtarın yeniden girilmesi gerekiyor.",
        many: "{{n}} anahtarın yeniden girilmesi gerekiyor.",
        rest: "Güncelleme bunları aktaramadı."
      },
      unchecked: {
        one: "Kayıtlı 1 anahtar kullanılmıyor.",
        many: "Kayıtlı {{n}} anahtar kullanılmıyor.",
        unknown: "Kayıtlı bazı anahtarlar kullanılmıyor.",
        rest: "Kontrol edilemediler. Bunları burada ya da Entegrasyonlar altında yeniden girin.",
        button: "Göster",
        buttonJoined: "Anahtarları göster"
      },
      rest: "Henüz bunları kontrol etmediniz.",
      button: "Şimdi kontrol et"
    }
  }
};
const projectIde = {
  title: "Bu projedeki ajanlar",
  refresh: "Yeniden oku",
  backToProject: "Projeye dön",
  uncommitted: "Commit edilmemiş dosyalar: {{count}}",
  unmerged: "{{base}} dalında olmayan commit'ler: {{count}}",
  unknown: "Git bu klasörde ne olduğunu söyleyemedi.",
  working: "Çalışıyor",
  idle: "Boşta",
  temp: "Geçici",
  openFiles: "Dosyaları aç",
  showing: "Dosyaları gösteriliyor",
  compare: "Karşılaştır",
  comparing: "Karşılaştırılıyor",
  changedSince: "{{base}} dalından bu yana değişenler",
  nothingSince: "{{base}} dalından bu yana hiçbir şey değişmedi.",
  notCommitted: "commit edilmedi",
  compareLabel: "{{name}}, {{base}} dalından bu yana",
  noBase: "Bu klasörde karşılaştırılacak bir dal yok.",
  noAgents: "Bu projede henüz çalışan ajan yok.",
  noGit: "Bu klasörde git yok, bu yüzden dal ve karşılaştırma da yok.",
  askGit: "{{name}} ajanından git kurmasını iste",
  askedGit: "{{name}} ajanından git kurması istendi.",
  askGitText: "Lütfen {{path}} klasöründe git kurun; böylece orada çalışan ajanların her biri kendi dalına sahip olabilir. İçinde başka hiçbir şeyi değiştirmeyin.",
  worksIn: "{{folder}} içinde çalışıyor",
  wholeFolder: "Klasörün tamamında çalışıyor",
  openBlocked: "Önce buradaki değişiklikleri kaydedin ya da atın, ardından {{name}} öğesini yeniden açın.",
  cloudNotSaved: "Henüz kaydedilmedi",
  cloudSaving: "{{office}} üzerine kaydediliyor",
  cloudSaved: "{{office}} üzerine kaydedildi (saat {{time}})",
  cloudNotSent: "Henüz gönderilmedi",
  cloudToPick_one: "Kaydedilmedi, seçilecek 1 bölüm",
  cloudToPick_other: "Kaydedilmedi, seçilecek {{count}} bölüm",
  cloudAsleep: "{{office}} uykuda. Uyandığında dosyaları yeniden görünür.",
  cloudWake: "Uyandır",
  cloudWaking: "Uyandırılıyor",
  cloudAway: "{{office}} yanıt vermedi (saat {{time}}). Açık olanlar ekranda kalır.",
  cloudTryAgain: "Yeniden dene",
  cloudKept: "Değişiklikleriniz yalnızca bu pencerede tutulur, bu bilgisayarın diskine asla yazılmaz. {{office}} yanıt verdiğinde, iki taraftaki değişiklikler aynı şekilde kontrol edilerek gönderilir.",
  cloudAlso: "Bu dosyayı {{name}} adlı ajan da değiştiriyor.",
  cloudAlsoSomeone: "Bu dosyayı bir ajan da değiştiriyor.",
  cloudPickHelp: "Yalnızca bir tarafın değiştirdiği bölümler olduğu gibi korunur. İkinizin de aynı satırları değiştirdiği yerlerde hangisinin korunacağını seçin. Her bölüm seçilene kadar hiçbir şey kaydedilmez.",
  cloudSameLines_one: "İki taraftan da korunan 1 satır",
  cloudSameLines_other: "İki taraftan da korunan {{count}} satır",
  cloudYours: "Sizin sürümünüz",
  cloudTheirs: "{{name}} sürümü",
  cloudTheirsSomeone: "Ajanın sürümü",
  cloudUseYours: "Sizin sürümünüzü kullan",
  cloudUseTheirs: "{{name}} sürümünü kullan",
  cloudUseTheirsSomeone: "Ajanın sürümünü kullan",
  cloudHeldBig: "Büyük dosyalar siz istemeden getirilmez. Burada açmak dosyayı yalnızca belleğe okur; bu bilgisayara hiçbir şey kaydedilmez.",
  cloudHeldTooBig: "Bu dosya 2 MB'tan büyük, bu yüzden burada açılmaz. Bir kopyası bu bilgisayara kaydedilebilir; önce size sorulur.",
  cloudHeldBinary: "Bu dosya metin değil, bu yüzden burada açılmaz. Bir kopyası bu bilgisayara kaydedilebilir; önce size sorulur.",
  cloudOpenHere: "Burada aç",
  cloudSaveCopy: "Bu bilgisayara bir kopya kaydet",
  cloudNoType: "Tür yok"
};
const nps = {
  question: "Munder Difflin'i bir arkadaşına ya da iş arkadaşına önerme olasılığın nedir?",
  low: "Düşük",
  high: "Çok yüksek",
  close: "Kapat",
  thanks: "Teşekkürler."
};
const usageNotice = {
  title: "Neyi sayıyoruz",
  text: "Ajanlarının kullandığı tokenları ve çökmeler ya da hangi özelliklerin kullanıldığı gibi anonim uygulama olaylarını sayarız. Projelerin, mesajların ve ajanlarının işi asla buna dahil değildir.",
  "continue": "Devam et",
  policy: "Gizlilik Politikası",
  telemetryOff: "Token sayımı kapalı olduğu için durduruldu. ~/.claude/settings.json dosyasındaki env bloğundan ve onu başlatan komuttan CLAUDE_CODE_ENABLE_TELEMETRY ve tüm OTEL_ ayarlarını kaldır, sonra yeniden başlat. Claude Code ayarlarını kuruluşun yönetiyorsa yöneticine sor.",
  engineNotCounted: "Ücretsiz planda bu motor henüz başlayamaz, çünkü uygulama tokenlarını sayamıyor. Claude, Codex, Antigravity, Grok, Qwen ve Crush çalışır; Pro veya Max tüm motorların kilidini açar."
};
const whatsNewDrop = {
  kicker: "Yenilikler",
  close: "Kapat",
  done: "Anladım",
  star: {
    text: "GitHub'da vereceğin tek bir yıldız günümü güzelleştirir :)",
    button: "GitHub'da yıldız ver"
  },
  v058: {
    title: "Ofisin artık <m>bulutta</m>.",
    lead: "{{version}} sürümünde önemli olan altı şey.",
    cloud: {
      title: "Cloud Office",
      tag: "Max ve Teams",
      body: "Ofisin buluttaki kendi makinesinde. Bilgisayarın kapalıyken de ajanları çalışmaya devam eder."
    },
    themes: {
      title: "Altı yeni simülasyon",
      body: "Ajanların bu dünyalarda yaşar ve çalışır. Simülasyon bölümünden birini seç."
    },
    custom: {
      title: "Kendi simülasyonların",
      body: "Bir ajana kendininkini yaptır. Dünyayı tek bir mesajla anlat, sonra Simülasyon bölümünden seç."
    },
    integrations: {
      title: "Entegrasyonlar",
      body: "Ajanların 10 binden fazla araç, API ve MCP kullanabilir; Gmail, Google Takvim ve Drive gibi. Şifrelerini asla görmezler."
    },
    languages: {
      title: "On bir dil",
      body: "Ayarlar, Genel'den değiştir."
    },
    pro: {
      title: "Pro, ayda 200 milyon tokena kadar ücretsiz",
      body: "Free, Pro, Max ve Teams. Ayarlar, Faturalandırma'da karşılaştır."
    }
  }
};
const tr = {
  common,
  commandBar,
  blockedBanner,
  costHud,
  badge,
  agentControl,
  agentCard,
  askMe,
  agentMenu,
  agentRow,
  agentStrip,
  sidebar,
  toolWaterfall,
  agentDetail,
  settingsHero,
  rail,
  org,
  officeTheme,
  settings,
  commandCenter,
  addAgent,
  onboarding,
  office,
  stationFloor,
  error,
  recovery,
  looks,
  projectTheme,
  integrity,
  graphics,
  codexLayer,
  history,
  where,
  setupPanel,
  aiEngines,
  devicePicker,
  realtimeToggle,
  updatesSection,
  triggersTab,
  contextSection,
  schedulesSection,
  webhooksSection,
  triggersUi,
  triggerHistory,
  fileTree,
  fileEditor,
  gitTab,
  fullscreenTerminal,
  memoryPanel,
  threads,
  skillsTab,
  workersTab,
  memoryGraph,
  integrations,
  kanban,
  queueComposer,
  idePanel,
  gitPanes,
  imagePreview,
  team,
  firstRun,
  mode,
  pro,
  avatars,
  teamWindow,
  ide,
  responseStyle,
  newFloor,
  integrationActivity,
  quitWarning,
  paywall,
  skillInstall,
  terminal,
  keys,
  projectIde,
  nps,
  usageNotice,
  whatsNewDrop
};
export default tr;
