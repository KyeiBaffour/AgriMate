import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { s as supabase, e as ensureAuthReady } from "./router-FtjrqLzV.js";
import { Sprout, ShoppingBasket, Truck, Loader2 } from "lucide-react";
import "@tanstack/react-query";
import "@supabase/supabase-js";
const schema = z.object({
  full_name: z.string().trim().min(2, "Your name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(20).optional(),
  region: z.string().trim().max(50).optional(),
  password: z.string().min(6, "At least 6 characters").max(72),
  role: z.enum(["farmer", "buyer", "transporter"])
});
const roleOptions = [{
  value: "farmer",
  label: "Farmer",
  desc: "List crops & receive offers",
  icon: Sprout
}, {
  value: "buyer",
  label: "Buyer",
  desc: "Source quality produce",
  icon: ShoppingBasket
}, {
  value: "transporter",
  label: "Transporter",
  desc: "Pick up & deliver jobs",
  icon: Truck
}];
function roleHome(role) {
  if (role === "buyer") return "/buyer";
  if (role === "transporter") return "/transporter";
  return "/farmer";
}
function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    region: "Ashanti",
    password: "",
    role: "farmer"
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const update = (k, v) => setForm((s) => ({
    ...s,
    [k]: v
  }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    const {
      error: error2
    } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: {
          full_name: parsed.data.full_name,
          phone: parsed.data.phone ?? "",
          region: parsed.data.region ?? "",
          role: parsed.data.role
        }
      }
    });
    if (error2) {
      setLoading(false);
      setError(error2.message);
      return;
    }
    await ensureAuthReady();
    navigate({
      to: roleHome(parsed.data.role),
      replace: true
    });
  };
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto flex min-h-screen max-w-md flex-col bg-background px-6 pb-10 pt-12", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "inline-flex items-center gap-2 text-sm font-semibold text-primary", children: [
      /* @__PURE__ */ jsx(Sprout, { className: "h-5 w-5" }),
      " AgriMate Ghana"
    ] }),
    /* @__PURE__ */ jsx("h1", { className: "mt-8 font-display text-3xl font-bold", children: "Create your account" }),
    /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Join farmers, buyers, and transporters across Ashanti." }),
    /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "mt-7 space-y-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold", children: "I am a…" }),
        /* @__PURE__ */ jsx("div", { className: "mt-2 grid grid-cols-3 gap-2", children: roleOptions.map(({
          value,
          label,
          icon: Icon
        }) => {
          const active = form.role === value;
          return /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => update("role", value), className: `flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"}`, children: [
            /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" }),
            label
          ] }, value);
        }) }),
        /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-[11px] text-muted-foreground", children: roleOptions.find((r) => r.value === form.role)?.desc })
      ] }),
      /* @__PURE__ */ jsx(Field, { label: "Full name", value: form.full_name, onChange: (v) => update("full_name", v), placeholder: "Akosua Mensah" }),
      /* @__PURE__ */ jsx(Field, { label: "Email", type: "email", value: form.email, onChange: (v) => update("email", v), placeholder: "you@farm.gh" }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsx(Field, { label: "Phone", value: form.phone, onChange: (v) => update("phone", v), placeholder: "024…" }),
        /* @__PURE__ */ jsx(Field, { label: "Region", value: form.region, onChange: (v) => update("region", v), placeholder: "Ashanti" })
      ] }),
      /* @__PURE__ */ jsx(Field, { label: "Password", type: "password", value: form.password, onChange: (v) => update("password", v), placeholder: "At least 6 characters" }),
      error && /* @__PURE__ */ jsx("p", { className: "rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive", children: error }),
      /* @__PURE__ */ jsxs("button", { disabled: loading, className: "flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60", children: [
        loading && /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
        " Create account"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("p", { className: "mt-6 text-center text-sm text-muted-foreground", children: [
      "Already have an account?",
      " ",
      /* @__PURE__ */ jsx(Link, { to: "/login", className: "font-semibold text-primary", children: "Sign in" })
    ] })
  ] });
}
function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder
}) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold", children: label }),
    /* @__PURE__ */ jsx("input", { type, value, onChange: (e) => onChange(e.target.value), placeholder, className: "mt-1 w-full rounded-xl border border-border bg-card px-3 py-3 text-sm outline-none focus:border-primary" })
  ] });
}
export {
  SignupPage as component
};
