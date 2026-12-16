// All state transitions belong to Office. Open history only on request.
const changes = {
  preference: ["Project preference updated", "Proje tercihi güncellendi"],
  created: ["Created", "Oluşturuldu"], assigned: ["Assigned", "Atandı"],
  ownerChanged: ["Owner changed", "Sorumlu değişti"], waiting: ["Waiting for dependencies", "Bağımlılıklar bekleniyor"],
  stopped: ["Stopped", "Durduruldu"], resumed: ["Resumed", "Devam ediyor"],
  question: ["Question opened", "Soru açıldı"], resolved: ["Question resolved", "Soru çözüldü"],
  approved: ["Approved", "Onaylandı"], retry: ["Retry scheduled", "Tekrar denenecek"],
  escalated: ["Delivery needs review", "Teslimat incelenmeli"], inbox: ["Saved to inbox", "Gelen kutusuna kaydedildi"],
  reported: ["Saved to God’s inbox", "Rapor God’a gönderildi"], integrated: ["Integrated", "Birleştirildi"],
  verified: ["Files verified", "Dosyalar doğrulandı"], waived: ["Verification waived", "Doğrulama atlandı"],
  completed: ["Completed", "Tamamlandı"], status: ["Status changed", "Durum değişti"],
  missingFiles: ["Missing prerequisite files", "Ön koşul dosyaları eksik"]
};

export function eventLabel(event, language) {
  const tr = language?.startsWith("tr") ? 1 : 0;
  const labels = event.changes.map(key => changes[key]?.[tr]).filter(Boolean);
  return [...labels, event.owner].filter(Boolean).join(" · ");
}

export function deliveryEvidence(event, delivery) {
  const key = event.changes.includes("reported") ? event.report : event.changes.includes("inbox") ? event.receipt : null;
  const row = key && delivery?.[key];
  return row?.ownership || row?.state || "";
}

export function outcomeLabel(row, language) {
  const tr = language?.startsWith("tr");
  return [
    ["completed", "completed", "tamamlandı"], ["approvedMatches", "matching approvals", "benzer onay"],
    ["failed", "failed", "başarısız"], ["blocked", "blocked", "beklemede"],
    ["waived", "waived", "doğrulama atlandı"], ["prefer", "preferred", "tercih"],
    ["avoid", "avoid", "kaçın"]
  ].filter(([key]) => row[key] > 0).map(([key, en, turkish]) =>
    [row[key], tr ? turkish : en].join(" ")).join(" · ");
}

// Report the recorded assessment, never re-rank past assignments against today's roster.
const staffingLabels = {
  resident: ["Resident in this project", "Projedeki yerleşik görevli"],
  transfer: ["Resident transferred after idle check", "Boşta olduğu doğrulanan görevli aktarıldı"],
  operator: ["Direct operator assignment", "Operatör doğrudan atadı"],
  override: ["Orchestrator override", "Koordinatör kararı"],
  deferred: ["Assigned subject to dependencies", "Ön koşullara bağlı atama"],
  no_available_resident: ["Temp required · no available match", "Uygun yerleşik görevli yok"],
  replacement: ["Replacement for interrupted temp", "Kesintiye uğrayan geçici görevlinin yerine"],
  shortcut: ["Configured temp shortcut", "Tanımlı geçici görev kısayolu"],
  parallel: ["Temp for parallel work", "Paralel çalışma için geçici görevli"],
  isolation: ["Temp for isolated work", "Ayrı çalışma alanı için geçici görevli"],
  independent_review: ["Independent review", "Bağımsız inceleme"],
  skill_gap: ["Additional expertise needed", "Ek uzmanlık gerekiyor"],
  specialty: ["Specialty", "Uzmanlık"], experience: ["Experience", "Deneyim"],
  continuity: ["Continuity", "Devamlılık"], preference: ["Operator preference", "Operatör tercihi"],
  transferable: ["Available to transfer", "Aktarılabilir"], ready: ["Available in project", "Projede uygun"],
  capability: ["Missing capability", "Yetkinlik eksik"], mcp: ["Missing required MCP", "Gerekli MCP eksik"],
  busy_or_held: ["Busy or on hold", "Meşgul veya beklemede"],
  different_project: ["Project move unavailable", "Proje değiştirilemiyor"]
};

export function staffingSummary(event, language) {
  const data = event.staffing;
  const tr = language?.startsWith("tr");
  const name = key => Object.hasOwn(staffingLabels, key) ? staffingLabels[key][tr ? 1 : 0] : null;
  if (!data || !name(data.reason)) return null;
  const title = [name(data.reason), name(data.basis)].filter(Boolean).join(" · ");
  const rows = Object.entries(data.residents ?? {}).filter(([id, status]) => id !== event.owner && name(status))
    .map(([id, status]) => id + " · " + name(status));
  if (data.omitted > 0) rows.push(data.omitted + (tr ? " kişi daha" : " more residents"));
  return { title, rows };
}

export function createTaskActivity({ reactExports, jsxRuntimeExports, useTranslation, Section, Muted, Btn }) {
  const { createElement: h, useState, useEffect } = reactExports;
  function TaskDeliveryTiming({ task }) {
    const { t: t2 } = useTranslation();
    const { id, assignee, status } = task;
    const [sample, setSample] = reactExports.useState(null);
    reactExports.useEffect(() => {
      if (!assignee || !["doing", "done"].includes(status) || !window.cth.hiveDeliveryTimings) return;
      let active = true;
      let busy = false;
      const refresh = async () => {
        if (busy || document.hidden) return;
        busy = true;
        const rows = await window.cth.hiveDeliveryTimings(assignee).catch(() => null);
        busy = false;
        if (!active || !Array.isArray(rows)) return;
        const timing = rows.find((row) => row.taskId === id) ?? null;
        setSample(timing);
        if (timing?.provider?.firstTokenAt != null || timing?.provider?.firstTextAt != null || timing?.state === "delivered" && timing.submittedAt == null) {
          window.clearInterval(timer);
        }
      };
      const timer = status === "doing" ? window.setInterval(refresh, 5000) : void 0;
      void refresh();
      return () => {
        active = false;
        window.clearInterval(timer);
      };
    }, [id, assignee, status]);
    if (!["doing", "done"].includes(status) || sample?.taskId !== id || sample.agentId !== assignee) return null;
    let label;
    if (sample.provider?.firstTokenAt != null) {
      const seconds = (Math.max(0, sample.provider.firstTokenAt - sample.createdAt) / 1000).toFixed(1);
      label = t2("pro.sheet.firstTokenAfter", { defaultValue: "First model token after {{seconds}} s", seconds });
    } else if (sample.provider?.firstTextAt != null) {
      const seconds = (Math.max(0, sample.provider.firstTextAt - sample.createdAt) / 1000).toFixed(1);
      label = t2("pro.sheet.firstVisibleReplyAfter", { defaultValue: "First visible reply after {{seconds}} s", seconds });
    } else if (status === "done") {
      return null;
    } else if (sample.provider?.modelStartedAt != null) {
      label = t2("pro.sheet.waitingFirstToken", "Model started. Waiting for its first token.");
    } else if (sample.provider?.consumedAt != null) {
      label = t2("pro.sheet.providerConsumed", "The provider picked up the assignment.");
    } else if (sample.admittedAt != null) {
      label = t2("pro.sheet.providerQueued", "Accepted by the provider. Waiting for pickup.");
    } else if (sample.provider?.readyAt != null) {
      label = t2("pro.sheet.waitingProviderPickup", "Waiting for the provider to pick up the assignment.");
    } else if (sample.state === "queued" || sample.state === "delivering") {
      label = t2("pro.sheet.officeQueued", "Waiting for Office delivery.");
    }
    if (!label) return null;
    const { model, effort } = sample.provider ?? {};
    const selection = model && effort ? t2("pro.sheet.deliveryModelEffort", {
      defaultValue: "{{model}} · Effort {{effort}}", model, effort
    }) : model;
    return jsxRuntimeExports.jsx(Section, { title: t2("pro.sheet.delivery", "Delivery"), children: [
      jsxRuntimeExports.jsx(Muted, { children: label }, "timing"),
      selection && jsxRuntimeExports.jsx(Muted, { children: selection }, "model")
    ] });
  }

  return function TaskActivity({ task }) {
    const { i18n } = useTranslation();
    const label = (en, tr) => i18n.language?.startsWith("tr") ? tr : en;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState(false);
    const [busy, setBusy] = useState(false);
    const [version, reload] = reactExports.useReducer(n => n + 1, 0);
    const id = task.id;
    useEffect(() => {
      if (!open || !id || task.officeId) return;
      let active = true;
      setData(null);
      setError(false);
      window.cth.hiveTaskTimeline(id).then(value => {
        if (!active) return;
        if (Array.isArray(value?.events)) setData(value);
        else setError(true);
      }).catch(() => { if (active) setError(true); });
      return () => { active = false; };
    }, [open, id, task.officeId, task.status, task.assignmentReceipt, task.handoffRecovery?.attempts,
        task.pendingHandoff, task.pendingReport, task.approvedAt, task.projectPreference, task.completedAt, task.humanQA?.length, task.waitingForFiles, version]);

    async function change(action) {
      setBusy(true);
      try {
        const result = await action();
        if (result?.ok) reload();
        else setError(true);
      } catch {
        setError(true);
      } finally {
        setBusy(false);
      }
    }
    if (task.officeId) return null;
    const feedback = data?.feedback;
    const outcomes = Object.entries(data?.projectOutcomes ?? {});
    const staffing = event => {
      const summary = staffingSummary(event, i18n.language);
      if (!summary) return null;
      return h("div", { "data-staffing": "" },
        h(Muted, null, summary.title),
        summary.rows.length > 0 && h("details", null,
          h("summary", { style: {cursor:"pointer"} }, label("Other residents considered", "Değerlendirilen diğer görevliler")),
          summary.rows.map(row => h(Muted, {key:row}, row))));
    };
    const preferences = [
      ["prefer", label("Prefer", "Tercih et")],
      ["avoid", label("Avoid", "Kaçın")],
      [null, label("Clear preference", "Tercihi temizle")]
    ];
    return h(reactExports.Fragment, null,
      h(TaskDeliveryTiming, { task }),
      task.handoffRecovery?.attempts >= 3 && h(Muted, null, label("Delivery needs review", "Teslimat incelenmeli")),
      task.waitingForFiles && h(Muted, null, label("Waiting for files from ", "Dosyaları beklenen görev ") + task.waitingForFiles),
      h("details", { "data-task-history": "", onToggle: e => setOpen(e.currentTarget.open), style: { fontSize: 13 } },
        h("summary", { style: { cursor: "pointer", fontWeight: 600 } }, label("Task history", "Görev geçmişi")),
        open && h("div", { style: { marginTop: 10, display: "grid", gap: 8, overflowWrap: "anywhere" } },
          error && h("span", { role: "alert" }, label("Could not update history. Refresh and check the current task.", "Geçmiş güncellenemedi. Yenileyip görevi kontrol edin.")),
          !data && !error && h(Muted, null, label("Loading…", "Yükleniyor…")),
          feedback && h("div", { "data-project-preference": "" },
            h("strong", null, label("Similar work in this project", "Bu projedeki benzer işler")),
            h(Muted, null, label("Your choice guides future assignments for ", "Tercihiniz bu görevlinin gelecek atamalarına yön verir · ") + task.assignee),
            h("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 } },
              preferences.map(([preference, text]) => (preference || feedback.previous) && h(Btn, {
                key: preference ?? "clear", size: "sm",
                kind: preference === feedback.previous ? "primary" : "secondary",
                disabled: busy || error || preference === feedback.previous,
                onClick: () => change(() => window.cth.hiveProjectPreference(id, { ...feedback, preference }))
              }, text)))),
          outcomes.length > 0 && h("details", { "data-project-outcomes": "" },
            h("summary", { style: { cursor: "pointer" } }, label("Other work in this project", "Bu projedeki diğer işler")),
            h(Muted, null, label("Matching approvals require verified files and sign-off for the same skills.", "Benzer onaylar aynı beceriler için doğrulanmış dosyalar ve onay gerektirir.")),
            outcomes.map(([owner, row]) => h("div", { key: owner, style: { marginTop: 6 } },
              h("strong", null, owner), h(Muted, null, outcomeLabel(row, i18n.language))))),
          data?.events.length === 0 && h(Muted, null, label("No recorded changes yet.", "Henüz kayıtlı değişiklik yok.")),
          data?.events.map((event, i) => h("div", { key: i, "data-task-event": "" },
            h("div", null, eventLabel(event, i18n.language)),
            staffing(event),
            h(Muted, null, [new Date(event.at).toLocaleString(i18n.language), deliveryEvidence(event, data.delivery)].filter(Boolean).join(" · ")))),
          data?.recovery?.receipt && h(Btn, { size: "sm", onClick: () => change(() => window.cth.hiveRetryHandoff(id, data.recovery.receipt)), disabled: busy || error },
            label("Retry delivery", "Teslimatı yeniden dene")),
          (data || error) && h(Btn, { size: "sm", kind: "ghost", disabled: busy, onClick: reload }, label("Refresh", "Yenile"))
        )
      )
    );
  };
}
