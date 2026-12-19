"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import styles from "./Nav.module.css";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Primary">
      <Link className={styles.logo} href="/" aria-label="DSN home">
        <span className={styles.dot} aria-hidden="true" />
        DSN
      </Link>
      <div className={styles.links}>
        {siteConfig.nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
              {item.label}
            </Link>
          );
        })}
        <a className="btn pri" href={siteConfig.links.repo}>
          Get DSN
        </a>
      </div>
    </nav>
  );
}
