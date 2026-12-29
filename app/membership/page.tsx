import { Hero, Cta } from "@/components/ui";
import { SITE } from "@/lib/site";
export const metadata = { title: "Become a member", description: "Join the S.H.E Empowered community." };
export default function P() {
  return (<>
    <Hero kicker="Membership" title="Join the sisterhood." text="Members are the community at the heart of S.H.E: learning together, hearing about opportunities first and helping shape what we do." slot="membership" alt="S.H.E members together">
      <div className="row"><a className="btn" href={SITE.memberPortal} target="_blank" rel="noopener">Open member registration ↗</a></div>
      <p><small>Opens our registration portal in a new tab. Four short steps, then an invitation to the WhatsApp community.</small></p>
    </Hero>
    <section className="grid three reveal">{[["Community", "Meet women who are building, studying and leading."], ["Opportunities", "Hear about programmes, training and openings."], ["A voice", "Suggest what S.H.E should work on next."]].map(([t, d]) => <article className="box tilt" key={t}><h3>{t}</h3><p>{d}</p></article>)}</section>
    <Cta title="Rather help than join?" text="Volunteering is a separate journey, and membership is not required." links={[["Volunteer", "/volunteer"], ["Donate", "/donate"]]} />
  </>);
}
