import Image from "next/image";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import HomeSections from "@/components/HomeSections";
import { Footer } from "@/components/Sections";
import { images, type ImageName } from "@/lib/images";

export const dynamic = "force-dynamic"; // render on the server for every request (SSR)

const markets = [["Gurgaon", "16,500"], ["Noida", "6,250"], ["Pune", "9,200"], ["Mumbai", "27,000"], ["Bangalore", "11,000"]];

export default function Home() {
  return (
    <main className="home">
      <Hero />
      <div className="logos"><span>OUR TRUSTED DEVELOPERS</span><Image src={images.partners} alt="Palm Olympia, M3M, Lodha, DLF, Sobha, Omaxe, Emaar" /></div>
      <Projects />
      <section className="wrap section">
        <p className="kicker">Explore Market</p>
        <h2>Fastest Growing Real Estate Markets in India</h2>
        <div className="grid five">
          {markets.map(([city, price], i) => (
            <article key={city} className="card">
              <Image className="photo" src={images[`market-${i}` as ImageName]} alt={city} />
              <div className="body"><h3>{city}</h3><p>Avg Price ₹{price}/sq. ft.</p><a href="/city">Explore {city} →</a></div>
            </article>
          ))}
        </div>
      </section>
      <HomeSections />
      <Footer />
    </main>
  );
}
