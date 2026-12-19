import { sources, type SourceName } from "@/lib/sources";

// Shows "Source: ..." under a fact, with a link to the IFRS Foundation page.
// "pages" is optional and gives the page numbers in a PDF, such as "page 5".
export default function Source({
  from,
  pages,
}: {
  from: SourceName;
  pages?: string;
}) {
  const source = sources[from];

  return (
    <p className="source">
      Source: <a href={source.url}>{source.name}</a>
      {pages && `, ${pages}`}
    </p>
  );
}
