"use client"; // needs state, so it runs in the browser too
import { useState } from "react";

const tabs = ["Buy", "Rent", "AI"];

export default function SearchBar() {
  const [active, setActive] = useState("Buy");
  return (
    <div className="search">
      <div className="tabs">
        {tabs.map((t) => (
          <button key={t} aria-pressed={t === active} onClick={() => setActive(t)}>{t}</button>
        ))}
      </div>
      <form action="/city">
        <label>Type
          <select name="type"><option>Residential</option><option>Commercial</option></select>
        </label>
        <label className="grow">Where
          <input name="where" placeholder="Search city or project" />
        </label>
        <button className="btn">Browse Properties</button>
      </form>
    </div>
  );
}
