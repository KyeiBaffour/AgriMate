import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/agrimate/AppShell";
import { formatGhs } from "@/lib/agrimate-data";
import { ArrowDownToLine, ArrowUpRight, Shield } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/use-auth";

export const Route = createFileRoute("/farmer/wallet")({
  component: FarmerWallet,
});

const INITIAL_TXNS = [
  { id: 1, label: "Payout · Premium Mills", amt: +1280, when: "Today · 9:14am", kind: "in" },
  { id: 2, label: "Quality bonus · Grade A", amt: +90, when: "Today · 9:14am", kind: "in" },
  { id: 3, label: "Escrow held · L-2035", amt: -2400, when: "Mon · 4:02pm", kind: "out" },
  { id: 4, label: "Payout · Ashanti Aggregators", amt: +860, when: "Sun · 11:30am", kind: "in" },
];

function FarmerWallet() {
  const { session } = useAuth();
  const defaultPhone = (session?.user.user_metadata?.phone as string) ?? "024•••7821";
  const [balance, setBalance] = useState<number>(4820);
  const [txns, setTxns] = useState(INITIAL_TXNS);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [form, setForm] = useState({ amount: "", phone: defaultPhone });

  const update = (k: string, v: any) => setForm((s) => ({ ...s, [k]: v }));

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    const amt = Number(form.amount);
    if (Number.isNaN(amt) || amt <= 0) return setErr("Enter a valid amount");
    if (amt > balance) return setErr("Insufficient balance");
    setLoading(true);
    try {
      // Simulate API call to payout gateway
      await new Promise((r) => setTimeout(r, 900));
      setBalance((b) => b - amt);
      const id = Date.now();
      setTxns((s) => [{ id, label: `Withdraw · MoMo ${form.phone}`, amt: -amt, when: "Now", kind: "out" }, ...s]);
      setShowWithdraw(false);
    } catch (e) {
      setErr("Withdrawal failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell role="farmer" title="Wallet" subtitle={`MTN MoMo · ${String(defaultPhone).slice(0, 3)} ••• ${String(defaultPhone).slice(-4)}`}>
      <div className="rounded-2xl p-5 text-primary-foreground" style={{ background: "var(--gradient-forest)" }}>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-sage">Available balance</p>
        <p className="mt-1 font-display text-4xl font-bold">{formatGhs(balance)}</p>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-sage">
          <Shield className="h-3.5 w-3.5" /> Escrow protected
        </p>
        {!showWithdraw && (
          <button onClick={() => setShowWithdraw(true)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-sun py-2.5 text-sm font-semibold text-warning-foreground">
            <ArrowDownToLine className="h-4 w-4" /> Withdraw to MoMo
          </button>
        )}

        {showWithdraw && (
          <form onSubmit={handleWithdraw} className="mt-4 space-y-3 rounded-xl bg-card p-4">
            <div className="text-sm text-muted-foreground">Enter amount to withdraw</div>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" value={form.amount} onChange={(e) => update("amount", Number(e.target.value))} className="rounded-xl border border-border px-3 py-2" />
              <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className="rounded-xl border border-border px-3 py-2" />
            </div>
            {err && <p className="text-xs text-destructive">{err}</p>}
            <div className="flex gap-2">
              <button disabled={loading} className="flex-1 rounded-xl bg-sun px-4 py-2 text-sm font-semibold text-warning-foreground">{loading ? "Withdrawing…" : "Confirm"}</button>
              <button type="button" onClick={() => setShowWithdraw(false)} className="flex-1 rounded-xl border border-border px-4 py-2 text-sm">Cancel</button>
            </div>
          </form>
        )}
      </div>

      <h2 className="mt-6 font-display text-sm font-semibold">Recent activity</h2>
      <ul className="mt-2 divide-y divide-border rounded-2xl border border-border bg-card">
        {txns.map((t) => (
          <li key={t.id} className="flex items-center gap-3 px-4 py-3">
            <span className={`flex h-9 w-9 items-center justify-center rounded-full ${t.kind === "in" ? "bg-success/15 text-success" : "bg-sun/20 text-warning-foreground"}`}>
              <ArrowUpRight className={`h-4 w-4 ${t.kind === "in" ? "rotate-180" : ""}`} />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{t.label}</p>
              <p className="text-[11px] text-muted-foreground">{t.when}</p>
            </div>
            <span className={`font-display text-sm font-semibold ${t.amt >= 0 ? "text-success" : "text-foreground"}`}>
              {t.amt >= 0 ? "+" : "−"}{formatGhs(Math.abs(t.amt))}
            </span>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
