"use client";
import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/client";
import { BUCKET, PHOTO_GROUPS } from "@/lib/photos";
import { shrink } from "@/lib/shrink";

function Tile({ slot, label, version, busy, onPick, onReset }: { slot: string; label: string; version?: number; busy: boolean; onPick: (f: File) => void; onReset: () => void }) {
  const [missing, setMissing] = useState(false);
  const src = version ? `${supabase()!.storage.from(BUCKET).getPublicUrl(slot).data.publicUrl}?v=${version}` : `/photos/${slot}.jpg`;
  useEffect(() => setMissing(false), [src]);
  return (
    <li className="pic">
      <div>{missing ? <span>No picture yet</span> : <img src={src} alt="" loading="lazy" onError={() => setMissing(true)} />}</div>
      <b>{label}</b>
      <label className="btn small">{busy ? "Uploading…" : "Change"}
        <input type="file" accept="image/*" disabled={busy} aria-label={`Change ${label}`} onChange={(e) => { const f = e.target.files?.[0]; if (f) onPick(f); e.target.value = ""; }} />
      </label>
      {version && <button className="link" onClick={onReset}>Back to original</button>}
    </li>
  );
}

export default function Pictures({ session }: { session: Session }) {
  const bucket = supabase()!.storage.from(BUCKET);
  const [have, setHave] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(""), [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const { data, error } = await supabase()!.storage.from(BUCKET).list("", { limit: 500 });
    if (error) return setMsg("Could not load pictures. Check that the database setup was run.");
    setHave(Object.fromEntries((data || []).map((f) => [f.name, Date.parse(f.updated_at || "") || 1])));
  }, []);
  useEffect(() => { load(); }, [load]);

  const done = async (ok: boolean, good: string, slot: string) => {
    if (ok) await fetch("/api/refresh", { method: "POST", headers: { Authorization: `Bearer ${session.access_token}` } }).catch(() => null);
    await load(); setBusy("");
    setMsg(ok ? good : `That did not save (${slot}). Please try again.`);
  };
  const pick = async (slot: string, file: File) => {
    setBusy(slot); setMsg("");
    try {
      const { error } = await bucket.upload(slot, await shrink(file), { upsert: true, contentType: "image/jpeg", cacheControl: "60" });
      done(!error, "Saved. The website now shows your new picture.", slot);
    } catch { setBusy(""); setMsg("That file could not be read as a picture. Try a JPG or PNG."); }
  };
  const reset = async (slot: string) => {
    if (!confirm("Remove your uploaded picture and go back to the original?")) return;
    setBusy(slot);
    const { data, error } = await bucket.remove([slot]);
    done(!error && !!data?.length, "Back to the original.", slot);
  };

  return (<>
    <p className="acct">These pictures are public. Only upload photos of people who agreed to appear, with a parent or guardian’s consent for anyone under 18.</p>
    {msg && <p className="formerr" role="status">{msg}</p>}
    {PHOTO_GROUPS.map(([group, slots]) => (<div key={group}>
      <h2>{group}</h2>
      <ul className="pics">{slots.map(([slot, label]) => <Tile key={slot} slot={slot} label={label} version={have[slot]} busy={busy === slot} onPick={(f) => pick(slot, f)} onReset={() => reset(slot)} />)}</ul>
    </div>))}
  </>);
}
