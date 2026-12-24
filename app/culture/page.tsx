import Image from "next/image";
import { images } from "@/lib/images";
import SiteHeader from "@/components/SiteHeader";
import { Banner, Features, Gallery, Footer } from "@/components/Sections";
export default function Culture() {
  return (
    <main>
      <SiteHeader />
      <Banner kicker="Life at InvestoXpert" title="Where Ambitions Find Purpose" button="Join Us" />
      <Gallery title="Our People" items={["Leadership", "Sales", "Marketing", "Operations"]} />
      <Features title="How We Work Together" items={["Collaborate", "Learn", "Lead", "Celebrate"]} />
      <Gallery title="Culture & People Highlights" items={["Offsite", "Awards", "Festivals", "Training"]} />
      <Features title="Why Join the InvestoXpert Team?" items={["Growth", "Rewards", "Mentorship", "Culture"]} />
      <section className="wrap section split"><div><h2>What Makes Our Culture Different</h2><p>We learn together, support each other and celebrate every win.</p></div><Image className="pic" src={images.team} alt="InvestoXpert team" /></section>
      <Banner kicker="People. Passion. Progress." title="Ready To Build Your Future?" button="Apply Now" />
      <Features title="Hear From Our Team" items={["Team story 1", "Team story 2", "Team story 3", "Team story 4"]} />
      <Footer />
    </main>
  );
}
