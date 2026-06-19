import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireRole } from "@/lib/route-guards";

export const Route = createFileRoute("/farmer")({
  beforeLoad: ({ location }: any) => requireRole("farmer", location.href),
  component: () => <Outlet />,
});
