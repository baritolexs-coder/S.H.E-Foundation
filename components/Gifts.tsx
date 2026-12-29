import type { Gift } from "@/lib/live";

export default function Gifts({ gifts }: { gifts: Gift[] }) {
  if (!gifts.length) return null;
  return (
    <section className="gifts">
      <h2>What your gift does</h2>
      <ul>{gifts.map((g) => (
        <li key={g.id}>
          {g.image && <img src={g.image} alt="" loading="lazy" />}
          <strong>₦{g.amount.toLocaleString("en-NG")}</strong>
          <h3>{g.title}</h3>
          <p>{g.description}</p>
          <a className="btn small" href={`/donate?gift=${g.id}#give`}>Give this</a>
        </li>
      ))}</ul>
    </section>
  );
}
