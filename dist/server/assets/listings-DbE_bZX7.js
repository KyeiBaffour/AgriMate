import { jsxs, jsx } from "react/jsx-runtime";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { S as StatusPill } from "./StatusPill-zuD7ULR3.js";
import { l as listings, f as formatGhs } from "./agrimate-data-A6hPE35_.js";
import { Plus } from "lucide-react";
import "@tanstack/react-router";
import "clsx";
import "tailwind-merge";
function FarmerListings() {
  return /* @__PURE__ */ jsxs(AppShell, { role: "farmer", title: "My listings", subtitle: `${listings.length} active`, children: [
    /* @__PURE__ */ jsxs("button", { className: "flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-soft", children: [
      /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
      " Post new harvest"
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-5 space-y-3", children: listings.map((l) => /* @__PURE__ */ jsxs("article", { className: "rounded-2xl border border-border bg-card p-4 shadow-soft", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { className: "font-display font-semibold text-foreground", children: [
            l.crop,
            " · Grade ",
            l.grade
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "mt-0.5 text-xs text-muted-foreground", children: [
            l.id,
            " · ",
            l.location
          ] })
        ] }),
        /* @__PURE__ */ jsx(StatusPill, { status: l.status })
      ] }),
      /* @__PURE__ */ jsxs("dl", { className: "mt-3 grid grid-cols-3 gap-2 rounded-xl bg-secondary/60 p-3 text-center", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("dt", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: "Bags" }),
          /* @__PURE__ */ jsx("dd", { className: "font-display text-sm font-semibold", children: l.qtyBags })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-x border-border", children: [
          /* @__PURE__ */ jsx("dt", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: "Price/bag" }),
          /* @__PURE__ */ jsx("dd", { className: "font-display text-sm font-semibold text-forest", children: formatGhs(l.pricePerBag) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("dt", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: "Posted" }),
          /* @__PURE__ */ jsx("dd", { className: "font-display text-sm font-semibold", children: l.postedAgo })
        ] })
      ] })
    ] }, l.id)) })
  ] });
}
export {
  FarmerListings as component
};
