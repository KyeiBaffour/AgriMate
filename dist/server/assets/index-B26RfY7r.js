import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Sprout, ShoppingBasket, Truck, ArrowRight, CheckCircle2 } from "lucide-react";
const roles = [{
  to: "/farmer",
  icon: Sprout,
  title: "I'm a Farmer",
  desc: "List crops, accept the best offer, get paid instantly."
}, {
  to: "/buyer",
  icon: ShoppingBasket,
  title: "I'm a Buyer",
  desc: "Source consistent volumes with graded quality and escrow."
}, {
  to: "/transporter",
  icon: Truck,
  title: "I'm a Transporter",
  desc: "Pick up jobs, scan QR at handoff, earn per delivery."
}];
function Landing() {
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto min-h-screen max-w-md bg-background", children: [
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden px-6 pt-16 pb-12 text-primary-foreground", style: {
      background: "var(--gradient-forest)"
    }, children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -right-16 -top-16 h-64 w-64 rounded-full bg-leaf/30 blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute -bottom-24 -left-12 h-56 w-56 rounded-full bg-sun/20 blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]", children: [
          /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-sun" }),
          " Ashanti pilot · Maize"
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "mt-5 text-4xl font-extrabold leading-[1.05]", children: [
          "Fair pricing.",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-sage", children: "Instant pay." }),
          /* @__PURE__ */ jsx("br", {}),
          "Reliable pickup."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm leading-relaxed text-sage/90", children: "AgriMate Ghana connects smallholder farmers, buyers, and transporters with transparent prices, MoMo escrow, and QR-verified delivery." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6 flex gap-2", children: [
          /* @__PURE__ */ jsx(Link, { to: "/signup", className: "flex-1 rounded-xl bg-sun py-3 text-center text-sm font-semibold text-warning-foreground", children: "Create account" }),
          /* @__PURE__ */ jsx(Link, { to: "/login", className: "flex-1 rounded-xl border border-white/30 bg-white/10 py-3 text-center text-sm font-semibold text-primary-foreground backdrop-blur", children: "Sign in" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "px-6 py-8", children: [
      /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf", children: "Built for three roles" }),
      /* @__PURE__ */ jsx("div", { className: "mt-4 space-y-3", children: roles.map(({
        to,
        icon: Icon,
        title,
        desc
      }) => /* @__PURE__ */ jsxs(Link, { to, className: "group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary", children: /* @__PURE__ */ jsx(Icon, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsxs("span", { className: "flex-1", children: [
          /* @__PURE__ */ jsx("span", { className: "block font-display text-base font-semibold text-foreground", children: title }),
          /* @__PURE__ */ jsx("span", { className: "block text-xs text-muted-foreground", children: desc })
        ] }),
        /* @__PURE__ */ jsx(ArrowRight, { className: "h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" })
      ] }, to)) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mx-6 mb-10 rounded-2xl bg-secondary p-5", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-sm font-semibold text-forest", children: "Why AgriMate" }),
      /* @__PURE__ */ jsx("ul", { className: "mt-3 space-y-2.5 text-sm", children: ["Verified buyer offers with transparent grades", "Instant MoMo payouts the moment delivery is confirmed", "QR-based proof of pickup and delivery", "Quality-linked bonuses for Grade A produce"].map((item) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2 text-foreground/80", children: [
        /* @__PURE__ */ jsx(CheckCircle2, { className: "mt-0.5 h-4 w-4 shrink-0 text-leaf" }),
        /* @__PURE__ */ jsx("span", { children: item })
      ] }, item)) })
    ] }),
    /* @__PURE__ */ jsx("footer", { className: "px-6 pb-10 text-center text-[11px] text-muted-foreground", children: "AgriMate Ghana · Empowering rural agriculture" })
  ] });
}
export {
  Landing as component
};
