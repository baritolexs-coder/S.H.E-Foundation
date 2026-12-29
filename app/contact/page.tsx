import Link from "next/link";
import Form from "@/components/Form";
import { Hero } from "@/components/ui";
import { SITE } from "@/lib/site";
export const metadata = { title: "Contact us" };
export default function P() {
  return (<>
    <Hero kicker="Contact" title="Say hello." text="Questions, ideas, media and everything in between." />
    <section className="formwrap"><aside><h2>Other ways</h2>
      <p>{SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <span className="todo">Official email to be added</span>}</p>
      <p>{SITE.whatsapp ? <a href={`https://wa.me/${SITE.whatsapp}`}>Chat on WhatsApp</a> : <span className="todo">Official WhatsApp to be added</span>}</p>
      <p>Need support with your safety? Go to <Link href="/get-help">Get help</Link>.</p></aside><div className="box"><Form id="contact" /></div></section>
  </>);
}
