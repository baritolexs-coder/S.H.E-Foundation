"use client";
import { useState } from "react";
import { INITIATIVES, PILLARS } from "@/lib/content";

export default function Archive({ items }: { items: typeof INITIATIVES }) {
  const [q, setQ] = useState(""), [pillar, setPillar] = useState("");
  const shown = items.filter((i) => (!pillar || i.pillar === pillar) && (i.name + i.text).toLowerCase().includes(q.toLowerCase()));
  return (<>
    <div className="filters">
      <input type="search" placeholder="Search projects" aria-label="Search projects" value={q} onChange={(e) => setQ(e.target.value)} />
      <select aria-label="Filter by pillar" value={pillar} onChange={(e) => setPillar(e.target.value)}><option value="">All pillars</option>{PILLARS.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select>
    </div>
    <div className="grid three">{shown.map((i) => <article className="box tilt" key={i.name}><small>Planned · {i.quarter}</small><h3>{i.name}</h3><p>{i.text}</p></article>)}</div>
    {!shown.length && <p className="empty">Nothing matches that search.</p>}
  </>);
}
