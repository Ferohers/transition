/**
 * Typed HTTP client for Munder Difflin's Rust backend (`/api/v1/*`).
 * New React/TS screens call this directly instead of adding shims to `window.cth`.
 */

export interface ManagedWorkspace {
  name: string;
  path: string;
  owner: string | null;
  inUse: boolean;
}

export interface ManagedWorkspacesResponse {
  ok: boolean;
  root?: string;
  brandkit?: string;
  workspaces?: ManagedWorkspace[];
  trashCount?: number;
  error?: string;
}

export interface CleanupResponse {
  ok: boolean;
  archived?: string[];
  skipped?: string[];
  trashCount?: number;
  error?: string;
}

export interface PurgeTrashResponse {
  ok: boolean;
  purged?: number;
  error?: string;
}

export interface Blocker {
  id: string;
  kind: 'human-question' | 'tool-approval' | 'provider-sign-in' | 'quota' | 'breaker' | 'agent-down';
  agentId: string | null;
  taskId: string | null;
  title: string;
  detail: string;
  sinceMs: number | null;
  resumesWhen: string;
  isNew?: boolean;
  resolve: {
    type: 'task' | 'approval' | 'agent' | 'sign-in' | 'advance';
    taskId?: string;
    agentId?: string;
    approvalId?: string;
    provider?: string;
  };
}

export interface BlockersResponse {
  ok: boolean;
  checkedAt?: number;
  count?: number;
  independentWorking?: number;
  blockers?: Blocker[];
  error?: string;
}

export interface AskMeWebhookStatus {
  lastSentAt?: number;
  lastStatus?: number;
  lastErrorAt?: number;
  lastError?: string | null;
}

export interface AskMeFeedResponse {
  ok: boolean;
  enabled?: boolean;
  hasToken?: boolean;
  feedPath?: string;
  origin?: string | null;
  token?: string | null;
  error?: string;
}

export interface AskMeWebhookResponse {
  ok: boolean;
  enabled?: boolean;
  url?: string;
  hasSecret?: boolean;
  status?: AskMeWebhookStatus;
  error?: string;
}

export interface SaveAskMeWebhookInput {
  enabled: boolean;
  url: string;
  secret?: string;
  clearSecret?: boolean;
}

export interface TestAskMeWebhookResponse {
  ok: boolean;
  status?: number;
  error?: string;
}

export type FlowHealthLevel = 'green' | 'yellow' | 'red';

export interface FlowNodeHealth {
  id: string;
  label: string;
  level: FlowHealthLevel;
  reason?: string;
  metrics?: Record<string, unknown>;
}

export interface FlowHop {
  stage: string;
  status: string;
  startedAtMs?: number;
  durationMs?: number;
  detail?: string;
}

export interface FlowTrace {
  traceId: string;
  subject: string;
  agentId?: string;
  taskId?: string;
  createdAtMs?: number;
  updatedAtMs?: number;
  hops: FlowHop[];
}

export interface AgentFlowState {
  agentId: string;
  fsm: string;
  provider?: string;
  quotaReason?: string;
  breakerReason?: string;
  crashReason?: string;
  signInReason?: string;
  updatedAtMs?: number;
}

export interface PolicyActionRecord {
  atMs?: number;
  agentId?: string;
  kind?: string;
  detail?: string;
}

export interface FlowHealthSnapshot {
  generatedAtMs?: number;
  overall: FlowHealthLevel;
  nodes: FlowNodeHealth[];
  traces: FlowTrace[];
  agents: AgentFlowState[];
  policyActions?: PolicyActionRecord[];
}

export interface SimpleOkResponse {
  ok: boolean;
  error?: string;
}

export interface UsageLimitWindow {
  name?: string;
  usedPercent: number;
  resetsAt?: string;
}

export interface UsageLimitEngine {
  engine: string;
  name?: string;
  failed?: boolean;
  windows?: UsageLimitWindow[];
}

export interface UsageLimitsResponse {
  engines?: UsageLimitEngine[];
}

export interface HumanQaEntry {
  q: string;
  a?: string;
  from?: string;
  ts?: number;
  dismissedAt?: string;
}

export interface HiveTask {
  id: string;
  title?: string;
  status?: string;
  assignee?: string;
  humanQA?: HumanQaEntry[];
}

export interface HiveTasksResponse {
  tasks?: HiveTask[];
}

export type ApprovalDecision = 'once' | 'reject';

export type OfficeProvider = 'opencode' | 'antigravity';

export interface ScheduledMission {
  id: string;
  label?: string;
  enabled: boolean;
  intervalMinutes?: number;
  intervalMs?: number;
  to?: string;
  kind?: string;
  body?: string;
  autoCompact?: boolean;
  lastFiredAt?: number;
}

export interface HarnessConfig {
  harnessHome?: string;
  officeTheme?: string;
  autoMode?: boolean;
  notifications?: boolean;
  registeredRepos?: string[];
  missions?: ScheduledMission[];
  [key: string]: unknown;
}

export interface AddTaskInput {
  title: string;
  assignee?: string;
  status?: string;
  body?: string;
}

export interface SpawnAgentInput {
  id: string;
  cwd: string;
  provider: OfficeProvider;
  command: string;
  args: string[];
  cols?: number;
  rows?: number;
  isolate?: boolean;
  hive: {
    id: string;
    name: string;
    provider: OfficeProvider;
    cwd: string;
    role?: string;
    model?: string | null;
  };
}

export interface SpawnAgentResponse {
  ok: boolean;
  cwd?: string;
  error?: string;
  cliMissing?: boolean;
}

export interface RosterAgent {
  id: string;
  name: string;
  provider?: string;
  model?: string;
  cwd?: string;
  description?: string;
  isGod?: boolean;
  status?: string;
}

export interface RosterSnapshot {
  agents?: RosterAgent[];
  archived?: RosterAgent[];
}

export interface WebhookSummary {
  id: string;
  name?: string;
  enabled?: boolean;
  mode?: string;
  target?: string;
}

export interface IntegrationRecord {
  id: string;
  name?: string;
  enabled?: boolean;
  authType?: string;
  hasSecret?: boolean;
}

export interface ProviderInfo {
  id: string;
  label?: string;
  displayName?: string;
  binary?: string;
  installed?: boolean;
  detectedVersion?: {
    major?: number;
    minor?: number;
    patch?: number;
    raw?: string;
  };
  version?: string | null;
  command?: string;
}

export interface ProvidersResponse {
  capabilities?: ProviderInfo[];
  providers?: ProviderInfo[];
}

export interface AntigravitySignInStartResponse {
  id?: string;
  phase?: string;
  error?: string;
}

export interface AntigravitySignInStatus {
  phase: string;
  approvalUrl?: string | null;
}

export interface HiveMessage {
  id?: string;
  from?: string;
  to?: string;
  act?: string;
  subject?: string;
  body?: string;
  ts?: number;
}

export interface HiveBoardResponse {
  content?: string;
  text?: string;
}

export interface AgentMemoryResponse {
  content?: string;
  memory?: string;
}

export interface BackupStatusResponse {
  ok?: boolean;
  dir?: string;
  backups?: { name: string; createdAt?: string; size?: number }[];
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    cache: 'no-store',
    ...init,
    headers: {
      ...(init?.body ? { 'content-type': 'application/json' } : {}),
      ...(init?.headers ?? {}),
    },
  });
  return (await res.json()) as T;
}

export const mdApi = {
  listManagedWorkspaces: () =>
    fetchJson<ManagedWorkspacesResponse>('/api/v1/workspaces/managed'),

  cleanupManagedWorkspaces: (names?: string[]) =>
    fetchJson<CleanupResponse>('/api/v1/workspaces/managed/cleanup', {
      method: 'POST',
      body: JSON.stringify(names ? { names } : {}),
    }),

  purgeWorkspaceTrash: () =>
    fetchJson<PurgeTrashResponse>('/api/v1/workspaces/managed/purge-trash', {
      method: 'POST',
    }),

  getBlockers: (markSeen = false) =>
    fetchJson<BlockersResponse>(
      `/api/v1/diagnostics/blockers${markSeen ? '?markSeen=true' : ''}`,
    ),

  getAskMeFeedSettings: () =>
    fetchJson<AskMeFeedResponse>('/api/v1/diagnostics/ask-me-feed'),

  saveAskMeFeedSettings: (input: { enabled: boolean; regenerate?: boolean }) =>
    fetchJson<AskMeFeedResponse>('/api/v1/diagnostics/ask-me-feed', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  getAskMeWebhook: () =>
    fetchJson<AskMeWebhookResponse>('/api/v1/diagnostics/ask-me-webhook'),

  saveAskMeWebhook: (input: SaveAskMeWebhookInput) =>
    fetchJson<AskMeWebhookResponse>('/api/v1/diagnostics/ask-me-webhook', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  testAskMeWebhook: () =>
    fetchJson<TestAskMeWebhookResponse>('/api/v1/diagnostics/ask-me-webhook/test', {
      method: 'POST',
    }),

  getFlowDiagnostics: () =>
    fetchJson<FlowHealthSnapshot>('/api/v1/diagnostics/flow'),

  pruneLogs: () =>
    fetchJson<SimpleOkResponse>('/api/v1/diagnostics/prune-logs', {
      method: 'POST',
    }),

  recoverAgent: (agentId: string) =>
    fetchJson<SimpleOkResponse>(`/api/v1/agents/${encodeURIComponent(agentId)}/recover`, {
      method: 'POST',
    }),

  getUsageLimits: () =>
    fetchJson<UsageLimitsResponse>('/api/v1/usage/limits'),

  getTasks: () =>
    fetchJson<HiveTasksResponse>('/api/v1/hive/tasks'),

  patchTask: (taskId: string, patch: Partial<HiveTask>) =>
    fetchJson<SimpleOkResponse>(`/api/v1/hive/tasks/${encodeURIComponent(taskId)}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    }),

  decideToolApproval: (agentId: string, approvalId: string, decision: ApprovalDecision) =>
    fetchJson<SimpleOkResponse>(
      `/api/v1/control/${encodeURIComponent(agentId)}/approvals/${encodeURIComponent(approvalId)}`,
      {
        method: 'POST',
        body: JSON.stringify({ decision }),
      },
    ),

  addTask: (input: AddTaskInput) =>
    fetchJson<SimpleOkResponse & { task?: HiveTask }>('/api/v1/hive/tasks', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  deleteTask: (taskId: string) =>
    fetchJson<SimpleOkResponse>(`/api/v1/hive/tasks/${encodeURIComponent(taskId)}`, {
      method: 'DELETE',
    }),

  getConfig: () =>
    fetchJson<HarnessConfig>('/api/v1/config'),

  updateConfig: (patch: Partial<HarnessConfig>) =>
    fetchJson<HarnessConfig>('/api/v1/config', {
      method: 'PATCH',
      body: JSON.stringify(patch),
    }),

  spawnAgent: (input: SpawnAgentInput) =>
    fetchJson<SpawnAgentResponse>('/api/v1/pty/spawn', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  getRoster: () =>
    fetchJson<RosterSnapshot>('/api/v1/roster'),

  sendAgentMessage: (agentId: string, text: string) =>
    fetchJson<SimpleOkResponse>(`/api/v1/agents/${encodeURIComponent(agentId)}/messages`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    }),

  getPtyScreen: (ptyId: string) =>
    fetchJson<{ screen?: string } | string>(`/api/v1/pty/${encodeURIComponent(ptyId)}/sleep-screen`),

  killPty: (ptyId: string) =>
    fetchJson<SimpleOkResponse>('/api/v1/pty/kill', {
      method: 'POST',
      body: JSON.stringify({ id: ptyId }),
    }),

  listWebhooks: () =>
    fetchJson<{ running?: boolean; url?: string; endpoints?: WebhookSummary[]; webhooks?: WebhookSummary[] }>(
      '/api/v1/webhooks/status',
    ),

  listIntegrations: () =>
    fetchJson<IntegrationRecord[] | { integrations?: IntegrationRecord[] }>('/api/v1/integrations'),

  getProviders: () =>
    fetchJson<ProvidersResponse>('/api/v1/providers'),

  startAntigravitySignIn: () =>
    fetchJson<AntigravitySignInStartResponse>('/api/v1/sign-in/antigravity', {
      method: 'POST',
    }),

  getAntigravitySignInStatus: (id: string) =>
    fetchJson<AntigravitySignInStatus>(`/api/v1/sign-in/antigravity/${encodeURIComponent(id)}`),

  submitAntigravitySignInCode: (id: string, code: string) =>
    fetchJson<AntigravitySignInStatus>(`/api/v1/sign-in/antigravity/${encodeURIComponent(id)}`, {
      method: 'POST',
      body: JSON.stringify({ code }),
    }),

  cancelAntigravitySignIn: (id: string) =>
    fetchJson<AntigravitySignInStatus>(`/api/v1/sign-in/antigravity/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  getHiveMessages: () =>
    fetchJson<HiveMessage[] | { messages?: HiveMessage[] }>('/api/v1/hive/messages'),

  getHiveBoard: () =>
    fetchJson<HiveBoardResponse | string>('/api/v1/hive/board'),

  getAgentMemory: (agentId: string) =>
    fetchJson<AgentMemoryResponse | string>(`/api/v1/memory/${encodeURIComponent(agentId)}`),

  getBackupStatus: () =>
    fetchJson<BackupStatusResponse>('/api/v1/backups/status'),

  createBackup: () =>
    fetchJson<SimpleOkResponse & { name?: string }>('/api/v1/backups/create', {
      method: 'POST',
      body: JSON.stringify({}),
    }),
};
