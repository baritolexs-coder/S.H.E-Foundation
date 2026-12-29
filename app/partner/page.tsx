import Form from "@/components/Form";
import { Hero } from "@/components/ui";
export const metadata = { title: "Partner with us", description: "Companies, schools, clinics, NGOs, funders, media and professionals: tell us what you have in mind." };
export default function P() {
  return (<>
    <Hero kicker="Partnership" title="Let us build something that lasts." text="Companies, schools, clinics, NGOs, funders, media and professionals: tell us what you have in mind." slot="partner" alt="Partner with us" />
    <section className="formwrap one"><div className="box"><Form id="partner" /></div></section>
  </>);
}
