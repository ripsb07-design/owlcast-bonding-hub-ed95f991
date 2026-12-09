import { Link } from "@tanstack/react-router";
import { LogIn } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

export const DISCORD_URL = "https://discord.gg/pPADBjhCas";

export function signInWithDiscord() {
  toast("Discord sign-in isn't connected in this copy yet.");
}

const navItems = [
  { to: "/", label: "Home" },
  { to: "/docs", label: "Docs" },
  { to: "/faq", label: "FAQ" },
  { to: "/changelog", label: "Changelog" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center gap-3 px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <img src={logo} alt="" width={32} height={32} className="size-8" />
          <span className="text-[15px] font-semibold tracking-tight">Owlcast</span>
        </Link>
        <nav className="ml-3 hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{
                className: "bg-primary text-primary-foreground hover:text-primary-foreground",
              }}
              activeOptions={{ exact: true }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Discord
          </a>
        </nav>
        <button
          type="button"
          onClick={signInWithDiscord}
          className="ml-auto inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <LogIn className="size-3.5" />
          Sign in with Discord
        </button>
      </div>
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-border px-3 py-1.5 md:hidden">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="shrink-0 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground"
            activeProps={{ className: "bg-primary text-primary-foreground" }}
            activeOptions={{ exact: true }}
          >
            {item.label}
          </Link>
        ))}
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground"
        >
          Discord
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-2">
          <img src={logo} alt="" width={20} height={20} className="size-5" />
          <span>© Owlcast. Not affiliated with Discord Inc.</span>
        </div>
        <nav className="flex flex-wrap justify-center gap-5">
          <Link to="/docs" className="hover:text-foreground">
            Docs
          </Link>
          <Link to="/faq" className="hover:text-foreground">
            FAQ
          </Link>
          <Link to="/changelog" className="hover:text-foreground">
            Changelog
          </Link>
          <Link to="/tickets" className="hover:text-foreground">
            Tickets
          </Link>
          <Link to="/privacy" className="hover:text-foreground">
            Privacy
          </Link>
          <Link to="/terms" className="hover:text-foreground">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-block rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
        {eyebrow}
      </span>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      {intro ? <p className="mt-4 text-base text-muted-foreground">{intro}</p> : null}
    </div>
  );
}
