import Image from "next/image";
import Link from "next/link";

import { FacebookIcon, XIcon } from "@/components/ui/Icons";
import { FOOTER_COLUMNS, SITE, SOCIAL_LINKS } from "@/data/site";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <Link href="/" className={styles.brand}>
          <Image src="/images/logo.webp" alt="" width={34} height={34} />
          <span>
            <span className="accent" style={{ fontWeight: 300 }}>Old Train</span> Museum
          </span>
        </Link>
        <div className={styles.social}>
          {SOCIAL_LINKS.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              {s.icon === "facebook" ? <FacebookIcon /> : <XIcon width={17} height={17} />}
            </a>
          ))}
          <a href="https://cityofsanfernando.gov.ph/" target="_blank" rel="noopener noreferrer" aria-label="City of San Fernando">
            <Image src="/images/snf-seal.webp" alt="" width={40} height={40} />
          </a>
        </div>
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
                  ) : (
                    <>
                      {item.value ? <span className={styles.label}>{item.label}</span> : item.label}
                      {item.value && <span>{item.value}</span>}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className={styles.mapCol}>
          <h3 className={styles.heading}>Address</h3>
          <iframe
            className={styles.map}
            src={SITE.mapEmbedUrl}
            title="Map of San Fernando Train Station"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          © 2022–{new Date().getFullYear()} City of San Fernando, Pampanga, Philippines · All rights reserved
        </div>
      </div>
    </footer>
  );
}
