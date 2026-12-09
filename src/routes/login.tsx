import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { getSessionUser, startDemo } from "@/owl/api";
import { LoginCard } from "@/owl/login-card";
import { OwlFrame } from "@/owl/owl-frame";

export const Route = createFileRoute("/login")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Sign in — Owlcast" },
      { name: "description", content: "Sign in to your Owlcast dashboard with Discord." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = getSessionUser();
    if (user) navigate({ to: user.role === "admin" ? "/banana" : "/dashboard", replace: true });
  }, [navigate]);

  return (
    <OwlFrame>
      <LoginCard
        onBack={() => navigate({ to: "/" })}
        onDemo={(role) => {
          startDemo(role);
          navigate({ to: role === "admin" ? "/banana" : "/dashboard" });
        }}
      />
    </OwlFrame>
  );
}
