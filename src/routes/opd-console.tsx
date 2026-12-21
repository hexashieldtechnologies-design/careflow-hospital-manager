import { createFileRoute } from "@tanstack/react-router";

import { OPDConsole } from "@/features/opdconsole/OPDConsole";

export const Route = createFileRoute("/opd-console")({
  head: () => ({
    meta: [
      { title: "OPD Console — SayanHealth HMS" },
      { name: "description", content: "Live outpatient queue with vitals recording for the doctor on duty." },
      { property: "og:title", content: "OPD Console — SayanHealth HMS" },
      { property: "og:description", content: "Live outpatient queue with vitals recording for the doctor on duty." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OPDConsole,
});
