"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import styles from "./Footer.module.css";

/** Footer links to every page, so mobile visitors (where the header hides them) can navigate. */
export default function FooterNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Footer">
      <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
        Home
      </Link>
      {siteConfig.nav.map((item) => (
        <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
