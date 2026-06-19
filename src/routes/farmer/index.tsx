import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { StatusPill } from "@/components/agrimate/StatusPill";
import { listings, offers, marketPrices, formatGhs } from "@/lib/agrimate-data";
import { Plus, TrendingUp, TrendingDown, Wallet, Bell } from "lucide-react";
import { useState } from "react";
import { acceptOffer } from "@/lib/agrimate-data";
import { useAuth } from "@/lib/use-auth";

export const Route = createFileRoute("/farmer/")({
  component: FarmerHome,
});

function FarmerHome() {
  const { session } = useAuth();
  const rawName = (session?.user.user_metadata?.full_name as string) || "Farmer";
  const firstName = rawName.split(" ")[0];
  const region = (session?.user.user_metadata?.region as string) || "Ashanti";
  const [myListings, setMyListings] = useState(listings.slice(0, 3));
  const [currentOffers, setCurrentOffers] = useState(offers);
  const topOffer = currentOffers[0];

  const handleAccept = async (offerId: string) => {
    const res = await acceptOffer(offerId);
    if (res.listing) {
      setMyListings((s) => s.map((l) => (l.id === res.listing!.id ? { ...l, status: "accepted" } : l)));
    }
    // remove accepted offer from list
    setCurrentOffers((s) => s.filter((o) => o.id !== offerId));
  };

  return (
    <AppShell
      role="farmer"
      title={`Akwaaba, ${firstName}`}
      subtitle={`Ejura Co-op · ${region}`}
      rightSlot={
        <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-sun" />
        </button>
      }
    >
      <div className="rounded-2xl p-5 text-primary-foreground shadow-lift" style={{ background: "var(--gradient-forest)" }}>
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-sage">
          <Wallet className="h-4 w-4" /> MoMo wallet
        </div>
        <p className="mt-2 font-display text-3xl font-bold">{formatGhs(4820)}</p>
        <p className="mt-1 text-xs text-sage/90">Last payout: {formatGhs(1280)} · Today 9:14am</p>
        <div className="mt-4 flex gap-2">
          <Link to="/farmer/listings" className="flex-1 rounded-xl bg-white/15 px-3 py-2.5 text-center text-sm font-semibold backdrop-blur transition hover:bg-white/25">
            View listings
          </Link>
          <button className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sun px-3 py-2.5 text-sm font-semibold text-warning-foreground transition hover:brightness-105">
            <Plus className="h-4 w-4" /> New listing
          </button>
        </div>
      </div>

      {topOffer && (
        <section className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-foreground">Top offer waiting</h2>
            <span className="text-[11px] font-semibold text-leaf">Action needed</span>
          </div>
          <div className="mt-2 rounded-2xl border border-sun/40 bg-sun/10 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display font-semibold text-foreground">{topOffer.buyer}</p>
                <p className="text-xs text-muted-foreground">Listing {topOffer.listingId} · {topOffer.qtyBags} bags</p>
                {topOffer.note && <p className="mt-1.5 text-xs text-warning-foreground">{topOffer.note}</p>}
              </div>
              <div className="text-right">
                <p className="font-display text-lg font-bold text-forest">{formatGhs(topOffer.pricePerBag)}</p>
                <p className="text-[11px] text-muted-foreground">per bag</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 rounded-lg border border-border bg-card py-2 text-xs font-semibold">Counter</button>
              <button onClick={() => handleAccept(topOffer.id)} className="flex-1 rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground">Accept · Pickup {topOffer.pickupBy}</button>
            </div>
          </div>
        </section>
      )}

      <section className="mt-6">
        <h2 className="font-display text-sm font-semibold text-foreground">Today's market · Ashanti</h2>
        <div className="mt-2 space-y-1.5 rounded-2xl border border-border bg-card p-2">
          {marketPrices.map((p) => {
            const up = p.delta >= 0;
            return (
              <div key={p.crop} className="flex items-center justify-between rounded-xl px-3 py-2.5">
                <span className="text-sm font-medium text-foreground">{p.crop}</span>
                <div className="flex items-center gap-3">
                  <span className="font-display text-sm font-semibold">{formatGhs(p.today)}</span>
                  <span className={`inline-flex items-center gap-0.5 text-[11px] font-semibold ${up ? "text-success" : "text-destructive"}`}>
                    {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {Math.abs(p.delta)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold text-foreground">Your listings</h2>
          <Link to="/farmer/listings" className="text-xs font-semibold text-primary">See all</Link>
        </div>
        <div className="mt-2 space-y-2">
          {myListings.map((l) => (
            <div key={l.id} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display font-semibold text-foreground">{l.crop} · Grade {l.grade}</p>
                  <p className="text-xs text-muted-foreground">{l.qtyBags} bags · posted {l.postedAgo}</p>
                </div>
                <StatusPill status={l.status} />
              </div>
              <div className="mt-3 flex items-end justify-between border-t border-border pt-3">
                <span className="text-[11px] text-muted-foreground">Ask price</span>
                <span className="font-display text-base font-semibold text-forest">{formatGhs(l.pricePerBag)}/bag</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
