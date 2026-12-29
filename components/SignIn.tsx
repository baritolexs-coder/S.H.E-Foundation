"use client";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/client";
import Logo from "./Logo";

// Sign in, forgot password, and "set your password" for invited accounts.
export default function SignIn({ title, children }: { title: string; children: (s: Session, signOut: () => void) => React.ReactNode }) {
  const db = supabase();
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [setting, setSetting] = useState(false);
  const [email, setEmail] = useState(""), [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!db) return;
    // links from the invitation or reset email arrive with this in the address
    if (/type=(invite|recovery)/.test(location.hash)) setSetting(true);
    if (/error_description=/.test(location.hash)) setMsg("That link has expired or was already used. Choose “Forgot password” to get a new one.");
    db.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = db.auth.onAuthStateChange((e, s) => { setSession(s); if (e === "PASSWORD_RECOVERY") setSetting(true); });
    return () => data.subscription.unsubscribe();
  }, [db]);

  if (!db) return <section className="narrow portal"><h1>{title}</h1><p className="empty">Accounts are not switched on yet. Add the Supabase settings in Vercel, then redeploy.</p></section>;
  if (session === undefined) return <section className="narrow portal"><p>Loading…</p></section>;

  const run = async (ev: React.FormEvent) => {
    ev.preventDefault(); setBusy(true); setMsg("");
    if (setting && session) {
      if (password.length < 8) setMsg("Use at least 8 characters.");
      else { const { error } = await db.auth.updateUser({ password }); if (error) setMsg(error.message); else { setSetting(false); setPassword(""); } }
    } else {
      const { error } = await db.auth.signInWithPassword({ email, password });
      if (error) setMsg("That email and password do not match.");
    }
    setBusy(false);
  };
  const forgot = async () => {
    if (!email) return setMsg("Type your email first.");
    await db.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    setMsg("If that email has an account, a reset link is on its way.");
  };

  if (session && !setting) return <>{children(session, () => db.auth.signOut())}</>;
  return (
    <section className="signin">
      <form className="box" onSubmit={run}>
        <Logo />
        <h1>{setting ? "Set your password" : title}</h1>
        {!setting && <div className="field"><label htmlFor="em">Email</label><input id="em" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>}
        <div className="field"><label htmlFor="pw">{setting ? "New password" : "Password"}</label><input id="pw" type="password" autoComplete={setting ? "new-password" : "current-password"} required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        {msg && <p className="formerr" role="alert">{msg}</p>}
        <button className="btn" disabled={busy}>{busy ? "One moment…" : setting ? "Save password" : "Sign in"}</button>
        {!setting && <button type="button" className="link" onClick={forgot}>Forgot password?</button>}
      </form>
    </section>
  );
}
