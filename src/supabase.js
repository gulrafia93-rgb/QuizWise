import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'QuizWise is misconfigured: missing Supabase environment variables. ' +
    'Check that .env exists at the project root with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY set, then restart the dev server.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)