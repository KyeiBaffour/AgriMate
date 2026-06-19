import { useSyncExternalStore } from "react";
import { getAuth, subscribe, initAuth } from "@/lib/auth";

// Kick off init eagerly on first import in the browser
if (typeof window !== "undefined") {
  initAuth();
}

export function useAuth() {
  return useSyncExternalStore(
    subscribe,
    () => getAuth(),
    () => getAuth(),
  );
}
