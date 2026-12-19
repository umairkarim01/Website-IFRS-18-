// Works out the dates shown on the "Your dates" page.
//
// The rule: IFRS 18 applies to annual periods beginning on or after
// 1 January 2027, and the year before must be restated.
//
// This assumes every financial year is 12 months long and ends on the last
// day of a month, and that the company does not apply IFRS 18 early.

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const FIRST_EFFECTIVE_YEAR = 2027;

// Turns a date into text such as "30 June 2028".
function formatDate(date: Date): string {
  return `${date.getUTCDate()} ${monthNames[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

// Gives the first and last day of the 12 months that start in this month.
// Computers count months from 0, so January is 0 and December is 11.
function financialYear(startYear: number, startMonth: number) {
  const firstDay = new Date(Date.UTC(startYear, startMonth, 1));
  // "Day 0" of a month means the last day of the month before it.
  // This handles 29 February in leap years for us.
  const lastDay = new Date(Date.UTC(startYear + 1, startMonth, 0));
  return { start: formatDate(firstDay), end: formatDate(lastDay) };
}

// yearEndMonth is 0 for January through to 11 for December.
export function getTransitionDates(yearEndMonth: number) {
  // The new year starts in the month after the year-end (December -> January).
  const startMonth = (yearEndMonth + 1) % 12;

  // Any month in 2027 is on or after 1 January 2027, so the first IFRS 18
  // year always starts in 2027. The comparative year starts one year earlier.
  return {
    firstYear: financialYear(FIRST_EFFECTIVE_YEAR, startMonth),
    comparativeYear: financialYear(FIRST_EFFECTIVE_YEAR - 1, startMonth),
  };
}
