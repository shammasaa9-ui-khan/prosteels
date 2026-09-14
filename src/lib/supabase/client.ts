import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    "https://evdrraxwnedkvhflljfp.supabase.co";
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "sb_publishable_j6lz3qChShJvY-gMnvkT2Q_5bArLN6g";
  return createBrowserClient(url, key);
}

