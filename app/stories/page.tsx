import { Hero, List } from "@/components/ui";
import { OPPORTUNITIES, NEWS } from "@/lib/content";
import Journal from "@/components/Journal";
export const metadata = { title: "Stories and resources", description: "The S.H.E Journal, educational resources, opportunities and news." };
export default function P() {
  return (<>
    <Hero kicker="Stories and resources" title="Read, learn, apply." text="Articles and women's stories, plain-language resources and opportunities we have checked." slot="stories" alt="A woman reading" />
    <section id="journal" className="reveal"><h2>The S.H.E Journal</h2><Journal /></section>
    <section id="resources" className="reveal"><h2>Educational resources</h2><div className="grid three">
      {[["Periods and your health", "World Health Organization: menstrual health", "https://www.who.int/health-topics/menstrual-health"], ["Violence against women", "World Health Organization fact sheet", "https://www.who.int/news-room/fact-sheets/detail/violence-against-women"], ["Support in Lagos", "Lagos State Domestic and Sexual Violence Agency", "https://lagosdsva.org"]].map(([t, d, u]) => <a className="box tilt" key={u} href={u} target="_blank" rel="noopener"><h3>{t}</h3><p>{d}</p><span>Visit ↗</span></a>)}</div></section>
    <section id="opportunities" className="reveal"><h2>Opportunities board</h2><List items={OPPORTUNITIES} empty="Verified scholarships, internships, grants and fellowships will be listed here." /></section>
    <section id="news" className="reveal"><h2>News and updates</h2><List items={NEWS} empty="No announcements yet." /></section>
  </>);
}
