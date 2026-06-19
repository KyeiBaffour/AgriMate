declare module "@tanstack/react-router" {
  export function createFileRoute(path?: any): (opts?: any) => any;
  export function createRouter(opts?: any): any;
  export const Link: any;
  export const Outlet: any;
  export function useNavigate(): any;
  export function useLocation(): any;
  export function redirect(opts?: any): never;
  export const Route: any;
  export const createRoute: any;
  export function useMatch(): any;
  export function useSearch(): any;
  export function createRootRouteWithContext<T>(): (opts?: any) => any;
  export function useRouter(): any;
  export const HeadContent: any;
  export const Scripts: any;
  export function createBrowserHistory(): any;
}
