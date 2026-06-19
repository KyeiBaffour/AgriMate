import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, redirect, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
const appCss = "/assets/styles-lQSQAKYm.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$i = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lovable App" },
      { name: "description", content: "Lovable Generated Project" },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Lovable App" },
      { property: "og:description", content: "Lovable Generated Project" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" }
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com"
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous"
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Manrope:wght@300;400;500;600;700&display=swap"
      },
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$i.useRouteContext();
  const router2 = useRouter();
  useEffect(() => {
    void Promise.resolve().then(() => auth).then(({ initAuth: initAuth2, subscribe: subscribe2 }) => {
      initAuth2();
      const unsub = subscribe2(() => {
        router2.invalidate();
        queryClient.invalidateQueries();
      });
      window.__agm_unsub?.();
      window.__agm_unsub = unsub;
    });
  }, [router2, queryClient]);
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(Outlet, {}) });
}
const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? "";
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY ?? "";
const supabase = (() => {
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  console.warn(
    "Supabase not configured: using mock supabase client. Set SUPABASE_URL and SUPABASE_ANON_KEY to enable real backend."
  );
  return {
    auth: {
      async getSession() {
        return { data: { session: null } };
      },
      onAuthStateChange(_callback) {
        return { data: { subscription: { unsubscribe: () => {
        } } } };
      },
      async signOut() {
        return { error: null };
      },
      async signInWithPassword() {
        return { data: null, error: { message: "Supabase not configured (mock)" } };
      }
    },
    from(_table) {
      return {
        select(_sel) {
          return {
            async eq(_col, _val) {
              return { data: [], error: null };
            }
          };
        }
      };
    }
  };
})();
const state = {
  ready: false,
  session: null,
  roles: []
};
let initPromise = null;
const listeners = /* @__PURE__ */ new Set();
function emit() {
  listeners.forEach((l) => l());
}
async function loadRoles(userId) {
  const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId);
  if (error || !data) return [];
  return data.map((r) => r.role);
}
async function setSession(session) {
  state.session = session;
  state.roles = session ? await loadRoles(session.user.id) : [];
  state.ready = true;
  emit();
}
function initAuth() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const { data } = await supabase.auth.getSession();
    await setSession(data.session);
    supabase.auth.onAuthStateChange(async (_event, session) => {
      await setSession(session);
    });
  })();
  return initPromise;
}
async function ensureAuthReady() {
  if (!state.ready) await initAuth();
}
function getAuth() {
  return state;
}
function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
async function signOut() {
  await supabase.auth.signOut();
}
const auth = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ensureAuthReady,
  getAuth,
  initAuth,
  signOut,
  subscribe
}, Symbol.toStringTag, { value: "Module" }));
async function requireRole(role, currentHref) {
  await ensureAuthReady();
  const auth2 = getAuth();
  if (!auth2.session) {
    throw redirect({ to: "/login", search: { redirect: currentHref } });
  }
  if (!auth2.roles.includes(role)) {
    const home = auth2.roles[0] === "buyer" ? "/buyer" : auth2.roles[0] === "transporter" ? "/transporter" : auth2.roles[0] === "farmer" ? "/farmer" : "/";
    throw redirect({ to: home });
  }
}
const $$splitComponentImporter$h = () => import("./transporter-BFsOu0JM.js");
const Route$h = createFileRoute("/transporter")({
  beforeLoad: ({
    location
  }) => requireRole("transporter", location.href),
  component: lazyRouteComponent($$splitComponentImporter$h, "component")
});
const $$splitComponentImporter$g = () => import("./signup-Cq_oeoB3.js");
const Route$g = createFileRoute("/signup")({
  beforeLoad: async () => {
    await ensureAuthReady();
    if (getAuth().session) {
      throw redirect({
        to: "/farmer"
      });
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$g, "component"),
  head: () => ({
    meta: [{
      title: "Sign up · AgriMate Ghana"
    }]
  })
});
function roleHome(role) {
  if (role === "buyer") return "/buyer";
  if (role === "transporter") return "/transporter";
  return "/farmer";
}
const $$splitComponentImporter$f = () => import("./login-BPjOmW5I.js");
const searchSchema = z.object({
  redirect: z.string().optional()
});
const Route$f = createFileRoute("/login")({
  validateSearch: searchSchema,
  beforeLoad: async ({
    search
  }) => {
    await ensureAuthReady();
    const auth2 = getAuth();
    if (auth2.session) {
      throw redirect({
        to: search.redirect ?? roleHome(auth2.roles[0])
      });
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$f, "component"),
  head: () => ({
    meta: [{
      title: "Sign in · AgriMate Ghana"
    }]
  })
});
const $$splitComponentImporter$e = () => import("./farmer-BFsOu0JM.js");
const Route$e = createFileRoute("/farmer")({
  beforeLoad: ({
    location
  }) => requireRole("farmer", location.href),
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./buyer-BFsOu0JM.js");
const Route$d = createFileRoute("/buyer")({
  beforeLoad: ({
    location
  }) => requireRole("buyer", location.href),
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./index-B26RfY7r.js");
const Route$c = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "AgriMate Ghana — Fair pricing. Instant pay. Reliable pickup."
    }, {
      name: "description",
      content: "AgriMate Ghana is a farmer-first digital marketplace connecting smallholder farmers, buyers, and transporters across the Ashanti Region."
    }, {
      property: "og:title",
      content: "AgriMate Ghana"
    }, {
      property: "og:description",
      content: "Transparent pricing, instant MoMo payouts, and coordinated logistics for Ghana's smallholder farmers."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./index-C9ZvNpcG.js");
const Route$b = createFileRoute("/transporter/")({
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./index-DdfheP7n.js");
const Route$a = createFileRoute("/farmer/")({
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./index-Cu42PcEl.js");
const Route$9 = createFileRoute("/buyer/")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./scan-CZQgK7h5.js");
const Route$8 = createFileRoute("/transporter/scan")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./profile-CIfSBQbN.js");
const Route$7 = createFileRoute("/transporter/profile")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./earnings-DaISaa0H.js");
const Route$6 = createFileRoute("/transporter/earnings")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./wallet-BNBKajVI.js");
const Route$5 = createFileRoute("/farmer/wallet")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./profile-MkeggFO7.js");
const Route$4 = createFileRoute("/farmer/profile")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./listings-DbE_bZX7.js");
const Route$3 = createFileRoute("/farmer/listings")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./profile-CLSLxg_b.js");
const Route$2 = createFileRoute("/buyer/profile")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./orders-Bqbnv9cH.js");
const Route$1 = createFileRoute("/buyer/orders")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./offers-DvJhkxZk.js");
const Route = createFileRoute("/buyer/offers")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const TransporterRoute = Route$h.update({
  id: "/transporter",
  path: "/transporter",
  getParentRoute: () => Route$i
});
const SignupRoute = Route$g.update({
  id: "/signup",
  path: "/signup",
  getParentRoute: () => Route$i
});
const LoginRoute = Route$f.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$i
});
const FarmerRoute = Route$e.update({
  id: "/farmer",
  path: "/farmer",
  getParentRoute: () => Route$i
});
const BuyerRoute = Route$d.update({
  id: "/buyer",
  path: "/buyer",
  getParentRoute: () => Route$i
});
const IndexRoute = Route$c.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$i
});
const TransporterIndexRoute = Route$b.update({
  id: "/",
  path: "/",
  getParentRoute: () => TransporterRoute
});
const FarmerIndexRoute = Route$a.update({
  id: "/",
  path: "/",
  getParentRoute: () => FarmerRoute
});
const BuyerIndexRoute = Route$9.update({
  id: "/",
  path: "/",
  getParentRoute: () => BuyerRoute
});
const TransporterScanRoute = Route$8.update({
  id: "/scan",
  path: "/scan",
  getParentRoute: () => TransporterRoute
});
const TransporterProfileRoute = Route$7.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => TransporterRoute
});
const TransporterEarningsRoute = Route$6.update({
  id: "/earnings",
  path: "/earnings",
  getParentRoute: () => TransporterRoute
});
const FarmerWalletRoute = Route$5.update({
  id: "/wallet",
  path: "/wallet",
  getParentRoute: () => FarmerRoute
});
const FarmerProfileRoute = Route$4.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => FarmerRoute
});
const FarmerListingsRoute = Route$3.update({
  id: "/listings",
  path: "/listings",
  getParentRoute: () => FarmerRoute
});
const BuyerProfileRoute = Route$2.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => BuyerRoute
});
const BuyerOrdersRoute = Route$1.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => BuyerRoute
});
const BuyerOffersRoute = Route.update({
  id: "/offers",
  path: "/offers",
  getParentRoute: () => BuyerRoute
});
const BuyerRouteChildren = {
  BuyerOffersRoute,
  BuyerOrdersRoute,
  BuyerProfileRoute,
  BuyerIndexRoute
};
const BuyerRouteWithChildren = BuyerRoute._addFileChildren(BuyerRouteChildren);
const FarmerRouteChildren = {
  FarmerListingsRoute,
  FarmerProfileRoute,
  FarmerWalletRoute,
  FarmerIndexRoute
};
const FarmerRouteWithChildren = FarmerRoute._addFileChildren(FarmerRouteChildren);
const TransporterRouteChildren = {
  TransporterEarningsRoute,
  TransporterProfileRoute,
  TransporterScanRoute,
  TransporterIndexRoute
};
const TransporterRouteWithChildren = TransporterRoute._addFileChildren(
  TransporterRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  BuyerRoute: BuyerRouteWithChildren,
  FarmerRoute: FarmerRouteWithChildren,
  LoginRoute,
  SignupRoute,
  TransporterRoute: TransporterRouteWithChildren
};
const routeTree = Route$i._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$f as R,
  signOut as a,
  subscribe as b,
  router as c,
  ensureAuthReady as e,
  getAuth as g,
  initAuth as i,
  roleHome as r,
  supabase as s
};
