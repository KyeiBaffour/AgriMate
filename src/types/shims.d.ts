declare module "@supabase/supabase-js" {
  export type Session = any;
  export function createClient(url: string, key: string): any;
  export const SupabaseClient: any;
}

declare const process: {
  env: { [key: string]: string | undefined };
};
