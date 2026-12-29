import { revalidatePath } from "next/cache";
import { configured, sb } from "@/lib/server";

// Called after a picture, gift or event changes, so the public pages update straight away.
export async function POST(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!token || !configured()) return Response.json({}, { status: 403 });
  const u = await sb("/auth/v1/user", { headers: { Authorization: `Bearer ${token}` } });
  if (!u?.ok) return Response.json({}, { status: 403 });
  const { id } = await u.json();
  const r = await sb(`/rest/v1/staff?select=role&user_id=eq.${encodeURIComponent(id)}`);
  const role = r?.ok ? (await r.json())[0]?.role : null;
  if (!["founder", "communications", "finance", "projects"].includes(role)) return Response.json({}, { status: 403 });
  revalidatePath("/", "layout");
  return Response.json({ ok: true });
}
