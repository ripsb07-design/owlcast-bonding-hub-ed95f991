import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { getSessionUser, startDemo } from "@/owl/api";
import { AdminPanel } from "@/owl/admin-panel";
import { LoginCard } from "@/owl/login-card";
import { OwlFrame } from "@/owl/owl-frame";
import { OwlLogo } from "@/owl/shell";

export const Route = createFileRoute("/banana")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin — Owlcast" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

const TABS = [
  ["overview", "Overview"],
  ["users", "Users"],
  ["referrals", "Referrals"],
  ["proxies", "Proxies"],
  ["monitor", "Monitor"],
  ["tickets", "Tickets"],
] as const;

function AdminPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(() => getSessionUser());
  const [tab, setTab] = useState("overview");

  if (!user) {
    return (
      <OwlFrame>
        <LoginCard
          onBack={() => navigate({ to: "/" })}
          onDemo={(role) => {
            const next = startDemo(role);
            if (role === "admin") setUser(next);
            else navigate({ to: "/dashboard" });
          }}
        />
      </OwlFrame>
    );
  }

  if (user.role !== "admin") {
    return (
      <OwlFrame>
        <div className="login-page" style={{ padding: 24, textAlign: "center" }}>
          <div className="card" style={{ maxWidth: 420, width: "100%" }}>
            <h2 className="card-title" style={{ marginBottom: 8 }}>
              Admins only
            </h2>
            <p className="card-subtitle" style={{ marginBottom: 14 }}>
              This area is only for Owlcast administrators.
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ to: "/dashboard" })}>
              Go to dashboard
            </button>
          </div>
        </div>
      </OwlFrame>
    );
  }

  const pills = (extra?: string) =>
    TABS.map(([key, label]) => (
      <button
        key={key}
        type="button"
        className={`nav-pill ${tab === key ? "active" : ""} ${extra ?? ""}`.trim()}
        onClick={() => setTab(key)}
      >
        {label}
      </button>
    ));

  return (
    <OwlFrame>
      <div className="app-shell">
        <header className="navbar">
          <div className="navbar-inner">
            <div className="nav-left">
              <a
                href="/dashboard"
                className="brand"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ to: "/dashboard" });
                }}
              >
                <OwlLogo size={30} />
                <span>Owlcast</span>
              </a>
              <nav className="nav-links">{pills()}</nav>
            </div>
            <div className="nav-right">
              <span className="plan-badge mono" style={{ color: "#93c5fd" }}>
                ADMIN VAULT
              </span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate({ to: "/dashboard" })}>
                <ArrowLeft size={14} />
                Dashboard
              </button>
            </div>
          </div>
          <div className="mobile-nav">{pills()}</div>
        </header>
        <main className="main-container" style={{ maxWidth: 1200 }}>
          <AdminPanel activeTab={tab} onTabChange={setTab} />
        </main>
      </div>
    </OwlFrame>
  );
}
