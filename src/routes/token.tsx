import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Lock } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, signInWithDiscord } from "@/components/site/site";

export const Route = createFileRoute("/token")({
  head: () => ({
    meta: [
      { title: "Get Your Discord Token — Owlcast" },
      {
        name: "description",
        content:
          "Copy your Discord token with a bookmarklet, browser extension or DevTools, then connect it to Owlcast.",
      },
      { property: "og:title", content: "Get Your Discord Token — Owlcast" },
      {
        property: "og:description",
        content: "Three easy ways to copy your Discord token and connect it to Owlcast.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TokenPage,
});

const BOOKMARKLET = `javascript:(function(){try{let i=document.createElement('iframe');document.body.appendChild(i);let t=JSON.parse(i.contentWindow.localStorage.token);i.remove();prompt("Discord Token:",t);}catch(e){try{let t=JSON.parse(localStorage.token);prompt("Discord Token:",t);}catch(err){alert("LocalStorage token not found. Try the DevTools injection below.");}}})();`;

const methods = ["Bookmarklet", "Extension (PC)", "DevTools"] as const;
type Method = (typeof methods)[number];

function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
        {n}
      </span>
      <span className="text-sm text-muted-foreground">{children}</span>
    </li>
  );
}

function TokenPage() {
  const [method, setMethod] = useState<Method>("Bookmarklet");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(BOOKMARKLET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast("Couldn't copy automatically. Select the code and copy it by hand.");
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <PageHeader
        eyebrow="AES-256-GCM Encrypted"
        title="Get Your Discord Token"
        intro="Pick the easiest method below, copy your token, and paste it at the bottom."
      />
      <div className="mt-10 flex justify-center gap-2" role="tablist">
        {methods.map((e) => (
          <button
            key={e}
            type="button"
            role="tab"
            aria-selected={e === method}
            onClick={() => setMethod(e)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${e === method ? `bg-primary text-primary-foreground` : `border border-border bg-card text-muted-foreground hover:text-foreground`}`}
          >
            {e}
          </button>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Prefer a quick video walkthrough?
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <a
          href="https://youtu.be/IrmK2bd8i4M?si=523fdeEU5YuKa9i2"
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          PC Video Tutorial
        </a>
        <a
          href="https://youtube.com/shorts/k4atHWTCe2A?si=BXcqKK1zIvN_3JnL"
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          Mobile Video Tutorial
        </a>
      </div>
      <section className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold">{method}</h2>
        {method === `Bookmarklet` && (
          <>
            <ol className="mt-4 space-y-3">
              <Step n={1}>Copy the bookmarklet code below</Step>
              <Step n={2}>Bookmark any page in your browser</Step>
              <Step n={3}>Edit the bookmark and replace its URL with the copied code</Step>
              <Step n={4}>
                {"Open "}
                <b className="text-foreground">discord.com/app</b>, then run your new bookmark to
                display the token
              </Step>
            </ol>
            <div className="mt-5 rounded-lg border border-border bg-background p-3">
              <code className="block max-h-28 overflow-auto break-all font-mono text-xs text-muted-foreground">
                {BOOKMARKLET}
              </code>
              <button
                type="button"
                onClick={copy}
                className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </>
        )}
        {method === `Extension (PC)` && (
          <ol className="mt-4 space-y-3">
            <Step n={1}>
              Install a token-viewer extension in your desktop browser (Chrome, Edge, or Brave).
            </Step>
            <Step n={2}>
              {"Open "}
              <b className="text-foreground">discord.com/app</b>
              {" and click the extension icon."}
            </Step>
            <Step n={3}>Copy the token it shows and paste it below.</Step>
          </ol>
        )}
        {method === `DevTools` && (
          <ol className="mt-4 space-y-3">
            <Step n={1}>Open Discord in your desktop browser and press F12 (or Ctrl+Shift+I).</Step>
            <Step n={2}>
              {"Open the "}
              <b className="text-foreground">Network</b>
              {" tab, then switch channels or send a test message."}
            </Step>
            <Step n={3}>
              {"Click any request, and under "}
              <b className="text-foreground">Request Headers</b>
              {" copy the "}
              <b className="text-foreground">authorization</b>
              {" value."}
            </Step>
          </ol>
        )}
        <p className="mt-5 font-mono text-xs text-muted-foreground">
          {"// your token changes when you change your password"}
        </p>
      </section>
      <section className="mt-6 rounded-2xl border border-border bg-card p-6 text-center">
        <h2 className="flex items-center justify-center gap-2 text-lg font-semibold">
          <Lock className="size-4 text-primary" />
          {" Paste & Connect Token"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Paste your token below to verify and add your Discord account.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Sign in with Discord first to verify and connect your token to your dashboard.
        </p>
        <button
          type="button"
          onClick={signInWithDiscord}
          className="mt-4 inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Sign In with Discord
        </button>
      </section>
    </div>
  );
}
