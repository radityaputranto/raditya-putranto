import type { SupabaseClient } from '@supabase/supabase-js'

// The Supabase plugin is absent until usable credentials are configured.
export function usePortfolioDatabase(): SupabaseClient | undefined {
  const app = useNuxtApp()
  const supabase = app.$supabase as { client: SupabaseClient } | undefined
  return supabase?.client
}
