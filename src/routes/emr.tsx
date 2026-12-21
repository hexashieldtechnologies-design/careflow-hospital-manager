import { createFileRoute } from "@tanstack/react-router";

import { EMR } from "@/features/emr/EMR";

export const Route = createFileRoute("/emr")({
  head: () => ({
    meta: [
      { title: "EMR / Consultations — SayanHealth HMS" },
      { name: "description", content: "SOAP notes, diagnosis coding and prescriptions for each consultation." },
      { property: "og:title", content: "EMR / Consultations — SayanHealth HMS" },
      { property: "og:description", content: "SOAP notes, diagnosis coding and prescriptions for each consultation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EMR,
});
