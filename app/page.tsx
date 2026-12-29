import Link from "next/link";
import Words from "@/components/Words";
import Help from "@/components/Help";
import Gifts from "@/components/Gifts";
import Events from "@/components/Events";
import { getGifts, getEvents, today } from "@/lib/live";
import { PILLARS, INITIATIVES } from "@/lib/content";
import { photo } from "@/lib/photos-server";

export default async function Home() {
  const f = INITIATIVES[0];
  const images = await Promise.all(["home-support", "home-heal", "home-empower"].map(photo));
  const cards = await Promise.all(PILLARS.map((p) => photo(p.slug)));
  const featured = await photo("featured");
  const gifts = await getGifts();
  const upcoming = (await getEvents()).filter((e) => !e.starts || e.starts >= today());
  return (<>
    <section className="home-hero">
      <div>
        <p className="kicker">S.H.E Empowered</p>
        <h1>Her voice.<br />Her future.<br /><em>Her power.</em></h1>
        <p className="lead">An independent organisation for women and girls, creating room for them to learn, heal and lead.</p>
        <div className="row"><Link className="btn" href="/volunteer">Volunteer</Link><Link className="btn ghost" href="/about">Our story</Link></div>
      </div>
      <Words images={images} />
    </section>

    <section className="five">
      <div><h2>What we work on</h2><p>Five areas. Tap one to read more.</p></div>
      <div>
        {PILLARS.map((p, i) => (
          <details key={p.slug} name="pillar" open={i === 0} className={`c${i}`}>
            <summary><span>{p.name}</span><small>{p.theme}</small></summary>
            {cards[i] && <img src={cards[i]!} alt={p.theme} loading="lazy" />}
            <p>{p.about}</p>
            <Link href={`/work/${p.slug}`}>See the programme →</Link>
          </details>
        ))}
      </div>
    </section>

    <section className="upnext">
      {featured && <img src={featured} alt={f.name} loading="lazy" />}
      <p className="kicker">Next · Planned for {f.quarter}</p>
      <h2>{f.name}</h2>
      <p className="lead">{f.text}</p>
      <Link className="more" href="/work/hercare">About HERCARE →</Link>
    </section>

    {upcoming.length > 0 && <Events title="Join our next outreach" events={upcoming.slice(0, 3)} />}

    <Gifts gifts={gifts} />

    <Help />
  </>);
}
