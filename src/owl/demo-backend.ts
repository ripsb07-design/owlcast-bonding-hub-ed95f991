/**
 * In-browser demo backend for the dashboard and admin panel.
 *
 * The original Owlcast panels talk to a private server (Discord sign-in, stored accounts,
 * campaigns, support tickets). That server is not part of this copy, so this module answers the
 * same requests with made-up sample data held in memory. Nothing is sent to Discord, no token is
 * ever stored, and everything resets when the page is reloaded.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = any;

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const iso = (offsetMs: number) => new Date(Date.now() + offsetMs).toISOString();

export type DemoRole = "user" | "admin";

export const DEMO_USER = {
  id: "demo-user-1",
  email: "demo.user@example.com",
  name: "Demo User",
  username: "demo_user",
  discordUsername: "demo_user",
  discordId: "100000000000000001",
  avatar: avatar("demo_user"),
  avatarUrl: avatar("demo_user"),
  plan: "INVITED",
  role: "user",
  language: "en",
  dailyLimit: 1000,
  referralCode: "DEMO1234",
  referralCount: 2,
  referredBy: "",
  referralPrompted: true,
  expiresAt: null,
};

export const DEMO_ADMIN = {
  ...DEMO_USER,
  id: "demo-admin-1",
  email: "admin@example.com",
  name: "Demo Admin",
  username: "demo_admin",
  discordUsername: "demo_admin",
  avatar: avatar("demo_admin"),
  avatarUrl: avatar("demo_admin"),
  plan: "ADMIN",
  role: "admin",
  dailyLimit: 0,
  referralCode: "ADMIN001",
};

function avatar(seed: string) {
  return `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(seed)}`;
}

interface Db {
  role: DemoRole;
  user: Json;
  accounts: Json[];
  campaigns: Json[];
  logs: Json[];
  totalSent: number;
  dailySent: number;
  users: Json[];
  tickets: Json[];
  referrals: Json[];
  referralSettings: { rewardDays: number; maxReferrals: number };
  proxies: string[];
  lastHealth: Json | null;
  seq: number;
}

let db: Db | null = null;

function seed(role: DemoRole): Db {
  const accounts = [
    {
      id: "200000000000000001",
      username: "owl_main",
      globalName: "Owl Main",
      avatarUrl: avatar("owl_main"),
      status: "active",
      autoReplyEnabled: false,
      autoReplyMode: "static",
      autoReplyMessage: "",
      autoReplyAiPrompt: "",
      autoReplyCooldownMin: 60,
      autoReplyMaxTurns: 8,
      autoReplyStopOnOwner: true,
      createdAt: iso(-9 * DAY),
    },
    {
      id: "200000000000000002",
      username: "night_owl",
      globalName: "",
      avatarUrl: avatar("night_owl"),
      status: "rate_limited",
      autoReplyEnabled: true,
      autoReplyMode: "static",
      autoReplyMessage: "Thanks for your message! I'll get back to you soon.",
      autoReplyAiPrompt: "",
      autoReplyCooldownMin: 60,
      autoReplyMaxTurns: 8,
      autoReplyStopOnOwner: true,
      createdAt: iso(-4 * DAY),
    },
  ];
  const campaigns = [
    {
      id: "camp-1",
      name: "Weekly promo",
      accountId: accounts[0]!.id,
      status: "running",
      deliveryMode: "message",
      contentMode: "static",
      messages: ["Hello everyone! Check out our latest update.", "New week, new drops — come say hi."],
      targetChannels: ["300000000000000001", "300000000000000002"],
      delayValue: 30,
      delayUnit: "minutes",
      jitterPercent: 10,
      typingSimulation: true,
      autoPauseOnError: true,
      dailyWindowEnabled: false,
      windowStart: "09:00",
      windowEnd: "21:00",
      dmWebhookUrl: "",
      sentCount: 128,
      failedCount: 2,
      lastError: "",
      nextRunAt: iso(12 * MIN),
      createdAt: iso(-6 * DAY),
    },
    {
      id: "camp-2",
      name: "Evening announcements",
      accountId: accounts[1]!.id,
      status: "paused",
      deliveryMode: "message",
      contentMode: "static",
      messages: ["Evening check-in!"],
      targetChannels: ["300000000000000003"],
      delayValue: 2,
      delayUnit: "hours",
      jitterPercent: 5,
      typingSimulation: false,
      autoPauseOnError: true,
      dailyWindowEnabled: true,
      windowStart: "18:00",
      windowEnd: "23:00",
      dmWebhookUrl: "",
      sentCount: 41,
      failedCount: 0,
      lastError: "",
      nextRunAt: null,
      createdAt: iso(-3 * DAY),
    },
  ];
  const logs = [
    ["sent", "camp-1", "Weekly promo", "300000000000000001", "Message delivered (demo data)", -4 * MIN],
    ["sent", "camp-1", "Weekly promo", "300000000000000002", "Message delivered (demo data)", -34 * MIN],
    ["rate_limited", "camp-2", "Evening announcements", "300000000000000003", "Slowmode active, waiting 45s (demo data)", -2 * HOUR],
    ["sent", "camp-1", "Weekly promo", "300000000000000001", "Message delivered (demo data)", -3 * HOUR],
  ].map(([status, campaignId, campaignName, channelId, detail, ago], i) => ({
    id: `log-${i + 1}`,
    status,
    campaignId,
    campaignName,
    channelId,
    detail,
    timestamp: iso(ago as number),
  }));

  const users = [
    mkUser("u-1", "alex@example.com", "Alex Rivera", "alex_r", "PREMIUM", 31 * DAY, false, "ALEX2024", 4, "192.0.2.10"),
    mkUser("u-2", "sam@example.com", "Sam Lee", "samlee", "INVITED", 6 * DAY, false, "SAMLEE77", 1, ""),
    mkUser("u-3", "jordan@example.com", "Jordan Park", "jpark", "INVITED", -2 * DAY, false, "JPARK555", 0, ""),
    mkUser("u-4", "casey@example.com", "Casey Morgan", "casey_m", "PREMIUM", null, true, "CASEY999", 2, "198.51.100.7"),
    mkUser("u-5", "riley@example.com", "Riley Chen", "riley", "INVITED", 12 * DAY, false, "RILEY321", 3, ""),
  ];
  const tickets = [
    {
      id: "T-1001",
      subject: "Access request",
      category: "access",
      status: "open",
      userId: "u-2",
      userEmail: "sam@example.com",
      discordId: users[1]!.discordId,
      accountUsername: "samlee",
      message: "Hi! I'd like access to run campaigns in my community server.",
      messages: [] as Json[],
      adminReply: "",
      unreadByAdmin: true,
      createdAt: iso(-5 * HOUR),
      updatedAt: iso(-5 * HOUR),
    },
    {
      id: "T-1000",
      subject: "Campaign stopped unexpectedly",
      category: "support",
      status: "replied",
      userId: "u-1",
      userEmail: "alex@example.com",
      discordId: users[0]!.discordId,
      accountUsername: "alex_r",
      message: "My campaign paused by itself overnight. Any idea why?",
      messages: [] as Json[],
      adminReply: "It auto-paused after a rate-limit error. Resume it from the dashboard.",
      unreadByAdmin: false,
      createdAt: iso(-2 * DAY),
      updatedAt: iso(-1 * DAY),
    },
    {
      id: "T-0999",
      subject: "Thanks!",
      category: "support",
      status: "closed",
      userId: "u-5",
      userEmail: "riley@example.com",
      discordId: users[4]!.discordId,
      accountUsername: "riley",
      message: "Everything works great now.",
      messages: [] as Json[],
      adminReply: "",
      unreadByAdmin: false,
      createdAt: iso(-6 * DAY),
      updatedAt: iso(-6 * DAY),
    },
  ];
  const referrals = [
    {
      id: "r-1",
      referrerId: "u-1",
      referrerName: "Alex Rivera",
      referrerEmail: "alex@example.com",
      referrerDiscord: "alex_r",
      referrerCode: "ALEX2024",
      referredUserId: "u-5",
      referredName: "Riley Chen",
      referredEmail: "riley@example.com",
      referredDiscord: "riley",
      referredPlan: "INVITED",
      referredAt: iso(-8 * DAY),
    },
    {
      id: "r-2",
      referrerId: "u-1",
      referrerName: "Alex Rivera",
      referrerEmail: "alex@example.com",
      referrerDiscord: "alex_r",
      referrerCode: "ALEX2024",
      referredUserId: "u-2",
      referredName: "Sam Lee",
      referredEmail: "sam@example.com",
      referredDiscord: "samlee",
      referredPlan: "INVITED",
      referredAt: iso(-5 * DAY),
    },
  ];

  return {
    role,
    user: role === "admin" ? { ...DEMO_ADMIN } : { ...DEMO_USER },
    accounts,
    campaigns,
    logs,
    totalSent: 169,
    dailySent: 37,
    users,
    tickets,
    referrals,
    referralSettings: { rewardDays: 2, maxReferrals: 10 },
    proxies: ["203.0.113.10:8080", "203.0.113.11:8080", "user:pass@203.0.113.12:3128"],
    lastHealth: null,
    seq: 100,
  };
}

function mkUser(
  id: string,
  email: string,
  name: string,
  username: string,
  plan: string,
  expiresInMs: number | null,
  revoked: boolean,
  referralCode: string,
  referralCount: number,
  boundIp: string,
): Json {
  return {
    id,
    email,
    name,
    discordUsername: username,
    discordId: `4000000000000000${id.replace(/\D/g, "").padStart(2, "0")}`,
    avatar: avatar(username),
    plan,
    role: "user",
    revoked,
    boundIp,
    dailyLimit: plan === "PREMIUM" ? 3000 : 1000,
    referralCode,
    referralCount,
    referredBy: "",
    createdAt: iso(-20 * DAY),
    expiresAt: expiresInMs === null ? null : iso(expiresInMs),
  };
}

function ensure(): Db {
  if (!db) {
    let role: DemoRole = "user";
    try {
      const stored = JSON.parse(localStorage.getItem("owlcast_session_user") || "null");
      if (stored?.role === "admin") role = "admin";
    } catch {
      /* ignore */
    }
    db = seed(role);
  }
  return db;
}

export function startDemoSession(role: DemoRole): Json {
  db = seed(role);
  return db.user;
}

export function currentDemoUser(): Json | null {
  return db ? db.user : null;
}

function fail(status: number, message: string): never {
  const err: any = new Error(message);
  err.status = status;
  throw err;
}

function requireAdmin(d: Db) {
  if (d.user.role !== "admin") fail(403, "Admin access required.");
}

function dashboardPayload(d: Db) {
  return {
    user: d.user,
    accounts: d.accounts,
    campaigns: d.campaigns,
    totalSent: d.totalSent,
    dailySent: d.dailySent,
    dailyLimit: d.user.dailyLimit,
    logs: d.logs,
  };
}

function adminUsersPayload(d: Db) {
  const paid = d.users.filter((u) => u.plan === "PREMIUM").length;
  const active = d.users.filter((u) => !u.revoked && (!u.expiresAt || new Date(u.expiresAt) > new Date())).length;
  const expired = d.users.filter((u) => u.expiresAt && new Date(u.expiresAt) <= new Date()).length;
  return {
    users: d.users,
    adminIp: "203.0.113.1",
    stats: {
      premiumUsers: paid,
      activeCampaigns: d.campaigns.filter((c) => c.status === "running").length,
      totalCampaigns: d.campaigns.length,
      totalMessagesSent: d.totalSent,
    },
    funnel: {
      dailyActiveTrials: Math.max(1, active - 1),
      activeTrials: active,
      expiredTrials: expired,
      totalTrials: d.users.length,
      paidUsers: paid,
      conversionRate: d.users.length ? Math.round((paid / d.users.length) * 100) : 0,
    },
    topReferrers: [...d.users]
      .filter((u) => u.referralCount > 0)
      .sort((a, b) => b.referralCount - a.referralCount)
      .map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        discordUsername: u.discordUsername,
        referralCode: u.referralCode,
        referralCount: u.referralCount,
      })),
    campaigns: d.campaigns.map((c) => {
      const acc = d.accounts.find((a) => a.id === c.accountId);
      return { ...c, userEmail: d.user.email, accountUsername: acc?.username || "" };
    }),
    recentLogs: d.logs,
  };
}

function proxiesPayload(d: Db) {
  return {
    total: d.proxies.length,
    proxies: d.proxies.map((entry) => ({
      entry,
      host: entry.includes("@") ? entry.split("@")[1] : entry,
      hasAuth: entry.includes("@"),
    })),
    lastHealth: d.lastHealth,
  };
}

function healthCheck(d: Db) {
  const results = d.proxies.map((entry, i) => ({
    entry,
    ok: i % 3 !== 2,
    latencyMs: 80 + i * 37,
  }));
  const ok = results.filter((r) => r.ok);
  d.lastHealth = {
    total: results.length,
    healthy: ok.length,
    avgLatencyMs: ok.length ? Math.round(ok.reduce((s, r) => s + r.latencyMs, 0) / ok.length) : 0,
    checkedAt: iso(0),
    results,
  };
}

function genPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < 14; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function nextId(d: Db, prefix: string) {
  d.seq += 1;
  return `${prefix}-${d.seq}`;
}

function parse(body: unknown): Json {
  if (typeof body !== "string" || !body) return {};
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

export async function demoRequest(path: string, init: { method?: string; body?: unknown } = {}): Promise<Json> {
  // Small delay so loading states are visible, like a real network call.
  await new Promise((r) => setTimeout(r, 120));
  const method = (init.method || "GET").toUpperCase();
  const body = parse(init.body);
  const url = new URL(path, "http://demo.local");
  const p = url.pathname;
  const d = ensure();
  let m: RegExpMatchArray | null;

  if (p === "/api/auth/csrf") return { csrfToken: "demo" };
  if (p === "/api/auth/security-config") return { turnstileSiteKey: "" };
  if (p === "/api/auth/me") return { user: d.user };
  if (p === "/api/auth/refresh" || p === "/api/auth/logout") return { ok: true };
  if (p === "/api/auth/preferences") {
    d.user = { ...d.user, ...body };
    return { user: d.user };
  }
  if (p === "/api/referrals/claim") {
    d.user = { ...d.user, referredBy: String(body.code || ""), referralPrompted: true };
    return { user: d.user, message: "Referral applied (demo). Your referrer earns +200 daily messages." };
  }
  if (p === "/api/referrals/skip") {
    d.user = { ...d.user, referralPrompted: true };
    return { user: d.user };
  }
  if (p === "/api/dashboard") return dashboardPayload(d);

  // ---- Discord accounts (no token is read or stored) ----
  if (p === "/api/accounts" && method === "GET") return { accounts: d.accounts };
  if (p === "/api/accounts" && method === "POST") {
    const n = d.accounts.length + 1;
    const acc = {
      id: String(200000000000000100 + n),
      username: `demo_account_${n}`,
      globalName: `Demo Account ${n}`,
      avatarUrl: avatar(`demo_account_${n}`),
      status: "active",
      autoReplyEnabled: false,
      autoReplyMode: "static",
      autoReplyMessage: "",
      autoReplyAiPrompt: "",
      autoReplyCooldownMin: 60,
      autoReplyMaxTurns: 8,
      autoReplyStopOnOwner: true,
      createdAt: iso(0),
    };
    d.accounts.push(acc);
    return { account: acc };
  }
  if ((m = p.match(/^\/api\/accounts\/([^/]+)\/verify$/))) {
    const acc = d.accounts.find((a) => a.id === m![1]);
    if (!acc) fail(404, "Account not found.");
    acc.status = "active";
    return { account: acc };
  }
  if ((m = p.match(/^\/api\/accounts\/([^/]+)\/auto-reply$/))) {
    const acc = d.accounts.find((a) => a.id === m![1]);
    if (!acc) fail(404, "Account not found.");
    Object.assign(acc, {
      autoReplyEnabled: !!body.enabled,
      autoReplyMode: body.mode === "ai" ? "ai" : "static",
      autoReplyMessage: body.message || "",
      autoReplyAiPrompt: body.aiPrompt || "",
      autoReplyCooldownMin: body.cooldownMin || 60,
      autoReplyMaxTurns: body.maxTurns || 8,
      autoReplyStopOnOwner: body.stopOnOwner !== false,
    });
    return { account: acc };
  }
  if ((m = p.match(/^\/api\/accounts\/([^/]+)$/)) && method === "DELETE") {
    d.accounts = d.accounts.filter((a) => a.id !== m![1]);
    d.campaigns = d.campaigns.filter((c) => c.accountId !== m![1]);
    return { ok: true };
  }

  // ---- Campaigns (never actually send anything) ----
  if (p === "/api/campaigns" && method === "GET") return { campaigns: d.campaigns };
  if (p === "/api/campaigns" && method === "POST") {
    const c = {
      ...body,
      id: nextId(d, "camp"),
      status: body.startImmediately === false ? "paused" : "running",
      sentCount: 0,
      failedCount: 0,
      lastError: "",
      nextRunAt: iso(Number(body.delayValue || 1) * MIN),
      createdAt: iso(0),
    };
    d.campaigns.unshift(c);
    return { campaign: c };
  }
  if (p === "/api/campaigns/bulk") {
    d.campaigns.forEach((c) => {
      c.status = body.status;
      c.nextRunAt = body.status === "running" ? iso(10 * MIN) : null;
    });
    return { updated: d.campaigns.length };
  }
  if ((m = p.match(/^\/api\/campaigns\/([^/]+)\/channels$/))) {
    const c = d.campaigns.find((x) => x.id === m![1]);
    if (!c) fail(404, "Campaign not found.");
    return {
      channels: (c.targetChannels || []).map((id: string, i: number) => ({
        id,
        name: ["general", "announcements", "promo-corner"][i % 3],
        guildName: "Demo Server",
      })),
    };
  }
  if ((m = p.match(/^\/api\/campaigns\/([^/]+)\/run-now$/))) {
    const c = d.campaigns.find((x) => x.id === m![1]);
    if (!c) fail(404, "Campaign not found.");
    c.sentCount = (c.sentCount || 0) + 1;
    d.totalSent += 1;
    d.dailySent += 1;
    d.logs.unshift({
      id: nextId(d, "log"),
      status: "sent",
      campaignId: c.id,
      campaignName: c.name,
      channelId: c.targetChannels?.[0] || "0",
      detail: "Demo only — nothing was sent to Discord",
      timestamp: iso(0),
    });
    return { ok: true };
  }
  if ((m = p.match(/^\/api\/campaigns\/([^/]+)$/))) {
    const idx = d.campaigns.findIndex((x) => x.id === m![1]);
    if (idx < 0) fail(404, "Campaign not found.");
    if (method === "DELETE") {
      d.campaigns.splice(idx, 1);
      return { ok: true };
    }
    const c = d.campaigns[idx]!;
    if (method === "PATCH") {
      c.status = body.status ?? c.status;
      c.nextRunAt = c.status === "running" ? iso(10 * MIN) : null;
    } else {
      Object.assign(c, body, { status: c.status });
    }
    return { campaign: c };
  }
  if (p === "/api/logs") {
    if (method === "DELETE") d.logs = [];
    return { logs: d.logs };
  }

  // ---- Tickets (visitor side) ----
  if (p === "/api/my/tickets") return { tickets: d.tickets.filter((t) => t.userId === d.user.id) };
  if (p === "/api/tickets" && method === "POST") {
    const t = {
      id: nextId(d, "T"),
      subject: body.subject || "Support request",
      category: body.category || "support",
      status: "open",
      userId: d.user.id,
      userEmail: d.user.email,
      discordId: d.user.discordId,
      accountUsername: d.user.username,
      message: body.message || "",
      messages: [],
      adminReply: "",
      unreadByAdmin: true,
      createdAt: iso(0),
      updatedAt: iso(0),
    };
    d.tickets.unshift(t);
    return { ticket: t };
  }

  // ---- Admin ----
  if (p.startsWith("/api/admin/")) requireAdmin(d);

  if (p === "/api/admin/users" && method === "GET") return adminUsersPayload(d);
  if (p === "/api/admin/users" && method === "POST") {
    const email = String(body.email || "").trim().toLowerCase();
    if (!email) fail(400, "Email is required.");
    const days = Number(body.durationDays ?? 14);
    const password = genPassword();
    const user = mkUser(
      nextId(d, "u"),
      email,
      String(body.name || email.split("@")[0]),
      "",
      "INVITED",
      days > 0 ? days * DAY : null,
      false,
      Math.random().toString(36).slice(2, 10).toUpperCase(),
      0,
      String(body.boundIp || ""),
    );
    user.dailyLimit = Number(body.dailyLimit || 0);
    d.users.unshift(user);
    return { user, generatedPassword: password };
  }
  if ((m = p.match(/^\/api\/admin\/users\/([^/]+)$/))) {
    const idx = d.users.findIndex((u) => u.id === m![1]);
    if (idx < 0) fail(404, "User not found.");
    const u = d.users[idx]!;
    if (method === "DELETE") {
      d.users.splice(idx, 1);
      return { ok: true };
    }
    const applyDays = (days: number) => {
      u.expiresAt = days > 0 ? iso(days * DAY) : null;
    };
    switch (body.action) {
      case "reset_password":
        return { user: u, generatedPassword: genPassword() };
      case "set_plan":
        u.plan = String(body.plan || u.plan).toUpperCase();
        break;
      case "toggle_revoke":
        u.revoked = !u.revoked;
        break;
      case "set_daily_limit":
        u.dailyLimit = Number(body.dailyLimit || 0);
        break;
      case "set_ip":
        u.boundIp = String(body.boundIp || "");
        break;
      case "set_duration":
        applyDays(Number(body.durationDays || 0));
        break;
      case "set_access":
        applyDays(Number(body.durationDays || 0));
        u.plan = String(body.plan || u.plan).toUpperCase();
        break;
      default:
        fail(400, "Unknown action.");
    }
    return { user: u };
  }
  if ((m = p.match(/^\/api\/admin\/campaigns\/([^/]+)$/))) {
    const c = d.campaigns.find((x) => x.id === m![1]);
    if (!c) fail(404, "Campaign not found.");
    c.status = body.status ?? c.status;
    c.nextRunAt = c.status === "running" ? iso(10 * MIN) : null;
    return { campaign: c };
  }
  if (p === "/api/admin/tickets" && method === "GET") return { tickets: d.tickets };
  if ((m = p.match(/^\/api\/admin\/tickets\/([^/]+)$/))) {
    const idx = d.tickets.findIndex((t) => t.id === m![1]);
    if (idx < 0) fail(404, "Ticket not found.");
    const t = d.tickets[idx]!;
    if (method === "DELETE") {
      d.tickets.splice(idx, 1);
      return { ok: true };
    }
    t.updatedAt = iso(0);
    t.unreadByAdmin = false;
    if (body.action === "reply") {
      t.adminReply = body.reply || "";
      t.status = "replied";
      t.messages = [
        ...(t.messages?.length
          ? t.messages
          : [{ id: `${t.id}-init`, author: t.accountUsername, role: "user", content: t.message, timestamp: t.createdAt }]),
        { id: nextId(d, "m"), author: "Owlcast Admin", role: "admin", content: body.reply || "", timestamp: iso(0) },
      ];
    } else if (body.action === "close") t.status = "closed";
    else if (body.action === "reopen") t.status = "open";
    else if (body.action === "grant_access") {
      t.status = "approved";
      const u = d.users.find((x) => x.id === t.userId);
      if (u) {
        u.plan = String(body.plan || "INVITED").toUpperCase();
        u.expiresAt = body.durationDays ? iso(Number(body.durationDays) * DAY) : null;
        u.dailyLimit = Number(body.dailyLimit || 0);
      }
      if (body.reply) t.adminReply = body.reply;
      return { ticket: t, user: u };
    }
    return { ticket: t };
  }
  if (p === "/api/admin/referrals" && method === "GET")
    return { ...d.referralSettings, referrals: d.referrals };
  if (p === "/api/admin/referrals") {
    if (body.action === "set_config") {
      d.referralSettings.rewardDays = Number(body.rewardDays) || d.referralSettings.rewardDays;
      d.referralSettings.maxReferrals = Number(body.maxReferrals) || d.referralSettings.maxReferrals;
    } else if (body.action === "set_user_code") {
      const u = d.users.find((x) => x.id === body.userId);
      if (!u) fail(404, "User not found.");
      u.referralCode = String(body.code || "").toUpperCase();
      return { ...d.referralSettings, code: u.referralCode };
    }
    return { ...d.referralSettings, referrals: d.referrals };
  }
  if (p === "/api/admin/proxies" && method === "GET") return proxiesPayload(d);
  if (p === "/api/admin/proxies") {
    if (body.action === "add") {
      const raw = body.proxies as string[] | string | undefined;
      const list = (Array.isArray(raw) ? raw : String(raw || "").split(/[\s,]+/)).filter(Boolean);
      let added = 0;
      list.forEach((e) => {
        if (!d.proxies.includes(e)) {
          d.proxies.push(e);
          added += 1;
        }
      });
      return { ...proxiesPayload(d), added };
    } else if (body.action === "remove") d.proxies = d.proxies.filter((e) => e !== body.entry);
    else if (body.action === "reset") d.proxies = seed("admin").proxies;
    else if (body.action === "check") healthCheck(d);
    return proxiesPayload(d);
  }

  fail(404, `Not available in demo mode (${method} ${p})`);
}
