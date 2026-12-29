import { Hero, Cta, List, Photo } from "@/components/ui";
import { STATS, PROJECTS_DONE, REPORTS } from "@/lib/content";
export const metadata = { title: "Our impact", description: "Verified records, outreach photographs and reports." };
export default function Impact() {
  return (<>
    <Hero kicker="Our impact" title="We count what changed." text="Attendance is only the start. Each project records who was reached, what was given, what changed and what we learned." />
    <section className="stats reveal">{STATS.map((s) => <div key={s.label} className="tilt"><strong>{s.value || "—"}</strong><span>{s.label}</span>{!s.value && <small>Awaiting verified records</small>}</div>)}</section>
    <section id="stories" className="reveal"><h2>Impact stories</h2><List items={PROJECTS_DONE} empty="Our first project stories will be published after the work is done and consent is given." /></section>
    <section id="gallery" className="reveal"><h2>Outreach gallery</h2><p>Photographs appear only with consent, and never in a way that exposes a child or a survivor.</p>
      <div className="gallery">{[1, 2, 3, 4, 5, 6].map((n) => <Photo key={n} slot={`outreach-${n}`} alt={`Outreach photo ${n}`} />)}</div></section>
    <section id="reports" className="reveal"><h2>Reports and publications</h2><List items={REPORTS} empty="Quarterly and annual reports will be available to download here. The first is planned for mid-2027." /></section>
    <Cta title="Help us write the first chapter" text="Early partners make the first projects possible." links={[["Partner with us", "/partner"], ["Donate", "/donate"]]} />
  </>);
}
