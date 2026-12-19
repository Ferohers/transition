// The part of the browser bridge used by checked source modules.
// Keep method names and arguments aligned with cth-web.js.
interface Window {
  __mdAdvanceStore?: ReturnType<typeof import('../src/diagnostics-store.js').createDiagnosticsStore>;
  __mdAdvanceStoreStarted?: boolean;
  webkitAudioContext?: typeof AudioContext;
  cth: OfficeBridge;
}

interface OfficeBridge {
  voiceNotes(): Promise<{ ok: boolean; notes: VoiceNote[] } | null>;
  changeVoiceNote(id: string, method: 'PATCH' | 'DELETE', change: { revision: number; text?: string; archived?: boolean }): Promise<{ ok: boolean; error?: string } | null>;
  onHiveMemoryChanged(listener: (event: {source?: string}) => void): () => void;
  isWeb: boolean;
  getConfig(): Promise<Record<string, unknown>>;
  updateConfig(patch: Record<string, unknown>): Promise<Record<string, unknown>>;
  getRoster(): Promise<{ agents: { id: string; archived?: boolean; isGod?: boolean }[] } | null>;
  onFlowHealth(listener: (snapshot: unknown) => void): () => void;
  onOfficeResync(listener: () => void): () => void;

  checkResidentAddition(input: { name: string; agentFile?: string }): Promise<{
    ok: boolean;
    matches?: { id: string; name: string; model?: string }[];
  }>;
  hiveDeliveryTimings(agentId: string): Promise<{
    taskId: string;
    agentId: string;
    state: string;
    createdAt: number;
    submittedAt?: number;
    provider?: { firstTokenAt?: number; firstTextAt?: number };
  }[]>;
  hiveTaskTimeline(id: string): Promise<{ events: unknown[] }>;
  hiveProjectPreference(id: string, feedback: Record<string, unknown>): Promise<unknown>;
  hiveRetryHandoff(id: string, receipt: string): Promise<unknown>;

  browserStreamWsUrl(): string;
  browserInstall(): Promise<{ state: string; message?: string }>;
  browserManageStatus(): Promise<OfficeResult>;
  browserManageResize(width: number, height: number): Promise<OfficeResult>;
  browserManageOpen(url?: string, mode?: 'live'): Promise<OfficeResult>;
  browserManageNavigate(action: string, url?: string): Promise<OfficeResult>;
  browserManageClose(): Promise<OfficeResult>;
  browserManageImport(payload: string, defaultDomain?: string): Promise<OfficeResult>;
  browserManageClear(scope: string, domain?: string): Promise<OfficeResult>;

  roleProfile(id: string, provider: string, check?: boolean): Promise<RoleProfile>;
  updateRoleProfile(id: string, change: { provider: string; changes: unknown[] }): Promise<RoleProfile>;
  agentTemplateRead(id: string): Promise<OfficeResult & { file?: AgentTemplate }>;
  agentTemplateSave(input: { name: string; file: AgentTemplate; createOnly?: boolean }): Promise<OfficeResult>;

  getContextTrigger(): Promise<Partial<ContextTrigger>>;
  setContextTrigger(config: ContextTrigger): Promise<unknown>;
  listWebhooks(): Promise<unknown[]>;
  saveWebhooks(list: unknown[]): Promise<unknown[]>;
  deleteWebhook(id: string): Promise<unknown[]>;
  webhooksStatus(): Promise<{ running: boolean; endpoints: unknown[] }>;
  generateWebhookSecret(): Promise<string | null>;

  brandKitList(): Promise<OfficeResult>;
  brandKitUpload(root: string, path: string, file: File): Promise<OfficeResult>;
  brandKitDelete(root: string, path: string): Promise<OfficeResult>;
}

interface OfficeResult {
  ok: boolean;
  error?: string;
  message?: string;
}

interface RoleProfile extends OfficeResult {
  file?: AgentTemplate;
  overrides?: Record<string, unknown>;
  openCodeSignInEvidence?: string[];
}

interface AgentTemplate {
  skills?: { catalog?: string[] };
  mcpServers?: { catalog?: string[] };
  configs?: { connections?: string[] };
}

interface ContextTrigger {
  compact: Record<string, unknown>;
  clear: Record<string, unknown>;
  switchClear: Record<string, unknown>;
}

declare module '*/cth-web.js' {
  export const officeReady: Promise<boolean>;
}

interface VoiceNote {
  id: string;
  revision: number;
  scope: 'office' | 'project' | 'agent';
  target: string | null;
  category: 'preference' | 'decision' | 'fact' | 'lesson';
  text: string;
  topic: string;
  createdAt: number;
  updatedAt: number;
  archived: boolean;
  previous: { text: string; supersededAt: number }[];
}
