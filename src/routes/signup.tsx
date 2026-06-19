import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { ensureAuthReady, getAuth, type Role } from "@/lib/auth";
import { Sprout, ShoppingBasket, Truck, Loader2 } from "lucide-react";

export const Route = createFileRoute("/signup")({
  beforeLoad: async () => {
    await ensureAuthReady();
    if (getAuth().session) {
      throw redirect({ to: "/farmer" });
    }
  },
  component: SignupPage,
  head: () => ({ meta: [{ title: "Sign up · AGRIMATE" }] }),
});

const schema = z.object({
  full_name: z.string().trim().min(2, "Your name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(20).optional(),
  region: z.string().trim().max(50).optional(),
  password: z.string().min(6, "At least 6 characters").max(72),
  role: z.enum(["farmer", "buyer", "transporter"]),
});

const roleOptions: { value: Role; label: string; desc: string; icon: typeof Sprout }[] = [
  { value: "farmer", label: "Farmer", desc: "List crops & receive offers", icon: Sprout },
  { value: "buyer", label: "Buyer", desc: "Source quality produce", icon: ShoppingBasket },
  { value: "transporter", label: "Transporter", desc: "Pick up & deliver jobs", icon: Truck },
];

function roleHome(role: Role) {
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
    role: "farmer" as Role,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const update = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((s) => ({ ...s, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: {
          full_name: parsed.data.full_name,
          phone: parsed.data.phone ?? "",
          region: parsed.data.region ?? "",
          role: parsed.data.role,
        },
      },
    });
    if (error) {
      setLoading(false);
      setError(error.message);
      return;
    }

    // Persist the chosen role into `user_roles` when possible so the
    // rest of the app (which reads `user_roles`) can pick it up.
    try {
      const { data: sessData } = await supabase.auth.getSession();
      const userId = sessData?.session?.user?.id;
      if (userId) {
        // best-effort insert; if it fails silently continue
        await supabase.from("user_roles").insert({ user_id: userId, role: parsed.data.role });
      }
    } catch (e) {
      // ignore for mock or remote failures — auth still proceeds
    }

    await ensureAuthReady();
    navigate({ to: roleHome(parsed.data.role), replace: true });
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background px-6 pb-10 pt-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <Sprout className="h-5 w-5" /> AGRIMATE
      </Link>
      <h1 className="mt-8 font-display text-3xl font-bold">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">Join farmers, buyers, and transporters across Ashanti.</p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <div>
          <label className="text-xs font-semibold">I am a…</label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {roleOptions.map(({ value, label, icon: Icon }) => {
              const active = form.role === value;
              return (
                <button
                  type="button"
                  key={value}
                  onClick={() => update("role", value)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            {roleOptions.find((r) => r.value === form.role)?.desc}
          </p>
        </div>

        <Field label="Full name" value={form.full_name} onChange={(v) => update("full_name", v)} placeholder="Akosua Mensah" />
        <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} placeholder="you@farm.gh" />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Phone" value={form.phone} onChange={(v) => update("phone", v)} placeholder="024…" />
          <Field label="Region" value={form.region} onChange={(v) => update("region", v)} placeholder="Ashanti" />
        </div>
        <Field label="Password" type="password" value={form.password} onChange={(v) => update("password", v)} placeholder="At least 6 characters" />

        {error && (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>
        )}

        <button
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />} Create account
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary">
          Sign in
        </Link>
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-3 text-sm outline-none focus:border-primary"
      />
    </div>
  );
}
