import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { offers, listings, formatGhs } from "@/lib/agrimate-data";
import { Shield } from "lucide-react";

export const Route = createFileRoute("/buyer/offers")({
  component: BuyerOffers,
});

function BuyerOffers() {
  return (
    <AppShell role="buyer" title="My offers" subtitle="Pending farmer response">
      <div className="space-y-3">
        {offers.map((o) => {
          const listing = listings.find((l) => l.id === o.listingId);
          return (
            <article key={o.id} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-leaf">Offer {o.id}</p>
                  <p className="mt-1 font-display font-semibold text-foreground">{listing?.crop} · Grade {listing?.grade}</p>
                  <p className="text-xs text-muted-foreground">{listing?.farmer} · {listing?.location}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-bold text-forest">{formatGhs(o.pricePerBag)}</p>
                  <p className="text-[11px] text-muted-foreground">× {o.qtyBags} bags</p>
                </div>
              </div>
              {o.note && (
                <p className="mt-3 rounded-lg bg-sun/10 px-3 py-2 text-xs text-warning-foreground">{o.note}</p>
              )}
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
                <span className="inline-flex items-center gap-1 text-leaf">
                  <Shield className="h-3.5 w-3.5" /> Escrow funded
                </span>
                <span className="text-muted-foreground">Pickup {o.pickupBy}</span>
              </div>
            </article>
          );
        })}
      </div>

      <button className="mt-6 w-full rounded-xl border-2 border-dashed border-border py-4 text-sm font-semibold text-muted-foreground">
        + Create new offer
      </button>
    </AppShell>
  );
}
