import { existsSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { BUCKET } from "./photos";

// Pictures uploaded from the dashboard win over the ones that came with the website.
const uploaded = cache(async (): Promise<Record<string, string>> => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return {};
  try {
    const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
    if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
    const r = await fetch(`${url}/storage/v1/object/list/${BUCKET}`, { method: "POST", headers, body: JSON.stringify({ prefix: "", limit: 500 }), next: { revalidate: 60 } });
    if (!r.ok) return {};
    const files: { name: string; updated_at: string }[] = await r.json();
    return Object.fromEntries(files.map((f) => [f.name, `${url}/storage/v1/object/public/${BUCKET}/${f.name}?v=${Date.parse(f.updated_at) || 0}`]));
  } catch { return {}; }
});

export async function photo(slot: string): Promise<string | null> {
  return (await uploaded())[slot] ?? (existsSync(join(process.cwd(), "public", "photos", `${slot}.jpg`)) ? `/photos/${slot}.jpg` : null);
}
