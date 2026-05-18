import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cached: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (cached) return cached;
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error(
      'Supabase-Umgebungsvariablen fehlen: VITE_SUPABASE_URL und VITE_SUPABASE_ANON_KEY müssen gesetzt sein.',
    );
  }
  cached = createClient(url, anonKey);
  return cached;
}

export async function unwrapFunctionsError(err: unknown): Promise<string> {
  const base = err instanceof Error ? err.message : String(err);
  const ctx = (err as { context?: unknown }).context;
  if (ctx instanceof Response) {
    try {
      const body = await ctx.clone().text();
      if (body) {
        try {
          const parsed = JSON.parse(body) as { error?: string };
          if (parsed.error) return `${base}: ${parsed.error}`;
        } catch {
          /* not JSON */
        }
        return `${base}: ${body.slice(0, 400)}`;
      }
    } catch {
      /* response unreadable */
    }
  }
  return base;
}
