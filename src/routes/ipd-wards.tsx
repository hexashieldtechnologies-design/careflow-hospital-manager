import { createFileRoute } from "@tanstack/react-router";

import { Wards } from "@/features/wards/Wards";

export const Route = createFileRoute("/ipd-wards")({
  head: () => ({
    meta: [
      { title: "IPD / Wards — SayanHealth HMS" },
      { name: "description", content: "Bed occupancy across wards and inpatient admissions." },
      { property: "og:title", content: "IPD / Wards — SayanHealth HMS" },
      { property: "og:description", content: "Bed occupancy across wards and inpatient admissions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Wards,
});
