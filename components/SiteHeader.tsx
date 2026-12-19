"use client"; // Runs in the browser, so it can tell which page is open.

import Link from "next/link";
import { usePathname } from "next/navigation";

// The menu. Each line is a page address and the words shown for it.
const menu = [
  { address: "/", label: "Home" },
  { address: "/what-changes", label: "What changes" },
  { address: "/your-dates", label: "Your dates" },
  { address: "/checklist", label: "Checklist" },
];

export default function SiteHeader() {
  const currentAddress = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <span className="site-name">IAS 1 to IFRS 18</span>
        <nav aria-label="Main menu">
          {menu.map((item) => (
            <Link
              key={item.address}
              href={item.address}
              // Marks the page you are on, so the menu can highlight it.
              aria-current={item.address === currentAddress ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
