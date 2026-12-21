import { createFileRoute } from "@tanstack/react-router";

import { Dashboard } from "@/features/dashboard/Dashboard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — SayanHealth HMS" },
      { name: "description", content: "Today's appointments, bed availability, revenue and department load at a glance." },
      { property: "og:title", content: "Dashboard — SayanHealth HMS" },
      { property: "og:description", content: "Today's appointments, bed availability, revenue and department load at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});
