import { useState } from "react";
import { ArrowLeft, CheckCircle2, ChevronDown, ExternalLink, Shield, Zap } from "lucide-react";
import { api } from "./api";
import { OwlLogo } from "./shell";

interface Props {
  onBack?: () => void;
  onDemo: (role: "user" | "admin") => void;
}

const NOT_CONNECTED = "Discord sign-in isn't connected in this copy yet. Use the sample data buttons below.";

export function LoginCard({ onBack, onDemo }: Props) {
  const [legacyOpen, setLegacyOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submitLegacy(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api.login({ email, password });
    } catch (err) {
      setError(err instanceof Error ? err.message : NOT_CONNECTED);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card anim-fade-up">
        {onBack && (
          <button type="button" className="btn btn-secondary btn-sm" style={{ marginBottom: 18 }} onClick={onBack}>
            <ArrowLeft size={13} />
            Back to Home
          </button>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <OwlLogo size={40} />
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>Owlcast</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Automated Discord Campaign Bench</div>
          </div>
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 6px", letterSpacing: "-0.02em" }}>
          Continue with Discord
        </h1>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, margin: "0 0 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, color: "var(--text-secondary)" }}>
            <CheckCircle2 size={15} color="var(--accent-green)" aria-hidden="true" />
            <span>Free account with no expiration</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, color: "var(--text-secondary)" }}>
            <Zap size={15} color="var(--accent)" aria-hidden="true" />
            <span>Up to 1,000 messages per day</span>
          </div>
        </div>

        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={() => setError(NOT_CONNECTED)}
          className="btn"
          style={{
            width: "100%",
            padding: "12px 16px",
            background: "#5865F2",
            color: "#ffffff",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 8px 24px rgba(88, 101, 242, 0.35)",
            fontSize: 14.5,
            fontWeight: 600,
            justifyContent: "center",
          }}
        >
          Continue with Discord
          <ExternalLink size={15} />
        </button>

        <div
          style={{
            marginTop: 18,
            padding: 14,
            borderRadius: 12,
            border: "1px dashed var(--border-subtle)",
            background: "var(--surface-secondary)",
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Explore with sample data</div>
          <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "0 0 10px", lineHeight: 1.5 }}>
            Opens the panels with made-up data. Nothing is sent to Discord and nothing is saved.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onDemo("user")}>
              Open dashboard
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onDemo("admin")}>
              <Shield size={13} />
              Open admin panel
            </button>
          </div>
        </div>

        <div style={{ marginTop: 18, borderTop: "1px solid var(--border-subtle)", paddingTop: 14 }}>
          <button
            type="button"
            onClick={() => setLegacyOpen((v) => !v)}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              color: "var(--text-muted)",
              fontSize: 12,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <span>Legacy Password Sign-In</span>
            <ChevronDown
              size={13}
              style={{ transform: legacyOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease" }}
            />
          </button>
          {legacyOpen && (
            <form onSubmit={submitLegacy} style={{ marginTop: 12 }}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="input"
                  placeholder="name@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-secondary"
                style={{ width: "100%", padding: "10px 16px" }}
                disabled={busy}
              >
                {busy ? "Signing in…" : "Sign In with Password"}
              </button>
            </form>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginTop: 16,
            paddingTop: 14,
            borderTop: "1px solid var(--border-subtle)",
            fontSize: 12,
            color: "var(--text-muted)",
          }}
        >
          <CheckCircle2 size={14} color="#4ade80" />
          <span>Invited users can sign in with a legacy password.</span>
        </div>
      </div>
    </div>
  );
}
