// Server only: talks to Supabase with the secret key.
const URL_ = () => process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = () => process.env.SUPABASE_SECRET_KEY;
export const configured = () => !!(URL_() && KEY());

export async function sb(path: string, init: RequestInit = {}) {
  const key = KEY()!;
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json", ...(init.headers as Record<string, string>) };
  if (key.startsWith("eyJ") && !headers.Authorization) headers.Authorization = `Bearer ${key}`;
  return fetch(URL_() + path, { ...init, headers, cache: "no-store" }).catch(() => null);
}

export type Invite = "sent" | "exists" | "failed";
// Creates the account (if new) and has Supabase email a link to set a password.
export async function invite(email: string, name: string): Promise<Invite> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "";
  const r = await sb(`/auth/v1/invite${site ? `?redirect_to=${encodeURIComponent(site + "/account")}` : ""}`, { method: "POST", body: JSON.stringify({ email, data: { full_name: name } }) });
  if (r?.ok) return "sent";
  const j = await r?.json().catch(() => null);
  return /already|exists/i.test(`${j?.error_code} ${j?.msg} ${j?.message}`) ? "exists" : "failed";
}
