import { jsxs, jsx } from "react/jsx-runtime";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { o as offers, l as listings, f as formatGhs } from "./agrimate-data-A6hPE35_.js";
import { Shield } from "lucide-react";
import "@tanstack/react-router";
function BuyerOffers() {
  return /* @__PURE__ */ jsxs(AppShell, { role: "buyer", title: "My offers", subtitle: "Pending farmer response", children: [
    /* @__PURE__ */ jsx("div", { className: "space-y-3", children: offers.map((o) => {
      const listing = listings.find((l) => l.id === o.listingId);
      return /* @__PURE__ */ jsxs("article", { className: "rounded-2xl border border-border bg-card p-4 shadow-soft", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("p", { className: "text-[11px] font-semibold uppercase tracking-widest text-leaf", children: [
              "Offer ",
              o.id
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "mt-1 font-display font-semibold text-foreground", children: [
              listing?.crop,
              " · Grade ",
              listing?.grade
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
              listing?.farmer,
              " · ",
              listing?.location
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsx("p", { className: "font-display text-lg font-bold text-forest", children: formatGhs(o.pricePerBag) }),
            /* @__PURE__ */ jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
              "× ",
              o.qtyBags,
              " bags"
            ] })
          ] })
        ] }),
        o.note && /* @__PURE__ */ jsx("p", { className: "mt-3 rounded-lg bg-sun/10 px-3 py-2 text-xs text-warning-foreground", children: o.note }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center justify-between border-t border-border pt-3 text-xs", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 text-leaf", children: [
            /* @__PURE__ */ jsx(Shield, { className: "h-3.5 w-3.5" }),
            " Escrow funded"
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground", children: [
            "Pickup ",
            o.pickupBy
          ] })
        ] })
      ] }, o.id);
    }) }),
    /* @__PURE__ */ jsx("button", { className: "mt-6 w-full rounded-xl border-2 border-dashed border-border py-4 text-sm font-semibold text-muted-foreground", children: "+ Create new offer" })
  ] });
}
export {
  BuyerOffers as component
};
