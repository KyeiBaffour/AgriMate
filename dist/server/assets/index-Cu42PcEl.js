import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { S as StatusPill } from "./StatusPill-zuD7ULR3.js";
import { l as listings, f as formatGhs } from "./agrimate-data-A6hPE35_.js";
import { Search, SlidersHorizontal } from "lucide-react";
import "clsx";
import "tailwind-merge";
function BuyerMarket() {
  return /* @__PURE__ */ jsxs(AppShell, { role: "buyer", title: "Market", subtitle: "Premium Mills Ltd. · Buyer", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxs("label", { className: "flex flex-1 items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5", children: [
        /* @__PURE__ */ jsx(Search, { className: "h-4 w-4 text-muted-foreground" }),
        /* @__PURE__ */ jsx("input", { placeholder: "Search crop, grade, region…", className: "w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" })
      ] }),
      /* @__PURE__ */ jsx("button", { className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground", children: /* @__PURE__ */ jsx(SlidersHorizontal, { className: "h-4 w-4" }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-4 flex gap-2 overflow-x-auto pb-1", children: ["All Ashanti", "Maize · A", "Maize · B", "Pickup ≤2d", "≥40 bags"].map((c, i) => /* @__PURE__ */ jsx("button", { className: `whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition ${i === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"}`, children: c }, c)) }),
    /* @__PURE__ */ jsx("div", { className: "mt-5 space-y-3", children: listings.map((l) => /* @__PURE__ */ jsxs(Link, { to: "/buyer/offers", className: "block rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { className: "font-display font-semibold text-foreground", children: [
            l.crop,
            " · Grade ",
            l.grade
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
            l.farmer,
            " · ",
            l.location
          ] })
        ] }),
        /* @__PURE__ */ jsx(StatusPill, { status: l.status })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-end justify-between border-t border-border pt-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground", children: "Volume" }),
          /* @__PURE__ */ jsxs("p", { className: "font-display text-sm font-semibold", children: [
            l.qtyBags,
            " bags"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground", children: "Ask" }),
          /* @__PURE__ */ jsxs("p", { className: "font-display text-base font-semibold text-forest", children: [
            formatGhs(l.pricePerBag),
            "/bag"
          ] })
        ] })
      ] })
    ] }, l.id)) })
  ] });
}
export {
  BuyerMarket as component
};
