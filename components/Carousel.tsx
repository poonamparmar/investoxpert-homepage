"use client";
import { useRef } from "react";

export default function Carousel({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const move = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth, behavior: "smooth" });
  return (
    <div className="carousel">
      <button className="arrow" aria-label="Previous" onClick={() => move(-1)}>←</button>
      <div className="scroller" ref={track}>{children}</div>
      <button className="arrow" aria-label="Next" onClick={() => move(1)}>→</button>
    </div>
  );
}
