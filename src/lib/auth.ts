import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

export type Role = "farmer" | "buyer" | "transporter";

type Listener = () => void;

interface AuthState {
  ready: boolean;
  session: Session | null;
  roles: Role[];
}

const state: AuthState = {
  ready: false,
  session: null,
  roles: [],
};

let initPromise: Promise<void> | null = null;
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((l) => l());
}

async function loadRoles(userId: string): Promise<Role[]> {
  // First try to read role from the auth session's user metadata (useful
  // when role was stored in the auth provider on sign up).
  try {
    const { data: sessData } = await supabase.auth.getSession();
    const sessUserId = sessData?.session?.user?.id;
    const metaRole = sessData?.session?.user?.user_metadata?.role;
    if (metaRole && sessUserId === userId) return [metaRole as Role];
  } catch (e) {
    // ignore and fall back to DB
  }

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId);
  if (error || !data) return [];
  return data.map((r: { role: string }) => r.role as Role);
}

async function setSession(session: Session | null) {
  state.session = session;
  state.roles = session ? await loadRoles(session.user.id) : [];
  state.ready = true;
  emit();
}

export function initAuth(): Promise<void> {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const { data } = await supabase.auth.getSession();
    await setSession(data.session);
  supabase.auth.onAuthStateChange(async (_event: any, session: Session | null) => {
      // Supabase v2 passes (event, session: Session | null)
      await setSession(session);
    });
  })();
  return initPromise;
}

export async function ensureAuthReady() {
  if (!state.ready) await initAuth();
}

export function getAuth() {
  return state;
}

export function subscribe(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function hasRole(role: Role): boolean {
  return state.roles.includes(role);
}

export async function signOut() {
  await supabase.auth.signOut();
}
