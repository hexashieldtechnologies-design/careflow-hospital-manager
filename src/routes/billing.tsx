import { createFileRoute } from "@tanstack/react-router";

import { Billing } from "@/features/billing/Billing";

export const Route = createFileRoute("/billing")({
  head: () => ({
    meta: [
      { title: "Billing & Finance — SayanHealth HMS" },
      { name: "description", content: "Invoices, payments received and outstanding balances." },
      { property: "og:title", content: "Billing & Finance — SayanHealth HMS" },
      { property: "og:description", content: "Invoices, payments received and outstanding balances." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Billing,
});
