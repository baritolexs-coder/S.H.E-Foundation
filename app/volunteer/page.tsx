import Form from "@/components/Form";
import { Hero } from "@/components/ui";
export const metadata = { title: "Volunteer", description: "Apply to volunteer with S.H.E Empowered, in person or remotely." };
export default function P() {
  return (<>
    <Hero kicker="Volunteer" title="Whatever you are good at, there is a seat." text="Teachers, designers, health workers, writers, organisers, students. You do not need to be a member to volunteer." slot="volunteer" alt="Volunteers at work" />
    <section className="formwrap"><aside><h2>What to expect</h2><ol><li>You send this form. We create your account and email you a link to set your password.</li><li>Sign in under “My account” to follow your application.</li><li>A coordinator reviews it.</li><li>If there is a fit, we talk and share the code of conduct.</li><li>You are briefed before any work with girls or vulnerable people, and checks may apply.</li></ol></aside><div className="box"><Form id="volunteer" /></div></section>
  </>);
}
