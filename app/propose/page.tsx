import Form from "@/components/Form";
import { Hero } from "@/components/ui";
export const metadata = { title: "Propose a project", description: "Show us where support is needed, in any state or country." };
export default function P() {
  return (<>
    <Hero kicker="Propose a project" title="You know your community best." text="Show us where support is needed, in any state or country." slot="propose" alt="Propose a project" />
    <section className="formwrap one"><div className="box"><Form id="propose" /></div></section>
  </>);
}
