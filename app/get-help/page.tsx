import LeaveQuickly from "@/components/LeaveQuickly";
import { Hero } from "@/components/ui";
export const metadata = { title: "Get help", description: "Emergency and support contacts in Lagos and Nigeria." };
export default function P() {
  return (<>
    <LeaveQuickly />
    <Hero kicker="Get help" title="You deserve to be safe." text="S.H.E Empowered is not an emergency or counselling service. These services are run by others and can help you directly." />
    <section className="grid three">
      <article className="box help"><small>Immediate danger, Nigeria</small><h2><a href="tel:112">112</a></h2><p>National emergency number.</p></article>
      <article className="box help"><small>Domestic or sexual violence, Lagos</small><h2><a href="tel:08000333333">08000 333 333</a></h2><p>Toll-free line of the Lagos State Domestic and Sexual Violence Agency (DSVA).</p></article>
      <article className="box help"><small>DSVA on WhatsApp</small><h2><a href="https://wa.me/2349169848920">0916 984 8920</a></h2><p>Or visit <a href="https://lagosdsva.org">lagosdsva.org</a>.</p></article>
    </section>
    <section className="narrow"><h2>What we can do</h2><p>We can share information about where to find support. We cannot promise emergency response, shelter, legal representation or professional counselling.</p><p>Outside Lagos, call 112 or contact your local emergency services.</p><p>If someone may be checking your phone, remember that your browser keeps a history of pages you visit.</p></section>
  </>);
}
