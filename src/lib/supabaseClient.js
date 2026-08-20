// Supabase client helper (browser)
// This file is intended to be imported by frontend modules when using bundlers.
// For the simple single-file storefront we also keep existing window.supabase fallback behavior.

export function createSupabaseClientFromEnv() {
  if (typeof window === 'undefined') return null;
  const url = process.env.SUPABASE_URL || window.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || window.SUPABASE_ANON_KEY;
  if (!url || !key || !window.supabase) return null;
  return window.supabase.createClient(url, key);
}
