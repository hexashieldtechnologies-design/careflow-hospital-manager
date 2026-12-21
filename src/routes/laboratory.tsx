import { createFileRoute } from "@tanstack/react-router";

import { Laboratory } from "@/features/laboratory/Laboratory";

export const Route = createFileRoute("/laboratory")({
  head: () => ({
    meta: [
      { title: "Laboratory — SayanHealth HMS" },
      { name: "description", content: "Lab test orders, sample collection and result reporting by priority." },
      { property: "og:title", content: "Laboratory — SayanHealth HMS" },
      { property: "og:description", content: "Lab test orders, sample collection and result reporting by priority." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Laboratory,
});
