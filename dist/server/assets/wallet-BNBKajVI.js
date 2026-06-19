import { jsxs, jsx } from "react/jsx-runtime";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { f as formatGhs } from "./agrimate-data-A6hPE35_.js";
import { Shield, ArrowDownToLine, ArrowUpRight } from "lucide-react";
import "@tanstack/react-router";
const txns = [{
  id: 1,
  label: "Payout · Premium Mills",
  amt: 1280,
  when: "Today · 9:14am",
  kind: "in"
}, {
  id: 2,
  label: "Quality bonus · Grade A",
  amt: 90,
  when: "Today · 9:14am",
  kind: "in"
}, {
  id: 3,
  label: "Escrow held · L-2035",
  amt: -2400,
  when: "Mon · 4:02pm",
  kind: "out"
}, {
  id: 4,
  label: "Payout · Ashanti Aggregators",
  amt: 860,
  when: "Sun · 11:30am",
  kind: "in"
}];
function FarmerWallet() {
  return /* @__PURE__ */ jsxs(AppShell, { role: "farmer", title: "Wallet", subtitle: "MTN MoMo · 024 ••• 7821", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl p-5 text-primary-foreground", style: {
      background: "var(--gradient-forest)"
    }, children: [
      /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold uppercase tracking-widest text-sage", children: "Available balance" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 font-display text-4xl font-bold", children: formatGhs(4820) }),
      /* @__PURE__ */ jsxs("p", { className: "mt-1 inline-flex items-center gap-1 text-xs text-sage", children: [
        /* @__PURE__ */ jsx(Shield, { className: "h-3.5 w-3.5" }),
        " Escrow protected"
      ] }),
      /* @__PURE__ */ jsxs("button", { className: "mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-sun py-2.5 text-sm font-semibold text-warning-foreground", children: [
        /* @__PURE__ */ jsx(ArrowDownToLine, { className: "h-4 w-4" }),
        " Withdraw to MoMo"
      ] })
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "mt-6 font-display text-sm font-semibold", children: "Recent activity" }),
    /* @__PURE__ */ jsx("ul", { className: "mt-2 divide-y divide-border rounded-2xl border border-border bg-card", children: txns.map((t) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 px-4 py-3", children: [
      /* @__PURE__ */ jsx("span", { className: `flex h-9 w-9 items-center justify-center rounded-full ${t.kind === "in" ? "bg-success/15 text-success" : "bg-sun/20 text-warning-foreground"}`, children: /* @__PURE__ */ jsx(ArrowUpRight, { className: `h-4 w-4 ${t.kind === "in" ? "rotate-180" : ""}` }) }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-medium text-foreground", children: t.label }),
        /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground", children: t.when })
      ] }),
      /* @__PURE__ */ jsxs("span", { className: `font-display text-sm font-semibold ${t.amt >= 0 ? "text-success" : "text-foreground"}`, children: [
        t.amt >= 0 ? "+" : "−",
        formatGhs(Math.abs(t.amt))
      ] })
    ] }, t.id)) })
  ] });
}
export {
  FarmerWallet as component
};
