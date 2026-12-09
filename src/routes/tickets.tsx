import { createFileRoute } from "@tanstack/react-router";
import { LogIn, Plus } from "lucide-react";
import { PageHeader, signInWithDiscord } from "@/components/site/site";

export const Route = createFileRoute("/tickets")({
  head: () => ({
    meta: [
      { title: "My Tickets — Owlcast" },
      {
        name: "description",
        content: "Track your access requests, chat with support and view approved plan details.",
      },
      { property: "og:title", content: "My Tickets — Owlcast" },
      { property: "og:description", content: "Track your access requests and chat with support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TicketsPage,
});

function TicketsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="flex flex-col items-center gap-6">
        <PageHeader
          eyebrow="My Tickets"
          title="Access & Support Tickets"
          intro="Track your access requests, chat directly with support, and view approved plan details."
        />
        <button
          type="button"
          onClick={signInWithDiscord}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:bg-accent"
        >
          <Plus className="size-4" />
          {" New Ticket"}
        </button>
      </div>
      <div className="mt-12 rounded-2xl border border-border bg-card p-10 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
          Discord Sign-In Required
        </span>
        <h2 className="mt-3 text-2xl font-bold tracking-tight">Sign In to View Your Tickets</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Tickets are tied securely to your Discord account so only you can read your conversations
          and access approvals.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={signInWithDiscord}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <LogIn className="size-4" />
            {" Login with Discord"}
          </button>
          <button
            type="button"
            onClick={signInWithDiscord}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-accent"
          >
            Submit New Ticket
          </button>
        </div>
      </div>
    </div>
  );
}
