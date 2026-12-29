// Server only: contact details typed into the team dashboard, falling back to lib/site.ts.
import { cache } from "react";
import { SITE } from "./site";

export const getContacts = cache(async () => {
  const base = { email: SITE.email, whatsapp: SITE.whatsapp, instagram: SITE.instagram, linkedin: SITE.linkedin, x: SITE.x, tiktok: SITE.tiktok };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return base;
  try {
    const headers: Record<string, string> = { apikey: key };
    if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
    const r = await fetch(`${url}/rest/v1/contacts?select=email,whatsapp,instagram,linkedin,x,tiktok&id=eq.1`, { headers, next: { revalidate: 60 } });
    const row = r.ok ? (await r.json())[0] : null;
    if (row) for (const k of Object.keys(base) as (keyof typeof base)[]) if (row[k]) base[k] = row[k];
  } catch {}
  return base;
});
