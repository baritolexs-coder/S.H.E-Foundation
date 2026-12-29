"use client";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/client";

const FIELDS = [
  ["email", "Official email", "hello@yourdomain.org"],
  ["whatsapp", "WhatsApp number", "0801 234 5678"],
  ["instagram", "Instagram", "@yourname or the full link"],
  ["linkedin", "LinkedIn", "paste the full link"],
  ["x", "X", "@yourname or the full link"],
  ["tiktok", "TikTok", "@yourname or the full link"],
] as const;
const HANDLE: Record<string, string> = { instagram: "https://instagram.com/", x: "https://x.com/", tiktok: "https://tiktok.com/@" };

// Turns what a person naturally types into what the website needs.
function tidy(name: string, raw: string) {
  const v = raw.trim();
  if (!v) return "";
  if (name === "email") return v;
  if (name === "whatsapp") { const d = v.replace(/\D/g, ""); return d.startsWith("0") ? "234" + d.slice(1) : d; }
  if (/^https?:\/\//i.test(v)) return v.replace(/^https?:\/\//i, "https://");
  if (/^(www\.)?[a-z]+\.com\//i.test(v)) return "https://" + v;
  return HANDLE[name] ? HANDLE[name] + v.replace(/^@/, "") : "https://" + v;
}

export default function Contacts({ session }: { session: Session }) {
  const [row, setRow] = useState<Record<string, string> | null>(null);
  const [msg, setMsg] = useState("");
  const load = async () => {
    const { data, error } = await supabase()!.from("contacts").select("*").eq("id", 1).single();
    if (error) setMsg("Could not load. Run supabase/add-contacts.sql in Supabase, then reload.");
    else setRow(data);
  };
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const next = Object.fromEntries(FIELDS.map(([n]) => [n, tidy(n, String(d.get(n) ?? ""))]));
    const { data, error } = await supabase()!.from("contacts").update(next).eq("id", 1).select();
    if (error || !data?.length) { setMsg("That did not save. Check the email address and links, then try again."); return; }
    await fetch("/api/refresh", { method: "POST", headers: { Authorization: `Bearer ${session.access_token}` } }).catch(() => null);
    setRow(data[0]); setMsg("Saved. The website now shows these.");
  }

  return (<div className="editor">
    {msg && <p className="formerr" role="status">{msg}</p>}
    {row && <form className="box" key={JSON.stringify(row)} onSubmit={save}>
      {FIELDS.map(([n, label, hint]) => <label className="field" key={n}><span>{label}</span><input name={n} defaultValue={row[n]} placeholder={hint} autoCapitalize="none" /></label>)}
      <p>Leave a box empty if you do not have it yet. These are public, so use the organisation&apos;s own email and number, not your personal ones.</p>
      <button className="btn small">Save</button>
    </form>}
  </div>);
}
