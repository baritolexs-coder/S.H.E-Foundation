import Events from "@/components/Events";
import { Hero } from "@/components/ui";
import { getEvents, today } from "@/lib/live";

export const metadata = { title: "Outreaches and events", description: "Join a S.H.E Empowered outreach." };

export default async function P() {
  const all = await getEvents(), now = today();
  const next = all.filter((e) => !e.starts || e.starts >= now), past = all.filter((e) => e.starts && e.starts < now).reverse();
  return (<>
    <Hero kicker="Outreaches and events" title="Come with us." text="See what is coming up and put your name down." />
    {next.length ? <Events title="Coming up" events={next} /> : <section><p className="empty">No outreach is announced yet. Follow this page, or volunteer so we can reach you first.</p></section>}
    {past.length > 0 && <Events title="Past outreaches" events={past} past />}
  </>);
}
