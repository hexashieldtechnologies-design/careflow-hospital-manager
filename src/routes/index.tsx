import { createFileRoute, redirect } from "@tanstack/react-router";

// The original app opened on the dashboard, so "/" forwards there.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard", replace: true });
  },
});
