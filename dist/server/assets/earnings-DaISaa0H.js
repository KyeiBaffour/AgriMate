import { jsxs, jsx } from "react/jsx-runtime";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { f as formatGhs } from "./agrimate-data-A6hPE35_.js";
import "@tanstack/react-router";
import "lucide-react";
const weeks = [{
  label: "Mon",
  v: 180
}, {
  label: "Tue",
  v: 0
}, {
  label: "Wed",
  v: 240
}, {
  label: "Thu",
  v: 320
}, {
  label: "Fri",
  v: 180
}, {
  label: "Sat",
  v: 720
}, {
  label: "Sun",
  v: 0
}];
function TransporterEarnings() {
  const max = Math.max(...weeks.map((w) => w.v));
  const total = weeks.reduce((s, w) => s + w.v, 0);
  return /* @__PURE__ */ jsxs(AppShell, { role: "transporter", title: "Earnings", subtitle: "This week", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl p-5 text-primary-foreground", style: {
      background: "var(--gradient-forest)"
    }, children: [
      /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold uppercase tracking-widest text-sage", children: "Week total" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 font-display text-4xl font-bold", children: formatGhs(total) }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-sage", children: "5 deliveries · 612 km" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-2xl border border-border bg-card p-4", children: [
      /* @__PURE__ */ jsx("p", { className: "font-display text-sm font-semibold", children: "Daily breakdown" }),
      /* @__PURE__ */ jsx("div", { className: "mt-4 flex h-32 items-end gap-2", children: weeks.map((w) => /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col items-center gap-1.5", children: [
        /* @__PURE__ */ jsx("div", { className: "w-full rounded-t-md bg-leaf transition-all", style: {
          height: `${max ? w.v / max * 100 : 0}%`
        } }),
        /* @__PURE__ */ jsx("span", { className: "text-[10px] font-semibold text-muted-foreground", children: w.label })
      ] }, w.label)) })
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "mt-6 font-display text-sm font-semibold", children: "Tips" }),
    /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Grade A deliveries on time earn a +10% quality bonus. Maintain a 4.5★ rating to unlock long-haul jobs to Tema Port." })
  ] });
}
export {
  TransporterEarnings as component
};
