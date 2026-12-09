import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { clearLegacyAuth, clearSessionUser, getSessionUser, setSessionUser, startDemo } from "@/owl/api";
import { DashboardView } from "@/owl/dashboard-view";
import { LoginCard } from "@/owl/login-card";
import { OwlFrame } from "@/owl/owl-frame";
import { goToPage } from "@/owl/navigation";

export const Route = createFileRoute("/dashboard")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Dashboard — Owlcast" },
      { name: "description", content: "Manage your Discord accounts, campaigns and activity logs." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(() => getSessionUser());

  return (
    <OwlFrame>
      {user ? (
        <DashboardView
          user={user}
          initialDashboard={null}
          initialDashboardError=""
          onNavigate={(page: string) => goToPage(navigate, page)}
          onUserUpdate={(next: any) => {
            setSessionUser(next);
            setUser(next);
          }}
          onLogout={() => {
            clearLegacyAuth();
            clearSessionUser();
            setUser(null);
            navigate({ to: "/" });
          }}
        />
      ) : (
        <LoginCard
          onBack={() => navigate({ to: "/" })}
          onDemo={(role) => {
            const next = startDemo(role);
            if (role === "admin") navigate({ to: "/banana" });
            else setUser(next);
          }}
        />
      )}
    </OwlFrame>
  );
}
