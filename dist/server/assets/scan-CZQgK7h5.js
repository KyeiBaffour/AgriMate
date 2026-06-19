import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { Check, ScanLine } from "lucide-react";
import { useState } from "react";
import "@tanstack/react-router";
function TransporterScan() {
  const [scanned, setScanned] = useState(false);
  return /* @__PURE__ */ jsxs(AppShell, { role: "transporter", title: "Proof of pickup", subtitle: "Scan farmer QR to confirm", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto flex aspect-square w-full max-w-xs items-center justify-center overflow-hidden rounded-3xl bg-forest text-primary-foreground", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-6 rounded-2xl border-2 border-dashed border-sage/60" }),
      scanned ? /* @__PURE__ */ jsxs("div", { className: "z-10 text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success", children: /* @__PURE__ */ jsx(Check, { className: "h-9 w-9 text-success-foreground", strokeWidth: 3 }) }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 font-display text-lg font-bold", children: "Pickup verified" }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-sage", children: "QR-AGM-551 · 48 bags" })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(ScanLine, { className: "h-20 w-20 text-sage animate-pulse" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-x-10 top-1/2 h-0.5 bg-sun shadow-[0_0_12px_var(--sun)]" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("button", { onClick: () => setScanned((s) => !s), className: "mt-6 w-full rounded-xl bg-primary py-3.5 font-display text-sm font-semibold text-primary-foreground", children: scanned ? "Confirm & release escrow" : "Simulate scan" }),
    /* @__PURE__ */ jsxs("div", { className: "mt-5 rounded-2xl border border-border bg-card p-4 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsx("p", { className: "font-display text-sm font-semibold text-foreground", children: "How it works" }),
      /* @__PURE__ */ jsxs("ol", { className: "mt-2 space-y-1.5", children: [
        /* @__PURE__ */ jsx("li", { children: "1. Farmer shows their listing QR at pickup." }),
        /* @__PURE__ */ jsx("li", { children: "2. Scan to log handoff, weight, and bags." }),
        /* @__PURE__ */ jsx("li", { children: "3. Buyer rescans at delivery to trigger MoMo payout." })
      ] })
    ] })
  ] });
}
export {
  TransporterScan as component
};
