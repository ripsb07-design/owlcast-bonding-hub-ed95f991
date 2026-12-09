import { demoRequest, startDemoSession, type DemoRole } from "./demo-backend";

const SESSION_KEY = "owlcast_session_user";
const LEGACY_TOKEN_KEY = "owlcast_auth_token";
const LEGACY_USER_KEY = "owlcast_auth_user";

export function getSessionUser(): any | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSessionUser(user: any) {
  try {
    if (user && typeof user === "object") localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function clearSessionUser() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function clearLegacyAuth() {
  try {
    localStorage.removeItem(LEGACY_TOKEN_KEY);
    localStorage.removeItem(LEGACY_USER_KEY);
  } catch {
    /* storage unavailable */
  }
}

/** Starts a sample-data session (no Discord involved) and returns the signed-in user. */
export function startDemo(role: DemoRole) {
  const user = startDemoSession(role);
  setSessionUser(user);
  return user;
}

const call = (path: string, init: { method?: string; body?: unknown } = {}) => demoRequest(path, init);
const json = (v: unknown) => JSON.stringify(v);

/**
 * Same surface as the original panel's API client. Calls are answered by the in-browser demo
 * backend; point `call` at a real server to connect live data.
 */
export const api = {
  login: (_body: unknown) =>
    Promise.reject(Object.assign(new Error("Password sign-in isn't connected in this copy."), { status: 401 })),
  securityConfig: () => call("/api/auth/security-config"),
  csrfToken: () => call("/api/auth/csrf").then((r) => r.csrfToken as string),
  getMe: () => call("/api/auth/me"),
  refreshSession: () => call("/api/auth/refresh", { method: "POST" }),
  logout: () => call("/api/auth/logout", { method: "POST" }),
  updatePreferences: (b: unknown) => call("/api/auth/preferences", { method: "PATCH", body: json(b) }),
  claimReferral: (code: string) => call("/api/referrals/claim", { method: "POST", body: json({ code }) }),
  skipReferral: () => call("/api/referrals/skip", { method: "POST" }),

  adminListUsers: () => call("/api/admin/users"),
  adminInviteUser: (b: unknown) => call("/api/admin/users", { method: "POST", body: json(b) }),
  adminUpdateUser: (id: string, b: unknown) => call(`/api/admin/users/${id}`, { method: "PATCH", body: json(b) }),
  adminDeleteUser: (id: string) => call(`/api/admin/users/${id}`, { method: "DELETE" }),
  adminUpdateCampaign: (id: string, b: unknown) =>
    call(`/api/admin/campaigns/${id}`, { method: "PATCH", body: json(b) }),
  adminListTickets: () => call("/api/admin/tickets"),
  adminUpdateTicket: (id: string, b: unknown) => call(`/api/admin/tickets/${id}`, { method: "PATCH", body: json(b) }),
  adminDeleteTicket: (id: string) => call(`/api/admin/tickets/${id}`, { method: "DELETE" }),
  adminGetReferrals: () => call("/api/admin/referrals"),
  adminUpdateReferrals: (b: unknown) => call("/api/admin/referrals", { method: "PATCH", body: json(b) }),
  adminGetProxies: () => call("/api/admin/proxies"),
  adminUpdateProxies: (b: unknown) => call("/api/admin/proxies", { method: "POST", body: json(b) }),

  getDashboard: () => call("/api/dashboard"),
  getAccounts: () => call("/api/accounts"),
  addAccount: (token: string) => call("/api/accounts", { method: "POST", body: json({ token: token ? "provided" : "" }) }),
  verifyAccount: (id: string) => call(`/api/accounts/${id}/verify`, { method: "POST" }),
  updateAccountAutoReply: (id: string, b: unknown) =>
    call(`/api/accounts/${id}/auto-reply`, { method: "PUT", body: json(b) }),
  deleteAccount: (id: string) => call(`/api/accounts/${id}`, { method: "DELETE" }),
  getCampaigns: () => call("/api/campaigns"),
  createCampaign: (b: unknown) => call("/api/campaigns", { method: "POST", body: json(b) }),
  editCampaign: (id: string, b: unknown) => call(`/api/campaigns/${id}`, { method: "PUT", body: json(b) }),
  updateCampaign: (id: string, b: unknown) => call(`/api/campaigns/${id}`, { method: "PATCH", body: json(b) }),
  getCampaignChannels: (id: string) => call(`/api/campaigns/${id}/channels`),
  runCampaignNow: (id: string) => call(`/api/campaigns/${id}/run-now`, { method: "POST" }),
  bulkCampaignStatus: (status: string) => call("/api/campaigns/bulk", { method: "POST", body: json({ status }) }),
  deleteCampaign: (id: string) => call(`/api/campaigns/${id}`, { method: "DELETE" }),
  getLogs: () => call("/api/logs"),
  clearLogs: () => call("/api/logs", { method: "DELETE" }),
};
