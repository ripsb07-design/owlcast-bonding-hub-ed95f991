import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHeader } from "@/components/site/site";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Owlcast FAQ — Frequently Asked Questions" },
      {
        name: "description",
        content: "Quick answers about getting started, account safety, campaigns and daily limits.",
      },
      { property: "og:title", content: "Owlcast FAQ" },
      {
        property: "og:description",
        content: "Quick answers about getting started, account safety, campaigns and daily limits.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FaqPage,
});

const faqs: [string, string][] = [
  [
    `How do I get access to Owlcast?`,
    `Sign in with Discord to create a free account. Free accounts do not expire and include up to 1,000 messages per day, 1 Discord account, and 5 campaigns.`,
  ],
  [
    `Is Owlcast safe for my Discord account?`,
    `Owlcast spaces requests per account, randomizes intervals, simulates typing, honors Discord's rate limits, and pauses a campaign immediately if an error or captcha challenge appears. Tokens are stored encrypted with AES-256-GCM.`,
  ],
  [
    `Do my campaigns keep running if I close my browser?`,
    `Yes. Campaigns run on the Owlcast servers, so they keep sending 24/7 whether or not your browser is open.`,
  ],
  [
    `How do I find my Discord token and target Channel IDs?`,
    `Follow the /token guide to copy your token, and turn on Developer Mode in Discord to copy channel IDs. The Docs page walks through both step by step.`,
  ],
  [
    `Can I rotate different messages and send to multiple channels?`,
    `Yes. Add up to 10 message variations (rotation or sequence, with Spintax support) and paste one channel ID per line to target several channels at once.`,
  ],
  [
    `What is the free daily message limit?`,
    `Free accounts can send up to 1,000 messages per day. The counter resets at midnight. Pro removes the daily limit.`,
  ],
  [
    `What happens when my invite duration expires?`,
    `Expired invites automatically pause active campaigns. Free accounts do not expire.`,
  ],
];

function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <PageHeader
        eyebrow="Help Center"
        title="Frequently Asked Questions"
        intro="Quick answers about getting started, account safety, campaigns, and daily limits."
      />
      <Accordion type="single" collapsible className="mt-12">
        {faqs.map(([r, i]) => (
          <AccordionItem key={r} value={r}>
            <AccordionTrigger className="text-left">{r}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{i}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
