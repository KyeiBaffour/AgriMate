import { redirect } from "@tanstack/react-router";
import { ensureAuthReady, getAuth, type Role } from "@/lib/auth";

export async function requireRole(role: Role, currentHref: string) {
  await ensureAuthReady();
  const auth = getAuth();
  if (!auth.session) {
    throw redirect({ to: "/login", search: { redirect: currentHref } });
  }
  if (!auth.roles.includes(role)) {
    // Signed in but wrong role — send them to their own home
    const home =
      auth.roles[0] === "buyer"
        ? "/buyer"
        : auth.roles[0] === "transporter"
        ? "/transporter"
        : auth.roles[0] === "farmer"
        ? "/farmer"
        : "/";
    throw redirect({ to: home });
  }
}
