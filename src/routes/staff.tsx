import { createFileRoute } from "@tanstack/react-router";

import { Staff } from "@/features/staff/Staff";

export const Route = createFileRoute("/staff")({
  head: () => ({
    meta: [
      { title: "Doctors & Staff — SayanHealth HMS" },
      { name: "description", content: "Directory of doctors and staff with roles and schedules." },
      { property: "og:title", content: "Doctors & Staff — SayanHealth HMS" },
      { property: "og:description", content: "Directory of doctors and staff with roles and schedules." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Staff,
});
