import { createFileRoute } from "@tanstack/react-router";

import { Patients } from "@/features/patients/Patients";

export const Route = createFileRoute("/patients")({
  head: () => ({
    meta: [
      { title: "Patients — SayanHealth HMS" },
      { name: "description", content: "Search patient records and register new patients." },
      { property: "og:title", content: "Patients — SayanHealth HMS" },
      { property: "og:description", content: "Search patient records and register new patients." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Patients,
});
