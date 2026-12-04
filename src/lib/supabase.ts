import { createClient } from '@supabase/supabase-js';

// Fallbacks prevent a startup crash (blank page) if env vars are absent;
// database-backed forms will surface their own visible errors instead.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
