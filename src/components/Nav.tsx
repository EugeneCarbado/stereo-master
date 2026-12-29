"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

const items = [
  { href: "/", label: "Home" },
  { href: "/mixes", label: "Mixes" },
  { href: "/gigs", label: "Gigs" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Main">
      {items.map(({ href, label }) => {
        const current = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            // The design has no marker on Home.
            className={current && href !== "/" ? styles.current : undefined}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
