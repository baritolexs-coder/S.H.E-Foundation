"use client";
import { useState } from "react";
import { JOURNAL } from "@/lib/content";
const CATS = ["All", "Stories", "Health", "Safety", "Money", "Leadership"];
export default function Journal() {
  const [q, setQ] = useState(""), [c, setC] = useState("All");
  const shown = JOURNAL.filter((p) => (c === "All" || p.category === c) && (p.title + p.summary).toLowerCase().includes(q.toLowerCase()));
  return (<>
    <div className="filters"><input type="search" placeholder="Search the Journal" aria-label="Search the Journal" value={q} onChange={(e) => setQ(e.target.value)} />
      <div>{CATS.map((x) => <button key={x} className={c === x ? "on" : ""} onClick={() => setC(x)}>{x}</button>)}</div></div>
    {shown.length ? <div className="grid three">{shown.map((p) => <article className="box" key={p.title}><small>{p.category} · {p.date}</small><h3>{p.title}</h3><p>{p.summary}</p>{p.link && <a href={p.link}>Read →</a>}</article>)}</div> : <p className="empty">The first Journal articles are being written.</p>}
  </>);
}
