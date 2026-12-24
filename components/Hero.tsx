import SiteHeader from "./SiteHeader";
import SearchBar from "./SearchBar";
import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <section className="hero">
      <HeroSlider />
      <SiteHeader />
      <div className="wrap">
        <p>TRUSTED BY 10,000+ PROPERTY BUYERS</p>
        <h1>India’s<small><b>#1</b> Real Estate Partner</small></h1>
        <p className="intro">We don’t just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert helps you invest with confidence all across India.</p>
        <SearchBar />
      </div>
    </section>
  );
}