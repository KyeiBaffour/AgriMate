import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate } from "@tanstack/react-router";
import { A as AppShell } from "./AppShell-CXDMBlIj.js";
import { Star, MapPin, Phone, Shield, Settings, LogOut } from "lucide-react";
import { u as useAuth } from "./use-auth-ByDkg2pt.js";
import { a as signOut } from "./router-FtjrqLzV.js";
import "react";
import "@tanstack/react-query";
import "@supabase/supabase-js";
import "zod";
function FarmerProfile() {
  const {
    session
  } = useAuth();
  const navigate = useNavigate();
  const email = session?.user.email ?? "";
  const name = session?.user.user_metadata?.full_name || "Farmer";
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
  const region = session?.user.user_metadata?.region || "Ashanti";
  const phone = session?.user.user_metadata?.phone || "Not set";
  const handleSignOut = async () => {
    await signOut();
    navigate({
      to: "/",
      replace: true
    });
  };
  return /* @__PURE__ */ jsxs(AppShell, { role: "farmer", title: "Profile", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary font-display text-2xl font-bold text-primary", children: initials }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx("p", { className: "font-display text-lg font-semibold", children: name }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: email }),
        /* @__PURE__ */ jsxs("div", { className: "mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-leaf", children: [
          /* @__PURE__ */ jsx(Star, { className: "h-3 w-3 fill-current" }),
          " 4.8 rating · 22 deals"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("ul", { className: "mt-5 divide-y divide-border rounded-2xl border border-border bg-card", children: [
      /* @__PURE__ */ jsx(Row, { icon: MapPin, label: region }),
      /* @__PURE__ */ jsx(Row, { icon: Phone, label: phone }),
      /* @__PURE__ */ jsx(Row, { icon: Shield, label: "ID verified · MoMo linked" }),
      /* @__PURE__ */ jsx(Row, { icon: Settings, label: "Settings & language" }),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", { onClick: handleSignOut, className: "flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm text-destructive", children: [
        /* @__PURE__ */ jsx(LogOut, { className: "h-4 w-4 opacity-70" }),
        " Sign out"
      ] }) })
    ] })
  ] });
}
function Row({
  icon: Icon,
  label
}) {
  return /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 px-4 py-3.5 text-sm text-foreground", children: [
    /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4 opacity-70" }),
    " ",
    label
  ] });
}
export {
  FarmerProfile as component
};
