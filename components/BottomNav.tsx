"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Handshake, Map, Search, Trophy } from "lucide-react";

const items = [
  { href: "/today", label: "Today", icon: CalendarDays },
  { href: "/matches", label: "Matches", icon: Trophy },
  { href: "/map", label: "Map", icon: Map },
  { href: "/deals", label: "Deals", icon: Search },
  { href: "/for-venues", label: "Venues", icon: Handshake },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link key={item.href} href={item.href} className={active ? "active" : undefined}>
            <Icon aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
