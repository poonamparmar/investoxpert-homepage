import { images, type ImageName } from "@/lib/images";
import Link from "next/link";
import Image from "next/image";
// Server Components for the lower half of the homepage.
export function Banner({ kicker, title, button }: { kicker: string; title: string; button: string }) {
  return (
    <section className="banner dark">
      <div className="wrap">
        <p>{kicker}</p><h2>{title}</h2>
        <a className="btn" href="#contact">{button}</a>
      </div>
    </section>
  );
}

export function Features({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="wrap section">
      <h2>{title}</h2>
      <div className="grid four">
        {items.map((t) => <div key={t} className="feature"><h3>{t}</h3><p>Explore details and speak to our advisors.</p></div>)}
      </div>
    </section>
  );
}

export function Gallery({ title, items, dark }: { title: string; items: string[]; dark?: boolean }) {
  return (
    <section className={dark ? "band dark" : "band"}>
      <div className="wrap">
        <h2>{title}</h2>
        <div className="scroller">
          {items.map((t, i) => <figure key={t}><Image className="photo" src={images[`photo-${(i % 4) + 1}` as ImageName]} alt="" /><figcaption>{t}</figcaption></figure>)}
        </div>
      </div>
    </section>
  );
}

export function Journey({ title, steps }: { title: string; steps: string[] }) {
  return (
    <section className="wrap section">
      <h2>{title}</h2>
      <ol className="journey">
        {steps.map((s, i) => (
          <li key={s}><Image className="photo" src={images[`photo-${(i % 4) + 1}` as ImageName]} alt="" /><h3><span>{i + 1}</span> {s}</h3></li>
        ))}
      </ol>
    </section>
  );
}

export function Footer() {
  const pages = [["Home", "/"], ["Careers", "/culture"], ["Noida Projects", "/city"], ["Developers", "/developer"], ["Featured Project", "/project"]];
  return (
    <footer id="contact">
      <div className="wrap grid four">
        <div><strong className="logo"><Image src={images.logo} alt="InvestoXpert" /></strong><p>One of the fastest growing companies in real estate, offering comprehensive real estate solutions.</p></div>
        <div><h3>Contact Us</h3><p>C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301</p><p>Call us: <a href="tel:+919880083870">9880083870</a></p><p>info@investoxpert.com</p></div>
        <div><h3>Quick Links</h3>{pages.map(([name, href]) => <p key={href}><Link href={href}>{name}</Link></p>)}</div>
        <div><h3>Resources</h3><p>Privacy Policy</p><p>Blog</p></div>
      </div>
    </footer>
  );
}
