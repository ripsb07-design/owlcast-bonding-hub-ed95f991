import { createFileRoute } from "@tanstack/react-router";
import { DiscordLink, LegalPage } from "@/components/site/legal-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Owlcast" },
      {
        name: "description",
        content:
          "How Owlcast stores your Discord account data, encrypted tokens, campaign logs and support tickets.",
      },
      { property: "og:title", content: "Privacy Policy — Owlcast" },
      {
        property: "og:description",
        content: "How Owlcast stores your account data, encrypted tokens and logs.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      label="Privacy Policy"
      title="Owlcast Privacy Policy"
      sections={[
        [
          `1. Account & Authentication Data`,
          `When you sign in with Discord OAuth2, Owlcast stores your Discord user ID, username, display name, avatar URL, and email address (when provided by Discord) to identify your workspace and display your profile.`,
        ],
        [
          `2. Encrypted Token Storage`,
          `Discord tokens submitted in your dashboard are encrypted using AES-256-GCM with a unique 96-bit random nonce prior to persistence. You can remove connected accounts and stop campaigns from your dashboard at any time.`,
        ],
        [
          `3. Campaign & Ticket Logs`,
          `Owlcast stores campaign configurations, delivery status logs, and support tickets you submit so you can monitor activity and communicate with support.`,
        ],
        [
          `4. Support & Removal Requests`,
          <>
            {"If you need assistance or want your workspace data removed, create a ticket in our "}
            <DiscordLink>Discord server</DiscordLink>.
          </>,
        ],
      ]}
    />
  );
}
