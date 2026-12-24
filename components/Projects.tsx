"use client";
import { useState } from "react";
import Image from "next/image";
import { images, type ImageName } from "@/lib/images";

const projects = [
  ["Samsara Vilasa 2.0", "Sector 63, Gurgaon", "₹4.97 Cr*", "Luxury"],
  ["Ace The Nest Noida", "Sector 22A, Greater Noida", "₹55 Lakhs*", "Newest"],
  ["M3M Capital Gurgaon", "Sector 113, Gurugram", "₹2.93 Cr*", "Under construction"],
  ["Emaar Urban Oasis", "Sector 71, Gurgaon", "₹4 Cr*", "Highest ROI"],
];
const filters = ["Newest", "Highest ROI", "Luxury", "Under construction"];

export default function Projects() {
  const [active, setActive] = useState("");
  const shown = projects.map((p, i) => [...p, `project-${i}`]).filter((p) => !active || p[3] === active);
  return (
    <section className="wrap section">
      <p className="kicker">Feature Projects</p>
      <h2>Featured Project in Gurgaon</h2>
      <div className="chips">
        {filters.map((f) => <button key={f} aria-pressed={f === active} onClick={() => setActive(f === active ? "" : f)}>{f}</button>)}
        <a href="/city">View All Projects →</a>
      </div>
      <div className="grid four">
        {shown.map(([name, place, price, , img]) => (
          <article key={name} className="card">
            <Image className="photo" src={images[img as ImageName]} alt={name} />
            <div className="body"><h3>{name}</h3><p>{place}</p><strong>{price}</strong> Onwards<a className="btn" href="/project">View Details →</a></div>
          </article>
        ))}
      </div>
    </section>
  );
}
