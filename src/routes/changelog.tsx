import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/site/site";

export const Route = createFileRoute("/changelog")({
  head: () => ({
    meta: [
      { title: "Owlcast Changelog — Release Notes" },
      {
        name: "description",
        content: "Recent improvements, safety upgrades and new features in Owlcast.",
      },
      { property: "og:title", content: "Owlcast Changelog" },
      {
        property: "og:description",
        content: "Recent improvements, safety upgrades and new features in Owlcast.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ChangelogPage,
});

type Release = { v: string; tag: string; title: string; blurb: string; items: string[] };

const releases: Release[] = [
  {
    v: `v2.0`,
    tag: `Accounts & Auth`,
    title: `Discord OAuth2 Sign-In & Account Limits`,
    blurb: `Streamlined sign-in with Discord and clearer plan account limits.`,
    items: [
      `Added Discord OAuth2 sign-in with your Discord profile avatar in the navbar.`,
      `Added account limit enforcement (up to 2 accounts on Standard, 10 on Pro).`,
      `Added login-first Ask Access flow for new users.`,
    ],
  },
  {
    v: `v1.9`,
    tag: `UI & Safety`,
    title: `Mobile Dashboard, Preview & Rate-Limit Hardening`,
    blurb: `Cleaner mobile cards, live Discord message preview, and smarter pacing.`,
    items: [
      `Added 2-step Discord chat preview (#242429) with Spintax support before creating campaigns.`,
      `Replaced long channel IDs and message previews with compact # and View Msg popups.`,
      `Improved rate-limit protection with auto-learned channel slowmode and isolated pacing.`,
      `Added 6-step spotlight onboarding, Circuit Board loader, and /token extension guide.`,
    ],
  },
  {
    v: `v1.8`,
    tag: `Fixes & UI`,
    title: `Reliability & Dashboard Polish`,
    blurb: `Improved webhook reliability, confirmation prompts, and cleaner dashboard controls.`,
    items: [
      `Improved DM webhook persistence across restarts.`,
      `Added Pause All / Start All toggle button beside Create Campaign.`,
      `Added custom dark confirmation modals and non-jumping floating toast notifications.`,
    ],
  },
  {
    v: `v1.7`,
    tag: `Pro`,
    title: `Discord DM Auto-Responder ($4.99 / 2 Weeks)`,
    blurb: `Standalone 1-on-1 DM auto-replies with human delays and per-user cooldowns.`,
    items: [
      `Added per-account DM Auto-Responder for Pro users (replies to 1-on-1 DMs only).`,
      `Added custom auto-reply message and configurable per-user cooldown.`,
      `Added Pro badge and live animated preview on the landing page.`,
    ],
  },
  {
    v: `v1.6`,
    tag: `Security`,
    title: `Account Safety & Session Hardening`,
    blurb: `Hardened Discord requests so continuous campaigns stay safe.`,
    items: [
      `Added realistic typing simulation and unique message nonces.`,
      `Added automatic 3-error circuit breaker that pauses failing campaigns.`,
      `Added safe interval guidance for continuous sending.`,
    ],
  },
  {
    v: `v1.5`,
    tag: `Tickets`,
    title: `Dedicated /tickets Portal`,
    blurb: `On-site Ask Access & Support ticket system with live updates.`,
    items: [
      `Added /tickets page to track all your requests in one place.`,
      `Added 1-click credential reveal and copy on approved access tickets.`,
    ],
  },
  {
    v: `v1.4`,
    tag: `Feature`,
    title: `Real-Time DM & Ping Logging`,
    blurb: `Optional Discord webhook forwarding for incoming DMs and direct pings.`,
    items: [
      `Added DM Logging Webhook field in campaign setup.`,
      `Forwards DMs and direct @user pings with Jump links (ignores @everyone / @here).`,
    ],
  },
  {
    v: `v1.3`,
    tag: `Limits`,
    title: `Flexible Access Plans & Daily Limits`,
    blurb: `Added time-limited passes and live daily sending counters.`,
    items: [
      `Added invite duration tracking and live daily message progress bars.`,
      `Added midnight reset countdown on the dashboard.`,
    ],
  },
  {
    v: `v1.2`,
    tag: `Performance`,
    title: `Fast Dashboard & Campaign Controls`,
    blurb: `Smooth real-time updates and full campaign actions.`,
    items: [
      `Added Edit Campaign, Run Now test sends, and Re-verify Account.`,
      `Added live Activity Logs tab with clear-logs support.`,
    ],
  },
  {
    v: `v1.1`,
    tag: `Launch`,
    title: `Owlcast Core & Encrypted Vault`,
    blurb: `Initial Owlcast release with encrypted token storage.`,
    items: [
      `Encrypted Discord tokens at rest with AES-256-GCM.`,
      `Launched multi-language dashboard, Docs, and FAQ pages.`,
    ],
  },
];

function ChangelogPage() {
  const [index, setIndex] = useState(0);
  const n = releases[index] ?? releases[0]!;
  const last = releases.length - 1;
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <PageHeader
        eyebrow="Release Notes"
        title="Owlcast Changelog"
        intro="Slide through recent improvements, safety upgrades, and new features."
      />
      <div className="mt-10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIndex((e) => Math.max(0, e - 1))}
          disabled={index === 0}
          className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-40"
        >
          <ChevronLeft className="size-4" />
          {" Prev"}
        </button>
        <span className="font-mono text-sm text-muted-foreground" aria-live="polite">
          {index + 1}
          {" / "}
          {releases.length}
        </span>
        <button
          type="button"
          onClick={() => setIndex((e) => Math.min(last, e + 1))}
          disabled={index === last}
          className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-40"
        >
          {"Next "}
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="mt-4 flex gap-1.5 overflow-x-auto pb-2">
        {releases.map((n, r) => (
          <button
            key={n.v}
            type="button"
            onClick={() => setIndex(r)}
            aria-pressed={r === index}
            className={`shrink-0 rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${r === index ? `bg-primary text-primary-foreground` : `border border-border bg-card text-muted-foreground hover:text-foreground`}`}
          >
            {n.v}
          </button>
        ))}
      </div>
      <article className="mt-4 rounded-2xl border border-border bg-card p-7">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-primary px-2.5 py-1 font-mono text-xs font-semibold text-primary-foreground">
            {n.v}
          </span>
          <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
            {n.tag}
          </span>
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight">{n.title}</h2>
        <p className="mt-2 text-muted-foreground">{n.blurb}</p>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          {n.items.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}
