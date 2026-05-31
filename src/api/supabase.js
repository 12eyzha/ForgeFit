import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL =
  "https://osebbmhznhvtlqqvahos.supabase.co";

const SUPABASE_ANON_KEY =
  "sb_publishable_h3FilfroEKT2iKT2sE4VjQ_bBZOj83E";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);