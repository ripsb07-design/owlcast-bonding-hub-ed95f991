// @ts-nocheck
/* eslint-disable */
// Ported from the original owlcast.bond bundle; variable names are kept as in the source.
import * as ReactNS from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { X as se, KeyRound as us, Sparkles as Te, ArrowRight as mt, Monitor as ms, Smartphone as ps, ChevronUp as Et, ChevronDown as Me, Eye as hs, RefreshCw as dt, User as gs, Hash as Ue, Clock as _t, Mail as Lt, ArrowLeft as Ft, Trash2 as _e, Plus as Fe, CircleHelp as Ht, ArrowDown as xs, ArrowUp as ys, Check as ut, Crown as nt, ExternalLink as fs, Globe as bs, ChevronRight as js, LogOut as vs, CircleCheck as rt, Circle as ot, ShieldCheck as Ns, EllipsisVertical as Wt, Pause as Bt, Play as Pt, Pencil as ws, Zap as ks, MessageSquare as Ot, MessageCircle as Ss, SlidersVertical as Cs, Lock as As, Gift as lt, Copy as Ds } from "lucide-react";
import { api as z, clearLegacyAuth as Mt } from "./api";
import { OwlLogo as cs, OwlLoader as ds } from "./shell";
import { useVisiblePolling as zs } from "./use-visible-polling";
import { ConfirmModal as Rs } from "./confirm-modal";
const e = { jsx, jsxs, Fragment };
const n = ReactNS;
const q = ReactNS;
const $t = [
    { code: "en", short: "EN", label: "English" },
    { code: "de", short: "DE", label: "Deutsch" },
    { code: "es", short: "ES", label: "Español" },
    { code: "fr", short: "FR", label: "Français" },
    { code: "pt-BR", short: "PT-BR", label: "Português (Brasil)" },
    { code: "sv", short: "SV", label: "Svenska" },
    { code: "ru", short: "RU", label: "Русский" },
    { code: "ar", short: "AR", label: "العربية" },
  ],
  it = {
    en: {
      dashboard: "Dashboard",
      activityLogs: "Activity Logs",
      accountSafety: "Account Safety",
      safeMode: "Arcane Safe Mode",
      telemetryTitle: "Live Owlcast Telemetry",
      telemetryDesc:
        "Campaigns run continuously in Go with AES-256-GCM token encryption, per-account rate gates, randomized jitter, and automatic 429 backoff.",
      totalSent: "Total Sent",
      activeCampaigns: "Active Campaigns",
      setupTitle: "Finish your first-time setup",
      setupDesc:
        "Connect a Discord account and cast your first channel campaign.",
      setupDone: "Setup complete",
      yourAccounts: "Your Discord Accounts",
      yourAccountsDesc: "Connected Accounts are listed here.",
      addAccount: "Add Discord Account",
      noAccounts: "No accounts added yet.",
      campaignsTitle: "Owlcast Campaigns",
      campaignsDesc:
        "Target specific channel IDs and track exact messages sent in real time.",
      createCampaign: "Create Campaign",
      noCampaigns: "No campaigns added yet.",
      dailyUsage: "Daily Usage",
      messagesSentToday: "Messages Sent Today",
      resetsIn: "RESETS IN",
      allTimeSent: "All-time messages sent across campaigns",
      language: "Language",
      signOut: "Sign Out",
      start: "Start",
      pause: "Pause",
      sent: "Sent",
      running: "Running",
      paused: "Paused",
      idle: "Idle",
      active: "Active",
      cooldown: "Cooldown",
      invalid: "Invalid",
      noLogs: "No messages sent yet.",
    },
    de: {
      dashboard: "Dashboard",
      activityLogs: "Aktivitätsprotokoll",
      accountSafety: "Kontosicherheit",
      safeMode: "Sicherer Modus",
      telemetryTitle: "Live-Owlcast-Telemetrie",
      telemetryDesc:
        "Kampagnen laufen kontinuierlich in Go mit AES-256-GCM-Verschlüsselung, Ratenbegrenzung und automatischem 429-Backoff.",
      totalSent: "Gesamt gesendet",
      activeCampaigns: "Aktive Kampagnen",
      setupTitle: "Ersteinrichtung abschließen",
      setupDesc: "Verbinde ein Discord-Konto und starte deine erste Kampagne.",
      setupDone: "Einrichtung fertig",
      yourAccounts: "Deine Discord-Konten",
      yourAccountsDesc:
        "Verbinde ein oder mehrere Discord-Konten für Kanal-Kampagnen.",
      addAccount: "Discord-Konto hinzufügen",
      noAccounts: "Noch keine Konten hinzugefügt.",
      campaignsTitle: "Owlcast-Kampagnen",
      campaignsDesc:
        "Wähle Kanal-IDs und verfolge gesendete Nachrichten in Echtzeit.",
      createCampaign: "Kampagne erstellen",
      noCampaigns: "Noch keine Kampagnen hinzugefügt.",
      dailyUsage: "Tägliche Nutzung",
      messagesSentToday: "Heute gesendete Nachrichten",
      resetsIn: "ZURÜCKGESETZT IN",
      allTimeSent: "Insgesamt gesendete Nachrichten",
      language: "Sprache",
      signOut: "Abmelden",
      start: "Starten",
      pause: "Pause",
      sent: "Gesendet",
      running: "Läuft",
      paused: "Pausiert",
      idle: "Bereit",
      active: "Aktiv",
      cooldown: "Abklingzeit",
      invalid: "Ungültig",
      noLogs: "Noch keine Nachrichten gesendet.",
    },
    es: {
      dashboard: "Panel",
      activityLogs: "Registros",
      accountSafety: "Seguridad",
      safeMode: "Modo Seguro",
      telemetryTitle: "Telemetría Owlcast en Vivo",
      telemetryDesc:
        "Las campañas se ejecutan en Go con cifrado AES-256-GCM, control de tasa por cuenta y retroceso automático 429.",
      totalSent: "Total Enviados",
      activeCampaigns: "Campañas Activas",
      setupTitle: "Completa tu configuración inicial",
      setupDesc: "Conecta una cuenta de Discord y lanza tu primera campaña.",
      setupDone: "Configuración completa",
      yourAccounts: "Tus Cuentas de Discord",
      yourAccountsDesc:
        "Conecta una o más cuentas de Discord para ejecutar campañas.",
      addAccount: "Agregar Cuenta Discord",
      noAccounts: "Aún no hay cuentas.",
      campaignsTitle: "Campañas Owlcast",
      campaignsDesc:
        "Envía a IDs de canal específicos y rastrea mensajes en tiempo real.",
      createCampaign: "Crear Campaña",
      noCampaigns: "Aún no hay campañas.",
      dailyUsage: "Uso Diario",
      messagesSentToday: "Mensajes Enviados Hoy",
      resetsIn: "SE REINICIA EN",
      allTimeSent: "Total histórico de mensajes enviados",
      language: "Idioma",
      signOut: "Cerrar Sesión",
      start: "Iniciar",
      pause: "Pausar",
      sent: "Enviados",
      running: "Activa",
      paused: "Pausada",
      idle: "Inactiva",
      active: "Activa",
      cooldown: "Espera",
      invalid: "Inválida",
      noLogs: "Aún no se han enviado mensajes.",
    },
    fr: {
      dashboard: "Tableau de bord",
      activityLogs: "Journaux",
      accountSafety: "Sécurité",
      safeMode: "Mode Sûr",
      telemetryTitle: "Télémétrie Owlcast en Direct",
      telemetryDesc:
        "Les campagnes tournent en Go avec chiffrement AES-256-GCM, limitation par compte et backoff 429 automatique.",
      totalSent: "Total Envoyés",
      activeCampaigns: "Campagnes Actives",
      setupTitle: "Terminez votre configuration",
      setupDesc:
        "Connectez un compte Discord et lancez votre première campagne.",
      setupDone: "Configuration terminée",
      yourAccounts: "Vos Comptes Discord",
      yourAccountsDesc:
        "Connectez un ou plusieurs comptes Discord pour vos campagnes.",
      addAccount: "Ajouter un Compte",
      noAccounts: "Aucun compte ajouté.",
      campaignsTitle: "Campagnes Owlcast",
      campaignsDesc:
        "Ciblez des IDs de salon et suivez les messages en temps réel.",
      createCampaign: "Créer une Campagne",
      noCampaigns: "Aucune campagne ajoutée.",
      dailyUsage: "Utilisation Quotidienne",
      messagesSentToday: "Messages Envoyés Aujourd’hui",
      resetsIn: "RÉINITIALISATION DANS",
      allTimeSent: "Total des messages envoyés",
      language: "Langue",
      signOut: "Déconnexion",
      start: "Démarrer",
      pause: "Pause",
      sent: "Envoyés",
      running: "En cours",
      paused: "En pause",
      idle: "Inactif",
      active: "Actif",
      cooldown: "Attente",
      invalid: "Invalide",
      noLogs: "Aucun message envoyé.",
    },
    "pt-BR": {
      dashboard: "Painel",
      activityLogs: "Registros",
      accountSafety: "Segurança",
      safeMode: "Modo Seguro",
      telemetryTitle: "Telemetria Owlcast ao Vivo",
      telemetryDesc:
        "Campanhas rodam em Go com criptografia AES-256-GCM, controle por conta e backoff automático 429.",
      totalSent: "Total Enviado",
      activeCampaigns: "Campanhas Ativas",
      setupTitle: "Finalize sua configuração",
      setupDesc: "Conecte uma conta Discord e inicie sua primeira campanha.",
      setupDone: "Configuração concluída",
      yourAccounts: "Suas Contas Discord",
      yourAccountsDesc:
        "Conecte uma ou mais contas Discord para rodar campanhas.",
      addAccount: "Adicionar Conta Discord",
      noAccounts: "Nenhuma conta adicionada.",
      campaignsTitle: "Campanhas Owlcast",
      campaignsDesc:
        "Envie para IDs de canais específicos e acompanhe em tempo real.",
      createCampaign: "Criar Campanha",
      noCampaigns: "Nenhuma campanha criada.",
      dailyUsage: "Uso Diário",
      messagesSentToday: "Mensagens Enviadas Hoje",
      resetsIn: "REINICIA EM",
      allTimeSent: "Total de mensagens enviadas",
      language: "Idioma",
      signOut: "Sair",
      start: "Iniciar",
      pause: "Pausar",
      sent: "Enviadas",
      running: "Rodando",
      paused: "Pausada",
      idle: "Inativa",
      active: "Ativa",
      cooldown: "Aguardando",
      invalid: "Inválida",
      noLogs: "Nenhuma mensagem enviada ainda.",
    },
    sv: {
      dashboard: "Översikt",
      activityLogs: "Aktivitetslogg",
      accountSafety: "Kontosäkerhet",
      safeMode: "Säkert Läge",
      telemetryTitle: "Owlcast Realtidstelemetri",
      telemetryDesc:
        "Kampanjer körs i Go med AES-256-GCM-kryptering, kontospecifik begränsning och automatisk 429-backoff.",
      totalSent: "Totalt Skickade",
      activeCampaigns: "Aktiva Kampanjer",
      setupTitle: "Slutför din första installation",
      setupDesc: "Anslut ett Discord-konto och starta din första kampanj.",
      setupDone: "Installation klar",
      yourAccounts: "Dina Discord-konton",
      yourAccountsDesc: "Anslut ett eller flera Discord-konton.",
      addAccount: "Lägg till Discord-konto",
      noAccounts: "Inga konton tillagda än.",
      campaignsTitle: "Owlcast-kampanjer",
      campaignsDesc: "Skicka till specifika kanal-ID:n och se antal i realtid.",
      createCampaign: "Skapa Kampanj",
      noCampaigns: "Inga kampanjer tillagda än.",
      dailyUsage: "Daglig Användning",
      messagesSentToday: "Skickade Meddelanden Idag",
      resetsIn: "ÅTERSTÄLLS OM",
      allTimeSent: "Totalt skickade meddelanden",
      language: "Språk",
      signOut: "Logga ut",
      start: "Starta",
      pause: "Pausa",
      sent: "Skickade",
      running: "Körs",
      paused: "Pausad",
      idle: "Inaktiv",
      active: "Aktiv",
      cooldown: "Väntar",
      invalid: "Ogiltig",
      noLogs: "Inga meddelanden skickade än.",
    },
    ru: {
      dashboard: "Панель",
      activityLogs: "Журнал",
      accountSafety: "Безопасность",
      safeMode: "Безопасный режим",
      telemetryTitle: "Телеметрия Owlcast",
      telemetryDesc:
        "Кампании работают на Go с шифрованием AES-256-GCM, лимитами на аккаунт и авто-задержкой 429.",
      totalSent: "Всего отправлено",
      activeCampaigns: "Активные кампании",
      setupTitle: "Завершите настройку",
      setupDesc: "Подключите аккаунт Discord и запустите первую кампанию.",
      setupDone: "Настройка завершена",
      yourAccounts: "Аккаунты Discord",
      yourAccountsDesc: "Подключите один или несколько аккаунтов Discord.",
      addAccount: "Добавить аккаунт",
      noAccounts: "Аккаунты не добавлены.",
      campaignsTitle: "Кампании Owlcast",
      campaignsDesc:
        "Отправка по ID каналов с подсчетом сообщений в реальном времени.",
      createCampaign: "Создать кампанию",
      noCampaigns: "Кампании не созданы.",
      dailyUsage: "Дневной лимит",
      messagesSentToday: "Отправлено сегодня",
      resetsIn: "СБРОС ЧЕРЕЗ",
      allTimeSent: "Всего отправлено за всё время",
      language: "Язык",
      signOut: "Выйти",
      start: "Старт",
      pause: "Пауза",
      sent: "Отправлено",
      running: "Работает",
      paused: "Пауза",
      idle: "Ожидание",
      active: "Активен",
      cooldown: "Пауза 429",
      invalid: "Невалидный",
      noLogs: "Сообщений ещё не было.",
    },
    ar: {
      dashboard: "لوحة التحكم",
      activityLogs: "سجل النشاط",
      accountSafety: "أمان الحساب",
      safeMode: "الوضع الآمن",
      telemetryTitle: "إحصائيات Owlcast المباشرة",
      telemetryDesc:
        "تعمل الحملات بلغة Go مع تشفير AES-256-GCM وحماية تلقائية من حدود الطلبات 429.",
      totalSent: "إجمالي المرسل",
      activeCampaigns: "الحملات النشطة",
      setupTitle: "أكمل الإعداد الأولي",
      setupDesc: "اربط حساب ديسكورد وأطلق حملتك الأولى.",
      setupDone: "اكتمل الإعداد",
      yourAccounts: "حسابات ديسكورد",
      yourAccountsDesc: "اربط حساباً أو أكثر لتشغيل الحملات.",
      addAccount: "إضافة حساب ديسكورد",
      noAccounts: "لم تتم إضافة حسابات بعد.",
      campaignsTitle: "حملات Owlcast",
      campaignsDesc: "استهدف معرفات القنوات وتتبع الرسائل المرسلة لحظياً.",
      createCampaign: "إنشاء حملة",
      noCampaigns: "لا توجد حملات بعد.",
      dailyUsage: "الاستخدام اليومي",
      messagesSentToday: "الرسائل المرسلة اليوم",
      resetsIn: "إعادة التعيين خلال",
      allTimeSent: "إجمالي الرسائل المرسلة",
      language: "اللغة",
      signOut: "تسجيل الخروج",
      start: "بدء",
      pause: "إيقاف مؤقت",
      sent: "مرسلة",
      running: "قيد التشغيل",
      paused: "متوقفة",
      idle: "خاملة",
      active: "نشط",
      cooldown: "تهدئة",
      invalid: "غير صالح",
      noLogs: "لم يتم إرسال رسائل بعد.",
    },
  };
function N(o, s) {
  return (it[o] || it.en)[s] || it.en[s] || s;
}
const Is = "https://youtu.be/IrmK2bd8i4M?si=523fdeEU5YuKa9i2",
  Ts = "https://youtube.com/shorts/k4atHWTCe2A?si=BXcqKK1zIvN_3JnL";
function Ms({ onClose: o, onAdded: s, onNavigate: g }) {
  const [m, l] = n.useState(""),
    [i, p] = n.useState(!1),
    [h, c] = n.useState(""),
    [k, E] = n.useState(null),
    [w, M] = n.useState(!1);
  n.useEffect(() => {
    if (m.trim()) {
      M(!1);
      return;
    }
    const C = setTimeout(() => M(!0), 3500);
    return () => clearTimeout(C);
  }, [m]);
  async function R(C) {
    (C.preventDefault(), c(""), p(!0));
    try {
      const x = await z.addAccount(m);
      (s(x.account), o());
    } catch (x) {
      c(x.message);
    } finally {
      p(!1);
    }
  }
  return e.jsx("div", {
    className: "modal-backdrop",
    onClick: o,
    children: e.jsxs("div", {
      className: "modal-panel",
      onClick: (C) => C.stopPropagation(),
      children: [
        e.jsxs("div", {
          className: "modal-header",
          children: [
            e.jsxs("div", {
              children: [
                e.jsx("h2", {
                  className: "modal-title",
                  children: "Add Discord Account",
                }),
                e.jsx("p", {
                  className: "modal-desc",
                  children: "Paste your Discord token below to connect.",
                }),
              ],
            }),
            e.jsx("button", {
              type: "button",
              className: "icon-btn",
              onClick: o,
              "aria-label": "Close",
              children: e.jsx(se, { size: 16 }),
            }),
          ],
        }),
        h && e.jsx("div", { className: "error-banner", children: h }),
        e.jsxs("form", {
          onSubmit: R,
          children: [
            e.jsxs("div", {
              className: "form-group",
              children: [
                e.jsx("label", {
                  className: "form-label",
                  children: "Discord Token",
                }),
                e.jsx("textarea", {
                  className: "textarea mono",
                  placeholder: "Paste your Discord token here...",
                  value: m,
                  onChange: (C) => l(C.target.value),
                  rows: 3,
                  required: !0,
                }),
              ],
            }),
            g &&
              e.jsxs("div", {
                className: `token-help-card ${w ? "token-help-nudge" : ""}`,
                children: [
                  e.jsxs("div", {
                    style: {
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 10,
                      flexWrap: "wrap",
                    },
                    children: [
                      e.jsxs("div", {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        },
                        children: [
                          e.jsx("div", {
                            className: "token-help-icon",
                            children: e.jsx(us, { size: 15, color: "#d4d4d8" }),
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsxs("div", {
                                style: {
                                  fontSize: 13.5,
                                  fontWeight: 700,
                                  color: "var(--text-primary)",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 6,
                                },
                                children: [
                                  e.jsx("span", {
                                    children: "Don't have your token yet?",
                                  }),
                                  w &&
                                    e.jsxs("span", {
                                      className: "pill-tag",
                                      style: {
                                        marginBottom: 0,
                                        fontSize: 10.5,
                                        padding: "2px 7px",
                                      },
                                      children: [
                                        e.jsx(Te, { size: 10 }),
                                        "10-sec guide",
                                      ],
                                    }),
                                ],
                              }),
                              e.jsx("div", {
                                style: {
                                  fontSize: 12,
                                  color: "var(--text-secondary)",
                                  marginTop: 2,
                                },
                                children:
                                  "Grab it in 10 seconds with our Bookmarklet or watch a quick video.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("button", {
                        type: "button",
                        className: "btn btn-primary btn-sm",
                        onClick: () => {
                          (o(), g("token"));
                        },
                        children: ["Get Your Token", e.jsx(mt, { size: 13 })],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    style: {
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      marginTop: 10,
                      paddingTop: 10,
                      borderTop: "1px solid rgba(255,255,255,0.07)",
                    },
                    children: [
                      e.jsxs("a", {
                        href: Is,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "btn btn-secondary btn-sm",
                        style: { textDecoration: "none", fontSize: 12 },
                        children: [
                          e.jsx(ms, { size: 12, color: "#60a5fa" }),
                          "PC Video Tutorial",
                        ],
                      }),
                      e.jsxs("a", {
                        href: Ts,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "btn btn-secondary btn-sm",
                        style: { textDecoration: "none", fontSize: 12 },
                        children: [
                          e.jsx(ps, { size: 12, color: "#4ade80" }),
                          "Mobile Video Tutorial",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            e.jsxs("div", {
              className: "accordion",
              children: [
                e.jsxs("button", {
                  type: "button",
                  className: "accordion-trigger",
                  onClick: () => E(k === "why" ? null : "why"),
                  children: [
                    e.jsx("span", { children: "Why do we need your token?" }),
                    k === "why"
                      ? e.jsx(Et, { size: 16 })
                      : e.jsx(Me, { size: 16 }),
                  ],
                }),
                k === "why" &&
                  e.jsx("div", {
                    className: "accordion-body",
                    children:
                      "Your token lets Owlcast verify your account and send scheduled messages to your chosen channels with automatic slowmode pacing and typing simulation. It is encrypted with AES-256-GCM.",
                  }),
              ],
            }),
            e.jsxs("div", {
              className: "accordion",
              children: [
                e.jsxs("button", {
                  type: "button",
                  className: "accordion-trigger",
                  onClick: () => E(k === "how" ? null : "how"),
                  children: [
                    e.jsx("span", { children: "How do I get my token?" }),
                    k === "how"
                      ? e.jsx(Et, { size: 16 })
                      : e.jsx(Me, { size: 16 }),
                  ],
                }),
                k === "how" &&
                  e.jsxs("div", {
                    className: "accordion-body",
                    children: [
                      "Click ",
                      e.jsx("strong", { children: "Get Your Token" }),
                      " above for the 4-step Bookmarklet (works on both PC & Mobile), the Chrome Extension, or the PC/Mobile video tutorials.",
                    ],
                  }),
              ],
            }),
            e.jsxs("div", {
              className: "modal-footer",
              children: [
                e.jsx("button", {
                  type: "button",
                  className: "btn btn-secondary",
                  onClick: o,
                  children: "Cancel",
                }),
                e.jsx("button", {
                  type: "submit",
                  className: "btn btn-primary",
                  disabled: i || !m.trim(),
                  children: i ? "Verifying…" : "Add Account",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function Es(o) {
  let s = o || "";
  for (let g = 0; g < 8; g++) {
    const m = s.replace(/\{([^{}]+)\}/g, (l, i) => {
      if (!i.includes("|")) return l;
      const p = i.split("|");
      return p[Math.floor(Math.random() * p.length)];
    });
    if (m === s) break;
    s = m;
  }
  return s;
}
function Ut(o, s) {
  const g =
    /(<a?:[a-zA-Z0-9_]+:\d+>|\*\*[^*]+\*\*|__[^_]+__|~~[^~]+~~|\*[^*]+\*|`[^`]+`)/g;
  return String(o || "")
    .split(g)
    .map((l, i) => {
      const p = `${s}-${i}`;
      if (!l) return null;
      const h = l.match(/^<(a)?:([a-zA-Z0-9_]+):(\d+)>$/);
      if (h) {
        const c = !!h[1],
          k = h[2],
          E = h[3];
        return e.jsx(
          "img",
          {
            src: `https://cdn.discordapp.com/emojis/${E}.${c ? "gif" : "png"}?size=48`,
            alt: `:${k}:`,
            title: `:${k}:`,
            style: {
              width: 20,
              height: 20,
              verticalAlign: "text-bottom",
              display: "inline-block",
              margin: "0 1px",
            },
          },
          p,
        );
      }
      return l.startsWith("**") && l.endsWith("**") && l.length > 4
        ? e.jsx(
            "strong",
            {
              style: { color: "#ffffff", fontWeight: 700 },
              children: l.slice(2, -2),
            },
            p,
          )
        : l.startsWith("__") && l.endsWith("__") && l.length > 4
          ? e.jsx(
              "span",
              {
                style: { textDecoration: "underline" },
                children: l.slice(2, -2),
              },
              p,
            )
          : l.startsWith("~~") && l.endsWith("~~") && l.length > 4
            ? e.jsx(
                "span",
                {
                  style: { textDecoration: "line-through", opacity: 0.7 },
                  children: l.slice(2, -2),
                },
                p,
              )
            : l.startsWith("*") && l.endsWith("*") && l.length > 2
              ? e.jsx("em", { children: l.slice(1, -1) }, p)
              : l.startsWith("`") && l.endsWith("`") && l.length > 2
                ? e.jsx(
                    "code",
                    {
                      className: "mono",
                      style: {
                        background: "#1a1a1e",
                        padding: "1px 5px",
                        borderRadius: 4,
                        fontSize: 12.5,
                        color: "#e4e4e7",
                      },
                      children: l.slice(1, -1),
                    },
                    p,
                  )
                : e.jsx(q.Fragment, { children: l }, p);
    });
}
function Ls(o) {
  return String(o || "")
    .split(/(```[\s\S]*?```)/g)
    .map((g, m) => {
      if (g.startsWith("```") && g.endsWith("```") && g.length >= 6) {
        const l = g.slice(3, -3).replace(/^[a-z]+\n/i, "");
        return e.jsx(
          "pre",
          {
            className: "mono",
            style: {
              background: "#1a1a1e",
              border: "1px solid #303038",
              borderRadius: 6,
              padding: "8px 10px",
              margin: "6px 0",
              fontSize: 12.5,
              color: "#e4e4e7",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            },
            children: l,
          },
          `b-${m}`,
        );
      }
      return g
        .split(
          `
`,
        )
        .map((l, i) => {
          const p = `b-${m}-l-${i}`;
          return l.startsWith("> ")
            ? e.jsx(
                "div",
                {
                  style: {
                    borderLeft: "3px solid #4e5058",
                    paddingLeft: 9,
                    margin: "2px 0",
                    color: "#dcddde",
                  },
                  children: Ut(l.slice(2), p),
                },
                p,
              )
            : e.jsx(
                "div",
                {
                  style: { minHeight: l === "" ? 10 : void 0 },
                  children: Ut(l, p),
                },
                p,
              );
        });
    });
}
function Ws({
  accounts: o,
  initialCampaign: s = null,
  onClose: g,
  onCreated: m,
}) {
  var K, ie;
  const l = !!s,
    [i, p] = n.useState((s == null ? void 0 : s.name) || ""),
    [h, c] = n.useState(() => {
      var v;
      const r = s == null ? void 0 : s.accountId;
      return r && o.some((B) => B.id === r)
        ? r
        : ((v = o[0]) == null ? void 0 : v.id) || "";
    }),
    [k, E] = n.useState((s == null ? void 0 : s.contentMode) || "rotation"),
    [w, M] = n.useState(
      (K = s == null ? void 0 : s.messages) != null && K.length
        ? s.messages
        : [""],
    ),
    [R, C] = n.useState((s == null ? void 0 : s.delayValue) ?? 1),
    [x, A] = n.useState((s == null ? void 0 : s.delayUnit) || "minutes"),
    [u, f] = n.useState(!!(s != null && s.dailyWindowEnabled)),
    [L, ae] = n.useState((s == null ? void 0 : s.windowStart) || "09:00"),
    [F, He] = n.useState((s == null ? void 0 : s.windowEnd) || "22:00"),
    [ue, Ke] = n.useState(
      ((ie = s == null ? void 0 : s.targetChannels) == null
        ? void 0
        : ie.join(`
`)) || "",
    ),
    [ne, Ee] = n.useState((s == null ? void 0 : s.dmWebhookUrl) || ""),
    [Ge, H] = n.useState(!1),
    [re, je] = n.useState(!1),
    [ve, me] = n.useState(!1),
    [G, Ve] = n.useState((s == null ? void 0 : s.jitterPercent) ?? 20),
    [qe, pt] = n.useState(s ? !!s.typingSimulation : !0),
    [T, O] = n.useState(s ? !!s.autoPauseOnError : !0),
    [Y, Ne] = n.useState(1),
    [we, ke] = n.useState(0),
    [Le, Se] = n.useState(0),
    [oe, Ce] = n.useState(!1),
    [I, W] = n.useState(""),
    $ = ue
      .split(/\r?\n/)
      .map((r) => r.trim())
      .filter(Boolean);
  function J(r, v) {
    M((B) => B.map((Z, We) => (We === r ? v.slice(0, 2e3) : Z)));
  }
  function le() {
    w.length < 10 && M((r) => [...r, ""]);
  }
  function pe(r) {
    w.length > 1 && M((v) => v.filter((B, Z) => Z !== r));
  }
  function Q(r) {
    (r.preventDefault(), W(""));
    const v = w.filter((B) => B.trim());
    if (!i.trim()) {
      W("Campaign name is required.");
      return;
    }
    if (!h) {
      W("Please select a Discord account.");
      return;
    }
    if (v.length === 0) {
      W("At least one message is required.");
      return;
    }
    if ($.length === 0) {
      W("At least one target channel ID is required.");
      return;
    }
    (ke(0), Se((B) => B + 1), Ne(2));
  }
  async function Ye() {
    (W(""), Ce(!0));
    const r = {
      name: i,
      accountId: h,
      deliveryMode: "message",
      contentMode: k,
      messages: w,
      delayValue: Number(R) || 1,
      delayUnit: x,
      jitterPercent: G,
      typingSimulation: qe,
      autoPauseOnError: T,
      dailyWindowEnabled: u,
      windowStart: L,
      windowEnd: F,
      targetChannels: $,
      dmWebhookUrl: ne.trim(),
      startImmediately: !0,
    };
    try {
      const v = l ? await z.editCampaign(s.id, r) : await z.createCampaign(r);
      (m(v.campaign), g());
    } catch (v) {
      W(v.message);
    } finally {
      Ce(!1);
    }
  }
  const j = o.find((r) => r.id === h) || o[0] || null,
    V = w.filter((r) => r.trim()),
    U = V[we % Math.max(1, V.length)] || "",
    he = q.useMemo(() => Es(U), [U, Le]);
  return e.jsx("div", {
    className: "modal-backdrop",
    onClick: g,
    children: e.jsxs("div", {
      className: "modal-panel",
      onClick: (r) => r.stopPropagation(),
      children: [
        e.jsxs("div", {
          className: "modal-header",
          children: [
            e.jsxs("div", {
              children: [
                e.jsx("div", {
                  className: "pill-tag",
                  style: { marginBottom: 6 },
                  children:
                    Y === 1
                      ? "Step 1 of 2 · Configure"
                      : "Step 2 of 2 · Discord Preview",
                }),
                e.jsx("h2", {
                  className: "modal-title",
                  children:
                    Y === 2
                      ? "Preview Your Message"
                      : l
                        ? "Edit Campaign"
                        : "Create Campaign",
                }),
                e.jsx("p", {
                  className: "modal-desc",
                  children:
                    Y === 2
                      ? "This is how your message will appear inside Discord before starting."
                      : "Configure when and what this campaign will send.",
                }),
              ],
            }),
            e.jsx("button", {
              type: "button",
              className: "icon-btn",
              onClick: g,
              "aria-label": "Close",
              children: e.jsx(se, { size: 16 }),
            }),
          ],
        }),
        I && e.jsx("div", { className: "error-banner", children: I }),
        Y === 2
          ? e.jsxs("div", {
              className: "anim-fade-up",
              style: { display: "flex", flexDirection: "column", gap: 14 },
              children: [
                e.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 8,
                  },
                  children: [
                    e.jsxs("span", {
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 12.5,
                        color: "var(--text-secondary)",
                      },
                      children: [
                        e.jsx(hs, { size: 14, color: "#60a5fa" }),
                        "Discord Native Preview (#242429)",
                      ],
                    }),
                    e.jsxs("div", {
                      style: { display: "flex", gap: 6, flexWrap: "wrap" },
                      children: [
                        V.length > 1 &&
                          e.jsxs("button", {
                            type: "button",
                            className: "btn btn-secondary btn-sm",
                            onClick: () => ke((r) => (r + 1) % V.length),
                            children: [
                              "Variation ",
                              (we % V.length) + 1,
                              "/",
                              V.length,
                            ],
                          }),
                        e.jsxs("button", {
                          type: "button",
                          className: "btn btn-secondary btn-sm",
                          onClick: () => Se((r) => r + 1),
                          children: [
                            e.jsx(dt, { size: 12 }),
                            "Shuffle Preview",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  style: { display: "flex", gap: 8, flexWrap: "wrap" },
                  children: [
                    e.jsxs("span", {
                      className: "stat-chip",
                      children: [
                        e.jsx(gs, { size: 12, color: "#60a5fa" }),
                        e.jsxs("span", {
                          children: [
                            "@",
                            (j == null ? void 0 : j.username) || "—",
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("span", {
                      className: "stat-chip",
                      children: [
                        e.jsx(Ue, { size: 12, color: "#a5b4fc" }),
                        e.jsx("span", { children: $.length }),
                      ],
                    }),
                    e.jsxs("span", {
                      className: "stat-chip",
                      children: [
                        e.jsx(_t, { size: 12, color: "#fbbf24" }),
                        e.jsxs("span", {
                          children: [
                            R,
                            " ",
                            Number(R) === 1 ? x.replace(/s$/, "") : x,
                            " (±",
                            G,
                            "%)",
                          ],
                        }),
                      ],
                    }),
                    ne.trim() &&
                      e.jsxs("span", {
                        className: "stat-chip",
                        style: { borderColor: "#4A83FF", color: "#a5b4fc" },
                        children: [
                          e.jsx(Lt, { size: 12 }),
                          e.jsx("span", { children: "DM Logging" }),
                        ],
                      }),
                  ],
                }),
                e.jsxs("div", {
                  style: {
                    background: "#242429",
                    border: "1px solid #32333b",
                    borderRadius: 12,
                    padding: "16px 18px",
                    display: "flex",
                    gap: 14,
                    alignItems: "flex-start",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
                  },
                  children: [
                    j != null && j.avatarUrl
                      ? e.jsx("img", {
                          src: j.avatarUrl,
                          alt: j.username,
                          style: {
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            flexShrink: 0,
                            objectFit: "cover",
                          },
                        })
                      : e.jsx("div", {
                          style: {
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            background: "#5865F2",
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            flexShrink: 0,
                          },
                          children: ((j == null ? void 0 : j.username) ||
                            "D")[0].toUpperCase(),
                        }),
                    e.jsxs("div", {
                      style: { minWidth: 0, flex: 1 },
                      children: [
                        e.jsxs("div", {
                          style: {
                            display: "flex",
                            alignItems: "baseline",
                            gap: 8,
                            marginBottom: 4,
                            flexWrap: "wrap",
                          },
                          children: [
                            e.jsx("span", {
                              style: {
                                fontWeight: 600,
                                fontSize: 15,
                                color: "#f2f3f5",
                              },
                              children:
                                (j == null ? void 0 : j.globalName) ||
                                (j == null ? void 0 : j.username) ||
                                "Discord Account",
                            }),
                            e.jsxs("span", {
                              style: { fontSize: 11.5, color: "#949ba4" },
                              children: [
                                "Today at ",
                                new Date().toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          style: {
                            fontSize: 14.5,
                            lineHeight: 1.45,
                            color: "#dbdee1",
                            wordBreak: "break-word",
                          },
                          children: Ls(he),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "modal-footer",
                  children: [
                    e.jsxs("button", {
                      type: "button",
                      className: "btn btn-secondary",
                      onClick: () => Ne(1),
                      disabled: oe,
                      children: [e.jsx(Ft, { size: 14 }), "Back"],
                    }),
                    e.jsx("button", {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: oe || o.length === 0,
                      onClick: Ye,
                      children: oe
                        ? "Saving…"
                        : l
                          ? "Save Changes"
                          : "Create Campaign",
                    }),
                  ],
                }),
              ],
            })
          : e.jsxs("form", {
              onSubmit: Q,
              children: [
                e.jsxs("div", {
                  className: "form-row",
                  children: [
                    e.jsxs("div", {
                      className: "form-group",
                      children: [
                        e.jsx("label", {
                          className: "form-label",
                          children: "Campaign Name",
                        }),
                        e.jsx("input", {
                          type: "text",
                          className: "input",
                          placeholder: "e.g. Ad Campaign",
                          value: i,
                          onChange: (r) => p(r.target.value),
                          required: !0,
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "form-group",
                      children: [
                        e.jsx("label", {
                          className: "form-label",
                          children: "Discord Account",
                        }),
                        e.jsx("select", {
                          className: "select",
                          value: h,
                          onChange: (r) => c(r.target.value),
                          required: !0,
                          children:
                            o.length === 0
                              ? e.jsx("option", {
                                  value: "",
                                  children: "None (add an account first)",
                                })
                              : o.map((r) =>
                                  e.jsxs(
                                    "option",
                                    {
                                      value: r.id,
                                      children: [
                                        r.globalName || r.username,
                                        " (@",
                                        r.username,
                                        ")",
                                      ],
                                    },
                                    r.id,
                                  ),
                                ),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "form-group",
                  children: [
                    e.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                      },
                      children: [
                        e.jsx("label", {
                          className: "form-label",
                          children: "Message Content",
                        }),
                        e.jsxs("div", {
                          className: "segmented",
                          style: { width: 180 },
                          children: [
                            e.jsx("button", {
                              type: "button",
                              className: `segmented-btn ${k === "rotation" ? "active" : ""}`,
                              onClick: () => E("rotation"),
                              children: "Rotation",
                            }),
                            e.jsx("button", {
                              type: "button",
                              className: `segmented-btn ${k === "sequence" ? "active" : ""}`,
                              onClick: () => E("sequence"),
                              children: "Sequence",
                            }),
                          ],
                        }),
                      ],
                    }),
                    w.map((r, v) =>
                      e.jsxs(
                        "div",
                        {
                          style: { marginTop: 8 },
                          children: [
                            e.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: 4,
                              },
                              children: [
                                e.jsxs("span", {
                                  style: {
                                    fontSize: 12,
                                    color: "var(--text-secondary)",
                                  },
                                  children: ["Message ", v + 1],
                                }),
                                w.length > 1 &&
                                  e.jsx("button", {
                                    type: "button",
                                    className: "btn btn-secondary btn-sm",
                                    onClick: () => pe(v),
                                    style: { padding: "2px 7px" },
                                    children: e.jsx(_e, { size: 12 }),
                                  }),
                              ],
                            }),
                            e.jsx("textarea", {
                              className: "textarea",
                              placeholder: "Message content",
                              value: r,
                              onChange: (B) => J(v, B.target.value),
                              required: v === 0,
                            }),
                            e.jsxs("div", {
                              style: {
                                textAlign: "right",
                                fontSize: 11.5,
                                color: "var(--text-muted)",
                                marginTop: 4,
                              },
                              children: [r.length, " / 2000"],
                            }),
                          ],
                        },
                        v,
                      ),
                    ),
                    e.jsxs("button", {
                      type: "button",
                      className: "btn btn-secondary btn-sm",
                      onClick: le,
                      style: { alignSelf: "flex-start", marginTop: 6 },
                      children: [
                        e.jsx(Fe, { size: 13 }),
                        "Add Message Variation",
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "form-group",
                  children: [
                    e.jsx("label", {
                      className: "form-label",
                      children: "Delay between runs",
                    }),
                    e.jsxs("div", {
                      className: "form-row",
                      children: [
                        e.jsx("input", {
                          type: "number",
                          min: x === "seconds" ? 10 : 1,
                          className: "input",
                          value: R,
                          onChange: (r) => C(r.target.value),
                        }),
                        e.jsxs("select", {
                          className: "select",
                          value: x,
                          onChange: (r) => A(r.target.value),
                          children: [
                            e.jsx("option", {
                              value: "seconds",
                              children: "Seconds",
                            }),
                            e.jsx("option", {
                              value: "minutes",
                              children: "Minutes",
                            }),
                            e.jsx("option", {
                              value: "hours",
                              children: "Hours",
                            }),
                          ],
                        }),
                      ],
                    }),
                    x === "seconds" &&
                      Number(R) < 30 &&
                      e.jsxs("div", {
                        style: {
                          marginTop: 6,
                          padding: "8px 10px",
                          borderRadius: 7,
                          background: "rgba(239, 68, 68, 0.1)",
                          border: "1px solid rgba(239, 68, 68, 0.3)",
                          color: "#fca5a5",
                          fontSize: 12,
                          lineHeight: 1.45,
                        },
                        children: [
                          e.jsx("strong", {
                            children: "High Risk (Under 30s):",
                          }),
                          " Sending faster than every 30 seconds can get your Discord account flagged, locked, or banned. Running at this speed is entirely your own choice and responsibility.",
                        ],
                      }),
                  ],
                }),
                e.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 14,
                  },
                  children: [
                    e.jsx("span", {
                      className: "form-label",
                      children: "Daily send window",
                    }),
                    e.jsxs("label", {
                      className: "switch",
                      children: [
                        e.jsx("input", {
                          type: "checkbox",
                          checked: u,
                          onChange: (r) => f(r.target.checked),
                        }),
                        e.jsx("span", { className: "slider" }),
                      ],
                    }),
                  ],
                }),
                u &&
                  e.jsxs("div", {
                    className: "form-row",
                    style: { marginBottom: 14 },
                    children: [
                      e.jsxs("div", {
                        className: "form-group",
                        style: { marginBottom: 0 },
                        children: [
                          e.jsx("label", {
                            className: "form-label",
                            children: "Start Time",
                          }),
                          e.jsx("input", {
                            type: "time",
                            className: "input",
                            value: L,
                            onChange: (r) => ae(r.target.value),
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "form-group",
                        style: { marginBottom: 0 },
                        children: [
                          e.jsx("label", {
                            className: "form-label",
                            children: "End Time",
                          }),
                          e.jsx("input", {
                            type: "time",
                            className: "input",
                            value: F,
                            onChange: (r) => He(r.target.value),
                          }),
                        ],
                      }),
                    ],
                  }),
                e.jsxs("div", {
                  className: "form-group",
                  children: [
                    e.jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      },
                      children: [
                        e.jsx("label", {
                          className: "form-label",
                          children: "Target Channels",
                        }),
                        e.jsxs("span", {
                          style: { fontSize: 12, color: "var(--text-muted)" },
                          children: [$.length, "/10"],
                        }),
                      ],
                    }),
                    e.jsx("textarea", {
                      className: "textarea mono",
                      placeholder: "Paste channel IDs (one per line)...",
                      value: ue,
                      onChange: (r) => Ke(r.target.value),
                      required: !0,
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "form-group",
                  children: [
                    e.jsxs("div", {
                      style: { display: "flex", alignItems: "center", gap: 6 },
                      children: [
                        e.jsx("label", {
                          className: "form-label",
                          children:
                            "DM Logging — Discord Webhook URL (optional)",
                        }),
                        e.jsx("button", {
                          type: "button",
                          className: "icon-btn",
                          style: {
                            width: 22,
                            height: 22,
                            borderRadius: "999px",
                          },
                          onClick: () => H(!0),
                          title: "How to create a Discord Webhook URL",
                          "aria-label": "How to create a Discord Webhook URL",
                          children: e.jsx(Ht, { size: 13 }),
                        }),
                      ],
                    }),
                    e.jsx("input", {
                      type: "url",
                      className: "input mono",
                      placeholder:
                        "https://discord.com/api/webhooks/... (leave empty to skip)",
                      value: ne,
                      onChange: (r) => Ee(r.target.value),
                    }),
                    e.jsx("span", {
                      style: { fontSize: 11.5, color: "var(--text-muted)" },
                      children:
                        "Forwards all DMs & direct @user pings in servers (ignores @here / @everyone) to your webhook.",
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "accordion",
                  children: [
                    e.jsxs("button", {
                      type: "button",
                      className: "accordion-trigger",
                      onClick: () => je(!re),
                      children: [
                        e.jsx("span", {
                          children: "How do I get channel IDs?",
                        }),
                        e.jsx(Me, {
                          size: 16,
                          className: `accordion-chevron ${re ? "open" : ""}`,
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className: `accordion-collapse ${re ? "open" : ""}`,
                      children: e.jsx("div", {
                        className: "accordion-collapse-inner",
                        children: e.jsxs("div", {
                          className: "accordion-body",
                          children: [
                            "In Discord: User Settings → Advanced → enable ",
                            e.jsx("strong", { children: "Developer Mode" }),
                            ". Then right-click any channel and select ",
                            e.jsx("strong", { children: "Copy Channel ID" }),
                            ".",
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "accordion",
                  children: [
                    e.jsxs("button", {
                      type: "button",
                      className: "accordion-trigger",
                      onClick: () => me(!ve),
                      children: [
                        e.jsx("span", {
                          children: "Advanced Settings (Account Safety)",
                        }),
                        e.jsx(Me, {
                          size: 16,
                          className: `accordion-chevron ${ve ? "open" : ""}`,
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className: `accordion-collapse ${ve ? "open" : ""}`,
                      children: e.jsx("div", {
                        className: "accordion-collapse-inner",
                        children: e.jsxs("div", {
                          className: "accordion-body",
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 10,
                          },
                          children: [
                            e.jsxs("div", {
                              style: {
                                padding: "10px 12px",
                                borderRadius: 8,
                                background: "#111111",
                                border: "1px solid #262626",
                              },
                              children: [
                                e.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    marginBottom: 8,
                                  },
                                  children: [
                                    e.jsx("span", {
                                      className: "form-label",
                                      style: { fontSize: 12.5 },
                                      children: "Random Interval Jitter",
                                    }),
                                    e.jsxs("span", {
                                      className: "stat-chip mono",
                                      style: {
                                        padding: "2px 8px",
                                        fontSize: 11.5,
                                      },
                                      children: ["±", G, "%"],
                                    }),
                                  ],
                                }),
                                e.jsx("input", {
                                  type: "range",
                                  min: 0,
                                  max: 50,
                                  className: "owl-range",
                                  value: G,
                                  style: {
                                    background: `linear-gradient(90deg, #3b82f6 ${G * 2}%, #23232d ${G * 2}%)`,
                                  },
                                  onChange: (r) => Ve(Number(r.target.value)),
                                }),
                                e.jsx("span", {
                                  style: {
                                    display: "block",
                                    marginTop: 6,
                                    fontSize: 11.5,
                                    color: "var(--text-muted)",
                                  },
                                  children:
                                    "Randomizes delay so sends never look robotic.",
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "9px 12px",
                                borderRadius: 8,
                                background: "#111111",
                                border: "1px solid #262626",
                              },
                              children: [
                                e.jsx("span", {
                                  style: { color: "#e4e4e7", fontSize: 12.5 },
                                  children:
                                    "Simulate typing indicator before sending",
                                }),
                                e.jsxs("label", {
                                  className: "switch",
                                  children: [
                                    e.jsx("input", {
                                      type: "checkbox",
                                      checked: qe,
                                      onChange: (r) => pt(r.target.checked),
                                    }),
                                    e.jsx("span", { className: "slider" }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "9px 12px",
                                borderRadius: 8,
                                background: "#111111",
                                border: "1px solid #262626",
                              },
                              children: [
                                e.jsx("span", {
                                  style: { color: "#e4e4e7", fontSize: 12.5 },
                                  children:
                                    "Auto-pause on 401 / captcha challenge",
                                }),
                                e.jsxs("label", {
                                  className: "switch",
                                  children: [
                                    e.jsx("input", {
                                      type: "checkbox",
                                      checked: T,
                                      onChange: (r) => O(r.target.checked),
                                    }),
                                    e.jsx("span", { className: "slider" }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "modal-footer",
                  children: [
                    e.jsx("button", {
                      type: "button",
                      className: "btn btn-secondary",
                      onClick: g,
                      children: "Cancel",
                    }),
                    e.jsxs("button", {
                      type: "submit",
                      className: "btn btn-primary",
                      disabled: oe || o.length === 0,
                      children: ["Next: Preview", e.jsx(mt, { size: 14 })],
                    }),
                  ],
                }),
              ],
            }),
        Ge &&
          e.jsx("div", {
            className: "modal-backdrop",
            onClick: () => H(!1),
            children: e.jsxs("div", {
              className: "modal-panel anim-fade-up",
              style: {
                maxWidth: 460,
                border: "1px solid rgba(99, 102, 241, 0.32)",
                background: "linear-gradient(180deg, #171722 0%, #111115 100%)",
              },
              onClick: (r) => r.stopPropagation(),
              children: [
                e.jsxs("div", {
                  className: "modal-header",
                  style: { marginBottom: 14 },
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsxs("div", {
                          className: "pill-tag",
                          style: { marginBottom: 8 },
                          children: [
                            e.jsx(Lt, { size: 12 }),
                            "DM Logging Guide",
                          ],
                        }),
                        e.jsx("h3", {
                          className: "modal-title",
                          children: "How to Create a Discord Webhook",
                        }),
                        e.jsx("p", {
                          className: "modal-desc",
                          children: "Takes 15 seconds in any server you own.",
                        }),
                      ],
                    }),
                    e.jsx("button", {
                      type: "button",
                      className: "icon-btn",
                      onClick: () => H(!1),
                      "aria-label": "Close",
                      children: e.jsx(se, { size: 16 }),
                    }),
                  ],
                }),
                e.jsx("div", {
                  style: { display: "flex", flexDirection: "column", gap: 9 },
                  children: [
                    {
                      n: "1",
                      title: "Pick a Log Channel",
                      desc: "Open your Discord server (or create a private server for your logs).",
                    },
                    {
                      n: "2",
                      title: "Open Channel Integrations",
                      desc: e.jsxs(e.Fragment, {
                        children: [
                          "Right-click the channel → ",
                          e.jsx("span", {
                            className: "stat-chip mono",
                            style: { padding: "1px 6px", fontSize: 11.5 },
                            children: "Edit Channel",
                          }),
                          " → ",
                          e.jsx("span", {
                            className: "stat-chip mono",
                            style: { padding: "1px 6px", fontSize: 11.5 },
                            children: "Integrations",
                          }),
                        ],
                      }),
                    },
                    {
                      n: "3",
                      title: "Create a Webhook",
                      desc: e.jsxs(e.Fragment, {
                        children: [
                          "Click ",
                          e.jsx("span", {
                            className: "stat-chip mono",
                            style: { padding: "1px 6px", fontSize: 11.5 },
                            children: "Webhooks",
                          }),
                          " → ",
                          e.jsx("span", {
                            className: "stat-chip mono",
                            style: { padding: "1px 6px", fontSize: 11.5 },
                            children: "New Webhook",
                          }),
                        ],
                      }),
                    },
                    {
                      n: "4",
                      title: "Copy & Paste URL",
                      desc: e.jsxs(e.Fragment, {
                        children: [
                          "Click ",
                          e.jsx("span", {
                            className: "stat-chip mono",
                            style: { padding: "1px 6px", fontSize: 11.5 },
                            children: "Copy Webhook URL",
                          }),
                          " and paste it into the DM Logging field.",
                        ],
                      }),
                    },
                  ].map((r) =>
                    e.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          padding: "10px 12px",
                          borderRadius: 10,
                          background: "#111111",
                          border: "1px solid #22222b",
                        },
                        children: [
                          e.jsx("span", {
                            style: {
                              width: 24,
                              height: 24,
                              borderRadius: 999,
                              background: "rgba(59, 130, 246, 0.16)",
                              border: "1px solid #4A83FF",
                              color: "#60a5fa",
                              fontSize: 12,
                              fontWeight: 700,
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                              marginTop: 1,
                            },
                            children: r.n,
                          }),
                          e.jsxs("div", {
                            style: { fontSize: 12.5, lineHeight: 1.55 },
                            children: [
                              e.jsx("div", {
                                style: {
                                  fontWeight: 600,
                                  color: "#f4f4f5",
                                  marginBottom: 2,
                                },
                                children: r.title,
                              }),
                              e.jsx("div", {
                                style: { color: "var(--text-secondary)" },
                                children: r.desc,
                              }),
                            ],
                          }),
                        ],
                      },
                      r.n,
                    ),
                  ),
                }),
                e.jsx("div", {
                  className: "mono",
                  style: {
                    marginTop: 12,
                    padding: "8px 10px",
                    borderRadius: 8,
                    background: "#111111",
                    border: "1px dashed #2a2a36",
                    fontSize: 11.5,
                    color: "#93c5fd",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  },
                  children:
                    "Example: https://discord.com/api/webhooks/123456.../abcdef...",
                }),
                e.jsx("div", {
                  className: "modal-footer",
                  style: { marginTop: 16 },
                  children: e.jsx("button", {
                    type: "button",
                    className: "btn btn-primary",
                    style: { width: "100%" },
                    onClick: () => H(!1),
                    children: "Got it",
                  }),
                }),
              ],
            }),
          }),
      ],
    }),
  });
}
const Re = [
  {
    selector: '[data-tour="stats"]',
    badge: "Step 1 of 6 · Overview",
    title: "Track Campaigns & Daily Quota",
    description:
      "Monitor your active campaigns, total messages sent, and daily quota in real time from one clean bar.",
    tip: "Your daily counter resets automatically at midnight.",
  },
  {
    selector: '[data-tour="add-account"]',
    badge: "Step 2 of 6 · Discord Token",
    title: "Add Your Discord Account",
    description:
      'Click "Add Discord Account" and paste your token. Owlcast verifies your profile and encrypts it with AES-256-GCM.',
    tip: "New to tokens? Use the 10-second Token Guide (/token) inside the popup to grab yours safely.",
    actionKey: "add-account",
    actionLabel: "Add Account Now",
  },
  {
    selector: '[data-tour="create-campaign"]',
    badge: "Step 3 of 6 · Automation",
    title: "Create Your First Campaign",
    description:
      "Pick your account, add message variations, paste Channel IDs, and choose your interval.",
    tip: "Adaptive Smart Cooldowns automatically learn each channel’s real slowmode so you avoid rate limits.",
    actionKey: "create-campaign",
    actionLabel: "Create Campaign",
  },
  {
    selector: '[data-tour="campaigns-section"]',
    badge: "Step 4 of 6 · DM Logging",
    title: "Manage & Log Incoming DMs",
    description:
      "Start, pause, edit, or test any campaign. Add an optional Discord Webhook URL to forward all DMs & @pings.",
    tip: "Webhook logs include a 1-click Jump link and ignore @everyone / @here spam.",
  },
  {
    selector: '[data-tour="auto-responder"]',
    badge: "Step 5 of 6 · AI & AFK",
    title: "AI & AFK DM Auto-Responder",
    description:
      "Enable AI Mode to negotiate trades using live item values and your own learned texting style, or use AFK Mode (1 reply per chat).",
    tip: "Automatically pauses whenever you start typing or send a manual message in that DM.",
  },
  {
    selector: '[data-tour="nav-tabs"]',
    badge: "Step 6 of 6 · Monitoring",
    title: "Logs, Safety & Replay Tour",
    description:
      "Switch between Dashboard, Activity Logs, and Account Safety anytime. Replay this walkthrough whenever you want from Tutorial.",
    tip: "Use intervals of 30s+ with jitter enabled for maximum account safety.",
  },
];
function Bs({ open: o, onClose: s, onAction: g }) {
  const [m, l] = n.useState(0),
    [i, p] = n.useState(null),
    h = Re[m] || Re[0],
    c = n.useCallback(() => {
      if (!o) return;
      const u = Array.from(document.querySelectorAll(h.selector)).find((ae) => {
        const F = ae.getBoundingClientRect();
        return F.width > 0 && F.height > 0;
      });
      if (!u) {
        p(null);
        return;
      }
      const f = u.getBoundingClientRect(),
        L = 8;
      p({
        top: Math.max(4, f.top - L),
        left: Math.max(4, f.left - L),
        width: Math.min(window.innerWidth - 8, f.width + L * 2),
        height: f.height + L * 2,
        bottom: f.bottom + L,
        right: f.right + L,
      });
    }, [o, h.selector]);
  if (
    (n.useEffect(() => {
      if (!o) {
        l(0);
        return;
      }
      const u = Array.from(document.querySelectorAll(h.selector)).find((ae) => {
        const F = ae.getBoundingClientRect();
        return F.width > 0 && F.height > 0;
      });
      u &&
        u.scrollIntoView({
          behavior: "smooth",
          block: "center",
          inline: "nearest",
        });
      const f = setTimeout(c, 60),
        L = setTimeout(c, 360);
      return (
        window.addEventListener("resize", c),
        window.addEventListener("scroll", c, !0),
        () => {
          (clearTimeout(f),
            clearTimeout(L),
            window.removeEventListener("resize", c),
            window.removeEventListener("scroll", c, !0));
        }
      );
    }, [o, m, h.selector, c]),
    n.useEffect(() => {
      if (!o) return;
      function A(u) {
        (u.key === "Escape" && s(),
          u.key === "ArrowRight" && (m < Re.length - 1 ? l((f) => f + 1) : s()),
          u.key === "ArrowLeft" && m > 0 && l((f) => f - 1));
      }
      return (
        window.addEventListener("keydown", A),
        () => window.removeEventListener("keydown", A)
      );
    }, [o, m, s]),
    !o)
  )
    return null;
  const k = typeof window < "u" ? window.innerWidth : 1200,
    E = typeof window < "u" ? window.innerHeight : 800,
    w = Math.min(360, k - 24);
  let M = !1,
    R = Math.max(16, E / 2 - 120),
    C = Math.max(12, (k - w) / 2),
    x = w / 2 - 10;
  if (i) {
    const A = E - (i.top + i.height),
      u = i.top;
    ((M = A < 250 && u > A),
      M
        ? (R = Math.max(12, i.top - 256))
        : (R = Math.min(E - 265, i.top + i.height + 16)));
    const f = i.left + i.width / 2;
    ((C = Math.max(12, Math.min(k - w - 12, f - w / 2))),
      (x = Math.max(20, Math.min(w - 36, f - C - 10))));
  }
  return e.jsxs("div", {
    className: "tour-root",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Onboarding Walkthrough",
    children: [
      i
        ? e.jsxs(e.Fragment, {
            children: [
              e.jsx("div", {
                className: "tour-blur-pane",
                style: { top: 0, left: 0, right: 0, height: i.top },
                onClick: s,
              }),
              e.jsx("div", {
                className: "tour-blur-pane",
                style: { top: i.top + i.height, left: 0, right: 0, bottom: 0 },
                onClick: s,
              }),
              e.jsx("div", {
                className: "tour-blur-pane",
                style: { top: i.top, left: 0, width: i.left, height: i.height },
                onClick: s,
              }),
              e.jsx("div", {
                className: "tour-blur-pane",
                style: {
                  top: i.top,
                  left: i.left + i.width,
                  right: 0,
                  height: i.height,
                },
                onClick: s,
              }),
              e.jsxs("div", {
                className: "tour-spotlight-box",
                style: {
                  top: i.top,
                  left: i.left,
                  width: i.width,
                  height: i.height,
                },
                children: [
                  e.jsx("span", { className: "tour-corner tour-corner-tl" }),
                  e.jsx("span", { className: "tour-corner tour-corner-tr" }),
                  e.jsx("span", { className: "tour-corner tour-corner-bl" }),
                  e.jsx("span", { className: "tour-corner tour-corner-br" }),
                ],
              }),
            ],
          })
        : e.jsx("div", {
            className: "tour-blur-pane",
            style: { inset: 0 },
            onClick: s,
          }),
      e.jsxs(
        "div",
        {
          className: "tour-card",
          style: { top: R, left: C, width: w },
          children: [
            i &&
              e.jsxs(e.Fragment, {
                children: [
                  e.jsx("div", {
                    className: `tour-arrow ${M ? "tour-arrow-bottom" : "tour-arrow-top"}`,
                    style: { left: x },
                  }),
                  e.jsx("div", {
                    className: `tour-pointer-chip ${M ? "tour-pointer-chip-bottom" : "tour-pointer-chip-top"}`,
                    style: { left: x - 5 },
                    "aria-hidden": "true",
                    children: M
                      ? e.jsx(xs, { size: 13 })
                      : e.jsx(ys, { size: 13 }),
                  }),
                ],
              }),
            e.jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                marginBottom: 8,
              },
              children: [
                e.jsxs("span", {
                  className: "pill-tag",
                  style: { marginBottom: 0 },
                  children: [e.jsx(Te, { size: 11 }), h.badge],
                }),
                e.jsx("button", {
                  type: "button",
                  className: "icon-btn",
                  style: { width: 26, height: 26 },
                  onClick: s,
                  "aria-label": "Close tutorial",
                  children: e.jsx(se, { size: 14 }),
                }),
              ],
            }),
            e.jsx("h3", {
              style: {
                fontSize: 16,
                fontWeight: 700,
                margin: "0 0 6px",
                color: "var(--text-primary)",
              },
              children: h.title,
            }),
            e.jsx("p", {
              style: {
                fontSize: 13,
                color: "var(--text-secondary)",
                lineHeight: 1.5,
                margin: "0 0 10px",
              },
              children: h.description,
            }),
            e.jsx("div", {
              style: {
                fontSize: 12,
                color: "#93c5fd",
                background: "#1C2D4D",
                border: "1px solid rgba(59, 130, 246, 0.25)",
                borderRadius: 8,
                padding: "7px 10px",
                lineHeight: 1.45,
                marginBottom: 14,
              },
              children: h.tip,
            }),
            e.jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                flexWrap: "wrap",
              },
              children: [
                e.jsx("div", {
                  style: { display: "flex", alignItems: "center", gap: 5 },
                  children: Re.map((A, u) =>
                    e.jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": `Go to step ${u + 1}`,
                        onClick: () => l(u),
                        style: {
                          width: u === m ? 18 : 7,
                          height: 7,
                          borderRadius: 999,
                          border: "none",
                          padding: 0,
                          cursor: "pointer",
                          background:
                            u === m ? "#3b82f6" : "rgba(255,255,255,0.2)",
                          transition: "all 0.25s ease",
                        },
                      },
                      u,
                    ),
                  ),
                }),
                e.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    flexWrap: "wrap",
                  },
                  children: [
                    h.actionKey &&
                      g &&
                      e.jsx("button", {
                        type: "button",
                        className: "btn btn-secondary btn-sm",
                        onClick: () => {
                          (s(), g(h.actionKey));
                        },
                        children: h.actionLabel,
                      }),
                    m > 0
                      ? e.jsxs("button", {
                          type: "button",
                          className: "btn btn-secondary btn-sm",
                          onClick: () => l((A) => A - 1),
                          children: [e.jsx(Ft, { size: 13 }), "Back"],
                        })
                      : e.jsx("button", {
                          type: "button",
                          className: "btn btn-secondary btn-sm",
                          onClick: s,
                          children: "Skip",
                        }),
                    m < Re.length - 1
                      ? e.jsxs("button", {
                          type: "button",
                          className: "btn btn-primary btn-sm",
                          onClick: () => l((A) => A + 1),
                          children: ["Next", e.jsx(mt, { size: 13 })],
                        })
                      : e.jsxs("button", {
                          type: "button",
                          className: "btn btn-primary btn-sm",
                          onClick: s,
                          children: [e.jsx(ut, { size: 13 }), "Finish"],
                        }),
                  ],
                }),
              ],
            }),
          ],
        },
        m,
      ),
    ],
  });
}
function Ie(o) {
  try {
    return localStorage.getItem(o);
  } catch {
    return null;
  }
}
function be(o, s) {
  try {
    localStorage.setItem(o, s);
  } catch {}
}
function ct(o) {
  try {
    localStorage.removeItem(o);
  } catch {}
}
function Ps(o) {
  if (!o) return "—";
  const s = Math.max(0, Math.round((new Date(o).getTime() - Date.now()) / 1e3));
  if (s <= 1) return "Casting…";
  if (s < 60) return `${s}s`;
  const g = Math.floor(s / 60),
    m = s % 60;
  return `${g}m ${m}s`;
}
function Os({ label: o }) {
  const [, s] = n.useState(0);
  n.useEffect(() => {
    const c = setInterval(() => s((k) => k + 1), 1e3);
    return () => clearInterval(c);
  }, []);
  const g = new Date(),
    m = new Date(g);
  m.setHours(24, 0, 0, 0);
  const l = Math.max(0, Math.floor((m.getTime() - g.getTime()) / 1e3)),
    i = String(Math.floor(l / 3600)).padStart(2, "0"),
    p = String(Math.floor((l % 3600) / 60)).padStart(2, "0"),
    h = String(l % 60).padStart(2, "0");
  return e.jsxs("span", {
    className: "plan-badge mono",
    children: [o, " ", i, ":", p, ":", h],
  });
}
function Ks({
  user: o,
  initialDashboard: s,
  initialDashboardError: g,
  onNavigate: m,
  onUserUpdate: l,
  onLogout: i,
}) {
  const [p, h] = n.useState("dashboard"),
    [c, k] = n.useState(o.language || Ie("owlcast_lang") || "en"),
    [E, w] = n.useState(!1),
    [M, R] = n.useState(!1),
    C = n.useRef(null),
    [x, A] = n.useState(() => (s == null ? void 0 : s.accounts) || []),
    [u, f] = n.useState(() => (s == null ? void 0 : s.campaigns) || []),
    [L, ae] = n.useState(() => (s == null ? void 0 : s.totalSent) || 0),
    [F, He] = n.useState(() => (s == null ? void 0 : s.dailySent) || 0),
    [ue, Ke] = n.useState(
      () => (s == null ? void 0 : s.dailyLimit) ?? o.dailyLimit ?? 0,
    ),
    [ne, Ee] = n.useState(() => (s == null ? void 0 : s.logs) || []),
    [Ge, H] = n.useState(!1),
    [re, je] = n.useState(null),
    [ve, me] = n.useState(!1),
    [G, Ve] = n.useState(() => Ie("owlcast_hide_tutorial") !== "1"),
    [qe, pt] = n.useState(null),
    [T, O] = n.useState(null),
    [Y, Ne] = n.useState(!1),
    [we, ke] = n.useState(""),
    [Le, Se] = n.useState(g || ""),
    [oe, Ce] = n.useState(!s && !g),
    [I, W] = n.useState(null),
    [$, J] = n.useState(null),
    [le, pe] = n.useState(null),
    [Q, Ye] = n.useState(!1),
    [j, V] = n.useState(""),
    [U, he] = n.useState(!1),
    [K, ie] = n.useState("static"),
    [r, v] = n.useState(""),
    [B, Z] = n.useState(""),
    [We, Je] = n.useState(60),
    [ht, Qe] = n.useState(8),
    [gt, Ze] = n.useState(!0),
    [xt, yt] = n.useState(!1),
    [ft, ge] = n.useState(null),
    [bt, Xe] = n.useState(null),
    [jt, et] = n.useState(() => Ie("owlcast_safety_reviewed") === "1"),
    [Kt, Gt] = n.useState(() => Ie("owlcast_onboarding_done") === "1"),
    [Be, Vt] = n.useState(() => Ie("owlcast_ref_code") || ""),
    [xe, Pe] = n.useState(!1),
    [vt, Oe] = n.useState(""),
    [Nt, wt] = n.useState(!1),
    [qt, $e] = n.useState(!1),
    ce = q.useRef(0),
    ye = q.useRef(0),
    tt = q.useRef(!1),
    Ae = q.useRef({}),
    de = q.useRef({}),
    kt = q.useRef(j),
    St = q.useRef(Q);
  ((kt.current = j), (St.current = Q));
  const b = n.useCallback((t) => {
      (ke(t), setTimeout(() => ke((a) => (a === t ? "" : a)), 3e3));
    }, []),
    D = n.useCallback(
      async (t = !1, a = null) => {
        if (
          t &&
          (tt.current ||
            (typeof document < "u" && document.hidden) ||
            Date.now() - ye.current < 3500 ||
            Object.keys(Ae.current).length > 0)
        )
          return;
        const d = ce.current;
        tt.current = !0;
        try {
          const y = a || (await z.getDashboard());
          if (d !== ce.current) return;
          const S = y.accounts || [];
          (A(S),
            f(y.campaigns || []),
            ae(y.totalSent || 0),
            He(y.dailySent || 0),
            Ke(y.dailyLimit || 0),
            Ee(y.logs || []),
            Se(""));
          const ee = kt.current,
            te = ee ? S.find((ze) => ze.id === ee) : null,
            P = te || S[0] || null;
          (te || V(P ? P.id : ""),
            P &&
              (!te || !St.current) &&
              (he(!!P.autoReplyEnabled),
              ie(P.autoReplyMode === "ai" ? "ai" : "static"),
              v(P.autoReplyMessage || ""),
              Z(P.autoReplyAiPrompt || ""),
              Je(P.autoReplyCooldownMin || 60),
              Qe(P.autoReplyMaxTurns || 8),
              Ze(P.autoReplyStopOnOwner !== !1)));
        } catch (y) {
          y.message.includes("Unauthorized")
            ? (Mt(), i())
            : Se(y.message || "Failed to load dashboard data.");
        } finally {
          ((tt.current = !1), Ce(!1));
        }
      },
      [i],
    );
  (n.useEffect(() => {
    s ? D(!1, s) : g ? Ce(!1) : D(!1);
  }, [D, s, g]),
    zs(() => D(!0), 8e3),
    n.useEffect(() => {
      function t(a) {
        C.current && !C.current.contains(a.target) && (w(!1), R(!1));
      }
      return (
        document.addEventListener("mousedown", t),
        document.addEventListener("touchstart", t),
        () => {
          (document.removeEventListener("mousedown", t),
            document.removeEventListener("touchstart", t));
        }
      );
    }, []));
  function st(t) {
    (Ve(t), t ? ct("owlcast_hide_tutorial") : be("owlcast_hide_tutorial", "1"));
  }
  async function Ct(t) {
    (k(t), be("owlcast_lang", t), R(!1), w(!1));
    try {
      const a = await z.updatePreferences({ language: t });
      a.user && l(a.user);
    } catch {}
  }
  async function Yt(t, a) {
    if (!Ae.current[t]) {
      Ae.current[t] = !0;
      try {
        for (; de.current[t];) {
          const d = de.current[t];
          delete de.current[t];
          const y = ce.current,
            S = await z.updateCampaign(t, { status: d });
          if (((ye.current = Date.now()), ce.current !== y)) break;
          de.current[t] ||
            (S != null &&
              S.campaign &&
              f((ee) => ee.map((te) => (te.id === t ? S.campaign : te))),
            b(d === "running" ? `Started "${a}"` : `Paused "${a}"`));
        }
      } catch (d) {
        (delete de.current[t], D(!1), b(d.message));
      } finally {
        delete Ae.current[t];
      }
    }
  }
  function Jt(t) {
    if (Y) return;
    const a = t.status === "running" ? "paused" : "running";
    ((ce.current += 1),
      (ye.current = Date.now()),
      (de.current[t.id] = a),
      f((d) => d.map((y) => (y.id === t.id ? { ...y, status: a } : y))),
      Yt(t.id, t.name));
  }
  async function Qt(t) {
    if (!T) {
      O(t.id);
      try {
        (await z.runCampaignNow(t.id),
          b(`Triggered immediate send for "${t.name}"`),
          setTimeout(D, 1500));
      } catch (a) {
        b(a.message);
      } finally {
        O(null);
      }
    }
  }
  async function At(t) {
    J({
      campaignName: t.name,
      loading: !0,
      error: "",
      channels: (t.targetChannels || []).map((a) => ({ id: a, name: "" })),
    });
    try {
      const a = await z.getCampaignChannels(t.id);
      J({
        campaignName: t.name,
        loading: !1,
        error: "",
        channels: a.channels || [],
      });
    } catch (a) {
      J((d) =>
        d
          ? {
              ...d,
              loading: !1,
              error: a.message || "Failed to fetch channels",
            }
          : null,
      );
    }
  }
  async function Zt() {
    if (Y || u.length === 0) return;
    const a = u.some((d) => d.status === "running") ? "paused" : "running";
    ((ce.current += 1),
      (ye.current = Date.now()),
      (de.current = {}),
      (Ae.current = {}),
      Ne(!0),
      f((d) => d.map((y) => ({ ...y, status: a }))));
    try {
      const d = await z.bulkCampaignStatus(a);
      ((ye.current = Date.now()),
        b(
          a === "paused"
            ? `Paused ${d.updated ?? u.length} campaign(s)`
            : `Started ${d.updated ?? u.length} campaign(s)`,
        ));
    } catch (d) {
      (D(!1), b(d.message));
    } finally {
      Ne(!1);
    }
  }
  async function Xt(t) {
    if (!T) {
      (O(t), f((a) => a.filter((d) => d.id !== t)));
      try {
        (await z.deleteCampaign(t), await D(), b("Campaign deleted"));
      } catch (a) {
        (await D(), b(a.message));
      } finally {
        O(null);
      }
    }
  }
  async function Dt(t) {
    if (!T) {
      O(t);
      try {
        const a = await z.verifyAccount(t);
        (await D(),
          b(a.error ? `Token check: ${a.error}` : "Discord account verified"));
      } catch (a) {
        b(a.message);
      } finally {
        O(null);
      }
    }
  }
  async function es(t) {
    if (!T) {
      (O(t), A((a) => a.filter((d) => d.id !== t)));
      try {
        (await z.deleteAccount(t), await D(), b("Discord account removed"));
      } catch (a) {
        (await D(), b(a.message));
      } finally {
        O(null);
      }
    }
  }
  async function ts() {
    if (!T) {
      (O("clear-logs"), Ee([]));
      try {
        (await z.clearLogs(), await D(), b("Activity logs cleared"));
      } catch (t) {
        (await D(), b(t.message));
      } finally {
        O(null);
      }
    }
  }
  function ss(t) {
    V(t);
    const a = x.find((d) => d.id === t);
    a &&
      (he(!!a.autoReplyEnabled),
      ie(a.autoReplyMode === "ai" ? "ai" : "static"),
      v(a.autoReplyMessage || ""),
      Z(a.autoReplyAiPrompt || ""),
      Je(a.autoReplyCooldownMin || 60),
      Qe(a.autoReplyMaxTurns || 8),
      Ze(a.autoReplyStopOnOwner !== !1));
  }
  async function as(t) {
    if ((t.preventDefault(), !!j)) {
      yt(!0);
      try {
        (await z.updateAccountAutoReply(j, {
          enabled: U,
          mode: K,
          message: r,
          aiPrompt: B,
          cooldownMin: Math.max(5, Number(We) || 60),
          maxTurns: Math.min(30, Math.max(1, Number(ht) || 8)),
          stopOnOwner: gt,
        }),
          await D(),
          b(
            U
              ? K === "ai"
                ? "AI DM Mode saved & active"
                : "DM Auto-Responder saved & active"
              : "DM Auto-Responder disabled",
          ));
      } catch (a) {
        b(a.message);
      } finally {
        yt(!1);
      }
    }
  }
  async function ns() {
    try {
      (await z.logout(), Mt(), i());
    } catch (t) {
      b(t.message || "Unable to sign out.");
    }
  }
  async function rs(t) {
    if ((t.preventDefault(), !(!Be.trim() || xe))) {
      (Pe(!0), Oe(""));
      try {
        const a = await z.claimReferral(Be.trim());
        (a != null && a.user && l(a.user),
          ct("owlcast_ref_code"),
          b(
            (a == null ? void 0 : a.message) ||
              "Referral applied. Your referrer earns +200 daily messages.",
          ));
      } catch (a) {
        Oe(a.message || "Unable to apply referral code.");
      } finally {
        Pe(!1);
      }
    }
  }
  async function os() {
    if (!xe) {
      (Pe(!0), Oe(""));
      try {
        const t = await z.skipReferral();
        (t != null && t.user && l(t.user), ct("owlcast_ref_code"));
      } catch (t) {
        Oe(t.message || "Unable to skip.");
      } finally {
        Pe(!1);
      }
    }
  }
  const X = o.role === "admin" || o.email === "altzyroop@gmail.com",
    _ =
      X ||
      String(o.plan || "").toUpperCase() === "PREMIUM" ||
      String(o.plan || "").toUpperCase() === "ADMIN",
    fe =
      !X &&
      !_ &&
      (String(o.plan || "").toUpperCase() === "TRIAL" ||
        String(o.plan || "").toUpperCase() === "FREE"),
    at = X ? 1 / 0 : _ ? 10 : fe ? 1 : 2,
    zt = X || _ || !fe ? 1 / 0 : 5,
    Rt = !X && x.length >= at,
    It = !X && u.length >= zt,
    De = "https://discord.gg/pPADBjhCas",
    Tt = ue > 0,
    ls = Tt ? Math.min(100, Math.round((F / ue) * 100)) : 100;
  (x.length > 0, u.length > 0);
  const is = u.filter((t) => t.status === "running").length;
  return e.jsxs("div", {
    className: "app-shell",
    dir: c === "ar" ? "rtl" : "ltr",
    children: [
      e.jsxs("header", {
        className: "navbar",
        children: [
          e.jsxs("div", {
            className: "navbar-inner",
            children: [
              e.jsxs("div", {
                className: "nav-left",
                children: [
                  e.jsxs("a", {
                    href: "/dashboard",
                    className: "brand",
                    onClick: (t) => {
                      (t.preventDefault(), h("dashboard"));
                    },
                    children: [
                      e.jsx(cs, { size: 30 }),
                      e.jsx("span", { children: "Owlcast" }),
                    ],
                  }),
                  e.jsxs("nav", {
                    className: "nav-links",
                    "data-tour": "nav-tabs",
                    children: [
                      e.jsx("button", {
                        type: "button",
                        className: `nav-pill ${p === "dashboard" ? "active" : ""}`,
                        onClick: () => h("dashboard"),
                        children: N(c, "dashboard"),
                      }),
                      e.jsx("button", {
                        type: "button",
                        className: `nav-pill ${p === "logs" ? "active" : ""}`,
                        onClick: () => h("logs"),
                        children: N(c, "activityLogs"),
                      }),
                      e.jsx("button", {
                        type: "button",
                        className: `nav-pill ${p === "safety" ? "active" : ""}`,
                        onClick: () => {
                          (h("safety"),
                            jt || (et(!0), be("owlcast_safety_reviewed", "1")));
                        },
                        children: N(c, "accountSafety"),
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "nav-right",
                ref: C,
                style: { position: "relative" },
                children: [
                  !G &&
                    p === "dashboard" &&
                    e.jsxs("button", {
                      type: "button",
                      className: "btn btn-secondary btn-sm",
                      onClick: () => st(!0),
                      title: "Open Interactive Quick-Start Tutorial",
                      children: [
                        e.jsx(Ht, { size: 14 }),
                        e.jsx("span", {
                          className: "hide-mobile",
                          children: "Tutorial",
                        }),
                      ],
                    }),
                  !_ &&
                    e.jsxs("a", {
                      href: De,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "btn btn-primary btn-sm hide-mobile",
                      style: { textDecoration: "none", whiteSpace: "nowrap" },
                      title: "Upgrade to Pro ($4.99 / 2w)",
                      children: [e.jsx(nt, { size: 13 }), "Upgrade"],
                    }),
                  e.jsxs("button", {
                    type: "button",
                    className: "user-pill",
                    onClick: () => {
                      (w((t) => !t), R(!1));
                    },
                    title: o.email,
                    children: [
                      e.jsx("img", {
                        src: o.avatar,
                        alt: o.name,
                        className: "user-avatar",
                      }),
                      e.jsx("span", {
                        className: "user-pill-name",
                        children: o.name,
                      }),
                      e.jsx("span", {
                        className: "plan-badge",
                        style: _
                          ? {
                              background: "rgba(245, 158, 11, 0.16)",
                              color: "#fbbf24",
                              borderColor: "rgba(245, 158, 11, 0.4)",
                            }
                          : void 0,
                        children: _ ? "PRO" : fe ? "FREE" : o.plan || "FREE",
                      }),
                    ],
                  }),
                  E &&
                    e.jsxs("div", {
                      className: "user-dropdown",
                      children: [
                        e.jsxs("div", {
                          className: "dropdown-header",
                          children: [
                            e.jsx("div", {
                              style: { fontWeight: 600, fontSize: 13 },
                              children: o.name,
                            }),
                            e.jsx("div", {
                              style: {
                                fontSize: 11.5,
                                color: "var(--text-muted)",
                              },
                              children: o.email,
                            }),
                          ],
                        }),
                        e.jsx("a", {
                          href: De,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "dropdown-item",
                          style: { textDecoration: "none" },
                          onClick: () => w(!1),
                          children: e.jsxs("span", {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                            },
                            children: [
                              e.jsx(fs, { size: 14 }),
                              _ ? "Discord Server" : "Upgrade ($4.99 / 2w)",
                            ],
                          }),
                        }),
                        e.jsxs("button", {
                          type: "button",
                          className: "dropdown-item",
                          onClick: () => R((t) => !t),
                          children: [
                            e.jsxs("span", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                              },
                              children: [
                                e.jsx(bs, { size: 14 }),
                                N(c, "language"),
                              ],
                            }),
                            e.jsx(js, { size: 14 }),
                          ],
                        }),
                        e.jsx("button", {
                          type: "button",
                          className: "dropdown-item danger",
                          onClick: ns,
                          children: e.jsxs("span", {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                            },
                            children: [
                              e.jsx(vs, { size: 14 }),
                              N(c, "signOut"),
                            ],
                          }),
                        }),
                        M &&
                          e.jsxs("div", {
                            className: "lang-submenu",
                            children: [
                              e.jsx("div", {
                                className: "dropdown-header",
                                style: {
                                  fontSize: 11.5,
                                  color: "var(--text-muted)",
                                },
                                children: N(c, "language"),
                              }),
                              $t.map((t) =>
                                e.jsxs(
                                  "button",
                                  {
                                    type: "button",
                                    className: `dropdown-item ${c === t.code ? "selected" : ""}`,
                                    onClick: () => Ct(t.code),
                                    children: [
                                      e.jsxs("span", {
                                        style: {
                                          display: "flex",
                                          alignItems: "center",
                                          gap: 8,
                                        },
                                        children: [
                                          e.jsx("span", {
                                            className: "mono",
                                            style: {
                                              fontSize: 11,
                                              color: "var(--text-muted)",
                                              minWidth: 36,
                                            },
                                            children: t.short,
                                          }),
                                          e.jsx("span", { children: t.label }),
                                        ],
                                      }),
                                      c === t.code &&
                                        e.jsx(ut, {
                                          size: 13,
                                          color: "#60a5fa",
                                        }),
                                    ],
                                  },
                                  t.code,
                                ),
                              ),
                            ],
                          }),
                      ],
                    }),
                ],
              }),
            ],
          }),
          e.jsxs("div", {
            className: "mobile-nav",
            "data-tour": "nav-tabs",
            children: [
              e.jsx("button", {
                type: "button",
                className: `nav-pill ${p === "dashboard" ? "active" : ""}`,
                onClick: () => h("dashboard"),
                children: N(c, "dashboard"),
              }),
              e.jsx("button", {
                type: "button",
                className: `nav-pill ${p === "logs" ? "active" : ""}`,
                onClick: () => h("logs"),
                children: N(c, "activityLogs"),
              }),
              e.jsx("button", {
                type: "button",
                className: `nav-pill ${p === "safety" ? "active" : ""}`,
                onClick: () => {
                  (h("safety"), et(!0), be("owlcast_safety_reviewed", "1"));
                },
                children: N(c, "accountSafety"),
              }),
            ],
          }),
        ],
      }),
      e.jsxs("main", {
        className: "main-container dashboard-main",
        children: [
          Le &&
            e.jsxs("div", {
              className: "error-banner",
              style: {
                marginBottom: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
              },
              children: [
                e.jsx("span", { children: Le }),
                e.jsxs("button", {
                  type: "button",
                  className: "btn btn-secondary btn-sm",
                  onClick: () => D(!1),
                  children: [e.jsx(dt, { size: 13 }), "Retry"],
                }),
              ],
            }),
          we && e.jsx("div", { className: "floating-toast", children: we }),
          p === "dashboard" && oe
            ? e.jsxs("div", {
                style: { display: "flex", flexDirection: "column", gap: 16 },
                children: [
                  e.jsx("div", {
                    className: "card",
                    style: { padding: "14px 20px" },
                    children: e.jsx(ds, { label: "Loading", maxWidth: 340 }),
                  }),
                  e.jsx("div", {
                    style: {
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: 14,
                    },
                    children: [1, 2].map((t) =>
                      e.jsxs(
                        "div",
                        {
                          className: "card",
                          style: { padding: "18px 20px" },
                          children: [
                            e.jsx("div", {
                              className: "skeleton-line",
                              style: {
                                width: "42%",
                                height: 14,
                                marginBottom: 14,
                              },
                            }),
                            e.jsx("div", {
                              className: "skeleton-line",
                              style: {
                                width: "28%",
                                height: 28,
                                marginBottom: 12,
                              },
                            }),
                            e.jsx("div", {
                              className: "skeleton-line",
                              style: { width: "68%", height: 12 },
                            }),
                          ],
                        },
                        t,
                      ),
                    ),
                  }),
                  [1, 2].map((t) =>
                    e.jsxs(
                      "div",
                      {
                        className: "card",
                        style: { padding: "20px" },
                        children: [
                          e.jsx("div", {
                            className: "skeleton-line",
                            style: {
                              width: "32%",
                              height: 18,
                              marginBottom: 10,
                            },
                          }),
                          e.jsx("div", {
                            className: "skeleton-line",
                            style: {
                              width: "58%",
                              height: 13,
                              marginBottom: 16,
                            },
                          }),
                          e.jsx("div", {
                            className: "skeleton-line",
                            style: { width: "100%", height: 54 },
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                ],
              })
            : p === "dashboard" &&
              e.jsxs(e.Fragment, {
                children: [
                  fe &&
                    e.jsxs("section", {
                      className: "card anim-fade-up",
                      style: {
                        padding: "16px 20px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 14,
                        flexWrap: "wrap",
                      },
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsxs("span", {
                              className: "pill-tag",
                              style: { marginBottom: 0 },
                              children: [
                                e.jsx(Te, {
                                  size: 12,
                                  color: "var(--primary)",
                                }),
                                "Free Plan · No Expiration",
                              ],
                            }),
                            e.jsx("div", {
                              style: {
                                fontSize: 13,
                                color: "var(--text-secondary)",
                                marginTop: 6,
                              },
                              children:
                                "Up to 1,000 messages per day · 1 Discord account · 5 campaigns",
                            }),
                          ],
                        }),
                        e.jsxs("a", {
                          href: De,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "btn btn-primary btn-sm",
                          style: { textDecoration: "none" },
                          children: [e.jsx(nt, { size: 13 }), "Upgrade to Pro"],
                        }),
                      ],
                    }),
                  !Kt &&
                    (x.length === 0 || u.length === 0) &&
                    (() => {
                      const t = x.length > 0,
                        a = u.length > 0,
                        d = jt,
                        y = [t, a, d].filter(Boolean).length,
                        S = Math.round((y / 3) * 100);
                      return e.jsxs("section", {
                        className: "card anim-fade-up",
                        style: { padding: "18px 20px" },
                        children: [
                          e.jsxs("div", {
                            className: "card-header",
                            style: { marginBottom: 10 },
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
                                      e.jsx("h2", {
                                        className: "card-title",
                                        style: { margin: 0 },
                                        children: "Quick Start Setup",
                                      }),
                                      e.jsxs("span", {
                                        className: "pill-tag",
                                        style: { marginBottom: 0 },
                                        children: [y, "/3 completed"],
                                      }),
                                    ],
                                  }),
                                  e.jsx("p", {
                                    className: "card-subtitle",
                                    style: { margin: "3px 0 0" },
                                    children:
                                      "Follow these 3 quick steps to launch your first automated Discord campaign in under 2 minutes.",
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 6,
                                },
                                children: [
                                  e.jsxs("button", {
                                    type: "button",
                                    className: "btn btn-secondary btn-sm",
                                    onClick: () => st(!0),
                                    children: [
                                      e.jsx(Te, { size: 13 }),
                                      " Take Tour",
                                    ],
                                  }),
                                  e.jsx("button", {
                                    type: "button",
                                    className: "icon-btn",
                                    title: "Dismiss checklist",
                                    "aria-label":
                                      "Dismiss getting started checklist",
                                    onClick: () => {
                                      (Gt(!0),
                                        be("owlcast_onboarding_done", "1"));
                                    },
                                    children: e.jsx(se, { size: 14 }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsx("div", {
                            style: {
                              height: 5,
                              borderRadius: 999,
                              background: "rgba(255,255,255,0.08)",
                              overflow: "hidden",
                              marginBottom: 12,
                            },
                            "aria-hidden": "true",
                            children: e.jsx("div", {
                              style: {
                                width: `${S}%`,
                                height: "100%",
                                borderRadius: 999,
                                background:
                                  "linear-gradient(90deg, #3b82f6, #22c55e)",
                                transition: "width 0.3s ease",
                              },
                            }),
                          }),
                          e.jsxs("div", {
                            style: { display: "grid", gap: 8 },
                            children: [
                              e.jsxs("div", {
                                className: "setup-step-row",
                                children: [
                                  e.jsxs("div", {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 10,
                                    },
                                    children: [
                                      t
                                        ? e.jsx(rt, {
                                            size: 17,
                                            color: "var(--accent-green)",
                                          })
                                        : e.jsx(ot, {
                                            size: 17,
                                            color: "var(--accent-blue)",
                                          }),
                                      e.jsxs("div", {
                                        children: [
                                          e.jsx("div", {
                                            style: {
                                              fontSize: 13.5,
                                              fontWeight: 600,
                                              color: t
                                                ? "var(--text-secondary)"
                                                : "var(--text-primary)",
                                            },
                                            children:
                                              "1. Add your Discord account",
                                          }),
                                          e.jsxs("div", {
                                            style: {
                                              fontSize: 12,
                                              color: "var(--text-muted)",
                                            },
                                            children: [
                                              "Paste your Discord token (AES-256 encrypted). Need help?",
                                              " ",
                                              e.jsx("a", {
                                                href: "/token",
                                                onClick: (ee) => {
                                                  (ee.preventDefault(),
                                                    m("token"));
                                                },
                                                style: {
                                                  color: "#60a5fa",
                                                  textDecoration: "underline",
                                                },
                                                children:
                                                  "10-second Token Guide →",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  !t &&
                                    e.jsxs("button", {
                                      type: "button",
                                      className: "btn btn-primary btn-sm",
                                      onClick: () => H(!0),
                                      children: [
                                        e.jsx(Fe, { size: 13 }),
                                        " Add Account",
                                      ],
                                    }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "setup-step-row",
                                children: [
                                  e.jsxs("div", {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 10,
                                    },
                                    children: [
                                      a
                                        ? e.jsx(rt, {
                                            size: 17,
                                            color: "var(--accent-green)",
                                          })
                                        : e.jsx(ot, {
                                            size: 17,
                                            color: t
                                              ? "var(--accent-blue)"
                                              : "var(--text-muted)",
                                          }),
                                      e.jsxs("div", {
                                        children: [
                                          e.jsx("div", {
                                            style: {
                                              fontSize: 13.5,
                                              fontWeight: 600,
                                              color: a
                                                ? "var(--text-secondary)"
                                                : "var(--text-primary)",
                                            },
                                            children:
                                              "2. Create your first campaign",
                                          }),
                                          e.jsx("div", {
                                            style: {
                                              fontSize: 12,
                                              color: "var(--text-muted)",
                                            },
                                            children: t
                                              ? "Add your messages & Channel IDs — adaptive smart cooldowns auto-prevent rate limits."
                                              : "Add a Discord account first, then pick your target channels & messages.",
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  !a &&
                                    e.jsxs("button", {
                                      type: "button",
                                      className: t
                                        ? "btn btn-primary btn-sm"
                                        : "btn btn-secondary btn-sm",
                                      disabled: !t,
                                      onClick: () => me(!0),
                                      children: [
                                        e.jsx(Fe, { size: 13 }),
                                        " Create Campaign",
                                      ],
                                    }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "setup-step-row",
                                children: [
                                  e.jsxs("div", {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 10,
                                    },
                                    children: [
                                      d
                                        ? e.jsx(rt, {
                                            size: 17,
                                            color: "var(--accent-green)",
                                          })
                                        : e.jsx(ot, {
                                            size: 17,
                                            color: "var(--text-muted)",
                                          }),
                                      e.jsxs("div", {
                                        children: [
                                          e.jsx("div", {
                                            style: {
                                              fontSize: 13.5,
                                              fontWeight: 600,
                                              color: d
                                                ? "var(--text-secondary)"
                                                : "var(--text-primary)",
                                            },
                                            children:
                                              "3. Review safety & smart DM responder",
                                          }),
                                          e.jsx("div", {
                                            style: {
                                              fontSize: 12,
                                              color: "var(--text-muted)",
                                            },
                                            children:
                                              "Check slowmode pacing, jitter, and optional AI / AFK DM auto-replies.",
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  !d &&
                                    e.jsxs("button", {
                                      type: "button",
                                      className: "btn btn-secondary btn-sm",
                                      onClick: () => {
                                        (et(!0),
                                          be("owlcast_safety_reviewed", "1"),
                                          h("safety"));
                                      },
                                      children: [
                                        e.jsx(Ns, { size: 13 }),
                                        " Review Safety",
                                      ],
                                    }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      });
                    })(),
                  e.jsxs("section", {
                    className:
                      "card anim-fade-up dashboard-section dashboard-accounts-section",
                    style: {
                      padding: "20px 22px",
                      position: "relative",
                      zIndex: bt ? 30 : 2,
                    },
                    children: [
                      e.jsxs("div", {
                        className: "card-header",
                        style: { marginBottom: 14 },
                        children: [
                          e.jsxs("div", {
                            children: [
                              e.jsxs("h2", {
                                className: "card-title",
                                children: [
                                  N(c, "yourAccounts"),
                                  " ",
                                  e.jsxs("span", {
                                    style: {
                                      fontSize: 13,
                                      fontWeight: 500,
                                      color: "var(--text-muted)",
                                    },
                                    children: [
                                      "(",
                                      x.length,
                                      "/",
                                      X ? "∞" : at,
                                      ")",
                                    ],
                                  }),
                                ],
                              }),
                              e.jsx("p", {
                                className: "card-subtitle hide-mobile",
                                children: N(c, "yourAccountsDesc"),
                              }),
                            ],
                          }),
                          e.jsxs("button", {
                            type: "button",
                            "data-tour": "add-account",
                            className: "btn btn-primary btn-sm",
                            onClick: () => {
                              if (Rt) {
                                b(
                                  _
                                    ? "Pro plan limit reached (10 accounts max)"
                                    : fe
                                      ? "Free plan includes 1 Discord account. Upgrade to Pro for up to 10 accounts."
                                      : "Standard plan includes 2 Discord accounts. Buy Pro in our Discord server.",
                                );
                                return;
                              }
                              H(!0);
                            },
                            children: [
                              e.jsx(Fe, { size: 14 }),
                              Rt && !_
                                ? `Limit Reached (${x.length}/${at})`
                                : N(c, "addAccount"),
                            ],
                          }),
                        ],
                      }),
                      x.length === 0
                        ? e.jsxs("div", {
                            className: "empty-box",
                            children: [
                              N(c, "noAccounts"),
                              " Click ",
                              e.jsx("strong", { children: N(c, "addAccount") }),
                              " to connect one in 10 seconds.",
                            ],
                          })
                        : e.jsx("div", {
                            className: "accounts-grid",
                            children: x.map((t) => {
                              const a = bt === t.id,
                                d =
                                  t.status === "active"
                                    ? "var(--success)"
                                    : t.status === "rate_limited"
                                      ? "var(--warning)"
                                      : "var(--danger)";
                              return e.jsxs(
                                "div",
                                {
                                  className: "account-item",
                                  style: {
                                    padding: "12px 14px",
                                    borderRadius: 12,
                                    background: "var(--surface-secondary)",
                                    borderColor: "var(--border)",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                  },
                                  children: [
                                    e.jsxs("div", {
                                      className: "account-meta",
                                      children: [
                                        e.jsx("img", {
                                          src: t.avatarUrl,
                                          alt: t.username,
                                          className: "account-avatar",
                                          style: { width: 38, height: 38 },
                                        }),
                                        e.jsxs("div", {
                                          style: { minWidth: 0, flex: 1 },
                                          children: [
                                            e.jsxs("div", {
                                              style: {
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 7,
                                              },
                                              children: [
                                                e.jsx("span", {
                                                  className: "account-name",
                                                  style: { fontSize: 14 },
                                                  children:
                                                    t.globalName || t.username,
                                                }),
                                                e.jsx("span", {
                                                  style: {
                                                    width: 8,
                                                    height: 8,
                                                    borderRadius: "50%",
                                                    background: d,
                                                    display: "inline-block",
                                                    flexShrink: 0,
                                                  },
                                                  title:
                                                    t.status === "active"
                                                      ? "Connection healthy"
                                                      : t.status ===
                                                          "rate_limited"
                                                        ? "Rate limited — cooling down"
                                                        : "Token invalid — re-verify",
                                                }),
                                              ],
                                            }),
                                            e.jsxs("div", {
                                              className: "account-sub mono",
                                              style: { fontSize: 12 },
                                              children: [
                                                "@",
                                                t.username,
                                                e.jsxs("span", {
                                                  className: "hide-mobile",
                                                  children: [" · ", t.id],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs("div", {
                                      className: "camp-menu-wrap",
                                      children: [
                                        e.jsx("button", {
                                          type: "button",
                                          className: "icon-btn",
                                          style: {
                                            width: 32,
                                            height: 32,
                                            border: "none",
                                            background: "transparent",
                                          },
                                          "aria-label": `Account options for @${t.username}`,
                                          "aria-expanded": a,
                                          onClick: () =>
                                            Xe((y) =>
                                              y === t.id ? null : t.id,
                                            ),
                                          children: e.jsx(Wt, { size: 15 }),
                                        }),
                                        a &&
                                          e.jsxs("div", {
                                            className: "camp-dropdown",
                                            children: [
                                              e.jsxs("button", {
                                                type: "button",
                                                className: "camp-dropdown-item",
                                                disabled: T === t.id,
                                                onClick: () => {
                                                  (Xe(null), Dt(t.id));
                                                },
                                                children: [
                                                  e.jsx(dt, {
                                                    size: 14,
                                                    color:
                                                      "var(--text-secondary)",
                                                  }),
                                                  "Re-verify Connection",
                                                ],
                                              }),
                                              e.jsxs("button", {
                                                type: "button",
                                                className:
                                                  "camp-dropdown-item danger",
                                                disabled: T === t.id,
                                                onClick: () => {
                                                  (Xe(null),
                                                    W({
                                                      title:
                                                        "Remove Discord Account?",
                                                      message: `Disconnect @${t.username} from Owlcast? Linked campaigns will pause.`,
                                                      confirmLabel:
                                                        "Remove Account",
                                                      onConfirm: () => {
                                                        (W(null), es(t.id));
                                                      },
                                                    }));
                                                },
                                                children: [
                                                  e.jsx(_e, { size: 14 }),
                                                  "Remove Account",
                                                ],
                                              }),
                                            ],
                                          }),
                                      ],
                                    }),
                                  ],
                                },
                                t.id,
                              );
                            }),
                          }),
                    ],
                  }),
                  e.jsxs("section", {
                    className:
                      "card anim-fade-up dashboard-section dashboard-campaigns-section",
                    "data-tour": "campaigns-section",
                    style: {
                      padding: "22px",
                      position: "relative",
                      zIndex: ft ? 30 : 1,
                    },
                    children: [
                      e.jsxs("div", {
                        className: "card-header",
                        style: { marginBottom: 16 },
                        children: [
                          e.jsx("div", {
                            children: e.jsx("h2", {
                              className: "card-title",
                              style: { fontSize: 18 },
                              children: N(c, "campaignsTitle"),
                            }),
                          }),
                          e.jsxs("div", {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              flexWrap: "wrap",
                            },
                            children: [
                              u.length > 0 &&
                                (() => {
                                  const t = u.some(
                                    (a) => a.status === "running",
                                  );
                                  return e.jsxs("button", {
                                    type: "button",
                                    disabled: Y,
                                    onClick: Zt,
                                    className: "btn btn-secondary btn-sm",
                                    title: t
                                      ? "Pause all running campaigns"
                                      : "Start all campaigns",
                                    children: [
                                      t
                                        ? e.jsx(Bt, { size: 13 })
                                        : e.jsx(Pt, { size: 13 }),
                                      e.jsx("span", {
                                        children: t ? "Pause All" : "Start All",
                                      }),
                                    ],
                                  });
                                })(),
                              e.jsx("button", {
                                type: "button",
                                "data-tour": "create-campaign",
                                className: "btn btn-primary btn-sm",
                                onClick: () => {
                                  if (It) {
                                    b(
                                      "Free plan includes up to 5 campaigns. Upgrade to Pro for unlimited campaigns.",
                                    );
                                    return;
                                  }
                                  me(!0);
                                },
                                children: It
                                  ? `Campaign Limit (${u.length}/${zt})`
                                  : N(c, "createCampaign"),
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "autosender-summary-bar",
                        "data-tour": "stats",
                        children: [
                          e.jsxs("div", {
                            children: [
                              e.jsx("div", {
                                className: "autosender-summary-label",
                                children: "Total",
                              }),
                              e.jsx("div", {
                                className: "autosender-summary-val",
                                children: u.length,
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("div", {
                                className: "autosender-summary-label",
                                children: "Running",
                              }),
                              e.jsx("div", {
                                className: "autosender-summary-val",
                                style: { color: "var(--success)" },
                                children: is,
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("div", {
                                className: "autosender-summary-label",
                                children: "Failed",
                              }),
                              e.jsx("div", {
                                className: "autosender-summary-val",
                                style: { color: "var(--danger)" },
                                children: u.reduce(
                                  (t, a) => t + (a.failedCount || 0),
                                  0,
                                ),
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("div", {
                                className: "autosender-summary-label",
                                children: "Sent",
                              }),
                              e.jsx("div", {
                                className: "autosender-summary-val",
                                children: L,
                              }),
                            ],
                          }),
                        ],
                      }),
                      u.length === 0
                        ? e.jsxs("div", {
                            className: "empty-box",
                            children: [
                              N(c, "noCampaigns"),
                              " Click ",
                              e.jsx("strong", {
                                children: N(c, "createCampaign"),
                              }),
                              " to target your first channel.",
                            ],
                          })
                        : e.jsx("div", {
                            className: "autosender-campaigns-grid",
                            children: u.map((t) => {
                              var P;
                              const a = x.find((ze) => ze.id === t.accountId),
                                d = t.status === "running",
                                y =
                                  !a ||
                                  a.status === "invalid" ||
                                  t.status === "error",
                                S = ft === t.id,
                                ee = `${t.delayValue}${t.delayUnit === "seconds" ? "s" : t.delayUnit === "minutes" ? "m" : "h"}`,
                                te = t.createdAt
                                  ? new Date(t.createdAt).toLocaleDateString()
                                  : "—";
                              return e.jsxs(
                                "div",
                                {
                                  className: "camp-card-v2",
                                  children: [
                                    e.jsxs("div", {
                                      style: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "flex-start",
                                        gap: 10,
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
                                                e.jsx("strong", {
                                                  style: {
                                                    fontSize: 15.5,
                                                    color:
                                                      "var(--text-primary)",
                                                  },
                                                  children: t.name,
                                                }),
                                                e.jsx("span", {
                                                  className: `status-dot ${d ? "status-active" : y ? "status-error" : "status-paused"}`,
                                                  style: {
                                                    fontSize: 11,
                                                    padding: "2px 8px",
                                                  },
                                                  children: d
                                                    ? N(c, "running")
                                                    : y
                                                      ? "Error"
                                                      : t.status === "paused"
                                                        ? "Paused"
                                                        : "Stopped",
                                                }),
                                              ],
                                            }),
                                            e.jsxs("div", {
                                              style: {
                                                fontSize: 12.5,
                                                color: a
                                                  ? "var(--text-muted)"
                                                  : "var(--danger)",
                                                marginTop: 4,
                                              },
                                              children: [
                                                "Account:",
                                                " ",
                                                e.jsx("span", {
                                                  style: {
                                                    color: a
                                                      ? "var(--text-secondary)"
                                                      : "var(--danger)",
                                                  },
                                                  children: a
                                                    ? a.username
                                                    : "Missing",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs("div", {
                                          className: "camp-menu-wrap",
                                          children: [
                                            e.jsx("button", {
                                              type: "button",
                                              className: "icon-btn",
                                              style: {
                                                width: 30,
                                                height: 30,
                                                border: "none",
                                                background: "transparent",
                                              },
                                              "aria-label": `More actions for ${t.name}`,
                                              "aria-expanded": S,
                                              title: "More actions",
                                              onClick: () =>
                                                ge((ze) =>
                                                  ze === t.id ? null : t.id,
                                                ),
                                              children: e.jsx(Wt, { size: 15 }),
                                            }),
                                            S &&
                                              e.jsxs("div", {
                                                className: "camp-dropdown",
                                                children: [
                                                  e.jsxs("button", {
                                                    type: "button",
                                                    className:
                                                      "camp-dropdown-item",
                                                    onClick: () => {
                                                      (ge(null), je(t));
                                                    },
                                                    children: [
                                                      e.jsx(ws, {
                                                        size: 14,
                                                        color:
                                                          "var(--text-secondary)",
                                                      }),
                                                      "Edit Campaign",
                                                    ],
                                                  }),
                                                  e.jsxs("button", {
                                                    type: "button",
                                                    className:
                                                      "camp-dropdown-item",
                                                    disabled: T === t.id,
                                                    onClick: () => {
                                                      (ge(null), Qt(t));
                                                    },
                                                    children: [
                                                      e.jsx(ks, {
                                                        size: 14,
                                                        color: "var(--warning)",
                                                      }),
                                                      "Run Now",
                                                    ],
                                                  }),
                                                  ((P = t.messages) == null
                                                    ? void 0
                                                    : P.length) > 0 &&
                                                    e.jsxs("button", {
                                                      type: "button",
                                                      className:
                                                        "camp-dropdown-item",
                                                      onClick: () => {
                                                        (ge(null),
                                                          pe({
                                                            campaignName:
                                                              t.name,
                                                            contentMode:
                                                              t.contentMode,
                                                            messages:
                                                              t.messages || [],
                                                          }));
                                                      },
                                                      children: [
                                                        e.jsx(Ot, {
                                                          size: 14,
                                                          color:
                                                            "var(--text-secondary)",
                                                        }),
                                                        "View Messages",
                                                      ],
                                                    }),
                                                  e.jsxs("button", {
                                                    type: "button",
                                                    className:
                                                      "camp-dropdown-item",
                                                    onClick: () => {
                                                      (ge(null), At(t));
                                                    },
                                                    children: [
                                                      e.jsx(Ue, {
                                                        size: 14,
                                                        color:
                                                          "var(--text-secondary)",
                                                      }),
                                                      "Channels (",
                                                      (t.targetChannels || [])
                                                        .length,
                                                      ")",
                                                    ],
                                                  }),
                                                  e.jsxs("button", {
                                                    type: "button",
                                                    className:
                                                      "camp-dropdown-item danger",
                                                    disabled: T === t.id,
                                                    onClick: () => {
                                                      (ge(null),
                                                        W({
                                                          title:
                                                            "Delete Campaign?",
                                                          message: `Permanently delete "${t.name}"? This cannot be undone.`,
                                                          confirmLabel:
                                                            "Delete Campaign",
                                                          onConfirm: () => {
                                                            (W(null), Xt(t.id));
                                                          },
                                                        }));
                                                    },
                                                    children: [
                                                      e.jsx(_e, { size: 14 }),
                                                      "Delete Campaign",
                                                    ],
                                                  }),
                                                ],
                                              }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs("div", {
                                      className: "autosender-meta-grid",
                                      children: [
                                        e.jsxs("div", {
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "autosender-meta-label",
                                              children: "Messages Sent",
                                            }),
                                            e.jsx("div", {
                                              className: "autosender-meta-val",
                                              children: t.sentCount || 0,
                                            }),
                                          ],
                                        }),
                                        e.jsxs("div", {
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "autosender-meta-label",
                                              children: "Failed",
                                            }),
                                            e.jsx("div", {
                                              className: "autosender-meta-val",
                                              style: {
                                                color:
                                                  (t.failedCount || 0) > 0
                                                    ? "var(--danger)"
                                                    : "var(--text-primary)",
                                              },
                                              children: t.failedCount || 0,
                                            }),
                                          ],
                                        }),
                                        e.jsxs("div", {
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "autosender-meta-label",
                                              children: "Interval",
                                            }),
                                            e.jsx("div", {
                                              className: "autosender-meta-val",
                                              children: ee,
                                            }),
                                          ],
                                        }),
                                        e.jsxs("div", {
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "autosender-meta-label",
                                              children: "Channels",
                                            }),
                                            e.jsxs("button", {
                                              type: "button",
                                              onClick: () => At(t),
                                              style: {
                                                background: "none",
                                                border: "none",
                                                padding: 0,
                                                color: "var(--text-primary)",
                                                fontSize: 14,
                                                fontWeight: 700,
                                                cursor: "pointer",
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: 4,
                                              },
                                              title:
                                                "Click to view Discord channel names",
                                              children: [
                                                "#",
                                                (t.targetChannels || []).length,
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs("div", {
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "autosender-meta-label",
                                              children:
                                                d && t.nextRunAt
                                                  ? "Next Run"
                                                  : "Created",
                                            }),
                                            e.jsx("div", {
                                              className: "autosender-meta-val",
                                              style: { fontSize: 13 },
                                              children:
                                                d && t.nextRunAt
                                                  ? Ps(t.nextRunAt)
                                                  : te,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (t.lastError || y) &&
                                      e.jsxs("div", {
                                        style: {
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "space-between",
                                          gap: 8,
                                          flexWrap: "wrap",
                                          fontSize: 12,
                                          color: y
                                            ? "var(--danger)"
                                            : "var(--warning)",
                                          background: y
                                            ? "var(--danger-bg)"
                                            : "var(--warning-bg)",
                                          border: y
                                            ? "1px solid rgba(245, 34, 45, 0.3)"
                                            : "1px solid rgba(234, 179, 8, 0.3)",
                                          padding: "8px 10px",
                                          borderRadius: 8,
                                          wordBreak: "break-word",
                                        },
                                        children: [
                                          e.jsx("span", {
                                            style: { flex: "1 1 180px" },
                                            children:
                                              t.lastError ||
                                              (a
                                                ? "Account token invalid. Re-verify to resume."
                                                : "Connected account removed. Edit campaign to re-assign."),
                                          }),
                                          e.jsxs("div", {
                                            style: {
                                              display: "flex",
                                              gap: 6,
                                              flexWrap: "wrap",
                                            },
                                            children: [
                                              a &&
                                                (a.status === "invalid" ||
                                                  /token|unauthorized|401/i.test(
                                                    t.lastError || "",
                                                  )) &&
                                                e.jsx("button", {
                                                  type: "button",
                                                  className:
                                                    "btn btn-secondary btn-sm",
                                                  disabled: T === a.id,
                                                  onClick: () => Dt(a.id),
                                                  children:
                                                    T === a.id
                                                      ? "Verifying…"
                                                      : "Re-verify Token",
                                                }),
                                              (!a ||
                                                /channel|permission|403|404|access|account|removed/i.test(
                                                  t.lastError || "",
                                                ) ||
                                                !/token|unauthorized|401/i.test(
                                                  t.lastError || "",
                                                )) &&
                                                e.jsx("button", {
                                                  type: "button",
                                                  className:
                                                    "btn btn-secondary btn-sm",
                                                  onClick: () => je(t),
                                                  children: "Edit Channels",
                                                }),
                                              e.jsx("button", {
                                                type: "button",
                                                className:
                                                  "btn btn-secondary btn-sm",
                                                onClick: () => h("logs"),
                                                children: "View Logs",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    e.jsx("button", {
                                      type: "button",
                                      className: `btn ${d ? "btn-secondary" : "btn-primary"}`,
                                      style: {
                                        width: "100%",
                                        minHeight: 38,
                                        fontSize: 13.5,
                                        marginTop: "auto",
                                        position: "relative",
                                        zIndex: 2,
                                        cursor: "pointer",
                                      },
                                      onClick: () => Jt(t),
                                      children: d
                                        ? e.jsxs(e.Fragment, {
                                            children: [
                                              e.jsx(Bt, { size: 14 }),
                                              " Pause Campaign",
                                            ],
                                          })
                                        : e.jsxs(e.Fragment, {
                                            children: [
                                              e.jsx(Pt, { size: 14 }),
                                              " Start Campaign",
                                            ],
                                          }),
                                    }),
                                  ],
                                },
                                t.id,
                              );
                            }),
                          }),
                    ],
                  }),
                  e.jsxs("section", {
                    className:
                      "card anim-fade-up dashboard-section dashboard-usage-section",
                    style: { padding: "20px 22px" },
                    children: [
                      e.jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 12,
                          flexWrap: "wrap",
                          marginBottom: 14,
                        },
                        children: [
                          e.jsx("h2", {
                            className: "card-title",
                            style: { margin: 0, fontSize: 18 },
                            children: "Daily Usage",
                          }),
                          e.jsx(Os, { label: N(c, "resetsIn") }),
                        ],
                      }),
                      e.jsxs("div", {
                        style: {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          fontSize: 13.5,
                          marginBottom: 8,
                        },
                        children: [
                          e.jsx("span", {
                            style: { color: "var(--text-secondary)" },
                            children: N(c, "messagesSentToday"),
                          }),
                          e.jsxs("span", {
                            style: {
                              fontWeight: 700,
                              color: "var(--text-primary)",
                            },
                            children: [F, " / ", Tt ? ue : "∞ Unlimited"],
                          }),
                        ],
                      }),
                      e.jsx("div", {
                        className: "progress-track",
                        style: { margin: "0 0 10px" },
                        children: e.jsx("div", {
                          className: "progress-fill",
                          style: { width: `${ls}%` },
                        }),
                      }),
                      e.jsxs("div", {
                        style: { fontSize: 12.5, color: "var(--text-muted)" },
                        children: [
                          "Plan: ",
                          _ ? "Pro" : fe ? "Free plan" : o.plan || "Standard",
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("section", {
                    className: "card anim-fade-up",
                    "data-tour": "auto-responder",
                    style: { padding: 0, overflow: "hidden" },
                    children: [
                      e.jsx("button", {
                        type: "button",
                        className: "accordion-trigger",
                        onClick: () => Ye((t) => !t),
                        "aria-expanded": Q,
                        style: {
                          padding: "20px 22px",
                          width: "100%",
                          textAlign: "left",
                        },
                        children: e.jsxs("div", {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 14,
                            width: "100%",
                          },
                          children: [
                            e.jsxs("div", {
                              style: { minWidth: 0 },
                              children: [
                                e.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    flexWrap: "wrap",
                                  },
                                  children: [
                                    e.jsx(Ss, {
                                      size: 18,
                                      color: "var(--accent-amber)",
                                    }),
                                    e.jsx("h2", {
                                      className: "card-title",
                                      style: { margin: 0 },
                                      children: "DM Auto-Responder",
                                    }),
                                    e.jsxs("span", {
                                      style: {
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 4,
                                        fontSize: 10.5,
                                        fontWeight: 700,
                                        padding: "2px 8px",
                                        borderRadius: 999,
                                        background: "rgba(216, 172, 85, 0.14)",
                                        color: "var(--accent-amber)",
                                        border:
                                          "1px solid rgba(216, 172, 85, 0.32)",
                                      },
                                      children: [
                                        e.jsx(nt, { size: 11 }),
                                        "PRO",
                                      ],
                                    }),
                                    _ &&
                                      e.jsxs("span", {
                                        className: `status-dot ${U ? "status-active" : "status-idle"}`,
                                        style: { fontSize: 11 },
                                        children: [
                                          U &&
                                            e.jsx("span", {
                                              className: "live-dot",
                                            }),
                                          U ? "Enabled" : "Disabled",
                                        ],
                                      }),
                                  ],
                                }),
                                e.jsx("p", {
                                  className: "card-subtitle hide-mobile",
                                  style: { margin: "5px 0 0", fontWeight: 400 },
                                  children:
                                    "Auto-reply to incoming 1-on-1 Direct Messages with a natural delay and per-user cooldown.",
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                flexShrink: 0,
                              },
                              children: [
                                e.jsxs("span", {
                                  className: "stat-chip hide-mobile",
                                  style: {
                                    fontSize: 12,
                                    padding: "5px 10px",
                                    color: "var(--text-primary)",
                                  },
                                  children: [
                                    e.jsx(Cs, {
                                      size: 12,
                                      color: "var(--accent-blue)",
                                    }),
                                    Q ? "Hide" : "Configure",
                                  ],
                                }),
                                e.jsx(Me, {
                                  size: 18,
                                  className: `accordion-chevron ${Q ? "open" : ""}`,
                                  style: { color: "var(--text-secondary)" },
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      e.jsx("div", {
                        className: `accordion-collapse ${Q ? "open" : ""}`,
                        children: e.jsx("div", {
                          className: "accordion-collapse-inner",
                          children: e.jsx("div", {
                            style: {
                              padding: "0 20px 20px",
                              borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                              paddingTop: 16,
                            },
                            children: _
                              ? x.length === 0
                                ? e.jsx("div", {
                                    className: "empty-box",
                                    children:
                                      "Connect a Discord account above first to enable DM Auto-Responder.",
                                  })
                                : e.jsxs("form", {
                                    onSubmit: as,
                                    style: {
                                      display: "flex",
                                      flexDirection: "column",
                                      gap: 12,
                                    },
                                    children: [
                                      e.jsxs("div", {
                                        className: "form-row",
                                        children: [
                                          e.jsxs("div", {
                                            className: "form-group",
                                            style: { marginBottom: 0 },
                                            children: [
                                              e.jsx("label", {
                                                className: "form-label",
                                                children: "Discord Account",
                                              }),
                                              e.jsx("select", {
                                                className: "select",
                                                value: j,
                                                onChange: (t) =>
                                                  ss(t.target.value),
                                                children: x.map((t) =>
                                                  e.jsxs(
                                                    "option",
                                                    {
                                                      value: t.id,
                                                      children: [
                                                        t.globalName ||
                                                          t.username,
                                                        " (@",
                                                        t.username,
                                                        ")",
                                                        t.autoReplyEnabled
                                                          ? " — Active"
                                                          : "",
                                                      ],
                                                    },
                                                    t.id,
                                                  ),
                                                ),
                                              }),
                                            ],
                                          }),
                                          e.jsxs("div", {
                                            className: "form-group",
                                            style: { marginBottom: 0 },
                                            children: [
                                              e.jsx("label", {
                                                className: "form-label",
                                                children:
                                                  "Per-User Cooldown (minutes, min 5)",
                                              }),
                                              e.jsx("input", {
                                                type: "number",
                                                min: 5,
                                                className: "input",
                                                value: We,
                                                onChange: (t) =>
                                                  Je(t.target.value),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsxs("div", {
                                        style: {
                                          display: "flex",
                                          gap: 8,
                                          flexWrap: "wrap",
                                        },
                                        children: [
                                          e.jsx("button", {
                                            type: "button",
                                            className: `btn btn-sm ${K === "static" ? "btn-primary" : "btn-secondary"}`,
                                            onClick: () => ie("static"),
                                            children: "Static Reply",
                                          }),
                                          e.jsxs("button", {
                                            type: "button",
                                            className: `btn btn-sm ${K === "ai" ? "btn-primary" : "btn-secondary"}`,
                                            onClick: () => ie("ai"),
                                            children: [
                                              e.jsx(Te, { size: 13 }),
                                              "AI Conversation Mode",
                                            ],
                                          }),
                                        ],
                                      }),
                                      K === "ai"
                                        ? e.jsxs(e.Fragment, {
                                            children: [
                                              e.jsxs("div", {
                                                className: "form-group",
                                                style: { marginBottom: 0 },
                                                children: [
                                                  e.jsxs("div", {
                                                    style: {
                                                      display: "flex",
                                                      alignItems: "center",
                                                      justifyContent:
                                                        "space-between",
                                                      gap: 8,
                                                      flexWrap: "wrap",
                                                      marginBottom: 6,
                                                    },
                                                    children: [
                                                      e.jsx("label", {
                                                        className: "form-label",
                                                        style: { margin: 0 },
                                                        children:
                                                          "AI Persona & Instructions",
                                                      }),
                                                      e.jsx("div", {
                                                        style: {
                                                          display: "flex",
                                                          gap: 6,
                                                          flexWrap: "wrap",
                                                        },
                                                        children: [
                                                          {
                                                            label:
                                                              "Chill Trader",
                                                            text: "Be chill and friendly like a normal Discord trader. Keep replies short, take jokes casually, ask what they are offering, and keep the chat moving until I reply.",
                                                          },
                                                          {
                                                            label:
                                                              "Playful / Jokes",
                                                            text: "Sound like a laid-back friend on Discord. Laugh along with jokes or memes, keep the banter natural, and casually remind them I will check the offer in a bit.",
                                                          },
                                                          {
                                                            label:
                                                              "Shop / Promo",
                                                            text: "Be helpful and casual. Answer basic questions about stock/prices, keep them interested without sounding like a bot, and let them know I will hop in shortly.",
                                                          },
                                                        ].map((t) =>
                                                          e.jsx(
                                                            "button",
                                                            {
                                                              type: "button",
                                                              className:
                                                                "btn btn-secondary btn-sm",
                                                              style: {
                                                                fontSize: 11.5,
                                                                padding:
                                                                  "3px 9px",
                                                              },
                                                              onClick: () =>
                                                                Z(t.text),
                                                              children: t.label,
                                                            },
                                                            t.label,
                                                          ),
                                                        ),
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx("textarea", {
                                                    className: "textarea",
                                                    style: { minHeight: 82 },
                                                    placeholder:
                                                      "e.g. Sound like a normal chill Discord trader, take jokes playfully, keep the chat moving using recent DM history until I step in.",
                                                    value: B,
                                                    onChange: (t) =>
                                                      Z(t.target.value),
                                                    required:
                                                      U &&
                                                      K === "ai" &&
                                                      !r.trim(),
                                                  }),
                                                  e.jsx("div", {
                                                    style: {
                                                      fontSize: 11.5,
                                                      color:
                                                        "var(--text-muted)",
                                                      marginTop: 4,
                                                    },
                                                    children:
                                                      "Reads the last 10 DM messages for context and automatically pauses for that user as soon as you reply manually.",
                                                  }),
                                                ],
                                              }),
                                              e.jsxs("div", {
                                                className: "form-row",
                                                children: [
                                                  e.jsxs("div", {
                                                    className: "form-group",
                                                    style: { marginBottom: 0 },
                                                    children: [
                                                      e.jsx("label", {
                                                        className: "form-label",
                                                        children:
                                                          "Max AI Replies per Chat (1–30)",
                                                      }),
                                                      e.jsx("input", {
                                                        type: "number",
                                                        min: 1,
                                                        max: 30,
                                                        className: "input",
                                                        value: ht,
                                                        onChange: (t) =>
                                                          Qe(t.target.value),
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsxs("div", {
                                                    className: "form-group",
                                                    style: { marginBottom: 0 },
                                                    children: [
                                                      e.jsx("label", {
                                                        className: "form-label",
                                                        children:
                                                          "Fallback Static Reply (Optional)",
                                                      }),
                                                      e.jsx("input", {
                                                        type: "text",
                                                        className: "input",
                                                        placeholder:
                                                          "Used if AI is unavailable",
                                                        value: r,
                                                        onChange: (t) =>
                                                          v(t.target.value),
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              e.jsxs("label", {
                                                style: {
                                                  display: "flex",
                                                  alignItems: "center",
                                                  gap: 10,
                                                  fontSize: 13,
                                                  color:
                                                    "var(--text-secondary)",
                                                  cursor: "pointer",
                                                },
                                                children: [
                                                  e.jsx("input", {
                                                    type: "checkbox",
                                                    checked: gt,
                                                    onChange: (t) =>
                                                      Ze(t.target.checked),
                                                  }),
                                                  e.jsx("span", {
                                                    children:
                                                      "Stop AI automatically in a DM as soon as I send a manual reply",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          })
                                        : e.jsxs("div", {
                                            className: "form-group",
                                            style: { marginBottom: 0 },
                                            children: [
                                              e.jsx("label", {
                                                className: "form-label",
                                                children:
                                                  "Custom DM Auto-Reply Message",
                                              }),
                                              e.jsx("textarea", {
                                                className: "textarea",
                                                style: { minHeight: 72 },
                                                placeholder:
                                                  "e.g. check my bio / dm @main",
                                                value: r,
                                                onChange: (t) =>
                                                  v(t.target.value),
                                                required: U && K === "static",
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
                                        },
                                        children: [
                                          e.jsxs("div", {
                                            style: {
                                              display: "flex",
                                              alignItems: "center",
                                              gap: 10,
                                              fontSize: 13.5,
                                            },
                                            children: [
                                              e.jsxs("label", {
                                                className: "switch",
                                                children: [
                                                  e.jsx("input", {
                                                    type: "checkbox",
                                                    checked: U,
                                                    onChange: (t) =>
                                                      he(t.target.checked),
                                                  }),
                                                  e.jsx("span", {
                                                    className: "slider",
                                                  }),
                                                ],
                                              }),
                                              e.jsx("span", {
                                                style: { cursor: "pointer" },
                                                onClick: () => he((t) => !t),
                                                children: U
                                                  ? "DM Auto-Responder Enabled"
                                                  : "DM Auto-Responder Paused",
                                              }),
                                            ],
                                          }),
                                          e.jsx("button", {
                                            type: "submit",
                                            className: "btn btn-primary btn-sm",
                                            disabled: xt,
                                            children: xt
                                              ? "Saving…"
                                              : "Save Auto-Responder",
                                          }),
                                        ],
                                      }),
                                    ],
                                  })
                              : e.jsxs("div", {
                                  className: "empty-box",
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 12,
                                    flexWrap: "wrap",
                                    textAlign: "left",
                                  },
                                  children: [
                                    e.jsxs("span", {
                                      children: [
                                        "DM Auto-Responder is a Pro feature (",
                                        e.jsx("strong", {
                                          children: "$4.99 / 2 weeks",
                                        }),
                                        "). Create a ticket in our Discord server to buy a subscription and unlock automatic DM replies.",
                                      ],
                                    }),
                                    e.jsxs("a", {
                                      href: De,
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                      className: "btn btn-primary btn-sm",
                                      style: { textDecoration: "none" },
                                      children: [
                                        e.jsx(As, { size: 13 }),
                                        "Buy in Discord ($4.99 / 2w)",
                                      ],
                                    }),
                                  ],
                                }),
                          }),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
          p === "logs" &&
            e.jsxs("section", {
              className: "card anim-fade-up",
              children: [
                e.jsxs("div", {
                  className: "card-header",
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsx("h2", {
                          className: "card-title",
                          children: N(c, "activityLogs"),
                        }),
                        e.jsx("p", {
                          className: "card-subtitle",
                          children:
                            "Real-time delivery history, rate-limit backoffs, and channel statuses.",
                        }),
                      ],
                    }),
                    ne.length > 0 &&
                      e.jsxs("button", {
                        type: "button",
                        className: "btn btn-danger btn-sm",
                        disabled: T === "clear-logs",
                        onClick: ts,
                        children: [e.jsx(_e, { size: 13 }), "Clear Logs"],
                      }),
                  ],
                }),
                ne.length === 0
                  ? e.jsx("div", {
                      className: "empty-box",
                      children: N(c, "noLogs"),
                    })
                  : e.jsx("div", {
                      className: "log-list",
                      style: { maxHeight: 520 },
                      children: ne.map((t) =>
                        e.jsxs(
                          "div",
                          {
                            className: "log-row",
                            children: [
                              e.jsxs("div", {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 10,
                                  minWidth: 0,
                                },
                                children: [
                                  e.jsx("span", {
                                    className: `status-dot ${t.status === "sent" ? "status-active" : t.status === "rate_limited" ? "status-paused" : "status-error"}`,
                                    children: t.status,
                                  }),
                                  e.jsx("span", {
                                    style: { fontWeight: 600 },
                                    children: t.campaignName,
                                  }),
                                  e.jsxs("span", {
                                    className: "mono",
                                    style: { color: "var(--text-muted)" },
                                    children: ["#", t.channelId],
                                  }),
                                  e.jsx("span", {
                                    style: {
                                      color: "var(--text-secondary)",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                    },
                                    children: t.detail,
                                  }),
                                ],
                              }),
                              e.jsx("span", {
                                className: "mono",
                                style: {
                                  color: "var(--text-muted)",
                                  flexShrink: 0,
                                },
                                children: new Date(
                                  t.timestamp,
                                ).toLocaleTimeString(),
                              }),
                            ],
                          },
                          t.id,
                        ),
                      ),
                    }),
              ],
            }),
          p === "safety" &&
            e.jsxs("section", {
              className: "card anim-fade-up",
              children: [
                e.jsx("h2", {
                  className: "card-title",
                  style: { marginBottom: 8 },
                  children: "Account Protection Status",
                }),
                e.jsxs("p", {
                  className: "card-subtitle",
                  style: { marginBottom: 18 },
                  children: [
                    "Live safeguards protecting your ",
                    x.length,
                    " connected account(s) and",
                    " ",
                    u.length,
                    " campaign(s).",
                  ],
                }),
                e.jsxs("div", {
                  style: { display: "grid", gap: 12 },
                  children: [
                    e.jsxs("div", {
                      className: "account-item",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("div", {
                              className: "account-name",
                              children: "Encrypted Token Storage",
                            }),
                            e.jsx("div", {
                              className: "account-sub",
                              style: { whiteSpace: "normal" },
                              children:
                                "Discord tokens are encrypted before storage and never exposed in full.",
                            }),
                          ],
                        }),
                        e.jsx("span", {
                          className: "status-dot status-active",
                          children: "Active",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "account-item",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("div", {
                              className: "account-name",
                              children: "Per-Account Spacing Gate",
                            }),
                            e.jsx("div", {
                              className: "account-sub",
                              style: { whiteSpace: "normal" },
                              children:
                                "Prevents overlapping campaigns on the same account from colliding.",
                            }),
                          ],
                        }),
                        e.jsx("span", {
                          className: "status-dot status-active",
                          children: "Active",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "account-item",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("div", {
                              className: "account-name",
                              children:
                                "Automatic Cooldown & Rate-Limit Backoff",
                            }),
                            e.jsx("div", {
                              className: "account-sub",
                              style: { whiteSpace: "normal" },
                              children:
                                "Pauses cleanly when Discord requests a cooldown and resumes automatically.",
                            }),
                          ],
                        }),
                        e.jsx("span", {
                          className: "status-dot status-active",
                          children: "Active",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "account-item",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("div", {
                              className: "account-name",
                              children: "Challenge & Error Circuit Breaker",
                            }),
                            e.jsx("div", {
                              className: "account-sub",
                              style: { whiteSpace: "normal" },
                              children:
                                "Automatically pauses a campaign if your account receives a captcha or 401.",
                            }),
                          ],
                        }),
                        e.jsx("span", {
                          className: "status-dot status-active",
                          children: "Active",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
        ],
      }),
      e.jsxs("footer", {
        className: "footer",
        children: [
          e.jsx("div", {
            style: {
              display: "flex",
              justifyContent: "center",
              gap: 18,
              marginBottom: 8,
            },
            children:
              m &&
              e.jsxs(e.Fragment, {
                children: [
                  e.jsx("button", {
                    type: "button",
                    onClick: () => m("landing"),
                    style: {
                      background: "none",
                      border: "none",
                      color: "var(--text-secondary)",
                      cursor: "pointer",
                      fontSize: 12.5,
                    },
                    children: "Home",
                  }),
                  e.jsx("button", {
                    type: "button",
                    onClick: () => m("docs"),
                    className: "footer-link",
                    children: "Docs",
                  }),
                  e.jsx("button", {
                    type: "button",
                    onClick: () => m("faq"),
                    className: "footer-link",
                    children: "FAQ",
                  }),
                  e.jsx("button", {
                    type: "button",
                    onClick: () => m("changelog"),
                    className: "footer-link",
                    children: "Changelog",
                  }),
                  e.jsx("a", {
                    href: De,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "footer-link",
                    style: { textDecoration: "none" },
                    children: "Discord Support",
                  }),
                  e.jsx("a", {
                    href: "https://discord.gg/pPADBjhCas",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "footer-link",
                    style: { textDecoration: "none" },
                    children: "Discord",
                  }),
                ],
              }),
          }),
          e.jsxs("div", {
            style: { marginBottom: 10 },
            children: [
              "© ",
              new Date().getFullYear(),
              " Owlcast. All rights reserved.",
            ],
          }),
          e.jsx("div", {
            style: {
              display: "flex",
              justifyContent: "center",
              gap: 14,
              flexWrap: "wrap",
            },
            children: $t.map((t) =>
              e.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => Ct(t.code),
                  style: {
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 12,
                    color: c === t.code ? "#818cf8" : "var(--text-muted)",
                    fontWeight: c === t.code ? 600 : 400,
                  },
                  children: t.label,
                },
                t.code,
              ),
            ),
          }),
        ],
      }),
      Ge &&
        e.jsx(Ms, {
          onClose: () => H(!1),
          onNavigate: m,
          onAdded: () => {
            (D(), b("Discord account connected"));
          },
        }),
      (ve || re) &&
        e.jsx(Ws, {
          accounts: x,
          initialCampaign: re,
          onClose: () => {
            (me(!1), je(null));
          },
          onCreated: (t) => {
            const a = !!re;
            ((ce.current += 1),
              (ye.current = Date.now()),
              t != null &&
                t.id &&
                f((d) =>
                  d.some((S) => S.id === t.id)
                    ? d.map((S) => (S.id === t.id ? t : S))
                    : [t, ...d],
                ),
              b(a ? "Campaign updated" : "Campaign created & started"));
          },
        }),
      $ &&
        e.jsx("div", {
          className: "modal-backdrop",
          onClick: () => J(null),
          children: e.jsxs("div", {
            className: "modal-panel anim-fade-up",
            style: { maxWidth: 480 },
            onClick: (t) => t.stopPropagation(),
            children: [
              e.jsxs("div", {
                className: "modal-header",
                style: { marginBottom: 12 },
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsxs("div", {
                        className: "pill-tag",
                        style: { marginBottom: 6 },
                        children: [e.jsx(Ue, { size: 12 }), "Target Channels"],
                      }),
                      e.jsx("h3", {
                        className: "modal-title",
                        children: $.campaignName,
                      }),
                      e.jsx("p", {
                        className: "modal-desc",
                        children: "Live channel names resolved from Discord.",
                      }),
                    ],
                  }),
                  e.jsx("button", {
                    type: "button",
                    className: "icon-btn",
                    onClick: () => J(null),
                    "aria-label": "Close",
                    children: e.jsx(se, { size: 16 }),
                  }),
                ],
              }),
              $.error &&
                e.jsx("div", {
                  className: "error-banner",
                  style: { marginBottom: 10 },
                  children: $.error,
                }),
              $.loading
                ? e.jsx("div", {
                    style: { display: "flex", flexDirection: "column", gap: 8 },
                    children: $.channels.map((t) =>
                      e.jsx(
                        "div",
                        {
                          className: "skeleton-line",
                          style: { width: "100%", height: 46 },
                        },
                        t.id,
                      ),
                    ),
                  })
                : e.jsx("div", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      maxHeight: 340,
                      overflowY: "auto",
                    },
                    children: $.channels.map((t) =>
                      e.jsxs(
                        "div",
                        {
                          className: "account-item",
                          style: {
                            padding: "10px 12px",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                          },
                          children: [
                            e.jsxs("div", {
                              style: { minWidth: 0 },
                              children: [
                                e.jsxs("div", {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6,
                                    fontWeight: 600,
                                    fontSize: 13.5,
                                  },
                                  children: [
                                    e.jsx(Ue, { size: 14, color: "#60a5fa" }),
                                    e.jsx("span", {
                                      children: t.name || "Unknown channel",
                                    }),
                                    t.guildName &&
                                      e.jsxs("span", {
                                        style: {
                                          fontSize: 11.5,
                                          color: "var(--text-muted)",
                                          fontWeight: 400,
                                        },
                                        children: ["· ", t.guildName],
                                      }),
                                  ],
                                }),
                                e.jsx("div", {
                                  className: "mono",
                                  style: {
                                    fontSize: 11.5,
                                    color: "var(--text-muted)",
                                    marginTop: 2,
                                  },
                                  children: t.id,
                                }),
                              ],
                            }),
                            t.error
                              ? e.jsx("span", {
                                  className: "status-dot status-error",
                                  children: t.error,
                                })
                              : t.slowmode > 0
                                ? e.jsxs("span", {
                                    className: "stat-chip mono",
                                    style: { fontSize: 11 },
                                    children: [
                                      e.jsx(_t, { size: 11, color: "#fbbf24" }),
                                      t.slowmode,
                                      "s",
                                    ],
                                  })
                                : e.jsx("span", {
                                    className: "status-dot status-active",
                                    children: "Ready",
                                  }),
                          ],
                        },
                        t.id,
                      ),
                    ),
                  }),
              e.jsx("div", {
                className: "modal-footer",
                style: { marginTop: 14 },
                children: e.jsx("button", {
                  type: "button",
                  className: "btn btn-primary btn-sm",
                  onClick: () => J(null),
                  children: "Close",
                }),
              }),
            ],
          }),
        }),
      le &&
        e.jsx("div", {
          className: "modal-backdrop",
          onClick: () => pe(null),
          children: e.jsxs("div", {
            className: "modal-panel anim-fade-up",
            style: { maxWidth: 520 },
            onClick: (t) => t.stopPropagation(),
            children: [
              e.jsxs("div", {
                className: "modal-header",
                style: { marginBottom: 12 },
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsxs("div", {
                        className: "pill-tag",
                        style: { marginBottom: 6 },
                        children: [
                          e.jsx(Ot, { size: 12 }),
                          le.messages.length,
                          " ",
                          le.contentMode || "rotation",
                          " message(s)",
                        ],
                      }),
                      e.jsx("h3", {
                        className: "modal-title",
                        children: le.campaignName,
                      }),
                    ],
                  }),
                  e.jsx("button", {
                    type: "button",
                    className: "icon-btn",
                    onClick: () => pe(null),
                    "aria-label": "Close",
                    children: e.jsx(se, { size: 16 }),
                  }),
                ],
              }),
              e.jsx("div", {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  maxHeight: 360,
                  overflowY: "auto",
                },
                children: le.messages.map((t, a) =>
                  e.jsxs(
                    "div",
                    {
                      style: {
                        padding: "12px 14px",
                        borderRadius: 10,
                        background: "#242429",
                        border: "1px solid #32333b",
                        fontSize: 13.5,
                        color: "#dbdee1",
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                        lineHeight: 1.5,
                      },
                      children: [
                        e.jsxs("div", {
                          style: {
                            fontSize: 11,
                            color: "#949ba4",
                            marginBottom: 4,
                            fontWeight: 600,
                          },
                          children: ["Variation #", a + 1],
                        }),
                        t,
                      ],
                    },
                    a,
                  ),
                ),
              }),
              e.jsx("div", {
                className: "modal-footer",
                style: { marginTop: 14 },
                children: e.jsx("button", {
                  type: "button",
                  className: "btn btn-primary btn-sm",
                  onClick: () => pe(null),
                  children: "Close",
                }),
              }),
            ],
          }),
        }),
      e.jsx(Rs, {
        open: !!I,
        title: I == null ? void 0 : I.title,
        message: I == null ? void 0 : I.message,
        confirmLabel: I == null ? void 0 : I.confirmLabel,
        onConfirm: I == null ? void 0 : I.onConfirm,
        onCancel: () => W(null),
      }),
      e.jsx(Bs, {
        open: G && p === "dashboard" && !oe,
        onClose: () => st(!1),
        onAction: (t) => {
          (t === "add-account" && H(!0),
            t === "create-campaign" && (x.length > 0 ? me(!0) : H(!0)));
        },
      }),
      o.referralCode &&
        e.jsx("button", {
          type: "button",
          className: "floating-gift-btn",
          onClick: () => $e(!0),
          title: "Refer & Earn (+200 messages per day / invite)",
          "aria-label": "Open Refer & Earn rewards",
          children: e.jsx(lt, { size: 22 }),
        }),
      qt &&
        o.referralCode &&
        e.jsx("div", {
          className: "modal-backdrop",
          onClick: () => $e(!1),
          children: e.jsxs("div", {
            className: "modal-panel referral-modal anim-fade-up",
            onClick: (t) => t.stopPropagation(),
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "referral-modal-title",
            children: [
              e.jsxs("div", {
                className: "referral-modal-topline",
                children: [
                  e.jsxs("div", {
                    className: "referral-reward-summary",
                    children: [
                      e.jsx("span", {
                        className: "referral-gift-icon",
                        children: e.jsx(lt, { size: 15 }),
                      }),
                      e.jsxs("span", {
                        children: [
                          e.jsx("strong", { children: o.referralCount || 0 }),
                          " invited",
                          e.jsx("span", {
                            className: "referral-summary-separator",
                            children: "·",
                          }),
                          e.jsx("strong", {
                            children: (o.referralCount || 0) * 200,
                          }),
                          " extra messages/day",
                        ],
                      }),
                    ],
                  }),
                  e.jsx("button", {
                    type: "button",
                    className: "icon-btn",
                    style: { flexShrink: 0 },
                    onClick: () => $e(!1),
                    "aria-label": "Close referral rewards",
                    children: e.jsx(se, { size: 16 }),
                  }),
                ],
              }),
              e.jsxs("h3", {
                className: "modal-title referral-modal-title",
                id: "referral-modal-title",
                children: [
                  "Refer & Earn",
                  e.jsx("span", { children: "+200 messages/day per invite" }),
                ],
              }),
              e.jsx("p", {
                className: "modal-desc referral-modal-desc",
                children:
                  "Share your invite link. When an eligible friend joins with it, you get 200 more messages per day. Free access does not expire.",
              }),
              e.jsx("div", {
                className: "referral-link-label",
                children: "Your invite link",
              }),
              e.jsx("div", {
                className: "referral-link-box mono",
                role: "textbox",
                "aria-readonly": "true",
                "aria-label": "Your referral invite link",
                children: `${window.location.origin}/?ref=${o.referralCode}`,
              }),
              e.jsxs("div", {
                className: "referral-modal-actions",
                children: [
                  e.jsxs("button", {
                    type: "button",
                    className: "btn btn-primary",
                    onClick: () => {
                      var a;
                      const t = `${window.location.origin}/?ref=${o.referralCode}`;
                      ((a = navigator.clipboard) != null &&
                        a.writeText &&
                        navigator.clipboard.writeText(t).catch(() => {}),
                        wt(!0),
                        b(`Copied invite link (${o.referralCode})`),
                        setTimeout(() => wt(!1), 2e3));
                    },
                    children: [
                      Nt ? e.jsx(ut, { size: 15 }) : e.jsx(Ds, { size: 15 }),
                      Nt ? "Link copied" : "Copy invite link",
                    ],
                  }),
                  e.jsx("button", {
                    type: "button",
                    className: "btn btn-secondary",
                    onClick: () => $e(!1),
                    children: "Close",
                  }),
                ],
              }),
            ],
          }),
        }),
      !X &&
        !o.referralPrompted &&
        !o.referredBy &&
        e.jsx("div", {
          className: "modal-backdrop",
          children: e.jsxs("div", {
            className: "modal-panel anim-fade-up",
            style: { maxWidth: 420 },
            onClick: (t) => t.stopPropagation(),
            children: [
              e.jsx("div", {
                className: "modal-header",
                style: { marginBottom: 12 },
                children: e.jsxs("div", {
                  children: [
                    e.jsxs("div", {
                      className: "pill-tag",
                      style: { marginBottom: 6 },
                      children: [
                        e.jsx(lt, { size: 12, color: "var(--primary)" }),
                        "Referral Bonus",
                      ],
                    }),
                    e.jsx("h3", {
                      className: "modal-title",
                      children: "Were you invited by someone?",
                    }),
                    e.jsx("p", {
                      className: "modal-desc",
                      children:
                        "Enter a referral code to credit the inviter with 200 additional messages per day, or skip to continue.",
                    }),
                  ],
                }),
              }),
              vt &&
                e.jsx("div", {
                  className: "error-banner",
                  style: { marginBottom: 12 },
                  children: vt,
                }),
              e.jsxs("form", {
                onSubmit: rs,
                style: { display: "flex", flexDirection: "column", gap: 12 },
                children: [
                  e.jsx("input", {
                    type: "text",
                    className: "input mono",
                    placeholder: "e.g. OWL-A1B2C3",
                    value: Be,
                    onChange: (t) => Vt(t.target.value.toUpperCase()),
                    disabled: xe,
                  }),
                  e.jsxs("div", {
                    style: { display: "flex", gap: 8 },
                    children: [
                      e.jsx("button", {
                        type: "button",
                        className: "btn btn-secondary",
                        style: { flex: 1 },
                        disabled: xe,
                        onClick: os,
                        children: "Skip",
                      }),
                      e.jsx("button", {
                        type: "submit",
                        className: "btn btn-primary",
                        style: { flex: 1 },
                        disabled: xe || !Be.trim(),
                        children: xe ? "Applying…" : "Apply Referral Code",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}

export { Ks as DashboardView };
