"use client";
import { useEffect, useState } from "react";
import { images } from "@/lib/images";
//import hero1 from "@/public/site/num2.jpg";
//import hero2 from "@/public/site/num1.jpg";
import num2 from "@/public/site/num2.jpg";

const slides = [images.hero, num2];

//const slides = [images.hero, hero1, hero2];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), 4000);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <>
      {slides.map((img, i) => (
        <div
          key={i}
          className="slide"
          style={{ backgroundImage: `url(${img.src})`, opacity: i === current ? 1 : 0 }}
        />
      ))}
      <div className="dots">
        {slides.map((_, i) => (
          <button key={i} aria-label={`Image ${i + 1}`} aria-current={i === current} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </>
  );
}