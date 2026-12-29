import { Hero } from "@/components/ui";
export const metadata = { title: "Safeguarding Policy" };
export default function P() {
  return (<>
    <Hero kicker="Policy" title="Safeguarding Policy" text="Working draft. It must be reviewed and approved before launch." />
    <section className="narrow">
<h2>Our commitment</h2><p>Everyone who meets S.H.E Empowered, especially children and vulnerable people, should be safe from harm, abuse and exploitation.</p>
<h2 id="code">Code of conduct for volunteers and staff</h2><ul className="ticks"><li>Never be alone and out of sight with a child.</li><li>No private messaging or social media contact with a child.</li><li>No romantic or sexual conduct with any beneficiary.</li><li>Do not give or accept money or gifts privately.</li><li>Photograph only with consent from the person, and from a guardian for a child.</li><li>Keep what people tell you private, and pass safety concerns to the safeguarding lead at once. Do not promise secrecy.</li></ul>
<h2>Reporting a concern</h2><p>If someone is in immediate danger, call 112. In Lagos, the DSVA toll-free line is 08000 333 333.</p>
<p className="todo">To be added: the name and contact of the S.H.E safeguarding lead, and the steps and timelines for handling a report.</p>
    </section>
  </>);
}
