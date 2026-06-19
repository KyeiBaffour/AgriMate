import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { StatusPill } from "@/components/agrimate/StatusPill";
import { listings, formatGhs } from "@/lib/agrimate-data";
import { Search, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/buyer/")({
  component: BuyerMarket,
});

function BuyerMarket() {
  return (
    <AppShell role="buyer" title="Market" subtitle="Premium Mills Ltd. · Buyer">
      <div className="flex items-center gap-2">
        <label className="flex flex-1 items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search crop, grade, region…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
        <button className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {["All Ashanti", "Maize · A", "Maize · B", "Pickup ≤2d", "≥40 bags"].map((c, i) => (
          <button
            key={c}
            className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              i === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        {listings.map((l) => (
          <Link
            to="/buyer/offers"
            key={l.id}
            className="block rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display font-semibold text-foreground">{l.crop} · Grade {l.grade}</p>
                <p className="text-xs text-muted-foreground">{l.farmer} · {l.location}</p>
              </div>
              <StatusPill status={l.status} />
            </div>
            <div className="mt-3 flex items-end justify-between border-t border-border pt-3">
              <div>
                <p className="text-[11px] text-muted-foreground">Volume</p>
                <p className="font-display text-sm font-semibold">{l.qtyBags} bags</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-muted-foreground">Ask</p>
                <p className="font-display text-base font-semibold text-forest">{formatGhs(l.pricePerBag)}/bag</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
