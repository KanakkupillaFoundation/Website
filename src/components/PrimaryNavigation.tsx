"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/#workflow", label: "Workflow" },
  { href: "/#local-data", label: "Local data" },
  { href: "/privacy", label: "Privacy" },
] as const;

export function PrimaryNavigation() {
  const pathname = usePathname();

  return (
    <nav className="nav-links" aria-label="Primary">
      {primaryLinks.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
