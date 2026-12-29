"use client";
import Link from "next/link";
import { useState } from "react";

const WAYS = [
  { tab: "Give time", title: "Volunteer with us", text: "Apply once and you get your own account, where you can follow your application.", href: "/volunteer", cta: "Apply to volunteer" },
  { tab: "Partner", title: "Build with us", text: "Sponsor a project, offer resources or collaborate as an institution.", href: "/partner", cta: "Start a partnership" },
  { tab: "Donate", title: "Fund the work", text: "Pledge once or monthly towards supplies, training and outreach.", href: "/donate", cta: "Make a pledge" },
  { tab: "Join", title: "Become a member", text: "Learn with us, hear about opportunities first and help shape what we do.", href: "/membership", cta: "Join S.H.E" },
];

export default function Help() {
  const [on, setOn] = useState(0), w = WAYS[on];
  return (
    <section className="help-pick">
      <h2>How would you like to stand with her?</h2>
      <div className="choose" role="group" aria-label="Ways to help">{WAYS.map((x, i) => <button key={x.tab} aria-pressed={i === on} onClick={() => setOn(i)}>{x.tab}</button>)}</div>
      <div className="answer" key={w.tab}><h3>{w.title}</h3><p>{w.text}</p><Link className="btn light" href={w.href}>{w.cta}</Link></div>
    </section>
  );
}
