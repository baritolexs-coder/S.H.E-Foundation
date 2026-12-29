"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/client";
import { SITE } from "@/lib/site";
import SignIn from "./SignIn";

type App = { reference: string; form: string; status: string; created_at: string };
const NAMES: Record<string, string> = { volunteer: "Volunteer application", partner: "Partnership enquiry", propose: "Project proposal", donate: "Donation pledge", contact: "Message", rsvp: "Outreach sign-up" };
const NEXT: Record<string, string> = { Pending: "We have it. A coordinator will read it soon.", Reviewing: "Someone is reading it now.", Shortlisted: "You are on our shortlist. Watch your email.", Approved: "Welcome aboard. We will send your next steps.", Declined: "We cannot take this one forward right now. Thank you for offering." };

function Mine({ session, out }: { session: Session; out: () => void }) {
  const [apps, setApps] = useState<App[] | null>(null), [staff, setStaff] = useState(false), [err, setErr] = useState("");
  useEffect(() => {
    const db = supabase()!;
    db.rpc("my_applications").then(({ data, error }) => { if (error) setErr("We could not load your applications."); else setApps(data as App[]); });
    db.rpc("my_role").then(({ data }) => setStaff(!!data));
  }, [session.user.id]);
  return (
    <section className="portal narrow">
      <p className="kicker">My S.H.E account</p>
      <h1>Hello, {(session.user.user_metadata?.full_name as string)?.split(" ")[0] || "sister"}.</h1>
      <div className="row"><button className="btn ghost small" onClick={out}>Sign out</button>{staff && <Link className="btn small" href="/team">Open team dashboard</Link>}</div>
      {err && <p className="formerr">{err}</p>}
      {apps?.map((a) => (
        <article className="box app" key={a.reference}>
          <span className={"pill s-" + a.status}>{a.status}</span>
          <h3>{NAMES[a.form]}</h3>
          <p>{NEXT[a.status]}</p>
          <small>{a.reference} · {new Date(a.created_at).toLocaleDateString("en-GB")}</small>
        </article>
      ))}
      {apps && !apps.length && <p className="empty">No applications yet. <Link href="/volunteer">Apply to volunteer</Link>.</p>}
      <p className="row"><a className="btn ghost small" href={SITE.memberPortal} target="_blank" rel="noopener">Become a member ↗</a></p>
    </section>
  );
}
export default function Account() {
  return <SignIn title="My S.H.E account">{(s, out) => <Mine session={s} out={out} />}</SignIn>;
}
