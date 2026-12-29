"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/client";
import { FORMS } from "@/lib/forms";
import SignIn from "./SignIn";
import Pictures from "./Pictures";
import Editor from "./Editor";
import Contacts from "./Contacts";

type Sub = { id: number; reference: string; form: string; email: string | null; status: string; data: Record<string, string>; created_at: string };
type Staff = { user_id: string; email: string; name: string | null; role: string };
type Task = { id: number; title: string; assignee: string; due: string | null; done: boolean };
type Note = { id: number; body: string; author: string; created_at: string };
const STATUSES = ["Pending", "Reviewing", "Shortlisted", "Approved", "Declined"];
const KINDS: Record<string, string> = { volunteer: "Volunteers", partner: "Partnerships", propose: "Project proposals", donate: "Pledges and donors", contact: "Messages", newsletter: "Subscribers", rsvp: "Outreach sign-ups" };
const ROLES: Record<string, { title: string; line: string; forms: string[] }> = {
  founder: { title: "Founder's desk", line: "Everything, and your team.", forms: Object.keys(KINDS) },
  executive: { title: "Executive desk", line: "The whole organisation at a glance.", forms: Object.keys(KINDS) },
  projects: { title: "Project manager's desk", line: "Proposals and partners to turn into projects.", forms: ["propose", "partner", "rsvp"] },
  volunteers: { title: "Volunteer coordinator's desk", line: "The women and men raising their hands.", forms: ["volunteer", "rsvp"] },
  communications: { title: "Communications desk", line: "Messages and your newsletter audience.", forms: ["contact", "newsletter", "rsvp"] },
  finance: { title: "Finance desk", line: "Pledges. No money has been collected online.", forms: ["donate"] },
};
const labels = Object.fromEntries(Object.values(FORMS).flatMap((d) => d.steps.flatMap((s) => s.fields.map((f) => [f.name, f.type === "consent" ? "Consent" : f.label]))));
const CAN = { gifts: ["founder", "finance", "communications"], events: ["founder", "communications", "projects"] };
const who = (s: Sub) => s.data.name || s.email || s.reference;
const day = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

function csv(rows: Sub[]) {
  const keys = [...new Set(rows.flatMap((r) => Object.keys(r.data)))];
  // a leading = + - @ would run as a formula in a spreadsheet, so it is defused
  const cell = (v: unknown) => { let s = String(v ?? ""); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const out = [["reference", "form", "status", "date", ...keys], ...rows.map((r) => [r.reference, r.form, r.status, r.created_at, ...keys.map((k) => r.data[k])])].map((l) => l.map(cell).join(",")).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + out], { type: "text/csv" })); a.download = "she-records.csv"; a.click();
}

function Desk({ session, out }: { session: Session; out: () => void }) {
  const db = supabase()!;
  const [me, setMe] = useState<Staff | null | undefined>(undefined);
  const [subs, setSubs] = useState<Sub[]>([]), [team, setTeam] = useState<Staff[]>([]), [tasks, setTasks] = useState<Task[]>([]);
  const [log, setLog] = useState<{ id: number; actor: string; action: string; created_at: string }[]>([]);
  const [tab, setTab] = useState("Overview"), [kind, setKind] = useState(""), [q, setQ] = useState(""), [status, setStatus] = useState("");
  const [open, setOpen] = useState<Sub | null>(null), [notes, setNotes] = useState<Note[]>([]), [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const t = await db.from("staff").select("*").order("email");
    const list = (t.data || []) as Staff[];
    setTeam(list); setMe(list.find((s) => s.user_id === session.user.id) || null);
    const [s, k, a] = await Promise.all([
      db.from("submissions").select("*").order("created_at", { ascending: false }).limit(1000),
      db.from("tasks").select("*").order("done").order("due", { nullsFirst: false }),
      db.from("activity").select("*").order("id", { ascending: false }).limit(100),
    ]);
    if (s.error || k.error) setMsg("Some records could not be loaded. Refresh to try again.");
    setSubs((s.data || []) as Sub[]); setTasks((k.data || []) as Task[]); setLog(a.data || []);
  }, [db, session.user.id]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { setNotes([]); if (open) db.from("notes").select("*").eq("submission_id", open.id).order("id").then(({ data }) => setNotes((data || []) as Note[])); }, [open?.id, db]); // eslint-disable-line

  if (me === undefined) return <section className="portal"><p>Loading your desk…</p></section>;
  if (!me) return <section className="portal narrow"><h1>Team members only</h1><p>This account is not on the team. The founder can add you.</p><div className="row"><Link className="btn" href="/account">My account</Link><button className="btn ghost" onClick={out}>Sign out</button></div></section>;

  const role = ROLES[me.role], leader = me.role === "founder" || me.role === "executive";
  const tabs = ["Overview", "Records", "Tasks", ...(CAN.gifts.includes(me.role) ? ["Gifts"] : []), ...(CAN.events.includes(me.role) ? ["Events"] : []), ...(me.role === "founder" || me.role === "communications" ? ["Pictures", "Contacts"] : []), ...(me.role === "founder" ? ["Team"] : []), ...(leader ? ["Activity"] : [])];
  const current = kind || role.forms[0];
  const shown = subs.filter((s) => s.form === current && (!status || s.status === status) && JSON.stringify([s.reference, s.data]).toLowerCase().includes(q.toLowerCase()));
  const weekAgo = Date.now() - 7 * 864e5;
  const mine = tasks.filter((t) => t.assignee === me.user_id && !t.done);

  const change = async (s: Sub, next: string) => {
    const { error, data } = await db.from("submissions").update({ status: next }).eq("id", s.id).select();
    if (error || !data?.length) return setMsg("That change was not saved.");
    setMsg(""); setOpen((o) => (o?.id === s.id ? { ...s, status: next } : o)); load();
  };
  const act = async (p: PromiseLike<{ error: unknown }>) => { const { error } = await p; setMsg(error ? "That was not saved." : ""); load(); };
  const api = async (method: string, path: string, body?: object) => {
    const r = await fetch(path, { method, headers: { Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
    const j = await r.json().catch(() => ({})); setMsg(j.message || j.error || "Something went wrong."); load();
  };
  const form = (fn: (d: Record<string, string>) => void) => (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); fn(Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>); e.currentTarget.reset(); };

  return (
    <div className="desk">
      <aside>
        <p className="kicker">{me.name || me.email}</p>
        <nav>{tabs.map((t) => <button key={t} className={tab === t ? "on" : ""} onClick={() => { setTab(t); setOpen(null); }}>{t}</button>)}</nav>
        <button className="link" onClick={out}>Sign out</button>
      </aside>
      <section>
        <header><h1>{role.title}</h1><p>{role.line}</p></header>
        {msg && <p className="formerr" role="status">{msg}</p>}

        {tab === "Overview" && (<>
          <div className="tiles">{role.forms.map((f) => { const all = subs.filter((s) => s.form === f); return (
            <button key={f} onClick={() => { setKind(f); setTab("Records"); setStatus(""); }}>
              <strong>{all.length}</strong><span>{KINDS[f]}</span><small>{all.filter((s) => +new Date(s.created_at) > weekAgo).length} new this week</small>
            </button>); })}
            <button className="dark" onClick={() => setTab("Tasks")}><strong>{mine.length}</strong><span>My open tasks</span><small>Tap to see them</small></button>
          </div>
          <h2>Latest</h2>
          <ul className="rows">{subs.filter((s) => role.forms.includes(s.form)).slice(0, 8).map((s) => <li key={s.id}><button onClick={() => { setKind(s.form); setTab("Records"); setOpen(s); }}><b>{who(s)}</b><span>{KINDS[s.form]}</span><i className={"pill s-" + s.status}>{s.status}</i><small>{day(s.created_at)}</small></button></li>)}</ul>
          {!subs.length && <p className="empty">Nothing has come in yet.</p>}
        </>)}

        {tab === "Records" && (<>
          <div className="filters">
            <select aria-label="Type" value={current} onChange={(e) => { setKind(e.target.value); setOpen(null); }}>{role.forms.map((f) => <option key={f} value={f}>{KINDS[f]}</option>)}</select>
            <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Any status</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
            <input type="search" placeholder="Search name, city, skill…" aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} />
            <button onClick={() => csv(shown)} disabled={!shown.length}>Export CSV</button>
          </div>
          {open ? (
            <article className="box detail">
              <button className="link" onClick={() => setOpen(null)}>← Back to list</button>
              <h2>{who(open)}</h2>
              <p><small>{open.reference} · {day(open.created_at)}</small></p>
              <label>Status <select value={open.status} onChange={(e) => change(open, e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
              <dl>{Object.entries(open.data).filter(([k, v]) => v && k !== "consent").map(([k, v]) => <div key={k}><dt>{labels[k] || k}</dt><dd>{v}</dd></div>)}</dl>
              <h3>Private team notes</h3>
              {notes.map((n) => <p key={n.id} className="note">{n.body}<small>{n.author} · {day(n.created_at)}</small></p>)}
              <form className="inline" onSubmit={form(async (d) => { const { data, error } = await db.from("notes").insert({ submission_id: open.id, body: d.body }).select(); if (error) setMsg("Note not saved."); else setNotes((n) => [...n, ...(data as Note[])]); })}><input name="body" required maxLength={2000} placeholder="Add a note" aria-label="Note" /><button className="btn small">Add</button></form>
            </article>
          ) : (<>
            <ul className="rows">{shown.map((s) => <li key={s.id}><button onClick={() => setOpen(s)}><b>{who(s)}</b><span>{s.data.city || s.data.organisation || s.data.project || s.data.subject || (s.data.amount && "₦" + Number(s.data.amount).toLocaleString("en-NG")) || s.email}</span><i className={"pill s-" + s.status}>{s.status}</i><small>{day(s.created_at)}</small></button></li>)}</ul>
            {!shown.length && <p className="empty">No records match.</p>}
          </>)}
        </>)}

        {tab === "Tasks" && (<>
          <form className="filters" onSubmit={form((d) => act(db.from("tasks").insert({ title: d.title, assignee: d.assignee || me.user_id, due: d.due || null })))}>
            <input name="title" required maxLength={300} placeholder="New task" aria-label="Task" />
            {leader && <select name="assignee" aria-label="Assign to" defaultValue={me.user_id}>{team.map((t) => <option key={t.user_id} value={t.user_id}>{t.name || t.email}</option>)}</select>}
            <input name="due" type="date" aria-label="Due date" />
            <button className="btn small">Add task</button>
          </form>
          <ul className="rows tasks">{tasks.map((t) => <li key={t.id} className={t.done ? "done" : ""}>
            <label><input type="checkbox" checked={t.done} onChange={(e) => act(db.from("tasks").update({ done: e.target.checked }).eq("id", t.id))} /> <b>{t.title}</b></label>
            <span>{t.assignee === me.user_id ? "Me" : team.find((m) => m.user_id === t.assignee)?.name || team.find((m) => m.user_id === t.assignee)?.email}</span>
            <small>{t.due ? "Due " + day(t.due) : ""}</small>
            <button className="link" onClick={() => act(db.from("tasks").delete().eq("id", t.id))}>Remove</button>
          </li>)}</ul>
          {!tasks.length && <p className="empty">No tasks yet.</p>}
        </>)}

        {tab === "Team" && me.role === "founder" && (<>
          <form className="filters" onSubmit={form((d) => api("POST", "/api/team", d))}>
            <input name="name" required placeholder="Name" aria-label="Name" />
            <input name="email" type="email" required placeholder="Email" aria-label="Email" />
            <select name="role" aria-label="Role" defaultValue="executive">{Object.entries(ROLES).map(([k, r]) => <option key={k} value={k}>{r.title}</option>)}</select>
            <button className="btn small">Add to team</button>
          </form>
          <ul className="rows tasks">{team.map((t) => <li key={t.user_id}><b>{t.name || t.email}</b><span>{t.email}</span><i className="pill">{ROLES[t.role].title}</i>{t.user_id !== me.user_id && <button className="link" onClick={() => confirm(`Remove ${t.email} from the team?`) && api("DELETE", `/api/team?id=${t.user_id}`)}>Remove</button>}</li>)}</ul>
        </>)}

        {tab === "Pictures" && <Pictures session={session} />}

        {(tab === "Gifts" || tab === "Events") && <Editor key={tab} kind={tab === "Gifts" ? "gifts" : "events"} session={session} pictures={me.role === "founder" || me.role === "communications"} />}

        {tab === "Contacts" && <Contacts session={session} />}

        {tab === "Activity" && leader && (<ul className="rows tasks">{log.map((l) => <li key={l.id}><b>{l.action}</b><span>{l.actor || "Set up"}</span><small>{day(l.created_at)}</small></li>)}</ul>)}
      </section>
    </div>
  );
}
export default function Team() {
  return <SignIn title="Team sign in">{(s, out) => <Desk session={s} out={out} />}</SignIn>;
}
