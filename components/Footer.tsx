import Link from "next/link";
import { SITE } from "@/lib/site";
import Form from "./Form";
import Logo from "./Logo";

export default function Footer() {
  const socials = ([["Instagram", SITE.instagram], ["LinkedIn", SITE.linkedin], ["X", SITE.x], ["TikTok", SITE.tiktok]] as const).filter(([, u]) => u);
  return (
    <footer className="foot">
      <section className="news"><div><h2>Letters from S.H.E</h2><p>Programme news, opportunities and ways to help. No noise.</p></div><Form id="newsletter" /></section>
      <div className="cols">
        <div><Logo light /><p>{SITE.motto}</p><p>Local impact. Global reach.</p></div>
        <div><h4>Explore</h4><Link href="/about">About us</Link><Link href="/work">Our work</Link><Link href="/impact">Our impact</Link><Link href="/stories">Stories and resources</Link></div>
        <div><h4>Get involved</h4><Link href="/volunteer">Volunteer</Link><Link href="/events">Join an outreach</Link><Link href="/membership">Become a member</Link><Link href="/partner">Partner with us</Link><Link href="/propose">Propose a project</Link><Link href="/donate">Donate</Link></div>
        <div><h4>Reach us</h4>
          {SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <span className="todo">Official email to be added</span>}
          {SITE.whatsapp ? <a href={`https://wa.me/${SITE.whatsapp}`}>WhatsApp us</a> : <span className="todo">WhatsApp number to be added</span>}
          {socials.length ? socials.map(([l, u]) => <a key={l} href={u}>{l}</a>) : <span className="todo">Social links to be added</span>}
          <Link href="/account">My account</Link><Link href="/team">Team sign in</Link><Link href="/contact">Contact form</Link><Link href="/get-help">Get help</Link></div>
      </div>
      <div className="legal"><span>© {new Date().getFullYear()} S.H.E Empowered</span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/safeguarding">Safeguarding</Link></div>
    </footer>
  );
}
