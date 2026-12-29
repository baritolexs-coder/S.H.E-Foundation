import Link from "next/link";
import { Hero, Cta, List, Photo } from "@/components/ui";
import { PILLARS, INITIATIVES, ROADMAP, PROJECTS_DONE } from "@/lib/content";
import Archive from "@/components/Archive";
export const metadata = { title: "Our work", description: "Five pillars, signature projects and the 2027 programme calendar." };
export default function Work() {
  return (<>
    <Hero kicker="Our work" title="Five pillars, and room to grow." text="One project can sit under more than one pillar. They guide us; they do not limit us." slot="work" alt="A S.H.E session in progress" />
    <section id="pillars"><span id="programmes" />
      {PILLARS.map((p, i) => <Link href={`/work/${p.slug}`} key={p.slug} className="strip reveal"><Photo slot={p.slug} alt={p.theme} /><div><small>0{i + 1} · {p.theme}</small><h2>{p.name}</h2><p>{p.about}</p><span>Explore the programme →</span></div></Link>)}
    </section>
    <section id="projects" className="reveal"><p className="kicker">Projects</p><h2>Signature initiatives</h2><p>These are plans, not past achievements.</p><Archive items={INITIATIVES} />
      <h3>Completed projects</h3><List items={PROJECTS_DONE} empty="No completed projects are published yet. Each one will appear here with its records." /></section>
    <section id="calendar" className="reveal"><p className="kicker">Campaigns and calendar</p><h2>2027 at a glance</h2>
      <div className="road">{ROADMAP.map((r, i) => <article key={r.q}><b>0{i + 1}</b><small>{r.q}</small><h3>{r.title}</h3><ul>{r.items.map((x) => <li key={x}>{x}</li>)}</ul></article>)}</div>
      <p>Event dates and venues will be posted as they are confirmed.</p></section>
    <Cta title="Know a community that needs this?" text="Tell us about it, wherever it is." links={[["Propose a project", "/propose"], ["Volunteer", "/volunteer"]]} />
  </>);
}
