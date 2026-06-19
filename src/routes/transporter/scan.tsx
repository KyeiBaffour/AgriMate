import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { ScanLine, Check } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/transporter/scan")({
  component: TransporterScan,
});

function TransporterScan() {
  const [scanned, setScanned] = useState(false);

  return (
    <AppShell role="transporter" title="Proof of pickup" subtitle="Scan farmer QR to confirm">
      <div className="relative mx-auto flex aspect-square w-full max-w-xs items-center justify-center overflow-hidden rounded-3xl bg-forest text-primary-foreground">
        <div className="absolute inset-6 rounded-2xl border-2 border-dashed border-sage/60" />
        {scanned ? (
          <div className="z-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success">
              <Check className="h-9 w-9 text-success-foreground" strokeWidth={3} />
            </div>
            <p className="mt-3 font-display text-lg font-bold">Pickup verified</p>
            <p className="text-xs text-sage">QR-AGM-551 · 48 bags</p>
          </div>
        ) : (
          <>
            <ScanLine className="h-20 w-20 text-sage animate-pulse" />
            <div className="absolute inset-x-10 top-1/2 h-0.5 bg-sun shadow-[0_0_12px_var(--sun)]" />
          </>
        )}
      </div>

      <button
        onClick={() => setScanned((s) => !s)}
        className="mt-6 w-full rounded-xl bg-primary py-3.5 font-display text-sm font-semibold text-primary-foreground"
      >
        {scanned ? "Confirm & release escrow" : "Simulate scan"}
      </button>

      <div className="mt-5 rounded-2xl border border-border bg-card p-4 text-xs text-muted-foreground">
        <p className="font-display text-sm font-semibold text-foreground">How it works</p>
        <ol className="mt-2 space-y-1.5">
          <li>1. Farmer shows their listing QR at pickup.</li>
          <li>2. Scan to log handoff, weight, and bags.</li>
          <li>3. Buyer rescans at delivery to trigger MoMo payout.</li>
        </ol>
      </div>
    </AppShell>
  );
}
