import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { StatusPill } from "@/components/agrimate/StatusPill";
import { listings as initialListings, addListing, formatGhs } from "@/lib/agrimate-data";
import { Plus } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/farmer/listings")({
  component: FarmerListings,
});

function FarmerListings() {
  const [listings, setListings] = useState(initialListings);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ crop: "Maize", grade: "A", qtyBags: 10, pricePerBag: 300, location: "Ashanti" } as any);
  const [loading, setLoading] = useState(false);

  const update = (k: string, v: any) => setForm((s: any) => ({ ...s, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const newListing = await addListing({
        crop: form.crop,
        grade: form.grade,
        qtyBags: Number(form.qtyBags),
        pricePerBag: Number(form.pricePerBag),
        location: form.location,
      });
      setListings((s) => [newListing, ...s]);
      setShowForm(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell role="farmer" title="My listings" subtitle={`${listings.length} active`}>
      <button onClick={() => setShowForm((v) => !v)} className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-soft">
        <Plus className="h-4 w-4" /> {showForm ? "Cancel" : "Post new harvest"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3 rounded-xl border border-border bg-card p-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col text-xs">
              Crop
              <input value={form.crop} onChange={(e) => update("crop", e.target.value)} className="mt-1 rounded-xl border border-border px-3 py-2" />
            </label>
            <label className="flex flex-col text-xs">
              Grade
              <select value={form.grade} onChange={(e) => update("grade", e.target.value)} className="mt-1 rounded-xl border border-border px-3 py-2">
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
            </label>
            <label className="flex flex-col text-xs">
              Bags
              <input type="number" value={form.qtyBags} onChange={(e) => update("qtyBags", e.target.value)} className="mt-1 rounded-xl border border-border px-3 py-2" />
            </label>
            <label className="flex flex-col text-xs">
              Price/bag
              <input type="number" value={form.pricePerBag} onChange={(e) => update("pricePerBag", e.target.value)} className="mt-1 rounded-xl border border-border px-3 py-2" />
            </label>
          </div>
          <label className="flex flex-col text-xs">
            Location
            <input value={form.location} onChange={(e) => update("location", e.target.value)} className="mt-1 rounded-xl border border-border px-3 py-2" />
          </label>
          <div className="flex items-center gap-2">
            <button disabled={loading} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">{loading ? "Posting…" : "Post"}</button>
            <button type="button" onClick={() => setShowForm(false)} className="text-sm text-muted-foreground">Cancel</button>
          </div>
        </form>
      )}

      <div className="mt-5 space-y-3">
        {listings.map((l) => (
          <article key={l.id} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display font-semibold text-foreground">{l.crop} · Grade {l.grade}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{l.id} · {l.location}</p>
              </div>
              <StatusPill status={l.status} />
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-secondary/60 p-3 text-center">
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Bags</dt>
                <dd className="font-display text-sm font-semibold">{l.qtyBags}</dd>
              </div>
              <div className="border-x border-border">
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Price/bag</dt>
                <dd className="font-display text-sm font-semibold text-forest">{formatGhs(l.pricePerBag)}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Posted</dt>
                <dd className="font-display text-sm font-semibold">{l.postedAgo}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
