import { createFileRoute } from "@tanstack/react-router";
import { DiscordLink, LegalPage } from "@/components/site/legal-page";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Owlcast" },
      {
        name: "description",
        content: "Plans, acceptable use and responsibilities when using Owlcast.",
      },
      { property: "og:title", content: "Terms of Service — Owlcast" },
      {
        property: "og:description",
        content: "Plans, acceptable use and responsibilities when using Owlcast.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      label="Terms of Service"
      title="Owlcast Terms of Service"
      sections={[
        [
          `1. Workspace Access & Eligibility`,
          `Owlcast offers a free plan with no expiration (up to 1,000 messages per day, 1 Discord account, and up to 5 campaigns) as well as paid Pro plans with expanded limits.`,
        ],
        [
          `2. Acceptable Use & Account Responsibility`,
          `You are solely responsible for all messages, target channels, and campaign configurations run through your connected Discord accounts. Do not use Owlcast for unlawful activity, harassment, or unauthorized access.`,
        ],
        [
          `3. Independent Software Notice`,
          `Owlcast is an independent tool and is not affiliated with, endorsed by, or officially supported by Discord Inc.`,
        ],
        [
          `4. Availability & Updates`,
          `Features, rate-limit handling, and UI updates are documented in the Changelog and Docs. Access may be revoked if terms or plan limits are abused.`,
        ],
        [
          `5. Support & Contact`,
          <>
            {"For billing, subscriptions, or technical questions, please create a ticket in our "}
            <DiscordLink>Discord server</DiscordLink>.
          </>,
        ],
      ]}
    />
  );
}
