// All state transitions belong to Office. Open history only on request.
const changes = {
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
        task.pendingHandoff, task.pendingReport, task.approvedAt, task.humanQA?.length, task.waitingForFiles, version]);

    async function retry() {
      setBusy(true);
      try {
        const result = await window.cth.hiveRetryHandoff(id, data.recovery.receipt);
        if (result?.ok) reload();
        else setError(true);
      } catch {
        setError(true);
      } finally {
        setBusy(false);
      }
    }
    if (task.officeId) return null;
    return h(reactExports.Fragment, null,
      h(TaskDeliveryTiming, { task }),
      task.handoffRecovery?.attempts >= 3 && h(Muted, null, label("Delivery needs review", "Teslimat incelenmeli")),
      task.waitingForFiles && h(Muted, null, label("Waiting for files from ", "Dosyaları beklenen görev ") + task.waitingForFiles),
      h("details", { "data-task-history": "", onToggle: e => setOpen(e.currentTarget.open), style: { fontSize: 13 } },
        h("summary", { style: { cursor: "pointer", fontWeight: 600 } }, label("Task history", "Görev geçmişi")),
        open && h("div", { style: { marginTop: 10, display: "grid", gap: 8, overflowWrap: "anywhere" } },
          error && h("span", { role: "alert" }, label("Could not update history. Refresh and check the current task.", "Geçmiş güncellenemedi. Yenileyip görevi kontrol edin.")),
          !data && !error && h(Muted, null, label("Loading…", "Yükleniyor…")),
          data?.events.length === 0 && h(Muted, null, label("No recorded changes yet.", "Henüz kayıtlı değişiklik yok.")),
          data?.events.map((event, i) => h("div", { key: i, "data-task-event": "" },
            h("div", null, eventLabel(event, i18n.language)),
            h(Muted, null, [new Date(event.at).toLocaleString(i18n.language), deliveryEvidence(event, data.delivery)].filter(Boolean).join(" · ")))),
          data?.recovery?.receipt && h(Btn, { size: "sm", onClick: retry, disabled: busy || error },
            label("Retry delivery", "Teslimatı yeniden dene")),
          (data || error) && h(Btn, { size: "sm", kind: "ghost", disabled: busy, onClick: reload }, label("Refresh", "Yenile"))
        )
      )
    );
  };
}
