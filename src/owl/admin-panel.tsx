// @ts-nocheck
/* eslint-disable */
// Ported from the original owlcast.bond bundle; variable names are kept as in the source.
import * as ReactNS from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Ticket as Pt, Users as js, Activity as bs, CircleCheck as Ns, Zap as Dt, Award as Ss, Server as ws, TrendingUp as Lt, RefreshCw as L, Plus as Cs, Trash2 as se, Check as Ut, Copy as At, Search as Ce, CircleX as ks, Hash as Tt, Send as Is, UserPlus as Wt, Download as $t, Crown as zs, Clock as Et, SlidersHorizontal as Mt, Globe as Bt, ShieldCheck as Ft, Ban as Ht, Pause as Vt, Play as _t } from "lucide-react";
import { api as p } from "./api";
import { useVisiblePolling as Gt } from "./use-visible-polling";
import { ConfirmModal as Ot } from "./confirm-modal";
const e = { jsx, jsxs, Fragment };
const i = ReactNS;
const ee = ReactNS;
function Rs(g) {
  const m = String(g || "INVITED").toUpperCase();
  return m === "TRIAL" || m === "FREE"
    ? "FREE"
    : m === "PREMIUM" || m === "PRO"
      ? "PRO"
      : g || "INVITED";
}
function te(g) {
  if (!g) return "Lifetime";
  const m = new Date(g).getTime() - Date.now();
  if (m <= 0) return "Expired";
  const N = Math.floor(m / 36e5),
    Y = Math.floor(N / 24),
    v = N % 24;
  if (Y > 0) return `Expires in ${Y}d ${v}h`;
  const ae = Math.max(1, Math.floor(m / 6e4));
  return v > 0 ? `Expires in ${v}h` : `Expires in ${ae}m`;
}
const Yt = [
  "Access approved! Refresh or open your Dashboard with Discord.",
  "Please share your Discord server use-case so we can review your request.",
  "Your invite duration has been extended. Refresh and sign in again.",
];
function Jt({ activeTab: g = "overview", onTabChange: m }) {
  const [N, Y] = i.useState([]),
    [v, ae] = i.useState([]),
    [Ps, Ds] = i.useState(""),
    [U, Ls] = i.useState({}),
    [S, Us] = i.useState({
      dailyActiveTrials: 0,
      activeTrials: 0,
      expiredTrials: 0,
      totalTrials: 0,
      paidUsers: 0,
      conversionRate: 0,
    }),
    [ke, As] = i.useState([]),
    [Ie, Ts] = i.useState([]),
    [A, Ws] = i.useState([]),
    [ze, T] = i.useState([]),
    [ne, W] = i.useState(0),
    [h, $] = i.useState(null),
    [q, Re] = i.useState(""),
    [Pe, $s] = i.useState(""),
    [w, C] = i.useState(!1),
    [De, Le] = i.useState(""),
    [Ue, Ae] = i.useState(""),
    [Te, We] = i.useState(""),
    [E, Es] = i.useState("7"),
    [$e, Ms] = i.useState("14"),
    [ie, re] = i.useState("0"),
    [Ee, Bs] = i.useState(""),
    [M, Fs] = i.useState("all"),
    [Hs, B] = i.useState(null),
    [Me, Be] = i.useState("0"),
    [Fe, Q] = i.useState(null),
    [He, Ve] = i.useState("14"),
    [le, _e] = i.useState("INVITED"),
    [Vs, F] = i.useState(null),
    [Ge, Oe] = i.useState(""),
    [Ye, _s] = i.useState(""),
    [Gs, qe] = i.useState({ rewardDays: 2, maxReferrals: 10 }),
    [Qe, oe] = i.useState("2"),
    [Ke, de] = i.useState("10"),
    [Ze, ce] = i.useState(!1),
    [pe, Os] = i.useState([]),
    [me, Ys] = i.useState(""),
    [qs, xe] = i.useState(null),
    [Xe, K] = i.useState(""),
    [ue, Z] = i.useState(!1),
    [Je, Qs] = i.useState(""),
    [he, Ks] = i.useState("all"),
    [ye, Zs] = i.useState("all"),
    [fe, Xs] = i.useState("newest"),
    [Js, R] = i.useState(1),
    [y, k] = i.useState([]),
    [et, es] = i.useState(null),
    [H, V] = i.useState(""),
    [ss, ge] = i.useState(!1),
    [ts, as] = i.useState("14"),
    [ns, st] = i.useState("0"),
    [ve, tt] = i.useState("INVITED"),
    [is, rs] = i.useState(!1),
    [P, D] = i.useState(!1),
    [ls, l] = i.useState(""),
    [os, ds] = i.useState(""),
    [f, I] = i.useState(null),
    [j, X] = i.useState(null),
    [cs, ps] = i.useState(!1),
    x = i.useCallback((s) => {
      (ds(s), setTimeout(() => ds((t) => (t === s ? "" : t)), 3e3));
    }, []),
    je = ee.useRef(!1),
    be = ee.useRef(!1),
    J = ee.useRef(null),
    ms = ee.useRef(Ze);
  ms.current = Ze;
  const u = i.useCallback(async () => {
    if (je.current) {
      be.current = !0;
      return;
    }
    je.current = !0;
    try {
      const [s, t, a, n] = await Promise.all([
          p.adminListUsers(),
          p.adminListTickets(),
          p.adminGetReferrals().catch(() => null),
          p.adminGetProxies().catch(() => null),
        ]),
        r = t.tickets || [];
      if (
        (Y(s.users || []),
        Ds(s.adminIp || ""),
        Ls(s.stats || {}),
        s.funnel && Us(s.funnel),
        s.topReferrers && As(s.topReferrers),
        Ts(s.campaigns || []),
        Ws(s.recentLogs || []),
        ae(r),
        es((o) => {
          var c;
          return o && r.some((O) => O.id === o)
            ? o
            : ((c = r[0]) == null ? void 0 : c.id) || null;
        }),
        a)
      ) {
        const o = a.rewardDays || 2,
          c = a.maxReferrals || 10;
        (qe({ rewardDays: o, maxReferrals: c }),
          ms.current || (oe(String(o)), de(String(c))),
          Os(a.referrals || []));
      }
      n &&
        (T(n.proxies || []), W(n.total || 0), n.lastHealth && $(n.lastHealth));
    } catch (s) {
      l(s.message);
    } finally {
      ((je.current = !1),
        be.current &&
          ((be.current = !1),
          window.setTimeout(() => {
            var s;
            return (s = J.current) == null ? void 0 : s.call(J);
          }, 0)));
    }
  }, []);
  ((J.current = u),
    i.useEffect(() => {
      u();
    }, [u]),
    Gt(u, 8e3));
  async function at(s) {
    s.preventDefault();
    const t = Number.parseInt(Qe, 10),
      a = Number.parseInt(Ke, 10);
    if (!Number.isFinite(t) || t < 1 || t > 365) {
      l("Days per invite must be between 1 and 365.");
      return;
    }
    if (!Number.isFinite(a) || a < 1 || a > 1e3) {
      l("Max referrals must be between 1 and 1000.");
      return;
    }
    (Z(!0), l(""));
    try {
      const n = await p.adminUpdateReferrals({
        action: "set_config",
        rewardDays: t,
        maxReferrals: a,
      });
      (qe({ rewardDays: n.rewardDays || t, maxReferrals: n.maxReferrals || a }),
        oe(String(n.rewardDays || t)),
        de(String(n.maxReferrals || a)),
        ce(!1),
        x(`Invite extension set to ${n.rewardDays || t} days`));
    } catch (n) {
      l(n.message);
    } finally {
      Z(!1);
    }
  }
  async function nt(s) {
    const t = Xe.trim();
    if (!t) {
      l("Referral code cannot be empty.");
      return;
    }
    (Z(!0), l(""));
    try {
      const a = await p.adminUpdateReferrals({
        action: "set_user_code",
        userId: s,
        code: t,
      });
      (xe(null),
        K(""),
        x(`Updated referral code to ${a.code || t.toUpperCase()}`),
        await u());
    } catch (a) {
      l(a.message);
    } finally {
      Z(!1);
    }
  }
  async function xs() {
    (C(!0), l(""));
    try {
      const s = await p.adminUpdateProxies({ action: "check" });
      (T(s.proxies || []),
        W(s.total || 0),
        s.lastHealth &&
          ($(s.lastHealth),
          x(
            `Proxy check complete: ${s.lastHealth.healthy}/${s.lastHealth.total} healthy`,
          )));
    } catch (s) {
      l(s.message);
    } finally {
      C(!1);
    }
  }
  async function it(s) {
    if ((s.preventDefault(), !!q.trim())) {
      (C(!0), l(""));
      try {
        const t = await p.adminUpdateProxies({ action: "add", proxies: q });
        (T(t.proxies || []),
          W(t.total || 0),
          $(t.lastHealth || null),
          Re(""),
          x(`Added ${t.added || 0} proxy(s) to pool (${t.total} total)`));
      } catch (t) {
        l(t.message);
      } finally {
        C(!1);
      }
    }
  }
  async function rt(s) {
    (C(!0), l(""));
    try {
      const t = await p.adminUpdateProxies({ action: "remove", entry: s });
      (T(t.proxies || []),
        W(t.total || 0),
        $(t.lastHealth || null),
        x(`Removed proxy (${t.total} remaining)`));
    } catch (t) {
      l(t.message);
    } finally {
      C(!1);
    }
  }
  async function lt() {
    (C(!0), l(""));
    try {
      const s = await p.adminUpdateProxies({ action: "reset" });
      (T(s.proxies || []),
        W(s.total || 0),
        $(s.lastHealth || null),
        x(`Reset proxy pool to default (${s.total} proxies)`));
    } catch (s) {
      l(s.message);
    } finally {
      C(!1);
    }
  }
  async function ot(s) {
    (s.preventDefault(), l(""), X(null), rs(!0));
    const t = E === "custom" ? Math.max(1, Number($e) || 1) : Number(E) || 0,
      a = Math.max(0, Number(ie) || 0);
    try {
      const n = await p.adminInviteUser({
        email: De,
        name: Ue,
        boundIp: Te,
        durationDays: t,
        dailyLimit: a,
      });
      (X({
        email: n.user.email,
        password: n.generatedPassword,
        boundIp: n.user.boundIp || "Any IP (session IP-bound)",
        expires: n.user.expiresAt
          ? `${t} day(s) (${new Date(n.user.expiresAt).toLocaleString()})`
          : "Lifetime (Never expires)",
        limit: a > 0 ? `${a} / day` : "Unlimited (∞)",
      }),
        Le(""),
        Ae(""),
        We(""),
        re("0"),
        u(),
        x(`Invited ${n.user.email}`));
    } catch (n) {
      l(n.message);
    } finally {
      rs(!1);
    }
  }
  async function dt(s) {
    l("");
    try {
      const t = await p.adminUpdateUser(s.id, { action: "reset_password" });
      (X({
        email: t.user.email,
        password: t.generatedPassword,
        boundIp: t.user.boundIp || "Any IP (session IP-bound)",
        expires: t.user.expiresAt
          ? new Date(t.user.expiresAt).toLocaleString()
          : "Lifetime (Never expires)",
        limit:
          t.user.dailyLimit > 0
            ? `${t.user.dailyLimit} / day`
            : "Unlimited (∞)",
      }),
        u(),
        x(`Generated new password for ${s.email}`));
    } catch (t) {
      l(t.message);
    }
  }
  async function Ne(s, t) {
    l("");
    try {
      (await p.adminUpdateUser(s.id, {
        action: "set_duration",
        durationDays: t,
      }),
        u(),
        x(
          t === 0
            ? `${s.email} set to Lifetime`
            : `${s.email} extended to ${t}d`,
        ));
    } catch (a) {
      l(a.message);
    }
  }
  async function ct(s) {
    const t = Number(He);
    if (!Number.isInteger(t) || t < 1 || t > 3650) {
      l("Custom access duration must be between 1 and 3650 days.");
      return;
    }
    l("");
    try {
      (await p.adminUpdateUser(s.id, {
        action: "set_access",
        durationDays: t,
        plan: le,
      }),
        Q(null),
        u(),
        x(`${s.email} set to ${t}d ${le === "PREMIUM" ? "Pro" : "Standard"}`));
    } catch (a) {
      l(a.message);
    }
  }
  async function us(s, t) {
    l("");
    const a = Math.max(0, Number(t) || 0);
    try {
      (await p.adminUpdateUser(s.id, {
        action: "set_daily_limit",
        dailyLimit: a,
      }),
        B(null),
        u(),
        x(
          a === 0
            ? `${s.email} limit set to Unlimited`
            : `${s.email} limit set to ${a}/day`,
        ));
    } catch (n) {
      l(n.message);
    }
  }
  async function pt(s, t) {
    l("");
    try {
      (await p.adminUpdateUser(s.id, { action: "set_plan", plan: t }),
        u(),
        x(`${s.email} plan set to ${t}`));
    } catch (a) {
      l(a.message);
    }
  }
  async function mt(s) {
    l("");
    try {
      (await p.adminUpdateUser(s.id, { action: "toggle_revoke" }),
        u(),
        x(s.revoked ? `Restored ${s.email}` : `Revoked ${s.email}`));
    } catch (t) {
      l(t.message);
    }
  }
  async function xt(s) {
    l("");
    try {
      (await p.adminDeleteUser(s.id), u(), x(`Removed ${s.email}`));
    } catch (t) {
      l(t.message);
    }
  }
  async function hs(s) {
    l("");
    try {
      (await p.adminUpdateTicket(s.id, { action: "reply", reply: H }),
        V(""),
        u(),
        x(`Replied to ${s.id}`));
    } catch (t) {
      l(t.message);
    }
  }
  async function ut(s) {
    var n, r;
    l("");
    const t = Math.max(0, Number(ts) || 0),
      a = Math.max(0, Number(ns) || 0);
    try {
      const o = await p.adminUpdateTicket(s.id, {
        action: "grant_access",
        durationDays: t,
        dailyLimit: a,
        plan: ve,
        reply: H,
      });
      X(null);
      const c =
        (n = o.user) != null && n.discordUsername
          ? `@${o.user.discordUsername}`
          : ((r = o.user) == null ? void 0 : r.name) || s.email;
      (x(
        `Approved ${c} (${ve === "PREMIUM" ? "Pro" : "Standard"}) — Dashboard access granted!`,
      ),
        V(""),
        u());
    } catch (o) {
      l(o.message);
    }
  }
  async function ht(s) {
    l("");
    try {
      (await p.adminUpdateTicket(s.id, { action: "close" }),
        u(),
        x(`Closed ${s.id}`));
    } catch (t) {
      l(t.message);
    }
  }
  async function yt(s) {
    l("");
    try {
      (await p.adminUpdateTicket(s.id, { action: "reopen" }),
        u(),
        x(`Reopened ${s.id}`));
    } catch (t) {
      l(t.message);
    }
  }
  async function ft() {
    if (y.length !== 0) {
      (D(!0), l(""));
      try {
        (await Promise.all(
          y.map((s) => p.adminUpdateTicket(s, { action: "reopen" })),
        ),
          k([]),
          u(),
          x(`Reopened ${y.length} ticket(s)`));
      } catch (s) {
        l(s.message);
      } finally {
        D(!1);
      }
    }
  }
  async function gt(s) {
    l("");
    try {
      (await p.adminDeleteTicket(s.id),
        k((t) => t.filter((a) => a !== s.id)),
        u(),
        x(`Deleted ${s.id}`));
    } catch (t) {
      l(t.message);
    }
  }
  async function vt() {
    if (!(y.length === 0 || P)) {
      D(!0);
      try {
        (await Promise.all(
          y.map((s) =>
            p.adminUpdateTicket(s, { action: "close" }).catch(() => {}),
          ),
        ),
          x(`Closed ${y.length} ticket(s)`),
          k([]),
          u());
      } finally {
        D(!1);
      }
    }
  }
  function jt() {
    y.length === 0 ||
      P ||
      I({
        title: `Delete ${y.length} Ticket(s)?`,
        message: "Selected tickets will be permanently removed.",
        confirmLabel: "Delete Selected",
        onConfirm: () => {
          (I(null), bt());
        },
      });
  }
  async function bt() {
    if (!(y.length === 0 || P)) {
      D(!0);
      try {
        (await Promise.all(
          y.map((s) => p.adminDeleteTicket(s).catch(() => {})),
        ),
          x(`Deleted ${y.length} ticket(s)`),
          k([]),
          u());
      } finally {
        D(!1);
      }
    }
  }
  function Nt(s) {
    k((t) => (t.includes(s) ? t.filter((a) => a !== s) : [...t, s]));
  }
  function St() {
    var t;
    if (!j) return;
    const s = `Owlcast Invite
Email: ${j.email}
Password: ${j.password}
IP Lock: ${j.boundIp}
Duration: ${j.expires}
Daily Limit: ${j.limit}`;
    ((t = navigator.clipboard) != null &&
      t.writeText &&
      navigator.clipboard.writeText(s).catch(() => {}),
      ps(!0),
      setTimeout(() => ps(!1), 2e3));
  }
  const ys = N.filter((s) => s.role !== "admin"),
    wt = ys.filter((s) => !s.revoked && te(s.expiresAt) !== "Expired").length;
  v.filter((s) => s.status === "open").length;
  const Se = N.filter((s) => {
    const t = Ee.trim().toLowerCase();
    if (
      t &&
      !s.email.toLowerCase().includes(t) &&
      !s.name.toLowerCase().includes(t)
    )
      return !1;
    const a = te(s.expiresAt);
    return M === "active"
      ? !s.revoked && a !== "Expired"
      : M === "premium"
        ? s.plan === "PREMIUM"
        : M === "revoked"
          ? s.revoked
          : M === "expired"
            ? a === "Expired"
            : !0;
  });
  async function fs(s, t) {
    l("");
    try {
      (await p.adminUpdateUser(s.id, {
        action: "set_ip",
        boundIp: String(t || "").trim(),
      }),
        F(null),
        u(),
        x(
          t.trim()
            ? `Bound ${s.email} to ${t.trim()}`
            : `Cleared IP lock for ${s.email}`,
        ));
    } catch (a) {
      l(a.message);
    }
  }
  async function Ct(s) {
    l("");
    const t = s.status === "running" ? "paused" : "running";
    try {
      (await p.adminUpdateCampaign(s.id, { status: t }),
        u(),
        x(`${t === "paused" ? "Paused" : "Started"} "${s.name}"`));
    } catch (a) {
      l(a.message);
    }
  }
  function kt() {
    const s = [
        "Email",
        "Name",
        "Plan",
        "Status",
        "ExpiresAt",
        "DailyLimit",
        "BoundIP",
      ],
      t = N.map((c) => {
        const O = te(c.expiresAt),
          zt = c.revoked ? "Revoked" : O === "Expired" ? "Expired" : "Active";
        return [
          c.email,
          c.name,
          Rs(c.plan),
          zt,
          c.expiresAt || "Lifetime",
          c.dailyLimit > 0 ? String(c.dailyLimit) : "Unlimited",
          c.boundIp || "",
        ]
          .map((Rt) => `"${String(Rt).replace(/"/g, '""')}"`)
          .join(",");
      }),
      a = [s.join(","), ...t].join(`
`),
      n = new Blob([a], { type: "text/csv;charset=utf-8;" }),
      r = URL.createObjectURL(n),
      o = document.createElement("a");
    ((o.href = r),
      (o.download = `owlcast-users-${new Date().toISOString().slice(0, 10)}.csv`),
      o.click(),
      URL.revokeObjectURL(r),
      x("Exported users CSV"));
  }
  const b = {
      all: v.length,
      open: v.filter((s) => s.status === "open").length,
      replied: v.filter((s) => s.status === "replied").length,
      approved: v.filter((s) => s.status === "approved").length,
      closed: v.filter((s) => s.status === "closed").length,
      unread: v.filter((s) => s.unreadByAdmin).length,
    },
    z = v
      .filter((s) => {
        if (
          (ye !== "all" && s.status !== ye) ||
          (he !== "all" && s.category !== he)
        )
          return !1;
        const t = Je.trim().toLowerCase();
        if (!t) return !0;
        const a = N.find((n) => {
          var r, o;
          return (
            (s.userId && n.id === s.userId) ||
            (s.discordId && n.discordId === s.discordId) ||
            ((r = n.email) == null ? void 0 : r.toLowerCase()) ===
              ((o = s.email) == null ? void 0 : o.toLowerCase())
          );
        });
        return (
          s.id.toLowerCase().includes(t) ||
          s.email.toLowerCase().includes(t) ||
          s.subject.toLowerCase().includes(t) ||
          ((a == null ? void 0 : a.discordUsername) &&
            a.discordUsername.toLowerCase().includes(t)) ||
          ((a == null ? void 0 : a.name) && a.name.toLowerCase().includes(t))
        );
      })
      .sort((s, t) =>
        fe === "oldest"
          ? new Date(s.createdAt).getTime() - new Date(t.createdAt).getTime()
          : fe === "updated"
            ? new Date(t.updatedAt || t.createdAt).getTime() -
              new Date(s.updatedAt || s.createdAt).getTime()
            : new Date(t.createdAt).getTime() - new Date(s.createdAt).getTime(),
      ),
    we = 12,
    _ = Math.max(1, Math.ceil(z.length / we)),
    G = Math.min(Js, _),
    gs = z.slice((G - 1) * we, G * we),
    d = z.find((s) => s.id === et) || gs[0] || null,
    vs = z.length > 0 && z.every((s) => y.includes(s.id));
  function It() {
    k(vs ? [] : z.map((s) => s.id));
  }
  return e.jsxs("div", {
    style: { display: "flex", flexDirection: "column", gap: 18 },
    children: [
      os && e.jsx("div", { className: "floating-toast", children: os }),
      e.jsxs("section", {
        className: "anim-fade-up",
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 14,
        },
        children: [
          e.jsxs("div", {
            className: "card",
            style: { padding: "16px 20px" },
            children: [
              e.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                },
                children: [
                  e.jsx("span", {
                    style: {
                      fontSize: 12.5,
                      color: "var(--text-secondary)",
                      fontWeight: 600,
                    },
                    children: "Open Tickets",
                  }),
                  e.jsx(Pt, { size: 15, color: "#60a5fa" }),
                ],
              }),
              e.jsx("div", {
                style: { fontSize: 26, fontWeight: 700 },
                children: b.open,
              }),
              e.jsxs("div", {
                style: {
                  fontSize: 12,
                  color: "var(--text-muted)",
                  marginTop: 2,
                },
                children: [b.all, " total · ", b.unread, " unread"],
              }),
            ],
          }),
          e.jsxs("div", {
            className: "card",
            style: { padding: "16px 20px" },
            children: [
              e.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                },
                children: [
                  e.jsx("span", {
                    style: {
                      fontSize: 12.5,
                      color: "var(--text-secondary)",
                      fontWeight: 600,
                    },
                    children: "Active Users",
                  }),
                  e.jsx(js, { size: 15, color: "#4ade80" }),
                ],
              }),
              e.jsx("div", {
                style: { fontSize: 26, fontWeight: 700 },
                children: wt,
              }),
              e.jsxs("div", {
                style: {
                  fontSize: 12,
                  color: "var(--text-muted)",
                  marginTop: 2,
                },
                children: [
                  "of ",
                  ys.length,
                  " invited · ",
                  U.premiumUsers || 0,
                  " Pro",
                ],
              }),
            ],
          }),
          e.jsxs("div", {
            className: "card",
            style: { padding: "16px 20px" },
            children: [
              e.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                },
                children: [
                  e.jsx("span", {
                    style: {
                      fontSize: 12.5,
                      color: "var(--text-secondary)",
                      fontWeight: 600,
                    },
                    children: "Running Campaigns",
                  }),
                  e.jsx(bs, { size: 15, color: "#fbbf24" }),
                ],
              }),
              e.jsx("div", {
                style: { fontSize: 26, fontWeight: 700 },
                children: U.activeCampaigns || 0,
              }),
              e.jsxs("div", {
                style: {
                  fontSize: 12,
                  color: "var(--text-muted)",
                  marginTop: 2,
                },
                children: [
                  U.totalCampaigns || 0,
                  " total · ",
                  U.totalMessagesSent || 0,
                  " sent",
                ],
              }),
            ],
          }),
          e.jsxs("div", {
            className: "card",
            style: { padding: "16px 20px" },
            children: [
              e.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                },
                children: [
                  e.jsx("span", {
                    style: {
                      fontSize: 12.5,
                      color: "var(--text-secondary)",
                      fontWeight: 600,
                    },
                    children: "Ticket Statuses",
                  }),
                  e.jsx(Ns, { size: 15, color: "#36C98F" }),
                ],
              }),
              e.jsx("div", {
                style: { fontSize: 26, fontWeight: 700 },
                children: b.approved,
              }),
              e.jsxs("div", {
                style: {
                  fontSize: 12,
                  color: "var(--text-muted)",
                  marginTop: 2,
                },
                children: [
                  "Approved · ",
                  b.replied,
                  " Replied · ",
                  b.closed,
                  " Closed",
                ],
              }),
            ],
          }),
        ],
      }),
      ls && e.jsx("div", { className: "error-banner", children: ls }),
      g === "overview" &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs("section", {
              className: "card anim-fade-up",
              style: {
                padding: "20px 22px",
                background:
                  "linear-gradient(135deg, rgba(74, 131, 255, 0.08), rgba(23, 23, 23, 0.95))",
                borderColor: "rgba(74, 131, 255, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                flexWrap: "wrap",
              },
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                      },
                      children: [
                        e.jsxs("span", {
                          className: "pill-tag",
                          style: { marginBottom: 0 },
                          children: [
                            e.jsx(Dt, { size: 12, color: "#4A83FF" }),
                            "Owlcast Command Center",
                          ],
                        }),
                        e.jsxs("span", {
                          className: "pill mono",
                          style: { fontSize: 11.5 },
                          children: ["Admin IP: ", Ps || "—"],
                        }),
                      ],
                    }),
                    e.jsx("h1", {
                      style: {
                        fontSize: 21,
                        fontWeight: 700,
                        margin: "8px 0 4px",
                      },
                      children: "Platform Revenue, Funnel & Infrastructure",
                    }),
                    e.jsx("p", {
                      style: {
                        fontSize: 13,
                        color: "var(--text-secondary)",
                        margin: 0,
                      },
                      children:
                        "Free plan growth, referral activity, proxy pool health, and platform message volume.",
                    }),
                  ],
                }),
                e.jsxs("div", {
                  style: { display: "flex", gap: 8, flexWrap: "wrap" },
                  children: [
                    e.jsxs("button", {
                      type: "button",
                      className: "btn btn-secondary btn-sm",
                      onClick: () => (m == null ? void 0 : m("users")),
                      children: [e.jsx(js, { size: 13 }), " Manage Users"],
                    }),
                    e.jsxs("button", {
                      type: "button",
                      className: "btn btn-secondary btn-sm",
                      onClick: () => (m == null ? void 0 : m("referrals")),
                      children: [e.jsx(Ss, { size: 13 }), " Referrals"],
                    }),
                    e.jsxs("button", {
                      type: "button",
                      className: "btn btn-primary btn-sm",
                      onClick: () => (m == null ? void 0 : m("proxies")),
                      children: [
                        e.jsx(ws, { size: 13 }),
                        " Proxy Pool (",
                        ne,
                        ")",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: 16,
              },
              children: [
                e.jsxs("section", {
                  className: "card",
                  style: { padding: "20px" },
                  children: [
                    e.jsxs("div", {
                      className: "section-header",
                      style: { marginBottom: 14 },
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsxs("h2", {
                              className: "section-title",
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                              },
                              children: [
                                e.jsx(Lt, { size: 16, color: "#4A83FF" }),
                                "Revenue & Conversion Funnel",
                              ],
                            }),
                            e.jsx("p", {
                              className: "section-subtitle",
                              children:
                                "Free-to-Pro conversion and new free accounts in the last 24 hours.",
                            }),
                          ],
                        }),
                        e.jsxs("span", {
                          className: "pill",
                          style: {
                            background: "rgba(54, 201, 143, 0.14)",
                            borderColor: "rgba(54, 201, 143, 0.35)",
                            color: "#36C98F",
                            fontWeight: 700,
                          },
                          children: [S.conversionRate || 0, "% Conv."],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: 10,
                        marginBottom: 16,
                      },
                      children: [
                        e.jsxs("div", {
                          style: {
                            padding: "12px 14px",
                            borderRadius: 10,
                            background: "var(--surface-secondary)",
                            border: "1px solid var(--border)",
                          },
                          children: [
                            e.jsx("div", {
                              style: {
                                fontSize: 11.5,
                                color: "var(--text-muted)",
                                fontWeight: 600,
                              },
                              children: "New Free Accounts (24h)",
                            }),
                            e.jsx("div", {
                              style: {
                                fontSize: 22,
                                fontWeight: 700,
                                marginTop: 2,
                                color: "#60a5fa",
                              },
                              children: S.dailyActiveTrials || 0,
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          style: {
                            padding: "12px 14px",
                            borderRadius: 10,
                            background: "var(--surface-secondary)",
                            border: "1px solid var(--border)",
                          },
                          children: [
                            e.jsx("div", {
                              style: {
                                fontSize: 11.5,
                                color: "var(--text-muted)",
                                fontWeight: 600,
                              },
                              children: "Paid / Invited Users",
                            }),
                            e.jsx("div", {
                              style: {
                                fontSize: 22,
                                fontWeight: 700,
                                marginTop: 2,
                                color: "#fbbf24",
                              },
                              children: S.paidUsers || 0,
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          style: {
                            padding: "12px 14px",
                            borderRadius: 10,
                            background: "var(--surface-secondary)",
                            border: "1px solid var(--border)",
                          },
                          children: [
                            e.jsx("div", {
                              style: {
                                fontSize: 11.5,
                                color: "var(--text-muted)",
                                fontWeight: 600,
                              },
                              children: "Active vs Revoked Free Accounts",
                            }),
                            e.jsxs("div", {
                              style: {
                                fontSize: 16,
                                fontWeight: 700,
                                marginTop: 4,
                              },
                              children: [
                                e.jsxs("span", {
                                  style: { color: "#4ade80" },
                                  children: [S.activeTrials || 0, " active"],
                                }),
                                e.jsx("span", {
                                  style: {
                                    color: "var(--text-muted)",
                                    margin: "0 6px",
                                  },
                                  children: "·",
                                }),
                                e.jsxs("span", {
                                  style: { color: "#f87171" },
                                  children: [S.expiredTrials || 0, " revoked"],
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          style: {
                            padding: "12px 14px",
                            borderRadius: 10,
                            background: "var(--surface-secondary)",
                            border: "1px solid var(--border)",
                          },
                          children: [
                            e.jsx("div", {
                              style: {
                                fontSize: 11.5,
                                color: "var(--text-muted)",
                                fontWeight: 600,
                              },
                              children: "Messages Sent Platform-Wide",
                            }),
                            e.jsx("div", {
                              style: {
                                fontSize: 22,
                                fontWeight: 700,
                                marginTop: 2,
                              },
                              children: (
                                U.totalMessagesSent || 0
                              ).toLocaleString(),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (() => {
                      const s = Math.max(
                          1,
                          (S.totalTrials || 0) + (S.paidUsers || 0),
                        ),
                        t = Math.round(((S.paidUsers || 0) / s) * 100),
                        a = Math.round(((S.activeTrials || 0) / s) * 100),
                        n = Math.max(0, 100 - t - a);
                      return e.jsxs("div", {
                        children: [
                          e.jsxs("div", {
                            style: {
                              display: "flex",
                              justifyContent: "space-between",
                              fontSize: 11.5,
                              color: "var(--text-muted)",
                              marginBottom: 6,
                            },
                            children: [
                              e.jsxs("span", { children: ["Paid (", t, "%)"] }),
                              e.jsxs("span", {
                                children: ["Active Free (", a, "%)"],
                              }),
                              e.jsxs("span", {
                                children: ["Revoked (", n, "%)"],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            style: {
                              display: "flex",
                              height: 8,
                              borderRadius: 999,
                              overflow: "hidden",
                              background: "rgba(255,255,255,0.06)",
                            },
                            children: [
                              e.jsx("div", {
                                style: {
                                  width: `${t}%`,
                                  background: "#fbbf24",
                                },
                              }),
                              e.jsx("div", {
                                style: {
                                  width: `${a}%`,
                                  background: "#4A83FF",
                                },
                              }),
                              e.jsx("div", {
                                style: {
                                  width: `${n}%`,
                                  background: "rgba(248, 113, 113, 0.55)",
                                },
                              }),
                            ],
                          }),
                        ],
                      });
                    })(),
                  ],
                }),
                e.jsxs("section", {
                  className: "card",
                  style: {
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                  },
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsxs("div", {
                          className: "section-header",
                          style: { marginBottom: 14 },
                          children: [
                            e.jsxs("div", {
                              children: [
                                e.jsxs("h2", {
                                  className: "section-title",
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                  },
                                  children: [
                                    e.jsx(ws, { size: 16, color: "#36C98F" }),
                                    "Proxy Pool Health Monitor",
                                  ],
                                }),
                                e.jsx("p", {
                                  className: "section-subtitle",
                                  children:
                                    "Live REST proxy pool status, latency, and Discord reachability.",
                                }),
                              ],
                            }),
                            e.jsxs("button", {
                              type: "button",
                              className: "btn btn-primary btn-sm",
                              disabled: w,
                              onClick: xs,
                              children: [
                                e.jsx(L, {
                                  size: 13,
                                  className: w ? "spin" : "",
                                }),
                                w ? "Checking..." : "Check Now",
                              ],
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                            gap: 10,
                          },
                          children: [
                            e.jsxs("div", {
                              style: {
                                padding: "12px 14px",
                                borderRadius: 10,
                                background: "var(--surface-secondary)",
                                border: "1px solid var(--border)",
                              },
                              children: [
                                e.jsx("div", {
                                  style: {
                                    fontSize: 11.5,
                                    color: "var(--text-muted)",
                                    fontWeight: 600,
                                  },
                                  children: "Pooled Proxies",
                                }),
                                e.jsx("div", {
                                  style: {
                                    fontSize: 22,
                                    fontWeight: 700,
                                    marginTop: 2,
                                  },
                                  children: ne,
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              style: {
                                padding: "12px 14px",
                                borderRadius: 10,
                                background: "var(--surface-secondary)",
                                border: "1px solid var(--border)",
                              },
                              children: [
                                e.jsx("div", {
                                  style: {
                                    fontSize: 11.5,
                                    color: "var(--text-muted)",
                                    fontWeight: 600,
                                  },
                                  children: "Healthy",
                                }),
                                e.jsx("div", {
                                  style: {
                                    fontSize: 22,
                                    fontWeight: 700,
                                    marginTop: 2,
                                    color: "#36C98F",
                                  },
                                  children: h ? `${h.healthy}/${h.total}` : "—",
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              style: {
                                padding: "12px 14px",
                                borderRadius: 10,
                                background: "var(--surface-secondary)",
                                border: "1px solid var(--border)",
                              },
                              children: [
                                e.jsx("div", {
                                  style: {
                                    fontSize: 11.5,
                                    color: "var(--text-muted)",
                                    fontWeight: 600,
                                  },
                                  children: "Avg Latency",
                                }),
                                e.jsx("div", {
                                  style: {
                                    fontSize: 22,
                                    fontWeight: 700,
                                    marginTop: 2,
                                    color: "#60a5fa",
                                  },
                                  children: h ? `${h.avgLatencyMs}ms` : "—",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        flexWrap: "wrap",
                        paddingTop: 6,
                        borderTop: "1px solid var(--border)",
                      },
                      children: [
                        e.jsx("span", {
                          style: { fontSize: 12, color: "var(--text-muted)" },
                          children:
                            h != null && h.checkedAt
                              ? `Last checked: ${new Date(h.checkedAt).toLocaleTimeString()}`
                              : "Run a health check to test all proxies against Discord API.",
                        }),
                        e.jsx("button", {
                          type: "button",
                          className: "btn btn-ghost btn-sm",
                          onClick: () => (m == null ? void 0 : m("proxies")),
                          children: "Add / Remove Proxies →",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: 16,
              },
              children: [
                e.jsxs("section", {
                  className: "card",
                  style: { padding: "20px" },
                  children: [
                    e.jsxs("div", {
                      className: "section-header",
                      style: { marginBottom: 12 },
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsxs("h2", {
                              className: "section-title",
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                              },
                              children: [
                                e.jsx(Ss, { size: 16, color: "#fbbf24" }),
                                "Top Referrers Leaderboard",
                              ],
                            }),
                            e.jsx("p", {
                              className: "section-subtitle",
                              children:
                                "Users driving the most verified free account invites.",
                            }),
                          ],
                        }),
                        e.jsx("button", {
                          type: "button",
                          className: "btn btn-ghost btn-sm",
                          onClick: () => (m == null ? void 0 : m("referrals")),
                          children: "View All →",
                        }),
                      ],
                    }),
                    ke.length === 0
                      ? e.jsx("p", {
                          className: "empty-state",
                          children: "No referral invites recorded yet.",
                        })
                      : e.jsx("div", {
                          className: "account-list",
                          children: ke
                            .slice(0, 6)
                            .map((s, t) =>
                              e.jsxs(
                                "div",
                                {
                                  className: "account-item",
                                  style: { padding: "10px 12px" },
                                  children: [
                                    e.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 10,
                                        minWidth: 0,
                                      },
                                      children: [
                                        e.jsxs("span", {
                                          className: "pill mono",
                                          style: {
                                            fontSize: 11.5,
                                            fontWeight: 700,
                                            color:
                                              t === 0
                                                ? "#fbbf24"
                                                : "var(--text-secondary)",
                                          },
                                          children: ["#", t + 1],
                                        }),
                                        e.jsxs("div", {
                                          style: { minWidth: 0 },
                                          children: [
                                            e.jsxs("div", {
                                              style: {
                                                fontSize: 13.5,
                                                fontWeight: 600,
                                              },
                                              children: [
                                                s.name || s.email,
                                                s.discordUsername &&
                                                  e.jsxs("span", {
                                                    className: "mono",
                                                    style: {
                                                      fontSize: 11.5,
                                                      color:
                                                        "var(--text-muted)",
                                                      marginLeft: 6,
                                                    },
                                                    children: [
                                                      "@",
                                                      s.discordUsername,
                                                    ],
                                                  }),
                                              ],
                                            }),
                                            e.jsx("div", {
                                              className: "mono",
                                              style: {
                                                fontSize: 11.5,
                                                color: "var(--text-muted)",
                                              },
                                              children: s.referralCode,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs("span", {
                                      className: "pill",
                                      style: { fontSize: 12, flexShrink: 0 },
                                      children: [
                                        s.referralCount,
                                        " invited · +",
                                        s.referralCount * 200,
                                        " messages/day",
                                      ],
                                    }),
                                  ],
                                },
                                s.id,
                              ),
                            ),
                        }),
                  ],
                }),
                e.jsxs("section", {
                  className: "card",
                  style: { padding: "20px" },
                  children: [
                    e.jsxs("div", {
                      className: "section-header",
                      style: { marginBottom: 12 },
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsxs("h2", {
                              className: "section-title",
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                              },
                              children: [
                                e.jsx(bs, { size: 16, color: "#4A83FF" }),
                                "Recent Platform Activity",
                              ],
                            }),
                            e.jsx("p", {
                              className: "section-subtitle",
                              children:
                                "Latest campaign dispatches across all users.",
                            }),
                          ],
                        }),
                        e.jsx("button", {
                          type: "button",
                          className: "btn btn-ghost btn-sm",
                          onClick: () => (m == null ? void 0 : m("monitor")),
                          children: "Live Monitor →",
                        }),
                      ],
                    }),
                    A.length === 0
                      ? e.jsx("p", {
                          className: "empty-state",
                          children: "No recent campaign logs yet.",
                        })
                      : e.jsx("div", {
                          className: "account-list",
                          style: { maxHeight: 300, overflowY: "auto" },
                          children: A.slice(0, 8).map((s) =>
                            e.jsxs(
                              "div",
                              {
                                className: "account-item",
                                style: { padding: "9px 12px" },
                                children: [
                                  e.jsxs("div", {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 8,
                                      flexWrap: "wrap",
                                      minWidth: 0,
                                    },
                                    children: [
                                      e.jsx("span", {
                                        className: `status-dot ${s.status === "sent" ? "status-active" : s.status === "rate_limited" ? "status-paused" : "status-error"}`,
                                        children: s.status,
                                      }),
                                      e.jsx("strong", {
                                        style: { fontSize: 13 },
                                        children: s.campaignName,
                                      }),
                                      e.jsxs("span", {
                                        className: "mono",
                                        style: {
                                          fontSize: 11.5,
                                          color: "var(--text-muted)",
                                        },
                                        children: ["@", s.accountUsername],
                                      }),
                                    ],
                                  }),
                                  e.jsx("span", {
                                    className: "mono",
                                    style: {
                                      fontSize: 11,
                                      color: "var(--text-muted)",
                                      flexShrink: 0,
                                    },
                                    children: new Date(
                                      s.timestamp,
                                    ).toLocaleTimeString(),
                                  }),
                                ],
                              },
                              s.id,
                            ),
                          ),
                        }),
                  ],
                }),
              ],
            }),
          ],
        }),
      g === "proxies" &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs("section", {
              className: "card",
              children: [
                e.jsxs("div", {
                  className: "section-header",
                  style: { marginBottom: 14 },
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsx("h2", {
                          className: "section-title",
                          children: "Proxy Pool Health & Management",
                        }),
                        e.jsx("p", {
                          className: "section-subtitle",
                          children:
                            "Test, add, or remove REST proxies without editing code or restarting the server.",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: { display: "flex", gap: 8, flexWrap: "wrap" },
                      children: [
                        e.jsxs("button", {
                          type: "button",
                          className: "btn btn-primary btn-sm",
                          disabled: w,
                          onClick: xs,
                          children: [
                            e.jsx(L, { size: 13, className: w ? "spin" : "" }),
                            w ? "Testing All..." : "Run Health Check",
                          ],
                        }),
                        e.jsx("button", {
                          type: "button",
                          className: "btn btn-ghost btn-sm",
                          disabled: w,
                          onClick: lt,
                          children: "Reset Default Pool",
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                    gap: 10,
                    marginBottom: 16,
                  },
                  children: [
                    e.jsxs("div", {
                      style: {
                        padding: "12px 14px",
                        borderRadius: 10,
                        background: "var(--surface-secondary)",
                        border: "1px solid var(--border)",
                      },
                      children: [
                        e.jsx("div", {
                          style: {
                            fontSize: 11.5,
                            color: "var(--text-muted)",
                            fontWeight: 600,
                          },
                          children: "Active Pool Size",
                        }),
                        e.jsx("div", {
                          style: {
                            fontSize: 22,
                            fontWeight: 700,
                            marginTop: 2,
                          },
                          children: ne,
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: {
                        padding: "12px 14px",
                        borderRadius: 10,
                        background: "var(--surface-secondary)",
                        border: "1px solid var(--border)",
                      },
                      children: [
                        e.jsx("div", {
                          style: {
                            fontSize: 11.5,
                            color: "var(--text-muted)",
                            fontWeight: 600,
                          },
                          children: "Healthy Proxies",
                        }),
                        e.jsx("div", {
                          style: {
                            fontSize: 22,
                            fontWeight: 700,
                            marginTop: 2,
                            color: "#36C98F",
                          },
                          children: h ? h.healthy : "—",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: {
                        padding: "12px 14px",
                        borderRadius: 10,
                        background: "var(--surface-secondary)",
                        border: "1px solid var(--border)",
                      },
                      children: [
                        e.jsx("div", {
                          style: {
                            fontSize: 11.5,
                            color: "var(--text-muted)",
                            fontWeight: 600,
                          },
                          children: "Failed / Timeout",
                        }),
                        e.jsx("div", {
                          style: {
                            fontSize: 22,
                            fontWeight: 700,
                            marginTop: 2,
                            color: "#f87171",
                          },
                          children: h ? h.failed : "—",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: {
                        padding: "12px 14px",
                        borderRadius: 10,
                        background: "var(--surface-secondary)",
                        border: "1px solid var(--border)",
                      },
                      children: [
                        e.jsx("div", {
                          style: {
                            fontSize: 11.5,
                            color: "var(--text-muted)",
                            fontWeight: 600,
                          },
                          children: "Avg Latency",
                        }),
                        e.jsx("div", {
                          style: {
                            fontSize: 22,
                            fontWeight: 700,
                            marginTop: 2,
                            color: "#60a5fa",
                          },
                          children: h ? `${h.avgLatencyMs}ms` : "—",
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("form", {
                  onSubmit: it,
                  style: { display: "flex", flexDirection: "column", gap: 10 },
                  children: [
                    e.jsxs("label", {
                      className: "label",
                      htmlFor: "add-proxies-input",
                      children: [
                        "Add Proxies (one per line or comma-separated: ",
                        e.jsx("span", {
                          className: "mono",
                          children: "ip:port:user:pass",
                        }),
                        ", ",
                        e.jsx("span", {
                          className: "mono",
                          children: "ip:port",
                        }),
                        ", or ",
                        e.jsx("span", {
                          className: "mono",
                          children: "http://user:pass@ip:port",
                        }),
                        ")",
                      ],
                    }),
                    e.jsx("textarea", {
                      id: "add-proxies-input",
                      className: "input mono",
                      rows: 3,
                      placeholder: `45.38.107.97:6014:user:pass
198.23.243.226:6361:user:pass`,
                      value: q,
                      onChange: (s) => Re(s.target.value),
                    }),
                    e.jsx("div", {
                      style: { display: "flex", justifyContent: "flex-end" },
                      children: e.jsxs("button", {
                        type: "submit",
                        className: "btn btn-primary btn-sm",
                        disabled: w || !q.trim(),
                        children: [e.jsx(Cs, { size: 13 }), " Add to Pool"],
                      }),
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("section", {
              className: "card",
              children: [
                e.jsxs("div", {
                  className: "section-header",
                  style: { marginBottom: 14 },
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsxs("h2", {
                          className: "section-title",
                          children: ["Pooled Proxies (", ze.length, ")"],
                        }),
                        e.jsx("p", {
                          className: "section-subtitle",
                          children:
                            "Each connected Discord account deterministically hashes to a proxy in this pool.",
                        }),
                      ],
                    }),
                    e.jsx("input", {
                      className: "input",
                      style: { maxWidth: 240 },
                      placeholder: "Filter by IP or port...",
                      value: Pe,
                      onChange: (s) => $s(s.target.value),
                    }),
                  ],
                }),
                (() => {
                  const s = new Map(
                      ((h == null ? void 0 : h.results) || []).map((n) => [
                        n.entry,
                        n,
                      ]),
                    ),
                    t = Pe.trim().toLowerCase(),
                    a = ze.filter(
                      (n) => !t || n.host.toLowerCase().includes(t),
                    );
                  return a.length === 0
                    ? e.jsx("p", {
                        className: "empty-state",
                        children: "No proxies in pool match your filter.",
                      })
                    : e.jsx("div", {
                        className: "account-list",
                        style: { maxHeight: 460, overflowY: "auto" },
                        children: a.map((n, r) => {
                          const o = s.get(n.entry);
                          return e.jsxs(
                            "div",
                            {
                              className: "account-item",
                              style: {
                                padding: "10px 14px",
                                gap: 10,
                                flexWrap: "wrap",
                              },
                              children: [
                                e.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    flexWrap: "wrap",
                                  },
                                  children: [
                                    e.jsx("span", {
                                      className: "mono",
                                      style: { fontSize: 13, fontWeight: 600 },
                                      children: n.host,
                                    }),
                                    e.jsx("span", {
                                      className: "pill",
                                      style: { fontSize: 11 },
                                      children: n.hasAuth ? "Auth" : "No Auth",
                                    }),
                                    o
                                      ? o.ok
                                        ? e.jsxs("span", {
                                            className:
                                              "status-dot status-active",
                                            style: { fontSize: 12 },
                                            children: [
                                              "Healthy · ",
                                              o.latencyMs,
                                              "ms",
                                            ],
                                          })
                                        : e.jsxs("span", {
                                            className:
                                              "status-dot status-error",
                                            style: { fontSize: 12 },
                                            title: o.error,
                                            children: [
                                              "Failed (",
                                              o.error || `HTTP ${o.status}`,
                                              ")",
                                            ],
                                          })
                                      : e.jsx("span", {
                                          style: {
                                            fontSize: 12,
                                            color: "var(--text-muted)",
                                          },
                                          children: "Untested",
                                        }),
                                  ],
                                }),
                                e.jsxs("button", {
                                  type: "button",
                                  className: "btn btn-ghost btn-sm",
                                  style: { color: "#f87171" },
                                  disabled: w,
                                  onClick: () => rt(n.entry),
                                  children: [
                                    e.jsx(se, { size: 13 }),
                                    " Remove",
                                  ],
                                }),
                              ],
                            },
                            `${n.entry}-${r}`,
                          );
                        }),
                      });
                })(),
              ],
            }),
          ],
        }),
      j &&
        e.jsxs("div", {
          style: {
            padding: "16px 18px",
            borderRadius: 12,
            background: "rgba(34, 197, 94, 0.09)",
            border: "1px solid rgba(34, 197, 94, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          },
          children: [
            e.jsxs("div", {
              style: { fontSize: 13 },
              children: [
                e.jsx("div", {
                  style: { fontWeight: 700, color: "#4ade80", marginBottom: 4 },
                  children: "Credentials Generated (shown once)",
                }),
                e.jsxs("div", {
                  className: "mono",
                  children: ["Email: ", j.email],
                }),
                e.jsxs("div", {
                  className: "mono",
                  children: ["Password: ", j.password],
                }),
                e.jsxs("div", {
                  className: "mono",
                  style: { fontSize: 12, color: "var(--text-secondary)" },
                  children: ["IP Lock: ", j.boundIp],
                }),
                e.jsxs("div", {
                  className: "mono",
                  style: { fontSize: 12, color: "var(--text-secondary)" },
                  children: ["Duration: ", j.expires, " · Limit: ", j.limit],
                }),
              ],
            }),
            e.jsxs("button", {
              type: "button",
              className: "btn btn-secondary btn-sm",
              onClick: St,
              children: [
                cs
                  ? e.jsx(Ut, { size: 14, color: "#4ade80" })
                  : e.jsx(At, { size: 14 }),
                cs ? "Copied" : "Copy Invite",
              ],
            }),
          ],
        }),
      g === "tickets" &&
        e.jsxs("section", {
          className: "card anim-fade-up",
          style: { padding: "20px" },
          children: [
            e.jsxs("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
                marginBottom: 14,
              },
              children: [
                e.jsxs("div", {
                  style: {
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                    alignItems: "center",
                  },
                  children: [
                    e.jsxs("div", {
                      style: { position: "relative" },
                      children: [
                        e.jsx(Ce, {
                          size: 14,
                          color: "#71717a",
                          style: {
                            position: "absolute",
                            left: 10,
                            top: "50%",
                            transform: "translateY(-50%)",
                          },
                        }),
                        e.jsx("input", {
                          type: "text",
                          className: "input",
                          placeholder: "Search ID, email, @user, subject…",
                          value: Je,
                          onChange: (s) => {
                            (Qs(s.target.value), R(1));
                          },
                          style: {
                            paddingLeft: 30,
                            paddingTop: 7,
                            paddingBottom: 7,
                            width: 220,
                          },
                        }),
                      ],
                    }),
                    e.jsxs("select", {
                      className: "select",
                      style: {
                        width: "auto",
                        padding: "7px 10px",
                        fontSize: 12.5,
                      },
                      value: he,
                      onChange: (s) => {
                        (Ks(s.target.value), R(1));
                      },
                      children: [
                        e.jsx("option", {
                          value: "all",
                          children: "All Types",
                        }),
                        e.jsx("option", {
                          value: "access",
                          children: "Ask Access",
                        }),
                        e.jsx("option", {
                          value: "support",
                          children: "Support",
                        }),
                      ],
                    }),
                    e.jsxs("select", {
                      className: "select",
                      style: {
                        width: "auto",
                        padding: "7px 10px",
                        fontSize: 12.5,
                      },
                      value: fe,
                      onChange: (s) => {
                        (Xs(s.target.value), R(1));
                      },
                      children: [
                        e.jsx("option", {
                          value: "newest",
                          children: "Newest",
                        }),
                        e.jsx("option", {
                          value: "oldest",
                          children: "Oldest",
                        }),
                        e.jsx("option", {
                          value: "updated",
                          children: "Recently Updated",
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsx("div", {
                  className: "segmented",
                  style: { width: "auto" },
                  children: [
                    { k: "all", label: `All (${b.all})` },
                    { k: "open", label: `Open (${b.open})` },
                    { k: "replied", label: `Replied (${b.replied})` },
                    { k: "approved", label: `Approved (${b.approved})` },
                    { k: "closed", label: `Closed (${b.closed})` },
                  ].map((s) =>
                    e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `segmented-btn ${ye === s.k ? "active" : ""}`,
                        style: { padding: "5px 10px", fontSize: 12 },
                        onClick: () => {
                          (Zs(s.k), R(1));
                        },
                        children: s.label,
                      },
                      s.k,
                    ),
                  ),
                }),
              ],
            }),
            e.jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 10,
                padding: "8px 12px",
                borderRadius: 8,
                background: y.length > 0 ? "#1C2D4D" : "#111111",
                border:
                  y.length > 0 ? "1px solid #4A83FF" : "1px solid #262626",
                marginBottom: 14,
                fontSize: 12.5,
              },
              children: [
                e.jsxs("label", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    cursor: "pointer",
                  },
                  children: [
                    e.jsx("input", {
                      type: "checkbox",
                      checked: vs,
                      onChange: It,
                    }),
                    e.jsx("span", {
                      children:
                        y.length > 0
                          ? `${y.length} ticket(s) selected`
                          : "Select all visible tickets",
                    }),
                  ],
                }),
                y.length > 0 &&
                  e.jsxs("div", {
                    style: { display: "flex", gap: 8, flexWrap: "wrap" },
                    children: [
                      e.jsxs("button", {
                        type: "button",
                        className: "btn btn-secondary btn-sm",
                        disabled: P,
                        onClick: ft,
                        children: [e.jsx(L, { size: 13 }), " Reopen Selected"],
                      }),
                      e.jsxs("button", {
                        type: "button",
                        className: "btn btn-secondary btn-sm",
                        disabled: P,
                        onClick: vt,
                        children: [e.jsx(ks, { size: 13 }), " Close Selected"],
                      }),
                      e.jsxs("button", {
                        type: "button",
                        className: "btn btn-danger btn-sm",
                        disabled: P,
                        onClick: jt,
                        children: [e.jsx(se, { size: 13 }), " Delete Selected"],
                      }),
                      e.jsx("button", {
                        type: "button",
                        className: "btn btn-secondary btn-sm",
                        onClick: () => k([]),
                        children: "Clear",
                      }),
                    ],
                  }),
              ],
            }),
            z.length === 0
              ? e.jsx("div", {
                  className: "empty-box",
                  children: "No tickets match your current filters.",
                })
              : e.jsxs("div", {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: 16,
                    alignItems: "start",
                  },
                  children: [
                    e.jsxs("div", {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      },
                      children: [
                        e.jsx("div", {
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                            maxHeight: 540,
                            overflowY: "auto",
                            paddingRight: 2,
                          },
                          children: gs.map((s) => {
                            const t = (d == null ? void 0 : d.id) === s.id,
                              a = y.includes(s.id),
                              n = N.find((r) => {
                                var o, c;
                                return (
                                  (s.userId && r.id === s.userId) ||
                                  (s.discordId &&
                                    r.discordId === s.discordId) ||
                                  ((o = r.email) == null
                                    ? void 0
                                    : o.toLowerCase()) ===
                                    ((c = s.email) == null
                                      ? void 0
                                      : c.toLowerCase())
                                );
                              });
                            return e.jsxs(
                              "div",
                              {
                                onClick: () => {
                                  (es(s.id),
                                    V(""),
                                    ge(!1),
                                    s.unreadByAdmin &&
                                      p
                                        .adminUpdateTicket(s.id, {
                                          action: "mark_read",
                                        })
                                        .then(u)
                                        .catch(() => {}));
                                },
                                style: {
                                  padding: "12px 13px",
                                  borderRadius: 10,
                                  cursor: "pointer",
                                  background: t
                                    ? "rgba(76, 131, 245, 0.12)"
                                    : "#1B1B1B",
                                  border: t
                                    ? "1px solid rgba(76, 131, 245, 0.55)"
                                    : "1px solid var(--border-subtle)",
                                  display: "flex",
                                  alignItems: "flex-start",
                                  gap: 10,
                                  transition: "border-color 0.15s ease",
                                },
                                children: [
                                  e.jsx("input", {
                                    type: "checkbox",
                                    checked: a,
                                    onClick: (r) => r.stopPropagation(),
                                    onChange: () => Nt(s.id),
                                    style: { marginTop: 4 },
                                  }),
                                  e.jsxs("div", {
                                    style: { minWidth: 0, flex: 1 },
                                    children: [
                                      e.jsxs("div", {
                                        style: {
                                          display: "flex",
                                          justifyContent: "space-between",
                                          alignItems: "center",
                                          gap: 6,
                                          marginBottom: 4,
                                        },
                                        children: [
                                          e.jsxs("span", {
                                            className: "mono",
                                            style: {
                                              fontSize: 11.5,
                                              color: "#93c5fd",
                                              fontWeight: 600,
                                              display: "inline-flex",
                                              alignItems: "center",
                                              gap: 6,
                                            },
                                            children: [
                                              s.unreadByAdmin &&
                                                e.jsx("span", {
                                                  title: "Unread user message",
                                                  style: {
                                                    width: 7,
                                                    height: 7,
                                                    borderRadius: "50%",
                                                    background:
                                                      "var(--accent-blue)",
                                                    display: "inline-block",
                                                  },
                                                }),
                                              s.id,
                                            ],
                                          }),
                                          e.jsx("span", {
                                            className: `status-dot ${s.status === "approved" ? "status-active" : s.status === "open" || s.status === "replied" ? "status-paused" : "status-idle"}`,
                                            style: { fontSize: 10.5 },
                                            children: s.status.toUpperCase(),
                                          }),
                                        ],
                                      }),
                                      e.jsx("div", {
                                        style: {
                                          fontWeight: 600,
                                          fontSize: 13.5,
                                          whiteSpace: "nowrap",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis",
                                        },
                                        children: s.subject,
                                      }),
                                      e.jsxs("div", {
                                        className: "mono",
                                        style: {
                                          fontSize: 11.5,
                                          color: "var(--text-muted)",
                                          marginTop: 2,
                                          whiteSpace: "nowrap",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis",
                                        },
                                        children: [
                                          n != null && n.discordUsername
                                            ? `@${n.discordUsername} · `
                                            : "",
                                          s.email,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              s.id,
                            );
                          }),
                        }),
                        _ > 1 &&
                          e.jsxs("div", {
                            style: {
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: 8,
                              paddingTop: 4,
                            },
                            children: [
                              e.jsx("button", {
                                type: "button",
                                className: "btn btn-secondary btn-sm",
                                disabled: G <= 1,
                                onClick: () => R((s) => Math.max(1, s - 1)),
                                children: "Prev",
                              }),
                              e.jsxs("span", {
                                className: "mono",
                                style: {
                                  fontSize: 11.5,
                                  color: "var(--text-muted)",
                                },
                                children: ["Page ", G, " / ", _],
                              }),
                              e.jsx("button", {
                                type: "button",
                                className: "btn btn-secondary btn-sm",
                                disabled: G >= _,
                                onClick: () => R((s) => Math.min(_, s + 1)),
                                children: "Next",
                              }),
                            ],
                          }),
                      ],
                    }),
                    d &&
                      (() => {
                        const s = N.find((r) => {
                            var o, c;
                            return (
                              (d.userId && r.id === d.userId) ||
                              (d.discordId && r.discordId === d.discordId) ||
                              ((o = r.email) == null
                                ? void 0
                                : o.toLowerCase()) ===
                                ((c = d.email) == null
                                  ? void 0
                                  : c.toLowerCase())
                            );
                          }),
                          t =
                            s != null && s.discordUsername
                              ? `@${s.discordUsername}`
                              : (s == null ? void 0 : s.name) || d.email,
                          a = (s == null ? void 0 : s.avatar) || "",
                          n =
                            Array.isArray(d.messages) && d.messages.length > 0
                              ? d.messages
                              : [
                                  {
                                    id: `${d.id}-init`,
                                    author: t,
                                    avatar: a,
                                    role: "user",
                                    content: d.message,
                                    timestamp: d.createdAt,
                                  },
                                  ...(d.adminReply
                                    ? [
                                        {
                                          id: `${d.id}-reply`,
                                          author: "Owlcast Admin",
                                          avatar: "",
                                          role: "admin",
                                          content: d.adminReply,
                                          timestamp: d.updatedAt || d.createdAt,
                                        },
                                      ]
                                    : []),
                                ];
                        return e.jsxs("div", {
                          style: {
                            borderRadius: 14,
                            background: "#171717",
                            border: "1px solid #262626",
                            display: "flex",
                            flexDirection: "column",
                            overflow: "hidden",
                          },
                          children: [
                            e.jsxs("div", {
                              style: {
                                padding: "14px 18px",
                                background: "#1B1B1B",
                                borderBottom: "1px solid #262626",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: 12,
                                flexWrap: "wrap",
                              },
                              children: [
                                e.jsxs("div", {
                                  style: { minWidth: 0, flex: 1 },
                                  children: [
                                    e.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        flexWrap: "wrap",
                                      },
                                      children: [
                                        e.jsx(Tt, {
                                          size: 17,
                                          color: "#7c8598",
                                        }),
                                        e.jsx("span", {
                                          style: {
                                            fontWeight: 700,
                                            fontSize: 15.5,
                                            color: "#f5f7fc",
                                          },
                                          children: d.subject,
                                        }),
                                        e.jsx("span", {
                                          className: "stat-chip mono",
                                          style: { fontSize: 11 },
                                          children: d.id,
                                        }),
                                        e.jsx("span", {
                                          className: "pill-tag",
                                          style: {
                                            marginBottom: 0,
                                            fontSize: 11,
                                          },
                                          children:
                                            d.category === "support"
                                              ? "Support"
                                              : "Ask Access",
                                        }),
                                        e.jsx("span", {
                                          className: `status-dot ${d.status === "approved" ? "status-active" : d.status === "open" ? "status-paused" : "status-idle"}`,
                                          children: d.status.toUpperCase(),
                                        }),
                                      ],
                                    }),
                                    e.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        marginTop: 6,
                                        flexWrap: "wrap",
                                      },
                                      children: [
                                        a &&
                                          e.jsx("img", {
                                            src: a,
                                            alt: t,
                                            style: {
                                              width: 18,
                                              height: 18,
                                              borderRadius: "50%",
                                              objectFit: "cover",
                                            },
                                          }),
                                        e.jsx("span", {
                                          style: {
                                            fontSize: 12.5,
                                            color: "#a0a8b8",
                                            fontWeight: 500,
                                          },
                                          children: t,
                                        }),
                                        e.jsxs("span", {
                                          className: "mono",
                                          style: {
                                            fontSize: 11.5,
                                            color: "#7c8598",
                                          },
                                          children: ["(", d.email, ")"],
                                        }),
                                        s &&
                                          e.jsx("span", {
                                            className: "pill-tag",
                                            style: {
                                              marginBottom: 0,
                                              fontSize: 10.5,
                                              padding: "2px 7px",
                                              color:
                                                s.plan === "PREMIUM"
                                                  ? "#D8AC55"
                                                  : s.plan === "PENDING"
                                                    ? "#f59e0b"
                                                    : "#36C98F",
                                              borderColor:
                                                s.plan === "PENDING"
                                                  ? "rgba(245, 158, 11, 0.35)"
                                                  : "rgba(54, 201, 143, 0.3)",
                                            },
                                            children: Rs(s.plan),
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs("div", {
                                  style: { display: "flex", gap: 6 },
                                  children: [
                                    d.status === "closed"
                                      ? e.jsxs("button", {
                                          type: "button",
                                          className: "btn btn-secondary btn-sm",
                                          onClick: () => yt(d),
                                          children: [
                                            e.jsx(L, { size: 13 }),
                                            " Reopen",
                                          ],
                                        })
                                      : e.jsxs("button", {
                                          type: "button",
                                          className: "btn btn-secondary btn-sm",
                                          onClick: () => ht(d),
                                          children: [
                                            e.jsx(ks, { size: 13 }),
                                            " Close",
                                          ],
                                        }),
                                    e.jsx("button", {
                                      type: "button",
                                      className: "btn btn-danger btn-sm",
                                      onClick: () =>
                                        I({
                                          title: `Delete Ticket ${d.id}?`,
                                          message: `Permanently delete ticket from ${d.email}?`,
                                          confirmLabel: "Delete Ticket",
                                          onConfirm: () => {
                                            (I(null), gt(d));
                                          },
                                        }),
                                      children: e.jsx(se, { size: 13 }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx("div", {
                              style: {
                                padding: "16px 18px",
                                background: "#111111",
                                display: "flex",
                                flexDirection: "column",
                                gap: 16,
                                maxHeight: 340,
                                overflowY: "auto",
                              },
                              children: n.map((r) => {
                                const o = r.role === "admin",
                                  c = r.avatar || (o ? "" : a),
                                  O = (r.author || "?")
                                    .replace(/^@/, "")
                                    .slice(0, 2)
                                    .toUpperCase();
                                return e.jsxs(
                                  "div",
                                  {
                                    style: {
                                      display: "flex",
                                      gap: 12,
                                      alignItems: "flex-start",
                                    },
                                    children: [
                                      c
                                        ? e.jsx("img", {
                                            src: c,
                                            alt: r.author,
                                            style: {
                                              width: 38,
                                              height: 38,
                                              borderRadius: "50%",
                                              objectFit: "cover",
                                              flexShrink: 0,
                                              border: o
                                                ? "1.5px solid #5865F2"
                                                : "1px solid #262626",
                                            },
                                          })
                                        : e.jsx("div", {
                                            style: {
                                              width: 38,
                                              height: 38,
                                              borderRadius: "50%",
                                              background: o
                                                ? "#5865F2"
                                                : "#262626",
                                              color: "#ffffff",
                                              fontSize: 12.5,
                                              fontWeight: 700,
                                              display: "flex",
                                              alignItems: "center",
                                              justifyContent: "center",
                                              flexShrink: 0,
                                            },
                                            children: O,
                                          }),
                                      e.jsxs("div", {
                                        style: { minWidth: 0, flex: 1 },
                                        children: [
                                          e.jsxs("div", {
                                            style: {
                                              display: "flex",
                                              alignItems: "center",
                                              gap: 8,
                                              flexWrap: "wrap",
                                            },
                                            children: [
                                              e.jsx("span", {
                                                style: {
                                                  fontWeight: 600,
                                                  fontSize: 14,
                                                  color: o
                                                    ? "#93c5fd"
                                                    : "#f5f7fc",
                                                },
                                                children: r.author,
                                              }),
                                              e.jsx("span", {
                                                style: {
                                                  fontSize: 10,
                                                  fontWeight: 700,
                                                  padding: "1px 6px",
                                                  borderRadius: 4,
                                                  background: o
                                                    ? "#5865F2"
                                                    : "#262626",
                                                  color: o
                                                    ? "#ffffff"
                                                    : "#a0a8b8",
                                                  letterSpacing: "0.03em",
                                                },
                                                children: o
                                                  ? "ADMIN"
                                                  : "DISCORD",
                                              }),
                                              e.jsx("span", {
                                                style: {
                                                  fontSize: 11.5,
                                                  color: "#7c8598",
                                                },
                                                children: new Date(
                                                  r.timestamp,
                                                ).toLocaleString(),
                                              }),
                                            ],
                                          }),
                                          e.jsx("div", {
                                            style: {
                                              marginTop: 4,
                                              fontSize: 14,
                                              color: "#dcdfe6",
                                              lineHeight: 1.55,
                                              whiteSpace: "pre-wrap",
                                              wordBreak: "break-word",
                                            },
                                            children: r.content,
                                          }),
                                        ],
                                      }),
                                    ],
                                  },
                                  r.id,
                                );
                              }),
                            }),
                            e.jsxs("div", {
                              style: {
                                padding: "12px 18px",
                                background: "#171717",
                                borderTop: "1px solid #262626",
                                display: "flex",
                                flexDirection: "column",
                                gap: 10,
                              },
                              children: [
                                e.jsx("div", {
                                  style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                    gap: 8,
                                  },
                                  children: e.jsx("span", {
                                    style: {
                                      fontSize: 12,
                                      fontWeight: 600,
                                      color: "var(--text-secondary)",
                                    },
                                    children:
                                      "Discord Access Grant (no password generated — user logs in via Discord)",
                                  }),
                                }),
                                e.jsxs("div", {
                                  className: "form-row",
                                  style: {
                                    gridTemplateColumns:
                                      "repeat(auto-fit, minmax(120px, 1fr))",
                                    gap: 10,
                                  },
                                  children: [
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("label", {
                                          style: {
                                            fontSize: 11,
                                            color: "var(--text-muted)",
                                            display: "block",
                                            marginBottom: 4,
                                          },
                                          children: "Plan",
                                        }),
                                        e.jsxs("select", {
                                          className: "select",
                                          style: {
                                            padding: "7px 10px",
                                            fontSize: 12.5,
                                          },
                                          value: ve,
                                          onChange: (r) => {
                                            (tt(r.target.value),
                                              r.target.value === "PREMIUM" &&
                                                as("14"));
                                          },
                                          children: [
                                            e.jsx("option", {
                                              value: "INVITED",
                                              children: "Standard",
                                            }),
                                            e.jsx("option", {
                                              value: "PREMIUM",
                                              children: "Pro ($4.99/2w)",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("label", {
                                          style: {
                                            fontSize: 11,
                                            color: "var(--text-muted)",
                                            display: "block",
                                            marginBottom: 4,
                                          },
                                          children: "Duration",
                                        }),
                                        e.jsxs("select", {
                                          className: "select",
                                          style: {
                                            padding: "7px 10px",
                                            fontSize: 12.5,
                                          },
                                          value: ts,
                                          onChange: (r) => as(r.target.value),
                                          children: [
                                            e.jsx("option", {
                                              value: "1",
                                              children: "1 Day",
                                            }),
                                            e.jsx("option", {
                                              value: "7",
                                              children: "7 Days",
                                            }),
                                            e.jsx("option", {
                                              value: "14",
                                              children: "14 Days (2w)",
                                            }),
                                            e.jsx("option", {
                                              value: "30",
                                              children: "30 Days",
                                            }),
                                            e.jsx("option", {
                                              value: "0",
                                              children: "Lifetime",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("label", {
                                          style: {
                                            fontSize: 11,
                                            color: "var(--text-muted)",
                                            display: "block",
                                            marginBottom: 4,
                                          },
                                          children: "Daily Limit (0 = ∞)",
                                        }),
                                        e.jsx("input", {
                                          type: "number",
                                          min: 0,
                                          className: "input",
                                          style: {
                                            padding: "7px 10px",
                                            fontSize: 12.5,
                                          },
                                          value: ns,
                                          onChange: (r) => st(r.target.value),
                                        }),
                                      ],
                                    }),
                                    e.jsx("div", {
                                      style: {
                                        display: "flex",
                                        alignItems: "flex-end",
                                      },
                                      children: e.jsxs("button", {
                                        type: "button",
                                        className: "btn btn-primary btn-sm",
                                        disabled: d.status === "approved",
                                        style: { width: "100%", minHeight: 34 },
                                        onClick: () => ut(d),
                                        title:
                                          d.status === "approved"
                                            ? "Already approved — manage plan changes in Users & Invites"
                                            : "Approve access for this user",
                                        children: [
                                          e.jsx(Ns, { size: 13 }),
                                          d.status === "approved"
                                            ? "Already Approved"
                                            : "Approve Access",
                                        ],
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              style: {
                                padding: "12px 16px 14px",
                                background: "#171717",
                                borderTop: "1px solid #242424",
                                display: "flex",
                                flexDirection: "column",
                                gap: 8,
                              },
                              children: [
                                ss &&
                                  e.jsx("div", {
                                    style: {
                                      display: "flex",
                                      gap: 6,
                                      flexWrap: "wrap",
                                    },
                                    children: Yt.map((r, o) =>
                                      e.jsxs(
                                        "button",
                                        {
                                          type: "button",
                                          className: "btn btn-secondary btn-sm",
                                          style: {
                                            fontSize: 11.5,
                                            padding: "4px 10px",
                                          },
                                          onClick: () => {
                                            (V(r), ge(!1));
                                          },
                                          children: ["Quick Reply #", o + 1],
                                        },
                                        o,
                                      ),
                                    ),
                                  }),
                                e.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "6px 10px",
                                    borderRadius: 10,
                                    background: "#1B1B1B",
                                    border: "1px solid #303030",
                                  },
                                  children: [
                                    e.jsx("button", {
                                      type: "button",
                                      title: "Quick replies",
                                      onClick: () => ge((r) => !r),
                                      style: {
                                        width: 30,
                                        height: 30,
                                        borderRadius: "50%",
                                        border: "none",
                                        background: ss ? "#4C83F5" : "#2a3040",
                                        color: "#f5f7fc",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        flexShrink: 0,
                                      },
                                      children: e.jsx(Cs, { size: 16 }),
                                    }),
                                    e.jsx("textarea", {
                                      rows: 1,
                                      placeholder: `Message ${t}`,
                                      value: H,
                                      onChange: (r) => V(r.target.value),
                                      onKeyDown: (r) => {
                                        r.key === "Enter" &&
                                          !r.shiftKey &&
                                          (r.preventDefault(),
                                          H.trim() && hs(d));
                                      },
                                      style: {
                                        flex: 1,
                                        background: "transparent",
                                        border: "none",
                                        outline: "none",
                                        color: "#f5f7fc",
                                        fontSize: 14,
                                        lineHeight: 1.45,
                                        resize: "none",
                                        padding: "6px 4px",
                                        minHeight: 32,
                                        maxHeight: 110,
                                      },
                                    }),
                                    e.jsxs("button", {
                                      type: "button",
                                      className: "btn btn-primary btn-sm",
                                      disabled: !H.trim(),
                                      onClick: () => hs(d),
                                      style: {
                                        minHeight: 32,
                                        padding: "0 12px",
                                        flexShrink: 0,
                                      },
                                      children: [
                                        e.jsx(Is, { size: 13 }),
                                        "Send",
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        });
                      })(),
                  ],
                }),
          ],
        }),
      g === "users" &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs("section", {
              className: "card anim-fade-up",
              children: [
                e.jsx("h3", {
                  className: "card-title",
                  style: { marginBottom: 14 },
                  children: "Invite User (Generates Random Password)",
                }),
                e.jsxs("form", {
                  onSubmit: ot,
                  children: [
                    e.jsxs("div", {
                      className: "form-row",
                      children: [
                        e.jsxs("div", {
                          className: "form-group",
                          children: [
                            e.jsx("label", {
                              className: "form-label",
                              children: "User Email",
                            }),
                            e.jsx("input", {
                              type: "email",
                              className: "input",
                              placeholder: "friend@gmail.com",
                              value: De,
                              onChange: (s) => Le(s.target.value),
                              required: !0,
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "form-group",
                          children: [
                            e.jsx("label", {
                              className: "form-label",
                              children: "Display Name (optional)",
                            }),
                            e.jsx("input", {
                              type: "text",
                              className: "input",
                              placeholder: "e.g. Member",
                              value: Ue,
                              onChange: (s) => Ae(s.target.value),
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "form-row",
                      children: [
                        e.jsxs("div", {
                          className: "form-group",
                          children: [
                            e.jsx("label", {
                              className: "form-label",
                              children: "Invite Duration (Auto-Revoke)",
                            }),
                            e.jsxs("select", {
                              className: "select",
                              value: E,
                              onChange: (s) => Es(s.target.value),
                              children: [
                                e.jsx("option", {
                                  value: "1",
                                  children: "1 Day",
                                }),
                                e.jsx("option", {
                                  value: "7",
                                  children: "7 Days",
                                }),
                                e.jsx("option", {
                                  value: "30",
                                  children: "30 Days",
                                }),
                                e.jsx("option", {
                                  value: "0",
                                  children: "Lifetime (Never expires)",
                                }),
                                e.jsx("option", {
                                  value: "custom",
                                  children: "Custom Days…",
                                }),
                              ],
                            }),
                          ],
                        }),
                        E === "custom"
                          ? e.jsxs("div", {
                              className: "form-group",
                              children: [
                                e.jsx("label", {
                                  className: "form-label",
                                  children: "Custom Days",
                                }),
                                e.jsx("input", {
                                  type: "number",
                                  min: 1,
                                  max: 3650,
                                  className: "input",
                                  value: $e,
                                  onChange: (s) => Ms(s.target.value),
                                  required: !0,
                                }),
                              ],
                            })
                          : e.jsxs("div", {
                              className: "form-group",
                              children: [
                                e.jsx("label", {
                                  className: "form-label",
                                  children:
                                    "Daily Message Limit (0 = Unlimited)",
                                }),
                                e.jsx("input", {
                                  type: "number",
                                  min: 0,
                                  className: "input",
                                  placeholder: "0 for Unlimited",
                                  value: ie,
                                  onChange: (s) => re(s.target.value),
                                }),
                              ],
                            }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "form-row",
                      children: [
                        E === "custom" &&
                          e.jsxs("div", {
                            className: "form-group",
                            children: [
                              e.jsx("label", {
                                className: "form-label",
                                children: "Daily Message Limit (0 = Unlimited)",
                              }),
                              e.jsx("input", {
                                type: "number",
                                min: 0,
                                className: "input",
                                placeholder: "0 for Unlimited",
                                value: ie,
                                onChange: (s) => re(s.target.value),
                              }),
                            ],
                          }),
                        e.jsxs("div", {
                          className: "form-group",
                          children: [
                            e.jsx("label", {
                              className: "form-label",
                              children: "Bind to IP Address (optional)",
                            }),
                            e.jsx("input", {
                              type: "text",
                              className: "input mono",
                              placeholder: "Leave blank for any IP",
                              value: Te,
                              onChange: (s) => We(s.target.value),
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("button", {
                      type: "submit",
                      className: "btn btn-primary",
                      disabled: is,
                      children: [
                        e.jsx(Wt, { size: 15 }),
                        is
                          ? "Generating…"
                          : "Invite & Generate Random Password",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("section", {
              className: "card anim-fade-up",
              children: [
                e.jsxs("div", {
                  className: "card-header",
                  style: { flexWrap: "wrap" },
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsxs("h3", {
                          className: "card-title",
                          children: ["Authorized Users (", Se.length, ")"],
                        }),
                        e.jsx("p", {
                          className: "card-subtitle",
                          children:
                            "Manage invite durations, daily limits, and access.",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: {
                        display: "flex",
                        gap: 8,
                        flexWrap: "wrap",
                        alignItems: "center",
                      },
                      children: [
                        e.jsxs("div", {
                          style: { position: "relative" },
                          children: [
                            e.jsx(Ce, {
                              size: 14,
                              color: "#71717a",
                              style: {
                                position: "absolute",
                                left: 10,
                                top: "50%",
                                transform: "translateY(-50%)",
                              },
                            }),
                            e.jsx("input", {
                              type: "text",
                              className: "input",
                              placeholder: "Search email or name…",
                              value: Ee,
                              onChange: (s) => Bs(s.target.value),
                              style: {
                                paddingLeft: 30,
                                paddingTop: 7,
                                paddingBottom: 7,
                                width: 200,
                              },
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className: "segmented",
                          style: { width: "auto" },
                          children: [
                            "all",
                            "active",
                            "premium",
                            "revoked",
                            "expired",
                          ].map((s) =>
                            e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `segmented-btn ${M === s ? "active" : ""}`,
                                style: { padding: "5px 10px", fontSize: 12 },
                                onClick: () => Fs(s),
                                children:
                                  s === "premium"
                                    ? "Pro"
                                    : s.charAt(0).toUpperCase() + s.slice(1),
                              },
                              s,
                            ),
                          ),
                        }),
                        e.jsxs("button", {
                          type: "button",
                          className: "btn btn-secondary btn-sm",
                          onClick: kt,
                          title: "Export all users to CSV",
                          children: [e.jsx($t, { size: 13 }), "CSV"],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsx("div", {
                  className: "campaign-list",
                  children:
                    Se.length === 0
                      ? e.jsx("div", {
                          className: "empty-box",
                          children: "No matching users found.",
                        })
                      : Se.map((s) => {
                          const t = s.role === "admin",
                            a = te(s.expiresAt),
                            n = a === "Expired",
                            r = Hs === s.id,
                            o = Vs === s.id;
                          return e.jsxs(
                            "div",
                            {
                              className: "campaign-item",
                              children: [
                                e.jsxs("div", {
                                  className: "campaign-top",
                                  children: [
                                    e.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 10,
                                        flexWrap: "wrap",
                                      },
                                      children: [
                                        e.jsx("img", {
                                          src: s.avatar,
                                          alt: s.name,
                                          className: "user-avatar",
                                        }),
                                        e.jsx("strong", { children: s.name }),
                                        e.jsx("span", {
                                          className: "mono",
                                          style: {
                                            fontSize: 12.5,
                                            color: "var(--text-secondary)",
                                          },
                                          children: s.email,
                                        }),
                                        e.jsx("span", {
                                          className: `status-dot ${t ? "status-active" : s.plan === "PREMIUM" ? "status-paused" : "status-idle"}`,
                                          children: t
                                            ? "ADMIN"
                                            : s.plan === "PREMIUM"
                                              ? e.jsxs("span", {
                                                  style: {
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    gap: 4,
                                                  },
                                                  children: [
                                                    e.jsx(zs, { size: 11 }),
                                                    "PRO",
                                                  ],
                                                })
                                              : s.plan === "FREE" ||
                                                  s.plan === "TRIAL"
                                                ? "FREE"
                                                : "INVITED",
                                        }),
                                        s.revoked &&
                                          e.jsx("span", {
                                            className:
                                              "status-dot status-error",
                                            children: "Revoked",
                                          }),
                                        !t &&
                                          e.jsxs("span", {
                                            className: `stat-chip mono ${n ? "status-error" : ""}`,
                                            style: { fontSize: 11.5 },
                                            children: [
                                              e.jsx(Et, { size: 12 }),
                                              a,
                                            ],
                                          }),
                                        e.jsxs("span", {
                                          className: "stat-chip mono",
                                          style: { fontSize: 11.5 },
                                          children: [
                                            "Limit: ",
                                            s.dailyLimit > 0
                                              ? `${s.dailyLimit}/d`
                                              : "∞",
                                          ],
                                        }),
                                        s.boundIp &&
                                          e.jsxs("span", {
                                            className: "stat-chip mono",
                                            style: { fontSize: 11.5 },
                                            children: ["IP: ", s.boundIp],
                                          }),
                                      ],
                                    }),
                                    !t &&
                                      e.jsxs("div", {
                                        style: {
                                          display: "flex",
                                          alignItems: "center",
                                          gap: 6,
                                          flexWrap: "wrap",
                                        },
                                        children: [
                                          e.jsx("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () => Ne(s, 7),
                                            children: "7d",
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () => Ne(s, 30),
                                            children: "30d",
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () => Ne(s, 0),
                                            children: "∞",
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () => {
                                              Fe === s.id
                                                ? Q(null)
                                                : (Q(s.id),
                                                  Ve("14"),
                                                  _e(
                                                    s.plan === "PREMIUM"
                                                      ? "PREMIUM"
                                                      : "INVITED",
                                                  ),
                                                  B(null),
                                                  F(null));
                                            },
                                            children: "Custom",
                                          }),
                                          e.jsxs("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () => {
                                              r
                                                ? B(null)
                                                : (B(s.id),
                                                  Be(
                                                    String(s.dailyLimit || 0),
                                                  ));
                                            },
                                            children: [
                                              e.jsx(Mt, { size: 12 }),
                                              "Limit",
                                            ],
                                          }),
                                          e.jsxs("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () => {
                                              o
                                                ? F(null)
                                                : (F(s.id),
                                                  Oe(s.boundIp || ""));
                                            },
                                            title: "Set or clear IP lock",
                                            children: [
                                              e.jsx(Bt, { size: 12 }),
                                              "IP",
                                            ],
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () =>
                                              pt(
                                                s,
                                                s.plan === "PREMIUM"
                                                  ? "INVITED"
                                                  : "PREMIUM",
                                              ),
                                            children:
                                              s.plan === "PREMIUM"
                                                ? "Set Standard"
                                                : e.jsxs(e.Fragment, {
                                                    children: [
                                                      e.jsx(zs, {
                                                        size: 12,
                                                        color: "#fbbf24",
                                                      }),
                                                      "Pro",
                                                    ],
                                                  }),
                                          }),
                                          e.jsxs("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () => dt(s),
                                            children: [
                                              e.jsx(L, { size: 13 }),
                                              "Reset",
                                            ],
                                          }),
                                          e.jsxs("button", {
                                            type: "button",
                                            className:
                                              "btn btn-secondary btn-sm",
                                            onClick: () => mt(s),
                                            children: [
                                              s.revoked
                                                ? e.jsx(Ft, { size: 13 })
                                                : e.jsx(Ht, { size: 13 }),
                                              s.revoked ? "Restore" : "Revoke",
                                            ],
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className: "btn btn-danger btn-sm",
                                            onClick: () =>
                                              I({
                                                title: "Remove User?",
                                                message: `Permanently remove ${s.email} and revoke their access?`,
                                                confirmLabel: "Remove User",
                                                onConfirm: () => {
                                                  (I(null), xt(s));
                                                },
                                              }),
                                            children: e.jsx(se, { size: 13 }),
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                                Fe === s.id &&
                                  !t &&
                                  e.jsxs("div", {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 8,
                                      flexWrap: "wrap",
                                      paddingTop: 8,
                                      borderTop:
                                        "1px solid var(--border-subtle)",
                                    },
                                    children: [
                                      e.jsxs("label", {
                                        style: {
                                          fontSize: 12.5,
                                          color: "var(--text-secondary)",
                                        },
                                        children: [
                                          "Access plan:",
                                          e.jsxs("select", {
                                            className: "select",
                                            style: {
                                              marginLeft: 8,
                                              padding: "6px 10px",
                                            },
                                            value: le,
                                            onChange: (c) => _e(c.target.value),
                                            children: [
                                              e.jsx("option", {
                                                value: "INVITED",
                                                children: "Standard",
                                              }),
                                              e.jsx("option", {
                                                value: "PREMIUM",
                                                children: "Pro",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsxs("label", {
                                        style: {
                                          fontSize: 12.5,
                                          color: "var(--text-secondary)",
                                        },
                                        children: [
                                          "Days:",
                                          e.jsx("input", {
                                            type: "number",
                                            min: 1,
                                            max: 3650,
                                            className: "input",
                                            style: {
                                              width: 100,
                                              marginLeft: 8,
                                              padding: "6px 10px",
                                            },
                                            value: He,
                                            onChange: (c) => Ve(c.target.value),
                                          }),
                                        ],
                                      }),
                                      e.jsx("button", {
                                        type: "button",
                                        className: "btn btn-primary btn-sm",
                                        onClick: () => ct(s),
                                        children: "Save Access",
                                      }),
                                      e.jsx("button", {
                                        type: "button",
                                        className: "btn btn-secondary btn-sm",
                                        onClick: () => Q(null),
                                        children: "Cancel",
                                      }),
                                    ],
                                  }),
                                r &&
                                  !t &&
                                  e.jsxs("div", {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 8,
                                      flexWrap: "wrap",
                                      paddingTop: 8,
                                      borderTop:
                                        "1px solid var(--border-subtle)",
                                    },
                                    children: [
                                      e.jsx("span", {
                                        style: {
                                          fontSize: 12.5,
                                          color: "var(--text-secondary)",
                                        },
                                        children:
                                          "Daily limit (0 = Unlimited):",
                                      }),
                                      e.jsx("input", {
                                        type: "number",
                                        min: 0,
                                        className: "input",
                                        style: {
                                          width: 110,
                                          padding: "6px 10px",
                                        },
                                        value: Me,
                                        onChange: (c) => Be(c.target.value),
                                      }),
                                      e.jsx("button", {
                                        type: "button",
                                        className: "btn btn-primary btn-sm",
                                        onClick: () => us(s, Me),
                                        children: "Save",
                                      }),
                                      e.jsx("button", {
                                        type: "button",
                                        className: "btn btn-secondary btn-sm",
                                        onClick: () => us(s, 0),
                                        children: "Unlimited (∞)",
                                      }),
                                      e.jsx("button", {
                                        type: "button",
                                        className: "btn btn-secondary btn-sm",
                                        onClick: () => B(null),
                                        children: "Cancel",
                                      }),
                                    ],
                                  }),
                                o &&
                                  !t &&
                                  e.jsxs("div", {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 8,
                                      flexWrap: "wrap",
                                      paddingTop: 8,
                                      borderTop:
                                        "1px solid var(--border-subtle)",
                                    },
                                    children: [
                                      e.jsx("span", {
                                        style: {
                                          fontSize: 12.5,
                                          color: "var(--text-secondary)",
                                        },
                                        children: "Bound IP (blank = any IP):",
                                      }),
                                      e.jsx("input", {
                                        type: "text",
                                        className: "input mono",
                                        placeholder: "e.g. 203.0.113.5",
                                        style: {
                                          width: 170,
                                          padding: "6px 10px",
                                        },
                                        value: Ge,
                                        onChange: (c) => Oe(c.target.value),
                                      }),
                                      e.jsx("button", {
                                        type: "button",
                                        className: "btn btn-primary btn-sm",
                                        onClick: () => fs(s, Ge),
                                        children: "Save IP",
                                      }),
                                      e.jsx("button", {
                                        type: "button",
                                        className: "btn btn-secondary btn-sm",
                                        onClick: () => fs(s, ""),
                                        children: "Clear Lock",
                                      }),
                                      e.jsx("button", {
                                        type: "button",
                                        className: "btn btn-secondary btn-sm",
                                        onClick: () => F(null),
                                        children: "Cancel",
                                      }),
                                    ],
                                  }),
                              ],
                            },
                            s.id,
                          );
                        }),
                }),
              ],
            }),
          ],
        }),
      g === "monitor" &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs("section", {
              className: "card anim-fade-up",
              children: [
                e.jsxs("div", {
                  className: "card-header",
                  style: { flexWrap: "wrap" },
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsxs("h2", {
                          className: "card-title",
                          children: [
                            "Live Campaigns Across All Users (",
                            Ie.length,
                            ")",
                          ],
                        }),
                        e.jsx("p", {
                          className: "card-subtitle",
                          children:
                            "Inspect running campaigns, errors, and pause or resume any campaign in 1 click.",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: {
                        display: "flex",
                        gap: 8,
                        flexWrap: "wrap",
                        alignItems: "center",
                      },
                      children: [
                        e.jsxs("div", {
                          style: { position: "relative" },
                          children: [
                            e.jsx(Ce, {
                              size: 14,
                              color: "#71717a",
                              style: {
                                position: "absolute",
                                left: 10,
                                top: "50%",
                                transform: "translateY(-50%)",
                              },
                            }),
                            e.jsx("input", {
                              type: "text",
                              className: "input",
                              placeholder: "Filter campaign, email, @user…",
                              value: Ye,
                              onChange: (s) => _s(s.target.value),
                              style: {
                                paddingLeft: 30,
                                paddingTop: 7,
                                paddingBottom: 7,
                                width: 220,
                              },
                            }),
                          ],
                        }),
                        e.jsxs("button", {
                          type: "button",
                          className: "btn btn-secondary btn-sm",
                          onClick: u,
                          children: [e.jsx(L, { size: 13 }), "Refresh"],
                        }),
                      ],
                    }),
                  ],
                }),
                (() => {
                  const s = Ye.trim().toLowerCase(),
                    t = Ie.filter((a) =>
                      s
                        ? a.name.toLowerCase().includes(s) ||
                          (a.userEmail || "").toLowerCase().includes(s) ||
                          (a.accountUsername || "").toLowerCase().includes(s)
                        : !0,
                    );
                  return t.length === 0
                    ? e.jsx("div", {
                        className: "empty-box",
                        children: "No campaigns match your filter.",
                      })
                    : e.jsx("div", {
                        className: "campaign-list",
                        children: t.map((a) => {
                          const n = a.status === "running";
                          return e.jsxs(
                            "div",
                            {
                              className: "campaign-item",
                              children: [
                                e.jsxs("div", {
                                  className: "campaign-top",
                                  children: [
                                    e.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 10,
                                        flexWrap: "wrap",
                                      },
                                      children: [
                                        e.jsx("strong", { children: a.name }),
                                        e.jsxs("span", {
                                          className: `status-dot ${n ? "status-active" : a.status === "paused" ? "status-paused" : "status-idle"}`,
                                          children: [
                                            n &&
                                              e.jsx("span", {
                                                className: "live-dot",
                                              }),
                                            a.status.toUpperCase(),
                                          ],
                                        }),
                                        e.jsx("span", {
                                          className: "mono",
                                          style: {
                                            fontSize: 12,
                                            color: "var(--text-secondary)",
                                          },
                                          children: a.userEmail || a.userId,
                                        }),
                                        a.accountUsername &&
                                          e.jsxs("span", {
                                            style: {
                                              fontSize: 12,
                                              color: "var(--text-muted)",
                                            },
                                            children: [
                                              "via @",
                                              a.accountUsername,
                                            ],
                                          }),
                                      ],
                                    }),
                                    e.jsxs("button", {
                                      type: "button",
                                      className: `btn btn-sm ${n ? "btn-secondary" : "btn-primary"}`,
                                      onClick: () => Ct(a),
                                      children: [
                                        n
                                          ? e.jsx(Vt, { size: 13 })
                                          : e.jsx(_t, { size: 13 }),
                                        n ? "Pause" : "Start",
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs("div", {
                                  className: "campaign-stats",
                                  children: [
                                    e.jsxs("div", {
                                      className: "stat-chip",
                                      children: [
                                        e.jsx(Is, {
                                          size: 12,
                                          color: "#60a5fa",
                                        }),
                                        e.jsxs("span", {
                                          children: [
                                            "Sent: ",
                                            a.sentCount || 0,
                                          ],
                                        }),
                                      ],
                                    }),
                                    a.failedCount > 0 &&
                                      e.jsx("div", {
                                        className: "stat-chip",
                                        style: { color: "#f87171" },
                                        children: e.jsxs("span", {
                                          children: ["Failed: ", a.failedCount],
                                        }),
                                      }),
                                  ],
                                }),
                                a.lastError &&
                                  e.jsx("div", {
                                    style: {
                                      fontSize: 12,
                                      color: "#fbbf24",
                                      background: "rgba(245, 158, 11, 0.08)",
                                      border:
                                        "1px solid rgba(245, 158, 11, 0.2)",
                                      padding: "6px 10px",
                                      borderRadius: 7,
                                      wordBreak: "break-word",
                                    },
                                    children: a.lastError,
                                  }),
                              ],
                            },
                            a.id,
                          );
                        }),
                      });
                })(),
              ],
            }),
            e.jsxs("section", {
              className: "card anim-fade-up",
              children: [
                e.jsx("div", {
                  className: "card-header",
                  children: e.jsxs("div", {
                    children: [
                      e.jsxs("h2", {
                        className: "card-title",
                        children: ["Global Activity Logs (", A.length, ")"],
                      }),
                      e.jsx("p", {
                        className: "card-subtitle",
                        children:
                          "Latest 40 message sends, rate limits, and errors across all users.",
                      }),
                    ],
                  }),
                }),
                A.length === 0
                  ? e.jsx("div", {
                      className: "empty-box",
                      children: "No activity logs recorded yet.",
                    })
                  : e.jsx("div", {
                      className: "campaign-list",
                      children: A.map((s) =>
                        e.jsxs(
                          "div",
                          {
                            className: "account-item",
                            style: { padding: "10px 12px" },
                            children: [
                              e.jsxs("div", {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 10,
                                  flexWrap: "wrap",
                                  minWidth: 0,
                                },
                                children: [
                                  e.jsx("span", {
                                    className: `status-dot ${s.status === "sent" ? "status-active" : s.status === "rate_limited" ? "status-paused" : "status-error"}`,
                                    children: s.status,
                                  }),
                                  e.jsx("strong", {
                                    style: { fontSize: 13 },
                                    children: s.campaignName,
                                  }),
                                  e.jsxs("span", {
                                    className: "mono",
                                    style: {
                                      fontSize: 12,
                                      color: "var(--text-secondary)",
                                    },
                                    children: [
                                      "@",
                                      s.accountUsername,
                                      " · #",
                                      s.channelId,
                                    ],
                                  }),
                                  e.jsx("span", {
                                    style: {
                                      fontSize: 12.5,
                                      color: "var(--text-muted)",
                                    },
                                    children: s.detail,
                                  }),
                                ],
                              }),
                              e.jsx("span", {
                                className: "mono",
                                style: {
                                  fontSize: 11,
                                  color: "var(--text-muted)",
                                  flexShrink: 0,
                                },
                                children: new Date(
                                  s.timestamp,
                                ).toLocaleTimeString(),
                              }),
                            ],
                          },
                          s.id,
                        ),
                      ),
                    }),
              ],
            }),
          ],
        }),
      g === "referrals" &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs("section", {
              className: "card",
              children: [
                e.jsxs("div", {
                  className: "section-header",
                  style: { marginBottom: 14 },
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsx("h2", {
                          className: "section-title",
                          children: "Referral Program Settings",
                        }),
                        e.jsx("p", {
                          className: "section-subtitle",
                          children:
                            "Free accounts stay active without expiration. Referrals add 200 daily messages to the inviter; the access days setting applies only to time-limited invited accounts. Set the maximum invites per user.",
                        }),
                      ],
                    }),
                    e.jsxs("span", {
                      className: "pill",
                      children: [
                        "Inviter bonus: +200 messages/day · Max ",
                        Gs.maxReferrals,
                      ],
                    }),
                  ],
                }),
                e.jsxs("form", {
                  onSubmit: at,
                  style: {
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 14,
                    alignItems: "flex-end",
                  },
                  children: [
                    e.jsxs("div", {
                      style: { minWidth: 180, flex: "1 1 180px" },
                      children: [
                        e.jsx("label", {
                          className: "label",
                          htmlFor: "ref-reward-days",
                          children: "Invite Extension Days (limited invites)",
                        }),
                        e.jsx("input", {
                          id: "ref-reward-days",
                          type: "number",
                          min: 1,
                          max: 365,
                          className: "input",
                          value: Qe,
                          onChange: (s) => {
                            (oe(s.target.value), ce(!0));
                          },
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      style: { minWidth: 180, flex: "1 1 180px" },
                      children: [
                        e.jsx("label", {
                          className: "label",
                          htmlFor: "ref-max-count",
                          children: "Max Referrals Per User",
                        }),
                        e.jsx("input", {
                          id: "ref-max-count",
                          type: "number",
                          min: 1,
                          max: 1e3,
                          className: "input",
                          value: Ke,
                          onChange: (s) => {
                            (de(s.target.value), ce(!0));
                          },
                        }),
                      ],
                    }),
                    e.jsx("button", {
                      type: "submit",
                      className: "btn btn-primary",
                      disabled: ue,
                      children: ue ? "Saving..." : "Save Settings",
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("section", {
              className: "card",
              children: [
                e.jsxs("div", {
                  className: "section-header",
                  style: { marginBottom: 14 },
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsxs("h2", {
                          className: "section-title",
                          children: ["Who Invited Whom (", pe.length, ")"],
                        }),
                        e.jsx("p", {
                          className: "section-subtitle",
                          children:
                            "Full referral attribution history showing inviter, referral code used, and invited user.",
                        }),
                      ],
                    }),
                    e.jsx("input", {
                      className: "input",
                      style: { maxWidth: 260 },
                      placeholder: "Search inviter, invited, or code...",
                      value: me,
                      onChange: (s) => Ys(s.target.value),
                    }),
                  ],
                }),
                (() => {
                  const s = me.trim().toLowerCase(),
                    t = pe.filter((a) =>
                      s
                        ? [
                            a.referrerName,
                            a.referrerDiscord,
                            a.referrerEmail,
                            a.referrerCode,
                            a.referredName,
                            a.referredDiscord,
                            a.referredEmail,
                          ]
                            .filter(Boolean)
                            .some((n) => String(n).toLowerCase().includes(s))
                        : !0,
                    );
                  return t.length === 0
                    ? e.jsx("p", {
                        className: "empty-state",
                        children:
                          pe.length === 0
                            ? "No referrals have been claimed yet."
                            : "No referral records match your search.",
                      })
                    : e.jsx("div", {
                        className: "account-list",
                        style: { maxHeight: 380, overflowY: "auto" },
                        children: t.map((a, n) =>
                          e.jsxs(
                            "div",
                            {
                              className: "account-item",
                              style: {
                                padding: "12px 14px",
                                gap: 12,
                                flexWrap: "wrap",
                              },
                              children: [
                                e.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    flexWrap: "wrap",
                                    minWidth: 0,
                                  },
                                  children: [
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("strong", {
                                          style: { fontSize: 13.5 },
                                          children:
                                            a.referrerName || a.referrerEmail,
                                        }),
                                        a.referrerDiscord &&
                                          e.jsxs("span", {
                                            className: "mono",
                                            style: {
                                              fontSize: 12,
                                              color: "var(--text-muted)",
                                              marginLeft: 6,
                                            },
                                            children: ["@", a.referrerDiscord],
                                          }),
                                      ],
                                    }),
                                    e.jsx("span", {
                                      className: "pill mono",
                                      style: { fontSize: 11.5 },
                                      children: a.referrerCode || "—",
                                    }),
                                    e.jsx("span", {
                                      style: {
                                        color: "var(--accent)",
                                        fontWeight: 700,
                                      },
                                      children: "→",
                                    }),
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("strong", {
                                          style: { fontSize: 13.5 },
                                          children:
                                            a.referredName || a.referredEmail,
                                        }),
                                        a.referredDiscord &&
                                          e.jsxs("span", {
                                            className: "mono",
                                            style: {
                                              fontSize: 12,
                                              color: "var(--text-muted)",
                                              marginLeft: 6,
                                            },
                                            children: ["@", a.referredDiscord],
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    flexShrink: 0,
                                  },
                                  children: [
                                    a.referredPlan &&
                                      e.jsx("span", {
                                        className: "pill",
                                        style: { fontSize: 11 },
                                        children: a.referredPlan,
                                      }),
                                    e.jsx("span", {
                                      className: "mono",
                                      style: {
                                        fontSize: 11.5,
                                        color: "var(--text-muted)",
                                      },
                                      children: a.referredAt
                                        ? new Date(
                                            a.referredAt,
                                          ).toLocaleString()
                                        : "—",
                                    }),
                                  ],
                                }),
                              ],
                            },
                            `${a.referrerId}-${a.referredUserId}-${n}`,
                          ),
                        ),
                      });
                })(),
              ],
            }),
            e.jsxs("section", {
              className: "card",
              children: [
                e.jsx("div", {
                  className: "section-header",
                  style: { marginBottom: 14 },
                  children: e.jsxs("div", {
                    children: [
                      e.jsx("h2", {
                        className: "section-title",
                        children: "User Referral Links & Custom Codes",
                      }),
                      e.jsx("p", {
                        className: "section-subtitle",
                        children:
                          "Inspect or customize any user's referral code and shareable invite link.",
                      }),
                    ],
                  }),
                }),
                (() => {
                  const s = me.trim().toLowerCase(),
                    t = N.filter((a) =>
                      s
                        ? [a.name, a.email, a.discordUsername, a.referralCode]
                            .filter(Boolean)
                            .some((n) => String(n).toLowerCase().includes(s))
                        : !0,
                    );
                  return t.length === 0
                    ? e.jsx("p", {
                        className: "empty-state",
                        children: "No users match your search.",
                      })
                    : e.jsx("div", {
                        className: "account-list",
                        style: { maxHeight: 460, overflowY: "auto" },
                        children: t.map((a) => {
                          const n = qs === a.id,
                            r = a.referralCode
                              ? `${window.location.origin}/?ref=${a.referralCode}`
                              : "Not generated yet";
                          return e.jsxs(
                            "div",
                            {
                              className: "account-item",
                              style: {
                                padding: "12px 14px",
                                gap: 12,
                                flexWrap: "wrap",
                              },
                              children: [
                                e.jsxs("div", {
                                  style: { minWidth: 220, flex: "1 1 260px" },
                                  children: [
                                    e.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        flexWrap: "wrap",
                                      },
                                      children: [
                                        e.jsx("strong", {
                                          style: { fontSize: 13.5 },
                                          children: a.name || a.email,
                                        }),
                                        a.discordUsername &&
                                          e.jsxs("span", {
                                            className: "mono",
                                            style: {
                                              fontSize: 12,
                                              color: "var(--text-muted)",
                                            },
                                            children: ["@", a.discordUsername],
                                          }),
                                        e.jsxs("span", {
                                          className: "pill",
                                          style: { fontSize: 11 },
                                          children: [
                                            a.referralCount || 0,
                                            " invited · +",
                                            (a.referralCount || 0) * 200,
                                            " messages/day",
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsx("div", {
                                      className: "mono",
                                      style: {
                                        fontSize: 11.5,
                                        color: "var(--text-secondary)",
                                        marginTop: 4,
                                        wordBreak: "break-all",
                                      },
                                      children: r,
                                    }),
                                    a.referredBy &&
                                      e.jsxs("div", {
                                        style: {
                                          fontSize: 11.5,
                                          color: "var(--text-muted)",
                                          marginTop: 2,
                                        },
                                        children: [
                                          "Invited by ID: ",
                                          e.jsx("span", {
                                            className: "mono",
                                            children: a.referredBy,
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                                e.jsx("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    flexWrap: "wrap",
                                  },
                                  children: n
                                    ? e.jsxs(e.Fragment, {
                                        children: [
                                          e.jsx("input", {
                                            className: "input mono",
                                            style: {
                                              width: 150,
                                              padding: "6px 10px",
                                              fontSize: 12.5,
                                              textTransform: "uppercase",
                                            },
                                            value: Xe,
                                            onChange: (o) =>
                                              K(o.target.value.toUpperCase()),
                                            placeholder: "OWL-CUSTOM",
                                            maxLength: 24,
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className: "btn btn-primary btn-sm",
                                            disabled: ue,
                                            onClick: () => nt(a.id),
                                            children: "Save",
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className: "btn btn-ghost btn-sm",
                                            onClick: () => {
                                              (xe(null), K(""));
                                            },
                                            children: "Cancel",
                                          }),
                                        ],
                                      })
                                    : e.jsxs(e.Fragment, {
                                        children: [
                                          e.jsx("span", {
                                            className: "pill mono",
                                            style: { fontSize: 12 },
                                            children: a.referralCode || "—",
                                          }),
                                          e.jsx("button", {
                                            type: "button",
                                            className: "btn btn-ghost btn-sm",
                                            onClick: () => {
                                              (xe(a.id),
                                                K(a.referralCode || ""));
                                            },
                                            children: "Edit Code",
                                          }),
                                        ],
                                      }),
                                }),
                              ],
                            },
                            a.id,
                          );
                        }),
                      });
                })(),
              ],
            }),
          ],
        }),
      e.jsx(Ot, {
        open: !!f,
        title: f == null ? void 0 : f.title,
        message: f == null ? void 0 : f.message,
        confirmLabel: f == null ? void 0 : f.confirmLabel,
        onConfirm: f == null ? void 0 : f.onConfirm,
        onCancel: () => I(null),
      }),
    ],
  });
}

export { Jt as AdminPanel };
