import { createFileRoute } from "@tanstack/react-router";

import { PharmacyPOS } from "@/features/pharmacy/PharmacyPOS";

export const Route = createFileRoute("/pharmacy")({
  head: () => ({
    meta: [
      { title: "Pharmacy — SayanHealth HMS" },
      { name: "description", content: "Pharmacy counter sales with stock checks, GST and payment collection." },
      { property: "og:title", content: "Pharmacy — SayanHealth HMS" },
      { property: "og:description", content: "Pharmacy counter sales with stock checks, GST and payment collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PharmacyPOS,
});
