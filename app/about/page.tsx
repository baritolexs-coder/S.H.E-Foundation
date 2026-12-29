import { Hero, Photo, Cta } from "@/components/ui";
import { VALUES } from "@/lib/content";
export const metadata = { title: "About us", description: "Who S.H.E Empowered is, what we stand for and how we are governed." };
export default function About() {
  return (<>
    <Hero kicker="About us" title="Support. Heal. Empower." text="Three words, in the order they matter: stand with her, help her recover what was taken, then back her to lead." slot="about" alt="Women of the S.H.E community" />
    <section id="story" className="narrow reveal"><p className="kicker">Our story</p><h2>Why S.H.E exists</h2>
      <p>Talent is spread evenly among girls. Opportunity, safety and care are not. S.H.E Empowered was created to close some of that distance, one community at a time.</p>
      <p className="todo">To be added: how S.H.E Empowered started, who started it and when, in the founder&apos;s own words.</p></section>
    <section id="mission" className="duo reveal">
      <article><p className="kicker">Mission</p><h2>Empowering women and girls through education, awareness, growth, opportunity and support.</h2></article>
      <article className="dark"><p className="kicker">Vision</p><h2>Local impact. Global reach.</h2><p>A world where every woman has the opportunity to become all she can be.</p></article></section>
    <section id="values" className="reveal"><p className="kicker">Our values</p><h2>How we behave</h2>
      <ol className="values">{VALUES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
    <section id="leadership" className="reveal"><p className="kicker">Leadership and governance</p><h2>The people accountable</h2>
      <div className="grid three">{["Founder", "Executive team", "Advisers"].map((r, i) => <article className="box" key={r}><Photo slot={`leader-${i + 1}`} alt={r} /><h3>{r}</h3><p className="todo">Name and biography to be added</p></article>)}</div>
      <p>Our governance documents, registration details and policies will be published here once they are confirmed.</p></section>
    <Cta title="Stand with us" text="We are building the team now." links={[["Volunteer", "/volunteer"], ["Partner with us", "/partner"]]} />
  </>);
}
