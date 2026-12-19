// Page 3: Your dates
// The month list is in components/DatePicker.tsx and the date rule in lib/dates.ts.
import type { Metadata } from "next";
import DatePicker from "@/components/DatePicker";
import PakistanNote from "@/components/PakistanNote";
import Source from "@/components/Source";

export const metadata: Metadata = { title: "Your dates" };

export default function YourDatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p className="intro">
        Pick the month your financial year ends to see your first IFRS 18 year
        and the comparative year to restate.
      </p>

      <DatePicker />

      <h2>How this is worked out</h2>
      <p>
        IFRS 18 applies to annual periods beginning on or after 1 January 2027,
        and the prior year must be restated. This page assumes that your
        financial years are 12 months long, that they end on the last day of the
        month, and that you do not apply IFRS 18 early.
      </p>
      <Source from="projectSummary" pages="page 15" />

      <PakistanNote />
    </>
  );
}
