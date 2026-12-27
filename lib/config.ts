/**
 * Central Configuration — Edit ONLY this file for credentials and admin password.
 *
 * SECURITY NOTES:
 * - ADMIN_PASSWORD is a casual in-page password gate checked in the browser.
 *   Change "YOUR-ADMIN-PASSWORD" to your own private password before deploying.
 * - Use ONLY your Supabase Project URL and public ANON key here.
 * - NEVER put your Supabase service_role key in frontend code!
 */

export const ADMIN_PASSWORD =
  process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "251215a";

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://qhpgndcgeobpngyflkzi.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_scVVcGlVbV12PBvF5pTM1A_CVFaEqtG";

export const PORTFOLIO_ROW_ID = 1;
export const LOCAL_STORAGE_KEY = "wasi_bajwa_portfolio_settings_v1";
export const FAVORITES_STORAGE_KEY = "wasi_bajwa_gallery_favorites_v1";
