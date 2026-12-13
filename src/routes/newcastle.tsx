import { createFileRoute } from "@tanstack/react-router";
import { redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/newcastle")({
  beforeLoad: () => { throw redirect({ to: "/norwich" }); },
});
