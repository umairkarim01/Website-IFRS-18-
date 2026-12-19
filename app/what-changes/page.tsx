// Page 2: What changes
import type { Metadata } from "next";
import Source from "@/components/Source";

export const metadata: Metadata = { title: "What changes" };

// The five changes. "pages" is where each one appears in the Project Summary.
const changes = [
  {
    title: "1. Income and expenses go into set categories",
    text: "The statement of profit or loss now has operating, investing and financing categories, plus income taxes and discontinued operations. Operating is the default: anything that does not belong in another category goes there. Companies such as banks and insurers put some investing or financing items in operating, because those are part of their main business.",
    pages: "pages 5 to 8",
  },
  {
    title: "2. Two new subtotals",
    text: "Companies must show operating profit, and profit before financing and income taxes. These give every statement of profit or loss a similar structure, so companies are easier to compare. In most cases, banks would not show the second subtotal.",
    pages: "pages 4, 5 and 8",
  },
  {
    title: "3. Management's own profit measures must be explained",
    text: "Some companies use their own profit measures, such as adjusted operating profit, in press releases or investor presentations. When these meet the definition of a management-defined performance measure, a single note must explain how each is calculated. The note must also reconcile each one to the closest IFRS total or subtotal.",
    pages: "pages 9 to 11",
  },
  {
    title: "4. Clearer grouping and more detail on expenses",
    text: "Items that share characteristics are grouped together, items that differ are separated, and important information must not be hidden. Operating expenses are shown by nature, by function or by a mix of the two. Companies that use function must also disclose certain costs, such as depreciation and employee benefits, for each operating line.",
    pages: "page 13",
  },
  {
    title: "5. Changes to the statement of cash flows",
    text: "Companies that use the indirect method must start from operating profit. Most companies also lose the choice of where to show interest and dividends: amounts paid generally go in financing activities, and amounts received generally go in investing activities.",
    pages: "page 14",
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="intro">
        The five main changes for a finance team moving from IAS 1 to IFRS 18.
      </p>

      <div className="card-list">
        {changes.map((change) => (
          <section key={change.title} className="card">
            <h2>{change.title}</h2>
            <p>{change.text}</p>
            <Source from="projectSummary" pages={change.pages} />
          </section>
        ))}
      </div>

      <div className="note">
        <p>
          The Project Summary was written by IFRS Foundation staff and is not
          authoritative. The requirements themselves are in the full text of IFRS
          18, which needs an IFRS Foundation sign-in.
        </p>
      </div>
    </>
  );
}
