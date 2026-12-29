"use client";
import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/client";
import { BUCKET } from "@/lib/photos";
import { shrink } from "@/lib/shrink";

type Row = Record<string, string | number | boolean | null> & { id: number };
type F = { name: string; label: string; type: "text" | "number" | "date" | "textarea" | "checkbox"; max?: number; required?: boolean };
const KINDS = {
  gifts: {
    one: "gift", slot: "gift", order: "position", show: "active",
    fields: [
      { name: "title", label: "Name of the gift", type: "text", max: 120, required: true },
      { name: "amount", label: "Cost (₦)", type: "number", required: true },
      { name: "description", label: "What it does", type: "textarea", max: 600 },
      { name: "position", label: "Order (1 shows first)", type: "number" },
      { name: "active", label: "Show on the website", type: "checkbox" },
    ] as F[],
  },
  events: {
    one: "event", slot: "event", order: "starts", show: "published",
    fields: [
      { name: "title", label: "Name of the outreach or event", type: "text", max: 120, required: true },
      { name: "starts", label: "Date", type: "date" },
      { name: "place", label: "Place", type: "text", max: 200 },
      { name: "details", label: "Details", type: "textarea", max: 1500 },
      { name: "published", label: "Show on the website", type: "checkbox" },
    ] as F[],
  },
};

export default function Editor({ kind, session, pictures }: { kind: keyof typeof KINDS; session: Session; pictures: boolean }) {
  const def = KINDS[kind];
  const [rows, setRows] = useState<Row[] | null>(null);
  const [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const { data, error } = await supabase()!.from(kind).select("*").order(def.order).order("id");
    if (error) setMsg("Could not load. Check that the latest database setup was run.");
    setRows((data || []) as Row[]);
  }, [kind, def.order]);
  useEffect(() => { load(); }, [load]);

  const publish = () => fetch("/api/refresh", { method: "POST", headers: { Authorization: `Bearer ${session.access_token}` } }).catch(() => null);
  const after = async (ok: boolean, good: string) => { if (ok) await publish(); await load(); setMsg(ok ? good : "That did not save. Please try again."); };

  const save = async (e: React.FormEvent<HTMLFormElement>, id?: number) => {
    e.preventDefault();
    const el = e.currentTarget, d = new FormData(el);
    const row = Object.fromEntries(def.fields.map((f) => {
      const v = String(d.get(f.name) ?? "").trim();
      return [f.name, f.type === "checkbox" ? d.has(f.name) : f.type === "number" ? Math.round(Number(v)) : f.type === "date" ? v || null : v];
    }));
    const db = supabase()!.from(kind);
    const { data, error } = await (id ? db.update(row).eq("id", id) : db.insert(row)).select();
    const ok = !error && !!data?.length;
    if (ok && !id) el.reset();
    after(ok, id ? "Saved." : "Added.");
  };
  const remove = async (r: Row) => {
    if (!confirm(`Delete “${r.title}” for good? To only hide it, untick “Show on the website” and save.`)) return;
    const { data, error } = await supabase()!.from(kind).delete().eq("id", r.id).select();
    after(!error && !!data?.length, "Deleted.");
  };
  const picture = async (id: number, file: File) => {
    setMsg("Uploading…");
    try {
      const { error } = await supabase()!.storage.from(BUCKET).upload(`${def.slot}-${id}`, await shrink(file), { upsert: true, contentType: "image/jpeg", cacheControl: "60" });
      after(!error, "Picture saved.");
    } catch { setMsg("That file could not be read as a picture."); }
  };

  const form = (r?: Row) => (
    <form onSubmit={(e) => save(e, r?.id)}>
      {def.fields.map((f) => {
        const value = r?.[f.name];
        if (f.type === "checkbox") return <label className="tick field" key={f.name}><input type="checkbox" name={f.name} defaultChecked={r ? !!value : true} /> <span>{f.label}</span></label>;
        return (<label className="field" key={f.name}><span>{f.label}</span>
          {f.type === "textarea" ? <textarea name={f.name} rows={3} maxLength={f.max} defaultValue={String(value ?? "")} />
            : <input name={f.name} type={f.type} maxLength={f.max} required={f.required} min={f.type === "number" ? (f.required ? 1 : 0) : undefined} defaultValue={String(value ?? (f.name === "position" ? 0 : ""))} />}
        </label>);
      })}
      <button className="btn small">{r ? "Save changes" : `Add ${def.one}`}</button>
    </form>
  );

  return (<div className="editor">
    {msg && <p className="formerr" role="status">{msg}</p>}
    <details className="box"><summary>+ Add a new {def.one}</summary>{form()}</details>
    {rows?.map((r) => (
      <details className="box" key={r.id}>
        <summary>{r.title as string}{kind === "gifts" && ` · ₦${Number(r.amount).toLocaleString("en-NG")}`}{!r[def.show] && <i className="pill">Hidden</i>}</summary>
        {form(r)}
        <div className="row">
          {pictures && <label className="btn small ghost pick">Add or change picture<input type="file" accept="image/*" aria-label={`Picture for ${r.title}`} onChange={(e) => { const f = e.target.files?.[0]; if (f) picture(r.id, f); e.target.value = ""; }} /></label>}
          <button className="link" onClick={() => remove(r)}>Delete</button>
        </div>
      </details>
    ))}
    {rows && !rows.length && <p className="empty">Nothing added yet. Until you add one, this section stays hidden on the website.</p>}
  </div>);
}
