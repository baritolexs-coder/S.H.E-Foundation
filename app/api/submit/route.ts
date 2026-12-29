import { randomBytes } from "node:crypto";
import { FORMS, check } from "@/lib/forms";
import { configured, invite, sb } from "@/lib/server";

const hits = new Map<string, number[]>(); // best-effort limit per server instance
const say = (status: number, body: object) => Response.json(body, { status });

async function mail(to: string, subject: string, text: string) {
  const key = process.env.RESEND_API_KEY, from = process.env.MAIL_FROM;
  if (!key || !from || !to) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to, subject, text }) });
    return r.ok;
  } catch { return false; }
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0];
  const now = Date.now(), recent = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  if (recent.length >= 8) return say(429, { error: "Too many submissions. Please try again in a few minutes." });

  const raw = await req.text();
  if (raw.length > 40_000) return say(413, { error: "That is too long." });
  let body: { form?: string; data?: Record<string, unknown>; website?: string };
  try { body = JSON.parse(raw); } catch { return say(400, { error: "Could not read the form." }); }
  const def = body.form && Object.hasOwn(FORMS, body.form) ? FORMS[body.form] : null;
  if (!def || !body.data || typeof body.data !== "object") return say(400, { error: "Unknown form." });
  if (body.website) return say(200, { reference: `${def.prefix}-OK` }); // honeypot: bots fill the hidden box

  const clean: Record<string, string> = {}, errors: Record<string, string> = {};
  for (const f of def.steps.flatMap((s) => s.fields)) {
    const v = body.data[f.name];
    const e = check(f, v);
    if (e) errors[f.name] = e;
    clean[f.name] = (Array.isArray(v) ? v.join(", ") : String(v ?? "")).trim();
  }
  if (Object.keys(errors).length) return say(422, { error: "Please check the highlighted fields.", errors });

  if (!configured()) return say(503, { error: "Online submissions are not open yet, so nothing was saved. Please use the contact details on our Contact page." });

  const reference = `${def.prefix}-${new Date().getFullYear()}-${randomBytes(4).toString("hex").toUpperCase()}`;
  const r = await sb("/rest/v1/submissions", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ reference, form: body.form, email: clean.email?.toLowerCase() || null, data: clean }) });
  if (!r?.ok) return say(502, { error: "We could not save that just now. Nothing was sent. Please try again." });

  recent.push(now); hits.set(ip, recent);
  const emailed = await mail(clean.email, `S.H.E Empowered: we received your ${def.title.toLowerCase()}`, `${def.done}\n\nYour reference: ${reference}\n\nSupport · Heal · Empower`);
  await mail(process.env.ADMIN_EMAIL || "", `New ${def.title}: ${reference}`, `A new ${def.title.toLowerCase()} is waiting in Supabase (reference ${reference}).`);
  const account = body.form === "volunteer" ? await invite(clean.email.toLowerCase(), clean.name) : undefined;
  return say(200, { reference, emailed, account });
}
