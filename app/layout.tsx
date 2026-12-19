import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

// The title in the browser tab, and the description search engines show.
// "%s" is replaced by the title of each page.
export const metadata: Metadata = {
  title: { default: "IAS 1 to IFRS 18", template: "%s | IAS 1 to IFRS 18" },
  description:
    "A practice site that helps finance teams in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

// The frame around every page: header, page content, footer.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>
          <div className="container">{children}</div>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
