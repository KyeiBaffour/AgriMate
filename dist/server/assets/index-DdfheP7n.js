import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { S as StatusPill } from "./StatusPill-zuD7ULR3.js";
import { o as offers, f as formatGhs, m as marketPrices, l as listings } from "./agrimate-data-A6hPE35_.js";
import { Wallet, Plus, TrendingUp, TrendingDown, Bell } from "lucide-react";
import "clsx";
import "tailwind-merge";
function FarmerHome() {
  const myListings = listings.slice(0, 3);
  const topOffer = offers[0];
  return /* @__PURE__ */ jsxs(AppShell, { role: "farmer", title: "Akwaaba, Akosua", subtitle: "Ejura Co-op · Ashanti", rightSlot: /* @__PURE__ */ jsxs("button", { className: "relative flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary", children: [
    /* @__PURE__ */ jsx(Bell, { className: "h-5 w-5" }),
    /* @__PURE__ */ jsx("span", { className: "absolute right-2 top-2 h-2 w-2 rounded-full bg-sun" })
  ] }), children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl p-5 text-primary-foreground shadow-lift", style: {
      background: "var(--gradient-forest)"
    }, children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-sage", children: [
        /* @__PURE__ */ jsx(Wallet, { className: "h-4 w-4" }),
        " MoMo wallet"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 font-display text-3xl font-bold", children: formatGhs(4820) }),
      /* @__PURE__ */ jsxs("p", { className: "mt-1 text-xs text-sage/90", children: [
        "Last payout: ",
        formatGhs(1280),
        " · Today 9:14am"
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ jsx(Link, { to: "/farmer/listings", className: "flex-1 rounded-xl bg-white/15 px-3 py-2.5 text-center text-sm font-semibold backdrop-blur transition hover:bg-white/25", children: "View listings" }),
        /* @__PURE__ */ jsxs("button", { className: "flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sun px-3 py-2.5 text-sm font-semibold text-warning-foreground transition hover:brightness-105", children: [
          /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
          " New listing"
        ] })
      ] })
    ] }),
    topOffer && /* @__PURE__ */ jsxs("section", { className: "mt-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-sm font-semibold text-foreground", children: "Top offer waiting" }),
        /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold text-leaf", children: "Action needed" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-2 rounded-2xl border border-sun/40 bg-sun/10 p-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-display font-semibold text-foreground", children: topOffer.buyer }),
            /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Listing ",
              topOffer.listingId,
              " · ",
              topOffer.qtyBags,
              " bags"
            ] }),
            topOffer.note && /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-xs text-warning-foreground", children: topOffer.note })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsx("p", { className: "font-display text-lg font-bold text-forest", children: formatGhs(topOffer.pricePerBag) }),
            /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground", children: "per bag" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 flex gap-2", children: [
          /* @__PURE__ */ jsx("button", { className: "flex-1 rounded-lg border border-border bg-card py-2 text-xs font-semibold", children: "Counter" }),
          /* @__PURE__ */ jsxs("button", { className: "flex-1 rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground", children: [
            "Accept · Pickup ",
            topOffer.pickupBy
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-6", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-sm font-semibold text-foreground", children: "Today's market · Ashanti" }),
      /* @__PURE__ */ jsx("div", { className: "mt-2 space-y-1.5 rounded-2xl border border-border bg-card p-2", children: marketPrices.map((p) => {
        const up = p.delta >= 0;
        return /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between rounded-xl px-3 py-2.5", children: [
          /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-foreground", children: p.crop }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("span", { className: "font-display text-sm font-semibold", children: formatGhs(p.today) }),
            /* @__PURE__ */ jsxs("span", { className: `inline-flex items-center gap-0.5 text-[11px] font-semibold ${up ? "text-success" : "text-destructive"}`, children: [
              up ? /* @__PURE__ */ jsx(TrendingUp, { className: "h-3 w-3" }) : /* @__PURE__ */ jsx(TrendingDown, { className: "h-3 w-3" }),
              Math.abs(p.delta),
              "%"
            ] })
          ] })
        ] }, p.crop);
      }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-sm font-semibold text-foreground", children: "Your listings" }),
        /* @__PURE__ */ jsx(Link, { to: "/farmer/listings", className: "text-xs font-semibold text-primary", children: "See all" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-2 space-y-2", children: myListings.map((l) => /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-border bg-card p-4 shadow-soft", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("p", { className: "font-display font-semibold text-foreground", children: [
              l.crop,
              " · Grade ",
              l.grade
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
              l.qtyBags,
              " bags · posted ",
              l.postedAgo
            ] })
          ] }),
          /* @__PURE__ */ jsx(StatusPill, { status: l.status })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-end justify-between border-t border-border pt-3", children: [
          /* @__PURE__ */ jsx("span", { className: "text-[11px] text-muted-foreground", children: "Ask price" }),
          /* @__PURE__ */ jsxs("span", { className: "font-display text-base font-semibold text-forest", children: [
            formatGhs(l.pricePerBag),
            "/bag"
          ] })
        ] })
      ] }, l.id)) })
    ] })
  ] });
}
export {
  FarmerHome as component
};
