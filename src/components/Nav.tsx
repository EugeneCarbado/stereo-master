"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { playStatic } from "@/lib/playStatic";
import styles from "./Nav.module.css";

const items = [
  { href: "/", label: "Home" },
  { href: "/mixes", label: "Mixes" },
  { href: "/gigs", label: "Gigs" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const screen = useRef<HTMLCanvasElement>(null);
  const shown = useRef(pathname);

  useEffect(() => {
    shown.current = pathname;
  }, [pathname]);

  /** Changes page behind a burst of TV static, like switching channel. */
  function changeChannel(event: { preventDefault: () => void }, href: string) {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!screen.current || still || href === pathname) return;
    event.preventDefault();
    playStatic(screen.current, {
      onCovered: () => router.push(href),
      isReady: () => shown.current === href,
    });
  }

  return (
    <>
      <nav className={styles.nav} aria-label="Main">
        {items.map(({ href, label }) => {
          const current = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onNavigate={(event) => changeChannel(event, href)}
              aria-current={current ? "page" : undefined}
              // The design has no marker on Home.
              className={current && href !== "/" ? styles.current : undefined}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <canvas ref={screen} className={styles.static} width={240} height={150} aria-hidden="true" />
    </>
  );
}
