"use client";
import { useState } from "react";
import { FORMS, check, Field } from "@/lib/forms";

export default function Form({ id, preset = {} }: { id: string; preset?: Record<string, string> }) {
  const def = FORMS[id];
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Record<string, string | string[]>>(preset);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ reference: string; emailed?: boolean; account?: "sent" | "exists" | "failed" } | null>(null);
  const [trap, setTrap] = useState("");
  const set = (n: string, v: string | string[]) => { setData((d) => ({ ...d, [n]: v, ...(n === "amount" ? { gift: "" } : {}) })); setErrors((e) => ({ ...e, [n]: "" })); };

  if (done) return (
    <div className="success" role="status">
      <div className="seal">✓</div>
      <h3>{def.done}</h3>
      <p>Your reference</p><strong>{done.reference}</strong>
      {done.account === "sent" && <p className="acct"><b>Your volunteer account is ready.</b> Check your email (and spam folder) for the link to set your password.</p>}
      {done.account === "exists" && <p className="acct">You already have an account. <a href="/account">Sign in to follow your application</a>.</p>}
      {done.account === "failed" && <p className="acct">Your application is saved, but we could not send your account email yet. Our team will follow up.</p>}
      <p>{done.emailed ? "We have emailed you a copy of this reference." : "Please keep this reference. A screenshot is perfect."}</p>
    </div>
  );

  async function next(ev: React.FormEvent) {
    ev.preventDefault(); setMsg("");
    const bad: Record<string, string> = {};
    for (const f of def.steps[step].fields) { const e = check(f, data[f.name]); if (e) bad[f.name] = e; }
    setErrors(bad);
    if (Object.keys(bad).length) { setMsg("Please check the highlighted fields."); return; }
    if (step < def.steps.length - 1) { setStep(step + 1); return; }
    setBusy(true);
    try {
      const r = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ form: id, data, website: trap }) });
      const j = await r.json();
      if (r.ok) setDone(j); else { setErrors(j.errors || {}); setMsg(j.error || "Something went wrong."); }
    } catch { setMsg("No connection. Nothing was sent. Your answers are still here."); }
    setBusy(false);
  }

  const field = (f: Field) => {
    const uid = `${id}-${f.name}`, v = data[f.name] ?? "", err = errors[f.name];
    const a = { id: uid, "aria-invalid": !!err, "aria-describedby": err ? uid + "-e" : undefined };
    return (
      <div className={"field" + (err ? " bad" : "")} key={f.name}>
        {f.type === "consent" ? (
          <label className="tick"><input {...a} type="checkbox" checked={v === "yes"} onChange={(e) => set(f.name, e.target.checked ? "yes" : "")} /> <span>{f.label}</span></label>
        ) : f.type === "checks" ? (
          <fieldset><legend>{f.label}{f.required && " *"}</legend>{f.options!.map((o) => (
            <label className="chip" key={o}><input type="checkbox" checked={(v as string[]).includes?.(o) || false} onChange={(e) => { const cur = Array.isArray(v) ? v : []; set(f.name, e.target.checked ? [...cur, o] : cur.filter((x) => x !== o)); }} /><span>{o}</span></label>
          ))}</fieldset>
        ) : (<>
          <label htmlFor={uid}>{f.label}{f.required && " *"}</label>
          {f.type === "textarea" ? <textarea {...a} rows={4} maxLength={3000} value={v as string} onChange={(e) => set(f.name, e.target.value)} />
            : f.type === "select" ? <select {...a} value={v as string} onChange={(e) => set(f.name, e.target.value)}><option value="">Choose…</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
            : <input {...a} type={f.type || "text"} value={v as string} onChange={(e) => set(f.name, e.target.value)} />}
        </>)}
        {f.help && <small>{f.help}</small>}
        {err && <em id={uid + "-e"}>{err}</em>}
      </div>
    );
  };

  return (
    <form className={"form " + id} onSubmit={next} noValidate>
      {def.steps.length > 1 && (<>
        <div className="steps" aria-hidden>{def.steps.map((s, i) => <i key={s.title} className={i <= step ? "on" : ""} />)}</div>
        <p className="kicker">Step {step + 1} of {def.steps.length}: {def.steps[step].title}</p>
      </>)}
      {def.steps[step].fields.filter((f) => !f.hidden).map(field)}
      <input className="trap" tabIndex={-1} autoComplete="off" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} aria-hidden />
      {msg && <p className="formerr" role="alert">{msg}</p>}
      <div className="row">
        {step > 0 && <button type="button" className="btn ghost" onClick={() => setStep(step - 1)}>Back</button>}
        <button className="btn" disabled={busy}>{busy ? "Sending…" : step < def.steps.length - 1 ? "Continue" : def.submit}</button>
      </div>
    </form>
  );
}
