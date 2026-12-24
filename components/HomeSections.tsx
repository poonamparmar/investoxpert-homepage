import { images, type ImageName } from "@/lib/images";
import Image from "next/image";
import Carousel from "./Carousel";
import * as d from "@/lib/home";

const Pic = ({ name }: { name: string }) => <Image className="pic" src={images[name as ImageName]} alt="" />;
const Head = ({ kicker, title, text }: { kicker: string; title: string; text: string }) => (
  <div><p className="kicker">{kicker}</p><h2>{title}</h2><p className="muted">{text}</p></div>
);
const News = ({ prefix, items }: { prefix: string; items: string[][] }) => items.map(([tag, title, text], i) => (
  <article key={title} className="news">
    <Pic name={`${prefix}-${i}`} />
    <div><span className="tag">{tag}</span><h3>{title}</h3><p className="muted">{text}</p><a href="#contact">Read more...</a></div>
  </article>
));

export default function HomeSections() {
  return (
    <>
      <section className="wrap section">
        <Head kicker="MARKET INTELLIGENCE" title="Insights That Move Markets" text="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate." />
<div className="grid two"><News prefix="insight" items={d.insights} /></div>
      </section>
      <section className="tint"><div className="wrap">
        <Head kicker="AWARD & RECOGNITION" title="A Decade of Trust. A Legacy of Excellence." text="Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards." />
        <div className="grid two"><News prefix="award" items={d.awards} /></div>
      </div></section>
      <section className="consult" style={{ backgroundImage: `linear-gradient(90deg, #1a0f08 35%, #1a0f0833), url(${images.consult.src})`, backgroundSize: "cover" }}><div className="wrap"><p>YOUR JOURNEY STARTS HERE</p><h2>Schedule a Free Consultation</h2><p>We’re here to listen, guide, and make your dream home a reality.</p><a className="btn" href="#enquiry">Contact Us</a></div></section>
      <section className="tint warm"><div className="wrap">
        <Head kicker="WHY INVESTOXPERT" title="Why Thousands Trust InvestoXpert" text="Backed by market expertise, trusted partnerships, and a client-first approach." />
        <div className="grid four">{d.why.map(([t, x]) => <div key={t} className="box"><h3>{t}</h3><p className="muted">{x}</p></div>)}</div>
      </div></section>
      <section className="wrap section">
        <Head kicker="OUR PRESENCE" title="Across Cities. United by Expertise." text="Local market insights and personalized support wherever your journey takes you." />
        <div className="grid four">{d.cities.map((c, i) => (
          <article key={c} className="card">
            <Pic name={`city-${i}`} />
            <div className="body"><h3>{c}</h3><p>{d.addresses[i]}</p><p>Mon - Fri: 9:30 AM - 6:30 PM</p><p><a href="tel:+919880083870">+91 98800 83870</a></p><p><a href="mailto:info@investoxpert.com">info@investoxpert.com</a></p>
              <div className="actions"><a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/InvestoXpert+${encodeURIComponent(c)}`}>View On Maps</a><a className="btn" href="#contact">Book Appointment</a></div>
            </div>
          </article>
        ))}</div>
        <ul className="stats">{d.stats.map(([n, t]) => <li key={t}><strong>{n}</strong>{t}</li>)}</ul>
      </section>
      <section className="stories"><div className="wrap split">
        <div><p>VIDEO TESTIMONIALS</p><h2>Their Stories Say It Best</h2><p>Hear from the families and investors who trusted us.</p></div>
        <figure><Pic name="story" /><figcaption>“The InvestoXpert team guided us at every step and helped us make the right decision.” — Rahul &amp; Nisha Malhotra, Noida</figcaption></figure>
        {["Vikram Mehta, Mumbai", "Rahul Sharma, Gurugram", "Rajeev Mehta, Pune"].map((n, i) => <div key={n} className="person"><Pic name={`thumb-${i}`} />{n}</div>)}
      </div></section>
      <section className="wrap section">
        <Head kicker="PAST EVENTS" title="Meet, Learn & Grow Together" text="We bring homebuyers, investors, and experts together through events." />
        <Carousel>{[0, 1, 2, 3].map((i) => <Pic key={i} name={`event-${i}`} />)}</Carousel>
      </section>
      <section className="wrap section">
        <div className="journey-banner">
          <Head kicker="OUR INVESTMENT JOURNEY" title="Buy Your Dream Home with Confidence" text="Our team guides you from property search to home ownership." />
          <Pic name="journey-banner" />
        </div>
        <ol className="timeline">{d.steps.map(([t, x], i) => (
          <li key={t}><Pic name={`step-${i}`} /><div><h3><em>0{i + 1}</em> {t}</h3><p className="muted">{x}</p></div></li>
        ))}</ol>
      </section>
      <section className="wrap section">
        <div className="split"><Head kicker="" title="What We Stand For" text="Guiding every interaction, every relationship, every outcome." /><Pic name="team" /></div>
        <div className="grid four">{d.values.map(([t, x]) => <div key={t} className="box"><h3>{t}</h3><p className="muted">{x}</p></div>)}</div>
      </section>
      <section className="tint warm"><div className="wrap split">
        <div><h2>Your Dream Home Is Just One Connection Away</h2><p>A personalized experience, expert guidance, and the right opportunities.</p><a className="btn" href="#contact">Connect With Us Now →</a></div>
        <Pic name="family" />
      </div></section>
      <section className="wrap section split">
        <div><h2>Every Great Investment Starts With <em>A Conversation</em></h2><p>Connect with our advisors to discover opportunities aligned with your goals.</p>
          <a className="btn" href="#contact">Schedule A Free Consultation</a> <a className="btn alt" href="tel:+919880083870">Talk To An Investment Advisor</a></div>
        <Pic name="meeting" />
      </section>
      <section className="wrap box faq">
        <h2>Still have questions?</h2>
        {d.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <section id="enquiry" className="wrap section">
        <h2>Contact Us</h2>
        <form className="enquiry" action="mailto:info@investoxpert.com" method="post" encType="text/plain">
          <input name="name" placeholder="Your name" required /><input name="phone" type="tel" placeholder="Phone" required /><button className="btn">Send</button>
        </form>
      </section>
    </>
  );
}
