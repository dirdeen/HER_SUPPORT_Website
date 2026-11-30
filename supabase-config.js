
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://owkbsoogatrvhsbcbsuo.supabase.co";

const SUPABASE_KEY = "sb_publishable_5zI9zgtGWFf59DFeu8Y1nQ_DCn5u7Fu";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);