import EmiCalculator from "@/components/EmiCalculator";
import SiteHeader from "@/components/SiteHeader";
import { Banner, Features, Gallery, Footer } from "@/components/Sections";
export default function Project() {
  return (
    <main>
      <SiteHeader />
      <Banner kicker="Noida" title="Eldeco 7 Peaks Residences | 3 & 4 BHK" button="Enquire Now" />
      <Features title="Highlights" items={["3 & 4 BHK", "Possession", "Project Area", "RERA"]} />
      <Gallery title="Floor Plans & Site Plan" items={["3 BHK", "4 BHK", "Site Plan"]} />
      <section className="wrap section"><h2>About The Project</h2><p>A residential project in Greater Noida offering 3 and 4 BHK homes with landscaped open spaces.</p></section>
      <Features title="Connectivity & Nearby Places" items={["Hospital", "Metro Station", "School", "Airport"]} />
      <EmiCalculator />
      <Features title="About The Developer" items={["Eldeco Group"]} />
      <Gallery title="Properties In The Same Area" items={["Property A", "Property B", "Property C", "Property D"]} />
      <Features title="Amenities" items={["Clubhouse", "Swimming Pool", "Gym", "Gardens"]} />
      <Gallery title="Gallery" items={["Exterior", "Lobby", "Bedroom", "Landscape"]} />
      <Banner kicker="Talk to our team" title="Every Great Investment Starts With A Conversation" button="Contact Us" />
      <Footer />
    </main>
  );
}
