import Link from "next/link";
import { photo } from "@/lib/photos-server";
import type { Post } from "@/lib/content";

// Shows the picture for a slot: uploaded from the dashboard, else public/photos/<slot>.jpg, else a placeholder.
export async function Photo({ slot, alt, className = "" }: { slot: string; alt: string; className?: string }) {
  const src = await photo(slot);
  return (
    <div className={`photo ${className}`} data-parallax>
      {src ? <img src={src} alt={alt} loading="lazy" /> : (
        <div className="ph" role="img" aria-label={`Photo to be added: ${alt}`}><img src="/logo/she-light.svg" alt="" /><span>Photo to be added<br />{alt}</span></div>
      )}
    </div>
  );
}
export function Hero({ kicker, title, text, slot, alt, children }: { kicker: string; title: string; text: string; slot?: string; alt?: string; children?: React.ReactNode }) {
  return (
    <section className={"phero" + (slot ? " split" : "")}>
      <div><p className="kicker">{kicker}</p><h1>{title}</h1><p className="lead">{text}</p>{children}</div>
      {slot && <Photo slot={slot} alt={alt || title} className="arch" />}
    </section>
  );
}
export function List({ items, empty }: { items: Post[]; empty: string }) {
  if (!items.length) return <p className="empty">{empty}</p>;
  return <div className="grid three">{items.map((p) => <article className="box tilt" key={p.title}><small>{p.category} · {p.date}</small><h3>{p.title}</h3><p>{p.summary}</p>{p.link && <a href={p.link}>Open →</a>}</article>)}</div>;
}
export function Cta({ title, text, links }: { title: string; text: string; links: [string, string][] }) {
  return <section className="cta reveal"><h2>{title}</h2><p>{text}</p><div className="row">{links.map(([l, h], i) => <Link key={h} className={"btn " + (i ? "ghost light" : "gold")} href={h}>{l}</Link>)}</div></section>;
}
