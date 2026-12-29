"use client";
import { useState } from "react";
import type { Event } from "@/lib/live";
import Form from "./Form";

const when = (d: string | null) => (d ? new Date(d + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "Date to be announced");

export default function Events({ title, events, past = false }: { title: string; events: Event[]; past?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="events">
      <h2>{title}</h2>
      <ul>{events.map((e) => (
        <li key={e.id}>
          {e.image && <img src={e.image} alt="" loading="lazy" />}
          <div>
            <p className="kicker">{when(e.starts)}{e.place && ` · ${e.place}`}</p>
            <h3>{e.title}</h3>
            <p>{e.details}</p>
            {!past && (open === e.id
              ? <div className="box"><Form id="rsvp" preset={{ event: `${e.title}${e.starts ? ` (${e.starts})` : ""}` }} /></div>
              : <button className="btn" onClick={() => setOpen(e.id)}>Join this outreach</button>)}
          </div>
        </li>
      ))}</ul>
    </section>
  );
}
