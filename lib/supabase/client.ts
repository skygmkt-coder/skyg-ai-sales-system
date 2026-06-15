import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/types/database";

let supabaseClient: SupabaseClient<Database> | null = null;

export function getSupabaseClient() {
  const config = getSupabaseConfig();

  if (!config) {
    return null;
  }

  if (!supabaseClient) {
    supabaseClient = createClient<Database>(config.url, config.anonKey, {
      global: {
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            cache: "no-store",
          }),
      },
    });
  }

  return supabaseClient;
}
