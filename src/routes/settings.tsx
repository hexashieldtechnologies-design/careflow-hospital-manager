import { createFileRoute } from "@tanstack/react-router";

import { Settings } from "@/features/settings/Settings";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — SayanHealth HMS" },
      { name: "description", content: "Hospital profile, preferences and system settings." },
      { property: "og:title", content: "Settings — SayanHealth HMS" },
      { property: "og:description", content: "Hospital profile, preferences and system settings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Settings,
});
