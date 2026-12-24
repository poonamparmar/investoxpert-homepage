import { images, type ImageName } from "@/lib/images";
import Image from "next/image";
import type { Card } from "@/lib/data";

type Props = { kicker: string; title: string; cards: Card[]; layout: "four" | "five" | "two" };

export default function CardSection({ kicker, title, cards, layout }: Props) {
  return (
    <section className="wrap section">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      <div className={`grid ${layout}`}>
        {cards.map((c, i) => (
          <article key={c.title} className="card">
            <Image className="photo" src={images[`photo-${(i % 4) + 1}` as ImageName]} alt="" />
            <div className="body">
              <span>{c.tag}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
