import Link from "next/link";

import { BrandMark } from "@/components/ui/BrandMark";
import { FacebookIcon, XIcon } from "@/components/ui/Icons";
import { ADDRESS, FOOTER_COLUMNS, SITE, SOCIAL_LINKS } from "@/data/site";

import styles from "./SiteFooter.module.css";

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

const SOCIAL_ICON = {
  facebook: <FacebookIcon width={15} height={15} />,
  twitter: <XIcon width={14} height={14} />,
  web: <GlobeIcon />,
} as const;

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <Link href="/" className={styles.brand} aria-label={`${SITE.name} home`}>
          <BrandMark className={styles.mark} />
          <span>{SITE.name}</span>
        </Link>
        <ul className={styles.social}>
          {SOCIAL_LINKS.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                {SOCIAL_ICON[s.icon]}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={`container ${styles.grid}`}>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className={styles.heading}>{col.title}</h3>
            <ul className={styles.list}>
              {col.items.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : item.value ? (
                    <>
                      <span className={styles.label}>{item.label}</span>
                      <span>{item.value}</span>
                    </>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className={styles.heading}>Address</h3>
          <address className={styles.address}>
            <a
              href="https://maps.google.com/?q=San+Fernando+Train+Station+Pampanga"
              target="_blank"
              rel="noopener noreferrer"
            >
              {ADDRESS}
            </a>
          </address>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          © 2022–{new Date().getFullYear()} City of San Fernando, Pampanga, Philippines • All rights reserved
        </div>
      </div>
    </footer>
  );
}
