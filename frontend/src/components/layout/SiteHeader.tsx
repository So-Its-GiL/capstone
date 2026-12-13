"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { NAV_ITEMS } from "@/data/site";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useHideOnScroll } from "@/hooks/useScrollDirection";
import { cn } from "@/lib/cn";

import styles from "./SiteHeader.module.css";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  const section = "/" + href.split("/")[1];
  return pathname.startsWith(section);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { hidden, scrolled } = useHideOnScroll();
  useLockBodyScroll(menuOpen);

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(styles.header, scrolled && styles.scrolled, hidden && !menuOpen && styles.hidden)}
        data-hidden={hidden && !menuOpen}
      >
        <div className={cn("container", styles.inner)}>
          <Link href="/" className={styles.brand} aria-label="Old Train Museum home">
            <Image src="/images/logo.webp" alt="" width={36} height={36} priority />
            <span>
              <span className={styles.brandAccent}>Old Train</span> Museum
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Main">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(styles.link, isActive(pathname, item.href) && styles.active)}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <div
        className={cn(styles.backdrop, menuOpen && styles.backdropOpen)}
        onClick={() => setMenuOpen(false)}
        aria-hidden
      />
      <nav
        id="mobile-menu"
        className={cn(styles.drawer, menuOpen && styles.drawerOpen)}
        aria-label="Mobile"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <ul>
          {NAV_ITEMS.map((item, i) => (
            <li key={item.href} style={{ transitionDelay: menuOpen ? `${60 + i * 40}ms` : "0ms" }}>
              <Link href={item.href} className={cn(isActive(pathname, item.href) && styles.drawerActive)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
