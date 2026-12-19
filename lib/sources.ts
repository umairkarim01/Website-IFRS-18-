// The IFRS Foundation pages used for the facts on this site.
// If a link ever changes, correct it here and every page is updated.

export const sources = {
  projectSummary: {
    name: "IFRS 18 Project Summary (PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  newsRelease: {
    name: "IFRS Foundation news release, 9 April 2024",
    url: "https://www.ifrs.org/news-and-events/news/2024/04/new-ifrs-accounting-standard-will-aid-investor-analysis-of-companies-financial-performance/",
  },
  standardPage: {
    name: "IFRS 18 standard page",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  pakistanProfile: {
    name: "IFRS Foundation profile of Pakistan",
    url: "https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/pakistan/",
  },
};

// The short names above ("projectSummary" and so on), used to pick a source.
export type SourceName = keyof typeof sources;
