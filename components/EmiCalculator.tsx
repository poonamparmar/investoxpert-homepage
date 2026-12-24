"use client";
import { useState } from "react";

export default function EmiCalculator() {
  const [loan, setLoan] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const r = rate / 1200, n = years * 12;
  const emi = n <= 0 ? 0 : r === 0 ? loan / n : (loan * r) / (1 - (1 + r) ** -n);
  return (
    <section className="wrap section box">
      <h2>Loan EMI Calculator</h2>
      <div className="enquiry">
        <label>Loan (₹)<input type="number" min="0" value={loan} onChange={(e) => setLoan(+e.target.value)} /></label>
        <label>Interest (%)<input type="number" min="0" step="0.1" value={rate} onChange={(e) => setRate(+e.target.value)} /></label>
        <label>Years<input type="number" min="1" value={years} onChange={(e) => setYears(+e.target.value)} /></label>
      </div>
      <h3>Monthly EMI: ₹{Math.round(emi).toLocaleString("en-IN")}</h3>
    </section>
  );
}
