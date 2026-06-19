import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireRole } from "@/lib/route-guards";

export const Route = createFileRoute("/transporter")({
  beforeLoad: ({ location }: any) => requireRole("transporter", location.href),
  component: () => <Outlet />,
});
