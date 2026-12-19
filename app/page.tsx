// Page 1: Home
import Link from "next/link";
import PakistanNote from "@/components/PakistanNote";
import Source from "@/components/Source";

export default function HomePage() {
  return (
    <>
      <h1>Prepare for the move from IAS 1 to IFRS 18</h1>

      <p className="intro">
        IFRS 18, Presentation and Disclosure in Financial Statements, sets out
        how companies present and disclose information in their financial
        statements. It focuses on the statement of profit or loss.
      </p>
      <p>
        It changes how results are shown, not how they are measured. Your overall
        profit figure stays the same.
      </p>
      <Source from="projectSummary" pages="pages 2 and 4" />

      <h2>Four key facts</h2>
      <div className="card-grid">
        <section className="card">
          <h2>Issued</h2>
          <p className="big-text">9 April 2024</p>
          <p>Issued by the International Accounting Standards Board (IASB).</p>
          <Source from="newsRelease" />
        </section>

        <section className="card">
          <h2>Effective date</h2>
          <p className="big-text">1 January 2027</p>
          <p>
            Applies to annual periods beginning on or after this date. Companies
            may choose to apply it earlier.
          </p>
          <Source from="standardPage" />
        </section>

        <section className="card">
          <h2>What it replaces</h2>
          <p className="big-text">IAS 1</p>
          <p>
            Some IAS 1 requirements carry over to IFRS 18 with limited wording
            changes. Others move to IAS 8 or IFRS 7.
          </p>
          <Source from="projectSummary" pages="page 14" />
        </section>

        <section className="card">
          <h2>How it is applied</h2>
          <p className="big-text">Retrospectively</p>
          <p>
            Companies restate the prior year&apos;s comparative figures. Interim
            financial statements in the first year also follow the new
            requirements.
          </p>
          <Source from="projectSummary" pages="page 15" />
        </section>
      </div>

      <PakistanNote />

      <p>
        Next: see <Link href="/what-changes">what changes</Link>, or go straight
        to <Link href="/your-dates">your dates</Link>.
      </p>
    </>
  );
}
