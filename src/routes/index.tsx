import { createFileRoute, Link } from "@tanstack/react-router";
import { Sprout, ShoppingBasket, Truck, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AGRIMATE — Fair pricing. Instant pay. Reliable pickup." },
      { name: "description", content: "AGRIMATE is a farmer-first digital marketplace connecting smallholder farmers, buyers, and transporters across the Ashanti Region." },
      { property: "og:title", content: "AGRIMATE" },
      { property: "og:description", content: "Transparent pricing, instant MoMo payouts, and coordinated logistics for Ghana's smallholder farmers." },
    ],
  }),
  component: Landing,
});

const roles = [
  {
    to: "/farmer",
    icon: Sprout,
    title: "I'm a Farmer",
    desc: "List crops, accept the best offer, get paid instantly.",
  },
  {
    to: "/buyer",
    icon: ShoppingBasket,
    title: "I'm a Buyer",
    desc: "Source consistent volumes with graded quality and escrow.",
  },
  {
    to: "/transporter",
    icon: Truck,
    title: "I'm a Transporter",
    desc: "Pick up jobs, scan QR at handoff, earn per delivery.",
  },
] as const;

function Landing() {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-background">
      <section className="relative overflow-hidden px-6 pt-16 pb-12 text-primary-foreground" style={{ background: "var(--gradient-forest)" }}>
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-leaf/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-12 h-56 w-56 rounded-full bg-sun/20 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]">
            AGRIMATE
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05]">
            Fair pricing.<br />
            <span className="text-sage">Instant pay.</span><br />
            Reliable pickup.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-sage/90">
            AGRIMATE connects smallholder farmers, buyers, and transporters
            with transparent prices, MoMo escrow, and QR-verified delivery.
          </p>
          <div className="mt-6 flex gap-2">
            <Link to="/signup" className="flex-1 rounded-xl bg-sun py-3 text-center text-sm font-semibold text-warning-foreground">
              Create account
            </Link>
            <Link to="/login" className="flex-1 rounded-xl border border-white/30 bg-white/10 py-3 text-center text-sm font-semibold text-primary-foreground backdrop-blur">
              Sign in
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf">Built for three roles</p>
        <div className="mt-4 space-y-3">
          {roles.map(({ to, icon: Icon, title, desc }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-base font-semibold text-foreground">{title}</span>
                <span className="block text-xs text-muted-foreground">{desc}</span>
              </span>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-6 mb-10 rounded-2xl bg-secondary p-5">
        <h2 className="font-display text-sm font-semibold text-forest">Why AGRIMATE</h2>
        <ul className="mt-3 space-y-2.5 text-sm">
          {[
            "Verified buyer offers with transparent grades",
            "Instant MoMo payouts the moment delivery is confirmed",
            "QR-based proof of pickup and delivery",
            "Quality-linked bonuses for Grade A produce",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-foreground/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="px-6 pb-10 text-center text-[11px] text-muted-foreground">
        AGRIMATE · Empowering rural agriculture
      </footer>
    </div>
  );
}
