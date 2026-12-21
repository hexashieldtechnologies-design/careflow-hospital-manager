import { createFileRoute } from "@tanstack/react-router";

import { Reports } from "@/features/reports/Reports";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — SayanHealth HMS" },
      { name: "description", content: "Hospital performance reports and analytics." },
      { property: "og:title", content: "Reports — SayanHealth HMS" },
      { property: "og:description", content: "Hospital performance reports and analytics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Reports,
});
