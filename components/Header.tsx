"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 40);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  return (<>
    <Link href={SITE.announcement.href} className="announce">{SITE.announcement.text} <span>→</span></Link>
    <header className={"top" + (solid ? " solid" : "")}>
      <Link href="/" className="brand" aria-label="S.H.E Empowered home"><Logo /></Link>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="menu" className={open ? "open" : ""} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) { setOpen(false); (document.activeElement as HTMLElement)?.blur(); } }}>
        {NAV.map((n) => (
          <div className="navitem" key={n.label}>
            <Link href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>
            {n.children && <div className="drop">{n.children.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</div>}
          </div>
        ))}
        <div className="navbtns"><Link className="signlink" href="/account">Sign in</Link><Link className="btn small ghost" href="/membership">Join S.H.E</Link><Link className="btn small" href="/donate">Donate</Link></div>
      </nav>
    </header>
  </>);
}
