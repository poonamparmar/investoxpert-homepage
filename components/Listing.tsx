import { images, type ImageName } from "@/lib/images";
import Image from "next/image";
import SiteHeader from "./SiteHeader";
import { Features, Footer } from "./Sections";

type Project = [name: string, price: string];
type Props = { heading: React.ReactNode; intro: string; resultTitle: string; projects: Project[] };

// Shared by the city and developer pages.
export default function Listing({ heading, intro, resultTitle, projects }: Props) {
  return (
    <main>
      <SiteHeader />
      <section className="wrap intro-box"><h1>{heading}</h1><p>{intro}</p></section>
      <div className="wrap listing">
        <form className="filters">
          <label>Location<select name="city"><option>Noida</option><option>Gurgaon</option></select></label>
          <label>Budget<input type="range" name="budget" min="1" max="10" /></label>
          <label>Property Type<select name="type"><option>All</option><option>Apartment</option><option>Villa</option></select></label>
          <label>BHK<select name="bhk"><option>Any</option><option>2</option><option>3</option><option>4</option></select></label>
          <button className="btn">Search Properties</button>
        </form>
        <section>
          <h2>{resultTitle}</h2>
          {projects.map(([name, price], i) => (
            <article key={name} className="row">
              <Image className="photo" src={images[`photo-${(i % 4) + 1}` as ImageName]} alt="" />
              <div><h3>{name}</h3><p className="price">{price}</p><a href="/project">View Details →</a></div>
            </article>
          ))}
        </section>
        <div className="map">Map view</div>
      </div>
      <Features title="About The Real Estate Market" items={["Strategic Locations", "Infrastructure", "Investment Potential", "Lifestyle & Amenities"]} />
      <Features title="Real Estate Across India" items={["Noida", "Gurgaon", "Delhi", "Faridabad"]} />
      <Features title="Leading Developers" items={["DLF", "Godrej", "Prestige", "Lodha"]} />
      <Footer />
    </main>
  );
}
