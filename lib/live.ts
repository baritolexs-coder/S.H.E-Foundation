// Server only: gifts and events as edited in the team dashboard.
import { photo } from "./photos-server";

export type Gift = { id: number; title: string; description: string; amount: number; image: string | null };
export type Event = { id: number; title: string; starts: string | null; place: string; details: string; image: string | null };

async function read(query: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return [];
  try {
    const headers: Record<string, string> = { apikey: key };
    if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
    const r = await fetch(`${url}/rest/v1/${query}`, { headers, next: { revalidate: 60 } });
    return r.ok ? await r.json() : [];
  } catch { return []; }
}

export async function getGifts(): Promise<Gift[]> {
  const rows: Gift[] = await read("gifts?select=id,title,description,amount&active=is.true&order=position,amount");
  return Promise.all(rows.map(async (g) => ({ ...g, image: await photo(`gift-${g.id}`) })));
}
export async function getEvents(): Promise<Event[]> {
  const rows: Event[] = await read("events?select=id,title,starts,place,details&published=is.true&order=starts.asc.nullslast");
  return Promise.all(rows.map(async (e) => ({ ...e, image: await photo(`event-${e.id}`) })));
}
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
