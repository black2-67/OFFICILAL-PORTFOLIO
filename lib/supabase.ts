import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  LOCAL_STORAGE_KEY,
  PORTFOLIO_ROW_ID,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from "./config";
import { IMAGES, img } from "./images";
import {
  DEFAULT_PORTFOLIO_DATA,
  type PortfolioSettings,
} from "./portfolio-data";

export function isSupabaseConfigured(): boolean {
  return (
    Boolean(SUPABASE_URL) &&
    Boolean(SUPABASE_ANON_KEY) &&
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_URL.includes("YOUR-SUPABASE-URL") &&
    !SUPABASE_ANON_KEY.includes("YOUR-SUPABASE-ANON-KEY")
  );
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: false },
    });
  }
  return cachedClient;
}


// Embedded images are huge data URIs; store only their /images path in
// Supabase/localStorage and expand back to the data URI on load.
const PATH_BY_DATA = new Map(Object.entries(IMAGES).map(([path, data]) => [data, path]));
function shrinkImages<T>(value: T): T {
  if (typeof value === "string") return (PATH_BY_DATA.get(value) ?? value) as T;
  if (Array.isArray(value)) return value.map(shrinkImages) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, shrinkImages(v)])
    ) as T;
  }
  return value;
}
function expandImages<T>(value: T): T {
  if (typeof value === "string") return img(value) as T;
  if (Array.isArray(value)) return value.map(expandImages) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, expandImages(v)])
    ) as T;
  }
  return value;
}

function mergeWithDefaults(partial: Partial<PortfolioSettings>): PortfolioSettings {
  return {
    ...DEFAULT_PORTFOLIO_DATA,
    ...partial,
    stats: Array.isArray(partial.stats) && partial.stats.length > 0
      ? partial.stats
      : DEFAULT_PORTFOLIO_DATA.stats,
    featuredSlides:
      Array.isArray(partial.featuredSlides) && partial.featuredSlides.length > 0
        ? partial.featuredSlides
        : DEFAULT_PORTFOLIO_DATA.featuredSlides,
    gallery:
      Array.isArray(partial.gallery) && partial.gallery.length > 0
        ? partial.gallery
        : DEFAULT_PORTFOLIO_DATA.gallery,
    characters:
      Array.isArray(partial.characters) && partial.characters.length > 0
        ? partial.characters
        : DEFAULT_PORTFOLIO_DATA.characters,
    links:
      Array.isArray(partial.links)
        ? partial.links
        : DEFAULT_PORTFOLIO_DATA.links,
    skills:
      Array.isArray(partial.skills) && partial.skills.length > 0
        ? partial.skills
        : DEFAULT_PORTFOLIO_DATA.skills,
  };
}

export async function loadPortfolioSettings(): Promise<{
  data: PortfolioSettings;
  source: "supabase" | "local" | "default";
}> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from("portfolio_settings")
        .select("data")
        .eq("id", PORTFOLIO_ROW_ID)
        .maybeSingle();

      if (!error && data?.data) {
        return {
          data: mergeWithDefaults(expandImages(data.data) as Partial<PortfolioSettings>),
          source: "supabase",
        };
      }
    } catch {
      // Fall through silently to localStorage fallback
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PortfolioSettings>;
        return {
          data: mergeWithDefaults(expandImages(parsed)),
          source: "local",
        };
      }
    } catch {
      // Ignore corrupt local cache
    }
  }

  return { data: DEFAULT_PORTFOLIO_DATA, source: "default" };
}

export async function savePortfolioSettings(
  nextData: PortfolioSettings
): Promise<{ ok: boolean; mode: "supabase" | "local"; message: string }> {
  // Always mirror locally for instant reload resilience
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(shrinkImages(nextData)));
    } catch {
      // Ignore quota errors
    }
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: true,
      mode: "local",
      message: "Saved on this device only — connect Supabase for everyone",
    };
  }

  try {
    const { error } = await client.from("portfolio_settings").upsert(
      {
        id: PORTFOLIO_ROW_ID,
        data: shrinkImages(nextData),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );

    if (error) {
      return {
        ok: true,
        mode: "local",
        message: "Saved on this device only — connect Supabase for everyone",
      };
    }

    return {
      ok: true,
      mode: "supabase",
      message: "Changes saved to Supabase — live for every visitor",
    };
  } catch {
    return {
      ok: true,
      mode: "local",
      message: "Saved on this device only — connect Supabase for everyone",
    };
  }
}

export async function clearLocalPortfolioCache(): Promise<void> {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(LOCAL_STORAGE_KEY);
  }
}
