import { createFileRoute } from "@tanstack/react-router";

import { Radiology } from "@/features/radiology/Radiology";

export const Route = createFileRoute("/radiology")({
  head: () => ({
    meta: [
      { title: "Radiology — SayanHealth HMS" },
      { name: "description", content: "Imaging orders and reports for X-ray, CT, MRI and ultrasound." },
      { property: "og:title", content: "Radiology — SayanHealth HMS" },
      { property: "og:description", content: "Imaging orders and reports for X-ray, CT, MRI and ultrasound." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Radiology,
});
