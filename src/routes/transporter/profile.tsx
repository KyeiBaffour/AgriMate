import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { Truck, Shield, Star, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/lib/use-auth";
import { signOut } from "@/lib/auth";

export const Route = createFileRoute("/transporter/profile")({
  component: TransporterProfile,
});

function TransporterProfile() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const email = session?.user.email ?? "";
  const name = (session?.user.user_metadata?.full_name as string) || "Transporter";
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/", replace: true });
  };

  return (
    <AppShell role="transporter" title="Profile">
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary font-display text-2xl font-bold text-primary">{initials}</div>
        <div className="flex-1">
          <p className="font-display text-lg font-semibold">{name}</p>
          <p className="text-xs text-muted-foreground">{email}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-leaf">
            <Star className="h-3 w-3 fill-current" /> 4.7 rating · 96 trips
          </p>
        </div>
      </div>

      <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card">
        <Row icon={Truck} label="Vehicle & insurance" />
        <Row icon={Shield} label="Driver's license verified" />
        <Row icon={Settings} label="Service area · 25 km" />
        <li>
          <button onClick={handleSignOut} className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm text-destructive">
            <LogOut className="h-4 w-4 opacity-70" /> Sign out
          </button>
        </li>
      </ul>
    </AppShell>
  );
}

function Row({ icon: Icon, label }: { icon: typeof Truck; label: string }) {
  return (
    <li className="flex items-center gap-3 px-4 py-3.5 text-sm text-foreground">
      <Icon className="h-4 w-4 opacity-70" /> {label}
    </li>
  );
}
