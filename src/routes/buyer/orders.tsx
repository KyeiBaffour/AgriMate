import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { StatusPill } from "@/components/agrimate/StatusPill";
import { listings, formatGhs } from "@/lib/agrimate-data";
import { Truck, MapPin } from "lucide-react";

export const Route = createFileRoute("/buyer/orders")({
  component: BuyerOrders,
});

function BuyerOrders() {
  const orders = listings.filter((l) => ["accepted", "in_transit", "delivered"].includes(l.status));
  return (
    <AppShell role="buyer" title="Orders" subtitle={`${orders.length} active`}>
      <div className="space-y-3">
        {orders.map((l) => (
          <article key={l.id} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display font-semibold text-foreground">Order {l.id}</p>
                <p className="text-xs text-muted-foreground">{l.farmer} · {l.qtyBags} bags Grade {l.grade}</p>
              </div>
              <StatusPill status={l.status} />
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> {l.location}
              <span>·</span>
              <Truck className="h-3.5 w-3.5" /> Transporter assigned
            </div>
            <div className="mt-3 flex items-end justify-between border-t border-border pt-3">
              <span className="text-[11px] text-muted-foreground">Order value</span>
              <span className="font-display text-base font-semibold text-forest">
                {formatGhs(l.pricePerBag * l.qtyBags)}
              </span>
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
