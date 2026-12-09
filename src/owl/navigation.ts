/** Maps the original panel's page names to this app's routes. */
const PAGE_PATHS: Record<string, string> = {
  landing: "/",
  docs: "/docs",
  faq: "/faq",
  changelog: "/changelog",
  privacy: "/privacy",
  terms: "/terms",
  login: "/login",
  dashboard: "/dashboard",
  token: "/token",
  tickets: "/tickets",
  banana: "/banana",
};

export function goToPage(navigate: (opts: { to: any }) => unknown, page: string) {
  navigate({ to: PAGE_PATHS[page] ?? "/" });
  if (typeof window !== "undefined") window.scrollTo(0, 0);
}
