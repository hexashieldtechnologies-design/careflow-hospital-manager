import { createFileRoute } from "@tanstack/react-router";

import { Reports } from "@/features/reports/Reports";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — MD Software" },
      { name: "description", content: "Hospital performance reports and analytics." },
      { property: "og:title", content: "Reports — MD Software" },
      { property: "og:description", content: "Hospital performance reports and analytics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Reports,
});
