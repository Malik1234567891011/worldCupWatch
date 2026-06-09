import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";

export const metadata: Metadata = {
  title: {
    default: "World Cup Watch Miami",
    template: "%s | World Cup Watch Miami",
  },
  description: "Find verified Miami venues showing each World Cup match with sound, reservations, deals, and directions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="topbar">
            <div className="topbar-inner">
              <Link href="/" className="brand" aria-label="World Cup Watch Miami home">
                <span>World Cup Watch</span>
                <small>Miami match guide</small>
              </Link>
              <nav className="desktop-nav" aria-label="Desktop navigation">
                <Link href="/today">Today</Link>
                <Link href="/matches">Matches</Link>
                <Link href="/map">Map</Link>
                <Link href="/deals">Deals</Link>
                <Link href="/for-venues">For venues</Link>
              </nav>
            </div>
          </header>
          {children}
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
