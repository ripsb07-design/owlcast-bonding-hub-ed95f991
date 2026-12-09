import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { DISCORD_URL } from "./site";

export function DiscordLink({ children }: { children: ReactNode }) {
  return (
    <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">
      {children}
    </a>
  );
}

export function LegalPage({
  label,
  title,
  sections,
}: {
  label: string;
  title: string;
  sections: [string, ReactNode][];
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to Home
      </Link>
      <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-primary">{label}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">{title}</h1>
      <div className="mt-10 space-y-8">
        {sections.map(([heading, body]) => (
          <section key={heading}>
            <h2 className="text-lg font-semibold">{heading}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
