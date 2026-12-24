import Image from "next/image";
import { images } from "@/lib/images";
import Link from "next/link";
export default function SiteHeader() {
  return (
    <header className="wrap site-header">
      <Link href="/" className="logo"><Image src={images.logo} alt="InvestoXpert" /></Link>
      <nav className="menu">
        {[["Home", "/"], ["City", "/city"], ["Developer", "/developer"], ["Project", "/project"], ["Culture", "/culture"]].map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}
      </nav>
      <a className="contact" href="/#enquiry">Contact Us</a>
    </header>
  );
}
