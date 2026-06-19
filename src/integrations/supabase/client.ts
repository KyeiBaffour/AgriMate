import { createClient } from "@supabase/supabase-js";

// Use real Supabase client when env vars are present; otherwise provide a
// lightweight mock so the app can run without a configured Supabase instance.
const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? "";
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY ?? "";

const supabase = ((): any => {
	if (SUPABASE_URL && SUPABASE_ANON_KEY) {
		return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
	}

	console.warn(
		"Supabase not configured: using mock supabase client. Set SUPABASE_URL and SUPABASE_ANON_KEY to enable real backend.",
	);

	// Simple in-memory mock suitable for local dev and tests.
	const mockDb: any = {
		users: new Map<string, any>(),
		user_roles: [] as any[],
		session: null as any,
		_onAuthChange: null as any,
	};

	return {
		auth: {
			async getSession() {
				return { data: { session: mockDb.session } };
			},
			onAuthStateChange(cb: any) {
				mockDb._onAuthChange = cb;
				return { data: { subscription: { unsubscribe: () => { mockDb._onAuthChange = null; } } } };
			},
			async signOut() {
				mockDb.session = null;
				if (mockDb._onAuthChange) mockDb._onAuthChange('SIGNED_OUT', null);
				return { error: null };
			},
			async signInWithPassword(creds: any) {
				const entry = mockDb.users.get(creds.email);
				if (!entry || entry.password !== creds.password) {
					return { data: null, error: { message: 'Invalid credentials (mock)' } };
				}
				const user = { id: entry.id, email: entry.email, user_metadata: entry.metadata };
				mockDb.session = { user };
				if (mockDb._onAuthChange) mockDb._onAuthChange('SIGNED_IN', mockDb.session);
				return { data: { session: mockDb.session, user }, error: null };
			},
			async signUp({ email, password, options }: any) {
				const id = `mock-${Date.now()}`;
				const metadata = options?.data ?? {};
				const user = { id, email, user_metadata: metadata };
				mockDb.users.set(email, { id, email, password, metadata });
				mockDb.session = { user };
				if (metadata?.role) mockDb.user_roles.push({ user_id: id, role: metadata.role });
				if (mockDb._onAuthChange) mockDb._onAuthChange('SIGNED_IN', mockDb.session);
				return { data: { user, session: mockDb.session }, error: null };
			},
		},
		from(table: string) {
			return {
				select(_sel?: string) {
					return {
						async eq(col: string, val: any) {
							if (table === 'user_roles') {
								const rows = mockDb.user_roles.filter((r: any) => r[col] === val);
								return { data: rows, error: null };
							}
							return { data: [], error: null };
						},
					};
				},
				async insert(row: any) {
					if (table === 'user_roles') {
						mockDb.user_roles.push(row);
						return { data: [row], error: null };
					}
					return { data: [row], error: null };
				},
			};
		},
	} as const;
})();

export { supabase };
