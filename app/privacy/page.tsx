import { Hero } from "@/components/ui";
export const metadata = { title: "Privacy Policy" };
export default function P() {
  return (<>
    <Hero kicker="Policy" title="Privacy Policy" text="Working draft. It must be reviewed and approved before launch." />
    <section className="narrow">
<h2>What we collect</h2><p>Only what you type into our forms: contact details and your answers. We do not use advertising trackers or analytics cookies.</p>
<h2>Accounts</h2><p>Volunteer applicants get an account at the email they give, so they can follow their application. Ask us to delete it at any time.</p>
<h2>Why</h2><p>To answer you, run volunteering and partnerships, and send the newsletter if you ask for it.</p>
<h2>Who sees it</h2><p>Authorised members of the S.H.E Empowered team, and the services that store and send data for us (hosting, database and email). We do not sell personal data.</p>
<h2>Photographs and stories</h2><p>These need their own separate consent, which can be withdrawn.</p>
<h2>Children</h2><p>Our forms are for adults. A parent or guardian should contact us for anyone under 18.</p>
<h2>Your choices</h2><p>You may ask to see, correct or delete your data through the Contact page. Nigeria&apos;s Data Protection Act 2023 gives you rights over your personal data.</p>
<p>If you sign in, your browser keeps you signed in until you sign out.</p>
<p className="todo">To be added: registered name, address, data contact and how long records are kept.</p>
    </section>
  </>);
}
