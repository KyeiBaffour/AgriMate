import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { formatGhs } from "@/lib/agrimate-data";

export const Route = createFileRoute("/transporter/earnings")({
  component: TransporterEarnings,
});

const weeks = [
  { label: "Mon", v: 180 },
  { label: "Tue", v: 0 },
  { label: "Wed", v: 240 },
  { label: "Thu", v: 320 },
  { label: "Fri", v: 180 },
  { label: "Sat", v: 720 },
  { label: "Sun", v: 0 },
];

function TransporterEarnings() {
  const max = Math.max(...weeks.map((w) => w.v));
  const total = weeks.reduce((s, w) => s + w.v, 0);

  return (
    <AppShell role="transporter" title="Earnings" subtitle="This week">
      <div className="rounded-2xl p-5 text-primary-foreground" style={{ background: "var(--gradient-forest)" }}>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-sage">Week total</p>
        <p className="mt-1 font-display text-4xl font-bold">{formatGhs(total)}</p>
        <p className="mt-1 text-xs text-sage">5 deliveries · 612 km</p>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-4">
        <p className="font-display text-sm font-semibold">Daily breakdown</p>
        <div className="mt-4 flex h-32 items-end gap-2">
          {weeks.map((w) => (
            <div key={w.label} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className="w-full rounded-t-md bg-leaf transition-all"
                style={{ height: `${max ? (w.v / max) * 100 : 0}%` }}
              />
              <span className="text-[10px] font-semibold text-muted-foreground">{w.label}</span>
            </div>
          ))}
        </div>
      </div>

      <h2 className="mt-6 font-display text-sm font-semibold">Tips</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Grade A deliveries on time earn a +10% quality bonus. Maintain a 4.5★
        rating to unlock long-haul jobs to Tema Port.
      </p>
    </AppShell>
  );
}
