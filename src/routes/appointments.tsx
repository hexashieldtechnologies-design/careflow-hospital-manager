import { createFileRoute } from "@tanstack/react-router";

import { Appointments } from "@/features/appointments/Appointments";

export const Route = createFileRoute("/appointments")({
  head: () => ({
    meta: [
      { title: "Appointments — MD Software" },
      { name: "description", content: "Book and track outpatient appointments by doctor and time slot." },
      { property: "og:title", content: "Appointments — MD Software" },
      { property: "og:description", content: "Book and track outpatient appointments by doctor and time slot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Appointments,
});
