import type { ReactNode } from "react";
import "@/styles/owl-app.css";

/** Wraps the dashboard, admin and sign-in screens so the scoped panel styles apply. */
export function OwlFrame({ children }: { children: ReactNode }) {
  return (
    <div className="owl-app" style={{ minHeight: "100vh" }}>
      {children}
    </div>
  );
}

export const PANEL_PATHS = ["/login", "/dashboard", "/banana"];
