# IAS 1 to IFRS 18

A small website that helps a finance team in Pakistan prepare for the move from IAS 1 to IFRS 18. It is a practice site and not professional advice.

| Page | What it does |
|---|---|
| Home | Says what IFRS 18 is, with four key facts |
| What changes | Explains the five main changes |
| Your dates | Shows your first IFRS 18 year and the comparative year to restate |
| Checklist | Lists eight tasks to tick, with a count of tasks done |

There is no database, sign-in or tracking in the site. Checklist ticks stay in the browser you use.

## How to run it

You need [Node.js](https://nodejs.org) version 20.9 or later.

1. In GitHub Desktop, choose **Repository > Open in Command Prompt** (or your chosen terminal).
2. The first time only, type `npm install` and press Enter.
3. Type `npm run dev` and press Enter.
4. Open <http://localhost:3000> in your browser.
5. To stop the site, press **Ctrl + C** in the terminal window.

Before publishing a change, run these two checks. Both should finish without errors.

```
npm run lint
npm run build
```

## How to change the colours

1. Open `app/globals.css` in any text editor, such as Notepad.
2. At the top, find the list that starts with `--brand`. Each line has a note saying what it colours.
3. Change only the code after the colon. For dark green, for example, change `--brand: #1e3a8a;` to `--brand: #14532d;` and `--brand-dark` to `#0b3a1e`.
4. Save the file. If the site is running, the page updates by itself.

All the site's colours are in that list. Keep strong contrast between text and background so the site stays readable.

## Where to change the words

| To change | Open |
|---|---|
| Home | `app/page.tsx` |
| The five changes | `app/what-changes/page.tsx` |
| The text around the dates | `app/your-dates/page.tsx` |
| The checklist tasks | `lib/tasks.ts` |
| The footer | `components/SiteFooter.tsx` |
| The source links | `lib/sources.ts` |

## Sources for each fact

All facts come from the IFRS Foundation's website, read in December 2026.

| Fact | Source |
|---|---|
| What IFRS 18 is; measurement and overall profit do not change | [Project Summary][ps], pages 2 and 4 |
| Issued on 9 April 2024 | [News release][news] |
| Effective for annual periods beginning on or after 1 January 2027; earlier use allowed | [Standard page][standard]; also [Project Summary][ps], page 15 |
| Replaces IAS 1; some requirements move to IAS 8 or IFRS 7 | [Project Summary][ps], page 14 |
| Applied retrospectively, including first-year interim statements | [Project Summary][ps], page 15 |
| Change 1: categories | [Project Summary][ps], pages 5 to 8 |
| Change 2: subtotals | [Project Summary][ps], pages 4, 5 and 8 |
| Change 3: management-defined performance measures | [Project Summary][ps], pages 9 to 11 |
| Change 4: grouping and operating expenses | [Project Summary][ps], page 13 |
| Change 5: statement of cash flows | [Project Summary][ps], page 14 |
| Requirements behind the checklist tasks | [Project Summary][ps], page shown under each task |
| SECP notifies standards in Pakistan | [Pakistan profile][pakistan] |

Please note:

- The Project Summary is written by IFRS Foundation staff and is not authoritative. The full text of IFRS 18 needs an IFRS Foundation sign-in and was not used.
- The Pakistan profile was last updated on 11 July 2024 and does not mention IFRS 18. Confirm the local date with SECP.
- The eight tasks are suggestions written for this site, not an official list.

[ps]: https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf
[news]: https://www.ifrs.org/news-and-events/news/2024/04/new-ifrs-accounting-standard-will-aid-investor-analysis-of-companies-financial-performance/
[standard]: https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/
[pakistan]: https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/pakistan/
