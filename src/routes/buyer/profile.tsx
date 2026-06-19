import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { Building2, Shield, Settings, LogOut, Star } from "lucide-react";
import { useAuth } from "@/lib/use-auth";
import { signOut } from "@/lib/auth";

export const Route = createFileRoute("/buyer/profile")({
  component: BuyerProfile,
});

function BuyerProfile() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const email = session?.user.email ?? "";
  const name = (session?.user.user_metadata?.full_name as string) || "Buyer";
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
  const region = (session?.user.user_metadata?.region as string) || "Ashanti";

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/", replace: true });
  };

  return (
    <AppShell role="buyer" title="Profile">
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary font-display text-2xl font-bold text-primary">{initials}</div>
        <div className="flex-1">
          <p className="font-display text-lg font-semibold">{name}</p>
          <p className="text-xs text-muted-foreground">{email}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-leaf">
            <Star className="h-3 w-3 fill-current" /> 4.9 rating · 138 deals
          </p>
        </div>
      </div>

      <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card">
        <Row icon={Building2} label={`${region} Region`} />
        <Row icon={Shield} label="Business ID verified · Escrow active" />
        <Row icon={Settings} label="Sourcing preferences" />
        <li>
          <button onClick={handleSignOut} className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm text-destructive">
            <LogOut className="h-4 w-4 opacity-70" /> Sign out
          </button>
        </li>
      </ul>
    </AppShell>
  );
}

function Row({ icon: Icon, label }: { icon: typeof Building2; label: string }) {
  return (
    <li className="flex items-center gap-3 px-4 py-3.5 text-sm text-foreground">
      <Icon className="h-4 w-4 opacity-70" /> {label}
    </li>
  );
}
