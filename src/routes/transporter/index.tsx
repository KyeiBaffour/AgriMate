import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { StatusPill } from "@/components/agrimate/StatusPill";
import { jobs, formatGhs } from "@/lib/agrimate-data";
import { MapPin, Navigation } from "lucide-react";

export const Route = createFileRoute("/transporter/")({
  component: TransporterJobs,
});

function TransporterJobs() {
  return (
    <AppShell role="transporter" title="Jobs nearby" subtitle="Kumasi · Online">
      <div className="rounded-2xl bg-leaf/15 p-3 text-xs font-semibold text-forest">
        🟢 You are live · {jobs.filter((j) => j.status === "available").length} jobs in 25km
      </div>

      <div className="mt-4 space-y-3">
        {jobs.map((j) => (
          <Link
            to="/transporter/scan"
            key={j.id}
            className="block rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-leaf">Job {j.id}</p>
                <p className="mt-1 flex items-center gap-1.5 font-display font-semibold text-foreground">
                  <MapPin className="h-4 w-4 text-leaf" /> {j.from}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Navigation className="h-3.5 w-3.5" /> {j.to}
                </p>
              </div>
              <StatusPill status={j.status} />
            </div>
            <div className="mt-3 flex items-end justify-between border-t border-border pt-3">
              <span className="text-xs text-muted-foreground">{j.distanceKm} km</span>
              <span className="font-display text-base font-semibold text-forest">{formatGhs(j.payout)}</span>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
