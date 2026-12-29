import { configured, invite, sb } from "@/lib/server";

const ROLES = ["founder", "executive", "projects", "volunteers", "communications", "finance"];
const say = (status: number, body: object) => Response.json(body, { status });

// Only the signed-in founder may add, change or remove team members.
async function founder(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!token || !configured()) return null;
  const u = await sb("/auth/v1/user", { headers: { Authorization: `Bearer ${token}` } });
  if (!u?.ok) return null;
  const { id } = await u.json();
  const r = await sb(`/rest/v1/staff?select=role&user_id=eq.${encodeURIComponent(id)}`);
  const rows = r?.ok ? await r.json() : [];
  return rows[0]?.role === "founder" ? (id as string) : null;
}

export async function POST(req: Request) {
  if (!(await founder(req))) return say(403, { error: "Only the founder can manage the team." });
  const b = await req.json().catch(() => ({}));
  const email = String(b.email || "").trim().toLowerCase(), name = String(b.name || "").trim().slice(0, 100), role = String(b.role || "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !ROLES.includes(role)) return say(422, { error: "Enter an email and choose a role." });
  const result = await invite(email, name);
  const lookup = await sb("/rest/v1/rpc/user_id_by_email", { method: "POST", body: JSON.stringify({ e: email }) });
  const user_id = lookup?.ok ? await lookup.json() : null;
  if (!user_id) return say(502, { error: "Could not create that account. Check the email settings in Supabase and try again." });
  const r = await sb("/rest/v1/staff?on_conflict=user_id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ user_id, email, name, role }) });
  if (!r?.ok) return say(502, { error: "Could not save that team member." });
  return say(200, { message: result === "sent" ? "Added. An email with a sign-in link has been sent." : result === "exists" ? "Added. They already have an account and can sign in." : "Added, but the invitation email did not send. They can use “Forgot password”." });
}

export async function DELETE(req: Request) {
  const me = await founder(req);
  if (!me) return say(403, { error: "Only the founder can manage the team." });
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!/^[0-9a-f-]{36}$/i.test(id) || id === me) return say(422, { error: "You cannot remove that account." });
  const r = await sb(`/rest/v1/staff?user_id=eq.${id}`, { method: "DELETE" });
  return r?.ok ? say(200, { message: "Removed." }) : say(502, { error: "Could not remove them." });
}
