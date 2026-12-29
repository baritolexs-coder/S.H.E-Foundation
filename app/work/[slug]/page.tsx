import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero, Cta, Photo } from "@/components/ui";
import { PILLARS, INITIATIVES } from "@/lib/content";
export const generateStaticParams = () => PILLARS.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = PILLARS.find((x) => x.slug === slug);
  return { title: p?.name, description: p?.about };
}
export default async function Programme({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = PILLARS.find((x) => x.slug === slug); if (!p) notFound();
  const related = INITIATIVES.filter((i) => i.pillar === p.slug);
  return (<>
    <Hero kicker={`${p.name} · ${p.theme}`} title={p.line} text={p.about} slot={p.slug} alt={p.theme} />
    <section className="duo reveal">
      <article><p className="kicker">Objectives</p><ul className="ticks">{p.goals.map((g) => <li key={g}>{g}</li>)}</ul><p className="kicker">Who it is for</p><p>{p.who}</p></article>
      <article className="dark"><p className="kicker">Activities</p><ul className="ticks">{p.activities.map((g) => <li key={g}>{g}</li>)}</ul></article></section>
    <section className="reveal"><p className="kicker">Related projects</p><h2>Planned under {p.name}</h2>
      <div className="grid three">{related.map((r) => <article className="box tilt" key={r.name}><small>Planned · {r.quarter}</small><h3>{r.name}</h3><p>{r.text}</p></article>)}</div></section>
    <section className="gallery reveal">{[1, 2, 3].map((n) => <Photo key={n} slot={`${p.slug}-${n}`} alt={`${p.theme} photo ${n}`} />)}</section>
    <Cta title="Take part" text={p.join} links={[["Volunteer", "/volunteer"], ["Partner with us", "/partner"]]} />
    <p className="others">Other pillars: {PILLARS.filter((x) => x.slug !== p.slug).map((x) => <Link key={x.slug} href={`/work/${x.slug}`}>{x.name}</Link>)}</p>
  </>);
}
