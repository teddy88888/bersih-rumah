import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// Client khusus Admin
export const supabaseAdmin = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    storageKey: "bersih-rumah-admin-auth",
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// Client khusus Mitra
export const supabaseMitra = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    storageKey: "bersih-rumah-mitra-auth",
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// Client umum untuk halaman lain yang masih menggunakannya
export const supabase = createClient(supabaseUrl, supabasePublishableKey);
