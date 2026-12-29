import Donate from "@/components/Donate";
import Gifts from "@/components/Gifts";
import { getGifts } from "@/lib/live";
import { Hero } from "@/components/ui";
export const metadata = { title: "Donate", description: "Pledge support for S.H.E Empowered programmes." };
export default async function P() {
  const gifts = await getGifts();
  return (<>
    <Hero kicker="Donate" title="Give her a head start." text="Your support goes towards supplies, training and outreach. We will publish what was received and how it was used in our reports." slot="donate" alt="Supplies ready for an outreach" />
    <Gifts gifts={gifts} />
    <section className="formwrap" id="give"><aside><h2>Before you give</h2><p><strong>Online payment is not switched on yet.</strong> This form records a pledge. No money is taken and no card details are asked for.</p><p>Please do not send money to any account that claims to be ours unless we have confirmed it to you from our official contact.</p></aside><Donate gifts={gifts.map(({ id, title, amount }) => ({ id, title, amount }))} /></section>
  </>);
}
