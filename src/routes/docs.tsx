import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/site";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Owlcast Documentation" },
      {
        name: "description",
        content:
          "Connect your Discord account, target channels, configure safe delays and monitor live campaign telemetry.",
      },
      { property: "og:title", content: "Owlcast Documentation" },
      {
        property: "og:description",
        content: "Everything you need to connect your Discord account and run safe campaigns.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DocsPage,
});

const sections = [
  ["overview", "Overview"],
  ["token", "Discord Token"],
  ["channels", "Channel IDs"],
  ["campaigns", "Campaigns"],
  ["safety", "Account Safety"],
  ["logs", "Logs & Telemetry"],
] as const;

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 border-t border-border pt-10 text-2xl font-bold tracking-tight first:border-0 first:pt-0"
    >
      {children}
    </h2>
  );
}

function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-1.5 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <PageHeader
        eyebrow="Official Guide"
        title="Owlcast Documentation"
        intro="Everything you need to connect your Discord account, target channels, configure safe delays, and monitor live campaign telemetry."
      />
      <nav className="mt-10 flex flex-wrap justify-center gap-2">
        {sections.map(([e, t]) => (
          <a
            key={e}
            href={`#${e}`}
            className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {t}
          </a>
        ))}
      </nav>
      <div className="mt-14 space-y-10 text-muted-foreground">
        <section className="space-y-4">
          <SectionHeading id="overview">
            <span className="text-foreground">1. Overview & Invite-Only Access</span>
          </SectionHeading>
          <p>
            Owlcast is an invite-only automated Discord channel sender powered by a Go backend and
            persistent cloud database.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <InfoCard title="Invite Credentials">
              Sign in on the Login page using the email and generated password issued to you.
            </InfoCard>
            <InfoCard title="Access Duration">
              Invites may be time-limited (e.g. 7 or 30 days) or Lifetime. Expired invites
              auto-pause active campaigns.
            </InfoCard>
            <InfoCard title="Encrypted Vault">
              All Discord tokens are encrypted with AES-256-GCM before storage and masked in the UI.
            </InfoCard>
          </div>
        </section>
        <section className="space-y-4">
          <SectionHeading id="token">
            <span className="text-foreground">2. Adding Your Discord Account</span>
          </SectionHeading>
          <p>
            {"Click "}
            <b className="text-foreground">Add Discord Account</b>
            {
              " on your dashboard and paste your Discord token. Owlcast immediately validates it via Discord's /users/@me endpoint."
            }
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Open Discord in your desktop browser (Chrome, Edge, or Brave).</li>
            <li>
              {"Press F12 (or Ctrl+Shift+I) and open the "}
              <b className="text-foreground">Network</b>
              {" tab."}
            </li>
            <li>Switch channels or send a test message, then click any messages or @me request.</li>
            <li>
              {"Under "}
              <b className="text-foreground">Request Headers</b>, copy the authorization value and
              paste it into Owlcast.
            </li>
          </ol>
          <p>
            Never share your Discord token with anyone. If you change your Discord password, your
            old token expires—use the Re-verify button or re-add the new token.
          </p>
        </section>
        <section className="space-y-4">
          <SectionHeading id="channels">
            <span className="text-foreground">3. Finding Target Channel IDs</span>
          </SectionHeading>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              {"Open Discord → "}
              <b className="text-foreground">User Settings → Advanced</b>
              {" and turn on "}
              <b className="text-foreground">Developer Mode</b>.
            </li>
            <li>
              {"Right-click any text channel you want to target and select "}
              <b className="text-foreground">Copy Channel ID</b>.
            </li>
            <li>
              {"Paste one channel ID per line inside "}
              <b className="text-foreground">Create Campaign → Target Channels</b>.
            </li>
          </ol>
          <p>Example Target Channels input:</p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-sm text-foreground">
            {"123456789012345678\n987654321098765432"}
          </pre>
        </section>
        <section className="space-y-4">
          <SectionHeading id="campaigns">
            <span className="text-foreground">4. Creating & Controlling Campaigns</span>
          </SectionHeading>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <b className="text-foreground">Rotation vs. Sequence:</b>
              {" Add up to 10 message variations. "}
              <i>Rotation</i>
              {" picks a random variation each run; "}
              <i>Sequence</i>
              {" cycles through them in order."}
            </li>
            <li>
              <b className="text-foreground">Delay & Daily Send Window:</b>
              {
                " Set your interval in Seconds, Minutes, or Hours, and optionally restrict sending to specific hours of the day."
              }
            </li>
            <li>
              <b className="text-foreground">Live Controls:</b>
              {" Use "}
              <b className="text-foreground">Start / Pause</b>
              {" to toggle the continuous loop, "}
              <b className="text-foreground">Run Now</b>
              {" to fire an immediate test send, or "}
              <b className="text-foreground">Edit</b>
              {" to update messages, channels, or timing without losing your sent count."}
            </li>
          </ul>
        </section>
        <section className="space-y-4">
          <SectionHeading id="safety">
            <span className="text-foreground">5. Account Safety & Best Practices</span>
          </SectionHeading>
          <div className="grid gap-3 sm:grid-cols-3">
            <InfoCard title="Per-Account Rate Gate">
              Even if you run multiple campaigns on one Discord account, Owlcast spaces requests
              sequentially so sends never collide.
            </InfoCard>
            <InfoCard title="Interval Jitter (±20% default) & Typing Pulse">
              Randomizes wait times and triggers a realistic 0.8–1.8s typing indicator before every
              message.
            </InfoCard>
            <InfoCard title="429 Backoff & Captcha Circuit Breaker">
              Honors Discord's Retry-After cooldowns automatically, and pauses the campaign
              immediately if a 401 or captcha challenge appears.
            </InfoCard>
          </div>
          <p>
            <b className="text-foreground">Recommended intervals:</b>
            {" Use "}
            <b className="text-foreground">2–5 minutes</b>
            {
              " or longer in active public servers, and enable multiple message variations to avoid duplicate-spam detection."
            }
          </p>
        </section>
        <section className="space-y-4">
          <SectionHeading id="logs">
            <span className="text-foreground">6. Live Telemetry & Activity Logs</span>
          </SectionHeading>
          <p>
            {"Every campaign card tracks total "}
            <b className="text-foreground">Sent</b>
            {" messages and a live "}
            <b className="text-foreground">Next</b> {"run countdown. Open the "}
            <b className="text-foreground">Activity Logs</b>
            {
              " tab to inspect per-channel delivery timestamps, rate-limit backoffs, or clear old logs."
            }
          </p>
        </section>
      </div>
    </div>
  );
}
