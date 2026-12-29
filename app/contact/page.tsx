import { getContacts } from "@/lib/contacts";
import Link from "next/link";
import Form from "@/components/Form";
import { Hero } from "@/components/ui";
export const metadata = { title: "Contact us" };
export default async function P() {
  const c = await getContacts();
  return (<>
    <Hero kicker="Contact" title="Say hello." text="Questions, ideas, media and everything in between." />
    <section className="formwrap"><aside><h2>Other ways</h2>
      <p>{c.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : <span className="todo">Official email to be added</span>}</p>
      <p>{c.whatsapp ? <a href={`https://wa.me/${c.whatsapp}`}>Chat on WhatsApp</a> : <span className="todo">Official WhatsApp to be added</span>}</p>
      <p>Need support with your safety? Go to <Link href="/get-help">Get help</Link>.</p></aside><div className="box"><Form id="contact" /></div></section>
  </>);
}
