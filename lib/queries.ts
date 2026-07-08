import { FALLBACK_CATEGORIES, FALLBACK_DISTRICTS } from "@/lib/fallbacks";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

/**
 * Generic server-side fetch helper for the backend API.
 * All calls include `cache: "no-store"` by default for SSR freshness.
 * Returns null on any error so callers can fall back gracefully.
 */
async function apiFetch<T>(path: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      cache: "no-store",
      ...options,
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.success ? (json.data as T) : null;
  } catch (err) {
    console.error(`apiFetch error for ${path}:`, err);
    return null;
  }
}

/**
 * Fetches all job categories from the backend.
 * Falls back to the static FALLBACK_CATEGORIES list on failure.
 */
export async function getCachedCategories(): Promise<{ id: number; name: string }[]> {
  const data = await apiFetch<{ id: number; name: string }[]>("/api/admin/categories");
  return data ?? FALLBACK_CATEGORIES;
}

/**
 * Fetches all districts (locations) from the backend.
 * Falls back to the static FALLBACK_DISTRICTS list on failure.
 */
export async function getCachedDistricts(): Promise<{ id: number; name: string }[]> {
  const data = await apiFetch<{ id: number; name: string }[]>("/api/admin/locations");
  return data ?? FALLBACK_DISTRICTS;
}

/**
 * Fetches active advertisements from the backend.
 * Returns an empty array on failure.
 */
export async function getCachedAdvertisements(): Promise<any[]> {
  const data = await apiFetch<any[]>("/api/ads");
  return data ?? [];
}
