import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireRole } from "@/lib/route-guards";

export const Route = createFileRoute("/buyer")({
  beforeLoad: ({ location }: any) => requireRole("buyer", location.href),
  component: () => <Outlet />,
});
