import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const hasSupabaseConfig = Boolean(url && anon);

export function getSupabaseBrowserClient() {
  if (!hasSupabaseConfig) return null;
  return createClient(url, anon);
}
