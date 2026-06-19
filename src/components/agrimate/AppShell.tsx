import { Link, useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Home, Package, ScanLine, Bell, User } from "lucide-react";
import type { Role } from "@/lib/agrimate-data";

interface NavItem {
  to: string;
  label: string;
  icon: typeof Home;
}

const navByRole: Record<Role, NavItem[]> = {
  farmer: [
    { to: "/farmer", label: "Home", icon: Home },
    { to: "/farmer/listings", label: "Listings", icon: Package },
    { to: "/farmer/wallet", label: "Wallet", icon: Bell },
    { to: "/farmer/profile", label: "Me", icon: User },
  ],
  buyer: [
    { to: "/buyer", label: "Market", icon: Home },
    { to: "/buyer/offers", label: "Offers", icon: Package },
    { to: "/buyer/orders", label: "Orders", icon: Bell },
    { to: "/buyer/profile", label: "Me", icon: User },
  ],
  transporter: [
    { to: "/transporter", label: "Jobs", icon: Home },
    { to: "/transporter/scan", label: "Scan", icon: ScanLine },
    { to: "/transporter/earnings", label: "Earnings", icon: Bell },
    { to: "/transporter/profile", label: "Me", icon: User },
  ],
};

interface Props {
  role: Role;
  title: string;
  subtitle?: string;
  children: ReactNode;
  rightSlot?: ReactNode;
}

export function AppShell({ role, title, subtitle, children, rightSlot }: Props) {
  const { pathname } = useLocation();
  const nav = navByRole[role];

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background pb-24">
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 px-5 pt-6 pb-4 backdrop-blur-lg">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf">
              AGRIMATE · {role}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-foreground">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {rightSlot}
        </div>
      </header>

      <main className="flex-1 px-5 py-5">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md border-t border-border bg-card/95 backdrop-blur-lg">
        <ul className="grid grid-cols-4">
          {nav.map((item) => {
            const active = pathname === item.to;
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`flex flex-col items-center gap-1 px-1 py-3 text-[11px] font-semibold transition-colors ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${active ? "stroke-[2.5]" : ""}`} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
