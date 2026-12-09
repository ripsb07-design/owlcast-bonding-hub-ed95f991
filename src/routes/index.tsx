import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  Lock,
  MessageCircle,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DISCORD_URL, signInWithDiscord } from "@/components/site/site";
import dashImg from "@/assets/dash.webp";
import tradesImg from "@/assets/trades.webp";
import promoImg from "@/assets/promotional.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Owlcast — Send Discord Messages 24/7 Easily" },
      {
        name: "description",
        content:
          "Built for Discord buyers, sellers and traders. Schedule 24/7 channel campaigns with rotating message variations, automatic slowmode pacing and instant DM auto-replies.",
      },
      { property: "og:title", content: "Owlcast — Send Discord Messages 24/7 Easily" },
      {
        property: "og:description",
        content:
          "Schedule 24/7 Discord channel campaigns with rotating variations and DM auto-replies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const faqs: [string, string][] = [
  [
    `What is included in the free plan?`,
    `Sign in with Discord for permanent free access: up to 1,000 messages per day, 1 Discord account, and 5 campaigns. No credit card is required.`,
  ],
  [
    `How are my Discord tokens stored?`,
    `Every token is encrypted with AES-256-GCM and a unique 96-bit random nonce before it is saved, and it is masked in the dashboard.`,
  ],
  [
    `What happens if a channel has slowmode enabled?`,
    `Owlcast learns each channel's slowmode automatically and spaces your sends so they respect it.`,
  ],
  [
    `Can I upgrade to Pro?`,
    `Yes. Pro is $4.99 every 2 weeks and is purchased through our Discord server.`,
  ],
];

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90";
const secondaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent";

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-sm text-muted-foreground">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-xs font-semibold uppercase tracking-widest text-primary">{children}</span>
  );
}

function Index() {
  return (
    <div>
      <section className="px-4 pb-16 pt-16 text-center sm:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <Sparkles className="size-3.5" />
          Free Plan · No Expiration
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          {"Send Discord Messages "}
          <span className="text-primary">24/7 Easily</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          Built for Discord buyers, sellers, and traders. Schedule 24/7 channel campaigns with
          rotating message variations, automatic slowmode pacing, and instant DM auto-replies.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={signInWithDiscord} className={primaryBtn}>
            {"Start Free "}
            <ArrowRight className="size-4" />
          </button>
          <a href="#how-it-works" className={secondaryBtn}>
            <BookOpen className="size-4" />
            {" How It Works"}
          </a>
        </div>
        <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/10">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <div className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-destructive" />
              <span className="size-2.5 rounded-full bg-warning" />
              <span className="size-2.5 rounded-full bg-success" />
            </div>
            <span className="rounded-md border border-border bg-background px-3 py-1 font-mono text-[11px] text-muted-foreground">
              owlcast.bond/dashboard
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success">
              <span className="size-1.5 rounded-full bg-success" />
              {" Live Dashboard"}
            </span>
          </div>
          <img
            src={dashImg}
            alt="Owlcast dashboard showing a connected Discord account and a running Trade Ad campaign"
            width={1200}
            height={900}
            fetchPriority="high"
            className="block h-auto w-full"
          />
        </div>
      </section>
      <section className="px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Real Results in Trading Servers</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Built for Discord Buyers, Sellers, and Traders
          </h2>
          <p className="mt-4 text-muted-foreground">
            Keep your trade offers visible 24/7 and reply to interested buyers instantly—even while
            you sleep.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <Eyebrow>Automated Trade Campaigns</Eyebrow>
            <h3 className="mt-3 text-2xl font-bold tracking-tight">
              Stay at the Top of Every Trading Channel
            </h3>
            <p className="mt-3 text-muted-foreground">
              Post your trade offers, stock lists, and custom server emojis automatically on your
              exact schedule. Owlcast rotates variations and adapts to slowmode automatically.
            </p>
            <CheckList
              items={[
                `Supports custom Discord server emojis & multi-line trade layouts`,
                `Rotate up to 10 Spintax or sequential message variations`,
                `Isolated REST proxy pool & natural typing simulation`,
              ]}
            />
          </div>
          <img
            src={tradesImg}
            alt="Automated Discord trading channel post sent by Owlcast"
            width={800}
            height={600}
            loading="lazy"
            className="h-auto w-full rounded-xl border border-border"
          />
        </div>
        <div className="mx-auto mt-20 grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <img
            src={promoImg}
            alt="Owlcast DM auto-responder replying with a Discord server invite"
            width={800}
            height={600}
            loading="lazy"
            className="h-auto w-full rounded-xl border border-border md:order-first"
          />
          <div>
            <Eyebrow>DM Auto-Responder · Pro</Eyebrow>
            <h3 className="mt-3 text-2xl font-bold tracking-tight">
              AI Conversation & DM Auto-Responder
            </h3>
            <p className="mt-3 text-muted-foreground">
              Let AI keep DM chats moving like a real human: cracking jokes, answering questions
              using recent chat history, and stopping automatically the moment you step in.
            </p>
            <CheckList
              items={[
                `Natural human-like AI replies or instant static DM templates`,
                `Reads recent DM history for context & skips group DMs`,
                `Auto-pauses in that chat as soon as you reply manually`,
              ]}
            />
            <a href={DISCORD_URL} target="_blank" rel="noreferrer" className={`${primaryBtn} mt-6`}>
              Unlock in Discord — $4.99 / 2w
            </a>
          </div>
        </div>
      </section>
      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-2xl border border-border bg-card p-8 md:grid-cols-2 md:p-12">
          <div>
            <Eyebrow>AES-256-GCM Vault Encryption</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Your Discord Token Never Sits in Plaintext
            </h2>
            <p className="mt-4 text-muted-foreground">
              {"Every token is encrypted with authenticated "}
              <strong className="text-foreground">AES-256-GCM</strong>
              {
                " and a unique 96-bit random nonce before touching storage. Even database snapshots contain only sealed ciphertext."
              }
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                Zero Plaintext Storage
              </span>
              <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                96-Bit Random IV
              </span>
            </div>
          </div>
          <div className="min-w-0 rounded-xl border border-border bg-background p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">3. Sealed in Vault</span>
              <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 font-medium text-success">
                <Lock className="size-3" />
                {" ENCRYPTED"}
              </span>
            </div>
            <p className="mt-4 break-all font-mono text-xs leading-relaxed text-primary">
              aes256gcm:v1:9f82a1d4e70b:4c91f8a27d3e9b01c88a71f4b2c9e03d
            </p>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="scroll-mt-20 px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Connect → Configure → Launch</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            From Zero to Running in 60 Seconds
          </h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-3">
          {[
            {
              n: `01`,
              t: `Connect Account`,
              d: `Paste your Discord token or follow our /token guide. Sealed immediately with AES-256-GCM encryption.`,
            },
            {
              n: `02`,
              t: `Pick Channels & Spintax`,
              d: `Add Channel IDs, write {Hi|Hey|Yo} variations, and preview your exact post inside Discord's native chat UI before starting.`,
            },
            {
              n: `03`,
              t: `Auto-Send & Log DMs`,
              d: `Owlcast auto-learns channel slowmodes, routes REST calls through isolated proxies, and forwards incoming DMs to your webhook.`,
            },
          ].map((e) => (
            <div key={e.n} className="rounded-xl border border-border bg-card p-6">
              <span className="font-mono text-xs text-primary">
                {"Step "}
                {e.n}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{e.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <Eyebrow>DM Logging</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Never Miss a DM or Direct Ping
            </h2>
            <p className="mt-4 text-muted-foreground">
              Optionally paste a Discord Webhook URL when creating a campaign. Owlcast listens for
              incoming Direct Messages and direct @user pings in servers (automatically ignoring
              @everyone and @here) and forwards them straight to your private log channel with a
              one-click Jump link.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[`New DMs`, `Direct Server Pings`, `Ignores @everyone / @here`].map((e) => (
                <span
                  key={e}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-card p-4 text-sm">
              <div className="flex items-center gap-2 font-semibold">
                <Bell className="size-4 text-warning" />
                {" You Were Pinged"}
              </div>
              <p className="mt-2 text-muted-foreground">
                <b className="text-foreground">Server:</b>
                {" Trading Hub · "}
                <b className="text-foreground">Channel:</b>
                {" #trades"}
              </p>
              <p className="text-muted-foreground">
                <b className="text-foreground">Author:</b>
                {" @buyer_99"}
              </p>
              <p className="mt-2 rounded-md bg-background px-3 py-2">@you still trading?</p>
              <p className="mt-2 text-xs text-primary">Jump to message ↗</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 text-sm">
              <div className="flex items-center gap-2 font-semibold">
                <MessageCircle className="size-4 text-primary" />
                {" New DM"}
              </div>
              <p className="mt-2 text-muted-foreground">
                <b className="text-foreground">Server:</b>
                {" Direct Message · "}
                <b className="text-foreground">Author:</b>
                {" @zyro"}
              </p>
              <p className="mt-2 rounded-md bg-background px-3 py-2">Yo Dragon Gw??? Fr?</p>
              <p className="mt-2 text-xs text-primary">Jump to DM ↗</p>
            </div>
          </div>
        </div>
      </section>
      <section id="pricing" className="scroll-mt-20 px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Simple, Transparent Pricing</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Start Free, Upgrade When You Scale
          </h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-border bg-card p-7">
            <h3 className="text-lg font-semibold">Free Plan</h3>
            <span className="mt-1 text-xs text-muted-foreground">No Card Required</span>
            <p className="mt-5 text-4xl font-bold">
              $0
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                / no expiration · instant Discord login
              </span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Use Owlcast for free with no expiration, no watermark, and no credit card.
            </p>
            <ul className="mt-5 flex-1 space-y-2.5 text-sm">
              {[
                `1 Discord Account`,
                `Up to 5 Campaigns`,
                `Up to 1,000 Messages Per Day`,
                `No Watermark & No Credit Card Required`,
                `Auto-Slowmode & REST Proxy Isolation`,
                `Real-Time DM & Ping Webhook Logging`,
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" />
                  {t}
                </li>
              ))}
            </ul>
            <button type="button" onClick={signInWithDiscord} className={`${secondaryBtn} mt-7`}>
              Start Free
            </button>
          </div>
          <div className="relative flex flex-col rounded-2xl border border-primary bg-card p-7">
            <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              Most Popular
            </span>
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              {"Pro "}
              <Zap className="size-4 text-primary" />
            </h3>
            <p className="mt-6 text-4xl font-bold">
              $4.99
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                every 2 weeks (~35¢/day)
              </span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Full automation capacity plus 24/7 1-on-1 DM Auto-Responder.
            </p>
            <ul className="mt-5 flex-1 space-y-2.5 text-sm">
              {[
                `Up to 10 Discord Accounts`,
                `Unlimited Campaigns`,
                `1-on-1 DM Auto-Responder (Skips Group DMs)`,
                `Unlimited Daily Messages & Pro Badge`,
                `Priority Discord Support`,
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" />
                  {t}
                </li>
              ))}
            </ul>
            <a href={DISCORD_URL} target="_blank" rel="noreferrer" className={`${primaryBtn} mt-7`}>
              Buy in Discord: $4.99 every 2 weeks
            </a>
          </div>
        </div>
      </section>
      <section className="px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to know about getting started with Owlcast.
          </p>
        </div>
        <Accordion type="single" collapsible className="mx-auto mt-10 max-w-2xl">
          {faqs.map(([e, t]) => (
            <AccordionItem key={e} value={e}>
              <AccordionTrigger className="text-left">{e}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{t}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <section className="px-4 pb-20 pt-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to Automate Your Discord Campaigns?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Sign in with Discord for permanent free access—no watermark, no credit card, and no
            approval wait.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={signInWithDiscord} className={primaryBtn}>
              Start Free
            </button>
            <Link to="/docs" className={secondaryBtn}>
              Read Docs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
