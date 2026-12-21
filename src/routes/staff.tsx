import { createFileRoute } from "@tanstack/react-router";

import { Staff } from "@/features/staff/Staff";

export const Route = createFileRoute("/staff")({
  head: () => ({
    meta: [
      { title: "Doctors & Staff — MD Software" },
      { name: "description", content: "Directory of doctors and staff with roles and schedules." },
      { property: "og:title", content: "Doctors & Staff — MD Software" },
      { property: "og:description", content: "Directory of doctors and staff with roles and schedules." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Staff,
});
