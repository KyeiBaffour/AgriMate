import { jsxs, jsx } from "react/jsx-runtime";
import { R as Route, s as supabase, e as ensureAuthReady, r as roleHome, g as getAuth } from "./router-FtjrqLzV.js";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Sprout, Loader2 } from "lucide-react";
import "@tanstack/react-query";
import "@supabase/supabase-js";
const credSchema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(6, "At least 6 characters").max(72)
});
function LoginPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const parsed = credSchema.safeParse({
      email,
      password
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    const {
      error: error2
    } = await supabase.auth.signInWithPassword(parsed.data);
    if (error2) {
      setLoading(false);
      setError(error2.message);
      return;
    }
    await ensureAuthReady();
    const auth = getAuth();
    navigate({
      to: search.redirect ?? roleHome(auth.roles[0]),
      replace: true
    });
  };
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto flex min-h-screen max-w-md flex-col bg-background px-6 pb-10 pt-12", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "inline-flex items-center gap-2 text-sm font-semibold text-primary", children: [
      /* @__PURE__ */ jsx(Sprout, { className: "h-5 w-5" }),
      " AgriMate Ghana"
    ] }),
    /* @__PURE__ */ jsx("h1", { className: "mt-8 font-display text-3xl font-bold", children: "Welcome back" }),
    /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Sign in to your account." }),
    /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "mt-8 space-y-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold text-foreground", children: "Email" }),
        /* @__PURE__ */ jsx("input", { type: "email", autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), className: "mt-1 w-full rounded-xl border border-border bg-card px-3 py-3 text-sm outline-none focus:border-primary", placeholder: "you@farm.gh" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold text-foreground", children: "Password" }),
        /* @__PURE__ */ jsx("input", { type: "password", autoComplete: "current-password", value: password, onChange: (e) => setPassword(e.target.value), className: "mt-1 w-full rounded-xl border border-border bg-card px-3 py-3 text-sm outline-none focus:border-primary", placeholder: "••••••••" })
      ] }),
      error && /* @__PURE__ */ jsx("p", { className: "rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive", children: error }),
      /* @__PURE__ */ jsxs("button", { disabled: loading, className: "flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60", children: [
        loading && /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
        " Sign in"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("p", { className: "mt-6 text-center text-sm text-muted-foreground", children: [
      "New to AgriMate?",
      " ",
      /* @__PURE__ */ jsx(Link, { to: "/signup", className: "font-semibold text-primary", children: "Create an account" })
    ] })
  ] });
}
export {
  LoginPage as component
};
