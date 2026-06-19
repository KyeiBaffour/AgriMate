import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { S as StatusPill } from "./StatusPill-zuD7ULR3.js";
import { j as jobs, f as formatGhs } from "./agrimate-data-A6hPE35_.js";
import { MapPin, Navigation } from "lucide-react";
import "clsx";
import "tailwind-merge";
function TransporterJobs() {
  return /* @__PURE__ */ jsxs(AppShell, { role: "transporter", title: "Jobs nearby", subtitle: "Kumasi · Online", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-leaf/15 p-3 text-xs font-semibold text-forest", children: [
      "🟢 You are live · ",
      jobs.filter((j) => j.status === "available").length,
      " jobs in 25km"
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-4 space-y-3", children: jobs.map((j) => /* @__PURE__ */ jsxs(Link, { to: "/transporter/scan", className: "block rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { className: "text-[11px] font-semibold uppercase tracking-widest text-leaf", children: [
            "Job ",
            j.id
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "mt-1 flex items-center gap-1.5 font-display font-semibold text-foreground", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4 text-leaf" }),
            " ",
            j.from
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx(Navigation, { className: "h-3.5 w-3.5" }),
            " ",
            j.to
          ] })
        ] }),
        /* @__PURE__ */ jsx(StatusPill, { status: j.status })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-end justify-between border-t border-border pt-3", children: [
        /* @__PURE__ */ jsxs("span", { className: "text-xs text-muted-foreground", children: [
          j.distanceKm,
          " km"
        ] }),
        /* @__PURE__ */ jsx("span", { className: "font-display text-base font-semibold text-forest", children: formatGhs(j.payout) })
      ] })
    ] }, j.id)) })
  ] });
}
export {
  TransporterJobs as component
};
