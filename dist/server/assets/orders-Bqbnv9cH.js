import { jsx, jsxs } from "react/jsx-runtime";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { S as StatusPill } from "./StatusPill-zuD7ULR3.js";
import { l as listings, f as formatGhs } from "./agrimate-data-A6hPE35_.js";
import { MapPin, Truck } from "lucide-react";
import "@tanstack/react-router";
import "clsx";
import "tailwind-merge";
function BuyerOrders() {
  const orders = listings.filter((l) => ["accepted", "in_transit", "delivered"].includes(l.status));
  return /* @__PURE__ */ jsx(AppShell, { role: "buyer", title: "Orders", subtitle: `${orders.length} active`, children: /* @__PURE__ */ jsx("div", { className: "space-y-3", children: orders.map((l) => /* @__PURE__ */ jsxs("article", { className: "rounded-2xl border border-border bg-card p-4 shadow-soft", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("p", { className: "font-display font-semibold text-foreground", children: [
          "Order ",
          l.id
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
          l.farmer,
          " · ",
          l.qtyBags,
          " bags Grade ",
          l.grade
        ] })
      ] }),
      /* @__PURE__ */ jsx(StatusPill, { status: l.status })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center gap-2 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsx(MapPin, { className: "h-3.5 w-3.5" }),
      " ",
      l.location,
      /* @__PURE__ */ jsx("span", { children: "·" }),
      /* @__PURE__ */ jsx(Truck, { className: "h-3.5 w-3.5" }),
      " Transporter assigned"
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-end justify-between border-t border-border pt-3", children: [
      /* @__PURE__ */ jsx("span", { className: "text-[11px] text-muted-foreground", children: "Order value" }),
      /* @__PURE__ */ jsx("span", { className: "font-display text-base font-semibold text-forest", children: formatGhs(l.pricePerBag * l.qtyBags) })
    ] })
  ] }, l.id)) }) });
}
export {
  BuyerOrders as component
};
