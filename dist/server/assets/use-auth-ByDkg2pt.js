import { useSyncExternalStore } from "react";
import { b as subscribe, g as getAuth, i as initAuth } from "./router-FtjrqLzV.js";
if (typeof window !== "undefined") {
  initAuth();
}
function useAuth() {
  return useSyncExternalStore(
    subscribe,
    () => getAuth(),
    () => getAuth()
  );
}
export {
  useAuth as u
};
