"use client"; // Runs in the browser, because it reacts to the month you pick.

import { useState } from "react";
import { getTransitionDates, monthNames } from "@/lib/dates";

export default function DatePicker() {
  // The chosen month: 0 is January, 11 is December. Empty until one is picked.
  const [month, setMonth] = useState("");
  const dates = month === "" ? null : getTransitionDates(Number(month));

  return (
    <>
      <label htmlFor="year-end">
        <strong>Our financial year ends in:</strong>
      </label>
      <select
        id="year-end"
        className="month-picker"
        value={month}
        onChange={(event) => setMonth(event.target.value)}
      >
        <option value="" disabled>
          Choose a month
        </option>
        {monthNames.map((name, number) => (
          <option key={name} value={number}>
            {name}
          </option>
        ))}
      </select>

      {/* aria-live makes screen readers read out the new dates. */}
      <div className="card-grid" aria-live="polite">
        {dates && (
          <>
            <section className="card">
              <h2>First IFRS 18 year</h2>
              <p className="big-text">
                {dates.firstYear.start} to {dates.firstYear.end}
              </p>
            </section>
            <section className="card">
              <h2>Comparative year to restate</h2>
              <p className="big-text">
                {dates.comparativeYear.start} to {dates.comparativeYear.end}
              </p>
            </section>
          </>
        )}
      </div>
    </>
  );
}
