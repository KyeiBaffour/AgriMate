import { jsxs, jsx } from "react/jsx-runtime";
import { useLocation, Link } from "@tanstack/react-router";
import { Home, ScanLine, Bell, User, Package } from "lucide-react";
const navByRole = {
  farmer: [
    { to: "/farmer", label: "Home", icon: Home },
    { to: "/farmer/listings", label: "Listings", icon: Package },
    { to: "/farmer/wallet", label: "Wallet", icon: Bell },
    { to: "/farmer/profile", label: "Me", icon: User }
  ],
  buyer: [
    { to: "/buyer", label: "Market", icon: Home },
    { to: "/buyer/offers", label: "Offers", icon: Package },
    { to: "/buyer/orders", label: "Orders", icon: Bell },
    { to: "/buyer/profile", label: "Me", icon: User }
  ],
  transporter: [
    { to: "/transporter", label: "Jobs", icon: Home },
    { to: "/transporter/scan", label: "Scan", icon: ScanLine },
    { to: "/transporter/earnings", label: "Earnings", icon: Bell },
    { to: "/transporter/profile", label: "Me", icon: User }
  ]
};
function AppShell({ role, title, subtitle, children, rightSlot }) {
  const { pathname } = useLocation();
  const nav = navByRole[role];
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto flex min-h-screen max-w-md flex-col bg-background pb-24", children: [
    /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-30 border-b border-border bg-background/80 px-5 pt-6 pb-4 backdrop-blur-lg", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("p", { className: "text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf", children: [
          "AgriMate · ",
          role
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "mt-1 text-2xl font-bold text-foreground", children: title }),
        subtitle && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: subtitle })
      ] }),
      rightSlot
    ] }) }),
    /* @__PURE__ */ jsx("main", { className: "flex-1 px-5 py-5", children }),
    /* @__PURE__ */ jsx("nav", { className: "fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md border-t border-border bg-card/95 backdrop-blur-lg", children: /* @__PURE__ */ jsx("ul", { className: "grid grid-cols-4", children: nav.map((item) => {
      const active = pathname === item.to;
      const Icon = item.icon;
      return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
        Link,
        {
          to: item.to,
          className: `flex flex-col items-center gap-1 px-1 py-3 text-[11px] font-semibold transition-colors ${active ? "text-primary" : "text-muted-foreground"}`,
          children: [
            /* @__PURE__ */ jsx(Icon, { className: `h-5 w-5 ${active ? "stroke-[2.5]" : ""}` }),
            item.label
          ]
        }
      ) }, item.to);
    }) }) })
  ] });
}
export {
  AppShell as A
};
